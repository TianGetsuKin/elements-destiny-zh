"""Package the public HTML app without accessing the game or any player inputs.
Usage: python tools/bundle.py --dest dist
"""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib,base64,argparse,re
docs=Path(__file__).resolve().parents[1]/'docs'
def read(n):return (docs/n).read_text('utf-8')
def inline():
    html=read('index.html')
    style=read('screen.css')
    def sign(src):
        return "'sha256-"+base64.b64encode(hashlib.sha256(src.encode('utf-8')).digest()).decode('ascii')+"'"
    html=html.replace('<link rel="stylesheet" href="screen.css">','<style>'+style+'</style>')
    hashes=[]
    for name in ['patch-data','notes','engine','screen']:
        js=read(name+'.js')
        if '</script' in js.lower(): raise ValueError("Escape closing tags before inlining")
        hashes.append(sign(js))
        html=html.replace('<script src="'+name+'.js"></script>','<script>'+js+'</script>')
    html=html.replace("script-src 'self'; style-src 'self';","script-src "+' '.join(hashes)+"; style-src "+sign(style)+";")
    if '<script src=' in html or '<link rel="stylesheet"' in html: raise ValueError('non-local resource')
    return html.encode('utf-8')
def package(dest):
    dest.mkdir(exist_ok=True,parents=True)
    name='Elements_Destiny_r24_Build27547206'
    result=dest/(name+'.zip')
    intro="""《元素命运》1.0.36 · 简体中文 r24
适用 Steam Build 27547206。直接玩中文请下载覆盖包。
https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r24/Elements_Destiny_r24_Chinese_Overlay_Build27547206.zip

想保留英文和德文，请在电脑浏览器打开包内 HTML，按提示选择三个 ZIP。合成过程完全在本地进行。安装、备份与还原见生成的补丁说明。
原汉化由 aaaewawea 制作。https://www.bilibili.com/video/BV1y2ChzWEJC/
https://github.com/TianGetsuKin/elements-destiny-zh/releases/tag/r24
"""
    with ZipFile(result,'w')as z:
        for fn,data in [('Elements_Destiny_r24.html',inline()),('先读我.txt',intro.replace('\n','\r\n').encode('utf-8-sig'))]:
            item=ZipInfo(fn,date_time=(2026,12,21,0,0,0))
            item.create_system=0
            z.writestr(item,data,compress_type=ZIP_DEFLATED,compresslevel=9)
    sig=hashlib.sha256(result.read_bytes()).hexdigest()+'  '+result.name
    (dest/'SHA256SUMS.txt').write_text(sig+'\n',encoding='ascii',newline='\n')
    print(sig)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--dest',type=Path,default=Path('dist'))
    package(p.parse_args().dest)
