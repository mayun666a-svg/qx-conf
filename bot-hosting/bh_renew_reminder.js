/*
 * Bot-Hosting 免费套餐 · 续期提醒（Quantumult X [task_local] 脚本）
 *
 * QX [task_local] 行：
 *   0 9 * * * https://raw.githubusercontent.com/mayun666a-svg/qx-conf/main/bot-hosting/bh_renew_reminder.js, tag=BotHosting续期提醒, enabled=true
 *
 * 注意：QX 的持久化 API 是 $prefs（不是 Surge 的 $persistentStore）。
 * 到点后只有「距到期不足 24h」才会弹通知，通知点开会跳到账单页：
 *   https://bot-hosting.net/dash/billings → Continue with Discord → 续期免费套餐 → 人机验证 → 续期 4 天
 */

var KEY = "bh_renew_next_due";
var DEFAULT_DUE = "2026-12-23T06:00:00+08:00";
var FOUR_DAYS = 4 * 24 * 3600 * 1000;
var LEAD = 24 * 3600 * 1000;

function log() {
  try { console.log.apply(console, arguments); } catch (e) {}
}

var stored = $prefs.valueForKey(KEY);
var dueStr = (stored && !isNaN(new Date(stored).getTime())) ? stored : DEFAULT_DUE;
var dueTs = new Date(dueStr).getTime();
var now = Date.now();

if (now >= dueTs - LEAD) {
  try {
    $notify(
      "Bot-Hosting 该续期了",
      "instabox2 · Free 套餐（每 4 天手动续期）",
      "点开 → Continue with Discord → 续期免费套餐 → 人机验证 → 续期 4 天",
      { "open-url": "https://bot-hosting.net/dash/billings" }
    );
  } catch (e) {}
  $prefs.setValueForKey(new Date(dueTs + FOUR_DAYS).toISOString(), KEY);
  log("bh_renew: notified, next due -> " + new Date(dueTs + FOUR_DAYS).toISOString());
} else {
  log("bh_renew: not due, due at " + new Date(dueTs).toISOString());
}
$done();
