/* Build an overlay entirely in this tab. Inputs are matched as whole files.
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
  async function inflate(value, type='gzip') {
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
    check(await sha(await file.arrayBuffer())===spec.sha, name+' 校验不通过。请从原发布页重新取得对应版本，文件没有被修改。');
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
    check(buf.length===info.length && await sha(buf)===info.sha,'基础包内文件不匹配，请核对原包。');
    return buf;
  }
  // Delta records are little-endian u32 pairs. A source offset of 0xffffffff
  // denotes an inline replacement. All lengths and output hashes are checked.
  async function change(was, ops, size) {
    const data=await inflate(ops);
    const view = new DataView(data.buffer,data.byteOffset,data.length), next = new Uint8Array(size);
    let off=0;
    for (let i=0; i<data.length;) {
      check(i+8<=data.length);
      const pos=view.getUint32(i,true), n=view.getUint32(i+4,true); i+=8;
      check(n>0 && off+n<=size);
      if (pos===0xffffffff) {
        check(i+n<=data.length);
        next.set(data.subarray(i,i+n),off);
        i+=n;
      } else {
        check(pos+n<=was.length);
        next.set(was.subarray(pos,pos+n),off);
      }
      off+=n;
    }
    check(off===size);
    return next;
  }
  // UnityFS LZ4 blocks. Re-use the original text in the player's archive.
  // The recipe carries the new match layout so the output is byte-identical
  // to r22, with no platform-specific compressor or Unity installation.
  function unpack(src, layout) {
    const out = new Uint8Array(layout.size);
    let r=layout.start, w=0;
    for (const [length, packedSize, coding] of layout.blocks) {
      const end=r+packedSize, start=w, stop=w+length;
      check(end<=src.length && stop<=out.length);
      function extra(n) {
        if(n===15) {
          let z;
          do { check(r<end);z=src[r++];n+=z; } while(z===255);
        }
        return n;
      }
      if (!coding) {
        check(length===packedSize);
        out.set(src.subarray(r,end),w); w=stop; r=end;
      }
      while (r<end) {
        const token=src[r++], literal=extra(token>>>4);
        check(r+literal<=end && w+literal<=stop);
        out.set(src.subarray(r,r+literal),w); w+=literal; r+=literal;
        if (r===end) break;
        check(r+2<=end);
        const back=src[r]+256*src[r+1]; r+=2;
        const count=4+extra(token&15);
        check(back>0 && back<=w-start && w+count<=stop);
        for (let j=0;j<count;j++,w++) out[w]=out[w-back];
      }
      check(w===stop);
    }
    check(w===out.length);
    return out;
  }
  async function repack(text, layout, length) {
    const seq=await inflate(layout.seq), hd=b64(layout.head), out=new Uint8Array(length);
    out.set(hd);
    let r=0, w=hd.length, p=0;
    for (const [size, packedSize, coding] of layout.output) {
      const end=r+coding, stop=p+size, fin=w+packedSize;
      check(end<=seq.length && fin<=length && stop<=text.length);
      function take() {
        check(r<end && w<fin);
        return out[w++]=seq[r++];
      }
      function extra(n) {
        if (n===15) {
          let z;
          do {z=take();n+=z;} while(z===255);
        }
        return n;
      }
      if (!coding) {
        check(size===packedSize);
        out.set(text.subarray(p,stop),w);w=fin;p=stop;
      }
      while (r<end) {
        const token=take(), n=extra(token>>>4);
        check(p+n<=stop && w+n<=fin);
        out.set(text.subarray(p,p+n),w); w+=n;p+=n;
        if (r===end) break;
        const back=take()+256*take(), count=4+extra(token&15);
        check(back>0 && back<=p-(stop-size) && p+count<=stop);
        for (let j=0;j<count;j++,p++) check(text[p]===text[p-back]);
      }
      check(p===stop && w===fin);
    }
    check(p===text.length && w+seq.length-r===length);
    out.set(seq.subarray(r),w);
    return out;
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
      lv.setUint16(12,((2026-1980)<<9)|(12<<5)|17,true);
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
    try { return !!(globalThis.crypto?.subtle && new DecompressionStream('deflate-raw') && new DecompressionStream('gzip')); }
    catch (_) {return false;}
  }
  async function build(mode, files, inform=()=>{}) {
    check(supported(),'请用新版 Edge、Chrome 或 Firefox 打开此文件。应用内预览可能不支持本地合成。');
    const data=ED_PATCH, tri=mode==='tri';
    check(tri || mode==='zh');
    const fromOverlay=files.base?.size===data.overlay.source.length;
    const withOffset=item=>fromOverlay && item.source==='base'
      ? {...item,packed:data.overlay.index[item.path]} : item;
    const names={base:fromOverlay?'r22 直接覆盖版':'0.4 覆盖版',loader:'BepInEx',libs:'Unity 基础库'};
    const plan=data.sets[mode];
    for (const [i,key] of (tri?['base','loader','libs']:['base']).entries()) {
      inform(4+6*i,'正在核对'+names[key]+'的版本');
      await checkFile(files[key],fromOverlay&&key==='base'?data.overlay.source:data.sources[key],names[key]);
    }
    // The release overlay already is the exact output of the Chinese build.
    if (fromOverlay && !tri) {
      inform(100,'这份覆盖包已经可以直接安装');
      return {blob:files.base,name:'Elements_Destiny_r22_Chinese_Overlay_Build27300167.zip'};
    }
    const rebuilt = new Map();
    async function apply(key) {
      if (rebuilt.has(key)) return rebuilt.get(key);
      const part=data.changes[key];
      if (fromOverlay && key.startsWith('zh:')) {
        const ready=await read(withOffset({...part,source:'base'}),files);
        rebuilt.set(key,ready);
        return ready;
      }
      let old;
      if (part.base.startsWith('zh:')) old=await apply(part.base);
      else if(fromOverlay){
        // Catalog deltas start at the revised catalog, not the 0.4 catalog.
        const path=part.base;
        check(Object.hasOwn(data.overlay.ops,path));
        old=await read(withOffset({...data.changes['zh:'+path],source:'base'}),files);
      } else old=await read(data.input[part.base],files);
      let out;
      if (part.unity) {
        const u=part.unity;
        const raw=await change(unpack(old,u),part.ops,u.target);
        out=await repack(raw,u,part.length);
      } else out=await change(old,fromOverlay?data.overlay.ops[part.base]:part.ops,part.length);
      check(out.length===part.length && await sha(out)===part.sha && crc(out)===part.crc,
            '生成的文件与 r22 不一致，已停止。请从项目页重新下载合成页。');
      rebuilt.set(key,out);
      return out;
    }
    const zip=new Archive(), digest={};
    const keys=plan.filter(row=>typeof row==='string');
    for(const [index,key] of keys.entries()) {
      const path=data.changes[key].path;
      const piece=path.includes('catalog.')?'资源索引':path.includes('efee')||path.includes('ed-zh')?'简体中文语言表':'中文字体资源';
      inform(22+Math.floor(60*index/keys.length),'正在生成'+piece);
      await apply(key);
    }
    inform(84,'正在整理安装文件与校验清单');
    for (const row of plan) {
      let item,blob,meth=0;
      if(typeof row==='string') {
        item=data.changes[row]; blob=new Blob([rebuilt.get(row)]);
      } else if (row.source==='addon') {
        item=row;
        const bytes=b64(item.content);
        check(bytes.length===item.length && await sha(bytes)===item.sha && crc(bytes)===item.crc);
        blob=new Blob([bytes]);
      } else {
        item=withOffset(row); blob=packed(item,files); meth=item.packed[2];
      }
      digest[item.path]=item.sha;
      zip.add('覆盖到游戏目录/'+item.path,blob,meth,item.length,item.crc);
    }
    check(Object.keys(digest).length===(tri?270:40) && (!tri||data.keep.every(n=>!digest[n])));
    const lic=withOffset(data.license);
    zip.add(lic.path,packed(lic,files),lic.packed[2],lic.length,lic.crc);
    zip.text('补丁使用说明.txt','\ufeff'+ED_GUIDE[mode].replace(/\r?\n/g,'\r\n'));
    zip.text('SHA256.json',JSON.stringify({build:data.build,revision:data.revision,mode,
      retainedFromGame:tri?data.keep:[],files:digest},null,2)+'\n');
    inform(95,'正在打包，请稍候');
    const output=zip.finish();
    inform(100,tri?'三语言测试版已生成':'中文覆盖版已生成');
    return {blob:output,name:'Elements_Destiny_r22_'+(tri?'三语言测试版':'简体中文覆盖版')+'_Build27300167.zip'};
  }
  return {supported,build,checkFile};
})();
