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
    name='Elements_Destiny_r22_Build27300167'
    result=dest/(name+'.zip')
    intro="""《元素命运》简体中文修订补丁 r22
适用 Steam Windows 64 位 Build 27300167。

只玩简体中文，直接下载下面的 r22 覆盖包，解压后按包内说明安装即可。
https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/Elements_Destiny_r22_Chinese_Overlay_Build27300167.zip

要做三语言安装包或从原 0.4 升级，可在新版 Edge、Chrome 或 Firefox 中打开解压后的 Elements_Destiny_r22.html。
三语言版可以使用上方下载的 r22 ZIP，或已有的 aaaewawea 0.4 覆盖版 ZIP，另需两个官方依赖。升级旧版只需 0.4 ZIP。请保持所选文件原样。
感谢原作者 aaaewawea。原帖 https://www.bilibili.com/video/BV1y2ChzWEJC/
选择文件后点「合成安装包」，校验通过后点「保存 ZIP」。整个合成过程在本地进行，不上传文件。
请备份游戏与存档。两种版本只装一种，安装和还原方法见生成的压缩包与合成器内说明。
r22 已核对生成文件，未实机验证，完整改动与测试范围见项目页。
https://github.com/TianGetsuKin/elements-destiny-zh
"""
    with ZipFile(result,'w')as z:
        for fn,data in [('Elements_Destiny_r22.html',inline()),('先读我.txt',intro.replace('\n','\r\n').encode('utf-8-sig'))]:
            item=ZipInfo(fn,date_time=(2026,12,20,0,0,0))
            item.create_system=0
            z.writestr(item,data,compress_type=ZIP_DEFLATED,compresslevel=9)
    sig=hashlib.sha256(result.read_bytes()).hexdigest()+'  '+result.name
    (dest/'SHA256SUMS.txt').write_text(sig+'\n',encoding='ascii',newline='\n')
    print(sig)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--dest',type=Path,default=Path('dist'))
    package(p.parse_args().dest)
