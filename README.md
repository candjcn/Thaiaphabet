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

向 main 推送会触发 GitHub Actions 的 GitHub Pages 构建和部署；Vite base 为 `/Thaiaphabet/`。课程包含 15 个字母与拼读课、4 个声调课。教学参考：泰国法政大学 ThaiARC (https://www.thaiarc.tu.ac.th/thai/thindex.htm)。现有 WAV 的音质和逐条发音仍需人工校听。当前 4 个独立词（กา、ตก、จาก、นี้）未找到 WAV，保留设备 TTS 回退。
