# 侧栏分类

将 DeepSeek Harness 左侧功能入口分为「工作 / 个人 / 开发」，保留原有工作区、会话、设置和新建会话。

## 安装与使用

在 **插件 → 添加插件** 中安装本目录，或安装交付的 tgz 文件。刷新界面后，新建会话按钮下方显示分类。

- 工作：自动化任务、任务看板、个人办公，以及暂未识别的新入口。
- 个人：插件、技能中心。
- 开发：终端、调试、Forge 等开发入口（安装后自动识别）。
- 分类右侧按钮可修改每个入口的分类，立即生效；「恢复默认分类」清除自定义归类。
- **多端同步**：入口分类归属（`assignments`）持久化到服务端 `$DSH_HOME/storages/dsh-sidebar-categories.json`（可通过 `cordis.patch.yml` 的 `config.dshHome` / `config.storagePath` 自定义），多设备打开同一 DSH 实例时自动同步。
- **老数据自动迁移**：升级后首次打开任意已有旧数据的浏览器时，若服务端尚未初始化且本地 `localStorage` 中存在自定义归类，会自动一次性迁移至服务端（不会覆盖已初始化的服务端数据）。
- **本机保留项**：当前正在查看的分类标签（`selected`）仍保留在各浏览器 `localStorage`（同时缓存一份归属数据用于首屏防闪烁），避免在电脑端切标签时干扰手机端视图。
- 同步时机：页面获得焦点（`focus` / `visibilitychange`）、打开分类设置弹窗，以及页面可见时每 20 秒自动拉取一次。
- 更新后请**重启 `dsh web`（或重启 Docker 容器）**并强制刷新浏览器，以加载新增的服务端 HTTP API（`/api/dsh-sidebar-categories/*`）。
- 支持鼠标、Tab、左右箭头、Home/End，以及 Escape 关闭分类设置。
- 收起侧栏时使用原有图标导航；展开后恢复分类。
- 原导航的固定规则继续生效；「更多」保留所有未固定入口，不受分类筛选，方便随时找到入口。
- 如果不同入口使用完全相同的显示名称，它们会在所有分类中显示，避免误隐藏。

分类内部 ID 保留为 `work / manage / develop`，仅将「管理 / Manage」显示名称改为「个人 / Personal」，已有浏览器归类不受影响。

## 兼容性与回退

针对 **DSH 0.2.2-rc.3**。在官方 `sidebar.session.action` 扩展位中注册分类控件，按实时导航元数据生成样式筛选规则；使用 `data-sidebar-scrollport` 标记与入口无障碍名称定位导航行。服务端仅通过 `webServer` 注册 `/api/dsh-sidebar-categories` 路由读写本地 JSON 文件，不替换侧栏，不改安装包，不修改 Agent 预设，不添加 Agent 工具。

依赖本版本侧栏的导航行结构；DSH 升级后需要重新验证。停用或卸载本插件并刷新，即恢复原始导航。当前分类控件依附新建会话入口，没有创建会话权限的环境不在支持范围内。空分类可能只显示「更多」，可使用分类右侧按钮调整入口归属。

## 验证状态

已通过构建、JavaScript 语法检查、5 项自动检查（分类及配置回退、CSS 转义与同名入口保护、当前安装版本真实 SlotCore 中的注册与卸载、元数据和主题变量），以及当前 DSH Loader 对 bundle 补丁的解析验证。

尚未在用户的 DSH 中安装；当前环境未获准控制 DeepSeek Harness 窗口，因此实际显示、鼠标/键盘交互、深浅主题切换仍需安装后验证。此包为供试用的第一版。

## 开发

源代码在 `src/`。当前工作区构建工具复用相邻 `deepseekharnessplugin/node_modules` 中的 esbuild，运行 `node tools/build.mjs`。安装使用 `lib/client.js`，不依赖开发工具或相邻目录。测试运行 `node --test tests/*.test.mjs`。
