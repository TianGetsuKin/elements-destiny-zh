'use strict';
(() => {
  const get=id=>document.getElementById(id);
  const details=get('tools'), status=get('status'), build=get('build'), save=get('save');
  const sources=['overlay','loader','libs'];
  const show=message=>{status.textContent=message};
  function route() {
    if(location.hash==='#tools') {
      details.open=true;
      details.scrollIntoView({block:'start'});
    }
  }
  route();window.addEventListener('hashchange',route);
  if(typeof PatchKit==='undefined'||typeof ED_PATCH==='undefined'||typeof ED_GUIDE==='undefined'||ED_PATCH.revision!=='r24') {
    show('合成页加载不完整，请刷新。上方覆盖包可以直接下载。');return;
  }
  if(!PatchKit.supported()){
    show('请在新版 Chrome、Edge 或 Firefox 中打开。');return;
  }
  let href=null;
  const files=()=>Object.fromEntries(sources.map(id=>[id,get(id).files[0]]));
  function clear(){
    if(href)URL.revokeObjectURL(href);
    href=null;save.hidden=true;save.removeAttribute('href');
  }
  function sync() {
    clear();
    const count=Object.values(files()).filter(Boolean).length;
    build.disabled=count!==3;
    show(count===3?'准备就绪，可以开始合成。':'已选择 '+count+' / 3 份文件');
  }
  for(const k of sources)get(k).addEventListener('change',sync);
  build.addEventListener('click',async()=>{
    if(build.disabled)return;
    clear();
    const chosen=files();build.disabled=true;
    for(const k of sources)get(k).disabled=true;
    try{
      const result=await PatchKit.build(chosen,show);
      href=URL.createObjectURL(result.blob);
      save.href=href;save.download=result.name;save.hidden=false;
      show('校验通过。保存后按包内说明安装。');
      save.focus();
    }catch(error){show('未生成文件。'+error.message);}
    finally{
      build.disabled=false;
      for(const k of sources)get(k).disabled=false;
    }
  });
  window.addEventListener('pagehide',e=>{if(!e.persisted)clear()});
  sync();
})();
