# GitHub 镜像

[README](../README.zh-CN.md) | [工作原理](how-it-works.zh-CN.md) | [GitHub 镜像](github-mirror.zh-CN.md) | [开发](development.zh-CN.md) | [English](github-mirror.md)

开启后，分享页会多一个「通过 GitHub 下载」，文件从 GitHub 取回（端到端加密的文件仍在浏览器里解密，GitHub 上只有密文）。
不配置就没有这个选项，其它功能不受影响。ShareWeb 不会自动建仓库，需要自己准备。

## 设置步骤

1. **新建一个私有仓库**，专门给 ShareWeb 用（不要用 ShareWeb 代码仓库本身）。创建时勾选「Add a README file」，让 `main` 分支存在。
   最好不要放别的东西：历史压缩（见[文件怎么存](#文件怎么存)）会保留 `files/`、`parts/` 以外的文件，但整个仓库的提交历史都会被清掉。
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

## 文件怎么存

- 文件同步到一个 GitHub 私有仓库，分享页提供短时效的 GitHub 下载直链。
- 端到端加密的文件在 1 GB 以内时切成 39 MB 的块存进仓库（GitHub API 单个文件最多约 40 MB），分享页逐块取回并在浏览器里一步解密。
- 更大的放草稿 Release（最大 2 GB），下载后在分享页手动解密。
- 仓库历史累计超过约 2 GB 时，自动压缩为只含仍有效分享的单个提交。
- 仍在用的内容超过 3 GB 时，新文件改用 Release。

## 注意

- 不要给这个分支开「禁止强制推送」之类的保护规则：历史压缩需要改写分支。
- 令牌只保存在服务器的 `.env`（权限 600），不会发给浏览器；分享页拿到的只是几分钟内有效的单个文件链接。
- `SHAREWEB_GITHUB_MAX_MB`（默认 40）：未加密的文件（如通过 API 上传的）不超过这个大小时直接存进仓库，更大的放 Release。
