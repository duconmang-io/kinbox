// Màn hình app Kín Inbox dựng lại bằng HTML/CSS theo docs/DESIGN.md (Paper & Ink).
// Mọi kích thước viết theo "u" = 1 dp trên màn 360 dp; build.mjs đổi `14u` thành calc(14*var(--u)).

export const UI_CSS = `
.scr{container-type:inline-size;position:relative;width:100%;height:100%;overflow:hidden;border-radius:25px}
.ui{--u:calc(100cqw/360);--paper:#F3EFE6;--paper2:#E9E3D6;--paper3:#DCD4C2;--ink:#1B1A17;--ink2:#4B473F;--ink3:#635E54;--rule:#CFC6B4;--seal:#A3341F;--onSeal:#FBF8F1;--blue:#234A73;--bOut:#1B1A17;--onOut:#F3EFE6;--card:rgba(255,255,255,.85);--grid:rgba(27,26,23,.05);
  position:absolute;inset:0;display:flex;flex-direction:column;background:var(--paper);color:var(--ink);font-family:'Plus Jakarta Sans','Be Vietnam Pro',sans-serif;font-size:14u;line-height:1.35;
  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:24u 24u}
.ui.dark{--paper:#15140F;--paper2:#201E19;--paper3:#2D2A23;--ink:#EEE8DA;--ink2:#B9B2A2;--ink3:#948D7E;--rule:#38352D;--seal:#E2775F;--onSeal:#15140F;--blue:#93B6DD;--bOut:#DCD5C5;--onOut:#15140F;--card:rgba(32,30,25,.92);--grid:rgba(238,232,218,.04)}
.ui *{box-sizing:border-box}
.ui .mono{font-family:'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase}
.ui .sb{flex:none;height:30u;padding:0 22u;display:flex;align-items:center;justify-content:space-between;font-size:12.5u;font-weight:700}
.ui .sb i{display:flex;gap:5u;align-items:center}
.ui .sb i b{display:block;width:16u;height:9u;border:1.4u solid var(--ink);border-radius:3u}
.ui .sb i em{display:block;width:12u;height:9u;background:linear-gradient(90deg,var(--ink) 0 22%,transparent 22% 39%,var(--ink) 39% 61%,transparent 61% 78%,var(--ink) 78%);clip-path:polygon(0 100%,100% 0,100% 100%)}
.ui .hd{flex:none;display:flex;align-items:center;justify-content:space-between;padding:8u 20u 10u}
.ui .ib{width:40u;height:40u;border-radius:50%;border:1u solid var(--rule);display:flex;align-items:center;justify-content:center}
.ui svg.ic{width:22u;height:22u;fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ui .strip{flex:none;display:flex;justify-content:space-between;align-items:center;padding:7u 20u;border-top:1u solid var(--rule);border-bottom:1u solid var(--rule);font-size:9.5u;color:var(--ink2)}
.ui .dot{display:inline-block;width:7u;height:7u;border-radius:50%;background:#2E8B57;margin-right:6u;vertical-align:1u}
.ui .list{flex:1;display:flex;flex-direction:column;gap:10u;padding:12u 16u;overflow:hidden}
.ui .doc{position:relative;background:var(--card);border:1u solid var(--rule);border-radius:12u;padding:11u 14u 12u;overflow:hidden}
.ui .doc.new{border:1.5u solid var(--ink)}
.ui .doc.new:after{content:"";position:absolute;top:0;right:0;width:18u;height:18u;background:var(--seal);clip-path:polygon(0 0,100% 0,100% 100%)}
.ui .doc .top{display:flex;justify-content:space-between;align-items:center;font-size:9.5u;color:var(--ink3)}
.ui .stamp{font-size:8.5u;font-weight:700;padding:2u 6u;border-radius:4u;border:1.2u solid var(--blue);color:var(--blue);transform:rotate(-3deg)}
.ui .stamp.un{border-style:dashed;border-color:var(--seal);color:var(--seal);transform:none}
.ui .doc .row{display:flex;align-items:center;gap:11u;margin-top:9u}
.ui .av{flex:none;width:38u;height:38u;border-radius:50%;background:var(--paper2);border:1u solid var(--rule);display:flex;align-items:center;justify-content:center;font-family:Georgia,'Times New Roman',serif;font-size:17u;color:var(--ink)}
.ui .who{flex:1;min-width:0}
.ui .who b{display:block;font-size:15u;font-weight:700;letter-spacing:-.01em}
.ui .who span{display:block;font-size:12.5u;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ui .meta{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:5u;font-size:9.5u;color:var(--ink3)}
.ui .badge{min-width:19u;height:19u;padding:0 5u;border-radius:10u;background:var(--seal);color:var(--onSeal);font-size:10.5u;font-weight:700;display:flex;align-items:center;justify-content:center;font-family:'Plus Jakarta Sans',sans-serif;letter-spacing:0}
.ui .fab{position:absolute;right:18u;bottom:78u;width:52u;height:52u;border-radius:16u;background:var(--ink);display:flex;align-items:center;justify-content:center;box-shadow:0 8u 18u -8u rgba(0,0,0,.45)}
.ui .fab svg.ic{stroke:var(--paper)}
.ui .tabs{flex:none;height:64u;display:flex;justify-content:space-around;align-items:center;background:var(--paper2);border-top:1u solid var(--rule);padding-bottom:4u}
.ui .tab{display:flex;flex-direction:column;align-items:center;gap:3u;font-size:11u;color:var(--ink2);font-weight:600}
.ui .tab .pill{width:52u;height:28u;border-radius:14u;display:flex;align-items:center;justify-content:center}
.ui .tab.on{color:var(--ink)}.ui .tab.on .pill{background:var(--paper3)}
.ui .ch{flex:none;height:56u;display:flex;align-items:center;gap:10u;padding:0 12u;border-bottom:1u solid var(--rule)}
.ui .ch .av{width:34u;height:34u;font-size:15u}
.ui .ch b{display:block;font-size:15u;font-weight:700}
.ui .ch span{display:block;font-size:9u;color:var(--ink3)}
.ui .note{margin:12u 24u 4u;padding:8u 12u;border:1.2u dashed var(--ink3);border-radius:8u;font-size:11.5u;color:var(--ink2);text-align:center}
.ui .msgs{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:8u;padding:10u 14u}
.ui .day{align-self:center;font-size:9u;color:var(--ink3);margin:4u 0}
.ui .bb{max-width:76%;padding:8u 12u 6u;border-radius:18u;font-size:14u}
.ui .bb small{display:block;text-align:right;font-family:'JetBrains Mono',monospace;font-size:9u;margin-top:3u;opacity:.7}
.ui .bb.in{align-self:flex-start;background:var(--paper2);border-bottom-left-radius:4u}
.ui .bb.out{align-self:flex-end;background:var(--bOut);color:var(--onOut);border-bottom-right-radius:4u}
.ui .cmp{flex:none;display:flex;gap:8u;align-items:center;padding:8u 12u 16u}
.ui .cmp div{flex:1;height:44u;border-radius:22u;background:var(--paper2);border:1u solid var(--rule);display:flex;align-items:center;padding:0 16u;color:var(--ink3);font-size:14u}
.ui .send{flex:none;width:44u;height:44u;border-radius:14u;background:var(--ink);display:flex;align-items:center;justify-content:center}
.ui .send svg.ic{stroke:var(--paper)}
.ui .h1{font-size:27u;font-weight:800;letter-spacing:-.02em;padding:6u 20u 12u}
.ui .seg{display:flex;margin:0 20u;border:1u solid var(--rule);border-radius:19u;overflow:hidden;height:38u}
.ui .seg span{flex:1;display:flex;align-items:center;justify-content:center;gap:6u;font-size:13u;font-weight:600}
.ui .seg span+span{border-left:1u solid var(--rule)}
.ui .seg .on{background:var(--paper3)}
.ui .qrbox{margin:18u auto 0;width:252u;padding:14u;background:#F6F2E9;border:1u solid var(--rule);border-radius:16u}
.ui .qrbox svg{display:block;width:100%;height:auto}
.ui .timer{text-align:center;margin-top:12u;font-size:11u;color:var(--seal);font-weight:700}
.ui .shield{display:flex;gap:10u;margin:12u 24u 0;font-size:12u;color:var(--ink2);align-items:flex-start}
.ui .shield svg.ic{flex:none;width:18u;height:18u;stroke:var(--blue)}
.ui .btns{display:flex;gap:8u;margin:14u 20u 0}
.ui .btn2{flex:1;height:44u;border-radius:22u;display:flex;align-items:center;justify-content:center;font-size:13.5u;font-weight:700;border:1.4u solid var(--ink)}
.ui .btn2.solid{background:var(--ink);color:var(--paper)}
.ui .vh{padding:8u 24u 0}
.ui .vh p{margin:0;font-size:13u;color:var(--ink2)}
.ui .sn{display:grid;grid-template-columns:repeat(3,1fr);gap:12u 10u;margin:18u 24u 0;padding:18u 16u;background:var(--card);border:1u solid var(--rule);border-radius:14u;font-family:'JetBrains Mono',monospace;font-size:17u;font-weight:600;text-align:center;letter-spacing:.04em}
.ui .foot{margin:14u 24u 0;font-size:11u;color:var(--ink3)}
.ui .lock{flex:1;display:flex;flex-direction:column;align-items:center;padding-top:34u}
.ui .lock img{width:66u;height:66u}
.ui .lock h4{margin:16u 0 0;font-size:21u;font-weight:800;letter-spacing:-.02em}
.ui .lock p{margin:4u 0 0;font-size:12.5u;color:var(--ink2)}
.ui .dots{display:flex;gap:14u;margin:22u 0 26u}
.ui .dots i{width:12u;height:12u;border-radius:50%;border:1.5u solid var(--ink)}
.ui .dots i.f{background:var(--ink)}
.ui .pad{display:grid;grid-template-columns:repeat(3,68u);gap:12u 22u}
.ui .pad span{width:68u;height:68u;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:27u;font-weight:700;background:var(--paper2);border:1u solid var(--rule)}
.ui .pad span.e{background:none;border:0}
.ui .pad span.e svg.ic{width:30u;height:30u}
`;

const P = {
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  inbox: '<path d="M4 13l2.5-7h11L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
  add: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 19c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M18.5 7v6M15.5 10h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  send: '<path d="M5 12h12M12 6l6 6-6 6"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  finger: '<path d="M8 20c-1-2-1.5-4-1.5-7a5.5 5.5 0 0 1 11 0"/><path d="M11.5 21c-.8-2.2-1.2-4.6-1.2-8a1.7 1.7 0 0 1 3.4 0c0 2.4.4 4.8 1.3 7"/><path d="M17.5 17c.2-1.3.2-2.6 0-4"/>',
  del: '<path d="M9 6h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5-6z"/><path d="M12 10l4 4M16 10l-4 4"/>',
};
const ic = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;

const statusBar = () => `<div class="sb"><span>9:41</span><i><em></em><b></b></i></div>`;

function tabs(T, on) {
  const t = [
    ['inbox', T('Hộp thư', 'Inbox')],
    ['add', T('Kết bạn', 'Add')],
    ['gear', T('Cài đặt', 'Settings')],
  ];
  return `<div class="tabs">${t.map(([k, l], i) => `<div class="tab${i === on ? ' on' : ''}"><div class="pill">${ic(k)}</div>${l}</div>`).join('')}</div>`;
}

export function inbox(T, dark = false) {
  const lock = dark ? 'lockup-ink.svg?v=2' : 'lockup-paper.svg?v=2';
  const docs = [
    { code: 'HS-7F3A·91C2', ok: true, i: 'L', name: 'Lan Anh', last: T('Ok, tối nay 8h họp nhé', 'OK, meeting at 8 tonight'), time: '14:05', n: 2 },
    { code: 'HS-2B90·E4D7', ok: true, i: 'Q', name: 'Minh Quân', last: T('Bạn: Đã gửi bản cuối rồi', 'You: Sent the final draft'), time: '11:32', tick: '✓✓' },
    { code: 'HS-C15E·0A68', ok: false, i: 'P', name: 'Hà Phương', last: T('Chào bạn, mình là Phương', 'Hi, it’s Phuong here'), time: T('HÔM QUA', 'YDAY') },
    { code: 'HS-91AD·37F0', ok: true, i: 'K', name: 'Tuấn Kiệt', last: T('Bạn: Nhận được rồi nhé', 'You: Got it, thanks'), time: T('T2', 'MON'), tick: '✓✓' },
    { code: 'HS-5E62·B81C', ok: true, i: 'T', name: 'Thu Trang', last: T('Hẹn cà phê sáng mai', 'Coffee tomorrow morning?'), time: '24/11' },
  ];
  return `<div class="ui${dark ? ' dark' : ''}">${statusBar()}
<div class="hd"><img src="/assets/${lock}" alt="" style="height:30u;width:auto"><div class="ib">${ic('scan')}</div></div>
<div class="strip mono"><span><span class="dot"></span>${T('Relay riêng · đã kết nối', 'Own relay · connected')}</span><span>${T('5 hồ sơ', '5 files')}</span></div>
<div class="list">${docs.map((d) => `<div class="doc${d.n ? ' new' : ''}"><div class="top mono"><span>${d.code}</span><span class="stamp mono${d.ok ? '' : ' un'}">${d.ok ? T('Đã xác minh', 'Verified') : T('Chưa xác minh', 'Unverified')}</span></div>
<div class="row"><div class="av">${d.i}</div><div class="who"><b>${d.name}</b><span>${d.last}</span></div><div class="meta mono"><span>${d.time}</span>${d.n ? `<span class="badge">${d.n}</span>` : d.tick ? `<span>${d.tick}</span>` : ''}</div></div></div>`).join('')}</div>
<div class="fab">${ic('plus')}</div>
${tabs(T, 0)}</div>`;
}

export function chat(T) {
  return `<div class="ui">${statusBar()}
<div class="ch">${ic('back')}<div class="av">L</div><div style="flex:1"><b>Lan Anh</b><span class="mono">${T('Trực tiếp · P2P', 'Direct · P2P')}</span></div><svg class="ic" viewBox="0 0 24 24" style="stroke:var(--blue)">${P.shield}</svg></div>
<div class="note">${T('Tin nhắn mã hóa đầu-cuối. Chỉ máy của hai bạn đọc được.', 'End-to-end encrypted. Only your two phones can read it.')}</div>
<div class="msgs">
<div class="day mono">${T('Hôm qua', 'Yesterday')}</div>
<div class="bb out">${T('Mai em rảnh buổi chiều không?', 'Are you free tomorrow afternoon?')}<small>21:40 ✓✓</small></div>
<div class="bb in">${T('Rảnh ạ, có gì anh nhắn em nhé', 'Yes, just message me')}<small>21:44</small></div>
<div class="day mono">${T('Hôm nay', 'Today')}</div>
<div class="bb in">${T('Chiều nay anh gửi bản hợp đồng chưa?', 'Did you send the contract this afternoon?')}<small>14:02</small></div>
<div class="bb out">${T('Gửi rồi, em xem giúp anh nhé', 'Sent it, could you take a look?')}<small>14:03 ✓✓</small></div>
<div class="bb in">${T('Ok, tối nay 8h họp nhé', 'OK, meeting at 8 tonight')}<small>14:05</small></div>
<div class="bb out">${T('Chốt 8h. Hẹn gặp em', 'Done, 8 it is. See you')}<small>14:06 ✓</small></div>
</div>
<div class="cmp"><div>${T('Viết tin nhắn…', 'Write a message…')}</div><span class="send">${ic('send')}</span></div></div>`;
}

export function invite(T, qrSvg, timer = '09:42') {
  return `<div class="ui">${statusBar()}
<div class="h1" style="padding-top:14u">${T('Kết bạn', 'Add a friend')}</div>
<div class="seg"><span class="on">${ic('check').replace('class="ic"', 'class="ic" style="width:16u;height:16u"')}${T('Mã của tôi', 'My code')}</span><span>${T('Quét mã', 'Scan')}</span></div>
<div class="qrbox">${qrSvg}</div>
<div class="timer mono">${T('Hết hạn sau ', 'Expires in ')}${timer}</div>
<div class="shield">${P.shield ? `<svg class="ic" viewBox="0 0 24 24">${P.shield}</svg>` : ''}<span>${T('Mã dùng một lần. Chỉ đưa cho người bạn muốn kết bạn, trực tiếp hoặc qua kênh tin cậy.', 'One-time code. Show it only to the person you want to add, in person or over a channel you trust.')}</span></div>
<div class="btns"><span class="btn2">${T('Sao chép link', 'Copy link')}</span><span class="btn2 solid">${T('Mã mới', 'New code')}</span></div>
<div style="flex:1"></div>
${tabs(T, 1)}</div>`;
}

export function verify(T) {
  const g = ['31842', '07715', '62940', '18853', '44027', '95316', '20581', '73649', '05172', '88430', '61295', '39064'];
  return `<div class="ui">${statusBar()}
<div class="ch">${ic('back')}<div style="flex:1"><b>${T('Mã an toàn', 'Safety number')}</b><span class="mono">Lan Anh</span></div></div>
<div class="vh" style="padding-top:18u"><p>${T('Mở màn này trên máy của Lan Anh và so từng nhóm số. Khớp hết nghĩa là không ai chen vào giữa.', 'Open this screen on Lan Anh’s phone and compare each group. If they all match, nobody is in the middle.')}</p></div>
<div class="sn">${g.map((x) => `<span>${x}</span>`).join('')}</div>
<div class="btns" style="margin-top:20u"><span class="btn2 solid">${T('Đánh dấu đã xác minh', 'Mark as verified')}</span></div>
<div class="foot">${T('Hoặc quét mã QR của nhau khi gặp mặt.', 'Or scan each other’s QR code in person.')}</div>
</div>`;
}

export function lock(T, filled = 3, pressed = null) {
  const k = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const key = (x) => `<span${x === pressed ? ' style="background:var(--ink);color:var(--paper)"' : ''}>${x}</span>`;
  return `<div class="ui">${statusBar()}
<div class="lock"><img src="/assets/kin-icon.svg" alt="" style="border-radius:15u">
<h4>${T('Nhập mã PIN', 'Enter your PIN')}</h4><p>${T('hoặc dùng vân tay / Face ID', 'or use fingerprint / Face ID')}</p>
<div class="dots">${[0, 1, 2, 3, 4, 5].map((i) => `<i${i < filled ? ' class="f"' : ''}></i>`).join('')}</div>
<div class="pad">${k.map(key).join('')}<span class="e">${ic('finger')}</span>${key('0')}<span class="e">${ic('del')}</span></div>
</div></div>`;
}

export const toU = (s) => s.replace(/(-?\d+(?:\.\d+)?)u\b/g, 'calc($1*var(--u))');
