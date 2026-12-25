# 网易云音乐 SVIP —— Quantumult X 重写资源

由 Loon 脚本 `https://he2o.vercel.app/Resource/-Rewrite/anyehttp/wyy-s.js` 转换（2026-12-25）。

## 远程资源（用 raw）

```text
https://raw.githubusercontent.com/mayun666a-svg/qx-conf/main/netease/wyy-svip.conf
```

jsDelivr 备用（注意 @main 分支解析有缓存，改文件后可能还返旧内容）：

```text
https://cdn.jsdelivr.net/gh/mayun666a-svg/qx-conf@main/netease/wyy-svip.conf
```

脚本直链（资源里已写好，无需单独填）：

```text
https://cdn.jsdelivr.net/gh/mayun666a-svg/qx-conf@main/netease/wyy-svip.js?v=20261225
```

## 导入步骤

1. QX → 风车 → **重写** → **规则资源** → 右上角 `+`。
2. 资源标签填 `网易云 QX`，资源路径填上面的 jsDelivr 链接，资源解析器留空。
3. 保存并**启用**；确认 QX 的「重写」总开关和「MitM」都已打开（证书已安装并信任）。
4. 资源第一行的 `hostname = ...` 会自动并入 MITM 主机名；若没有并入，请手动在 MitM 主机名里加：
   `interface*.music.163.com, ipv4.music.163.com, ipv6.music.163.com, iadmat.nosdn.127.net, iadmatapk.nosdn.127.net, iadmusicmat.music.126.net, iadmusicmatvideo.music.126.net`
5. 强制退出网易云音乐（上滑杀掉）后重新打开。

## 转换对照

| Loon 原写法 | QX 写法 |
|---|---|
| `[Rule]` 6 条 `DOMAIN,...,REJECT` | 合并成 1 条 `^https?://... url reject`（6 个域名同时写进 hostname） |
| `[Rewrite]` 5 条 `... reject` | `url reject` |
| 2 条 `mock-response-body data-type=text` | `url reject-200`（200 + 空响应体） |
| 5 条 `... reject-dict` | `url reject-dict`（200 + `{}`） |
| `[Script]` 8 条 `http-request` | `url script-request-header` → `wyy-svip.js` |
| `[Mitm] hostname = interface*.music.163.com` | 资源首行 `hostname = ...`（含 6 个广告域名） |

## 脚本说明

- `wyy-svip.js` 是 Loon 原脚本的 QX 等价版：QX `script-request-header` 的 `$request.headers` / `$done({headers})` 与 Loon `http-request` 完全同构。
- 内置了原 Loon 脚本里那串共享 Cookie（`MUSIC_U=…` 等，1611 字节整串），并在写入前删掉原请求里的 Cookie 键（不区分大小写），避免出现两个 Cookie 头。
- 原脚本的 8 个 tag（皮肤 / 歌曲、听书 / 等级 / 首页歌单 / 音质）已全部覆盖。
- 若共享 Cookie 过期：把 `wyy-svip.js` 里的 `DEFAULT_COOKIE` 整串换成新的即可；或在 QX 偏好存储里设 `wyy_music_u`（只填 MUSIC_U 的值）临时覆盖。

## 文件

- `netease/wyy-svip.conf` —— QX 重写规则资源（用这个）
- `netease/wyy-svip.js` —— QX script-request-header 脚本（资源里已引用）
- `netease/README.md` —— 本说明
