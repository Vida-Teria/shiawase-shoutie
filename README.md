# 吃饱睡足 · 药膳手帖

> 像日剧《吃饱睡足等幸福》（しあわせは 食べて 寝て 待て）那样，顺着四季与身体的状态，温柔学一点药膳与食养。

一个纯静态、无依赖的中文食养手帖网站，兼容 iPhone Safari、安卓 Chrome 与桌面浏览器。米白纸感、抹茶绿与暖陶土配色，手绘热汤插画，像一本随身的小手帖。

![预览](assets/cover.png)

## 在线访问

- WorkBuddy 托管分享版：<https://a2731b1d8d87961b4.app.workbuddy.host/?sharecode=OLPP7W5UCE>
- GitHub Pages：启用 Pages 后为 `https://<你的用户名>.github.io/shiawase-shoutie/`

## 内容有什么

| 模块    | 内容                                                                  |
| ----- | ------------------------------------------------------------------- |
| 四季食养  | 春 / 夏 / 长夏 / 秋 / 冬五季，每季含食养原则、宜吃与少吃清单、当季茶饮、节气吃什么                     |
| 身心状态  | 18 个专题（压力、失眠、掉发、情绪、更年期、运动过量、白天嗜睡、脑雾、敏感等），每章含机制、宜吃、少吃、推荐一碗、生活照顾、就医提示 |
| 食材图鉴  | 206 味，以上海市区菜场常见的河鲜、时令青菜、豆制品、菌菇与本帮干货为主体，共 11 类                       |
| 汤方食谱  | 57 道，含 9 道剧中原型与腌笃鲜、雪菜黄鱼汤、酒香草头等本帮家常                                  |
| 今日一膳  | 按当天日期与节气推荐，同日固定、次日自动换一碗，可预览前后几日                                     |
| 药膳小助手 | 默认基于站内知识库对症问答，也支持在设置里接入自己的 OpenAI 兼容 API（密钥只存本机）                    |
| 食养手账  | 收藏与每日饮食小记，仅保存本机浏览器                                                  |

## 目录结构

```
.
├── index.html               # 页面（开发用，引入外部 css/js）
├── styles.css               # 样式
├── app.js                   # 交互逻辑
├── data.js                  # 四季、18 个状态专题、每日节奏
├── data-food.js             # 基础食材与汤方
├── data-shanghai-ing.js     # 上海菜场食材扩充
├── data-shanghai-rec.js     # 本帮家常汤方
├── dist/index.html          # 单文件离线版（样式、数据、脚本全内嵌）
├── assets/cover.png         # 展示图
└── README.md
```

## 本地运行

不需要构建，也没有外部依赖。浏览器直接打开 `index.html` 即可，或起一个本地静态服务：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

iPhone 上想离线分享，直接发 `dist/index.html` 即可。

## 浏览器支持

- **iPhone Safari**：打开后「分享 → 添加到主屏幕」，像 app 一样使用
- **安卓 Chrome**：右上角菜单 → 「添加到主屏幕」
- 桌面 Chrome / Edge / Firefox / Safari 均可正常访问

## 部署到 GitHub Pages

1. 把本仓库推到 GitHub（仓库名如 `shiawase-shoutie`）
2. 打开仓库 **Settings → Pages**
3. **Build and deployment** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存
4. 等待一两分钟，访问 `https://<你的用户名>.github.io/shiawase-shoutie/`

改内容时主要改 `data*.js`；若需要更新单文件版 `dist/index.html`，把各源文件内联进去即可。

## 说明

- 站内内容仅供日常食养参考，不能替代医生诊断与处方。
- 收藏、手账与 API 密钥只存储在访问者本机浏览器，站点不收集任何数据。
- 部分传统食养说法属于经验范畴，请在了解自身体质与病情、必要时咨询医生后再尝试。

## 作者

vida teria
