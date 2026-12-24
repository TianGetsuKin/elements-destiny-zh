# 1.0.37 · r25 核对记录

[下载补丁](https://github.com/TianGetsuKin/elements-destiny-zh/releases) · [Steam 官方更新说明](https://store.steampowered.com/news/app/1635500/view/1852363463754847)

| 补丁 | ZIP 的 SHA-256 |
| --- | --- |
| 中文覆盖版 | `748b134eedb7492868785723b69a1a98ce7ceecbc888c5fab1f984f5da52d02a` |
| Windows 三语言版（测试） | `7385f15474e766f54416bebb1942c7502de32286d168f63ab43ae323e9addaf7` |

## 两个 Steam 构建号都能用吗？

2026 年 12 月 24 日核对，Steam 公开分支 Build 27628613 与本次测试的 Build 27616243 共用同一份 Windows 文件清单（Depot 1635501，Manifest 7140684624965549237）。两者都可使用本页的补丁。游戏内版本为 1.0.37。Steam Deck 上请通过 Proton 运行 Windows 版。

## 核对了哪些内容？

- 1,348 份 Steam 原版文件均与清单一致。覆盖版的 40 个安装文件、三语言版的 270 个安装文件均已在独立副本中核对并还原。公开包与测试包逐文件比对，只有包内使用说明有改动。
- 31 张中文表共 34,246 条，新增 2 条，修订 6 条。上版区分同名技能的 17 处说明引用已复查。核对了新版指向战斗、物品和剧情的资源，汉化沿用官方调整后的数值。
- Windows 无窗口测试进入 1.0.37 标题场景。英文对照组读到 New Game，两个汉化包都读到「新游戏」「读取存档」「系统」等中文。另在测试场景逐条比对中、英、德文，三语言版重启后保留简体中文。
- 英文原版和中文覆盖版在本轮无窗口启动时都记录过一次语言表预加载警告，随后能正常读取主菜单和整套译文。本轮没有检查实际画面、声音、读档、战斗或 Steam Deck 运行效果。

## 三语言版依赖

三语言 ZIP 已包含下列依赖，玩家无需另行下载。包内的 `THIRD-PARTY-NOTICES.txt` 列出相关来源和许可。

- [BepInEx 793](https://builds.bepinex.dev/projects/bepinex_be/793/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.793%2Bdbc82f0.zip)　`5b63d7d0e92a2448ccd13b738ff95ff1cc1026c6d718555d4df8e6c824953ac4`
- [Unity 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip)　`3f5d573f7187aabbc7d051562a86a7638a1d1c96d4a4db1109e4912390ecece1`

[原汉化 aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) · [语言插件源码](src/EDLanguages.cs) · [反馈](https://github.com/TianGetsuKin/elements-destiny-zh/issues)
