# 文件与版本核对

返回 [使用说明](README.md)。本页适用于 r22 · Steam Windows Build 27300167。校订号与原作者补丁 0.4 分开记录。

## 直接安装

[下载 r22 中文覆盖版](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/Elements_Destiny_r22_Chinese_Overlay_Build27300167.zip)，文件名含 `Chinese_Overlay`，大小为 114,704,840 字节。只用中文时仅下载这一份即可。

SHA-256 为 `b8370b84167bd451d4ab040b4eeabe3435e95aef6276984f33f1b9b6ef5be2db`。这个 ZIP 与下表工具生成的中文覆盖版逐字节相同。已在对应构建的独立文件副本完成安装、回读、恢复，覆盖后的 40 个文件全部匹配 r22，恢复后的 40 个文件全部匹配原版。这项检查未启动游戏。

## 三语言测试版与旧包升级工具的输入

| 文件 | 字节 | SHA-256 |
| --- | ---: | --- |
| [aaaewawea 的 0.4 覆盖版](https://www.bilibili.com/video/BV1y2ChzWEJC/) | 105191844 | `5d0488acac729e567d6be9e9a0dabb212768a07cd12a6ba077a678b37fb2ff20` |
| [BepInEx 6.0.0-be.793+dbc82f0，Unity IL2CPP win-x64](https://builds.bepinex.dev/projects/bepinex_be) | 34339235 | `5b63d7d0e92a2448ccd13b738ff95ff1cc1026c6d718555d4df8e6c824953ac4` |
| [Unity 基础库 6000.0.77](https://unity.bepinex.dev/libraries/6000.0.77.zip) | 2464344 | `3f5d573f7187aabbc7d051562a86a7638a1d1c96d4a4db1109e4912390ecece1` |

网页工具能读取 r22 直接覆盖版，或上表第一项，任选一个。后两项仅三语言测试版需要。旧版离线合成器仍使用原 0.4 输入。请勿自行重新打包，校验值会改变。

## 浏览器生成的安装包

| 装法 | 字节 | SHA-256 |
| --- | ---: | --- |
| 中文覆盖版 | 114704840 | `b8370b84167bd451d4ab040b4eeabe3435e95aef6276984f33f1b9b6ef5be2db` |
| 三语言测试版 | 145505718 | `57a98c023006bc452b4d8564497643412df64851d67cda1b1185c823eb4f8071` |

Windows 用户可在 PowerShell 中使用 `Get-FileHash -LiteralPath '压缩包路径' -Algorithm SHA256` 查看文件摘要。无需把文件传到其他网站。下载的离线合成工具另有 [SHA256SUMS.txt](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r22/SHA256SUMS.txt)，不要把两类压缩包混在一起比较。

## 已完成的验证

- 在 Chrome 中分别打开网页版源文件和解压后的离线 HTML。两种装法都经实际选择文件、生成和保存。离线运行期间未发起网络请求。两种入口生成的同版 ZIP 逐字节一致。
- 用错误文件、大小不同的文件、同大小而内容已改动的文件验证拒绝逻辑。测试还检查了切换版本后旧的下载按钮会失效。
- 对合成包逐项做 ZIP CRC 校验，并在本地对照 r22 的基准安装包核对文件散列。覆盖版对应的 40 个游戏文件全部相同。三语言版写入 270 个文件，保留已安装的两个原版文件，合计 272 个文件相同。保留文件为 `global-metadata.dat` 和英文表 `efee23b31302080bad57fee47610036a.bundle`。原版游戏备份不随修订分发。
- 说明、文件清单和 ZIP 外层压缩方法与原工程内部包有区别，以上逐项比较的是供游戏读取的文件。
- 本次以文件验证为止。未以 r22 做完整实机启动、存读档、运行时切换语言、排版和通关检查。

## 维护说明

[合成逻辑](docs/engine.js) 使用浏览器的文件读取、SHA-256 和解压能力。它先校验整包，按预先核对的偏移读取 ZIP 条目。未改动项复用原包的压缩数据。中文表以解压后的文本差分和 LZ4 编码布局重建，字体与资源索引按差分更新，重新校验后再生成安装包。原始资源、完整译稿与内部校订工具未收录。

三语言切换由 [EDLanguages.cs](src/EDLanguages.cs) 提供。使用 BepInEx 的 IL2CPP 插件接口和游戏本机生成的 interop 引用，不需要玩家自行编译。所选环境可见于项目中的 [插件编译脚本](src/build-plugin.ps1)。

只想从仓库文件重新生成离线合成工具时，在仓库根目录使用 Python 3.10 或更新版本运行下列命令。此过程只需标准库，无需游戏文件。

```sh
python tools/bundle.py --dest dist
```

离线 HTML 中的脚本和样式做内联处理，内容安全策略按实际内容计算。不同 Python 或 zlib 版本生成的外层压缩结果可能不同，浏览器合成的游戏安装包按上表核对。
