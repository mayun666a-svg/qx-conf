# 网易云音乐 Quantumult X 重写资源

## 远程资源

优先使用 jsDelivr：

```text
https://cdn.jsdelivr.net/gh/mayun666a-svg/qx-conf@main/netease/wyy-qx.conf
```

备用 raw：

```text
https://raw.githubusercontent.com/mayun666a-svg/qx-conf/main/netease/wyy-qx.conf
```

## 导入

1. QX → 风车 → **重写** → **规则资源** → 右上角 `+`。
2. 资源标签填 `网易云 QX`。
3. 资源路径填上面的 jsDelivr 链接。
4. 资源解析器留空，保存并启用。
5. 打开 QX 的「重写」和「MitM」。资源已带 `hostname`；如果 QX 没有自动并入，请在 MitM 主机名中手动加：
   `*.music.163.com, iadmat.nosdn.127.net, iadmatapk.nosdn.127.net, iadmusicmat.music.126.net, iadmusicmatvideo.music.126.net`。
6. 强制退出网易云音乐后重新打开。

## 转换内容

- 6 个广告域名 → QX `url reject`。
- 5 条 Loon `reject` → QX `url reject`。
- 2 条 Loon `mock-response-body data-type=text` → QX `url reject-200`。
- 5 组 `reject-dict` → QX `url reject-dict`。
- 原 8 条请求脚本 → QX `script-request-header`。

## 会话值处理

原文件含有硬编码的 `MUSIC_U` 会话值。公共 GitHub 版本没有上传该值，脚本默认不修改网易云请求头，使用 App 自己的登录态。

`wyy-qx.js` 只在 QX 偏好存储中存在键 `wyy_music_u` 时替换 Cookie 中的 `MUSIC_U`，否则原样放行。不要把任何账号 Cookie 提交到公开仓库。

脚本直链：

```text
https://cdn.jsdelivr.net/gh/mayun666a-svg/qx-conf@main/netease/wyy-qx.js
```
