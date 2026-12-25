/* 网易云音乐 Quantumult X 请求头脚本
 * 默认不修改请求头，保留网易云 App 自己的登录态。
 * 如在 QX 偏好存储中设置 wyy_music_u，则仅替换 Cookie 中的 MUSIC_U。
 * 公共版本不内置任何账号会话值。
 */
(function () {
  var headers = $request.headers || {};
  var musicU = "";

  try {
    musicU = $prefs.valueForKey("wyy_music_u") || "";
  } catch (e) {
    musicU = "";
  }

  if (musicU) {
    var cookieKey = "Cookie";
    var key;
    for (key in headers) {
      if (key.toLowerCase() === "cookie") {
        cookieKey = key;
        break;
      }
    }

    var cookie = headers[cookieKey] || "";
    var parts = cookie ? cookie.split(";") : [];
    var kept = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (!/^\s*MUSIC_U\s*=/i.test(parts[i])) {
        if (parts[i].trim()) kept.push(parts[i].trim());
      }
    }
    kept.unshift("MUSIC_U=" + musicU.trim());
    headers[cookieKey] = kept.join("; ");
  }

  $done({ headers: headers });
})();
