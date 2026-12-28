<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.zh-CN.png"><img alt="ShareWeb。拖入文件，告诉对方提取码。搭在自己服务器上的端到端加密文件分享" src="docs/images/banner-light.zh-CN.png" width="100%"></picture></p>

<p align="center">
  <a href="#安装">安装</a> &nbsp;&nbsp; <a href="#怎么用">怎么用</a> &nbsp;&nbsp; <a href="docs/how-it-works.zh-CN.md#api">API</a> &nbsp;&nbsp; <a href="#文档">文档</a> &nbsp;&nbsp; <a href="README.md">English</a>
</p>

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshot-dark.zh-CN.png"><img alt="ShareWeb 首页：刚创建的一次性分享，带提取码和「复制链接」按钮，下面是之前的分享记录" src="docs/images/screenshot-light.zh-CN.png" width="100%"></picture>

## 怎么用

<table>
  <tr>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-1-dark.zh-CN.png"><img alt="上传区域：把文件拖到这里，或点按钮选择" src="docs/images/step-1-light.zh-CN.png" width="100%"></picture><br><b>1. 拖入文件</b><br>上传之前，浏览器就把它加密好。文字也可以。</td>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-2-dark.png"><img alt="提取码 KNND 07YN" src="docs/images/step-2-light.png" width="100%"></picture><br><b>2. 告诉对方提取码</b><br>念给对方听、发在聊天里，或者直接发链接。</td>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-3-dark.zh-CN.png"><img alt="彩色横幅上的文件和下载按钮" src="docs/images/step-3-light.zh-CN.png" width="100%"></picture><br><b>3. 对方下载</b><br>对方的浏览器负责解密，不用注册，也不用装软件。</td>
  </tr>
</table>

对方看到的页面：

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/download-dark.zh-CN.png"><img alt="图片的下载页：图片和下载按钮在同色的横幅上，下面是二维码、详细信息和加密说明" src="docs/images/download-light.zh-CN.png" width="100%"></picture>

### 谁能看到文件

<img alt="你看到的：文件名、内容、提取码，以及链接 # 后面的密钥。服务器看到的：加密后的文件名和内容、由提取码算出的查找号、用提取码锁住的密钥副本，以及大小和时间" src="docs/images/privacy.zh-CN.png" width="100%">

只有你，和拿到链接或提取码的人。另外，服务器会记录 IP 地址；通过 API 上传的文件不是端到端加密的。[加密是怎么做的](docs/how-it-works.zh-CN.md#加密)

## 功能

<table>
  <tr>
    <td width="440" valign="top"><b>一次性分享</b><br>文件第一次完整下载后就删除，页面随之化为尘土。</td>
    <td width="440" valign="top"><b>断点续传</b><br>重新选择同一个文件，从中断的地方继续。</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>一次最多 50 个文件</b><br>照片以图库显示，可以单独下载，也可以全部下载。</td>
    <td width="440" valign="top"><b>通过 GitHub 下载</b><br>适合能访问 GitHub、但打不开你的网站的网络。</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>在线查看</b><br>图片、视频和音频不用下载就能打开。</td>
    <td width="440" valign="top"><b>API 和管理后台</b><br>密钥、存储、访客和各种上限都在一处管理。</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>换到手机上打开</b><br>在电脑上打开下载页，扫一下上面的二维码。</td>
    <td width="440" valign="top"><b>浅色和深色，中文和英文</b><br>手机、平板和宽屏都适用。</td>
  </tr>
</table>

## 安装

需要一台 Debian 12 或 13 的服务器（Python 3.11 或更高版本）和一个域名。

```bash
git clone https://github.com/Vegas7/ShareWeb.git
cd ShareWeb
sudo bash deploy/install.sh
```

首次运行会生成 `/opt/shareweb/.env`，在里面**改好管理员密码和域名**，然后重启：

```bash
sudo systemctl restart shareweb
```

<details>
<summary><b>HTTPS 和域名</b></summary>

主程序监听 `127.0.0.1:8000`，前面需要一个反向代理。参考 [`deploy/Caddyfile.example`](deploy/Caddyfile.example) 配置，Caddy 会自动申请 HTTPS 证书。

</details>

<details>
<summary><b>更新</b></summary>

执行 `git pull`，再执行一次 `sudo bash deploy/install.sh`。`.env`、数据库和已存文件不会被覆盖。

</details>

<details>
<summary><b>装了什么、装在哪里</b></summary>

脚本会把代码装到 `/opt/shareweb`、创建 `shareweb` 系统用户和虚拟环境、安装 systemd 服务。其他 Linux 发行版请自行调整 `deploy/install.sh`。

运行时数据都在 `/opt/shareweb` 下：`data/`（已存文件）、`database/share.db`、`logs/`、`geoip/`。

</details>

<details>
<summary><b>GitHub 镜像（可选）</b></summary>

在分享页加上「通过 GitHub 下载」。需要一个 GitHub 私有仓库和一个访问令牌。[按步骤设置](docs/github-mirror.zh-CN.md)

</details>

<details>
<summary><b>管理员登录被锁定</b></summary>

同一 IP 连续输错 5 次管理员密码会被暂时锁定（登录和修改密码共用这个计数）。等不及时可以手动解锁：

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute('DELETE FROM admin_login_fails'); c.commit()"
```

</details>

<details>
<summary><b>忘记管理员密码</b></summary>

在后台「管理员密码」里改过密码后，`.env` 里的 `SHAREWEB_ADMIN_PASSWORD` 就不再生效。忘了新密码时，删掉数据库里保存的密码即可恢复使用 `.env` 里的密码（不用重启）：

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute(\"DELETE FROM app_settings WHERE key='admin_password_hash'\"); c.commit()"
```

</details>

## 文档

- [工作原理](docs/how-it-works.zh-CN.md)：加密、提取码、一次性分享、上传、API 和管理后台的详细说明
- [GitHub 镜像](docs/github-mirror.zh-CN.md)：创建私有仓库和令牌、文件怎么存、各种上限
- [开发](docs/development.zh-CN.md)：本地运行、目录结构、第三方资源

## 许可证

Copyright © 2026 Vegas7。ShareWeb 使用 [GNU Affero 通用公共许可证 v3.0（AGPL-3.0）](LICENSE)。你可以使用、修改和分享它；如果把修改过的版本发给别人，或者让别人通过网络使用它，就要以同样的许可证向他们提供源代码。

字体、图标和 Argon2id 库各自保留原来的许可证，见[第三方声明](THIRD-PARTY-NOTICES.md)
