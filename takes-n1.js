/* 새 연상 영상 장면 N1 — 엔진·도우미 설명은 takes.js */
window.KTAKE=window.KTAKE||{};
/* N1 Part 1 (企藤沢援施井鮮監審訴) — 2026-12-22 */
Object.assign(window.KTAKE,{
企:({H,g,frog,strokes,text})=>{
 const SC='<g transform="rotate(38 136 84)"><path d="M134 74L182 58L190 84L140 94Z" fill="#c98b4f" stroke="#6b4a36" stroke-width="5" stroke-linejoin="round"/><path d="M180 52L216 40L226 78L190 90Z" fill="#ffc83d" stroke="#6b4a36" stroke-width="5" stroke-linejoin="round"/></g>';
 const nd=(i,x,t,c)=>g('n'+i,`<circle cx="${x}" cy="36" r="9" fill="${c}"/>`+text(x,41,i,13,'#fff')+text(x,63,t,15,'#4a3426'),{off:1});
 return{T:9,parts:[{s:[0,1],at:[104,112]},{s:[2,3,4,5],m:'wood',w:8.4,at:[92,222]}],fade:['act'],gone:['plate'],
 bg:H.sky('#e3f2fd','#fdfcf8',262)+H.cloud(70,56,.7,'#fff','#c5ddec')+H.gr(260)+H.mt(352,260,96,66)+g('goal',`<path d="M352 196V146" stroke="#6b4a36" stroke-width="4"/><path d="M352 146h40v24h-40z" fill="#d9302c" stroke="#8f1d1a" stroke-width="2.5"/>`+text(372,163.5,'합격',14,'#fff'),{org:'0 100%'}),
 front:g('plate',`<path d="M222 190v10M250 190v10" stroke="#8a5a2c" stroke-width="3"/><rect x="209" y="199" width="54" height="30" rx="7" fill="#d9302c" stroke="#8f1d1a" stroke-width="3"/>`+text(236,220,'멈춤',17,'#fff'),{org:'50% 0'})+
  g('act',g('cape',`<g transform="translate(58 18) scale(2.6)"><path d="M52 11.75C47 25.25 31.5 45.75 11.5 56.75Q26 52 33 60Q42 50 52 58Q62 49 73 57Q82 49 98 53.75C82 46 60 25 52 11.75Z" fill="#6fb6ea"/></g>`+strokes([0,1],'ink',7),{org:'193px 48px',view:1})+
  g('legs','<path d="M184 112L186 130M202 112L200 130" stroke="#2f7d3b" stroke-width="11" stroke-linecap="round"/><path d="M184 112L186 130M202 112L200 130" stroke="#7fd069" stroke-width="6.5" stroke-linecap="round"/>',{off:1})+
  frog('f',193,132,.5,[['base','down'],['wow','wide'],['base','down',{arms:[[32,140,35],[176,122,-150,9,15]],over:SC}],['joy','up']]))+
  g('ex',text(70,172,'!',40,'#d9302c'),{off:1})+
  g('th',`<circle cx="243" cy="72" r="4" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><circle cx="256" cy="62" r="6" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><rect x="262" y="12" width="132" height="66" rx="22" fill="#fff" stroke="#c49a72" stroke-width="2.5"/><path d="M286 36H370" stroke="#c49a72" stroke-width="3" stroke-dasharray="2 7"/>`+nd(1,286,'한자','#2f8fd6')+nd(2,328,'단어','#2f8fd6')+nd(3,370,'합격','#d9302c'),{off:1,org:'0 100%'}),
 run({A,s,cap,pop,hide,mv,sw,walk,wob,full,$,at}){
  const F='translate(0px,14px) scale(.36,.6)';full(1,0);$('cape').style.transform=F;$('act').style.transform='translate(-270px,127px)';
  cap(.1,'길을 가던 <i>사람(人)</i>이');walk('act',-270,-123,.1,1.6,127);
  sw('f',1,1.75);A('ex',[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],1.75,1);wob('plate',1.75,14,.9);s('alert',1.75);cap(1.8,'푯말 앞에 딱 <em>멈춰(止)</em> 서요');
  sw('f',0,2.9);mv('act',[[-123,127],[-60,-34],[0,0]],3,.7);s('hop',3);s('thud',3.7);
  cap(4,'그 위에서 <i>발돋움</i>해 먼 앞을 내다봐요');A('legs',[{opacity:0},{opacity:1}],4.15,.1);mv('f',[[0,0],[0,3],[0,-17],[0,-14]],4,.6);
  A('cape',[{transform:F},{transform:'scale(1.06,1.03)',offset:.7},{transform:'scale(1,1)'}],4.1,.7,'ease-out');s('wind',4.1);sw('f',2,4.7);
  A('goal',[1,1.1,1,1.1,1].map(k=>({transform:`scale(${k})`})),5.2,1.2);s('tick',5.2);s('tick',5.8);
  cap(6.4,'“저기까지 어떻게 가지?” 앞일을 <em>꾀해요</em>');pop('th',6.5);[1,2,3].forEach(i=>{pop('n'+i,6.6+i*.4);s('pop',6.6+i*.4)});sw('f',3,7.9);hide('th',8.9)}}},

藤:({H,g,frog,bub})=>{
 const fl=[[106,150],[140,250],[186,168],[222,254],[262,196],[300,206],[282,262],[172,118]];
 const bunch=(x,y,i)=>g('b'+i,[[0,0,8],[-7,8,7],[7,8,7],[0,14,7],[-4,22,5],[4,22,5],[0,30,4]].map(q=>`<circle cx="${x+q[0]}" cy="${y+q[1]}" r="${q[2]}" fill="${q[1]%4?'#c3a2f5':'#a97fe6'}" stroke="#7a4fc0" stroke-width="1.5"/>`).join(''),{off:1,org:'50% 0'});
 const can='<g transform="translate(182 116) rotate(18)"><rect x="0" y="-22" width="44" height="36" rx="6" fill="#7cc8ff" stroke="#2f78b8" stroke-width="5"/><path d="M0 2L-34 -18" stroke="#2f78b8" stroke-width="8" stroke-linecap="round"/></g>';
 return{T:7.6,parts:[{s:[0,1,2],m:'leaf',w:6.6,at:[82,62]},{s:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],m:'vine',w:5.4,at:[78,210]}],gone:['f',...fl.map((_,i)=>'b'+i)],
 bg:H.sky('#f1e9ff','#fdfbff',262)+H.cloud(330,50,.7,'#fff','#d9cdef')+H.gr(262,'#cfe3b0'),
 front:fl.map((q,i)=>bunch(q[0],q[1],i)).join('')+g('w',[0,1,2,3,4].map(i=>H.drop(296-i*9,238+(i%2)*10,.7)).join(''),{off:1})+g('sd',H.sprout(262,270,.6))+frog('f',348,290,.36,[['base','reachL',{flip:1,over:can}],['joy','up'],['wow','wide']])+bub('b',338,206,'꽃이다!','#7a4fc0'),
 run({s,cap,walk,sw,grow,pop,mv,A,say,wob,hop,hide}){
  hide('sd',2.2);wob('sd',1.4,8);cap(.1,'카에룽이 어린 덩굴에 물을 줘요');walk('f',70,0,.1,.9);
  [1.1,1.6].forEach(t=>{A('w',[{opacity:0,transform:'translate(0,-10px)'},{opacity:1,transform:'translate(-8px,6px)'},{opacity:0,transform:'translate(-14px,26px)'}],t,.5);s('splash',t)});
  cap(2.1,'물이 <em>솟아오르듯(滕)</em> 덩굴이 쭉쭉 감아 올라가고');sw('f',1,2.1);grow(1,2.1,2.4,1);s('grow',2.1);s('grow',3.2);
  cap(4.7,'꼭대기에는 <i>풀(艹)</i>잎이 돋아요');grow(0,4.7,.8);s('pop',4.8);wob('p0',5.5,3);
  cap(5.9,'보라색 꽃이 주렁주렁, <em>등나무</em>예요');sw('f',2,5.9);say('b',6,1.5);fl.forEach((_,i)=>{pop('b'+i,5.9+i*.12);s('pop',5.9+i*.12)});hop('f',6.2)}}},

沢:({H,g,frog,bub,text})=>{
 const tick=[0,1,2,3].map(i=>`<path d="M${193+i*22} ${64-i*1.6}v9" stroke="#8a5a2c" stroke-width="2.5"/>`).join('');
 return{T:7.6,parts:[{s:[0,1,2],m:'water',w:8.6,at:[74,96]},{s:[3,4,5,6],m:'wood',w:7.6,at:[330,96]}],gone:['f','reed'],fade:['pool','tk'],
 bg:H.sky('#e6f4ea','#fbfdfb',250)+H.gr(236,'#b9dc98')+H.mt(60,236,120,46,'#a5d08a','#7cae62')+H.mt(350,236,130,60,'#a5d08a','#7cae62'),
 mid:g('pool','<ellipse cx="205" cy="272" rx="190" ry="26" fill="#a9d9f7" stroke="#5a9ad8" stroke-width="3"/><path d="M90 268q12 -7 24 0t24 0M250 282q12 -7 24 0t24 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',{off:1}),
 front:g('tk',tick,{off:1})+g('reed','<path d="M34 268V206M46 270V218" stroke="#4d8a3a" stroke-width="4" stroke-linecap="round"/><rect x="29" y="196" width="10" height="26" rx="5" fill="#8a5a2c"/><rect x="41" y="208" width="10" height="24" rx="5" fill="#8a5a2c"/>',{off:1})+frog('f',352,286,.36,[['base','down'],['joy','reachL'],['joy','up']])+bub('b',330,206,'딱 한 자!'),
 run({s,cap,walk,sw,grow,pop,mv,A,say,show,hop,wob}){
  cap(.1,'산에서 <i>물(氵)</i>이 퐁퐁 흘러내려');walk('f',60,0,.1,.7);
  mv('p0',[[-20,-60],[0,0]],.6,.9,'ease-in');grow(0,.6,1.1);[.7,1.1,1.5].forEach(t=>s('splash',t));
  A('pool',[{opacity:0,transform:'scale(.1,.3)'},{opacity:1,transform:'scale(1,1)'}],1.7,1.3,'ease-out');s('splash',1.8);cap(2.1,'오목한 곳에 고였어요');show('reed',2.8);
  cap(3.5,'얼마나 깊을까? <em>자(尺)</em>를 꽂아 보니');sw('f',1,3.4);grow(1,3.5,1.1);A('p1',[{transform:'translateY(-70px)'},{transform:'translateY(-70px)',offset:.6},{transform:'translateY(6px)',offset:.85},{transform:'translateY(0)'}],3.5,2);s('thud',5.1);s('splash',5.1);pop('tk',5.5);
  cap(5.9,'딱 한 자 깊이로 물이 고인 <em>못</em>이에요');sw('f',2,5.8);say('b',5.9,1.6);hop('f',6);s('pop',5.9)}}},

援:({H,g,frog,bub})=>({T:8.3,parts:[{s:[0,1,2],m:'frog',w:8.2,at:[72,100]},{s:[3,4,5,6,7,8,9,10,11],m:'gold',w:6.6,at:[322,64]}],gone:['f','p','wat'],
 bg:H.sky('#fff1e6','#fffaf4',262)+H.cloud(60,50,.7,'#fff','#f0d6c4')+H.gr(262),
 mid:'',
 front:frog('p',356,276,.36,[['sad','up',{col:['#7cc8ff','#2f78b8']}],['joy','up',{col:['#7cc8ff','#2f78b8']}]])+g('wat','<path d="M306 264Q318 254 330 264T354 264T378 264T402 264V300H306Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3"/>')+frog('f',46,288,.38,[['wow','wide'],['base','reachR'],['joy','up']])+bub('h',338,196,'살려줘!','#2f78b8')+bub('y',70,202,'영차!')+bub('th',338,196,'고마워!','#2f78b8'),
 run({s,cap,walk,sw,grow,mv,say,hop,wob,A,hide}){
  cap(.1,'친구가 물에 빠졌어요!');mv('p',[[0,8],[0,0],[0,8],[0,0],[0,8],[0,0]],.1,2.4);say('h',.3,1.9);s('splash',.3);s('splash',1.1);s('sad',.5);
  walk('f',-80,0,1,.9);
  cap(2.4,'<i>손(扌)</i>을 쑥 내밀어');sw('f',1,2.3);grow(0,2.4,.8);mv('p0',[[-40,0],[8,0],[0,0]],2.4,.8);s('pop',2.6);
  cap(3.7,'꽉 잡고 <em>끌어당겨(爰)</em>');grow(1,3.7,1.3);s('grow',3.7);say('y',4.9,1.6);
  A('p1',[0,-7,2,-8,2,-6,0].map(x=>({transform:`translateX(${x}px)`})),5,1.4);mv('f',[[0,0],[-7,0,-6],[0,0],[-8,0,-6],[0,0]],5,1.4);[5,5.5,6].forEach(t=>s('thud',t));
  mv('p',[[0,0],[-6,-6],[-2,-2],[-10,-40],[-4,10]],5.2,1.4);hide('wat',6.2,.3);s('splash',6.1);
  cap(6.7,'무사히 구했어요. 이렇게 <em>도와요</em>');sw('p',1,6.6);sw('f',2,6.6);say('th',6.8,1.4);hop('p',6.8,18,-4,10);hop('f',6.9);s('ding',6.8)}}),

施:({H,g,frog,bub})=>{
 const gift=(n,x,y,c)=>g(n,`<rect x="${x-11}" y="${y-9}" width="22" height="19" rx="3" fill="${c}" stroke="#6b4a36" stroke-width="2.5"/><path d="M${x} ${y-9}v19M${x-7} ${y-15}q7 0 7 6q0 -6 7 -6" stroke="#fff" stroke-width="3" fill="none"/>`,{off:1});
 return{T:7.8,parts:[{s:[0,1,2,3,4,5],m:'red',w:7.6,at:[74,92]},{s:[6,7,8],m:'wood',w:8,at:[336,136]}],gone:['f','a','b','c','g0','g1','g2'],
 bg:H.sky('#fff4d6','#fffaf0',262)+[40,120,200,280,360].map((x,i)=>`<path d="M${x-26} 8h52l-26 24z" fill="${['#ff8a7a','#ffd34d','#7cc8ff','#a8dc8c','#c9a6ff'][i]}"/>`).join('')+'<path d="M0 8H400" stroke="#c49a72" stroke-width="3"/>'+H.gr(262),
 front:frog('f',44,290,.36,[['base','down'],['joy','up'],['joy','reachR']])+frog('a',322,294,.25,[['base','down',{col:['#7cc8ff','#2f78b8']}],['joy','up',{col:['#7cc8ff','#2f78b8']}]])+frog('b',354,286,.25,[['base','down',{col:['#ffd34d','#b8862a']}],['joy','up',{col:['#ffd34d','#b8862a']}]])+frog('c',384,294,.25,[['base','down',{col:['#ffb3c7','#d64f80']}],['joy','up',{col:['#ffb3c7','#d64f80']}]])+gift('g0',322,240,'#ff8a7a')+gift('g1',354,232,'#7cc8ff')+gift('g2',384,240,'#c9a6ff')+bub('y',62,206,'다 나눠 줄게!'),
 run({s,cap,walk,sw,grow,mv,say,hop,wob,A}){
  cap(.1,'카에룽이 <i>깃발(方)</i>을 활짝 펼치고');walk('f',-80,0,.1,.8);sw('f',1,1);grow(0,1,1.4);s('wind',1);A('p0',[0,4,-3,3,0].map(r=>({transform:`skewY(${r}deg)`})),2.4,1.4);s('wind',2.4);
  cap(2.9,'<em>也</em> 모양 바구니도 내놓았어요');grow(1,3,1);s('thud',3);
  ['a','b','c'].forEach((k,i)=>walk(k,110,0,3.6+i*.15,.9));
  cap(4.7,'“자, 하나씩 받아요!”');sw('f',2,4.6);say('y',4.7,1.7);
  [0,1,2].forEach(i=>{const t=5+i*.45;A('g'+i,[{opacity:0,transform:`translate(${-90-i*30}px,-50px) scale(.4)`},{opacity:1,transform:`translate(${-45-i*15}px,-100px) scale(1)`,offset:.5},{opacity:1,transform:'translate(0,0)'}],t,.6);s('pop',t);sw('abc'[i],1,t+.6);hop('abc'[i],t+.6,12)});
  cap(6.6,'깃발 펼치듯 널리 <em>베풀어요</em>');s('ding',6.6)}}},

井:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3],m:'wood',w:9,at:[78,120]}],fade:['wt'],gone:['f','bk'],
 bg:H.gr(0,'#cfe8b2')+[[40,60],[350,60],[60,250],[340,150],[372,230],[24,170]].map(q=>`<path d="M${q[0]} ${q[1]}l-5 -12M${q[0]} ${q[1]}l0 -15M${q[0]} ${q[1]}l5 -12" stroke="#8fc070" stroke-width="3" stroke-linecap="round"/>`).join(''),
 mid:g('wt','<path d="M164 112L235 106L235 178L160 184Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/><path d="M178 134q9 -6 18 0t18 0M176 160q9 -6 18 0t18 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',{off:1}),
 front:g('bk','<path d="M198 20V128" stroke="#8a6d2c" stroke-width="4"/><path d="M182 126H214L210 156H186Z" fill="#c98b4f" stroke="#6b4a36" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="198" cy="127" rx="16" ry="5" fill="#7cc8ff" stroke="#6b4a36" stroke-width="3"/>',{off:1})+frog('f',348,288,.38,[['base','down'],['base','reachL'],['wow','wide'],['joy','up']])+bub('b',330,200,'시원하다!','#2f78b8'),
 run({s,cap,walk,sw,full,mv,say,hop,A,$$,grow}){
  const drop=(i,t,x,y)=>{$$('s'+i).forEach(e=>A(e,[{opacity:0,strokeDashoffset:0,transform:`translate(${x}px,${y}px)`},{opacity:1,strokeDashoffset:0,offset:.3},{opacity:1,strokeDashoffset:0,transform:'translate(0,0)'}],t,.5,'ease-in'));s('thud',t+.45)};
  cap(.1,'땅에 통나무를 가로로 두 개');walk('f',60,0,.1,.7);sw('f',1,.9);drop(0,1,-40,0);drop(1,1.6,-40,0);
  cap(2.4,'세로로 두 개 걸쳐서');drop(2,2.4,0,-40);drop(3,3,0,-40);
  cap(3.8,'네모난 <i>우물 난간(井)</i>을 만들었어요');sw('f',2,3.8);A('wt',[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1)'}],4,.8);s('splash',4.1);
  A('bk',[{opacity:0,transform:'translateY(-80px)'},{opacity:1,transform:'translateY(0)',offset:.35},{opacity:1,transform:'translateY(8px)',offset:.6},{opacity:0,transform:'translateY(-90px)'}],4.8,1.8);s('splash',5.5);
  cap(5.4,'위에서 내려다본 <em>우물</em> 모양이에요');sw('f',3,5.8);say('b',5.8,1.4);hop('f',5.9)}}),

鮮:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'water',w:5.6,at:[78,96]},{s:[11,12,13,14,15,16],m:'wool',w:7.2,at:[322,92]}],gone:['f','sp'],
 bg:H.sky('#e3f4ff','#fbfdff',262)+H.cloud(200,40,.7,'#fff','#c5ddec')+H.gr(262,'#cfe8b2'),
 front:g('fi',H.fish(140,150,1.5,'#7cc8ff'),{off:1})+g('sh',H.beast(250,250,1,'sheep',1),{off:1})+g('sp',[[96,60],[180,40],[236,58],[300,120],[88,170],[312,200]].map(q=>H.spark(q[0],q[1],11,'#ffe680')).join(''),{off:1})+frog('f',352,290,.36,[['base','down'],['wow','wide'],['joy','up']])+bub('b',338,204,'싱싱해!','#2f8a4a'),
 run({s,cap,walk,sw,grow,say,hop,A,hide,pop,wob}){
  cap(.1,'갓 잡은 <i>물고기(魚)</i>가 펄떡!');walk('f',60,0,.1,.7);
  A('fi',[{opacity:1,transform:'translate(-170px,120px) rotate(-60deg)'},{opacity:1,transform:'translate(-60px,-70px) rotate(-10deg)',offset:.45},{opacity:1,transform:'translate(0,0) rotate(20deg)',offset:.7},{opacity:1,transform:'rotate(-20deg)',offset:.85},{opacity:1,transform:'rotate(0)'}],.5,1.5);s('splash',.5);s('thud',1.6);
  sw('f',1,1.2);hide('fi',2.3,.5);grow(0,2.2,1.2);s('pop',2.3);
  cap(3.5,'초원에서 온 <em>양(羊)</em>도 매애!');A('sh',[{opacity:1,transform:'translate(170px,0)'},{opacity:1,transform:'translate(110px,-10px)'},{opacity:1,transform:'translate(60px,0)'},{opacity:1,transform:'translate(30px,-10px)'},{opacity:1,transform:'translate(0,0)'}],3.4,1.1,'linear');[3.5,3.9,4.3].forEach(t=>s('hop',t));
  hide('sh',4.8,.5);grow(1,4.7,.9);s('pop',4.8);
  cap(5.8,'둘 다 반짝반짝 싱싱하고 <em>고와요</em>');sw('f',2,5.8);say('b',5.8,1.5);pop('sp',5.8);s('ding',5.8);hop('f',6)}}),

監:({H,g,frog,bub})=>({T:8,parts:[{s:[0,1,2,3,4,5,6],m:'skin',w:6,at:[82,70]},{s:[7,8,9],m:'frog',w:6.6,at:[318,78]},{s:[10,11,12,13,14],m:'ink',w:6.4,at:[76,232]}],gone:['f','rf','jug'],
 bg:H.sky('#eef3fb','#fbfdff',262)+H.gr(262),
 mid:g('wt','<path d="M140 208L262 200L254 250L148 256Z" fill="#bfe4ff"/>',{off:1}),
 front:g('jug','<path d="M20 -26H54Q62 0 54 30H20Q12 0 20 -26Z" transform="translate(176 90)" fill="#f0c98e" stroke="#8a5a2c" stroke-width="4"/><path d="M196 74L178 62" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/>',{off:1})+g('st','<path d="M180 72Q172 130 176 214" stroke="#7cc8ff" stroke-width="9" fill="none" stroke-linecap="round"/>',{off:1})+
  g('ey',H.eye(112,120,1.5),{off:1})+frog('f',350,290,.38,[['base','down'],['base','reachL',{rot:-10}],['wow','wide'],['joy','up']])+g('rf',`<g opacity=".75" transform="translate(200 213) scale(1 -1) translate(-200 -246)">${H.F(200,246,.27,'base','down')}</g>`,{off:1})+bub('b',334,196,'이상 없음!'),
 run({s,cap,walk,sw,grow,say,hop,A,hide,show,pop,wob}){
  cap(.1,'넓은 <i>그릇(皿)</i>을 놓고 물을 담아요');walk('f',60,0,.1,.7);grow(2,.4,.9);s('thud',.6);
  pop('jug',1.3);wob('jug',1.6,-12,1.2);A('st',[{opacity:0},{opacity:.9,offset:.2},{opacity:.9,offset:.8},{opacity:0}],1.7,1.1);s('splash',1.8);s('splash',2.2);show('wt',2,.8);hide('jug',2.9);
  cap(3.2,'<em>몸을 숙여(𠂉)</em>');sw('f',1,3.2);grow(1,3.2,.8);s('hop',3.2);
  cap(4.2,'물거울에 <i>얼굴(臣)</i>을 비추고');A('rf',[{opacity:0,transform:'scaleY(.6)'},{opacity:1,transform:'scaleY(1.06)'},{opacity:1,transform:'scaleY(1)'}],4.2,.6);
  pop('ey',4.7);A('ey',[{transform:'scaleY(1)'},{transform:'scaleY(.1)'},{transform:'scaleY(1)'}],5.2,.25);s('tick',5.2);hide('ey',5.6,.4);grow(0,5.5,1.1);
  cap(6.3,'눈을 크게 뜨고 구석구석 <em>살펴봐요</em>');sw('f',2,6.2);wob('rf',6.3,5);sw('f',3,6.9);say('b',6.8,1.2);hide('rf',7.5);s('ding',6.8)}}),

審:({H,g,frog,bub,text})=>{
 const C=[['#7cc8ff','#2f78b8'],['#ffb3c7','#d64f80'],['#ffd34d','#b8862a']],X=[128,196,264];
 return{T:8.6,parts:[{s:[0,1,2],m:'red',w:7.6,at:[84,62]},{s:[3,4,5,6,7,8,9,10,11,12,13,14],m:'gold',w:5.6,at:[84,200]}],gone:['f'],
 bg:H.sky('#eef3f8','#fbfdff',262)+H.gr(262),
 front:X.map((x,i)=>g('q'+i,frog('c'+i,x,266,.36,[['base','down',{col:C[i]}],['joy','up',{col:C[i]}]])+text(x,190,(i+1)+'번',18,C[i][1]))).join('')+X.map((x,i)=>g('ok'+i,`<circle cx="${x+18}" cy="212" r="13" fill="#fff" stroke="#d9302c" stroke-width="3"/><path d="M${x+11} 212l5 6l9 -12" stroke="#d9302c" stroke-width="4" fill="none" stroke-linecap="round"/>`,{off:1})).join('')+frog('f',350,290,.4,[['base','down',{over:H.GLS}],['base','reachL',{over:H.GLS}],['joy','up',{over:H.GLS}]])+bub('b',334,196,'다음 분!'),
 run({s,cap,walk,sw,grow,say,hop,A,hide,pop,wob,mv}){
  mv('p0',[[0,-60],[0,6],[0,0]],.3,.6);grow(0,.3,.7);s('thud',.8);cap(.1,'<i>집(宀)</i> 안에 심사장을 차렸어요');walk('f',60,0,.4,.7);
  [0,1,2].forEach(i=>walk('q'+i,-300,0,.9,1.3));
  cap(2.3,'1번, 2번, 3번 <em>차례(番)</em>대로');sw('f',1,2.4);say('b',2.4,2.6);
  [0,1,2].forEach(i=>{const t=2.7+i*.8;hop('q'+i,t,16);s('hop',t);pop('ok'+i,t+.4);s('tick',t+.4);sw('c'+i,1,t+.4)});
  cap(5.4,'한 명씩 꼼꼼히 <em>살펴요</em>');[0,1,2].forEach(i=>{hide('q'+i,5.4+i*.12,.3);hide('ok'+i,5.4+i*.12,.3)});grow(1,5.7,2);s('grow',5.8);sw('f',2,7.4);hop('f',7.5);s('ding',7.5)}}},

訴:({H,g,frog,bub})=>{
 const R=['#ff8a7a','#a8322a'],BR='<path d="M42 50L84 66M158 50L116 66" stroke="#5a1512" stroke-width="8" stroke-linecap="round"/>';
 return{T:8,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:6.4,at:[74,70]},{s:[7,8,9,10,11],m:'red',w:7.4,at:[336,64]}],gone:['f'],
 bg:H.sky('#ececf6','#fbfbff',262)+H.cloud(150,40,.7,'#dcdce8','#b9b9cc')+H.gr(262),
 front:frog('v',250,276,.6,[['base','wide',{col:R,over:BR}],['sad','up',{col:R}]])+frog('f',46,290,.38,[['sad','down'],['wow','up'],['joy','up']])+bub('m',250,170,'저리 비켜!','#a8322a')+bub('h',78,206,'도와주세요!','#2f78b8'),
 run({s,cap,walk,sw,grow,say,hop,A,mv}){
  cap(.1,'심술쟁이가 자꾸 괴롭혀서');walk('v',160,0,.1,1);say('m',1.1,1.3);s('alert',1.1);mv('f',[[0,0],[-4,0],[4,0],[-4,0],[0,0]],1.2,.5);s('sad',1.5);
  cap(2.6,'<i>말(言)</i>로 또박또박 호소해요');sw('f',1,2.6);say('h',2.6,1.6);grow(0,2.8,1.6);mv('p0',[[-40,60],[0,0]],2.8,1,'ease-out');[2.8,3.2,3.6,4].forEach(t=>s('pop',t));
  cap(4.8,'“저 녀석을 <em>물리쳐(斥)</em> 주세요!”');grow(1,4.8,.9);mv('p1',[[0,-30],[0,4],[0,0]],4.8,1);s('thud',5.4);
  sw('v',1,5.5);A('v',[{transform:'translate(0,0) rotate(0)'},{transform:'translate(70px,-90px) rotate(160deg)'},{transform:'translate(240px,20px) rotate(400deg)'}],5.5,.9,'linear');s('wind',5.5);
  cap(6.6,'억울한 마음을 이렇게 <em>하소연해요</em>');sw('f',2,6.6);hop('f',6.7);s('ding',6.7)}}}
});
/* ---- Part 2부터 함께 쓰는 짧은 이름 ---- */
{
const C1=['#7cc8ff','#2f78b8'],C2=['#ffb3c7','#d64f80'],C3=['#ffd34d','#b8862a'],CR=['#ff8a7a','#a8322a'];
const D=['base','down'],L=['base','reachL'],R=['base','reachR'],W=['wow','wide'],U=['joy','up'],SD=['sad','down'],SU=['sad','up'];
const cc=(v,col,o)=>[v[0],v[1],Object.assign({col},v[2],o||{})],ad=(v,o)=>[v[0],v[1],o];
const ANG='<path d="M42 50L84 66M158 50L116 66" stroke="#5a1512" stroke-width="8" stroke-linecap="round"/>';
/* 배경: 하늘 두 색, 땅 색 */
const bg=(H,a,b,c)=>H.sky(a||'#e3f2fd',b||'#fdfcf8',262)+H.gr(262,c);
/* 카에룽 기본 배우: 오른쪽(0 기본 1 왼쪽 가리킴 2 놀람 3 기쁨) / 왼쪽 */
const FR=(frog,o)=>frog('f',350,290,.36,[D,L,W,U].map(v=>o?ad(v,o):v)),FL=(frog,o)=>frog('f',46,290,.36,[D,R,W,U].map(v=>o?ad(v,o):v));
const boom=(x,y,r,c)=>{let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.5:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return `<path d="${d}Z" fill="${c||'#ffd34d'}" stroke="#d4471a" stroke-width="3" stroke-linejoin="round"/>`};
const wind=(y)=>`<path d="M10 ${y}q40 -14 80 0t80 0M40 ${y+34}q40 -14 80 0t80 0M0 ${y+70}q40 -14 80 0t80 0" stroke="#9cc4e0" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/* N1 Part 2 (韓岡影撃佐核融渉響阪) — 2026-12-22 */
Object.assign(window.KTAKE,{
韓:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7],m:'gold',w:6.4,at:[72,90]},{s:[8,9,10,11,12,13,14,15,16,17],m:'wood',w:6,at:[334,96]}],gone:['f','fl'],
 bg:bg(H,'#ffd9a8','#fff4e4','#cfe3b0'),mid:g('sun',H.sun(142,150,34),{off:1}),
 front:g('fl','<path d="M350 214V120" stroke="#6b4a36" stroke-width="4" stroke-linecap="round"/><rect x="350" y="120" width="44" height="30" fill="#fff" stroke="#999" stroke-width="2"/><path d="M364 135a8 8 0 0 1 16 0z" fill="#d9302c"/><path d="M364 135a8 8 0 0 0 16 0z" fill="#2f5fb8"/>',{off:1,org:'0 100%'})+FR(frog)+bub('b',330,206,'우리나라!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,say,hop,wob}){
  cap(.1,'동쪽 하늘에 아침 <i>해가 떠올라요(𠦝)</i>');walk('f',60,0,.1,.7);fly('sun',[[0,130],[0,0]],.5,1.5,'ease-out');s('grow',.6);sw('f',2,1.4);turn('sun',0,2.3,1.3);
  cap(3.8,'그 땅에 튼튼한 <em>울타리(韋)</em>를 둘렀어요');sw('f',1,3.8);grow(1,3.8,1.6);[3.9,4.3,4.7,5.1].forEach(t=>s('thud',t));
  cap(5.6,'해 뜨는 동쪽 나라, <em>한국</em>이에요');pop('fl',5.6);wob('fl',6,6,1);sw('f',3,5.6);say('b',5.8,1.4);hop('f',5.9);s('ding',5.6)}}),
岡:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'leaf',w:8,at:[90,110]},{s:[5,6,7],m:'brown',w:8,at:[76,190]}],gone:['f'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+H.cloud(70,50,.7,'#fff','#c5ddec')+H.cloud(340,70,.6,'#fff','#c5ddec'),mid:g('m',H.mt(200,210,110,80),{off:1}),
 front:FR(frog)+bub('b',290,62,'야호!','#2f8a4a'),
 run({s,cap,walk,sw,grow,turn,pop,say,mv}){
  cap(.1,'작은 <em>산(山)</em>이 하나 있어요');walk('f',60,0,.1,.7);pop('m',.6);s('pop',.6);turn('m',1,1.5,.9);
  cap(2.8,'그 위를 풀밭이 이불처럼 <i>덮어서(冂)</i>');sw('f',1,2.8);grow(0,2.8,1.5);mv('p0',[[0,-50],[0,4],[0,0]],2.8,1.3);s('wind',2.9);
  cap(4.7,'올라가기 좋은 <em>언덕</em>이 됐어요');sw('f',3,4.6);mv('f',[[0,0],[-40,-130],[-70,-215]],4.8,.6);mv('f',[[-70,-215],[-110,-250],[-150,-229]],5.4,.5);s('hop',4.8);s('hop',5.4);say('b',5.7,1.3)}}),
影:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10,11],m:'orange',w:5.6,at:[72,90]},{s:[12,13,14],m:'gold',w:8.4,at:[318,70]}],gone:['f','sh','sn'],
 bg:bg(H,'#fff0d0','#fffaf0','#e8d3ad'),mid:g('ho',H.sun(154,84,18)+H.house(154,250,.85),{off:1}),
 front:g('sn',H.sun(352,46,20),{off:1})+g('sh','<ellipse cx="350" cy="289" rx="30" ry="7" fill="#3a2f4a" opacity=".55"/>',{org:'100% 50%',off:1})+FR(frog)+bub('b',330,206,'내 그림자다!'),
 run({s,cap,walk,sw,turn,grow,pop,say,A,hop}){
  cap(.1,'해 아래 집이 있는 예쁜 <i>경치(景)</i>');walk('f',60,0,.1,.7);pop('ho',.5);s('pop',.5);turn('ho',0,1.7,1.5);
  cap(3.3,'해님이 <em>빛살(彡)</em>을 쫙쫙 비추자');pop('sn',3.3);grow(1,3.5,1);[3.5,3.8,4.1].forEach(t=>s('tick',t));
  cap(4.9,'뒤로 길쭉한 <em>그림자</em>가 생겨요');A('sh',[{opacity:1,transform:'scaleX(1)'},{opacity:1,transform:'scaleX(3.6)'}],4.8,1);s('grow',4.8);sw('f',2,5);sw('f',3,5.9);say('b',5.7,1.5);hop('f',6)}}),
撃:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6],m:'wood',w:5.8,at:[72,70]},{s:[7,8,9,10],m:'red',w:6.4,at:[316,74]},{s:[11,12,13,14],m:'skin',w:7,at:[88,236]}],gone:['f','bm'],
 bg:bg(H,'#fdeee6','#fffaf6'),mid:'',
 front:g('bm',boom(196,130,46)+'<text x="196" y="137" font-size="20" font-weight="800" text-anchor="middle" fill="#d9302c" font-family="Noto Sans KR,sans-serif">쾅!</text>',{off:1})+FR(frog,{over:H.HELM}),
 run({s,cap,walk,sw,grow,full,mv,pop,hide,wob,hop,A}){
  cap(.1,'덜컹덜컹 <i>수레(車)</i>가 달려오고');walk('f',60,0,.1,.7);full(0,.2);mv('p0',[[-220,0],[-150,-6],[-90,0],[-40,-6],[0,0]],.2,1.6,'linear');[.3,.7,1.1,1.5].forEach(t=>s('thud',t));
  cap(2.2,'그 위에서 <em>손(手)</em>으로');grow(2,2.2,.9);mv('p2',[[0,40],[0,0]],2.2,.6);s('pop',2.3);
  cap(3.4,'<em>몽둥이(殳)</em>를 꽉 쥐고');grow(1,3.4,.9);sw('f',1,3.4);s('hop',3.5);
  cap(4.6,'있는 힘껏 쾅! <em>쳐요</em>');A('p1',[{transform:'rotate(0)'},{transform:'rotate(28deg)',offset:.5},{transform:'rotate(-22deg)',offset:.75},{transform:'rotate(0)'}],4.6,.9);pop('bm',5.25);s('thud',5.25);s('wind',5.2);wob('p0',5.25,5);hide('bm',6.3);sw('f',2,5.25);hop('f',5.3)}}),
佐:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1],m:'ink',w:8.4,at:[72,90]},{s:[2,3,4,5,6],m:'frog',w:8.2,at:[330,110]}],gone:['f','a','st'],
 bg:bg(H,'#e8f6ec','#fbfdfb'),
 front:frog('a',50,290,.38,[cc(SU,C1),cc(U,C1)])+g('st',H.stone(50,232,1.1))+frog('f',350,290,.38,[D,L,U])+bub('h',84,200,'너무 무거워…','#2f78b8')+bub('b',330,204,'내가 도울게!'),
 run({s,cap,walk,sw,grow,say,mv,hop,wob}){
  mv('f',[[95,0],[95,0]],0,.1);cap(.1,'혼자 끙끙대는 <i>사람(亻)</i>이 있어요');wob('st',.4,7,.7);wob('st',1.2,7,.7);say('h',.4,1.8);s('sad',.5);grow(0,1.2,.9);
  cap(2.6,'카에룽이 달려와서');walk('f',95,0,2.6,.7);say('b',3.1,1.5);
  cap(3.9,'<em>왼손(左)</em>처럼 곁에 딱 붙어');sw('f',1,3.8);grow(1,3.9,1.3);mv('p1',[[50,0],[0,0]],3.9,.9,'ease-out');s('grow',3.9);
  cap(5.5,'함께 번쩍! <em>도와줘요</em>');mv('st',[[0,0],[0,-24],[0,-18]],5.5,.5);sw('a',1,5.5);sw('f',2,5.5);hop('f',5.6);s('ding',5.6)}}),
核:({H,g,frog,bub})=>({T:8,parts:[{s:[0,1,2,3],m:'wood',w:8,at:[72,100]},{s:[4,5,6,7,8,9],m:'brown',w:7.4,at:[330,90]}],gone:['f'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('tr',H.tree(133,262,1),{off:1,org:'50% 100%'}),
 front:g('pg',H.beast(262,262,.8,'pig',1),{off:1})+g('ap','<circle cx="196" cy="140" r="17" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3"/><path d="M196 124q2 -10 10 -12" stroke="#5e3a1c" stroke-width="4" fill="none"/>',{off:1})+g('sd','<path d="M0 -20Q17 0 0 22Q-17 0 0 -20Z" transform="translate(240 150)" fill="#8a5a2c" stroke="#4a2c12" stroke-width="3.5"/>',{off:1})+FR(frog)+bub('b',334,206,'씨가 나왔다!')+bub('p',250,176,'앗, 딱딱해!','#d6708e'),
 run({s,cap,walk,sw,turn,fly,pop,hide,say,mv,grow,hop}){
  cap(.1,'<i>나무(木)</i>에 열매가 열렸어요');walk('f',60,0,.1,.7);pop('tr',.4);s('grow',.4);pop('ap',1);turn('tr',0,1.6,1);
  cap(2.8,'<em>돼지(亥)</em>가 와서 냠냠 먹다가');fly('pg',[[130,0],[90,-8],[50,0],[20,-8],[0,0]],2.7,1,'linear');mv('ap',[[0,0],[10,60],[14,76]],3.4,.5,'ease-in');s('pop',3.9);hide('ap',4,.2);
  say('p',4.2,1.1);s('thud',4.2);cap(4.3,'딱! 단단한 게 씹혔어요');fly('sd',[[-10,70],[0,-10],[0,0]],4.9,.5);sw('f',2,4.9);turn('pg',1,5.4,1.3);
  cap(5.8,'열매 속 단단한 <em>씨</em>예요');say('b',5.7,1.6);sw('f',3,6.3);hop('f',6.4);hide('sd',7.2,.4);s('ding',6.3)}}),
融:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5,6,7,8,9],m:'iron',w:6,at:[72,90]},{s:[10,11,12,13,14,15],m:'leaf',w:7,at:[330,90]}],gone:['f','fi','ic'],
 bg:bg(H,'#fff0e2','#fffaf4'),
 mid:g('fi',H.flame(120,290,.42)+H.flame(142,292,.5)+H.flame(164,290,.42),{off:1,org:'50% 100%'}),
 front:g('ic','<path d="M122 26h38l-4 34h-32z" fill="#c9ecff" stroke="#5aa8d8" stroke-width="3" stroke-linejoin="round"/><path d="M130 34v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',{off:1,org:'50% 100%'})+FR(frog)+bub('b',330,206,'스르르…'),
 run({s,cap,walk,sw,grow,pop,say,A,hop,mv,fly}){
  cap(.1,'커다란 <i>솥(鬲)</i>을 걸고 얼음을 넣어요');walk('f',60,0,.1,.7);grow(0,.3,1.3);s('thud',.6);fly('ic',[[0,-60],[0,4],[0,0]],1.5,.5,'ease-in');s('thud',1.9);
  cap(2.5,'불을 활활 지피면');A('fi',[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)'}],2.5,.4);A('fi',[1,1.12,.94,1.1,1].map(k=>({transform:`scaleY(${k})`})),2.9,3.6);s('wind',2.5);s('wind',3.3);
  cap(3.8,'김이 <em>벌레(虫)</em>처럼 꿈틀꿈틀 올라오고');sw('f',2,3.8);grow(1,3.8,1.6,1);A('p1',[0,6,-6,5,-4,0].map((k,i)=>({transform:`translate(${k}px,${(5-i)*6}px) skewX(${k}deg)`})),3.8,2);s('grow',3.9);
  cap(5.7,'얼음이 스르르 <em>녹아요</em>');A('ic',[{opacity:1,transform:'scale(1)'},{opacity:.9,transform:'scale(1.2,.45)'},{opacity:0,transform:'scale(1.4,.05)'}],4.6,1.8);sw('f',3,5.7);say('b',5.8,1.4);s('splash',5.7)}}),
渉:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'water',w:8.4,at:[72,90]},{s:[3,4,5,6,7,8,9,10],m:'frog',w:7,at:[334,90]}],gone:['f','wv'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 front:frog('f',352,276,.4,[D,U])+g('wv','<path d="M0 270q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0V300H0Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3" opacity=".92"/>',{off:1})+bub('b',330,196,'다 건넜다!'),
 run({s,cap,mv,sw,grow,A,say,hop}){
  mv('f',[[-306,0],[-306,0]],0,.1);cap(.1,'앞에 <i>물(氵)</i>이 가로막고 있어요');A('wv',[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'translateY(0)'}],.3,.7);A('wv',[0,-10,0,-10,0].map(x=>({transform:`translateX(${x}px)`})),1,5);grow(0,.6,1);[.7,1,1.3].forEach(t=>s('splash',t));
  cap(2.2,'한 발, 두 발 <em>걸어서(歩)</em>');const p=[];for(let i=0;i<=10;i++)p.push([-306+i*30.6,i%2?-12:6]);mv('f',p,2.2,2.9,'linear');[2.3,2.9,3.5,4.1,4.7].forEach(t=>s('splash',t));grow(1,2.4,2.7);
  cap(5.3,'첨벙첨벙 물을 <em>건넜어요</em>');sw('f',1,5.2);say('b',5.4,1.5);hop('f',5.5);s('ding',5.4)}}),
響:({H,g,frog,bub})=>({T:7.6,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'leaf',w:5,at:[80,86]},{s:[11,12,13,14,15,16,17,18,19],m:'violet',w:6,at:[80,220]}],gone:['f','dr','ho','w1','w2','w3'],
 bg:bg(H,'#efeaff','#fdfbff','#cfe3b0'),
 mid:g('ho',H.house(140,130,.5)+H.house(202,124,.55)+H.house(262,130,.5),{off:1,org:'50% 100%'})+[1,2,3].map(i=>g('w'+i,`<path d="M${200-i*34} ${170-i*14}Q200 ${120-i*34} ${200+i*34} ${170-i*14}" stroke="#a98be6" stroke-width="5" fill="none" stroke-linecap="round"/>`,{off:1})).join(''),
 front:FR(frog,{back:''})+g('dr','<ellipse cx="300" cy="284" rx="20" ry="7" fill="#fff" stroke="#8f1d1a" stroke-width="3"/><path d="M280 284v-26h40v26" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3"/><ellipse cx="300" cy="258" rx="20" ry="7" fill="#fff4e0" stroke="#8f1d1a" stroke-width="3"/>',{off:1})+bub('b',330,206,'둥! 둥!'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,wob}){
  cap(.1,'산 너머 조용한 <i>시골(郷)</i> 마을');walk('f',60,0,.1,.7);pop('ho',.5);s('pop',.5);turn('ho',0,1.6,1.5);
  cap(3.3,'카에룽이 북을 둥둥 치자 <em>소리(音)</em>가');pop('dr',3.1);sw('f',1,3.3);say('b',3.4,1.8);[3.5,4.1,4.7].forEach(t=>{s('thud',t);wob('dr',t,5,.3)});grow(1,3.6,1.6);
  cap(5.4,'마을 끝까지 웅웅 <em>울려 퍼져요</em>');[1,2,3].forEach(i=>[0,.8].forEach(k=>A('w'+i,[{opacity:0},{opacity:1},{opacity:0}],5+i*.2+k,.7)));[5.3,6.1].forEach(t=>s('thud',t));A('p0',[0,3,-3,3,-3,2,0].map(x=>({transform:`translateX(${x}px)`})),5.6,1.3);sw('f',3,5.4)}}),
阪:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.6,at:[72,90]},{s:[3,4,5,6],m:'brown',w:8.2,at:[334,120]}],gone:['f'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+H.cloud(330,50,.7,'#fff','#c5ddec'),mid:g('hl','<path d="M60 264Q90 90 130 96Q190 130 330 264Z" fill="#b9dc98" stroke="#6fa055" stroke-width="4" stroke-linejoin="round"/>',{off:1,org:'0 100%'}),
 front:frog('f',350,290,.36,[D,SU,W,U])+bub('b',190,56,'어어, 미끄러워!'),
 run({s,cap,walk,sw,grow,pop,A,mv,say,hop}){
  mv('f',[[95,0],[95,0]],0,.1);cap(.1,'높다란 <i>언덕(阝)</i>이 있는데');pop('hl',.3);s('grow',.3);grow(0,.9,1);
  cap(2.2,'땅이 <em>뒤집힌(反)</em> 듯 기울었어요');grow(1,2.2,.9);A('p1',[{transform:'rotate(-170deg)'},{transform:'rotate(12deg)',offset:.8},{transform:'rotate(0)'}],2.2,1.2);s('wind',2.3);
  sw('f',1,3.4);mv('f',[[-222,-196],[-222,-190]],3.5,.4);say('b',3.5,1.3);cap(3.8,'올라서면 데굴데굴…');
  mv('f',[[-222,-190,0],[-170,-150,120],[-100,-90,300],[-40,-30,520],[0,0,720]],4.2,1.3,'ease-in');s('wind',4.2);s('thud',5.5);
  cap(5.4,'이게 바로 <em>비탈</em>이에요');sw('f',2,5.5);A('hl',[{opacity:1},{opacity:0}],5.8,.6);hop('f',5.9)}})
});

/* N1 Part 3 (請攻崎督催及離摘郎振) — 2026-12-22 */
Object.assign(window.KTAKE,{
請:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6],m:'gold',w:6.2,at:[72,90]},{s:[7,8,9,10,11,12,13,14],m:'ink',w:6.6,at:[334,90]}],gone:['f','a','ht'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 front:FL(frog)+frog('a',352,290,.36,[cc(D,C2),cc(U,C2)])+g('ht',H.heart(200,140,1.7,'#4aa3e8'),{off:1})+bub('h',80,206,'부탁해요!')+bub('b',340,206,'좋아!','#d64f80'),
 run({s,cap,walk,sw,grow,turn,pop,say,mv,hop,wob}){
  walk('f',-80,0,.1,.7);cap(.1,'카에룽이 친구를 찾아왔어요');pop('ht',1);wob('ht',1.4,8);s('pop',1);
  cap(1.5,'맑고 <em>푸른(青)</em> 마음을 담아');turn('ht',1,2.1,1.4);
  cap(3.6,'또박또박 <i>말(言)</i>로');sw('f',1,3.6);say('h',3.7,1.7);grow(0,3.7,1.4);mv('p0',[[-30,50],[0,0]],3.7,.9,'ease-out');[3.7,4.1,4.5].forEach(t=>s('pop',t));mv('f',[[0,0,0],[0,0,22],[0,0,22],[0,0,0]],4.6,.9);
  cap(5.4,'정중하게 <em>청해요</em>');sw('a',1,5.5);say('b',5.5,1.4);hop('a',5.6);sw('f',3,5.8);s('ding',5.6)}}),
攻:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'iron',w:9,at:[72,96]},{s:[3,4,5,6],m:'red',w:8.2,at:[334,96]}],gone:['f','b1','b2'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:g('b1',boom(150,150,30),{off:1})+g('b2',boom(146,110,36,'#ff9a5a'),{off:1})+FR(frog,{over:H.HELM})+bub('b',334,204,'공격이다!','#a8322a'),
 run({s,cap,walk,sw,grow,pop,hide,say,mv,wob,A,hop}){
  cap(.1,'솜씨 좋은 <i>장인(工)</i>이 만든 튼튼한 쇠기둥');walk('f',60,0,.1,.7);grow(0,.3,1.1);[.4,.8,1.2].forEach(t=>s('thud',t));
  cap(2.2,'망치를 번쩍 들고');sw('f',1,2.2);grow(1,2.2,1);say('b',2.6,1.4);s('hop',2.3);
  cap(3.6,'땅! 땅! 땅! <em>두드리며(攵)</em>');A('p1',[0,18,-14,18,-14,20,-16,0].map(r=>({transform:`translateX(${r<0?-14:r?8:0}px) rotate(${r}deg)`})),3.5,2);
  [[4.1,'b1'],[4.65,'b2'],[5.2,'b1']].forEach(q=>{pop(q[1],q[0]);hide(q[1],q[0]+.36,.1);s('thud',q[0]);wob('p0',q[0],6,.4)});
  cap(5.6,'힘차게 <em>공격해요</em>');sw('f',2,5.6);hop('f',5.7);s('wind',5.6)}}),
崎:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'leaf',w:8.6,at:[72,70]},{s:[3,4,5,6,7,8,9,10],m:'stone',w:7.2,at:[340,150]}],gone:['f','m','wv'],
 bg:H.sky('#d9eefb','#fdfcf8',300)+H.cloud(70,40,.6,'#fff','#c5ddec'),mid:g('m',H.mt(130,200,110,120),{off:1,org:'50% 100%'}),
 front:frog('f',250,46,.3,[D,W,SU])+g('wv','<path d="M0 262q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0V300H0Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3" opacity=".9"/>')+bub('b',326,64,'으, 아찔해!'),
 run({s,cap,mv,sw,grow,turn,pop,A,say,wob}){
  mv('f',[[-120,34],[-120,34]],0,.1);A('f',[{opacity:0},{opacity:1}],.9,.2);A('wv',[0,-12,0,-12,0,-12,0].map(x=>({transform:`translateX(${x}px)`})),.1,7);s('splash',.2);
  cap(.1,'바닷가에 우뚝 선 <i>산(山)</i>');pop('m',.3);s('grow',.3);turn('m',0,1.4,.8);
  cap(2.5,'바다 쪽으로 <em>기이하게(奇)</em>');grow(1,2.5,1.8);mv('p1',[[-90,20],[6,0],[0,0]],2.5,1.4,'ease-out');s('thud',2.8);s('thud',3.5);
  cap(4.4,'툭 튀어나온 바위 곶에 서 보니');mv('f',[[-120,34],[-60,-10],[0,0]],4.4,.7);s('hop',4.4);s('hop',4.8);
  cap(5.6,'파도가 철썩! 정말 <em>험해요</em>');sw('f',2,5.5);say('b',5.6,1.4);s('splash',5.6);wob('f',5.7,6,1)}}),
督:({H,g,frog,bub})=>({T:7.6,parts:[{s:[0,1,2,3,4,5,6,7],m:'wood',w:6.4,at:[74,86]},{s:[8,9,10,11,12],m:'skin',w:7,at:[116,226]}],gone:['f','a','b','ey'],
 bg:bg(H,'#fff4dd','#fffbf2'),
 front:frog('f',344,286,.44,[ad(D,{over:H.MUST}),ad(L,{over:H.MUST}),ad(W,{over:H.MUST})])+frog('a',38,292,.26,[cc(['zz','down'],C1),cc(U,C1)])+frog('b',78,292,.26,[cc(['zz','down'],C3),cc(U,C3)])+g('ey',H.eye(202,222,1.9),{off:1})+bub('h',330,196,'다 보고 있다!')+bub('z',70,250,'쿨쿨','#6b7a8a'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,hop}){
  cap(.1,'일하다 말고 쿨쿨 자는 둘');say('z',.3,1.6);
  cap(1.5,'콧수염 난 <i>작은아버지(叔)</i>가 나타나');walk('f',90,0,1.5,1);grow(0,1.7,1.7);s('thud',2.4);
  cap(3.7,'<em>눈(目)</em>을 부릅뜨고');sw('f',2,3.7);pop('ey',3.7);s('alert',3.7);A('ey',[1,1.35,1.2,1.35,1].map(k=>({transform:`scale(${k})`})),4.1,.8);turn('ey',1,5,1);say('h',4.2,1.7);
  cap(5.5,'제대로 하는지 <em>감독해요</em>');sw('f',1,5.4);sw('a',1,5.2);sw('b',1,5.2);[5.3,5.8,6.3,6.8].forEach(t=>{hop('a',t,14);hop('b',t+.1,14);s('hop',t)})}}),
催:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1],m:'ink',w:8.4,at:[72,90]},{s:[2,3,4,5,6,7,8,9,10,11,12],m:'leaf',w:6.2,at:[334,90]}],gone:['f','a','b','c','m','fw'],
 bg:bg(H,'#efeaff','#fdfbff','#cfe3b0'),mid:g('m',H.mt(228,262,150,190),{off:1,org:'50% 100%'}),
 front:g('fw',H.star(60,50,12)+H.star(110,34,9,'#ff8a7a')+H.star(330,50,12,'#7cc8ff')+H.star(370,96,9),{off:1})+frog('a',30,292,.25,[cc(D,C1),cc(U,C1)])+frog('b',64,284,.25,[cc(D,C2),cc(U,C2)])+frog('c',96,292,.25,[cc(D,C3),cc(U,C3)])+FR(frog)+bub('bb',330,206,'빨리빨리!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,say,hop}){
  cap(.1,'<em>높은(崔)</em> 산에서 축제가 열려요');walk('f',60,0,.1,.7);pop('m',.4);s('grow',.4);turn('m',1,1.5,1.7);
  cap(3.2,'<i>사람(亻)</i>들이 느릿느릿 모이자');grow(0,3.2,.8);['a','b','c'].forEach((k,i)=>walk(k,-120,0,3+i*.1,1.4));
  cap(4.7,'“곧 시작해요, 빨리빨리!”');sw('f',2,4.6);say('bb',4.7,1.8);s('alert',4.7);s('alert',5.4);hop('f',4.8);hop('f',5.4);
  cap(6.1,'이렇게 <em>재촉해요</em>');['a','b','c'].forEach((k,i)=>{sw(k,1,5.2);hop(k,5.3+i*.1,16);hop(k,6+i*.1,16)});pop('fw',6);s('ding',6)}}),
及:({H,g,frog,bub})=>({T:6.8,parts:[{s:[0],m:'ink',w:9,at:[72,120]},{s:[1,2],m:'frog',w:9,at:[334,120]}],gone:['f','a'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0')+'<path d="M0 282H400" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>',
 front:frog('a',352,290,.36,[cc(R,C1),cc(W,C1)])+frog('f',296,290,.36,[R,U])+bub('h',80,206,'기다려!')+bub('b',300,206,'잡았다!'),
 run({s,cap,mv,sw,grow,say,hop}){
  const run=(n,a,b,t,d)=>{const p=[];for(let i=0;i<=8;i++)p.push([a+(b-a)*i/8,i%2?-12:0]);mv(n,p,t,d,'linear')};
  run('a',-420,-150,.1,1.6);mv('f',[[-400,0],[-400,0]],0,.1);cap(.1,'<i>앞사람(人)</i>이 신나게 달려가요');grow(0,.5,1);[.2,.6,1,1.4].forEach(t=>s('hop',t));
  cap(2,'“기다려!” 뒤쫓아 가서');run('a',-150,0,2,2);run('f',-400,-60,2,1.9);say('h',2,1.4);[2.2,2.6,3,3.4].forEach(t=>s('hop',t));
  cap(3.8,'<em>손(又)</em>을 쭉 뻗어 덥석!');grow(1,3.8,.9);mv('p1',[[-50,0],[8,0],[0,0]],3.8,.7);mv('f',[[-60,0],[0,0]],4,.4);s('wind',3.8);s('thud',4.4);sw('a',1,4.4);
  cap(5.2,'드디어 손이 <em>미쳤어요</em>(닿았어요)');sw('f',1,4.8);say('b',4.9,1.6);hop('f',5);s('ding',5)}}),
離:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'wood',w:5.4,at:[72,80]},{s:[11,12,13,14,15,16,17,18],m:'water',w:6.4,at:[334,80]}],gone:['f'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+H.cloud(70,36,.55,'#fff','#c5ddec'),
 front:g('nt','<path d="M96 160Q144 206 194 160Q190 198 144 200Q100 198 96 160Z" fill="#b07a48" stroke="#5e3a1c" stroke-width="4"/><path d="M104 172l70 14M118 186l66 -14" stroke="#5e3a1c" stroke-width="3"/>',{off:1})+g('bd',H.bird(144,146,1),{off:1})+FR(frog)+bub('b',334,206,'잘 가!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,hide,say,hop,mv}){
  cap(.1,'<em>새(隹)</em>가 둥지에서 자랐어요');walk('f',60,0,.1,.7);pop('nt',.4);pop('bd',.7);s('tick',.9);s('tick',1.2);mv('bd',[[0,0],[0,-8],[0,0],[0,-8],[0,0]],1.1,.9);
  cap(2.3,'어느 날 둥지를 <i>떠나(离)</i>');mv('bd',[[0,0],[20,-60],[60,-80],[100,-20]],2.3,1.2);s('wind',2.4);turn('nt',0,2.9,1.6);turn('bd',1,3.7,1.4);
  cap(4.7,'멀리멀리 날아가요');mv('p1',[[0,0],[30,-24,6],[10,-8,-4],[34,-26,6],[0,0]],5.1,1.5);s('wind',5.1);
  cap(5.8,'둥지와 새가 <em>떨어졌어요</em>');sw('f',2,5.2);say('b',5.4,1.6);sw('f',3,6);hop('f',6.1)}}),
摘:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'frog',w:8.4,at:[72,96]},{s:[3,4,5,6,7,8,9,10,11,12,13],m:'leaf',w:6,at:[334,80]}],gone:['f','a0','a1','a2','bk'],
 bg:bg(H,'#fff0f0','#fffafa','#cfe3b0'),
 front:g('bk','<path d="M316 250h64l-8 38h-48z" fill="#d9a066" stroke="#8a5a2c" stroke-width="4" stroke-linejoin="round"/><path d="M320 262h56M322 274h52" stroke="#8a5a2c" stroke-width="2.5"/>',{off:1})+[[214,120],[270,132],[240,196]].map((q,i)=>g('a'+i,`<path d="M${q[0]} ${q[1]+14}q-16 -10 -12 -20q12 -8 24 0q4 10 -12 20z" fill="#ee4a5a" stroke="#8f1d2a" stroke-width="2.5"/><path d="M${q[0]-9} ${q[1]-7}l9 5l9 -5" stroke="#3f8a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`,{off:1})).join('')+FL(frog)+bub('b',74,206,'똑! 땄다!'),
 run({s,cap,walk,sw,grow,pop,mv,say,A,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'빨간 딸기가 주렁주렁 열렸어요');grow(1,.3,1.5);[0,1,2].forEach(i=>{pop('a'+i,1.5+i*.15);s('pop',1.5+i*.15)});pop('bk',1.2);
  cap(2.6,'<i>손(扌)</i>을 쑥 뻗어');sw('f',1,2.6);grow(0,2.6,.9);mv('p0',[[-50,0],[8,0],[0,0]],2.6,.8);s('hop',2.7);
  cap(3.8,'<em>밑동(啇)</em>을 살짝 짚고 똑, 똑!');[[0,128,146],[1,76,130],[2,110,68]].forEach((q,i)=>{const t=4+i*.6;mv('a'+q[0],[[0,0],[q[1]*.5,-30],[q[1],q[2]]],t,.55,'ease-in');mv('p0',[[0,0],[12,0],[0,0]],t-.1,.3);s('pop',t);s('thud',t+.5)});
  cap(5.8,'하나씩 <em>따내요</em>');sw('f',3,5.7);say('b',5.6,1.5);hop('f',5.8);s('ding',5.8)}}),
郎:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'gold',w:7.4,at:[86,90]},{s:[6,7,8],m:'leaf',w:8.4,at:[324,96]}],gone:['f','a','ho','h1','h2','h3'],
 bg:bg(H,'#ffeef3','#fffafc','#cfe3b0'),mid:g('ho',H.house(236,150,.5)+H.house(276,210,.5),{off:1}),
 front:frog('a',46,290,.34,[cc(D,C2,{bow:1}),cc(U,C2,{bow:1})])+frog('f',350,290,.42,['down','waveR','up'].map((p,i)=>[i?'joy':'base',p,{under:'<path d="M100 134L74 122V148ZM100 134L126 122V148Z" fill="#d9302c" stroke="#8f1d1a" stroke-width="3" stroke-linejoin="round"/>',over:H.OHAT}]))+[1,2,3].map(i=>g('h'+i,H.heart(40+i*16,206-i*22,.6+i*.12),{off:1})).join('')+bub('b',70,196,'멋있다!','#d64f80'),
 run({s,cap,walk,sw,grow,turn,pop,say,hop,A,wob}){
  cap(.1,'어느 <em>고을(阝)</em>에');pop('ho',.3);s('pop',.3);turn('ho',1,1.2,.9);
  cap(2.3,'마음씨 <i>좋은(良)</i> 젊은이가 살아요');walk('f',110,0,2.3,1.1);grow(0,2.6,1.4);s('grow',2.6);
  cap(4.2,'척! 모자도 바르게 쓰고 인사하면');sw('f',1,4.2);wob('f',4.3,8);s('tick',4.3);
  cap(5.4,'모두 반하는 멋진 <em>사내</em>예요');sw('a',1,5.2);say('b',5.2,1.6);[1,2,3].forEach(i=>{A('h'+i,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)',offset:.5},{opacity:0,transform:'translateY(-26px)'}],4.7+i*.25,1.6);s('pop',5+i*.2)});sw('f',2,5.6);hop('f',5.7)}}),
振:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.4,at:[72,100]},{s:[3,4,5,6,7,8,9],m:'red',w:7.4,at:[332,90]}],gone:['f','wd'],
 bg:bg(H,'#e3f2fd','#fdfcf8'),mid:g('wd',wind(60),{off:1}),
 front:FR(frog)+bub('b',334,206,'흔들흔들!'),
 run({s,cap,walk,sw,grow,mv,say,A,show,hide,hop}){
  cap(.1,'카에룽이 <i>손(扌)</i>을 번쩍 들고');walk('f',60,0,.1,.7);sw('f',1,.9);grow(0,.8,.9);s('hop',.9);
  cap(2.1,'커다란 <em>용(辰)</em> 깃발을 잡았어요');grow(1,2.1,1.6);s('grow',2.1);
  cap(3.9,'좌우로 크게 휙! 휙!');sw('f',2,3.9);A('p1',[0,16,-16,16,-16,12,-8,0].map(r=>({transform:`rotate(${r}deg)`})),3.9,2.4);A('p0',[0,8,-8,8,-8,6,-4,0].map(r=>({transform:`rotate(${r}deg)`})),3.9,2.4);[3.9,4.6,5.3].forEach(t=>s('wind',t));A('wd',[{opacity:0,transform:'translateX(-30px)'},{opacity:1,transform:'translateX(40px)'},{opacity:0,transform:'translateX(160px)'}],4,2);say('b',4,1.8);
  cap(5.6,'온 힘으로 <em>떨쳐 흔들어요</em>');sw('f',3,5.9);hop('f',6)}})
});

/* N1 Part 4 (献維浜塁邦遣抗雄緊廃) — 2026-12-22 */
Object.assign(window.KTAKE,{
献:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7,8],m:'orange',w:6.4,at:[72,90]},{s:[9,10,11,12],m:'brown',w:8.4,at:[334,90]}],gone:['f','gf','sn'],
 bg:bg(H,'#fff0d0','#fffaf0','#e8d3ad'),
 front:g('sn',H.sun(138,120,34),{off:1})+g('dg',H.beast(236,250,1,'dog'),{off:1})+g('gf','<rect x="292" y="226" width="34" height="28" rx="4" fill="#ff8a7a" stroke="#8f1d1a" stroke-width="3"/><path d="M309 226v28M296 216q13 0 13 10q0 -10 13 -10" stroke="#fff" stroke-width="4" fill="none"/>',{off:1})+frog('f',352,290,.38,[ad(D,{over:H.CROWN}),ad(W,{over:H.CROWN}),ad(U,{over:H.CROWN})])+bub('h',240,166,'받아 주세요!')+bub('b',334,196,'고맙다!'),
 run({s,cap,pop,turn,fly,sw,say,hop,mv,wob}){
  cap(.1,'따뜻한 <i>남쪽(南)</i> 나라에서');pop('sn',.3);s('grow',.3);turn('sn',0,1.2,1.5);
  cap(2.7,'의젓한 <em>개(犬)</em> 한 마리가 와서');fly('dg',[[-260,0],[-190,-10],[-120,0],[-60,-10],[0,0]],2.6,1.2,'linear');[2.7,3.1,3.5].forEach(t=>s('hop',t));sw('f',1,3.6);
  cap(4,'가장 귀한 것을 임금님께');pop('gf',3.9);s('pop',3.9);say('h',4,1.2);mv('dg',[[0,0],[0,4,8],[0,4,8],[0,0]],4.1,1);turn('dg',1,5.1,1);
  cap(5.4,'두 손 모아 <em>바쳐요</em>');mv('gf',[[0,0],[6,-34],[2,22]],5.1,.6);sw('f',2,5.6);say('b',5.6,1.4);hop('f',5.7);s('ding',5.6)}}),
維:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.4,at:[72,90]},{s:[6,7,8,9,10,11,12,13],m:'water',w:7,at:[334,90]}],gone:['f','rp'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+H.cloud(200,30,.5,'#fff','#c5ddec'),
 front:g('rp','<path d="M172 150Q200 190 232 160" stroke="#d9302c" stroke-width="4" fill="none" stroke-linecap="round"/>',{off:1})+g('bd',H.bird(244,140,1.2),{off:1})+FL(frog)+bub('b',74,206,'꽉 잡았어!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,say,mv,hop,hide}){
  walk('f',-80,0,.1,.7);cap(.1,'<em>새(隹)</em>가 자꾸 날아가려고 해서');fly('bd',[[-260,-60],[-120,-90],[0,0]],.1,1.3);s('wind',.3);mv('bd',[[0,0],[16,-22],[0,0],[20,-26],[0,0]],1.5,1);[1.5,2].forEach(t=>s('wind',t));sw('f',2,1.3);
  cap(2.7,'튼튼한 <i>실(糸)</i>로');sw('f',1,2.7);grow(0,2.7,1.5);s('grow',2.7);
  cap(4.2,'살살 매어 두었어요');pop('rp',4.1);s('pop',4.1);turn('bd',1,4.5,1.4);say('b',4.4,1.6);
  cap(5.9,'날아가지 않게 <em>유지해요</em>');mv('p1',[[0,0],[12,-10,3],[0,0],[10,-8,3],[0,0]],5.9,1.2);hide('rp',7,.3);sw('f',3,6);hop('f',6.1)}}),
浜:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'water',w:8.6,at:[72,90]},{s:[3,4,5,6,7,8,9],m:'leaf',w:7.6,at:[332,96]}],gone:['f','a','b','c','wv'],
 bg:H.sky('#d9eefb','#fdfcf8',250)+H.gr(240,'#f4deb0')+H.sun(350,44,20),
 front:g('wv','<path d="M-60 262Q40 236 110 262Q150 282 90 300H-60Z" fill="#7cc8ff" stroke="#fff" stroke-width="5"/>')+['a','b','c'].map((n,i)=>frog(n,166+i*56,284,.34,[['base','down',{col:[C1,C3,C2][i],over:H.HELM}],['joy','waveR',{col:[C1,C3,C2][i],over:H.HELM}]])).join('')+FR(frog)+bub('bb',334,206,'차렷!'),
 run({s,cap,walk,sw,grow,say,A,hop}){
  A('wv',[0,40,0,40,0,40,0].map(x=>({transform:`translateX(${x-30}px)`})),0,7);[.2,2.4,4.6].forEach(t=>s('splash',t));
  cap(.1,'<i>물(氵)</i>이 철썩이는 바닷가에');walk('f',60,0,.1,.7);grow(0,.6,1);
  cap(2.1,'<em>병사(兵)</em>들이 척척 걸어와');['a','b','c'].forEach((n,i)=>walk(n,300,0,1.9,1.6));
  say('bb',3.7,1.3);sw('f',2,3.7);s('alert',3.7);cap(3.9,'나란히 줄을 섰어요');['a','b','c'].forEach((n,i)=>{sw(n,1,3.9);hop(n,3.9+i*.12,14)});grow(1,4.4,1.5);
  cap(5.8,'여기가 바로 <em>물가</em>예요');sw('f',3,5.8);hop('f',5.9);s('ding',5.8)}}),
塁:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7,8],m:'stone',w:6.6,at:[82,96]},{s:[9,10,11],m:'brown',w:8.6,at:[82,226]}],gone:['f','k0','k1','k2'],
 bg:bg(H,'#eef3f8','#fbfdff'),mid:g('so','<path d="M96 262Q200 196 304 262Z" fill="#b07a48" stroke="#5e3a1c" stroke-width="4"/>',{off:1,org:'50% 100%'}),
 front:[[164,176],[236,176],[200,132]].map((q,i)=>g('k'+i,H.stone(q[0],q[1],1.3),{off:1})).join('')+FR(frog,{over:H.HELM})+bub('b',334,206,'아무도 못 와!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,hide,say,hop}){
  cap(.1,'먼저 <em>흙(土)</em>을 두툼하게 쌓고');walk('f',60,0,.1,.7);pop('so',.4);s('thud',.4);turn('so',1,1.4,.9);
  cap(2.6,'그 위에 돌을 <i>겹겹이 쌓아요(田田田)</i>');sw('f',1,2.6);[0,1,2].forEach(i=>{fly('k'+i,[[0,-200],[0,5],[0,0]],2.7+i*.5,.5,'ease-in');s('thud',3.1+i*.5)});[0,1,2].forEach(i=>hide('k'+i,4.4,.4));grow(0,4.3,1.5);
  cap(5.6,'든든한 <em>보루</em> 완성!');sw('f',3,5.7);say('b',5.6,1.5);hop('f',5.8);s('ding',5.7)}}),
邦:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'leaf',w:8.4,at:[72,100]},{s:[4,5,6],m:'red',w:8.4,at:[326,110]}],gone:['f','a','b','ho','fl'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),mid:g('gs',H.sprout(120,256,1)+H.sprout(156,262,1.3)+H.sprout(192,256,1),{off:1,org:'50% 100%'})+g('ho',H.house(262,180,.5)+H.house(236,244,.5)+H.house(292,248,.5),{off:1}),
 front:frog('a',40,292,.28,[cc(U,C1)])+frog('b',76,286,.28,[cc(U,C2)])+FR(frog,{over:H.CROWN})+g('fl',H.flag(352,216,.7,'#ee5a4c'),{off:1,org:'0 100%'}),
 run({s,cap,walk,sw,grow,turn,pop,hop,wob}){
  cap(.1,'풀이 <i>무성하게(丰)</i> 자라는 땅에');walk('f',60,0,.1,.7);walk('a',-90,-90,0,.1);walk('b',-120,-120,0,.1);pop('gs',.4);s('grow',.4);turn('gs',0,1.5,1.1);
  cap(2.8,'집이 하나둘 모여 <em>고을(阝)</em>이 되고');pop('ho',2.8);s('pop',2.8);s('pop',3.1);turn('ho',1,3.8,.9);
  cap(4.8,'사람들이 모여 <em>나라</em>가 됐어요');walk('a',-90,0,4.4,.9);walk('b',-120,0,4.5,1);pop('fl',5.4);wob('fl',5.8,8,1);sw('f',3,5.4);hop('f',5.5);s('ding',5.4)}}),
遣:({H,g,frog,bub})=>({T:7.4,parts:[{s:[10,11,12],m:'gold',w:8.4,at:[72,120]},{s:[0,1,2,3,4,5,6,7,8,9],m:'ink',w:6.2,at:[332,80]}],gone:['f','a','b','c'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:frog('a',160,206,.3,[cc(D,C1,{back:'<rect x="24" y="96" width="30" height="50" rx="8" fill="#c98b4f"/>'}),cc(U,C1)])+frog('b',206,206,.3,[cc(D,C2),cc(U,C2)])+frog('c',252,206,.3,[cc(D,C3),cc(U,C3)])+FL(frog)+bub('bb',72,206,'잘 다녀와!'),
 run({s,cap,walk,sw,grow,say,mv,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'먼 곳에 도와줄 일이 생겼어요');['a','b','c'].forEach((n,i)=>walk(n,-260,0,.5+i*.1,1.4));
  cap(2.2,'<em>무리(㠯)</em>를 모아서');['a','b','c'].forEach((n,i)=>{sw(n,1,2.2);hop(n,2.3+i*.1,14)});grow(1,2.6,1.6);s('pop',2.3);
  cap(4,'쭉 뻗은 <i>길(辶)</i>을 따라');grow(0,4,1.2);s('grow',4);
  cap(5,'임무를 주어 <em>보내요</em>');sw('f',3,4.9);say('bb',5,1.8);['a','b','c'].forEach((n,i)=>walk(n,0,250,4.9+(2-i)*.12,1.8,4));hop('f',5.2);hop('f',5.9)}}),
抗:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[72,96]},{s:[3,4,5,6],m:'iron',w:8.6,at:[330,96]}],gone:['f','wd','v'],
 bg:bg(H,'#e6ebf5','#fbfbff'),mid:g('wd',wind(70),{off:1}),
 front:frog('v',44,290,.44,[cc(['base','reachR'],CR,{over:ANG}),cc(SU,CR)])+frog('f',350,290,.4,[D,L,ad(L,{over:ANG}),U])+bub('b',330,200,'안 밀려!'),
 run({s,cap,walk,sw,grow,mv,say,A,hop}){
  cap(.1,'심술쟁이가 거센 바람을 몰고 와요');walk('v',-90,0,.1,.8);[.8,1.6,3.4].forEach(t=>{s('wind',t);A('wd',[{opacity:0,transform:'translateX(-60px)'},{opacity:.9,transform:'translateX(80px)'},{opacity:0,transform:'translateX(240px)'}],t,1.1)});mv('f',[[0,0],[10,0,14],[2,0,4],[12,0,16],[0,0]],.9,1.4);
  cap(2.4,'하지만 <i>손(扌)</i>을 번쩍 들고');sw('f',2,2.4);grow(0,2.4,.9);s('pop',2.4);
  cap(3.7,'<em>목(亢)</em>을 꼿꼿이 세워');grow(1,3.7,1.1);mv('p1',[[0,30],[0,-6],[0,0]],3.7,.8);s('grow',3.7);
  cap(5,'당당하게 <em>맞서요</em>');say('b',4.9,1.6);s('alert',5);mv('f',[[0,0],[-14,0],[0,0]],5,.4);sw('v',1,5.4);mv('v',[[0,0],[-30,-20,-40],[-150,10,-200]],5.5,.8);sw('f',3,5.9);hop('f',6)}}),
雄:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3],m:'skin',w:8.6,at:[72,96]},{s:[4,5,6,7,8,9,10,11],m:'red',w:7,at:[334,90]}],gone:['f','am'],
 bg:bg(H,'#fff0d0','#fffaf0','#cfe3b0')+H.sun(200,28,14),
 front:g('am','<path d="M92 190V130Q92 108 112 108Q126 108 124 128V146Q150 120 176 146Q186 176 160 190Z" fill="#f7d0aa" stroke="#c99a6a" stroke-width="4" stroke-linejoin="round"/><rect x="86" y="82" width="46" height="36" rx="14" fill="#f7d0aa" stroke="#c99a6a" stroke-width="4"/><path d="M98 84v14M109 83v14M120 84v14" stroke="#c99a6a" stroke-width="3" stroke-linecap="round"/><path d="M138 146q16 -14 28 2" stroke="#c99a6a" stroke-width="3" fill="none"/>',{off:1})+g('ck','<ellipse cx="244" cy="186" rx="38" ry="32" fill="#fff" stroke="#8d8d8d" stroke-width="4"/><path d="M276 176q34 -14 26 -50q-22 6 -36 30z" fill="#3f8a3a" stroke="#2f5f2a" stroke-width="3"/><circle cx="216" cy="146" r="20" fill="#fff" stroke="#8d8d8d" stroke-width="4"/><path d="M204 128q0 -14 8 -10q4 -12 10 0q10 -4 6 12z" fill="#ee3a2c"/><path d="M197 146l-16 6l16 6z" fill="#f0a020"/><circle cx="211" cy="143" r="3.5" fill="#222"/><path d="M232 218v24M252 218v24" stroke="#f0a020" stroke-width="5" stroke-linecap="round"/>',{off:1})+FR(frog)+bub('h',236,112,'꼬끼오!','#a8322a')+bub('b',334,206,'영웅이다!'),
 run({s,cap,walk,sw,turn,pop,fly,say,A,hop,wob}){
  cap(.1,'불끈! <i>팔뚝(厷)</i>이 굵고');walk('f',60,0,.1,.7);pop('am',.4);wob('am',.9,5);s('thud',.5);turn('am',0,1.6,.9);
  cap(2.7,'목청도 우렁찬 <em>새(隹)</em>가 나타나');fly('ck',[[160,0],[110,-10],[60,0],[20,-10],[0,0]],2.6,1,'linear');s('hop',2.7);s('hop',3.1);
  say('h',3.8,1.2);A('ck',[{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],3.8,.7);s('alert',3.8);sw('f',2,3.8);turn('ck',1,4.7,1.2);
  cap(5.4,'바로 씩씩한 <em>수컷</em>, 영웅이에요');sw('f',3,5.5);say('b',5.5,1.5);hop('f',5.6);s('ding',5.5)}}),
緊:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2,3,4,5,6],m:'violet',w:5.8,at:[84,70]},{s:[7,8],m:'skin',w:8,at:[324,80]},{s:[9,10,11,12,13,14],m:'red',w:6.4,at:[84,224]}],gone:['f','a','rp'],
 bg:bg(H,'#f1e9ff','#fdfbff'),
 front:frog('a',46,290,.36,[cc(D,C3,{over:H.OHAT}),cc(R,C3,{over:H.OHAT})])+FR(frog)+g('rp','<path d="M70 268H326" stroke="#d9302c" stroke-width="5" stroke-linecap="round"/>',{off:1})+bub('b',330,204,'팽팽해!'),
 run({s,cap,walk,sw,grow,pop,mv,A,say,hop,hide}){
  cap(.1,'<i>신하(臣)</i>가 나서서');walk('a',-80,0,.1,.7);walk('f',70,0,.1,.7);grow(0,.6,1.2);s('pop',.7);
  cap(2.2,'<em>손(又)</em>으로 꽉 붙잡고');sw('a',1,2.2);sw('f',1,2.2);grow(1,2.2,.8);s('hop',2.2);
  cap(3.4,'<i>실(糸)</i>을 양쪽에서 잡아당겨요');A('rp',[{opacity:1,transform:'scaleX(.2)'},{opacity:1,transform:'scaleX(1)'}],3.4,.5);grow(2,3.6,1.3);s('grow',3.5);
  cap(5.1,'팽팽! <em>긴장</em>되는 순간');sw('f',2,5);say('b',5.1,1.6);A('rp',[0,-3,3,-3,3,-3,3,0].map(y=>({opacity:1,transform:`translateY(${y}px)`})),5,1.6);mv('f',[[0,0],[8,0,8],[2,0,2],[9,0,9],[0,0]],5,1.6);mv('a',[[0,0],[-8,0,-8],[-2,0,-2],[-9,0,-9],[0,0]],5,1.6);A('p2',[0,2,-2,2,-2,0].map(x=>({transform:`translateX(${x}px)`})),5.2,1.2);[5,5.5,6].forEach(t=>s('tick',t));hide('rp',6.9,.3)}}),
廃:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'wood',w:8.6,at:[72,90]},{s:[3,4,5,6,7,8,9,10,11],m:'red',w:6.6,at:[334,130]}],gone:['f','k0','k1','k2'],
 bg:bg(H,'#ececf2','#fbfbfd','#cfc6b8'),mid:g('ho',H.house(210,262,1.25,'#efe6d6','#a89a8a'),{off:1,org:'50% 100%'}),
 front:g('bm',boom(216,190,74),{off:1})+[[110,70],[300,60],[64,170]].map((q,i)=>g('k'+i,H.cloud(q[0],q[1],.5,'#b9b9c4','#8d8d9c'),{off:1})).join('')+FR(frog)+bub('b',334,204,'이젠 못 써…'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,A,wob}){
  cap(.1,'오래되어 삐걱대는 <i>집(广)</i>');walk('f',60,0,.1,.7);pop('ho',.3);wob('ho',.9,3);s('thud',.9);turn('ho',0,1.7,1);
  cap(3,'갑자기 펑! 하고 <em>터져(発)</em>');sw('f',2,3);pop('bm',3);s('thud',3);s('wind',3);wob('p0',3.1,5,.8);turn('bm',1,3.6,1.3);
  [0,1,2].forEach(i=>A('k'+i,[{opacity:0,transform:'scale(.3)'},{opacity:.9,transform:'scale(1.2)',offset:.3},{opacity:.7,transform:'translateY(-16px) scale(1.4)'}],3.2+i*.15,2.4));
  cap(5.2,'아무도 안 쓰게 <em>폐했어요</em>');sw('f',1,5.2);say('b',5.3,1.6);s('sad',5.3)}})
});

/* N1 Part 5 (江僚吉踏壊債儀継狙闘) — 2026-12-22 */
Object.assign(window.KTAKE,{
江:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'water',w:8.8,at:[74,100]},{s:[3,4,5],m:'stone',w:9,at:[332,96]}],gone:['f','bt','rv'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+H.mt(330,262,120,70,'#a5d08a','#7cae62'),
 front:g('rv','<path d="M-60 268q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V300H-60Z" fill="#7cc8ff" stroke="#3d9be0" stroke-width="3"/>',{off:1})+g('bt',H.F(60,268,.3,'joy','waveR')+'<path d="M24 262h72l-12 24h-48z" fill="#c98b4f" stroke="#6b4a36" stroke-width="4" stroke-linejoin="round"/>',{off:1})+frog('f',350,290,.36,[ad(D,{over:H.HELM}),ad(L,{over:H.HELM}),ad(W,{over:H.HELM}),ad(U,{over:H.HELM})])+bub('b',330,206,'물길 완성!','#2f78b8'),
 run({s,cap,walk,sw,grow,show,A,say,mv,hop}){
  cap(.1,'<i>물(氵)</i>이 제멋대로 흘러서');walk('f',60,0,.1,.7);grow(0,.4,1.1);[.5,.9,1.3].forEach(t=>s('splash',t));
  cap(2,'솜씨 좋은 <em>장인(工)</em>이 돌을 쌓아');sw('f',1,2);grow(1,2,1.5);[2.1,2.6,3.1].forEach(t=>s('thud',t));
  cap(3.8,'물길을 반듯하게 다듬었더니');show('rv',3.8,.6);A('rv',[{transform:'translateX(-40px)'},{transform:'translateX(20px)'}],3.8,4,'linear');s('splash',3.9);
  cap(5,'배가 다니는 큰 <em>강</em>이 됐어요');show('bt',4.4,.1);mv('bt',[[-100,0],[-20,-3],[60,0],[140,-3],[200,0]],4.4,2.4,'linear');sw('f',3,5);say('b',5.2,1.5);hop('f',5.3);s('ding',5.2)}}),
僚:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1],m:'ink',w:8.4,at:[70,90]},{s:[2,3,4,5,6,7,8,9,10,11,12,13],m:'orange',w:5.8,at:[334,90]}],gone:['f','a','fr'],
 bg:H.sky('#cfd4f0','#f3f0ff',262)+H.moon(350,50,16)+H.gr(262,'#c9c2dc'),
 mid:g('fr',H.flame(222,250,1.3),{off:1,org:'50% 100%'}),
 front:frog('a',46,290,.36,[cc(D,C1),cc(U,C1)])+FR(frog)+bub('b',330,206,'우린 한 팀!')+bub('h',74,206,'같이 하자!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,hop}){
  cap(.1,'깜깜한 밤, 일하러 온 <i>사람(亻)</i>');walk('a',-80,0,.1,.7);grow(0,.7,.9);
  cap(2,'<em>횃불(尞)</em>을 활활 밝히고');walk('f',60,0,1.9,.7);pop('fr',2.1);A('fr',[1,1.1,.94,1.1,1].map(k=>({opacity:1,transform:`scaleY(${k})`})),2.5,.9);s('wind',2.1);turn('fr',1,3.4,1.5);
  cap(4.1,'“같이 하자!” 서로 도우니');say('h',4.1,1.4);sw('a',1,4.1);hop('a',4.2);
  cap(5.5,'든든한 <em>동료</em>예요');sw('f',3,5.4);say('b',5.4,1.6);hop('f',5.6);hop('a',5.6);s('ding',5.5)}}),
吉:({H,g,frog,bub})=>({T:6.8,parts:[{s:[0,1,2],m:'ink',w:9,at:[74,60]},{s:[3,4,5],m:'red',w:8.6,at:[110,226]}],gone:['f','st','a'],
 bg:bg(H,'#fff4d6','#fffaf0'),
 front:frog('f',350,290,.42,[ad(D,{over:H.OHAT}),ad(['wow','up'],{over:H.OHAT}),ad(U,{over:H.OHAT})])+frog('a',48,290,.34,[cc(SD,C2),cc(U,C2)])+g('st',H.star(70,130,11)+H.star(330,60,12)+H.star(300,190,9,'#ff8a7a')+H.star(40,190,8,'#7cc8ff')+H.star(360,140,9),{off:1})+bub('b',318,196,'꼭 합격할 거야!'),
 run({s,cap,walk,sw,grow,pop,say,A,hop,wob}){
  cap(.1,'지혜로운 <i>선비(士)</i>가');walk('f',70,0,.1,.8);grow(0,.6,1.1);s('pop',.7);
  cap(2,'<em>입(口)</em>을 열어');grow(1,2,.9);A('p1',[{transform:'scale(1,1)'},{transform:'scale(1.06,1.2)'},{transform:'scale(1,.9)'},{transform:'scale(1.06,1.2)'},{transform:'scale(1,1)'}],3,1.4);
  cap(3.1,'“꼭 합격할 거야!” 좋은 말을 해 주니');sw('f',1,3.1);say('b',3.1,2.2);[3.1,3.5,3.9].forEach(t=>s('pop',t));
  cap(5.1,'좋은 일이 생겨요. <em>길해요!</em>');sw('a',1,4.7);hop('a',4.8);pop('st',5);wob('st',5.4,4);sw('f',2,5.1);hop('f',5.3);s('ding',5.1)}}),
踏:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'skin',w:6.8,at:[70,100]},{s:[7,8,9,10,11,12,13,14],m:'violet',w:6.8,at:[334,70]}],gone:['f','gp','sp'],
 bg:bg(H,'#f6ecff','#fdfaff','#cfe3b0'),
 mid:g('gp',[[204,236],[228,230],[254,234],[280,238],[216,214],[242,210],[268,216],[230,192],[256,194]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="14" fill="#a97fe6" stroke="#6a45ad" stroke-width="3"/>`).join('')+'<path d="M176 226h132l-12 38H188z" fill="#c98b4f" stroke="#6b4a36" stroke-width="4" stroke-linejoin="round"/>',{off:1,org:'50% 100%'}),
 front:frog('f',350,290,.4,[D,U,W])+g('sp',[[180,170],[304,176],[164,204],[318,212]].map(q=>H.drop(q[0],q[1],.8,'#a97fe6')).join(''),{off:1})+bub('b',330,60,'꾹! 꾹!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,A,hop}){
  cap(.1,'포도가 통에 한가득 있어요');walk('f',60,0,.1,.7);pop('gp',.5);s('pop',.5);
  cap(1.6,'<i>발(足)</i>을 번쩍 들어');grow(0,1.6,1.3);mv('p0',[[0,-40],[0,-50],[0,6],[0,0]],1.8,1.3);s('thud',2.9);
  cap(3,'폴짝 올라가 꾹! 꾹!');mv('f',[[0,0],[-60,-170],[-106,-104]],3,.6);[3.6,4.1,4.6].forEach(t=>{s('thud',t);s('splash',t);A('gp',[{opacity:1,transform:'scaleY(1)'},{opacity:1,transform:'scaleY(.8)'},{opacity:1,transform:'scaleY(.94)'}],t,.35);A('sp',[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.1)'},{opacity:0,transform:'scale(1.3)'}],t,.4)});mv('f',[[-106,-104],[-106,-150],[-106,-100],[-106,-146],[-106,-98]],3.65,.95);sw('f',1,3.6);say('b',3.6,1.6);
  mv('f',[[-106,-98],[-50,-130],[0,0]],4.9,.6);s('hop',4.9);turn('gp',1,4.9,1.4);cap(5.2,'이렇게 발로 <em>밟아요</em>');hop('f',6)}}),
壊:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'brown',w:8.6,at:[70,110]},{s:[3,4,5,6,7,8,9,10,11,12,13,14,15],m:'orange',w:5.6,at:[334,90]}],gone:['f','k0','k1','k2','k3'],
 bg:bg(H,'#fdf1e4','#fffaf5'),
 mid:g('tw',[[176,226],[214,226],[252,226],[194,194],[234,194],[214,162]].map(q=>H.bx(q[0],q[1],38,32,'#d99a62','#8a5a2c',4)).join(''),{off:1,org:'50% 100%'}),
 front:[[190,170],[244,150],[280,200],[160,210]].map((q,i)=>g('k'+i,H.stone(q[0],q[1],.55,'#c98b4f'),{off:1})).join('')+FR(frog)+bub('b',326,206,'와르르!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,A}){
  cap(.1,'<i>흙(土)</i>벽돌을 차곡차곡 쌓아');walk('f',60,0,.1,.7);grow(0,.4,.9);[.4,.8,1.2].forEach(t=>s('thud',t));pop('tw',1);
  cap(2,'소중한 것을 <em>품고(褱)</em> 있었는데');sw('f',3,2);s('pop',2);
  cap(3.4,'흔들흔들… 어, 어?');wob('tw',3.3,5,1.1);sw('f',2,3.4);s('alert',3.6);
  cap(4.6,'와르르! <em>무너졌어요</em>');turn('tw',1,4.5,1.6);say('b',4.6,1.7);[0,1,2,3].forEach(i=>{A('k'+i,[{opacity:1,transform:'translate(0,0) rotate(0)'},{opacity:1,transform:`translate(${[-50,30,50,-60][i]}px,${[90,110,60,56][i]}px) rotate(${i%2?200:-200}deg)`}],4.5+i*.1,.8,'ease-in');s('thud',5.1+i*.12)});A('p1',[0,4,-4,4,-3,0].map(x=>({transform:`translateX(${x}px) rotate(${x*.6}deg)`})),4.8,1.3);s('wind',4.6)}}),
債:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1],m:'ink',w:8.6,at:[72,96]},{s:[2,3,4,5,6,7,8,9,10,11,12],m:'gold',w:6.2,at:[334,80]}],gone:['f','v','mo'],
 bg:bg(H,'#eceff6','#fbfcff'),
 front:frog('f',46,290,.36,[D,SD,SU])+frog('v',346,290,.44,[cc(D,CR,{over:ANG+H.OHAT}),cc(L,CR,{over:ANG+H.OHAT}),cc(['base','up'],CR,{over:ANG+H.OHAT})])+g('mo',H.money(228,150,1.4),{off:1})+bub('h',80,206,'다음에 꼭…')+bub('m',314,196,'돈 갚아!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,wob,hop}){
  cap(.1,'돈을 빌려 쓴 <i>사람(亻)</i>이 있어요');walk('f',-80,0,.1,.7);grow(0,.5,.9);pop('mo',.9);wob('mo',1.3,8);s('pop',.9);
  cap(2.3,'“돈 갚아!” 무섭게');walk('v',100,0,2.1,.8);sw('v',2,3);say('m',3,1.7);s('alert',3);s('alert',3.8);sw('f',1,3);mv('f',[[0,0],[-5,0],[5,0],[-5,0],[0,0]],3.2,.6);
  cap(3.9,'<em>꾸짖는(責)</em> 소리를 들어요');turn('mo',1,3.6,1.8);
  cap(5.4,'갚아야 할 돈, <em>빚</em>이에요');sw('v',1,5);sw('f',2,5.2);say('h',5.2,1.7);s('sad',5.3)}}),
儀:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1],m:'frog',w:8.6,at:[70,100]},{s:[2,3,4,5,6,7,8,9,10,11,12,13,14],m:'gold',w:5.8,at:[334,80]}],gone:['f','a'],
 bg:bg(H,'#fff6e2','#fffbf2'),
 front:FL(frog)+frog('a',352,290,.36,[cc(D,C1),cc(U,C1)])+bub('h',84,206,'안녕하세요!')+bub('b',326,206,'반갑습니다!','#2f78b8'),
 run({s,cap,walk,sw,grow,say,mv,hop}){
  cap(.1,'단정한 <i>사람(亻)</i>이 걸어와서');walk('f',-80,0,.1,.8);grow(0,.6,1);
  cap(2,'<em>옳은(義)</em> 몸가짐으로 바르게 서요');grow(1,2,1.9);[2.1,2.7,3.3].forEach(t=>s('pop',t));sw('f',3,2);hop('f',2.1);
  cap(4.1,'허리 숙여 “안녕하세요!”');sw('f',0,4);mv('f',[[0,0,0],[0,2,34],[0,2,34],[0,0,0]],4.1,1.3);say('h',4.1,1.5);s('tick',4.1);
  cap(5.5,'이것이 바른 <em>거동</em>, 예의예요');mv('a',[[0,0,0],[0,2,-34],[0,2,-34],[0,0,0]],5.1,1.2);say('b',5.3,1.6);s('tick',5.1);sw('f',3,5.6);s('ding',5.9)}}),
継:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.6,at:[70,90]},{s:[6,7,8,9,10,11,12],m:'pink',w:6.8,at:[334,80]}],gone:['f','kn'],
 bg:bg(H,'#e8f6ec','#fbfdfb'),
 front:g('r1','<path d="M58 150H196" stroke="#d9302c" stroke-width="7" stroke-linecap="round"/>',{off:1,org:'0 50%'})+g('r2','<path d="M204 150H342" stroke="#ff8fb0" stroke-width="7" stroke-linecap="round"/>',{off:1,org:'100% 50%'})+g('kn','<path d="M182 160q-16 -18 0 -20q14 0 16 18q2 -18 16 -18q16 2 0 20q-16 8 -32 0z" fill="#ffd34d" stroke="#a87400" stroke-width="3.5"/>',{off:1})+FR(frog)+bub('h',334,206,'앗, 끊겼다!')+bub('b',334,206,'이었다!'),
 run({s,cap,walk,sw,grow,show,A,pop,hide,say,mv,hop}){
  cap(.1,'길게 뻗은 줄이 있었는데');walk('f',60,0,.1,.7);show('r1',.2);show('r2',.2);
  cap(1.6,'툭! <em>끊어졌어요(㡭)</em>');mv('r1',[[0,0],[-24,20,14],[-20,16,10]],1.6,.5);mv('r2',[[0,0],[24,20,-14],[20,16,-10]],1.6,.5);s('thud',1.6);sw('f',2,1.6);say('h',1.7,1.3);
  hide('r2',2.9,.4);mv('p1',[[24,0],[24,0]],0,.1);grow(1,2.9,1.2);
  cap(3.6,'끊긴 자리에 <i>실(糸)</i>을 가져와');hide('r1',3.4,.4);sw('f',1,3.4);mv('p0',[[-24,0],[-24,0]],0,.1);grow(0,3.6,1.2);s('grow',3.6);
  cap(5.1,'꽁꽁 묶어 <em>이어요</em>');mv('p0',[[-24,0],[4,0],[0,0]],5,.5);mv('p1',[[24,0],[-4,0],[0,0]],5,.5);pop('kn',5.3);s('pop',5.3);sw('f',3,5.4);say('b',5.4,1.5);hop('f',5.5);s('ding',5.5)}}),
狙:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'brown',w:8.6,at:[72,90]},{s:[3,4,5,6,7],m:'gold',w:8.2,at:[336,80]}],gone:['f','tg'],
 bg:bg(H,'#fff0e2','#fffaf4','#cfe3b0'),
 front:g('dg',H.beast(124,262,.95,'dog'),{off:1})+g('mt','<ellipse cx="246" cy="170" rx="40" ry="28" fill="#c9704a" stroke="#6b2f1a" stroke-width="4"/><path d="M280 184l28 18" stroke="#fff4e0" stroke-width="13" stroke-linecap="round"/><circle cx="310" cy="198" r="7" fill="#fff4e0"/><circle cx="306" cy="208" r="7" fill="#fff4e0"/>',{off:1})+g('tg','<circle cx="242" cy="165" r="46" fill="none" stroke="#d9302c" stroke-width="5"/><path d="M242 104v34M242 192v34M181 165h34M269 165h34" stroke="#d9302c" stroke-width="5" stroke-linecap="round"/>',{off:1})+FR(frog)+bub('b',330,206,'또 왔네!'),
 run({s,cap,walk,sw,turn,fly,pop,A,say,mv,hide,hop}){
  cap(.1,'맛있는 고기가 놓여 있어요');walk('f',60,0,.1,.7);pop('mt',.3);s('pop',.3);
  cap(1.5,'<i>개(犭)</i>가 살금살금 다가와');fly('dg',[[-160,0],[-110,3],[-70,0],[-30,3],[0,0]],1.5,1.5,'linear');[1.6,2,2.4,2.8].forEach(t=>s('tick',t));
  cap(3.2,'<em>또(且)</em> 고기를 바라보며');sw('f',1,3.1);say('b',3.2,1.4);turn('dg',0,3.4,1);turn('mt',1,4.2,1.1);
  cap(5,'눈을 떼지 않고 <em>노려요</em>');A('tg',[{opacity:0,transform:'translate(-50px,-20px) scale(1.7)'},{opacity:1,transform:'translate(30px,20px) scale(1.4)'},{opacity:1,transform:'translate(-10px,0) scale(1.1)'},{opacity:1,transform:'translate(0,0) scale(1)'}],4.8,1.3);s('tick',5.2);s('alert',6);sw('f',2,6)}}),
闘:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7],m:'wood',w:6.4,at:[80,90]},{s:[8,9,10,11,12,13,14],m:'leaf',w:5,at:[80,190]},{s:[15,16,17],m:'red',w:6.6,at:[326,190]}],gone:['f','bm','a','b'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:frog('a',168,250,.42,[['base','reachR',{over:ANG}],['wow','reachR',{over:ANG}]])+frog('b',238,250,.42,[cc(L,C1,{over:ANG}),cc(['wow','reachL'],C1,{over:ANG})])+g('bm',boom(203,206,26),{off:1})+frog('f',350,290,.34,[cc(D,C3,{over:H.OHAT}),cc(W,C3,{over:H.OHAT}),cc(U,C3,{over:H.OHAT})])+bub('h',336,212,'시작!'),
 run({s,cap,walk,sw,grow,pop,hide,say,mv,hop}){
  cap(.1,'<i>문(門)</i> 안에 씨름판이 열렸어요');walk('f',60,0,.1,.7);grow(0,.3,1.5);[.4,.9,1.4].forEach(t=>s('thud',t));
  walk('a',-230,-14,1.7,.9);walk('b',230,14,1.7,.9);
  cap(2.7,'“시작!” 서로 <i>손(寸)</i>을 맞대고');sw('f',1,2.7);say('h',2.7,1.1);s('alert',2.7);sw('a',1,3);sw('b',1,3);
  mv('a',[[-14,0],[0,0],[-14,0],[4,0],[-10,0],[0,0]],3,1.7);mv('b',[[14,0],[0,0],[-2,0],[16,0],[4,0],[0,0]],3,1.7);[3.3,3.9,4.5].forEach(t=>{pop('bm',t);hide('bm',t+.35,.1);s('thud',t)});
  cap(4.7,'<em>콩(豆)</em>알 같은 땀을 흘리며 <em>싸워요</em>');hide('a',4.9,.4);hide('b',4.9,.4);grow(1,4.8,1.2);grow(2,5.3,.8);s('wind',4.9);sw('f',2,6);hop('f',6.1)}})
});
}
