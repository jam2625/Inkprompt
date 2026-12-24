[![墨唤笔记 Inkprompt — 墨迹即指令 · 手写归档、圈选问 AI、即时翻译与原页回查。](docs/assets/cover.png)](https://jam2625.github.io/Inkprompt/)

<div align="center">
  <strong><a href="https://github.com/jam2625/Inkprompt/releases/download/v0.4.12/Inkprompt-0.4.12.apk">下载安卓 APK ↓</a></strong>　 · 　<a href="https://jam2625.github.io/Inkprompt/">作品展示页 ↗</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#highlights">七项创新亮点</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#marks">试写一笔</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#try">在线试圈选</a>　 · 　<a href="https://jam2625.github.io/Inkprompt/#screens">实机画廊</a>
  <br><sub>Android 9.0 及以上　/　v0.4.12 可调试测试版　/　134 MiB</sub>
</div>

## 墨唤笔记 · Inkprompt

**墨迹即指令（Ink as API）**　｜　第二十届全国大学生软件创新大赛　｜　墨启创新团队

老师已经开始讲下一步，你只来得及在公式下面划一道线。下课打开公式本，公式和来源页码都在，点一下就能回到当时的推导。

墨唤笔记把平板上的手写标记变成操作指令：**笔形决定收进哪一本，位置决定收下哪一段。** 学生可以继续听课，不必停下来截图、粘贴、记页码。

## 七项创新亮点

| 创新方向 | 墨唤笔记的实现 |
| :--- | :--- |
| ⭐ **[墨迹即指令](https://jam2625.github.io/Inkprompt/#marks)** | 在定义旁画星、在公式下划线、在错题旁写感叹号，内容就会分别收入重点本、公式本和错题本。 |
| 🧠 **[圈选式 AI 提问](https://jam2625.github.io/Inkprompt/#try)** | 圈出公式、手写推导或讲义段落，对照原页向 AI 追问没看懂的那一步，不用重新输入公式。 |
| 🌐 **[即时翻译](docs/assets/region.jpg)** | PDF 正文可以划词翻译，图表和扫描页可以框选翻译。原文与译文并排显示，不用切换应用。 |
| 📚 **[智能归档](docs/assets/collect.png)** | 除自动归类外，还能用套索把原文和手写批注一起圈进重点本。收录后可以微调边界、改类或撤销。 |
| 🔗 **[原文动态关联](docs/assets/review.png)** | 从复习本一键回到原页。后来在收录范围内补写的推导，也会出现在复习条目中，不必重新截图。 |
| 🎙️ **[笔迹与录音关联](https://jam2625.github.io/Inkprompt/#replay)** | 开启课堂录音后，笔迹会关联录音时间点。复习时按笔迹回听当时的讲解，无需来回拖动进度条。 |
| ✍️ **[复习与巩固](docs/assets/practice.jpg)** | 遮住原解，独立重做错题，再逐步揭开对照。标记「已掌握」后，下次可只看「待复习」的题目。 |

[在展示页逐项体验 →](https://jam2625.github.io/Inkprompt/#highlights)　　手写归档可离线使用。AI 提问与翻译需配置模型服务，网页使用预设示例。

## 从课堂标记到课后复习

### 01　随手标记，自动归档

识别后，收录提示会出现在原页。你可以直接继续写，也可以打开预览调整范围。即使撤销收录，原页笔迹也会保留。

[![平板界面：定义旁的标记触发重点收录，可在原页查看收录范围](docs/assets/collect.png)](docs/assets/collect.png)

[试写标记 → 回到原页 → 补写一行，看看复习本如何更新](https://jam2625.github.io/Inkprompt/#marks)

### 02　有疑问，圈出没看懂的那一步问 AI

读到 *the slope of the tangent line*，你想知道的也许不只是「切线斜率」怎么翻译，而是**为什么导数就是切线的斜率**。

用套索选出一行公式或一段手写推导，在「问问 AI」里选择「AI 讲解」，针对选区继续追问。左边保留原页，右边显示回答，拖动中间的手柄就能给较长的推导腾出空间。

[![实机示例：左侧是讲义里的不等式，右侧回答“这个公式是什么意思？”](docs/assets/explain.png)](docs/assets/explain.png)

[查看问答与资料范围选择界面](docs/assets/assistant.jpg)　·　[在线体验选区追问 →](https://jam2625.github.io/Inkprompt/#try)

### 03　即时翻译：正文划词，图表框选

英文 PDF 中可选取的文字，用「划词翻译」；嵌在图里、没法逐个复制的术语，用「框选翻译」。译文在右侧展开，读者可以直接对照原句、公式和图示。

| 划词翻译 · 卷积的定义 | 框选翻译 · 图中的四组术语 |
| :---: | :---: |
| [![划选正文中的卷积定义，右侧显示译文](docs/assets/translate.jpg)](docs/assets/translate.jpg) | [![框选图中四组术语，在右侧查看译文](docs/assets/region.jpg)](docs/assets/region.jpg) |

### 04　课后从重点本回到原页，接着当时的思路写

用套索圈住定义、公式或批注，点「收入重点本」。复习时按学科、笔记或掌握状态筛选，点「回到原页」看前后文。后来补写在收录范围里的批注，也能在重点本看到。

[![实机示例：重点本展示第 25 页的定义、公式和回到原页入口](docs/assets/review.png)](docs/assets/review.png)

**回听和重做**　如果上课时开启了录音，可以按笔迹对应的时间点回听讲解。复习错题时，先遮住原解动笔重做，再逐步揭开对照。

[查看错题重做](docs/assets/practice.jpg)　·　[浏览六张实机画面](https://jam2625.github.io/Inkprompt/#screens)

## 安卓下载与试用

<p align="left"><a href="https://jam2625.github.io/Inkprompt/#download"><img src="docs/assets/download.png" width="150" alt="扫描二维码，打开安卓下载页"></a></p>

**[下载 Inkprompt-0.4.12.apk](https://github.com/jam2625/Inkprompt/releases/download/v0.4.12/Inkprompt-0.4.12.apk)**　·　[版本说明与文件校验](https://github.com/jam2625/Inkprompt/releases/tag/v0.4.12)　·　[无需安装，直接体验](https://jam2625.github.io/Inkprompt/#marks)

- Android 9.0 及以上，建议使用平板与手写笔。请使用非敏感测试资料，更新前先导出备份。暂不提供 iOS 版。
- 本地书写、PDF 批注、收录和回查无需联网。**AI 讲解和翻译需要自行配置模型服务与 API Key**，可能产生费用。涉及图像时需支持视觉输入。问题、相关对话和选定资料会发送给配置的服务商，自由提问默认不附加当前 PDF。
- 网页使用固定例题、预设问答和译文，不调用真实 AI 服务。首图为功能示意，实机截图中部分位置带有操作标注。

## 技术实现

- **手写识别在本机完成。** 对笔迹重采样并做点云匹配，结合几何特征、落笔位置和相邻内容确定收录区域。例如，识别题目左侧的感叹号时，还要排除紧跟在文字后的普通标点。
- **复习条目关联原页。** Room 记录来源页、区域与笔迹关系。原处补写后，复习时可以看到范围内的新批注；录音开启期间，笔迹另有对应的录音时间点。
- **AI 按需调用。** 使用 Kotlin、Jetpack Compose 和 AndroidX Ink 实现书写与分屏交互。PDF 优先提取文字，手写内容和扫描图像可以按选区渲染，交给支持图像输入的模型处理。

本仓库提供[展示网站源码](docs/)、实机画面和安卓测试安装包。Android 应用工程由团队私下维护。Release 中的 Source code 是展示网站源码，不是安装包。
