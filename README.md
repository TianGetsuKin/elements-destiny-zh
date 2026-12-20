# 元素命运 · Elements Destiny 简体中文修订补丁

[打开补丁合成页](https://tiangetsukin.github.io/elements-destiny-zh/) · [下载离线版](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/Elements_Destiny_r22_Build27300167.zip) · [游戏商店](https://store.steampowered.com/app/1635500/)

**原汉化由 B 站 UP 主 [aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) 制作。** 感谢原作者做了中文覆盖版、字体和排版。这份修订以原帖中的 **0.4 覆盖版** 为基础，保留了原补丁的字体风格和人名处理。TianGetsuKin 使用 AI 辅助比对英德原文，校订中文、补字，并为想随时切回原文的玩家做了三语言测试版。

适用于 **Steam Windows 64 位 · Build 27300167**。r22 是本项目的修订号，与原作者的版本号分开。两种装法共用同一份译文。

| 选哪个 | 要准备的文件 | 游戏内语言 |
| --- | --- | --- |
| **中文覆盖版**，只想看中文，安装简单 | 原作者 0.4 覆盖版 ZIP | English |
| **三语言测试版**，想在简中、英语、德语间切换 | 同一个 0.4 ZIP，另加 [BepInEx 793](https://builds.bepinex.dev/projects/bepinex_be/793/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.793%2Bdbc82f0.zip) 和 [Unity 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip) 两个官方 ZIP | 简体中文 |

## 三步安装

1. 在 Steam 库右键游戏，打开「属性 → 更新」核对构建编号。**先退出游戏，备份存档和干净原版的 `Elements Destiny_Data` 文件夹。** 装过汉化请先还原，两个版本只装一种。
2. 到 [aaaewawea 的原视频简介](https://www.bilibili.com/video/BV1y2ChzWEJC/) 取得 `Elements_Destiny_CN_0.4_覆盖版_Build27300167.zip`，保持压缩包原样，无需先安装。用新版 Edge 或 Chrome [打开合成页](https://tiangetsukin.github.io/elements-destiny-zh/)，选择装法，放入对应文件，点「合成安装包」再点「保存 ZIP」。也可以解压[离线版](https://github.com/TianGetsuKin/elements-destiny-zh/releases/tag/r22)，双击里面的 HTML。
3. 解压**刚生成的安装包**，把「覆盖到游戏目录」里的全部内容复制到 `Elements Destiny.exe` 旁边，合并文件夹并替换同名文件。在 **System → General → Language** 中选择表内对应的语言。

合成在本地进行，不上传文件，不读写游戏目录。请自行核实游戏构建号。合成器会核对输入压缩包，校验失败时请回到发布页核对版本。原作者后续更新的包可能与本版不兼容。

## 这次改了什么

- **解谜提示**。有段提示让人把石块推到「洞口」，很容易沿墙找山洞。实际要找的坑就在脚下，改成了「把石块推进对应的坑里就行」。碑文、路牌和队友提醒也做了复查，尽量保留原作给玩家自己想的余地。
- **战斗与装备**。角色属性「熟练度」改为「灵巧」，免得让人误以为要靠反复使用武器来提升。也核对了技能效果、道具说明和武器类型。没有调整游戏数值。
- **台词和任务**。按上下文调整主支线对话、队友闲聊、任务目标、教程和图鉴。特别复查了称呼、说话人的语气，以及容易误解的行动条件。
- **字体和语言**。为新增用字补齐字形。三语言版把 31 张中文表单独加载，保留游戏的原版英文资源，可切回英文或德文。少量固定文字仍可能显示为中文。

相对 0.4，r22 修订了 **5,725 条**，按修改前后的译文成对去重后为 **5,543 组**。共回读 34,240 条。这些数字统计译文变动，不能代表通关进度。

## 三语言版与 Steam Deck

三语言版包含语言插件。游戏目录已有其他模组或同名文件时请先检查兼容性。要能看见 `winhttp.dll` 与游戏程序并排，且 `BepInEx/plugins/EDLanguages` 中有 `EDLanguages.dll`、`tables.txt` 和 `ed-zh.bundle`。首次启动可能较慢。曾使用覆盖版的玩家请先还原原版英文表和元数据。

Steam Deck 在桌面模式解压时，注意复制隐藏文件 `.doorstop_version`。三语言版用 Proton 运行时，先保存原有启动选项。原来为空时可按 [BepInEx 官方说明](https://docs.bepinex.dev/master/articles/advanced/steam_interop.html) 设置为

```text
WINEDLLOVERRIDES="winhttp.dll=n,b" %command%
```

已有 `%command%` 时不要重复添加。普通中文覆盖版无需此设置。

## 还原与反馈

退出游戏。用过三语言版的先恢复原启动选项，只移出本次新增的 `BepInEx`、`dotnet`、`winhttp.dll`、`doorstop_config.ini`、`.doorstop_version`。两种装法最后都用干净原版备份还原 `Elements Destiny_Data`。没有备份时可用 Steam 验证文件完整性，这可能同时升级游戏，构建号变化后请勿覆盖旧补丁。

**测试范围**　已验证原包校验、两种安装包合成、ZIP 完整性和逐文件一致性。r22 尚未在 Windows 或 Steam Deck 实玩，未确认全部界面、旧档读取、切换语言后的状态和全流程表现。[查看核对方法](VERIFY.md)

遇到误译、缺字或提示与实际玩法不符，欢迎[反馈](https://github.com/TianGetsuKin/elements-destiny-zh/issues)。请附上构建编号、装法、当前语言和能看清周围环境的截图，简单说说上一步做了什么，留意遮挡个人信息。

## 来源与维护

原补丁请从 [B 站原帖](https://www.bilibili.com/video/BV1y2ChzWEJC/) 获取。仓库只发布修订差分、合成工具与本项目的[语言插件源码](src/EDLanguages.cs)，不托管原版游戏或原作者的完整补丁、译稿。字体许可沿用原包的 `FONT-LICENSE.txt`。请支持正版，分享时请同时保留原作者与修订项目的链接。
