/* 새 연상 영상 엔진(카에룽 장면 → 획으로 굳는 글자) — 2026-12-22
   장면 데이터는 takes-n1.js 등에서 window.KTAKE[한자]=h=>({...})로 등록. 그림 도우미는 scenes.js의 window.KSCH.
   장면 = {bg, parts:[{s:[획 번호],m:재질,w:굵기,at:[배지 x,y]}], mid, front, T:부품 확인 시작(초), run(t), fade:[그림과 함께 사라질 이름]}
   좌표: viewBox 0 0 400 300, 글자는 translate(58 18) scale(2.6). 이름은 g(name,...)로 만들고 class tk-name으로 찾음. */
(function(){
const K='translate(58 18) scale(2.6)';
const MAT={wood:['#8a5a2c','#d9a066'],leaf:['#3f8a3a','#8ccb6c'],vine:['#5d6b2c','#a9bd5a'],water:['#2f78b8','#8fd0ff'],stone:['#6f6a62','#c4beb4'],red:['#8f1d1a','#ee5a4c'],
 gold:['#a87400','#ffd34d'],skin:['#c99a6a','#f7d0aa'],frog:['#2f7d3b','#7fd069'],wool:['#8d8d8d','#ffffff'],ink:['#1f5f96','#6fb6ea'],violet:['#6a45ad','#c3a2f5'],brown:['#5e3a1c','#b07a48'],iron:['#5d6976','#c9d3de'],pink:['#c04a78','#ffb0cb'],orange:['#b3581a','#ffab66']};
const FONT="font-family=\"'Noto Sans KR',sans-serif\" font-weight=\"800\" text-anchor=\"middle\"";
let AC=null,runs=[],tms=[];
function stop(){runs.forEach(a=>{try{a.cancel()}catch(e){}});runs=[];tms.forEach(clearTimeout);tms=[]}
function tone(t,a,b,d,ty,v){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=ty||'sine';o.frequency.setValueAtTime(a,s);o.frequency.exponentialRampToValueAtTime(b,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.12,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d+.05)}
function noise(d,f,v){if(!AC)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain(),t0=AC.currentTime;s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+d*.3);g.gain.linearRampToValueAtTime(0,t0+d);s.connect(q).connect(g).connect(AC.destination);s.start(t0)}
const SND={pop:()=>tone(0,500,900,.14,'triangle'),hop:()=>tone(0,300,600,.16,'sine',.1),thud:()=>tone(0,180,80,.18,'triangle',.22),ding:()=>{tone(0,880,880,.4);tone(.12,1320,1320,.5,'sine',.1)},grow:()=>tone(0,200,720,.9,'sine',.09),wind:()=>noise(.8,800,.12),splash:()=>noise(.5,2200,.14),alert:()=>{tone(0,900,900,.1,'square',.05);tone(.14,900,900,.14,'square',.05)},sad:()=>tone(0,500,260,.4,'sine',.1),tick:()=>tone(0,1200,1500,.1,'sine',.07)};

/* ---- 장면을 그리는 도우미 ---- */
const g=(n,inner,o)=>`<g class="tk-${n}" ${o&&o.off?'opacity="0"':''} style="transform-box:${o&&o.org&&o.view?'view-box':'fill-box'};transform-origin:${o&&o.org||'50% 50%'}">${inner}</g>`;
const frog=(n,x,y,s,v)=>`<g class="tk-${n}" style="transform-box:fill-box;transform-origin:50% 60%">${v.map((f,i)=>`<g class="tk-${n}_${i}"${i?' opacity="0"':''}>${window.KSCH.F(x,y,s,f[0],f[1],f[2])}</g>`).join('')}</g>`;
const bub=(n,x,y,t,c)=>{const w=t.length*15+26,L=Math.max(6,Math.min(394-w,x-w/2));return g(n,`<rect x="${L}" y="${y-32}" width="${w}" height="32" rx="16" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><path d="M${x-6} ${y-1}l6 11 6-11" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><text x="${L+w/2}" y="${y-10}" font-size="16" fill="${c||'#4a3426'}" ${FONT}>${t}</text>`,{off:1,org:'50% 100%'})};
const text=(x,y,t,sz,c)=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" ${FONT}>${t}</text>`;
const pt=(x,y)=>[58+2.6*x,18+2.6*y];

function play(st,cp,c,ac){
 stop();AC=ac||null;
 const H=window.KSCH,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const P=(d,w,col,x)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" ${x||''}/>`;
 const strokes=(ids,m,w)=>{const M=MAT[m]||MAT.wood;return `<g transform="${K}">${ids.map(i=>P(c.kvg[i],w,M[0],`class="tk-s${i}"`)).join('')}${ids.map(i=>P(c.kvg[i],w*.62,M[1],`class="tk-s${i}"`)).join('')}</g>`};
 const D=window.KTAKE[c.k]({H,g,frog,bub,text,pt,strokes,MAT,c});
 const snd=c.hun.trim().split(/\s+/),end=snd.slice(0,-1).join(' ')+', '+snd[snd.length-1]+'!',bw=end.length*14+30;
 st.setAttribute('viewBox','0 0 400 300');
 st.innerHTML=`<rect width="400" height="300" fill="#fbf8f3"/>${g('bg',D.bg||'')}${g('mid',D.mid||'')}`+
  D.parts.map((p,i)=>p.m?g('p'+i,strokes(p.s,p.m,p.w||7),{org:p.org}):'').join('')+(D.front||'')+
  g('fin',H.F(342,290,.34,'joy','waveR'),{off:1})+
  g('say',`<rect x="${392-bw}" y="180" width="${bw}" height="32" rx="16" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><path d="M336 211l6 11 6-11" fill="#fff" stroke="#c49a72" stroke-width="2.5"/>${text(392-bw/2,202,end,15,'#d9302c')}`,{off:1,org:'70% 100%'})+
  g('ink',`<g transform="${K}">${c.kvg.map((d,i)=>P(d,c.kvg.length>12?2.7:3.2,'#d9302c',`class="tk-ik" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"`)).join('')}</g>`,{org:'0 0',view:1})+
  g('lab',D.parts.map((p,i)=>H.bd(p.at[0],p.at[1],[...c.parts[i][0]][0],i%2?'#d9302c':'#2f8fd6')).join(''),{off:1});
 const $=n=>st.querySelector('.tk-'+n),$$=n=>[...st.querySelectorAll('.tk-'+n)];
 const at=(t,f)=>{if(!reduce)tms.push(setTimeout(f,t*1000))};
 const A=(e,fr,t,d,ea)=>{if(typeof e==='string')e=$(e);if(!e)return;const a=e.animate(fr,{delay:t*1000,duration:d*1000,easing:ea||'ease-in-out',fill:'forwards'});runs.push(a);return a};
 const s=(n,t)=>at(t,SND[n]);
 const cap=(t,h)=>at(t,()=>{cp.innerHTML=h});
 const show=(n,t,d)=>A(n,[{opacity:0},{opacity:1}],t,d||.2),hide=(n,t,d)=>A(n,[{opacity:1},{opacity:0}],t,d||.2);
 const pop=(n,t)=>A(n,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.15)',offset:.6},{opacity:1,transform:'scale(1)'}],t,.35,'ease-out');
 const say=(n,t,d)=>A(n,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)',offset:.12},{opacity:1,transform:'scale(1)',offset:.9},{opacity:0,transform:'scale(.9)'}],t,d);
 /* 이동: [[x,y],...]를 차례로(처음 자리 기준 상대값) */
 const mv=(n,ps,t,d,ea)=>{const e=$(n);if(e&&!e.style.transform)e.style.transform=`translate(${ps[0][0]}px,${ps[0][1]}px) rotate(${ps[0][2]||0}deg)`;return A(n,ps.map(p=>({transform:`translate(${p[0]}px,${p[1]}px) rotate(${p[2]||0}deg)`})),t,d,ea)};
 const walk=(n,x0,x1,t,d,y)=>{const k=Math.max(2,Math.round(d/.22)),ps=[];for(let i=0;i<=k;i++)ps.push([x0+(x1-x0)*i/k,(y||0)-(i%2&&i<k?10:0)]);mv(n,ps,t,d,'linear');for(let i=0;i<k;i+=2)s('hop',t+i*d/k)};
 const hop=(n,t,h,x,y)=>mv(n,[[x||0,y||0],[x||0,(y||0)-(h||18)],[x||0,y||0]],t,.4,'ease-out');
 const sw=(n,i,t)=>{let k=0,e;while(e=$(n+'_'+k)){A(e,[{opacity:k===i?1:0},{opacity:k===i?1:0}],t,.01);k++}};
 const wob=(n,t,r,d)=>A(n,[0,1,-.8,.5,0].map(k=>({transform:`rotate(${k*(r||8)}deg)`})),t,d||.6);
 /* 획 그리기: 부품 i(또는 획 번호 목록)를 t부터 d초 동안 차례로 */
 const grow=(i,t,d,rev)=>{const ids=Array.isArray(i)?i:D.parts[i].s,k=ids.length,one=d/(k*.6+.4);ids.forEach((q,j)=>$$('s'+q).forEach(e=>A(e,[{opacity:1,strokeDashoffset:rev?-1:1},{opacity:1,strokeDashoffset:0}],t+j*one*.6,one,'ease-out')))};
 /* 소품 n이 부품 i의 획으로 바뀜 / 숨은 소품을 켜고 이동 */
 const turn=(n,i,t,d)=>{hide(n,t,.45);grow(i,t-.05,d||1);s('pop',t)};
 const fly=(n,ps,t,d,ea)=>{show(n,t,.05);mv(n,ps,t,d,ea)};
 const full=(i,t)=>{const ids=Array.isArray(i)?i:D.parts[i].s;ids.forEach(q=>$$('s'+q).forEach(e=>A(e,[{opacity:1,strokeDashoffset:0},{opacity:1,strokeDashoffset:0}],t,.01)))};
 D.parts.forEach(p=>p.m&&p.s.forEach(q=>$$('s'+q).forEach(e=>{e.style.strokeDasharray='1 1';e.style.strokeDashoffset=1;e.style.opacity=0})));
 const T=D.T,n=c.kvg.length,step=Math.min(.37,2.6/n),B=T+1.8+n*step+.15,fin=B+2.4;
 const story=c.story+' <em>'+c.hun+'('+c.k+')</em>';
 if(reduce){st.querySelectorAll('.tk-ik').forEach(p=>{p.setAttribute('opacity',1);p.setAttribute('stroke','#222');p.setAttribute('stroke-dashoffset',0)});['bg','mid','p0','p1','p2','p3','p4',...(D.fade||[])].forEach(k=>$(k)&&($(k).style.opacity=0));cp.innerHTML=story;return 0}
 cp.innerHTML='';
 D.run({A,at,s,cap,show,hide,pop,say,mv,walk,hop,sw,wob,grow,full,turn,fly,$,$$,T});
 /* 부품 확인 → 획순대로 덧그리기 → 검은 글자 */
 const F0=['mid',...D.parts.map((p,i)=>'p'+i),...(D.fade||[])].filter($);
 cap(T,c.parts.map((p,i)=>`<${i%2?'em':'i'}>${p[1]}(${p[0]})</${i%2?'em':'i'}>`).join(' + '));
 pop('lab',T);s('tick',T);hide('lab',T+1.5);
 A('bg',[{opacity:1},{opacity:.35}],T+1.5,.5);F0.forEach(k=>A(k,[{opacity:1},{opacity:.28}],T+1.5,.5));(D.gone||[]).forEach(k=>$(k)&&hide(k,T+1.5,.3));
 cap(T+1.6,'그림을 그대로 글자로 옮기면');
 $$('ik').forEach((p,i)=>{const t=T+1.8+i*step;A(p,[{opacity:1,strokeDashoffset:1},{opacity:1,strokeDashoffset:0}],t,step*.95,'ease-out');at(t,()=>tone(0,480+i*30,520+i*30,.14,'sine',.07));
  A(p,[{opacity:1,stroke:'#d9302c'},{opacity:1,stroke:'#222',strokeWidth:n>12?3.7:4.6}],B,.4)});
 F0.forEach(k=>A(k,[{opacity:.28},{opacity:0}],B,.4));A('bg',[{opacity:.35},{opacity:0}],B,.4);
 /* 글자는 왼쪽으로 조금 작아지고 카에룽이 훈음을 말함 */
 A('ink',[{transform:'translate(0,0) scale(1)'},{transform:'translate(-20px,22px) scale(.84)'}],B+.3,.45);
 s('ding',B);A('fin',[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'translateY(-14px)',offset:.6},{opacity:1,transform:'translateY(0)'}],B+.1,.5,'ease-out');pop('say',B+.75);cap(B+.2,story);
 return fin}
window.KTAKEP={play,stop,has:k=>!!(window.KSCH&&window.KTAKE&&window.KTAKE[k])};
const css=document.createElement('style');css.textContent='.acap.tkc{min-height:3.2em;word-break:keep-all}.acap.tkc em{font-style:normal;color:#d9302c}.acap.tkc i{font-style:normal;color:#2f78b8}';document.head.appendChild(css);
})();
