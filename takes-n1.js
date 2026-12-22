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
