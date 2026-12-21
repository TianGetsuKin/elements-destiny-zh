# 1.0.36 · r24 核对记录

本版针对 [Steam 1.0.36](https://store.steampowered.com/news/app/1635500/view/1852363463744063)（AppID 1635500，Build 27547206）。[下载补丁](https://github.com/TianGetsuKin/elements-destiny-zh/releases)

| 文件 | SHA-256 |
| --- | --- |
| 直接下载的简体中文覆盖包 | `8a806c0b912357bf977c3846207983be6d3d8ea8d569bd2119932e28fbc8ec55` |
| 直接下载的三语言版（测试） | `8ce437b572df43c84a4fac06e515392b8242362494b60cfec5a88e269cf0d521` |

两个包都回读了 31 张中文表，共 34,244 条。前一轮校订了 5,725 条译文。r24 在此基础上修改了 342 条文字、17 处技能说明引用，未改战斗数值。

- 覆盖版在同版本游戏副本中覆盖并还原 40 个文件。Steam Deck 实际安装的 40 个游戏文件与本次公开包逐一匹配。
- 三语言版在干净副本中校验 270 个文件，还原 38 个原件、移除 232 个新增文件。保留原版英语资源和全局元数据。Windows 已安装版本保留本机插件配置，其余 269 个文件匹配。
- 两台设备安装前后的存档和设置一致。以上核对不涵盖每个剧情分支、其他模组组合或所有存档。

## 三语言版依赖

三语言 ZIP 已包含下列依赖，玩家无需另行下载。包内的 `THIRD-PARTY-NOTICES.txt` 列出相关来源和许可。

- [BepInEx 793](https://builds.bepinex.dev/projects/bepinex_be/793/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.793%2Bdbc82f0.zip)　`5b63d7d0e92a2448ccd13b738ff95ff1cc1026c6d718555d4df8e6c824953ac4`
- [Unity 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip)　`3f5d573f7187aabbc7d051562a86a7638a1d1c96d4a4db1109e4912390ecece1`

[原汉化 aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) · [语言插件源码](src/EDLanguages.cs) · [反馈](https://github.com/TianGetsuKin/elements-destiny-zh/issues)
