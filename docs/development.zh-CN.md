# 开发

[README](../README.zh-CN.md) | [工作原理](how-it-works.zh-CN.md) | [GitHub 镜像](github-mirror.zh-CN.md) | [开发](development.zh-CN.md) | [English](development.md)

## 本地运行

```bash
python3 -m venv venv && venv/bin/pip install -r requirements.txt
mkdir -p data database logs
SHAREWEB_BASE_DIR=$PWD SHAREWEB_ADMIN_PASSWORD=dev venv/bin/uvicorn app.main:app --reload
```

打开 http://localhost:8000 ，后台在 http://localhost:8000/admin （密码 `dev`）。
前端改完刷新即可，没有构建步骤；改了 JS / CSS 记得把 HTML 里对应的 `?v=` 版本号加一，避免浏览器用旧缓存。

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
  static/js/prefs.js  语言 / 主题切换与各页面共用的小工具
  static/js/e2e.js    端到端加密的格式与提取码推导 (页面和 service worker 共用)
  static/js/e2e-zip.js 多文件分享: 在浏览器里打包 zip 并生成缩略图
  static/js/e2e-dl.js 分享页的解密下载 / 预览 / 一次性分享的销毁确认
  static/js/sha256.js 增量 SHA-256
  static/js/qr.js     下载页上的二维码，在浏览器里绘制
  static/js/snap.js   一次性分享销毁时的「化为尘土」动画
  static/js/sw.js     service worker (经 /sw.js 提供): 边下边解密、在线播放按 Range 解密
  static/js/vendor/   hash-wasm 4.13.0 的 Argon2id (MIT)
deploy/
  install.sh          安装 / 更新脚本
  systemd/            服务与定时任务
  Caddyfile.example   反向代理示例
  update-geoip.sh     每月更新 IP 地理位置库
docs/                 文档和 README 的图片
.env.example          配置示例
LICENSE               GNU Affero 通用公共许可证 v3.0
THIRD-PARTY-NOTICES.md  自带字体、图标和库的许可证
```

## 第三方资源

完整的许可证文本见 [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md)。

- IP 地理位置：[DB-IP Lite](https://db-ip.com)（CC BY 4.0），部署时下载，不随仓库分发
- 提取码数字字体：[Tilt Neon](https://fonts.google.com/specimen/Tilt+Neon)（SIL Open Font License 1.1），只含提取码用到的字符
- 界面字体：Apple 设备使用系统的 San Francisco，其它平台使用 [Inter](https://github.com/rsms/inter)（SIL Open Font License 1.1，许可见 web/static/fonts/Inter-OFL.txt）
- Argon2id：[hash-wasm](https://github.com/Daninet/hash-wasm)（MIT，许可见 web/static/js/vendor/hash-wasm.LICENSE）
- GitHub 图标：[Octicons](https://github.com/primer/octicons)（MIT）
- 一次性分享和使用说明页的图标：[Lucide](https://lucide.dev)（ISC）
