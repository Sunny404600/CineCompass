# CineCompass

> **Travel Cinema Guide** — 面向国际旅客的电影搜索与影院导览平台

[线上地址](https://sunny404600.github.io/CineCompass/) · [产品文档](./CineCompass-Product-Documentation.docx)

---

## 项目简介

CineCompass 是一款专为出国旅行的电影爱好者打造的 Web 应用。当用户身处异国他乡、语言不通时，仍能通过本平台快速搜索当地正在上映的电影、查看电影详情、浏览附近影院信息、查看影厅真实图片、选择座位并完成选票，同时在社区中与其他影迷交流。

视觉设计灵感来源于电影《布达佩斯大饭店》，采用红金奶油色调营造复古影院氛围，同时融入 Apple 式极简留白，兼顾美学与可用性。

## 核心功能

| 功能 | 描述 |
|------|------|
| **电影搜索** | 关键词实时搜索 + 分类筛选（热门/高评分/即将上映/正在播放） |
| **电影详情** | 背景大图、剧情简介、演员表、预告片、相似推荐 |
| **影院列表** | 8 城市筛选、11 家影院卡片、地址评分营业时间、影厅类型（IMAX/Dolby/4DX） |
| **座位选择** | 10×14 座位矩阵、VIP 分区、字母拼词图案（CINE/MOVIE/LUXE）、实时计价、票根动画 |
| **影厅照片** | 影厅真实环境照片、灯箱大图浏览、影厅规格参数 |
| **社区交流** | 发帖/回复/点赞、5 大分类（影评/讨论/推荐/提问/资讯）、3 种排序 |
| **双语界面** | 中英文一键切换，基于 localStorage 持久化 |

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | React 18 + React Router 6 |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS 3.4 + 自定义设计系统 |
| 路由 | 嵌套路由 + React.lazy 懒加载 |
| 国际化 | React Context + localStorage |
| 数据 | TMDB API（可选）+ 内置 Mock 数据自动降级 |
| 部署 | GitHub Pages + GitHub Actions CI/CD |

## 快速开始

### 环境要求

- Node.js >= 18（推荐 20.x）
- npm >= 9

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/Sunny404600/CineCompass.git
cd CineCompass

# 安装依赖
npm install

# 启动开发服务器（默认端口 5180）
npm run dev

# 访问 http://localhost:5180
```

### 生产构建

```bash
# 构建生产版本（输出到 dist/）
npm run build

# 本地预览生产构建
npm run preview
```

## 环境变量

| 变量名 | 必填 | 说明 |
|--------|------|------|
| `VITE_TMDB_API_KEY` | 否 | TMDB API 密钥。配置后启用真实电影数据搜索；未配置时使用内置 Mock 数据 |

在项目根目录创建 `.env`：

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

> 申请地址：https://www.themoviedb.org/settings/api（免费）

## 部署

项目通过 **GitHub Actions** 自动部署到 **GitHub Pages**：

- **触发条件**：push 到 `main` 分支 / 手动触发 `workflow_dispatch`
- **构建命令**：`npm ci && npm run build -- --base /CineCompass/`
- **工作流文件**：`.github/workflows/deploy.yml`
- **线上地址**：https://sunny404600.github.io/CineCompass/

> **首次部署注意**：需在 GitHub 仓库 Settings → Pages → Source 中选择 **GitHub Actions**。

## 项目结构

```
CineCompass/
├── .github/workflows/deploy.yml      # GitHub Actions 部署
├── src/
│   ├── main.jsx                        # 入口（BrowserRouter + Provider）
│   ├── App.jsx                         # 路由定义（7 路由 + 懒加载）
│   ├── components/                     # 可复用组件
│   │   ├── ErrorBoundary.jsx           # 错误边界
│   │   ├── Hero.jsx                    # 帷幕开场动画
│   │   ├── Layout.jsx                  # 布局容器
│   │   ├── MovieCard.jsx               # 电影卡片
│   │   ├── Navbar.jsx                  # 导航栏（滚动变色 + 语言切换）
│   │   ├── SeatMapMatrix.jsx           # 座位矩阵（字母拼词）
│   │   ├── Skeleton.jsx                # 骨架屏加载
│   │   └── TicketStub.jsx              # 票根动画（4 阶段状态机）
│   ├── context/
│   │   └── LanguageContext.jsx         # 语言上下文（localStorage 持久化）
│   ├── data/
│   │   ├── mockMovies.js               # 电影 Mock 数据（12 部）
│   │   ├── mockPosts.js                # 社区帖子 Mock 数据
│   │   └── mockTheaters.js             # 影院 Mock 数据（8 城市 11 影院）
│   ├── i18n/
│   │   └── translations.js             # 中英双语翻译（169 条）
│   ├── pages/
│   │   ├── Home.jsx                    # 首页
│   │   ├── Movies.jsx                  # 电影搜索
│   │   ├── MovieDetail.jsx             # 电影详情
│   │   ├── Theaters.jsx                # 影院列表
│   │   ├── SeatSelection.jsx           # 座位选择
│   │   ├── HallPhotos.jsx              # 影厅照片（灯箱浏览）
│   │   └── Community.jsx               # 社区交流
│   └── services/
│       └── tmdb.js                     # TMDB API 服务层（含自动降级）
├── index.html                          # HTML 入口
├── vite.config.js                      # Vite 构建配置
├── tailwind.config.js                  # Tailwind 主题（7 套自定义色板）
└── package.json                        # 依赖声明
```

## 技术亮点

1. **纯前端 SPA 架构**：无需后端服务器，部署成本极低
2. **优雅降级机制**：TMDB API 不可用时自动切换 Mock 数据，界面上方显示降级提示
3. **懒加载 + 代码分割**：所有页面组件通过 `React.lazy` 按需加载，`vendor` 独立 chunk 优化缓存
4. **自定义设计系统**：基于《布达佩斯大饭店》配色定义 7 套色板 77 个色阶，6 组自定义 CSS 动画
5. **双语国际化**：Context + localStorage 方案，169 条翻译覆盖全部界面文本，切换即时生效
6. **响应式设计**：Tailwind 断点适配移动端到桌面端，导航栏移动端汉堡菜单
7. **创意交互**：座位矩阵字母拼词（CINE/MOVIE/LUXE）、票根四阶段撕裂动画、灯箱大图浏览

## 设计灵感

- **色彩**：电影《布达佩斯大饭店》 — 红色、金色、奶油色、棕色、粉色、薄荷绿、深色
- **字体**：Playfair Display（展示标题）+ Inter（正文阅读）
- **动画**：帷幕拉开开场、柔和脉冲光球、票根撕裂、渐入渐出滑动

## 数据架构

- **电影数据**：12 部国际电影（含海报、评分、简介、演员表、预告片）
- **城市数据**：8 个全球热门城市（东京/纽约/伦敦/巴黎/首尔/洛杉矶/上海/新加坡）
- **影院数据**：11 家影院，每家含 3-4 个影厅、10+ 场次排期、座位布局参数、影厅照片
- **社区数据**：6 类帖子（影评/讨论/推荐/提问/资讯/新闻）

## 许可证

MIT License
