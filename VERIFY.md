# 1.0.36 · r24 核对记录

本版针对 [Steam 1.0.36](https://store.steampowered.com/news/app/1635500/view/1852363463744063)（AppID 1635500，Build 27547206）。[下载补丁](https://github.com/TianGetsuKin/elements-destiny-zh/releases/tag/r24)

| 文件 | SHA-256 |
| --- | --- |
| 直接下载的简体中文覆盖包 | `8a806c0b912357bf977c3846207983be6d3d8ea8d569bd2119932e28fbc8ec55` |
| 网页合成的三语言测试包 | `dd4a9ae08aceb4fecdffd88d1af2ae09b01c2be0109c4337723716f19806cb8c` |

两个包都回读了 31 张中文表，共 34,244 条。r24 在前一轮适配基础上修改了 342 条文字、17 处技能说明引用，未改战斗数值。

- 覆盖版在同版本游戏副本中覆盖并还原 40 个文件。Steam Deck 实际安装的 40 个游戏文件与本次公开包逐一匹配。
- 三语言版在干净副本中校验 270 个文件，还原 38 个原件、移除 232 个新增文件。保留原版英语资源和全局元数据。Windows 已安装版本保留本机插件配置，其余 269 个文件匹配。
- 两台设备安装前后的存档和设置一致。以上核对不涵盖每个剧情分支、其他模组组合或所有存档。

## 三语言版使用的外部文件

[三语言合成页](https://tiangetsukin.github.io/elements-destiny-zh/#tools) 需要 r24 覆盖包和下列官方文件，三份 ZIP 都在浏览器本地核对。生成结果中包含 BepInEx 和 Unity 库。

- [BepInEx 793](https://builds.bepinex.dev/projects/bepinex_be/793/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.793%2Bdbc82f0.zip)　`5b63d7d0e92a2448ccd13b738ff95ff1cc1026c6d718555d4df8e6c824953ac4`
- [Unity 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip)　`3f5d573f7187aabbc7d051562a86a7638a1d1c96d4a4db1109e4912390ecece1`

[原汉化 aaaewawea 0.4](https://www.bilibili.com/video/BV1y2ChzWEJC/) · [语言插件源码](src/EDLanguages.cs) · [反馈](https://github.com/TianGetsuKin/elements-destiny-zh/issues)
