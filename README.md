# 元素命运（Elements Destiny）1.0.37 · 简体中文补丁 r25

适用 [Steam 版 1.0.37](https://store.steampowered.com/news/app/1635500/view/1852363463754847)。**只想玩中文，下载覆盖版即可。两版译文相同，选一个安装。**

| 直接下载 ZIP | 适用平台 | 游戏里选 |
| --- | --- | --- |
| **[中文覆盖版（推荐） · 101.1 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r25/Elements_Destiny_1.0.37_r25_Chinese_Overlay.zip)** | Windows 64 位、Steam Deck（Proton） | English，显示中文 |
| [三语言版（测试） · 130.5 MiB](https://github.com/TianGetsuKin/elements-destiny-zh/releases/download/r25/Elements_Destiny_1.0.37_r25_Trilingual_Windows.zip) | Windows 64 位，保留英语和德语 | 简体中文 |

## 安装

1. 退出游戏，备份存档和游戏目录。在 Steam 库右键游戏，选「管理 → 浏览本地文件」。
2. 解压 ZIP，打开「覆盖到游戏目录」，把里面的全部内容复制到 `Elements Destiny.exe` 旁，合并文件夹并替换同名文件。
3. 启动游戏，打开 **System → General → Language**，按上表选择语言。标题画面应能看到「新游戏」。

Steam Deck 请用 Proton 运行 Windows 版。三语言版已包含插件，第一次启动可能稍慢。

## r25 更新

汉化包含菜单、剧情对白、任务、物品、技能、状态和解谜提示等文字。本次适配 1.0.37，保留官方的战斗调整。

- 新增「巨型钻石」的名称和说明，修正弗里茨的徽章和笔记里的两处地点。
- 修正玛琳的「压制护符」说明。反复对敌人施加同一种状态时，对应的基础抗性最多提高一次。
- 第九章推箱子的提示已跟随新版调整，删去等待大浪和原地站定的要求。

<details>
<summary>此前的汉化改动（已包含）</summary>

- 校订剧情对白、旅店闲聊和任务提示。推石块时，提示会说明要把石块推进对应的坑里。「熟练度」改为「灵巧」，相关装备和技能说明也一并调整。
- 补译「轻松逃跑」、路牌和解谜提示，补齐字形。「谵妄」改为「恍惚」。
- 写清莉娅「电荷吸引」的效果。正极回 HP，负极回 TP，磁场两者都回。修正部分敌人技能的属性积累和解除条件。战斗数值没有改动。

</details>

## 常见问题

**没看到中文怎么办？**

覆盖版选 English。三语言版选「简体中文」，并确认 `winhttp.dll` 和 `Elements Destiny.exe` 在同一层。

**覆盖安装后出错怎么办？**

先在 Steam 库右键游戏，选「属性 → 已安装文件 → 验证游戏文件的完整性」。确认游戏是 1.0.37 后，再覆盖安装一次。

**能继续用原存档吗？**

补丁不含存档。建议先备份，确认读档正常后再保存。存档位置见包内说明。

**怎么还原或换另一版？**

退出游戏，恢复同版本的备份，或在 Steam 验证游戏文件完整性。三语言版还需移走本补丁新增的 BepInEx、dotnet、winhttp.dll、.doorstop_version 和 doorstop_config.ini。与其他模组共用的文件请从备份恢复。

**游戏又更新了怎么办？**

先核对标题画面的版本号。若已高于 1.0.37，请先看发布页的适用说明，避免把旧文件覆盖回去。

## 适用版本与测试范围

Steam Build 27616243 和 27628613 的 Windows 文件相同。Windows 无窗口测试中，两版均读到中文主菜单，三语言版重启后仍选中简体中文。本轮未检查画面排版、读档和实战，Steam Deck 尚未实测。 [核对记录](https://github.com/TianGetsuKin/elements-destiny-zh/blob/r25/VERIFY.md) · [反馈问题](https://github.com/TianGetsuKin/elements-destiny-zh/issues)

原汉化由 [aaaewawea](https://www.bilibili.com/video/BV1y2ChzWEJC/) 制作。TianGetsuKin 沿用原译稿、字体和排版，使用 AI 辅助对照英德文校订。字体和插件许可随包附上。

<details>
<summary>两个压缩包的 SHA-256</summary>

- 中文覆盖版　`748b134eedb7492868785723b69a1a98ce7ceecbc888c5fab1f984f5da52d02a`
- 三语言版　`7385f15474e766f54416bebb1942c7502de32286d168f63ab43ae323e9addaf7`

</details>

[发布页](https://github.com/TianGetsuKin/elements-destiny-zh/releases) · [语言插件源码](src/EDLanguages.cs)
