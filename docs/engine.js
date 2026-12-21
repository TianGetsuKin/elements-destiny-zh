/* Build the optional trilingual package entirely in this tab. Inputs are matched as whole files.
   No uploaded content, file-system writes, dynamic code or third-party libraries. */
'use strict';
const PatchKit = (() => {
  const enc = new TextEncoder();
  function check(ok, message = '修订数据不完整，请重新下载合成页。') {
    if (!ok) throw new Error(message);
  }
  const b64 = s => {
    const bin = atob(s), bytes = new Uint8Array(bin.length);
    for (let i=0; i<bytes.length; ++i) bytes[i] = bin.charCodeAt(i);
    return bytes;
  };
  const sha = async data => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)),
    x => x.toString(16).padStart(2,'0')).join('');
  async function inflate(value, type='deflate-raw') {
    const blob = typeof value === 'string' ? new Blob([b64(value)]) : value;
    return new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream(type))).arrayBuffer());
  }
  const table = Uint32Array.from({length:256}, (_,k) => {
    for(let i=0;i<8;i++) k = (k&1) ? 0xedb88320^(k>>>1) : k>>>1;
    return k;
  });
  function crc(data) {
    let x=0xffffffff;
    for (let i=0;i<data.length;i++) x=table[(x^data[i])&255] ^ (x>>>8);
    return (~x)>>>0;
  }
  async function checkFile(file, spec, name) {
    check(file && file.size===spec.length, name+' 大小不匹配。请选择指定版本的原始 ZIP，不要重新压缩或先解压。');
    check(await sha(await file.arrayBuffer())===spec.sha, name+' 校验不通过。请从发布页重新下载匹配的文件。');
  }
  function packed(info,files) {
    const [off,len,meth] = info.packed;
    const file = files[info.source];
    check(file && off>=0 && off+len<=file.size && [0,8].includes(meth));
    return file.slice(off,off+len);
  }
  async function read(info,files) {
    const blob=packed(info,files);
    const buf=info.packed[2]===8 ? await inflate(blob,'deflate-raw') : new Uint8Array(await blob.arrayBuffer());
    check(buf.length===info.length && await sha(buf)===info.sha,'资源目录校验失败，请重新下载 r24 覆盖包。');
    return buf;
  }
  // Single-volume ZIP32. Unchanged members retain their compressed bytes.
  class Archive {
    constructor() {
      this.local=[]; this.central=[]; this.offset=0; this.paths=new Set();
    }
    add(path, blob, method, length, sum) {
      check(!this.paths.has(path) && !path.split('/').some(s=>!s || s==='..' || s==='.') && !/[:\\\u0000]/u.test(path));
      this.paths.add(path);
      const name=enc.encode(path);
      const size=blob.size;
      check(name.length<65536 && length<0xffffffff && size<0xffffffff && this.offset+size+name.length+30<0xffffffff);
      const local=new Uint8Array(30+name.length), lv=new DataView(local.buffer);
      lv.setUint32(0,0x04034b50,true);
      lv.setUint16(4,20,true); lv.setUint16(6,2048,true); lv.setUint16(8,method,true);
      lv.setUint16(12,((2026-1980)<<9)|(12<<5)|21,true);
      lv.setUint32(14,sum,true); lv.setUint32(18,size,true); lv.setUint32(22,length,true);
      lv.setUint16(26,name.length,true); local.set(name,30);
      const central=new Uint8Array(46+name.length), cv=new DataView(central.buffer);
      cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true);
      central.set(local.subarray(4,30),6); cv.setUint32(42,this.offset,true); central.set(name,46);
      this.local.push(local,blob);this.central.push(central);
      this.offset+=local.length+size;
    }
    text(name, value) {
      const data=enc.encode(value);
      this.add(name,new Blob([data]),0,data.length,crc(data));
    }
    finish() {
      const end=new Uint8Array(22), view=new DataView(end.buffer), n=this.central.length;
      const size=this.central.reduce((total,c)=>total+c.length,0);
      check(n<65536 && this.offset+size+22<0xffffffff);
      view.setUint32(0,0x06054b50,true);
      view.setUint16(8,n,true);view.setUint16(10,n,true);
      view.setUint32(12,size,true);view.setUint32(16,this.offset,true);
      return new Blob([...this.local,...this.central,end],{type:'application/zip'});
    }
  }
  function supported() {
    try { return !!(globalThis.crypto?.subtle && new DecompressionStream('deflate-raw')); }
    catch (_) {return false;}
  }
async function build(files, inform=()=>{}) {
    check(supported(),'请用新版 Edge、Chrome 或 Firefox 打开合成页。');
    const data=ED_PATCH;
    check(data.revision==='r24' && data.build==='27547206' && data.files.length===270);
    for (const [key,name] of [['overlay','r24 覆盖包'],['loader','BepInEx 793'],['libs','Unity 6000.0.77']]) {
      inform('核对 '+name+'…');
      await checkFile(files[key],data.sources[key],name);
    }
    const zip=new Archive(), manifest={};
    async function embed(info, path) {
      let blob, method=0;
      if (info.literal) {
        const bytes=b64(info.literal);
        check(await sha(bytes)===info.packedSha && info.method===8);
        blob=new Blob([bytes]); method=8;
      } else if (info.changes) {
        const bytes=await read(info.from,files);
        for (const [offset,value] of info.changes) {
          check(Number.isInteger(offset) && offset>=0 && offset<bytes.length && value>=0 && value<256);
          bytes[offset]=value;
        }
        check(bytes.length===info.length && crc(bytes)===info.crc && await sha(bytes)===info.sha);
        blob=new Blob([bytes]);
      } else {
        blob=packed(info,files); method=info.packed[2];
      }
      zip.add(path,blob,method,info.length,info.crc);
    }
    inform('整理三语言版文件…');
    for (const item of data.files) {
      check(!data.keep.includes(item.path) && !Object.hasOwn(manifest,item.path));
      await embed(item,'覆盖到游戏目录/'+item.path);
      manifest[item.path]={original:item.original,local:item.sha,bytes:item.length};
    }
    await embed(data.license,'FONT-LICENSE.txt');
    zip.text('补丁使用说明.txt','\ufeff'+ED_GUIDE.trim().replace(/\r?\n/g,'\r\n')+'\r\n');
    zip.text('SHA256.json',JSON.stringify({build:data.build,revision:data.revision,version:'1.0.36',edition:'tri',files:manifest},null,2)+'\n');
    const blob=zip.finish();
    inform('核对成品…');
    check(await sha(await blob.arrayBuffer())===data.output,'生成文件与发布记录不符。请刷新页面后重试。');
    return {blob,name:'Elements_Destiny_r24_Trilingual_Build27547206.zip'};
  }
  return {supported,build,checkFile};
})();
