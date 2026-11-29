// Sinh trang tĩnh kinbox.duconmang.io.vn (EN ở /, VI ở /vi/) vào thư mục site/.
// Chạy: node src/build.mjs   (cần `npm i qrcode` một lần, hoặc NODE_PATH trỏ tới node_modules có qrcode)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { UI_CSS, inbox, chat, invite, verify, lock, toU } from './screens.mjs';

const require = createRequire(import.meta.url);
const QRCode = require('qrcode');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const ORIGIN = 'https://kinbox.duconmang.io.vn';
const VERSION = '0.6.1';
const UPDATED = { vi: '29/11/2026', en: 'November 29, 2026', iso: '2026-11-29' };
const MAIL = 'duconmang43@gmail.com';

// QR minh họa: trỏ về chính trang này (không phải vé mời thật).
const qrSvg = await QRCode.toString(ORIGIN + '/', { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1B1A17', light: '#F6F2E9' } });

const out = (p, html) => {
  const f = join(ROOT, p);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html.replace(/[ \t]+$/gm, ''));
  console.log('wrote', p);
};



const BASE_CSS = `
:root{--ink:#1B1A17;--ink2:#4B473F;--muted:#635E54;--paper:#F3EFE6;--rule:#CFC6B4;--seal:#A3341F;--sealD:#82291A;--sealT:#F3DFD6;--blue:#234A73}
body{margin:0;background:var(--paper)}
*{box-sizing:border-box}
a{color:var(--ink)}a:hover{color:var(--seal)}
a:focus-visible,button:focus-visible{outline:3px solid #3157E8;outline-offset:3px}
img{max-width:100%}
.d{font-family:'Bricolage Grotesque',sans-serif;font-variation-settings:'wdth' 82}
.m{font-family:'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase}
.wrap{max-width:1200px;margin:0 auto;padding-left:24px;padding-right:24px}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:12px;font-weight:600;text-decoration:none}
.btn.solid{background:var(--ink);color:#fff}.btn.solid:hover{background:#34322D;color:#fff}
.btn.seal{background:var(--seal);color:#fff}.btn.seal:hover{background:var(--sealD);color:#fff}
.btn.line{border:1.5px solid var(--ink);color:var(--ink)}
.btn.sm{min-height:46px;padding:0 20px;border-radius:10px;font-size:15px}
.home-bar{background:var(--ink);color:#ECE6D8;font-size:14px}
.home-bar a{color:#fff;text-decoration:none;font-weight:600}.home-bar a:hover{color:#F2B4A3}
.sig{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background-image:linear-gradient(rgba(27,26,23,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(27,26,23,.055) 1px,transparent 1px);background-size:40px 40px;background-position:-1px -1px}
.sg{position:absolute;opacity:.8;display:none}
@media (max-width:640px){.navlinks{display:none !important}nav.wrap{justify-content:space-between}}
@media (prefers-reduced-motion:no-preference){
.sg{display:block;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes sr{from{left:-80px}to{left:calc(100vw + 20px)}}
@keyframes sl{from{left:calc(100vw + 20px)}to{left:-80px}}
@keyframes sd{from{top:-80px}to{top:calc(100vh + 20px)}}
@keyframes p1{0%{left:-20px;top:280px}45%{left:520px;top:280px}100%{left:520px;top:calc(100vh + 20px)}}
@keyframes p2{0%{left:calc(100vw + 20px);top:640px}40%{left:880px;top:640px}100%{left:880px;top:-20px}}
.sr{animation-name:sr}.sl{animation-name:sl}.sd{animation-name:sd}.p1{animation-name:p1}.p2{animation-name:p2}
@keyframes rise{from{opacity:0;translate:0 28px}to{opacity:1;translate:0 0}}
.in{animation:rise .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}
@keyframes blink{0%,100%{opacity:.25}50%{opacity:1}}
.led{animation:blink 1.6s ease-in-out infinite}
@supports (animation-timeline:view()){
@keyframes up{from{opacity:0;translate:0 60px}to{opacity:1;translate:0 0}}
.rv{animation:up linear both;animation-timeline:view();animation-range:entry 0% entry 70%}
}
}`;

const HOME_CSS = `
.sheet{position:relative;clip-path:polygon(0 0,calc(100% - var(--f,44px)) 0,100% var(--f,44px),100% 100%,0 100%)}
.fold{position:absolute;top:0;right:0;width:var(--f,44px);height:var(--f,44px);clip-path:polygon(0 0,0 100%,100% 100%);border-bottom-left-radius:10px}
.card{background:#fff;border-radius:18px;padding:30px;display:flex;flex-direction:column;gap:12px;box-shadow:0 30px 60px -44px rgba(27,26,23,.5)}
.grid6{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:24px}
@media (max-width:900px){.grid6>*{grid-column:span 6 !important}}
@media (min-width:901px) and (max-width:1100px){.grid6>*{grid-column:span 3 !important}}
.tag{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:600}
.tag.k{background:#ECE6D8;color:var(--ink2)}.tag.s{background:var(--sealT);color:var(--sealD)}
.phone{position:relative;width:100%;aspect-ratio:600/1304;border-radius:34px;padding:10px;background:#1B1A17;box-shadow:0 40px 70px -40px rgba(27,26,23,.75)}
.shots{display:flex;gap:24px;overflow-x:auto;padding:8px 24px 28px max(24px,calc((100vw - 1200px)/2 + 24px));scroll-snap-type:x mandatory;scrollbar-width:thin}
.shots figure{flex:0 0 220px;margin:0;scroll-snap-align:start}
.shots figcaption{margin-top:12px;font-size:15px;font-weight:600}
.shots figcaption span{display:block;font-weight:400;font-size:14px;color:var(--muted)}
.step{display:flex;gap:20px;padding:28px 0;border-top:1px solid #3A3832}
.step b.n{flex:none;width:44px;height:44px;border-radius:50%;border:1.5px solid #E2775F;color:#F2B4A3;display:flex;align-items:center;justify-content:center;font-family:'Bricolage Grotesque',sans-serif;font-size:20px}
.sees{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
@media (max-width:900px){.sees{grid-template-columns:1fr}}
.sees div{border-top:2px solid var(--ink);padding-top:18px}
.sees h3{margin:0;font-size:21px;font-weight:700}
.sees p{margin:8px 0 0;color:var(--ink2)}
.sees ul{margin:10px 0 0;padding:0;list-style:none;font-size:15.5px}
.sees li{padding:7px 0;border-top:1px solid var(--rule);color:var(--ink2)}
.sees li b{color:var(--ink)}
.yes{color:#2E6B45}.no{color:var(--seal)}
${toU(UI_CSS)}`;

const DOC_CSS = `
main{max-width:820px;margin:0 auto;padding:56px 24px 80px}
h1{margin:0;font-size:clamp(38px,5.4vw,60px);line-height:1.02;font-weight:770;letter-spacing:-.03em}
h2{margin:56px 0 0;font-size:30px;line-height:1.1;font-weight:740;letter-spacing:-.02em;padding-top:28px;border-top:1px solid var(--rule)}
h3{margin:28px 0 4px;font-size:19px}
p,li{color:var(--ink2)}p{margin:12px 0 0}
ul{margin:12px 0 0;padding-left:22px}li{margin:6px 0}
.upd{margin-top:14px;font-size:14px;color:var(--muted)}
.lead{font-size:19px;line-height:1.6;color:var(--ink2);margin-top:22px}
.toc{margin-top:32px;padding:20px 24px;background:#fff;border:1px solid var(--rule);border-radius:14px}
.toc ol{margin:6px 0 0;padding-left:22px;columns:2;column-gap:32px}
@media (max-width:640px){.toc ol{columns:1}}
table{width:100%;border-collapse:collapse;margin-top:16px;font-size:15.5px;background:#fff;border-radius:12px;overflow:hidden}
th,td{text-align:left;vertical-align:top;padding:12px 14px;border-bottom:1px solid var(--rule)}
th{font-weight:700;color:var(--ink);background:#ECE6D8}
td{color:var(--ink2)}
.box{margin-top:20px;padding:18px 22px;border:1.5px dashed var(--muted);border-radius:12px;color:var(--ink2)}
code{font-family:'JetBrains Mono',monospace;font-size:.9em}`;

const SIG = `<div class="sig" aria-hidden="true">
<span class="sg sr" style="top: 159px; width: 64px; height: 3px; border-radius: 2px; background: linear-gradient(to right, rgba(0,0,0,0), #A3341F); animation-duration: 11s; animation-delay: -2s"></span>
<span class="sg sl" style="top: 399px; width: 64px; height: 3px; border-radius: 2px; background: linear-gradient(to left, rgba(0,0,0,0), #1FA968); animation-duration: 14s; animation-delay: -7s"></span>
<span class="sg sr" style="top: 639px; width: 64px; height: 3px; border-radius: 2px; background: linear-gradient(to right, rgba(0,0,0,0), #F08A24); animation-duration: 13s; animation-delay: -4s"></span>
<span class="sg sd" style="left: 319px; width: 3px; height: 64px; border-radius: 2px; background: linear-gradient(to bottom, rgba(0,0,0,0), #A3341F); animation-duration: 10s; animation-delay: -3s"></span>
<span class="sg sd" style="left: 999px; width: 3px; height: 64px; border-radius: 2px; background: linear-gradient(to bottom, rgba(0,0,0,0), #1FA968); animation-duration: 12s; animation-delay: -8s"></span>
<span class="sg p1" style="width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #A3341F; box-shadow: 0 0 10px 2px #A3341F; animation-duration: 9s; animation-delay: -2s"></span>
<span class="sg p2" style="width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #1FA968; box-shadow: 0 0 10px 2px #1FA968; animation-duration: 11s; animation-delay: -6s"></span>
</div>`;

function head({ lang, title, desc, path, alt, css, ogTitle }) {
  const enPath = lang === 'en' ? path : alt;
  const viPath = lang === 'vi' ? path : alt;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- CSP: chỉ chạy script của chính trang; bộ đếm gọi Firestore; hộp ủng hộ nhúng duconmang.io.vn/qr. GitHub Pages không cho đặt header nên dùng thẻ meta (frame-ancestors không áp dụng qua meta). -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self' https://firestore.googleapis.com; frame-src https://duconmang.io.vn; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#1B1A17">
<link rel="icon" href="/assets/kin.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/kin-180.png">
<link rel="canonical" href="${ORIGIN}${path}">
<link rel="alternate" hreflang="en" href="${ORIGIN}${enPath}">
<link rel="alternate" hreflang="vi" href="${ORIGIN}${viPath}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${enPath}">
<meta property="og:type" content="website">
<meta property="og:title" content="${ogTitle || 'Kín Inbox'}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${ORIGIN}${path}">
<meta property="og:image" content="${ORIGIN}/assets/og.jpg">
<meta property="og:locale" content="${lang === 'vi' ? 'vi_VN' : 'en_US'}">
<meta property="og:locale:alternate" content="${lang === 'vi' ? 'en_US' : 'vi_VN'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>${BASE_CSS}${css}</style>
</head>`;
}

function homeBar(T, lang, other) {
  return `<div class="home-bar">
<div class="wrap" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 16px; min-height: 40px">
<a href="https://duconmang.io.vn/">${T('← Về trang chủ duconmang.io.vn', '← Back to duconmang.io.vn')}</a>
<span style="display: flex; gap: 16px; align-items: center"><span style="color: #ADA696">${T('Một sản phẩm của duconmang', 'A duconmang product')}</span><a href="${other}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" lang="${lang === 'vi' ? 'en' : 'vi'}">${lang === 'vi' ? 'English' : 'Tiếng Việt'}</a></span>
</div>
</div>`;
}

function footer(T, pre) {
  return `<footer style="border-top: 1px solid #CFC6B4">
<div class="wrap" style="padding-top: 28px; padding-bottom: 40px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 14px; color: #635E54">
<p style="margin: 0">© 2026 Kín Inbox · <a href="https://duconmang.io.vn/" style="color: #635E54">duconmang.io.vn</a></p>
<p style="margin: 0"><a href="${pre}/privacy/" style="color: #635E54">${T('Quyền riêng tư', 'Privacy')}</a> · <a href="${pre}/#${T('bao-mat', 'security')}" style="color: #635E54">${T('Bảo mật', 'Security')}</a> · <span class="m" style="font-size: 12px">kín <span style="color: #A3341F">in</span> the box.</span></p>
</div>
</footer>`;
}

const scripts = (lang) => `<script src="/assets/stats.js" data-site="kinbox" defer></script>
<script src="/assets/donate.js" data-qr-base="https://duconmang.io.vn/qr/"${lang === 'en' ? ' data-lang="en"' : ''} defer></script>`;

const H2 = 'margin: 0 0 12px; font-size: clamp(36px, 4.4vw, 56px); line-height: 1.02; font-weight: 760; letter-spacing: -0.03em';
const H3 = 'margin: 0; font-size: 27px; font-weight: 740; letter-spacing: -0.02em; line-height: 1.1';

// ───────────────────────────── Trang chủ ─────────────────────────────
function home(lang) {
  const T = (vi, en) => (lang === 'vi' ? vi : en);
  const pre = lang === 'vi' ? '/vi' : '';
  const id = {
    feat: T('tinh-nang', 'features'), how: T('ket-ban', 'how-it-works'), sec: T('bao-mat', 'security'),
    news: T('co-gi-moi', 'whats-new'), get: T('nhan-app', 'get'), contact: T('lien-he', 'contact'),
  };
  const phone = (screen, alt, extra = '') => `<div class="phone${extra}" role="img" aria-label="${alt}"><div class="scr">${toU(screen)}</div></div>`;

  const features = [
    ['s', T('Lõi', 'Core'), T('Từ máy tới máy', 'Phone to phone'), T('Tin đi thẳng giữa hai thiết bị qua QUIC/TLS 1.3, hai đầu xác thực bằng khóa của chính mỗi máy. Không đi thẳng được thì relay riêng chỉ chuyển tiếp gói đã mã hóa.', 'Messages travel straight between two devices over QUIC/TLS 1.3, each end authenticated by its own device key. When a direct path isn’t possible, our own relay just forwards encrypted packets.')],
    ['s', T('Lõi', 'Core'), T('Không số điện thoại', 'No phone number'), T('Danh tính là một cặp khóa sinh ngay trên máy. Không số điện thoại, không e-mail, không tài khoản, không tải danh bạ lên đâu cả.', 'Your identity is a key pair created on your phone. No phone number, no e-mail, no account, and your contacts are never uploaded.')],
    ['s', T('Lõi', 'Core'), T('Kết bạn bằng QR', 'Friends by QR code'), T('Chỉ kết bạn được bằng mã QR hoặc link mời dùng một lần, hết hạn sau 10 phút. Người lạ không có cách nào nhắn cho bạn.', 'You can only add someone with a QR code or a one-time invite link that expires in 10 minutes. Strangers have no way to message you.')],
    ['k', T('Xác minh', 'Verify'), T('Mã an toàn', 'Safety number'), T('So 60 chữ số trên hai máy để chắc không ai chen vào giữa. Khớp thì hồ sơ được đóng dấu “Đã xác minh” màu xanh mực.', 'Compare 60 digits on both phones to be sure nobody is in the middle. When they match, the file gets a blue “Verified” stamp.')],
    ['k', T('Khi máy kia tắt', 'When they’re offline'), T('Mailbox niêm phong', 'Sealed mailbox'), T('Máy kia tắt app thì tin được niêm phong (XChaCha20 + BLAKE3) và chờ trên mailbox tối đa 14 ngày. Tới máy kia thì ✓ thành ✓✓.', 'If the other phone has the app closed, the message is sealed (XChaCha20 + BLAKE3) and waits on the mailbox for up to 14 days. ✓ turns into ✓✓ once it arrives.')],
    ['k', T('Thông báo', 'Notifications'), T('Push không nội dung', 'Push with no content'), T('Thông báo chỉ báo “Bạn có thư mới”: không tên người gửi, không nội dung. Tin chỉ hiện sau khi mở khóa app.', 'Notifications only say “You have new mail”: no sender, no content. Messages show only after you unlock the app.')],
    ['k', T('Khóa máy', 'Lock'), T('PIN và sinh trắc học', 'PIN and biometrics'), T('Khóa bằng PIN (PBKDF2, 120k vòng) và vân tay / Face ID, tự khóa sau 1 hoặc 5 phút. Android chặn chụp màn hình; iOS che nội dung khi chuyển app.', 'Lock with a PIN (PBKDF2, 120k rounds) plus fingerprint or Face ID, auto-lock after 1 or 5 minutes. Android blocks screenshots; iOS hides content in the app switcher.')],
    ['k', T('Trên máy', 'On device'), T('Lịch sử được mã hóa', 'Encrypted history'), T('Lịch sử tin trên máy được mã hóa bằng khóa giữ trong Android Keystore hoặc iOS Keychain. Xóa sạch mọi thứ chỉ bằng một nút.', 'Message history on the phone is encrypted with a key kept in Android Keystore or the iOS Keychain. One button wipes everything.')],
    ['k', T('Giao diện', 'Design'), T('Giấy & mực, hai thứ tiếng', 'Paper & ink, two languages'), T('Hộp thư dạng hồ sơ giấy, sáng hoặc tối, chuyển Việt – Anh ngay trong app. Font nhúng sẵn, không tải gì từ bên ngoài.', 'A paper-file inbox in light or dark, switching between Vietnamese and English in-app. Fonts are bundled; nothing is fetched from outside.')],
  ];

  const releases = [
    ['0.6.1', T('Danh bạ, tên gợi nhớ, tự cập nhật', 'Contacts, nicknames, self-update'), T('Tab Danh bạ riêng của app (tìm không dấu, chia theo chữ cái), tự đặt tên gợi nhớ cho bạn bè, và bản Android tự cập nhật từ GitHub sau khi kiểm tra SHA-256 và chữ ký.', 'A Contacts tab of the app’s own (accent-insensitive search, A–Z), nicknames for friends, and Android self-updates from GitHub after checking the SHA-256 and signature.')],
    ['0.6.0', T('Nhóm chat, sticker', 'Group chats, stickers'), T('Nhóm tới 32 người mà không cần máy chủ nhóm, 54 sticker Fluent Emoji, và mailbox chỉ dùng thuật toán mã hóa chuẩn.', 'Groups of up to 32 people with no group server, 54 Fluent Emoji stickers, and a mailbox that uses only standard encryption.')],
    ['0.5.1', T('Sửa lỗi app tự tắt khi bấm gửi', 'Fixed the app closing on Send'), T('Sửa lỗi app tự tắt khi bấm gửi sau khi được khởi động lại bởi thông báo đẩy. Bản iOS đầu tiên (SwiftUI) có đủ màn hình như Android.', 'Fixed the app closing on Send after being restarted by a push. First iOS build (SwiftUI) with every screen from Android.')],
    ['0.5.0', T('Thông báo đẩy, biên nhận ✓✓', 'Push notifications, ✓✓ receipts'), T('App đã tắt vẫn báo “Bạn có thư mới”. Tin chờ trên mailbox đổi ✓ thành ✓✓ khi máy kia đã nhận.', 'Even with the app closed you get “You have new mail”. Mailbox messages turn ✓ into ✓✓ once delivered.')],
    ['0.4.0', T('Relay riêng và mailbox', 'Own relay and mailbox'), T('Tắt hết dịch vụ công cộng, dùng relay tự host. Máy kia tắt app thì tin chờ niêm phong trên mailbox.', 'Public services turned off in favour of a self-hosted relay. Messages wait sealed on the mailbox while the other phone is closed.')],
    ['0.3.0', T('Tên mới: Kín Inbox', 'New name: Kín Inbox'), T('Icon, logo và màn khởi động mới nhấn vào chữ “in”.', 'New icon, logo and launch screen built around the word “in”.')],
  ];

  const other = lang === 'vi' ? '/' : '/vi/';
  return `${head({
    lang, path: lang === 'vi' ? '/vi/' : '/', alt: other, css: HOME_CSS,
    title: T('Kín Inbox: nhắn tin mã hóa đầu-cuối, từ máy tới máy', 'Kín Inbox: end-to-end encrypted messages, phone to phone'),
    desc: T('Kín Inbox: ứng dụng nhắn tin mã hóa đầu-cuối cho Android và iPhone. Không số điện thoại, không tài khoản, kết bạn bằng QR. Máy chủ không đọc được tin.', 'Kín Inbox: an end-to-end encrypted messenger for Android and iPhone. No phone number, no account, friends by QR code. Servers can’t read your messages.'),
  })}
<body>
<div style="font-family: 'Be Vietnam Pro', sans-serif; color: #1B1A17; position: relative; isolation: isolate; font-size: 17px; line-height: 1.6">
${SIG}

${homeBar(T, lang, other)}

<header style="border-bottom: 1px solid #CFC6B4">
<nav aria-label="${T('Chính', 'Main')}" class="wrap" style="padding-top: 16px; padding-bottom: 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 32px">
<a href="#top" style="display: flex; align-items: center; gap: 12px; text-decoration: none" aria-label="Kín Inbox">
<img src="/assets/kin.svg" alt="" style="width: 40px; height: 40px; border-radius: 10px">
<img src="/assets/lockup-paper.svg?v=2" alt="Kín Inbox" style="height: 38px; width: auto">
</a>
<div class="navlinks" style="display: flex; flex-wrap: wrap; gap: 4px 24px; flex: 1 1 auto; font-size: 15px; font-weight: 500">
<a href="#${id.feat}" style="text-decoration: none; padding: 10px 0">${T('Tính năng', 'Features')}</a>
<a href="#${id.how}" style="text-decoration: none; padding: 10px 0">${T('Kết bạn', 'How it works')}</a>
<a href="#${id.sec}" style="text-decoration: none; padding: 10px 0">${T('Bảo mật', 'Security')}</a>
<a href="#${id.news}" style="text-decoration: none; padding: 10px 0">${T('Có gì mới', 'What’s new')}</a>
<a href="${pre}/privacy/" style="text-decoration: none; padding: 10px 0">${T('Quyền riêng tư', 'Privacy')}</a>
</div>
<a href="#${id.get}" class="btn solid sm">${T('Nhận app', 'Get the app')}</a>
</nav>
</header>

<main id="top">

<section class="wrap" style="padding-top: 64px; padding-bottom: 72px; display: flex; flex-wrap: wrap; align-items: center; gap: 56px">
<div style="flex: 1 1 480px; min-width: 0">
<p class="in" style="margin: 0 0 20px"><span class="tag s" style="font-size: 14px"><span class="led" style="width: 8px; height: 8px; border-radius: 50%; background: #1FA968"></span>${T('Bản thử nội bộ · Android & iPhone', 'Internal preview · Android & iPhone')}</span></p>
<h1 class="d in" style="--d: .1s; margin: 0; font-size: clamp(44px, 6.2vw, 82px); line-height: 0.98; font-weight: 780; letter-spacing: -0.035em; max-width: 13ch">${T('Tin nhắn chỉ hai người đọc được.', 'Messages only the two of you can read.')}</h1>
<p class="in" style="--d: .25s; margin: 28px 0 0; font-size: 20px; line-height: 1.55; color: #4B473F; max-width: 33em">${T('Kín Inbox gửi tin thẳng từ máy này sang máy kia, mã hóa đầu-cuối. Không số điện thoại, không tài khoản, không tải danh bạ. Bạn chỉ kết bạn bằng mã QR hoặc link dùng một lần.', 'Kín Inbox sends messages straight from one phone to the other, end-to-end encrypted. No phone number, no account, no contact upload. You add friends only with a QR code or a one-time link.')}</p>
<div class="in" style="--d: .4s; display: flex; flex-wrap: wrap; gap: 12px; margin-top: 36px">
<a href="#${id.get}" class="btn seal">${T('Nhận bản thử', 'Get the preview')}</a>
<a href="#${id.how}" class="btn line">${T('Cách hoạt động', 'How it works')}</a>
</div>
<p class="in" style="--d: .5s; margin: 16px 0 0; font-size: 14px; color: #635E54">${T(`Phiên bản ${VERSION} · Android 8 trở lên · iOS 17 trở lên`, `Version ${VERSION} · Android 8+ · iOS 17+`)}</p>
</div>
<div style="flex: 1 1 380px; min-width: 0; display: flex; justify-content: center; gap: 22px; align-items: flex-end">
<div class="in" style="--d: .3s; flex: 0 1 260px">${phone(inbox(T), T('Hộp thư của Kín Inbox: mỗi cuộc trò chuyện là một hồ sơ giấy có mã HS, con dấu đã xác minh hoặc chưa xác minh, và số tin chưa đọc', 'Kín Inbox inbox: each conversation is a paper file with an HS code, a verified or unverified stamp and an unread count'))}</div>
<div class="in" style="--d: .45s; flex: 0 1 210px; margin-bottom: 40px">${phone(chat(T), T('Màn trò chuyện: ghi chú mã hóa đầu-cuối, bong bóng tin và dấu ✓✓ đã nhận', 'Chat screen: end-to-end encryption note, message bubbles and ✓✓ delivered marks'))}</div>
</div>
</section>

<section id="${id.feat}" class="wrap" style="padding-top: 48px; padding-bottom: 96px">
<h2 class="d rv" style="${H2}">${T('Riêng tư từ thiết kế, không phải từ lời hứa', 'Private by design, not by promise')}</h2>
<p class="rv" style="margin: 0 0 40px; color: #4B473F; max-width: 40em">${T('Máy chủ của Kín Inbox chỉ chuyển và giữ hộ dữ liệu đã niêm phong. Khóa để mở tin chỉ nằm trên hai chiếc điện thoại.', 'Kín Inbox servers only pass on and hold sealed data. The keys that open your messages exist only on the two phones.')}</p>
<div class="grid6">
${features.map(([k, tag, h, p]) => `<article class="sheet card rv" style="--f: 40px; grid-column: span 2"><div class="fold" style="background: ${k === 's' ? '#82291A' : '#CFC6B4'}"></div>
<span class="tag ${k}">${tag}</span>
<h3 class="d" style="${H3}${k === 's' ? '; color: #A3341F' : ''}">${h}</h3>
<p style="margin: 0; color: #4B473F">${p}</p>
</article>`).join('\n')}
</div>
</section>

<section aria-label="${T('Màn hình ứng dụng', 'App screens')}" style="padding-bottom: 88px">
<div class="shots">
<figure>${phone(invite(T, qrSvg), T('Màn Kết bạn: mã QR dùng một lần, đếm ngược thời gian hết hạn', 'Add a friend: one-time QR code with an expiry countdown'))}<figcaption>${T('Kết bạn', 'Add a friend')}<span>${T('QR dùng một lần, hết hạn 10 phút', 'One-time QR, expires in 10 min')}</span></figcaption></figure>
<figure>${phone(verify(T), T('Màn Mã an toàn: 12 nhóm 5 chữ số để so trên hai máy', 'Safety number: 12 groups of 5 digits to compare on both phones'))}<figcaption>${T('Mã an toàn', 'Safety number')}<span>${T('So 60 chữ số, đóng dấu xác minh', 'Compare 60 digits, get the stamp')}</span></figcaption></figure>
<figure>${phone(lock(T), T('Màn khóa: nhập mã PIN hoặc dùng vân tay, Face ID', 'Lock screen: enter your PIN or use fingerprint, Face ID'))}<figcaption>${T('Khóa app', 'App lock')}<span>${T('PIN, vân tay, Face ID', 'PIN, fingerprint, Face ID')}</span></figcaption></figure>
<figure>${phone(chat(T), T('Màn trò chuyện với Lan Anh', 'Chat with Lan Anh'))}<figcaption>${T('Trò chuyện', 'Chat')}<span>${T('✓ tới mailbox, ✓✓ tới máy', '✓ on mailbox, ✓✓ on the phone')}</span></figcaption></figure>
<figure>${phone(inbox(T, true), T('Hộp thư ở giao diện tối', 'Inbox in dark mode'))}<figcaption>${T('Giao diện tối', 'Dark mode')}<span>${T('Theo hệ thống hoặc tự chọn', 'Follow the system or pick one')}</span></figcaption></figure>
</div>
</section>

<section id="${id.how}" style="background: #1B1A17; color: #ECE6D8">
<div class="wrap" style="padding-top: 104px; padding-bottom: 104px; display: flex; flex-wrap: wrap; gap: 48px 72px">
<div style="flex: 1 1 340px; max-width: 460px">
<h2 class="d" style="margin: 0; font-size: clamp(40px, 5vw, 64px); line-height: 1; font-weight: 780; letter-spacing: -0.035em; color: #FFFFFF">${T('Kết bạn trong ba bước. Trực tiếp.', 'Add a friend in three steps. In person.')}</h2>
<p style="margin: 24px 0 0; color: #ADA696">${T('Không có danh bạ, không có tìm kiếm theo tên hay số. Hai người chỉ nối được với nhau khi một người đưa mã cho người kia.', 'There’s no directory and no search by name or number. Two people connect only when one hands a code to the other.')}</p>
<p style="margin: 28px 0 0"><img src="/assets/slogan-paper.svg" alt="kín in the box." style="height: 34px; width: auto; filter: invert(1) hue-rotate(180deg) brightness(1.05)"></p>
</div>
<ol style="flex: 999 1 520px; min-width: 0; list-style: none; margin: 0; padding: 0">
<li class="step rv"><b class="n">1</b><div><h3 style="margin: 0; font-size: 22px; font-weight: 700; color: #FFFFFF">${T('Tạo danh tính', 'Create your identity')}</h3><p style="margin: 6px 0 0; color: #ADA696">${T('Chọn tên hiển thị và mã PIN. Khóa danh tính được sinh ngay trên máy, không gửi đi đâu.', 'Pick a display name and a PIN. Your identity key is generated on the phone and never sent anywhere.')}</p></div></li>
<li class="step rv"><b class="n">2</b><div><h3 style="margin: 0; font-size: 22px; font-weight: 700; color: #FFFFFF">${T('Đưa mã QR hoặc link một lần', 'Show a QR code or one-time link')}</h3><p style="margin: 6px 0 0; color: #ADA696">${T('Người kia quét mã trong tab Kết bạn. Mã chỉ dùng được một lần và hết hạn sau 10 phút.', 'Your friend scans it from the Add tab. The code works once and expires after 10 minutes.')}</p></div></li>
<li class="step rv" style="border-bottom: 1px solid #3A3832"><b class="n">3</b><div><h3 style="margin: 0; font-size: 22px; font-weight: 700; color: #FFFFFF">${T('So mã an toàn', 'Compare safety numbers')}</h3><p style="margin: 6px 0 0; color: #ADA696">${T('Nếu kết bạn qua link gửi từ xa, hãy so mã an toàn trên hai máy. Khớp là hồ sơ được đóng dấu đã xác minh.', 'If you connected through a link sent remotely, compare the safety number on both phones. A match gives the file its verified stamp.')}</p></div></li>
</ol>
</div>
</section>

<section id="${id.sec}" class="wrap" style="padding-top: 104px; padding-bottom: 96px">
<h2 class="d rv" style="${H2}; max-width: 18ch">${T('Máy chủ thấy gì, không thấy gì', 'What our servers see, and what they don’t')}</h2>
<p class="rv" style="margin: 0 0 40px; color: #4B473F; max-width: 44em">${T('Kín Inbox dùng ba thành phần “câm” chạy trên máy chủ riêng của tác giả. Không thành phần nào có khóa để mở tin.', 'Kín Inbox uses three “dumb” parts running on the author’s own server. None of them holds a key that opens messages.')}</p>
<div class="sees">
<div class="rv"><h3>Relay</h3><p>${T('Chuyển tiếp gói QUIC đã mã hóa khi hai máy không nối thẳng được.', 'Forwards encrypted QUIC packets when two phones can’t connect directly.')}</p><ul>
<li><b class="no">${T('Không thấy', 'Can’t see')}</b> · ${T('nội dung, tên, danh bạ', 'content, names, contacts')}</li>
<li><b>${T('Thấy', 'Sees')}</b> · ${T('địa chỉ IP, khóa công khai của máy, thời điểm và dung lượng', 'IP address, device public key, timing and size')}</li></ul></div>
<div class="rv"><h3>Mailbox</h3><p>${T('Giữ hộ tin đã niêm phong khi máy kia đang tắt app, xóa ngay khi nhận hoặc sau 14 ngày.', 'Holds sealed messages while the other phone is closed; deletes them on delivery or after 14 days.')}</p><ul>
<li><b class="no">${T('Không thấy', 'Can’t see')}</b> · ${T('nội dung, ai gửi cho ai', 'content, who wrote to whom')}</li>
<li><b>${T('Thấy', 'Sees')}</b> · ${T('mã hộp thư trông như số ngẫu nhiên, kích thước blob, IP', 'random-looking inbox IDs, blob size, IP')}</li></ul></div>
<div class="rv"><h3>${T('Thông báo đẩy', 'Push')}</h3><p>${T('Mailbox nhờ Firebase (Google) và APNs (Apple) đánh thức máy nhận.', 'The mailbox asks Firebase (Google) and APNs (Apple) to wake the receiving phone.')}</p><ul>
<li><b class="no">${T('Không thấy', 'Can’t see')}</b> · ${T('người gửi, nội dung', 'sender, content')}</li>
<li><b>${T('Thấy', 'Sees')}</b> · ${T('một thông báo chung “Bạn có thư mới” gửi tới máy', 'a generic “You have new mail” sent to a device')}</li></ul></div>
</div>
<div class="rv" style="margin-top: 48px; padding: 26px 28px; border: 1.5px dashed #635E54; border-radius: 14px; max-width: 860px">
<h3 style="margin: 0; font-size: 20px; font-weight: 700">${T('Giới hạn của bản thử nội bộ', 'Limits of the internal preview')}</h3>
<ul style="margin: 10px 0 0; padding-left: 20px; color: #4B473F">
<li>${T('Tin chờ trên mailbox chưa có forward secrecy: ai lấy được khóa danh tính thì mở được các blob cũ còn nằm trên mailbox. Triple Ratchet (theo thiết kế của Signal) đang được làm.', 'Messages waiting on the mailbox don’t have forward secrecy yet: someone holding an identity key could open old blobs still on the mailbox. A Triple Ratchet (Signal’s design) is in progress.')}</li>
<li>${T('Mỗi danh tính dùng trên một máy. Chưa có nhóm chat, gửi file hay cuộc gọi.', 'One identity per device. No group chats, files or calls yet.')}</li>
<li>${T('Mã nguồn chưa được kiểm toán bảo mật độc lập.', 'The code has not had an independent security audit.')}</li>
</ul>
<p style="margin: 14px 0 0; font-size: 15px"><a href="${pre}/privacy/">${T('Đọc chính sách quyền riêng tư đầy đủ', 'Read the full privacy policy')}</a></p>
</div>
</section>

<section id="${id.news}" class="wrap" style="padding-top: 88px; padding-bottom: 96px; display: flex; flex-wrap: wrap; gap: 48px 64px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0">
<p style="margin: 0 0 10px; font-size: 15px; font-weight: 600; color: #A3341F">Kín Inbox ${VERSION}</p>
<h2 class="d rv" style="margin: 0 0 16px; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.04; font-weight: 760; letter-spacing: -0.03em">${T('Có gì mới', 'What’s new')}</h2>
<ul style="list-style: none; padding: 0; margin: 0 0 28px; max-width: 60ch">${releases.map(([v, h, p]) => `<li style="padding: 14px 0; border-top: 1px solid #CFC6B4"><b style="display: block; color: #1B1A17"><span class="m" style="font-size: 13px; color: #A3341F; margin-right: 8px">${v}</span>${h}</b><span style="color: #4B473F">${p}</span></li>`).join('')}</ul>
</div>
<figure style="flex: 0 1 340px; margin: 0 auto">
<video controls playsinline preload="none" poster="/assets/video/kin-inbox-60s-${lang}.jpg" width="1080" height="1920" style="width: 100%; height: auto; aspect-ratio: 9/16; border-radius: 24px; background: #E9E3D6; box-shadow: 0 40px 70px -44px rgba(27,26,23,.6)"><source src="/assets/video/kin-inbox-60s-${lang}.mp4" type="video/mp4"></video>
<figcaption style="margin-top: 12px; font-size: 14px; color: #635E54">${T('Kín Inbox trong 60 giây', 'Kín Inbox in 60 seconds')}</figcaption>
</figure>
</section>

<section id="${id.get}" style="background: rgba(233, 227, 214, 0.85); border-top: 1px solid #CFC6B4">
<div class="wrap" style="padding-top: 88px; padding-bottom: 88px">
<h2 class="d rv" style="margin: 0 0 12px; font-size: clamp(36px, 4.4vw, 56px); line-height: 1.02; font-weight: 760; letter-spacing: -0.03em">${T('Nhận Kín Inbox', 'Get Kín Inbox')}</h2>
<p class="rv" style="margin: 0 0 40px; color: #4B473F; max-width: 44em">${T('Kín Inbox đang là bản thử nội bộ, chưa có trên Google Play hay App Store. Gửi e-mail để được mời dùng thử.', 'Kín Inbox is an internal preview and isn’t on Google Play or the App Store yet. Send an e-mail to be invited.')}</p>
<div class="grid6">
<article class="sheet card rv" style="--f: 44px; grid-column: span 3; padding: 32px"><div class="fold" style="background: #82291A"></div>
<div style="height: 6px; width: 64px; border-radius: 3px; background: #A3341F"></div>
<p style="margin: 0; font-size: 14px; color: #635E54">${T('Android 8 trở lên', 'Android 8 and later')}</p>
<h3 class="d" style="margin: 0; font-size: 36px; font-weight: 760; letter-spacing: -0.03em; line-height: 1.05; color: #A3341F">Android ${VERSION}</h3>
<p style="margin: 0; color: #4B473F">${T('Tệp APK gửi riêng cho người được mời, kèm mã SHA-256 để đối chiếu trước khi cài.', 'An APK sent privately to invited testers, with a SHA-256 checksum to verify before installing.')}</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px">
<a href="mailto:${MAIL}?subject=${encodeURIComponent(T('Xin dùng thử Kín Inbox Android', 'Kín Inbox Android preview'))}" class="btn seal sm">${T('Xin bản Android', 'Request Android build')}</a>
</div>
</article>
<article class="sheet card rv" style="--f: 44px; grid-column: span 3; padding: 32px"><div class="fold" style="background: #CFC6B4"></div>
<div style="height: 6px; width: 64px; border-radius: 3px; background: #1B1A17"></div>
<p style="margin: 0; font-size: 14px; color: #635E54">${T('iPhone, iOS 17 trở lên', 'iPhone, iOS 17 and later')}</p>
<h3 class="d" style="margin: 0; font-size: 36px; font-weight: 760; letter-spacing: -0.03em; line-height: 1.05">iPhone</h3>
<p style="margin: 0; color: #4B473F">${T('Bản iOS viết bằng SwiftUI, cùng giao diện với Android, đang được hoàn thiện. Sẽ mời dùng thử qua TestFlight.', 'The SwiftUI iOS build, with the same design as Android, is being finished. Testers will be invited through TestFlight.')}</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px">
<a href="mailto:${MAIL}?subject=${encodeURIComponent(T('Xin dùng thử Kín Inbox iPhone', 'Kín Inbox iPhone preview'))}" class="btn solid sm">${T('Đăng ký TestFlight', 'Join the TestFlight list')}</a>
</div>
</article>
</div>
</div>
</section>

<section id="${id.contact}" class="wrap" style="padding-top: 88px; padding-bottom: 88px; display: flex; flex-wrap: wrap; gap: 32px 72px; align-items: flex-end">
<div style="flex: 1 1 420px; min-width: 0">
<h2 class="d" style="margin: 0; font-size: clamp(32px, 4vw, 48px); line-height: 1.04; font-weight: 760; letter-spacing: -0.03em">${T('Góp ý, báo lỗi', 'Feedback and bugs')}</h2>
<p style="margin: 14px 0 0; color: #4B473F; max-width: 34em">${T('Gửi e-mail kèm loại máy, phiên bản hệ điều hành, phiên bản Kín Inbox (Cài đặt → Giới thiệu) và mô tả ngắn. Đừng gửi ảnh chụp nội dung tin nhắn.', 'E-mail your phone model, OS version, Kín Inbox version (Settings → About) and a short description. Please don’t send screenshots of message content.')}</p>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a href="mailto:${MAIL}" class="btn solid">${MAIL}</a>
<a href="https://duconmang.io.vn/" class="btn line">${T('Các sản phẩm khác', 'Other products')}</a>
</div>
</section>
</main>

${footer(T, pre)}
</div>
${scripts(lang)}
</body>
</html>
`;
}

// ───────────────────────────── Quyền riêng tư ─────────────────────────────
function privacy(lang) {
  const T = (vi, en) => (lang === 'vi' ? vi : en);
  const pre = lang === 'vi' ? '/vi' : '';
  const path = `${pre}/privacy/`;
  const other = lang === 'vi' ? '/privacy/' : '/vi/privacy/';
  const S = [
    ['tom-tat', T('Tóm tắt', 'Summary')],
    ['tren-may', T('Dữ liệu nằm trên máy bạn', 'Data that stays on your phone')],
    ['may-chu', T('Dữ liệu đi qua máy chủ', 'Data that passes through our servers')],
    ['thong-bao', T('Thông báo đẩy', 'Push notifications')],
    ['cap-nhat', T('Kiểm tra cập nhật (Android)', 'Update checks (Android)')],
    ['quyen', T('Quyền ứng dụng xin', 'App permissions')],
    ['khong-lam', T('Những việc chúng tôi không làm', 'What we don’t do')],
    ['xoa', T('Xóa dữ liệu', 'Deleting your data')],
    ['bao-mat', T('Bảo mật và giới hạn', 'Security and limits')],
    ['trang-web', T('Trang web này', 'This website')],
    ['tre-em', T('Trẻ em', 'Children')],
    ['thay-doi', T('Thay đổi và liên hệ', 'Changes and contact')],
  ];
  const h = (i) => `<h2 class="d" id="${S[i][0]}">${i + 1}. ${S[i][1]}</h2>`;
  return `${head({
    lang, path, alt: other, css: DOC_CSS, ogTitle: T('Kín Inbox · Quyền riêng tư', 'Kín Inbox · Privacy'),
    title: T('Chính sách quyền riêng tư · Kín Inbox', 'Privacy policy · Kín Inbox'),
    desc: T('Kín Inbox lưu gì, máy chủ thấy gì, ứng dụng xin quyền gì và cách xóa dữ liệu.', 'What Kín Inbox stores, what its servers can see, which permissions it asks for and how to delete your data.'),
  })}
<body>
<div style="font-family: 'Be Vietnam Pro', sans-serif; color: #1B1A17; position: relative; isolation: isolate; font-size: 17px; line-height: 1.65">
${homeBar(T, lang, other)}
<header style="border-bottom: 1px solid #CFC6B4">
<nav aria-label="${T('Chính', 'Main')}" class="wrap" style="padding-top: 14px; padding-bottom: 14px; display: flex; align-items: center; justify-content: space-between; gap: 16px">
<a href="${pre}/" style="display: flex; align-items: center; gap: 12px; text-decoration: none" aria-label="${T('Về trang Kín Inbox', 'Back to Kín Inbox')}"><img src="/assets/kin.svg" alt="" style="width: 36px; height: 36px; border-radius: 9px"><img src="/assets/lockup-paper.svg?v=2" alt="Kín Inbox" style="height: 32px; width: auto"></a>
<a href="${pre}/" class="btn line sm">${T('← Trang Kín Inbox', '← Kín Inbox home')}</a>
</nav>
</header>
<main>
<p class="m" style="margin: 0 0 14px; font-size: 13px; color: #A3341F">${T('Quyền riêng tư', 'Privacy')}</p>
<h1 class="d">${T('Chính sách quyền riêng tư', 'Privacy policy')}</h1>
<p class="upd">${T(`Cập nhật ${UPDATED.vi} · áp dụng cho Kín Inbox ${VERSION} trên Android và iOS`, `Updated ${UPDATED.en} · applies to Kín Inbox ${VERSION} on Android and iOS`)}</p>
<p class="lead">${T('Kín Inbox được làm để chúng tôi biết về bạn càng ít càng tốt. Trang này nói rõ cái gì nằm trên máy bạn, cái gì đi qua máy chủ, ai thấy được gì, và cách xóa tất cả.', 'Kín Inbox is built so that we know as little about you as possible. This page explains what stays on your phone, what passes through our servers, who can see what, and how to delete all of it.')}</p>
<nav class="toc" aria-label="${T('Mục lục', 'Contents')}"><b>${T('Mục lục', 'Contents')}</b><ol>${S.map(([a, t]) => `<li><a href="#${a}">${t}</a></li>`).join('')}</ol></nav>

${h(0)}
<ul>
<li>${T('Không cần số điện thoại, e-mail hay tài khoản. Danh tính là một cặp khóa sinh ngay trên máy.', 'No phone number, e-mail or account is needed. Your identity is a key pair created on your phone.')}</li>
<li>${T('Tin nhắn mã hóa đầu-cuối giữa hai máy. Relay và mailbox chỉ chuyển và giữ dữ liệu đã niêm phong, không có khóa để đọc.', 'Messages are end-to-end encrypted between two phones. The relay and mailbox only pass on and hold sealed data and have no key to read it.')}</li>
<li>${T('Ứng dụng không có quảng cáo, không có công cụ phân tích hay báo lỗi tự động, không đọc danh bạ của máy.', 'The app has no ads, no analytics or crash-reporting tools, and never reads your phone’s contacts.')}</li>
<li>${T('Chúng tôi không bán, cho thuê hay chia sẻ dữ liệu của bạn với ai để quảng cáo.', 'We don’t sell, rent or share your data with anyone for advertising.')}</li>
</ul>

${h(1)}
<p>${T('Những thứ sau chỉ nằm trong bộ nhớ riêng của ứng dụng trên máy bạn. Chúng tôi không có bản sao.', 'The following live only in the app’s private storage on your phone. We have no copy.')}</p>
<table><thead><tr><th>${T('Dữ liệu', 'Data')}</th><th>${T('Cách bảo vệ', 'How it’s protected')}</th></tr></thead><tbody>
<tr><td>${T('Khóa danh tính (Ed25519)', 'Identity key (Ed25519)')}</td><td>${T('Sinh trên máy, không bao giờ rời máy.', 'Generated on the phone and never leaves it.')}</td></tr>
<tr><td>${T('Tên hiển thị của bạn, danh bạ của app (tên, tên gợi nhớ bạn tự đặt, khóa công khai, trạng thái xác minh) và nhóm chat', 'Your display name, the app’s contacts (names, nicknames you set, public keys, verification status) and group chats')}</td><td>${T('Lưu trong bộ nhớ riêng của app. Tên gợi nhớ không bao giờ được gửi cho ai.', 'Stored in the app’s private storage. Nicknames are never sent to anyone.')}</td></tr>
<tr><td>${T('Lịch sử tin nhắn', 'Message history')}</td><td>${T('Mã hóa AES-GCM bằng khóa giữ trong Android Keystore hoặc iOS Keychain.', 'Encrypted with AES-GCM using a key held in Android Keystore or the iOS Keychain.')}</td></tr>
<tr><td>${T('Mã PIN', 'PIN')}</td><td>${T('Chỉ lưu giá trị băm PBKDF2-SHA256 có muối ngẫu nhiên, không lưu PIN gốc.', 'Only a salted PBKDF2-SHA256 hash is stored, never the PIN itself.')}</td></tr>
<tr><td>${T('Cài đặt (ngôn ngữ, giao diện, tự khóa, relay)', 'Settings (language, theme, auto-lock, relay)')}</td><td>${T('Lưu trên máy.', 'Stored on the phone.')}</td></tr>
</tbody></table>

${h(2)}
<p>${T('Kín Inbox dùng hai dịch vụ do tác giả tự vận hành tại <code>relay.duconmang.io.vn</code>:', 'Kín Inbox uses two services run by the author at <code>relay.duconmang.io.vn</code>:')}</p>
<h3>Relay</h3>
<p>${T('Khi hai máy không nối thẳng được với nhau, relay chuyển tiếp các gói QUIC/TLS 1.3 đã mã hóa. Relay thấy địa chỉ IP, khóa công khai của thiết bị, thời điểm và dung lượng kết nối; relay không thấy nội dung, tên hay danh bạ. Relay không lưu các gói đã chuyển.', 'When two phones can’t connect directly, the relay forwards encrypted QUIC/TLS 1.3 packets. It sees IP addresses, device public keys, and the timing and size of connections; it cannot see content, names or contacts. It doesn’t store the packets it forwards.')}</p>
<h3>Mailbox</h3>
<p>${T('Khi máy người nhận đang tắt app, tin được niêm phong trên máy gửi (XChaCha20, xác thực bằng BLAKE3) rồi gửi lên mailbox. Mailbox lưu:', 'When the recipient’s app is closed, the message is sealed on the sending phone (XChaCha20, authenticated with BLAKE3) and sent to the mailbox. The mailbox stores:')}</p>
<ul>
<li>${T('Blob đã niêm phong, đặt dưới một <b>mã hộp thư</b> trông như 32 byte ngẫu nhiên; chỉ hai người trong cặp bạn tính ra được mã này. Mailbox không biết ai gửi cho ai.', 'The sealed blob, filed under an <b>inbox ID</b> that looks like 32 random bytes; only the two friends can work it out. The mailbox doesn’t know who wrote to whom.')}</li>
<li>${T('Blob bị xóa ngay khi máy nhận lấy về và xác nhận, hoặc tự xóa sau <b>14 ngày</b> nếu không ai lấy.', 'Blobs are deleted as soon as the receiving phone fetches and acknowledges them, or automatically after <b>14 days</b> if nobody does.')}</li>
<li>${T('Nếu bạn bật thông báo: <b>mã thông báo đẩy</b> của máy (FCM token) cùng các mã hộp thư cần báo cho máy đó. Hộp thư của người đã gỡ bạn được bỏ khỏi đăng ký ở lần đăng ký kế tiếp; cả đăng ký bị xóa khi Google báo mã đã hết hiệu lực (ví dụ sau khi gỡ app hoặc xóa dữ liệu).', 'If you allow notifications: your device’s <b>push token</b> (FCM token) together with the inbox IDs it should be told about. Inboxes of removed friends drop out of the registration the next time the app registers; the whole registration is deleted once Google reports the token is no longer valid (for example after uninstalling or erasing the app).')}</li>
</ul>
<h3>${T('Nhật ký vận hành', 'Operational logs')}</h3>
<p>${T('Nhật ký hệ thống của máy chủ có thể ghi địa chỉ IP và thời điểm kết nối để vận hành, chống lạm dụng và gỡ lỗi. Nhật ký không chứa nội dung tin, chỉ người vận hành xem được và không được chia sẻ cho bên nào.', 'The server’s system logs may record IP addresses and connection times for operations, abuse prevention and debugging. Logs never contain message content, are visible only to the operator and are not shared with anyone.')}</p>
<div class="box">${T('Bản thử nội bộ dùng một mã truy cập chung cho relay và mailbox để chặn người ngoài. Mã này không gắn với bạn và không dùng để nhận diện ai.', 'The internal preview uses one shared access token for the relay and mailbox to keep outsiders out. It isn’t tied to you and isn’t used to identify anyone.')}</div>

${h(3)}
<p>${T('Để báo “Bạn có thư mới” khi app đang tắt, mailbox gửi yêu cầu qua <b>Firebase Cloud Messaging</b> (Google). Trên iPhone, Firebase chuyển tiếp qua <b>Apple Push Notification service</b>.', 'To tell you “You have new mail” while the app is closed, the mailbox sends a request through <b>Firebase Cloud Messaging</b> (Google). On iPhone, Firebase passes it on through the <b>Apple Push Notification service</b>.')}</p>
<ul>
<li>${T('Nội dung thông báo luôn là câu chung “Kín Inbox · Bạn có thư mới”, không có tên người gửi hay nội dung tin.', 'The notification always reads the generic “Kín Inbox · You have new mail”, with no sender name or message content.')}</li>
<li>${T('Google và Apple biết rằng một thông báo đã được gửi tới máy của bạn vào một thời điểm, theo chính sách riêng tư của họ: <a href="https://policies.google.com/privacy">Google</a>, <a href="https://www.apple.com/legal/privacy/">Apple</a>.', 'Google and Apple learn that a notification was sent to your device at a certain time, under their own privacy policies: <a href="https://policies.google.com/privacy">Google</a>, <a href="https://www.apple.com/legal/privacy/">Apple</a>.')}</li>
<li>${T('Thông báo là tùy chọn. Từ chối hoặc tắt trong Cài đặt của máy thì tin vẫn tới khi bạn mở app.', 'Notifications are optional. If you refuse or turn them off in system settings, messages still arrive when you open the app.')}</li>
</ul>

${h(4)}
<p>${T('Từ bản 0.6.1, ứng dụng Android không có trên Play Store nên tự kiểm tra bản mới. App tải tệp công khai <code>latest.json</code> từ <a href="https://github.com/duconmang-io/kin-releases">GitHub</a> tối đa hai lần mỗi ngày, và chỉ tải tệp cài đặt (APK) khi bạn đồng ý cập nhật.', 'Since 0.6.1 the Android app, which isn’t on the Play Store, checks for new versions itself. It fetches a public <code>latest.json</code> file from <a href="https://github.com/duconmang-io/kin-releases">GitHub</a> at most twice a day, and only downloads the installer (APK) when you agree to update.')}</p>
<ul>
<li>${T('GitHub (Microsoft) thấy địa chỉ IP của máy, thời điểm và chuỗi nhận dạng <code>KinInbox-Android/&lt;phiên bản&gt;</code>, theo <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">chính sách của GitHub</a>. App không gửi mã định danh, danh bạ hay tin nhắn.', 'GitHub (Microsoft) sees your IP address, the time and the identifier <code>KinInbox-Android/&lt;version&gt;</code>, under <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>. The app sends no identity, contacts or messages.')}</li>
<li>${T('Trước khi cài, app kiểm tra mã SHA-256 và chữ ký của tệp; Android chỉ cài nếu tệp được ký bằng đúng khóa của ứng dụng đang dùng. Danh bạ và tin nhắn được giữ nguyên.', 'Before installing, the app checks the file’s SHA-256 and signature; Android only installs it if it is signed with the same key as the app you have. Contacts and messages are kept.')}</li>
<li>${T('Tắt được trong Cài đặt → Cập nhật. Bản iOS được cập nhật qua App Store.', 'You can turn this off in Settings → Updates. The iOS app is updated through the App Store.')}</li>
</ul>

${h(5)}
<table><thead><tr><th>${T('Quyền', 'Permission')}</th><th>${T('Dùng để', 'Used for')}</th></tr></thead><tbody>
<tr><td>${T('Camera', 'Camera')}</td><td>${T('Chỉ để quét mã QR kết bạn. Hình ảnh được xử lý ngay trên máy, không lưu và không gửi đi.', 'Only to scan friend QR codes. Frames are processed on the phone, never saved or sent.')}</td></tr>
<tr><td>${T('Thông báo', 'Notifications')}</td><td>${T('Hiện “Bạn có thư mới” khi app đang tắt.', 'Show “You have new mail” while the app is closed.')}</td></tr>
<tr><td>${T('Sinh trắc học (vân tay, Face ID, Touch ID)', 'Biometrics (fingerprint, Face ID, Touch ID)')}</td><td>${T('Mở khóa app. Việc nhận diện do hệ điều hành làm; app chỉ nhận kết quả đúng / sai, không bao giờ thấy dữ liệu sinh trắc.', 'Unlock the app. Matching is done by the operating system; the app only gets a yes / no and never sees biometric data.')}</td></tr>
<tr><td>Internet</td><td>${T('Gửi và nhận tin, kết nối relay và mailbox, kiểm tra bản cập nhật (Android).', 'Send and receive messages, connect to the relay and mailbox, check for updates (Android).')}</td></tr>
<tr><td>${T('Cài bản cập nhật (Android)', 'Install updates (Android)')}</td><td>${T('Chỉ để cài bản mới của chính Kín Inbox. Android hỏi bạn bật “Cho phép từ nguồn này” một lần, và vẫn hỏi xác nhận trước mỗi lần cài.', 'Only to install new versions of Kín Inbox itself. Android asks you to turn on “Allow from this source” once and still asks before each install.')}</td></tr>
</tbody></table>
<p>${T('Kín Inbox không xin quyền danh bạ, vị trí, micro, ảnh hay bộ nhớ.', 'Kín Inbox doesn’t ask for contacts, location, microphone, photos or storage.')}</p>

${h(6)}
<ul>
<li>${T('Không quảng cáo và không có SDK quảng cáo.', 'No ads and no advertising SDKs.')}</li>
<li>${T('Không công cụ phân tích, không đo hành vi, không báo lỗi tự động trong app.', 'No analytics, no behaviour tracking and no automatic crash reports in the app.')}</li>
<li>${T('Không đồng bộ danh bạ, không tìm bạn theo số điện thoại hay e-mail.', 'No contact sync and no finding people by phone number or e-mail.')}</li>
<li>${T('Không sao lưu tin nhắn lên máy chủ hay đám mây.', 'No backup of messages to our servers or any cloud.')}</li>
<li>${T('Font chữ nhúng sẵn trong app; app không tải tài nguyên từ bên thứ ba khi chạy.', 'Fonts are bundled; the app doesn’t fetch resources from third parties while running.')}</li>
</ul>

${h(7)}
<ul>
<li>${T('<b>Xóa một cuộc trò chuyện:</b> Hồ sơ người bạn → Xóa lịch sử trò chuyện.', '<b>Delete a conversation:</b> friend’s file → Clear chat history.')}</li>
<li>${T('<b>Gỡ bạn:</b> Hồ sơ người bạn → Gỡ bạn. Hai máy không nhắn cho nhau được nữa và hộp thư đó không còn được báo thông báo.', '<b>Remove a friend:</b> friend’s file → Remove friend. The two phones can no longer message each other and that inbox stops triggering notifications.')}</li>
<li>${T('<b>Xóa sạch:</b> Cài đặt → Vùng nguy hiểm → Xóa toàn bộ dữ liệu. Khóa danh tính, bạn bè, lịch sử và cài đặt bị xóa khỏi máy; không khôi phục được.', '<b>Wipe everything:</b> Settings → Danger zone → Erase all data. Your identity key, friends, history and settings are erased from the phone and can’t be recovered.')}</li>
<li>${T('Gỡ cài đặt app cũng xóa toàn bộ dữ liệu trên máy. Blob còn trên mailbox tự hết hạn sau 14 ngày.', 'Uninstalling also erases everything on the phone. Any blobs left on the mailbox expire within 14 days.')}</li>
<li>${T(`Muốn xóa ngay đăng ký thông báo hoặc hỏi về dữ liệu của mình, e-mail <a href="mailto:${MAIL}">${MAIL}</a>.`, `To have a push registration removed right away, or to ask about your data, e-mail <a href="mailto:${MAIL}">${MAIL}</a>.`)}</li>
</ul>

${h(8)}
<ul>
<li>${T('Kết nối giữa hai máy dùng QUIC/TLS 1.3, xác thực bằng khóa của từng thiết bị; relay chỉ thấy gói đã mã hóa.', 'Connections between phones use QUIC/TLS 1.3, authenticated by each device’s key; the relay only sees encrypted packets.')}</li>
<li>${T('Kết bạn qua link gửi từ xa chỉ an toàn bằng kênh bạn gửi link. Hãy so <b>mã an toàn</b> để chắc không ai chen vào giữa.', 'Adding someone through a link sent remotely is only as safe as the channel you sent it over. Compare the <b>safety number</b> to be sure nobody is in the middle.')}</li>
<li>${T('Đây là bản thử nội bộ: tin chờ trên mailbox chưa có forward secrecy, mỗi danh tính dùng trên một máy, và mã nguồn chưa được kiểm toán độc lập.', 'This is an internal preview: mailbox messages don’t have forward secrecy yet, each identity works on one device, and the code hasn’t been independently audited.')}</li>
<li>${T('Trên iOS không chặn được chụp màn hình; app che nội dung khi bạn chuyển app. Trên Android app chặn chụp và quay màn hình khi bật tùy chọn này.', 'iOS doesn’t allow blocking screenshots, so the app hides content when you switch apps. On Android the app blocks screenshots and screen recording when this option is on.')}</li>
</ul>
<p>${T(`Phát hiện lỗ hổng? Vui lòng báo riêng qua <a href="mailto:${MAIL}?subject=Kin%20Inbox%20security">${MAIL}</a> trước khi công bố.`, `Found a vulnerability? Please report it privately to <a href="mailto:${MAIL}?subject=Kin%20Inbox%20security">${MAIL}</a> before disclosing it.`)}</p>

${h(9)}
<p>${T('Trang kinbox.duconmang.io.vn là trang tĩnh trên GitHub Pages. GitHub có thể ghi địa chỉ IP của người truy cập theo <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">chính sách của GitHub</a>.', 'kinbox.duconmang.io.vn is a static site on GitHub Pages. GitHub may log visitors’ IP addresses under <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">its own privacy statement</a>.')}</p>
<ul>
<li>${T('Font chữ được phục vụ từ chính trang này, không tải từ Google Fonts.', 'Fonts are served from this site, not from Google Fonts.')}</li>
<li>${T('Bộ đếm lượt xem dùng chung của duconmang.io.vn chỉ cộng 1 vào số đếm theo ngày cho mỗi lượt xem trang và bấm tải. Không cookie, không gửi định danh nào, tôn trọng Do Not Track. Số đếm lưu trên Google Firestore, nên Google thấy địa chỉ IP của yêu cầu đó.', 'The shared duconmang.io.vn counter only adds 1 to a daily tally for each page view and download click. No cookies, no identifiers, and it respects Do Not Track. The tally is stored on Google Firestore, so Google sees the IP address of that request.')}</li>
<li>${T('Nút Ủng hộ chỉ tải ảnh mã QR từ duconmang.io.vn khi bạn mở nó.', 'The Support button only loads QR images from duconmang.io.vn when you open it.')}</li>
</ul>

${h(10)}
<p>${T('Kín Inbox không dành cho trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu của trẻ em.', 'Kín Inbox isn’t intended for children under 13 and doesn’t knowingly collect data from children.')}</p>

${h(11)}
<p>${T('Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo; thay đổi lớn sẽ được ghi trong mục Có gì mới của ứng dụng.', 'When this policy changes, the date at the top changes too; significant changes are also noted in the app’s What’s new section.')}</p>
<p>${T('Đơn vị phụ trách: duconmang (cá nhân phát triển), Việt Nam.', 'Responsible party: duconmang (independent developer), Vietnam.')} E-mail: <a href="mailto:${MAIL}">${MAIL}</a></p>
</main>
${footer(T, pre)}
</div>
${scripts(lang)}
</body>
</html>
`;
}

function notFound() {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- CSP: chỉ chạy script của chính trang; bộ đếm gọi Firestore; hộp ủng hộ nhúng duconmang.io.vn/qr. GitHub Pages không cho đặt header nên dùng thẻ meta (frame-ancestors không áp dụng qua meta). -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self' https://firestore.googleapis.com; frame-src https://duconmang.io.vn; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>Không tìm thấy trang · Page not found · Kín Inbox</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1B1A17">
<link rel="icon" href="/assets/kin.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>${BASE_CSS}${DOC_CSS}</style>
</head>
<body>
<div style="font-family: 'Be Vietnam Pro', sans-serif; color: #1B1A17; font-size: 17px; line-height: 1.65">
<div class="home-bar"><div class="wrap" style="display: flex; justify-content: space-between; min-height: 40px; align-items: center"><a href="/">← Kín Inbox</a><a href="https://duconmang.io.vn/">duconmang.io.vn</a></div></div>
<main>
<p class="m" style="margin: 0; font-size: 13px; color: #A3341F">404</p>
<h1 class="d" style="margin-top: 12px">Không tìm thấy trang này</h1>
<p lang="en" style="font-size: 20px">Page not found</p>
<p style="margin-top: 28px; display: flex; gap: 12px; flex-wrap: wrap"><a href="/vi/" class="btn solid sm">Về trang Kín Inbox</a><a href="/" class="btn line sm" lang="en">Kín Inbox home</a></p>
</main>
</div>
</body>
</html>
`;
}

function sitemap() {
  const alt = (en, vi) => `
    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${en}"/>
    <xhtml:link rel="alternate" hreflang="vi" href="${ORIGIN}${vi}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${en}"/>`;
  const u = (loc, en, vi) => `  <url>
    <loc>${ORIGIN}${loc}</loc>
    <lastmod>${UPDATED.iso}</lastmod>${alt(en, vi)}
  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${u('/', '/', '/vi/')}
${u('/vi/', '/', '/vi/')}
${u('/privacy/', '/privacy/', '/vi/privacy/')}
${u('/vi/privacy/', '/privacy/', '/vi/privacy/')}
</urlset>
`;
}

out('index.html', home('en'));
out('vi/index.html', home('vi'));
out('privacy/index.html', privacy('en'));
out('vi/privacy/index.html', privacy('vi'));
out('404.html', notFound());
out('sitemap.xml', sitemap());
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
