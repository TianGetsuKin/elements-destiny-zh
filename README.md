# 元素命运 · Elements Destiny 简体中文修订补丁

## [直接下载 r22 简体中文覆盖版 · 109.4 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/Elements_Destiny_r22_Chinese_Overlay_Build27300167.zip)

**只需这一个 ZIP，适用 Steam Windows 64 位 Build 27300167。** 无需另外下载原补丁、合成工具或插件。

[版本和校验值](VERIFY.md) · [全部下载](https://github.com/TianGetsuKin/elements-destiny-zh/releases/tag/r22) · [Steam 商店](https://store.steampowered.com/app/1635500/)

**原汉化由 B 站 UP 主 [aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) 制作。** 感谢原作者做了中文覆盖版、字体和排版。这份修订以原帖中的 **0.4 覆盖版** 为基础，保留了原补丁的字体风格和人名处理。TianGetsuKin 使用 AI 辅助比对英德原文，校订中文、补字，并为想随时切回原文的玩家做了三语言测试版。

## 覆盖版怎么装

1. 退出游戏，右键 Steam 库中的游戏，打开「属性 → 更新」核对构建编号。备份存档和原版 `Elements Destiny_Data`。用过其他汉化或模组的玩家请先还原。
2. 解压 [Chinese_Overlay 覆盖包](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/Elements_Destiny_r22_Chinese_Overlay_Build27300167.zip)，打开「覆盖到游戏目录」。在 Steam 点「管理 → 浏览本地文件」，将补丁内的 `Elements Destiny_Data` 合并到 `Elements Destiny.exe` 旁边，替换同名文件。
3. 启动游戏，在 **System → General → Language** 选 **English**。回到标题画面会看到「新游戏」「读取存档」。覆盖版沿用英文的位置。

Steam Deck 可在桌面模式覆盖，使用 Proton 启动。此装法无需额外启动参数。

## 这次改了什么

- **解谜提示**。有段提示让人把石块推到「洞口」，很容易沿墙找山洞。实际要找的坑就在脚下，改成了「把石块推进对应的坑里就行」。碑文、路牌和队友提醒也做了复查，尽量保留原作给玩家自己想的余地。
- **战斗与装备**。角色属性「熟练度」改为「灵巧」，免得让人误以为要靠反复使用武器来提升。也核对了技能效果、道具说明和武器类型。没有调整游戏数值。
- **台词和任务**。按上下文调整主支线对话、队友闲聊、任务目标、教程和图鉴。特别复查了称呼、说话人的语气，以及容易误解的行动条件。
- **字体和语言**。为新增用字补齐字形。三语言版把 31 张中文表单独加载，保留游戏的原版英文资源，可切回英文或德文。少量固定文字仍可能显示为中文。

相对 0.4，r22 修订了 **5,725 条**，按修改前后的译文成对去重后为 **5,543 组**。共回读 34,240 条。这些数字统计译文变动，不能代表通关进度。

## 三语言版与 Steam Deck

想在简中、英文和德文间切换，可选[三语言测试版](https://tiangetsukin.github.io/elements-destiny-zh/#tools)。两种装法只装一个。

1. 保留上面的 **r22 覆盖版 ZIP**，无需解压或安装。已有 [aaaewawea 的 0.4 覆盖版](https://www.bilibili.com/video/BV1y2ChzWEJC/) 也可以直接使用，二选一。
2. 另取 [BepInEx 793](https://builds.bepinex.dev/projects/bepinex_be/793/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.793%2Bdbc82f0.zip) 和 [Unity 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip) 官方 ZIP。在工具中选「三语言测试版」，按提示选择三份文件，合成后保存。全程在浏览器本地处理。
3. 按生成包的说明还原干净的原版游戏，解压并将「覆盖到游戏目录」里的 **全部内容** 复制到游戏目录。在游戏里选 **简体中文**。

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

[aaaewawea 的原始发布页](https://www.bilibili.com/video/BV1y2ChzWEJC/) 供查阅来源和后续更新。r22 是本项目的修订号，基于 0.4 独立维护。原汉化归原作者，修订版在 Releases 提供，字体许可见包内 `FONT-LICENSE.txt`。请支持正版，分享时保留原作者及本项目的链接。涉及署名或分发的问题，欢迎[联系维护者](https://github.com/TianGetsuKin/elements-destiny-zh/issues)。[语言插件源码](src/EDLanguages.cs)可单独查看。
