# GitHub mirror

[README](../README.md) | [How it works](how-it-works.md) | [GitHub mirror](github-mirror.md) | [Development](development.md) | [简体中文](github-mirror.zh-CN.md)

When enabled, share pages get a "Download via GitHub" option, and files are fetched from GitHub instead (end-to-end encrypted files are still decrypted in the browser; GitHub only holds ciphertext).
Without it the option simply doesn't appear, and everything else works the same. ShareWeb doesn't create the repo for you.

## Set it up

1. **Create a private repo** just for ShareWeb (not the ShareWeb code repo itself). Tick "Add a README file" when creating it, so the `main` branch exists.
   Best keep nothing else in it: the history squash (see [How files are stored](#how-files-are-stored)) keeps files outside `files/` and `parts/`, but wipes the whole repo's commit history.
2. **Create a token**: your GitHub avatar → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Repository access: **Only select repositories**, choosing only the repo from step 1;
   - Permissions → Repository permissions → **Contents: Read and write** (this covers files, commits and releases; Metadata is set to read-only automatically);
   - when it expires, generate a new one and replace it, or "Download via GitHub" stops working.
3. **Add it to the server configuration** `/opt/shareweb/.env`, then run `sudo systemctl restart shareweb`:

   ```bash
   SHAREWEB_GITHUB_TOKEN=github_pat_...
   SHAREWEB_GITHUB_REPO=your-username/repo-name
   SHAREWEB_GITHUB_BRANCH=main
   ```

4. **Check**: upload a file and open its share page; "Download via GitHub" should appear and download when clicked. The repo gets a `parts/` or `files/` directory (large files are in draft releases).
   If it doesn't appear, check the log: `journalctl -u shareweb -n 100 | grep -i github`.

## How files are stored

- Files are synced to a private GitHub repo, and the share page offers short-lived GitHub download links.
- End-to-end encrypted files up to 1 GB are split into 39 MB pieces in the repo (the GitHub API takes at most about 40 MB per file); the share page fetches them one by one and decrypts them in one step.
- Larger files go to draft releases (up to 2 GB) and are decrypted by hand on the share page after downloading.
- Once the repo history grows by about 2 GB, it's squashed into a single commit holding only still-valid shares.
- Once the content still in use exceeds 3 GB, new files go to releases.

## Good to know

- Don't protect this branch with rules such as blocking force pushes: the history squash rewrites the branch.
- The token is only stored in the server's `.env` (mode 600) and never sent to browsers; share pages only get single-file links valid for a few minutes.
- `SHAREWEB_GITHUB_MAX_MB` (default 40): unencrypted files (e.g. uploaded through the API) up to this size go straight into the repo; larger ones go to releases.
