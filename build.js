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
<p>해피컴퍼니는 아래 게임(이하 "게임")을 이용하는 분의 개인정보를 소중히 여깁니다. 광고가 없는 게임에는 1~8번이, 광고가 있는 게임에는 <a href="#ads">광고가 있는 게임</a> 항목이 적용됩니다.</p>
<h2>광고가 없는 게임</h2>
<ul class="names">
${games.filter(g => !g.ads).map(g => `<li>${esc(g.name)}</li>`).join('\n')}
</ul>
<h2>1. 수집하는 개인정보</h2><p>없음. 게임은 인터넷 연결을 사용하지 않으며, 이름·이메일·전화번호·위치·연락처·사진·기기 식별자·광고 ID 등 어떠한 개인정보도 수집, 저장, 전송하지 않습니다. 회원가입이나 로그인도 없습니다.</p>
<h2>2. 기기에 저장되는 정보</h2><p>최고 점수, 전적, 진행 상황, 소리 설정처럼 게임에 필요한 정보만 사용자의 기기 안에 저장됩니다. 이 정보는 개발자를 포함한 누구에게도 전송되지 않으며, 앱을 삭제하면 함께 삭제됩니다.</p>
<h2>3. 제3자 제공 및 공유</h2><p>개인정보를 수집하지 않으므로 제3자에게 제공하거나 공유하는 정보가 없습니다.</p>
<h2>4. 광고 및 분석 도구</h2><p>광고, 분석 도구, 결제, 기타 제3자 SDK를 사용하지 않습니다.</p>
<h2>5. 앱 권한</h2><p>진동(VIBRATE) 권한만 사용하며, 게임 중 효과를 위해서만 쓰입니다. 인터넷, 위치, 카메라, 저장소 등 다른 권한은 요청하지 않습니다.</p>
<h2>6. 아동의 개인정보</h2><p>게임은 개인정보를 수집하지 않으므로 아동의 개인정보도 수집하지 않습니다.</p>
<h2>7. 문의</h2><p>개인정보와 관련한 문의는 아래 이메일로 보내 주세요.<br><a href="mailto:diverhwang@gmail.com">diverhwang@gmail.com</a></p>
<h2>8. 방침의 변경</h2><p>이 방침이 바뀌면 이 페이지에 변경 내용과 시행일을 게시합니다.</p>
<h2 id="ads">광고가 있는 게임</h2>
<p>다음 게임은 표시된 버전부터 Google AdMob 광고를 보여 줍니다. 그 이전 버전에는 광고가 없으며 위의 1~8번이 적용됩니다.</p>
<ul>
${games.filter(g => g.ads).map(g => `<li>${esc(g.name)} (${g.ads} 버전부터)</li>`).join('\n')}
</ul>
<h3>광고를 위해 처리되는 정보</h3>
<p>게임에 들어 있는 Google 모바일 광고 SDK가 광고 표시, 분석, 부정 사용 방지를 위해 다음 정보를 자동으로 수집하고 Google 및 Google의 광고 파트너와 공유할 수 있습니다.</p>
<ul>
<li>IP 주소 (대략적인 위치를 추정하는 데 쓰일 수 있음)</li>
<li>기기 및 광고 식별자 (Android 광고 ID, 앱 세트 ID 등)</li>
<li>광고와 앱 사용에 관한 정보 (앱 실행, 광고 조회와 클릭 등)</li>
<li>진단 정보 (비정상 종료 기록, 성능 정보 등)</li>
</ul>
<p>이 정보는 암호화되어 전송됩니다. 해피컴퍼니는 이 정보로 이용자를 알아보지 않으며, 이름, 이메일, 전화번호, 연락처, 사진, 정확한 위치는 수집하지 않습니다. 점수, 진행 상황, 설정은 기기에만 저장됩니다. Google의 정보 처리 방식은 <a href="https://policies.google.com/technologies/partner-sites">Google 파트너 사이트 안내</a>와 <a href="https://policies.google.com/privacy">Google 개인정보처리방침</a>에서 확인할 수 있습니다.</p>
<h3>이용자의 선택</h3>
<ul>
<li>Android 설정의 <b>Google &gt; 광고</b>에서 광고 ID를 삭제하거나 재설정할 수 있습니다.</li>
<li>유럽경제지역, 영국, 스위스 등 동의가 필요한 지역에서는 게임을 시작할 때 동의 여부를 묻고, 첫 화면의 "광고 개인정보 설정"에서 언제든 바꿀 수 있습니다.</li>
<li>인터넷을 끄면 광고 없이도 게임을 이용할 수 있습니다.</li>
</ul>
<h3>앱 권한</h3>
<p>진동 권한과 함께, 광고를 불러오기 위한 인터넷, 네트워크 상태, 광고 ID 등의 권한을 사용합니다. 위치, 카메라, 연락처, 저장소 권한은 요청하지 않습니다.</p>
<h3>아동</h3>
<p>아래에 적은 게임을 뺀 나머지 게임은 만 13세 이상을 대상으로 하며, 만 13세 미만 아동의 개인정보를 알면서 수집하지 않습니다.</p>
<p><b>${games.filter(g => g.ads && g.kids).map(g => esc(g.name)).join(', ')}</b>: 아동도 이용하는 게임이라, 나이를 묻지 않고 모든 이용자를 아동으로 보고 광고를 요청합니다. 광고 ID를 사용하지 않고, 맞춤 광고 없이 모든 연령에 맞는 등급의 광고만 보여 줍니다. 광고를 내보내고 부정 사용을 막기 위해 IP 주소, 앱 세트 ID, 광고 조회와 클릭, 진단 정보는 Google이 처리할 수 있습니다.</p>
<h2>Privacy policy (summary)</h2><p>Developer: 해피컴퍼니 (Happy Company).</p>
<p><b>Games with ads</b> (${games.filter(g => g.ads).map(g => `${esc(g.name)} from ${g.ads}`).join(', ')}): the Google Mobile Ads SDK may collect and share IP address (approximate location), device and advertising identifiers, app and ad interactions and diagnostics for advertising, analytics and fraud prevention. Data is encrypted in transit. You can reset or delete your advertising ID in Android settings, and change your consent choice in the game where consent is required. These games are for ages 13 and over, except: ${games.filter(g => g.ads && g.kids).map(g => esc(g.name)).join(', ')}. Children also play these, so every player is treated as a child: no advertising ID, no personalised ads, and only ads rated for all ages. Google may still process the IP address, app set ID, ad views and clicks and diagnostics to deliver ads and prevent fraud.</p>
<p><b>Games without ads</b> (the first list above) do not use the internet and do not collect, store on any server, or share personal data. Scores, progress and settings stay on your device and are removed when you uninstall the game. They contain no ads, analytics, purchases or third-party SDKs. The only permission used is vibration.</p>
</main>
<footer><a href="/">해피컴퍼니 게임 모음</a></footer>`));
