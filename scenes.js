/* 카에룽 연상 장면(한자 카드 그림). 원본 /mnt/project-files/app/kanji-card/ — tools/mkscenes.py로 생성 */
(function(){
const KF='#58c46e',KO='#2c8a45',KI='#1d2b1f';
function kaeStar(cx,cy,r,ir){let p='';for(let i=0;i<10;i++){const rr=i%2?ir:r,a=(-90+i*36)*Math.PI/180;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'Z'}
function kaeSpk(x,y,r,c){const q=r*.18;return `<path d="M${x} ${y-r}Q${x+q} ${y-q} ${x+r} ${y}Q${x+q} ${y+q} ${x} ${y+r}Q${x-q} ${y+q} ${x-r} ${y}Q${x-q} ${y-q} ${x} ${y-r}Z" fill="${c}"/>`}
function kaeFace(cx,ey,dx,my,s,scl,ex,bdy,bdx){let g='';const L=cx-dx,R=cx+dx,w=(a)=>(a*s).toFixed(1),I=KI,sc=x=>scl?`<ellipse cx="${x}" cy="${ey}" rx="${w(15)}" ry="${w(16)}" fill="#fff"/>`:'';
 const eye=(x,k=1)=>{const px=x+(scl?1.5*s:0),py=ey+(scl?2*s:0);return sc(x)+`<ellipse cx="${px}" cy="${py}" rx="${w((scl?9:8.5)*k)}" ry="${w((scl?10.5:11)*k)}" fill="${I}"/><circle cx="${px+2.8*s}" cy="${py-4*s}" r="${w(3.6*k)}" fill="#fff"/><circle cx="${px-3*s}" cy="${py+4.2*s}" r="${w(1.7)}" fill="#fff"/>`};
 const ln=`fill="none" stroke="${I}" stroke-width="${w(3.4)}" stroke-linecap="round"`;
 if(ex==='joy'||ex==='zz'){g+=sc(L)+sc(R)+[L,R].map(x=>`<path d="M${x-9*s} ${ey+3*s}Q${x} ${ey-10*s} ${x+9*s} ${ey+3*s}" fill="none" stroke="${I}" stroke-width="${w(4.6)}" stroke-linecap="round"/>`).join('')}
 else if(ex==='wow')g+=[L,R].map(x=>sc(x)+`<path d="${kaeStar(x+(scl?1.5*s:0),ey+(scl?1.5*s:0),12.5*s,5.6*s)}" fill="${I}" stroke="${I}" stroke-width="${w(2.4)}" stroke-linejoin="round"/><circle cx="${x+3*s}" cy="${ey-3*s}" r="${w(2.4)}" fill="#fff"/>`).join('');
 else g+=eye(L,ex==='sad'?.92:1)+eye(R,ex==='sad'?.92:1);
 if(ex==='sad'){g+=`<path d="M${L-10*s} ${ey-15*s}L${L+6*s} ${ey-21*s}M${R+10*s} ${ey-15*s}L${R-6*s} ${ey-21*s}" ${ln}/><path d="M${cx-8*s} ${my+5*s}Q${cx} ${my-3*s} ${cx+8*s} ${my+5*s}" ${ln}/>`;const tx=L-4*s,ty=ey+14*s;g+=`<path d="M${tx} ${ty}Q${tx+5*s} ${ty+8*s} ${tx} ${ty+11*s}Q${tx-5*s} ${ty+8*s} ${tx} ${ty}Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="1.2"/>`}
 else if(ex==='joy'||ex==='wow'){const k=ex==='wow'?1.25:1;g+=`<path d="M${cx-11*k*s} ${my-2*s}Q${cx} ${my-4*s} ${cx+11*k*s} ${my-2*s}Q${cx+10*k*s} ${my+15*k*s} ${cx} ${my+15*k*s}Q${cx-10*k*s} ${my+15*k*s} ${cx-11*k*s} ${my-2*s}Z" fill="#7a2836"/><ellipse cx="${cx}" cy="${my+(ex==='wow'?13:10)*s}" rx="${w(6*k)}" ry="${w(3.6*k)}" fill="#ff8a9a"/>`}
 else if(ex!=='zz')g+=`<path d="M${cx-7*s} ${my}Q${cx-3.5*s} ${my+5*s} ${cx} ${my}Q${cx+3.5*s} ${my+5*s} ${cx+7*s} ${my}" ${ln} stroke-linejoin="round"/>`;
 g+=[cx-bdx*s,cx+bdx*s].map(x=>`<ellipse cx="${x}" cy="${ey+bdy*s}" rx="${w(8)}" ry="${w(5)}" fill="#ff8fb0" opacity="${ex==='sad'?.35:.75}"/>`).join('');return g}
function kaeArm(x,y,a){return `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="11" transform="rotate(${a} ${x} ${y})" fill="${KF}" stroke="${KO}" stroke-width="4"/>`}
function kaeArms(ex,lx,ly,rx,ry){const A={base:[[0,0,35],[0,0,-35]],joy:[[0,0,35],[8,-34,30]],sad:[[4,6,12],[-4,6,-12]],wow:[[-8,-34,-30],[8,-34,30]]}[ex]||[[0,0,35],[0,0,-35]];return kaeArm(lx+A[0][0],ly+A[0][1],A[0][2])+kaeArm(rx+A[1][0],ry+A[1][1],A[1][2])}
function kaeFrog(ex,st){let s='';
 if(st===6)s+=`<ellipse cx="100" cy="178" rx="86" ry="14" fill="#7fcf8a" stroke="${KO}" stroke-width="3"/><path d="M100 178 L150 168" stroke="${KO}" stroke-width="3"/>`;
 if(st===4)s+=`<path d="M150 160 Q172 156 176 142 Q164 160 146 150Z" fill="${KF}" stroke="${KO}" stroke-width="3.5" stroke-linejoin="round"/>`;
 s+=`<ellipse cx="62" cy="172" rx="20" ry="9" fill="${KF}" stroke="${KO}" stroke-width="4"/><ellipse cx="138" cy="172" rx="20" ry="9" fill="${KF}" stroke="${KO}" stroke-width="4"/>`;
 s+=`<path d="M64 74A28 28 0 0 1 100 70A28 28 0 0 1 136 74C168 82 176 112 172 138C168 166 140 176 100 176C60 176 32 166 28 138C24 112 32 82 64 74Z" fill="${KF}" stroke="${KO}" stroke-width="5" stroke-linejoin="round"/>`;
 s+=`<circle cx="64" cy="80" r="27" fill="${KF}" stroke="${KO}" stroke-width="5"/><circle cx="136" cy="80" r="27" fill="${KF}" stroke="${KO}" stroke-width="5"/><path d="M40 100C40 120 160 120 160 100L160 112C150 130 50 130 40 112Z" fill="${KF}"/>`;
 s+=`<ellipse cx="100" cy="152" rx="46" ry="22" fill="#e9f8d9"/>`;
 if(st===7)s+=`<path d="M34 138 L166 160 L164 176 L30 154Z" fill="#e5383b" stroke="#a4161a" stroke-width="2.5" stroke-linejoin="round"/><text x="99" y="164" font-size="15" font-weight="900" fill="#fff" text-anchor="middle" transform="rotate(9.5 99 158)" font-family="sans-serif">合格</text>`;
 s+=kaeArms(ex,32,140,168,140);
 s+=kaeFace(100,82,36,122,1,true,ex,34,52);
 if(st===8)s+=`<path d="M78 48 L84 22 L94 38 L100 16 L106 38 L116 22 L122 48Z" fill="#ffc83d" stroke="#c98a00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="100" cy="40" r="4" fill="#e5383b"/>`;
 return s}
function kaeTad(ex,legs){let s=`<path d="M128 128C150 112 168 140 186 118C182 150 156 150 130 150Z" fill="${KF}" stroke="${KO}" stroke-width="4.5" stroke-linejoin="round"/>`;
 if(legs)s+=`<ellipse cx="122" cy="172" rx="18" ry="9" transform="rotate(20 122 172)" fill="${KF}" stroke="${KO}" stroke-width="4"/><ellipse cx="66" cy="172" rx="18" ry="9" transform="rotate(-15 66 172)" fill="${KF}" stroke="${KO}" stroke-width="4"/>`;
 s+=`<ellipse cx="94" cy="128" rx="56" ry="46" fill="${KF}" stroke="${KO}" stroke-width="5"/><path d="M64 100Q74 88 90 85" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
 if(legs>1)s+=kaeArms(ex,46,150,142,150);
 return s+kaeFace(94,122,22,142,.9,false,ex,14,40)}
/* 한자 카드 연상 장면(카에룽 출연) — 2026-12-11 샘플. kae.js(kaeFace, KF/KO) 필요. viewBox 0 0 400 300 */
const SC_BG='#fbf8f3';
/* ★ 카에룽 그리기는 여기 fr()·POSE 한 곳에만 있음(2026-12-12). 마스코트 몸이 바뀌면 fr()와 POSE만 고치면 모든 장면에 반영.
   새 장면은 가능하면 arms 숫자 대신 pose:'up' 같은 이름을 쓸 것. */
const POSE={down:[[32,140,35],[168,140,-35]],up:[[14,96,160],[186,96,-160]],waveR:[[32,140,35],[186,96,-160]],waveL:[[14,96,160],[168,140,-35]],
 wide:[[12,124,90,10,22],[188,124,-90,10,22]],hold:[[62,146,-40],[138,146,40]],reachR:[[32,140,35],[190,116,-100,10,20]],reachL:[[10,116,100,10,20],[168,140,-35]]};
/* 카에룽 몸(팔 없이) + 팔 직접 지정. x,y=발 가운데, s=크기, o={ex,rot,arms:[[x,y,각],[x,y,각]],hat,bow,flip} */
function fr(x,y,s,o){o=o||{};const ex=o.ex||'base';let b='';
 b+=`<ellipse cx="100" cy="182" rx="62" ry="8" fill="#000" opacity=".1"/>`;
 if(o.back)b+=o.back;
 b+=`<ellipse cx="62" cy="172" rx="20" ry="9" fill="${KF}" stroke="${KO}" stroke-width="4"/><ellipse cx="138" cy="172" rx="20" ry="9" fill="${KF}" stroke="${KO}" stroke-width="4"/>`;
 b+=`<path d="M64 74A28 28 0 0 1 100 70A28 28 0 0 1 136 74C168 82 176 112 172 138C168 166 140 176 100 176C60 176 32 166 28 138C24 112 32 82 64 74Z" fill="${KF}" stroke="${KO}" stroke-width="5" stroke-linejoin="round"/>`;
 b+=`<circle cx="64" cy="80" r="27" fill="${KF}" stroke="${KO}" stroke-width="5"/><circle cx="136" cy="80" r="27" fill="${KF}" stroke="${KO}" stroke-width="5"/><path d="M40 100C40 120 160 120 160 100L160 112C150 130 50 130 40 112Z" fill="${KF}"/>`;
 b+=`<ellipse cx="100" cy="152" rx="46" ry="22" fill="#e9f8d9"/>`;
 if(o.under)b+=o.under;
 const A=o.arms||POSE[o.pose||'down'];
 b+=A.map(a=>`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[3]||7.5}" ry="${a[4]||11}" transform="rotate(${a[2]} ${a[0]} ${a[1]})" fill="${KF}" stroke="${KO}" stroke-width="4"/>`).join('');
 b+=kaeFace(100,82,36,122,1,true,ex,34,52);
 if(o.hat)b+=`<ellipse cx="100" cy="52" rx="78" ry="14" fill="#f2c45a" stroke="#b8862a" stroke-width="4"/><path d="M62 52Q64 14 100 12Q136 14 138 52Z" fill="#f2c45a" stroke="#b8862a" stroke-width="4"/><path d="M63 44Q100 52 137 44" stroke="#d9302c" stroke-width="7" fill="none"/>`;
 if(o.bow)b+=`<g transform="translate(100 50)"><path d="M0 0L-26 -14Q-32 0 -26 14Z" fill="#ff7aa8" stroke="#d64f80" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 0L26 -14Q32 0 26 14Z" fill="#ff7aa8" stroke="#d64f80" stroke-width="3.5" stroke-linejoin="round"/><circle r="7" fill="#ff7aa8" stroke="#d64f80" stroke-width="3.5"/></g>`;
 if(o.over)b+=o.over;
 if(o.col)b=b.split(KF).join(o.col[0]).split(KO).join(o.col[1]);
 return `<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${(o.flip?-s:s)} ${s}) translate(-100 -176)">${b}</g>`}
/* 올챙이 카에룽(아기) */
function tad(x,y,s,ex,rot){return `<g transform="translate(${x} ${y}) rotate(${rot||0}) scale(${s}) translate(-100 -150)">${kaeTad(ex||'base',0)}</g>`}
/* 부품 배지: 장면 속 사물에 붙는 작은 한자 표시 */
function bd(x,y,ch,c){c=c||'#2f8fd6';return `<g transform="translate(${x} ${y})"><circle r="15" fill="#fff" stroke="${c}" stroke-width="3"/><text y="6.5" font-size="18" font-weight="700" text-anchor="middle" fill="${c}" font-family="'Noto Serif JP',serif">${ch}</text></g>`}
function sun(x,y,r){let g='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180;g+=`<line x1="${x+Math.cos(a)*(r+6)}" y1="${y+Math.sin(a)*(r+6)}" x2="${x+Math.cos(a)*(r+16)}" y2="${y+Math.sin(a)*(r+16)}" stroke="#ffb020" stroke-width="5" stroke-linecap="round"/>`}
 return g+`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd34d" stroke="#f0a020" stroke-width="4"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.25}" fill="#fff3b8"/>`}
function heart(x,y,s,c){return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-12 -6 -22 4 -14 14L0 26L14 14C22 4 12 -6 0 6Z" fill="${c||'#ff6f91'}"/>`}
function note(x,y,s,c,t){return `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}" font-family="sans-serif">${t||'♪'}</text>`}
function zz(x,y){return `<text x="${x}" y="${y}" font-size="22" font-weight="800" fill="#6aa9d8" font-family="sans-serif">z</text><text x="${x+18}" y="${y-18}" font-size="16" font-weight="800" fill="#8fc0e4" font-family="sans-serif">z</text><text x="${x+31}" y="${y-32}" font-size="12" font-weight="800" fill="#b3d5ee" font-family="sans-serif">z</text>`}
const svg=(inner,bg)=>`<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${bg||SC_BG}"/>${inner}</svg>`;

/* ---- 공용 소품 (2026-12-11 추가) ---- */
let _gid=0;
function sky(a,b,h){const id='g'+(++_gid);return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="${h||300}" fill="url(#${id})"/>`}
function hill(y,c,c2){return `<path d="M0 ${y}Q200 ${y-24} 400 ${y-4}L400 300L0 300Z" fill="${c||'#a8dc8c'}"/>`+(c2!==0?`<path d="M0 ${y+28}Q200 ${y+14} 400 ${y+30}L400 300L0 300Z" fill="${c2||'#93cf78'}"/>`:'')}
function plank(x,y,w,h,c,o){h=h||16;c=c||'#c98b4f';o=o||'#8a5a2c';return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2.5}" fill="${c}" stroke="${o}" stroke-width="4"/><path d="M${x+10} ${y+h/2}h${w*.3}M${x+w*.55} ${y+h/2+2}h${w*.3}" stroke="${o}" stroke-width="2" opacity=".45" stroke-linecap="round"/>`}
function tree(x,y,s){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0L-10 -90Q-8 -100 0 -100Q8 -100 10 -90L14 0Z" fill="#a8723e" stroke="#7a4f28" stroke-width="5" stroke-linejoin="round"/><circle cx="-38" cy="-112" r="40" fill="#3f9a52"/><circle cx="0" cy="-140" r="46" fill="#3f9a52"/><circle cx="40" cy="-112" r="40" fill="#3f9a52"/><circle cx="-34" cy="-122" r="24" fill="#55b366"/><circle cx="4" cy="-152" r="26" fill="#55b366"/><circle cx="36" cy="-124" r="20" fill="#55b366"/></g>`}
function cloud(x,y,s,c,o){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10Q-62 -14 -36 -18Q-30 -42 -4 -36Q14 -52 34 -34Q60 -36 56 -10Q72 6 50 14Z" fill="${c||'#fff'}" stroke="${o||'none'}" stroke-width="4" stroke-linejoin="round"/></g>`}
function drop(x,y,s,c){s=s||1;return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12Q8 0 6 6Q4 12 0 12Q-4 12 -6 6Q-8 0 0 -12Z" fill="${c||'#7cc8ff'}" stroke="#3d9be0" stroke-width="2"/>`}
function coin(x,y,r){r=r||12;return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.42}" fill="#ffc83d" stroke="#c98a00" stroke-width="3"/>`}
function coinF(x,y,r){r=r||14;return `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc83d" stroke="#c98a00" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="none" stroke="#e0a400" stroke-width="2"/>`}
function flame(x,y,s){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-34 -4 -30 -40Q-26 -62 -8 -76Q-12 -54 2 -48Q6 -80 26 -96Q20 -64 34 -46Q44 -28 30 -8Q20 2 0 0Z" fill="#ff7a2e" stroke="#d4471a" stroke-width="4" stroke-linejoin="round"/><path d="M2 -4Q-16 -8 -12 -28Q-8 -40 2 -46Q2 -32 12 -28Q20 -20 14 -8Q10 -2 2 -4Z" fill="#ffd34d"/></g>`}
function star(x,y,r,c){return `<path d="${kaeStar(x,y,r,r*.45)}" fill="${c||'#ffd34d'}" stroke="#e0a400" stroke-width="2" stroke-linejoin="round"/>`}
function spark(x,y,r,c){return kaeSpk(x,y,r,c||'#fff6b0')}
function moon(x,y,r){return `<path d="M${x} ${y-r}a${r} ${r} 0 1 0 ${r*.64} ${r*1.76}a${r*.82} ${r*.82} 0 1 1 ${-r*.64} ${-r*1.76}z" fill="#ffe680" stroke="#e6c24a" stroke-width="4"/>`}
function bolt(x,y,s){s=s||1;return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0L-22 44L-4 44L-18 90L28 30L8 30L22 0Z" fill="#ffd400" stroke="#d49a00" stroke-width="4" stroke-linejoin="round"/>`}
function sprout(x,y,s){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-34" stroke="#3f9a52" stroke-width="6" stroke-linecap="round"/><path d="M0 -28Q-30 -40 -28 -58Q-6 -54 0 -30Z" fill="#6cc070" stroke="#3f9a52" stroke-width="3"/><path d="M0 -30Q26 -50 32 -36Q22 -22 0 -26Z" fill="#6cc070" stroke="#3f9a52" stroke-width="3"/></g>`}
function txt(x,y,t,sz,c,w){return `<text x="${x}" y="${y}" font-size="${sz||18}" font-weight="${w||800}" fill="${c||'#1d1d1f'}" text-anchor="middle" font-family="'Noto Sans KR','Noto Sans JP',sans-serif">${t}</text>`}
function bubble(x,y,t,sz){sz=sz||16;const w=t.length*sz*.95+22;return `<g><rect x="${x-w/2}" y="${y-sz-8}" width="${w}" height="${sz+18}" rx="${(sz+18)/2}" fill="#fff" stroke="#c9b48e" stroke-width="2.5"/>${txt(x,y+2,t,sz,'#6b4a36')}</g>`}
/* 아빠 콧수염·엄마 앞치마 (body 좌표) */
const MUST='<path d="M100 112Q84 100 70 112Q84 120 100 114Q116 120 130 112Q116 100 100 112Z" fill="#5a3b2a"/>';
const APRON='<path d="M62 120Q100 112 138 120L144 170Q100 180 56 170Z" fill="#fff" stroke="#f0a0b8" stroke-width="4"/><path d="M70 120Q100 100 130 120" stroke="#f0a0b8" stroke-width="4" fill="none"/>';
const SC={};
/* N4 Part 1 (早昼春映曜朝有服肉) — 2026-12-12 (明은 sc-sample) */
const MEAT=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})"><path d="M-6 -4L40 -40" stroke="#c9b48a" stroke-width="14" stroke-linecap="round"/><path d="M-6 -4L40 -40" stroke="#fff4e0" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="-46" r="7" fill="#fff4e0" stroke="#c9b48a" stroke-width="3"/><circle cx="48" cy="-38" r="7" fill="#fff4e0" stroke="#c9b48a" stroke-width="3"/><ellipse cx="-16" cy="8" rx="30" ry="22" transform="rotate(-40 -16 8)" fill="#c0622e" stroke="#7a3a1a" stroke-width="4"/><path d="M-30 0q10 -8 20 -2" stroke="#e8955a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
Object.assign(SC,{
/* 早: 해(日)가 풀숲(十) 위로 막 고개를 내민 이른 아침 */
早:()=>svg(sky('#ffd9b8','#fff1e0')+`
<clipPath id="kcHz"><rect width="400" height="214"/></clipPath><g clip-path="url(#kcHz)">${sun(200,226,46)}</g>
<rect y="212" width="400" height="88" fill="#8fcf7a"/>
${[50,130].map(x=>`<path d="M${x} 216V170M${x-20} 190H${x+20}" stroke="#3f9a4a" stroke-width="9" stroke-linecap="round"/>`).join('')}
${fr(300,262,.4,{ex:'joy'})}<rect x="236" y="236" width="148" height="44" rx="18" fill="#9fd2ff" stroke="#3d9be0" stroke-width="4"/>
${zz(340,180)}
${txt(90,80,'아직 이른데…',16,'#a0502a')}
${bd(200,140,'日','#f0a020')}${bd(60,140,'十','#3f9a4a')}`),

/* 昼: 땅(一) 위 해(日)가 자(尺)로 잰 듯 하늘 한가운데 — 낮 */
昼:()=>svg(sky('#8fd0ff','#d8f0ff')+`<rect y="240" width="400" height="60" fill="#e8d3ad"/><path d="M0 240H400" stroke="#a8723e" stroke-width="6"/>
${sun(200,62,34)}
<rect x="120" y="104" width="22" height="136" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M120 ${112+i*15}h${i%2?8:14}" stroke="#b8862a" stroke-width="3"/>`).join('')}
<path d="M131 100L131 70L160 62" stroke="#b8862a" stroke-width="3" fill="none" stroke-dasharray="5 4"/>
${fr(260,248,.46,{ex:'joy',hat:true,pose:'waveR'})}
${txt(320,110,'딱 정오!',17,'#d9302c')}
${bd(250,50,'日','#f0a020')}${bd(90,150,'尺','#b8862a')}${bd(370,262,'一','#a8723e')}`),

/* 春: 해(日) 아래 풀잎(三)이 돋고 사람(人)들이 밖으로 나오니 봄 */
春:()=>svg(sky('#e3f4ff','#fffaf2')+hill(230,'#bfe7a6','#a6db88')+`
${sun(70,64,28)}
${[[300,60],[340,96],[260,40],[370,50],[220,80]].map(p=>`<g transform="translate(${p[0]} ${p[1]})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-7" rx="5" ry="8" transform="rotate(${a})" fill="#ffb6cf"/>`).join('')}<circle r="3" fill="#ffd34d"/></g>`).join('')}
${[90,110,130].map((x,i)=>`<path d="M${x} 252q${i-1}0 -26 ${(i-1)*8} -40" stroke="#3f9a4a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
${fr(210,262,.42,{ex:'joy',pose:'up'})}
${fr(310,262,.34,{ex:'joy',pose:'waveL',col:['#7cc8ff','#2f78b8']})}
${bd(120,64,'日','#f0a020')}${bd(60,212,'三','#3f9a4a')}${bd(360,190,'人','#2f78b8')}`),

/* 映: 해(日)가 한가운데(央)에서 내리쬐어 물에 모습이 비치니 */
映:()=>svg(sky('#8fd0ff','#e3f4ff',170)+`<rect y="170" width="400" height="130" fill="#5fb0e8"/>
${sun(200,48,26)}
<path d="M200 82V100" stroke="#f0a020" stroke-width="4" stroke-dasharray="4 4"/>
<rect x="120" y="150" width="160" height="22" rx="8" fill="#8fcf7a"/>
${fr(200,170,.4,{ex:'joy',pose:'waveR'})}
<g opacity=".45" transform="translate(0 340) scale(1 -1)">${fr(200,170,.4,{ex:'joy',pose:'waveR'})}</g>
${[220,250,280].map((y,i)=>`<path d="M${60+i*30} ${y}h${60-i*10}M${280-i*20} ${y+10}h${50-i*10}" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`).join('')}
${txt(320,120,'비친다~',16,'#2f78b8')}
${bd(250,40,'日','#f0a020')}${bd(150,40,'央','#2f78b8')}`),

/* 曜: 해(日)빛에 새(隹)의 깃털(羽)이 반짝 — 요일 */
曜:()=>svg(sky('#e3f4ff','#f9fdff')+`<rect y="230" width="400" height="70" fill="#fff4e0"/>
${sun(60,56,26)}
<g transform="translate(200 110)"><ellipse rx="44" ry="30" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><path d="M-10 -10Q-60 -70 -80 -20Q-50 -10 -10 4Z" fill="#ffe27a" stroke="#b8862a" stroke-width="4" stroke-linejoin="round"/><path d="M10 -10Q60 -70 80 -20Q50 -10 10 4Z" fill="#ffe27a" stroke="#b8862a" stroke-width="4" stroke-linejoin="round"/><circle cx="34" cy="-20" r="18" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><circle cx="40" cy="-24" r="3.5" fill="#1d1d1f"/><path d="M50 -18l14 4l-14 4Z" fill="#f08a20"/></g>
${spark(120,70,8)}${spark(284,64,8)}${spark(250,150,6)}
${['월','화','수','목','금','토','일'].map((d,i)=>`<rect x="${18+i*54}" y="244" width="46" height="40" rx="6" fill="#fff" stroke="${i>4?'#d9302c':'#a8723e'}" stroke-width="3"/>${txt(41+i*54,271,d,17,i>4?'#d9302c':'#6b4a36',900)}`).join('')}
${fr(340,226,.28,{ex:'wow',pose:'up'})}
${bd(100,56,'日','#f0a020')}${bd(110,140,'羽','#b8862a')}${bd(290,150,'隹','#b8862a')}`),

/* 朝: 풀숲(十) 사이로 해(日)가 뜨고 달(月)은 아직 남은 아침 */
朝:()=>svg(sky('#ffc9a8','#fff1e0')+`
<g opacity=".7">${moon(70,60,20)}</g>
${sun(300,200,40)}
<rect y="210" width="400" height="90" fill="#8fcf7a"/>
${[240,360].map(x=>`<path d="M${x} 214V168M${x-20} 188H${x+20}" stroke="#3f9a4a" stroke-width="9" stroke-linecap="round"/>`).join('')}
${fr(140,262,.46,{ex:'joy',pose:'up'})}
${txt(160,110,'좋은 아침!',18,'#a0502a')}
${bd(110,40,'月','#9a7d10')}${bd(300,130,'日','#f0a020')}${bd(380,160,'十','#3f9a4a')}`),

/* 有: 손(ナ)에 고기(月)를 들고 있으니 있음 */
有:()=>svg(sky('#fff1e0','#fffaf2')+`<rect y="240" width="400" height="60" fill="#e8d3ad"/>
${fr(180,262,.56,{ex:'joy',pose:'reachR',over:MEAT(254,52,1.6,180)})}
${txt(320,90,'내 거 있다!',18,'#c0622e')}
${bd(330,200,'月','#c0622e')}${bd(250,250,'ナ','#2c8a45')}`),

/* 服: 몸(月)에 맞춰 무릎 꿇은(卩) 사람에게 손(又)으로 입혀 주는 옷 */
服:()=>svg(sky('#f3eaff','#fbf8ff')+`<rect y="240" width="400" height="60" fill="#e8d3ad"/>
${fr(200,262,.56,{ex:'wow',pose:'up'})}
<g transform="translate(200 98)"><path d="M-46 -30L-20 -40Q0 -30 20 -40L46 -30L60 0L40 8L36 -6V44H-36V-6L-40 8L-60 0Z" fill="#ff8a7a" stroke="#c0453a" stroke-width="4" stroke-linejoin="round"/><path d="M0 -32V40" stroke="#c0453a" stroke-width="3"/><circle cy="-10" r="3" fill="#c0453a"/><circle cy="10" r="3" fill="#c0453a"/></g>
<path d="M330 20Q300 40 260 64" stroke="#f2c49a" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="252" cy="68" r="16" fill="#f2c49a" stroke="#c99a6a" stroke-width="3"/>
${txt(90,80,'쏙~',18,'#c0453a')}
${bd(140,190,'月','#c0453a')}${bd(260,230,'卩','#2c8a45')}${bd(360,60,'又','#c99a6a')}`),

/* 肉: 덩어리(冂) 안에 근육 결(人)이 두 줄 보이는 고기 */
肉:()=>svg(sky('#fff1e0','#fffaf2')+`<rect y="230" width="400" height="70" fill="#e8d3ad"/>
<ellipse cx="160" cy="214" rx="120" ry="20" fill="#fff" stroke="#c9b48a" stroke-width="4"/>
<path d="M70 200V100Q70 80 90 80H230Q250 80 250 100V200Z" fill="#e0606a" stroke="#9a2e38" stroke-width="5" stroke-linejoin="round"/>
<path d="M120 110L100 150M120 110L140 150M190 120L170 160M190 120L210 160" stroke="#fff3f0" stroke-width="7" stroke-linecap="round"/>
<path d="M70 108Q160 96 250 108" stroke="#fff3f0" stroke-width="8" fill="none"/>
${fr(320,262,.4,{ex:'wow',pose:'reachL'})}
${drop(296,170,.5,'#7fd0ff')}
${txt(330,110,'고기다!',18,'#9a2e38')}
${bd(50,90,'冂','#9a2e38')}${bd(155,180,'人','#9a2e38')}`)
});
/* N5 Part 1 (一~十) — 2026-12-11 */
Object.assign(SC,{
/* 一: 막대 한 줄 */
一:()=>svg(sky('#d8f0ff','#f7fcff')+hill(236)+`
${cloud(300,70,.8)}${cloud(80,50,.6)}
${fr(200,252,.66,{ex:'joy',arms:[[18,66,165,9,14],[182,66,-165,9,14]]})}
${plank(60,146,280,18)}
${bd(332,128,'一')}${txt(200,118,'하나!',20,'#d9302c')}`),

/* 二: 짧은 막대 위, 긴 막대 아래 */
二:()=>svg(sky('#fff3d6','#fffaf0')+`<rect y="250" width="400" height="50" fill="#e6d2b0"/>
<path d="M90 250V96M310 250V96" stroke="#a8723e" stroke-width="8" stroke-linecap="round"/>
${plank(130,104,140,16)}${plank(60,184,280,18)}
${fr(196,186,.5,{ex:'joy',arms:[[30,140,35],[184,96,-150]],over:'<text x="192" y="76" font-size="34" font-weight="900" fill="#d9302c" font-family="sans-serif">2</text>'})}
${bd(280,92,'一')}${bd(350,176,'一')}`),

/* 三: 막대를 세 번 쌓아 올림 */
三:()=>svg(sky('#e3f4ff','#f9fdff')+hill(250)+`
${plank(130,206,150,18)}${plank(150,150,110,16)}
${fr(205,152,.46,{ex:'wow',arms:[[14,96,160],[186,96,-160]]})}
${plank(110,60,190,16,'#d9a160')}
<path d="M120 54l-8-10M290 54l8-10" stroke="#8a5a2c" stroke-width="3" stroke-linecap="round"/>
${fr(92,262,.34,{ex:'joy',arms:[[30,140,35],[180,110,-120]]})}
${bd(316,52,'一')}${bd(290,198,'二')}${txt(330,140,'셋!',20,'#d9302c')}`),

/* 四: 네모난 방(囗) 안에서 다리(儿)를 뻗고 네 벽을 둘러봄 */
四:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/>
<path d="M70 36H330V264H70Z" fill="#fffaf0" stroke="#8a5a2c" stroke-width="10" stroke-linejoin="round"/>
<path d="M70 36L110 70H290L330 36M70 264L110 226H290L330 264M110 70V226M290 70V226" stroke="#c9a77a" stroke-width="3" fill="none"/>
<rect x="166" y="86" width="68" height="44" rx="4" fill="#bfe4ff" stroke="#8a5a2c" stroke-width="4"/><path d="M200 86V130M166 108H234" stroke="#8a5a2c" stroke-width="3"/>
${fr(200,232,.5,{ex:'wow',under:'<ellipse cx="40" cy="176" rx="30" ry="11" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(-20 40 176)"/><ellipse cx="160" cy="176" rx="30" ry="11" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(20 160 176)"/>',arms:[[18,120,70],[182,120,-70]]})}
${[[96,150,'←'],[304,150,'→'],[200,58,'↑'],[200,252,'↓']].map(p=>txt(p[0],p[1],p[2],22,'#2f8fd6',900)).join('')}
${bd(330,36,'囗','#8a5a2c')}${bd(270,240,'儿')}`),

/* 五: 위아래 두 줄 사이를 꺾인 선이 오가며 한 손 손가락을 모두 꼽음 */
五:()=>svg(sky('#e8f7e4','#fbfff8')+`
<path d="M70 70H330M50 236H350" stroke="#8a5a2c" stroke-width="12" stroke-linecap="round"/>
<path d="M150 70L130 150H280V236" stroke="#2f8fd6" stroke-width="7" fill="none" stroke-dasharray="14 10" stroke-linecap="round" stroke-linejoin="round"/>
${fr(206,232,.56,{ex:'joy',arms:[[30,140,35],[190,84,-160]],over:'<g transform="translate(196 18) rotate(10)"><path d="M-26 40Q-30 6 -20 -6L-16 -36Q-14 -44 -8 -40L-6 -10L-2 -46Q0 -54 6 -50L8 -12L12 -44Q14 -52 20 -48L20 -10L26 -36Q28 -42 32 -38L30 0Q34 30 20 44Z" fill="#ffd34d" stroke="#d49a00" stroke-width="4" stroke-linejoin="round"/></g>'})}
${txt(318,170,'다섯!',20,'#d9302c')}
${bd(330,70,'二','#8a5a2c')}${bd(120,150,'コ')}`),

/* 六: 뚜껑(亠) 밑에 여덟(八)이 숨었는데 둘은 가려져 여섯 */
六:()=>svg(`<rect width="400" height="300" fill="#eaf6ff"/><rect y="232" width="400" height="68" fill="#bfe0c4"/>
${[0,1,2,3,4,5].map(i=>tad(112+i*38,236,.28,i%2?'joy':'base')).join('')}
<g transform="translate(354 214) rotate(-8)"><ellipse cx="0" cy="10" rx="58" ry="14" fill="#9aa6b2" stroke="#5f6b76" stroke-width="4"/><path d="M-56 8Q-50 -40 0 -42Q50 -40 56 8Z" fill="#c3ccd4" stroke="#5f6b76" stroke-width="4"/><rect x="-10" y="-58" width="20" height="18" rx="6" fill="#5f6b76"/></g>
<path d="M328 230q-14 2-18 -8M382 230q14 2 16 -8" stroke="#2c8a45" stroke-width="5" fill="none" stroke-linecap="round"/>
${fr(56,256,.36,{ex:'joy',arms:[[30,140,35],[186,104,-150]]})}
${txt(200,120,'하나, 둘, … 여섯!',18,'#d9302c')}
${bd(354,146,'亠','#5f6b76')}${bd(236,184,'八')}`),

/* 七: 가로선을 꺾인 꼬리(乚)가 꿰뚫고 아래로 휘어짐, 행운의 일곱 */
七:()=>svg(sky('#e9f3ff','#fbfdff')+hill(256)+`
<path d="M60 92H300" stroke="#8a5a2c" stroke-width="14" stroke-linecap="round"/>
<path d="M150 40V196Q150 236 196 236H330" stroke="#ff9a3c" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M150 40V196Q150 236 196 236H330" stroke="#ffd34d" stroke-width="8" fill="none" stroke-linecap="round"/>
${fr(304,236,.46,{ex:'joy',arms:[[14,100,150],[186,100,-150]]})}
${[[60,50],[96,140],[240,60],[350,100],[372,170],[220,150],[110,200]].map((p,i)=>star(p[0],p[1],i%2?9:12)).join('')}
${bd(80,92,'一','#8a5a2c')}${bd(176,140,'乚','#d4471a')}`),

/* 八: 두 선이 양쪽으로 갈라지며 넓게 퍼짐, 번창 */
八:()=>svg(sky('#fff1d6','#fffaf0')+`<rect y="120" width="400" height="180" fill="#bfe0a0"/>
<path d="M188 120L40 300H120L196 120ZM212 120L360 300H280L204 120Z" fill="#e8d3ad" stroke="#b38f5a" stroke-width="4" stroke-linejoin="round"/>
${[[110,240],[300,250],[150,180],[262,186]].map(p=>coinF(p[0],p[1],10)).join('')}
<path d="M60 150q-4-18 10-20q6 14-10 20zM340 150q4-18-10-20q-6 14 10 20z" fill="#ff8fb0"/>
${fr(200,250,.5,{ex:'joy',arms:[[14,100,150],[186,100,-150]]})}
${sun(200,56,22)}
${bd(76,212,'八','#b38f5a')}`),

/* 九: 삐침(丿)에 굽은 팔(乙)을 걸쳐 끝까지 손을 뻗음 */
九:()=>svg(sky('#dff2ff','#f7fcff')+hill(250)+`
<path d="M190 30L70 252" stroke="#a8723e" stroke-width="14" stroke-linecap="round"/>
${fr(170,200,.5,{rot:-8,ex:'wow',arms:[[16,92,150,9,14],[184,112,-112,10,24]]})}
${star(326,96,20)}${txt(326,140,'끝까지!',16,'#d9302c')}
${bd(100,170,'丿','#8a5a2c')}${bd(270,170,'乙')}`),

/* 十: 가로선과 세로선이 열십자로 맞물림, 손가락 열 개 꽉 */
十:()=>svg(`<rect width="400" height="300" fill="#cfe8c0"/>
<path d="M0 132H400V172H0ZM180 0H220V300H180Z" fill="#e8d3ad"/>
<path d="M0 152H400M200 0V300" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>
${fr(200,196,.5,{ex:'joy',arms:[[6,128,90,9,14],[194,128,-90,9,14]]})}
${txt(318,96,'열!',22,'#d9302c')}
${[[60,60],[340,240],[70,240],[330,40]].map(p=>tree(p[0],p[1]+40,.32)).join('')}
${bd(260,152,'一','#8a5a2c')}${bd(200,262,'丨','#8a5a2c')}`),
});
/* N5 Part 2 (百千万円日月火水木金) — 2026-12-11 */
Object.assign(SC,{
/* 百: 하얀(白) 종이 맨 위에 한 줄(一) 긋고 正 자를 채워 가니 백 */
百:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/><rect y="244" width="400" height="56" fill="#d9c6a6"/>
<g transform="rotate(-3 200 140)"><rect x="96" y="30" width="200" height="214" rx="6" fill="#fff" stroke="#c9b48e" stroke-width="4"/>
<path d="M114 56H278" stroke="#d9302c" stroke-width="7" stroke-linecap="round"/>
${[0,1,2,3].map(r=>[0,1,2,3].map(c=>r*4+c<14?`<text x="${136+c*42}" y="${104+r*40}" font-size="30" font-weight="700" fill="#3b352d" text-anchor="middle" font-family="'Noto Serif JP',serif">正</text>`:'').join('')).join('')}</g>
${fr(330,262,.44,{ex:'joy',arms:[[30,140,35],[16,110,120]],under:'<g transform="translate(10 112) rotate(-40)"><rect x="-6" y="-70" width="12" height="80" rx="5" fill="#8a5a2c"/><path d="M-6 -70Q0 -96 6 -70Z" fill="#1d1d1f"/></g>'})}
${txt(330,120,'…98, 99, 100!',15,'#d9302c')}
${bd(96,56,'一','#d9302c')}${bd(90,232,'白','#8a7a60')}`),

/* 千: 열(十) 위에 삐침(丿)을 얹어 천 표시 */
千:()=>svg(sky('#e3f4ff','#f9fdff')+hill(248)+`
<path d="M200 252V84M110 150H290" stroke="#a8723e" stroke-width="16" stroke-linecap="round"/>
<path d="M200 86L250 50L254 92Z" fill="#d9302c" stroke="#a4161a" stroke-width="3" stroke-linejoin="round"/>
<path d="M200 90L246 46" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/>
${txt(258,128,'1000',22,'#d9302c',900)}
${fr(140,260,.46,{ex:'wow',arms:[[30,140,35],[186,100,-130]]})}
${bd(110,150,'十','#8a5a2c')}${bd(268,40,'丿','#d9302c')}`),

/* 万: 한 줄(一)로 묶은 돈 꾸러미를 굽은 팔(勹)로 끌어안음 */
万:()=>svg(`<rect width="400" height="300" fill="#fff6dc"/><circle cx="200" cy="160" r="120" fill="#ffefb8"/><rect y="254" width="400" height="46" fill="#f0dca8"/>
${[[110,214],[150,214],[190,214],[130,190],[170,190],[150,166]].map(p=>`<g transform="translate(${p[0]} ${p[1]})"><rect x="-24" y="-14" width="48" height="28" rx="3" fill="#8fd17f" stroke="#3f8a3a" stroke-width="3"/><rect x="-6" y="-14" width="10" height="28" fill="#fff6c8" stroke="#c9a400" stroke-width="2"/></g>`).join('')}
<path d="M84 230H216" stroke="#d9302c" stroke-width="5"/>
${fr(250,262,.7,{ex:'joy',arms:[[34,128,-70,10,20],[170,140,-35]]})}
${spark(70,90,12,'#ffc83d')}${spark(330,80,14,'#ffc83d')}${spark(360,150,8,'#ffc83d')}
${bd(80,232,'一','#d9302c')}${bd(176,96,'勹')}`),

/* 円: 은행 창구(冂) 안에 동전이 동그랗게 쌓임, 둥글다·엔 */
円:()=>svg(`<rect width="400" height="300" fill="#f3f0ea"/>
<path d="M80 270V60H320V270" fill="#fffaf0" stroke="#2f8fd6" stroke-width="14" stroke-linejoin="round"/>
<rect x="80" y="40" width="240" height="30" fill="#2f8fd6"/>${txt(200,63,'BANK',18,'#fff',900)}
<path d="M100 196H300" stroke="#8a5a2c" stroke-width="8"/>
${[0,1,2,3,4].map(i=>coin(150,190-i*9,22)).join('')}${[0,1,2].map(i=>coin(200,190-i*9,22)).join('')}${[0,1,2,3].map(i=>coin(250,190-i*9,22)).join('')}
${coinF(150,120,20)}${txt(150,127,'¥',20,'#8a5a00',900)}
${fr(250,276,.42,{ex:'wow',arms:[[30,140,35],[180,110,-130]]})}
${bd(320,96,'冂')}${bd(316,196,'一','#8a5a2c')}`),

/* 日: 네모난 창문 한가운데 빗장, 창 너머 해 */
日:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/>
<rect x="120" y="30" width="160" height="200" fill="#bfe4ff"/>${sun(200,110,46)}
<rect x="120" y="30" width="160" height="200" fill="none" stroke="#8a5a2c" stroke-width="12"/><path d="M120 130H280" stroke="#8a5a2c" stroke-width="10"/>
<rect x="100" y="230" width="200" height="14" rx="4" fill="#a8723e"/>
${fr(200,292,.44,{ex:'joy',arms:[[40,120,120],[160,120,-120]]})}
${bd(296,40,'日','#e68a00')}`),

/* 月: 기울어진 초승달 안에 그림자 두 줄 */
月:()=>svg(`<rect width="400" height="300" fill="#26346e"/>
${[[40,40],[90,120],[340,40],[360,170],[60,200],[250,30]].map((p,i)=>spark(p[0],p[1],i%2?6:9)).join('')}
<g transform="rotate(-12 200 110)">${moon(200,110,78)}<path d="M168 92q16 6 30 2M170 128q16 6 30 2" stroke="#e6c24a" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<path d="M0 250L120 230L200 246L280 226L400 250V300H0Z" fill="#3e4c86"/>
${fr(300,250,.4,{ex:'wow',arms:[[30,140,35],[186,100,-140]]})}
${bd(290,70,'月','#9a7d10')}`),

/* 火: 가운데 큰 불꽃, 양옆 불똥 둘 */
火:()=>svg(`<rect width="400" height="300" fill="#2b2246"/>${[[40,40],[340,50],[300,120],[70,140]].map(p=>spark(p[0],p[1],6)).join('')}
<ellipse cx="200" cy="262" rx="180" ry="26" fill="#3b3060"/>
<path d="M150 250L250 236M150 236L250 250" stroke="#8a5a2c" stroke-width="14" stroke-linecap="round"/>
${flame(200,244,1.5)}
<circle cx="128" cy="150" r="9" fill="#ffb020"/><circle cx="272" cy="140" r="9" fill="#ffb020"/><circle cx="118" cy="120" r="5" fill="#ffd34d"/><circle cx="288" cy="112" r="5" fill="#ffd34d"/>
${fr(330,272,.42,{ex:'joy',arms:[[14,110,120],[170,140,-35]],under:'<path d="M14 110L-80 40" stroke="#a8723e" stroke-width="6" stroke-linecap="round"/><ellipse cx="-86" cy="34" rx="12" ry="9" fill="#fff" stroke="#c9b48e" stroke-width="3"/>'})}
${bd(200,40,'火','#d4471a')}`),

/* 水: 가운데 굵은 물줄기, 양옆 물방울 */
水:()=>svg(sky('#d8f0ff','#f2faff')+`<rect y="238" width="400" height="62" fill="#7cc8ea"/>
<path d="M170 0H230V250H170Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="4"/><path d="M186 10V230M212 30V240" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
${drop(130,120,1.3)}${drop(110,170,1)}${drop(270,110,1.3)}${drop(296,160,1)}${drop(150,210,.9)}${drop(254,206,.9)}
<ellipse cx="200" cy="246" rx="90" ry="12" fill="#fff" opacity=".6"/>
${fr(320,262,.42,{ex:'joy',arms:[[14,100,150],[186,100,-150]]})}
${bd(232,50,'水','#3d9be0')}`),

/* 木: 곧은 줄기, 가지 하나, 땅 아래 두 갈래 뿌리 */
木:()=>svg(sky('#e3f4ff','#f9fdff',190)+`<rect y="190" width="400" height="110" fill="#b98a5a"/><path d="M0 190H400" stroke="#7fc26a" stroke-width="10"/>
<path d="M200 192Q180 230 140 262M200 192Q220 230 260 262M200 192V250" stroke="#7a4f28" stroke-width="8" fill="none" stroke-linecap="round"/>
${tree(200,192,.9)}
${fr(306,198,.4,{ex:'joy',arms:[[30,140,35],[14,110,130]],under:'<g transform="translate(-20 110)"><path d="M0 0L-40 10L-30 30L10 20Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3"/></g>'})}
${drop(258,176,.7)}${drop(270,190,.6)}
${bd(80,120,'木','#3f9a52')}`),

/* 金: 지붕(人) 아래 깊은 땅(土) 속 반짝이는 알갱이(丷) */
金:()=>svg(sky('#e3f4ff','#f9fdff',110)+`<rect y="100" width="400" height="200" fill="#a0764e"/><path d="M0 100H400" stroke="#7fc26a" stroke-width="10"/>
<path d="M120 100L200 26L280 100" fill="none" stroke="#d9302c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M150 100V70M250 100V70" stroke="#8a5a2c" stroke-width="8"/>
<path d="M60 170Q200 150 340 176" stroke="#7a5236" stroke-width="4" fill="none" opacity=".5"/>
${[[150,226],[250,236],[200,268]].map(p=>`<path d="M${p[0]-14} ${p[1]}L${p[0]} ${p[1]-14}L${p[0]+16} ${p[1]-2}L${p[0]+4} ${p[1]+12}Z" fill="#ffc83d" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/>`).join('')}
${spark(176,210,10,'#fff6b0')}${spark(276,222,8,'#fff6b0')}
${fr(90,262,.42,{ex:'wow',hat:true,arms:[[30,140,35],[186,110,-130]],under:'<g transform="translate(190 100) rotate(30)"><rect x="-5" y="-70" width="10" height="100" rx="5" fill="#c9924f" stroke="#8a5a2c" stroke-width="3"/><path d="M-40 -70Q0 -90 40 -70L36 -62Q0 -78 -36 -62Z" fill="#9aa6b2" stroke="#5f6b76" stroke-width="3"/></g>'})}
${bd(296,40,'人','#d9302c')}${bd(352,140,'土','#7a4f28')}${bd(310,262,'丷','#c98a00')}`),
});
/* N5 Part 3 (土本休山川雨天気電白) — 休는 sc-sample.js */
Object.assign(SC,{
/* 土: 땅(一) 위로 새싹(十)이 돋음, 흙 */
土:()=>svg(sky('#e3f4ff','#f9fdff',200)+`<rect y="196" width="400" height="104" fill="#a0764e"/><path d="M0 198H400" stroke="#6d4626" stroke-width="10"/>
${[[60,240],[140,270],[300,250],[350,280],[220,286]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="8" ry="5" fill="#8a6040"/>`).join('')}
${sprout(200,196,2.2)}
${fr(316,200,.42,{ex:'joy',arms:[[14,110,130],[170,140,-35]],under:'<g transform="translate(-6 112)"><path d="M0 0L-44 8L-36 30L6 22Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3"/></g>'})}
${drop(258,180,.7)}
${bd(150,104,'十','#3f9a52')}${bd(80,198,'一','#6d4626')}`),

/* 本: 나무(木) 밑동에 금(一)을 그어 뿌리·시작 표시, 근본 */
本:()=>svg(sky('#e3f4ff','#f9fdff')+hill(232)+`
${tree(200,240,1)}
<path d="M176 218H224" stroke="#d9302c" stroke-width="8" stroke-linecap="round"/>
${bubble(300,140,'여기가 뿌리!',15)}
${fr(300,262,.42,{ex:'joy',arms:[[14,120,110],[170,140,-35]],under:'<rect x="-30" y="104" width="34" height="10" rx="4" fill="#fff" stroke="#c9b48e" stroke-width="3" transform="rotate(-20 -10 110)"/>'})}
${bd(110,150,'木','#3f9a52')}${bd(160,218,'一','#d9302c')}`),

/* 山: 봉우리 세 개 */
山:()=>svg(sky('#cfeaff','#f4fbff')+`
<path d="M20 260L110 110L170 200L200 60L230 200L290 110L380 260Z" fill="#6fae6a" stroke="#3f7a3c" stroke-width="5" stroke-linejoin="round"/>
<path d="M200 60L186 92L200 86L214 96Z M110 110L98 132L112 128L122 136ZM290 110L278 132L292 128L302 136Z" fill="#fff"/>
<rect y="256" width="400" height="44" fill="#93cf78"/>
${fr(200,70,.26,{ex:'joy',arms:[[14,100,150],[186,100,-150]]})}
<path d="M226 52V18" stroke="#8a5a2c" stroke-width="3"/><path d="M226 18L250 26L226 34Z" fill="#d9302c"/>
${cloud(330,60,.6)}${cloud(70,50,.5)}
${bd(330,180,'山','#3f7a3c')}`),

/* 川: 세 줄기 물이 나란히 흘러감, 내 */
川:()=>svg(`<rect width="400" height="300" fill="#a8dc8c"/>
<path d="M90 0Q70 150 110 300H170Q130 150 150 0Z" fill="#7cc8ea"/><path d="M180 0Q170 150 200 300H250Q220 150 230 0Z" fill="#7cc8ea"/><path d="M270 0Q280 150 300 300H350Q330 150 320 0Z" fill="#7cc8ea"/>
${[[120,60],[204,120],[300,80],[130,220],[300,230]].map(p=>`<path d="M${p[0]} ${p[1]}q8 -6 16 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}
<ellipse cx="216" cy="200" rx="34" ry="12" fill="#5cb85c" stroke="#2c8a45" stroke-width="3"/>
${fr(216,200,.3,{ex:'joy',arms:[[14,100,150],[186,100,-150]]})}
${bd(60,40,'川','#3d9be0')}`),

/* 雨: 하늘(一) 아래 구름(冂) 속에서 빗방울 네 개 */
雨:()=>svg(sky('#c9d6e3','#eef3f8')+`<path d="M20 30H380" stroke="#6b7c8f" stroke-width="8" stroke-linecap="round"/>

${cloud(200,104,1.8,'#e9eef4','#8d9aa8')}
${[[140,140],[180,170],[230,140],[270,170]].map(p=>drop(p[0],p[1],1.4)).join('')}
${hill(250,'#9ccc8a','#8cbf7a')}
${fr(200,276,.46,{ex:'joy',arms:[[30,140,35],[186,100,-160]],over:'<path d="M190 100L194 -6" stroke="#2c8a45" stroke-width="6"/><path d="M110 0Q190 -70 270 -6Q240 -20 230 -4Q210 -24 194 -6Q176 -24 160 -4Q140 -20 110 0Z" fill="#5cb85c" stroke="#2c8a45" stroke-width="4" stroke-linejoin="round"/>'})}
${bd(376,30,'一','#6b7c8f')}${bd(320,96,'冂','#6b7c8f')}${bd(306,170,'丶','#3d9be0')}`),

/* 天: 팔 벌린 큰(大) 사람 머리 위 끝없는 한 줄(一), 그 위가 하늘 */
天:()=>svg(sky('#9fd2ff','#e8f6ff')+`
<path d="M0 64H400" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
${spark(60,30,9)}${spark(200,24,11)}${spark(330,34,8)}
${hill(244)}
${fr(200,256,.72,{ex:'wow',arms:[[16,128,100,10,20],[184,128,-100,10,20]]})}
${bd(372,64,'一','#2f8fd6')}${bd(330,170,'大')}`),

/* 気: 솥에서 김(气)이 피어오르고 쌀(メ)이 익어 감, 기운 */
気:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="236" width="400" height="64" fill="#e6d2b0"/>
<path d="M120 150H280L268 236H132Z" fill="#3b3b3f" stroke="#1d1d1f" stroke-width="4" stroke-linejoin="round"/><ellipse cx="200" cy="150" rx="84" ry="16" fill="#fff" stroke="#1d1d1f" stroke-width="4"/>
${[[176,148],[196,152],[216,146],[188,144],[226,152]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="5" ry="3" fill="#f2efe6" stroke="#c9c2b0" stroke-width="1.5"/>`).join('')}
<path d="M170 128Q150 100 176 80Q196 60 172 34M206 128Q190 96 214 78Q236 58 214 26M240 128Q228 104 248 86" stroke="#c9d6e3" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>
${fr(320,252,.44,{ex:'joy',arms:[[14,120,110],[170,140,-35]]})}
${txt(330,140,'음~',18,'#d9302c')}
${bd(110,60,'气','#8d9aa8')}${bd(110,160,'メ','#8a7a60')}`),

/* 電: 비(雨) 구름 아래로 번개(电)가 꼬리를 치며 내리꽂힘, 전기 */
電:()=>svg(sky('#5a6478','#9aa4b6')+`
${cloud(200,70,2.3,'#7c8698','#4e5868')}
${[[100,120],[150,140],[260,130],[310,120]].map(p=>drop(p[0],p[1],1)).join('')}
${bolt(196,96,1.4)}
${hill(248,'#6f9a62','#5f8a54')}
${fr(300,264,.46,{ex:'wow',arms:[[14,96,160],[170,140,-35]],over:'<g transform="translate(14 40)"><circle cx="0" cy="0" r="24" fill="#fff59a" stroke="#d4a400" stroke-width="4"/><rect x="-10" y="20" width="20" height="16" rx="3" fill="#9aa6b2" stroke="#5f6b76" stroke-width="3"/></g>'})}
${spark(250,190,12,'#fff59a')}${spark(300,170,8,'#fff59a')}
${bd(60,60,'雨','#4e5868')}${bd(160,200,'电','#d49a00')}`),

/* 白: 해(日) 꼭대기에서 빛줄기(丿) 하나가 튀어나와 눈부시게 하얌 */
白:()=>svg(`<rect width="400" height="300" fill="#fffdf2"/><circle cx="160" cy="130" r="120" fill="#fff6c8"/>
<path d="M150 64L176 8" stroke="#ffb020" stroke-width="12" stroke-linecap="round"/>
${sun(160,130,56)}
${hill(250,'#d8efc8','#cfe8bc')}
${fr(310,262,.5,{ex:'joy',arms:[[30,140,35],[180,96,-150]],over:'<rect x="40" y="68" width="50" height="26" rx="10" fill="#1d1d1f"/><rect x="110" y="68" width="50" height="26" rx="10" fill="#1d1d1f"/><path d="M90 78H110" stroke="#1d1d1f" stroke-width="5"/>'})}
${bd(200,24,'丿','#e68a00')}${bd(90,200,'日','#e68a00')}`),
});
/* N5 Part 4 (人大小子学女男父母友) — 男은 sc-sample.js. 2026-12-12 */
Object.assign(SC,{
/* 人: 두 다리를 벌리고 성큼 걸어가는 사람(옆모습) */
人:()=>svg(sky('#e3f4ff','#f9fdff')+hill(240)+`
<path d="M40 262H360" stroke="#e8d3ad" stroke-width="24" stroke-linecap="round"/>
${fr(200,262,.58,{ex:'joy',under:'<ellipse cx="34" cy="178" rx="30" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(-30 34 178)"/><ellipse cx="170" cy="178" rx="30" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(30 170 178)"/>',arms:[[24,128,70],[178,128,-110]]})}
<path d="M84 190h-40M92 214h-50M84 238h-36" stroke="#9ad7a6" stroke-width="5" stroke-linecap="round"/>
${txt(310,120,'성큼성큼',18,'#d9302c')}
${bd(300,200,'人')}`),

/* 大: 사람(人)이 두 팔(一)을 쫙 벌리고 "이만큼!" */
大:()=>svg(sky('#fff1d6','#fffaf0')+hill(244,'#bfe0a0','#acd68c')+`
${fr(200,256,.74,{ex:'wow',arms:[[12,124,90,10,22],[188,124,-90,10,22]]})}
<path d="M40 128H360" stroke="#d9302c" stroke-width="4" stroke-dasharray="10 8"/><path d="M40 116V140M360 116V140" stroke="#d9302c" stroke-width="4"/>
${bubble(200,60,'이만큼!',20)}
${bd(370,170,'一','#d9302c')}${bd(300,236,'人')}`),

/* 小: 가운데 갈고리(亅) 양옆으로 작은 점 둘(八)이 떨어져 나감 */
小:()=>svg(sky('#e3f4ff','#f9fdff')+hill(250)+`
<path d="M200 0V150Q200 180 176 176" stroke="#5f6b76" stroke-width="10" fill="none" stroke-linecap="round"/>
<circle cx="200" cy="120" r="22" fill="#e8b46a" stroke="#a8723e" stroke-width="4"/>
<circle cx="150" cy="150" r="9" fill="#e8b46a" stroke="#a8723e" stroke-width="3"/><circle cx="252" cy="150" r="9" fill="#e8b46a" stroke="#a8723e" stroke-width="3"/>
<path d="M170 132l-10 8M230 132l10 8" stroke="#a8723e" stroke-width="3" stroke-linecap="round"/>
${fr(306,262,.3,{ex:'wow',arms:[[14,100,150],[186,100,-150]]})}
${txt(306,200,'작다!',14,'#d9302c')}
${bd(226,40,'亅','#5f6b76')}${bd(110,150,'八','#a8723e')}`),

/* 子: 강보에 싸여 두 팔만 내놓은 아기 */
子:()=>svg(`<rect width="400" height="300" fill="#fff1f4"/><circle cx="200" cy="150" r="120" fill="#ffe0e8"/>
${heart(80,70,1)}${heart(320,64,1.2,'#ff8fab')}
<path d="M120 140Q200 120 280 140L250 270Q200 290 150 270Z" fill="#bfe4ff" stroke="#3d9be0" stroke-width="5" stroke-linejoin="round"/>
<path d="M150 180L250 200M146 220L254 236" stroke="#8fc9f2" stroke-width="5"/>
<g transform="translate(200 96)"><circle r="46" fill="#58c46e" stroke="#2c8a45" stroke-width="5"/>${kaeFace(0,-6,18,14,.7,false,'joy',8,26)}</g>
<ellipse cx="114" cy="140" rx="16" ry="11" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(-30 114 140)"/><ellipse cx="286" cy="140" rx="16" ry="11" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(30 286 140)"/>
${bd(320,200,'子')}`),

/* 学: 지붕(冖) 아래 모인 아이(子)들 머리 위로 반짝(⺍) 깨달음 */
学:()=>svg(sky('#e3f4ff','#f9fdff')+hill(256)+`
<path d="M40 110L200 40L360 110" fill="none" stroke="#d9302c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M70 110V258M330 110V258" stroke="#a8723e" stroke-width="10"/>
<rect x="110" y="118" width="180" height="56" rx="6" fill="#2f5e4a" stroke="#7a4f28" stroke-width="5"/>${txt(200,154,'あいうえお',20,'#fff',700)}
${fr(140,256,.34,{ex:'wow',arms:[[30,140,35],[186,96,-160]]})}${fr(200,262,.34,{ex:'joy'})}${fr(260,256,.34,{ex:'wow',arms:[[14,96,160],[170,140,-35]]})}
${spark(130,196,10,'#ffc83d')}${spark(200,200,12,'#ffc83d')}${spark(268,196,10,'#ffc83d')}
${bd(340,70,'冖','#d9302c')}${bd(110,206,'⺍','#e0a400')}${bd(330,236,'子')}`),

/* 女: 두 손을 가슴 앞에 모으고 무릎을 굽혀 앉은 모습 */
女:()=>svg(`<rect width="400" height="300" fill="#fff4ea"/><rect y="226" width="400" height="74" fill="#e8cfa8"/>
<rect x="110" y="228" width="180" height="20" rx="8" fill="#ff9fb8" stroke="#d64f80" stroke-width="3"/>
${fr(200,240,.72,{ex:'joy',bow:true,arms:[[84,140,-30],[116,140,30]]})}
${[[70,90],[330,80],[90,180]].map(p=>spark(p[0],p[1],8,'#ffb3c8')).join('')}
${bd(320,170,'女','#d64f80')}`),

/* 父: 두 손(八)에 엇갈린 회초리(乂)를 쥐고 집안을 엄하게 이끎 */
父:()=>svg(`<rect width="400" height="300" fill="#f3efe6"/><rect y="244" width="400" height="56" fill="#d9c6a6"/>
${fr(200,266,.56,{ex:'base',arms:[[26,76,160,9,14],[174,76,-160,9,14]],under:'<path d="M26 80L150 -70M174 80L50 -70" stroke="#a8723e" stroke-width="12" stroke-linecap="round"/>',over:MUST+'<path d="M50 50L82 58M150 50L118 58" stroke="#1d2b1f" stroke-width="5" stroke-linecap="round"/>'})}
${bd(100,90,'八','#2c8a45')}${bd(300,90,'乂','#a8723e')}`),

/* 母: 아기를 품에 안은 여인 */
母:()=>svg(`<rect width="400" height="300" fill="#fff1f4"/><circle cx="200" cy="160" r="124" fill="#ffe4ec"/>
<path d="M0 262Q200 250 400 262L400 300L0 300Z" fill="#ffd3de"/>
${fr(200,270,.9,{ex:'joy',bow:true,under:APRON+tad(100,150,.5,'zz',-6),arms:[[60,144,-55,9,14],[142,146,58,9,14]]})}
${zz(250,110)}${heart(70,80,1)}${heart(330,70,1.2,'#ff8fab')}
${bd(310,200,'母','#d64f80')}`),

/* 友: 왼손(ナ)과 오른손(又)을 맞잡고 함께 걸어감 */
友:()=>svg(sky('#e3f4ff','#f9fdff')+hill(240)+`
<path d="M20 270Q200 236 380 270" stroke="#e8d3ad" stroke-width="26" fill="none" stroke-linecap="round"/>
${fr(150,258,.5,{ex:'joy',arms:[[30,140,35],[190,130,-80,10,18]]})}
${fr(250,258,.5,{ex:'joy',col:['#7cc8ff','#2f78b8'],arms:[[10,130,80,10,18],[170,140,-35]]})}
${heart(200,150,.9)}
${bd(160,120,'ナ')}${bd(244,120,'又','#2f78b8')}`),
});
/* N5 Part 5 (上下中左右前後外北南) — 2026-12-12 */
Object.assign(SC,{
/* 上: 땅(一) 위로 깃대(卜)가 꽂혀 하늘을 향함 */
上:()=>svg(sky('#cfeaff','#f4fbff')+`<rect y="230" width="400" height="70" fill="#a8dc8c"/><path d="M40 232H360" stroke="#6d4626" stroke-width="10" stroke-linecap="round"/>
<path d="M200 232V40" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><path d="M204 50L270 72L204 96Z" fill="#d9302c" stroke="#a4161a" stroke-width="3" stroke-linejoin="round"/>
${txt(300,40,'↑ 위!',22,'#2f8fd6',900)}
${fr(120,236,.46,{ex:'wow',arms:[[30,140,35],[186,92,-160]]})}
${bd(330,232,'一','#6d4626')}${bd(250,130,'卜','#8a5a2c')}`),

/* 下: 천장(一) 밑으로 고드름(卜)이 거꾸로 매달림 */
下:()=>svg(`<rect width="400" height="300" fill="#e6f2fb"/><rect width="400" height="50" fill="#c9d6e3"/><path d="M30 50H370" stroke="#6b7c8f" stroke-width="10" stroke-linecap="round"/>
<path d="M200 50L190 200L200 230L210 200Z" fill="#dff4ff" stroke="#7cb7e0" stroke-width="4" stroke-linejoin="round"/>
<path d="M206 70L250 92L236 106L204 96Z" fill="#dff4ff" stroke="#7cb7e0" stroke-width="4" stroke-linejoin="round"/>
${[[120,50],[290,50],[330,50]].map(p=>`<path d="M${p[0]-8} ${p[1]}L${p[0]} ${p[1]+34}L${p[0]+8} ${p[1]}Z" fill="#dff4ff" stroke="#7cb7e0" stroke-width="3"/>`).join('')}
<rect y="262" width="400" height="38" fill="#fff"/>
${fr(300,272,.44,{ex:'wow',arms:[[14,96,160],[170,140,-35]]})}
${txt(110,180,'↓ 아래!',22,'#2f8fd6',900)}
${bd(60,50,'一','#6b7c8f')}${bd(250,130,'卜','#3d9be0')}`),

/* 中: 네모난 과녁(口) 한복판을 화살(丨)이 꿰뚫음 */
中:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
<rect x="120" y="50" width="160" height="160" rx="6" fill="#fff" stroke="#d9302c" stroke-width="10"/><rect x="150" y="80" width="100" height="100" fill="none" stroke="#d9302c" stroke-width="8"/><rect x="180" y="110" width="40" height="40" fill="#d9302c"/>
<path d="M200 10V250" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/><path d="M200 2L188 26H212Z" fill="#5f6b76"/><path d="M190 240L200 228L210 240L210 256L200 248L190 256Z" fill="#2f8fd6"/>
${fr(330,262,.42,{ex:'joy',arms:[[14,96,160],[170,140,-35]]})}${txt(330,170,'명중!',18,'#d9302c')}
${bd(104,60,'口','#d9302c')}${bd(232,30,'丨','#8a5a2c')}`),

/* 左: 왼손(ナ)에 자(工)를 쥐고 오른손을 거드는 쪽 */
左:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/><rect x="60" y="190" width="300" height="20" rx="6" fill="#a8723e"/>
<rect x="150" y="150" width="190" height="40" fill="#fff" stroke="#c9b48e" stroke-width="3"/>
${fr(200,196,.56,{ex:'base',arms:[[20,130,60,9,14],[180,140,-60]],under:'<g transform="translate(-10 120)"><rect x="-12" y="-80" width="24" height="12" fill="#ffd34d" stroke="#c98a00" stroke-width="3"/><rect x="-5" y="-70" width="10" height="70" fill="#ffd34d" stroke="#c98a00" stroke-width="3"/><rect x="-12" y="0" width="24" height="12" fill="#ffd34d" stroke="#c98a00" stroke-width="3"/></g>'})}
${txt(70,60,'← 왼쪽',22,'#2f8fd6',900)}
${bd(70,170,'ナ')}${bd(110,90,'工','#c98a00')}`),

/* 右: 손(ナ)으로 밥을 떠서 입(口)에 넣는 쪽 */
右:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect x="60" y="210" width="300" height="20" rx="6" fill="#a8723e"/>
<path d="M240 210Q240 180 280 180Q320 180 320 210Z" fill="#fff" stroke="#c9b48e" stroke-width="4"/><ellipse cx="280" cy="184" rx="36" ry="10" fill="#fffdf4"/>
${fr(180,214,.6,{ex:'wow',arms:[[30,140,35],[160,110,-140,9,14]],over:'<path d="M168 96L110 120" stroke="#a8723e" stroke-width="5" stroke-linecap="round"/><ellipse cx="108" cy="122" rx="12" ry="8" fill="#fffdf4" stroke="#c9b48e" stroke-width="2"/>'})}
${txt(320,60,'오른쪽 →',22,'#2f8fd6',900)}
${bd(270,120,'ナ')}${bd(80,120,'口','#d9302c')}`),

/* 前: 배(月)가 칼(刂)처럼 물살을 가르며 뱃머리(丷)를 내밂 */
前:()=>svg(sky('#d8f0ff','#f2faff',190)+`<rect y="180" width="400" height="120" fill="#5fb0e6"/>
<path d="M60 170H300L350 150L330 210Q200 228 80 210Z" fill="#c98b4f" stroke="#8a5a2c" stroke-width="5" stroke-linejoin="round"/>
<path d="M350 150L376 190L332 208" fill="#9aa6b2" stroke="#5f6b76" stroke-width="4" stroke-linejoin="round"/>
<path d="M340 214q20 -10 40 0M300 226q24 -12 50 0M40 226q16 -8 34 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M120 170V60M120 70L190 120L120 140Z" stroke="#8a5a2c" stroke-width="6" fill="#fff"/>
${fr(250,172,.42,{ex:'wow',arms:[[30,140,35],[190,104,-110,10,18]]})}
${txt(330,110,'앞으로!',18,'#d9302c')}
${bd(366,132,'丷','#5f6b76')}${bd(80,196,'月','#8a5a2c')}${bd(380,236,'刂','#5f6b76')}`),

/* 後: 걸어가는(彳) 사람 발목에 실(幺)이 엉켜 발걸음(夂)이 느려 뒤처짐 */
後:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
<path d="M20 262H380" stroke="#e8d3ad" stroke-width="22" stroke-linecap="round"/>
${fr(320,262,.36,{ex:'joy',arms:[[14,100,150],[170,140,-35]],col:['#7cc8ff','#2f78b8']})}
${fr(120,262,.46,{ex:'sad',arms:[[30,140,35],[170,140,-35]]})}
<path d="M76 258q-10 -16 6 -18q14 2 4 14q-12 8 -18 -6q-2 -14 14 -16q20 0 12 16" stroke="#d9302c" stroke-width="3" fill="none"/>
<path d="M150 260q30 -8 40 4" stroke="#d9302c" stroke-width="3" fill="none"/>
${txt(220,180,'헉, 뒤처졌다…',16,'#6b4a36')}
${bd(40,170,'彳')}${bd(60,224,'幺','#d9302c')}${bd(176,228,'夂')}`),

/* 外: 저녁(夕)에 점(卜)을 치는 건 늘 하던 일의 바깥 */
外:()=>svg(sky('#f6a77a','#ffe2c4')+`<circle cx="320" cy="120" r="40" fill="#ff7a4a" opacity=".85"/>
<rect y="220" width="400" height="80" fill="#c9a77a"/>
<rect x="120" y="200" width="160" height="26" rx="6" fill="#7a2836"/>
<circle cx="200" cy="176" r="30" fill="#dff4ff" stroke="#7cb7e0" stroke-width="5"/><path d="M188 166q8-6 16 0" stroke="#fff" stroke-width="4" fill="none"/>
${fr(110,222,.42,{ex:'wow',hat:false,arms:[[30,140,35],[186,104,-130]]})}
${moon(70,60,26)}${spark(150,60,8)}
${txt(300,250,'평소랑 달라…?',16,'#fff')}
${bd(40,96,'夕','#9a7d10')}${bd(240,140,'卜','#7a2836')}`),

/* 北: 두 사람이 등을 맞대고 돌아앉음, 해를 등진 쪽이 북쪽 */
北:()=>svg(sky('#d8f0ff','#f4fbff')+hill(238)+`${sun(200,50,22)}
${fr(166,250,.48,{ex:'base',rot:10,arms:[[30,140,35],[170,140,-35]]})}
${fr(234,250,.48,{ex:'base',rot:-10,col:['#7cc8ff','#2f78b8'],arms:[[30,140,35],[170,140,-35]]})}
${txt(60,150,'← 북',20,'#2f8fd6',900)}${txt(344,150,'북 →',20,'#2f8fd6',900)}
${bd(200,130,'北')}${txt(200,290,'등을 맞대고',15,'#6b4a36')}`),

/* 南: 울타리(冂) 안 양지바른 곳에 새싹(丷)이 줄기(干)를 올림, 볕 드는 남쪽 */
南:()=>svg(sky('#fff1c8','#fffaf0')+`${sun(330,50,26)}
<rect y="230" width="400" height="70" fill="#a0764e"/>
<path d="M90 236V110H310V236" fill="none" stroke="#a8723e" stroke-width="12" stroke-linejoin="round"/>${[120,150,250,280].map(x=>`<path d="M${x} 236V130" stroke="#c9924f" stroke-width="6"/>`).join('')}
<path d="M200 232V140M170 180H230" stroke="#3f9a52" stroke-width="7" stroke-linecap="round"/>
<path d="M200 140Q176 112 184 100Q206 110 200 140ZM200 140Q224 112 216 100Q194 110 200 140Z" fill="#6cc070" stroke="#3f9a52" stroke-width="3"/>
${fr(60,262,.36,{ex:'joy',arms:[[30,140,35],[186,96,-150]]})}
<path d="M300 70L240 130M320 80L270 150" stroke="#ffd34d" stroke-width="4" stroke-dasharray="6 8"/>
${bd(320,150,'冂','#a8723e')}${bd(170,96,'丷','#3f9a52')}${bd(250,190,'干','#3f9a52')}${bd(200,24,'十','#a8723e')}`),
});
/* N5 Part 6 (東西午半今年時間毎先) — 2026-12-12 */
Object.assign(SC,{
/* 東: 나무(木) 가지 사이로 해(日)가 걸려 떠오르는 쪽 */
東:()=>svg(sky('#ffd9a8','#fff4e0')+hill(236,'#9fd08a','#8cc478')+`
${sun(200,120,40)}
${tree(200,250,1.05).replace(/fill="#3f9a52"/g,'fill="#3f9a52" opacity=".55"').replace(/fill="#55b366"/g,'fill="#55b366" opacity=".55"')}
${fr(320,262,.4,{ex:'wow',pose:'waveR'})}
${txt(80,60,'동쪽 →',20,'#d9302c',900)}
${bd(110,170,'木','#3f9a52')}${bd(262,80,'日','#e68a00')}`),

/* 西: 해 질 녘 둥지로 돌아온 새가 날개를 접고 앉는 쪽 */
西:()=>svg(sky('#f6a77a','#ffe2c4')+`<circle cx="300" cy="200" r="46" fill="#ff7a4a"/>
<rect y="220" width="400" height="80" fill="#b98a5a"/>
<path d="M60 150Q160 120 260 150" stroke="#7a4f28" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M120 150Q160 190 200 150Z" fill="#c9924f" stroke="#7a4f28" stroke-width="4"/><path d="M126 154q34 12 68 0" stroke="#7a4f28" stroke-width="3" fill="none"/>
<g transform="translate(160 130)"><ellipse rx="26" ry="20" fill="#5aa9e6" stroke="#2f78b8" stroke-width="4"/><path d="M-6 -4q14 10 26 0" stroke="#2f78b8" stroke-width="3" fill="none"/><circle cx="12" cy="-8" r="4" fill="#1d2b1f"/><path d="M24 -6l12 4l-12 4z" fill="#ffb020"/></g>
${fr(80,262,.36,{ex:'joy',pose:'waveR'})}
${txt(330,60,'← 서쪽',20,'#fff',900)}
${bd(210,98,'西','#2f78b8')}`),

/* 午: 절굿공이(干)를 세우면 그림자(丿)가 가장 짧은 한낮 */
午:()=>svg(sky('#bfe4ff','#f4fbff')+`${sun(200,40,26)}
<rect y="220" width="400" height="80" fill="#e8d3ad"/>
<rect x="190" y="100" width="20" height="130" rx="8" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><path d="M170 150H230" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/>
<ellipse cx="206" cy="232" rx="20" ry="5" fill="#000" opacity=".25"/>
${fr(320,262,.42,{ex:'wow',pose:'waveR'})}${bubble(320,150,'12시!',16)}
${bd(250,232,'丿','#6b4a36')}${bd(150,120,'干','#8a5a2c')}`),

/* 半: 둘로 나눈다(丷) 표시 후 세로로 한 칼(丨), 딱 절반 */
半:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="220" width="400" height="80" fill="#e8cfa8"/>
<ellipse cx="200" cy="200" rx="120" ry="24" fill="#fff" stroke="#c9b48e" stroke-width="4"/>
<path d="M110 190Q110 120 196 116V196Z" fill="#ff9fb8" stroke="#d64f80" stroke-width="4"/><path d="M290 190Q290 120 204 116V196Z" fill="#ff9fb8" stroke="#d64f80" stroke-width="4"/>
<path d="M200 40V230" stroke="#5f6b76" stroke-width="5" stroke-dasharray="10 8"/>
<path d="M172 70l14 14M228 70l-14 14" stroke="#d9302c" stroke-width="6" stroke-linecap="round"/>
${fr(70,262,.34,{ex:'joy',pose:'waveR'})}${fr(330,262,.34,{ex:'joy',pose:'waveL',col:['#7cc8ff','#2f78b8']})}
${bd(150,60,'丷','#d9302c')}${bd(230,40,'丨','#5f6b76')}${bd(340,160,'二','#d64f80')}`),

/* 今: 덮개(人) 아래 선(一)을 긋고 갈고리(フ)로 콕 "바로 이 순간!" */
今:()=>svg(sky('#e3f4ff','#f9fdff')+hill(248)+`
<path d="M80 120L200 40L320 120" fill="none" stroke="#2f8fd6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M140 140H260" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/>
<path d="M170 166H230L206 220" stroke="#d9302c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${star(206,228,14,'#ffd34d')}
${fr(320,262,.42,{ex:'wow',pose:'reachL'})}${bubble(310,170,'바로 지금!',15)}
${bd(330,96,'人')}${bd(110,140,'一','#8a5a2c')}${bd(150,200,'フ','#d9302c')}`),

/* 年: 사람(人)이 익은 벼(禾)를 등에 지고 거두면 한 해 */
年:()=>svg(sky('#ffe9c4','#fff8ea')+`<rect y="200" width="400" height="100" fill="#e8c46a"/>
${[40,80,120,320,360].map(x=>`<path d="M${x} 230V170" stroke="#b38f2a" stroke-width="4"/><path d="M${x} 172q14 6 10 22q-12-6-10-22z" fill="#e0a400"/>`).join('')}
${fr(210,262,.6,{ex:'joy',pose:'up',under:'<g transform="translate(100 20)"><path d="M-70 60L70 -30" stroke="#b38f2a" stroke-width="10" stroke-linecap="round"/>'+[0,1,2,3].map(i=>'<path d="M'+(20+i*14)+' '+(-6-i*9)+'q18 6 14 30q-16 -8 -14 -30z" fill="#e0a400" stroke="#b38f2a" stroke-width="2"/>').join('')+'</g>'})}
${txt(330,80,'올해도 수확!',16,'#d9302c')}
${bd(270,110,'禾','#b38f2a')}${bd(140,200,'人')}`),

/* 時: 해(日)가 움직이는 걸 보고 절(寺)에서 종을 쳐 알리던 때 */
時:()=>svg(sky('#d8f0ff','#f4fbff')+hill(246)+`${sun(70,60,24)}
<path d="M200 60L330 110H70Z" fill="#7a2836" stroke="#4e1a22" stroke-width="5" stroke-linejoin="round"/>
<rect x="100" y="110" width="200" height="12" fill="#4e1a22"/><path d="M120 122V248M280 122V248" stroke="#a8723e" stroke-width="10"/>
<path d="M170 122Q200 112 230 122L236 200Q200 210 164 200Z" fill="#c9a24a" stroke="#8a6a1a" stroke-width="5"/>
<path d="M90 190H160" stroke="#a8723e" stroke-width="10" stroke-linecap="round"/>
${fr(80,256,.4,{ex:'joy',pose:'hold'})}
${txt(270,182,'뎅~',22,'#8a6a1a')}<path d="M250 160q12 10 0 20M262 154q18 16 0 32" stroke="#8a6a1a" stroke-width="3" fill="none"/>
${bd(110,40,'日','#e68a00')}${bd(330,140,'寺','#7a2836')}`),

/* 間: 문(門) 틈 사이로 햇빛(日)이 새어 들어옴 */
間:()=>svg(`<rect width="400" height="300" fill="#3b3346"/>
<rect x="100" y="30" width="200" height="230" fill="#ffe680"/>
<rect x="100" y="30" width="94" height="230" fill="#8a5d40" stroke="#5a3b2a" stroke-width="5"/><rect x="206" y="30" width="94" height="230" fill="#8a5d40" stroke="#5a3b2a" stroke-width="5"/>
<path d="M194 260L120 300H280L206 260Z" fill="#ffe680" opacity=".7"/>
${sun(200,100,14)}
<rect y="260" width="400" height="40" fill="#5a4e66" opacity=".6"/>
${fr(200,296,.36,{ex:'wow',pose:'up'})}
${bd(80,60,'門','#8a5d40')}${bd(232,80,'日','#e68a00')}`),

/* 毎: 비녀(𠂉)를 꽂은 어머니(母)가 아침마다 머리를 매만짐 */
毎:()=>svg(`<rect width="400" height="300" fill="#fff1f4"/>${sun(340,50,20)}
<rect y="240" width="400" height="60" fill="#ffd3de"/>
<rect x="250" y="90" width="110" height="140" rx="50" fill="#dff4ff" stroke="#c9a77a" stroke-width="8"/>
${fr(170,256,.7,{ex:'joy',bow:false,pose:'waveR',over:'<path d="M64 40L136 24" stroke="#c98a00" stroke-width="6" stroke-linecap="round"/><circle cx="138" cy="24" r="8" fill="#ff7aa8" stroke="#d64f80" stroke-width="3"/>',under:APRON})}
${txt(80,60,'월·화·수·목…',16,'#d64f80')}
${bd(250,60,'𠂉','#c98a00')}${bd(80,200,'母','#d64f80')}`),

/* 先: 소(⺧)보다 발(儿)이 빠른 사람이 앞장서 걸음 */
先:()=>svg(sky('#e3f4ff','#f9fdff')+hill(240)+`
<path d="M10 262H390" stroke="#e8d3ad" stroke-width="22" stroke-linecap="round"/>
<g transform="translate(110 246)"><ellipse cx="0" cy="-30" rx="50" ry="30" fill="#fff" stroke="#5a3b2a" stroke-width="4"/><circle cx="-12" cy="-40" r="10" fill="#5a3b2a"/><circle cx="20" cy="-24" r="8" fill="#5a3b2a"/><path d="M-30 -2V14M-12 -2V14M12 -2V14M30 -2V14" stroke="#5a3b2a" stroke-width="6"/><g transform="translate(-50 -40)"><ellipse rx="20" ry="16" fill="#fff" stroke="#5a3b2a" stroke-width="4"/><path d="M-10 -14l-6 -10M10 -14l6 -10" stroke="#5a3b2a" stroke-width="4"/><circle cx="-6" cy="-2" r="2.5" fill="#1d2b1f"/></g></g>
${fr(290,262,.46,{ex:'joy',pose:'waveR',under:'<ellipse cx="40" cy="178" rx="28" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(-25 40 178)"/><ellipse cx="164" cy="178" rx="28" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(25 164 178)"/>'})}
<path d="M220 220h-30M226 240h-40" stroke="#9ad7a6" stroke-width="5" stroke-linecap="round"/>
${txt(300,150,'내가 먼저!',16,'#d9302c')}
${bd(60,170,'⺧','#5a3b2a')}${bd(350,240,'儿')}`),
});
/* N5 Part 7 (生行来出入見食書読) — 聞은 sc-sample.js. 2026-12-12 */
Object.assign(SC,{
/* 生: 흙(土) 위로 새싹이 한 줄기 더 돋아 태어남 */
生:()=>svg(sky('#e3f4ff','#f9fdff',200)+`<rect y="196" width="400" height="104" fill="#a0764e"/><path d="M0 198H400" stroke="#6d4626" stroke-width="10"/>
${sprout(160,196,1.5)}${sprout(220,196,2)}
<path d="M240 150q6-14 14-10" stroke="#3f9a52" stroke-width="4" fill="none"/>
${tad(320,190,.4,'joy')}<path d="M300 150q-10-8 -6-18M326 146q6-10 14-8" stroke="#ffd34d" stroke-width="3" fill="none"/>
${txt(320,120,'안녕!',16,'#d9302c')}
${bd(250,96,'𠂉','#3f9a52')}${bd(80,198,'土','#6d4626')}`),

/* 行: 왼발(彳)과 오른발(亍)을 번갈아 내디디며 길을 감 */
行:()=>svg(sky('#e3f4ff','#f9fdff')+`<rect y="150" width="400" height="150" fill="#a8dc8c"/>
<path d="M180 150L120 300H280L220 150Z" fill="#e8d3ad"/>
${[[190,170,-1],[210,196,1],[186,224,-1],[214,256,1]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="7" ry="11" fill="#2c8a45" opacity=".35"/>`).join('')}
${fr(200,280,.5,{ex:'joy',pose:'waveR',under:'<ellipse cx="60" cy="178" rx="22" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(-15 60 178)"/><ellipse cx="140" cy="168" rx="22" ry="10" fill="#58c46e" stroke="#2c8a45" stroke-width="4" transform="rotate(20 140 168)"/>'})}
${txt(320,100,'하나 둘, 하나 둘',15,'#d9302c')}
${bd(120,250,'彳')}${bd(290,250,'亍')}`),

/* 来: 익은 쌀(米) 위에 한 줄(一)을 그어 "추수할 날이 온다" */
来:()=>svg(sky('#ffe9c4','#fff8ea')+`<rect y="210" width="400" height="90" fill="#e8c46a"/>
<path d="M200 230V80M200 110L150 70M200 110L250 70M200 170L140 220M200 170L260 220" stroke="#b38f2a" stroke-width="8" stroke-linecap="round"/>
${[[150,70],[250,70],[140,220],[260,220],[200,80]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="10" ry="7" fill="#fff8e0" stroke="#b38f2a" stroke-width="3"/>`).join('')}
<path d="M120 130H280" stroke="#d9302c" stroke-width="8" stroke-linecap="round"/>
${fr(330,262,.42,{ex:'wow',pose:'waveR'})}${bubble(320,170,'곧 추수!',14)}
${bd(100,130,'一','#d9302c')}${bd(270,100,'米','#b38f2a')}`),

/* 出: 산(山) 두 개를 포갠 듯, 안에서 밖으로 쑥 솟아 나감 */
出:()=>svg(sky('#cfeaff','#f4fbff')+`
<path d="M60 270L130 160L200 230L270 160L340 270Z" fill="#6fae6a" stroke="#3f7a3c" stroke-width="5" stroke-linejoin="round"/>
<path d="M90 180L140 100L200 160L260 100L310 180" fill="none" stroke="#3f7a3c" stroke-width="5" stroke-linejoin="round"/>
<rect y="266" width="400" height="34" fill="#93cf78"/>
${fr(200,150,.44,{ex:'wow',pose:'up'})}
<path d="M160 160l-20 20M240 160l20 20M200 160v24" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>
${txt(330,60,'쑥!',24,'#d9302c',900)}
${bd(60,200,'山','#3f7a3c')}${bd(340,200,'山','#3f7a3c')}`),

/* 入: 뾰족한 끝을 앞세워 틈 사이로 쏙 들어감 */
入:()=>svg(`<rect width="400" height="300" fill="#f3efe6"/>
<rect x="250" y="0" width="150" height="300" fill="#c9b48e"/><rect x="232" y="90" width="36" height="150" rx="10" fill="#3b3346"/>
${fr(170,230,.46,{ex:'joy',rot:70,pose:'up'})}
<path d="M60 170h40M50 200h50M70 230h30" stroke="#9ad7a6" stroke-width="5" stroke-linecap="round"/>
${txt(330,60,'쏙!',24,'#d9302c',900)}
${bd(330,170,'入')}`),

/* 見: 눈(目)에 두 다리(儿)가 달려 걸어 다니며 구경함 */
見:()=>svg(sky('#e3f4ff','#f9fdff')+hill(240)+`
<g transform="translate(140 190)"><rect x="-40" y="-100" width="80" height="110" rx="20" fill="#fff" stroke="#2f8fd6" stroke-width="6"/><circle cx="0" cy="-46" r="24" fill="#2f8fd6"/><circle cx="0" cy="-46" r="11" fill="#1d2b1f"/><circle cx="7" cy="-54" r="5" fill="#fff"/><path d="M-20 10L-34 56M20 10L36 56" stroke="#2f8fd6" stroke-width="8" stroke-linecap="round"/></g>
${fr(300,262,.42,{ex:'wow',pose:'waveL'})}
${txt(300,150,'구경하자!',16,'#d9302c')}
${bd(70,90,'目','#2f8fd6')}${bd(200,236,'儿','#2f8fd6')}`),

/* 食: 뚜껑(人)을 열면 그릇에 좋은(良) 밥이 소복이 담겨 있음 */
食:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="220" width="400" height="80" fill="#e8cfa8"/>
<path d="M130 180Q130 230 200 232Q270 230 270 180Z" fill="#d9302c" stroke="#a4161a" stroke-width="5"/>
<path d="M136 180Q140 140 200 136Q260 140 264 180Z" fill="#fffdf4" stroke="#c9c2b0" stroke-width="3"/>
<g transform="translate(200 90) rotate(-18)"><path d="M-70 10L0 -40L70 10Z" fill="#d9302c" stroke="#a4161a" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="-44" r="8" fill="#a4161a"/></g>
<path d="M170 126q-6-20 6-30M200 120q-6-22 6-34M230 126q-6-20 6-30" stroke="#c9d6e3" stroke-width="5" fill="none" stroke-linecap="round"/>
${fr(330,262,.44,{ex:'joy',pose:'up'})}${txt(330,150,'맛있겠다!',15,'#d9302c')}
${bd(110,70,'人','#d9302c')}${bd(110,190,'良','#a4161a')}`),

/* 書: 붓(聿)을 쥐고 말하는(曰) 것을 그대로 받아 씀 */
書:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/><rect y="230" width="400" height="70" fill="#d9c6a6"/>
<rect x="40" y="150" width="200" height="90" fill="#fff" stroke="#c9b48e" stroke-width="4"/>
<path d="M70 180h60M70 204h100M150 180h50" stroke="#3b352d" stroke-width="5" stroke-linecap="round"/>
${fr(170,236,.48,{ex:'base',pose:'hold',over:'<g transform="translate(40 150) rotate(30)"><rect x="-6" y="-70" width="12" height="80" rx="5" fill="#8a5a2c"/><path d="M-6 10Q0 34 6 10Z" fill="#1d1d1f"/></g>'})}
${fr(320,250,.4,{ex:'joy',col:['#7cc8ff','#2f78b8'],pose:'waveR'})}${bubble(320,140,'あいうえお~',14)}
${bd(90,110,'聿','#8a5a2c')}${bd(370,190,'曰','#2f78b8')}`),

/* 読: 물건 파는(売) 장사꾼처럼 큰 소리로 말(言)하며 글을 읽음 */
読:()=>svg(sky('#fff1d6','#fffaf0')+`<rect y="230" width="400" height="70" fill="#e8d3ad"/>
<rect x="250" y="150" width="130" height="80" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><path d="M240 150L390 150L370 120L260 120Z" fill="#d9302c" stroke="#a4161a" stroke-width="4"/>
${[275,305,335,360].map(x=>`<circle cx="${x}" cy="170" r="10" fill="#ff7a4a"/>`).join('')}
${fr(140,256,.56,{ex:'wow',pose:'hold',over:'<path d="M40 130L100 110L160 130L160 170L100 150L40 170Z" fill="#fff" stroke="#2f8fd6" stroke-width="4" stroke-linejoin="round"/><path d="M100 110V150" stroke="#2f8fd6" stroke-width="3"/>'})}
<path d="M200 120q14 10 0 24M212 110q24 20 0 44" stroke="#d9302c" stroke-width="4" fill="none"/>
${txt(150,60,'큰 소리로 읽어요!',18,'#d9302c')}
${bd(60,130,'言')}${bd(310,100,'売','#a4161a')}`),
});
/* N5 Part 8 (話語何名国校高長車口) — 2026-12-12 */
Object.assign(SC,{
/* 話: 말(言)을 하려면 혀(舌)를 부지런히 놀림 */
話:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
${fr(130,256,.5,{ex:'joy',pose:'waveR',over:'<path d="M92 126Q100 150 108 126" fill="#ff8a9a" stroke="#d64f80" stroke-width="3"/>'})}
${fr(290,256,.5,{ex:'joy',col:['#7cc8ff','#2f78b8'],pose:'waveL'})}
${bubble(130,90,'있잖아~',15)}${bubble(290,90,'응응!',15)}
${txt(210,160,'조잘조잘',14,'#6b4a36')}
${bd(60,170,'言')}${bd(200,210,'舌','#d64f80')}`),

/* 語: 나(吾)의 생각을 말(言)로 풀어냄 */
語:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/><rect y="240" width="400" height="60" fill="#d9c6a6"/>
<rect x="150" y="200" width="100" height="44" fill="#a8723e" stroke="#7a4f28" stroke-width="4"/>
${fr(200,204,.5,{ex:'wow',pose:'waveR'})}
<g transform="translate(110 70)"><circle r="40" fill="#fff" stroke="#c9b48e" stroke-width="3"/><circle cy="-6" r="16" fill="#fff59a" stroke="#d4a400" stroke-width="4"/><rect x="-8" y="10" width="16" height="10" rx="3" fill="#9aa6b2"/></g>
<path d="M150 100Q200 70 250 90" stroke="#c9b48e" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
${bubble(300,70,'제 생각은요!',15)}
${bd(60,140,'吾','#8a5a2c')}${bd(350,130,'言')}`),

/* 何: 사람(亻)이 "옳은가(可)?" 하고 고개를 갸웃 */
何:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
${fr(200,256,.62,{ex:'base',rot:-14,pose:'waveR'})}
${txt(300,100,'?',60,'#2f8fd6',900)}${txt(110,80,'?',36,'#8fc0e4',900)}
${bd(110,180,'亻')}${bd(320,170,'可','#2f8fd6')}`),

/* 名: 저녁(夕)이 되어 얼굴이 안 보이니 입(口)으로 이름을 불러 알림 */
名:()=>svg(sky('#2b3566','#5a4e80')+`${moon(320,60,26)}${spark(60,50,7)}${spark(200,30,6)}
<rect y="220" width="400" height="80" fill="#3e4c86"/>
${fr(110,250,.46,{ex:'wow',pose:'waveR'})}
<g opacity=".5">${fr(320,240,.36,{ex:'base',col:['#7cc8ff','#2f78b8']})}</g>
${bubble(150,120,'카에룽이야~!',16)}
${bd(270,90,'夕','#9a7d10')}${bd(60,160,'口','#d9302c')}`),

/* 国: 국경(囗) 안에서 귀한 구슬(玉)처럼 백성을 지킴 */
国:()=>svg(`<rect width="400" height="300" fill="#a8dc8c"/>
<path d="M60 40H340V270H60Z" fill="#c8ecb0" stroke="#a4161a" stroke-width="8" stroke-dasharray="18 10"/>
<circle cx="200" cy="130" r="40" fill="#bfe4ff" stroke="#3d9be0" stroke-width="5"/><path d="M184 114q10-8 22-4" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
${spark(250,96,10,'#fff6b0')}
${fr(200,250,.44,{ex:'joy',pose:'hold'})}
${fr(110,250,.28,{ex:'joy',col:['#7cc8ff','#2f78b8']})}${fr(290,250,.28,{ex:'joy',col:['#ffb070','#c96a20']})}
${bd(340,40,'囗','#a4161a')}${bd(250,160,'玉','#3d9be0')}`),

/* 校: 나무(木) 그늘 아래 모여 서로 사귀며(交) 배우는 곳 */
校:()=>svg(sky('#e3f4ff','#f9fdff')+hill(236)+`
${tree(110,240,1)}
<rect x="230" y="100" width="150" height="140" fill="#fff4e0" stroke="#a8723e" stroke-width="5"/><path d="M220 100L305 50L390 100Z" fill="#d9302c" stroke="#a4161a" stroke-width="4" stroke-linejoin="round"/>
${[0,1].map(r=>[0,1,2].map(c=>`<rect x="${246+c*44}" y="${118+r*46}" width="30" height="30" fill="#bfe4ff" stroke="#a8723e" stroke-width="3"/>`).join('')).join('')}
${fr(90,262,.34,{ex:'joy',pose:'reachR'})}${fr(160,262,.34,{ex:'joy',col:['#7cc8ff','#2f78b8'],pose:'reachL'})}
${heart(126,210,.6)}
${bd(40,130,'木','#3f9a52')}${bd(125,180,'交')}`),

/* 高: 지붕·창·벽·문을 차곡차곡 쌓아 올린 누각 */
高:()=>svg(sky('#cfeaff','#f4fbff')+`<rect y="270" width="400" height="30" fill="#a8dc8c"/>
<path d="M200 20L280 70H120Z" fill="#d9302c" stroke="#a4161a" stroke-width="5" stroke-linejoin="round"/>
<rect x="140" y="70" width="120" height="70" fill="#fff4e0" stroke="#8a5a2c" stroke-width="5"/><rect x="180" y="88" width="40" height="34" fill="#bfe4ff" stroke="#8a5a2c" stroke-width="4"/>
<rect x="110" y="140" width="180" height="130" fill="#fff4e0" stroke="#8a5a2c" stroke-width="5"/><rect x="176" y="200" width="48" height="70" fill="#a8723e" stroke="#7a4f28" stroke-width="4"/>
${fr(200,74,.22,{ex:'wow',pose:'up'})}
${txt(330,120,'높다!',20,'#d9302c')}
${bd(300,40,'亠','#a4161a')}${bd(250,104,'口','#8a5a2c')}${bd(90,160,'冂','#8a5a2c')}${bd(250,236,'口','#7a4f28')}`),

/* 長: 긴 머리카락 휘날리며 지팡이 짚은 노인, 긴 어른 */
長:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
${fr(180,258,.6,{ex:'joy',arms:[[32,140,35],[176,130,-60]],under:'<path d="M60 64Q10 70 -24 120Q14 100 30 110Q0 140 -10 176Q30 130 50 120Z" fill="#f4f4f4" stroke="#bdbdbd" stroke-width="3" stroke-linejoin="round"/>',over:'<path d="M78 118Q100 210 122 118Q100 128 78 118Z" fill="#f4f4f4" stroke="#bdbdbd" stroke-width="3"/><path d="M44 50Q64 40 84 50M116 50Q136 40 156 50" stroke="#f4f4f4" stroke-width="8" fill="none" stroke-linecap="round"/>'})}
<path d="M236 170V262" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/><path d="M236 170q0-16 16-16" stroke="#8a5a2c" stroke-width="8" fill="none" stroke-linecap="round"/>
${txt(300,90,'에헴~',18,'#6b4a36')}
${bd(340,140,'長')}`),

/* 車: 위에서 내려다본 수레, 가운데 바퀴를 꿰는 굴대 */
車:()=>svg(`<rect width="400" height="300" fill="#cfe8c0"/><path d="M0 120H400V200H0Z" fill="#e8d3ad"/>
<rect x="150" y="90" width="100" height="140" rx="8" fill="#c98b4f" stroke="#8a5a2c" stroke-width="6"/>
<path d="M120 120H280M120 200H280M200 60V250" stroke="#5f6b76" stroke-width="8" stroke-linecap="round"/>
${[[120,120],[280,120],[120,200],[280,200]].map(p=>`<rect x="${p[0]-10}" y="${p[1]-24}" width="20" height="48" rx="6" fill="#3b3b3f"/>`).join('')}
${fr(200,170,.3,{ex:'joy',pose:'up'})}
${txt(330,60,'위에서 본 수레',15,'#6b4a36')}
${bd(330,160,'車','#8a5a2c')}`),

/* 口: "아~" 하고 크게 벌린 네모난 입 */
口:()=>svg(`<rect width="400" height="300" fill="#fff4f6"/>
${fr(200,280,.95,{ex:'wow',pose:'down',over:'<rect x="72" y="104" width="56" height="44" rx="6" fill="#7a2836" stroke="#4e1a22" stroke-width="5"/><ellipse cx="100" cy="138" rx="16" ry="7" fill="#ff8a9a"/>'})}
${txt(330,80,'아~',30,'#d9302c',900)}
${bd(80,200,'口','#d9302c')}`),
});
/* N5 Part 9 (古多安足週道店言買飲) — 2026-12-12 */
Object.assign(SC,{
/* 古: 열(十) 사람의 입(口)을 거쳐 전해 내려온 이야기, 오래됨 */
古:()=>svg(`<rect width="400" height="300" fill="#f3e6cf"/><rect y="240" width="400" height="60" fill="#d9c6a6"/>
${[0,1,2,3,4].map(i=>fr(50+i*75,250-i*4,.26-i*.01,{ex:i%2?'joy':'base',col:i===4?null:[['#a8c79a','#6d8a62'],['#b5cfa6','#7a9670'],['#c2d6b3','#879e7c'],['#cfdfc1','#94a88a']][i]})).join('')}
${[0,1,2,3].map(i=>`<path d="M${74+i*75} 210q20 -16 40 0" stroke="#a8723e" stroke-width="3" fill="none" stroke-dasharray="5 5"/>`).join('')}
<rect x="40" y="40" width="130" height="90" rx="6" fill="#e8d3ad" stroke="#8a6a3a" stroke-width="4"/><path d="M56 64h96M56 84h80M56 104h90" stroke="#8a6a3a" stroke-width="3"/>
${txt(290,80,'옛날 옛적에~',17,'#6b4a36')}
${bd(200,150,'十','#8a6a3a')}${bd(340,180,'口','#d9302c')}`),

/* 多: 저녁(夕)이 쌓이고 또 저녁(夕)이 쌓여 날이 많음 */
多:()=>svg(sky('#2b3566','#5a4e80')+`<rect y="230" width="400" height="70" fill="#3e4c86"/>
${[[90,60],[180,40],[270,70],[340,40],[130,120],[230,120],[320,130]].map((p,i)=>`<g transform="rotate(-15 ${p[0]} ${p[1]})">${moon(p[0],p[1],14+i%3*3)}</g>`).join('')}
${fr(200,262,.46,{ex:'wow',pose:'up'})}
${txt(80,200,'또 밤…',15,'#fff')}${txt(320,200,'또 밤!',15,'#fff')}
${bd(40,90,'夕','#9a7d10')}${bd(370,96,'夕','#9a7d10')}`),

/* 安: 지붕(宀) 아래 여자(女)가 집을 지키니 편안 */
安:()=>svg(sky('#ffe9c4','#fff8ea')+hill(250,'#bfe0a0','#acd68c')+`
<path d="M70 120L200 40L330 120" fill="none" stroke="#d9302c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M200 40V18" stroke="#d9302c" stroke-width="10" stroke-linecap="round"/>
<path d="M100 120V256M300 120V256" stroke="#a8723e" stroke-width="10"/>
${fr(200,256,.6,{ex:'joy',bow:true,pose:'hold'})}
${zz(270,150)}
${bd(340,70,'宀','#d9302c')}${bd(120,190,'女','#d64f80')}`),

/* 足: 무릎(口) 아래 발(龰)까지 이어진 다리 */
足:()=>svg(sky('#e3f4ff','#f9fdff')+hill(250)+`
${fr(200,200,.5,{ex:'wow',pose:'up',back:'<path d="M60 170Q50 240 30 270M140 170Q150 240 170 270" stroke="#2c8a45" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M60 170Q50 240 30 270M140 170Q150 240 170 270" stroke="#58c46e" stroke-width="32" fill="none" stroke-linecap="round"/><circle cx="52" cy="226" r="14" fill="#58c46e" stroke="#2c8a45" stroke-width="4"/><circle cx="148" cy="226" r="14" fill="#58c46e" stroke="#2c8a45" stroke-width="4"/><ellipse cx="20" cy="276" rx="30" ry="12" fill="#58c46e" stroke="#2c8a45" stroke-width="4"/><ellipse cx="180" cy="276" rx="30" ry="12" fill="#58c46e" stroke="#2c8a45" stroke-width="4"/>'})}
${txt(320,80,'다리 쭉!',18,'#d9302c')}
${bd(120,210,'口','#2c8a45')}${bd(300,262,'龰','#2c8a45')}`),

/* 週: 길(辶)을 한 바퀴(周) 돌아 다시 오는 일곱 날 */
週:()=>svg(`<rect width="400" height="300" fill="#a8dc8c"/>
<ellipse cx="200" cy="150" rx="160" ry="100" fill="none" stroke="#e8d3ad" stroke-width="34"/>
${['월','화','수','목','금','토','일'].map((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/7;return txt(200+Math.cos(a)*160,156+Math.sin(a)*100,d,18,i>4?'#d9302c':'#6b4a36',900)}).join('')}
<path d="M300 70l20 -6l-4 20" stroke="#2f8fd6" stroke-width="5" fill="none" stroke-linecap="round"/>
${fr(200,190,.42,{ex:'joy',pose:'waveR'})}
${bd(60,40,'辶','#a8723e')}${bd(340,250,'周','#2f8fd6')}`),

/* 道: 머리(首)가 향하는 쪽으로 걸어가는(辶) 길 */
道:()=>svg(sky('#cfeaff','#f4fbff',140)+`<rect y="130" width="400" height="170" fill="#a8dc8c"/>
<path d="M190 130L60 300H340L210 130Z" fill="#e8d3ad"/><path d="M200 140V300" stroke="#fff" stroke-width="5" stroke-dasharray="14 12"/>
${cloud(320,60,.6)}
${fr(200,280,.44,{ex:'base',pose:'waveR'})}
<path d="M200 170L190 196H210Z" fill="#d9302c"/>${txt(200,160,'이쪽!',14,'#d9302c')}
${bd(80,200,'辶','#a8723e')}${bd(300,220,'首')}`),

/* 店: 지붕(广) 아래 자리를 차지하고(占) 물건을 파는 가게 */
店:()=>svg(sky('#fff1d6','#fffaf0')+`<rect y="240" width="400" height="60" fill="#e8d3ad"/>
<path d="M60 100H340V70H90Z" fill="#2f8fd6" stroke="#1f6fae" stroke-width="4"/><path d="M90 70V240" stroke="#1f6fae" stroke-width="8"/>
${[0,1,2,3,4,5,6].map(i=>`<path d="M${60+i*40} 100h40l-4 22q-16 8 -32 0z" fill="${i%2?'#fff':'#2f8fd6'}" stroke="#1f6fae" stroke-width="2"/>`).join('')}
<rect x="100" y="180" width="240" height="60" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/>
${[130,170,210,250,290].map((x,i)=>`<circle cx="${x}" cy="170" r="12" fill="${['#ff7a4a','#ffd34d','#7cc070','#ff7aa8','#ffb020'][i]}"/>`).join('')}
${fr(220,190,.36,{ex:'joy',pose:'waveR'})}${bubble(320,60,'어서 오세요!',14)}
${bd(60,140,'广','#1f6fae')}${bd(360,200,'占','#8a5a2c')}`),

/* 言: 입(口)에서 소리(二)가 입김(亠)과 함께 나옴 */
言:()=>svg(`<rect width="400" height="300" fill="#eaf6ff"/>
${fr(140,280,.8,{ex:'wow',pose:'down'})}
<path d="M220 150h60M220 180h80" stroke="#2f8fd6" stroke-width="8" stroke-linecap="round"/>
<path d="M210 110q30 -40 70 -20q30 -30 60 0" stroke="#c9d6e3" stroke-width="8" fill="none" stroke-linecap="round"/>
${txt(330,240,'안녕하세요!',16,'#2f8fd6')}
${bd(350,90,'亠','#8d9aa8')}${bd(330,170,'二')}${bd(80,180,'口','#d9302c')}`),

/* 買: 그물(罒)에 돈(貝)을 담아 들고 가서 물건을 삼 */
買:()=>svg(sky('#e3f4ff','#f9fdff')+hill(250)+`
${fr(150,262,.5,{ex:'joy',pose:'reachR',over:'<g transform="translate(196 150)"><path d="M-30 -10H30L20 40H-20Z" fill="none" stroke="#5f6b76" stroke-width="3"/><path d="M-26 6H26M-24 22H24M-10 -10L-6 40M10 -10L6 40" stroke="#5f6b76" stroke-width="2"/></g>'})}
${[[244,250],[256,240],[236,236]].map(p=>`<path d="M${p[0]-10} ${p[1]}Q${p[0]} ${p[1]-18} ${p[0]+10} ${p[1]}Z" fill="#ffd7c4" stroke="#c97a5a" stroke-width="2"/>`).join('')}
<rect x="290" y="170" width="90" height="80" fill="#fff4e0" stroke="#a8723e" stroke-width="4"/>${txt(335,206,'가게',16,'#a8723e')}
${txt(330,140,'이거 주세요!',14,'#d9302c')}
${bd(200,110,'罒','#5f6b76')}${bd(250,200,'貝','#c97a5a')}`),

/* 飲: 밥(食) 먹다가 입을 크게 벌리고(欠) 꿀꺽 마심 */
飲:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#e8cfa8"/>
<path d="M60 200Q60 236 100 236Q140 236 140 200Z" fill="#d9302c" stroke="#a4161a" stroke-width="4"/><path d="M64 200Q70 180 100 178Q130 180 136 200Z" fill="#fffdf4"/>
${fr(240,250,.6,{ex:'wow',rot:-10,arms:[[32,140,35],[158,122,-120]],over:'<g transform="translate(124 134) rotate(-70)"><rect x="-16" y="-30" width="32" height="50" rx="4" fill="#bfe4ff" stroke="#3d9be0" stroke-width="4"/><rect x="-16" y="0" width="32" height="20" fill="#7cc8ff"/></g>'})}
${txt(340,90,'꿀꺽!',22,'#2f8fd6',900)}
${bd(100,160,'食','#a4161a')}${bd(330,190,'欠')}`),
});
/* N5 Part 10·11 (駅新魚目空花立会社少手耳分) — 2026-12-12 */
const HORSE=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-50" rx="50" ry="26" fill="#c98b4f" stroke="#7a4f28" stroke-width="4"/><path d="M36 -60L56 -110L80 -100L64 -56Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/><ellipse cx="74" cy="-100" rx="16" ry="11" fill="#c98b4f" stroke="#7a4f28" stroke-width="4"/><circle cx="74" cy="-104" r="3" fill="#1d1d1f"/><path d="M50 -110q-4 30 10 40" stroke="#5a3b2a" stroke-width="8" fill="none"/><path d="M-34 -30V0M-14 -28V0M14 -28V0M34 -30V0" stroke="#7a4f28" stroke-width="8" stroke-linecap="round"/><path d="M-50 -54q-20 10 -14 34" stroke="#5a3b2a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
Object.assign(SC,{
/* 駅: 말(馬)을 갈아타려고 일정 거리(尺)마다 세운 곳 */
駅:()=>svg(sky('#e3f4ff','#f9fdff')+`<rect y="230" width="400" height="70" fill="#e8d3ad"/>
<rect x="240" y="110" width="140" height="120" fill="#fff4e0" stroke="#a8723e" stroke-width="5"/><path d="M230 110L310 60L390 110Z" fill="#7a2836" stroke="#4e1a22" stroke-width="4" stroke-linejoin="round"/>
<rect x="262" y="124" width="96" height="26" rx="4" fill="#fff" stroke="#a8723e" stroke-width="3"/>${txt(310,143,'역',16,'#7a2836')}
${HORSE(120,250,1)}
${fr(120,170,.3,{ex:'joy',pose:'waveR'})}
<path d="M20 280H220" stroke="#a8723e" stroke-width="4"/>${[20,70,120,170,220].map(x=>`<path d="M${x} 272V288" stroke="#a8723e" stroke-width="4"/>`).join('')}
${bd(40,170,'馬','#7a4f28')}${bd(230,270,'尺','#a8723e')}`),

/* 新: 서 있는(立) 나무(木)를 도끼(斤)로 막 베어 낸 자리가 새로움 */
新:()=>svg(sky('#e3f4ff','#f9fdff')+hill(232)+`
<path d="M90 240V200H130V240Z" fill="#a8723e" stroke="#7a4f28" stroke-width="4"/><ellipse cx="110" cy="200" rx="20" ry="7" fill="#f2d8a8" stroke="#7a4f28" stroke-width="3"/>
${spark(110,180,10,'#ffd34d')}
<g transform="translate(250 230) rotate(-80)">${tree(0,0,.8)}</g>
${fr(190,262,.44,{ex:'joy',pose:'up',under:'<g transform="translate(100 40)"><rect x="-5" y="-60" width="10" height="80" rx="4" fill="#c9924f" stroke="#8a5a2c" stroke-width="3"/><path d="M-5 -60L-36 -50L-34 -30L-5 -38Z" fill="#9aa6b2" stroke="#5f6b76" stroke-width="3"/></g>'})}
${txt(110,140,'새 자리!',16,'#d9302c')}
${bd(60,200,'立','#7a4f28')}${bd(340,160,'木','#3f9a52')}${bd(240,130,'斤','#5f6b76')}`),

/* 魚: 뾰족한 머리(⺈), 비늘 몸통(田), 꼬리지느러미(灬) */
魚:()=>svg(`<rect width="400" height="300" fill="#bfe4ff"/><path d="M0 40q40 -10 80 0t80 0t80 0t80 0t80 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>
<g transform="translate(200 130)"><path d="M-120 0Q-60 -60 40 -40L90 -60L80 0L90 60L40 40Q-60 60 -120 0Z" fill="#ff9a5a" stroke="#c96a20" stroke-width="5" stroke-linejoin="round"/>
<path d="M-50 -40V40M0 -44V44M-90 0H40" stroke="#c96a20" stroke-width="4"/><circle cx="-90" cy="-12" r="8" fill="#fff"/><circle cx="-92" cy="-12" r="4" fill="#1d1d1f"/></g>
${[[120,240],[180,230],[240,240]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}
${fr(320,286,.36,{ex:'wow',pose:'up'})}
${bd(60,90,'⺈','#c96a20')}${bd(200,200,'田','#c96a20')}${bd(320,100,'灬','#c96a20')}`),

/* 目: 눈을 세로로 세워 그린 모양 */
目:()=>svg(`<rect width="400" height="300" fill="#eaf6ff"/>
<g transform="translate(200 140) rotate(90)"><path d="M-80 0Q0 -70 80 0Q0 70 -80 0Z" fill="#fff" stroke="#2f8fd6" stroke-width="7"/><circle r="30" fill="#2f8fd6"/><circle r="14" fill="#1d2b1f"/><circle cx="8" cy="-8" r="6" fill="#fff"/></g>
${fr(320,280,.42,{ex:'wow',pose:'waveL'})}${txt(320,180,'세워 봤어!',14,'#d9302c')}
${bd(110,140,'目','#2f8fd6')}`),

/* 空: 장인(工)이 구멍(穴)을 파서 속을 비우니 텅 빈 하늘 */
空:()=>svg(sky('#9fd2ff','#e8f6ff',180)+`${cloud(80,60,.6)}${cloud(320,50,.5)}
<rect y="176" width="400" height="124" fill="#a0764e"/>
<path d="M150 176Q150 270 200 270Q250 270 250 176Z" fill="#3b2a1e"/>
${fr(300,190,.42,{ex:'wow',pose:'up',under:'<g transform="translate(-6 110)"><rect x="-5" y="-60" width="10" height="70" rx="4" fill="#c9924f" stroke="#8a5a2c" stroke-width="3"/><path d="M-20 10H20L14 34H-14Z" fill="#9aa6b2" stroke="#5f6b76" stroke-width="3"/></g>'})}
${txt(200,120,'텅~',24,'#2f8fd6',900)}
${bd(110,230,'穴','#3b2a1e')}${bd(370,130,'工')}`),

/* 花: 풀(艹)이 자라 모습이 변해서(化) 피어난 꽃 */
花:()=>svg(sky('#fff1f4','#fffafc')+hill(236,'#a8dc8c','#93cf78')+`
<path d="M100 236V180" stroke="#3f9a52" stroke-width="6"/><path d="M100 196q-16-10-20-24q16 2 20 18zM100 196q16-10 20-24q-16 2-20 18z" fill="#6cc070"/>
<path d="M200 236V140" stroke="#3f9a52" stroke-width="7"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${200+Math.cos(i*1.256)*24}" cy="${120+Math.sin(i*1.256)*24}" rx="16" ry="12" transform="rotate(${i*72} ${200+Math.cos(i*1.256)*24} ${120+Math.sin(i*1.256)*24})" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/>`).join('')}<circle cx="200" cy="120" r="12" fill="#ffd34d"/>
<path d="M130 190q20 -20 40 -10" stroke="#9a8f80" stroke-width="3" fill="none" stroke-dasharray="5 5"/>
${fr(310,256,.4,{ex:'wow',pose:'waveL'})}
${bd(60,170,'艹','#3f9a52')}${bd(250,70,'化','#d64f80')}`),

/* 立: 땅(一) 위에 두 팔 벌리고 똑바로 선 사람 */
立:()=>svg(sky('#e3f4ff','#f9fdff')+`<rect y="236" width="400" height="64" fill="#a8dc8c"/><path d="M40 240H360" stroke="#6d4626" stroke-width="10" stroke-linecap="round"/>
${fr(200,240,.66,{ex:'joy',pose:'wide'})}
${txt(320,80,'차렷!',22,'#d9302c')}
${bd(350,240,'一','#6d4626')}${bd(80,120,'立')}`),

/* 会: 지붕(人) 아래 모여 이야기(云)를 나눔 */
会:()=>svg(sky('#fff1d6','#fffaf0')+`<rect y="240" width="400" height="60" fill="#e8d3ad"/>
<path d="M40 110L200 30L360 110" fill="none" stroke="#d9302c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
${fr(110,256,.4,{ex:'joy',pose:'waveR'})}${fr(200,250,.4,{ex:'joy',col:['#7cc8ff','#2f78b8']})}${fr(290,256,.4,{ex:'joy',col:['#ffb070','#c96a20'],pose:'waveL'})}
${bubble(140,150,'안녕!',14)}${bubble(260,150,'반가워!',14)}
${bd(340,80,'人','#d9302c')}${bd(200,110,'云')}`),

/* 社: 땅(土)의 신에게 제사(礻) 지내려 사람들이 모임, 회사 */
社:()=>svg(sky('#e3f4ff','#f9fdff')+hill(244)+`
<path d="M120 80H280M136 100H264" stroke="#d9302c" stroke-width="12" stroke-linecap="round"/><path d="M150 80V250M250 80V250" stroke="#d9302c" stroke-width="12"/>
<rect x="180" y="200" width="40" height="50" fill="#a0764e" stroke="#6d4626" stroke-width="4"/>${txt(200,232,'土',18,'#fff')}
${fr(100,262,.34,{ex:'joy',pose:'hold'})}${fr(300,262,.34,{ex:'joy',pose:'hold',col:['#7cc8ff','#2f78b8']})}
${bd(60,90,'礻','#d9302c')}${bd(250,210,'土','#6d4626')}`),

/* 少: 작은(小) 것을 한 획(丿) 더 덜어 내니 적음 */
少:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#e8cfa8"/>
<ellipse cx="160" cy="220" rx="70" ry="14" fill="#fff" stroke="#c9b48e" stroke-width="3"/>
${[[140,210],[160,212],[180,210]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#e8b46a" stroke="#a8723e" stroke-width="2"/>`).join('')}
<path d="M200 200L260 140" stroke="#a8723e" stroke-width="4" stroke-dasharray="6 6"/><circle cx="270" cy="130" r="8" fill="#e8b46a" stroke="#a8723e" stroke-width="2"/>
${fr(320,250,.42,{ex:'sad',pose:'down'})}${txt(320,160,'겨우 셋…',15,'#6b4a36')}
${bd(100,170,'小','#a8723e')}${bd(250,100,'丿','#a8723e')}`),

/* 手: 다섯 손가락을 쫙 편 손 */
手:()=>svg(sky('#e3f4ff','#f9fdff')+hill(250)+`
${fr(140,262,.5,{ex:'joy',pose:'waveR'})}
<g transform="translate(280 140)"><path d="M-40 60Q-46 10 -34 -6L-34 -60Q-32 -72 -22 -68L-18 -20L-12 -76Q-10 -88 0 -84L2 -22L10 -70Q12 -82 22 -78L20 -16L32 -54Q36 -64 44 -58L36 10Q40 50 20 64Z" fill="#ffd34d" stroke="#d49a00" stroke-width="4" stroke-linejoin="round"/></g>
${txt(280,250,'손!',18,'#d9302c')}
${bd(350,90,'手','#d49a00')}`),

/* 耳: 얼굴 옆에 붙은 귀 */
耳:()=>svg(`<rect width="400" height="300" fill="#fff4f6"/>
<g transform="translate(200 140)"><path d="M-50 -90Q50 -110 60 -20Q64 40 20 60Q0 70 4 100Q-20 110 -30 80Q-36 50 -10 30Q20 10 10 -30Q0 -60 -40 -50Z" fill="#ffd7c4" stroke="#c97a5a" stroke-width="6" stroke-linejoin="round"/><path d="M-10 -50Q30 -50 30 -10" stroke="#c97a5a" stroke-width="5" fill="none"/></g>
${fr(70,280,.34,{ex:'wow',pose:'waveR'})}
<path d="M300 110q14 14 0 30M314 100q24 24 0 50" stroke="#2f8fd6" stroke-width="4" fill="none"/>
${bd(340,220,'耳','#c97a5a')}`),

/* 分: 칼(刀)로 나눔(八) */
分:()=>svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="226" width="400" height="74" fill="#e8cfa8"/>
<ellipse cx="200" cy="214" rx="110" ry="18" fill="#fff" stroke="#c9b48e" stroke-width="4"/>
<path d="M110 210Q110 160 186 156V212Z" fill="#ffd34d" stroke="#d49a00" stroke-width="4"/><path d="M290 210Q290 160 214 156V212Z" fill="#ffd34d" stroke="#d49a00" stroke-width="4"/>
<g transform="translate(200 90) rotate(8)"><rect x="-6" y="-60" width="12" height="40" rx="4" fill="#8a5a2c"/><path d="M-8 -20H8L4 60L-8 50Z" fill="#c3ccd4" stroke="#5f6b76" stroke-width="3"/></g>
${fr(60,262,.32,{ex:'joy',pose:'waveR'})}${fr(340,262,.32,{ex:'joy',pose:'waveL',col:['#7cc8ff','#2f78b8']})}
${bd(130,130,'八','#d49a00')}${bd(250,60,'刀','#5f6b76')}`),
});
/* 샘플 6자(2026-12-11) */
Object.assign(SC,{
/* 休: 사람이 나무에 기대어 그늘에서 쉼 */
休:()=>svg(`<defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeaff"/><stop offset="1" stop-color="#f4fbff"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#s1)"/>${sun(62,58,24)}
<path d="M120 50q10-14 26-6q8-12 22-2q14 0 12 14q-30 4-60-6z" fill="#fff" opacity=".9"/>
<path d="M0 222Q200 196 400 216L400 300L0 300Z" fill="#a8dc8c"/><path d="M0 250Q200 236 400 252L400 300L0 300Z" fill="#93cf78"/>
<ellipse cx="262" cy="242" rx="128" ry="18" fill="#2e6b38" opacity=".2"/>
<path d="M286 240L290 120Q292 104 302 98L318 98Q328 104 328 120L334 240Z" fill="#a8723e" stroke="#7a4f28" stroke-width="5" stroke-linejoin="round"/>
<path d="M300 150q6 10 2 24M318 190q-6 10 0 22" stroke="#7a4f28" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<circle cx="250" cy="96" r="48" fill="#3f9a52"/><circle cx="310" cy="62" r="56" fill="#3f9a52"/><circle cx="366" cy="104" r="46" fill="#3f9a52"/><circle cx="318" cy="120" r="46" fill="#3f9a52"/>
<circle cx="244" cy="86" r="30" fill="#55b366"/><circle cx="300" cy="48" r="34" fill="#55b366"/><circle cx="360" cy="92" r="26" fill="#55b366"/>
${fr(250,246,.62,{ex:'zz',rot:14,arms:[[30,128,70],[172,128,-110]],over:'<path d="M58 40Q70 22 84 36" stroke="#2c8a45" stroke-width="0" fill="none"/>'})}
${zz(214,150)}
${bd(176,196,'亻')}${bd(352,166,'木')}`,'#eaf6ff'),

/* 聞: 문에 귀를 바짝 대고 안의 이야기를 들음 */
聞:()=>svg(`<rect width="400" height="300" fill="#f6efe4"/>
<path d="M0 252L400 252L400 300L0 300Z" fill="#d9c6a6"/><path d="M0 252L400 252" stroke="#b89d74" stroke-width="3"/>
<path d="M108 52L292 52L312 40L88 40Z" fill="#6b4a36"/><path d="M78 40L322 40L300 22L100 22Z" fill="#8a5d40" stroke="#5a3b2a" stroke-width="4" stroke-linejoin="round"/>
<rect x="112" y="52" width="16" height="200" fill="#b0453a" stroke="#7c2b24" stroke-width="4"/><rect x="272" y="52" width="16" height="200" fill="#b0453a" stroke="#7c2b24" stroke-width="4"/>
<rect x="128" y="66" width="70" height="186" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><rect x="204" y="66" width="68" height="186" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/>
<rect x="198" y="66" width="6" height="186" fill="#fff6c8"/>
${[0,1,2].map(r=>[0,1].map(c=>`<circle cx="${150+c*28}" cy="${100+r*55}" r="4" fill="#8a5a2c"/><circle cx="${226+c*26}" cy="${100+r*55}" r="4" fill="#8a5a2c"/>`).join('')).join('')}
<path d="M140 80h46M140 236h46M216 80h44M216 236h44" stroke="#a8713c" stroke-width="3"/>
<g font-family="'Noto Sans JP',sans-serif" font-weight="700"><path d="M222 104q-4-26 26-28q44-2 44 20q0 22-40 22l-12 12l2-12q-18-2-20-14z" fill="#fff" stroke="#c9b48e" stroke-width="2.5"/><text x="256" y="104" font-size="15" fill="#6b4a36" text-anchor="middle">ひそひそ…</text></g>
${fr(150,250,.62,{rot:12,ex:'wow',arms:[[34,140,40],[164,92,-150]]})}
<path d="M210 150q10 12 0 24M220 144q16 18 0 36" stroke="#2f8fd6" stroke-width="4" fill="none" stroke-linecap="round"/>
${bd(166,64,'門','#b0453a')}${bd(186,150,'耳')}`),

/* 鳴: 새가 입을 벌려 욺 */
鳴:()=>svg(`<defs><linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8f0ff"/><stop offset="1" stop-color="#f7fcff"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#s3)"/>
<path d="M0 246Q200 226 400 244L400 300L0 300Z" fill="#a8dc8c"/>
<path d="M400 96Q330 100 250 120Q220 128 196 122" stroke="#8a5a2c" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M330 100q-10-26 14-34q6 26-14 34zM290 112q14 22 36 14q-14-24-36-14zM372 92q-4-26 20-30q2 26-20 30z" fill="#55b366"/>
<g transform="translate(262 104)"><path d="M-36 6q-2-38 30-40q34 0 38 30q4 22-20 30q-34 8-48-20z" fill="#5aa9e6" stroke="#2f78b8" stroke-width="4"/><path d="M-30 4q14 22 40 10" fill="#cfe8fa" stroke="none"/><path d="M-8 -6q26 2 22 20" fill="none" stroke="#2f78b8" stroke-width="4" stroke-linecap="round"/>
<path d="M30 -18q24 -18 36 -10l-30 8z" fill="#ffb020" stroke="#d67f00" stroke-width="3" stroke-linejoin="round"/><path d="M30 -10q22 10 34 2l-32 -2z" fill="#ff9a00" stroke="#d67f00" stroke-width="3" stroke-linejoin="round"/>
<circle cx="14" cy="-16" r="5" fill="#1d2b1f"/><circle cx="16" cy="-18" r="1.8" fill="#fff"/><path d="M-14 24l-4 18M0 24l2 18" stroke="#d67f00" stroke-width="3.5" stroke-linecap="round"/><path d="M-36 4l-22 -6l8 16z" fill="#3d8fd0" stroke="#2f78b8" stroke-width="3" stroke-linejoin="round"/></g>
${note(332,64,30,'#2f8fd6')}${note(358,40,22,'#d9302c','♫')}${note(300,40,20,'#55b366')}
${fr(148,262,.66,{ex:'joy',arms:[[34,138,40],[186,100,-150]]})}
${note(70,140,22,'#58c46e','♪')}
${bd(310,140,'口','#d9302c')}${bd(212,64,'鳥')}`),

/* 男: 밭에서 힘을 써 일하는 사람 */
男:()=>svg(`<defs><linearGradient id="s4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c4"/><stop offset="1" stop-color="#fff8ea"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#s4)"/>${sun(340,52,22)}
<path d="M0 150Q200 136 400 150L400 300L0 300Z" fill="#a8dc8c"/>
<g><path d="M70 160L330 160L392 292L8 292Z" fill="#9b6a3e" stroke="#6d4626" stroke-width="5" stroke-linejoin="round"/>
<path d="M200 160L200 292M39 226L361 226" stroke="#7fc26a" stroke-width="9"/>
${[0,1,2,3].map(i=>`<path d="M${86+i*6} ${172+i*14}L${190} ${172+i*14}M${210} ${172+i*14}L${314-i*6} ${172+i*14}" stroke="#7a512c" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>`).join('')}
${[0,1,2].map(i=>`<path d="M${46+i*4} ${240+i*16}L${190} ${240+i*16}M${210} ${240+i*16}L${354-i*4} ${240+i*16}" stroke="#7a512c" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>`).join('')}</g>
${fr(200,262,.72,{ex:'joy',hat:true,arms:[[22,132,40,10,14],[190,108,-150,10,14]],under:'<g transform="translate(190 108) rotate(28)"><rect x="-5" y="-150" width="10" height="180" rx="5" fill="#c9924f" stroke="#8a5a2c" stroke-width="4"/><path d="M-5 -150L-50 -138L-48 -112L-5 -122Z" fill="#9aa6b2" stroke="#5f6b76" stroke-width="4" stroke-linejoin="round"/></g>'})}
<path d="M262 120q6 10 0 14q-6-4 0-14zM272 140q5 8 0 11q-5-3 0-11z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="1.5"/>
<text x="268" y="96" font-size="18" font-weight="800" fill="#d9302c" font-family="'Noto Sans KR',sans-serif">영차!</text>
${bd(64,206,'田','#8a5a2c')}${bd(300,190,'力','#d9302c')}`),

/* 好: 여자(엄마 개구리)가 아이(아기 카에룽)를 안음 */
好:()=>svg(`<rect width="400" height="300" fill="#fff1f4"/>
<circle cx="200" cy="170" r="128" fill="#ffe0e8"/>
<path d="M0 262Q200 248 400 262L400 300L0 300Z" fill="#ffd3de"/>
${heart(80,70,1.2)}${heart(318,60,1.5,'#ff8fab')}${heart(344,140,.9)}${heart(52,150,.8,'#ff8fab')}
${fr(200,270,.92,{ex:'joy',bow:true,under:tad(100,150,.62,'joy',-8),arms:[[56,140,-50,9,14],[146,144,60,9,14]]})}
${bd(110,92,'女','#d64f80')}${bd(276,226,'子')}`),

/* 明: 해와 달이 나란히 비추어 하루 종일 밝음 */
明:()=>svg(`<defs><linearGradient id="d" x1="0" y1="0" x2="1" y2="0"><stop offset=".42" stop-color="#bfe4ff"/><stop offset=".58" stop-color="#26346e"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#d)"/>
${sun(92,74,30)}
<path d="M318 42a34 34 0 1 0 22 60a28 28 0 1 1 -22 -60z" fill="#ffe680" stroke="#e6c24a" stroke-width="4"/>
${[[262,40],[362,150],[250,120],[384,60],[290,150]].map(p=>`<path transform="translate(${p[0]} ${p[1]}) scale(.5)" d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#fff6b0"/>`).join('')}
<path d="M0 214Q200 200 400 214L400 300L0 300Z" fill="#6fbf7c"/><path d="M200 207Q300 200 400 214L400 300L200 300Z" fill="#2f6b4a"/>
<ellipse cx="200" cy="262" rx="150" ry="26" fill="#7cc8ea"/><path d="M200 236Q300 240 350 262Q300 288 200 288Z" fill="#2f5e8a"/>
<ellipse cx="200" cy="262" rx="62" ry="14" fill="#5cb85c" stroke="#2c8a45" stroke-width="3"/><path d="M200 262L252 256" stroke="#2c8a45" stroke-width="3"/>
${fr(200,258,.6,{ex:'wow',arms:[[14,100,150],[186,100,-150]]})}
${bd(140,74,'日','#e68a00')}${bd(266,92,'月','#9a7d10')}`,'#fff'),
});
/* ---- N4~N1 공용 소품 (2026-12-13). 레벨별 scenes-n4.js 등에서 window.KSCH로 씀 ---- */
const gr=(y,c)=>`<rect y="${y}" width="400" height="${300-y}" fill="${c||'#e8d3ad'}"/>`;
const bx=(x,y,w,h,f,s,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?6:r}" fill="${f||'#fff'}" stroke="${s||'#8a5a2c'}" stroke-width="4"/>`;
const F=(x,y,s,ex,pose,o)=>fr(x,y,s,Object.assign({ex:ex||'base',pose:pose||'down'},o||{}));
const CB=['#7cc8ff','#2f78b8'],CP=['#ffb3c7','#d64f80'],CY=['#ffd34d','#b8862a'],CV=['#c9a6ff','#7a4fc0'],CO=['#ffb27a','#c96a2a'],CG=['#cfcfcf','#7a7a7a'],CR=['#ff8a7a','#c0453a'];
const ln=(d,c,w)=>`<path d="${d}" stroke="${c||'#6b4a36'}" stroke-width="${w||5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const pa=(d,f,s,w)=>`<path d="${d}" fill="${f}" stroke="${s||'none'}" stroke-width="${w||4}" stroke-linejoin="round"/>`;
const ci=(x,y,r,f,s,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s||'none'}" stroke-width="${w||4}"/>`;
const el=(x,y,rx,ry,f,s,w)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s||'none'}" stroke-width="${w||4}"/>`;
const tg=(x,y,s,r,inner)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})">${inner}</g>`;
/* 집: x=가운데, y=바닥 */
function house(x,y,s,c,r){return tg(x,y,s,0,`<rect x="-56" y="-80" width="112" height="80" fill="${c||'#fff4e0'}" stroke="#8a5a2c" stroke-width="4"/><path d="M-72 -78L0 -132L72 -78Z" fill="${r||'#e0604a'}" stroke="#a03a2a" stroke-width="4" stroke-linejoin="round"/><rect x="-16" y="-44" width="32" height="44" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><rect x="24" y="-64" width="22" height="20" fill="#bfe4ff" stroke="#8a5a2c" stroke-width="3"/>`)}
function mt(x,y,w,h,c,o){return `<path d="M${x-w/2} ${y}L${x} ${y-h}L${x+w/2} ${y}Z" fill="${c||'#8fbf7a'}" stroke="${o||'#5a8a4a'}" stroke-width="4" stroke-linejoin="round"/>`}
function water(y,c){let g=`<rect y="${y}" width="400" height="${300-y}" fill="${c||'#7cc8ff'}"/>`;for(let i=0;i<4;i++)g+=`<path d="M${20+i*100} ${y+20+(i%2)*18}q12 -8 24 0t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`;return g}
/* 조개(돈) */
function shell(x,y,s){return tg(x,y,s,0,`<path d="M0 -22Q26 -20 28 8Q20 22 0 22Q-20 22 -28 8Q-26 -20 0 -22Z" fill="#ffe7b8" stroke="#c98a00" stroke-width="4"/><path d="M0 -18V18M-12 -14Q-8 4 -14 16M12 -14Q8 4 14 16" stroke="#c98a00" stroke-width="2.5" fill="none"/>`)}
/* 화살: (x1,y1)→(x2,y2) */
function arrow(x1,y1,x2,y2,c){c=c||'#8a5a2c';const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`+tg(x2,y2,1,a,`<path d="M4 0L-14 -9L-10 0L-14 9Z" fill="${c}"/>`)+tg(x1,y1,1,a,`<path d="M0 0L-10 -8M0 0L-10 8M8 0L-2 -8M8 0L-2 8" stroke="#e0604a" stroke-width="3"/>`)}
function knife(x,y,s,r){return tg(x,y,s,r,`<path d="M0 0L60 -6Q74 0 60 8L0 8Z" fill="#dfe6ee" stroke="#7a8796" stroke-width="3.5" stroke-linejoin="round"/><rect x="-30" y="-4" width="32" height="14" rx="5" fill="#8a5a2c"/>`)}
/* 사람 손(사람 피부) */
function hand(x,y,s,r){return tg(x,y,s,r,`<path d="M-14 -10Q-16 -36 -8 -36Q-2 -36 -2 -14L-2 -40Q2 -48 8 -40L8 -14L10 -36Q16 -42 20 -34L18 -6Q30 -18 34 -10Q22 14 8 22Q-12 26 -18 10Z" fill="#f2c49a" stroke="#c99a6a" stroke-width="3.5" stroke-linejoin="round"/>`)}
function grain(x,y,s){return tg(x,y,s,0,`<path d="M0 0V-70Q10 -90 26 -96" stroke="#b8862a" stroke-width="5" fill="none" stroke-linecap="round"/>`+[0,1,2,3].map(i=>`<ellipse cx="${8+i*5}" cy="${-74-i*6}" rx="5" ry="9" transform="rotate(50 ${8+i*5} ${-74-i*6})" fill="#ffd34d" stroke="#b8862a" stroke-width="2.5"/>`).join('')+`<path d="M0 -30Q-20 -44 -26 -36M0 -44Q20 -58 26 -50" stroke="#7cb04a" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
function field(x,y,w,h){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a6d77a" stroke="#6b4a36" stroke-width="5"/><path d="M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}" stroke="#6b4a36" stroke-width="5"/>`}
function book(x,y,s,c){return tg(x,y,s,0,`<path d="M0 -26Q-24 -34 -48 -26V22Q-24 14 0 22Q24 14 48 22V-26Q24 -34 0 -26Z" fill="#fff" stroke="${c||'#2f78b8'}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -26V22" stroke="${c||'#2f78b8'}" stroke-width="3"/><path d="M-38 -12h28M-38 0h28M10 -12h28M10 0h28" stroke="#bbb" stroke-width="3"/>`)}
function bowl(x,y,s,c){return tg(x,y,s,0,`<path d="M-40 -10H40Q38 24 0 26Q-38 24 -40 -10Z" fill="${c||'#fff'}" stroke="#8a5a2c" stroke-width="4" stroke-linejoin="round"/><rect x="-14" y="24" width="28" height="7" rx="3" fill="#c98b4f"/>`)}
function stone(x,y,s,c){return tg(x,y,s,0,`<path d="M-30 10Q-34 -12 -14 -20Q6 -30 24 -16Q38 -4 30 12Z" fill="${c||'#b9b4ab'}" stroke="#6f6a62" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -8q8 -6 16 -2" stroke="#e5e1da" stroke-width="3" fill="none"/>`)}
function spool(x,y,s,c){return tg(x,y,s,0,`<rect x="-20" y="-30" width="40" height="8" rx="3" fill="#c98b4f"/><rect x="-20" y="22" width="40" height="8" rx="3" fill="#c98b4f"/><rect x="-14" y="-22" width="28" height="44" fill="${c||'#ff8fb0'}"/><path d="M-14 -14H14M-14 -4H14M-14 6H14M-14 16H14" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M14 10Q40 20 30 40" stroke="${c||'#ff8fb0'}" stroke-width="3" fill="none"/>`)}
function bird(x,y,s,c,flip){return tg(x,y,s,0,`<g transform="scale(${flip?-1:1} 1)"><ellipse rx="26" ry="18" fill="${c||'#7cc8ff'}" stroke="#2f78b8" stroke-width="4"/><circle cx="20" cy="-14" r="13" fill="${c||'#7cc8ff'}" stroke="#2f78b8" stroke-width="4"/><circle cx="24" cy="-16" r="3" fill="#1d1d1f"/><path d="M32 -14l12 4l-12 4Z" fill="#f08a20"/><path d="M-6 -6Q-24 -30 -34 -8Z" fill="#fff" stroke="#2f78b8" stroke-width="3"/></g>`)}
function fish(x,y,s,c){return tg(x,y,s,0,`<path d="M-30 0Q0 -26 28 0Q0 26 -30 0Z" fill="${c||'#ff9a5a'}" stroke="#c0622e" stroke-width="4"/><path d="M-28 0L-46 -14V14Z" fill="${c||'#ff9a5a'}" stroke="#c0622e" stroke-width="4" stroke-linejoin="round"/><circle cx="14" cy="-4" r="3.5" fill="#1d1d1f"/>`)}
/* 네발 짐승: kind 'dog'|'cow'|'pig'|'horse'|'sheep' */
function beast(x,y,s,kind,flip){const C={dog:['#e8b878','#a8723e'],cow:['#fff','#555'],pig:['#ffb6c8','#d6708e'],horse:['#c98b4f','#7a4f28'],sheep:['#fff','#999']}[kind]||['#e8b878','#a8723e'];
 let b=`<ellipse cx="0" cy="-34" rx="44" ry="24" fill="${C[0]}" stroke="${C[1]}" stroke-width="4"/>`+[-30,-14,14,30].map(i=>`<rect x="${i-5}" y="-18" width="10" height="20" rx="4" fill="${C[0]}" stroke="${C[1]}" stroke-width="3.5"/>`).join('');
 b+=`<circle cx="44" cy="-52" r="20" fill="${C[0]}" stroke="${C[1]}" stroke-width="4"/><circle cx="50" cy="-56" r="3.2" fill="#1d1d1f"/>`;
 if(kind==='cow')b+=`<path d="M30 -70l-6 -12M56 -70l6 -12" stroke="#b8862a" stroke-width="5" stroke-linecap="round"/><ellipse cx="-10" cy="-38" rx="12" ry="9" fill="#555"/><ellipse cx="58" cy="-44" rx="9" ry="6" fill="#ffc0cc"/>`;
 if(kind==='pig')b+=`<ellipse cx="62" cy="-50" rx="8" ry="7" fill="#ff9ab4" stroke="#d6708e" stroke-width="3"/><path d="M36 -70l-4 -10l10 4Z" fill="#ffb6c8" stroke="#d6708e" stroke-width="3"/><path d="M-44 -38q-12 -4 -8 -12" stroke="#d6708e" stroke-width="3" fill="none"/>`;
 if(kind==='dog')b+=`<ellipse cx="34" cy="-56" rx="7" ry="14" fill="#a8723e" transform="rotate(20 34 -56)"/><circle cx="64" cy="-50" r="4" fill="#1d1d1f"/><path d="M-44 -40q-14 -10 -10 -22" stroke="${C[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(kind==='horse')b+=`<path d="M30 -70Q20 -50 26 -34" stroke="#3a2614" stroke-width="7" fill="none"/><path d="M-44 -36q-16 6 -12 26" stroke="#3a2614" stroke-width="6" fill="none"/>`;
 if(kind==='sheep')b+=[-24,0,24].map(i=>`<circle cx="${i}" cy="-50" r="12" fill="#fff" stroke="#bbb" stroke-width="3"/>`).join('')+`<path d="M36 -64q-8 10 2 14M52 -64q8 10 -2 14" stroke="#b8862a" stroke-width="4" fill="none"/>`;
 return tg(x,y,s,0,`<g transform="scale(${flip?-1:1} 1)">${b}</g>`)}
function car(x,y,s,c){return tg(x,y,s,0,`<path d="M-60 -10V-34Q-58 -42 -46 -44L-30 -66H30L46 -44Q60 -42 62 -32V-10Z" fill="${c||'#ff6b5a'}" stroke="#a83a2e" stroke-width="4" stroke-linejoin="round"/><path d="M-24 -60H-4V-44H-38ZM4 -60H24L38 -44H4Z" fill="#bfe4ff"/>${ci(-34,-8,13,'#333','#111')}${ci(34,-8,13,'#333','#111')}`)}
function money(x,y,s){return tg(x,y,s,0,`<path d="M-22 -10Q-30 -34 -8 -36L8 -36Q30 -34 22 -10Q34 20 0 22Q-34 20 -22 -10Z" fill="#f2d28a" stroke="#b8862a" stroke-width="4"/><path d="M-12 -34Q0 -26 12 -34" stroke="#b8862a" stroke-width="4" fill="none"/>${txt(0,10,'₩',20,'#8a5a2c',900)}`)}
function heartB(x,y,s){return heart(x-14*s,y-12*s,s*1.2,'#ff6f91')}
function clock(x,y,r){return ci(x,y,r,'#fff','#555',4)+`<path d="M${x} ${y}V${y-r*.6}M${x} ${y}L${x+r*.45} ${y+r*.15}" stroke="#333" stroke-width="4" stroke-linecap="round"/>`}
function road(y){return `<rect y="${y}" width="400" height="${300-y}" fill="#b8b8b8"/><path d="M0 ${y+(300-y)/2}H400" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/>`}
function door(x,y,s,c){return tg(x,y,s,0,`<rect x="-30" y="-100" width="60" height="100" rx="4" fill="${c||'#c98b4f'}" stroke="#8a5a2c" stroke-width="4"/><circle cx="18" cy="-48" r="4" fill="#ffd34d"/>`)}
function gate(x,y,s){return tg(x,y,s,0,`<rect x="-70" y="-120" width="22" height="120" fill="#e0604a" stroke="#a03a2a" stroke-width="4"/><rect x="48" y="-120" width="22" height="120" fill="#e0604a" stroke="#a03a2a" stroke-width="4"/><path d="M-88 -120H88L80 -138H-80Z" fill="#e0604a" stroke="#a03a2a" stroke-width="4" stroke-linejoin="round"/><rect x="-60" y="-104" width="120" height="12" fill="#e0604a" stroke="#a03a2a" stroke-width="3"/>`)}
function flag(x,y,s,c){return tg(x,y,s,0,`<path d="M0 0V-80" stroke="#6b4a36" stroke-width="5"/><path d="M0 -80L44 -68L0 -54Z" fill="${c||'#e0604a'}" stroke="#a03a2a" stroke-width="3" stroke-linejoin="round"/>`)}
function sword(x,y,s,r){return tg(x,y,s,r,`<path d="M-4 0V-90L0 -100L4 -90V0Z" fill="#dfe6ee" stroke="#7a8796" stroke-width="3"/><rect x="-16" y="0" width="32" height="7" rx="3" fill="#b8862a"/><rect x="-4" y="7" width="8" height="22" rx="3" fill="#8a5a2c"/>`)}
function bed(x,y,s){return tg(x,y,s,0,`<rect x="-70" y="-30" width="140" height="22" rx="6" fill="#bfe4ff" stroke="#2f78b8" stroke-width="4"/><rect x="-78" y="-56" width="12" height="56" rx="4" fill="#c98b4f"/><rect x="66" y="-40" width="12" height="40" rx="4" fill="#c98b4f"/><ellipse cx="-50" cy="-36" rx="16" ry="8" fill="#fff" stroke="#aaa" stroke-width="3"/>`)}
function pot(x,y,s,c){return tg(x,y,s,0,`<path d="M-36 -40H36L30 0Q0 12 -30 0Z" fill="${c||'#6b6b6b'}" stroke="#333" stroke-width="4" stroke-linejoin="round"/><rect x="-42" y="-48" width="84" height="10" rx="4" fill="${c||'#6b6b6b'}" stroke="#333" stroke-width="4"/>`)}
function bag(x,y,s,c){return tg(x,y,s,0,`<rect x="-30" y="-40" width="60" height="44" rx="8" fill="${c||'#c98b4f'}" stroke="#8a5a2c" stroke-width="4"/><path d="M-14 -40Q-14 -56 0 -56Q14 -56 14 -40" stroke="#8a5a2c" stroke-width="4" fill="none"/>`)}
function rain(x,y,w){let g='';for(let i=0;i<6;i++)g+=drop(x+((i*37)%w),y+((i*23)%40),.7);return g}
function eye(x,y,s){return tg(x,y,s,0,`<path d="M-30 0Q0 -24 30 0Q0 24 -30 0Z" fill="#fff" stroke="#333" stroke-width="4"/>${ci(0,0,10,'#5a3b2a')}${ci(3,-3,3,'#fff')}`)}
function ear(x,y,s){return tg(x,y,s,0,`<path d="M-10 -30Q20 -40 22 -4Q22 18 4 28Q-6 32 -8 22Q6 10 0 0Q-12 -6 -10 -30Z" fill="#f2c49a" stroke="#c99a6a" stroke-width="4"/>`)}
function heartRed(x,y,s){return heart(x,y,s,'#ff4d6d')}
function star5(x,y,r,c){return star(x,y,r,c)}
function letter(x,y,s){return tg(x,y,s,0,`<rect x="-30" y="-20" width="60" height="40" rx="4" fill="#fff" stroke="#c9b48e" stroke-width="4"/><path d="M-30 -20L0 4L30 -20" stroke="#c9b48e" stroke-width="4" fill="none"/>`)}
function tv(x,y,s,inner){return tg(x,y,s,0,`<rect x="-60" y="-80" width="120" height="80" rx="8" fill="#333"/><rect x="-52" y="-72" width="104" height="64" rx="4" fill="#bfe4ff"/>${inner||''}`)}
function sign(x,y,t,c){const w=t.length*17+24;return `<path d="M${x} ${y}V${y-50}" stroke="#8a5a2c" stroke-width="6"/><rect x="${x-w/2}" y="${y-86}" width="${w}" height="38" rx="6" fill="#fff4e0" stroke="#8a5a2c" stroke-width="4"/>`+txt(x,y-60,t,17,'#6b4a36')}
/* 공용 소품 2 (N4에서 옮김) */
const GLS='<g fill="none" stroke="#333" stroke-width="4"><circle cx="64" cy="82" r="22"/><circle cx="136" cy="82" r="22"/><path d="M86 80H114"/></g>';
const OHAT='<rect x="68" y="24" width="64" height="30" rx="6" fill="#333"/><rect x="48" y="48" width="104" height="9" rx="4" fill="#333"/>';
const CROWN='<path d="M74 52L80 24L92 40L100 18L108 40L120 24L126 52Z" fill="#ffc83d" stroke="#c98a00" stroke-width="3.5" stroke-linejoin="round"/>';
const SAW='<path d="M0 0H90L90 -26L0 -10Z" fill="#dfe6ee" stroke="#7a8796" stroke-width="3"/><path d="M0 0l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6" stroke="#7a8796" stroke-width="2" fill="none"/><rect x="-26" y="-14" width="28" height="18" rx="6" fill="#8a5a2c"/>';
const axe=(x,y,s,r)=>tg(x,y,s,r,'<rect x="-4" y="-60" width="8" height="70" rx="3" fill="#8a5a2c"/><path d="M-4 -60H-32Q-40 -44 -32 -30H-4Z" fill="#dfe6ee" stroke="#7a8796" stroke-width="3" stroke-linejoin="round"/>');
const HELM='<path d="M52 62Q100 4 148 62Z" fill="#7a8a4a" stroke="#4a5a2a" stroke-width="4"/>';
const BAND='<path d="M40 56Q100 40 160 56" stroke="#e5383b" stroke-width="10" fill="none"/>';
const snake=(d)=>ln(d,'#8fbf3a',16)+ln(d,'#c8e86a',6);
const bell=(x,y)=>pa(`M${x-12} ${y+16}Q${x-12} ${y-6} ${x} ${y-8}Q${x+12} ${y-6} ${x+12} ${y+16}Z`,'#ffd34d','#b8862a',3)+ci(x,y+18,3,'#b8862a');
const SCARF='<path d="M46 118Q100 140 154 118L156 132Q100 156 44 132Z" fill="#e5383b"/><path d="M130 130L140 170L124 170Z" fill="#e5383b"/>';
const snow=(n)=>{let g='';for(let i=0;i<n;i++)g+=ci((i*73)%400,(i*47)%220+10,4+(i%3),'#fff','#cfe3f5',1.5);return g};
const bamboo=(x,y,h)=>`<rect x="${x-8}" y="${y-h}" width="16" height="${h}" fill="#7cc06a" stroke="#3f8a3a" stroke-width="3"/>`+[1,2,3].map(i=>`<path d="M${x-8} ${y-h*i/4}h16" stroke="#3f8a3a" stroke-width="3"/>`).join('');
const temple=(x,y,s)=>tg(x,y,s,0,'<path d="M-90 -100L0 -140L90 -100Z" fill="#6a4a3a" stroke="#3a2a1a" stroke-width="4" stroke-linejoin="round"/><path d="M-70 -100Q0 -90 70 -100" stroke="#3a2a1a" stroke-width="4" fill="none"/><rect x="-66" y="-100" width="132" height="100" fill="#e0604a" stroke="#a03a2a" stroke-width="4"/><rect x="-20" y="-60" width="40" height="60" fill="#8a3a2a"/>');
const STETH='<path d="M70 120Q70 150 100 150Q130 150 130 120" stroke="#555" stroke-width="5" fill="none"/><circle cx="100" cy="158" r="8" fill="#aaa" stroke="#555" stroke-width="3"/>';
const GOWN='<path d="M44 112Q100 128 156 112L162 170Q100 184 38 170Z" fill="#fff" stroke="#bbb" stroke-width="3"/>';
const maple=(x,y,s,c)=>tg(x,y,s,0,`<path d="M0 -20L6 -8L18 -12L12 0L22 8L8 8L6 20L0 12L-6 20L-8 8L-22 8L-12 0L-18 -12L-6 -8Z" fill="${c||'#e5383b'}"/>`);
const WOOL='<path d="M40 118Q100 100 160 118L166 172Q100 186 34 172Z" fill="#fff" stroke="#ccc" stroke-width="3"/><circle cx="60" cy="130" r="8" fill="#eee"/><circle cx="100" cy="150" r="9" fill="#eee"/><circle cx="140" cy="132" r="8" fill="#eee"/>';
const lamp=(x,y,s)=>tg(x,y,s,0,'<rect x="-30" y="-10" width="60" height="10" rx="4" fill="#b8862a"/><rect x="-6" y="-60" width="12" height="50" fill="#d8a84a"/><rect x="-24" y="-66" width="48" height="10" rx="4" fill="#b8862a"/><path d="M0 -70Q-12 -86 0 -104Q12 -86 0 -70Z" fill="#ff8a2e"/>');
const bean=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="22" ry="16" fill="#c9a060" stroke="#8a6a2a" stroke-width="3"/>');
const bug=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="14" ry="10" fill="#5a4a3a"/><ellipse cx="-6" cy="-8" rx="10" ry="6" fill="#cfe3f5" opacity=".8"/><ellipse cx="6" cy="-8" rx="10" ry="6" fill="#cfe3f5" opacity=".8"/>');
window.KSCH={GLS,OHAT,CROWN,SAW,axe,HELM,BAND,snake,bell,SCARF,snow,bamboo,temple,STETH,GOWN,maple,WOOL,lamp,bean,bug,svg,fr,F,bd,sun,heart,note,zz,sky,hill,plank,tree,cloud,drop,coin,coinF,flame,star,spark,moon,bolt,sprout,txt,bubble,tad,MUST,APRON,POSE,gr,bx,CB,CP,CY,CV,CO,CG,CR,ln,pa,ci,el,tg,house,mt,water,shell,arrow,knife,hand,grain,field,book,bowl,stone,spool,bird,fish,beast,car,money,clock,road,door,gate,flag,sword,bed,pot,bag,rain,eye,ear,letter,tv,sign};
window.KSC=SC;
})();
