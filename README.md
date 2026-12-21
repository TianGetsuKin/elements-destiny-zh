# 元素命运（Elements Destiny）1.0.36 · 简体中文补丁 r24

适用 Steam [1.0.36](https://store.steampowered.com/news/app/1635500/view/1852363463744063) · Build 27547206。**只想玩中文，下载第一行即可。** 两版译文相同，选一个安装。

| 直接下载 ZIP | 适用平台 | 游戏里选 |
| --- | --- | --- |
| **[中文覆盖版（推荐）· 101.1 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r24/Elements_Destiny_r24_Chinese_Overlay_Build27547206.zip)** | Windows 64 位、Steam Deck（Proton） | English，显示中文 |
| [三语言版（测试）· 130.5 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r24/Elements_Destiny_r24_Trilingual_Build27547206.zip) | Windows 64 位，保留英语和德语 | 简体中文 |

## 安装

1. 退出游戏，在 Steam 库右键游戏，选「管理 → 浏览本地文件」。备份存档和游戏目录。
2. 解压选好的 ZIP，把「覆盖到游戏目录」里的全部内容复制到 `Elements Destiny.exe` 旁，合并文件夹并替换同名文件。
3. 启动游戏，打开 **System → General → Language**，按上表选择语言。三语言版已包含插件，首次启动可能稍慢。

## 更新内容

- 校订剧情对白、旅店闲聊和任务提示。推石块时，提示会说明要把石块推进对应的坑里。「熟练度」改为「灵巧」，相关装备和技能说明也一并调整。
- 补译「轻松逃跑」、路牌和解谜提示，补齐字形。「谵妄」改为「恍惚」。
- 写清莉娅「电荷吸引」的效果。正极回 HP，负极回 TP，磁场两者都回。修正部分敌人技能的属性积累和解除条件。战斗数值没有改动。

## 常见问题

**没看到中文怎么办？**

覆盖版请选 English。三语言版请确认 `winhttp.dll` 和 `Elements Destiny.exe` 在同一层，两版都应能在标题画面看到「新游戏」。

**怎么还原或换另一版？**

退出游戏，放回安装前的备份，或在 Steam 验证完整性。三语言版还要移走本补丁新增的 `BepInEx`、`dotnet`、`winhttp.dll`、`.doorstop_version` 和 `doorstop_config.ini`。和其他模组共用的文件请从备份恢复。

**覆盖安装后有问题怎么办？**

先按上面的方法移走新增插件。在 Steam 库右键游戏，选「属性 → 已安装文件 → 验证游戏文件的完整性」。确认游戏版本匹配，再覆盖安装一次。

**能继续用原存档吗？**

补丁不包含存档。建议先备份，确认读档正常后再保存。存档位置见包内说明。

已在 Windows 核对三语言版、在 Steam Deck 核对覆盖版的安装文件，未逐章通关。[核对记录](https://github.com/TianGetsuKin/elements-destiny-zh/blob/main/VERIFY.md) · [反馈问题](https://github.com/TianGetsuKin/elements-destiny-zh/issues)

原汉化由 [aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) 制作。本补丁沿用原译稿、字体和排版，TianGetsuKin 使用 AI 辅助对照英文和德文校订。 字体及插件许可随包附上。

<details>
<summary>两个压缩包的 SHA-256</summary>

- 中文覆盖版　`8a806c0b912357bf977c3846207983be6d3d8ea8d569bd2119932e28fbc8ec55`
- 三语言版　`8ce437b572df43c84a4fac06e515392b8242362494b60cfec5a88e269cf0d521`

</details>

[发布页](https://github.com/TianGetsuKin/elements-destiny-zh/releases) · [语言插件源码](src/EDLanguages.cs)
