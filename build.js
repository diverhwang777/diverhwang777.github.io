// Rebuilds index.html and privacy/index.html from games.json. Usage: node build.js
const fs = require('fs');
const { updated, games } = JSON.parse(fs.readFileSync('games.json', 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = 'body{margin:0;font-family:system-ui,"Malgun Gothic",sans-serif;background:#f6f4ef;color:#23252e;line-height:1.65}header,main,footer{max-width:960px;margin:auto;padding:24px 20px}h1{margin:16px 0 4px}h2{margin-top:32px}a{color:#a33757}';
const page = (title, desc, extra, body) => `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<meta name="description" content="${desc}"><style>${css}${extra}</style></head><body>${body}</body></html>
`;
const cards = games.filter(g => g.live).map(g => `<li><a href="https://play.google.com/store/apps/details?id=${g.id}"><b>${esc(g.title)}</b><span>${esc(g.short)}</span></a></li>`).join('\n');
fs.writeFileSync('index.html', page('해피컴퍼니 - 모바일 게임', '해피컴퍼니가 만든 안드로이드 게임 모음',
  'ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}li a{display:block;height:100%;box-sizing:border-box;background:#fff;border:1px solid #e3dfd5;border-radius:12px;padding:16px;text-decoration:none;color:inherit}li a:hover,li a:focus{border-color:#c2486a}li span{display:block;color:#5b5e6b;font-size:14px;margin-top:4px}',
  `<header><h1>해피컴퍼니</h1><p>가볍게 즐기는 안드로이드 게임을 만들어요.</p></header>
<main><h2>게임</h2><ul>
${cards}
</ul></main>
<footer><a href="/privacy/">개인정보처리방침</a></footer>`));
fs.writeFileSync('privacy/index.html', page('게임 개인정보처리방침 - 해피컴퍼니', '해피컴퍼니 게임의 개인정보처리방침', '.names{columns:3 200px;padding-left:20px}',
  `<header><h1>게임 개인정보처리방침</h1><p>시행일: ${updated}<br>개발자: 해피컴퍼니</p></header>
<main>
<p>해피컴퍼니는 아래 게임(이하 "게임")을 이용하는 분의 개인정보를 소중히 여깁니다. 이 방침은 다음 게임 모두에 적용됩니다.</p>
<ul class="names">
${games.map(g => `<li>${esc(g.name)}</li>`).join('\n')}
</ul>
<h2>1. 수집하는 개인정보</h2><p>없음. 게임은 인터넷 연결을 사용하지 않으며, 이름·이메일·전화번호·위치·연락처·사진·기기 식별자·광고 ID 등 어떠한 개인정보도 수집, 저장, 전송하지 않습니다. 회원가입이나 로그인도 없습니다.</p>
<h2>2. 기기에 저장되는 정보</h2><p>최고 점수, 전적, 진행 상황, 소리 설정처럼 게임에 필요한 정보만 사용자의 기기 안에 저장됩니다. 이 정보는 개발자를 포함한 누구에게도 전송되지 않으며, 앱을 삭제하면 함께 삭제됩니다.</p>
<h2>3. 제3자 제공 및 공유</h2><p>개인정보를 수집하지 않으므로 제3자에게 제공하거나 공유하는 정보가 없습니다.</p>
<h2>4. 광고 및 분석 도구</h2><p>광고, 분석 도구, 결제, 기타 제3자 SDK를 사용하지 않습니다.</p>
<h2>5. 앱 권한</h2><p>진동(VIBRATE) 권한만 사용하며, 게임 중 효과를 위해서만 쓰입니다. 인터넷, 위치, 카메라, 저장소 등 다른 권한은 요청하지 않습니다.</p>
<h2>6. 아동의 개인정보</h2><p>게임은 개인정보를 수집하지 않으므로 아동의 개인정보도 수집하지 않습니다.</p>
<h2>7. 문의</h2><p>개인정보와 관련한 문의는 아래 이메일로 보내 주세요.<br><a href="mailto:diverhwang@gmail.com">diverhwang@gmail.com</a></p>
<h2>8. 방침의 변경</h2><p>이 방침이 바뀌면 이 페이지에 변경 내용과 시행일을 게시합니다.</p>
<h2>Privacy policy (summary)</h2><p>Developer: 해피컴퍼니 (Happy Company). The games listed above do not use the internet and do not collect, store on any server, or share personal data. Scores, progress and settings stay on your device and are removed when you uninstall the game. The games contain no ads, analytics, purchases or third-party SDKs. The only permission used is vibration.</p>
</main>
<footer><a href="/">해피컴퍼니 게임 모음</a></footer>`));
