[![墨唤笔记 Inkprompt — 圈出疑问，留下重点。圈选问 AI、即时翻译与重点收录。](docs/assets/cover.png)](https://jam2625.github.io/Inkprompt/)

<div align="center">
  <strong><a href="https://github.com/jam2625/Inkprompt/releases/download/v0.4.12/Inkprompt-0.4.12.apk">下载安卓 APK ↓</a></strong>　 · 　<a href="https://jam2625.github.io/Inkprompt/">作品展示页 ↗</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#try">在线试圈选</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#screens">实机画廊</a>
  <br><sub>Android 9.0 及以上　/　v0.4.12 可调试测试版　/　134 MiB</sub>
</div>

## 墨唤笔记 · Inkprompt

读到英文讲义里的 *the slope of the tangent line*，你想知道的也许不只是「切线斜率」怎么翻译，而是**为什么导数就是切线的斜率**。

**不用截图切换应用，也不用把公式重新打一遍。** 在讲义上圈出卡住的那一步，向 AI 追问；遇到陌生术语，划词或框选，译文就在原文旁边。把这段推导收入重点本，复习时点一下，就能回到原页，看到当时的手写批注。

**墨启创新团队**　/　第二十届全国大学生软件创新大赛　/　Android 平板手写笔记应用

## 一页讲义，三种用法

### 01　圈选问 AI：只问没看懂的那一步

用套索选出一行公式或一段手写推导，在「问问 AI」里选择「AI 讲解」，针对选区继续追问。左边保留原页，右边显示回答，拖动中间的手柄就能给较长的推导腾出空间。

[![实机示例：左侧是讲义里的不等式，右侧回答“这个公式是什么意思？”](docs/assets/explain.png)](docs/assets/explain.png)

[查看问答与资料范围选择界面](docs/assets/assistant.jpg)　·　[在线体验选区追问 →](https://jam2625.github.io/Inkprompt/#try)

### 02　即时翻译：正文划词，图表框选

英文 PDF 中可选取的文字，用「划词翻译」；嵌在图里、没法逐个复制的术语，用「框选翻译」。译文在右侧展开，读者可以直接对照原句、公式和图示。

| 划词翻译 · 卷积的定义 | 框选翻译 · 图中的四组术语 |
| :---: | :---: |
| [![划选正文中的卷积定义，右侧显示译文](docs/assets/translate.jpg)](docs/assets/translate.jpg) | [![框选图中四组术语，在右侧查看译文](docs/assets/region.jpg)](docs/assets/region.jpg) |

### 03　收入重点本：保留原文，也保留位置

用套索圈住定义、公式或批注，点「收入重点本」。复习时按学科、笔记或掌握状态筛选，点「回到原页」看前后文。后来补写在收录范围里的批注，也能在重点本看到。

[![实机示例：重点本展示第 25 页的定义、公式和回到原页入口](docs/assets/review.png)](docs/assets/review.png)

### 课堂快捷标记

老师讲得快时，不必每次都打开菜单。用三种笔迹把内容分送到不同的复习本，收录后还能微调边界、改类或撤销。

| 在原页上 | 收到哪里 | 复习时 |
| :--- | :--- | :--- |
| 在定义旁画五角星 | **重点本** · 相邻段落 | 回到原页核对推导 |
| 在公式下画下划线 | **公式本** · 上方公式 | 核对符号说明和适用条件 |
| 在题目旁写感叹号 | **错题本** · 对应题目 | 遮住答案，重做后逐步对照 |

[试试三种标记](https://jam2625.github.io/Inkprompt/#marks)　·　[查看收录边界](docs/assets/collect.png)　·　[查看错题重做](docs/assets/practice.jpg)

## 安卓下载与试用

<p align="left"><a href="https://jam2625.github.io/Inkprompt/#download"><img src="docs/assets/download.png" width="150" alt="扫描二维码，打开安卓下载页"></a></p>

**[下载 Inkprompt-0.4.12.apk](https://github.com/jam2625/Inkprompt/releases/download/v0.4.12/Inkprompt-0.4.12.apk)**　·　[版本说明与文件校验](https://github.com/jam2625/Inkprompt/releases/tag/v0.4.12)　·　[无需安装，直接体验](https://jam2625.github.io/Inkprompt/#try)

- Android 9.0 及以上，建议使用平板与手写笔。请使用非敏感测试资料，更新前先导出备份。暂不提供 iOS 版。
- 本地书写、PDF 批注、收录和回查无需联网。**AI 讲解和翻译需要自行配置模型服务与 API Key**，可能产生费用。涉及图像时需支持视觉输入。问题、相关对话和选定资料会发送给配置的服务商，自由提问默认不附加当前 PDF。
- 网页使用固定例题、预设问答和译文，不调用真实 AI 服务。首图为功能示意，实机截图中部分位置带有操作标注。

## 技术实现

- **选区与分屏**　使用 Kotlin、Jetpack Compose 和 AndroidX Ink 管理手写与页面交互。PDF 优先提取文字，图像任务按选区渲染原页内容，供相应的模型处理。
- **本地笔迹识别**　对笔画重采样，使用点云匹配和几何条件区分手写标记与普通笔迹，再结合字高、行距和位置判断收录范围。
- **原页关联**　用 Room 保存来源页、区域与关联笔迹。复习条目可回查原文，不需要每次修改后重新截图。

本仓库提供[展示网站源码](docs/)、实机画面和安卓测试安装包。Android 应用工程由团队私下维护。Release 中的 Source code 是展示网站源码，不是安装包。
