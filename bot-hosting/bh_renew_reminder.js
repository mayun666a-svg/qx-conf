/*
 * Bot-Hosting 免费套餐 · 续期提醒（Quantumult X task 脚本）
 *
 * 用法：[task_local] 里每天 09:00 跑一次
 *   0 9 * * * https://raw.githubusercontent.com/mayun666a-svg/qx-conf/main/bot-hosting/bh_renew_reminder.js, tag=BotHosting续期提醒, enabled=true
 *
 * 说明：Bot-Hosting 的「续期免费套餐」必须过 Cloudflare Turnstile 人机验证
 * （POST /api/billing/renew-free 需要 turnstileToken，QX 的 JS 环境没有浏览器，
 * 过不了这个验证），所以 QX 只能做到「到点提醒你点一下」。
 * 通知点开会直接跳到账单页，Discord 登录后点 续期免费套餐 → 人机验证 → 续期 4 天。
 */

const KEY = "bh_renew_next_due";
const DEFAULT_DUE = "2026-12-23T06:00:00+08:00"; // 首次默认值（2026-12-22T21:54Z 到期）
const FOUR_DAYS = 4 * 24 * 3600 * 1000;
const LEAD = 24 * 3600 * 1000; // 到期前 24h 开始提醒

let stored = $persistentStore.read(KEY);
let dueStr = stored && !isNaN(new Date(stored).getTime()) ? stored : DEFAULT_DUE;
let dueTs = new Date(dueStr).getTime();
const now = Date.now();

if (now >= dueTs - LEAD) {
  $notify(
    "Bot-Hosting 该续期了",
    "instabox2 · Free 套餐（每 4 天手动续期）",
    "点开 → Continue with Discord 登录 → 续期免费套餐 → 过人机验证 → 续期 4 天",
    { "open-url": "https://bot-hosting.net/dash/billings" }
  );
  // 每次提醒后自动往后推 4 天（你续期成功后时间正好对上）
  $persistentStore.write(new Date(dueTs + FOUR_DAYS).toISOString(), KEY);
  console.log("bh_renew: notified, next due -> " + new Date(dueTs + FOUR_DAYS).toISOString());
} else {
  console.log("bh_renew: not due, due at " + new Date(dueTs).toISOString());
}
$done();
