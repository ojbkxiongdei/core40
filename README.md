# CORE40 居家腹肌训练

[访问在线版](https://ojbkxiongdei.github.io/core40/) · [下载离线单文件](https://github.com/ojbkxiongdei/core40/raw/refs/heads/gh-pages/CORE40.html)

面向想从零开始训练的中年男性。一套 12 周的居家计划，包含核心练习、全身力量、低冲击有氧和恢复。第 1 天是 12 分钟核心激活课。体脂、肌肉量和个体差异都会影响腹肌的可见程度，12 周只表示计划周期。

## 打开网站

- 下载后用浏览器打开 `CORE40.html`。照片、字体、课程和动作示意均已打包。
- 训练计划从首次打开当天开始，按本地日历推进。要重练或跳回某一天，可在「训练计划」里选择「调整进度」。
- 「训练详情」可修改本次训练的难度。点击头像进入「训练设置」，可以切换默认难度和语音。中文语音依赖设备与浏览器支持。
- 计时开始前有 10 秒准备时间。切换到后台会自动暂停。提前结束可以保留部分记录，直接关掉页面会丢失本次尚未结束的跟练。
- 完成度统计 72 节计划课，休息日自选练习、精选课程、单项练习和部分完成的跟练单独计入训练记录。
- 收藏、设置、体重、腰围和跟练记录使用当前浏览器的 localStorage。不同网址、浏览器和设备之间无同步。移动文件、改名、无痕浏览或清除站点数据可能使本地记录不可用。需要长期记录时请固定同一个访问地址。

## 本地开发

使用 Node.js 22.13+ 和 npm。安装依赖运行 `npm ci`，开发时使用 `npm run dev`。执行 `npm test` 核对计划、课时和计时逻辑。执行 `npm run build` 完成类型检查并生成 dist 目录。部署静态站点时以 dist/index.html 为入口，dist/CORE40.html 是额外的离线单文件。

GitHub Pages 从 `gh-pages` 分支根目录发布。更新网站时，先在 `main` 上测试和构建，再将 `dist/` 的内容和空文件 `.nojekyll` 一起提交到 `gh-pages`。仅推送 `main` 不会更新线上页面。

## 调研与取舍

| 参考产品 | 观察到的功能 | 本项目的使用方式 |
| --- | --- | --- |
| [Keep](https://apps.apple.com/cn/app/id952694580) | 课程跟练与围度、体重记录 | 课程结束记录实际时长，在进度页查看腰围和体重趋势 |
| [Nike Training Club](https://www.nike.com/jp/en/ntc-app) | 多周计划和徒手课程 | 分三个阶段递进，每周给出明确的当日动作与恢复安排 |
| [Freeletics](https://help.freeletics.com/hc/en-us/articles/360003933780-Adapt-your-Bodyweight-training-session) | 根据环境与当天状态调整训练 | 选用低冲击动作，轻松模式用更短的发力时间和更易完成的动作 |

## 训练设计依据

- [世卫组织身体活动与久坐行为指南](https://iris.who.int/bitstream/handle/10665/336656/9789240015128-eng.pdf#page=42)建议从少量运动起步，逐步增加活动量。计划内的短课可搭配快走等日常活动。
- [梅奥诊所的核心练习](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/core-strength/art-20546851)和 [NHS 居家力量练习](https://www.nhs.uk/live-well/exercise/strength-exercises/)用于核对臀桥、靠墙俯卧撑等基础动作。[NHS 热身说明](https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/)提供运动前的安全提示。
- [梅奥诊所关于男性腹部脂肪的说明](https://www.mayoclinic.org/healthy-lifestyle/mens-health/in-depth/belly-fat/art-20045685)解释了单练腹肌对减少腹部脂肪的局限。网站同时提供运动、饮食和进度记录。
- 饮食页参照[《中国居民膳食指南（2022）》核心准则](https://wjw.beijing.gov.cn/xwzx_20031/xwfb/202610/t20261021_4913349.html)，提供家常搭配示例。

课程编排和插画是本项目的通用训练示例，未经针对个人的医疗评估。遇到疼痛或不适应当停止训练。有伤病、慢性病或近期手术史时请先咨询医生。

## 工程结构

训练计划与动作数据位于 `src/training.ts`，计时逻辑位于 `src/timer.ts`。动作演示使用本地 SVG。照片使用内置 ImageGen 生成，见[图片路径与提示词](docs/visuals.md)。构建产物包含所用开源库与字体的许可文本。
