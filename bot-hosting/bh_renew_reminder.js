/*
 * Bot-Hosting 免费套餐 · 续期提醒（Quantumult X [task_local] 脚本）
 *
 * QX [task_local] 行（保持不变）：
 *   0 9 * * * https://raw.githubusercontent.com/mayun666a-svg/qx-conf/main/bot-hosting/bh_renew_reminder.js, tag=BotHosting续期提醒, enabled=true
 *
 * 逻辑：只读文件里的 DUE（真实到期时间，由管理员更新），不再用 $prefs 自动+4天。
 *      距到期 ≤24h（以及已过期）时，每天 9:00 弹一次通知，点通知直达账单页。
 *
 * 当前真实到期：2026-12-27 14:03 北京时间（2026-12-27T06:03:47Z）；可续期时间：2026-12-24 14:03
 * 续期成功后：把下面 DUE 改成新的到期时间即可（我们这边也会同步）。
 */

var DUE = "2026-12-27T14:03:47+08:00";
var OPEN_AT = "2026-12-24T14:03:47+08:00"; // 开放续期时间（到期前 3 天起可续）
var LEAD = 24 * 3600 * 1000;

function log() {
  try { console.log.apply(console, arguments); } catch (e) {}
}

var dueTs = new Date(DUE).getTime();
var now = Date.now();

if (now >= new Date(OPEN_AT).getTime() - 60 * 1000) {
  var hoursLeft = Math.ceil((dueTs - now) / 3600000);
  var state = hoursLeft > 0 ? ("还剩约 " + hoursLeft + " 小时") : "已过期（快去续期）";
  try {
    $notify(
      "Bot-Hosting 该续期了",
      "instabox2 · Free 套餐 · " + state,
      "点开 → Continue with Discord → 续期免费套餐 → 人机验证 → 续期 4 天\n到期：" + DUE.replace("T", " ").slice(0, 16),
      { "open-url": "https://bot-hosting.net/dash/billings" }
    );
  } catch (e) {}
  log("bh_renew: NOTIFY, " + state + ", due " + DUE);
} else {
  log("bh_renew: not due, due at " + DUE);
}
$done();
