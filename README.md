# 泰语字母学习 · Thaiaphabet

**线上网站：** https://candjcn.github.io/Thaiaphabet/

- 课堂教学：https://candjcn.github.io/Thaiaphabet/#/classroom/L1
- 速查页面：https://candjcn.github.io/Thaiaphabet/#/reference
- 学生课程由首页进入；课堂可复制指定课程的学生链接。

## 本地启动

需要 Node.js 22 或更新版本，执行：

```sh
npm ci
npm run dev
npm run build
node --test tests/*.test.mjs
npm run preview
```

Vue 3 + Vite + Tailwind CSS。课程数据在 `src/data/lessons.js`，音频在 `public/audio/`，原有 Firebase 登录和云进度配置在构建环境中提供。未配置 Firebase 时仍可在本地学习。课堂模式不写学生课程成绩。

## 部署

向 main 推送会触发 GitHub Actions 的 GitHub Pages 构建和部署；Vite base 为 `/Thaiaphabet/`。课程包含 15 个字母与拼读课、4 个声调课。教学参考：泰国法政大学 ThaiARC (https://www.thaiarc.tu.ac.th/thai/thindex.htm)。现有 WAV 的音质和逐条发音仍需人工校听。全部课程整句统一使用本地 Google MP3；单词和字母仍保留已有录音优先策略。整句音频不回退到旧 WAV 或设备 TTS。

## 字母书写引导

笔顺几何数据来自 [thai-stroke-engine](https://github.com/KamaruSama/thai-stroke-engine/tree/ed05dc4dd694682cbe0c770347220425dde64033/data)（Khemmanat Nontasorn (Kamaru) / LikeZara， [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。从源数据提取字形路径、包围盒和提笔标记，并以网站自己的动画、书写界面呈现。覆盖 44 个辅音数据；课程仍按原有规则排除弃用字符。源数据状态为 designed，非官方审定笔顺；可由授课者逐字校核。学生和课堂共用书写组件，动画不会擦除已有手写笔迹。

本地修正：ณ 的源轨迹未完成，依据 [Geng Maak 书写说明](https://phaasaathai.com/en/letters/neen/) 和 [ThaiPod101](https://www.thaipod101.com/lesson/oneminute-thai-alphabet-70-lesson-70-%E0%B8%93-naaw-neen?lp=243) 的连笔说明，以同一数据集的 ถ、น 形态为基础补全右侧闭环与末尾向上竖画；ศ 将空的移动标记并入实际第二笔。已将这两个字的状态标为 locally-corrected。

## 泰语教学字体

全站泰文字形采用 Noto Serif Thai（传统带圈印刷体，常规及粗体），字体从本地托管的 WOFF 文件加载（由 Noto Serif Thai 原始 TTF 无损转换），覆盖泰语辅音、元音、声调及占位符。仅调整泰语字形；中文界面保留 Noto Sans SC，笔顺演示仍按独立手写轨迹显示。字体版权 Google Inc.，授权 SIL OFL 1.1，详见 `public/fonts/OFL.txt`。

ฮ 保留原始笔顺数据的椭圆卷尾形式，一笔连写；它与 Noto Serif Thai 印刷字体的简化卷尾存在字形差异。临摹以传统手写法为准。参考：[泰国陶公府教育地区办事处书写手册](https://e-activity.narathiwat1.go.th/e_activity/newsfile/5422/1511237859.pdf)（第 15 页，序号 37）。

## 辅音名称发音与拼读规则

历史备用录音库包含 44 个辅音，每个辅音各有三种独立的 MP3：完整名称、单独字母名称音和单独例词。文件位于 `public/audio/letters/`，由 [PyThaiNLP MakHamTTS Paradee 泰语语音模型](https://huggingface.co/pythainlp/MakHamTTS/tree/428227e/paradee_thai)（Apache-2.0）基于明确的音素与声调序列生成，并保留音首音尾静音；不是裁剪旧音频，也不是第三方真人录音。音素来源清单为 `scripts/letter-pronunciation.json`，生成脚本为 `scripts/generate-letter-audio.py`（需匹配的 ONNX 模型、词汇配置、numpy、onnxruntime 与 ffmpeg 或 imageio-ffmpeg）。生成清单记录音素、时长和 SHA-256。已作文件完整性及映射检查，尚需泰语母语者逐一校听，尤其是同音字母和多音节例词。原有单词/句子录音仍可使用；缺少真人录音的例词优先使用 Google 合成 MP3。

课程中新增 19 个拼读规则环节，按已识认的字符和规则循序渐进安排 146 个实例；前 18 课每课新增 6 道规则题，最后一课提供规则总表、28 个实例、32 道综合规则题（另有原有词义与声调题）。规则以标准泰语基本拼读为主，特殊词需查词典；教学依据参考 ThaiARC。原有 452 项拼读材料、180 句口语与笔顺轨迹保留。

### 真人教材录音（优先）

完整名称优先使用 [DLI Thai SOLT](https://www.fsi-language-courses.org/thai/courses/dli-thai-solt-course/) Module 1 Lesson 1 Homework Activity 1 的原始教学录音（归档标记课程为公有领域），覆盖 42 个现用辅音；17 个有明确低能量边界的名称另提取字母音及例词音，其余独立音和两个弃用字母使用 Google 合成 MP3，界面逐项标明。源文件为 `Thai Hw Audio/01 Track 1.wma`，SHA-256 为 `7f28cef5874519579c898b17e799480be92ac447524dea82151e58d9afc16eb9`。原声仅按时间段提取并转换为 MP3，孤立音加静音边界，不修改音高、语速。依据教材顺序、自动语音识别及波形低能量间隔检查；尚未进行母语者逐字听审。可复现提取脚本：`scripts/extract-native-letter-audio.py`，时间段见 `scripts/native-letter-spans.json`，完整性见 `public/audio/native-letters/manifest.json`。未找到 ThaiARC 的公开转载许可，因此不复制该站音频。

声调速查页（`/#/reference?tab=tones`）补充按中、高、低辅音分组的 21 种无声调符号公式和 8 种常规有符号公式、29 个可试听的例词。与课程共用声调计算逻辑，另外列出五个活尾音和三个死尾音、常见引导及真复辅音。术语清尾/浊尾仅对应用户教学图的记忆法，不等同于语音学清/浊音。

Azure 语音试听：`/azure-tts-preview.html` 比较 ReelSpeak 的 Azure Premwadee 与 Achara 女声，共 28 个独立样本；与现有录音及 DLI 完整名称对照。试听不改变正式课程的音频选择；MP3 来源、时长与 SHA-256 见 `public/audio/azure-preview/manifest.json`。

### Google Cloud TTS 批量替换

授课者试听选择了 ReelSpeak 的 Google Cloud Gemini 2.5 Flash TTS / Kore 女声（自然、稍慢）。使用以下流程生成独立音频，保留 DLI 真人录音和已有 WAV 文件：

1. `node scripts/plan-google-audio.mjs > inventory.json` 按当前 19 课内容生成去重清单。
2. 在具有 ReelSpeak backend、Google Cloud 凭据和 ffmpeg/ffprobe 的受授权环境中执行 `python scripts/generate-google-audio.py inventory.json output/google-audio --backend /path/to/reelspeak/backend`。可用 `--limit 3` 先试运行。脚本使用 ReelSpeak 的现有 Google Cloud provider 和固定音色；每条单独请求，不从长音频切分。
3. 将生成的 MP3 与同名 JSON 校验回执传入站点工作目录，执行 `node scripts/finalize-google-audio.mjs output/google-audio`。缺少任何文件、SHA-256 不匹配、有效发声时长明显异常或音频边界疑似有声都会拒绝激活。
4. 校听容易读错的声调、短长元音、独立字母和多音节单词，运行 `node --test tests/*.test.mjs` 和 `npm run build` 后才部署。

生成的 MP3 和审计清单位于 `public/audio/google-tts/`；每条音频都保留原始 Google 返回的全部 PCM，并额外添加音首约 120ms、音尾约 220ms 静音。技术检测能发现部分时长异常和疑似截断，不能替代母语者的逐条发音验收。此实现不在网页中存放 Google 凭据，不给学生发起实时合成请求。
