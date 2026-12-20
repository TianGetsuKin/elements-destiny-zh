'use strict';
(() => {
  const $=s=>document.querySelector(s);
  const base=$('#base'), fields=[$('#base'),$('#loader'),$('#libs')], button=$('#make'), save=$('#save');
  const message=$('#message'), prog=$('progress'), files={};
  const compatible = typeof PatchKit!=='undefined' && typeof ED_PATCH!=='undefined' &&
                     typeof ED_GUIDE!=='undefined' && PatchKit.supported();
  let running=false;
  const mode=()=>$('input[name=edition]:checked').value;
  const active=()=>mode()==='tri'?fields:[base];
  const text=(s,bad=false)=>{message.textContent=s;message.classList.toggle('failed',bad);};
  const revoke=()=>{
    if(save.hasAttribute('href'))URL.revokeObjectURL(save.href);
    save.removeAttribute('href');save.hidden=true;button.hidden=false;
  };
  function sync(){
    if(running)return;
    revoke();
    prog.value=0;prog.hidden=true;
    if(!compatible){
      button.disabled=true;
      text('无法载入合成器。请完整下载离线包，用新版 Edge、Chrome 或 Firefox 打开解压后的 HTML。',true);
      return;
    }
    const tri=mode()==='tri';
    $('#manual').textContent=ED_GUIDE[mode()];
    $('#modehint').textContent=tri?
      '打开 System → General → Language，选择「简体中文」。请先还原原版英文资源，检查启动插件是否冲突。':
      '打开 System → General → Language，选 English 即可显示中文。';
    let missing=0,wrong;
    for(const field of fields){
      const row=field.closest('.row'), box=field.parentElement, file=files[field.id];
      row.hidden=field!==base&&!tri;
      const bad=!!file && file.size!==ED_PATCH.sources[field.id].length && !(field===base&&file.size===ED_PATCH.overlay.source.length);
      if(!row.hidden){
        if(!file)missing++;
        else if(bad&&!wrong)wrong=field;
      }
      box.classList.toggle('ready',!!file);
      box.classList.toggle('bad',bad);
      field.setAttribute('aria-invalid',String(bad));
      box.querySelector('.filename').textContent=box.title=file?file.name:'选择或拖入 ZIP';
      box.querySelector('.badge').textContent=file?(bad?'!':'✓'):'+';
    }
    button.disabled=!!(missing||wrong);
    if(wrong) text(({base:'r22 或 0.4 覆盖版',loader:'BepInEx',libs:'Unity 基础库'})[wrong.id]+' 大小不匹配。请重新选择指定的原始 ZIP。',true);
    else if(missing) text(tri?'还需选择 '+missing+' 份文件。':'请先选择已有的覆盖包。');
    else text('文件已选好。合成时会核对 SHA-256。');
  }
  for(const field of fields) {
    const box=field.parentElement;
    field.addEventListener('change',()=>{files[field.id]=field.files[0];sync();});
    box.addEventListener('dragover',e=>{e.preventDefault(); if(!running)box.classList.add('drop');});
    box.addEventListener('dragleave',()=>box.classList.remove('drop'));
    box.addEventListener('drop',e=>{
      e.preventDefault();box.classList.remove('drop');
      if(running)return;
      const dropped=Array.from(e.dataTransfer.files);
      if(!dropped.length)return;
      if(dropped.length===1){field.value='';files[field.id]=dropped[0];}
      else{
        const picks=dropped.map(f=>active().find(x=>ED_PATCH.sources[x.id].length===f.size));
        if(!picks.every(Boolean)||new Set(picks).size!==picks.length) {
          sync();text('请将对应版本需要的 ZIP 分别拖入相应位置。',true);return;
        }
        picks.forEach((x,i)=>{x.value='';files[x.id]=dropped[i];});
      }
      sync();
    });
  }
  for(const t of ['drop','dragover']) window.addEventListener(t,e=>e.preventDefault());
  $('#opts').addEventListener('change',sync);
  button.addEventListener('click',async()=>{
    if(running||button.disabled)return;
    running=true;button.disabled=true;$('#opts').disabled=true;$('#files').disabled=true;
    prog.hidden=false;button.textContent='合成中…';
    try{
      const result=await PatchKit.build(mode(),{...files},(n,s)=>{prog.value=n;text(s);});
      save.href=URL.createObjectURL(result.blob);
      save.download=result.name;
      button.hidden=true;save.hidden=false;
      save.textContent='保存 ZIP · '+(result.blob.size/1048576).toFixed(1)+' MB ↓';
      text((mode()==='tri'?'三语言测试版':'中文覆盖版')+'已就绪。保存并解压后再安装。');
      save.focus({preventScroll:true});
    }catch(e){
      prog.hidden=true;
      text(/[\u3400-\u9fff]/.test(e.message)?e.message:'合成失败。请检查文件是否可读，关闭其他占用内存的标签页后再试。',true);
    }finally{
      running=false;button.disabled=false;$('#opts').disabled=false;$('#files').disabled=false;button.textContent='合成安装包';
    }
  });
  window.addEventListener('pagehide',e=>{if(!e.persisted)revoke();});
  sync();
})();
// Route links to the optional multilingual pack without opening it for direct installs.
function showToolsFromLink(){
  if (location.hash!=='#tools') return;
  const panel=document.getElementById('tools');
  panel.open=true;
  const choice=panel.querySelector('[value=tri]');
  if (!choice.checked) choice.click();
  panel.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',showToolsFromLink);
showToolsFromLink();
