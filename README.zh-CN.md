# ShareWeb

[English](README.md) | 简体中文

一个自托管的文件中转站：拖入文件或粘贴文字，得到一个提取码和分享链接，对方输入提取码或打开链接即可下载。网页上的文件和文字分享是端到端加密的，服务器读不到内容。

## 功能

- **文件 / 文字分享**：上传前在浏览器里加密并算 SHA-256（端到端加密的上传不复用服务器上已有的文件）。
- **一次性分享**：上传框里打开「一次性」，文件第一次完整下载后删除，文字第一次被打开后删除（下载中途断开会恢复分享；完整下载后，同一个浏览器 10 分钟内还能重新下载或打开，之后删除，其他人一律打不开）；一次性分享不复用已有文件、不提供在线预览，只在接收者点「通过 GitHub 下载」时才传到 GitHub（拿到链接就算下载过，链接只给这个浏览器，GitHub 上的副本随分享一起删除）（多文件只能整包下载，图库只显示缩略图）。
- **多文件上传**：拖入或选择多个文件（一次最多 50 个），浏览器把它们打成一个不压缩的 zip（超过 4 GB 用 ZIP64，见 `web/static/js/e2e-zip.js`），
  并在本地生成图片缩略图（HEIC/TIFF 在浏览器能解码时另生成预览图），然后像单个文件一样加密、断点续传；单个 zip 不能超过单文件上限。
  文件清单（名字、大小、在 zip 里的位置）加密后放在文件信息里，缩略图另打一个加密包（`/api/share/{token}/thumbs`）。
  分享页解开清单后显示图库和文件列表：因为 zip 不压缩，每个文件就是明文里连续的一段，service worker 按位置只取、只解密那一段，
  所以可以单独看图、单独下载，也可以下载整个 zip。
  （此前由服务器打包的多文件分享仍按原方式显示，到期前照常可用；`/api/batch/*` 接口保留给旧页面。）
- **断点续传**：文件分块上传，断网自动重试；中断后重新选择同一个文件，SHA-256 与大小一致即从断点继续（未完成的上传保留 24 小时），收齐后服务器再校验一次 SHA-256。
- **端到端加密**：网页上传的文件和文字在浏览器里加密（AES-256-CBC + HMAC-SHA256，每 1 MiB 一段，见 `web/static/js/e2e.js`）后才上传，
  内容密钥只放在链接 `#` 后面（浏览器不会把它发给服务器）；文件名、类型和明文 SHA-256 也加密保存。
  提取码由浏览器生成，服务器只保存它经 Argon2id 得到的查找号，以及用它锁住的内容密钥副本；取件时浏览器算出查找号去查，再用提取码解开密钥。
  下载、在线播放、生成加密文本都在浏览器里解密（`/sw.js` service worker 边下边解密，不能用时整个解密进内存，上限约 1 GB）。
  每条记录都带有自己的 HMAC，数据被改动、调换或缺失时下载会失败，不会保存一个坏文件。
  电脑版 Chrome / Edge 一律用「另存为」由网页自己写文件，不经过浏览器下载，IDM 等下载管理器不会接管（它们向服务器重新请求，只能拿到密文）；
  其他浏览器走 service worker 下载，若被下载管理器接管（下载被停掉），页面提示并提供「改为在这里保存」。
  一次性分享在接收者的浏览器解密并核对无误后立即删除。API 创建的分享不是端到端加密的（API 返回 `e2e: false`）。
- **提取码**：字母和数字（不含 I L O U，输入时不分大小写，O 当 0、I/L 当 1），位数可在管理后台选 4 / 6 / 8 位（默认 8 位；位数越短，越不能防止服务器本身推算出提取码）；
  旧的 4 位数字提取码在到期前照常可用。输错有冷却，多次输错自动拉黑。提取码 `0000` 打开使用说明页。
- **加密下载**：每个分享有独立的 AES-256 密钥，可下载加密后的 `.dat`，或在网页里生成加密文本复制带走，
  用说明页提供的 Windows 脚本还原并校验 SHA-256，适合内容检测较严的网络环境。
- **GitHub 镜像（可选）**：把文件同步到一个 GitHub 私有仓库，提供短时效的 GitHub 下载直链。
  端到端加密的文件在 1 GB 以内时切成 39 MB 的块存进仓库（GitHub API 单个文件最多约 40 MB），分享页逐块取回并在浏览器里一步解密；
  更大的放草稿 Release（最大 2 GB），下载后在分享页手动解密。仓库历史累计超过约 2 GB 时自动压缩为只含仍有效分享的单个提交；
  仍在用的内容超过 3 GB 时新文件改用 Release。
- **在线预览**：图片直接显示，音视频在线播放。
- **外部 API**：`/api/v1` 下提供上传文件（含断点续传）、分享文字、按提取码或链接查询、列出 / 删除自己创建的分享等接口，
  用 API 密钥调用；密钥在管理后台创建和删除，使用说明也在后台的「API」页。
  另有一份给 AI agent / 大语言模型看的精简说明（英文 Markdown），可在「API」页复制或下载，持有密钥的 agent 也能从 `/api/v1/llms.txt` 自己读取。
- **本地历史**：首页列出本机上传 / 收到过的分享，并标出已过期或已删除的条目。
- **管理后台** `/admin`：
  - 总览：统计数字、每日上传 / 下载趋势、按类型的存储占用、磁盘空间、访客来源国家
  - 文件管理：排序、批量删除、锁定（锁定的文件不过期、不会被清理）
  - 安全设置：访客 IP 列表（含国家与运营商），封禁 / 解封
  - 高级设置：单文件大小上限（1 GB / 2 GB / 4 GB / 不限制），磁盘不足时自动删除最旧的文件，提取码位数（4 / 6 / 8）
  - API：创建 / 删除 API 密钥（可看到每个密钥的调用次数、最近使用时间和 IP），以及 API 使用说明
  - 管理员密码：在后台修改，修改后其他设备上的登录自动退出；同一 IP 连续输错 5 次锁定 15 分钟，之后每次翻倍（最长 24 小时）
- 中文 / English 界面，主题可选跟随系统（默认）/ 亮色 / 暗色，切换时颜色渐变过渡；首页右上角可选排版：自适应 / 竖向 / 横向。

## 目录结构

```
app/                  后端 (FastAPI)
  main.py             路由
  api_v1.py           外部 API (/api/v1)
  apikeys.py          API 密钥
  llm_doc.py          给 AI agent 看的 API 说明 (/api/v1/llms.txt)
  shareops.py         网页接口与外部 API 共用的上传 / 分享辅助函数
  services.py         分享的创建、提取、删除、清理
  storage.py          上传落盘
  resumable.py        断点续传 (分块上传会话)
  batches.py          多文件上传: 暂存文件并在收齐后打包成 zip
  bundles.py          多文件分享的内容浏览: 文件清单、从 zip 取单个文件、图片缩略图 (缓存在 data/thumbs)
  app_settings.py     后台可修改的设置 (单文件上限、自动清理)
  database.py         SQLite 表结构
  crypto.py           加密下载容器 (AES-256-CBC)
  codes.py            提取码: 字母数字、位数设置、Argon2id 查找号
  github_mirror.py    GitHub 镜像
  geoip.py            访客 IP 地理位置 (本地 DB-IP Lite 库)
web/                  前端 (原生 HTML / CSS / JS, 无构建步骤)
  static/js/prefs.js  语言 / 主题 / 首页排版切换与各页面共用的小工具
  static/js/e2e.js    端到端加密的格式与提取码推导 (页面和 service worker 共用)
  static/js/e2e-zip.js 多文件分享: 在浏览器里打包 zip 并生成缩略图
  static/js/e2e-dl.js 分享页的解密下载 / 预览 / 一次性分享的销毁确认
  static/js/sha256.js 增量 SHA-256
  static/js/snap.js   一次性分享销毁时的「化为尘土」动画
  static/js/sw.js     service worker (经 /sw.js 提供): 边下边解密、在线播放按 Range 解密
  static/js/vendor/   hash-wasm 4.13.0 的 Argon2id (MIT)
deploy/
  install.sh          安装 / 更新脚本
  systemd/            服务与定时任务
  Caddyfile.example   反向代理示例
  update-geoip.sh     每月更新 IP 地理位置库
.env.example          配置示例
```

## 部署

需要 Debian 12/13（其他 Linux 发行版自行调整 `deploy/install.sh`）和 Python 3.11+。

```bash
git clone https://github.com/Vegas7/ShareWeb.git
cd ShareWeb
sudo bash deploy/install.sh
```

脚本会把代码装到 `/opt/shareweb`、创建 `shareweb` 系统用户和虚拟环境、安装 systemd 服务（主程序监听 `127.0.0.1:8000`）。
首次运行会生成 `/opt/shareweb/.env`，**改好管理员密码和域名**后重启：

```bash
sudo systemctl restart shareweb
```

再参考 `deploy/Caddyfile.example` 配置反向代理（Caddy 会自动申请 HTTPS 证书）。

**更新**：`git pull` 后再执行一次 `sudo bash deploy/install.sh`。`.env`、数据库和已存文件不会被覆盖。

运行时数据都在 `/opt/shareweb` 下：`data/`（已存文件）、`database/share.db`、`logs/`、`geoip/`。

### GitHub 镜像（可选）

开启后，分享页会多一个「通过 GitHub 下载」，文件从 GitHub 取回（端到端加密的文件仍在浏览器里解密，GitHub 上只有密文）。
不配置就没有这个选项，其它功能不受影响。代码不会自动建仓库，需要自己准备：

1. **新建一个私有仓库**，专门给 ShareWeb 用（不要用 ShareWeb 代码仓库本身）。创建时勾选「Add a README file」，让 `main` 分支存在。
   最好不要放别的东西：历史压缩（见上文「GitHub 镜像」）会保留 `files/`、`parts/` 以外的文件，但整个仓库的提交历史都会被清掉。
2. **创建令牌**：GitHub 头像 → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token。
   - Repository access：**Only select repositories**，只选第 1 步的仓库；
   - Permissions → Repository permissions → **Contents：Read and write**（文件、提交、Release 都包含在内；Metadata 会自动设为只读）；
   - 有效期到了要重新生成并替换，否则「通过 GitHub 下载」会失效。
3. **写进服务器配置** `/opt/shareweb/.env`，然后 `sudo systemctl restart shareweb`：

   ```bash
   SHAREWEB_GITHUB_TOKEN=github_pat_...
   SHAREWEB_GITHUB_REPO=你的用户名/仓库名
   SHAREWEB_GITHUB_BRANCH=main
   ```

4. **验证**：上传一个文件，打开分享页，应出现「通过 GitHub 下载」，点一下能下载；仓库里会出现 `parts/` 或 `files/` 目录（大文件在 Releases 的草稿里）。
   不出现时查看日志：`journalctl -u shareweb -n 100 | grep -i github`。

注意：

- 不要给这个分支开「禁止强制推送」之类的保护规则：历史压缩需要改写分支。
- 令牌只保存在服务器的 `.env`（权限 600），不会发给浏览器；分享页拿到的只是几分钟内有效的单个文件链接。
- `SHAREWEB_GITHUB_MAX_MB`（默认 40）：未加密的文件（如通过 API 上传的）不超过这个大小时直接存进仓库，更大的放 Release。

### 管理员登录被锁定

同一 IP 连续输错 5 次管理员密码会被暂时锁定（登录和修改密码共用这个计数）。等不及时可以手动解锁：

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute('DELETE FROM admin_login_fails'); c.commit()"
```

### 忘记管理员密码

在后台「管理员密码」里改过密码后，`.env` 里的 `SHAREWEB_ADMIN_PASSWORD` 就不再生效。忘了新密码时，删掉数据库里保存的密码即可恢复使用 `.env` 里的密码（不用重启）：

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute(\"DELETE FROM app_settings WHERE key='admin_password_hash'\"); c.commit()"
```

## 本地开发

```bash
python3 -m venv venv && venv/bin/pip install -r requirements.txt
mkdir -p data database logs
SHAREWEB_BASE_DIR=$PWD SHAREWEB_ADMIN_PASSWORD=dev venv/bin/uvicorn app.main:app --reload
```

打开 http://localhost:8000 ，后台在 http://localhost:8000/admin （密码 `dev`）。
前端改完刷新即可，没有构建步骤；改了 JS / CSS 记得把 HTML 里对应的 `?v=` 版本号加一，避免浏览器用旧缓存。

## 第三方资源

- IP 地理位置：[DB-IP Lite](https://db-ip.com)（CC BY 4.0），部署时下载，不随仓库分发
- 提取码数字字体：[Tilt Neon](https://fonts.google.com/specimen/Tilt+Neon)（SIL Open Font License 1.1），只含提取码用到的字符
- 界面字体：Apple 设备使用系统的 San Francisco，其它平台使用 [Inter](https://github.com/rsms/inter)（SIL Open Font License 1.1，许可见 web/static/fonts/Inter-OFL.txt）
- Argon2id：[hash-wasm](https://github.com/Daninet/hash-wasm)（MIT，许可见 web/static/js/vendor/hash-wasm.LICENSE）
- GitHub 图标：[Octicons](https://github.com/primer/octicons)（MIT）
- 一次性分享和使用说明页的图标：[Lucide](https://lucide.dev)（ISC）
