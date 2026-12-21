# 元素命运（Elements Destiny）1.0.36 · 简体中文补丁 r24

**[下载简体中文覆盖包 · 101.1 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r24/Elements_Destiny_r24_Chinese_Overlay_Build27547206.zip)**　适用 Steam [1.0.36](https://store.steampowered.com/news/app/1635500/view/1852363463744063) · Build 27547206

Windows 64 位和使用 Proton 的 Steam Deck 只需这一个 ZIP。

## 安装

1. 退出游戏，在 Steam 库右键游戏，选「管理 → 浏览本地文件」。备份存档和游戏目录中的 `Elements Destiny_Data`。
2. 解压 ZIP，把「覆盖到游戏目录」里的 `Elements Destiny_Data` 复制到 `Elements Destiny.exe` 旁边，合并文件夹并替换同名文件。
3. 启动游戏，在 **System → General → Language** 选 **English**。回到标题画面就能看到「新游戏」。

## 常见问题

**覆盖安装后有问题怎么办？**  
退出游戏，在 Steam 库右键游戏，选「属性 → 已安装文件 → 验证游戏文件的完整性」。确认游戏版本匹配，再覆盖安装一次。如果装过三语言版，Steam 验证会保留额外的插件，先按下方还原说明处理。

**能继续用原存档吗？**  
补丁不包含存档。建议先备份，读档正常后再保存。存档路径见包内说明。

**想随时切回英、德文？**  
覆盖版占用英语选项。Windows 可以改用[三语言测试版](https://tiangetsukin.github.io/elements-destiny-zh/#tools)，两种装法选一种。Steam Deck 推荐用覆盖版。

**怎么还原？**  
退出游戏，放回同版本的原文件备份，或在 Steam 验证完整性。三语言版请一并移走本补丁新增的 BepInEx、dotnet、winhttp.dll、.doorstop_version 和 doorstop_config.ini。与其他模组共用的文件请保留。

## r24 改了什么

补译「轻松逃跑」设置、路牌和解谜提示。状态名「谵妄」改为「恍惚」。修正莉娅的电荷吸引说明，正极回 HP，负极回 TP，磁场两者都回。校正部分敌人技能的属性积累和解除条件，战斗数值未改。

已在 Windows 核对三语言版、在 Steam Deck 核对覆盖版的安装文件。未逐章通关。如遇问题，请在 [Issues](https://github.com/TianGetsuKin/elements-destiny-zh/issues) 附上平台、版本和截图。

原汉化由 [aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) 制作（0.4 覆盖版）。TianGetsuKin 使用 AI 辅助对照英语和德语原文，校订中文并适配 1.0.36。 字体许可见包内 `FONT-LICENSE.txt`。

[校验文件](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r24/SHA256SUMS.txt) · [验证记录](https://github.com/TianGetsuKin/elements-destiny-zh/blob/r24/VERIFY.md) · [下载与安装](https://tiangetsukin.github.io/elements-destiny-zh/)

[语言插件源码](src/EDLanguages.cs) · [历史版本](https://github.com/TianGetsuKin/elements-destiny-zh/releases)
