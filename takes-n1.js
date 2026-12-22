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
const C1=['#7cc8ff','#2f78b8'],C2=['#ffb3c7','#d64f80'],C3=['#ffd34d','#b8862a'],CR=['#ff8a7a','#a8322a'],CV2=['#c3a2f5','#6a45ad'];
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

/* 자주 쓰는 소품 */
const O1={off:1},OB={off:1,org:'50% 100%'};
const shine=(H,q)=>q.map(p=>H.spark(p[0],p[1],p[2]||10,'#ffe680')).join('');
const word=(x,y,t,c,z)=>`<text x="${x}" y="${y}" font-size="${z||22}" font-weight="800" text-anchor="middle" fill="${c}" font-family="Noto Sans KR,sans-serif">${t}</text>`;
const tear=(H,x,y)=>H.drop(x,y,.6);
const rope=(d,c,w)=>`<path d="${d}" stroke="${c||'#d9302c'}" stroke-width="${w||5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const box=(x,y,w,h,f,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${f}" stroke="${o}" stroke-width="3.5"/>`;

/* N1 Part 6 (葬避逮迫惑崩聴脱患締) — 2026-12-22 */
Object.assign(window.KTAKE,{
葬:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2],m:'leaf',w:7.4,at:[84,60]},{s:[3,4,5,6,7,8],m:'stone',w:7.2,at:[84,150]},{s:[9,10,11],m:'skin',w:7.6,at:[84,236]}],gone:['f','a','fl'],
 bg:H.sky('#dfe3f2','#f8f6f4',262)+H.cloud(70,40,.6,'#fff','#c9cde0')+H.gr(262,'#c4d6ae'),
 mid:g('tm','<path d="M172 214v-62q0 -34 34 -34q34 0 34 34v62z" fill="#cfcac0" stroke="#6f6a62" stroke-width="4"/><path d="M190 152h32M190 168h32" stroke="#8f8a82" stroke-width="4" stroke-linecap="round"/>',OB),
 front:frog('a',48,290,.34,[cc(SD,C1),cc(D,C1)])+frog('f',350,290,.36,[SD,L,D])+g('fl',[[306,268],[322,262],[76,268]].map(q=>`<path d="M${q[0]} ${q[1]+18}v-16" stroke="#3f8a3a" stroke-width="3"/><circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#fff" stroke="#c3a2f5" stroke-width="3"/><circle cx="${q[0]}" cy="${q[1]}" r="2.5" fill="#ffd34d"/>`).join(''),O1)+bub('b',324,206,'편히 쉬세요'),
 run({s,cap,walk,sw,grow,turn,pop,mv}){
  cap(.1,'세상을 떠난 <em>죽은(死)</em> 이를 위해');walk('f',70,0,.1,.9);walk('a',-80,0,.1,.9);pop('tm',.6);s('sad',.7);turn('tm',1,1.8,1.3);
  cap(3.3,'포근한 <i>풀(艹)</i>을 덮어 주고');grow(0,3.3,1);mv('p0',[[0,-40],[0,0]],3.3,1);s('wind',3.4);
  cap(4.7,'<i>두 손(廾)</i>을 모아 정성껏 묻으며');sw('f',1,4.6);grow(2,4.7,1);mv('p2',[[0,36],[0,0]],4.7,.9);
  cap(6,'조용히 <em>장사 지내요</em>');sw('f',2,5.9);pop('fl',5.9);s('tick',5.9);mv('f',[[0,0,0],[0,2,-20],[0,2,-20],[0,0,0]],6.1,1.2);mv('a',[[0,0,0],[0,2,20],[0,2,20],[0,0,0]],6.1,1.2)}}),
避:({H,g,frog,bub})=>({T:7.2,parts:[{s:[13,14,15],m:'gold',w:8.4,at:[70,120]},{s:[0,1,2,3,4,5,6,7,8,9,10,11,12],m:'red',w:5.8,at:[332,76]}],gone:['f','k'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('k',H.stone(226,150,1.5),O1)+frog('f',50,290,.36,[R,W,U])+bub('h',86,206,'으악, 돌이다!')+bub('b',318,206,'휴, 피했다!'),
 run({s,cap,walk,sw,grow,turn,fly,mv,say,hop}){
  cap(.1,'<i>길(辶)</i>을 걷고 있는데');walk('f',-80,0,.1,.8);grow(0,.4,1.3);s('grow',.4);
  cap(2,'커다란 돌이 데굴데굴!');fly('k',[[190,-60,300],[90,-10,120],[0,0,0]],2,1,'ease-out');s('thud',2.4);s('thud',2.9);sw('f',1,2.2);say('h',2.2,1.4);s('alert',2.2);
  cap(3.7,'재빨리 <em>물리치고(辟)</em>');turn('k',1,3.7,1.6);s('wind',3.7);
  cap(5.2,'빙 돌아 폴짝! <em>피했어요</em>');sw('f',0,4.8);mv('f',[[0,0],[80,-30],[190,-16],[300,0]],5,.9);s('hop',5);s('hop',5.5);sw('f',2,5.9);say('b',5.8,1.4);s('ding',5.9)}}),
逮:({H,g,frog,bub})=>({T:7.2,parts:[{s:[8,9,10],m:'gold',w:8.4,at:[70,120]},{s:[0,1,2,3,4,5,6,7],m:'skin',w:7,at:[336,104]}],gone:['f','a'],
 bg:H.sky('#cdd6f0','#f1f0fa',262)+H.moon(350,44,15)+H.gr(262,'#c9c6dc'),
 front:frog('a',340,290,.38,[cc(R,CR,{over:'<path d="M34 64h132v30H34z" fill="#333"/><circle cx="64" cy="80" r="11" fill="#fff"/><circle cx="136" cy="80" r="11" fill="#fff"/><circle cx="66" cy="81" r="5" fill="#222"/><circle cx="138" cy="81" r="5" fill="#222"/>'}),cc(SU,CR)])+frog('f',290,290,.38,[ad(R,{over:H.OHAT}),ad(U,{over:H.OHAT})])+bub('h',84,206,'거기 서라!')+bub('b',300,206,'잡았다!'),
 run({s,cap,grow,mv,say,sw,hop}){
  const rn=(n,a,b,t,d)=>{const p=[];for(let i=0;i<=8;i++)p.push([a+(b-a)*i/8,i%2?-11:0]);mv(n,p,t,d,'linear')};
  mv('f',[[-400,0],[-400,0]],0,.1);cap(.1,'도둑이 밤<i>길(辶)</i>을 달아나요');rn('a',-400,-120,.1,1.7);grow(0,.4,1.4);[.2,.6,1,1.4].forEach(t=>s('hop',t));
  cap(2.1,'“거기 서라!”');say('h',2.1,1.5);s('alert',2.1);rn('a',-120,0,2.1,1.8);rn('f',-400,-60,2.1,1.8);
  cap(3.7,'쭉 뻗은 손이 마침내 <em>미쳐(隶)</em>');grow(1,3.7,1.5);mv('p1',[[-60,0],[6,0],[0,0]],3.7,1);mv('f',[[-60,0],[0,0]],4.2,.4);s('thud',4.6);sw('a',1,4.6);
  cap(5.4,'꼼짝 마! <em>붙잡았어요</em>');sw('f',1,5.1);say('b',5.2,1.6);hop('f',5.3);s('ding',5.3)}}),
迫:({H,g,frog,bub})=>({T:7,parts:[{s:[5,6,7],m:'gold',w:8.6,at:[70,120]},{s:[0,1,2,3,4],m:'wool',w:8.6,at:[320,80]}],gone:['f','gh'],
 bg:H.sky('#c9cfe8','#eceaf5',262)+H.gr(262,'#bdbad2'),
 front:g('gh','<path d="M200 220V140Q200 96 240 96Q280 96 280 140V220q-10 -12 -20 0q-10 -12 -20 0q-10 -12 -20 0q-10 -12 -20 0z" fill="#fff" stroke="#8d8d8d" stroke-width="4" stroke-linejoin="round"/><circle cx="226" cy="142" r="6" fill="#333"/><circle cx="254" cy="142" r="6" fill="#333"/><ellipse cx="240" cy="164" rx="8" ry="10" fill="#333"/>',{off:1})+frog('f',350,290,.36,[D,W,SU])+bub('b',330,206,'오지 마!'),
 run({s,cap,walk,sw,grow,turn,A,say,mv}){
  cap(.1,'어두운 <i>길(辶)</i> 저 끝에서');walk('f',60,0,.1,.7);grow(0,.4,1.4);s('grow',.4);
  cap(2.1,'<em>하얀(白)</em> 것이 점점');A('gh',[{opacity:0,transform:'translate(-120px,-40px) scale(.15)'},{opacity:1,transform:'translate(-60px,-24px) scale(.45)'},{opacity:1,transform:'translate(0,0) scale(1)'}],2.1,2);[2.2,2.8,3.4].forEach(t=>s('thud',t));sw('f',1,2.8);
  turn('gh',1,4.3,1.1);cap(4.3,'코앞까지 다가왔어요!');sw('f',2,4.3);say('b',4.4,1.6);s('alert',4.4);
  cap(5.6,'위험이 <em>닥쳐요</em>');A('p1',[{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],5.4,1.3);mv('f',[[0,0],[-4,0],[4,0],[-4,0],[4,0],[0,0]],5.5,1)}}),
惑:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7],m:'violet',w:7,at:[76,90]},{s:[8,9,10,11],m:'pink',w:8,at:[70,214]}],gone:['f','c1','c2','q'],
 bg:bg(H,'#f1e9ff','#fdfbff'),
 front:g('c1',H.fish(120,150,1,'#ff9a5a'),O1)+g('c2',H.fish(280,150,1,'#7cc8ff'),O1)+g('ht',H.heart(200,212,2),O1)+g('q',word(330,120,'?','#7a4fc0',40)+word(70,140,'?','#7a4fc0',32)+word(360,170,'?','#7a4fc0',28),O1)+FR(frog)+bub('h',326,206,'이걸까, 저걸까'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,wob,mv}){
  cap(.1,'빨간 물고기? 파란 물고기?');walk('f',60,0,.1,.7);pop('c1',.5);pop('c2',.8);s('pop',.5);s('pop',.8);
  cap(1.9,'“<i>혹시(或)</i> 이쪽이 더 좋을까?”');sw('f',1,1.9);say('h',2,1.8);hide('c1',2.3,.4);hide('c2',2.3,.4);grow(0,2.2,1.5);s('grow',2.3);
  cap(3.9,'<em>마음(心)</em>이 이리 갔다 저리 갔다');pop('ht',3.8);mv('ht',[[0,0],[-60,0],[60,0],[-50,0],[0,0]],4.1,.9);turn('ht',1,4.9,1);s('wind',4.1);
  cap(5.5,'뱅글뱅글, 헷갈려서 <em>미혹돼요</em>');sw('f',2,5.4);pop('q',5.4);wob('q',5.7,12,1.2);wob('f',5.6,14,1.3);wob('p0',5.6,4,1.2);s('sad',5.6)}}),
崩:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'leaf',w:7.6,at:[90,70]},{s:[3,4,5,6,7,8,9,10],m:'brown',w:7,at:[72,190]}],gone:['f','k0','k1','k2','k3'],
 bg:bg(H,'#e3f2fd','#fdfcf8'),mid:g('m',H.mt(200,262,230,200),OB),
 front:[[150,120],[250,120],[190,90],[230,160]].map((q,i)=>g('k'+i,H.stone(q[0],q[1],.6,'#b07a48'),O1)).join('')+FR(frog)+bub('b',326,206,'무너진다!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,A}){
  cap(.1,'우뚝 솟은 <i>산(山)</i> 하나');walk('f',60,0,.1,.7);pop('m',.3);s('grow',.3);
  cap(1.7,'우르릉… 흔들리더니');wob('m',1.7,3,1);s('thud',1.8);s('thud',2.2);sw('f',2,1.9);grow(0,2.5,.7);
  cap(3.1,'두 <em>벗(朋)</em>처럼 둘로 쩍 갈라져');turn('m',1,3.1,1.7);s('thud',3.2);
  cap(4.9,'와르르! <em>무너졌어요</em>');say('b',4.7,1.7);[0,1,2,3].forEach(i=>{A('k'+i,[{opacity:1,transform:'translate(0,0) rotate(0)'},{opacity:1,transform:`translate(${[-86,30,-40,60][i]}px,${[146,150,180,110][i]}px) rotate(${i%2?240:-240}deg)`}],4.7+i*.14,.9,'ease-in');s('thud',5.4+i*.14)});A('p1',[0,4,-4,3,0].map(x=>({transform:`translateX(${x}px)`})),4.8,1)}}),
聴:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'skin',w:7,at:[72,100]},{s:[6,7,8,9,10,11,12,13,14,15,16],m:'ink',w:5.8,at:[332,80]}],gone:['f','a','nt'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 front:g('er',H.ear(140,150,2),O1)+g('nt',H.note(300,130,30,'#d64f80')+H.note(330,170,24,'#2f78b8','♫')+H.note(280,180,22,'#7a4fc0'),O1)+FL(frog)+frog('a',352,290,.36,[cc(['wow','up'],C2),cc(U,C2)])+bub('h',318,206,'있잖아, 나는…','#d64f80')+bub('b',80,206,'응, 그렇구나'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'친구가 이야기를 시작했어요');walk('a',80,0,.1,.7);say('h',.9,1.6);[1,1.5,2].forEach(t=>s('tick',t));
  cap(2.4,'<i>귀(耳)</i>를 쫑긋 기울이고');sw('f',1,2.4);pop('er',2.3);A('nt',[{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'translateX(-60px)'},{opacity:0,transform:'translateX(-140px)'}],2.5,1.5);turn('er',0,3.3,1);
  cap(4.2,'<em>덕(徳)</em>스럽게 고개를 끄덕이며');grow(1,4.2,1.7);s('grow',4.2);sw('f',0,4.2);hop('f',4.4,-5);hop('f',5,-5);
  cap(5.8,'끝까지 정성껏 <em>들어요</em>');sw('f',3,5.7);say('b',5.6,1.5);sw('a',1,5.9);hop('a',6);s('ding',5.9)}}),
脱:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'skin',w:8,at:[72,100]},{s:[4,5,6,7,8,9,10],m:'red',w:7.6,at:[336,112]}],gone:['f'],
 bg:bg(H,'#fff1e6','#fffaf4')+H.sun(366,42,18),
 front:g('ct','<path d="M206 120l-34 22l14 22l16 -8v62h76v-62l16 8l14 -22l-34 -22q-24 16 -68 0z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4" stroke-linejoin="round"/><path d="M240 130v88" stroke="#8f1d1a" stroke-width="3"/><circle cx="248" cy="156" r="3.5" fill="#fff"/><circle cx="248" cy="182" r="3.5" fill="#fff"/>',O1)+frog('f',340,290,.42,[ad(SD,{under:'<path d="M38 116Q100 140 162 116L170 160Q100 186 30 160Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4"/>'}),W,U])+bub('h',322,200,'아이, 더워…','#a8322a')+bub('b',326,200,'시원하다!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,fly,say,hop}){
  cap(.1,'두꺼운 옷을 입어 땀이 뻘뻘');walk('f',70,0,.1,.8);say('h',.9,1.5);s('sad',1);
  cap(2.4,'<i>몸(月)</i>에서');grow(0,2.4,1);s('pop',2.4);
  cap(3.4,'휙! 옷을 <em>바꾸려고(兑)</em>');sw('f',1,3.4);fly('ct',[[90,90,40],[30,-50,-20],[0,0,0]],3.4,.7);s('wind',3.4);turn('ct',1,4.4,1.3);
  cap(5.1,'훌훌 <em>벗었어요</em>');sw('f',2,5.1);say('b',5.2,1.6);hop('f',5.3);s('ding',5.2)}}),
患:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6],m:'iron',w:7,at:[90,90]},{s:[7,8,9,10],m:'pink',w:8.2,at:[70,214]}],gone:['f','bt','a'],
 bg:bg(H,'#fdeef2','#fffafb'),
 front:g('ht',H.heart(200,206,2.4,'#ff8fae'),O1)+g('bt',boom(200,206,22,'#ff9a8a'),O1)+frog('f',350,290,.36,[SD,SU,D])+frog('a',46,290,.36,[cc(D,['#ffffff','#8d8d8d'],{over:H.STETH||''}),cc(U,['#ffffff','#8d8d8d'],{over:H.STETH||''})])+bub('h',326,206,'여기가 아파요')+bub('b',84,206,'제가 볼게요','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,mv,A}){
  cap(.1,'따뜻한 <em>마음(心)</em>에');walk('f',60,0,.1,.7);pop('ht',.3);A('ht',[1,1.1,1,1.1,1].map(k=>({opacity:1,transform:`scale(${k})`})),.8,1);
  cap(1.9,'걱정이 <i>꼬챙이(串)</i>처럼 쿡!');grow(0,1.9,1);mv('p0',[[0,-90],[0,14],[0,0]],2.1,1);pop('bt',2.9);s('thud',2.9);hide('bt',3.5);sw('f',1,2.9);turn('ht',1,3.6,1.1);
  cap(4,'콕콕 쑤시고 아파요');say('h',3.8,1.6);s('sad',3.9);
  cap(5.4,'이렇게 앓는 것이 <em>근심</em>이에요');walk('a',-90,0,4.8,.8);say('b',5.6,1.4);sw('f',2,5.8);s('tick',5.7)}}),
締:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.6,at:[70,90]},{s:[6,7,8,9,10,11,12,13,14],m:'gold',w:6.4,at:[330,70]}],gone:['f','bx','rp'],
 bg:bg(H,'#fff6dd','#fffbf2'),
 mid:g('bx',box(196,150,86,76,'#d9a066','#8a5a2c')+'<path d="M196 176h86" stroke="#8a5a2c" stroke-width="3"/>',O1),
 front:g('rp',rope('M194 190H284M239 148V228M239 148q-26 -26 -26 -6q4 12 26 6q26 -26 26 -6q-4 12 -26 6'),O1)+frog('f',348,290,.4,[ad(D,{over:H.CROWN}),ad(L,{over:H.CROWN}),ad(U,{over:H.CROWN})])+bub('b',330,196,'꽁꽁!'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,hide,wob}){
  cap(.1,'<em>임금(帝)</em>님이 귀한 상자를');walk('f',70,0,.1,.8);pop('bx',.5);s('thud',.6);
  cap(2,'빨간 <i>실(糸)</i>로');grow(0,2,1.4);s('grow',2);sw('f',1,2);
  cap(3.5,'빙빙 감아 꽉 조이고');pop('rp',3.4);s('pop',3.4);A('rp',[1,.92,1,.92,1].map(k=>({opacity:1,transform:`scale(${k})`})),3.8,.8);say('b',3.6,1.4);hide('rp',4.8,.3);turn('bx',1,4.6,1.5);
  cap(5.5,'단단히 <em>맺었어요</em>');sw('f',2,5.6);s('ding',5.6);A('p0',[{transform:'scaleX(1)'},{transform:'scaleX(.93)'},{transform:'scaleX(1)'}],5.8,.6)}})
});

/* N1 Part 7 (執房撤削措載陣為抑奈) — 2026-12-22 */
Object.assign(window.KTAKE,{
執:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7],m:'iron',w:6.8,at:[70,90]},{s:[8,9,10],m:'skin',w:8.2,at:[332,96]}],gone:['f','a'],
 bg:bg(H,'#e6ebf5','#fbfbff'),
 front:g('cf','<circle cx="118" cy="160" r="24" fill="none" stroke="#5d6976" stroke-width="13"/><circle cx="118" cy="160" r="24" fill="none" stroke="#c9d3de" stroke-width="7"/><circle cx="176" cy="160" r="24" fill="none" stroke="#5d6976" stroke-width="13"/><circle cx="176" cy="160" r="24" fill="none" stroke="#c9d3de" stroke-width="7"/><path d="M142 160h10" stroke="#5d6976" stroke-width="7"/>',O1)+frog('a',46,290,.38,[cc(D,CR,{over:ANG}),cc(SU,CR)])+frog('f',350,290,.38,[ad(L,{over:H.OHAT}),ad(U,{over:H.OHAT})])+bub('h',326,200,'얌전히 있어!')+bub('b',330,200,'꽉 잡았다!'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,mv,hop}){
  walk('a',-80,0,.1,.8);cap(.1,'말썽꾸러기에게 철컥!');pop('cf',.7);s('thud',.8);wob('cf',1.2,8);walk('f',80,0,.6,.8);
  cap(2,'<i>수갑(幸)</i>을 채우고');sw('a',1,2);turn('cf',0,2,1.3);say('h',2.2,1.5);s('tick',2);
  cap(3.7,'손을 <em>둥글게(丸)</em> 말아서');grow(1,3.7,1.3);mv('p1',[[60,0],[-6,0],[0,0]],3.7,1);s('hop',3.8);
  cap(5.3,'꽉! <em>잡았어요</em>');sw('f',1,5.3);say('b',5.3,1.5);hop('f',5.4);mv('a',[[0,0],[-4,0],[4,0],[-4,0],[0,0]],5.4,.7);s('ding',5.4)}}),
房:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'wood',w:8.4,at:[74,70]},{s:[4,5,6,7],m:'ink',w:8,at:[318,160]}],gone:['f','lm'],
 bg:bg(H,'#fff4dd','#fffbf2','#e2c79a'),
 front:g('dr',H.door(120,262,1.3),OB)+g('rm','<rect x="164" y="136" width="116" height="116" rx="6" fill="#e6f2ff" stroke="#2f78b8" stroke-width="5"/><rect x="184" y="156" width="34" height="34" fill="#bfe4ff" stroke="#2f78b8" stroke-width="3"/>',O1)+g('lm','<path d="M348 0v30" stroke="#6b4a36" stroke-width="3"/><path d="M328 52l10 -24h20l10 24z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>')+FR(frog)+bub('b',334,206,'내 방이다!'),
 run({s,cap,walk,sw,turn,pop,say,A,hop}){
  cap(.1,'삐걱, <i>문(戸)</i>을 열고 들어가면');walk('f',60,0,.1,.7);pop('dr',.3);s('thud',.4);A('dr',[{opacity:1,transform:'scaleX(1)'},{opacity:1,transform:'scaleX(.4)'},{opacity:1,transform:'scaleX(1)'}],1,.9);s('sad',1);turn('dr',0,2.1,1.1);
  cap(3.2,'<em>네모(方)</em>난 공간이 나와요');sw('f',2,3.2);pop('rm',3.1);s('pop',3.1);turn('rm',1,4.1,1.2);
  cap(5.2,'아늑한 <em>방</em>이에요');sw('f',3,5.2);say('b',5.2,1.5);hop('f',5.3);s('ding',5.2)}}),
撤:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1,2],m:'frog',w:7.8,at:[66,96]},{s:[3,4,5,6,7,8,9,10],m:'leaf',w:6.2,at:[190,40]},{s:[11,12,13,14],m:'red',w:7,at:[330,100]}],gone:['f','bg2'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#d8b98a'),
 mid:g('pl',H.sprout(170,250,1.4)+H.sprout(208,256,1.7),OB),
 front:FR(frog)+g('bg2',H.bag(322,288,.7),O1)+bub('b',330,206,'이제 정리!'),
 run({s,cap,walk,sw,grow,turn,pop,say,mv,hop,A}){
  cap(.1,'<em>기르던(育)</em> 화분들이 있었는데');walk('f',60,0,.1,.7);pop('pl',.4);s('grow',.4);turn('pl',1,1.6,1.3);
  cap(3,'이제 <i>손(扌)</i>을 대서');sw('f',1,3);grow(0,3,.9);mv('p0',[[-40,0],[6,0],[0,0]],3,.7);s('hop',3);
  cap(4.1,'탁탁 <i>쳐서(攵)</i> 흙을 털고');grow(2,4.1,.8);A('p2',[0,14,-10,14,-10,0].map(r=>({transform:`rotate(${r}deg)`})),4.7,1);[4.9,5.3].forEach(t=>s('thud',t));mv('p1',[[0,0],[-4,0],[4,0],[-3,0],[0,0]],4.9,.7);
  cap(5.8,'깨끗이 <em>거두어요</em>');pop('bg2',5.6);s('pop',5.6);sw('f',3,5.7);say('b',5.6,1.6);hop('f',5.9)}}),
削:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'wood',w:7.4,at:[76,90]},{s:[7,8],m:'iron',w:8.4,at:[326,90]}],gone:['f','c0','c1','c2','c3'],
 bg:bg(H,'#eef3f8','#fbfdff'),
 mid:g('pc','<path d="M126 60h52v150l-26 44l-26 -44z" fill="#ffd34d" stroke="#a87400" stroke-width="4" stroke-linejoin="round"/><path d="M126 210h52l-26 44z" fill="#f7d0aa" stroke="#a87400" stroke-width="4" stroke-linejoin="round"/><path d="M144 240h16l-8 14z" fill="#444"/>',{off:1,org:'50% 0'}),
 front:[[200,130],[206,170],[196,200],[210,220]].map((q,i)=>g('c'+i,`<path d="M${q[0]} ${q[1]}q12 -14 20 0q-2 12 -10 6" stroke="#d9a066" stroke-width="5" fill="none" stroke-linecap="round"/>`,O1)).join('')+FR(frog)+bub('b',330,206,'사각사각!'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,hop}){
  cap(.1,'커다란 연필이 있어요');walk('f',60,0,.1,.7);pop('pc',.3);s('pop',.3);
  cap(1.5,'<em>칼(刂)</em>을 대고');sw('f',1,1.5);grow(1,1.5,.8);s('tick',1.6);
  cap(2.6,'사각사각, 점점');say('b',2.6,1.7);A('p1',[0,26,-6,26,-6,26,0].map(y=>({transform:`translate(${y>0?-26:0}px,${y}px)`})),2.6,1.8);[2.7,3.3,3.9].forEach(t=>s('splash',t));A('pc',[{opacity:1,transform:'scale(1)'},{opacity:1,transform:'scale(.82)'},{opacity:1,transform:'scale(.66)'}],2.6,1.8);[0,1,2,3].forEach(i=>A('c'+i,[{opacity:1,transform:'translate(0,0) rotate(0)'},{opacity:1,transform:`translate(${10+i*12}px,${140-i*30}px) rotate(260deg)`}],2.8+i*.35,.8,'ease-in'));
  cap(4.6,'작고 닮은 모양(<i>肖</i>)이 되도록');turn('pc',0,4.5,1.2);cap(5.8,'<em>깎았어요</em>');sw('f',3,5.7);hop('f',5.8);s('ding',5.8)}}),
措:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.4,at:[72,96]},{s:[3,4,5,6,7,8,9,10],m:'brown',w:7,at:[334,90]}],gone:['f'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 front:g('jr','<path d="M220 110h44v16q30 12 30 56q0 50 -52 50t-52 -50q0 -44 30 -56z" fill="#b07a48" stroke="#5e3a1c" stroke-width="4" stroke-linejoin="round"/><path d="M194 172h96M198 190h88" stroke="#ffd9a8" stroke-width="4"/>',O1)+FR(frog)+bub('h',328,206,'옛날엔 이랬지')+bub('b',334,206,'딱 맞다!'),
 run({s,cap,walk,sw,grow,turn,fly,mv,say,hop}){
  cap(.1,'<em>옛날(昔)</em>부터 내려온 항아리');walk('f',60,0,.1,.7);fly('jr',[[0,-200],[0,5],[0,0]],.4,.7,'ease-in');s('thud',1);say('h',1.2,1.6);
  cap(2.7,'옛 방식 그대로');turn('jr',1,2.6,1.5);
  cap(4,'<i>손(扌)</i>으로 살살 받쳐 들어');sw('f',1,4);grow(0,4,.9);mv('p0',[[-40,0],[0,0]],4,.7);mv('p1',[[0,0],[0,-22],[0,-22],[0,0]],4.6,1);s('hop',4.6);s('thud',5.5);
  cap(5.6,'제자리에 잘 <em>두었어요</em>');sw('f',3,5.6);say('b',5.5,1.4);hop('f',5.7);s('ding',5.7)}}),
載:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,10,11,12],m:'orange',w:7.4,at:[78,70]},{s:[3,4,5,6,7,8,9],m:'wood',w:6.8,at:[78,220]}],gone:['f'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('b0',box(150,70,44,38,'#ffab66','#b3581a'),O1)+g('b1',box(204,64,50,44,'#ffd34d','#a87400'),O1)+g('b2',box(178,28,42,34,'#ee5a4c','#8f1d1a'),O1)+FR(frog)+bub('b',332,206,'출발 준비 끝!'),
 run({s,cap,walk,sw,grow,full,fly,hide,mv,say,hop,A}){
  cap(.1,'달구지 <em>수레(車)</em>가 도착했어요');walk('f',60,0,.1,.7);full(1,.1);mv('p1',[[-230,0],[-150,-5],[-80,0],[-30,-5],[0,0]],.1,1.5,'linear');[.3,.8,1.3].forEach(t=>s('thud',t));
  cap(2,'그 위에 짐을 하나, 둘, 셋');sw('f',1,2);[0,1,2].forEach(i=>{fly('b'+i,[[150,60],[70,-50],[0,0]],2+i*.55,.6);s('hop',2+i*.55);s('thud',2.6+i*.55)});
  [0,1,2].forEach(i=>hide('b'+i,3.9,.4));grow(0,3.8,1.4);
  cap(4.6,'흔들려도 안 떨어지게');mv('p1',[[0,0],[0,4],[0,-3],[0,0]],4.9,.6);
  cap(5.5,'가득 <em>실었어요</em>');sw('f',3,5.5);say('b',5.4,1.5);hop('f',5.6);s('ding',5.5)}}),
陣:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.6,at:[72,96]},{s:[3,4,5,6,7,8,9],m:'wood',w:7.6,at:[332,70]}],gone:['f','a','b','fg'],
 bg:bg(H,'#e6ebf5','#fbfbff','#cfe3b0'),mid:g('hl',H.mt(126,262,130,150),OB),
 front:g('fg',H.flag(352,200,.8,'#ee5a4c'),{off:1,org:'0 100%'})+frog('a',40,292,.28,[cc(D,C1,{over:H.HELM}),cc(U,C1,{over:H.HELM})])+frog('b',76,286,.28,[cc(D,C3,{over:H.HELM}),cc(U,C3,{over:H.HELM})])+FR(frog,{over:H.HELM})+bub('h',324,206,'진을 쳐라!','#a8322a'),
 run({s,cap,walk,sw,grow,full,turn,pop,mv,say,hop,wob}){
  cap(.1,'높은 <i>언덕(阝)</i>을 등지고');walk('f',60,0,.1,.7);walk('a',-90,0,.3,.8);walk('b',-120,0,.3,.9);pop('hl',.3);s('grow',.3);turn('hl',0,1.5,.9);
  cap(2.7,'“진을 쳐라!”');sw('f',2,2.6);say('h',2.6,1.4);s('alert',2.6);
  cap(3.7,'<em>수레(車)</em>를 줄줄이 늘어세워');full(1,3.5);mv('p1',[[220,0],[140,-5],[70,0],[20,-5],[0,0]],3.5,1.3,'linear');[3.6,4,4.4,4.8].forEach(t=>s('thud',t));
  cap(5.3,'든든하게 <em>진을 쳤어요</em>');pop('fg',5.2);wob('fg',5.6,6,1);sw('f',3,5.3);['a','b'].forEach(n=>{sw(n,1,5.3);hop(n,5.4)});hop('f',5.5);s('ding',5.3)}}),
為:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8],m:'iron',w:8,at:[74,100]}],gone:['f','lg'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 front:g('ep','<ellipse cx="180" cy="170" rx="72" ry="52" fill="#c9d3de" stroke="#5d6976" stroke-width="5"/><path d="M126 206v50h26v-34M200 220v36h26v-50" fill="#c9d3de" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/><circle cx="254" cy="140" r="38" fill="#c9d3de" stroke="#5d6976" stroke-width="5"/><path d="M284 156Q312 190 296 226Q290 236 282 226Q290 196 264 172" fill="#c9d3de" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/><ellipse cx="230" cy="142" rx="18" ry="28" fill="#aebccb" stroke="#5d6976" stroke-width="4"/><circle cx="266" cy="132" r="4.500" fill="#222"/>',O1)+g('lg','<rect x="270" y="226" width="60" height="18" rx="9" fill="#b07a48" stroke="#5e3a1c" stroke-width="4"/><circle cx="279" cy="235" r="5" fill="#f0d0a0"/>',O1)+FR(frog)+bub('b',334,200,'잘한다!'),
 run({s,cap,walk,sw,turn,fly,pop,mv,say,hop,wob}){
  cap(.1,'힘센 코끼리가 쿵쿵 걸어와요');walk('f',60,0,.1,.7);fly('ep',[[-300,0],[-210,-8],[-130,0],[-60,-8],[0,0]],.2,1.7,'linear');[.5,.9,1.3,1.7].forEach(t=>s('thud',t));
  cap(2.3,'손으로 살살 부리자');sw('f',1,2.3);s('tick',2.4);pop('lg',2.9);s('pop',2.9);mv('lg',[[0,0],[0,-46,-8],[0,-40,6],[0,0]],3.2,1);mv('ep',[[0,0],[0,-6,-3],[0,0]],3.2,1);
  cap(4,'통나무도 번쩍, <i>코끼리를 부리는 손(為)</i>');turn('ep',0,4.1,1.7);
  cap(5.6,'척척 일을 <em>해요</em>');sw('f',3,5.5);say('b',5.4,1.5);hop('f',5.6);s('ding',5.6)}}),
抑:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[72,96]},{s:[3,4,5,6],m:'red',w:8.4,at:[332,96]}],gone:['f','a'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:frog('a',350,290,.4,[cc(['wow','up'],CR),cc(D,CR,{over:ANG}),cc(SD,CR)])+FL(frog)+bub('h',324,196,'내가 최고야!','#a8322a')+bub('b',80,206,'자, 진정해'),
 run({s,cap,walk,sw,grow,mv,say,A,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'고개를 바짝 든 <em>나(卬)</em>');walk('a',80,0,.1,.7);say('h',.9,1.7);hop('a',1,24);hop('a',1.6,24);s('alert',1);grow(1,1.2,1.2);mv('p1',[[0,20],[0,-10],[0,0]],1.3,1);
  cap(3,'<i>손(扌)</i>을 뻗어서');sw('f',1,3);grow(0,3,.9);s('hop',3);
  cap(4.2,'꾸욱 <em>눌러요</em>');say('b',4.2,1.6);mv('p0',[[0,0],[16,14],[16,14],[0,0]],4.2,1.6);A('p1',[{transform:'scale(1,1)'},{transform:'translateY(16px) scale(1.06,.82)'},{transform:'translateY(16px) scale(1.06,.82)'},{transform:'scale(1,1)'}],4.3,1.8);s('thud',4.6);sw('a',1,4.4);A('a',[{transform:'scale(1,1)'},{transform:'translateY(6px) scale(1.1,.8)'},{transform:'translateY(6px) scale(1.1,.8)'},{transform:'scale(1,1)'}],4.4,1.5);
  cap(5.7,'들뜬 마음도 이렇게 <em>억눌러요</em>');sw('a',2,5.8);sw('f',3,5.8)}}),
奈:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'wood',w:8.4,at:[74,70]},{s:[3,4,5,6,7],m:'violet',w:7.6,at:[78,210]}],gone:['f','q','ts'],
 bg:bg(H,'#efeaff','#fdfbff'),
 front:g('ts','<rect x="132" y="60" width="136" height="100" rx="6" fill="#fff" stroke="#8d8d8d" stroke-width="4" transform="rotate(-4 200 110)"/>'+word(200,98,'시험','#555',20)+word(200,142,'20점','#d9302c',34),O1)+g('q',word(70,140,'?','#7a4fc0',36)+word(342,130,'?','#7a4fc0',44),O1)+frog('f',350,290,.4,[D,W,SU])+bub('b',326,200,'이를 어쩌지…'),
 run({s,cap,walk,sw,grow,fly,hide,A,say,pop,wob,mv}){
  cap(.1,'시험지를 받았는데');walk('f',60,0,.1,.7);fly('ts',[[0,-140,-20],[0,6,4],[0,0,0]],.6,.7);s('wind',.6);
  cap(1.9,'<i>크게(大)</i>');A('ts',[{opacity:1,transform:'scale(1)'},{opacity:1,transform:'scale(1.3)'},{opacity:1,transform:'scale(1.2)'}],1.9,.6);s('alert',2);sw('f',1,1.9);hide('ts',2.8,.4);grow(0,2.8,1);
  cap(3.2,'너무 잘 <em>보여요(示)</em>');grow(1,3.7,1.2);s('pop',3.8);
  cap(5,'이를 <em>어찌하랴</em>');sw('f',2,4.9);pop('q',4.9);wob('q',5.3,10,1);say('b',5,1.8);s('sad',5);mv('f',[[0,0,0],[0,0,-10],[0,0,10],[0,0,0]],5.3,1.2)}})
});

/* N1 Part 8 (択秀徴弾償拠拒刑塚致) — 2026-12-22 */
Object.assign(window.KTAKE,{
択:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[72,96]},{s:[3,4,5,6],m:'wood',w:8.2,at:[332,90]}],gone:['f','c0','c1','c2','ok'],
 bg:bg(H,'#e8f6ec','#fbfdfb'),
 front:[[180,20],[230,28],[280,14]].map((q,i)=>g('c'+i,`<path d="M${q[0]-13} 250L${q[0]} ${250-[40,64,28][i]}L${q[0]+13} 250Z" fill="#ffab66" stroke="#b3581a" stroke-width="3" stroke-linejoin="round"/><path d="M${q[0]} ${250-[40,64,28][i]}q-10 -16 -4 -18M${q[0]} ${250-[40,64,28][i]}q8 -16 6 -20" stroke="#3f8a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`,OB)).join('')+g('ok','<circle cx="340" cy="150" r="16" fill="#fff" stroke="#d9302c" stroke-width="4"/><path d="M332 150l6 7l11 -14" stroke="#d9302c" stroke-width="5" fill="none" stroke-linecap="round"/>',O1)+FR(frog)+bub('b',334,206,'너로 정했다!'),
 run({s,cap,walk,sw,grow,pop,hide,mv,say,hop}){
  cap(.1,'당근이 세 개, 뭘 고를까?');walk('f',60,0,.1,.7);[0,1,2].forEach(i=>{pop('c'+i,.4+i*.2);s('pop',.4+i*.2)});
  cap(1.7,'<i>손(扌)</i>에');sw('f',1,1.7);grow(0,1.7,.9);s('hop',1.7);
  cap(2.6,'<em>자(尺)</em>를 들고 하나씩 재어 봐요');grow(1,2.6,1.1);mv('p1',[[-50,0],[0,0],[40,0],[0,0]],3.2,1.5);[3.3,3.8,4.3].forEach(t=>s('tick',t));
  cap(4.9,'제일 큰 걸로 <em>골랐어요</em>');hide('c0',4.7,.3);hide('c2',4.7,.3);mv('c1',[[0,0],[40,-90],[74,26]],4.9,.8);s('hop',4.9);pop('ok',5.6);sw('f',3,5.5);say('b',5.4,1.5);hop('f',5.7);s('ding',5.6)}}),
秀:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'gold',w:7.8,at:[74,80]},{s:[5,6],m:'leaf',w:8.4,at:[84,220]}],gone:['f','sp','gn'],
 bg:bg(H,'#fff6dd','#fffbf2','#e8cf8a')+[30,64,330,366].map(x=>rope(`M${x} 262q4 -30 -4 -50`,'#c9a545',4)).join(''),
 mid:g('gr',H.grain(196,262,1.7),OB),
 front:g('gn',[[116,150],[130,166],[276,148],[290,166],[262,162]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="6" ry="10" fill="#ffd34d" stroke="#a87400" stroke-width="2.5"/>`).join(''),{off:1,org:'50% 0'})+g('sp',shine(H,[[90,40],[320,50],[340,120],[64,130]]),O1)+FR(frog)+bub('b',330,206,'일등이다!'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,hop}){
  cap(.1,'<i>벼(禾)</i>가 쑥쑥 자라');walk('f',60,0,.1,.7);pop('gr',.3);s('grow',.3);wob('gr',.9,5,.9);turn('gr',0,1.9,1.2);
  cap(3.4,'이삭이 <em>축 늘어질(乃)</em> 만큼');sw('f',2,3.4);grow(1,3.4,1.1);pop('gn',4.1);wob('gn',4.5,6,1);s('pop',4.1);
  cap(5.1,'알이 꽉 차서 <em>빼어나요</em>');pop('sp',5);sw('f',3,5.1);say('b',5.2,1.5);hop('f',5.3);s('ding',5.1)}}),
徴:({H,g,frog,bub})=>({T:7.6,parts:[{s:[0,1,2],m:'ink',w:7,at:[66,110]},{s:[3,4,5],m:'leaf',w:6.6,at:[190,40]},{s:[6,7,8,9],m:'gold',w:6.8,at:[182,268]},{s:[10,11,12,13],m:'red',w:7.2,at:[334,100]}],gone:['f','a','b'],
 bg:bg(H,'#fff0d0','#fffaf0','#cfe3b0'),mid:g('m',H.mt(188,130,90,76),OB),
 front:frog('a',34,292,.28,[cc(D,C1),cc(U,C1)])+frog('b',68,286,.28,[cc(D,C2),cc(U,C2)])+frog('f',350,290,.4,[ad(D,{over:H.CROWN}),ad(W,{over:H.CROWN}),ad(U,{over:H.CROWN})])+bub('h',322,196,'모두 모여라!','#a8322a')+bub('y',80,206,'네, 갑니다!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,say,hop,A}){
  cap(.1,'<em>산(山)</em> 아래 나라의');walk('f',70,0,.1,.8);pop('m',.3);s('grow',.3);turn('m',1,1.2,.7);
  cap(2.1,'<i>임금(王)</i>님이');grow(2,2.1,.9);s('pop',2.1);
  cap(3.1,'북을 둥둥 <em>치며(攵)</em> 사람을 불러요');sw('f',1,3.1);grow(3,3.1,.9);say('h',3.1,1.7);A('p3',[0,14,-8,14,-8,0].map(r=>({transform:`rotate(${r}deg)`})),3.9,.9);[3.3,4,4.4].forEach(t=>s('thud',t));
  cap(4.9,'저벅저벅 <i>걸어서(彳)</i> 모여드니');grow(0,4.9,.9);walk('a',-90,0,4.8,1);walk('b',-120,0,4.8,1.1);
  cap(6.1,'이렇게 <em>불러 모아요</em>');['a','b'].forEach(n=>{sw(n,1,6);hop(n,6.1)});say('y',6,1.4);sw('f',2,6.1);s('ding',6.1)}}),
弾:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'wood',w:8.6,at:[72,100]},{s:[3,4,5,6,7,8,9,10,11],m:'iron',w:6.6,at:[334,80]}],gone:['f','e0','e1','e2'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 mid:g('tg',[52,36,20].map((r,i)=>`<circle cx="244" cy="150" r="${r}" fill="${['#fff','#ee5a4c','#ffd34d'][i]}" stroke="#8f1d1a" stroke-width="3"/>`).join(''),O1),
 front:[0,1,2].map(i=>g('e'+i,'<circle cx="78" cy="160" r="9" fill="#5d6976" stroke="#333" stroke-width="3"/>',O1)).join('')+FL(frog)+bub('h',74,206,'슝! 슝!')+bub('b',74,206,'명중!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,hide,wob,say,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'<i>활(弓)</i>을 힘껏 당겨서');sw('f',1,.8);grow(0,.5,1.1);s('grow',.6);pop('tg',.9);
  cap(2.2,'<em>하나(単)</em>씩, 하나씩');say('h',2.2,1.6);[0,1,2].forEach(i=>{const t=2.3+i*.55;fly('e'+i,[[0,0],[166+i*6-6,-10+i*8]],t,.3,'linear');s('wind',t);s('thud',t+.3);wob('tg',t+.3,5,.3);hide('e'+i,4.3,.4)});
  turn('tg',1,4.2,1.4);cap(4.1,'슝슝 튕겨 보내는');
  cap(5.4,'동그란 <em>탄알</em>이에요');sw('f',3,5.3);say('b',5.2,1.5);hop('f',5.4);s('ding',5.3)}}),
償:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1],m:'ink',w:8.4,at:[68,100]},{s:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],m:'gold',w:5.2,at:[328,70]}],gone:['f','a','vs'],
 bg:bg(H,'#fff6e2','#fffbf2'),
 front:g('vs','<path d="M124 262l-14 -30l12 -8l6 10l10 -12l12 14l-6 26z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3.5" stroke-linejoin="round"/><path d="M160 262l8 -16l12 6l-4 10z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3.5" stroke-linejoin="round"/>',O1)+g('mn',H.money(226,150,1.6),O1)+frog('a',48,292,.32,[cc(SD,C1),cc(U,C1)])+frog('f',350,290,.38,[SU,L,U])+bub('h',324,204,'미안해요!')+bub('b',78,214,'괜찮아!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,mv,hop}){
  cap(.1,'앗! 꽃병을 깨뜨렸어요');pop('vs',.2);s('thud',.2);s('alert',.4);walk('f',60,0,.1,.7);say('h',.8,1.5);hide('vs',2.3,.4);
  cap(2.4,'그 <i>사람(亻)</i>에게');grow(0,2.4,.9);
  cap(3.4,'<em>상(賞)</em>을 주듯 두둑하게');sw('f',1,3.4);pop('mn',3.3);s('pop',3.3);mv('mn',[[0,0],[0,-10],[0,0]],3.7,.5);turn('mn',1,4,1.8);
  cap(5.6,'돈을 주어 <em>갚았어요</em>');sw('a',1,5.5);say('b',5.4,1.6);hop('a',5.6);sw('f',2,5.8);s('ding',5.6)}}),
拠:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[72,96]},{s:[3,4,5,6,7],m:'stone',w:8.2,at:[334,90]}],gone:['f','wd'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),mid:g('wd',wind(60),O1),
 front:g('rk','<path d="M176 250Q168 150 214 122Q270 100 296 170Q306 220 296 250Z" fill="#c4beb4" stroke="#6f6a62" stroke-width="5"/><path d="M206 160q14 -16 34 -14" stroke="#eee9e0" stroke-width="5" fill="none" stroke-linecap="round"/>',OB)+FR(frog)+bub('h',328,206,'날아가겠어!')+bub('b',332,206,'든든하다!'),
 run({s,cap,walk,sw,grow,turn,pop,A,mv,say,hop}){
  cap(.1,'바람이 씽씽, 몸이 휘청휘청');walk('f',60,0,.1,.6);[.6,1.5].forEach(t=>{s('wind',t);A('wd',[{opacity:0,transform:'translateX(-60px)'},{opacity:.9,transform:'translateX(80px)'},{opacity:0,transform:'translateX(240px)'}],t,1)});sw('f',2,.8);say('h',.8,1.4);mv('f',[[0,0],[12,0,16],[2,0,2],[14,0,18],[0,0]],.8,1.5);
  cap(2.5,'믿고 설 <em>곳(処)</em>을 찾아');pop('rk',2.5);s('thud',2.5);turn('rk',1,3.3,1.2);
  cap(4.2,'<i>손(扌)</i>으로 턱 짚었더니');sw('f',1,4.2);grow(0,4.2,.8);mv('p0',[[-40,0],[6,0],[0,0]],4.2,.7);s('hop',4.2);
  cap(5.3,'끄떡없어요. 이게 <em>근거</em>예요');sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.4);s('ding',5.3)}}),
拒:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[74,96]},{s:[3,4,5,6,7],m:'red',w:8.4,at:[334,90]}],gone:['f','a','gf'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:frog('a',350,290,.4,[cc(L,CV2),cc(SU,CV2)])+g('gf','<path d="M284 250q0 22 -6 28h28q-6 -6 -6 -28z" fill="#fff" stroke="#6a45ad" stroke-width="3.5" stroke-linejoin="round"/><path d="M264 254Q266 222 292 222Q318 222 320 254Q292 262 264 254Z" fill="#a87be8" stroke="#6a45ad" stroke-width="3.5" stroke-linejoin="round"/><circle cx="280" cy="240" r="5" fill="#fff"/><circle cx="300" cy="236" r="6" fill="#fff"/><circle cx="308" cy="249" r="3.5" fill="#fff"/>',O1)+FL(frog)+bub('h',322,196,'이거 먹어 봐','#6a45ad')+bub('b',80,206,'아니, 싫어!','#a8322a'),
 run({s,cap,walk,sw,grow,pop,mv,say,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'수상한 걸 자꾸 권해요');walk('a',80,0,.1,.8);pop('gf',.9);say('h',.9,1.6);s('tick',1);mv('gf',[[0,0],[-20,0],[0,0],[-20,0],[0,0]],1.2,1);
  cap(2.6,'<i>손(扌)</i>을');sw('f',1,2.6);grow(0,2.6,.8);s('hop',2.6);
  cap(3.5,'<em>크게(巨)</em> 내저으며');grow(1,3.5,1.2);mv('p1',[[0,0],[-12,0],[12,0],[-12,0],[12,0],[0,0]],4,1.4);mv('p0',[[0,0,0],[0,0,-10],[0,0,10],[0,0,-10],[0,0,0]],4,1.4);[3.6,4.2,4.8].forEach(t=>s('wind',t));sw('f',2,4);say('b',3.9,1.7);
  cap(5.4,'딱 잘라 <em>거절해요</em>');sw('a',1,5.2);mv('a',[[0,0],[10,0,10],[4,0,0]],5.2,.5);mv('gf',[[0,0],[70,-60],[140,30]],5.2,.6);s('thud',5.4);sw('f',3,5.8)}}),
刑:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'wood',w:8.8,at:[72,100]},{s:[4,5],m:'iron',w:9,at:[328,100]}],gone:['f','a','sc'],
 bg:bg(H,'#eceff6','#fbfcff'),
 front:g('sc','<path d="M160 90V210M110 104H210M136 214h48" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M110 104l-20 50h40zM210 104l-20 50h40z" fill="#ffd34d" stroke="#a87400" stroke-width="3.500" stroke-linejoin="round"/>',O1)+frog('a',44,290,.34,[cc(D,CR,{over:ANG}),cc(SD,CR)])+frog('f',350,290,.4,[ad(D,{over:H.OHAT}),ad(L,{over:H.OHAT}),ad(D,{over:H.OHAT})])+bub('h',322,196,'판결하겠소!')+bub('b',84,206,'잘못했어요…','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say}){
  cap(.1,'잘못을 저지른 녀석이 왔어요');walk('a',-80,0,.1,.8);walk('f',70,0,.1,.8);
  cap(1.6,'저울처럼 <i>평평하게(开)</i> 따져 보고');pop('sc',1.5);wob('sc',1.9,6,1);s('tick',2);turn('sc',0,2.9,1.1);
  cap(3.8,'법의 <em>칼(刂)</em>을 세워');sw('f',1,3.8);grow(1,3.8,1);s('thud',4.3);say('h',4,1.6);s('alert',4);
  cap(5.3,'공정하게 <em>형벌</em>을 내려요');sw('a',1,5.3);say('b',5.4,1.5);s('sad',5.4)}}),
塚:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'brown',w:8.8,at:[68,110]},{s:[3,4,5,6,7,8,9,10,11],m:'leaf',w:7,at:[336,80]}],gone:['f','fl'],
 bg:bg(H,'#e6ecf6','#fbfbf8','#cfe3b0')+H.cloud(70,44,.6,'#fff','#c5ddec'),
 mid:g('md','<path d="M146 262Q150 130 226 126Q302 130 308 262Z" fill="#a9cf85" stroke="#5a8a4a" stroke-width="5"/><path d="M176 220q10 -8 18 0M240 180q10 -8 18 0M262 232q10 -8 18 0" stroke="#5a8a4a" stroke-width="4" fill="none" stroke-linecap="round"/>',OB),
 front:g('fl','<path d="M322 286v-20M332 288v-26M342 286v-18" stroke="#3f8a3a" stroke-width="3"/><circle cx="322" cy="264" r="7" fill="#ffb0cb" stroke="#c04a78" stroke-width="2"/><circle cx="332" cy="258" r="7" fill="#ffd34d" stroke="#a87400" stroke-width="2"/><circle cx="342" cy="266" r="7" fill="#fff" stroke="#8d8d8d" stroke-width="2"/>',O1)+frog('f',364,290,.34,[D,L,D]),
 run({s,cap,walk,sw,grow,turn,pop,mv}){
  cap(.1,'<i>흙(土)</i>을 한 삽, 두 삽');walk('f',60,0,.1,.7);sw('f',1,.9);grow(0,.5,1.1);[.7,1.1,1.5].forEach(t=>s('thud',t));
  cap(2.1,'둥그렇게 봉긋 쌓아 올리고');pop('md',2.1);s('grow',2.1);
  cap(3.5,'잔디를 곱게 입힌 <em>무덤(冢)</em>');turn('md',1,3.5,1.6);
  cap(5.2,'꽃을 놓고 인사해요. <em>무덤</em>이에요');sw('f',2,5.1);pop('fl',5.1);s('tick',5.1);mv('f',[[0,0,0],[0,2,-22],[0,2,-22],[0,0,0]],5.5,1.3)}}),
致:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'gold',w:7.8,at:[72,70]},{s:[6,7,8,9],m:'red',w:8.2,at:[332,96]}],gone:['f','a','fg'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0')+'<path d="M0 284H400" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>',
 front:g('fg',H.flag(364,262,1,'#ee5a4c')+word(376,176,'도착','#a8322a',16),{off:1,org:'0 100%'})+frog('a',318,290,.34,[cc(SD,C1),cc(R,C1),cc(U,C1)])+frog('f',46,290,.36,[D,W,U])+bub('h',78,206,'조금만 더!')+bub('b',300,214,'도착이다!','#2f78b8'),
 run({s,cap,walk,sw,grow,pop,say,mv,hop}){
  mv('a',[[-220,0],[-220,0]],0,.1);walk('f',-80,0,.1,.7);cap(.1,'느릿느릿 지친 친구');pop('fg',.4);s('pop',.4);mv('a',[[-220,0],[-200,0],[-190,0]],.6,1.2);s('sad',1);
  cap(2,'“조금만 더!” 자꾸 <em>재촉하니(攵)</em>');sw('f',1,2);say('h',2,1.7);s('alert',2);grow(1,2.1,1.1);
  cap(3.7,'힘을 내서 목표에 <i>이르도록(至)</i>');sw('a',1,3.4);const p=[];for(let i=0;i<=10;i++)p.push([-190+i*19,i%2?-10:0]);mv('a',p,3.4,2,'linear');[3.5,3.9,4.3,4.7].forEach(t=>s('hop',t));grow(0,3.7,1.5);
  cap(5.5,'마침내 <em>이르렀어요</em>');sw('a',2,5.4);say('b',5.4,1.5);hop('a',5.5);sw('f',2,5.5);hop('f',5.6);s('ding',5.4)}})
});

/* N1 Part 9 (繰尾描鈴盤項喪伴懸契) — 2026-12-22 */
Object.assign(window.KTAKE,{
繰:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.8,at:[68,100]},{s:[6,7,8,9,10,11,12,13,14,15,16,17,18],m:'leaf',w:5.6,at:[332,70]}],gone:['f','sp'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 front:g('tr','<path d="M236 262V120M236 190L190 150M236 170L286 136" stroke="#8a5a2c" stroke-width="12" stroke-linecap="round"/>'+H.bird(236,96,.7,'#ffd34d')+H.bird(186,132,.65,'#7cc8ff')+H.bird(290,120,.65,'#ffb0cb',1),OB)+g('sp',H.spool(318,240,1,'#ee5a4c'),O1)+FR(frog)+bub('h',240,52,'짹짹짹짹!','#2f8a4a')+bub('b',334,200,'빙글빙글!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,A,hop}){
  cap(.1,'<em>새 떼(喿)</em>가 나무에서 쉴 새 없이 짹짹');walk('f',60,0,.1,.7);pop('tr',.3);say('h',.8,1.4);[.9,1.1,1.3,1.6,1.8,2].forEach(t=>s('tick',t));mv('tr',[[0,0],[0,-3],[0,0],[0,-3],[0,0]],.9,1);turn('tr',1,2.3,1.7);
  cap(3.9,'그만큼 바쁘게 <i>실(糸)</i>을');sw('f',1,3.8);pop('sp',3.8);grow(0,3.9,1.5);A('sp',[{opacity:1,transform:'rotate(0)'},{opacity:1,transform:'rotate(1080deg)'}],4,2.4,'linear');[4,4.5,5,5.5].forEach(t=>s('wind',t));
  cap(5.5,'빙글빙글 감아 <em>당겨요</em>');say('b',5.4,1.5);sw('f',3,5.9);hop('f',6)}}),
尾:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'brown',w:8.6,at:[72,80]},{s:[3,4,5,6],m:'orange',w:8.4,at:[318,150]}],gone:['f'],
 bg:bg(H,'#fff1e6','#fffaf4','#cfe3b0'),
 front:g('fx',H.beast(150,200,1.3,'dog',1),O1)+g('tl','<path d="M196 226Q236 236 250 200Q258 168 240 136Q286 134 300 178Q308 232 258 252Q220 262 196 226Z" fill="#ffab66" stroke="#b3581a" stroke-width="5" stroke-linejoin="round"/><path d="M240 136Q272 134 288 156L274 160L268 172L256 164L250 172Q250 152 240 136Z" fill="#fff" stroke="#b3581a" stroke-width="4" stroke-linejoin="round"/>',{off:1,org:'0 90%'})+FR(frog)+bub('b',334,206,'폭신폭신!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,A,say,hop}){
  cap(.1,'복슬복슬한 <i>몸(尸)</i>이 지나가요');walk('f',60,0,.1,.7);fly('fx',[[-240,0],[-160,-8],[-80,0],[-30,-8],[0,0]],.2,1.3,'linear');[.3,.7,1.1].forEach(t=>s('hop',t));turn('fx',0,1.9,1);
  cap(3,'그 뒤로 <em>털(毛)</em>이 북슬북슬');pop('tl',2.9);s('pop',2.9);A('tl',[0,14,-10,14,-10,0].map(r=>({opacity:1,transform:`rotate(${r}deg)`})),3.3,1.2);sw('f',2,3.1);turn('tl',1,4.5,1);
  cap(5.2,'살랑살랑 <em>꼬리</em>예요');A('p1',[0,8,-6,8,-6,0].map(r=>({transform:`rotate(${r}deg)`})),5.4,1.4);s('wind',5.4);sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.5)}}),
描:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[74,96]},{s:[3,4,5,6,7,8,9,10],m:'leaf',w:7,at:[334,80]}],gone:['f','br'],
 bg:bg(H,'#eef3f8','#fbfdff'),
 mid:g('cv','<path d="M200 262L216 240M286 262L270 240" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><rect x="172" y="60" width="142" height="186" rx="6" fill="#fff" stroke="#c98b4f" stroke-width="6"/>',O1),
 front:g('br','<path d="M0 0L34 -50" stroke="#c98b4f" stroke-width="7" stroke-linecap="round"/><path d="M-6 10Q-10 0 0 -4L8 4Q4 14 -6 10Z" fill="#3f8a3a" stroke="#2f5f2a" stroke-width="2"/>',O1)+FR(frog)+bub('b',330,206,'새싹 완성!'),
 run({s,cap,walk,sw,grow,pop,show,mv,say,hop,hide}){
  cap(.1,'하얀 도화지를 펼치고');walk('f',60,0,.1,.7);pop('cv',.3);s('pop',.3);
  cap(1.6,'<i>손(扌)</i>에 붓을 쥐고');sw('f',1,1.6);grow(0,1.6,1);s('hop',1.6);
  cap(2.9,'파릇한 <em>새싹(苗)</em>을 쓱쓱');show('br',2.8);mv('br',[[180,80],[300,72],[210,90],[270,110],[190,150],[290,150],[190,240],[290,240],[240,190]],2.8,2.4,'linear');grow(1,2.9,2.3);[3,3.6,4.2,4.8].forEach(t=>s('splash',t));hide('br',5.3,.3);
  cap(5.3,'예쁘게 <em>그렸어요</em>');sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.4);s('ding',5.3)}}),
鈴:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7],m:'gold',w:7,at:[70,100]},{s:[8,9,10,11,12],m:'violet',w:7.8,at:[334,100]}],gone:['f','a','b','w1','w2'],
 bg:bg(H,'#fff6dd','#fffbf2'),
 front:g('bl','<path d="M90 190Q104 176 106 140Q108 104 132 104Q156 104 158 140Q160 176 174 190Z" fill="#ffd34d" stroke="#a87400" stroke-width="5" stroke-linejoin="round"/><circle cx="132" cy="200" r="10" fill="#a87400"/><path d="M132 104v-14" stroke="#a87400" stroke-width="6" stroke-linecap="round"/>',{off:1,org:'50% 0'})+[1,2].map(i=>g('w'+i,rope(`M${74-i*10} ${120-i*8}Q${58-i*14} 146 ${74-i*10} ${172+i*8}M${190+i*10} ${120-i*8}Q${206+i*14} 146 ${190+i*10} ${172+i*8}`,'#e0a400',4),O1)).join('')+frog('a',34,292,.28,[cc(['zz','down'],C1),cc(U,C1)])+frog('b',70,288,.28,[cc(['zz','down'],C2),cc(U,C2)])+frog('f',350,290,.38,[ad(D,{over:H.OHAT}),ad(L,{over:H.OHAT}),ad(W,{over:H.OHAT})])+bub('h',326,200,'모두 일어나!'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop}){
  cap(.1,'반짝이는 <i>쇠(金)</i>로 만든 것을');walk('f',60,0,.1,.7);pop('bl',.3);s('pop',.3);
  cap(1.5,'딸랑딸랑 흔들면');sw('f',1,1.5);A('bl',[0,18,-18,18,-18,18,0].map(r=>({opacity:1,transform:`rotate(${r}deg)`})),1.5,1.6);[1.6,2.1,2.6].forEach(t=>s('ding',t));[1,2].forEach(i=>[0,.7].forEach(k=>A('w'+i,[{opacity:0},{opacity:1},{opacity:0}],1.6+i*.15+k,.6)));turn('bl',0,3.2,1.2);
  cap(3.7,'“모두 일어나!” <em>명령(令)</em>이 퍼져요');sw('f',2,3.7);say('h',3.7,1.7);grow(1,3.8,1.2);['a','b'].forEach((n,i)=>{sw(n,1,4.2);hop(n,4.3+i*.15)});
  cap(5.4,'맑은 소리의 <em>방울</em>이에요');A('p0',[0,5,-5,5,0].map(r=>({transform:`rotate(${r}deg)`})),5.4,1.1);s('ding',5.4);s('ding',5.9)}}),
盤:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9],m:'wood',w:6.4,at:[78,90]},{s:[10,11,12,13,14],m:'ink',w:7,at:[72,226]}],gone:['f','fd'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 front:g('pt','<path d="M110 216H300Q290 254 206 256Q120 254 110 216Z" fill="#fff" stroke="#2f78b8" stroke-width="5" stroke-linejoin="round"/><path d="M130 230h150" stroke="#bfe4ff" stroke-width="5"/>',O1)+g('fd',H.fish(150,186,.7)+'<circle cx="206" cy="190" r="17" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3"/><circle cx="244" cy="192" r="15" fill="#8ccb6c" stroke="#3f8a3a" stroke-width="3"/>',O1)+FR(frog)+bub('b',330,206,'다 담았다!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,hide,mv,say,hop}){
  cap(.1,'널찍한 <em>그릇(皿)</em>이 있어요');walk('f',60,0,.1,.7);pop('pt',.3);s('pop',.3);
  cap(1.5,'맛있는 걸 담아서');fly('fd',[[0,-120],[0,4],[0,0]],1.5,.6,'ease-in');s('thud',2);
  cap(2.5,'이리저리 <i>옮겨(般)</i> 다녀요');sw('f',1,2.4);mv('pt',[[0,0],[-50,-6],[40,-6],[0,0]],2.5,1.3);mv('fd',[[0,0],[-50,-6],[40,-6],[0,0]],2.5,1.3);s('wind',2.6);s('wind',3.2);hide('fd',3.9,.4);turn('pt',1,3.9,1);grow(0,4.1,1.5);
  cap(5.4,'음식을 나르는 <em>소반</em>이에요');sw('f',3,5.4);say('b',5.4,1.5);hop('f',5.5);s('ding',5.4)}}),
項:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'wood',w:9,at:[74,100]},{s:[3,4,5,6,7,8,9,10,11],m:'skin',w:7,at:[336,58]}],gone:['f','bb','ls'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 front:g('ls','<rect x="316" y="84" width="76" height="86" rx="6" fill="#fff" stroke="#c49a72" stroke-width="3"/>'+[0,1,2].map(i=>word(332,108+i*24,i+1,'#d9302c',16)+`<path d="M346 ${102+i*24}h34" stroke="#8d8d8d" stroke-width="4" stroke-linecap="round"/>`).join(''),O1)+g('bb','<circle cx="240" cy="34" r="16" fill="#ffd34d" stroke="#a87400" stroke-width="3.500"/><path d="M234 50h12" stroke="#5d6976" stroke-width="5"/>',O1)+frog('f',350,290,.36,[ad(D,{over:H.HELM}),ad(L,{over:H.HELM}),ad(W,{over:H.HELM}),ad(U,{over:H.HELM})])+bub('b',334,214,'하나씩 착착!'),
 run({s,cap,walk,sw,grow,pop,wob,say,hop,mv}){
  cap(.1,'할 일이 뒤죽박죽 쌓인 <i>장인(工)</i>이');walk('f',60,0,.1,.7);grow(0,.4,1.2);[.5,.9,1.3].forEach(t=>s('thud',t));
  cap(2.2,'<em>머리(頁)</em>를 이리저리 굴려');grow(1,2.2,1.8);mv('p1',[[0,0,0],[0,0,6],[0,0,-6],[0,0,5],[0,0,0]],3.2,1.3);s('grow',2.3);
  cap(4.1,'번뜩!');pop('bb',4);s('ding',4);sw('f',2,4);wob('bb',4.4,10,.7);
  cap(5,'1, 2, 3 나눈 것이 <em>항목</em>이에요');pop('ls',4.9);s('pop',4.9);sw('f',3,5.1);say('b',5.1,1.6);hop('f',5.2)}}),
喪:({H,g,frog,bub})=>({T:7.4,parts:[{s:[0,1],m:'wood',w:7.4,at:[96,64]},{s:[2,3,4,5,6,7],m:'red',w:6.4,at:[84,130]},{s:[8,9,10,11],m:'stone',w:8,at:[76,220]}],gone:['f','a','d0','d1'],
 bg:H.sky('#d9deee','#f5f4f6',262)+H.cloud(76,40,.6,'#eef0f6','#b9bfd2')+H.gr(262,'#c9cdb8'),
 front:g('bn',rope('M200 122q-10 22 0 42t0 42','#8d8d8d',3)+'<path d="M194 128l6 -8l6 8z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3" stroke-linejoin="round"/>'+'<circle cx="200" cy="92" r="30" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4"/><circle cx="190" cy="82" r="7" fill="#fff" opacity=".7"/>',O1)+frog('a',46,290,.36,[cc(SD,C1),cc(SU,C1)])+frog('f',350,290,.36,[D,SU,SD])+[[60,226],[336,226]].map((q,i)=>g('d'+i,tear(H,q[0]-14,q[1])+tear(H,q[0]+22,q[1]),O1)).join('')+bub('b',326,204,'보고 싶어…','#2f78b8'),
 run({s,cap,walk,sw,grow,A,say,mv,pop,hide}){
  walk('f',60,0,.1,.7);walk('a',-80,0,.1,.7);cap(.1,'아끼던 것이 멀리 떠났어요');pop('bn',.2);mv('bn',[[0,0],[10,-120],[40,-330]],1,1.3,'ease-in');s('wind',1);grow(0,1.9,.7);
  cap(2.7,'<em>입(口口)</em> 둘이 엉엉 울고');sw('f',1,2.6);sw('a',1,2.6);grow(1,2.7,1.3);s('sad',2.7);s('sad',3.4);[0,1].forEach(i=>[0,.8,1.6].forEach(k=>A('d'+i,[{opacity:0,transform:'translateY(0)'},{opacity:1,transform:'translateY(14px)'},{opacity:0,transform:'translateY(40px)'}],2.8+k,.8)));
  cap(4.4,'슬픔의 <i>옷(衣)</i>을 입어요');grow(2,4.4,1.1);mv('p2',[[0,-30],[0,0]],4.4,.9);
  cap(5.8,'소중한 것을 <em>잃었어요</em>');sw('f',2,5.7);sw('a',0,5.7);say('b',5.8,1.5)}}),
伴:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1],m:'ink',w:8.8,at:[72,100]},{s:[2,3,4,5,6],m:'pink',w:8.2,at:[338,90]}],gone:['f','a','h1'],
 bg:bg(H,'#ffeef3','#fffafc','#cfe3b0'),
 front:g('hl','<path d="M240 118Q206 84 182 112Q164 146 240 204Z" fill="#6fb6ea" stroke="#1f5f96" stroke-width="4" stroke-linejoin="round"/>',O1)+g('hr','<path d="M240 118Q274 84 298 112Q316 146 240 204Z" fill="#ffb0cb" stroke="#c04a78" stroke-width="4" stroke-linejoin="round"/>',O1)+frog('a',46,290,.36,[cc(SD,C1),cc(U,C1)])+frog('f',350,290,.36,[R,U])+g('h1',H.heart(346,200,.9)+H.heart(56,206,.8),O1)+bub('b',326,206,'같이 가자!'),
 run({s,cap,walk,sw,grow,fly,hide,pop,say,hop}){
  cap(.1,'<i>사람(亻)</i>이 혼자 걸어가요');walk('a',-80,0,.1,.9);grow(0,.6,1);s('sad',.8);fly('hl',[[-30,0],[-30,0]],1.4,.1);
  cap(2.2,'마음이 <em>반(半)</em>쪽 빈 것 같을 때');walk('f',80,0,2.1,.9);fly('hr',[[90,0],[40,0],[30,0]],2.6,.7);
  cap(3.6,'나머지 반쪽이 딱!');fly('hl',[[-30,0],[4,0],[0,0]],3.5,.5);fly('hr',[[30,0],[-4,0],[0,0]],3.5,.5);s('thud',3.8);s('ding',3.9);hide('hl',4.4,.4);hide('hr',4.4,.4);grow(1,4.3,1.1);
  cap(5.2,'함께하는 <em>짝</em>이 됐어요');sw('a',1,4.4);sw('f',1,4.4);say('b',5,1.7);pop('h1',5.2);hop('a',5.2);hop('f',5.3);s('pop',5.2)}}),
懸:({H,g,frog,bub})=>({T:7.6,parts:[{s:[0,1,2,3,4,5,6,7,8],m:'wood',w:5.6,at:[84,80]},{s:[9,10,11,12,13,14,15],m:'red',w:5.8,at:[324,80]},{s:[16,17,18,19],m:'pink',w:7.8,at:[70,226]}],gone:['f'],
 bg:bg(H,'#efeaff','#fdfbff'),
 front:g('ho',H.house(148,190,.9),O1)+g('ht',rope('M250 40V206','#d9302c',4)+H.heart(250,204,1.5),{off:1,org:'50% 0'})+FR(frog)+bub('b',330,206,'두근두근…','#d64f80'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,wob}){
  cap(.1,'옆 <i>고을(県)</i>에서 올 소식을 기다려요');walk('f',60,0,.1,.7);pop('ho',.3);s('pop',.3);turn('ho',0,1.4,1.3);
  cap(2.8,'<em>끈을 이어(系)</em>');sw('f',1,2.8);grow(1,2.8,1.3);s('grow',2.8);
  cap(4,'<i>마음(心)</i>을 대롱대롱');pop('ht',4);A('ht',[0,12,-12,12,-10,0].map(r=>({opacity:1,transform:`rotate(${r}deg)`})),4.3,1.3);[4.3,4.8,5.3].forEach(t=>s('tick',t));sw('f',2,4.1);say('b',4.2,1.6);turn('ht',2,5.6,1);
  cap(5.9,'애타게 <em>매달았어요</em>');A('p2',[0,-6,6,-4,0].map(x=>({transform:`translateX(${x}px)`})),6.4,1);s('thud',6)}}),
契:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3],m:'brown',w:7.4,at:[72,90]},{s:[4,5],m:'iron',w:8,at:[330,90]},{s:[6,7,8],m:'wood',w:8.4,at:[72,230]}],gone:['f','a','sp'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 mid:g('bd','<rect x="92" y="46" width="106" height="126" rx="8" fill="#e8c594" stroke="#8a5a2c" stroke-width="5"/><path d="M108 70h20M170 150h16" stroke="#c49a62" stroke-width="4" stroke-linecap="round"/>',O1),
 front:g('sp',shine(H,[[90,40],[204,60],[210,150],[330,150]]),O1)+frog('a',42,290,.32,[cc(D,C1),cc(U,C1)])+FR(frog)+bub('h',326,206,'꼭 지킬게!')+bub('b',74,212,'약속!','#2f78b8'),
 run({s,cap,walk,sw,grow,pop,hide,mv,say,hop}){
  cap(.1,'나무판을 앞에 두고');walk('f',60,0,.1,.7);walk('a',-80,0,.1,.7);pop('bd',.4);s('thud',.4);
  cap(1.6,'<em>칼(刀)</em>을 들어');sw('f',1,1.6);grow(1,1.6,.8);s('tick',1.6);
  cap(2.6,'사각사각 <i>새기며(丰)</i>');mv('p1',[[0,0],[-60,10],[-40,40],[-70,60],[0,0]],2.6,1.7);grow(0,2.7,1.5);[2.8,3.2,3.6,4].forEach(t=>s('splash',t));
  cap(4.4,'<i>크게(大)</i> 약속해요');grow(2,4.4,1);mv('p2',[[0,30],[0,0]],4.4,.8);say('h',4.3,1.5);sw('f',2,4.4);hide('bd',4.5,.5);
  cap(5.7,'이렇게 <em>맺어요</em>');sw('f',3,5.6);sw('a',1,5.6);say('b',5.6,1.5);pop('sp',5.6);hop('f',5.7);hop('a',5.7);s('ding',5.6)}})
});

/* N1 Part 10 (掲躍棄邸籍還慮枠露沖) — 2026-12-22 */
Object.assign(window.KTAKE,{
掲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.4,at:[72,96]},{s:[3,4,5,6,7,8,9,10],m:'wood',w:7,at:[334,84]}],gone:['f','pn'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 mid:g('bd','<path d="M184 262V200M284 262V200" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/><rect x="164" y="50" width="142" height="160" rx="6" fill="#dcb27c" stroke="#8a5a2c" stroke-width="6"/>',O1),
 front:g('pp','<rect x="196" y="84" width="78" height="90" rx="3" fill="#fff" stroke="#8d8d8d" stroke-width="3"/>'+word(235,116,'축제','#d9302c',22)+'<path d="M210 134h50M210 148h50M210 162h34" stroke="#bbb" stroke-width="4" stroke-linecap="round"/>',O1)+g('pn','<circle cx="235" cy="86" r="7" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="2.5"/>',O1)+FR(frog)+bub('b',330,206,'다들 보세요!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,fly,mv,say,hop}){
  cap(.1,'커다란 <em>게시판</em>이 있어요');walk('f',60,0,.1,.7);pop('bd',.3);s('thud',.4);
  cap(1.7,'<i>손(扌)</i>을 높이높이 뻗어');sw('f',1,1.7);grow(0,1.7,1);mv('p0',[[0,50],[0,-8],[0,0]],1.7,1);s('hop',1.8);
  cap(3,'소식을 착! 붙이고');fly('pp',[[110,130,20],[40,20,-6],[0,0,0]],3,.8);s('wind',3);pop('pn',3.8);s('thud',3.8);
  turn('pp',1,4.5,1.4);hide('bd',4.7,.6);
  cap(4.9,'잘 보이게 <em>내걸어요</em>');sw('f',3,5.2);say('b',5.2,1.6);hop('f',5.4);s('ding',5.3)}}),
躍:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'frog',w:7,at:[70,100]},{s:[7,8,9,10,11,12,13,14,15,16,17,18,19,20],m:'orange',w:5.6,at:[336,80]}],gone:['f'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 front:g('bd2',H.bird(236,226,1.4,'#ffab66')+'<path d="M204 226Q160 236 150 262" stroke="#b3581a" stroke-width="7" fill="none" stroke-linecap="round"/>',O1)+FR(frog)+bub('h',318,206,'나도 뛸래!')+bub('b',334,190,'폴짝!'),
 run({s,cap,walk,sw,grow,turn,fly,say,mv,hop}){
  cap(.1,'<em>꿩(翟)</em> 한 마리가 푸드덕!');walk('f',60,0,.1,.7);fly('bd2',[[-240,0],[-170,-60],[-110,0],[-50,-90],[0,-40]],.2,1.9);[.4,1.1,1.8].forEach(t=>s('wind',t));turn('bd2',1,2.2,1.5);
  cap(3.5,'그걸 보고 <i>발(足)</i>에 힘을 모아');say('h',2.4,1.5);sw('f',2,2.4);grow(0,3.5,1.3);s('grow',3.5);mv('f',[[0,0],[0,6]],4.4,.3);
  cap(5,'폴짝! 높이 <em>뛰어올라요</em>');sw('f',3,4.9);mv('f',[[0,6],[0,-90,-8],[0,0,0]],4.9,.9);mv('p0',[[0,0],[0,-16],[0,0]],4.9,.8);mv('p1',[[0,0],[0,-16],[0,0]],5,.8);s('hop',4.9);s('thud',5.8);hop('f',6,16);s('hop',6);say('b',5.9,1)}}),
棄:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,7,8],m:'red',w:6.4,at:[84,76]},{s:[4,5,6],m:'skin',w:7.4,at:[72,150]},{s:[9,10,11,12],m:'wood',w:8.2,at:[76,224]}],gone:['f','fl'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('tr',H.tree(200,262,1.1),OB),
 front:g('bg3',H.bag(200,136,1.7,'#ee8a7a'),O1)+g('fl',[[86,60],[320,90],[90,196]].map(q=>`<path d="M${q[0]} ${q[1]}q10 -10 0 -18t0 -18M${q[0]+14} ${q[1]}q10 -10 0 -18t0 -18" stroke="#a6b07a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join(''),O1)+FR(frog)+bub('h',328,206,'너무 낡았어')+bub('b',330,206,'아, 후련해!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,say,hop,mv}){
  cap(.1,'커다란 <i>나무(木)</i> 아래까지 왔어요');walk('f',60,0,.1,.7);pop('tr',.3);s('grow',.3);turn('tr',2,1.3,1.2);
  cap(2.6,'오래된 짐을');fly('bg3',[[140,110,20],[60,0,0],[0,0,0]],2.6,.7);s('hop',2.6);say('h',2.6,1.4);turn('bg3',0,3.5,1.2);
  cap(4.2,'<em>두 손(廾)</em>으로 번쩍 들었다가');sw('f',1,4.2);grow(1,4.2,.9);mv('p1',[[0,30],[0,-10],[0,0]],4.2,1);mv('p0',[[0,0],[0,-14],[0,0]],4.7,.7);s('hop',4.5);
  cap(5.5,'쿵! <em>버렸어요</em>');s('thud',5.4);sw('f',3,5.5);say('b',5.4,1.5);hop('f',5.6)}}),
邸:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'wood',w:8.4,at:[72,90]},{s:[5,6,7],m:'leaf',w:8.8,at:[322,96]}],gone:['f','a','sp'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0')+[26,62].map(x=>`<path d="M${x} 262v-20" stroke="#8a5a2c" stroke-width="4"/><circle cx="${x}" cy="232" r="13" fill="#8ccb6c"/>`).join(''),
 mid:g('hs',H.house(156,262,1.3),OB),
 front:g('hl',H.mt(262,262,96,190),OB)+g('sp',shine(H,[[90,40],[222,50],[330,40]]),O1)+frog('a',34,292,.28,[cc(W,C1)])+FR(frog)+bub('h',80,214,'우아, 크다!')+bub('b',330,206,'어서 와요!'),
 run({s,cap,walk,sw,turn,pop,say,hop}){
  cap(.1,'<i>고을(阝)</i> 언덕에');walk('f',60,0,.1,.7);pop('hl',.3);s('grow',.3);turn('hl',1,1.4,1);
  cap(2.4,'<em>근본(氐)</em>부터 튼튼히 다져');sw('f',1,2.4);[2.5,2.9,3.3].forEach(t=>s('thud',t));pop('hs',2.7);turn('hs',0,3.8,1.3);
  cap(4.9,'으리으리하게 지은');walk('a',-80,0,4.7,.8);say('h',5,1.1);pop('sp',5.1);
  cap(5.9,'큰 <em>집</em>, 저택이에요');sw('f',3,5.8);say('b',5.9,1.1);hop('f',5.9);s('ding',5.9)}}),
籍:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'leaf',w:6.4,at:[74,60]},{s:[6,7,8,9,10,11],m:'wood',w:6.8,at:[66,170]},{s:[12,13,14,15,16,17,18,19],m:'brown',w:6.4,at:[336,130]}],gone:['f','a','br'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 mid:g('bk',[0,1,2,3,4].map(i=>`<rect x="${206+i*18}" y="116" width="16" height="140" rx="3" fill="#e8d59a" stroke="#a8873a" stroke-width="2.5"/>`).join('')+'<path d="M204 146h94M204 222h94" stroke="#d9302c" stroke-width="3"/>'+word(214,190,'김','#444',13)+word(232,190,'이','#444',13)+word(250,190,'박','#444',13)+word(268,190,'최','#444',13)+word(286,190,'정','#444',13),O1),
 front:g('br','<path d="M0 0L26 -46" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/><path d="M-6 10Q-8 0 0 -5L7 3Q4 12 -6 10Z" fill="#333"/>',O1)+frog('a',36,292,.32,[cc(D,C3,{over:H.MUST}),cc(U,C3,{over:H.MUST})])+FR(frog)+bub('h',72,214,'내 이름도!')+bub('b',334,206,'다 적었다!'),
 run({s,cap,walk,sw,grow,turn,pop,show,hide,mv,say,hop,A}){
  cap(.1,'<i>대나무(竹)</i>를 쪼갠 쪽에');walk('f',60,0,.1,.7);grow(0,.3,1.2);s('grow',.3);pop('bk',1.1);s('pop',1.1);
  cap(2,'<em>쟁기(耒)</em>질하던');walk('a',-80,0,1.9,.8);grow(1,2,1.2);A('p1',[0,-10,8,-10,0].map(r=>({transform:`rotate(${r}deg)`})),2.9,.9);s('thud',3);s('thud',3.5);
  cap(3.8,'<i>옛(昔)</i> 사람들 이름을 쓱쓱');sw('f',1,3.8);say('h',3.8,1.4);show('br',3.8);mv('br',[[214,170],[214,200],[250,170],[250,200],[286,170],[286,200]],3.8,1,'linear');[3.9,4.2,4.5].forEach(t=>s('splash',t));hide('br',4.9,.2);turn('bk',2,4.8,1.2);
  cap(5.7,'이름을 적은 <em>문서</em>예요');sw('f',3,5.7);sw('a',1,5.7);say('b',5.7,1.4);hop('f',5.8);s('ding',5.8)}}),
還:({H,g,frog,bub})=>({T:7,parts:[{s:[13,14,15],m:'gold',w:8.4,at:[70,120]},{s:[0,1,2,3,4,5,6,7,8,9,10,11,12],m:'violet',w:5.8,at:[336,80]}],gone:['f','a','hm'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('hm',H.house(44,262,.56),OB),
 front:frog('a',52,290,.3,[cc(SD,C2),cc(U,C2)])+g('ar',rope('M230 92A56 56 0 1 1 176 134','#9a6be0',9)+'<path d="M176 106l-20 34l34 4z" fill="#9a6be0"/>',O1)+frog('f',96,290,.34,[R,L,U])+bub('h',84,206,'다녀올게!')+bub('b',110,206,'다녀왔어!'),
 run({s,cap,walk,sw,grow,turn,pop,say,mv,A,hop}){
  cap(.1,'<i>길(辶)</i>을 따라 집을 나섰다가');pop('hm',.1);say('h',.3,1.3);grow(0,.5,1.3);const w=(a,b,t,d)=>{const p=[];for(let i=0;i<=8;i++)p.push([a+(b-a)*i/8,i%2?-10:0]);mv('f',p,t,d,'linear')};w(0,250,1.4,1.4);[1.5,1.9,2.3].forEach(t=>s('hop',t));
  cap(2.9,'한 바퀴 빙 <em>돌아서(睘)</em>');pop('ar',2.8);A('ar',[{opacity:1,transform:'rotate(0)'},{opacity:1,transform:'rotate(360deg)'}],3,1.1);s('wind',3);turn('ar',1,4,1.4);sw('f',1,3.6);
  cap(4.6,'다시 집으로');w(250,0,4.2,1.4);[4.3,4.7,5.1].forEach(t=>s('hop',t));
  cap(5.6,'<em>돌아왔어요</em>');sw('f',2,5.6);sw('a',1,5.6);say('b',5.6,1.4);hop('a',5.7);s('ding',5.6)}}),
慮:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'orange',w:7.4,at:[72,110]},{s:[6,7,8,9,10,11,12,13,14],m:'violet',w:7,at:[330,130]}],gone:['f','tc'],
 bg:H.sky('#d6e6d2','#f3f8f0',262)+H.gr(262,'#b5cf9a')+[20,372].map(x=>`<path d="M${x} 262V110" stroke="#8a6a4a" stroke-width="12"/><circle cx="${x}" cy="90" r="42" fill="#8fbf82"/>`).join(''),
 front:g('tg',`<path d="M150 70q-6 -26 14 -26q10 2 14 14M250 70q6 -26 -14 -26q-10 2 -14 14" fill="#ffb347" stroke="#a85a10" stroke-width="4"/><ellipse cx="200" cy="100" rx="60" ry="50" fill="#ffb347" stroke="#a85a10" stroke-width="5"/><path d="M200 52v22M182 56l4 18M218 56l-4 18M142 96h18M144 112h16M258 96h-18M256 112h-16" stroke="#5a3010" stroke-width="5" stroke-linecap="round"/><circle cx="178" cy="98" r="6" fill="#222"/><circle cx="222" cy="98" r="6" fill="#222"/><path d="M192 112h16l-8 8z" fill="#c04a4a"/><path d="M184 124q8 10 16 0q8 10 16 0" stroke="#5a3010" stroke-width="4" fill="none" stroke-linecap="round"/>`,O1)+g('tc',[[318,216,5],[306,200,8]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#fff" stroke="#9a86c9" stroke-width="3"/>`).join(''),O1)+frog('f',350,290,.36,[D,SU,SD])+bub('h',318,206,'나오면 어쩌지?')+bub('b',322,206,'조심해야겠다…'),
 run({s,cap,walk,sw,grow,turn,fly,pop,hide,say,mv,A}){
  cap(.1,'깊은 숲에 왔어요');walk('f',60,0,.1,.8);s('wind',.4);
  cap(1.3,'“<i>호랑이(虍)</i>를 만나면 어쩌나?”');pop('tg',1.4);s('alert',1.4);sw('f',1,1.6);say('h',1.8,1.5);A('tg',[1,1.08,1,1.08,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.9,1);mv('f',[[0,0],[-4,0],[4,0],[-4,0],[4,0],[0,0]],1.9,1);turn('tg',0,3.1,1.3);
  cap(3.9,'<em>생각(思)</em>이 꼬리를 물고');pop('tc',3.8);grow(1,3.9,1.6);s('grow',3.9);hide('tc',5.1,.3);
  cap(5.6,'이것저것 <em>염려해요</em>');sw('f',2,5.5);say('b',5.5,1.4);s('sad',5.6);mv('f',[[0,0,0],[0,0,-8],[0,0,8],[0,0,0]],5.7,1.1)}}),
枠:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'wood',w:8.6,at:[72,100]},{s:[4,5,6,7],m:'gold',w:8.6,at:[338,90]}],gone:['f','sp'],
 bg:bg(H,'#fff4dd','#fffbf2'),
 mid:g('pc',box(196,76,96,116,'#fff','#c9c2b4')+H.sun(270,102,9)+H.mt(230,186,58,58)+H.mt(262,186,44,38),O1),
 front:g('fr','<path d="M178 58H310V210H178ZM196 76V192H292V76Z" fill="#e0b04a" fill-rule="evenodd" stroke="#8a5a2c" stroke-width="5" stroke-linejoin="round"/>',O1)+g('sp',shine(H,[[186,40],[330,50],[330,160]]),O1)+FR(frog)+bub('b',334,214,'딱 맞는 틀!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,fly,say,hop}){
  cap(.1,'예쁜 그림을 그렸는데');walk('f',60,0,.1,.7);pop('pc',.3);s('pop',.3);
  cap(1.6,'<i>나무(木)</i>를 가져와서');sw('f',1,1.6);grow(0,1.6,1.1);s('hop',1.7);
  cap(2.9,'둘레를 빙 둘러 <em>마무리(卆)</em>하면');fly('fr',[[0,-190],[0,6],[0,0]],2.9,.7,'ease-in');s('thud',3.4);s('thud',3.7);hide('pc',4.4,.5);turn('fr',1,4.3,1.2);
  cap(5.2,'튼튼한 <em>테</em>가 돼요');sw('f',3,5.2);pop('sp',5.2);say('b',5.3,1.5);hop('f',5.4);s('ding',5.2)}}),
露:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5,6,7],m:'water',w:6.2,at:[76,80]},{s:[8,9,10,11,12,13,14,15,16,17,18,19,20],m:'leaf',w:6,at:[74,210]}],gone:['f','rn','dw','sn'],
 bg:bg(H,'#dff0ff','#fbfefb','#b9dd98'),
 front:g('rn',[0,1,2,3,4,5,6,7].map(i=>H.drop(70+i*36,60+(i%3)*26,.9)).join(''),O1)+g('sn',H.sun(356,44,18),O1)+g('lf','<path d="M120 250Q180 160 300 178Q270 250 120 250Z" fill="#8ccb6c" stroke="#3f8a3a" stroke-width="5" stroke-linejoin="round"/><path d="M134 246Q200 210 280 186" stroke="#3f8a3a" stroke-width="3" fill="none"/>',O1)+g('dw',[[96,190],[314,150],[320,196],[84,140]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#bfe8ff" stroke="#3d9be0" stroke-width="2.500"/><circle cx="${q[0]-3}" cy="${q[1]-3}" r="2.500" fill="#fff"/>`).join(''),O1)+FR(frog)+bub('b',330,214,'반짝반짝!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop}){
  cap(.1,'밤새 <i>비(雨)</i>가 주룩주룩');walk('f',60,0,.1,.7);[0,.7].forEach(t=>A('rn',[{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(50px)'},{opacity:0,transform:'translateY(150px)'}],.2+t,.9));s('splash',.4);s('splash',1.1);grow(0,.8,1.3);
  cap(2.2,'비 갠 아침, 해가 반짝');pop('sn',2.2);s('ding',2.2);sw('f',2,2.2);
  cap(3.2,'<em>길(路)</em>가 풀잎을 보니');pop('lf',3.1);s('grow',3.1);sw('f',1,3.3);turn('lf',1,4,1.4);
  cap(5.3,'동글동글 <em>이슬</em>이 맺혔어요');pop('dw',5.2);s('pop',5.2);s('pop',5.4);sw('f',3,5.4);say('b',5.4,1.5);hop('f',5.5)}}),
沖:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'water',w:8.8,at:[72,130]},{s:[3,4,5,6],m:'red',w:8.6,at:[334,70]}],gone:['f','gl','is'],
 bg:H.sky('#dff1ff','#fbfeff',232)+H.water(232,'#8fd0f2')+H.sun(40,40,15),
 mid:g('is','<path d="M0 236q30 -26 60 0z" fill="#e8d59a" stroke="#b89a50" stroke-width="3"/><path d="M26 226q4 -18 0 -30" stroke="#8a5a2c" stroke-width="4" fill="none"/><path d="M26 196q-16 -8 -22 4M26 196q16 -8 22 4M26 196q2 -14 14 -14" stroke="#3f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>',O1),
 front:g('bt','<path d="M180 214H296L276 246H200Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5" stroke-linejoin="round"/><path d="M238 214V110" stroke="#8a5a2c" stroke-width="6"/><path d="M244 116Q296 150 290 200H244Z" fill="#fff" stroke="#c98b4f" stroke-width="4" stroke-linejoin="round"/>',O1)+g('gl','<path d="M348 112q10 -12 18 0q10 -12 18 0" stroke="#666" stroke-width="4" fill="none" stroke-linecap="round"/>',O1)+frog('f',348,288,.34,[D,W,U])+bub('b',326,204,'여긴 먼바다!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,fly,mv,say,hop,hide}){
  cap(.1,'출렁출렁 <i>물(氵)</i>을 헤치고');grow(0,.2,1.2);s('splash',.3);walk('f',70,0,.1,.8);
  cap(1.7,'배가 뭍을 떠나 멀리멀리');fly('bt',[[-170,0,0],[-110,-6,-4],[-50,4,3],[0,0,0]],1.6,1.7);mv('is',[[0,0],[-80,0]],2,1.6);[1.7,2.3,2.9].forEach(t=>s('splash',t));
  cap(3.5,'바다 한<em>가운데(中)</em>로 나오니');turn('bt',1,3.6,1.4);pop('gl',3.6);sw('f',1,3.6);
  cap(5.3,'사방이 물, 먼바다예요');sw('f',2,5.2);say('b',5.2,1.6);mv('p1',[[0,0],[0,5],[0,-4],[0,0]],5.3,1.4);hop('f',5.4);s('splash',5.3)}})
});

/* N1 Part 11 (緩需購充跡貢鹿却端獲) — 2026-12-22 */
Object.assign(window.KTAKE,{
緩:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.8,at:[68,100]},{s:[6,7,8,9,10,11,12,13,14],m:'skin',w:7,at:[336,80]}],gone:['f','a','r1','r2'],
 bg:bg(H,'#fff1e6','#fffaf4'),
 front:g('r1',rope('M66 256L330 256','#d9302c',5),O1)+g('r2',rope('M66 256Q110 236 140 262T220 264T300 262T330 256','#d9302c',5),O1)+frog('a',42,290,.36,[cc(R,C1),cc(U,C1)])+frog('f',352,290,.36,[L,W,U])+bub('h',318,206,'영차, 영차!')+bub('b',326,206,'아, 편하다~'),
 run({s,cap,walk,sw,grow,show,hide,pop,mv,say,A}){
  cap(.1,'<i>실(糸)</i>을 양쪽에서 잡고');walk('f',60,0,.1,.7);walk('a',-80,0,.1,.7);grow(0,.5,1.4);s('grow',.5);pop('r1',.9);
  cap(2.2,'영차! 팽팽히 <em>당기다가(爰)</em>');say('h',2.2,1.5);mv('f',[[0,0,0],[14,0,10],[4,0,4],[14,0,10],[8,0,6]],2.2,1.8);mv('a',[[0,0,0],[-10,0,-10],[-2,0,-4],[-10,0,-10],[-6,0,-6]],2.2,1.8);s('tick',2.3);s('tick',2.9);grow(1,2.4,1.7);
  cap(4.4,'툭! 놓으니');hide('r1',4.4,.1);show('r2',4.4);s('pop',4.4);mv('f',[[8,0,6],[0,0,0]],4.4,.3);mv('a',[[-6,0,-6],[0,0,0]],4.4,.3);sw('f',2,4.5);sw('a',1,4.5);
  cap(5.4,'흐물흐물 <em>느슨해져요</em>');say('b',5.2,1.6);A('p0',[0,4,-4,3,0].map(r=>({transform:`rotate(${r}deg)`})),5.2,1.6);s('wind',5.2);mv('f',[[0,0,0],[0,2,-8],[0,2,8],[0,0,0]],5.4,1.4)}}),
需:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7],m:'water',w:6.4,at:[76,80]},{s:[8,9,10,11,12,13],m:'brown',w:7.8,at:[82,200]}],gone:['f','cr','rn','sp'],
 bg:bg(H,'#fff0d0','#fffaf0','#d9b98a'),
 mid:g('cr','<path d="M96 276l22 -8l10 12l26 -10M200 280l20 -10l16 10l24 -8" stroke="#a87c48" stroke-width="4" fill="none" stroke-linejoin="round"/>',O1),
 front:g('dy',[150,200,250].map(x=>`<path d="M${x} 262Q${x-4} 220 ${x+20} 206" stroke="#a8873a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x} 236q-20 2 -22 16M${x+20} 206q12 6 8 18" stroke="#a8873a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join(''),O1)+g('sp',H.sprout(320,250,.7)+H.sprout(86,262,.8),OB)+g('rn',[0,1,2,3,4,5,6].map(i=>H.drop(110+i*30,150+(i%3)*18,.9)).join(''),O1)+frog('f',350,290,.36,[SD,W,U])+bub('h',318,206,'비가 필요해…','#a8322a')+bub('b',330,206,'비다, 비!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop}){
  cap(.1,'논밭이 쩍쩍 말라 버렸어요');walk('f',60,0,.1,.7);pop('cr',.2);pop('dy',.3);s('sad',.5);
  cap(1.8,'목이 타서 하늘만 <em>기다려요(而)</em>');say('h',1.7,1.6);turn('dy',1,2.1,1.3);
  cap(3.7,'드디어 <i>비(雨)</i>가 쏴아!');grow(0,3.6,1.3);sw('f',1,3.7);[4.1,4.8,5.5].forEach(t=>{s('splash',t);A('rn',[{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'translateY(40px)'},{opacity:0,transform:'translateY(100px)'}],t,.8)});
  cap(5.3,'꼭 필요해서 <em>쓰이는</em> 비예요');pop('sp',5.2);sw('f',2,5.2);say('b',5.3,1.5);hop('f',5.4);s('ding',5.3)}}),
購:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'gold',w:7.4,at:[70,100]},{s:[7,8,9,10,11,12,13,14,15,16],m:'wood',w:6.2,at:[338,80]}],gone:['f','a','bx2'],
 bg:bg(H,'#ffeef3','#fffafc'),
 front:g('mn',H.money(130,160,1.5),O1)+g('sh','<path d="M184 252V110H304V252M184 158H304M184 204H304" stroke="#8a5a2c" stroke-width="7" fill="none" stroke-linejoin="round"/>'+box(198,130,28,24,'#7cc8ff','#2f78b8')+box(240,126,34,28,'#ffd34d','#a87400')+box(206,176,40,24,'#ffb0cb','#c04a78')+box(262,174,26,26,'#8ccb6c','#3f8a3a')+box(202,224,34,24,'#c3a2f5','#6a45ad')+box(252,222,38,26,'#ffab66','#b3581a'),O1)+g('bx2',H.bag(322,284,.6,'#ffb0cb'),O1)+FR(frog)+bub('h',328,206,'이거 주세요!')+bub('b',330,206,'샀다!'),
 run({s,cap,walk,sw,turn,pop,mv,say,hop}){
  cap(.1,'그동안 모은 <i>돈(貝)</i>을 들고');walk('f',60,0,.1,.8);pop('mn',.3);s('pop',.3);mv('mn',[[0,0],[0,-10],[0,0]],.8,.5);turn('mn',0,1.4,1.1);
  cap(2.6,'칸칸이 <em>짜 맞춘(冓)</em> 진열대에서');pop('sh',2.5);s('thud',2.6);sw('f',2,2.6);turn('sh',1,3.8,1.4);
  cap(4,'“이거 주세요!”');sw('f',1,4);say('h',4,1.3);s('tick',4);
  cap(5.4,'갖고 싶던 걸 <em>샀어요</em>');pop('bx2',5.3);s('ding',5.3);sw('f',3,5.3);say('b',5.4,1.5);hop('f',5.5)}}),
充:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1],m:'wood',w:8.4,at:[78,60]},{s:[2,3],m:'orange',w:8.6,at:[84,140]},{s:[4,5],m:'frog',w:9,at:[74,220]}],gone:['f','rb'],
 bg:bg(H,'#fff6dd','#fffbf2'),
 front:g('cv','<path d="M136 96H268L252 72H152Z" fill="#c98b4f" stroke="#8a5a2c" stroke-width="5" stroke-linejoin="round"/><circle cx="202" cy="62" r="9" fill="#8a5a2c"/>',O1)+g('rc','<path d="M150 164Q156 112 202 110Q250 112 256 164Z" fill="#fff" stroke="#b3581a" stroke-width="5" stroke-linejoin="round"/>'+[[176,146],[200,132],[224,148],[204,154]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="6" ry="3.5" fill="#f1e6d0"/>`).join(''),O1)+frog('f',350,290,.38,[SD,L,['joy','up']])+g('rb',H.bowl(312,276,.42,'#7cc8ff'),O1)+bub('h',324,202,'배고파…')+bub('b',326,202,'배가 빵빵!'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop,mv}){
  cap(.1,'꼬르륵, 배가 텅 비었어요');walk('f',60,0,.1,.7);say('h',.7,1.4);s('sad',.8);
  cap(1.9,'<i>뚜껑(亠)</i>을 활짝 열고');pop('cv',1.8);mv('cv',[[0,40],[0,-8,-10],[0,0,0]],1.9,.7);s('hop',2);turn('cv',0,2.6,.8);
  cap(3.2,'따끈한 <em>밥(厶)</em>을 냠냠');pop('rc',3);s('pop',3.1);sw('f',1,3.2);pop('rb',3.3);[3.5,3.9,4.3].forEach(t=>s('tick',t));turn('rc',1,4.1,.9);
  cap(4.8,'<i>사람(儿)</i>이 배부르게');grow(2,4.6,1);
  cap(5.8,'가득 <em>채웠어요</em>');sw('f',2,5.6);A('f',[{transform:'scale(1)'},{transform:'scale(1.25,1.1)'},{transform:'scale(1.15,1.06)'}],5.6,.7);say('b',5.6,1.4);s('ding',5.7)}}),
跡:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'brown',w:7.2,at:[70,100]},{s:[7,8,9,10,11,12],m:'stone',w:8.2,at:[336,80]}],gone:['f'],
 bg:H.sky('#dfeaf8','#fafcff',250)+H.gr(250,'#eef3f8'),
 mid:[0,1,2,3,4,5].map(i=>g('t'+i,`<g transform="translate(${70+i*44} ${268+(i%2)*14}) scale(.9)"><ellipse rx="9" ry="6" fill="#a8b8c8"/><circle cx="12" cy="-6" r="3" fill="#a8b8c8"/><circle cx="14" cy="0" r="3" fill="#a8b8c8"/><circle cx="12" cy="6" r="3" fill="#a8b8c8"/></g>`,O1)).join(''),
 front:FR(frog,{over:H.GLS})+bub('h',326,200,'누가 지나갔지?')+bub('b',326,200,'이건 발자취!'),
 run({s,cap,sw,grow,show,mv,say,hop}){
  mv('f',[[-330,0],[-330,0]],0,.1);cap(.1,'눈밭을 <i>발(足)</i>로 꾹꾹 밟고');const p=[];for(let i=0;i<=10;i++)p.push([-330+i*33,i%2?-9:0]);mv('f',p,.2,2.2,'linear');[0,1,2,3,4,5].forEach(i=>{show('t'+i,.5+i*.33);s('hop',.5+i*.33)});grow(0,.5,1.5);
  cap(2.6,'<em>또(亦)</em> 한 걸음, <em>또</em> 한 걸음');grow(1,2.6,1.6);[2.7,3.1,3.5,3.9].forEach(t=>s('thud',t));
  cap(4.4,'뒤를 돌아보니');sw('f',1,4.3);say('h',4.2,1.2);
  cap(5.5,'지나온 <em>자취</em>가 남았어요');sw('f',3,5.5);say('b',5.5,1.4);hop('f',5.6);s('ding',5.5)}}),
貢:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'wood',w:8.8,at:[72,80]},{s:[3,4,5,6,7,8,9],m:'gold',w:7.4,at:[78,200]}],gone:['f','a','v1'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 front:g('vs','<path d="M178 40h44v10q22 10 22 34q0 28 -44 28t-44 -28q0 -24 22 -34z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="5" stroke-linejoin="round"/><path d="M160 78h80" stroke="#fff" stroke-width="4"/>',O1)+g('mn',H.money(196,206,1.9),O1)+frog('a',42,290,.36,[cc(D,C1,{over:H.HELM}),cc(['sad','down'],C1,{over:H.HELM})])+frog('f',352,290,.38,[ad(D,{over:H.CROWN}),ad(U,{over:H.CROWN})])+bub('h',84,206,'받아 주세요','#2f78b8')+bub('b',326,196,'고맙구나!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop}){
  cap(.1,'솜씨 좋은 <i>장인(工)</i>이');walk('a',-80,0,.1,.8);walk('f',70,0,.1,.8);[.7,1.1,1.5].forEach(t=>s('thud',t));
  cap(1.6,'정성껏 만든 물건과');pop('vs',1.6);s('pop',1.6);turn('vs',0,2.4,1);
  cap(3.2,'<em>돈(貝)</em>을 한 아름 들고');pop('mn',3.1);s('pop',3.1);mv('mn',[[0,0],[0,-12],[0,0]],3.5,.5);turn('mn',1,4.1,1.3);
  cap(5,'임금님께 <em>바쳐요</em>');mv('a',[[0,0,0],[0,2,24],[0,2,24],[0,0,0]],4.9,1.5);say('h',4.6,1.2);sw('f',1,5.8);say('b',5.8,1.2);hop('f',5.9);s('ding',5.8)}}),
鹿:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'brown',w:7.2,at:[66,60]}],gone:['f','gr'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#b9dd98'),
 front:g('dr','<path d="M236 92Q220 60 228 36M228 60Q212 56 208 40M264 92Q280 60 272 36M272 60Q288 56 292 40" stroke="#8a5a2c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M138 206v50M164 212v44M206 212v44M226 202v54" stroke="#b07a48" stroke-width="13" stroke-linecap="round"/><ellipse cx="180" cy="182" rx="60" ry="36" fill="#d09a62" stroke="#7a4f28" stroke-width="5"/><path d="M212 172L236 118L262 124L240 192Z" fill="#d09a62" stroke="#7a4f28" stroke-width="5" stroke-linejoin="round"/><ellipse cx="256" cy="110" rx="28" ry="21" fill="#d09a62" stroke="#7a4f28" stroke-width="5"/><path d="M232 98q-20 -8 -22 6q10 10 24 6z" fill="#d09a62" stroke="#7a4f28" stroke-width="4"/><circle cx="260" cy="105" r="4.500" fill="#222"/><circle cx="283" cy="112" r="4.500" fill="#222"/>'+[[150,170],[172,162],[194,172],[164,186],[186,190]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#fff"/>`).join('')+'<path d="M122 170q-14 -4 -14 8q8 6 16 2z" fill="#fff" stroke="#7a4f28" stroke-width="3"/>',O1)+g('gr',[0,1,2].map(i=>`<path d="M${308+i*9} 266q${(i-1)*8} -14 ${(i-1)*10} -24" stroke="#3f8a3a" stroke-width="4" stroke-linecap="round" fill="none"/>`).join(''),O1)+FR(frog)+bub('h',328,206,'우아, 뿔 멋지다')+bub('b',334,206,'안녕, 사슴아!'),
 run({s,cap,walk,sw,turn,fly,pop,say,hop,mv}){
  cap(.1,'숲에서 누가 사뿐사뿐 와요');walk('f',60,0,.1,.7);fly('dr',[[-310,0],[-230,-14],[-150,0],[-70,-14],[0,0]],.2,1.9,'linear');[.5,1,1.5,2].forEach(t=>s('hop',t));
  cap(2.4,'머리엔 멋진 <i>뿔</i>, 쭉 뻗은 다리');sw('f',2,2.4);say('h',2.4,1.5);
  cap(3.9,'그 모습 그대로');sw('f',1,3.8);pop('gr',3.8);mv('dr',[[0,0],[0,4,4],[0,0,0]],3.9,.6);turn('dr',0,4.4,1.5);s('grow',4.4);
  cap(5.7,'<em>사슴</em>이에요');sw('f',3,5.6);say('b',5.6,1.4);hop('f',5.7);s('ding',5.7)}}),
却:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'red',w:8.6,at:[72,80]},{s:[5,6],m:'ink',w:9,at:[328,90]}],gone:['f','a'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:frog('a',350,290,.38,[cc(D,C1),cc(SU,C1),cc(SD,C1)])+frog('f',46,290,.38,[D,ad(R,{over:ANG}),U])+bub('h',318,200,'한 번만요…','#2f78b8')+bub('g1',82,202,'안 돼!','#a8322a'),
 run({s,cap,walk,sw,grow,mv,say,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'<i>꿇어앉은 사람(卩)</i>이 와서 졸라요');walk('a',80,0,.1,.8);mv('a',[[0,0],[0,8]],.9,.2);say('h',1,1.5);grow(1,.9,1.2);s('tick',1);
  cap(2.7,'“안 돼!” 딱 잘라 말하니');sw('f',1,2.7);say('g1',2.7,1.6);s('alert',2.7);sw('a',1,2.9);
  cap(4,'뒤로 주춤주춤 <em>물러가요(去)</em>');grow(0,3.9,1.2);mv('a',[[0,8],[6,0],[10,0],[16,0],[20,0]],4,1.4);mv('p1',[[0,0],[10,0],[0,0]],4.2,1);[4.1,4.6,5.1].forEach(t=>s('hop',t));sw('a',2,4.6);
  cap(5.6,'이렇게 <em>물리쳤어요</em>');sw('f',2,5.6);hop('f',5.7);s('ding',5.6)}}),
端:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'frog',w:8,at:[70,80]},{s:[5,6,7,8,9,10,11,12,13],m:'leaf',w:7.2,at:[334,70]}],gone:['f'],
 bg:H.sky('#dff1ff','#fbfeff',262)+'<path d="M0 262H400V300H0Z" fill="#8fd0f2"/><path d="M0 262H322L306 300H0Z" fill="#cfe3b0" stroke="#7a9a5a" stroke-width="3"/>',
 front:g('sp',H.sprout(240,254,2.2),OB)+frog('f',290,286,.36,[R,W,U])+bub('h',290,200,'앗, 낭떠러지!')+bub('b',292,200,'여기가 끝!'),
 run({s,cap,sw,grow,turn,pop,mv,say,hop}){
  mv('f',[[-240,0],[-240,0]],0,.1);cap(.1,'똑바로 <i>서서(立)</i> 걸어가요');grow(0,.2,1.2);const p=[];for(let i=0;i<=8;i++)p.push([-240+i*30,i%2?-9:0]);mv('f',p,.3,1.8,'linear');[.4,.9,1.4,1.9].forEach(t=>s('hop',t));
  cap(2.3,'새싹이 <em>돋기 시작한(耑)</em> 이쪽부터');pop('sp',2.3);s('grow',2.3);turn('sp',1,3.2,1.4);
  cap(4.1,'한 발 더 가면… 어이쿠!');sw('f',1,4);say('h',4,1.4);s('alert',4);mv('f',[[0,0,0],[14,0,14],[2,0,2],[14,0,12],[0,0,0]],4,1.3);
  cap(5.5,'땅의 맨 <em>끝</em>이에요');sw('f',2,5.4);say('b',5.5,1.4);hop('f',5.6);s('ding',5.5)}}),
獲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'orange',w:8.6,at:[70,110]},{s:[3,4,5,6,7,8,9,10,11,12,13,14,15],m:'leaf',w:6,at:[336,80]}],gone:['f','dg'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('dg',H.beast(66,286,.6,'dog',1),O1)+g('bd2',H.bird(236,150,1.5,'#8ccb6c'),O1)+g('nt',rope('M176 90Q236 60 296 90V200Q236 240 176 200ZM206 80V214M236 76V222M266 80V214M176 126H296M176 164H296','#c98b4f',3),O1)+FR(frog)+bub('h',328,206,'가라, 멍멍아!')+bub('b',330,206,'잡았다!'),
 run({s,cap,walk,sw,grow,turn,fly,hide,mv,say,hop}){
  cap(.1,'“멍멍!” <i>개(犭)</i>를 풀어');walk('f',60,0,.1,.7);fly('dg',[[-120,0],[-60,-8],[0,0]],.2,.8);grow(0,.7,1);say('h',.7,1.4);s('alert',.5);s('alert',.8);
  cap(2.3,'푸드덕 달아나는 새를');fly('bd2',[[-120,60],[-60,-30],[40,-10],[0,0]],2.1,1.3);s('wind',2.2);s('wind',2.8);mv('dg',[[0,0],[40,-10],[80,0]],2.2,1);
  cap(3.7,'휙! <em>잡아서(蒦)</em>');sw('f',1,3.6);fly('nt',[[100,60,40],[0,0,0]],3.6,.5);s('hop',3.6);s('thud',4);hide('nt',4.6,.4);turn('bd2',1,4.5,1.3);
  cap(5.4,'마침내 <em>얻었어요</em>');mv('dg',[[80,0],[0,0]],4.7,.7);sw('f',3,5.4);say('b',5.4,1.5);hop('f',5.5);hop('dg',5.6);s('ding',5.4)}})
});

/* N1 Part 12 (併徹埼衝焦奪浦析譲称) — 2026-12-22 */
Object.assign(window.KTAKE,{
併:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1],m:'ink',w:8.8,at:[68,100]},{s:[2,3,4,5,6,7],m:'pink',w:8.2,at:[338,80]}],gone:['f','a','d'],
 bg:bg(H,'#ffeef3','#fffafc','#cfe3b0'),
 front:frog('a',160,290,.36,[cc(SD,C1),cc(R,C1),cc(U,C1)])+frog('d',240,290,.36,[cc(SD,C2),cc(L,C2),cc(U,C2)])+FR(frog)+bub('h',318,206,'나란히 서 봐!')+bub('b2',200,200,'합체!'),
 run({s,cap,walk,sw,grow,mv,say,hop}){
  mv('a',[[-230,0],[-230,0]],0,.1);mv('d',[[-230,0],[-230,0]],0,.1);
  cap(.1,'<i>사람(亻)</i>들이 뿔뿔이 흩어져 있어요');walk('f',60,0,.1,.7);grow(0,.4,1.1);mv('a',[[-230,0],[-120,0]],.4,.9);mv('d',[[-330,0],[-120,0]],.4,1.1);s('sad',.6);
  cap(2,'“옆으로 <em>나란히(并)</em>!”');sw('f',1,2);say('h',2,1.4);s('alert',2);sw('a',1,2.5);sw('d',1,2.5);mv('a',[[-120,0],[-60,-10],[0,0]],2.4,.9);mv('d',[[-120,0],[-50,-10],[0,0]],2.4,.9);s('hop',2.6);s('hop',3);grow(1,3.2,1.5);
  cap(4.6,'어깨를 착 붙여');mv('a',[[0,0],[14,0]],4.6,.4);mv('d',[[0,0],[-14,0]],4.6,.4);s('thud',4.9);
  cap(5.5,'하나로 <em>아우르니</em> 든든해요');['a','d'].forEach(n=>sw(n,2,5.2));sw('f',3,5.3);say('b2',5.2,1.6);hop('f',5.5);s('ding',5.3)}}),
徹:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'ink',w:7.4,at:[64,110]},{s:[3,4,5,6,7,8,9,10],m:'leaf',w:6.2,at:[186,40]},{s:[11,12,13,14],m:'red',w:7.2,at:[334,96]}],gone:['f','wl','hl'],
 bg:bg(H,'#e6ebf5','#fbfbff','#cfe3b0'),
 mid:g('pl',H.sprout(188,262,2.6),OB),
 front:g('wl','<rect x="256" y="150" width="26" height="112" fill="#d9a48a" stroke="#8a4a32" stroke-width="4"/><path d="M256 178h26M256 206h26M256 234h26M269 150v28M269 206v28" stroke="#8a4a32" stroke-width="3"/>',O1)+g('hl','<circle cx="269" cy="206" r="16" fill="#fff" stroke="#8a4a32" stroke-width="4"/>',O1)+FR(frog)+bub('b',326,206,'끝까지 뚫었다!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,hop,mv,A}){
  cap(.1,'뚜벅뚜벅 <i>걸어서(彳)</i>');walk('f',60,0,.1,.7);grow(0,.3,1);[.3,.7,1.1].forEach(t=>s('hop',t));
  cap(1.6,'날마다 끝까지 <em>기르고(育)</em>');pop('pl',1.5);s('grow',1.6);turn('pl',1,2.4,1.3);
  cap(3.7,'쉬지 않고 톡톡 <i>두드리니(攵)</i>');hop('f',3.7);pop('wl',3.1);sw('f',1,3.7);grow(2,3.6,.8);A('p2',[0,-14,8,-14,8,0].map(r=>({transform:`rotate(${r}deg)`})),4.3,1);[4.4,4.8,5.2].forEach(t=>s('thud',t));mv('wl',[[0,0],[-3,0],[3,0],[-3,0],[0,0]],4.4,.9);
  cap(5.4,'벽도 뻥! <em>꿰뚫었어요</em>');pop('hl',5.3);s('pop',5.3);sw('f',3,5.4);say('b',5.4,1.5);hide('wl',6,.5);hide('hl',6,.5);hop('f',5.6);s('ding',5.6)}}),
埼:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'brown',w:8.6,at:[68,90]},{s:[3,4,5,6,7,8,9,10],m:'violet',w:7.6,at:[338,76]}],gone:['f','lh'],
 bg:H.sky('#dff1ff','#fbfeff',240)+H.water(240,'#8fd0f2')+'<path d="M290 300Q300 262 400 256V300Z" fill="#ecd9a8" stroke="#c9a96a" stroke-width="3"/>',
 mid:g('cp','<path d="M60 262V200Q130 170 190 176Q210 120 250 130Q240 160 276 158Q316 156 330 192Q300 200 286 236Q270 262 60 262Z" fill="#c9a37a" stroke="#7a5230" stroke-width="5" stroke-linejoin="round"/><path d="M70 200Q130 174 190 180Q212 126 246 134" stroke="#8ccb6c" stroke-width="9" fill="none" stroke-linecap="round"/>',O1),
 front:g('lh','<path d="M310 104h22v-14h-22zM306 160l6 -56h18l6 56z" fill="#fff" stroke="#a8322a" stroke-width="4" stroke-linejoin="round"/><path d="M309 140h24" stroke="#d9302c" stroke-width="7"/>',OB)+frog('f',350,292,.34,[D,W,U])+bub('h',324,210,'모양이 이상해!')+bub('b',326,210,'바다로 쑥!'),
 run({s,cap,walk,sw,turn,fly,grow,say,hop,mv}){
  cap(.1,'평범한 <i>흙(土)</i> 땅인 줄 알았는데');walk('f',70,0,.1,.8);grow(0,.4,1.1);s('thud',.5);
  cap(1.9,'바다 쪽으로 쑤욱!');fly('cp',[[-200,0],[-60,0],[0,0]],1.8,1.1);s('grow',1.9);s('splash',2.6);sw('f',1,2.4);
  cap(3.2,'생김새가 <em>기이하게(奇)</em>');say('h',3,1.5);turn('cp',1,3.7,1.5);
  cap(5.1,'툭 튀어나온 곶이에요');sw('f',2,5.2);say('b',5.2,1.6);mv('p1',[[0,0],[10,0],[0,0]],5.2,.7);hop('f',5.4);s('splash',5.3)}}),
衝:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,12,13,14],m:'gold',w:7.4,at:[60,110]},{s:[3,4,5,6,7,8,9,10,11],m:'iron',w:7,at:[196,34]}],gone:['f','bm'],
 bg:bg(H,'#e6ebf5','#fbfbff','#cfe3b0'),
 front:g('wt','<path d="M168 100h60l20 110h-100z" fill="#c9d3de" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/><path d="M184 100q0 -26 14 -26t14 26" stroke="#5d6976" stroke-width="7" fill="none"/>'+word(198,172,'100톤','#333',20),O1)+g('bm',boom(198,226,46),O1)+FR(frog)+bub('h',334,206,'으악, 비켜!')+bub('b',334,206,'쾅!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,fly,pop,hide,say,mv,A}){
  cap(.1,'사람들이 <i>다니는(行)</i> 큰길');walk('f',60,0,.1,.7);grow(0,.3,1.6);s('grow',.4);
  cap(2.2,'그 한가운데로 <em>무거운(重)</em> 것이');sw('f',2,2.3);say('h',2.2,1.3);s('alert',2.2);
  fly('wt',[[0,-260],[0,8],[0,0]],2.7,.6,'ease-in');s('thud',3.2);pop('bm',3.2);s('thud',3.3);mv('p0',[[0,0],[-5,3],[5,-3],[-3,0],[0,0]],3.2,.6);hide('bm',3.9,.4);turn('wt',1,4,1.4);
  cap(4,'콰앙! 내리꽂혀서');mv('f',[[0,0,0],[16,-30,20],[10,0,0]],3.2,.7);
  cap(5.5,'세게 <em>부딪쳐요</em>');say('b',5.4,1.5);A('p1',[{transform:'translateY(0)'},{transform:'translateY(-16px)'},{transform:'translateY(4px)'},{transform:'translateY(0)'}],5.4,.6);s('thud',5.8)}}),
焦:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7],m:'brown',w:7.4,at:[74,100]},{s:[8,9,10,11],m:'red',w:8.8,at:[72,246]}],gone:['f','fr','smk'],
 bg:bg(H,'#ffeedd','#fffaf4'),
 mid:g('fr',[150,200,250].map((x,i)=>H.flame(x,262,.7+(i%2)*.2)).join(''),OB),
 front:g('ck','<path d="M120 150H290" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M160 146Q160 108 206 108Q250 108 252 146Q250 184 206 184Q160 184 160 146Z" fill="#d98a4a" stroke="#7a4210" stroke-width="5"/><path d="M246 140q20 -18 32 -6q2 14 -24 24z" fill="#d98a4a" stroke="#7a4210" stroke-width="4"/><circle cx="282" cy="130" r="6" fill="#fff" stroke="#7a4210" stroke-width="3"/>',O1)+g('smk',[[110,90],[300,80],[320,130]].map(q=>`<path d="M${q[0]} ${q[1]}q14 -14 0 -28t0 -28" stroke="#9a9a9a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join(''),O1)+FR(frog)+bub('h',330,206,'맛있겠다~')+bub('b',332,206,'앗, 다 탔다!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,say,A,mv}){
  cap(.1,'통통한 <i>새(隹)</i>고기를');walk('f',60,0,.1,.7);pop('ck',.3);s('pop',.3);
  cap(1.5,'활활 <em>불(灬)</em>에 올려');pop('fr',1.4);s('wind',1.4);A('fr',[1,1.12,.95,1.12,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.9,1.5);say('h',1.7,1.5);mv('ck',[[0,0],[0,-5],[0,0],[0,-5],[0,0]],1.9,1.4);
  turn('fr',1,3.5,.9);turn('ck',0,3.6,1.4);cap(3.5,'한눈파는 사이 지글지글');s('splash',3.5);s('splash',4.1);
  cap(5.1,'까맣게 <em>타 버렸어요</em>');pop('smk',5);s('alert',5.1);sw('f',2,5.1);say('b',5.2,1.6);A('p0',[{filter:'brightness(1)'},{filter:'brightness(.45)'}],5,.9);mv('f',[[0,0],[-4,0],[4,0],[-4,0],[0,0]],5.3,.8)}}),
奪:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'red',w:8,at:[76,70]},{s:[3,4,5,6,7,8,9,10],m:'leaf',w:6.4,at:[84,150]},{s:[11,12,13],m:'skin',w:8,at:[72,226]}],gone:['f','a'],
 bg:bg(H,'#e8f6ec','#fbfdfb'),
 front:g('bd2',H.bird(196,160,1.5,'#8ccb6c'),O1)+frog('a',350,290,.36,[cc(D,CR,{over:ANG}),cc(L,CR,{over:ANG}),cc(U,CR,{over:ANG})])+frog('f',46,290,.36,[U,W,SU])+bub('h',80,206,'내 새 예쁘지?')+bub('b',326,206,'이제 내 거야!','#a8322a')+bub('g1',78,206,'돌려줘!'),
 run({s,cap,walk,sw,grow,turn,fly,mv,say,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'<em>큰(大)</em> 날개를 펼친');fly('bd2',[[-120,60],[0,0]],.4,.7);say('h',.6,1.5);grow(0,.8,1.2);s('wind',.5);
  cap(2.1,'예쁜 <i>새(隹)</i>가 있었는데');mv('bd2',[[0,0],[0,-10],[0,0]],2.1,.6);s('tick',2.1);turn('bd2',1,2.8,1.2);
  cap(3.8,'심술쟁이 <em>손(寸)</em>이 쑥!');walk('a',90,0,3.2,.8);sw('a',1,4);sw('f',1,4);grow(2,3.9,.9);mv('p2',[[90,0],[-8,0],[0,0]],3.9,.7);s('hop',4);s('alert',4);
  cap(5.3,'휙 <em>빼앗아</em> 갔어요');mv('p1',[[0,0],[14,-6],[0,0]],5.1,.6);sw('a',2,5.2);sw('f',2,5.2);say('b',5.1,1.1);say('g1',5.9,1.1);hop('a',5.3);s('sad',5.8)}}),
浦:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'water',w:8.8,at:[72,130]},{s:[3,4,5,6,7,8,9],m:'ink',w:7.8,at:[336,80]}],gone:['f','bt'],
 bg:H.sky('#dff1ff','#fbfeff',262)+H.gr(262,'#ecd9a8')+H.cloud(60,44,.6,'#fff','#c5ddec'),
 mid:g('wv','<path d="M400 262V120Q340 90 300 130Q250 100 220 150Q176 150 170 210Q150 240 130 262Z" fill="#8fd0f2" stroke="#2f78b8" stroke-width="5" stroke-linejoin="round"/><path d="M240 180q14 -10 28 0t28 0M210 222q14 -10 28 0t28 0M290 226q14 -10 28 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',O1),
 front:g('bt','<path d="M34 262l-6 -16h56l-10 16z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4" stroke-linejoin="round"/><path d="M56 246v-40l22 34h-22" fill="#fff" stroke="#8a5a2c" stroke-width="3.5" stroke-linejoin="round"/>',O1)+FR(frog)+bub('h',326,206,'물이 들어온다!')+bub('b',332,206,'배 들어와요~'),
 run({s,cap,walk,sw,grow,turn,fly,say,hop,mv}){
  cap(.1,'찰랑찰랑 <i>물(氵)</i>이');walk('f',60,0,.1,.7);grow(0,.2,1.2);s('splash',.3);s('splash',.9);
  cap(1.7,'<em>크게(甫)</em> 밀려 들어와');fly('wv',[[260,40],[60,0],[0,0]],1.6,1.2);sw('f',2,1.8);say('h',1.9,1.4);s('wind',1.7);s('splash',2.4);turn('wv',1,3.3,1.6);
  cap(4.6,'잔잔한 물가가 되면');fly('bt',[[-90,0],[-40,-5],[0,0]],4.4,1);s('splash',4.6);
  cap(5.6,'배가 쉬는 <em>포구</em>예요');sw('f',3,5.5);say('b',5.5,1.5);hop('f',5.6);mv('bt',[[0,0,0],[0,-4,-4],[0,0,4],[0,0,0]],5.5,1.4);s('ding',5.6)}}),
析:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'wood',w:8.6,at:[70,100]},{s:[4,5,6,7],m:'iron',w:8.6,at:[334,90]}],gone:['f','l1','l2','bm'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('tr',H.tree(136,262,1.1),OB),
 front:g('l1','<path d="M206 256V206Q206 192 222 192V256Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/><path d="M214 206v40" stroke="#f0d0a0" stroke-width="4"/>',OB)+g('l2','<path d="M222 192Q238 192 238 206V256H222Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/><path d="M230 206v40" stroke="#f0d0a0" stroke-width="4"/>',OB)+g('bm',boom(222,196,26),O1)+FR(frog)+bub('h',332,206,'에잇!')+bub('b',332,206,'반으로 쩍!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,say,hop,A,mv}){
  cap(.1,'커다란 <i>나무(木)</i>를');walk('f',60,0,.1,.7);pop('tr',.3);s('grow',.3);turn('tr',0,1.3,1.1);
  cap(2.4,'<em>도끼(斤)</em>를 번쩍 들어');sw('f',1,2.4);grow(1,2.4,1.1);pop('l1',2.5);pop('l2',2.5);s('hop',2.5);
  cap(3.8,'에잇! 내리쳐서');say('h',3.7,1);A('p1',[{transform:'rotate(0)'},{transform:'translate(20px,-20px) rotate(16deg)'},{transform:'translate(-10px,10px) rotate(-14deg)'},{transform:'rotate(0)'}],3.8,1);pop('bm',4.4);s('thud',4.4);hide('bm',4.8);
  mv('l1',[[0,0,0],[-26,0,-24]],4.5,.4);mv('l2',[[0,0,0],[26,0,24]],4.5,.4);
  cap(5.2,'쩍! <em>쪼개</em> 나눴어요');sw('f',3,5.1);say('b',5.1,1.6);hop('f',5.3);s('ding',5.2)}}),
譲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.2,at:[68,100]},{s:[7,8,9,10,11,12,13,14,15,16,17,18,19],m:'pink',w:5.8,at:[336,76]}],gone:['f','a','ch'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 front:g('ch','<path d="M250 284V238M250 262H290V284" stroke="#8a5a2c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',O1)+frog('a',62,290,.34,[cc(SD,C3,{over:H.GLS}),cc(U,C3,{over:H.GLS})])+frog('f',350,290,.36,[D,L,U])+bub('h',318,206,'여기 앉으세요','#2f78b8')+bub('b',100,212,'고마워요!'),
 run({s,cap,walk,sw,grow,mv,pop,say,hop}){
  mv('f',[[-78,-18],[-78,-18]],0,.1);cap(.1,'의자에 앉아 쉬는데 할머니가 오셨어요');pop('ch',.1);walk('a',-100,0,.5,1.1);s('tick',.6);s('tick',1.1);
  cap(2,'얼른 일어나 <i>말(言)</i>해요');mv('f',[[-78,-18],[-40,-34],[0,0]],2,.6);s('hop',2);sw('f',1,2.6);say('h',2.5,1.5);grow(0,2.5,1.3);
  cap(4,'힘든 분을 <em>도우려고(襄)</em>');grow(1,3.9,1.6);s('grow',4);
  cap(5.5,'자리를 <em>사양하고</em> 넘겨줘요');sw('a',1,5.4);say('b',5.4,1.5);hop('a',5.5);sw('f',2,5.6);s('ding',5.5)}}),
称:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'gold',w:8.2,at:[68,100]},{s:[5,6,7,8,9],m:'red',w:8.2,at:[338,100]}],gone:['f','sc'],
 bg:bg(H,'#fff6dd','#fffbf2','#e8cf8a'),
 mid:g('gr',H.grain(134,262,1.7),OB),
 front:g('sc','<path d="M210 262h60M240 262V206" stroke="#5d6976" stroke-width="7" stroke-linecap="round"/><path d="M200 206H280" stroke="#5d6976" stroke-width="8" stroke-linecap="round"/><circle cx="240" cy="236" r="17" fill="#fff" stroke="#5d6976" stroke-width="4"/>',O1)+g('nd','<path d="M240 236V223" stroke="#d9302c" stroke-width="4" stroke-linecap="round"/>',{off:1,org:'50% 100%'})+g('sk',H.bag(240,200,1,'#ffd34d'),O1)+FR(frog)+bub('h',330,206,'어디 보자…')+bub('b',326,206,'널 1등이라 부를게!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,fly,A,say,hop}){
  cap(.1,'잘 익은 <i>벼(禾)</i>를 거두어');walk('f',60,0,.1,.7);pop('gr',.3);s('grow',.3);turn('gr',0,1.3,1.1);
  cap(2.5,'저울에 척 올려 무게를 달고');pop('sc',2.3);pop('nd',2.3);fly('sk',[[0,-160],[0,4],[0,0]],2.7,.5,'ease-in');s('thud',3.1);sw('f',1,2.6);say('h',2.8,1.2);A('nd',[0,120,70,100,90].map(r=>({opacity:1,transform:`rotate(${r}deg)`})),3.1,.9);s('tick',3.4);hide('sc',4.1,.4);hide('nd',4.1,.4);hide('sk',4.1,.4);
  cap(4.2,'“<em>너(尔)</em>는 1등이야!”');grow(1,4.2,1.2);sw('f',2,4.2);
  cap(5.5,'이렇게 <em>일컬어요</em>');sw('f',3,5.4);say('b',5.3,1.6);hop('f',5.5);s('ding',5.4)}})
});

/* N1 Part 13 (挑誘紛促慎控握俊渋銃) — 2026-12-22 */
Object.assign(window.KTAKE,{
挑:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[68,96]},{s:[3,4,5,6,7,8],m:'red',w:8,at:[336,110]}],gone:['f','a','bl'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:g('bl',H.bolt(214,30,1.1),O1)+frog('a',350,290,.4,[cc(D,CR,{over:ANG}),cc(W,CR,{over:ANG}),cc(U,CR,{over:ANG})])+FL(frog)+bub('h',80,206,'덤벼 봐!')+bub('b',324,196,'좋아, 붙자!','#a8322a'),
 run({s,cap,walk,sw,grow,pop,hide,mv,say,hop}){
  walk('f',-80,0,.1,.7);walk('a',80,0,.1,.7);cap(.1,'강해 보이는 상대가 나타났어요');s('alert',.7);
  cap(1.6,'<i>손(扌)</i>짓으로 까딱까딱');sw('f',1,1.6);grow(0,1.6,.9);mv('p0',[[0,0,0],[0,0,-10],[0,0,6],[0,0,-10],[0,0,0]],2.4,1);say('h',2,1.4);[2.4,2.7,3].forEach(t=>s('tick',t));
  cap(3.4,'번쩍! 한판 붙을 <em>조짐(兆)</em>');pop('bl',3.4);s('thud',3.4);hide('bl',4,.3);sw('a',1,3.5);grow(1,3.8,1.3);
  cap(5.3,'용기 있게 <em>도전해요</em>');say('b',5.1,1.6);sw('f',3,5.3);sw('a',2,5.3);hop('f',5.4);hop('a',5.6);s('hop',5.4);s('ding',5.6)}}),
誘:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.2,at:[66,100]},{s:[7,8,9,10,11,12,13],m:'gold',w:7.2,at:[334,90]}],gone:['f','a','nt','sp'],
 bg:bg(H,'#ffeef3','#fffafc'),
 front:g('nt',H.note(284,150,30,'#d64f80')+H.note(262,186,24,'#7a4fc0','♫')+H.note(300,110,22,'#2f78b8'),O1)+g('sp',shine(H,[[180,40],[330,130],[180,150]]),O1)+frog('a',44,290,.36,[cc(D,C2),cc(W,C2),cc(U,C2)])+FR(frog)+bub('h',318,206,'놀이공원 가자~','#d64f80')+bub('b',82,206,'응, 갈래!'),
 run({s,cap,walk,sw,grow,pop,A,say,mv,hop}){
  cap(.1,'집에 있는 친구에게');walk('a',-80,0,.1,.7);walk('f',60,0,.1,.7);
  cap(1.4,'살랑살랑 <i>말(言)</i>을 걸어요');sw('f',1,1.4);say('h',1.4,1.7);grow(0,1.5,1.4);s('tick',1.5);s('tick',1.9);
  cap(3.2,'<em>빼어난(秀)</em> 말솜씨에');grow(1,3.2,1.5);pop('sp',3.3);s('ding',3.3);A('nt',[{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'translateX(-70px)'},{opacity:0,transform:'translateX(-170px)'}],3.3,1.6);sw('a',1,3.8);
  cap(5,'마음이 솔깃, <em>꾀였어요</em>');sw('a',2,4.9);say('b',4.9,1.6);mv('a',[[0,0],[14,-12],[28,0],[42,-12],[56,0]],5,1.2,'linear');s('hop',5);s('hop',5.5);sw('f',3,5.5);hop('f',5.7)}}),
紛:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'red',w:6.8,at:[66,100]},{s:[6,7,8,9],m:'iron',w:8.4,at:[338,110]}],gone:['f','ms'],
 bg:bg(H,'#fff1e6','#fffaf4'),
 front:g('bl','<circle cx="130" cy="180" r="42" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5"/><path d="M94 164q36 -24 70 0M90 184q40 -20 80 0M98 206q32 -16 64 0M110 146q30 40 20 74M146 142q-26 40 0 74" stroke="#8f1d1a" stroke-width="3" fill="none"/>',O1)+g('ms',rope('M84 276Q120 240 150 276T210 270Q250 236 230 272T300 278Q330 250 316 236','#ee5a4c',5)+rope('M100 282Q160 250 190 284T280 268','#ff8a7a',4),O1)+frog('f',350,290,.36,[D,L,W,SU])+bub('b',330,206,'다 엉켰어!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,fly,pop,say,mv,A}){
  cap(.1,'동글동글 <i>실(糸)</i> 뭉치가');walk('f',60,0,.1,.7);fly('bl',[[-150,30,-300],[0,0,0]],.2,1);s('hop',.3);s('hop',.8);turn('bl',0,1.4,1.2);
  cap(2.7,'이리저리 <em>나뉘더니(分)</em>');sw('f',1,2.7);grow(1,2.7,1.3);mv('p0',[[0,0],[-10,0],[0,0]],3.2,.8);mv('p1',[[0,0],[10,0],[0,0]],3.4,.8);s('pop',2.8);s('pop',3.4);
  cap(4.3,'뒤죽박죽 엉켜서');pop('ms',4.2);s('wind',4.2);sw('f',2,4.3);A('p0',[0,8,-8,6,0].map(r=>({transform:`rotate(${r}deg)`})),4.4,1.2);
  cap(5.6,'<em>어지러워요</em>');sw('f',3,5.5);say('b',5.4,1.6);mv('f',[[0,0,0],[0,0,-14],[0,0,14],[0,0,-10],[0,0,0]],5.5,1.4);s('sad',5.5)}}),
促:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1],m:'ink',w:8.8,at:[64,100]},{s:[2,3,4,5,6,7,8],m:'orange',w:8.2,at:[330,90]}],gone:['f','a','ck'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('ck',H.clock(350,150,24),O1)+frog('a',230,290,.34,[cc(SD,C1),cc(W,C1),cc(R,C1)])+frog('f',150,290,.36,[D,ad(R,{over:ANG}),U])+bub('h',150,206,'빨리, 빨리!','#a8322a')+bub('b',280,206,'간다, 가!','#2f78b8'),
 run({s,cap,walk,sw,grow,pop,wob,mv,say}){
  mv('a',[[-150,0],[-150,0]],0,.1);mv('f',[[-250,0],[-250,0]],0,.1);cap(.1,'느긋한 <i>사람(亻)</i>이 느릿느릿');grow(0,.3,1.2);mv('a',[[-150,0],[-60,0]],.4,1.8,'linear');s('tick',.6);s('tick',1.3);
  cap(2.2,'“시간 없어! 빨리, 빨리!”');pop('ck',2.1);wob('ck',2.5,12,1.2);mv('f',[[-250,0],[-140,-8],[-60,0]],2,.8);sw('f',1,2.4);say('h',2.5,1.6);s('alert',2.5);sw('a',1,2.6);
  cap(4,'<em>발(足)</em>걸음을 재우치니');grow(1,3.7,1.4);sw('a',2,4);const r=(n,a,b,t,d)=>{const p=[];for(let i=0;i<=8;i++)p.push([a+(b-a)*i/8,i%2?-14:0]);mv(n,p,t,d,'linear')};r('a',-60,70,4,1.4);r('f',-60,10,4,1.4);[4,4.3,4.6,4.9,5.2].forEach(t=>s('hop',t));
  cap(5.5,'이렇게 <em>재촉해요</em>');say('b',5.4,1.5);mv('p1',[[0,0,0],[0,-6,-6],[0,0,6],[0,-6,-4],[0,0,0]],5.4,1.1);sw('f',2,5.8);s('ding',5.6)}}),
慎:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'pink',w:8.8,at:[66,110]},{s:[3,4,5,6,7,8,9,10,11,12],m:'iron',w:7,at:[336,80]}],gone:['f','jr'],
 bg:bg(H,'#efeaff','#fdfbff'),
 front:g('ht',H.heart(126,160,1.9,'#ff8fae'),O1)+g('mr','<ellipse cx="234" cy="140" rx="48" ry="62" fill="#dff1ff" stroke="#5d6976" stroke-width="6"/><path d="M210 112l24 -22M208 140l46 -42" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M234 202v36M204 244h60" stroke="#5d6976" stroke-width="8" stroke-linecap="round"/>',O1)+frog('f',350,290,.36,[D,L,ad(D,{}),U])+g('jr','<path d="M336 212h28v8q10 6 10 18q0 16 -24 16t-24 -16q0 -12 10 -18z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3.500" stroke-linejoin="round"/>',O1)+bub('b',326,196,'조심조심…'),
 run({s,cap,walk,sw,turn,pop,hide,mv,say,hop}){
  cap(.1,'<i>마음(忄)</i>을 가만히 들여다보고');walk('f',60,0,.1,.7);pop('ht',.3);s('pop',.3);turn('ht',0,1.4,1);
  cap(2.4,'거울에 비춘 듯 <em>참되게(真)</em>');sw('f',1,2.4);pop('mr',2.3);s('ding',2.4);turn('mr',1,3.4,1.3);
  cap(4.6,'귀한 항아리를 이고 살금살금');sw('f',2,4.4);pop('jr',4.4);s('hop',4.5);say('b',4.6,1.8);['f','jr'].forEach(n=>mv(n,[[0,0],[-8,0],[-8,0],[-18,0],[-18,0],[-26,0]],4.8,1.7,'linear'));[4.9,5.5,6.1].forEach(t=>s('tick',t));
  cap(5.8,'함부로 하지 않고 <em>삼가요</em>')}}),
控:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[68,96]},{s:[3,4,5,6,7,8,9,10],m:'violet',w:7.6,at:[336,80]}],gone:['f','ck','a'],
 bg:bg(H,'#ffeef3','#fffafc'),
 front:g('ck','<path d="M200 252h80l-8 -40h-64z" fill="#ffb0cb" stroke="#c04a78" stroke-width="4" stroke-linejoin="round"/><path d="M208 212q32 -24 64 0z" fill="#fff" stroke="#c04a78" stroke-width="4"/><circle cx="240" cy="196" r="8" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3"/>',O1)+g('bx3',box(196,70,90,80,'#efe3ff','#6a45ad')+word(241,120,'텅','#6a45ad',34),O1)+frog('f',350,290,.38,[L,W,SD,U])+bub('h',328,196,'먹고 싶다…')+bub('b',326,196,'오늘은 참자!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,mv,say,hop}){
  cap(.1,'눈앞에 맛있는 케이크!');walk('f',60,0,.1,.7);pop('ck',.4);s('pop',.4);sw('f',1,.9);say('h',.9,1.4);
  cap(2.2,'뻗으려던 <i>손(扌)</i>을');sw('f',0,2.2);grow(0,2.2,.9);mv('f',[[0,0],[-16,0]],2.2,.5);s('hop',2.3);
  cap(3.3,'<em>비우고(空)</em>');pop('bx3',3.2);s('pop',3.3);turn('bx3',1,3.9,1.2);
  cap(4.6,'스르륵 뒤로 물리며');mv('p0',[[0,0],[-14,0],[0,0]],4.6,1);mv('f',[[-16,0],[0,0],[10,0]],4.6,.8);sw('f',2,4.6);mv('ck',[[0,0],[-60,0]],4.6,.8);hide('ck',5.1,.5);s('wind',4.6);
  cap(5.6,'꾹 참고 <em>삼가요</em>');sw('f',3,5.7);say('b',5.5,1.5);hop('f',5.8);s('ding',5.7)}}),
握:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[70,96]},{s:[3,4,5,6,7,8,9,10,11],m:'wood',w:7.2,at:[338,84]}],gone:['f','ky'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 mid:g('hs',H.house(232,262,1.25),OB),
 front:FR(frog)+g('ky','<circle cx="322" cy="222" r="12" fill="none" stroke="#a87400" stroke-width="11"/><circle cx="322" cy="222" r="12" fill="none" stroke="#ffd34d" stroke-width="6"/><path d="M332 230L356 250M346 242l-6 8M353 248l-6 8" stroke="#a87400" stroke-width="7" stroke-linecap="round"/>',O1)+bub('h',332,196,'새 집이다!')+bub('b',332,196,'절대 안 놔!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,mv,say,hop,A}){
  cap(.1,'꿈에 그리던 <em>집(屋)</em>이 생겼어요');walk('f',60,0,.1,.7);pop('hs',.3);s('grow',.3);sw('f',2,.9);say('h',.9,1.3);turn('hs',1,1.9,1.5);
  cap(3.1,'반짝이는 열쇠를 받아');fly('ky',[[-60,-200,-90],[0,0,0]],3.1,.7);s('wind',3.1);s('ding',3.7);sw('f',1,3.4);
  cap(4.2,'<i>손(扌)</i>으로 꼬옥');grow(0,4.2,1);A('p0',[1,.92,1,.92,1].map(k=>({transform:`scale(${k})`})),5.2,.9);s('hop',4.3);
  cap(5.4,'놓칠세라 <em>쥐었어요</em>');sw('f',3,5.3);say('b',5.4,1.5);['f','ky'].forEach(n=>mv(n,[[0,0],[0,-16],[0,0]],5.5,.5));s('ding',5.4)}}),
俊:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1],m:'ink',w:8.8,at:[66,100]},{s:[2,3,4,5,6,7,8],m:'gold',w:8,at:[336,96]}],gone:['f','a','d','sp'],
 bg:bg(H,'#fff6dd','#fffbf2')+'<path d="M0 276H400V300H0Z" fill="#d9302c" opacity=".55"/>',
 front:g('sp',shine(H,[[300,190],[380,200],[330,150],[380,160]]),O1)+frog('a',30,290,.28,[cc(D,C1),cc(W,C1)])+frog('d',66,292,.28,[cc(D,C2),cc(W,C2)])+FR(frog,{over:H.GLS})+bub('h',76,214,'우아, 멋지다!')+bub('b',332,200,'후훗!'),
 run({s,cap,walk,sw,grow,pop,mv,say,hop}){
  mv('f',[[-300,0],[-300,0]],0,.1);cap(.1,'많고 많은 <i>사람(亻)</i> 가운데');walk('a',-90,0,.1,.7);walk('d',-120,0,.1,.8);grow(0,.4,1.1);
  cap(1.9,'<em>천천히 걷는(夋)</em> 모습부터');const p=[];for(let i=0;i<=10;i++)p.push([-300+i*30,i%2?-7:0,i%2?4:-4]);mv('f',p,1.7,2.8,'linear');[1.9,2.5,3.1,3.7,4.3].forEach(t=>s('tick',t));grow(1,2.3,2);
  cap(4.4,'어딘가 남다른');['a','d'].forEach(n=>sw(n,1,3.6));say('h',3.7,1.5);pop('sp',4.6);s('ding',4.6);
  cap(5.5,'<em>뛰어난</em> 사람이에요');sw('f',3,5.3);say('b',5.4,1.5);hop('f',5.5);hop('a',5.7);hop('d',5.8);s('ding',5.5)}}),
渋:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'water',w:8.8,at:[66,130]},{s:[3,4,5,6,7,8,9,10],m:'red',w:8,at:[338,90]}],gone:['f','pm','cr'],
 bg:bg(H,'#fff1e6','#fffaf4'),
 front:g('sg','<path d="M236 256V170" stroke="#8a8a8a" stroke-width="7"/><path d="M212 84h48l34 34v48l-34 34h-48l-34 -34v-48z" transform="translate(0 -20)" fill="#ee5a4c" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>'+word(236,132,'멈춤','#fff',26),O1)+g('pm','<circle cx="316" cy="254" r="17" fill="#ff9a3c" stroke="#b3581a" stroke-width="3.5"/><path d="M304 240q12 6 24 0q-6 -8 -12 -4q-6 -4 -12 4z" fill="#3f8a3a"/>',O1)+frog('f',352,290,.38,[L,W,['zz','up'],SU])+bub('h',330,196,'감이다, 냠!')+bub('b',326,196,'으, 떫어!!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,hide,mv,say}){
  cap(.1,'덜 익은 감을 한입 앙!');walk('f',60,0,.1,.7);pop('pm',.5);say('h',.7,1.2);s('pop',.5);s('tick',1.5);hide('pm',1.7,.3);sw('f',1,1.7);
  cap(2.2,'입안의 <i>물(氵)</i>이');grow(0,2.2,1.1);s('splash',2.3);
  cap(3.4,'뚝! <em>멈춘(止)</em> 듯 꽉 막혀요');pop('sg',3.3);s('thud',3.4);turn('sg',1,4,1.4);sw('f',2,3.6);
  cap(5.4,'텁텁하고 <em>떫어요</em>');sw('f',3,5.2);say('b',5.2,1.7);mv('f',[[0,0],[-5,0],[5,0],[-5,0],[5,0],[0,0]],5.3,1);s('sad',5.3)}}),
銃:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7],m:'iron',w:7,at:[66,100]},{s:[8,9,10,11,12,13],m:'water',w:8,at:[336,90]}],gone:['f','tg','tk','st'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 front:g('gn','<path d="M60 130H176V156H112L100 200H72L80 156H60Z" fill="#c9d3de" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/><path d="M112 156q4 18 18 0" stroke="#5d6976" stroke-width="4" fill="none"/>',O1)+g('tk','<rect x="82" y="96" width="60" height="34" rx="10" fill="#bfe8ff" stroke="#2f78b8" stroke-width="4"/>',O1)+g('st',[0,1,2,3].map(i=>H.drop(330-i*24,150+i*6,.9)).join(''),O1)+g('tg','<circle cx="352" cy="172" r="26" fill="#fff" stroke="#d9302c" stroke-width="5"/><circle cx="352" cy="172" r="13" fill="#ee5a4c"/>',O1)+FR(frog)+bub('b',330,214,'물총 명중!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,hide,fly,wob,mv,say,hop}){
  cap(.1,'<i>쇠(金)</i>로 만든 통에');walk('f',60,0,.1,.7);pop('gn',.3);s('pop',.3);pop('tg',.8);
  cap(1.8,'물을 가득 <em>채워서(充)</em>');pop('tk',1.7);s('splash',1.8);s('splash',2.2);grow(1,2,1.4);
  cap(3.5,'과녁을 향해 발사!');sw('f',2,3.5);mv('gn',[[0,0,0],[-10,0,-4],[0,0,0]],3.5,.4);fly('st',[[-160,-6],[0,0]],3.5,.4,'linear');s('wind',3.5);s('splash',3.9);wob('tg',3.9,10,.8);hide('st',4.1,.4);hide('tk',4.2,.4);turn('gn',0,4.2,1.3);
  cap(5.4,'이런 모양이 <em>총</em>이에요');sw('f',3,5.3);say('b',5.2,1.6);hop('f',5.4);s('ding',5.3)}})
});

const horse=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M44 -52Q72 -48 64 -10" stroke="#5a3418" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-26 -22V0M-10 -20V0M22 -20V0M36 -22V0" stroke="#7a4f28" stroke-width="13" stroke-linecap="round"/><path d="M-26 -22V-2M-10 -20V-2M22 -20V-2M36 -22V-2" stroke="#c98b4f" stroke-width="7" stroke-linecap="round"/><path d="M-34 -40L-52 -84L-76 -66Q-88 -62 -88 -74Q-86 -84 -56 -106L-52 -118L-44 -108Q-30 -98 -16 -62Q20 -66 42 -58Q56 -44 42 -24Q4 -10 -28 -22Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/><path d="M-46 -108Q-24 -96 -12 -62Q-26 -64 -34 -82Q-40 -96 -52 -102Z" fill="#5a3418"/><circle cx="-60" cy="-92" r="3.5" fill="#222"/><circle cx="-80" cy="-74" r="2" fill="#5a3418"/></g>`;
/* N1 Part 14 (携診託撮侵括掛駆透津) — 2026-12-22 */
Object.assign(window.KTAKE,{
携:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[70,96]},{s:[3,4,5,6,7,8,9,10],m:'orange',w:7,at:[334,84]},{s:[11,12],m:'iron',w:8,at:[330,170]}],gone:['f'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('bd2',H.bird(230,168,.8,'#ffab66'),O1)+g('cg','<path d="M190 210V130Q232 60 276 130V210Z" fill="none" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/><path d="M212 210V108M232 210V98M254 210V108M190 150H276M232 96V74" stroke="#5d6976" stroke-width="3.5"/><circle cx="232" cy="66" r="9" fill="none" stroke="#5d6976" stroke-width="5"/>',O1)+FR(frog)+bub('h',322,206,'같이 산책 가자')+bub('b',330,206,'룰루랄라~'),
 run({s,cap,walk,sw,grow,turn,pop,fly,mv,say,hop}){
  cap(.1,'짹짹! 아끼는 <em>새(隹)</em>를');walk('f',60,0,.1,.7);fly('bd2',[[-160,-40],[-60,20],[0,0]],.2,1);s('wind',.3);
  cap(1.5,'<i>새장</i>에 넣어 주고');fly('cg',[[0,-200],[0,4],[0,0]],1.4,.6,'ease-in');s('thud',1.9);say('h',1.8,1.4);turn('bd2',1,2.6,1.2);turn('cg',2,3.2,1.1);
  cap(3.8,'<i>손(扌)</i>에 꼭 들고');sw('f',1,3.7);grow(0,3.8,1);s('hop',3.9);
  cap(5.2,'어디든 <em>이끌고</em> 다녀요');sw('f',3,5.1);say('b',5.2,1.6);['p0','p1','p2'].forEach(n=>mv(n,[[0,0],[0,-8],[0,0],[0,-8],[0,0]],5.2,1.3));[5.2,5.8].forEach(t=>{hop('f',t);s('hop',t)})}}),
診:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.4,at:[66,100]},{s:[7,8,9,10,11],m:'brown',w:8,at:[336,90]}],gone:['f','a','gl'],
 bg:bg(H,'#e6f5f2','#fbfefd'),
 front:frog('a',44,290,.36,[cc(SD,C1),cc(SU,C1),cc(U,C1)])+frog('f',350,290,.38,[D,L,U].map(v=>ad(v,{over:H.STETH})))+g('gl','<circle cx="240" cy="150" r="42" fill="#dff1ff" fill-opacity=".75" stroke="#5d6976" stroke-width="8"/><path d="M270 180L304 214" stroke="#8a5a2c" stroke-width="13" stroke-linecap="round"/>',O1)+bub('h',324,200,'어디가 아파요?')+bub('g1',78,206,'배가 콕콕…','#2f78b8')+bub('b',326,200,'금방 나아요!'),
 run({s,cap,walk,sw,grow,pop,hide,mv,say,hop}){
  cap(.1,'아픈 친구가 병원에 왔어요');walk('a',-80,0,.1,.9);walk('f',60,0,.1,.7);s('sad',.6);
  cap(1.4,'“어디가 아파요?” <i>말(言)</i>로 묻고');sw('f',1,1.4);say('h',1.4,1.3);grow(0,1.5,1.4);sw('a',1,2.6);say('g1',2.6,1.2);
  cap(3.4,'돋보기로 <em>꼼꼼히(㐱)</em>');pop('gl',3.3);mv('gl',[[0,-40],[40,0],[-10,30],[20,-20],[0,0]],3.4,1.7);grow(1,3.6,1.5);[3.5,4,4.5].forEach(t=>s('tick',t));hide('gl',5.1,.3);
  cap(5.4,'정성껏 <em>진찰해요</em>');sw('f',2,5.3);say('b',5.3,1.5);sw('a',2,5.6);hop('a',5.7);s('ding',5.6)}}),
託:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.4,at:[70,100]},{s:[7,8,9],m:'leaf',w:8.8,at:[334,84]}],gone:['f','a','bx2'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#b9dd98'),
 front:g('gs','<path d="M240 262Q236 160 236 60M238 190Q190 176 178 132Q226 138 238 190M238 150Q290 130 304 90Q250 92 238 150" fill="#8ccb6c" stroke="#3f8a3a" stroke-width="5" stroke-linejoin="round"/>',OB)+frog('a',46,290,.36,[cc(D,C2),cc(R,C2),cc(U,C2)])+frog('f',350,290,.36,[D,L,U])+g('bx2',H.bag(312,284,.55,'#ffb0cb'),O1)+bub('h',86,206,'이것 좀 부탁해','#d64f80')+bub('b',330,206,'나한테 맡겨!'),
 run({show,s,cap,walk,sw,grow,turn,pop,mv,say,hop,wob}){
  cap(.1,'친구가 짐을 들고 와서');walk('a',-80,0,.1,.9);walk('f',60,0,.1,.7);show('bx2',.9);mv('bx2',[[-226,0],[-226,0]],.8,.1);s('hop',.5);
  cap(1.5,'조심스레 <i>말(言)</i>해요');sw('a',1,1.5);say('h',1.5,1.6);grow(0,1.6,1.4);s('tick',1.6);
  cap(3.2,'<em>풀잎(乇)</em>이 기대듯 가볍게');pop('gs',3.1);s('grow',3.1);wob('gs',3.4,6,.8);turn('gs',1,4,1.1);
  cap(4.9,'믿고 <em>맡겼어요</em>');mv('bx2',[[-226,0],[-110,-50],[0,0]],4.7,.8);s('hop',4.7);s('thud',5.4);sw('f',1,4.8);sw('f',2,5.6);sw('a',2,5.6);say('b',5.4,1.5);hop('f',5.7);s('ding',5.6)}}),
撮:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.4,at:[66,96]},{s:[3,4,5,6,7,8,9,10,11,12,13,14],m:'gold',w:6.6,at:[336,84]}],gone:['f','a','fl'],
 bg:bg(H,'#fff1e6','#fffaf4'),
 mid:g('sn','<circle cx="236" cy="130" r="50" fill="#ffb347"/><path d="M150 180Q196 130 230 172Q262 130 316 180V200H150Z" fill="#8a7fc0"/><path d="M130 200H336" stroke="#5d5490" stroke-width="5" stroke-linecap="round"/>',O1),
 front:g('cm','<rect x="140" y="150" width="112" height="76" rx="12" fill="#5d6976" stroke="#333" stroke-width="5"/><rect x="160" y="136" width="36" height="16" rx="4" fill="#5d6976" stroke="#333" stroke-width="4"/><circle cx="196" cy="188" r="27" fill="#bfe4ff" stroke="#333" stroke-width="6"/><circle cx="188" cy="180" r="7" fill="#fff"/><circle cx="238" cy="166" r="5" fill="#ee5a4c"/>',O1)+frog('a',350,290,.36,[cc(D,C2),cc(U,C2),cc(['wow','up'],C2)])+FL(frog)+g('fl','<rect width="400" height="300" fill="#fff"/>',{off:1})+bub('h',78,206,'하나, 둘, 셋!')+bub('b',328,206,'예쁘게 나왔다!','#d64f80'),
 run({s,cap,walk,sw,grow,turn,pop,hide,A,say,hop}){
  walk('f',-80,0,.1,.7);walk('a',80,0,.1,.7);cap(.1,'노을이 <em>가장(最)</em> 예쁜 순간!');pop('sn',.3);s('ding',.4);sw('a',2,.9);
  cap(1.9,'<i>손(扌)</i>으로 사진기를 들고');sw('f',1,1.9);grow(0,1.9,1);pop('cm',2.2);s('hop',2);
  cap(3.2,'하나, 둘, 셋…');say('h',3.1,1.2);sw('a',1,3.2);[3.2,3.5,3.8].forEach(t=>s('tick',t));
  A('fl',[{opacity:0},{opacity:.95},{opacity:0}],4.1,.5);s('pop',4.1);turn('sn',1,4.3,1.3);hide('cm',4.4,.4);
  cap(4.4,'찰칵! <em>찍었어요</em>');sw('f',3,4.6);say('b',5,1.8);hop('a',5.2);hop('f',5.4);s('ding',5.2)}}),
侵:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1],m:'ink',w:8.6,at:[66,100]},{s:[2,3,4],m:'skin',w:7.6,at:[330,60]},{s:[5,6],m:'red',w:8,at:[334,140]},{s:[7,8],m:'skin',w:8.4,at:[140,276]}],gone:['f','a'],
 bg:H.sky('#cdd6f0','#f1f0fa',262)+H.moon(30,40,14)+H.gr(262,'#c9c6dc'),
 mid:g('hs',H.house(220,262,1.25),OB),
 front:frog('a',46,290,.36,[cc(D,CV2,{over:'<path d="M34 64h132v30H34z" fill="#333"/><circle cx="64" cy="80" r="11" fill="#fff"/><circle cx="136" cy="80" r="11" fill="#fff"/><circle cx="66" cy="81" r="5" fill="#222"/><circle cx="138" cy="81" r="5" fill="#222"/>'}),cc(R,CV2,{over:'<path d="M34 64h132v30H34z" fill="#333"/><circle cx="64" cy="80" r="11" fill="#fff"/><circle cx="136" cy="80" r="11" fill="#fff"/><circle cx="66" cy="81" r="5" fill="#222"/><circle cx="138" cy="81" r="5" fill="#222"/>'}),cc(SU,CV2)])+frog('f',350,290,.36,[['zz','down'],ad(W,{}),ad(L,{over:ANG})])+bub('h',80,206,'살금살금…','#6a45ad')+bub('b',326,206,'누구야!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say}){
  cap(.1,'깊은 밤, 수상한 <i>사람(亻)</i>이');pop('hs',.1);walk('a',-80,0,.3,1.1);grow(0,.6,1.1);say('h',.9,1.3);s('tick',.8);s('tick',1.3);
  cap(2.2,'남의 <i>지붕(冖)</i> 밑으로');turn('hs',2,2.1,1.1);
  cap(3.3,'<em>손(⺕·又)</em>을 쑤욱 뻗어요');sw('a',1,3.2);grow(1,3.3,.8);grow(3,3.9,.9);mv('p1',[[-60,0],[0,0]],3.3,.8);mv('p3',[[-60,0],[0,0]],3.9,.8);s('wind',3.3);s('wind',3.9);
  cap(5.1,'함부로 <em>침범하면</em> 안 돼요!');sw('f',1,5);say('b',5.1,1.6);s('alert',5.1);sw('f',2,5.6);sw('a',2,5.4);mv('a',[[0,0],[-10,-10],[-14,0]],5.4,.4)}}),
括:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[70,96]},{s:[3,4,5,6,7,8],m:'pink',w:8.4,at:[338,80]}],gone:['f'],
 bg:bg(H,'#fff4dd','#fffbf2'),
 mid:g('wd2',[0,1,2,3,4].map(i=>`<path d="M${204+i*19} 236V${120+(i%2)*10}" stroke="#7a4f28" stroke-width="19" stroke-linecap="round"/><path d="M${204+i*19} 236V${120+(i%2)*10}" stroke="#c98b4f" stroke-width="12" stroke-linecap="round"/>`).join(''),O1),
 front:g('tg2',rope('M190 180Q242 200 294 180','#ff8fae',13)+rope('M242 190q-26 -24 -30 0q6 16 30 0q26 -24 30 0q-6 16 -30 0','#ff8fae',7),O1)+frog('f',350,290,.36,[ad(['smug','down'],{}),L,W,U])+bub('h',330,206,'메롱~','#d64f80')+bub('b',330,206,'한 묶음 완성!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop,wob}){
  cap(.1,'장작이 이리저리 흩어지려 해요');walk('f',60,0,.1,.7);pop('wd2',.3);s('thud',.4);wob('wd2',.9,5,.9);
  cap(1.9,'<em>혀(舌)</em>처럼 기다란 끈을 꺼내');say('h',1.9,1.3);pop('tg2',2);mv('tg2',[[60,60],[0,0]],2,.7);s('pop',2);
  cap(3.2,'<i>손(扌)</i>으로 빙 둘러');sw('f',1,3.1);grow(0,3.2,1);s('hop',3.3);turn('tg2',1,3.9,1.4);turn('wd2',1,4.6,.7);
  cap(5.1,'꽁꽁 <em>묶었어요</em>');mv('p0',[[0,0],[8,0],[0,0]],5.1,.5);s('thud',5.2);sw('f',3,5.3);say('b',5.2,1.6);hop('f',5.4);s('ding',5.4)}}),
掛:({H,g,frog,bub})=>({T:7.2,parts:[{s:[0,1,2],m:'frog',w:7.8,at:[66,96]},{s:[3,4,5,6,7,8],m:'brown',w:7.8,at:[204,34]},{s:[9,10],m:'red',w:8.4,at:[338,96]}],gone:['f','nl'],
 bg:H.sky('#f3e6cf','#fbf4e6',262)+H.gr(262,'#cfae7c'),
 front:g('pp','<path d="M176 76H282V214H176Z" fill="#fffaf0" stroke="#8a5a2c" stroke-width="4"/><path d="M170 76H288M170 214H288" stroke="#8a5a2c" stroke-width="9" stroke-linecap="round"/><path d="M196 104h66M196 126h26M236 126h26M196 148h66M196 170h26M236 170h26" stroke="#333" stroke-width="7"/>'+word(229,204,'대길','#d9302c',18),{off:1,org:'50% 0'})+g('nl','<circle cx="229" cy="50" r="6" fill="#5d6976" stroke="#333" stroke-width="2.5"/>',O1)+FR(frog)+bub('h',330,206,'운이 좋대!')+bub('b',334,206,'잘 보이지?'),
 run({s,cap,walk,sw,grow,turn,pop,fly,wob,say,hop}){
  cap(.1,'<em>점괘(卦)</em>를 뽑았더니 대길!');walk('f',60,0,.1,.7);fly('pp',[[90,80,20],[0,20,0]],.4,.6);s('pop',.4);say('h',1,1.4);sw('f',2,1);
  cap(2.4,'<i>손(扌)</i>을 쭉 뻗어');sw('f',1,2.4);grow(0,2.4,1);s('hop',2.5);pop('nl',3);s('thud',3.1);
  cap(3.5,'벽에 척!');fly('pp',[[0,20],[0,-8],[0,0]],3.4,.5);s('thud',3.8);wob('pp',3.9,5,.6);turn('pp',1,4.5,1.2);grow(2,4.8,.7);
  cap(5.3,'잘 보이게 <em>걸었어요</em>');sw('f',3,5.3);say('b',5.4,1.5);hop('f',5.5);s('ding',5.5)}}),
駆:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9],m:'brown',w:7,at:[64,90]},{s:[10,11,12,13],m:'gold',w:8.4,at:[338,84]}],gone:['f'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#b9dd98'),
 mid:g('fl',H.field(202,130,104,104),O1),
 front:g('hr2',horse(144,236,1.15),O1)+FR(frog)+bub('h',328,206,'이랴, 이랴!')+bub('b',334,206,'신나게 달려!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,mv,say,hop}){
  cap(.1,'다그닥다그닥, <i>말(馬)</i>이 와요');walk('f',60,0,.1,.7);fly('hr2',[[-230,0],[-170,-14],[-110,0],[-50,-14],[0,0]],.2,1.3,'linear');[.3,.6,.9,1.2].forEach(t=>s('hop',t));turn('hr2',0,1.8,1.4);
  cap(3.3,'이 <em>구역(区)</em> 저 구역으로');pop('fl',3.1);s('pop',3.2);sw('f',1,3.3);say('h',3.2,1.3);turn('fl',1,4,1.2);
  cap(4.9,'신나게 <em>몰아</em> 달려요');mv('p0',[[0,0],[10,-14,5],[18,0],[8,-14,5],[0,0]],4.9,1.6);[5,5.3,5.6,5.9].forEach(t=>s('hop',t));sw('f',3,5.1);say('b',5.2,1.6);hop('f',5.3);hop('f',5.9)}}),
透:({H,g,frog,bub})=>({T:7,parts:[{s:[7,8,9],m:'stone',w:8.4,at:[66,120]},{s:[0,1,2,3,4,5,6],m:'gold',w:7.6,at:[336,84]}],gone:['f','ry'],
 bg:H.sky('#8f98c2','#c9cde4',262)+H.gr(262,'#8a86a8'),
 front:g('sn',H.sun(230,120,36),O1)+g('ry',[0,1,2,3,4].map(i=>`<path d="M${210+i*10} 160L${120+i*44} 262" stroke="#fff3a8" stroke-width="12" opacity=".6" stroke-linecap="round"/>`).join(''),{off:1})+FR(frog)+bub('h',326,206,'아이, 캄캄해')+bub('b',330,206,'훤히 비친다!'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop}){
  cap(.1,'캄캄하고 답답한 <i>길(辶)</i>이었는데');walk('f',60,0,.1,.7);grow(0,.4,1.4);say('h',.8,1.4);s('wind',.4);
  cap(2.3,'<em>빼어나게(秀)</em> 밝은 빛이');pop('sn',2.2);s('ding',2.3);sw('f',2,2.4);turn('sn',1,3.3,1.4);
  cap(4.2,'어둠을 쑥 뚫고');A('ry',[{opacity:0},{opacity:1},{opacity:.7},{opacity:1}],4.1,1);s('wind',4.2);
  cap(5.3,'속까지 <em>비쳐요</em>');sw('f',3,5.2);say('b',5.2,1.6);hop('f',5.4);s('ding',5.4)}}),
津:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'water',w:8.8,at:[66,130]},{s:[3,4,5,6,7,8],m:'wood',w:8,at:[338,84]}],gone:['f','sg','bt'],
 bg:H.sky('#dff1ff','#fbfeff',240)+H.water(240,'#8fd0f2')+'<path d="M270 300Q290 254 400 250V300Z" fill="#ecd9a8" stroke="#c9a96a" stroke-width="3"/>',
 front:g('br','<path d="M0 0V-96" stroke="#8a5a2c" stroke-width="13" stroke-linecap="round"/><path d="M-14 0H14V14Q10 40 0 52Q-10 40 -14 14Z" fill="#333" stroke="#111" stroke-width="3" stroke-linejoin="round"/>',O1)+g('sg','<path d="M338 176v40" stroke="#8a5a2c" stroke-width="7"/><rect x="306" y="140" width="66" height="38" rx="6" fill="#fff4e0" stroke="#8a5a2c" stroke-width="4"/>'+word(339,166,'나루','#6b4a36',20),O1)+g('bt','<path d="M20 262l-8 -18h66l-12 18z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/>',O1)+frog('f',352,292,.34,[D,L,U])+bub('b',318,120,'배 타는 곳이에요'),
 run({s,cap,walk,sw,grow,turn,pop,fly,mv,say,hop}){
  cap(.1,'찰랑찰랑 <i>물(氵)</i>가에');walk('f',60,0,.1,.7);grow(0,.3,1.2);s('splash',.3);s('splash',1);
  cap(1.7,'커다란 <em>붓(聿)</em>을 들고 와');sw('f',1,1.7);fly('br',[[330,60],[236,150]],1.7,.8);s('hop',1.8);
  cap(2.9,'쓱쓱 이름을 써 붙였더니');mv('br',[[236,150],[320,130],[336,140],[352,130],[236,170]],2.8,1.3);[3,3.4].forEach(t=>s('splash',t));pop('sg',3.6);s('pop',3.6);turn('br',1,4.2,1.3);
  cap(5.2,'배가 드나드는 <em>나루</em>예요');fly('bt',[[-90,0],[-40,-5],[0,0]],4.9,1);sw('f',2,5.3);say('b',5.3,1.5);hop('f',5.5);s('ding',5.4)}})
});

/* N1 Part 15 (稲裂敏是排裕堅芝綱扱) — 2026-12-22 */
Object.assign(window.KTAKE,{
稲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'gold',w:8.2,at:[66,96]},{s:[5,6,7,8,9,10,11,12,13],m:'stone',w:7,at:[336,84]}],gone:['f','gn'],
 bg:bg(H,'#fff6dd','#fffbf2','#e8cf8a'),
 mid:g('gr',H.grain(126,262,1.7),OB),
 front:g('pl','<path d="M246 170V70M232 70h28" stroke="#8a5a2c" stroke-width="15" stroke-linecap="round"/>',O1)+g('mt','<path d="M200 166H296Q294 216 264 224L272 254H224L232 224Q202 216 200 166Z" fill="#c4beb4" stroke="#6f6a62" stroke-width="5" stroke-linejoin="round"/><path d="M200 166H296" stroke="#6f6a62" stroke-width="7" stroke-linecap="round"/>',O1)+g('gn',[[316,262],[326,272],[312,276],[88,268],[76,276]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="7" ry="4.500" fill="#fff" stroke="#b8a878" stroke-width="2"/>`).join(''),O1)+FR(frog)+bub('h',330,206,'쿵덕쿵!')+bub('b',334,206,'햅쌀이다!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,mv,say,hop}){
  cap(.1,'누렇게 잘 익은 <i>벼(禾)</i>를');walk('f',60,0,.1,.7);pop('gr',.3);s('grow',.3);turn('gr',0,1.3,1.1);
  cap(2.5,'<em>절구(舀)</em>에 넣고 쿵덕쿵');pop('mt',2.3);pop('pl',2.4);sw('f',1,2.5);say('h',2.6,1.4);mv('pl',[[0,0],[0,-34],[0,14],[0,-34],[0,14],[0,-20]],2.8,1.5);[3.2,3.8].forEach(t=>s('thud',t));hide('pl',4.4,.3);turn('mt',1,4.3,1.2);
  cap(5.2,'하얀 쌀이 되는 <em>벼</em>예요');pop('gn',5.2);s('pop',5.2);sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.4);s('ding',5.4)}}),
裂:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'iron',w:7.6,at:[74,96]},{s:[6,7,8,9,10,11],m:'red',w:7.8,at:[74,216]}],gone:['f','bm'],
 bg:bg(H,'#fdeee6','#fffaf6'),
 front:g('sh1','<path d="M200 86L150 98L108 136L128 160L148 146V238H200L190 210L206 186L190 160L204 134L192 110Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5" stroke-linejoin="round"/>',O1)+g('sh2','<path d="M200 86L250 98L292 136L272 160L252 146V238H200L190 210L206 186L190 160L204 134L192 110Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5" stroke-linejoin="round"/>',O1)+frog('f',350,290,.36,[D,W,SU])+bub('h',328,206,'찌이익—!','#a8322a')+bub('b',326,206,'내 새 옷…','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say}){
  cap(.1,'아끼는 <i>옷(衣)</i>을 펼쳤는데');walk('f',60,0,.1,.7);pop('sh1',.3);pop('sh2',.3);s('pop',.3);
  cap(1.7,'찌이익! 줄이 가더니');say('h',1.8,1.4);sw('f',1,1.8);s('alert',1.8);s('wind',1.9);mv('sh1',[[0,0,0],[-8,0,0],[-40,4,-8]],1.9,.9);mv('sh2',[[0,0,0],[8,0,0],[36,4,8]],1.9,.9);
  cap(3.2,'<em>줄줄이(列)</em> 갈라져서');grow(0,3.1,1.3);[3.2,3.6,4].forEach(t=>s('tick',t));turn('sh1',1,4.2,1.1);turn('sh2',1,4.2,1.1);
  cap(5.3,'결국 <em>찢어졌어요</em>');sw('f',2,5.2);say('b',5.3,1.6);s('sad',5.3);mv('p0',[[0,0],[-4,0],[4,0],[0,0]],5.3,.5);mv('p1',[[0,0],[4,0],[-4,0],[0,0]],5.3,.5)}}),
敏:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'pink',w:7.8,at:[66,90]},{s:[6,7,8,9],m:'red',w:8.2,at:[334,84]}],gone:['f','a'],
 bg:bg(H,'#fff1e6','#fffaf4')+H.sun(30,36,14),
 front:g('ck',H.clock(148,140,38)+'<path d="M118 100l-12 -12M178 100l12 -12" stroke="#555" stroke-width="8" stroke-linecap="round"/>',O1)+frog('a',46,290,.36,[cc(D,C2,{over:H.APRON}),cc(R,C2,{over:H.APRON}),cc(U,C2,{over:H.APRON})])+frog('f',350,290,.38,[['zz','down'],W,U])+bub('h',84,206,'일어나, 일어나!','#d64f80')+bub('b',326,200,'벌써 준비 끝!'),
 run({s,cap,sw,walk,grow,turn,pop,wob,mv,say,A,hop}){
  cap(.1,'<i>매번(毎)</i> 아침마다 따르릉!');pop('ck',.2);wob('ck',.6,14,1.2);[.6,1,1.4].forEach(t=>s('ding',t));turn('ck',0,2,1.2);
  walk('a',-100,0,1.4,.8);cap(2.9,'톡톡 <em>두드려(攵)</em> 깨우니');sw('a',1,2.8);say('h',2.8,1.6);grow(1,2.9,.9);A('p1',[0,14,-8,14,-8,0].map(r=>({transform:`rotate(${r}deg)`})),3.8,.9);[3.9,4.3].forEach(t=>s('thud',t));
  cap(4.8,'벌떡! 눈 깜짝할 새');sw('f',1,4.5);mv('f',[[0,0],[-60,-30],[20,-10],[-30,-20],[0,0]],4.7,.8);s('wind',4.7);
  cap(5.7,'<em>민첩해졌어요</em>');sw('f',2,5.5);say('b',5.6,1.4);sw('a',2,5.7);hop('f',5.8);s('ding',5.7)}}),
是:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'red',w:8,at:[82,80]},{s:[4,5,6,7,8],m:'leaf',w:8.6,at:[74,200]}],gone:['f','ok'],
 bg:bg(H,'#fff6dd','#fffdf6','#cfe3b0'),
 front:g('sn',H.sun(198,92,34),O1)+g('ok','<circle cx="332" cy="130" r="30" fill="none" stroke="#d9302c" stroke-width="8"/>',O1)+frog('f',350,290,.38,[SU,D,U])+bub('h',324,200,'누가 그랬지?','#a8322a')+bub('b',326,200,'제가 그랬어요!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop}){
  cap(.1,'환한 <i>해(日)</i> 아래에서');walk('f',60,0,.1,.7);sw('f',1,.1);pop('sn',.3);s('ding',.4);turn('sn',0,1.4,1.1);
  cap(2.6,'숨기지 않고 <em>바르게(正)</em>');grow(1,2.6,1.6);s('grow',2.6);say('h',2.5,1.3);sw('f',0,2.6);
  cap(4.2,'허리를 쭉 펴고 섰더니');sw('f',1,4.2);mv('f',[[0,4],[0,-6],[0,0]],4.2,.5);s('hop',4.2);
  cap(5.2,'“그래, <em>옳지!</em>”');sw('f',2,5.1);say('b',5,1.8);pop('ok',5.3);s('ding',5.3);hop('f',5.5)}}),
排:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[70,96]},{s:[3,4,5,6,7,8,9,10],m:'violet',w:7.6,at:[338,80]}],gone:['f','a'],
 bg:bg(H,'#efeaff','#fdfbff'),
 front:frog('a',350,290,.38,[cc(D,CV2),cc(L,CV2),cc(SU,CV2)])+g('xx','<path d="M206 100L274 190M274 100L206 190" stroke="#8a63d6" stroke-width="16" stroke-linecap="round"/>',O1)+FL(frog)+bub('h',322,200,'새치기 좀 할게~','#6a45ad')+bub('b',80,206,'줄을 서세요!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop}){
  walk('f',-80,0,.1,.7);cap(.1,'누가 슬쩍 끼어들어요');walk('a',80,0,.1,.8);sw('a',1,.9);say('h',.9,1.5);s('tick',1);
  cap(2.2,'“그건 <em>아니(非)</em>지!”');pop('xx',2.2);s('alert',2.2);sw('f',2,2.2);turn('xx',1,2.9,1.4);
  cap(4.1,'<i>손(扌)</i>으로 영차');sw('f',1,4);grow(0,4,.9);mv('p0',[[0,0],[12,0],[0,0]],4.9,.5);s('hop',4.1);
  cap(5.2,'쭉 <em>밀어냈어요</em>');say('b',5.1,1.6);mv('p1',[[0,0],[12,0],[0,0]],5,.6);sw('a',2,5);mv('a',[[0,0],[14,0,12],[16,0,0]],5,.6);s('thud',5.1);sw('f',3,5.6);hop('f',5.7)}}),
裕:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'red',w:8,at:[64,96]},{s:[5,6,7,8,9,10,11],m:'leaf',w:8,at:[336,96]}],gone:['f','a'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 mid:g('vl','<path d="M168 236V96L200 60L238 220L276 60L306 96V236Z" fill="#8fbf7a" stroke="#4f7f45" stroke-width="5" stroke-linejoin="round"/><path d="M222 236Q236 190 240 236Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/>',O1),
 front:g('ct','<path d="M92 104L54 134L70 156L84 146V240H152V146L166 156L182 134L144 104Q118 122 92 104Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5" stroke-linejoin="round"/><path d="M118 116V240" stroke="#8f1d1a" stroke-width="3"/>',O1)+frog('a',52,292,.26,[cc(U,C3)])+frog('f',350,290,.4,[D,L,ad(U,{under:'<path d="M24 112Q100 146 176 112L190 172Q100 200 10 172Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4"/>'})])+bub('b',324,196,'둘도 들어가겠어!'),
 run({s,cap,walk,sw,grow,turn,pop,say,hop,A}){
  cap(.1,'커다란 <i>옷(衤)</i>을 선물 받았어요');walk('f',60,0,.1,.7);pop('ct',.3);s('pop',.3);turn('ct',0,1.5,1.2);
  cap(2.8,'입어 보니 속이 <em>골짜기(谷)</em>처럼 넓어서');pop('vl',2.7);s('grow',2.8);sw('f',1,2.8);turn('vl',1,3.8,1.4);
  cap(5,'품이 참 <em>넉넉해요</em>');sw('f',2,4.9);A('f',[{transform:'scale(1)'},{transform:'scale(1.12,1)'},{transform:'scale(1)'},{transform:'scale(1.12,1)'},{transform:'scale(1)'}],5,1.2);say('b',5.1,1.7);walk('a',-100,0,5,.6);s('ding',5.1)}}),
堅:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.4,at:[74,90]},{s:[7,8],m:'skin',w:8.4,at:[326,90]},{s:[9,10,11],m:'brown',w:8.8,at:[72,220]}],gone:['f','cr'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 mid:g('sl','<path d="M110 262Q130 196 200 192Q272 196 292 262Z" fill="#b07a48" stroke="#5e3a1c" stroke-width="5"/><path d="M160 232q8 -8 16 0M206 220q8 -8 16 0M232 244q8 -8 16 0" stroke="#5e3a1c" stroke-width="4" fill="none" stroke-linecap="round"/>',OB),
 front:g('cr',shine(H,[[326,190],[70,160],[334,140]]),O1)+frog('f',350,290,.38,[ad(D,{over:H.OHAT}),ad(L,{over:H.OHAT}),ad(U,{over:H.OHAT})])+bub('h',326,200,'탁, 탁, 탁!')+bub('b',326,200,'돌처럼 단단해!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop,A}){
  cap(.1,'충직한 <i>신하(臣)</i>가 왔어요');walk('f',70,0,.1,.8);grow(0,.4,1.4);s('tick',.6);
  cap(2,'폭신한 <i>흙(土)</i>을 앞에 두고');pop('sl',2);s('thud',2);
  cap(3,'<em>손(又)</em>으로 탁탁 다지니');sw('f',1,3);grow(1,3,.8);say('h',3.1,1.6);mv('p1',[[0,0],[-20,40],[0,0],[-20,40],[0,0]],3.7,1.1);A('sl',[1,.8,.86,.68].map(k=>({opacity:1,transform:`scale(1,${k})`})),3.8,1);[4,4.5].forEach(t=>s('thud',t));turn('sl',2,4.7,.9);
  cap(5.5,'아주 <em>단단해졌어요</em>');pop('cr',5.4);sw('f',2,5.4);say('b',5.4,1.5);hop('f',5.5);s('ding',5.5)}}),
芝:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.6,at:[72,80]},{s:[3,4,5],m:'frog',w:9,at:[74,190]}],gone:['f','gs'],
 bg:H.sky('#e3f2fd','#fdfcf8',262)+H.gr(262,'#dcc48e'),
 mid:g('gs','<rect y="262" width="400" height="38" fill="#a6d77a"/>'+Array.from({length:20},(_,i)=>`<path d="M${8+i*20} 264q-2 -10 -6 -14M${8+i*20} 264q2 -12 6 -14" stroke="#4f9a3f" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join(''),{off:1,org:'0 100%'}),
 front:g('sp',H.sprout(200,130,1.6),OB)+frog('f',350,290,.38,[D,L,['zz','up']])+bub('h',326,200,'쑥쑥 퍼진다!')+bub('b',326,200,'폭신폭신~'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,mv}){
  cap(.1,'맨땅에 작은 <i>풀(艹)</i>이 돋아');walk('f',60,0,.1,.7);pop('sp',.3);s('grow',.3);turn('sp',0,1.3,1);
  cap(2.4,'옆으로, 옆으로 <em>퍼져 가더니(之)</em>');sw('f',1,2.4);say('h',2.5,1.5);A('gs',[{opacity:1,transform:'scaleX(0)'},{opacity:1,transform:'scaleX(1)'}],2.4,1.9);s('wind',2.4);s('grow',2.9);grow(1,2.8,1.7);
  cap(4.8,'온 땅이 초록 <em>잔디</em>예요');sw('f',2,4.9);mv('f',[[0,0,0],[-6,4,-50],[-6,4,-46],[-6,4,-50]],4.9,1.5);say('b',5,1.8);s('ding',4.9)}}),
綱:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'red',w:7.4,at:[68,96]},{s:[6,7,8,9,10,11,12,13],m:'leaf',w:7.2,at:[336,84]}],gone:['f','a','rp2'],
 bg:bg(H,'#fff1e6','#fffaf4','#cfe3b0'),
 mid:g('hl','<path d="M176 262Q180 130 246 120Q310 130 316 262Z" fill="#8fbf7a" stroke="#4f7f45" stroke-width="5"/>',OB),
 front:g('rp2','<path d="M70 262H330" stroke="#8f1d1a" stroke-width="17" stroke-linecap="round"/><path d="M70 262H330" stroke="#ee5a4c" stroke-width="11" stroke-linecap="round"/><path d="'+Array.from({length:13},(_,i)=>`M${80+i*20} 268l8 -12`).join('')+'" stroke="#8f1d1a" stroke-width="3"/>',O1)+frog('a',42,290,.36,[cc(R,C1),cc(U,C1)])+frog('f',354,290,.36,[D,L,U])+bub('h',316,206,'이만큼 굵어!')+bub('b',326,206,'절대 안 끊어져!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say}){
  cap(.1,'가느다란 <i>실(糸)</i>을 꼬고 또 꼬아');walk('f',60,0,.1,.7);grow(0,.3,1.5);s('grow',.4);s('grow',1);
  cap(2,'<em>언덕(岡)</em>처럼 굵직하게');pop('hl',1.9);s('thud',2);sw('f',2,2.1);say('h',2.1,1.4);turn('hl',1,2.9,1.4);
  cap(4.3,'둘이서 힘껏 당겨도');walk('a',-100,0,3.8,.7);pop('rp2',4.3);sw('f',1,4.3);s('hop',4.3);mv('f',[[0,0,0],[8,0,10],[0,0,4],[8,0,10],[0,0,0]],4.5,1.1);mv('a',[[0,0,0],[-6,0,-10],[0,0,-4],[-6,0,-10],[0,0,0]],4.5,1.1);
  cap(5.6,'끄떡없는 <em>밧줄</em>이에요');sw('f',2,5.6);sw('a',1,5.6);say('b',5.6,1.4);s('ding',5.6)}}),
扱:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[68,96]},{s:[3,4,5],m:'orange',w:8.8,at:[334,84]}],gone:['f','k0','k1','k2'],
 bg:bg(H,'#e6f2ff','#fbfdff'),
 front:g('k0',H.clock(190,90,26),O1)+g('k1',H.pot(250,190,.8,'#ee5a4c'),O1)+g('k2',H.tv(290,120,.55),O1)+FR(frog)+bub('h',328,206,'이것도, 저것도')+bub('b',334,206,'척척 박사!'),
 run({s,cap,walk,sw,grow,pop,hide,mv,wob,say,hop}){
  cap(.1,'고장 난 물건이 잔뜩 있어요');walk('f',60,0,.1,.7);[0,1,2].forEach(i=>{pop('k'+i,.3+i*.25);s('pop',.3+i*.25)});
  cap(1.7,'<i>손(扌)</i>을 뻗어');sw('f',1,1.7);grow(0,1.7,1);s('hop',1.8);
  cap(2.9,'손이 <em>미치는(及)</em> 곳마다 톡톡');say('h',2.8,1.6);[0,1,2].forEach(i=>{wob('k'+i,2.9+i*.5,14,.5);s('tick',2.9+i*.5);s('ding',3.2+i*.5)});[0,1,2].forEach(i=>hide('k'+i,4.4,.4));grow(1,4.1,1.1);
  cap(5.3,'무엇이든 잘 <em>다뤄요</em>');sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.4);mv('p1',[[0,0],[8,0],[0,0]],5.4,.5);s('ding',5.4)}})
});

/* N1 Part 16 (顧訟戒祉誉歓勧騒閥甲) — 2026-12-22 */
Object.assign(window.KTAKE,{
顧:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10,11],m:'wood',w:6.2,at:[66,90]},{s:[12,13,14,15,16,17,18,19,20],m:'skin',w:7,at:[338,80]}],gone:['f','a'],
 bg:bg(H,'#fff4dd','#fffbf2'),
 front:frog('a',46,290,.36,[cc(D,C1,{over:H.APRON}),cc(SD,C1,{over:H.APRON}),cc(U,C1,{over:H.APRON})])+frog('f',350,290,.4,[R,D,L,U].map(v=>ad(v,{over:H.GLS})))+bub('h',82,206,'영차, 휴…','#2f78b8')+bub('b',322,196,'힘들지 않아요?'),
 run({s,cap,walk,sw,grow,mv,say,hop}){
  cap(.1,'<i>고용한(雇)</i> 일꾼이 열심히 일해요');walk('a',-80,0,.1,.8);walk('f',70,0,.1,.7);grow(0,.6,1.8);[.8,1.3,1.8].forEach(t=>s('thud',t));mv('a',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1,1.2);say('h',1.4,1.4);
  cap(2.9,'앞만 보고 가던 주인이');sw('f',1,2.9);mv('f',[[0,0],[10,0]],2.9,.5);sw('a',1,2.8);
  cap(4,'<em>머리(頁)</em>를 휙 돌려');grow(1,3.8,1.4);sw('f',2,4.1);mv('f',[[10,0],[0,0]],4.1,.4);s('wind',4.1);
  cap(5.3,'다정하게 <em>돌아봐요</em>');say('b',5,1.8);sw('a',2,5.4);sw('f',3,5.6);hop('a',5.5);s('ding',5.4)}}),
訟:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'ink',w:7.6,at:[66,96]},{s:[7,8,9,10],m:'gold',w:8.8,at:[336,96]}],gone:['f','a','b2'],
 bg:bg(H,'#eceff6','#fbfcff'),
 front:g('sc','<path d="M240 80V214M184 98H296M212 218h56" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M184 98l-18 46h36zM296 98l-18 46h36z" fill="#ffd34d" stroke="#a87400" stroke-width="3.500" stroke-linejoin="round"/>',O1)+frog('a',34,290,.32,[cc(D,CR,{over:ANG}),cc(D,CR)])+frog('b2',78,292,.32,[cc(D,C1,{over:ANG}),cc(D,C1)])+frog('f',350,290,.4,[D,L,D].map(v=>ad(v,{over:H.OHAT})))+bub('h',70,212,'내 말이 맞아요!','#a8322a')+bub('b',324,194,'자, 판결합니다'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,mv}){
  cap(.1,'둘이 티격태격 다투다가');walk('a',-80,0,.1,.7);walk('b2',-110,0,.1,.8);walk('f',70,0,.1,.8);s('alert',.7);
  cap(1.4,'저마다 <i>말(言)</i>을 늘어놓아요');say('h',1.4,1.7);grow(0,1.5,1.4);mv('a',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.5,1);mv('b2',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.8,1);
  cap(3.3,'누구 편도 아닌 <em>공평한(公)</em> 저울로');sw('f',1,3.2);pop('sc',3.1);wob('sc',3.4,6,.9);s('tick',3.5);turn('sc',1,4.2,1.2);
  cap(5.2,'판단을 구하는 <em>송사</em>예요');sw('f',2,5.2);sw('a',1,5.4);sw('b2',1,5.4);say('b',5,1.8);s('thud',5.2);s('thud',5.5)}}),
戒:({H,g,frog,bub})=>({T:7,parts:[{s:[0,4,5,6],m:'iron',w:8.2,at:[74,76]},{s:[1,2,3],m:'skin',w:8.4,at:[72,190]}],gone:['f','ey'],
 bg:H.sky('#aab4d8','#dfe2f2',262)+H.moon(350,44,16)+H.gr(262,'#a8a4c4'),
 front:g('sp2','<path d="M200 256V86" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><path d="M200 34L222 78L200 96L178 78Z" fill="#c9d3de" stroke="#5d6976" stroke-width="5" stroke-linejoin="round"/>',O1)+g('ey','<rect x="6" y="206" width="70" height="40" rx="20" fill="#333"/><circle cx="26" cy="226" r="8" fill="#ffd34d"/><circle cx="54" cy="226" r="8" fill="#ffd34d"/><circle cx="28" cy="226" r="3" fill="#111"/><circle cx="56" cy="226" r="3" fill="#111"/>',O1)+frog('f',350,290,.4,[D,L,W].map(v=>ad(v,{over:H.HELM})))+bub('b',322,194,'거기 누구냐!','#a8322a'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,A}){
  cap(.1,'깜깜한 밤, 성을 지켜요');walk('f',70,0,.1,.8);s('tick',.7);
  cap(1.4,'뾰족한 <i>창(戈)</i>을');pop('sp2',1.4);s('thud',1.5);sw('f',1,1.5);turn('sp2',0,2.3,1.1);
  cap(3.1,'<em>두 손(廾)</em>으로 꽉 쥐고');grow(1,3.1,1.1);mv('p1',[[-50,0],[4,0],[0,0]],3.1,.8);s('hop',3.2);
  cap(4.6,'부스럭! 눈을 부릅뜨고');pop('ey',4.4);s('alert',4.5);sw('f',2,4.6);say('b',4.7,2);mv('ey',[[0,0],[0,0],[-90,0]],5.4,.8);
  cap(5.7,'단단히 <em>경계해요</em>')}}),
祉:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'wood',w:8.4,at:[66,96]},{s:[4,5,6,7],m:'red',w:9,at:[336,96]}],gone:['f','cl','sp'],
 bg:bg(H,'#fff6dd','#fffbf2'),
 front:g('al','<path d="M76 172H184M94 176V252M166 176V252M86 204H174" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><ellipse cx="130" cy="156" rx="28" ry="10" fill="#fff" stroke="#2f78b8" stroke-width="4"/><circle cx="118" cy="142" r="11" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3"/><circle cx="142" cy="142" r="11" fill="#ffab66" stroke="#b3581a" stroke-width="3"/>',O1)+g('bk','<path d="M200 110H280L290 220H190Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5" stroke-linejoin="round"/>'+word(240,186,'복','#ffd34d',50)+'<path d="M206 110q34 -30 68 0" stroke="#ffd34d" stroke-width="6" fill="none"/>',O1)+g('sp',shine(H,[[180,40],[320,140],[330,170]]),O1)+FR(frog)+bub('h',328,206,'복 좀 주세요')+bub('b',326,206,'어디 가지 마!'),
 run({s,cap,walk,sw,grow,turn,pop,fly,mv,say,hop}){
  cap(.1,'<i>제단(礻)</i> 앞에 음식을 차리고');walk('f',60,0,.1,.7);pop('al',.3);s('pop',.3);
  cap(1.5,'정성껏 절을 했더니');say('h',1.3,1.3);mv('f',[[0,0,0],[0,2,-24],[0,2,-24],[0,0,0]],1.5,1.1);turn('al',0,2.2,1.1);
  cap(3,'하늘에서 복이 뚝!');fly('bk',[[0,-230],[0,8],[0,0]],2.9,.7,'ease-in');s('thud',3.4);s('ding',3.5);sw('f',2,3.4);
  cap(4.2,'가지 않고 <em>머무르니(止)</em>');turn('bk',1,4.2,1.2);
  cap(5.4,'이게 바로 <em>복</em>이에요');pop('sp',5.3);sw('f',3,5.3);say('b',5.3,1.5);hop('f',5.4);s('ding',5.4)}}),
誉:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'gold',w:8.4,at:[84,60]},{s:[3,4,5],m:'wood',w:8.2,at:[66,150]},{s:[6,7,8,9,10,11,12],m:'ink',w:7.2,at:[84,220]}],gone:['f','a','d','md'],
 bg:bg(H,'#fff6dd','#fffbf2'),
 front:g('md','<path d="M326 200l-8 -30M334 200l8 -30" stroke="#ee5a4c" stroke-width="8"/><circle cx="330" cy="212" r="15" fill="#ffd34d" stroke="#a87400" stroke-width="4"/>',O1)+frog('a',30,290,.3,[cc(D,C1),cc(U,C1)])+frog('d',70,292,.3,[cc(D,C2),cc(U,C2)])+frog('f',356,290,.36,[SD,W,U])+bub('h',76,212,'정말 훌륭해!','#2f78b8')+bub('b',330,196,'헤헤, 쑥스럽네'),
 run({s,cap,walk,sw,grow,pop,A,say,hop}){
  cap(.1,'착한 일을 한 카에룽 머리 위로');walk('f',60,0,.1,.7);sw('f',1,1);
  cap(1.3,'반짝반짝 <i>빛(⺍)</i>이 나고');grow(0,1.2,.9);s('ding',1.3);A('p0',[1,1.15,1,1.15,1].map(k=>({transform:`scale(${k})`})),2.1,.9);
  cap(2.6,'<em>하나(一)</em>같이 모두 모여');grow(1,2.6,1);walk('a',-90,0,2.5,.7);walk('d',-120,0,2.5,.8);
  cap(3.8,'좋은 <i>말(言)</i>을 해 줘요');say('h',3.7,1.7);grow(2,3.8,1.4);['a','d'].forEach(n=>{sw(n,1,3.9);hop(n,4)});s('tick',3.8);s('tick',4.2);
  cap(5.4,'이렇게 <em>기려요</em>');pop('md',5.2);sw('f',2,5.2);say('b',5.4,1.5);hop('f',5.5);s('ding',5.3)}}),
歓:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'wool',w:6.8,at:[62,90]},{s:[11,12,13,14],m:'red',w:8.4,at:[336,84]}],gone:['f','cf'],
 bg:bg(H,'#d4ecff','#eef7ff','#b9dd98'),
 front:g('st','<path d="M124 200V256M144 200V256" stroke="#ee5a4c" stroke-width="6" stroke-linecap="round"/><ellipse cx="132" cy="172" rx="44" ry="32" fill="#fff" stroke="#555" stroke-width="5"/><path d="M92 164Q70 180 80 200Q104 204 112 186Z" fill="#333"/><path d="M162 156Q180 130 166 98" stroke="#555" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M162 156Q180 130 166 98" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="168" cy="92" r="18" fill="#fff" stroke="#555" stroke-width="5"/><circle cx="174" cy="88" r="4" fill="#222"/><path d="M184 84L232 78L186 94ZM184 98L228 108L182 104Z" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3" stroke-linejoin="round"/>',O1)+g('cf',[[60,50],[90,150],[340,140],[180,34],[326,170],[372,130]].map((q,i)=>`<rect x="${q[0]}" y="${q[1]}" width="10" height="10" fill="${['#ffd34d','#ff8fae','#7cc8ff'][i%3]}" transform="rotate(${i*30} ${q[0]} ${q[1]})"/>`).join(''),O1)+frog('f',350,290,.38,[D,W,U])+bub('h',250,50,'까악, 까악!','#a8322a')+bub('b',326,200,'만세, 만세!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,mv,say,hop}){
  cap(.1,'반가운 <i>황새(雚)</i>가 날아와서');walk('f',60,0,.1,.7);fly('st',[[-200,-140],[-60,-30],[0,0]],.2,1.1);s('wind',.3);
  cap(1.6,'부리를 짝 벌리고 노래해요');say('h',1.6,1.4);mv('st',[[0,0],[0,-5],[0,0],[0,-5],[0,0]],1.7,.9);s('ding',1.7);s('ding',2.1);turn('st',0,2.7,1.4);
  cap(3.8,'나도 <em>입을 크게 벌리고(欠)</em>');sw('f',1,3.8);grow(1,3.8,1.2);s('grow',3.9);
  cap(5.1,'와아! <em>기뻐해요</em>');pop('cf',5);sw('f',2,5);say('b',5.1,1.7);[5.1,5.6,6.1].forEach(t=>hop('f',t));s('ding',5.1);s('pop',5.6)}}),
勧:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9,10],m:'orange',w:6.8,at:[66,90]},{s:[11,12],m:'red',w:9,at:[336,90]}],gone:['f','bd3'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('bd2',H.bird(130,150,1.6,'#ffab66'),O1)+g('bd3',H.bird(300,262,.8,'#7cc8ff',1),O1)+g('bb','<path d="M206 150H278" stroke="#5d6976" stroke-width="9" stroke-linecap="round"/><rect x="194" y="116" width="18" height="68" rx="6" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4"/><rect x="272" y="116" width="18" height="68" rx="6" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="4"/>',O1)+frog('f',360,290,.34,[D,W,U])+bub('h',200,80,'너도 해 봐, 할 수 있어!','#b3581a')+bub('b',320,206,'응, 해 볼게!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,fly,pop,mv,say,hop}){
  cap(.1,'<i>새(隹)</i> 한 마리가 기운 없는 짝에게');walk('f',60,0,.1,.7);fly('bd2',[[-160,-40],[0,0]],.2,.8);pop('bd3',.4);s('wind',.3);mv('bd3',[[0,0],[0,4]],.9,.5);
  cap(1.8,'다정하게 말을 걸어요');say('h',1.7,1.7);s('tick',1.8);s('tick',2.2);turn('bd2',0,3.2,1.2);
  cap(3.5,'“자, <em>힘(力)</em>내!”');pop('bb',3.4);mv('bb',[[0,40],[0,-10],[0,0]],3.5,.7);s('hop',3.5);turn('bb',1,4.3,.9);sw('f',1,3.6);
  cap(5.1,'이렇게 <em>권해요</em>');say('b',5.1,1.7);mv('bd3',[[0,4],[0,-26],[0,0],[0,-26],[0,0]],5.1,1.2);sw('f',2,5.2);hop('f',5.4);s('ding',5.2)}}),
騒:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7,8,9],m:'brown',w:7,at:[68,96]},{s:[10,11,12,13,14,15,16,17],m:'violet',w:7,at:[336,90]}],gone:['f','dz'],
 bg:bg(H,'#fff1e6','#fffaf4','#cfe3b0'),
 front:g('hr2',horse(150,236,1.15),O1)+g('fe','<path d="M212 176l-12 14M228 180l-4 16M250 178l10 16M218 118q-10 -16 -20 -16M234 116q0 -18 8 -24" stroke="#5a3a90" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="236" cy="150" rx="36" ry="30" fill="#a87be8" stroke="#5a3a90" stroke-width="5"/><circle cx="222" cy="140" r="5" fill="#222"/><circle cx="242" cy="138" r="5" fill="#222"/><path d="M222 158q10 8 20 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>',O1)+g('dz',word(80,60,'!','#d9302c',34)+word(182,46,'!','#d9302c',34)+word(362,140,'!!','#d9302c',34),O1)+frog('f',350,290,.36,[D,W,SU])+bub('h',150,70,'히이이잉!','#7a4f28')+bub('b',326,206,'아유, 시끄러워!'),
 run({s,cap,walk,sw,grow,turn,fly,pop,mv,say}){
  cap(.1,'얌전히 풀을 뜯던 <i>말(馬)</i>에게');walk('f',60,0,.1,.7);pop('hr2',.2);s('hop',.3);
  cap(1.4,'<em>벼룩(蚤)</em>이 폴짝! 콱 물었어요');fly('fe',[[160,60],[60,-60],[0,0]],1.3,.8);s('hop',1.4);s('alert',2.1);
  mv('hr2',[[0,0,0],[0,-30,-14],[0,0,0],[0,-30,-14],[0,0,0]],2.1,1.1);say('h',2.1,1.4);[2.2,2.7].forEach(t=>s('thud',t));turn('fe',1,3,1.2);turn('hr2',0,3.4,1.3);
  cap(3.5,'펄쩍펄쩍 뛰고 히잉거리니');sw('f',1,2.3);s('alert',3.6);
  cap(5,'온 동네가 <em>떠들썩해요</em>');pop('dz',5);sw('f',2,5);say('b',5.1,1.7);['p0','p1'].forEach((n,i)=>mv(n,[[0,0],[i?5:-5,-5],[i?-5:5,0],[i?5:-5,-5],[0,0]],5.1,1.2));[5.1,5.5,5.9].forEach(t=>s('thud',t))}}),
閥:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6,7],m:'wood',w:8,at:[74,90]},{s:[8,9,10,11,12,13],m:'gold',w:7,at:[200,34]}],gone:['f','a','d','fg1'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 mid:g('gt','<rect x="112" y="80" width="84" height="182" fill="#d9a066" stroke="#7a4f28" stroke-width="5"/><rect x="204" y="80" width="84" height="182" fill="#d9a066" stroke="#7a4f28" stroke-width="5"/><path d="M96 78H304L288 50H112Z" fill="#8a5a2c" stroke="#5e3a1c" stroke-width="5" stroke-linejoin="round"/><circle cx="186" cy="170" r="6" fill="#ffd34d"/><circle cx="214" cy="170" r="6" fill="#ffd34d"/>',OB),
 front:g('md','<path d="M184 146l-14 -40h22l10 26l10 -26h22l-14 40" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="3.5"/><circle cx="202" cy="176" r="32" fill="#ffd34d" stroke="#a87400" stroke-width="5"/>'+word(202,188,'공','#8a5a10',32),O1)+frog('a',34,290,.3,[cc(D,C1,{over:H.MUST}),cc(U,C1,{over:H.MUST})])+frog('d',74,292,.3,[cc(D,C3,{over:H.MUST}),cc(U,C3,{over:H.MUST})])+frog('f',350,290,.4,[D,L,U].map(v=>ad(v,{over:H.CROWN})))+bub('h',324,194,'우리 집안 공이야!')+bub('b',80,214,'우리는 한편!','#2f78b8'),
 run({s,cap,walk,sw,turn,fly,pop,wob,say,hop}){
  cap(.1,'으리으리한 <i>문(門)</i> 앞에');walk('f',70,0,.1,.8);pop('gt',.3);s('thud',.4);turn('gt',0,1.5,1.4);
  cap(2.6,'자랑스러운 <em>공(伐)</em>을 떡 내걸고');sw('f',1,2.6);fly('md',[[0,-200],[0,6],[0,0]],2.6,.6,'ease-in');s('ding',3.1);wob('md',3.2,8,.6);say('h',2.9,1.6);turn('md',1,3.9,1.2);
  cap(4.8,'같은 편끼리 똘똘 뭉친');walk('a',-90,0,4.4,.7);walk('d',-120,0,4.4,.8);
  cap(5.7,'<em>문벌</em>, 파벌이에요');['a','d'].forEach(n=>{sw(n,1,5.4);hop(n,5.6)});sw('f',2,5.5);say('b',5.5,1.4);s('hop',5.6)}}),
甲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3],m:'leaf',w:9.4,at:[82,110]},{s:[4],m:'wood',w:10,at:[162,250]}],gone:['f','ar2','sp'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('fd',H.field(122,74,152,106),O1),
 front:g('tt','<path d="M112 190q-22 14 -12 30l22 -14zM286 190q22 14 12 30l-22 -14z" fill="#b9dd98" stroke="#4f7f45" stroke-width="4"/><circle cx="198" cy="50" r="20" fill="#b9dd98" stroke="#4f7f45" stroke-width="4"/><circle cx="190" cy="46" r="3" fill="#222"/><circle cx="206" cy="46" r="3" fill="#222"/>',O1)+g('sp',shine(H,[[90,60],[316,70],[320,150]]),O1)+frog('f',350,290,.42,[D,L,ad(U,{over:H.HELM,under:'<path d="M30 112Q100 140 170 112L176 172Q100 196 24 172Z" fill="#8ccb6c" stroke="#3f8a3a" stroke-width="5"/>'})])+bub('h',326,192,'거북 등 같아!')+bub('b',326,192,'내가 첫째다!'),
 run({s,cap,walk,sw,grow,turn,pop,hide,mv,say,hop}){
  cap(.1,'<i>밭(田)</i>처럼 네모네모 갈라진');walk('f',70,0,.1,.8);pop('fd',.3);s('pop',.3);
  cap(1.7,'단단한 껍데기에');pop('tt',1.7);say('h',1.8,1.4);s('hop',1.7);turn('fd',0,2.6,1.3);hide('tt',3.2,.5);
  cap(3.7,'<em>막대(丨)</em>를 푹 꽂아 세우니');sw('f',1,3.6);grow(1,3.7,.9);mv('p1',[[0,-60],[0,6],[0,0]],3.7,.9);s('thud',4.3);
  cap(5,'튼튼한 <em>갑옷</em>, 으뜸이에요');sw('f',2,5);pop('sp',5.1);say('b',5.2,1.6);hop('f',5.3);s('ding',5.1)}})
});

/* N1 Part 17 (縄揺免既薦隣華範隠哲) — 2026-12-22 */
Object.assign(window.KTAKE,{
縄:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'red',w:7.2,at:[64,96]},{s:[6,7,8,9,10,11,12,13,14],m:'leaf',w:7,at:[338,84]}],gone:['f','a','jr1'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('mg','<ellipse cx="240" cy="170" rx="62" ry="54" fill="#8fbf5a" stroke="#4f7f2f" stroke-width="5"/><ellipse cx="240" cy="190" rx="42" ry="30" fill="#f4f0c8"/><circle cx="216" cy="118" r="14" fill="#8fbf5a" stroke="#4f7f2f" stroke-width="4"/><circle cx="264" cy="118" r="14" fill="#8fbf5a" stroke="#4f7f2f" stroke-width="4"/><circle cx="216" cy="118" r="5" fill="#222"/><circle cx="264" cy="118" r="5" fill="#222"/><path d="M222 146q18 10 36 0" stroke="#4f7f2f" stroke-width="4" fill="none" stroke-linecap="round"/>',O1)+g('jr1',rope('M66 252Q200 330 334 252','#d9302c',6),{off:1,org:'50% 0'})+frog('a',42,290,.36,[cc(D,C1),cc(U,C1)])+frog('f',354,290,.36,[D,L,U])+bub('h',240,60,'맹꽁, 맹꽁!','#4f7f2f')+bub('b',322,206,'줄넘기하자!'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,hop,mv}){
  cap(.1,'통통한 <em>맹꽁이(黾)</em> 배를 봤어요');walk('f',60,0,.1,.7);pop('mg',.3);s('pop',.3);say('h',.7,1.4);A('mg',[1,1.1,1,1.1,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.8,1.1);turn('mg',1,2.1,1.4);
  cap(3.4,'<i>실(糸)</i>을 그 배처럼 도톰하게 꼬아');sw('f',1,3.4);grow(0,3.3,1.5);s('grow',3.4);mv('p0',[[0,0],[4,0],[-4,0],[0,0]],4.6,.5);
  cap(5.1,'튼튼한 <em>새끼줄</em> 완성!');walk('a',-100,0,4.4,.7);pop('jr1',5);sw('f',2,5.1);sw('a',1,5.1);say('b',5.1,1.7);A('jr1',[1,-.5,1,-.5,1].map(k=>({opacity:1,transform:`scaleY(${k})`})),5.4,1.3);s('wind',5.4);s('wind',6)}}),
揺:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'frog',w:8.6,at:[64,96]},{s:[3,4,5,6,7,8,9,10,11],m:'brown',w:7.6,at:[336,84]}],gone:['f','wv1'],
 bg:bg(H,'#fbf1e0','#fffbf4'),
 front:g('pt','<path d="M216 92h48v14q34 16 34 64q0 54 -58 54t-58 -54q0 -48 34 -64z" fill="#c98b4f" stroke="#6b3f1a" stroke-width="5" stroke-linejoin="round"/><path d="M184 160h112M190 184h100" stroke="#6b3f1a" stroke-width="4"/>',O1)+g('wv1',rope('M324 124q14 20 0 40M338 114q20 30 0 60M160 40q-10 -10 -20 0','#c98b4f',4),O1)+FR(frog)+bub('h',330,206,'뭐가 들었지?')+bub('b',334,206,'흔들흔들~'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,mv}){
  cap(.1,'속이 안 보이는 <em>질그릇(䍃)</em>');walk('f',60,0,.1,.7);pop('pt',.3);s('thud',.4);say('h',.9,1.4);
  cap(1.9,'<i>손(扌)</i>으로 덥석 잡고');sw('f',1,1.9);grow(0,1.9,1);s('hop',2);
  cap(3.1,'달그락달그락');A('pt',[0,12,-12,12,-12,0].map(r=>({opacity:1,transform:`rotate(${r}deg)`})),3,1.2);[3.1,3.4,3.7,4].forEach(t=>s('tick',t));turn('pt',1,4.2,1.1);
  cap(5.2,'마구 <em>흔들어요</em>');pop('wv1',5.1);sw('f',3,5.2);say('b',5.2,1.7);A('p1',[0,7,-7,7,-7,0].map(r=>({transform:`rotate(${r}deg)`})),5.3,1.4);mv('p0',[[0,0],[5,0],[-5,0],[5,0],[0,0]],5.3,1.4);[5.4,5.8,6.2].forEach(t=>s('tick',t))}}),
免:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'iron',w:8.2,at:[82,90]},{s:[6,7],m:'frog',w:9,at:[72,220]}],gone:['f','hl2'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 mid:g('hl2','<ellipse cx="350" cy="278" rx="34" ry="9" fill="#5e4a30"/>',O1),
 front:g('tr2','<path d="M150 60H250V160H150Z" fill="none" stroke="#5d6976" stroke-width="8" stroke-linejoin="round"/><path d="M175 60V160M200 60V160M225 60V160" stroke="#5d6976" stroke-width="5"/>',O1)+frog('f',350,290,.4,[D,SU,W,U])+bub('h',324,194,'으악, 갇혔다!','#a8322a')+bub('b',324,194,'휴, 살았다!'),
 run({s,cap,walk,sw,grow,turn,fly,mv,say,hop,pop,hide}){
  cap(.1,'룰루랄라 걷다가');walk('f',70,0,.1,.8);
  cap(1.1,'위에서 덫이 덜컥!');fly('tr2',[[150,-120],[150,112]],1.1,.4,'ease-in');s('thud',1.5);s('alert',1.5);sw('f',1,1.5);say('h',1.6,1.4);
  mv('tr2',[[150,112],[60,-10],[0,0]],2.7,.6);turn('tr2',0,3.2,1.2);
  cap(3,'<em>다리(儿)</em>에 힘을 꽉 주고');sw('f',2,3.1);grow(1,3.2,1.1);s('grow',3.2);mv('f',[[0,0],[-5,0],[5,0],[-5,0],[0,0]],3.3,.8);
  cap(4.6,'쏙! 몸을 빼내서');mv('f',[[0,0],[10,-60,20],[0,0,0]],4.5,.7);s('pop',4.5);
  cap(5.4,'위험을 <em>면했어요</em>');sw('f',3,5.2);say('b',5.3,1.6);hop('f',5.5);s('ding',5.4)}}),
既:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4],m:'orange',w:8.2,at:[74,96]},{s:[5,6,7,8,9],m:'ink',w:8.4,at:[338,84]}],gone:['f','a'],
 bg:bg(H,'#fff1e6','#fffaf4'),
 front:g('bw','<path d="M88 140H190Q186 206 138 208Q92 206 88 140Z" fill="#ffab66" stroke="#b3581a" stroke-width="5" stroke-linejoin="round"/><path d="M118 212h42" stroke="#b3581a" stroke-width="8" stroke-linecap="round"/>',O1)+g('rc','<path d="M94 140Q100 92 138 90Q178 92 184 140Z" fill="#fff" stroke="#b8a878" stroke-width="4"/>',O1)+frog('a',46,290,.34,[cc(R,C2),cc(SU,C2)])+frog('f',350,290,.38,[L,U,R])+bub('h',82,210,'나도 한 입만!','#d64f80')+bub('b',326,200,'이미 다 먹었지~'),
 run({s,cap,walk,sw,grow,turn,pop,A,say,mv,hop}){
  cap(.1,'고봉밥이 담긴 <i>밥그릇(艮)</i>');walk('f',60,0,.1,.7);pop('bw',.2);pop('rc',.4);s('pop',.4);
  cap(1.5,'냠냠 쩝쩝, 싹싹 비우고');A('rc',[1,.7,.4,0].map(k=>({opacity:k?1:0,transform:`translateY(${(1-k)*24}px) scale(1,${Math.max(k,.02)})`})),1.5,1.3);[1.6,2,2.4].forEach(t=>s('tick',t));turn('bw',0,2.9,1.1);
  cap(3.6,'배불러서 <em>등을 돌렸는데(旡)</em>');sw('f',2,3.6);mv('f',[[0,0],[8,0]],3.6,.4);grow(1,3.6,1.3);s('wind',3.6);
  cap(4.9,'친구가 왔을 땐');walk('a',-100,0,4.6,.7);say('h',4.8,1.1);
  cap(5.8,'<em>이미</em> 늦었어요');sw('f',1,5.8);sw('a',1,5.9);say('b',5.8,1.2);s('sad',5.9)}}),
薦:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:7.4,at:[80,56]},{s:[3,4,5,6,7,8,9,10,11,12,13,14,15],m:'gold',w:6.4,at:[66,170]}],gone:['f','a','sp'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#b9dd98'),
 front:g('hc','<ellipse cx="206" cy="186" rx="56" ry="34" fill="#ffd34d" stroke="#a87400" stroke-width="5"/><path d="M200 74L208 34L220 74" fill="#fff" stroke="#a87400" stroke-width="4" stroke-linejoin="round"/>'+[[150,100],[164,74],[190,62],[222,62],[250,76],[262,102],[256,132],[234,152],[178,152],[156,130]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="19" fill="#ffb347" stroke="#a85a10" stroke-width="4"/>`).join('')+'<circle cx="206" cy="108" r="48" fill="#ffd34d" stroke="#a87400" stroke-width="5"/><circle cx="188" cy="102" r="7" fill="#222"/><circle cx="224" cy="102" r="7" fill="#222"/><ellipse cx="206" cy="118" rx="9" ry="6" fill="#a85a10"/><path d="M188 130q18 12 36 0" stroke="#5a3010" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M172 206V246M240 206V246" stroke="#a87400" stroke-width="24" stroke-linecap="round"/><path d="M172 206V246M240 206V246" stroke="#ffd34d" stroke-width="16" stroke-linecap="round"/>',O1)+g('sp',shine(H,[[330,150],[374,160],[320,180]]),O1)+frog('a',46,290,.34,[cc(D,C1),cc(R,C1),cc(U,C1)])+frog('f',350,290,.36,[D,W,U])+bub('h',84,206,'이 친구가 최고예요','#2f78b8')+bub('b',330,206,'저요? 헤헤'),
 run({s,cap,walk,sw,grow,turn,pop,say,hop}){
  cap(.1,'푸른 <i>풀(艹)</i>밭에');walk('f',60,0,.1,.7);walk('a',-80,0,.1,.7);grow(0,.3,1);s('grow',.3);
  cap(1.4,'옳고 그름을 아는 <em>해태(廌)</em>');pop('hc',1.4);s('thud',1.5);turn('hc',1,2.6,1.7);
  cap(3.7,'그처럼 바른 이를 가리키며');sw('a',1,3.7);say('h',3.7,1.7);sw('f',1,4);s('tick',3.8);
  cap(5.3,'자신 있게 <em>추천해요</em>');sw('f',2,5.3);sw('a',2,5.3);pop('sp',5.3);say('b',5.4,1.5);hop('f',5.5);hop('a',5.6);s('ding',5.4)}}),
隣:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.6,at:[68,96]},{s:[3,4,5,6,7,8,9,10,11,12,13,14,15],m:'orange',w:6.4,at:[338,76]}],gone:['f','a'],
 bg:H.sky('#aab4d8','#e6e6f4',262)+H.star(60,40,5)+H.star(180,30,4)+H.star(360,50,5)+H.gr(262,'#a9bf96'),
 mid:g('hl','<path d="M60 262Q80 140 130 136Q184 140 200 262Z" fill="#8fbf7a" stroke="#4f7f45" stroke-width="5"/>',OB),
 front:g('hs',H.house(248,262,.95),OB)+g('lt','<rect x="266" y="198" width="28" height="26" fill="#ffd34d" stroke="#8a5a2c" stroke-width="3"/><circle cx="280" cy="211" r="34" fill="#ffe680" opacity=".45"/>',O1)+frog('a',46,290,.34,[cc(D,C1),cc(U,C1)])+FR(frog)+bub('h',328,206,'옆집에 불 켜졌네')+bub('b',88,210,'안녕하세요, 이웃!','#2f78b8'),
 run({s,cap,walk,sw,turn,pop,A,say,hop}){
  cap(.1,'나지막한 <i>언덕(阝)</i> 너머에');walk('f',60,0,.1,.7);pop('hl',.3);s('grow',.3);turn('hl',0,1.3,1);
  cap(2.4,'반짝! <em>불빛(粦)</em>이 보여요');pop('hs',2.2);pop('lt',2.7);s('ding',2.7);sw('f',2,2.7);say('h',2.7,1.5);turn('hs',1,3.9,1.4);turn('lt',1,3.9,1.4);
  cap(4.6,'서로 가까이 사는');walk('a',-100,0,4.5,.8);
  cap(5.5,'다정한 <em>이웃</em>이에요');sw('a',1,5.4);sw('f',3,5.4);say('b',5.3,1.6);hop('a',5.6);hop('f',5.7);s('ding',5.5)}}),
華:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.2,at:[76,60]},{s:[3,4,5,6,7,8,9],m:'pink',w:8,at:[70,180]}],gone:['f','fw'],
 bg:bg(H,'#ffeef3','#fffafc','#cfe3b0'),
 front:g('sp',H.sprout(198,100,1.4),OB)+g('fb',[[150,160,'#ff8fae'],[200,140,'#ffd34d'],[250,160,'#c3a2f5'],[172,206,'#ffab66'],[228,206,'#ff8fae']].map(q=>[0,1,2,3,4].map(i=>`<circle cx="${(q[0]+Math.cos(i*1.257)*13).toFixed(1)}" cy="${(q[1]+Math.sin(i*1.257)*13).toFixed(1)}" r="10" fill="${q[2]}" stroke="#a84a70" stroke-width="2"/>`).join('')+`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#fff6c8" stroke="#a87400" stroke-width="2"/>`).join(''),O1)+g('fw',shine(H,[[90,120],[330,90],[326,160],[64,220],[340,60]]),O1)+FR(frog)+bub('b',330,206,'눈이 부셔!','#d64f80'),
 run({s,cap,walk,sw,grow,turn,pop,wob,say,hop,A}){
  cap(.1,'작은 <i>풀(艹)</i>이 돋더니');walk('f',60,0,.1,.7);pop('sp',.3);s('grow',.3);turn('sp',0,1.3,1);
  cap(2.4,'꽃이 <em>주렁주렁</em> 피어서');pop('fb',2.4);s('pop',2.4);s('pop',2.7);wob('fb',2.9,5,.8);sw('f',2,2.6);turn('fb',1,3.8,1.5);
  cap(4.9,'온 세상이 반짝반짝');pop('fw',5);s('ding',5);
  cap(5.8,'눈부시게 <em>화려해요</em>');sw('f',3,5.3);say('b',5.4,1.5);hop('f',5.5);A('p1',[1,1.06,1,1.06,1].map(k=>({transform:`scale(${k})`})),5.4,1.2)}}),
範:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5],m:'leaf',w:7,at:[72,60]},{s:[6,7,8,9,10,11,12],m:'wood',w:7.6,at:[66,190]},{s:[13,14],m:'frog',w:8.6,at:[338,136]}],gone:['f','a','ck2'],
 bg:bg(H,'#e8f6ec','#fbfdfb','#cfe3b0'),
 front:g('fm','<path d="M84 100H214V262H84Z" fill="none" stroke="#3f8a3a" stroke-width="13" stroke-linejoin="round"/><path d="M84 100H214V262H84Z" fill="none" stroke="#a6d77a" stroke-width="6" stroke-linejoin="round"/>',O1)+g('ck2','<path d="M318 196l10 12l20 -26" stroke="#d9302c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',O1)+frog('a',38,290,.3,[cc(D,C1),cc(U,C1)])+frog('f',354,290,.36,[D,L,U])+bub('h',324,206,'딱 맞는지 볼까?')+bub('b',324,166,'이대로 따라 해요!'),
 run({s,cap,walk,sw,grow,full,pop,hide,mv,say,hop}){
  cap(.1,'<i>대나무(竹)</i>로 만든 틀에');walk('f',60,0,.1,.7);grow(0,.3,1.1);pop('fm',.7);s('grow',.3);
  cap(1.9,'<em>수레(車)</em>를 척 맞춰 보고');say('h',1.8,1.4);sw('f',1,1.9);full(1,1.9);mv('p1',[[-230,0],[-120,-5],[0,0]],1.9,1.1);[2.1,2.5].forEach(t=>s('thud',t));s('ding',3);hide('fm',3.8,.4);
  cap(3.5,'<i>몸을 구부려(㔾)</i> 꼼꼼히 살펴요');grow(2,3.6,1);mv('f',[[0,0,0],[-6,2,-22],[-6,2,-22],[0,0,0]],3.6,1.3);s('tick',3.9);
  cap(5.2,'모두의 <em>본보기</em>예요');walk('a',-100,0,4.8,.6);pop('ck2',5.2);sw('f',2,5.2);sw('a',1,5.5);say('b',5.3,1.6);hop('f',5.5);s('ding',5.3)}}),
隠:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2],m:'leaf',w:8.4,at:[72,96]},{s:[3,4,5,6],m:'skin',w:6.8,at:[320,64]},{s:[7,8,9],m:'wood',w:7,at:[326,150]},{s:[10,11,12,13],m:'pink',w:7.6,at:[128,262]}],gone:['f','a','bu'],
 bg:bg(H,'#e3f2fd','#fdfcf8','#cfe3b0'),
 mid:g('hl','<path d="M70 262Q84 130 128 124Q174 130 186 262Z" fill="#8fbf7a" stroke="#4f7f45" stroke-width="5"/>',OB),
 front:g('ht',H.heart(230,226,1.4,'#ff8fae'),O1)+frog('f',350,290,.36,[D,SU,U])+g('bu',[[322,276,17],[344,268,21],[370,274,19],[388,282,15],[352,286,17]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#5fae52" stroke="#3f8a3a" stroke-width="3"/>`).join(''),O1)+frog('a',42,290,.34,[cc(R,C2),cc(W,C2)])+bub('h',80,206,'다 숨었니?','#d64f80')+bub('b',330,196,'쉿!'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say}){
  cap(.1,'숨바꼭질! <i>언덕(阝)</i> 뒤로');pop('hl',.2);walk('f',60,0,.1,.7);s('hop',.3);turn('hl',0,1.2,1);
  cap(2.2,'<em>손(爫)</em>으로 가리고 <i>뚝딱(工)</i> 막고');sw('f',1,2.2);grow(1,2.2,.8);grow(2,3,.7);s('hop',2.3);s('thud',3.1);
  cap(3.9,'두근대는 <em>마음(心)</em>까지');pop('ht',3.7);mv('ht',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],3.9,.6);turn('ht',3,4.4,.9);s('tick',3.9);s('tick',4.2);
  cap(5.2,'꼭꼭 <em>숨었어요</em>');pop('bu',5);s('wind',5);mv('f',[[0,0],[0,14]],5,.4);say('b',5.3,1.6);walk('a',-100,0,4.6,.7);say('h',5.3,1.6)}}),
哲:({H,g,frog,bub})=>({T:7,parts:[{s:[0,1,2,3,4,5,6],m:'wood',w:7.8,at:[72,90]},{s:[7,8,9],m:'red',w:8.6,at:[84,240]}],gone:['f','bb1','a'],
 bg:bg(H,'#efeaff','#fdfbff'),
 front:g('w1','<path d="M120 110H198L190 122L200 132H120Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/>',{off:1,org:'0 50%'})+g('w2','<path d="M198 110H280V132H200L190 122Z" fill="#c98b4f" stroke="#7a4f28" stroke-width="4" stroke-linejoin="round"/>',{off:1,org:'100% 50%'})+g('bb1','<circle cx="350" cy="150" r="17" fill="#ffd34d" stroke="#a87400" stroke-width="3.500"/><path d="M344 168h12" stroke="#5d6976" stroke-width="6"/><path d="M350 122v-10M322 150h-10M378 150h10M330 130l-7 -7M370 130l7 -7" stroke="#ffb300" stroke-width="4" stroke-linecap="round"/>',O1)+frog('a',44,290,.32,[cc(D,C1),cc(W,C1)])+frog('f',350,290,.4,[D,L,U].map(v=>ad(v,{over:H.MUST})))+bub('h',324,194,'나누면 쉽지요')+bub('b',84,210,'아하, 알겠어요!','#2f78b8'),
 run({s,cap,walk,sw,grow,turn,pop,mv,say,hop}){
  cap(.1,'어렵고 긴 이치를');walk('f',70,0,.1,.8);walk('a',-80,0,.1,.7);pop('w1',.4);pop('w2',.4);s('pop',.4);
  cap(1.6,'뚝! <em>꺾어(折)</em> 나누고');sw('f',1,1.6);mv('w1',[[0,0,0],[0,-6,14],[-14,6,-10]],1.8,.5);mv('w2',[[0,0,0],[0,-6,-14],[14,6,10]],1.8,.5);s('thud',1.9);turn('w1',0,2.6,1.4);turn('w2',0,2.6,1.4);
  cap(3.9,'<i>입(口)</i>으로 술술 풀어 주니');grow(1,3.9,1);say('h',3.8,1.4);s('tick',4);s('tick',4.4);
  cap(5.3,'머리가 환하게 <em>밝아져요</em>');pop('bb1',5.2);s('ding',5.2);sw('f',2,5.2);sw('a',1,5.2);say('b',5.3,1.6);hop('a',5.5);hop('f',5.6)}})
});

/* ---- 짧게 쓰는 형식 Q(Part 18부터) — 획 번호·굵기·배지 자리는 c.pg·c.kvg로 자동 계산 ----
   Q({b:배경, p:['재질' 또는 '재질@배지x,y'], m/f:()=>가운데/앞 그림(G로 만듦), c:[초,'자막',...]([파랑]{빨강}), q:[[누구,초,'말',색]], e:'끝말', z:끝 시각,
      a/d:'C1' 친구 개구리(왼쪽), l:1이면 카에룽이 왼쪽, o/ao:모자, r:()=>움직임, w:0이면 걸어 들어오기 없음, x:끝 표정}) 쓰지 않은 소품은 T+1.5에 저절로 사라짐 */
let H,G,sh,pop,hide,show,fly,turn,grow,mv,wob,say,A,hop,walk,s,full,sf,sa,sd,cap;
const BG={sky:['#e3f2fd','#fdfcf8','#cfe3b0'],gr:['#e8f6ec','#fbfdfb','#cfe3b0'],bl:['#e6f2ff','#fbfdff'],pk:['#ffeef3','#fffafc'],ye:['#fff6dd','#fffbf2'],or:['#fff1e6','#fffaf4'],vi:['#efeaff','#fdfbff'],be:['#fbf1e0','#fffbf4'],re:['#fdeee6','#fffaf6'],gy:['#e6ebf5','#fbfbff'],fi:['#fff6dd','#fffbf2','#e8cf8a'],ni:['#aab4d8','#e2e4f4','#a8a4c4'],wa:['#dff1ff','#fbfeff'],sn:['#dfeaf8','#fafcff','#eef3f8'],br:['#f3e6cf','#fbf4e6','#cfae7c']};
const FC={C1,C2,C3,CR,CV:CV2,CW:['#ffffff','#8d8d8d'],CB:['#c98b4f','#7a4f28']};
const ln=(d,c,w)=>H.ln(d,c,w),pa=(d,f,s,w)=>H.pa(d,f,s,w),ci=(x,y,r,f,s,w)=>H.ci(x,y,r,f,s,w),el=(x,y,a,b,f,s,w)=>H.el(x,y,a,b,f,s,w),bo=(x,y,w,h,f,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?5:r}" fill="${f}" stroke="${o}" stroke-width="4"/>`;
const PB=ds=>{let a=1e3,b=1e3,m=-1e3,n=-1e3;ds.forEach(d=>{let x=0,y=0;d.replace(/([MmCcSs])([^A-Za-z]*)/g,(_,c,z)=>{const v=(z.match(/-?(?:\d+\.\d+|\.\d+|\d+)/g)||[]).map(Number),k={c:6,s:4,m:2}[c.toLowerCase()];for(let i=0;i+k<=v.length;i+=k){const p=v[i+k-2],q=v[i+k-1];if(c>'Z'){x+=p;y+=q}else{x=p;y=q}a=Math.min(a,x);m=Math.max(m,x);b=Math.min(b,y);n=Math.max(n,y)}})});return[58+2.6*a,18+2.6*b,58+2.6*m,18+2.6*n]};
const Q=o=>E=>{
 H=E.H;G=(n,x,org)=>E.g(n,x,{off:1,org});
 const {frog,bub,c}=E,z=o.z||5.3,B=c.pg.map(q=>PB(q.map(i=>c.kvg[i]))),used=[];
 const parts=o.p.map((v,i)=>{const [m,xy]=v.split('@'),b=B[i],k=c.pg[i].length,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;
  let w=k<4?8.6:k<6?8.3:k<8?7.6:k<10?7.1:k<12?6.7:k<14?6.2:5.7;if((b[2]-b[0])*(b[3]-b[1])/k<1500)w*=.9;
  let at=xy&&xy.split(',').map(Number);
  if(!at){const L=B.some((q,j)=>j!==i&&(q[0]+q[2])/2<cx-20&&q[2]<cx+8),R=B.some((q,j)=>j!==i&&(q[0]+q[2])/2>cx+20&&q[0]>cx-8);
   if(L&&R)at=[cx,b[1]>70&&b[1]>Math.min(...B.map(q=>q[1]))+45?Math.min(280,b[3]+18):Math.max(18,b[1]-22)];
   else{const r=L||(!R&&cx>214);at=[r?Math.min(340,Math.max(316,b[2]+26)):Math.max(60,Math.min(84,b[0]-29)),Math.max(34,Math.min(r?190:222,b[3]-b[1]>150?b[1]+36:cy))]}
   for(let n=0;n<6&&used.some(u=>Math.abs(u[0]-at[0])<30&&Math.abs(u[1]-at[1])<30);n++)at[1]+=at[1]>190?-34:34}
  used.push(at);return{s:c.pg[i],m,w,at}});
 const X=k=>k?{over:H[k]||(k==='ANG'?ANG:k)}:{},six=(col,rv,ov)=>[D,rv?R:L,W,U,SD,SU,['zz','down']].map(v=>col?cc(v,col,X(ov)):ad(v,X(ov))),l=!!o.l;
 const ax=l?350:46,qs=(o.q||[]).concat(o.e?[[o.ew||'f',z,o.e,o.ec,1.6]]:[]);
 const P=k=>k[0]==='@'?k.slice(1).split(',').map(Number):k==='f'?(l?[82,206]:[328,206]):k==='d'?[l?320:84,212]:[l?320:82,206];
 return{T:o.T||7,parts,gone:[],bg:(()=>{const b=BG[o.b||'sky'];return bg(H,b[0],b[1],b[2])+(o.g?o.g():'')})(),mid:o.m?o.m():'',
  front:(o.f?o.f():'')+(o.d?frog('d',l?312:80,292,.3,six(FC[o.d],!l,o.do)):'')+(o.a?frog('a',ax,290,.34,six(FC[o.a],!l,o.ao)):'')+(o.nf?'':frog('f',l?46:350,290,.36,six(0,l,o.o)))+(o.t?o.t():'')+qs.map((k,i)=>bub('b'+i,...P(k[0]),k[2],k[3])).join(''),
  run(r){const live={},off={};s=r.s;A=r.A;full=r.full;hop=r.hop;walk=r.walk;cap=r.cap;
   const on=(n,t)=>{live[n]=Math.max(live[n]||0,t+.01)},of=(n,t)=>{off[n]=Math.max(off[n]||0,t)};
   pop=(n,t)=>{on(n,t);r.pop(n,t);s('pop',t)};show=(n,t)=>{on(n,t);r.show(n,t)};hide=(n,t,d)=>{of(n,t);r.hide(n,t,d||.35)};fly=(n,p,t,d,e)=>{on(n,t);r.fly(n,p,t,d||.7,e);s('wind',t)};
   turn=(n,i,t,d)=>{of(n,t);r.turn(n,i,t,d||1.2)};grow=(i,t,d)=>{r.grow(i,t,d||1.1);s('grow',t)};mv=r.mv;wob=(n,t,g,d)=>r.wob(n,t,g||8,d||.8);say=r.say;
   sh.drop=(n,t,h)=>{on(n,t);r.fly(n,[[0,-(h||230)],[0,6],[0,0]],t,.6,'ease-in');s('thud',t+.45)};
   sh.side=(n,x,t,d)=>{on(n,t);const p=[];for(let i=0;i<=8;i++)p.push([x*(1-i/8),i%2?-7:0]);r.fly(n,p,t,d||1.2,'linear');s('hop',t);s('hop',t+.4)};
   sh.shake=(n,t,d,a)=>r.mv(n,[0,1,-1,1,-1,1,0].map(k=>[k*(a||5),0]),t,d||.8);
   sh.puls=(n,t,d,a)=>A(n,[1,1+(a||.1),1,1+(a||.1),1].map(k=>({transform:`scale(${k})`})),t,d||.9);
   sh.spin=(n,t,d,a)=>A(n,[{transform:'rotate(0)'},{transform:`rotate(${a||720}deg)`}],t,d||1,'linear');
   const S=n=>(i,t)=>r.sw(n,i,t);sf=S('f');sa=S('a');sd=S('d');
   if(!o.nf&&o.w!==0)walk('f',l?-80:60,0,.1,.7);if(o.a&&o.aw!==0)walk('a',(l?1:-1)*100,0,o.at||.1,.8);if(o.d)walk('d',(l?1:-1)*130,0,(o.dt||o.at||.1)+.1,.9);
   for(let i=0;i<(o.c||[]).length;i+=2)r.cap(o.c[i],o.c[i+1].replace(/\[(.+?)\]/g,'<i>$1</i>').replace(/\{(.+?)\}/g,'<em>$1</em>'));
   qs.forEach((k,i)=>{say('b'+i,k[1],k[4]||1.5);if(i<qs.length-1||!o.e)s('tick',k[1])});
   if(o.r)o.r();
   const x=o.x==null?3:o.x;if(!o.nf)sf(x,z);if(x===3){hop('f',z+.15);s('ding',z)}else s(x===2?'alert':'sad',z);if(o.a&&o.ax!==0)sa(o.ax||3,z+.1);if(o.d)sd(o.ax||3,z+.1);
   this.gone=Object.keys(live).filter(n=>!(off[n]>=live[n])).concat(o.nf?[]:['f'],o.a?['a']:[],o.d?['d']:[]).filter(n=>!/^p\d$/.test(n))}}};
sh={};
/* 여러 장면에서 쓰는 그림 */
const cloud2=(x,y,s,f)=>H.cloud(x,y,s||1,f||'#fff','#c5ddec');
const girl=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">`+pa('M-34 -60Q-40 -112 0 -114Q40 -112 34 -60Q40 -34 28 -30H-28Q-40 -34 -34 -60Z','#5a3a2a','#3a2418',4)+pa('M-14 -34L-34 0H34L14 -34Z',c||'#ff8fae','#a84a70',4)+ci(0,-66,27,'#f7d0aa','#c99a6a',4)+pa('M-27 -72Q-10 -78 0 -94Q12 -78 27 -72Q24 -100 0 -100Q-24 -100 -27 -72Z','#5a3a2a')+ci(-10,-64,3.5,'#222')+ci(10,-64,3.5,'#222')+ln('M-7 -52Q0 -46 7 -52','#c04a4a',3)+'</g>';
const kid=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">`+pa('M-16 -36L-28 0H28L16 -36Z',c||'#7cc8ff','#2f78b8',4)+ci(0,-64,28,'#f7d0aa','#c99a6a',4)+pa('M-27 -70Q-20 -98 0 -98Q22 -98 27 -70Q8 -84 -27 -70Z','#3a2a20')+ci(-10,-62,3.5,'#222')+ci(10,-62,3.5,'#222')+ln('M-7 -50Q0 -44 7 -50','#c04a4a',3)+'</g>';
const cow=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+ln('M-28 -20V0M-12 -18V0M18 -18V0M32 -20V0','#555',12)+ln('M-28 -20V-2M-12 -18V-2M18 -18V-2M32 -20V-2','#fff',6)+el(2,-40,44,26,'#fff','#555',4)+pa('M-6 -62Q14 -70 20 -50Q6 -40 -6 -62ZM22 -28Q38 -40 40 -24Q30 -18 22 -28Z','#555')+ln('M-62 -84Q-70 -96 -60 -102M-38 -84Q-30 -96 -40 -102','#b8a878',6)+el(-50,-66,22,24,'#fff','#555',4)+el(-50,-52,16,11,'#ffb6c8','#555',3)+ci(-58,-70,3.2,'#222')+ci(-42,-70,3.2,'#222')+ci(-55,-52,2.2,'#555')+ci(-45,-52,2.2,'#555')+ln('M46 -48Q60 -40 54 -20','#555',5)+'</g>';
const sheep=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+ln('M-18 -16V0M18 -16V0','#555',8)+[[-28,-36],[-14,-52],[8,-54],[28,-42],[28,-24],[8,-18],[-16,-18]].map(q=>ci(q[0],q[1],17,'#fff','#999',4)).join('')+el(2,-36,28,20,'#fff','#fff',1)+el(-42,-46,15,19,'#f3dcc4','#777',4)+ci(-47,-48,2.8,'#222')+ci(-38,-48,2.8,'#222')+ln('M-52 -62q-14 -4 -10 10M-34 -64q12 -8 14 6','#b8963a',6)+'</g>';
const pig=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+ln('M-24 -16V0M-8 -14V0M16 -14V0M30 -16V0','#d6708e',11)+el(4,-36,42,28,'#ffb6c8','#d6708e',4)+pa('M-56 -62l-4 -16l16 6zM-30 -66l8 -14l8 14z','#ffb6c8','#d6708e',4)+ci(-40,-46,23,'#ffb6c8','#d6708e',4)+el(-48,-42,10,8,'#ff8fae','#d6708e',3)+ci(-50,-54,3,'#222')+ci(-34,-54,3,'#222')+ci(-51,-42,1.8,'#a04060')+ci(-45,-42,1.8,'#a04060')+ln('M46 -40q12 -8 8 4q-6 6 2 8','#d6708e',4)+'</g>';
const flw=(x,y,r,c)=>[0,1,2,3,4].map(i=>ci(+(x+Math.cos(i*1.257-.3)*r).toFixed(1),+(y+Math.sin(i*1.257-.3)*r).toFixed(1),r*.78,c,'#a84a70',2)).join('')+ci(x,y,r*.62,'#fff6c8','#a87400',2);
const bldg=(x,y,w,h,c)=>bo(x,y,w,h,c||'#cfd8e6','#5d6976',4)+[0,1,2].map(r=>[0,1].map(k=>bo(x+w*.16+k*w*.4,y+h*.12+r*h*.27,w*.27,h*.15,'#ffe680','#5d6976',2)).join('')).join('');
const paper=(x,y,w,h,t,c)=>bo(x,y,w,h,'#fff','#8d8d8d',3)+(t?word(x+w/2,y+26,t,c||'#d9302c',18):'')+[0,1,2,3].filter(i=>(t?40:18)+i*16<h-8).map(i=>ln(`M${x+12} ${y+(t?42:18)+i*16}h${w-24-(i%2)*14}`,'#c4c4c4',4)).join('');
const swd=(x,y,s,r)=>H.sword(x,y,s,r),knf=(x,y,s,r)=>H.knife(x,y,s,r);
const mtn=(x,y,w,h)=>pa(`M${x-w/2} ${y}L${x-w*.12} ${y-h*.86}Q${x} ${y-h*1.08} ${x+w*.12} ${y-h*.86}L${x+w/2} ${y}Z`,'#7fb56a','#4f7f45',5)+pa(`M${x-w*.2} ${y-h*.68}L${x-w*.12} ${y-h*.86}Q${x} ${y-h*1.08} ${x+w*.12} ${y-h*.86}L${x+w*.2} ${y-h*.68}L${x+w*.09} ${y-h*.6}L${x} ${y-h*.7}L${x-w*.09} ${y-h*.6}Z`,'#fff','#4f7f45',4);
const hill=()=>pa('M60 262Q76 130 124 124Q170 130 186 262Z','#8fbf7a','#4f7f45',5);
const ppl=(x,y,s,c,o)=>`<g transform="translate(${x} ${y}) scale(${s})">`+pa('M-18 -38L-26 0H26L18 -38Z',c||'#8d9bd6','#4d5a94',4)+ci(0,-62,25,'#f7d0aa','#c99a6a',4)+pa('M-25 -66Q-22 -92 0 -92Q22 -92 25 -66Q0 -78 -25 -66Z',(o||{}).h||'#3a2a20')+ci(-9,-60,3.3,'#222')+ci(9,-60,3.3,'#222')+ln((o||{}).m||'M-6 -49Q0 -44 6 -49','#c04a4a',3)+((o||{}).x||'')+'</g>';

/* N1 Part 18 (杉釈妥威豪熊滞微隆症) — 2026-12-22 */
Object.assign(window.KTAKE,{
杉:Q({b:'gr',p:['wood','leaf'],
 m:()=>G('tr',ln('M140 262V60','#8a5a2c',14)+[0,1,2,3].map(i=>pa(`M140 ${44+i*38}L${108-i*9} ${100+i*42}H${172+i*9}Z`,'#4f9a55','#2f6f3a',4)).join(''),'50% 100%'),
 f:()=>G('lf',[[250,90],[262,130],[250,170]].map(q=>pa(`M${q[0]+34} ${q[1]-20}Q${q[0]} ${q[1]-22} ${q[0]-34} ${q[1]+22}Q${q[0]+20} ${q[1]+18} ${q[0]+34} ${q[1]-20}Z`,'#8ccb6c','#3f8a3a',4)).join('')),
 c:[.1,'곧게 뻗은 [나무(木)] 한 그루',2,'그 옆에 {잎(彡)}이 삐죽',3.7,'하나, 둘, 셋, 나란히 가지런해요',5.3,'이런 나무가 {삼나무}예요'],q:[['f',2.4,'앗, 따가워!']],e:'키가 참 크다!',
 r:()=>{pop('tr',.3);turn('tr',0,1,1.1);pop('lf',2.1);sf(1,2.1);turn('lf',1,3.4,1.5);wob('p1',5.4,4)}}),
釈:Q({b:'bl',p:['brown','wood'],a:'C1',at:.6,
 f:()=>G('kn',ln('M100 110Q170 60 170 130T110 170Q80 200 160 200T180 110','#d9302c',7)+ln('M88 150Q150 130 190 170','#d9302c',7))+G('ru',bo(196,130,110,26,'#ffe39a','#a87400')+[0,1,2,3,4,5,6,7].map(i=>ln(`M${206+i*13} 130v${i%2?8:13}`,'#a87400',3)).join('')),
 c:[.1,'뒤죽박죽 얽힌 어려운 문제',1.7,'무엇이 다른지 [분별하고(釆)]',3.4,'{자(尺)}로 재듯 꼼꼼히 따져서',5.2,'술술 {풀어} 설명해요'],q:[['a',.9,'하나도 모르겠어','#2f78b8']],e:'이렇게 푸는 거야!',
 r:()=>{pop('kn',.3);wob('kn',.9,6);turn('kn',0,1.9,1.4);sf(1,3.2);pop('ru',3.3);mv('ru',[[0,0],[-30,0],[10,0],[0,0]],3.5,.7);turn('ru',1,4.1,1.1)}}),
妥:Q({b:'pk',p:['skin','pink'],
 f:()=>G('gi',girl(200,262,1.15))+G('an',ln('M150 128l-12 -12M144 142h-16M252 128l12 -12M258 142h16','#d9302c',5)),
 c:[.1,'잔뜩 토라진 [여자(女)]아이를',1.9,'{손(爫)}으로 토닥토닥',3.8,'다정하게 다독였더니',5.2,'서로 {온당하게} 타협했어요'],q:[['f',2.2,'마음 풀어~']],e:'반씩 나누자!',
 r:()=>{pop('gi',.2);pop('an',.7);sh.shake('gi',.8,.8);s('alert',.7);sf(1,2);grow(0,1.9,1);mv('p0',[[0,-20],[0,14],[0,0],[0,14],[0,0]],2.7,1);hide('an',3);turn('gi',1,3.9,1.2)}}),
威:Q({b:'re',p:['iron','red'],a:'C1',at:.5,
 f:()=>G('gi',girl(176,262,1,'#ee5a4c'))+G('ax',ln('M250 240V80','#8a5a2c',11)+pa('M244 78Q200 70 196 120Q220 116 244 126Z','#c9d3de','#5d6976',5)),
 c:[.1,'[여자(女)] 어른이 나섰어요',1.9,'번쩍이는 {도끼(戌)}를 척 들고',3.8,'한마디 하니 모두 조용!',5.2,'{위엄}이 넘쳐요'],q:[['@176,120',2.6,'조용히 하세요!','#a8322a']],e:'네, 알겠습니다!',x:2,
 r:()=>{pop('gi',.2);turn('gi',1,1.2,1);sh.drop('ax',1.9);sf(2,2.6);sa(4,2.7);s('alert',2.6);turn('ax',0,3.6,1.4)},ax:4}),
豪:Q({b:'gr',p:['wood','brown'],
 f:()=>G('pg',pig(200,262,1.35))+G('hr',[0,1,2,3,4,5,6].map(i=>ln(`M${172+i*12} ${188-(i%2)*4}l${(i-3)*3} -38`,'#5e3a1c',7)).join('')),
 c:[.1,'산에서 [멧돼지(豕)]가 쿵쿵!',1.8,'털을 {높이(高)} 곤두세우고',3.7,'겁도 없이 씩씩하게',5.2,'참 {호쾌한 호걸}이에요'],q:[['@200,70',2.2,'꾸에에엑!','#7a4f28']],e:'멋지다, 형님!',
 r:()=>{sh.side('pg',-260,.1,1.4);s('thud',.6);s('thud',1.1);pop('hr',1.9);sf(2,2);turn('hr',0,3,1.2);turn('pg',1,3.8,1.2);sh.shake('p1',5.4)}}),
熊:Q({b:'gr',p:['brown','brown'],
 f:()=>G('br',ci(166,62,17,'#b07a48','#5e3a1c')+ci(234,62,17,'#b07a48','#5e3a1c')+el(200,190,58,58,'#b07a48','#5e3a1c')+el(200,204,34,34,'#e8c594','#5e3a1c',1)+ci(200,102,50,'#b07a48','#5e3a1c')+el(200,118,22,16,'#e8c594','#5e3a1c',3)+ci(182,92,5,'#222')+ci(218,92,5,'#222')+el(200,110,7,5,'#222'))+G('ft',[130,176,224,270].map(x=>el(x,252,15,12,'#b07a48','#5e3a1c')+[-7,0,7].map(k=>ln(`M${x+k} 258v5`,'#5e3a1c',3)).join('')).join(''))+G('fi',H.fish(312,150,.8)),
 c:[.1,'힘도 세고 물고기도 잘 잡는',1.8,'[능력(能)] 좋은 녀석이',3.5,'{네 발(灬)}로 어슬렁어슬렁',5.2,'바로 {곰}이에요'],q:[['f',1.2,'우아, 잘 잡는다']],e:'곰이다, 곰!',x:2,
 r:()=>{pop('br',.2);fly('fi',[[0,110],[0,-40],[0,0]],.7,.7);s('splash',.7);hide('fi',1.9);turn('br',0,2,1.4);pop('ft',3.4);[3.5,3.9,4.3].forEach(t=>s('thud',t));mv('ft',[[0,0],[-6,-4],[6,0],[-6,-4],[0,0]],3.5,.9);turn('ft',1,4.4,.8)}}),
滞:Q({b:'wa',p:['water','red'],
 f:()=>G('bn','<path d="M150 90H306V120H150ZM150 90" fill="#ee5a4c" stroke="#8f1d1a" stroke-width="5"/>'+[170,210,250,286].map(x=>pa(`M${x-9} 120h18v96l-9 -12l-9 12z`,'#ee5a4c','#8f1d1a',4)).join(''))+G('wv',ln('M20 180q14 -12 28 0t28 0t28 0M20 206q14 -12 28 0t28 0t28 0','#2f78b8',6)),
 c:[.1,'졸졸 흐르던 [물(氵)]이',1.9,'커다란 {띠(帯)}에 턱 걸려서',3.9,'더 나아가지 못하고',5.2,'꽉 {막혀요}'],q:[['f',2.6,'어, 왜 안 흐르지?']],e:'꽉 막혔네…',x:5,
 r:()=>{pop('wv',.2);mv('wv',[[-40,0],[0,0],[20,0]],.3,1.3);s('splash',.4);turn('wv',0,1.2,1);sh.drop('bn',1.9);sf(1,2.6);turn('bn',1,3.2,1.6);mv('p0',[[0,0],[12,0],[0,0],[12,0],[0,0]],5,1.1)}}),
微:Q({b:'gr',p:['ink','leaf','red'],o:'GLS',
 m:()=>G('mt',mtn(180,250,110,150),'50% 100%'),
 f:()=>G('at',[[320,244],[334,248],[306,248]].map(q=>ci(q[0],q[1],4,'#333')+ci(q[0]+6,q[1]-1,3,'#333')+ln(`M${q[0]-2} ${q[1]+3}l-3 4M${q[0]+3} ${q[1]+3}l3 4`,'#333',2)).join('')),
 c:[.1,'[산(山)]길을',1.5,'{걸어가며(彳)}',2.9,'톡톡 [두드려(攵)] 살펴보니',4.5,'개미까지 보여요!',5.6,'아주 {작은} 것도 놓치지 않아요'],q:[['f',4.3,'앗, 뭐가 있다']],e:'요렇게 작아!',z:5.7,
 r:()=>{pop('mt',.2);turn('mt',1,.9,1);grow(0,1.6,1.1);s('hop',1.7);s('hop',2.1);grow(2,3,1.1);s('tick',3.2);sf(1,3);pop('at',4.2);mv('at',[[0,0],[-6,0],[6,0],[0,0]],4.6,1)}}),
隆:Q({b:'gr',p:['leaf','brown','leaf'],
 m:()=>G('hl',pa('M60 262Q76 130 124 124Q170 130 186 262Z','#8fbf7a','#4f7f45',5),'50% 100%'),
 f:()=>G('sp',H.sprout(236,262,2.4),'50% 100%'),
 c:[.1,'나지막한 [언덕(阝)]에서',1.7,'새싹이 {쑥 솟아나더니(生)}',3.4,'[발(夂)]돋움하듯 자꾸자꾸',5.1,'{높이} 솟았어요'],q:[['f',2.2,'어, 자란다!']],e:'끝이 안 보여!',x:2,
 r:()=>{pop('hl',.2);turn('hl',0,.9,1);pop('sp',1.8);sf(2,2.1);turn('sp',2,2.7,1.2);grow(1,3.6,1);['p1','p2'].forEach(n=>mv(n,[[0,30],[0,-8],[0,0]],3.9,.9))}}),
症:Q({b:'pk',p:['violet','red'],a:'CW',ao:'STETH',at:2.9,w:0,
 f:()=>G('bd',H.bed(212,262,1.1),'50% 100%')+G('sp2',[[322,232],[338,256],[368,246],[352,228],[376,262]].map(q=>ci(q[0],q[1],4.5,'#ee5a4c')).join('')),
 c:[.1,'콜록콜록, [병(疒)]이 났어요',1.9,'얼굴에 붉은 점이',3.4,'{바로(正)} 드러나니',5.1,'이게 바로 {증세}예요'],q:[['f',.6,'으슬으슬해…']],e:'점이 났군요!',ew:'a',x:4,ax:1,
 r:()=>{sf(4,.1);pop('bd',.2);turn('bd',0,1,1.3);pop('sp2',2);s('alert',2.1);sf(5,2);grow(1,3.4,1.3)}})
});

/* N1 Part 19 (暫肝喚妙索襲懇柄驚麻) — 2026-12-22 */
Object.assign(window.KTAKE,{
暫:Q({b:'or',p:['iron','red'],
 f:()=>G('sn',H.sun(200,212,34))+G('kn',knf(240,120,1.4,-50)),
 c:[.1,'기나긴 하루 [해(日)]를',1.7,'칼로 싹둑 {베어(斬)}',3.6,'한 조각만 남기면',5.2,'아주 {잠깐}이에요'],q:[['f',2.2,'싹둑!']],e:'잠깐만 쉴게~',
 r:()=>{pop('sn',.2);pop('kn',1.6);mv('kn',[[0,0],[20,-30,-20],[-40,50,20],[0,0,0]],1.9,.7);s('thud',2.3);sf(1,1.8);sh.shake('sn',2.3,.5);turn('kn',0,2.8,1.5);turn('sn',1,3.8,1)}}),
肝:Q({b:'re',p:['skin','iron'],
 f:()=>G('lv',pa('M94 150Q110 112 160 122Q190 130 176 156Q150 200 112 196Q86 186 94 150Z','#c0564a','#7a2a22',5)+ci(118,150,4,'#222')+ci(142,148,4,'#222')+ln('M122 164q8 8 16 0','#222',3))+G('sd',pa('M212 84Q248 90 252 70Q256 90 292 84V160Q286 206 252 226Q218 206 212 160Z','#c9d3de','#5d6976',6)+ln('M252 90V206M222 140H282','#5d6976',5)),
 c:[.1,'우리 [몸(月)]에 나쁜 독이 오면',2,'{방패(干)}처럼 척 막아 주는',4,'씩씩한 녀석이 있어요',5.2,'바로 {간}이에요'],q:[['@134,104',2.4,'내가 지킬게!','#a8322a']],e:'고마워, 간아!',
 r:()=>{pop('lv',.3);sh.puls('lv',.8);sh.drop('sd',2);turn('lv',0,3.4,1);turn('sd',1,4,1)}}),
喚:Q({b:'or',p:['red','gold'],a:'C1',at:4,l:1,
 f:()=>G('mo',el(118,140,34,30,'#c0392b','#8f1d1a',5)+pa('M96 152Q118 172 140 152Q134 168 118 168Q102 168 96 152Z','#ff8fae'))+G('wv',ln('M170 110q14 28 0 56M194 96q22 42 0 84M220 82q30 56 0 112','#e0a400',6)),
 c:[.1,'[입(口)]을 크게 벌리고',1.8,'“야호—!” 소리가 퍼져요',3.5,'멀리 있는 친구까지 들리게',5.2,'힘껏 {불러요}'],q:[['f',1.9,'친구야—!']],e:'왜 불렀어?',ew:'a',
 r:()=>{pop('mo',.3);sh.puls('mo',.8,.9,.2);turn('mo',0,1.6,.8);sf(2,1.8);pop('wv',2);sh.puls('wv',2.3,.9,.12);turn('wv',1,3.3,1.6)}}),
妙:Q({b:'vi',p:['pink','gold'],
 f:()=>G('gi',girl(128,250,1.1,'#c3a2f5'))+G('sp',shine(H,[[230,80,16],[270,130,20],[220,170,14],[290,190,12]])+H.star(250,110,12)),
 c:[.1,'[여자(女)]아이가 마술을 부려요',1.9,'반짝! {젊은(少)} 기운이 피어나',3.8,'어떻게 한 걸까?',5.2,'참 {묘하고} 신기해요'],q:[['f',2.4,'어떻게 했지?']],e:'정말 묘하네!',x:2,
 r:()=>{pop('gi',.2);turn('gi',0,1.2,1);pop('sp',2);s('ding',2);wob('sp',2.4,10);sf(2,2.3);turn('sp',1,3.4,1.4)}}),
索:Q({b:'be',p:['wood','ink','red'],
 f:()=>G('cl',pa('M96 200Q100 116 190 108Q286 114 288 200Z','#7cc8ff','#2f78b8',5)+ln('M120 170q70 -20 146 0','#fff',4))+G('en',ln('M262 200q20 10 14 26t14 20','#d9302c',6)),
 c:[.1,'어딘가 숨은 실 끝을 찾아요',1.6,'[열(十)] 번을 살펴도 없더니',3.1,'{덮개(冖)}를 들춰 보니',4.4,'[실(糸)] 끝이 쏙!',5.6,'드디어 {찾았어요}'],q:[['f',.8,'어디 갔지?']],e:'찾았다, 요 녀석!',z:5.6,
 r:()=>{pop('cl',.3);sf(1,1);grow(0,1.7,.8);turn('cl',1,3.1,.8);pop('en',4);s('ding',4.2);turn('en',2,4.4,1.2)}}),
襲:Q({b:'gy',p:['leaf','red'],
 f:()=>G('dr',ln('M110 150Q150 80 200 120T290 90','#3f8a3a',34)+ln('M110 150Q150 80 200 120T290 90','#8ccb6c',24)+ci(296,84,25,'#8ccb6c','#3f8a3a',5)+ln('M286 62l-6 -20M302 60l6 -20','#a87400',6)+ci(290,80,4,'#222')+ci(304,80,4,'#222')+ln('M288 96q8 6 16 0','#222',3))+G('cp',pa('M130 170H270L290 262H110Z','#ee5a4c','#8f1d1a',5)+ln('M200 172v88','#8f1d1a',3)),
 c:[.1,'무시무시한 [용(竜)]이',1.9,'빨간 {옷(衣)}을 펄럭펄럭 두르고',3.8,'하늘에서 휙 내려와',5.2,'와락 {덮쳐요}!'],q:[['f',4,'살려 줘!']],e:'으아악!',x:2,
 r:()=>{fly('dr',[[-300,-60],[-140,20],[0,0]],.2,1.2);sf(2,.8);turn('dr',0,1.6,1.6);pop('cp',2);wob('cp',2.4,5);turn('cp',1,3.3,1.2);['p0','p1'].forEach(n=>mv(n,[[0,0],[-20,-24],[10,6],[0,0]],5,.6));s('thud',5.4)}}),
懇:Q({b:'pk',p:['brown','pink'],a:'CR',at:.1,
 f:()=>G('bx',bo(160,110,80,60,'#ffd34d','#a87400')+ln('M200 110v60M160 136h80','#d9302c',6))+G('ht',H.heart(200,218,1.8)),
 c:[.1,'부탁이 아주 [간절해서(貇)]',2,'밤새 만든 선물에',3.6,'{마음(心)}까지 꾹꾹 눌러 담아',5.2,'{정성}을 다해요'],q:[['f',.9,'꼭 받아 주세요']],e:'정성에 감동했어!',ew:'a',
 r:()=>{pop('bx',.8);mv('f',[[0,0,0],[0,2,-20],[0,2,-20],[0,0,0]],1.2,1);turn('bx',0,2.2,1.6);pop('ht',3.5);sh.puls('ht',3.9,.6);turn('ht',1,4.4,.9)}}),
柄:Q({b:'be',p:['wood','iron'],
 f:()=>G('st',ln('M132 60V250','#5e3a1c',18)+ln('M132 60V250','#c98b4f',11))+G('pn',ci(244,130,46,'#6b6b6b','#333',5)+ci(244,130,34,'#8a8a8a','#6b6b6b',3)),
 c:[.1,'냄비를 들자니 앗 뜨거워!',1.8,'[나무(木)]를 곱게 깎아',3.4,'{남쪽(丙)}으로 쑥 끼우면',5.2,'손에 쥐는 {자루}가 돼요'],q:[['f',.6,'앗, 뜨거워!','#a8322a']],e:'이제 안 뜨겁다!',
 r:()=>{pop('pn',.2);s('alert',.7);sf(2,.6);pop('st',1.8);sf(1,1.9);turn('st',0,2.6,1);mv('p0',[[0,0],[10,0],[0,0]],3.6,.5);s('thud',3.8);turn('pn',1,3.9,1.2)}}),
驚:Q({b:'ye',p:['violet','brown'],
 f:()=>G('hs',horse(206,262,1.1))+G('bm',boom(200,90,56,'#ffd34d')+word(200,102,'펑!','#d9302c',30)),
 c:[.1,'얌전히 서 있던 [말(馬)] 옆에서',1.7,'갑자기 펑!',3,'{깜짝(敬)}이야! 펄쩍 뛰어올라',5.2,'깜짝 {놀랐어요}'],q:[['f',2,'엄마야!','#a8322a']],e:'간 떨어질 뻔했네',x:2,
 r:()=>{pop('hs',.2);pop('bm',1.7);s('thud',1.7);s('alert',1.9);sf(2,1.8);mv('hs',[[0,0,0],[0,-26,-10],[0,0,0],[0,-20,8],[0,0,0]],1.9,1);turn('bm',0,2.8,1.4);turn('hs',1,3.7,1.4);sh.shake('p1',5.3)}}),
麻:Q({b:'ye',p:['wood','leaf'],
 m:()=>G('ho',pa('M90 70L200 34L300 70V84H90Z','#d98a4a','#7a4210',5)+ln('M100 84V262','#8a5a2c',12),'50% 100%'),
 f:()=>G('hm',[150,180,210,240,270].map(x=>ln(`M${x} 110V240`,'#7a8a3a',5)+[0,1,2].map(i=>pa(`M${x} ${130+i*34}q-14 4 -16 18q14 0 16 -18q14 4 16 18q-14 0 -16 -18z`,'#a9bd5a','#5d6b2c',2.5)).join('')).join('')+ln('M136 108H284','#8a5a2c',6)),
 c:[.1,'[집(广)] 처마 아래에',1.8,'{삼 줄기(林)}를 주렁주렁 걸어',3.8,'바짝 말리면',5.2,'옷감이 되는 {삼}이에요'],q:[['f',2.3,'햇볕에 잘 말라라']],e:'바삭바삭하다!',
 r:()=>{pop('ho',.2);turn('ho',0,1,1);pop('hm',1.9);sf(1,2);wob('hm',2.5,4);turn('hm',1,3.4,1.6)}})
});

/* N1 Part 20 (剤瀬趣陥斎貫仙慰旬兼) — 2026-12-22 */
Object.assign(window.KTAKE,{
剤:Q({b:'gr',p:['leaf','iron'],o:'STETH',
 f:()=>G('hb',[0,1,2,3,4].map(i=>pa(`M${106+i*28} 210Q${92+i*28} 150 ${106+i*28} 96Q${120+i*28} 150 ${106+i*28} 210Z`,'#8ccb6c','#3f8a3a',4)).join(''))+G('kn',knf(250,120,1.1,60))+G('pl',[[322,150],[340,164],[356,148]].map((q,i)=>`<g transform="rotate(${i*40-30} ${q[0]} ${q[1]})">`+bo(q[0]-12,q[1]-6,24,12,i%2?'#ffd34d':'#ee5a4c','#8f1d1a',6)+'</g>').join('')),
 c:[.1,'몸에 좋은 약초를',1.6,'[가지런히(斉)] 놓고',3.3,'{칼(刂)}로 송송 썰어',5.1,'{약을 지어요}'],q:[['f',3.4,'송송송송!']],e:'약 나왔습니다~',
 r:()=>{pop('hb',.2);turn('hb',0,1.6,1.4);pop('kn',3.1);sf(1,3.1);mv('kn',[[0,0],[0,18],[0,0],[0,18],[0,0]],3.4,.8);[3.5,3.9].forEach(t=>s('thud',t));turn('kn',1,4.3,.8);pop('pl',5.1)}}),
瀬:Q({b:'wa',p:['water','stone'],
 f:()=>G('st',[[170,220],[220,196],[270,220]].map(q=>H.stone(q[0],q[1],.9)).join(''))+G('wv',ln('M100 236q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0','#2f78b8',5)),
 c:[.1,'졸졸, [물(氵)]이 얕게 흘러요',1.9,'돌 하나에 발을 {의지하고(頼)}',3.8,'폴짝, 또 폴짝!',5.2,'얕고 빠른 {여울}이에요'],q:[['f',2.2,'돌만 믿고 간다!']],e:'무사히 건넜다!',w:0,
 r:()=>{mv('f',[[-300,0],[-300,0]],0,.05);pop('wv',.2);grow(0,.6,1);s('splash',.4);pop('st',1.6);mv('f',[[-300,0],[-180,-90],[-130,-100],[-70,-110],[0,0]],2.2,2,'linear');[2.3,2.9,3.5].forEach(t=>s('hop',t));turn('st',1,3.7,1.7);hide('wv',4.6)}}),
趣:Q({b:'or',p:['red','skin'],
 f:()=>G('gt',pa('M250 196Q214 196 218 232Q250 262 282 232Q286 196 250 196Z','#ffab66','#b3581a',5)+ln('M250 196V96M240 90h20v16h-20z','#8a5a2c',9)+ci(250,226,10,'#5e3a1c')+ln('M246 110V236M254 110V236','#fff',2)),
 c:[.1,'마음에 쏙 드는 걸 발견!',1.8,'[달려가서(走)]',3.4,'얼른 손에 {취하고(取)} 싶은 것',5.2,'그게 바로 {취미}예요'],q:[['f',.7,'저거 멋지다!']],e:'딩가딩가~',
 r:()=>{pop('gt',.2);s('ding',.3);sf(2,.6);grow(0,1.7,1.4);mv('f',[[0,0],[-20,-12],[-34,0],[-46,-12],[-30,0]],1.9,.9);sf(1,3);turn('gt',1,3.4,1.4);mv('f',[[-30,0],[0,0]],4,.5);wob('p1',5.4,4)}}),
陥:Q({b:'gr',p:['leaf','brown'],
 m:()=>G('hl',pa('M60 262Q76 130 124 124Q170 130 186 262Z','#8fbf7a','#4f7f45',5),'50% 100%'),
 f:()=>G('ho',pa('M176 150H290L276 250H190Z','#8a6a4a','#5e3a1c',5)+el(233,150,57,15,'#3a2a1c','#5e3a1c',5)),
 c:[.1,'[언덕(阝)]을 신나게 내려오는데',2,'그 아래에 {함정(臽)}이!',3.8,'발을 헛디뎌서',5.1,'쑥! {빠졌어요}'],q:[['f',2.3,'어, 저게 뭐지?']],e:'누가 파 놨어!',x:5,w:0,
 r:()=>{pop('hl',.1);mv('f',[[-240,-100],[-200,-90],[-150,-20],[-60,0],[0,0]],.3,1.4);s('hop',.5);s('hop',1);turn('hl',0,1.2,1);pop('ho',2);turn('ho',1,3,1.5);mv('f',[[0,0],[0,-24,20],[0,16,0]],4.8,.6);s('thud',5.1)}}),
斎:Q({b:'be',p:['brown','violet'],o:'GLS',
 f:()=>G('bk',H.book(200,120,1.7))+G('cd',bo(192,206,16,44,'#fff','#b8a878')+H.flame(200,204,.35)),
 c:[.1,'방에 조용히 앉아',1.6,'[글(文)]을 읽어요',3.4,'몸가짐을 {보이듯(示)} 바르게',5.2,'마음을 {정갈히} 해요'],q:[['f',1.9,'하늘 천, 땅 지…']],e:'마음이 맑아졌다',x:0,
 r:()=>{pop('bk',.3);turn('bk',0,1.7,1.2);pop('cd',3);mv('f',[[0,0],[0,-5],[0,0]],3.4,.6);turn('cd',1,3.9,1.2);s('ding',5.3)}}),
貫:Q({b:'ye',p:['red','gold'],
 f:()=>G('cn',[126,176,226,276].map(x=>ci(x,170,24,'#ffd34d','#a87400',5)+bo(x-7,163,14,14,'#fff6dd','#a87400',1)).join(''))+G('rp',ln('M80 170H322','#d9302c',7)),
 c:[.1,'구멍 뚫린 [돈(貝)]이 잔뜩!',1.8,'긴 끈으로 {꿰뚫어(毌)}',3.7,'줄줄이 엮으면',5.2,'하나로 {꿰어져요}'],q:[['f',.7,'잃어버리겠어']],e:'이제 안 흩어져!',
 r:()=>{pop('cn',.2);fly('rp',[[-260,0],[0,0]],1.8,.8);sf(1,1.8);s('ding',2.5);mv('cn',[[0,0],[0,-8],[0,0]],2.6,.4);turn('rp',0,3,1);turn('cn',1,3.7,1.3)}}),
仙:Q({b:'sky',p:['ink','leaf'],a:'CW',ao:'MUST',aw:0,
 m:()=>G('mt',mtn(238,262,150,170),'50% 100%'),
 f:()=>G('cl',cloud2(48,266,.9)),
 c:[.1,'구름 걸린 깊은 [산(山)]에',2,'구름을 탄 {사람(亻)}이 살아요',3.8,'이슬만 먹고 천 년을 산다는',5.2,'{신선}이에요'],q:[['a',3.8,'허허, 어서 오게']],e:'진짜 신선이다!',x:2,
 r:()=>{mv('a',[[-140,-60],[-140,-60]],0,.05);pop('mt',.2);turn('mt',1,1.1,1);fly('cl',[[-140,-60],[-60,-90],[0,-20],[0,-10]],2,1.4);mv('a',[[-140,-60],[-60,-90],[0,-20],[0,-10]],2,1.4);grow(0,2.6,1)}}),
慰:Q({b:'pk',p:['iron','pink'],a:'C1',
 f:()=>G('ht',pa('M200 256Q120 206 146 176Q172 158 200 186Q228 158 254 176Q280 206 200 256Z','#ffb0cb','#c04a78',5)+ln('M170 190l10 14l-8 12M212 200l-8 14l10 12M230 190l6 16','#c04a78',4))+G('ir',pa('M140 150H250Q246 96 196 96H160V112H190Q214 114 220 126H152Z','#7cc8ff','#2f78b8',5)),
 c:[.1,'속상해서 구겨진 [마음(心)]',1.8,'{다리미(尉)}로 주름을 펴듯',3.7,'살살 어루만져',5.2,'따뜻하게 {위로해요}'],q:[['a',.5,'훌쩍…','#2f78b8']],e:'이제 괜찮지?',
 r:()=>{sa(5,.8);pop('ht',.3);pop('ir',1.8);mv('ir',[[0,30],[-30,34],[30,34],[0,0]],2,1.1);s('wind',2.1);sf(1,2);turn('ir',0,3.1,1.3);turn('ht',1,3.9,1)}}),
旬:Q({b:'ye',p:['ink','red'],
 f:()=>G('sn',H.sun(178,186,26))+G('cl2',paper(308,60,72,80,'')+word(344,116,'10','#d9302c',36)),
 c:[.1,'[해(日)]가 하루, 이틀…',1.8,'한 바퀴 빙 {감싸 돌아(勹)}',3.8,'열 번을 세면',5.2,'{열흘}이에요'],q:[['f',.9,'여덟, 아홉, 열!']],e:'벌써 열흘!',
 r:()=>{pop('sn',.2);mv('sn',[[0,0],[50,-70],[-50,-90],[-60,0],[0,0]],.7,1.4);grow(0,2,1.4);turn('sn',1,3.3,1);pop('cl2',4);hide('cl2',6.4)}}),
兼:Q({b:'fi',p:['gold'],
 m:()=>G('g1',H.grain(166,262,1.8),'50% 100%')+G('g2',H.grain(222,262,1.8),'50% 100%'),
 f:()=>G('hd',H.hand(204,206,1.7,0)),
 c:[.1,'잘 익은 벼가 두 포기',1.9,'한 [손]에 {두 포기를 함께} 쥐고',3.9,'이것도 하고 저것도 하니',5.2,'둘을 {겸해요}'],q:[['f',2.3,'한 번에 둘 다!']],e:'일석이조!',
 r:()=>{pop('g1',.2);pop('g2',.6);pop('hd',1.9);sf(1,1.9);['g1','g2'].forEach((n,i)=>mv(n,[[0,0],[i?-10:12,0]],2.2,.5));s('thud',2.6);hide('g1',3.7);hide('g2',3.7);turn('hd',0,3.6,1.8)}})
});

/* N1 Part 21 (旨即柳偽覇詳抵脅茂犠) — 2026-12-22 */
Object.assign(window.KTAKE,{
旨:Q({b:'or',p:['iron','red'],
 f:()=>G('sp',el(150,110,26,19,'#c9d3de','#5d6976',5)+ln('M176 104L270 80','#5d6976',10))+G('su',pa('M130 206H262Q256 262 196 262Q136 262 130 206Z','#fff','#b3581a',5)+el(196,206,66,15,'#ffab66','#b3581a',5)+ln('M170 186q8 -10 0 -20M200 184q8 -10 0 -20M228 186q8 -10 0 -20','#ccc',4)),
 c:[.1,'따끈한 국을',1.7,'[숟가락(匕)]으로 떠먹으니',3.5,'{해(日)}처럼 환한 맛!',5.2,'정말 {맛있어요}'],q:[['f',2.2,'후루룩!']],e:'으음, 맛있다!',
 r:()=>{pop('su',.2);pop('sp',1.6);mv('sp',[[0,0],[30,80],[60,20],[0,0]],1.8,1);sf(1,1.7);s('tick',2.4);turn('sp',0,2.9,.9);sf(2,2.9);turn('su',1,3.7,1.2)}}),
即:Q({b:'or',p:['orange','ink'],w:0,
 f:()=>G('bw',pa('M92 170H192Q186 226 142 228Q98 226 92 170Z','#ffab66','#b3581a',5)+pa('M98 170Q104 126 142 124Q180 126 186 170Z','#fff','#b8a878',4)),
 c:[.1,'김이 나는 [밥그릇(艮)]이 나오자',1.8,'후다닥! {앉자마자(卩)}',3.6,'기다릴 것도 없이',5.2,'{곧}바로 먹어요'],q:[['f',2.1,'밥이다, 밥!']],e:'잘 먹겠습니다!',
 r:()=>{mv('f',[[90,0],[90,0]],0,.05);pop('bw',.2);turn('bw',0,1,1.1);mv('f',[[90,0],[30,-16],[0,0]],1.8,.35);s('wind',1.8);s('thud',2.1);sf(2,2);grow(1,2.8,1.2);sf(1,3.8)}}),
柳:Q({b:'gr',p:['wood','leaf'],
 m:()=>G('tr',ln('M196 262Q190 180 200 110','#8a5a2c',18)+[-3,-2,-1,0,1,2,3].map(i=>ln(`M200 100Q${200+i*30} 60 ${200+i*36} ${200-Math.abs(i)*8}`,'#5fae52',7)).join(''),'50% 100%'),
 f:()=>G('ra',el(244,190,30,26,'#fff','#888',4)+el(230,130,9,30,'#fff','#888',4)+el(256,130,9,30,'#fff','#888',4)+ci(234,186,4,'#222')+ci(254,186,4,'#222')+el(244,196,5,4,'#ff8fae')),
 c:[.1,'물가에 [나무(木)] 한 그루',1.8,'{토끼(卯)} 귀처럼',3.4,'가지가 길게 축 늘어져',5.2,'살랑이는 {버들}이에요'],q:[['f',2.2,'토끼 귀 같아!']],e:'살랑살랑~',
 r:()=>{pop('tr',.2);wob('tr',.7,2);turn('tr',0,1.4,1);pop('ra',2);sh.puls('ra',2.4,.7);turn('ra',1,3.3,1.3);wob('p1',5.3,4,1.2)}}),
偽:Q({b:'vi',p:['ink','violet'],a:'CR',aw:0,
 f:()=>G('mk',pa('M190 90H290Q298 190 240 214Q182 190 190 90Z','#fff','#6a45ad',5)+ln('M208 128q10 -10 20 0M252 128q10 -10 20 0','#222',5)+ln('M214 164Q240 188 266 164','#d9302c',6)+ci(208,150,8,'#ffb0cb')+ci(272,150,8,'#ffb0cb')),
 c:[.1,'웬 [사람(亻)]이 웃고 있네요',1.8,'그런데 {꾸며서 하는(為)} 얼굴!',3.7,'가면을 벗기니 딴 얼굴이',5.2,'모두 {거짓}이었어요'],q:[['a',.7,'난 착해요~']],e:'속을 뻔했네!',x:2,ax:5,
 r:()=>{mv('a',[[-100,0],[-100,0]],0,.05);mv('a',[[-100,0],[0,0]],.2,.6);grow(0,.6,1);pop('mk',1.7);wob('mk',2.1,8);sf(1,2.4);turn('mk',1,3,1.5);sa(5,3.6);s('alert',3.7)}}),
覇:Q({b:'re',p:['wood','brown','gold'],o:'HELM',
 f:()=>G('ar',pa('M104 130H192L202 160L190 250H106L94 160Z','#b07a48','#5e3a1c',5)+ln('M148 134V248M100 176H196M102 212H194','#5e3a1c',4))+G('fg',H.flag(330,240,1.1,'#ee5a4c'),'0 100%'),
 c:[.1,'질긴 [가죽(革)] 갑옷을',1.7,'머리부터 {덮어(覀)} 입고',3.2,'[달(月)]밤에도 싸워 이겨',5.1,'세상에서 {으뜸}이 됐어요'],q:[['f',2.3,'누구든 덤벼!','#a8322a']],e:'내가 최고다!',
 r:()=>{pop('ar',.2);turn('ar',1,1,1);grow(0,1.9,1);s('thud',2.4);sf(2,2.2);grow(2,3.4,1);pop('fg',5);wob('fg',5.3,6);hide('fg',6.1)}}),
詳:Q({b:'gr',p:['ink','wool'],o:'GLS',
 f:()=>G('sp',sheep(250,250,1.35))+G('gl',ci(240,150,30,'none','#5d6976',7)+ln('M262 172L286 198','#8a5a2c',10)),
 c:[.1,'복슬복슬 [양(羊)] 한 마리',1.7,'털 한 올까지 들여다보며',3.4,'하나하나 {말(言)}해 주니',5.2,'아주 {자세해요}'],q:[['f',2.2,'털이 만 개, 하나…']],e:'만 하나, 만 둘…',
 r:()=>{pop('sp',.2);pop('gl',1.6);sf(1,1.7);mv('gl',[[-30,0],[30,20],[-10,40],[0,0]],1.8,1.1);turn('gl',1,2.9,1.4);hide('sp',2.9);grow(0,3.6,1.3)}}),
抵:Q({b:'gy',p:['frog','wood'],a:'CR',ao:'ANG',l:1,
 f:()=>G('wl',bo(196,70,90,176,'#d9a066','#7a4f28')+ln('M196 114h90M196 158h90M196 202h90','#7a4f28',4)),
 c:[.1,'벽이 우르르 밀려와요!',1.7,'[손(扌)]을 쫙 뻗어',3.4,'{밑바닥(氐)}까지 힘을 주고 버텨',5.2,'끝까지 {막아요}'],q:[['a',.7,'비켜, 비켜!','#a8322a']],e:'절대 못 지나가!',ax:5,
 r:()=>{fly('wl',[[80,0],[20,0],[0,0]],.2,1.2);s('thud',.8);sf(1,1.6);grow(0,1.7,1);mv('wl',[[0,0],[-8,0],[4,0],[-8,0],[0,0]],2.6,.9);turn('wl',1,3.4,1.4);mv('p0',[[0,0],[8,0],[0,0]],4.9,.5)}}),
脅:Q({b:'re',p:['red','skin'],
 f:()=>G('fs',[[130,100],[200,76],[268,100]].map(q=>pa(`M${q[0]-24} ${q[1]-18}Q${q[0]} ${q[1]-34} ${q[0]+24} ${q[1]-18}V${q[1]+18}Q${q[0]} ${q[1]+30} ${q[0]-24} ${q[1]+18}Z`,'#f2c49a','#a8723e',5)+ln(`M${q[0]-10} ${q[1]-22}v18M${q[0]+4} ${q[1]-24}v18`,'#a8723e',4)).join(''))+G('bd',kid(204,262,1)),
 c:[.1,'덩치 셋이 [힘을 합쳐(劦)]',1.9,'가엾은 {몸(月)}을 에워싸고',3.8,'주먹을 흔들며',5.2,'{으름장을} 놓아요'],q:[['@200,50',2.4,'돈 내놔!','#a8322a']],e:'나쁜 짓이야!',x:2,
 r:()=>{pop('fs',.2);sh.shake('fs',.7);s('alert',.7);turn('fs',0,1.6,1.3);pop('bd',2);sh.shake('bd',2.5,.9,3);turn('bd',1,3.6,1.2);sh.shake('p0',4.9,1)}}),
茂:Q({b:'gr',p:['leaf','iron'],
 f:()=>G('ax',ln('M250 240L180 130','#8a5a2c',12)+pa('M196 120Q160 100 136 140Q160 156 172 166Z','#c9d3de','#5d6976',5))+G('gs',[90,116,146,176,206,236,266,296].map((x,i)=>ln(`M${x} 262q${i%2?-6:6} -30 ${i%2?-14:14} -${46+(i%3)*14}M${x} 262q${i%2?8:-8} -20 ${i%2?14:-14} -30`,'#4f9a3f',6)).join(''),'50% 100%'),
 c:[.1,'[풀(艹)]이 자라서',1.6,'{도끼(戊)}로 싹둑 베었는데',3.5,'또 자라고, 또 자라나',5.2,'더 {무성해졌어요}'],q:[['f',1.9,'에잇, 에잇!']],e:'베어도 소용없네',x:2,
 r:()=>{grow(0,.2,1.1);pop('ax',1.5);sf(1,1.5);mv('ax',[[0,0,0],[20,-20,30],[-20,20,-20],[20,-20,30],[0,0,0]],1.8,1.1);s('thud',2.1);s('thud',2.7);turn('ax',1,3,1.3);pop('gs',4);A('gs',[.3,.7,1,1.15].map(k=>({opacity:1,transform:`scale(1,${k})`})),4,1.4)}}),
犠:Q({b:'gr',p:['brown','red'],a:'C3',
 f:()=>G('cw',cow(150,256,1.3)),
 c:[.1,'듬직한 [소(牛)] 한 마리',1.8,'모두를 위한 {옳은(義)} 일에',3.7,'제 몸을 기꺼이 내주니',5.2,'고마운 {희생}이에요'],q:[['a',2.2,'고마워, 잊지 않을게']],e:'정말 고마워…',x:4,ax:4,
 r:()=>{pop('cw',.2);turn('cw',0,1.2,1.1);grow(1,2.4,1.9);mv('f',[[0,0,0],[0,2,-18],[0,2,-18],[0,0,0]],4,1);mv('a',[[0,0,0],[0,2,18],[0,2,18],[0,0,0]],4,1)}})
});

/* N1 Part 22 (距雅飾網竜繁翼茨潟魅) — 2026-12-22 */
Object.assign(window.KTAKE,{
距:Q({b:'or',p:['skin','ink'],a:'C1',
 f:()=>G('ft',[96,146,196,246,296].map((x,i)=>el(x,i%2?250:236,15,9,'#f2c49a','#a8723e',4)+[-10,-3,4,10].map(k=>ci(x+16,(i%2?250:236)+k*.7,3,'#f2c49a','#a8723e',2)).join('')).join('')),
 c:[.1,'친구한테 놀러 가는 길',1.7,'[발(足)]로 한 걸음, 두 걸음',3.6,'{크게(巨)} 성큼성큼 걸어도',5.2,'아직도 {떨어져} 있어요'],q:[['a',.9,'얼른 와~','#2f78b8']],e:'거리가 꽤 머네!',x:4,
 r:()=>{A('ft',[0,1].map(k=>({opacity:1,clipPath:`inset(0 ${100-k*100}% 0 0)`})),.6,1.5);[.7,1,1.3,1.6].forEach(t=>s('hop',t));hide('ft',3.2);grow(0,1.9,1.3);grow(1,3.6,1.3);mv('f',[[0,0],[-14,-16],[-24,0],[-10,-10],[0,0]],3.6,1)}}),
雅:Q({b:'vi',p:['wool','violet'],
 f:()=>G('tt',pa('M96 110Q138 92 180 110Q188 160 164 216Q150 220 146 176Q138 164 130 176Q126 220 112 216Q88 160 96 110Z','#fff','#8d8d8d',5))+G('bi',H.bird(252,170,1.7,'#c3a2f5')),
 c:[.1,'하얀 [어금니(牙)]처럼 단정하고',1.9,'고운 {새(隹)}가 사뿐히 앉아',3.7,'고개를 까딱 숙이니',5.2,'참 {우아해요}'],q:[['@252,96',2.6,'안녕하시와요','#6a45ad']],e:'어머, 우아해라!',
 r:()=>{pop('tt',.2);s('ding',.4);turn('tt',0,1.3,1);fly('bi',[[90,-140],[30,-60],[0,0]],1.9,.9);turn('bi',1,3.7,1.4)}}),
飾:Q({b:'or',p:['orange','red'],
 f:()=>G('bw',H.bowl(134,180,1.6))+G('cl',pa('M196 90H296V210Q280 222 266 210Q250 198 236 210Q220 222 196 210Z','#ff8fae','#a84a70',5)+[[222,120],[266,130],[238,168],[276,176]].map(q=>flw(q[0],q[1],7,'#fff')).join('')),
 c:[.1,'심심해 보이는 [밥(食)]상에',1.8,'꽃무늬 {천(布)}을 쫙 깔아요',3.7,'꽃도 놓고 촛불도 켜고',5.2,'예쁘게 {꾸몄어요}'],q:[['f',2.4,'짜잔!']],e:'식당 같다!',
 r:()=>{pop('bw',.2);turn('bw',0,1,1.2);fly('cl',[[90,-60,20],[-10,-20,-6],[0,0,0]],1.9,.8);sf(1,1.9);turn('cl',1,3.1,1.3)}}),
網:Q({b:'wa',p:['red','iron'],
 f:()=>G('sp',H.spool(130,150,1.6))+G('nt',pa('M190 76Q246 60 298 76L280 210Q244 240 208 210Z','none','#5d6976',6)+ln('M212 72l18 154M244 68v162M276 72l-18 154M194 108H294M200 146H288M204 184H284','#5d6976',3))+G('fi',H.fish(246,150,.9)),
 c:[.1,'질긴 [실(糸)]을 술술 풀어',1.8,'가로세로 촘촘히 엮으면',3.5,'물고기 잡는 {그물(罔)} 완성!',5.2,'이게 바로 {그물}이에요'],q:[['f',2.9,'잡았다, 물고기!']],e:'오늘은 생선 구이!',
 r:()=>{pop('sp',.2);wob('sp',.6,12);turn('sp',0,1.1,1.2);pop('nt',1.9);fly('fi',[[-60,130],[0,-20],[0,0]],2.4,.6);s('splash',2.4);sh.shake('nt',3,.5);hide('fi',3.6);turn('nt',1,3.6,1.4)}}),
竜:Q({b:'gy',p:['leaf','gold'],
 f:()=>G('bo',H.bolt(214,160,2.2))+G('dr',ln('M226 262Q150 220 216 176T206 92','#3f8a3a',32)+ln('M226 262Q150 220 216 176T206 92','#8ccb6c',22)+ci(202,76,26,'#8ccb6c','#3f8a3a',5)+ln('M190 54l-8 -20M212 54l8 -20','#a87400',6)+ci(194,72,4,'#222')+ci(210,72,4,'#222')+ln('M194 88q8 6 16 0','#222',3)),
 c:[.1,'우르릉 쾅! [번개(电)]가 치고',1.8,'그 속에서 하늘로',3.3,'{솟아오르는(立)} 커다란 그림자',5.2,'바로 {용}이에요'],q:[['f',2.4,'지, 진짜 용이다!']],e:'소원 빌어도 돼요?',x:2,
 r:()=>{pop('bo',.2);s('thud',.4);s('alert',.5);sf(2,.4);turn('bo',1,1,1);fly('dr',[[0,220],[10,60],[0,0]],1.9,1);turn('dr',0,3.3,1.4);mv('p0',[[0,0],[0,-10],[0,0]],5,.5)}}),
繁:Q({b:'gr',p:['leaf','red'],
 f:()=>G('sp',H.sprout(140,262,1.3)+H.sprout(200,262,1.6)+H.sprout(262,262,1.3),'50% 100%'),
 c:[.1,'작은 새싹 몇 개가',1.7,'[민첩하게(敏)] 쑥쑥 자라',3.4,'{실(糸)}처럼 이리저리 뻗더니',5.2,'온 마당에 {번성했어요}'],q:[['f',2.2,'빠르다, 빨라!']],e:'마당이 꽉 찼다!',x:2,
 r:()=>{pop('sp',.2);A('sp',[1,1.3,1.6].map(k=>({opacity:1,transform:`scale(1,${k})`})),.8,.8);turn('sp',0,1.7,1.5);sf(2,2);grow(1,3.4,1.5)}}),
翼:Q({b:'sky',p:['iron','brown'],
 f:()=>G('wg',pa('M196 140Q170 50 90 56Q96 84 116 92Q108 104 130 112Q126 124 150 126Q156 142 196 140ZM204 140Q230 50 310 56Q304 84 284 92Q292 104 270 112Q274 124 250 126Q244 142 204 140Z','#fff','#5d6976',5)),
 c:[.1,'새하얀 [날개(羽)]를 폈어요',1.8,'이쪽으로 파닥, 저쪽으로 파닥',3.5,'{다른(異)} 쪽까지 활짝 펼치니',5.2,'멋진 {날개}가 됐어요'],q:[['f',2,'나도 날 수 있을까?']],e:'파닥파닥!',
 r:()=>{pop('wg',.2);A('wg',[1,.7,1,.7,1,.7,1].map(k=>({transform:`scale(1,${k})`})),.8,1.5);s('wind',.8);s('wind',1.4);sf(3,2);turn('wg',0,2.6,1.1);grow(1,3.6,1.5);mv('p0',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],5,1)}}),
茨:Q({b:'gr',p:['leaf','red'],
 f:()=>G('br',ln('M100 250Q140 130 200 190T306 130','#3f8a3a',9)+[[122,196,-1],[150,162,1],[182,172,-1],[214,196,1],[244,192,-1],[274,158,1]].map(q=>pa(`M${q[0]-7} ${q[1]}L${q[0]} ${q[1]-22*q[2]}L${q[0]+7} ${q[1]}Z`,'#ee5a4c','#8f1d1a',3)).join('')),
 c:[.1,'[풀(艹)] 숲을 헤치고 가는데',1.7,'뾰족한 가시가 하나, 둘',3.4,'{차례(次)}로 돋아 있네요',5.2,'따가운 {가시나무}예요'],q:[['f',2.4,'앗, 따가워!','#a8322a']],e:'조심조심…',x:4,
 r:()=>{grow(0,.2,1.1);pop('br',1.6);sf(2,2.3);mv('f',[[0,0],[-14,0],[8,-16],[0,0]],1.9,.6);s('alert',2.3);turn('br',1,3.3,1.5)}}),
潟:Q({b:'be',p:['water','brown'],
 f:()=>G('wv',ln('M90 230q14 -12 28 0t28 0t28 0t28 0t28 0t28 0t28 0M90 250q14 -12 28 0t28 0t28 0t28 0t28 0t28 0t28 0','#2f78b8',6))+G('mu',pa('M80 266Q100 232 200 236Q300 232 320 266Z','#a88a68','#6a4a2c',5))+G('bt',pa('M206 130H252V200H290Q300 226 282 230H206Z','#ffd34d','#a87400',5)+ln('M206 146H252','#a87400',4)),
 c:[.1,'찰랑이던 [물(氵)]이 쏴아 빠지면',2,'질퍽질퍽 진흙밭!',3.5,'{신(舄)}이 푹 빠져 버려요',5.2,'여기가 바로 {개펄}이에요'],q:[['f',3.1,'내 장화!']],e:'조개나 캐자~',
 r:()=>{pop('wv',.2);s('splash',.3);turn('wv',0,1,1);pop('mu',1.9);sh.drop('bt',2.4);sf(2,3);mv('bt',[[0,0],[0,12],[0,20]],3,.6);turn('bt',1,3.7,1.4);hide('mu',4.6)}}),
魅:Q({b:'vi',p:['violet','pink'],
 f:()=>G('gh',pa('M130 226V130Q130 80 176 80Q222 80 222 130V226Q206 210 192 226Q176 210 160 226Q146 210 130 226Z','#fff','#6a45ad',5)+ci(162,130,6,'#222')+ci(192,130,6,'#222')+ci(150,146,8,'#ffb0cb')+ci(204,146,8,'#ffb0cb')+ln('M168 146q9 10 18 0','#d9302c',4))+G('hh',H.heart(250,90,.9)+H.heart(284,140,.7)+H.heart(256,176,.6)),
 c:[.1,'귀여운 [귀신(鬼)]이 나타나',1.9,'하트를 뿅뿅!',3.5,'{알 수 없는(未)} 힘으로 홀리니',5.2,'그만 {매혹돼} 버렸어요'],q:[['@176,64',.9,'나 좀 볼래?','#6a45ad']],e:'너무 귀여워~',x:3,
 r:()=>{fly('gh',[[-200,0],[-90,-20],[0,0]],.2,.9);turn('gh',0,2.6,1.4);pop('hh',1.9);wob('hh',2.2,10);sf(2,2.2);turn('hh',1,3.8,1.2);sh.shake('f',4.4,.7,6)}})
});

/* N1 Part 23 (嫌斉敷擁圏罰滅礎腐脚) — 2026-12-22 */
Object.assign(window.KTAKE,{
嫌:Q({b:'pk',p:['pink','brown'],
 f:()=>G('gi',girl(128,262,1.05))+G('br',ln('M280 90L236 210','#8a5a2c',9)+pa('M226 200L250 208L256 246L206 236Z','#ffd34d','#a87400',4))+G('bk',H.book(236,110,.9)),
 c:[.1,'청소도 하고 숙제도 하라니',1.8,'[여자(女)]아이는 볼이 빵빵',3.5,'두 일을 {겸하려니(兼)}',5.2,'정말 {싫어요}!'],q:[['@128,120',1.1,'둘 다 하라고?','#a8322a']],e:'나도 싫다…',x:5,
 r:()=>{pop('gi',.2);pop('br',.6);pop('bk',.9);sh.shake('gi',1.2,.8);turn('gi',0,2.1,1);hide('br',3.6);turn('bk',1,3.4,1.6);sh.shake('p0',5.2,.7,4)}}),
斉:Q({b:'fi',p:['gold'],
 f:()=>[120,160,200,240,280].map((x,i)=>G('g'+i,H.grain(x,262,1.3),'50% 100%')).join(''),
 c:[.1,'들쭉날쭉 자라던 벼 [이삭]이',1.9,'“차렷!” 한마디에',3.6,'키를 맞춰 나란히 서니',5.2,'참 {가지런해요}'],q:[['f',1.9,'모두 차렷!']],e:'열중쉬어~',
 r:()=>{[0,1,2,3,4].forEach(i=>{pop('g'+i,.2+i*.1);mv('g'+i,[[0,(i%2?-14:12),(i%2?8:-8)],[0,(i%2?-14:12),(i%2?8:-8)],[0,0,0]],.8,1.5)});s('thud',2.2);sf(2,1.9);[0,1,3,4].forEach(i=>hide('g'+i,3.4));turn('g2',0,3.3,1.9)}}),
敷:Q({b:'be',p:['wood','brown','red'],
 f:()=>G('rl',ci(120,214,24,'#ee5a4c','#8f1d1a',5)+ci(120,214,12,'#ffd34d','#8f1d1a',4))+G('rg',pa('M120 236H300V252H120Z','#ee5a4c','#8f1d1a',5)+ln('M136 244H290','#ffd34d',4),'0 50%'),
 c:[.1,'돌돌 말린 [커다란(甫)] 자리를',1.7,'{사방(方)}으로 데굴데굴 굴려',3.4,'탁탁 [두드려(攵)]',5.2,'반듯하게 {펼쳐요}'],q:[['f',3.4,'탁, 탁, 탁!']],e:'여기 누워야지~',
 r:()=>{pop('rl',.2);pop('rg',1);A('rg',[.05,.5,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1,1);mv('rl',[[0,0,0],[90,0,360],[180,0,720]],1,1);grow(0,.8,1.1);grow(1,2.1,1);hide('rl',2.6);sf(1,3.2);grow(2,3.4,1.1);[3.5,3.9,4.3].forEach(t=>s('thud',t));hide('rg',4.4)}}),
擁:Q({b:'pk',p:['frog','pink'],a:'C2',
 f:()=>G('ht',H.heart(226,150,2.4)),
 c:[.1,'오랜만에 만난 친구!',1.6,'두 [손(扌)]을 활짝 벌려',3.4,'{다정하게(雍)} 다가가',5.2,'꼬옥 {껴안아요}'],q:[['a',.8,'보고 싶었어!','#c04a78']],e:'으스러지겠다~',
 r:()=>{sf(2,.7);sa(1,1.4);grow(0,1.7,1.1);pop('ht',2.7);sh.puls('ht',3,.6);turn('ht',1,3.4,1.6);mv('f',[[0,0],[-24,0],[-24,0],[0,0]],4.6,1.4);mv('a',[[0,0],[24,0],[24,0],[0,0]],4.6,1.4)}}),
圏:Q({b:'gr',p:['wood','leaf'],
 f:()=>G('sp',sheep(206,222,1.1))+G('fe',[110,150,190,230,270,294].map(x=>ln(`M${x} 236v34`,'#8a5a2c',9)).join('')+ln('M100 246H304','#8a5a2c',7)),
 c:[.1,'양이 자꾸 도망가서',1.7,'[둘레(囗)]에 울타리를 치고',3.4,'빙 돌려 {말아(巻)} 막으면',5.2,'나갈 수 없는 {우리}가 돼요'],q:[['@200,140',.7,'메에~','#777']],e:'여기까지가 네 집!',
 r:()=>{sh.side('sp',-160,.1,1.1);pop('fe',1.6);grow(0,1.8,1.3);hide('fe',3);turn('sp',1,3.3,1.5)}}),
罰:Q({b:'gy',p:['iron','ink','red'],a:'CR',aw:0,ao:'ANG',
 f:()=>G('nt',pa('M20 210Q46 186 82 210L88 268H12Z','none','#5d6976',5)+ln('M30 200v68M50 194v74M70 200v68M16 230H84M14 250H86','#5d6976',3)),
 c:[.1,'도둑이 살금살금 가다가',1.4,'[그물(罒)]에 척 걸렸어요',2.8,'{말(言)}로 꾸짖고',4.2,'[칼(刂)]같이 엄하게',5.4,'{벌을 내려요}'],q:[['f',2.9,'훔치면 안 돼요!']],e:'잘못했어요…',ew:'a',x:0,ax:5,
 r:()=>{mv('a',[[-110,0],[-70,-8],[-40,0],[0,0]],.1,1.1,'linear');sh.drop('nt',1.2);sa(5,1.7);grow(0,1.7,.9);sf(1,2.7);grow(1,2.8,1.2);grow(2,4.2,.8);s('thud',4.5)}}),
滅:Q({b:'re',p:['water','brown','red'],
 f:()=>G('fr',H.flame(204,240,2.4),'50% 100%')+G('bk',`<g transform="rotate(35 130 110)">`+pa('M100 90H160L152 140H108Z','#7cc8ff','#2f78b8',5)+'</g>'+[[176,130],[190,154],[168,160]].map(q=>H.drop(q[0],q[1],.7)).join('')),
 c:[.1,'활활 타오르는 [불(火)]에',1.6,'{물(氵)}을 좍 끼얹고',3.2,'[뚜껑(戌)]까지 덮어 버리니',5.2,'흔적도 없이 {없어졌어요}'],q:[['f',1.7,'물이다, 물!']],e:'휴, 다 꺼졌다',
 r:()=>{pop('fr',.2);sh.puls('fr',.5,1);s('alert',.4);pop('bk',1.6);wob('bk',1.9,14);s('splash',2);turn('bk',0,2.5,.8);grow(1,3.1,1.3);A('fr',[1,.5].map(k=>({opacity:1,transform:`scale(${k})`})),2.2,1.2);turn('fr',2,3.8,1.1)}}),
礎:Q({b:'gr',p:['stone','wood'],
 f:()=>G('st',pa('M70 262L84 226H176L188 262Z','#c9c3b8','#76716a',5))+G('ho',H.house(234,236,1.1)),
 c:[.1,'집을 짓기 전에 먼저',1.7,'평평한 [돌(石)]을 쿵 놓고',3.4,'{가시나무(楚)} 기둥을 세워요',5.2,'집을 받치는 {주춧돌}이에요'],q:[['f',2.3,'여기가 중요해!']],e:'끄떡없겠는걸!',
 r:()=>{pop('ho',.2);hide('ho',1.5);sh.drop('st',1.6);sf(1,2);turn('st',0,2.6,1);grow(1,3.4,1.7);s('thud',3.6);s('thud',4.2)}}),
腐:Q({b:'gr',p:['wood','violet@322,190'],
 m:()=>G('wh',H.house(200,250,1.8),'50% 100%'),
 f:()=>G('mt',pa('M150 214Q150 176 200 178Q252 180 250 216Q240 246 198 246Q152 244 150 214Z','#d98aa0','#8f3a55',5)+el(198,212,16,12,'#fff','#8f3a55',4)+ln('M170 168q8 -10 0 -22M200 164q8 -10 0 -22M230 168q8 -10 0 -22','#8a9a4a',5))+G('fl',[[160,150],[246,150],[206,134]].map(q=>ci(q[0],q[1],4,'#333')+ln(`M${q[0]-6} ${q[1]-6}l5 4M${q[0]+6} ${q[1]-6}l-5 4`,'#8d8d8d',3)).join('')),
 c:[.1,'[관청(府)] 창고에 넣어 둔',1.8,'{고기(肉)}를 깜빡 잊었더니',3.5,'파리가 윙윙, 냄새가 풀풀',5.2,'완전히 {썩었어요}'],q:[['f',2.6,'윽, 이 냄새!']],e:'코가 떨어지겠어',x:4,
 r:()=>{pop('wh',.2);turn('wh',0,.9,1.1);pop('mt',1.9);pop('fl',2.2);sh.shake('fl',2.4,1.1,8);sf(5,2.5);turn('mt',1,3.6,1.3);hide('fl',4.5)}}),
脚:Q({b:'or',p:['skin','ink'],
 f:()=>G('lg',pa('M150 90H200L196 170L200 236H236Q240 256 224 258H166L160 170Z','#f2c49a','#a8723e',5)+pa('M146 78H204V112H146Z','#7cc8ff','#2f78b8',5)),
 c:[.1,'[몸(月)]에서 쭉 뻗어 나와',1.8,'한 발은 앞으로, 한 발은 뒤로',3.4,'{물리치듯(却)} 땅을 박차면',5.2,'힘차게 달리는 {다리}예요'],q:[['f',2.3,'하나 둘, 하나 둘']],e:'내 다리는 짧네…',x:4,
 r:()=>{pop('lg',.2);wob('lg',.8,14,1.2);[.9,1.3,1.7].forEach(t=>s('thud',t));grow(0,1.4,1);turn('lg',1,3.2,1.4);mv('f',[[0,0],[-14,-14],[0,0],[-14,-14],[0,0]],2,1.1)}})
});

/* N1 Part 24 (尽僕滑孤炎賠寿頑鎖彩) — 2026-12-22 */
Object.assign(window.KTAKE,{
尽:Q({b:'be',p:['gold','red@276,236'],
 f:()=>G('bt',bo(150,70,70,150,'#fff','#5d6976',12)+bo(158,160,54,52,'#7cc8ff','#7cc8ff',4)+ln('M150 100h16M150 130h24M150 160h16M150 190h24','#5d6976',4))+G('dp',H.drop(184,214,.9)+H.drop(210,246,.9)),
 c:[.1,'통에 든 물을 [자(尺)]로 재며',1.7,'쪼르륵 따르고 또 따라',3.5,'{마지막 두 방울(冫)}까지 똑똑',5.2,'남김없이 {다했어요}'],q:[['f',3.8,'한 방울만 더…']],e:'하나도 안 남았다!',
 r:()=>{pop('bt',.2);mv('bt',[[0,0,0],[0,-8,40],[0,-8,40],[0,0,0]],1.2,.9);s('splash',1.4);turn('bt',0,2.1,1.2);sf(1,3.2);pop('dp',3.4);turn('dp',1,4,.9);s('tick',4.2)}}),
僕:Q({b:'or',p:['ink','brown'],a:'CV',ao:'CROWN',
 f:()=>G('ld',[[226,250],[226,206],[226,162],[226,118]].map((q,i)=>bo(q[0]-(40-i*5),q[1]-42,80-i*10,42,['#ffd34d','#7cc8ff','#ff8fae','#a9d88a'][i],'#5e3a1c')).join(''),'50% 100%'),
 c:[.1,'“빨래, 청소, 설거지!”',1.7,'[번거로운(菐)] 일이 산더미',3.5,'그걸 도맡은 {사람(亻)}은',5.2,'바로 나, {종}이에요'],q:[['a',.6,'이것도, 저것도!','#6a45ad']],e:'네, 제가 하죠…',x:4,ax:1,
 r:()=>{sh.drop('ld',.7);sf(2,1.1);wob('ld',1.5,4);turn('ld',1,2,1.6);grow(0,3.6,1.1)}}),
滑:Q({b:'wa',p:['water','wool'],
 f:()=>G('bn',ln('M170 210L270 120','#8d8d8d',28)+ln('M170 210L270 120','#fff',20)+[[158,206],[172,222],[264,108],[282,124]].map(q=>ci(q[0],q[1],14,'#fff','#8d8d8d',4)).join('')+ln('M170 210L270 120','#fff',16)),
 c:[.1,'바닥에 [물(氵)]이 흥건한데',1.8,'젖은 {뼈(骨)}다귀를 밟았어요',3.6,'어어, 어어어!',5.2,'주르륵 {미끄러져요}'],q:[['f',3.4,'어어, 어어!']],e:'꽈당… 아야',x:4,
 r:()=>{grow(0,.2,1);s('splash',.4);pop('bn',1.7);turn('bn',1,2.4,1.5);sf(2,3.2);mv('f',[[0,0,0],[-20,0,-20],[20,0,24],[-14,0,-20],[0,0,0]],3.4,1.5);mv('f',[[0,0,0],[0,10,-90],[0,10,-90],[0,0,0]],5,1.6);s('thud',5.3)}}),
孤:Q({b:'gy',p:['skin','leaf'],
 f:()=>G('kd',kid(124,250,1.1))+G('gd',ln('M196 80Q250 60 290 90','#3f8a3a',6)+ln('M250 76v26','#3f8a3a',5)+pa('M250 100Q286 108 276 170Q266 214 246 212Q222 206 226 160Q228 112 250 100Z','#a9d06a','#4f7f45',5)+ln('M244 118Q236 160 244 196M260 118Q264 160 256 196','#4f7f45',3)),
 c:[.1,'텅 빈 [오이(瓜)] 밭에',1.8,'{아이(子)} 혼자 남았어요',3.6,'다들 집에 갔는데',5.2,'참 {외로워요}'],q:[['@124,130',2.2,'아무도 없네…','#2f78b8']],e:'나랑 놀자!',
 r:()=>{pop('gd',.2);turn('gd',1,1,1.2);sh.side('kd',-140,1.6,.8);turn('kd',0,3.5,1.1);sf(4,2.6);s('sad',2.4)}}),
炎:Q({b:'re',p:['red'],
 f:()=>G('f1',H.flame(200,256,1.9),'50% 100%')+G('f2',H.flame(200,150,1.5),'50% 100%')+G('st',ln('M186 262l30 -10M214 262l-30 -10','#8a5a2c',9)),
 c:[.1,'장작에 [불(火)]을 붙였더니',1.8,'그 위에 {또 불(火)}이 화르르!',3.6,'활활 타올라',5.2,'커다란 {불꽃}이 됐어요'],q:[['f',2.3,'앗, 뜨거워라!','#a8322a']],e:'고구마 구울까?',
 r:()=>{pop('st',.1);pop('f1',.3);sh.puls('f1',.7,1);pop('f2',1.8);s('wind',1.8);sh.puls('f2',2.1,.9);sf(2,2);mv('f',[[0,0],[8,0]],2.1,.3);turn('f1',0,3.2,1.9);hide('f2',3.6);hide('st',3.6)}}),
賠:Q({b:'re',p:['gold','violet'],a:'C1',ao:'ANG',
 f:()=>G('vs',pa('M210 110H270L262 140Q300 170 284 220Q270 246 240 246Q210 246 196 220Q180 170 218 140Z','#c3a2f5','#6a45ad',5)+ln('M200 180H284','#6a45ad',4))+G('ck',ln('M240 120l-14 34l22 22l-18 30l14 34','#3a2a5a',6))+G('mn',H.coin(120,200,20)+H.coin(140,176,20)+H.coin(112,150,20)),
 c:[.1,'쨍그랑! 꽃병을',1.3,'[침(咅)] 튀게 놀다가 깼어요',3.1,'하는 수 없이 {돈(貝)}으로',5.2,'깨끗이 {물어 줘요}'],q:[['a',1.7,'내 꽃병 물어내!','#2f78b8']],e:'정말 죄송합니다…',x:4,ax:0,
 r:()=>{pop('vs',.1);pop('ck',.9);s('alert',.9);sh.shake('vs',.9,.5);sf(5,1.1);hide('ck',2.2);turn('vs',1,2,1.2);fly('mn',[[200,40],[80,-60],[0,0]],3.1,.7);s('ding',3.6);turn('mn',0,4,1)}}),
寿:Q({b:'ye',p:['wood','red@66,186'],a:'CW',ao:'MUST',
 f:()=>G('ck',bo(150,150,100,56,'#fff6dd','#c97a4a',10)+ln('M150 172q12 12 25 0t25 0t25 0t25 0','#ff8fae',8)+[172,200,228].map(x=>ln(`M${x} 150v-26`,'#7cc8ff',7)+H.flame(x,122,.35)).join('')),
 c:[.1,'점잖은 [선비(士)] 할아버지',1.8,'생신마다 초를 하나씩 더해',3.4,'{마디(寸)마디} 백 년을 살았으니',5.2,'오래오래 {장수}하세요!'],q:[['f',.9,'만수무강하세요!']],e:'고맙네, 허허',ew:'a',
 r:()=>{pop('ck',1.1);s('ding',1.3);grow(0,1.7,1.3);turn('ck',1,3.5,1.1);mv('f',[[0,0,0],[0,2,-18],[0,0,0]],1.4,.8)}}),
頑:Q({b:'re',p:['wood','stone'],
 f:()=>G('ro',pa('M190 220Q170 120 232 96Q300 92 304 170Q306 220 290 226H200Z','#c9c3b8','#76716a',6)+ln('M212 142l24 8M282 142l-24 8','#444',7)+ci(228,162,5,'#222')+ci(268,162,5,'#222')+ln('M230 194H268','#444',5)),
 c:[.1,'“무조건 [처음(元)] 생각대로!”',1.9,'돌처럼 딱딱한 {머리(頁)}로',3.6,'아무리 말해도 꿈쩍 안 하니',5.2,'정말 {완고해요}'],q:[['@246,84',.6,'내 말이 맞아!','#555'],['f',2.3,'생각 좀 바꿔요']],e:'말이 안 통하네',x:4,
 r:()=>{pop('ro',.2);grow(0,1,1.1);sf(1,2.2);mv('f',[[0,0],[-10,0],[0,0],[-10,0],[0,0]],2.6,.9);turn('ro',1,3.4,1.5)}}),
鎖:Q({b:'gy',p:['gold','iron'],
 f:()=>G('ch',[0,1,2,3,4].map(i=>`<g transform="rotate(${i%2?70:20} ${206+i*22} ${100+i*28})">`+el(206+i*22,100+i*28,22,12,'none','#5d6976',8)+'</g>').join('')),
 c:[.1,'단단한 [쇠(金)] 고리를',1.8,'{작은 조개(貨)}처럼 하나하나',3.5,'줄줄이 꿰어 이으면',5.2,'튼튼한 {쇠사슬}이에요'],q:[['f',2.3,'찰그랑찰그랑']],e:'아무도 못 끊지!',
 r:()=>{grow(0,.3,1.5);s('thud',.6);s('thud',1.1);pop('ch',1.8);wob('ch',2.2,6);s('ding',2.3);turn('ch',1,3.3,1.7);sh.shake('p1',5.3,.6,3)}}),
彩:Q({b:'gr',p:['leaf','red'],
 f:()=>G('fw',flw(130,110,16,'#ff8fae')+flw(170,150,16,'#ffd34d')+flw(120,180,16,'#7cc8ff'))+G('br',`<g transform="rotate(40 250 130)">`+ln('M250 60V130','#8a5a2c',10)+pa('M238 130H262Q264 160 250 176Q236 160 238 130Z','#ee5a4c','#8f1d1a',4)+'</g>'),
 c:[.1,'들에서 고운 꽃을 [캐어(采)]',1.7,'알록달록 물감을 만들고',3.4,'{붓(彡)}으로 쓱쓱 칠하면',5.2,'예쁜 {채색}이 돼요'],q:[['f',2.3,'빨강, 노랑, 파랑!']],e:'내가 화가다!',
 r:()=>{pop('fw',.2);wob('fw',.6,8);turn('fw',0,1.2,1.5);pop('br',3);sf(1,3);mv('br',[[0,0,0],[-24,20,-10],[20,40,10],[-20,70,-10],[0,60,0]],3.3,1.2);turn('br',1,3.8,1.2)}})
});

/* N1 Part 25 (摩励輝蓄軸巡稼瞬砲噴) — 2026-12-22 */
Object.assign(window.KTAKE,{
摩:Q({b:'be',p:['leaf','skin'],
 f:()=>G('cl',pa('M120 80Q200 60 284 84L276 170Q200 150 126 172Z','#d9c79a','#8a7a3a',5)+ln('M140 100Q200 84 266 102M140 126Q200 110 266 128','#8a7a3a',3))+G('hd',H.hand(200,214,1.4,0)),
 c:[.1,'까슬까슬한 [삼(麻)] 천을',1.7,'{손(手)}에 꼭 쥐고',3.3,'쓱싹쓱싹 박박',5.2,'열심히 {문질러요}'],q:[['f',2.6,'쓱싹쓱싹!']],e:'반짝반짝해졌다!',
 r:()=>{pop('cl',.2);pop('hd',1.5);mv('hd',[[0,0],[-34,-20],[34,-20],[-34,-20],[34,-20],[0,0]],1.9,1.3);s('wind',2);s('wind',2.6);sf(1,1.9);turn('cl',0,2.6,1.7);turn('hd',1,3.9,1)}}),
励:Q({b:'re',p:['stone','red'],o:'BAND',
 f:()=>G('gs',pa('M96 230L110 196H200L210 230Z','#c9c3b8','#76716a',5)+ln('M110 196H200','#8d8d8d',4))+G('kn',knf(150,168,1.2,70))+G('sk',[[214,176],[226,196],[210,154]].map(q=>H.star(q[0],q[1],8)).join('')),
 c:[.1,'숫돌에 칼을 [갈듯이(厉)]',1.8,'슥삭슥삭 쉬지 않고',3.4,'있는 {힘(力)}을 다 내니',5.2,'정말 {힘쓰고} 있어요'],q:[['f',2.1,'할 수 있다!','#a8322a']],e:'아자, 아자!',
 r:()=>{pop('gs',.1);pop('kn',.4);mv('kn',[[0,0],[30,0],[-10,0],[30,0],[0,0]],.7,1.2);pop('sk',1);s('wind',.8);s('wind',1.3);hide('kn',2);hide('sk',2);turn('gs',0,1.9,1.2);sf(2,2.1);grow(1,3.4,1);sh.shake('f',3.6,.8,3)}}),
輝:Q({b:'ye',p:['gold','iron'],o:'HELM',
 f:()=>G('su',H.sun(128,140,34))+G('ar',pa('M204 110H232Q246 126 260 110H288L300 150L284 156V232H208V156L192 150Z','#c9d3de','#5d6976',6)+ln('M246 128V230M208 180H284','#5d6976',4))+G('sh',shine(H,[[216,90,14],[300,110,18],[294,210,12]])),
 c:[.1,'눈부신 햇[빛(光)]이',1.7,'{군대(軍)}의 갑옷에 닿으니',3.4,'번쩍! 번쩍!',5.2,'온통 {빛나요}'],q:[['f',2.6,'으악, 눈부셔!']],e:'나도 번쩍!',
 r:()=>{pop('su',.2);turn('su',0,1.1,1.1);pop('ar',1.7);pop('sh',2.2);s('ding',2.2);sh.puls('sh',2.5,.9,.2);turn('ar',1,3.3,1.6);hide('sh',6)}}),
蓄:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('cw',cow(210,262,1.15))+G('hy',pa('M56 262Q60 206 100 204Q140 206 144 262Z','#e8cf6a','#a87400',5)+ln('M76 250l10 -30M100 252v-36M124 250l-10 -30','#a87400',3),'50% 100%'),
 c:[.1,'먹보 [짐승(畜)]이 사는 집',1.8,'겨울이 오기 전에 {풀(艹)}을',3.4,'한 단, 두 단 높이높이',5.2,'잔뜩 {쌓아 둬요}'],q:[['f',2.3,'아직 더 필요해!']],e:'겨울 준비 끝!',
 r:()=>{pop('cw',.2);turn('cw',1,1.1,1.3);sh.drop('hy',2);sh.drop('hy',2.8);sf(1,2);grow(0,3.4,1.2);hide('hy',4.6)}}),
軸:Q({b:'or',p:['wood','red'],
 f:()=>G('wh',ci(200,150,66,'none','#8a5a2c',14)+[0,45,90,135].map(a=>`<g transform="rotate(${a} 200 150)">${ln('M200 90V210','#8a5a2c',7)}</g>`).join('')+ci(200,150,16,'#ee5a4c','#8f1d1a',5)),
 c:[.1,'[수레(車)] 바퀴가 빙글빙글',1.8,'가운데 막대로 {말미암아(由)}',3.5,'모든 게 돌아가니',5.2,'그 중심이 {굴대}예요'],q:[['f',1.8,'어질어질해~']],e:'중심이 중요하지!',
 r:()=>{pop('wh',.2);sh.spin('wh',.5,2.3,900);s('wind',.6);s('wind',1.4);turn('wh',0,2.6,1.3);grow(1,3.6,1.3)}}),
巡:Q({b:'gr',p:['water','brown'],o:'OHAT',
 f:()=>G('rv',ln('M170 70q-30 34 0 68t0 68M220 70q-30 34 0 68t0 68M270 70q-30 34 0 68t0 68','#2f78b8',9)),
 c:[.1,'굽이굽이 흐르는 [냇물(巛)]처럼',1.9,'골목골목 {길(辶)}을 따라',3.6,'한 바퀴, 또 한 바퀴',5.2,'마을을 {돌아다녀요}'],q:[['f',2.1,'이상 없음!']],e:'순찰 끝!',
 r:()=>{pop('rv',.2);s('splash',.3);turn('rv',0,1.1,1.1);grow(1,2.2,1.6);mv('f',[[0,0],[-100,-6],[-220,0],[-290,-6],[-220,0],[-100,-6],[0,0]],2.2,2.6,'linear');[2.4,2.9,3.4,3.9,4.4].forEach(t=>s('hop',t))}}),
稼:Q({b:'fi',p:['gold','wood'],
 f:()=>G('gr1',H.grain(110,262,1.6)+H.grain(148,262,1.6),'50% 100%')+G('ho',H.house(244,250,1.3),'50% 100%'),
 c:[.1,'땀 흘려 키운 [벼(禾)]를 거둬',1.8,'온 {집(家)} 식구를 먹여요',3.5,'한 톨 한 톨 모아서',5.2,'열심히 {벌어들여요}'],q:[['f',2.1,'밥 걱정 없겠다!']],e:'부자 됐다!',
 r:()=>{pop('gr1',.2);wob('gr1',.6,5);turn('gr1',0,1.2,1.2);pop('ho',1.9);sf(1,2);turn('ho',1,3.1,1.6);s('ding',5)}}),
瞬:Q({b:'vi',p:['ink','violet'],
 f:()=>G('ey',H.eye(200,140,2.2))+G('sm',boom(236,130,60,'#e3d3ff')+word(236,142,'휙!','#6a45ad',30)),
 c:[.1,'커다란 [눈(目)]을 깜—',1.6,'—빡하는 사이에',2.9,'{순임금(舜)}이 휙 지나갔어요',5.2,'정말 {눈 깜짝할} 순간!'],q:[['f',3.2,'방금 누구였지?']],e:'못 봤어!',x:2,
 r:()=>{pop('ey',.2);A('ey',[1,.08,1,.08,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.8,.9);s('tick',.9);s('tick',1.4);turn('ey',0,1.9,1);pop('sm',2.9);s('wind',2.9);turn('sm',1,3.4,1.6)}}),
砲:Q({b:'re',p:['stone','brown'],
 f:()=>G('cn',`<g transform="rotate(-22 220 190)">`+bo(180,166,120,44,'#5d6976','#333',16)+bo(286,160,18,56,'#5d6976','#333',5)+'</g>'+ci(206,226,28,'#c98b4f','#7a4f28',6)+ci(206,226,8,'#7a4f28'))+G('bl',ci(130,190,30,'#c9c3b8','#76716a',5))+G('bm',boom(330,110,44,'#ffd34d')+word(330,120,'펑!','#d9302c',24)),
 c:[.1,'둥그런 [돌(石)]덩이를',1.7,'포신에 쏙 {감싸(包)} 넣고',3.4,'셋, 둘, 하나, 펑!',5.2,'무시무시한 {대포}예요'],q:[['f',2.4,'귀 막아!']],e:'귀가 멍멍해…',x:4,
 r:()=>{pop('bl',.2);turn('bl',0,1,1);pop('cn',1.7);sf(2,2.4);pop('bm',3.2);s('thud',3.2);s('alert',3.3);mv('cn',[[0,0],[-16,0],[0,0]],3.2,.4);hide('bm',4);turn('cn',1,3.8,1.2)}}),
噴:Q({b:'wa',p:['red','water'],
 f:()=>G('mo',el(124,134,28,24,'#c0392b','#8f1d1a',5))+G('wt',[-2,-1,0,1,2].map(i=>ln(`M160 134Q220 ${110+i*14} 292 ${134+i*36}`,'#6fb6e8',8)).join('')+H.drop(300,90,.8)+H.drop(312,170,.8)),
 c:[.1,'물을 [입(口)] 안 가득 물고',1.8,'웃음을 못 참아 {크게(賁)}',3.4,'푸하하하!',5.2,'한꺼번에 {뿜어내요}'],q:[['f',2.2,'푸웁!']],e:'미안, 다 튀었네',x:4,
 r:()=>{pop('mo',.2);sh.puls('mo',.6,.9,.15);turn('mo',0,1.4,.8);sf(2,2);pop('wt',2.1);s('splash',2.1);sh.shake('wt',2.4,.7,6);turn('wt',1,3.3,1.7)}})
});

/* N1 Part 26 (誇祥牲秩帝唆阻泰賄撲) — 2026-12-22 */
Object.assign(window.KTAKE,{
誇:Q({b:'or',p:['ink','red'],a:'C1',
 f:()=>G('fi',H.fish(244,130,.6))+G('fb',H.fish(236,150,2.1)),
 c:[.1,'손가락만 한 물고기를 잡고는',1.7,'[말(言)]이 점점 커져요',3.3,'{부풀리고(夸)} 또 부풀려',5.2,'신나게 {자랑해요}'],q:[['f',2.1,'이~만했다니까!']],e:'정말로 이만했어!',ax:4,
 r:()=>{pop('fi',.2);grow(0,1.3,1.4);hide('fi',1.8);pop('fb',1.9);A('fb',[.4,.7,1,1.15].map(k=>({opacity:1,transform:`scale(${k})`})),1.9,1.2);sf(2,2);sa(1,2.4);turn('fb',1,3.5,1.3)}}),
祥:Q({b:'ye',p:['brown','wool'],
 f:()=>G('al',bo(84,190,96,14,'#d9a066','#7a4f28')+ln('M100 204v56M164 204v56','#7a4f28',9)+H.flame(108,188,.4)+H.flame(156,188,.4))+G('sp',sheep(250,256,1.3)),
 c:[.1,'촛불을 켠 [제단(礻)] 앞에',1.8,'새하얀 {양(羊)}을 바치니',3.6,'하늘에 무지개가 떠요',5.2,'아주 {상서로워요}'],q:[['f',2.4,'좋은 일만 생겨라!']],e:'운수 대통!',
 r:()=>{pop('al',.2);turn('al',0,1,1.1);sh.side('sp',160,1.7,1);turn('sp',1,3.3,1.5);s('ding',4.6)}}),
牲:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('cw',cow(140,256,1.25))+G('rb',pa('M100 170Q120 186 140 170L136 180Q120 194 104 180Z','#ee5a4c','#8f1d1a',4)+H.bell(122,196)),
 c:[.1,'들판에서 자란 [소(牛)]예요',1.9,'{살아 있는(生)} 채로',3.6,'하늘에 제물로 바쳤던',5.2,'옛날의 {희생}이에요'],q:[['f',2.4,'가지 마…']],e:'고마웠어…',x:4,
 r:()=>{pop('cw',.2);pop('rb',.8);turn('cw',0,1.4,1.1);hide('rb',1.6);sf(5,2.3);grow(1,2.7,1.7)}}),
秩:Q({b:'fi',p:['gold','red'],
 f:()=>[0,1,2].map(i=>G('b'+(i+5),pa(`M196 ${250-i*44}Q190 ${214-i*44} 240 ${212-i*44}Q290 ${214-i*44} 284 ${250-i*44}Z`,'#e8cf6a','#a87400',5)+ln(`M200 ${234-i*44}H280`,'#d9302c',5))).join(''),
 c:[.1,'거둔 [벼(禾)]를',1.7,'한 단도 {잃지(失)} 않게',3.4,'하나, 둘, 셋, 차곡차곡',5.2,'{차례}대로 쌓아요'],q:[['f',2.6,'줄 맞춰, 줄!']],e:'질서 정연!',
 r:()=>{grow(0,.2,1.3);sh.drop('b5',1.6);sh.drop('b6',2);sh.drop('b7',2.4);sf(1,1.7);turn('b7',1,3.4,1.6);hide('b5',3.5);hide('b6',3.5)}}),
帝:Q({b:'ye',p:['gold','violet','red'],a:'CV',ao:'CROWN',at:.1,
 f:()=>G('cr',pa('M150 110L142 60L172 84L200 48L228 84L258 60L250 110Z','#ffd34d','#a87400',6)+ci(200,94,8,'#ee5a4c','#8f1d1a',3)),
 c:[.1,'[머리(亠)]에 황금관을 얹고',1.7,'{덮개(冖)}까지 근사하게 쓰고',3.2,'긴 [천(巾)]을 드리우니',5.2,'위풍당당한 {임금}님이에요'],q:[['a',2.4,'짐이 왔노라!','#6a45ad']],e:'폐하, 납시오!',x:3,
 r:()=>{sh.drop('cr',.2);s('ding',.8);turn('cr',0,1,1);grow(1,2,1);grow(2,3.2,1.1);wob('p2',4.6,4);mv('f',[[0,0,0],[0,2,-16],[0,0,0]],2.8,.8)}}),
唆:Q({b:'vi',p:['red','violet'],a:'CV',
 f:()=>G('ck',ci(240,140,46,'#d9a066','#7a4f28',5)+[[222,124],[252,120],[240,150],[262,152],[218,156]].map(q=>ci(q[0],q[1],6,'#5e3a1c')).join('')),
 c:[.1,'나쁜 친구가 귓가에서',1.6,'[입(口)]으로 살살 속삭여요',3.3,'{천천히(夋)}, 자꾸자꾸',5.2,'먹어 버리라고 {부추겨요}'],q:[['a',1.8,'한 개만, 응?','#6a45ad']],e:'으… 흔들린다',x:4,ax:1,
 r:()=>{pop('ck',.3);sa(1,1.2);grow(0,1.5,.9);mv('a',[[0,0],[10,0],[0,0],[10,0],[0,0]],2,1);sh.puls('ck',2.2,.8);turn('ck',1,3.3,1.5);sh.shake('f',4.4,.8,3)}}),
阻:Q({b:'gr',p:['leaf','stone'],
 m:()=>G('hl',hill(),'50% 100%'),
 f:()=>G('rk',H.stone(238,250,1.6)+H.stone(230,206,1.4)+H.stone(244,166,1.2)),
 c:[.1,'겨우 [언덕(阝)]을 넘었더니',1.8,'돌이 쿵! {또(且)} 쿵! 또 쿵!',3.6,'길을 꽉 가로막아',5.2,'그만 {막혀} 버렸어요'],q:[['f',2.6,'또야?!']],e:'돌아가야겠네…',x:5,
 r:()=>{pop('hl',.2);turn('hl',0,.9,1);sh.drop('rk',1.8);s('thud',2.6);sf(2,2.3);turn('rk',1,3.4,1.4)}}),
泰:Q({b:'wa',p:['gold@70,112','ink@78,66','water'],
 f:()=>G('hd',H.hand(176,226,1,-20)+H.hand(226,226,1,20))+G('dr',H.drop(200,196,1.5)+H.drop(172,190,.9)+H.drop(230,190,.9)),
 c:[.1,'한 사람, 두 사람, [셋(三)]!',1.7,'{사람(人)}마다 두 손 모아',3.3,'[물(氺)]을 실컷 떠도 넉넉하니',5.2,'온 세상이 {태평해요}'],q:[['f',2.4,'마음껏 드세요~']],e:'아, 평화롭다',
 r:()=>{grow(0,.2,1.1);grow(1,1.6,1);pop('hd',2.3);pop('dr',2.8);s('splash',2.8);turn('dr',2,3.4,1.5);hide('hd',3.8)}}),
賄:Q({b:'ni',p:['gold','violet'],a:'CV',ao:'OHAT',
 f:()=>G('bg2',H.bag(140,200,1.3))+G('ev',bo(196,130,90,60,'#fff','#8d8d8d',4)+ln('M198 134l43 30l43 -30','#8d8d8d',4)),
 c:[.1,'깜깜한 밤, [돈(貝)] 봉투를 들고',1.8,'가진 게 {있는(有)} 이가',3.5,'몰래 쓱 건네요',5.2,'이런 게 {뇌물}이에요'],q:[['a',2.1,'잘 좀 부탁해…','#6a45ad']],e:'이런 거 안 받아요!',x:2,ax:5,
 r:()=>{pop('bg2',.2);turn('bg2',0,1,1.1);sh.side('ev',-90,1.8,.8);sa(1,1.9);turn('ev',1,3.2,1.4);s('alert',5.3)}}),
撲:Q({b:'re',p:['frog','brown'],o:'BAND',
 f:()=>G('dm',ci(238,150,54,'#ee5a4c','#8f1d1a',6)+ci(238,150,40,'#fff6dd','#a87400',4)+[0,60,120,180,240,300].map(a=>ci(+(238+47*Math.cos(a*Math.PI/180)).toFixed(1),+(150+47*Math.sin(a*Math.PI/180)).toFixed(1),4,'#ffd34d')).join(''))+G('bm',boom(238,150,40,'#ffd34d')),
 c:[.1,'[손(扌)]을 번쩍 들어',1.8,'{번거로운(菐)} 것들을',3.4,'둥둥, 퍽퍽!',5.2,'시원하게 {두들겨요}'],q:[['f',2.5,'에잇, 에잇!']],e:'속이 다 시원하다!',
 r:()=>{grow(0,.2,1);pop('dm',1.4);sf(1,1.8);[2.1,2.5,2.9].forEach(t=>s('thud',t));pop('bm',2.1);A('bm',[0,1,0,1,0,1,0].map(o=>({opacity:o})),2.1,1.2);sh.shake('dm',2.1,1.1,4);hide('bm',3.3);turn('dm',1,3.4,1.6)}})
});

/* N1 Part 27 (堀菊絞縁唯膨耐塾漏慶) — 2026-12-22 */
Object.assign(window.KTAKE,{
堀:Q({b:'be',p:['brown','ink'],
 f:()=>G('mo',pa('M80 240Q90 190 130 186Q170 190 178 240Z','#b88a5a','#6a4a2c',5))+G('dg',pa('M180 200H306V256H180Z','#7cc8ff','#2f78b8',5)+ln('M190 216q14 -10 28 0t28 0t28 0','#fff',4)),
 c:[.1,'성 둘레의 [흙(土)]을',1.7,'허리를 {굽혀(屈)} 파고 또 파서',3.5,'물을 가득 채우면',5.2,'깊은 {굴}, 해자가 돼요'],q:[['f',1.9,'영차, 영차!']],e:'아이고, 허리야',x:4,
 r:()=>{pop('mo',.2);turn('mo',0,1,1.1);mv('f',[[0,0,0],[0,0,-30],[0,0,0],[0,0,-30],[0,0,0]],1.8,1.4);s('thud',2);s('thud',2.7);pop('dg',2.6);s('splash',2.7);turn('dg',1,3.4,1.5)}}),
菊:Q({b:'ye',p:['leaf','gold'],
 f:()=>G('fl',[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<g transform="rotate(${a} 200 176)">`+el(200,136,11,28,'#ffd34d','#a87400',4)+'</g>').join('')+ci(200,176,20,'#ffab66','#a87400',4)),
 c:[.1,'가을 뜰의 [풀(艹)] 사이에',1.7,'노란 꽃잎이 가득!',3.3,'{한 움큼(匊)} 모아 쥔 것 같은',5.2,'향긋한 {국화}예요'],q:[['f',2.2,'향기 좋다~']],e:'국화차 한 잔?',
 r:()=>{grow(0,.2,1.1);pop('fl',1.5);sh.spin('fl',1.8,1.3,60);sf(3,2.1);turn('fl',1,3.2,1.6)}}),
絞:Q({b:'wa',p:['red','ink'],
 f:()=>G('cl',pa('M190 90Q230 116 300 96L290 130Q250 140 236 160Q250 180 292 196L300 230Q232 206 188 232L196 196Q230 180 240 160Q226 140 196 128Z','#7cc8ff','#2f78b8',5))+G('dr',H.drop(226,236,.9)+H.drop(250,250,.9)+H.drop(272,238,.9)),
 c:[.1,'젖은 빨래를 [실(糸)]처럼 꼬아',1.8,'양쪽을 {교차해(交)} 비틀면',3.5,'물이 주르륵!',5.2,'꽉 {조여} 짜내요'],q:[['f',2.4,'끄으응!']],e:'물기 싹 빠졌다!',
 r:()=>{grow(0,.2,1.3);pop('cl',1.5);A('cl',[1,.75,1,.75,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),2,1.2);pop('dr',2.5);s('splash',2.6);hide('dr',3.4);sf(1,2);turn('cl',1,3.4,1.4)}}),
縁:Q({b:'pk',p:['red','violet'],a:'C2',
 f:()=>G('rp',ln('M70 276Q130 210 200 236T326 276','#d9302c',5)+H.heart(200,220,.8)),
 c:[.1,'눈에 안 보이는 붉은 [실(糸)]이',1.9,'이쪽 {끝(彖)}과 저쪽 끝을',3.7,'살며시 이어 주니',5.2,'우리는 {인연}인가 봐요'],q:[['a',2.4,'어머, 너였구나!','#c04a78']],e:'운명인가 봐~',
 r:()=>{pop('rp',.5);A('rp',[0,1].map(k=>({opacity:1,clipPath:`inset(-20% ${100-k*100}% -20% 0)`})),.5,1.1);grow(0,1.1,1.3);grow(1,2.9,1.6);hide('rp',4.6);sf(2,2.4)}}),
唯:Q({b:'sky',p:['red','brown'],
 f:()=>G('bi',H.bird(230,150,1.9,'#ffd34d'))+G('nt',H.note(286,96,24,'#d9302c')),
 c:[.1,'새장 옆 [새(隹)] 한 마리',1.8,'{입(口)}만 열면',3.4,'“뻐꾹!” 늘 한 소리뿐',5.2,'{오직} 그것만 불러요'],q:[['@200,80',1.9,'뻐꾹!','#a87400'],['f',3.5,'다른 노래는?']],e:'오직 뻐꾹이래…',x:4,
 r:()=>{fly('bi',[[120,-140],[40,-40],[0,0]],.1,.8);turn('bi',1,2.7,1.6);pop('nt',1.9);hide('nt',3);grow(0,1.9,.9);mv('bi',[[0,0],[0,-10],[0,0]],1.8,.4)}}),
膨:Q({b:'or',p:['skin','red'],
 f:()=>G('bl',ci(230,150,56,'#ff8fae','#a84a70',5)+pa('M222 204h16l6 12h-28z','#ff8fae','#a84a70',4)+el(210,126,10,16,'#ffd0dd')),
 c:[.1,'밥을 잔뜩 먹은 [몸(月)]이',1.8,'{둥둥(彭)} 북처럼',3.4,'점점, 점점 커지더니',5.2,'빵빵하게 {부풀었어요}'],q:[['f',2.4,'배, 배가…!']],e:'터질 것 같아!',x:2,
 r:()=>{grow(0,.2,1.2);pop('bl',1.4);A('bl',[.3,.5,.45,.7,.65,1,1.15].map(k=>({opacity:1,transform:`scale(${k})`})),1.5,1.7);[1.8,2.2,2.6].forEach(t=>s('thud',t));sf(2,2.3);turn('bl',1,3.4,1.6);A('f',[1,1.15,1.1,1.25,1].map(k=>({transform:`scale(${k})`})),2.2,2)}}),
耐:Q({b:'sn',p:['ink','red'],o:'MUST',
 g:()=>[40,90,150,220,280,340,380].map((x,i)=>ci(x,30+(i*47)%170,4,'#fff','#b8cfe4',2)).join(''),
 f:()=>G('wd',wind(100)+wind(150)),
 c:[.1,'찬바람이 쌩쌩 불어도',1.7,'[수염(而)]을 휘날리며',3.4,'{손(寸)}으로 쓱 쓸어내리고',5.2,'꿋꿋이 {견뎌요}'],q:[['f',1.4,'이, 이 정도쯤이야']],e:'에, 에취!',x:4,
 r:()=>{pop('wd',.2);mv('wd',[[-120,0],[120,0]],.3,1.7);s('wind',.4);s('wind',1.2);hide('wd',2);sh.shake('f',.6,1.8,3);grow(0,1.7,1.3);sf(1,3.2);grow(1,3.4,1.1)}}),
塾:Q({b:'be',p:['wood','brown'],a:'C1',d:0,o:'GLS',
 f:()=>G('bb',bo(120,80,160,100,'#3f7f5a','#8a5a2c',5)+word(200,140,'一二三','#fff',30)),
 c:[.1,'공부하고 싶으면',1.6,'{누구(孰)}나 오세요!',3.4,'[흙(土)]마당에 둘러앉아',5.2,'함께 배우는 {글방}이에요'],q:[['f',.9,'자, 따라 읽어요'],['a',2.3,'하늘 천!','#2f78b8']],e:'참 잘했어요!',
 r:()=>{pop('bb',.2);sf(1,.8);sa(1,2.2);turn('bb',0,2,1.8);grow(1,3.8,1)}}),
漏:Q({b:'wa',p:['water','wood'],
 m:()=>G('rf',pa('M150 100L228 50L310 100V112H150Z','#d98a4a','#7a4210',5),'50% 100%'),
 f:()=>G('rn',H.drop(190,140,1)+H.drop(230,150,1)+H.drop(270,140,1))+G('pt',pa('M200 214H262L254 256H208Z','#c9d3de','#5d6976',5)),
 c:[.1,'비가 오는데 지붕 틈으로',1.8,'똑, 똑, [물(氵)]이 떨어져',3.5,'{비가 새고(屚)} 있네요',5.2,'자꾸자꾸 {새요}'],q:[['f',2.2,'앗, 차가워!']],e:'양동이가 모자라!',x:5,
 r:()=>{pop('rf',.1);pop('rn',.6);mv('rn',[[0,-20],[0,60],[0,-20],[0,60]],.8,1.7,'linear');pop('pt',1);[1.2,1.7,2.1].forEach(t=>s('tick',t));grow(0,1.5,1);sf(5,2.1);hide('rn',2.7);hide('rf',3.4);turn('pt',1,3.1,1.8)}}),
慶:Q({b:'ye',p:['brown','red@70,172','gold@62,212'],
 f:()=>G('dr',ln('M176 192V262M196 194V262M232 194V262M250 190V262','#7a4f28',9)+el(214,176,48,28,'#c98b4f','#7a4f28',5)+pa('M168 172L150 118Q132 112 128 128L118 140Q128 152 144 146L160 188Z','#c98b4f','#7a4f28',5)+ln('M146 114Q150 84 134 64M146 96l-22 -12M150 112Q168 92 172 66M162 94l20 -10','#7a4f28',6)+ci(138,128,3,'#222')+[[196,166],[222,162],[236,180]].map(q=>ci(q[0],q[1],4,'#fff')).join('')),
 c:[.1,'멋진 [사슴(鹿)] 가죽을 선물로',1.8,'기쁜 {마음(心)}을 담아',3.4,'[발(夂)]걸음도 가볍게 찾아가',5.2,'{경사}를 축하해요'],q:[['f',2.4,'축하드려요!']],e:'경사 났네, 경사 났어!',
 r:()=>{pop('dr',.2);turn('dr',0,1.1,1.3);grow(1,2.4,.9);s('ding',3);grow(2,3.5,1);mv('f',[[0,0],[-10,-14],[0,0],[-10,-14],[0,0]],3.4,1.2)}})
});

/* N1 Part 28 (猛芳懲剣彰棋恒揚冒曽) — 2026-12-22 */
Object.assign(window.KTAKE,{
猛:Q({b:'re',p:['brown','red'],
 f:()=>G('dg',`<g transform="translate(214 262) scale(1.6)">`+ln('M-22 -20V0M-8 -18V0M18 -18V0M30 -20V0','#7a4f28',10)+el(6,-34,36,20,'#c98b4f','#7a4f28',4)+ln('M40 -42Q58 -56 52 -70','#7a4f28',7)+ci(-34,-54,21,'#c98b4f','#7a4f28',4)+pa('M-50 -66l-4 -18l16 8zM-22 -72l10 -14l4 18z','#7a4f28')+ln('M-48 -64l10 5M-20 -64l-10 5','#222',4)+ci(-42,-56,3,'#222')+ci(-28,-56,3,'#222')+pa('M-48 -46H-22L-26 -36H-44Z','#8f1d1a','#5a1010',2)+pa('M-46 -46l3 6l3 -6zM-32 -46l3 6l3 -6z','#fff')+'</g>'),
 c:[.1,'왕왕! 커다란 [개(犭)]가 나타났어요',1.9,'{맏이(孟)}처럼 덩치도 크고',3.6,'이빨을 드러내며 으르렁',5.2,'정말 {사나워요}!'],q:[['@200,120',1,'왕왕왕!','#a8322a']],e:'사, 살려 줘!',x:2,
 r:()=>{sh.side('dg',-260,.1,.8);s('alert',.9);sf(2,.9);mv('dg',[[0,0],[14,0],[0,0],[14,0],[0,0]],1.2,.9);mv('f',[[0,0],[16,0]],1.2,.3);turn('dg',0,2.1,1.4);mv('f',[[16,0],[0,0]],4,.5);grow(1,3.3,1.4)}}),
芳:Q({b:'pk',p:['leaf','pink'],
 f:()=>G('fl',flw(200,180,26,'#ff8fae')+ln('M200 212V262M200 240q-22 -4 -28 -20M200 246q22 -4 28 -20','#3f8a3a',6))+G('sm',ln('M150 160q-18 -12 -36 0t-36 0M250 160q18 -12 36 0t36 0M176 126q-6 -18 4 -34M226 126q6 -18 -4 -34','#ff8fae',5)),
 c:[.1,'[풀(艹)]밭에 핀 꽃 한 송이',1.8,'향기가 동서남북',3.5,'{사방(方)}으로 솔솔 퍼지니',5.2,'참 {향기로워요}'],q:[['f',2.2,'킁킁, 이 냄새는?']],e:'으음, 향기롭다~',
 r:()=>{grow(0,.2,1);pop('fl',.7);pop('sm',1.8);sh.puls('sm',2.1,1.1,.12);sf(3,2.1);hide('sm',3.5);turn('fl',1,3.2,1.5)}}),
懲:Q({b:'re',p:['ink','red'],a:'C1',o:'ANG',
 c:[.1,'말썽꾸러기를 이리로 [불러다(徴)]',2,'눈물이 쏙 빠지게 혼내고',3.6,'{마음(心)}에 콕콕 새기니',5.2,'제대로 {혼쭐}났어요'],q:[['f',.8,'너, 이리 와!','#a8322a'],['a',2.6,'잘못했어요!','#2f78b8']],e:'다시는 안 그럴게요',ew:'a',x:0,ax:5,
 r:()=>{grow(0,.6,1.8);sf(1,.7);sa(5,1.9);sh.shake('a',2.2,.9,3);s('alert',.9);grow(1,3.5,1.1);[3.8,4.2,4.6].forEach(t=>s('tick',t))}}),
剣:Q({b:'gy',p:['violet','iron'],a:'C1',o:'HELM',
 f:()=>G('sw',swd(262,150,1.5,0)),
 c:[.1,'스르릉! 번쩍이는',1.7,'양날 [칼(刂)]을 뽑아 들자',3.4,'{모두(佥)}가 벌벌 떨어요',5.2,'이것이 {검}이에요'],q:[['f',2,'덤벼라!'],['a',3.5,'으으, 무서워','#2f78b8']],e:'나무칼인데…',ax:5,
 r:()=>{fly('sw',[[0,130],[0,-10],[0,0]],.2,.6);s('ding',.7);sf(2,1.8);turn('sw',1,1.7,1.1);sa(5,2.9);sh.shake('a',3.1,1.3,3);grow(0,3,1.7)}}),
彰:Q({b:'ye',p:['ink','gold'],
 f:()=>G('pp',paper(100,80,100,150,'賞'))+G('ry',ln('M226 100L300 70M230 150H306M226 200L300 230','#e0a400',9)),
 c:[.1,'착한 일을 [글(章)]로 적어',1.9,'번쩍번쩍 {빛(彡)}을 더하니',3.7,'모두가 볼 수 있게',5.2,'환히 {드러나요}'],q:[['f',2.4,'제가 상을요?!']],e:'가문의 영광이야!',
 r:()=>{pop('pp',.2);turn('pp',0,1.1,1.5);pop('ry',2);s('ding',2);sh.puls('ry',2.3,.9);sf(2,2.2);turn('ry',1,3.6,1.2)}}),
棋:Q({b:'be',p:['wood','ink'],a:'C1',
 f:()=>G('bd',bo(176,130,120,100,'#e8c07a','#8a5a2c',4)+[0,1,2,3].map(i=>ln(`M${192+i*29} 140V220M186 ${146+i*23}H286`,'#8a5a2c',2.5)).join(''))+G('st',ci(221,169,11,'#333','#111',2)+ci(250,169,11,'#fff','#777',2)+ci(221,192,11,'#fff','#777',2)+ci(250,192,11,'#333','#111',2)),
 c:[.1,'[나무(木)]로 만든 판 위에',1.8,'{그(其)} 자리에 딱!',3.5,'검은 돌, 흰 돌을 놓는',5.2,'{바둑}이에요'],q:[['a',1.2,'한 판 두자','#2f78b8'],['f',2.7,'딱! 여기다']],e:'한 수만 물러 줘!',x:5,
 r:()=>{grow(0,.2,1.1);pop('bd',.7);pop('st',2);[2.1,2.6].forEach(t=>s('tick',t));sf(1,2.4);turn('bd',1,3.4,1.5);hide('st',3.6)}}),
恒:Q({b:'gy',p:['red','gold'],
 f:()=>G('sn',H.sun(240,150,34))+G('ln2',ln('M180 80H306M180 230H306','#a87400',7)),
 c:[.1,'변하지 않는 [마음(忄)]으로',1.8,'어제도 오늘도 내일도',3.5,'{끝없이 뻗치니(亘)}',5.2,'{항상} 한결같아요'],q:[['f',2.2,'매일 매일 공부!']],e:'난 늘 배고파',
 r:()=>{grow(0,.2,1.2);pop('sn',1.5);sh.spin('sn',1.7,1.6,180);pop('ln2',2.4);hide('ln2',3.7);turn('sn',1,3.4,1.5)}}),
揚:Q({b:'ye',p:['frog','gold'],
 f:()=>G('kt',pa('M246 70L290 116L246 170L202 116Z','#ee5a4c','#8f1d1a',5)+ln('M246 70V170M202 116H290','#8f1d1a',3)+ln('M246 170q-16 20 0 36t0 34','#8f1d1a',3))+G('sn',H.sun(320,50,20)),
 c:[.1,'[손(扌)]을 높이 들어',1.7,'{햇볕(昜)} 쪽으로 휙!',3.4,'연이 둥실둥실 떠오르니',5.2,'하늘 높이 {날려요}'],q:[['f',2.1,'올라가라!']],e:'구름까지 가자!',
 r:()=>{grow(0,.2,1.1);pop('sn',.4);fly('kt',[[60,130],[20,20],[0,0]],1.6,.9);wob('kt',2.6,10);sf(2,1.8);turn('kt',1,3.4,1.5);hide('sn',5.9)}}),
冒:Q({b:'or',p:['violet','ink'],
 f:()=>G('ey',H.eye(200,196,1.5))+G('ht',pa('M148 124Q146 62 174 58Q200 74 226 58Q254 62 252 124Z','#c3a2f5','#6a45ad',6)+pa('M149 106H251V124H149Z','#6a45ad')+el(200,128,92,12,'#c3a2f5','#6a45ad',6)),
 c:[.1,'커다란 [모자(冃)]를 푹!',1.7,'{눈(目)}까지 눌러쓰고',3.4,'앞이 안 보여도 전진!',5.2,'위험을 {무릅써요}'],q:[['f',2.6,'겁 안 나!']],e:'어디가 앞이지?',x:4,
 r:()=>{pop('ey',.2);sh.drop('ht',.7);s('thud',1.2);turn('ht',0,1.9,1);sh.puls('ey',2,.6);turn('ey',1,3.1,1.3);mv('f',[[0,0],[-12,-10],[0,0],[-12,-10],[0,0]],3.6,1.1)}}),
曽:Q({b:'or',p:['wool','wood','iron'],
 f:()=>G('pt',pa('M132 190H266L256 258Q200 270 142 258Z','#6b6b6b','#333',5))+G('sr',bo(136,120,126,66,'#d9a066','#7a4f28',4)+ln('M136 142H262M136 164H262','#7a4f28',3))+G('sm',ln('M170 104q-12 -16 0 -32t0 -30M200 104q-12 -16 0 -32t0 -30M230 104q-12 -16 0 -32t0 -30','#b8b8b8',6)),
 c:[.1,'[솥(曰)]을 불에 올리고',1.5,'그 위에 {시루(田)}를 또 얹고',3.1,'[김(八)]이 모락모락',4.6,'겹겹이 거듭해서',5.4,'{일찍}부터 떡을 쪄요'],q:[['f',2.9,'킁킁, 떡 냄새!']],e:'떡 익었다!',
 r:()=>{pop('pt',.2);turn('pt',2,.9,.9);sh.drop('sr',1.5);turn('sr',1,2.2,1);pop('sm',2.8);sh.puls('sm',3,.6);sf(2,2.9);turn('sm',0,3.8,.8)}})
});

/* N1 Part 29 (倫陳憶潜梨克岳概拘黙) — 2026-12-22 */
Object.assign(window.KTAKE,{
倫:Q({b:'pk',p:['ink','wood'],a:'C1',
 f:()=>G('bk',[0,1,2,3,4].map(i=>bo(180+i*24,110,18,110,'#e8c07a','#8a5a2c',3)).join('')+ln('M176 140H304M176 190H304','#d9302c',5)),
 c:[.1,'[사람(亻)]과 사람 사이를',1.8,'대쪽처럼 차례로 {엮는(侖)}',3.5,'서로 지켜야 할 도리',5.2,'그것이 {인륜}이에요'],q:[['a',1.2,'안녕하세요!','#2f78b8']],e:'네, 안녕하세요!',
 r:()=>{grow(0,.3,1);mv('a',[[0,0,0],[0,2,18],[0,0,0]],1.2,.7);mv('f',[[0,0,0],[0,2,-18],[0,0,0]],1.7,.7);pop('bk',1.9);turn('bk',1,3.2,1.6)}}),
陳:Q({b:'gr',p:['leaf','red'],
 m:()=>G('hl',hill(),'50% 100%'),
 f:()=>G('sn',H.sun(290,60,22))+G('tb',bo(170,190,140,14,'#d9a066','#7a4f28')+ln('M186 204v54M294 204v54','#7a4f28',8)+ci(192,174,14,'#ee5a4c','#8f1d1a',4)+ci(224,174,14,'#ffab66','#b3581a',4)+pa('M246 188Q246 150 262 150Q278 150 278 188Z','#c3a2f5','#6a45ad',4)+bo(284,160,20,28,'#7cc8ff','#2f78b8')),
 c:[.1,'[언덕(阝)] 너머로',1.6,'{동쪽(東)} 해가 떠오르면',3.4,'과일이며 그릇이며',5.2,'좌르륵 {늘어놓아요}'],q:[['f',2.5,'골라, 골라!']],e:'떨이예요, 떨이!',
 r:()=>{pop('hl',.2);turn('hl',0,.9,1);fly('sn',[[0,80],[0,0]],1.2,.9);pop('tb',1.9);sf(2,2.4);turn('tb',1,3.4,1.5);hide('sn',5)}}),
憶:Q({b:'vi',p:['red','violet'],
 f:()=>G('ph',bo(180,96,120,90,'#fff','#8d8d8d',4)+bo(190,106,100,64,'#dff1ff','#9ec5e8',2)+ci(222,142,14,'#8ccb6c','#3f8a3a',3)+ci(256,142,14,'#7cc8ff','#2f78b8',3)),
 c:[.1,'낡은 사진 한 장을 보니',1.8,'[마음(忄)]속에 새겨 둔',3.4,'그날의 {뜻(意)}이 떠올라',5.2,'또렷이 {기억나요}'],q:[['f',1.2,'이게 언제였더라?']],e:'아, 그때구나!',x:2,
 r:()=>{pop('ph',.2);sf(1,.9);grow(0,1.7,1.2);turn('ph',1,3.1,1.8);s('ding',4.8)}}),
潜:Q({b:'wa',p:['water','ink'],w:0,
 f:()=>G('sea',pa('M0 190q20 -12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V300H0Z','#a9d8f5','#2f78b8',4))+G('bb',[[330,180],[344,160],[322,146]].map(q=>ci(q[0],q[1],6,'#fff','#2f78b8',3)).join('')),
 c:[.1,'파란 [물(氵)] 위에 있다가',1.8,'숨을 흡! 들이마시고',3.4,'자리를 {바꿔(替)} 물속으로',5.2,'깊이 {잠겨요}'],q:[['f',1.1,'흐읍!']],e:'꼬르륵…',x:0,
 r:()=>{pop('sea',.1);mv('f',[[0,-90],[0,-90]],0,.05);mv('f',[[0,-90],[0,-86],[0,-90],[0,-120],[0,0]],.2,2.4);s('splash',2.4);pop('bb',2.6);mv('bb',[[0,20],[0,-10],[0,-30]],2.7,1.4);grow(0,1.6,1);turn('sea',1,3.3,1.8);hide('bb',4.4)}}),
梨:Q({b:'gr',p:['gold','wood'],
 m:()=>G('tr',H.tree(200,262,1.7),'50% 100%'),
 f:()=>G('pe',[[160,110],[206,90],[244,122]].map(q=>pa(`M${q[0]} ${q[1]-22}Q${q[0]+14} ${q[1]-6} ${q[0]+17} ${q[1]+8}Q${q[0]+16} ${q[1]+24} ${q[0]} ${q[1]+24}Q${q[0]-16} ${q[1]+24} ${q[0]-17} ${q[1]+8}Q${q[0]-14} ${q[1]-6} ${q[0]} ${q[1]-22}Z`,'#f0d060','#a87400',4)+ln(`M${q[0]} ${q[1]-22}v-9`,'#7a4f28',4)).join('')),
 c:[.1,'마당에 선 [나무(木)]에',1.8,'달고 시원한 열매가 주렁주렁',3.4,'몸에도 {이로운(利)}',5.2,'달콤한 {배}예요'],q:[['f',2.2,'와, 배다, 배!']],e:'아삭! 꿀맛이야',
 r:()=>{pop('tr',.2);pop('pe',1.4);wob('pe',1.9,5);sf(2,2);turn('pe',0,2.6,1.4);turn('tr',1,3.7,1.2)}}),
克:Q({b:'re',p:['iron','red'],a:'CR',ao:'ANG',o:'HELM',
 f:()=>G('bm',boom(200,150,60,'#ffd34d')+word(200,162,'쾅!','#d9302c',30))+G('md',H.star(200,150,26)),
 c:[.1,'[투구(十)]를 단단히 쓴',1.8,'{형(兄)}이 앞으로 나서니',3.6,'한 번에 끝!',5.2,'멋지게 {이겼어요}'],q:[['f',.9,'동생은 내가 지킨다!']],e:'형이 이겼다!',ax:5,
 r:()=>{grow(0,.3,1);mv('f',[[0,0],[-90,0],[0,0]],1.6,.9);mv('a',[[0,0],[60,0],[0,0]],1.6,.9);pop('bm',2);s('thud',2);hide('bm',2.6);sa(5,2.4);sf(2,2.4);pop('md',2.7);s('ding',2.8);turn('md',1,3.2,1.5)}}),
岳:Q({b:'sky',p:['brown','leaf'],
 m:()=>G('m1',mtn(200,262,210,110),'50% 100%')+G('m2',mtn(200,156,110,100),'50% 100%'),
 c:[.1,'커다란 [산(山)] 하나를 올랐더니',1.9,'그 위에 또 {언덕(丘)}이!',3.6,'올라도 올라도 끝이 없는',5.2,'{큰 산}이에요'],q:[['f',2.1,'뭐? 또 있어?!']],e:'야호~! 헉헉',x:4,
 r:()=>{pop('m1',.2);pop('m2',1.7);s('thud',1.8);sf(2,2);turn('m1',1,2.6,1.2);turn('m2',0,3.3,1.4)}}),
概:Q({b:'fi',p:['wood','ink'],
 f:()=>G('bx',pa('M184 160H300L290 244H194Z','#d9a066','#7a4f28',5)+pa('M184 160Q210 118 242 118Q274 118 300 160Z','#f3d77a','#a87400',4))+G('st',ln('M160 150H320','#8a5a2c',11)),
 c:[.1,'되에 [이미(既)] 곡식이 수북해요',1.9,'{나무(木)} 막대로 위를 쓱—',3.6,'고르게 밀어 버리면',5.2,'{대개} 이만큼이에요'],q:[['f',2.4,'쓱— 대충 이만큼']],e:'대강 맞겠지, 뭐',
 r:()=>{pop('bx',.2);fly('st',[[-160,0],[0,0]],1.7,.6);mv('st',[[0,0],[60,0],[-40,0],[0,0]],2.4,.8);s('wind',2.4);sf(1,1.9);turn('st',0,3.2,.9);turn('bx',1,3.6,1.4)}}),
拘:Q({b:'gy',p:['frog','iron'],a:'CR',o:'OHAT',
 f:()=>G('cf',ci(214,150,26,'none','#5d6976',9)+ci(280,150,26,'none','#5d6976',9)+ln('M240 150H254','#5d6976',8)),
 c:[.1,'[손(扌)]을 쭉 뻗어 붙잡고',1.8,'{구절(句)}을 묶듯 돌돌 감아',3.5,'꼼짝 못 하게 찰칵!',5.2,'단단히 {붙잡았어요}'],q:[['f',.9,'거기 서!'],['a',3.4,'놔 줘!','#a8322a']],e:'도망 못 가!',ax:5,
 r:()=>{sf(1,.8);grow(0,.8,1);pop('cf',2);s('tick',2.1);sh.shake('cf',2.4,.6);sa(5,2.6);sh.shake('a',2.8,1,4);turn('cf',1,3.4,1.4)}}),
黙:Q({b:'ni',p:['violet','ink'],
 f:()=>G('dg',`<g transform="translate(200 256) scale(1.5)">`+ln('M-22 -20V0M-8 -18V0M18 -18V0M30 -20V0','#3a3a46',10)+el(6,-34,36,20,'#5a5a6a','#33333f',4)+ln('M40 -42Q58 -56 52 -70','#33333f',7)+ci(-34,-54,21,'#5a5a6a','#33333f',4)+pa('M-52 -66q-12 6 -8 26l14 -12zM-18 -66q12 6 8 26l-14 -12z','#33333f')+ci(-42,-56,3.4,'#fff')+ci(-28,-56,3.4,'#fff')+el(-35,-46,5,4,'#111')+ln('M-44 -38H-26','#111',4)+'</g>')+G('dt',word(200,110,'· · ·','#4a4a5a',40)),
 c:[.1,'까만 밤, [검은(黒)] 그림자',1.8,'커다란 {개(犬)}가 앉아 있는데',3.5,'짖지도 않고 물끄러미…',5.2,'{잠잠해요}'],q:[['f',2.3,'왜 말이 없어?']],e:'…나도 조용히',x:0,
 r:()=>{pop('dg',.2);pop('dt',1.4);grow(0,2.2,1.7);turn('dg',1,3.5,1);hide('dt',2.6)}})
});

/* N1 Part 30 (須偏雰遇諮卓亀糧簿炉) — 2026-12-22 */
Object.assign(window.KTAKE,{
須:Q({b:'be',p:['brown','skin'],o:'MUST',
 f:()=>G('fa',ci(220,130,46,'#f7d0aa','#c99a6a',5)+ci(204,122,4.5,'#222')+ci(236,122,4.5,'#222')+pa('M182 148Q220 164 258 148Q262 200 220 224Q178 200 182 148Z','#fff','#8d8d8d',4)+ln('M206 150q14 8 28 0','#c04a4a',4)),
 c:[.1,'점잖은 어르신의 [머리(頁)]에는',1.8,'긴 {수염(彡)}이 나 있어요',3.6,'없으면 왠지 허전하니',5.2,'{모름지기} 꼭 있어야 해요'],q:[['f',1.9,'나도 붙여 봤어']],e:'어때, 어울려?',
 r:()=>{pop('fa',.2);turn('fa',1,1.5,1.6);grow(0,3,1.2)}}),
偏:Q({b:'or',p:['ink','wood'],
 f:()=>G('sw',ln('M236 236V160','#8a5a2c',10)+bo(160,140,152,14,'#d9a066','#7a4f28')+pa('M214 246L236 200L258 246Z','#8a5a2c','#5e3a1c',4),'236px 160px')+G('bx',bo(272,84,44,56,'#ee5a4c','#8f1d1a')),
 c:[.1,'시소에 {납작한(扁)} 상자를 놓자',1.9,'옆에 있던 [사람(亻)]까지',3.6,'주르륵 한쪽으로!',5.2,'그만 {치우쳤어요}'],q:[['f',2.2,'어어, 기운다!']],e:'너무 기울었어',x:4,
 r:()=>{pop('sw',.2);sh.drop('bx',.8);s('thud',1.3);A('sw',[0,9,7].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.3,.5);mv('bx',[[0,0,0],[0,16,9]],1.3,.4);grow(0,1.9,1.1);sf(2,2);hide('bx',3.2);turn('sw',1,3.2,1.6);wob('p1',5.3,3)}}),
雰:Q({b:'gy',p:['water','violet'],
 f:()=>G('cl',cloud2(200,80,1.4))+G('rn',H.rain(200,130,120))+G('fg',ln('M80 180H230M150 204H320M90 228H260M170 250H320','#c9d0e0',14)),
 c:[.1,'주룩주룩 내리던 [비(雨)]가',1.8,'아주 잘게 {나뉘어(分)}',3.5,'하얗게 둥둥 떠다니면',5.2,'뽀얀 {안개}가 돼요'],q:[['f',2.5,'앞이 안 보여!']],e:'분위기 좋은데?',
 r:()=>{pop('cl',.1);pop('rn',.4);s('splash',.5);turn('cl',0,1,1.3);hide('rn',1.9);pop('fg',2);mv('fg',[[-30,0],[30,0],[-20,0]],2,1.8);turn('fg',1,3.6,1.4)}}),
遇:Q({b:'gr',p:['brown','orange'],l:1,
 f:()=>G('mk',`<g transform="translate(250 256)">`+ln('M30 -20Q70 -20 62 -60','#7a4f28',8)+el(0,-30,28,32,'#b07a48','#7a4f28',5)+el(0,-26,16,20,'#f2d3ae')+ci(-34,-94,11,'#f2d3ae','#7a4f28',4)+ci(34,-94,11,'#f2d3ae','#7a4f28',4)+ci(0,-94,32,'#b07a48','#7a4f28',5)+el(0,-84,22,18,'#f2d3ae')+ci(-9,-98,4,'#222')+ci(9,-98,4,'#222')+ln('M-8 -80q8 8 16 0','#222',3)+'</g>'),
 c:[.1,'[길(辶)]을 룰루랄라 걷는데',1.8,'나무 뒤에서 불쑥!',3.4,'{원숭이(禺)} 한 마리와',5.2,'우연히 {만났어요}'],q:[['@250,100',2,'우끼끼!','#7a4f28'],['f',3.2,'깜짝이야!']],e:'반가워, 원숭아!',
 r:()=>{grow(0,.3,1.6);mv('f',[[-70,0],[-40,-10],[0,0]],.3,1);s('hop',.5);s('hop',.9);fly('mk',[[60,60],[0,-14],[0,0]],1.8,.5);sf(2,2.2);turn('mk',1,3.5,1.4)}}),
諮:Q({b:'be',p:['ink','violet'],a:'C1',ao:'GLS',d:0,
 f:()=>G('q1',word(200,120,'?','#d9302c',80)+word(260,170,'?','#e0a400',50)),
 c:[.1,'혼자서는 도무지 모르겠어요',1.7,'[말(言)]을 꺼내 의논하고',3.4,'이 사람 저 사람에게 {묻고(咨)}',5.2,'또 {물어}봐요'],q:[['f',.8,'이건 어떡하죠?'],['a',2.6,'흠, 글쎄…','#2f78b8']],e:'결국 아무도 몰라!',x:4,ax:4,
 r:()=>{pop('q1',.5);sh.puls('q1',.9,.7);hide('q1',1.9);grow(0,1.6,1.3);grow(1,3.1,1.7)}}),
卓:Q({b:'or',p:['red','wood'],
 f:()=>G('tb',pa('M110 150H290L300 170H100Z','#d9a066','#7a4f28',5)+ln('M130 172V258M270 172V258','#7a4f28',12))+G('dt',ci(210,132,13,'#ee5a4c','#8f1d1a',4)),
 c:[.1,'해 뜨기 전 {일찍(早)}부터 나와',1.8,'콕! [점(⺊)]을 찍어 두고',3.5,'내 자리로 찜한',5.2,'{높은} 탁자예요'],q:[['f',2.1,'여긴 내 자리!']],e:'너무 높아서 안 닿아',x:4,
 r:()=>{pop('tb',.2);turn('tb',1,2.8,1.5);pop('dt',1.8);s('tick',1.9);sf(1,1.8);turn('dt',0,2.6,.9)}}),
亀:Q({b:'wa',p:['leaf'],
 f:()=>G('tt',`<g transform="translate(200 220)">`+el(-52,22,18,13,'#a9d06a','#4f7f45',5)+el(46,22,18,13,'#a9d06a','#4f7f45',5)+ln('M70 6l22 6','#4f7f45',9)+ci(-90,-20,24,'#a9d06a','#4f7f45',5)+ci(-98,-24,4,'#222')+ln('M-104 -10q8 6 14 0','#222',3)+pa('M-72 14Q-68 -78 0 -80Q70 -78 74 14Z','#5fa36a','#2f6f3a',6)+pa('M-22 -56H22L38 -24L22 4H-22L-38 -24Z','#8ccb6c','#2f6f3a',4)+ln('M-38 -24L-62 -20M38 -24L64 -20M-22 -56L-34 -68M22 -56L36 -68','#2f6f3a',4)+'</g>'),
 c:[.1,'엉금엉금 기어 온 친구',1.8,'동그란 [등딱지]를 업고',3.5,'머리도 쏙, 꼬리도 쏙',5.2,'느긋한 {거북}이에요'],q:[['f',1.6,'오늘 안에 와?']],e:'드디어 도착!',
 r:()=>{fly('tt',[[-230,0],[-150,0],[-70,0],[0,0]],.1,2.3,'linear');[.5,1.1,1.7,2.3].forEach(t=>s('hop',t));turn('tt',0,3,2)}}),
糧:Q({b:'fi',p:['wool','brown'],
 f:()=>G('bg3',pa('M200 110Q246 96 290 110L306 240Q246 262 186 240Z','#d9b98a','#8a5a2c',5)+ln('M206 118Q246 128 286 118','#8a5a2c',5)+word(246,196,'米','#8a5a2c',44)),
 c:[.1,'새하얀 [쌀(米)]을 거둬',1.7,'얼마나 되나 {헤아려(量)} 보고',3.5,'자루에 꾹꾹 담아',5.2,'든든한 {양식}으로 둬요'],q:[['f',2.2,'하나, 둘… 백 톨!']],e:'한 달은 거뜬해!',
 r:()=>{grow(0,.2,1.2);sh.drop('bg3',1.7);sf(1,1.9);turn('bg3',1,3.1,1.8)}}),
簿:Q({b:'gr',p:['leaf','brown'],o:'GLS',
 m:()=>G('bm',H.bamboo(150,262,190)+H.bamboo(190,262,200)+H.bamboo(230,262,190),'50% 100%'),
 f:()=>G('bk',bo(140,130,130,110,'#e8c07a','#8a5a2c',4)+ln('M166 130V240M192 130V240M218 130V240M244 130V240','#8a5a2c',3)+ln('M136 154H274M136 216H274','#d9302c',4)),
 c:[.1,'[대나무(竹)]를 쪼개서',1.8,'옆으로 옆으로 {넓게(溥)} 엮고',3.6,'오늘 쓴 돈을 적어요',5.2,'꼼꼼한 {장부}예요'],q:[['f',2.4,'파리 3마리, 100원']],e:'이번 달도 적자…',x:4,
 r:()=>{pop('bm',.2);turn('bm',0,1,1.1);pop('bk',1.9);sf(1,2);turn('bk',1,3.2,1.8)}}),
炉:Q({b:'sn',p:['red','iron'],
 f:()=>G('st',bo(170,100,130,140,'#5d6976','#333',10)+bo(188,130,94,74,'#3a2a20','#333',6)+ln('M182 240v18M288 240v18M236 100V60','#333',9)+ci(272,168,5,'#ffd34d'))+G('fr',H.flame(234,196,.9)),
 c:[.1,'으슬으슬 추운 겨울날',1.6,'빨간 [불(火)]을 지피고',3.3,'{문(戸)}을 달아 닫으면',5.2,'따끈따끈한 {화로}예요'],q:[['f',.6,'오들오들…'],['f',2.4,'아, 따뜻해']],e:'고구마도 구워야지',
 r:()=>{sh.shake('f',.6,1,3);pop('st',.9);pop('fr',1.6);s('wind',1.7);sf(3,2.3);turn('fr',0,2.6,1);turn('st',1,3.4,1.4)}})
});

/* N1 Part 31 (殊殖艦輩奇慢鶴謀拍丈) — 2026-12-22 */
Object.assign(window.KTAKE,{
殊:Q({b:'gy',p:['iron','red'],
 f:()=>G('dt',ln('M130 250Q120 180 140 130M136 180l-26 -20M134 160l24 -24','#8d8d8d',8))+G('fl',flw(240,130,24,'#ee5a4c')+ln('M240 160V256M240 210q24 -4 30 -22','#3f8a3a',6)),
 c:[.1,'[죽음(歹)]처럼 바싹 마른 들판',1.9,'그 속에 딱 한 송이',3.4,'{붉게(朱)} 빛나는 꽃!',5.2,'정말 {특별하고 달라요}'],q:[['f',2.4,'어? 너만 피었네']],e:'특별한 아이야!',
 r:()=>{pop('dt',.2);turn('dt',0,1,1.1);pop('fl',2);s('ding',2.1);sf(2,2.2);turn('fl',1,3.4,1.5)}}),
殖:Q({b:'gr',p:['iron','leaf'],
 f:()=>G('lg',pa('M90 262V200Q130 188 170 200V262Z','#8a7a6a','#5a4a3a',5)+el(130,200,40,11,'#c9b49a','#5a4a3a',4))+G('k1',H.sprout(210,262,1.2),'50% 100%')+G('k2',H.sprout(250,262,1.5),'50% 100%')+G('k3',H.sprout(292,262,1.8),'50% 100%'),
 c:[.1,'나무가 [죽은(歹)] 자리에서',1.9,'싹이 하나, 둘, 셋!',3.5,'{곧게(直)} 자라 퍼지니',5.2,'자꾸자꾸 {불어나요}'],q:[['f',2.6,'또 났다, 또!']],e:'숲이 되겠는걸!',x:2,
 r:()=>{pop('lg',.2);turn('lg',0,1,1.1);pop('k1',1.8);pop('k2',2.2);pop('k3',2.6);sf(2,2.6);turn('k2',1,3.4,1.6);hide('k1',3.5);hide('k3',3.5)}}),
艦:Q({b:'wa',p:['iron','ink'],o:'OHAT',
 f:()=>G('sp',pa('M96 200H310L286 246H120Z','#8d9bb0','#4a5566',6)+bo(170,150,80,50,'#aab6c6','#4a5566',5)+bo(196,110,26,40,'#aab6c6','#4a5566',5)+ln('M250 170H300M209 110V80','#4a5566',8)+H.flag(212,96,.6,'#ee5a4c'))+G('wv',ln('M60 250q16 -12 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0','#2f78b8',6)),
 c:[.1,'뿌우— 커다란 [배(舟)]가',1.9,'망원경으로 바다를 살펴요',3.6,'빈틈없이 {감시하는(監)}',5.2,'늠름한 {군함}이에요'],q:[['f',2.2,'이상 무!']],e:'차렷, 경례!',
 r:()=>{fly('sp',[[-260,0],[-100,-4],[0,0]],.1,1.4,'ease-out');pop('wv',.1);s('wind',.4);sf(1,2);turn('sp',0,2.4,1.1);grow(1,3.3,1.7);hide('wv',4.4)}}),
輩:Q({b:'or',p:['violet','wood'],a:'C1',d:'C3',
 f:()=>[0,1,2].map(i=>G('c'+(i+5),H.car(120+i*80,250,.8,['#ee5a4c','#7cc8ff','#ffd34d'][i]))).join(''),
 c:[.1,'[수레(車)]가 부릉부릉',1.8,'한 대, 두 대, 세 대',3.4,'{양쪽으로 나란히(非)} 줄지어',5.2,'우리는 한 {무리}예요'],q:[['f',2.2,'다 같이 출발!']],e:'우린 한패다!',
 r:()=>{[0,1,2].forEach(i=>fly('c'+(i+5),[[-300,0],[0,0]],.2+i*.35,.8));hide('c5',2.6);hide('c7',2.6);turn('c6',1,2.5,1.2);grow(0,3.4,1.4)}}),
奇:Q({b:'vi',p:['red','violet'],
 f:()=>G('md',el(200,206,40,46,'#fff6dd','#b8a878',5)+pa('M110 160Q116 76 200 70Q284 76 290 160Q200 186 110 160Z','#c3a2f5','#6a45ad',6)+[[160,120,12],[210,100,14],[250,136,11]].map(q=>ci(q[0],q[1],q[2],'#fff')).join('')),
 c:[.1,'숲에서 발견한 [커다란(大)] 버섯',1.9,'이만하면 {옳다(可)}, 신기하다!',3.6,'보고 또 봐도',5.2,'참 {기이해요}'],q:[['f',1.2,'이게 버섯이야?'],['f',3.3,'집인 줄 알았네']],e:'오늘부터 내 집!',x:3,
 r:()=>{pop('md',.2);sh.puls('md',.8,.7);sf(2,1);turn('md',0,2.2,1.1);grow(1,3.4,1.2)}}),
慢:Q({b:'or',p:['red','violet'],o:'CROWN',a:'C1',
 f:()=>G('sf',pa('M176 180Q170 140 200 140H290Q316 140 312 180V240H176Z','#c3a2f5','#6a45ad',6)+pa('M170 190Q190 176 204 196H286Q300 176 320 190V240H170Z','#d9c4fa','#6a45ad',5)),
 c:[.1,'소파에 {축 늘어져(曼)}서는',1.8,'[마음(忄)]까지 게을러졌어요',3.6,'“물 떠 와!”',5.2,'참 {거만하네요}'],q:[['f',1,'난 귀하신 몸'],['f',3.4,'부채질도 좀 해!']],e:'네가 떠 마셔!',ew:'a',x:0,ax:5,
 r:()=>{pop('sf',.2);sf(6,.9);grow(0,1.6,1.2);turn('sf',1,3,1.7);sf(1,3.3)}}),
鶴:Q({b:'sky',p:['wool','red'],
 f:()=>G('cr',ln('M196 190L186 262M212 190L214 262','#e06a5a',5)+el(206,160,46,30,'#fff','#8d8d8d',5)+pa('M230 150Q280 140 276 176Q256 188 228 180Z','#333')+ln('M170 150Q130 130 150 90T140 50','#8d8d8d',17)+ln('M170 150Q130 130 150 90T140 50','#fff',9)+ci(142,46,15,'#fff','#8d8d8d',4)+pa('M130 38Q142 26 154 38Z','#ee5a4c')+pa('M130 44L98 52L130 54Z','#f0c060','#a87400',3)+ci(138,46,3,'#222')),
 c:[.1,'[높이 나는(隺)]',1.6,'하얗고 우아한 {새(鳥)}',3.3,'긴 다리로 사뿐히 내려앉은',5.2,'{학}이에요'],q:[['f',1.8,'다리 좀 봐, 길다!']],e:'내 다리랑 바꿀래?',
 r:()=>{fly('cr',[[-60,-250],[20,-90],[0,0]],.2,1.3);s('wind',.4);grow(0,1.8,1.6);turn('cr',1,3.3,1.8)}}),
謀:Q({b:'ni',p:['ink','violet'],a:'CV',ao:'OHAT',
 f:()=>G('mp',bo(186,120,110,80,'#fff6dd','#a87400',4)+ln('M200 180Q220 140 244 160T284 134','#d9302c',4)+ln('M276 128l14 12M290 128l-14 12','#d9302c',5)),
 c:[.1,'{아무(某)}도 없는 깊은 밤',1.8,'둘이서 소곤소곤',3.4,'[말(言)]을 맞추고 있네요',5.2,'무슨 {꾀}를 부리는 걸까요?'],q:[['a',1.2,'계획은 이래…','#6a45ad'],['f',3,'쉿! 들릴라']],e:'냉장고 푸딩 작전!',x:1,ax:1,
 r:()=>{pop('mp',.8);sa(1,1);turn('mp',1,1.9,1.6);grow(0,3.5,1.3);mv('a',[[0,0],[8,0],[0,0]],1.4,.8)}}),
拍:Q({b:'ye',p:['frog','wool'],a:'C1',
 f:()=>G('h1',H.hand(216,160,1.7,-14))+G('h2',H.hand(262,160,1.7,14)),
 c:[.1,'노래가 끝나자 [손(扌)]을 들어',1.8,'손바닥 {흰(白)} 쪽을 마주 대고',3.5,'짝! 짝! 짝!',5.2,'신나게 {손뼉을 쳐요}'],q:[['f',2.4,'짝짝짝!'],['a',3.6,'앙코르!','#2f78b8']],e:'한 곡 더!',
 r:()=>{grow(0,.2,1.1);pop('h1',1.3);pop('h2',1.3);[2,2.4,2.8].forEach(t=>{mv('h1',[[-16,0],[14,0],[-6,0]],t,.35);mv('h2',[[16,0],[-14,0],[6,0]],t,.35);s('thud',t+.12)});turn('h1',1,3.3,1.5);hide('h2',3.4)}}),
丈:Q({b:'be',p:['wood','skin'],
 f:()=>G('hd',H.hand(200,190,2,60))+G('ru',bo(108,100,184,18,'#ffe39a','#a87400',3)+[0,1,2,3,4,5,6,7,8].map(i=>ln(`M${118+i*20} 100v${i%2?7:12}`,'#a87400',3)).join('')),
 c:[.1,'자가 없던 옛날에는',1.6,'[손(乂)]을 쫙 펴서',3.2,'{한(一)} 뼘, 두 뼘 쟀어요',5.2,'키가 한 {장}이면 어른이지요'],q:[['f',2.4,'한 뼘, 두 뼘…']],e:'난 반 뼘이네',x:4,
 r:()=>{pop('hd',.8);mv('hd',[[-50,0],[0,-10],[50,0],[0,0]],1.2,1.3);sf(1,1.4);turn('hd',1,2.6,1.4);pop('ru',2.9);turn('ru',0,3.9,.9)}})
});

/* N1 Part 32 (寛覆胞隔浄没暇貞鑑陰) — 2026-12-22 */
Object.assign(window.KTAKE,{
寛:Q({b:'gr',p:['wood','wool'],
 m:()=>G('rf',pa('M100 116L200 50L300 116Z','#d98a4a','#7a4210',6),'50% 100%'),
 f:()=>G('gt',sheep(206,258,1.4)),
 c:[.1,'비를 피해 온 {산양(萈)}을',1.9,'“들어와, 들어와”',3.4,'[집(宀)] 안에 품어 주니',5.2,'참 {너그러워요}'],q:[['f',1.6,'어서 들어오렴']],e:'내 침대도 써~',
 r:()=>{pop('rf',.2);turn('rf',0,1.2,1);sh.side('gt',-240,.5,1.4);sf(1,1.5);turn('gt',1,3,2)}}),
覆:Q({b:'or',p:['violet','brown'],
 f:()=>G('bw',pa('M130 170H270Q262 240 200 242Q138 240 130 170Z','#fff','#b3581a',5)+el(200,170,70,14,'#ffab66','#b3581a',5))+G('sp',el(200,250,92,14,'#ffab66','#b3581a',3)),
 c:[.1,'[덮개(覀)]를 꾹 눌러 뒀는데',1.8,'앗! 손이 미끄러져',3.3,'홀라당 {되돌아(復)} 엎어지니',5.2,'그릇이 {뒤집혔어요}'],q:[['f',2.1,'안 돼애애!']],e:'내 저녁밥…',x:5,
 r:()=>{pop('bw',.2);grow(0,.5,1.1);A('bw',[0,30,180].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.8,.7);s('alert',1.9);s('thud',2.4);sf(2,1.9);pop('sp',2.4);turn('bw',1,3,1.8);hide('sp',4)}}),
胞:Q({b:'pk',p:['skin','violet'],o:'GLS',
 f:()=>G('ce',ci(236,150,58,'#ffd6e6','#c04a78',5)+ci(236,150,24,'#c3a2f5','#6a45ad',5)+[[210,120],[268,132],[258,184],[206,176]].map(q=>ci(q[0],q[1],5,'#ff8fae')).join('')),
 c:[.1,'우리 [몸(月)]을 크게 들여다보면',1.9,'말랑한 막이 핵을 {감싸고(包)}',3.6,'꼬물꼬물 살아 있는',5.2,'작은 {세포}가 있어요'],q:[['f',2.2,'우아, 움직인다!']],e:'내 안에 네가 있네',
 r:()=>{grow(0,.2,1.3);pop('ce',1.5);sh.puls('ce',2,1.1);sf(2,2);turn('ce',1,3.4,1.5)}}),
隔:Q({b:'gr',p:['leaf','iron'],a:'C1',
 m:()=>G('hl',hill(),'50% 100%'),
 f:()=>G('pt',pa('M194 150H290Q296 220 242 224Q188 220 194 150Z','#6b6b6b','#333',5)+ln('M206 220l-10 34M278 220l10 34M184 150H300','#333',8)),
 c:[.1,'이쪽엔 높은 [언덕(阝)]',1.7,'저쪽엔 커다란 {솥(鬲)}',3.4,'그 사이가 너무 멀어',5.2,'뚝 {떨어져} 있어요'],q:[['a',2.4,'국 좀 줘~!','#2f78b8']],e:'너무 멀어서 식겠다!',x:4,ax:5,
 r:()=>{pop('hl',.2);turn('hl',0,1,1.1);pop('pt',1.7);sf(1,2);turn('pt',1,3.3,1.6)}}),
浄:Q({b:'wa',p:['water','gold'],
 f:()=>G('ds',ci(236,150,50,'#fff','#5d6976',5)+ci(236,150,32,'#eef6ff','#9ec5e8',3))+G('st',[[216,136],[250,160],[230,172]].map(q=>el(q[0],q[1],10,7,'#a8763f')).join(''))+G('bb',[[196,110],[280,104],[290,190],[190,196],[262,86]].map(q=>ci(q[0],q[1],10,'#dff1ff','#7cc8ff',3)).join('')),
 c:[.1,'더러운 접시에 [물(氵)]을 붓고',1.8,'서로 {다투듯(争)} 박박!',3.5,'거품을 싹 헹구면',5.2,'반짝반짝 {깨끗해요}'],q:[['f',2.2,'뽀득뽀득!']],e:'얼굴이 비친다!',
 r:()=>{pop('ds',.1);pop('st',.2);grow(0,.6,1);pop('bb',1.8);sh.shake('ds',1.9,1.1,7);sh.shake('bb',1.9,1.1,9);s('splash',2);sf(1,1.9);hide('st',2.7);hide('bb',3.5);turn('ds',1,3.4,1.4)}}),
没:Q({b:'wa',p:['water','wood'],
 f:()=>G('st',ln('M236 60V150','#8a5a2c',16)+el(236,60,14,9,'#d9a066','#8a5a2c',4))+G('wv',pa('M150 180q18 -12 36 0t36 0t36 0t36 0t36 0V262H150Z','#a9d8f5','#2f78b8',5)),
 c:[.1,'깊은 [물(氵)]에',1.6,'{몽둥이(殳)}를 풍덩!',3.2,'꼬르륵, 꼬르륵…',5.2,'바닥까지 {빠졌어요}'],q:[['f',2.2,'앗, 떨어뜨렸다!']],e:'금도끼로 주세요!',
 r:()=>{grow(0,.2,1);pop('wv',.6);fly('st',[[0,-120],[0,40],[0,100]],1.6,.8,'ease-in');s('splash',2);sf(2,2);A('st',[1,0].map(o=>({opacity:o,transform:'translateY(100px)'})),2.4,.6);turn('wv',1,3.1,1.6)}}),
暇:Q({b:'ye',p:['gold','leaf'],
 f:()=>G('sn',H.sun(116,140,30))+G('hm',pa('M176 130Q240 220 306 130Q296 190 240 194Q186 190 176 130Z','#a9d88a','#4f7f45',5)+ln('M176 130V250M306 130V250','#8a5a2c',9)),
 c:[.1,'바쁜 [날(日)]들 사이에서',1.8,'잠깐 하루를 {빌려(叚)}',3.5,'해먹에 누워 뒹굴뒹굴',5.2,'달콤한 {여가}예요'],q:[['f',2.3,'아~ 좋다']],e:'아무것도 안 할래',ec:'#2f78b8',x:6,
 r:()=>{pop('sn',.2);turn('sn',0,1.1,1.1);pop('hm',1.8);wob('hm',2.2,3,1.2);sf(6,2.4);turn('hm',1,3.4,1.6)}}),
貞:Q({b:'vi',p:['violet','gold'],o:'CROWN',a:'CV',ao:'OHAT',
 f:()=>G('cb',ci(200,140,40,'#dcd0ff','#6a45ad',5)+ci(186,126,9,'#fff')+pa('M164 186H236L226 172H174Z','#a87400','#5e3a1c',4))+G('mn',[0,1,2,3].map(i=>H.coin(150+i*32,240,18)).join('')),
 c:[.1,'[점(卜)]쟁이가 말해요',1.7,'“{돈(貝)}을 내면 좋은 점괘를…”',3.5,'그래도 고개를 도리도리',5.2,'마음이 참 {곧아요}'],q:[['a',1.4,'복채를 더 내시게','#6a45ad'],['f',3.2,'싫은데요!']],e:'전 안 흔들려요',ax:5,
 r:()=>{pop('cb',.3);turn('cb',0,1.9,1);pop('mn',1.7);s('ding',1.8);turn('mn',1,3.1,1.6);mv('f',[[0,0,0],[0,0,-10],[0,0,10],[0,0,-10],[0,0,0]],3.1,.9)}}),
鑑:Q({b:'sky',p:['gold','ink'],
 f:()=>G('mr',el(250,146,46,58,'#e8f6ff','#a87400',9)+ln('M250 206V256','#a87400',11)+ln('M226 130l22 -26M232 156l40 -46','#fff',6)),
 c:[.1,'[쇠(金)]를 반들반들 닦아서',1.9,'내 모습을 비춰 {보는(監)}',3.6,'눈곱 뗐나, 단정한가',5.2,'옛날의 {거울}이에요'],q:[['f',2.4,'누가 이렇게 귀엽지?']],e:'나였네!',x:3,
 r:()=>{grow(0,.2,1.5);pop('mr',1.7);s('ding',2);wob('mr',2,4);sf(1,2);turn('mr',1,3.2,1.8)}}),
陰:Q({b:'gr',p:['leaf','ink','iron'],
 m:()=>G('hl',hill(),'50% 100%'),
 f:()=>G('sn',H.sun(250,70,28))+G('cl',H.cloud(244,110,1.5,'#b9c2d0','#6b7688'))+G('sd',el(240,256,70,12,'#7f9a72')),
 c:[.1,'햇볕 쨍쨍한 [언덕(阝)]에',1.7,'{이제(今)} 막 다가온',3.2,'먹[구름(云)]이 해를 가리니',5.2,'서늘한 {그늘}이 졌어요'],q:[['f',2.6,'휴, 살았다']],e:'낮잠 자기 딱 좋네',x:6,
 r:()=>{pop('hl',.1);pop('sn',.3);turn('hl',0,.9,1);fly('cl',[[-240,0],[0,0]],1.5,.9);pop('sd',2.3);hide('sn',2.6);hide('sd',3.6);grow(1,2.7,.9);turn('cl',2,3.4,1.4);sf(3,2.6)}})
});

/* N1 Part 33 (銘随烈尋稿丹啓丘棟壌) — 2026-12-22 */
Object.assign(window.KTAKE,{
銘:Q({b:'gy',p:['gold','red'],
 f:()=>G('pl',bo(190,110,116,90,'#e8c76a','#a87400',8)+[[200,120],[296,120],[200,190],[296,190]].map(q=>ci(q[0],q[1],4,'#a87400')).join('')+word(248,168,'카에룽','#8a5a00',26))+G('ch',ln('M300 80L262 140','#5d6976',9)),
 c:[.1,'번쩍이는 [쇠(金)]판에',1.8,'끌로 톡톡톡',3.3,'내 {이름(名)}을 파 넣어요',5.2,'지워지지 않게 {새겨요}'],q:[['f',2,'톡, 톡, 톡']],e:'천 년은 가겠지?',
 r:()=>{pop('pl',.2);grow(0,.7,1.4);pop('ch',1.7);mv('ch',[[0,0],[-6,10],[0,0],[-6,10],[0,0],[-6,10],[0,0]],1.9,1.2);[2.1,2.5,2.9].forEach(t=>s('tick',t));sf(1,1.9);hide('ch',3.2);turn('pl',1,3.3,1.5)}}),
随:Q({b:'gr',p:['leaf','brown','gold'],a:'C3',l:1,
 m:()=>G('hl',hill(),'50% 100%'),
 c:[.1,'앞에 가는 [언덕(阝)] 너머로',1.7,'먹을 게 {있대요(有)}!',3.2,'[길(辶)]을 따라 졸졸졸',5.2,'어디든 {따라가요}'],q:[['a',1.9,'꿀이 있대!','#a87400'],['f',3.4,'같이 가~!']],e:'난 네 그림자야',
 r:()=>{pop('hl',.1);turn('hl',0,.9,1);grow(2,1.8,1.1);grow(1,3.1,1.4);mv('f',[[0,0],[20,-12],[40,0],[20,-12],[0,0]],3.2,1.5);[3.3,3.8,4.3].forEach(t=>s('hop',t))}}),
烈:Q({b:'re',p:['iron','red'],
 f:()=>[0,1,2,3].map(i=>G('f'+(i+5),H.flame(126+i*50,262,1),'50% 100%')).join(''),
 c:[.1,'[불(灬)]이 화르르 붙더니',1.8,'{줄지어(列)} 옆으로, 옆으로',3.5,'무섭게 번져 나가요',5.2,'정말 {맹렬해요}!'],q:[['f',2,'앗, 뜨거워!','#a8322a']],e:'불이야, 불!',x:2,
 r:()=>{[0,1,2,3].forEach(i=>{pop('f'+(i+5),.2+i*.4);sh.puls('f'+(i+5),.7+i*.4,1);if(i!==1)hide('f'+(i+5),3)});s('wind',.6);sf(2,1.8);grow(0,2.2,1.4);turn('f6',1,3,1.1)}}),
尋:Q({b:'be',p:['skin','wood','red','brown'],o:'OHAT',T:7.4,z:5.7,
 f:()=>G('gl',ci(200,150,34,'#e8f6ff','#5d6976',8)+ln('M226 174L262 210','#8a5a2c',12))+G('ft',[[120,240],[160,250],[210,240],[250,250]].map(q=>el(q[0],q[1],9,5,'#b88a5a')).join('')),
 c:[.1,'잃어버린 신발 한 짝!',1.5,'[손(⺕)]으로 더듬어 보고',2.8,'{장인(工)}에게도 가 보고',3.9,'[입(口)]으로 물어보고',4.8,'또 {손(寸)}으로 뒤적뒤적',5.9,'열심히 {찾아요}'],q:[['f',.8,'어디 갔지?'],['f',3.7,'제 신발 봤어요?']],e:'신고 있었네!',x:3,
 r:()=>{pop('gl',.2);pop('ft',.6);mv('gl',[[-60,0],[50,20],[-20,40],[0,0]],.4,1.2);hide('gl',1.7);grow(0,1.5,.9);hide('ft',2.6);grow(1,2.7,.8);grow(2,3.7,.8);grow(3,4.6,.9)}}),
稿:Q({b:'fi',p:['gold','ink'],o:'GLS',
 f:()=>G('pp',[0,1,2,3].map(i=>paper(196+(i%2)*6,196-i*34,90,56,'')).join('')),
 c:[.1,'[볏짚(禾)]을 쌓아 올리듯',1.8,'쓰고 또 쓴 종이를',3.4,'{높이(高)} 높이 쌓아 올린',5.2,'작가님의 {원고}예요'],q:[['f',2.2,'마감이 내일이야!']],e:'한 장도 못 쓰겠어',x:4,
 r:()=>{grow(0,.2,1.3);sh.drop('pp',1.6);sf(5,2.2);turn('pp',1,3.2,1.7)}}),
丹:Q({b:'br',p:['brown','red'],o:'HELM',
 m:()=>G('cv',pa('M90 262V120Q120 50 200 50Q280 50 310 120V262Z','#a8835a','#5e3a1c',6)+pa('M130 262V150Q140 90 200 88Q260 90 270 150V262Z','#4a3424','#5e3a1c',5),'50% 100%'),
 f:()=>G('gm',pa('M200 120L232 144L220 180H180L168 144Z','#ee5a4c','#8f1d1a',5)+ln('M168 144H232M200 120L190 144L200 180L210 144Z','#ffb0a0',3)),
 c:[.1,'깊은 [광산(冂)] 속으로',1.8,'영차영차 들어갔더니',3.3,'{붉은 돌(丶)}이 반짝!',5.2,'새빨갛게 {붉어요}'],q:[['f',2.5,'찾았다, 보물!']],e:'딸기 맛은 아니네',x:4,
 r:()=>{pop('cv',.1);pop('gm',2);s('ding',2.1);sh.puls('gm',2.3,.7);sf(2,2.2);turn('cv',0,3,1.1);turn('gm',1,3.8,1.1)}}),
啓:Q({b:'ye',p:['wood','red','ink@112,244'],
 f:()=>G('dr',H.door(200,250,1.5)),
 c:[.1,'꽉 닫힌 [문(戸)] 앞에서',1.7,'똑똑똑 {두드리고(攵)}',3.2,'[입(口)]으로 “일어나!” 하니',5.2,'활짝 {열려요}'],q:[['f',1.9,'똑똑똑!'],['f',3.3,'해가 중천이야!']],e:'이제 눈 떴다!',
 r:()=>{pop('dr',.2);turn('dr',0,2.3,1);sf(1,1.7);[1.8,2.1,2.4].forEach(t=>s('thud',t));grow(1,2,1.1);grow(2,3.4,1)}}),
丘:Q({b:'sky',p:['leaf'],
 m:()=>G('h1',pa('M60 262Q100 150 170 150Q226 156 240 262Z','#a9d06a','#4f7f45',5)+pa('M190 262Q210 170 260 168Q316 172 336 262Z','#8fbf7a','#4f7f45',5),'50% 100%'),
 c:[.1,'저 멀리 볼록, 볼록',1.8,'[나지막한 두 봉우리]',3.5,'산이라기엔 조금 낮고',5.2,'뛰놀기 좋은 {언덕}이에요'],q:[['f',2,'데굴데굴 구르자!']],e:'어질어질~',x:4,
 r:()=>{pop('h1',.2);mv('f',[[0,0,0],[-60,-90,-180],[-110,-104,-360],[-40,-60,-180],[0,0,0]],1.7,1.6);s('hop',1.8);s('hop',2.6);turn('h1',0,3.1,1.6)}}),
棟:Q({b:'ye',p:['wood','red'],o:'HELM',
 f:()=>G('ho',pa('M160 130L240 70L320 130Z','#d98a4a','#7a4210',5)+ln('M180 132V256M300 132V256','#8a5a2c',10))+G('bm',ln('M150 132H330','#8a5a2c',15)+ln('M150 132H330','#d9a066',7)),
 c:[.1,'굵직한 [나무(木)] 하나를',1.7,'{동쪽(東)} 끝에서 서쪽 끝까지',3.5,'영차! 지붕에 걸면',5.2,'집을 받치는 {마룻대}예요'],q:[['f',2.2,'조금만 더 왼쪽!']],e:'집이 섰다!',
 r:()=>{grow(0,.2,1.1);pop('ho',.8);fly('bm',[[0,-180],[0,6],[0,0]],1.8,.7);s('thud',2.4);sf(2,2);turn('bm',1,3.2,1.6);hide('ho',3.4)}}),
壌:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('sl',pa('M60 262Q80 214 122 212Q170 214 186 262Z','#8a6a4a','#5a3f28',5)+[[100,240],[130,232],[150,250]].map(q=>ci(q[0],q[1],4,'#5a3f28')).join(''))+G('cr',pa('M250 262L228 176H272Z','#ffab66','#b3581a',5)+ln('M250 176q-20 -20 -22 -44M250 176V124M250 176q20 -20 22 -44','#4f9a3f',8)+ln('M238 200h18M244 220h14','#b3581a',3)),
 c:[.1,'까맣고 촉촉한 [흙(土)]이',1.8,'씨앗을 {도와(襄)} 주니',3.4,'이만한 당근이 쑥!',5.2,'기름진 {흙덩이}예요'],q:[['f',2.5,'나보다 크다!']],e:'잘 먹겠습니다~',
 r:()=>{pop('sl',.2);turn('sl',0,1.1,1.1);fly('cr',[[0,110],[0,-20],[0,0]],1.8,.6);sf(2,2.2);turn('cr',1,3.2,1.8)}})
});

/* N1 Part 34 (漫玄粘悟舗妊騰遂狂栃) — 2026-12-22 */
Object.assign(window.KTAKE,{
漫:Q({b:'wa',p:['water','violet'],
 f:()=>G('ct',pa('M206 120H262V170Q234 186 206 170Z','#fff','#5d6976',5)+ln('M262 130q22 2 20 18t-22 16','#5d6976',6))+G('pd',pa('M110 246Q120 226 180 232Q240 218 300 234Q340 250 290 260H130Q100 258 110 246Z','#7cc8ff','#2f78b8',4)),
 c:[.1,'앗! 컵을 엎질렀어요',1.8,'[물(氵)]이 주르륵 쏟아져',3.4,'{길게(曼)} 길게 퍼지더니',5.2,'사방으로 {흩어졌어요}'],q:[['f',1.5,'안 돼, 내 물!']],e:'강이 됐네…',x:4,
 r:()=>{pop('ct',.2);mv('ct',[[0,0,0],[0,10,-70]],.9,.4);s('alert',1);sf(2,1.1);pop('pd',1.3);A('pd',[.2,.7,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.3,1.2);s('splash',1.4);turn('pd',0,2.4,1);hide('ct',2.6);grow(1,3.2,1.7)}}),
玄:Q({b:'ni',p:['ink','violet'],
 g:()=>[60,110,180,250,310,350].map((x,i)=>H.star(x,34+(i*53)%110,5)).join(''),
 f:()=>G('st',H.star(200,180,16)),
 c:[.1,'밤에 고개를 들어 보면',1.7,'[머리(亠)] 위로 넓은 하늘',3.4,'별이 {가물가물(幺)}, 멀고 멀어',5.2,'온통 {검어요}'],q:[['f',2.3,'끝이 어디일까?']],e:'빨려들 것 같아',x:0,
 r:()=>{grow(0,.9,1.2);pop('st',2.4);sh.puls('st',2.7,.8,.25);turn('st',1,3.5,1.4)}}),
粘:Q({b:'be',p:['wool','orange'],
 f:()=>G('gl',pa('M196 110Q250 90 296 112Q310 170 292 210Q282 236 270 210Q262 190 250 214Q240 246 226 214Q214 190 204 206Q184 160 196 110Z','#ffe39a','#a87400',5)+ci(226,140,5,'#222')+ci(262,140,5,'#222')+ln('M234 158q10 8 20 0','#222',4)),
 c:[.1,'[쌀(米)]로 쑨 풀이',1.7,'손바닥에 {자리를 차지하고(占)}',3.5,'떼도 떼도 안 떨어져요',5.2,'정말 {끈끈해요}'],q:[['@246,84',2,'난 못 가~','#a87400']],e:'손이 안 떨어져!',x:2,
 r:()=>{grow(0,.2,1.2);sh.drop('gl',1.5);sf(1,2.2);A('gl',[1,1.15,1,1.15,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),2.3,1);turn('gl',1,3.4,1.5);mv('f',[[0,0],[10,0],[0,0],[10,0],[0,0]],2.4,1)}}),
悟:Q({b:'ye',p:['red','gold'],
 f:()=>G('bb',ci(236,120,40,'#ffe680','#a87400',5)+bo(222,158,28,22,'#c9d3de','#5d6976',4)+ln('M224 124l8 -14l8 14l8 -14','#a87400',4))+G('ry',ln('M236 62V44M284 84l16 -14M188 84l-16 -14M296 124h20','#e0a400',6)),
 c:[.1,'조용히 앉아 [마음(忄)]을 보니',2,'번쩍! 불이 켜져요',3.4,'“{나(吾)}는 바로 나로구나”',5.2,'큰 걸 {깨달았어요}'],q:[['f',.9,'나는 누구인가…']],e:'난 배고픈 거였어!',x:2,
 r:()=>{sf(6,.2);grow(0,.4,1.4);pop('bb',2);pop('ry',2.3);s('ding',2.1);sf(2,2.1);hide('ry',3.3);turn('bb',1,3.3,1.6)}}),
舗:Q({b:'or',p:['wood','red'],
 m:()=>G('sp',pa('M150 120L170 74H290L310 120Z','#ee5a4c','#8f1d1a',5)+bo(162,120,136,136,'#fff6dd','#8a5a2c',4)+pa('M150 120h32v14q-16 14 -32 0zM214 120h32v14q-16 14 -32 0zM278 120h32v14q-16 14 -32 0z','#fff','#8f1d1a',3)+pa('M182 120h32v14q-16 14 -32 0zM246 120h32v14q-16 14 -32 0z','#ee5a4c','#8f1d1a',3)+bo(180,154,60,50,'#dff1ff','#8a5a2c')+bo(252,160,32,96,'#c98b4f','#8a5a2c'),'50% 100%'),
 c:[.1,'작은 [집(舎)] 앞에',1.7,'물건을 {크게(甫)} 펼쳐 놓고',3.5,'“어서 오세요!”',5.2,'북적북적 {가게}예요'],q:[['f',2.4,'구경만 하고 가요!']],e:'첫 손님이다!',
 r:()=>{pop('sp',.2);turn('sp',0,1.5,1.4);sf(2,2.2);grow(1,3.2,1.6)}}),
妊:Q({b:'pk',p:['pink','violet'],
 f:()=>G('gi',girl(130,258,1.1)+ci(130,238,17,'#ff8fae','#a84a70',4))+G('hb',H.heart(256,130,1.4)),
 c:[.1,'동그란 배를 쓰담쓰담',1.8,'[여자(女)] 배 속에',3.3,'아이를 소중히 {짊어졌으니(壬)}',5.2,'기쁜 {임신}이에요'],q:[['f',1.8,'콩닥콩닥 들려!']],e:'축하드려요!',
 r:()=>{pop('gi',.2);pop('hb',1);sh.puls('hb',1.3,1.4,.18);turn('gi',0,2,1.1);sf(1,1.8);turn('hb',1,3.4,1.5);s('ding',5)}}),
騰:Q({b:'sky',p:['violet','brown'],
 f:()=>G('hs',horse(190,262,1.1))+G('ar2',ln('M250 220L290 160L310 176L340 90','#ee5a4c',8)+pa('M328 96L344 74L352 102Z','#ee5a4c')),
 c:[.1,'{나(朕)}를 태운 [말(馬)]이',1.8,'히히힝! 펄쩍!',3.4,'구름까지 뛰어오르듯',5.2,'값도 훌쩍 {올라요}'],q:[['@150,120',1.6,'히히힝!','#7a4f28'],['f',3.2,'배추가 만 원?!']],e:'너무 올랐어!',x:5,
 r:()=>{pop('hs',.2);mv('hs',[[0,0,0],[0,-70,-14],[0,-90,-6],[0,0,0]],1.5,1);s('hop',1.6);s('thud',2.4);pop('ar2',2);sf(2,1.8);grow(0,2.2,1.4);turn('hs',1,3.4,1.5);hide('ar2',4)}}),
遂:Q({b:'gr',p:['brown','orange'],l:1,
 f:()=>G('pg',pig(200,232,1.2))+G('fl',H.flag(316,250,1.4,'#ee5a4c')),
 c:[.1,'결승선까지 이어진 [길(辶)]',1.8,'{멧돼지(㒸)}처럼 우다다다!',3.4,'한눈팔지 않고 끝까지 달려',5.2,'드디어 {이뤄 냈어요}'],q:[['f',2.2,'돌진이다!']],e:'해냈다! 완주!',
 r:()=>{pop('fl',.1);grow(0,.3,1.5);fly('pg',[[-280,0],[-200,-8],[-120,0],[-60,-8],[0,0]],1.7,1.2,'linear');[1.9,2.2,2.5].forEach(t=>s('thud',t));sf(2,2);turn('pg',1,3.2,1.6)}}),
狂:Q({b:'re',p:['brown','gold'],
 f:()=>G('dg',`<g transform="translate(190 260) scale(1.6)">`+ln('M-22 -20V0M-8 -18V0M18 -18V0M30 -20V0','#7a4f28',10)+el(6,-34,36,20,'#c98b4f','#7a4f28',4)+ln('M40 -42Q58 -56 52 -70','#7a4f28',7)+ci(-34,-54,21,'#c98b4f','#7a4f28',4)+pa('M-54 -62q-10 6 -6 24l12 -12zM-16 -62q10 6 6 24l-12 -12z','#7a4f28')+ln('M-46 -60l8 8M-38 -60l-8 8M-30 -60l8 8M-22 -60l-8 8','#222',3)+pa('M-42 -46H-26Q-26 -34 -34 -34Q-42 -34 -42 -46Z','#d96a7a','#7a2a3a',2)+'</g>')+G('cr',pa('M106 150L100 116L122 132L136 108L150 132L172 116L166 150Z','#ffd34d','#a87400',5)),
 c:[.1,'어디서 [개(犭)] 한 마리가',1.8,'왕관을 쓰더니 {임금(王)} 행세!',3.5,'데굴데굴 멍멍 날뛰어요',5.2,'정말 {미쳤나} 봐요'],q:[['@200,90',2,'짐이 왕이멍!','#7a4f28']],e:'말려, 좀 말려!',x:2,
 r:()=>{pop('dg',.2);sh.drop('cr',1.3);sf(2,1.9);['dg','cr'].forEach(n=>mv(n,[[0,0,0],[0,-16,-6],[0,0,0],[0,-16,6],[0,0,0]],2,1));turn('dg',0,3,1.2);turn('cr',1,3.7,1.3)}}),
栃:Q({b:'gr',p:['wood','orange'],
 m:()=>G('tr',H.tree(200,262,1.7),'50% 100%'),
 f:()=>G('nu',[[140,90],[176,70],[214,84],[250,70],[262,106],[160,122],[232,124]].map(q=>ci(q[0],q[1],11,'#b0703a','#5e3a1c',4)+ci(q[0]-3,q[1]-3,3,'#e8c594')).join('')),
 c:[.1,'산에 커다란 [나무(木)] 한 그루',1.9,'동글동글 열매가',3.4,'{만(万)} 개나 열렸어요',5.2,'다람쥐도 좋아하는 {상수리}예요'],q:[['f',2.4,'구천구백구십구…']],e:'만! 다 셌다!',
 r:()=>{pop('tr',.2);pop('nu',1.7);sf(2,2);mv('nu',[[0,0],[0,4],[0,0]],2.3,.4);turn('tr',0,2.8,1.4);turn('nu',1,3.8,1.2)}})
});

/* N1 Part 35 (岐緯培衰艇屈淡抽披廷) — 2026-12-22 */
Object.assign(window.KTAKE,{
岐:Q({b:'gr',p:['leaf','brown'],
 m:()=>G('mt',mtn(130,220,130,150),'50% 100%'),
 f:()=>G('rd',ln('M240 262V190Q240 150 200 100M240 190Q246 150 296 100','#b88a5a',18)+ln('M240 262V190Q240 150 200 100M240 190Q246 150 296 100','#fff6dd',3)),
 c:[.1,'[산(山)]길을 한참 걷다 보니',1.9,'길이 두 개로 {갈라져요(支)}',3.6,'왼쪽일까, 오른쪽일까?',5.2,'여기는 {갈림길}이에요'],q:[['f',2.4,'어디로 가지?']],e:'집에 갈래!',x:4,
 r:()=>{pop('mt',.2);turn('mt',0,1.1,1.1);pop('rd',1.8);mv('f',[[0,0,0],[0,0,-8],[0,0,8],[0,0,0]],2.4,1);turn('rd',1,3.4,1.5)}}),
緯:Q({b:'vi',p:['red','violet'],
 f:()=>G('lm',[0,1,2,3,4].map(i=>ln(`M${196+i*26} 80V240`,'#c9b8ea',5)).join('')+ln('M180 78H316M180 242H316','#8a5a2c',9))+G('wf',[0,1,2,3].map(i=>ln(`M182 ${112+i*34}H314`,'#d9302c',6)).join('')),
 c:[.1,'덜컹덜컹 베틀 앞에 앉아',1.8,'[실(糸)]을 가로로 휙!',3.3,'{가죽(韋)}처럼 질기게 짜 넣는',5.2,'가로줄, {씨줄}이에요'],q:[['f',2.3,'왔다 갔다!']],e:'지구에도 있대, 위도!',
 r:()=>{pop('lm',.2);grow(0,1,1.4);fly('wf',[[-160,0],[0,0]],1.7,.8);s('thud',2.4);sf(1,1.8);turn('wf',1,3.1,1.8);hide('lm',3.3)}}),
培:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('mo',pa('M80 250Q90 204 128 202Q166 204 178 250Z','#a87a4a','#5a3f28',5))+G('sp',H.sprout(236,262,2),'50% 100%')+G('dr',H.drop(200,120,.9)+H.drop(236,104,.9)+H.drop(270,120,.9)),
 c:[.1,'뿌리 위에 [흙(土)]을 덮고',1.8,'물을 솔솔 뿌려 주며',3.4,'아기처럼 {북돋아(咅)} 주니',5.2,'무럭무럭 {북돋아 길러요}'],q:[['f',2.2,'쑥쑥 자라라~']],e:'벌써 이만큼!',
 r:()=>{pop('mo',.2);turn('mo',0,1.1,1);pop('sp',1.6);pop('dr',2);mv('dr',[[0,-20],[0,50]],2,.7);s('splash',2.2);hide('dr',2.7);sf(1,2);A('sp',[1,1.15,1.3].map(k=>({opacity:1,transform:`scale(${k})`})),2.5,.7);turn('sp',1,3.4,1.5)}}),
衰:Q({b:'gy',p:['violet','iron'],
 f:()=>G('ro',pa('M160 90L200 110L240 90L286 130L262 156L250 146V250H150V146L138 156L114 130Z','#b8a3d6','#6a45ad',5))+G('hl',pa('M172 150L186 166L200 150L216 168L230 152L226 190L206 180L190 194L176 184Z','#e6ebf5','#6a45ad',4)),
 c:[.1,'아끼던 [옷(衣)]을 꺼냈더니',1.9,'{한가운데(中)}가 너덜너덜',3.6,'색도 바래고 힘도 없고',5.2,'많이 {쇠했어요}'],q:[['f',2.4,'구멍이 뻥 났네']],e:'나도 늙었나 봐…',x:5,
 r:()=>{pop('ro',.2);pop('hl',1.8);s('sad',2);sf(5,2.2);turn('ro',0,2.7,1.5);turn('hl',1,3.8,1.2)}}),
艇:Q({b:'wa',p:['wood','red'],
 f:()=>G('bt',pa('M90 200H310Q290 240 250 240H130Q104 236 90 200Z','#ee5a4c','#8f1d1a',5)+pa('M196 190V80L280 180Z','#fff','#8d8d8d',5)+ln('M196 200V70','#8a5a2c',8))+G('wv',ln('M50 246q16 -12 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0','#2f78b8',6)),
 c:[.1,'물 위를 쌩! [배(舟)] 한 척',1.8,'{조정(廷)}에 소식을 전하러',3.5,'바람처럼 날렵하게 가는',5.2,'작은 {배}예요'],q:[['f',1.4,'비켜요, 비켜!']],e:'벌써 도착했네!',x:2,
 r:()=>{pop('wv',.1);fly('bt',[[-320,0],[-160,-10],[0,0]],.2,1,'ease-out');s('wind',.3);s('splash',1);turn('bt',0,2,1.3);grow(1,3.2,1.6);hide('wv',4)}}),
屈:Q({b:'or',p:['ink','red'],
 m:()=>G('cv',pa('M70 262V90Q140 50 200 52Q280 54 330 96V262H262V200Q230 176 196 200V262Z','#c9b49a','#76603f',6),'50% 100%'),
 c:[.1,'나가는 문이 너무 낮아요',1.8,'[몸(尸)]을 잔뜩 숙여야',3.4,'겨우 {나갈(出)} 수 있으니',5.2,'허리를 {굽혀요}'],q:[['f',1.2,'쿵! 아야!']],e:'키가 커서 문제야',x:3,
 r:()=>{pop('cv',.1);mv('f',[[0,0],[-60,0],[-40,0]],.9,.5);s('thud',1.2);sf(5,1.3);turn('cv',0,1.8,1.4);mv('f',[[-40,0,0],[-60,14,-30],[-20,14,-30],[0,0,0]],2.6,1.6);grow(1,3.3,1.5)}}),
淡:Q({b:'wa',p:['water','orange'],
 f:()=>G('fr',H.flame(236,236,1.9),'50% 100%')+G('pt',ln('M170 90q-14 -12 -30 0M182 100l24 22M176 112l14 30M196 92l30 14','#2f78b8',6)),
 c:[.1,'시뻘건 [불꽃(炎)]에',1.7,'{물(氵)}을 솨아 부으니',3.4,'빛이 스르르 옅어져',5.2,'은은하고 {맑아졌어요}'],q:[['f',2.2,'불 꺼라, 솨아!']],e:'딱 좋은 색이네',
 r:()=>{pop('fr',.2);sh.puls('fr',.6,.9);pop('pt',1.6);s('splash',1.7);grow(0,1.7,1.1);sf(1,1.8);A('fr',[1,.6].map(o=>({opacity:o,transform:`scale(${o})`})),2.2,.9);hide('pt',2.8);turn('fr',1,3.3,1.6)}}),
抽:Q({b:'ye',p:['frog','violet'],
 f:()=>G('bx',bo(196,170,100,80,'#ff8fae','#a84a70',4)+word(246,220,'?','#fff',40)+el(246,170,34,9,'#7a2a4a'))+G('tk',bo(228,96,38,70,'#fff','#a87400',4)+word(247,140,'1등','#d9302c',17)),
 c:[.1,'뽑기 통에 [손(扌)]을 쑥 넣고',1.9,'두근두근 휘휘 저어',3.4,'거기서 {나온(由)} 종이를',5.2,'쏙! {뽑았어요}'],q:[['f',1.6,'제발, 제발…']],e:'1등이다, 1등!',x:2,
 r:()=>{pop('bx',.2);grow(0,.7,1.2);sh.shake('bx',1.8,.8,4);fly('tk',[[0,80],[0,-10],[0,0]],2.6,.5);s('ding',2.9);sf(2,2.9);turn('tk',1,3.7,1.4);hide('bx',3.7)}}),
披:Q({b:'br',p:['frog','brown'],a:'C1',
 f:()=>G('sk',pa('M190 100Q220 90 246 104Q272 90 304 100Q296 130 310 160Q300 200 306 226Q270 214 246 230Q222 214 186 226Q194 190 182 160Q196 130 190 100Z','#c98b4f','#7a4f28',5)+[[220,140],[266,130],[240,176],[282,184],[212,194]].map(q=>el(q[0],q[1],9,6,'#7a4f28')).join('')),
 c:[.1,'돌돌 말아 온 걸 풀어',1.7,'두 [손(扌)]으로 확!',3.3,'멋진 {가죽(皮)}을 펼쳐 보이니',5.2,'활짝 {헤쳐} 보여 줘요'],q:[['f',2.2,'짜잔! 어때?'],['a',3.5,'우아, 멋지다!','#2f78b8']],e:'가짜 가죽이야~',
 r:()=>{grow(0,.3,1.2);pop('sk',1.6);A('sk',[.1,.6,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.7,.7);s('wind',1.8);sf(2,1.9);sa(2,2.6);turn('sk',1,3.4,1.5)}}),
廷:Q({b:'ye',p:['brown','violet'],a:'CV',ao:'CROWN',aw:1,
 f:()=>G('sc',bo(196,110,110,60,'#fff6dd','#a87400',4)+ci(196,140,9,'#ee5a4c','#8f1d1a',4)+ci(306,140,9,'#ee5a4c','#8f1d1a',4)+word(251,148,'임무','#5e3a1c',22)),
 c:[.1,'임금님 앞으로 [길게 걸어(廴)]',1.9,'무거운 임무를 받아',3.5,'어깨에 {짊어지는(壬)} 곳',5.2,'신하들이 모인 {조정}이에요'],q:[['a',1.8,'그대에게 맡기노라','#6a45ad']],e:'예이, 받들겠나이다!',x:3,
 r:()=>{grow(0,.3,1.5);[.5,.9,1.3].forEach(t=>s('hop',t));pop('sc',1.9);mv('f',[[0,0,0],[0,2,-20],[0,2,-20],[0,0,0]],2.3,.9);turn('sc',1,3.4,1.5)}})
});

/* N1 Part 36 (錦准奨浸剰胆繊駒虚霊) — 2026-12-22 */
Object.assign(window.KTAKE,{
錦:Q({b:'ye',p:['gold','red'],
 f:()=>G('sk',pa('M196 90H300V230Q274 216 248 230Q222 244 196 230Z','#ee5a4c','#8f1d1a',5)+[[222,124],[272,118],[246,160],[220,196],[276,190]].map(q=>flw(q[0],q[1],8,'#ffd34d')).join('')),
 c:[.1,'반짝이는 [금(金)]실을 뽑아',1.8,'한 올 한 올 수를 놓아',3.4,'곱게 짠 {비단(帛)}이니',5.2,'눈부신 {비단}이에요'],q:[['f',2.4,'눈이 부셔!']],e:'임금님 옷 같아!',
 r:()=>{grow(0,.2,1.4);fly('sk',[[90,-60],[0,0]],1.7,.7);wob('sk',2.4,4);sf(2,2.2);turn('sk',1,3.2,1.8)}}),
准:Q({b:'sn',p:['water','brown'],
 f:()=>G('ic',pa('M60 262L90 236H330L350 262Z','#dff1ff','#7cc8ff',5))+G('bi',H.bird(236,190,1.6,'#c98b4f')),
 c:[.1,'꽁꽁 언 [얼음(冫)] 위에',1.8,'{새(隹)} 한 마리가 앉았어요',3.4,'“이 정도면 건너도 되겠다!”',5.2,'하고 {승인해} 줘요'],q:[['@236,120',3,'통과, 짹!','#7a4f28']],e:'믿어도 되는 거지?',x:4,
 r:()=>{pop('ic',.1);grow(0,.6,.9);fly('bi',[[100,-160],[20,-20],[0,0]],1.5,.9);mv('bi',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],2.4,.8);s('tick',2.5);s('tick',2.9);turn('bi',1,3.7,1.4);hide('ic',4)}}),
奨:Q({b:'ye',p:['wood','red'],a:'CV',ao:'HELM',
 f:()=>G('md',pa('M176 60L200 110L224 60Z','#7cc8ff','#2f78b8',4)+ci(200,134,30,'#ffd34d','#a87400',5)+H.star(200,134,16,'#fff')),
 c:[.1,'늠름한 [장수(将)]님이 나타나',1.9,'어깨를 툭툭, 메달을 걸어 주고',3.6,'{크게(大)} 칭찬해 주니',5.2,'더 하고 싶게 {장려해요}'],q:[['a',1.6,'자네, 훌륭하네!','#6a45ad']],e:'더 열심히 할게요!',
 r:()=>{sh.drop('md',1);s('ding',1.6);sf(2,1.8);turn('md',0,2.3,1.6);grow(1,3.7,1.1);mv('f',[[0,0],[0,-20],[0,0],[0,-20],[0,0]],2.2,1.1)}}),
浸:Q({b:'wa',p:['water','skin','ink@320,122','red'],
 f:()=>G('tb',pa('M150 170H300L288 250H162Z','#a9d8f5','#2f78b8',5))+G('hd',H.hand(222,130,1.5,180)),
 c:[.1,'대야에 [물(氵)]을 받아 놓고',1.6,'{손(⺕)}을 넣을까 말까',2.9,'[덮개(冖)] 같은 거품을 헤치고',4.2,'{손(又)}을 쑤욱!',5.4,'따뜻하게 {잠겼어요}'],q:[['f',2.2,'앗, 뜨거…'],['f',4.1,'어, 시원하다']],e:'나도 들어갈래!',
 r:()=>{pop('tb',.2);grow(0,.6,1);pop('hd',1.3);mv('hd',[[0,-30],[0,30],[0,-20],[0,40]],1.5,1.1);s('splash',1.9);turn('hd',1,2.6,.9);grow(2,3.3,.6);hide('tb',3.6);grow(3,4,1)}}),
剰:Q({b:'or',p:['wood','iron'],
 f:()=>G('cg',[0,1,2,3].map(i=>bo(110+(i%2)*56,216-Math.floor(i/2)*44,52,40,['#ffd34d','#ff8fae','#7cc8ff','#a9d88a'][i],'#5e3a1c',4)).join('')+bo(138,128,52,40,'#ee5a4c','#8f1d1a',4))+G('kn',knf(276,150,1.6,0)),
 c:[.1,'수레에 짐이 잔뜩 [올라탔어요(乗)]',2,'{칼(刂)}로 싹둑 잘라 내도',3.6,'아직도 이만큼이나!',5.2,'너무 많아 {남아요}'],q:[['f',2.6,'잘라도 또 있어!']],e:'누가 좀 가져가~',x:4,
 r:()=>{sh.drop('cg',.2);turn('cg',0,1.5,1.3);pop('kn',1.9);mv('kn',[[0,0],[0,24],[0,-10],[0,24],[0,0]],2.1,.8);s('thud',2.3);s('thud',2.7);sf(1,2);turn('kn',1,3.5,1)}}),
胆:Q({b:'gr',p:['skin','gold'],
 f:()=>G('gb',pa('M112 96Q148 92 150 130Q156 190 124 208Q92 200 98 150Q102 126 112 96Z','#7fae4a','#4a6a24',5)+ci(116,148,4,'#222')+ci(136,148,4,'#222')+ln('M118 162q8 8 16 0','#222',3))+G('sn',H.sun(250,170,30)+ln('M196 214H306','#a87400',7)),
 c:[.1,'우리 [몸(月)]속의 초록 주머니',1.9,'{아침(旦)}마다 씩씩하게 일어나',3.6,'무서운 것도 척척 막아 주는',5.2,'든든한 {쓸개}예요'],q:[['@126,80',1.8,'나만 믿어!','#4a6a24']],e:'담력 하면 나지!',
 r:()=>{pop('gb',.2);sh.puls('gb',.7);turn('gb',0,2.4,1);fly('sn',[[0,70],[0,0]],1.8,.9);turn('sn',1,3.5,1.3)}}),
繊:Q({b:'gr',p:['red','leaf'],o:'GLS',
 f:()=>G('lk',[0,1,2,3,4,5,6].map(i=>ln(`M${200+i*15} 256Q${196+i*15} 170 ${190+i*20} 92`,'#5fae52',4)).join('')),
 c:[.1,'밭에서 {부추(韱)}를 뽑아 보니',1.9,'가늘고 가늘어요',3.4,'그처럼 얇은 [실(糸)]이니',5.2,'눈에 안 보일 만큼 {가늘어요}'],q:[['f',2.2,'머리카락인가?']],e:'바늘에 안 들어가!',x:4,
 r:()=>{pop('lk',.2);wob('lk',.8,5);sf(1,1.9);turn('lk',1,2.1,1.8);grow(0,3.5,1.4)}}),
駒:Q({b:'gr',p:['brown','wood'],
 f:()=>G('hs',horse(180,262,.75))+G('sg',pa('M206 256L214 176L250 146L286 176L294 256Z','#e8c07a','#8a5a2c',5)+word(250,226,'角','#333',36)),
 c:[.1,'작고 귀여운 [말(馬)]이 깡충깡충',2,'장기판에서는 {글귀(句)}를 새겨',3.7,'딱! 한 칸 앞으로',5.2,'{망아지}이자 장기말이에요'],q:[['f',2.6,'장군이요!']],e:'한 판 더 둘래?',
 r:()=>{pop('hs',.2);mv('hs',[[0,0],[-14,-20],[-28,0],[-14,-20],[0,0]],.6,1);s('hop',.7);s('hop',1.1);turn('hs',0,1.7,1.3);sh.drop('sg',2.1);sf(1,2.4);turn('sg',1,3.6,1.3)}}),
虚:Q({b:'gy',p:['orange','brown'],
 f:()=>G('tg',ci(190,130,48,'#ffab66','#7a4210',5)+ci(152,92,14,'#ffab66','#7a4210',5)+ci(228,92,14,'#ffab66','#7a4210',5)+ln('M190 86v18M174 88v12M206 88v12M146 128h16M148 144h14M234 128h-16M232 144h-14','#7a4210',6)+ci(172,122,5,'#222')+ci(208,122,5,'#222')+el(190,146,18,13,'#fff')+el(190,140,7,5,'#d06a70')+ln('M182 152q8 8 16 0','#222',3))+G('hl',pa('M70 262Q100 196 150 196Q190 200 204 262ZM190 262Q220 206 262 206Q310 212 330 262Z','#b88a5a','#6a4a2c',5)),
 c:[.1,'어슬렁어슬렁 [호랑이(虍)]가',1.8,'한 바퀴 돌고 지나간',3.3,'{언덕(业)} 위엔 개미 한 마리 없이',5.2,'텅 {비었어요}'],q:[['@190,72',1,'어흥!','#7a4210']],e:'다들 어디 갔지?',x:4,
 r:()=>{pop('hl',.1);fly('tg',[[-240,0],[-100,-10],[0,0]],.2,1);s('alert',1);sf(5,1);turn('tg',0,2.1,1.2);turn('hl',1,3.4,1.5)}}),
霊:Q({b:'ni',p:['water','violet'],a:'CR',
 f:()=>G('rn',H.rain(200,90,150))+G('gh',pa('M160 246V190Q160 150 200 150Q240 150 240 190V246Q226 232 214 246Q200 232 186 246Q174 232 160 246Z','#fff','#6a45ad',5)+ci(188,188,5,'#222')+ci(212,188,5,'#222')+el(200,204,6,8,'#222')),
 c:[.1,'[비(雨)]를 내려 달라고',1.7,'{무당(亚)}이 덩실덩실 춤추니',3.4,'하얀 무언가가 스르륵',5.2,'{신령}님이 오셨어요'],q:[['a',1.6,'비를 내려 주소서~','#a8322a'],['@200,130',3,'불렀느냐…','#6a45ad']],e:'지, 진짜 왔다!',x:2,ax:2,
 r:()=>{pop('rn',.6);grow(0,.5,1.4);mv('a',[[0,0,-14],[0,-10,14],[0,0,-14],[0,-10,14],[0,0,0]],1.2,1.5);hide('rn',2.2);fly('gh',[[0,60],[0,-6],[0,0]],2.5,.8);sf(2,2.9);turn('gh',1,3.8,1.3)}})
});

/* N1 Part 37 (悔諭惨虐翻墜沼据徐搭) — 2026-12-22 */
Object.assign(window.KTAKE,{
悔:Q({b:'gy',p:['red','ink'],
 f:()=>G('cl',bo(200,90,90,100,'#fff','#8d8d8d',5)+bo(200,90,90,24,'#ee5a4c','#8f1d1a',5)+word(245,168,'매일','#5d6976',30)),
 c:[.1,'그때 왜 그랬을까…',1.7,'{매번(毎)} 떠오르는 생각이',3.4,'[마음(忄)]에 콕 걸려',5.2,'자꾸 {뉘우쳐요}'],q:[['f',.8,'그 푸딩, 내가 먹었어'],['f',3.3,'미안해…']],e:'다음엔 나눠 먹을게',x:5,
 r:()=>{sf(5,.6);pop('cl',1.4);A('cl',[0,-8,0,-8,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.8,.8);s('tick',1.9);s('tick',2.3);turn('cl',1,2.6,1.3);grow(0,3.7,1.2)}}),
諭:Q({b:'or',p:['ink','brown'],a:'C2',o:'GLS',
 f:()=>G('ck',H.clock(240,130,34)),
 c:[.1,'화내지 않고 [말(言)]로',1.8,'“게임은 한 시간만 하자”',3.4,'{차근차근(俞)} 이야기해',5.2,'부드럽게 {타일러요}'],q:[['f',1.6,'이제 자야겠지?'],['a',3.2,'네에…','#c04a78']],e:'착하지, 착해',ax:1,
 r:()=>{grow(0,.2,1.5);pop('ck',1.8);sf(1,1.6);s('tick',2.1);s('tick',2.5);turn('ck',1,3,1.8);mv('a',[[0,0,0],[0,2,16],[0,0,0]],3.2,.7)}}),
惨:Q({b:'gy',p:['red','iron'],
 f:()=>G('ht',H.heart(226,100,3))+G('ck',ln('M196 96L216 130L200 160M226 100L222 140L236 176M260 96L244 132L262 160','#5a1010',7)),
 c:[.1,'시험지를 받아 든 순간',1.7,'[마음(忄)]이 쩍, 쩍, 쩍!',3.3,'{세(参)} 갈래로 찢어지니',5.2,'너무 {참혹해요}'],q:[['f',.7,'0… 점?']],e:'엄마한텐 비밀이야',x:5,
 r:()=>{pop('ht',.3);sf(2,.7);sf(5,1.5);grow(0,1,1.2);pop('ck',1.7);[1.7,2,2.3].forEach(t=>s('thud',t));s('sad',2.5);sh.shake('ht',1.7,.8);hide('ck',3.2);turn('ht',1,3.2,1.6)}}),
虐:Q({b:'re',p:['orange','red'],a:'C1',
 f:()=>G('tg',ci(200,120,46,'#ffab66','#7a4210',5)+ci(164,84,13,'#ffab66','#7a4210',5)+ci(236,84,13,'#ffab66','#7a4210',5)+ln('M200 78v16M184 80v12M216 80v12M158 118h14M242 118h-14','#7a4210',6)+ln('M176 100l14 8M224 100l-14 8','#222',5)+ci(184,114,5,'#222')+ci(216,114,5,'#222')+pa('M180 134H220L212 152H188Z','#8f1d1a','#5a1010',3)+pa('M184 134l5 9l5 -9zM206 134l5 9l5 -9z','#fff'))+G('cw',ln('M150 200Q160 230 146 256M186 200Q196 230 182 256M222 200Q232 230 218 256','#d9302c',8)),
 c:[.1,'무서운 [호랑이(虍)]가',1.7,'날카로운 {발톱(⺕)}을 세우고',3.4,'약한 친구를 괴롭혀요',5.2,'참 {모질어요}'],q:[['@200,62',.9,'크아앙!','#a8322a'],['a',2.6,'그만해!','#2f78b8']],e:'괴롭히면 안 돼!',x:2,ax:5,
 r:()=>{pop('tg',.2);sa(5,1);turn('tg',0,2.2,1.3);pop('cw',1.7);s('thud',1.8);sh.shake('a',2,1,4);turn('cw',1,3.5,1.2)}}),
翻:Q({b:'sky',p:['brown','iron'],
 f:()=>G('bd',H.bird(230,130,1.9,'#7cc8ff')),
 c:[.1,'[차례(番)]로 줄을 서서',1.8,'{날개(羽)}를 활짝 펴고',3.4,'하늘에서 휙! 휙! 뒤집으며',5.2,'신나게 {날아요}'],q:[['f',2.6,'공중제비다!']],e:'나도 뒤집을래!',
 r:()=>{grow(0,.2,1.6);fly('bd',[[140,-100],[0,0]],1.3,.7);A('bd',[0,-180,-360,-540,-720].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),2,1.4);s('wind',2);s('wind',2.7);sf(2,2.4);turn('bd',1,3.5,1.4);mv('f',[[0,0,0],[0,-50,-180],[0,0,-360]],5.6,.7)}}),
墜:Q({b:'sky',p:['ink','brown'],nf:0,
 f:()=>G('bs',H.bird(120,70,.8,'#7cc8ff')+H.bird(170,50,.8,'#ffd34d')+H.bird(220,70,.8,'#ff8fae')),
 c:[.1,'하늘을 날던 새 [무리(隊)]가',1.9,'졸다가 그만 스르르…',3.4,'{땅(土)}으로 쿵!',5.2,'모두 {떨어졌어요}'],q:[['@170,110',.9,'쿨쿨…','#2f78b8'],['f',2.6,'어어, 조심해!']],e:'잠은 집에서 자렴',x:4,
 r:()=>{fly('bs',[[-200,0],[0,0]],.1,.8);mv('bs',[[0,0,0],[0,20,10],[0,170,40]],1.7,1,'ease-in');s('thud',2.6);s('alert',1.9);sf(2,2);hide('bs',2.9);grow(0,2.2,1.8);grow(1,3.7,1.1)}}),
沼:Q({b:'gr',p:['water','leaf'],
 f:()=>G('pn',el(230,220,92,34,'#6fa88a','#3a6a50',5)+el(200,212,20,8,'#8ccb6c','#3f8a3a',3)+el(258,226,20,8,'#8ccb6c','#3f8a3a',3)+ci(230,204,5,'#cfe8dc')+ci(246,196,4,'#cfe8dc')),
 c:[.1,'졸졸 흐르던 [물(氵)]을',1.8,'“이리 와, 이리 와” {불러(召)}',3.5,'한데 모아 고이게 하니',5.2,'질퍽한 {늪}이 됐어요'],q:[['f',2.1,'물아, 이리 모여!']],e:'여기가 내 고향!',
 r:()=>{grow(0,.2,1.1);pop('pn',1.7);A('pn',[.3,.7,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.7,1.1);s('splash',1.9);sf(1,1.9);turn('pn',1,3.4,1.5)}}),
据:Q({b:'or',p:['frog','wood'],
 f:()=>G('tv2',H.tv(240,190,1.4,'')),
 c:[.1,'무거운 짐을 [손(扌)]으로 들고',1.9,'여기 둘까, 저기 둘까',3.4,'딱 {살(居)} 자리를 정해서',5.2,'쿵! {일하기} 좋게 놓았어요'],q:[['f',1.6,'영차, 어디 두지?']],e:'움직이지 마!',
 r:()=>{grow(0,.2,1.1);pop('tv2',1);mv('tv2',[[0,-20],[40,-30],[-40,-30],[0,-20],[0,0]],1.4,1.5);s('thud',2.8);sf(1,1.5);turn('tv2',1,3.3,1.5)}}),
徐:Q({b:'gr',p:['ink','leaf'],
 f:()=>G('sn',`<g transform="translate(236 256)">`+pa('M-70 0Q-74 -30 -60 -56M-50 -58','none')+pa('M-72 0Q-78 -14 -66 -20Q-60 -50 -74 -56Q-60 -70 -48 -54Q-44 -28 -24 -16H60Q50 0 40 0Z','#f0d9a0','#8a7a3a',5)+ln('M-70 -60L-78 -82M-58 -62L-54 -84','#8a7a3a',5)+ci(-70,-54,3.5,'#222')+ci(10,-42,38,'#c98b4f','#7a4f28',5)+ln('M10 -42q10 -8 14 4t-14 16t-26 -14t20 -30t36 14','#7a4f28',5)+'</g>'),
 c:[.1,'바쁠 것 하나 없는 오후',1.7,'{여유(余)} 있게 느릿느릿',3.4,'한 발짝 [걷고(彳)] 쉬고',5.2,'아주 {천천히} 가요'],q:[['f',2.4,'달팽이야, 같이 가']],e:'네가 더 빠르네…',x:4,
 r:()=>{fly('sn',[[90,0],[50,0],[0,0]],.2,2.6,'linear');mv('f',[[0,0],[-6,0],[-12,0],[0,0]],1.8,2);turn('sn',1,3.1,1.5);grow(0,3.9,1.2)}}),
搭:Q({b:'ye',p:['frog','red'],
 f:()=>G('cr',H.car(240,250,1.7,'#7cc8ff'))+G('bg4',H.bag(226,172,.8)+H.bag(262,176,.7,'#ee5a4c')),
 c:[.1,'여행 가는 날! [손(扌)]으로',1.8,'가방을 {팥(荅)}알처럼 차곡차곡',3.5,'지붕까지 싣고 나서',5.2,'부릉, {타고} 떠나요'],q:[['f',2.3,'하나 더, 하나 더!']],e:'내 자리가 없네?!',x:2,
 r:()=>{grow(0,.2,1.1);fly('cr',[[180,0],[0,0]],.9,.8);sh.drop('bg4',2);sf(2,2.2);hide('bg4',3.5);turn('cr',1,3.4,1.5)}})
});

/* N1 Part 38 (盾滝軌妨擦鯨荘諾雷漂) — 2026-12-22 */
Object.assign(window.KTAKE,{
盾:Q({b:'re',p:['iron','ink'],a:'CR',ao:'ANG',
 f:()=>G('ey',H.eye(210,206,1.4))+G('sd',pa('M140 90Q200 96 210 66Q220 96 280 90V170Q272 230 210 250Q148 230 140 170Z','#c9d3de','#5d6976',7)+H.star(210,156,26))+G('ar2',H.arrow(90,120,136,140)),
 c:[.1,'화살이 슝! 날아와요',1.7,'[눈(目)] 앞을 척 {가려(𠂆)} 주는',3.6,'커다랗고 튼튼한 것',5.2,'든든한 {방패}예요'],q:[['a',.7,'받아라!','#a8322a'],['f',2.1,'어림없지!']],e:'휴, 살았다',ax:5,
 r:()=>{pop('ey',.2);sh.drop('sd',.9);fly('ar2',[[-60,0],[0,0]],1.3,.4);s('thud',1.6);mv('ar2',[[0,0,0],[-20,80,60]],1.7,.5);hide('ar2',2.1);turn('sd',0,2.7,1.3);turn('ey',1,3.7,1.2)}}),
滝:Q({b:'gr',p:['water','leaf'],
 f:()=>G('cl',pa('M160 60H330V90H300V262H190V90H160Z','#a8835a','#5e3a1c',5)+pa('M200 74H290V262H200Z','#a9d8f5','#2f78b8',4)+ln('M218 84V250M244 80V254M270 84V250','#fff',6)),
 c:[.1,'쏴아아— 하얀 [물(氵)]줄기가',1.9,'하늘에서 내려온 {용(竜)}처럼',3.6,'절벽 아래로 콸콸 쏟아지니',5.2,'시원한 {폭포}예요'],q:[['f',2.2,'물 마사지다~']],e:'득음할 것 같아!',
 r:()=>{pop('cl',.2);s('splash',.4);s('splash',1.4);sh.shake('cl',.6,1.4,2);grow(0,.9,1.2);turn('cl',1,3,2)}}),
軌:Q({b:'br',p:['wood','red'],
 f:()=>G('tr',ln('M60 244H340M60 256H340','#8a6a4a',5))+G('wg',bo(150,160,110,50,'#d9a066','#7a4f28',5)+ci(178,226,24,'#fff6dd','#8a5a2c',7)+ci(236,226,24,'#fff6dd','#8a5a2c',7)+ln('M178 204V248M156 226H200M236 204V248M214 226H258','#8a5a2c',4)),
 c:[.1,'덜컹덜컹 [수레(車)]가 지나가요',2,'한 번, 두 번… {아홉(九)} 번!',3.7,'땅에 두 줄이 깊이 패니',5.2,'{바퀴 자국}이 남았어요'],q:[['f',2.4,'일곱, 여덟, 아홉!']],e:'이 길로만 가네!',
 r:()=>{pop('tr',.8);fly('wg',[[-300,0],[-100,-4],[0,0]],.1,1.1,'linear');mv('wg',[[0,0],[40,-3],[-40,0],[40,-3],[0,0]],1.3,1.2);[.4,1,1.6,2.1].forEach(t=>s('hop',t));turn('wg',0,2.6,1.4);grow(1,3.5,1.4)}}),
妨:Q({b:'pk',p:['pink','red'],
 f:()=>G('gi',girl(130,262,1.1)+ln('M104 214L70 190M156 214L190 190','#f7d0aa',11))+G('no',ci(250,140,40,'#fff','#d9302c',10)+ln('M224 114L276 166','#d9302c',10)),
 c:[.1,'두 팔을 벌린 [여자(女)]아이가',1.9,'동서남북 {사방(方)}을 막고',3.6,'“못 지나가!”',5.2,'자꾸 {방해해요}'],q:[['@130,110',1.4,'여긴 안 돼!','#c04a78'],['f',3,'화장실 급한데!']],e:'제발 비켜 줘!',x:5,
 r:()=>{pop('gi',.2);mv('gi',[[0,0],[-20,0],[20,0],[-20,0],[0,0]],.6,1.2);pop('no',1.8);s('alert',1.9);turn('gi',0,2.4,1.2);turn('no',1,3.5,1.3);sh.shake('f',3.2,.9,3)}}),
擦:Q({b:'wa',p:['frog','violet'],o:'GLS',
 f:()=>G('wn',bo(190,90,116,130,'#dff1ff','#8a5a2c',5)+ln('M248 90V220M190 155H306','#8a5a2c',5)+el(216,122,14,9,'#b8a878')+el(276,190,16,9,'#b8a878'))+G('cl',pa('M206 120Q226 104 246 118L252 144Q230 156 208 146Z','#ff8fae','#a84a70',4)),
 c:[.1,'뿌연 유리창 앞에서',1.6,'구석구석 {살피며(察)}',3.3,'[손(扌)]으로 쓱싹쓱싹',5.2,'깨끗이 {문질러요}'],q:[['f',2.2,'여기 얼룩 발견!']],e:'유리 없는 줄 알겠다!',
 r:()=>{pop('wn',.2);pop('cl',1.4);mv('cl',[[0,0],[40,30],[0,50],[50,66],[0,0]],1.7,1.4);s('wind',1.8);s('wind',2.4);sf(1,1.8);hide('cl',3);turn('wn',1,2.9,1.8);grow(0,3.7,1.1)}}),
鯨:Q({b:'wa',p:['ink','wood'],
 f:()=>G('wh',pa('M70 190Q76 110 180 108Q270 110 300 168Q320 166 328 136Q344 140 340 160Q352 156 356 168Q344 196 306 204Q260 236 170 234Q80 232 70 190Z','#6fa8dc','#2f5f93',6)+pa('M80 200Q150 214 220 206Q200 230 160 232Q90 230 80 200Z','#eaf4ff')+ci(116,172,6,'#222')+ln('M80 196Q110 206 140 196','#2f5f93',4))+G('sp',ln('M170 104V74M170 78q-22 -26 -36 -6M170 78q22 -26 36 -6','#6fb6e8',8)),
 c:[.1,'바다에서 불쑥! [물고기(魚)]일까?',2,'{서울(京)}만큼 커다란 몸집에',3.7,'물을 푸우— 뿜는',5.2,'바로 {고래}예요'],q:[['f',2,'섬인 줄 알았어!']],e:'어흥 말고 푸우~',x:2,
 r:()=>{fly('wh',[[-360,40],[-120,10],[0,0]],.1,1.1);s('splash',.6);pop('sp',1.5);s('splash',1.6);sf(2,1.4);hide('sp',2.6);turn('wh',0,2.4,1.5);grow(1,3.6,1.4)}}),
荘:Q({b:'gr',p:['leaf','wood'],
 m:()=>G('vl',H.house(206,250,1.6)+H.tree(96,262,.8)+H.tree(300,262,.7),'50% 100%'),
 c:[.1,'[풀(艹)] 내음 가득한 숲속에',1.9,'{씩씩하게(壮)} 우뚝 선',3.5,'커다란 별장 한 채',5.2,'참 {씩씩하고 장엄해요}'],q:[['f',2,'누구 집이지?']],e:'내 거면 좋겠다…',x:4,
 r:()=>{pop('vl',.2);grow(0,1.2,1.2);sf(2,2);turn('vl',1,2.9,1.8)}}),
諾:Q({b:'ye',p:['ink','gold'],a:'C1',
 f:()=>G('ok',ci(240,140,42,'none','#d9302c',10)),
 c:[.1,'“오늘 저녁은 피자 어때?”',1.8,'나도 [말(言)]했어요, 좋다고!',3.5,'{같은(若)} 생각이니까',5.2,'바로 {허락해요}'],q:[['a',.6,'피자 먹을래?','#2f78b8'],['f',2.3,'당연하지!']],e:'네 판 시키자!',
 r:()=>{grow(0,1.3,1.4);pop('ok',2.3);s('ding',2.4);sf(3,2.3);turn('ok',1,3.2,1.8);mv('a',[[0,0],[0,-16],[0,0],[0,-16],[0,0]],2.7,.9)}}),
雷:Q({b:'gy',p:['water','gold'],
 f:()=>G('cl',H.cloud(200,90,1.5,'#b9c2d0','#6b7688')+H.rain(200,130,130))+G('bo',H.bolt(206,190,1.6)),
 c:[.1,'주룩주룩 [비(雨)]가 오는데',1.7,'갑자기 번쩍!',3,'{밭(田)} 한가운데로 우르릉 쾅!',5.2,'무서운 {우레}예요'],q:[['f',2.1,'으악, 내 귀!','#a8322a']],e:'배꼽 숨겨!',x:2,
 r:()=>{pop('cl',.1);s('splash',.4);turn('cl',0,1,1.2);pop('bo',1.8);A('bo',[1,.2,1,.2,1].map(o=>({opacity:o})),1.9,.6);s('thud',1.9);s('alert',2);sf(2,1.9);turn('bo',1,2.9,1.6);sh.shake('p1',4.5,.6)}}),
漂:Q({b:'wa',p:['water','wood'],
 f:()=>G('nt',bo(200,150,84,54,'#fff','#8d8d8d',4)+ln('M214 168H270M214 186H254','#c4c4c4',4))+G('wv',pa('M100 200q18 -12 36 0t36 0t36 0t36 0t36 0t36 0V256H100Z','#a9d8f5','#2f78b8',4)),
 c:[.1,'[물(氵)] 위에 종이 한 장',1.7,'글씨가 적힌 {쪽지(票)}네요',3.4,'이리로 둥실, 저리로 둥실',5.2,'하염없이 {떠다녀요}'],q:[['f',2.1,'누가 보낸 거지?']],e:'“살려 줘”래…',x:4,
 r:()=>{pop('wv',.1);fly('nt',[[-120,0],[-60,-8],[0,0]],.4,1.2);mv('nt',[[0,0,0],[14,-8,5],[-14,0,-5],[0,0,0]],1.7,1.4);grow(0,1,1.1);s('splash',.4);turn('nt',1,3.1,1.7);hide('wv',3.4)}})
});

/* N1 Part 39 (懐勘栽拐駄添冠斜浪亜) — 2026-12-22 */
Object.assign(window.KTAKE,{
懐:Q({b:'vi',p:['red','violet'],
 f:()=>G('bx',bo(186,160,120,76,'#c98b4f','#7a4f28',5)+pa('M180 160L200 130H292L312 160Z','#d9a066','#7a4f28',5)+H.heart(246,176,.9)),
 c:[.1,'다락방에서 낡은 상자를 발견!',1.9,'[마음(忄)]속 깊이',3.4,'{품어(褱)} 두었던 옛날 물건들',5.2,'참 {그리워요}'],q:[['f',1.2,'아기 때 신던 신발!']],e:'올챙이라 발이 없었지',x:4,
 r:()=>{pop('bx',.2);wob('bx',.7,5);sf(2,1.1);grow(0,1.7,1.2);turn('bx',1,2.9,2);sf(6,3.2)}}),
勘:Q({b:'be',p:['wood','red'],o:'GLS',
 f:()=>G('ab',bo(120,110,150,90,'#fff6dd','#8a5a2c',6)+[0,1,2].map(i=>ln(`M126 ${132+i*24}H264`,'#8a5a2c',3)+[0,1,2,3,4].map(k=>ci(140+k*22+(k>i+1?16:0),132+i*24,8,'#ee5a4c','#8f1d1a',2)).join('')).join('')),
 c:[.1,'복잡한 계산이 산더미!',1.7,'눈이 빠지게 {심하게(甚)}',3.4,'있는 [힘(力)]을 다 써서',5.2,'하나하나 {헤아려요}'],q:[['f',2.1,'타닥, 타닥, 탁!']],e:'어? 또 틀렸네…',x:4,
 r:()=>{pop('ab',.2);[1.8,2.1,2.4,2.7].forEach(t=>s('tick',t));sh.shake('ab',1.8,1,3);sf(1,1.8);turn('ab',0,2.8,1.4);grow(1,3.8,1)}}),
栽:Q({b:'gr',p:['iron','wood'],o:'HELM',
 f:()=>G('pt',pa('M108 210H192L182 262H118Z','#ffab66','#b3581a',5))+G('tr',ln('M150 210V130','#8a5a2c',9)+ci(150,110,32,'#5fae52','#3f7f35',5)+ci(120,136,18,'#5fae52','#3f7f35',4)+ci(180,136,18,'#5fae52','#3f7f35',4))+G('sc',ln('M250 100L300 180M300 100L250 180','#5d6976',8)+ci(244,192,12,'none','#ee5a4c',7)+ci(306,192,12,'none','#ee5a4c',7)),
 c:[.1,'작은 [나무(木)] 한 그루를 들고',2,'가위로 싹둑싹둑 {다듬어(𢦏)}',3.7,'화분에 꼭꼭 눌러',5.2,'정성껏 {심어요}'],q:[['f',2.4,'싹둑, 싹둑!']],e:'이발 끝!',
 r:()=>{pop('pt',.2);sh.drop('tr',.4);pop('sc',1.9);A('sc',[1,.8,1,.8,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),2.1,.9);[2.2,2.6].forEach(t=>s('tick',t));sf(1,2);turn('sc',0,3,1.3);turn('tr',1,3.7,1.2);hide('pt',3.9)}}),
拐:Q({b:'ni',p:['frog','violet'],a:'CV',ao:'OHAT',l:0,
 f:()=>G('cd',ln('M240 200V150','#fff',7)+ci(240,124,30,'#ff8fae','#a84a70',5)+ln('M240 124q14 -10 14 6t-24 8t-10 -26t32 -4','#fff',5)),
 c:[.1,'수상한 [손(扌)]이 까딱까딱',1.8,'“사탕 줄게, 이리 온”',3.3,'가족과 {헤어지게(另)} 하려는',5.2,'나쁜 {꾐}이에요!'],q:[['a',1.7,'사탕 줄까?','#6a45ad'],['f',3.4,'모르는 사람은 안 돼!']],e:'도와주세요!!',x:2,ax:5,
 r:()=>{sa(1,.7);grow(0,.6,1.1);pop('cd',1.7);wob('cd',2,10);turn('cd',1,3.1,1.7);s('alert',3.4);sf(2,3.4);mv('f',[[0,0],[14,0]],3.4,.3);mv('f',[[14,0],[0,0]],4.8,.3)}}),
駄:Q({b:'be',p:['brown','red'],
 f:()=>G('hs',horse(180,262,1))+G('bg5',H.bag(196,166,1)+H.bag(232,170,.8,'#7cc8ff')+H.bag(208,130,.8,'#ffd34d')+H.bag(214,98,.6,'#ff8fae')),
 c:[.1,'터벅터벅 걷는 [말(馬)] 등에',1.9,'짐을 {크게(太)} 쌓아 올렸더니',3.6,'전부 쓸모없는 것들뿐…',5.2,'그래도 영차, {실어요}'],q:[['f',2.4,'이것도 가져가야지']],e:'돌멩이는 왜 샀지?',x:4,
 r:()=>{pop('hs',.2);sh.drop('bg5',1.6);mv('hs',[[0,0],[0,8],[0,0]],2.1,.4);turn('hs',0,2.7,1.3);turn('bg5',1,3.5,1.4)}}),
添:Q({b:'wa',p:['water','ink','red'],a:'C2',
 f:()=>G('cp',pa('M196 160H270L260 236H206Z','#dff1ff','#5d6976',5)+pa('M199 190H267L260 234H207Z','#7cc8ff'))+G('dr',H.drop(232,120,1.2)),
 c:[.1,'목마른 친구의 컵에 [물(氵)]을 또르르',1.9,'{하늘(天)}만큼 큰',3.2,'[마음(㣺)]도 한 방울 똑!',5.2,'정성을 {더해요}'],q:[['f',2.7,'사랑 한 방울!'],['a',4,'더 맛있네!','#c04a78']],e:'이게 바로 비법!',
 r:()=>{pop('cp',.2);grow(0,.5,1.1);s('splash',.8);grow(1,1.8,1.1);fly('dr',[[0,-90],[0,60]],2.6,.5,'ease-in');s('tick',3);hide('dr',3.1);turn('cp',2,3.4,1.2)}}),
冠:Q({b:'ye',p:['violet','ink','skin'],a:'CV',
 f:()=>G('cr',pa('M126 104L116 54L158 82L190 44L222 82L264 54L254 104Z','#ffd34d','#a87400',6)+ci(190,86,8,'#ee5a4c','#8f1d1a',3))+G('hd',H.hand(274,160,1.2,-20)),
 c:[.1,'올해의 {으뜸(元)}을 뽑았어요',1.8,'[손(寸)]으로 조심조심 들어',3.4,'머리에 {덮어(冖)} 씌우니',5.2,'번쩍이는 {갓}이에요'],q:[['a',1,'내가 일등?!','#6a45ad']],e:'잘 어울려!',
 r:()=>{grow(1,.3,1.3);pop('cr',1.7);pop('hd',1.8);['cr','hd'].forEach(n=>mv(n,[[30,-20],[10,-30],[0,0]],1.9,.8));sf(1,1.9);turn('hd',2,2.8,1);turn('cr',0,3.6,1);s('ding',4.4);sa(2,3.8)}}),
斜:Q({b:'fi',p:['ink','wood'],
 f:()=>G('ms',pa('M190 110H300L290 190H200Z','#d9a066','#7a4f28',5)+pa('M190 110Q246 78 300 110Z','#f3d77a','#a87400',4)+ln('M300 130L336 112','#7a4f28',9))+G('gn',[[176,190],[166,214],[184,226],[152,236],[196,244],[170,250]].map(q=>el(q[0],q[1],5,3.5,'#f3d77a','#a87400',2)).join('')),
 c:[.1,'{말(斗)}에 곡식을 가득 담아',1.8,'한 톨도 [남김(余)]없이',3.4,'자루에 좌르륵 부으려면',5.2,'옆으로 {비스듬히} 기울여요'],q:[['f',2.4,'좌르르르~']],e:'앗, 너무 기울였다',x:4,
 r:()=>{pop('ms',.2);A('ms',[0,-14,-48].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.4,.8);pop('gn',2);mv('gn',[[10,-40],[0,0]],2,.5);s('wind',2);grow(0,2.6,1.3);turn('ms',1,3.4,1.2);hide('gn',3.4)}}),
浪:Q({b:'wa',p:['water','leaf'],w:0,
 f:()=>G('wv',pa('M130 262Q150 150 230 110Q300 90 320 150Q290 130 262 156Q240 190 290 210Q330 226 350 262Z','#7cc8ff','#2f78b8',5)+ln('M320 150q-10 14 -24 8M262 156q-14 4 -16 18','#fff',6)),
 c:[.1,'철썩! 커다란 [물(氵)]결이',1.8,'타고 노니 기분이 {좋아(良)}',3.4,'정처 없이 둥둥 떠도는',5.2,'넘실넘실 {물결}이에요'],q:[['f',1.8,'파도타기다!']],e:'어디까지 온 거야?',x:4,
 r:()=>{fly('wv',[[-300,0],[-100,0],[0,0]],.1,1.2);s('splash',.6);s('splash',1.4);mv('f',[[0,0],[0,0],[-30,-120],[-80,-140],[-30,-90],[0,0]],.2,2.6);sf(2,1);grow(0,1.6,1.1);turn('wv',1,3,1.8)}}),
亜:Q({b:'ye',p:['iron'],a:'C3',
 f:()=>G('pd',bo(110,190,64,72,'#c9d3de','#5d6976',4)+bo(174,150,64,112,'#ffd34d','#a87400',4)+bo(238,210,64,52,'#d9a066','#7a4f28',4)+word(142,236,'2','#5d6976',34)+word(206,206,'1','#a87400',40)+word(270,248,'3','#7a4f28',28)),
 c:[.1,'달리기 시합이 끝났어요',1.7,'[으뜸 다음] 자리,',3.3,'일등 바로 뒤에 선',5.2,'두 번째, {버금}이에요'],q:[['a',1.4,'내가 일등!','#a87400'],['f',2.9,'아깝다, 이등…']],e:'이등도 대단해!',
 r:()=>{pop('pd',.2);sa(3,1.3);sf(5,1.8);turn('pd',0,2.8,2);s('ding',4.6)}})
});

/* N1 Part 40 (詐壇勲魔酬紫紋卸欄逸) — 2026-12-22 */
Object.assign(window.KTAKE,{
詐:Q({b:'vi',p:['ink','violet'],a:'CV',ao:'OHAT',
 f:()=>G('pt',pa('M226 110H262V130L286 176Q290 220 244 222Q198 220 202 176L226 130Z','#c3a2f5','#6a45ad',5)+ln('M222 108H266','#8a5a2c',9)+word(244,192,'만병통치','#fff',15)),
 c:[.1,'솔깃한 [말(言)]로 다가와서',1.8,'{잠깐(乍)}이면 부자가 된대요',3.5,'알고 보니 그냥 맹물!',5.2,'감쪽같이 {속였어요}'],q:[['a',1.6,'오늘만 만 원!','#6a45ad'],['f',3.2,'하나 주세요!']],e:'이거 그냥 물이잖아!',x:2,ax:5,
 r:()=>{grow(0,.3,1.4);pop('pt',1.8);sh.puls('pt',2.1,.6);sa(1,1.7);turn('pt',1,3.3,1.5);s('alert',5.2)}}),
壇:Q({b:'or',p:['brown','violet'],
 f:()=>G('st',bo(180,226,140,34,'#c98b4f','#7a4f28',4)+bo(198,194,104,34,'#d9a066','#7a4f28',4)+bo(216,162,68,34,'#e8c07a','#7a4f28',4),'50% 100%')+G('mc',ln('M250 162V110','#5d6976',6)+ci(250,100,12,'#333')),
 c:[.1,'[흙(土)]을 한 층, 두 층 쌓고',1.9,'다들 {믿음직(亶)}하게',3.5,'우러러볼 수 있게 높인',5.2,'연설하는 {단}이에요'],q:[['f',2.4,'아아, 마이크 시험 중']],e:'에, 그러니까… 끝!',
 r:()=>{grow(0,.2,1.2);pop('st',.8);s('thud',1);pop('mc',1.8);turn('st',1,3.1,1.8);hide('mc',3.4)}}),
勲:Q({b:'gy',p:['iron','red'],o:'HELM',
 f:()=>G('sm',[[130,110,30],[176,84,36],[226,100,32],[160,140,30],[210,146,30]].map(q=>ci(q[0],q[1],q[2],'#c4ccd6','#8d97a6',4)).join(''))+G('md',pa('M236 70L262 120L288 70Z','#ee5a4c','#8f1d1a',4)+ci(262,146,28,'#ffd34d','#a87400',5)+H.star(262,146,15,'#fff')),
 c:[.1,'자욱한 [연기(熏)] 속에서도',1.8,'{힘(力)}을 내 끝까지 싸워',3.5,'번쩍! 훈장을 받았어요',5.2,'빛나는 {공}이에요'],q:[['f',.9,'콜록, 돌격!']],e:'가문의 보물이야!',
 r:()=>{pop('sm',.2);sh.shake('sm',.6,1.2,5);turn('sm',0,1.8,1.5);sh.drop('md',2);s('ding',2.6);sf(2,2.6);turn('md',1,3.7,1.1)}}),
魔:Q({b:'ni',p:['leaf','violet'],
 f:()=>G('hm',[104,140,176,212,248,284].map(x=>ln(`M${x} 262V150`,'#7a8a3a',6)+ln(`M${x} 200q-14 -4 -16 -18M${x} 180q14 -4 16 -18`,'#a9bd5a',5)).join(''),'50% 100%')+G('dv',ci(206,180,40,'#c3a2f5','#6a45ad',5)+pa('M174 154L160 118L192 142ZM238 154L252 118L220 142Z','#ee5a4c','#8f1d1a',4)+ln('M182 168l16 8M230 168l-16 8','#222',5)+ci(192,182,5,'#222')+ci(220,182,5,'#222')+pa('M188 198H224L206 210Z','#8f1d1a')),
 c:[.1,'우거진 [삼(麻)]밭에서',1.6,'부스럭부스럭…',2.9,'{귀신(鬼)}이 불쑥 나타났어요!',5.2,'심술쟁이 {마귀}예요'],q:[['@206,110',2.4,'으흐흐흐!','#6a45ad'],['f',3.5,'으악, 엄마!']],e:'간식으로 봐주세요',x:4,
 r:()=>{pop('hm',.1);sh.shake('hm',.7,1.3,4);s('wind',.8);turn('hm',0,1.7,1.5);fly('dv',[[0,90],[0,-10],[0,0]],2,.5);s('alert',2.2);sf(2,2.2);turn('dv',1,3.5,1.5)}}),
酬:Q({b:'or',p:['gold','leaf'],a:'C3',
 f:()=>G('bt',pa('M228 80H252V116Q280 130 280 160V230H200V160Q200 130 228 116Z','#fff','#5d6976',5)+bo(210,160,60,40,'#ffd34d','#a87400',4)+word(240,188,'酒','#a8322a',24)),
 c:[.1,'[술(酉)]잔을 건네며 “한잔 받게”',2,'{고을(州)} 사람끼리 주거니 받거니',3.8,'고마운 마음을 돌려주니',5.2,'은혜를 {갚아요}'],q:[['f',1,'한잔 받으시게'],['a',2.8,'이번엔 내가!','#a87400']],e:'사실은 식혜야!',
 r:()=>{pop('bt',.2);wob('bt',.7,12);grow(0,1.4,1.2);sf(1,.9);sa(1,2.7);turn('bt',1,2.9,1.9)}}),
紫:Q({b:'vi',p:['ink','violet'],
 f:()=>G('pt',pa('M126 190H274L262 256H138Z','#6b6b6b','#333',5)+el(200,190,74,14,'#a56be0','#6a45ad',5))+G('sp',H.spool(200,120,1.2,'#fff')),
 c:[.1,'{이(此)} 하얀 [실(糸)]을',1.7,'가지즙에 퐁당 담갔다가',3.2,'쏙 꺼내 보니',5.2,'고운 {자줏빛}이 됐어요'],q:[['f',1.9,'퐁당!']],e:'손도 보라색 됐어!',x:2,
 r:()=>{pop('pt',.2);pop('sp',.5);mv('sp',[[0,0],[0,70],[0,70]],1.4,.6);s('splash',1.7);hide('sp',2);grow(0,1.9,1.2);turn('pt',1,3,1.9)}}),
紋:Q({b:'re',p:['red','ink'],
 f:()=>G('fn',ci(242,150,56,'#fff','#8f1d1a',5)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 242 150)">`+el(242,122,13,19,'#ee5a4c','#8f1d1a',3)+'</g>').join('')+ci(242,150,8,'#ffd34d','#a87400',3)),
 c:[.1,'바늘에 [실(糸)]을 꿰어',1.7,'한 땀 한 땀 {글자(文)}처럼',3.4,'예쁜 꽃을 수놓으니',5.2,'우리 집 {무늬}예요'],q:[['f',2.1,'앗, 손가락 찔렸다']],e:'가문의 상징이지!',
 r:()=>{grow(0,.2,1.4);pop('fn',1.6);sh.spin('fn',1.7,1.3,72);sf(1,1.7);turn('fn',1,3.2,1.8)}}),
卸:Q({b:'or',p:['wood','ink','red'],
 f:()=>G('bg6',H.bag(150,120,1.5)+H.bag(150,60,1,'#7cc8ff')),
 c:[.1,'무거운 짐을 진 채 [한낮(午)]까지 걷다가',1.9,'이제 그만! {멈추고(止)}',3.5,'[털썩 앉아(卩)]',5.2,'짐을 모두 {풀어요}'],q:[['f',2.2,'더는 못 가…']],e:'아이고, 시원하다!',
 r:()=>{pop('bg6',.2);sf(5,.9);turn('bg6',0,1.1,1.3);grow(1,2.3,1);s('thud',2.4);grow(2,3.5,1);mv('f',[[0,0],[0,-14],[0,6],[0,0]],3.5,.6);s('thud',3.8)}}),
欄:Q({b:'sky',p:['wood','red'],
 f:()=>G('fn',ln('M176 130H330M176 220H330','#8a5a2c',9)+[0,1,2,3,4,5].map(i=>ln(`M${190+i*26} 110V262`,'#c98b4f',9)).join('')),
 c:[.1,'높은 다리 위에 서면 아찔!',1.8,'[나무(木)]를 촘촘히 세워',3.4,'떨어지지 않게 {가로막은(闌)}',5.2,'튼튼한 {난간}이에요'],q:[['f',1.1,'으, 너무 높아!']],e:'이제 안 무섭지',
 r:()=>{sf(5,.8);sh.shake('f',.9,.8,3);grow(0,1.6,1.1);fly('fn',[[0,140],[0,-6],[0,0]],1.8,.7);s('thud',2.4);turn('fn',1,3.1,2)}}),
逸:Q({b:'gr',p:['brown','wool'],l:1,
 f:()=>G('rb',`<g transform="translate(226 220)">`+el(0,-26,44,28,'#fff','#888',4)+ci(48,-52,22,'#fff','#888',4)+el(36,-92,8,28,'#fff','#888',4)+el(56,-92,8,28,'#fff','#888',4)+ci(56,-56,3.6,'#222')+ci(-44,-30,11,'#fff','#888',4)+el(-20,0,20,8,'#fff','#888',4)+el(28,0,16,8,'#fff','#888',4)+'</g>'),
 c:[.1,'잡았다! 싶었는데',1.5,'{토끼(兔)}가 폴짝폴짝',3.2,'[길(辶)]을 따라 쌩 하니',5.2,'멀리 {달아났어요}'],q:[['f',.7,'잡았… 어?'],['f',3.3,'거기 서!']],e:'너무 빨라…',x:4,
 r:()=>{fly('rb',[[-60,0],[-30,-40],[0,0]],.4,.8);s('hop',.6);mv('rb',[[0,0],[16,-34],[0,0],[16,-34],[0,0]],1.4,1);s('hop',1.5);s('hop',2);turn('rb',1,2.5,1.6);grow(0,3.3,1.5);sf(1,3.2)}})
});

/* N1 Part 41 (涯拓瓶獄尚阜彫穏顕巧) — 2026-12-22 */
Object.assign(window.KTAKE,{
涯:Q({b:'sky',p:['water','brown'],
 f:()=>G('cl',pa('M190 80H340V262H214Q226 220 206 190Q222 150 196 120Z','#b88a5a','#6a4a2c',6)+pa('M190 80H340V98H196Z','#8fbf7a','#4f7f45',4))+G('wv',ln('M70 240q16 -12 32 0t32 0t32 0t32 0M70 256q16 -12 32 0t32 0t32 0t32 0','#2f78b8',6)),
 c:[.1,'파도치는 [물(氵)]을 따라가니',1.9,'깎아지른 {벼랑(厓)}이 우뚝!',3.6,'더는 갈 곳이 없는',5.2,'땅끝, {물가}예요'],q:[['f',2.3,'여기가 끝이구나']],e:'바다야, 안녕!',
 r:()=>{pop('wv',.2);s('splash',.4);turn('wv',0,1,1.1);pop('cl',1.7);s('thud',1.9);turn('cl',1,3.2,1.8)}}),
拓:Q({b:'be',p:['frog','stone'],o:'HELM',
 f:()=>G('st',H.stone(230,250,1.7)+H.stone(280,254,1.2)+H.stone(250,206,1.2)),
 c:[.1,'돌투성이 거친 땅!',1.7,'[손(扌)]으로 하나씩 하나씩',3.4,'{돌(石)}을 치워 나가니',5.2,'밭이 점점 {넓어져요}'],q:[['f',2.1,'영차, 하나 더!']],e:'이제 다 내 땅!',
 r:()=>{pop('st',.2);grow(0,1.4,1.2);mv('st',[[0,0],[6,-10],[0,0],[6,-10],[0,0]],2,1.1);s('thud',2.2);s('thud',2.8);sf(1,1.8);turn('st',1,3.2,1.6)}}),
瓶:Q({b:'wa',p:['leaf','violet'],
 f:()=>[0,1,2].map(i=>G('v'+i,pa(`M${128+i*70} 110h20v26q20 14 20 40v64h-60v-64q0 -26 20 -40z`,['#a9d88a','#7cc8ff','#c3a2f5'][i],'#3a5a7a',5)+ln(`M${126+i*70} 108h24`,'#8a5a2c',8))).join(''),
 c:[.1,'{기와(瓦)}처럼 불에 구워 낸 것을',2,'하나, 둘, 셋',3.4,'[나란히(并)] 세워 놓은',5.2,'목이 긴 {병}이에요'],q:[['f',2.2,'깨뜨리면 안 돼!']],e:'빈 병은 재활용!',
 r:()=>{pop('v0',.3);pop('v1',.8);pop('v2',1.3);['v0','v1','v2'].forEach((n,i)=>s('ding',.4+i*.5));sf(1,1.9);turn('v2',1,2.3,1.6);hide('v1',3);turn('v0',0,3.2,1.6)}}),
獄:Q({b:'gy',p:['brown','ink','red'],a:'CR',aw:1,
 f:()=>G('br',[110,146,182,218,254,290].map(x=>ln(`M${x} 70V256`,'#5d6976',9)).join('')+ln('M96 74H304M96 252H304','#5d6976',11)),
 c:[.1,'사나운 [개(犭)] 한 마리',1.5,'또 한 마리의 [개(犬)]가 왕왕!',3.1,'그 사이에서 {말(言)}로 다투는',5.2,'무서운 {감옥}이에요'],q:[['a',1.4,'난 억울해요!','#a8322a'],['f',3.4,'정말이야?']],e:'착하게 살자…',x:4,ax:5,
 r:()=>{grow(0,.2,1);s('alert',.4);grow(2,1.5,1.1);s('alert',1.7);sa(5,1.3);grow(1,2.9,1.4);sh.drop('br',4.2);hide('br',5.7)}}),
尚:Q({b:'sky',p:['iron','wood'],
 m:()=>G('ho',H.house(204,250,1.6),'50% 100%'),
 f:()=>G('sm',ln('M204 92q-14 -16 0 -30t0 -28M166 100q-14 -14 0 -26M242 100q14 -14 0 -26','#9aa6b6',10)),
 c:[.1,'저녁밥을 짓는 [집(冋)] 위로',1.9,'{모락모락 연기(⺌)}가',3.5,'높이 높이 올라가니',5.2,'{오히려} 더 우러러보여요'],q:[['f',2.2,'오늘 반찬은 뭘까?']],e:'킁킁, 된장찌개!',
 r:()=>{pop('ho',.2);pop('sm',1.7);mv('sm',[[0,30],[0,0],[0,-6],[0,0]],1.8,1.3);turn('ho',1,2.4,1.5);turn('sm',0,3.6,1.1)}}),
阜:Q({b:'gr',p:['brown'],
 m:()=>[0,1,2].map(i=>G('l'+i,pa(`M${90+i*30} ${262-i*60}Q${100+i*30} ${206-i*60} 200 ${204-i*60}Q${300-i*30} ${206-i*60} ${310-i*30} ${262-i*60}Z`,['#8fbf7a','#a9d06a','#c4dd8a'][i],'#4f7f45',5),'50% 100%')).reverse().join(''),
 c:[.1,'흙이 한 층, 두 층, 세 층',1.9,'[층층이 쌓인 모양]이에요',3.6,'올라가면 마을이 다 보이는',5.2,'커다란 {언덕}이에요'],q:[['f',2.2,'계단 같다!']],e:'데굴데굴 내려가자!',
 r:()=>{[0,1,2].forEach(i=>{pop('l'+i,.2+i*.5);s('thud',.4+i*.5)});sf(2,1.9);hide('l0',3.2);hide('l2',3.2);turn('l1',0,2.9,2)}}),
彫:Q({b:'be',p:['wood','red'],o:'BAND',
 f:()=>G('wd',bo(110,90,90,160,'#d9a066','#7a4f28',5)+ln('M126 120q20 14 40 0t24 0M126 160q20 14 40 0t24 0M126 200q20 14 40 0t24 0','#7a4f28',4))+G('ch',ln('M262 90L214 130','#5d6976',10)+ln('M290 66L262 90','#8a5a2c',14)),
 c:[.1,'커다란 나무토막 하나를',1.7,'[두루두루(周)] 살피며',3.3,'사각사각 {무늬(彡)}를 파서',5.2,'멋지게 {새겨요}'],q:[['f',2.2,'사각사각…']],e:'카에룽 동상 완성!',
 r:()=>{pop('wd',.2);pop('ch',1.4);mv('ch',[[0,0],[-14,30],[0,40],[-14,70],[0,0]],1.7,1.3);[1.9,2.3,2.7].forEach(t=>s('tick',t));sf(1,1.7);turn('wd',0,2.4,1.5);turn('ch',1,3.7,1.2)}}),
穏:Q({b:'fi',p:['gold','violet'],
 f:()=>G('hm',pa('M186 160Q246 236 310 160Q300 216 248 218Q196 214 186 160Z','#a9d88a','#4f7f45',5)+ln('M186 160V256M310 160V256','#8a5a2c',9)),
 c:[.1,'창고에 [벼(禾)]가 가득하니',1.8,'아무것도 {급할(急)} 게 없어요',3.6,'바람 솔솔, 낮잠 쿨쿨',5.2,'마음이 {편안해요}'],q:[['f',2.2,'천천히 하자~']],e:'음냐, 배불러…',x:6,
 r:()=>{grow(0,.2,1.3);pop('hm',1.6);wob('hm',2,4,1.2);sf(6,2);turn('hm',1,3.2,1.8)}}),
顕:Q({b:'sn',p:['gold','skin'],w:0,
 f:()=>G('sw',pa('M170 268Q190 200 240 196Q300 194 330 268Z','#fff','#b8cfe4',5)),
 c:[.1,'하얀 눈더미가 꿈틀꿈틀',1.8,'[머리(頁)]를 쏙 내밀고',3.4,'“짠!” 하고 {드러나니(㬎)}',5.2,'환하게 {나타났어요}'],q:[['f',1.9,'짠! 나 여기 있지!']],e:'겨울잠 끝났다!',x:2,
 r:()=>{mv('f',[[-100,90],[-100,90]],0,.05);pop('sw',.1);sh.shake('sw',.7,.9,4);mv('f',[[-100,90],[-100,-84],[-100,-70]],1.7,.4);sf(2,1.8);s('ding',1.9);turn('sw',1,2.7,1.4);mv('f',[[-100,-70],[-50,-100],[0,0]],2.9,.7);grow(0,3.5,1.5)}}),
巧:Q({b:'or',p:['wood','red'],o:'BAND',
 f:()=>G('wr',ln('M210 80Q300 70 296 130Q290 180 230 170Q190 160 214 130','#d9302c',10))+G('pl',ln('M250 230L276 190M290 230L262 190','#5d6976',9)),
 c:[.1,'솜씨 좋은 [장인(工)]이',1.7,'삐뚤빼뚤 {굽은(丂)} 것도',3.4,'요리조리 뚝딱뚝딱!',5.2,'정말 {공교해요}'],q:[['f',2.3,'이쯤은 식은 죽 먹기']],e:'짜잔, 새것 같지?',
 r:()=>{grow(0,.2,1.1);pop('wr',1.3);pop('pl',1.9);mv('pl',[[0,0],[0,-20],[0,0],[0,-20],[0,0]],2,1);s('tick',2.2);s('tick',2.6);sf(1,1.9);turn('wr',1,3.2,1.5);hide('pl',3.3)}})
});

/* N1 Part 42 (矛垣欺釣缶粧隻葛粛愚) — 2026-12-22 */
Object.assign(window.KTAKE,{
矛:Q({b:'re',p:['iron'],o:'HELM',
 f:()=>G('sp',ln('M110 256L262 84','#8a5a2c',13)+pa('M256 92L256 62L304 38L286 88Z','#dfe6ee','#5d6976',5)+ln('M262 84L290 54','#8d97a6',4)+ln('M234 92L262 116','#ee5a4c',9)),
 c:[.1,'번쩍번쩍 날카로운 날에',1.8,'[자루가 아주 긴 무기]',3.4,'휙휙 돌려서 척!',5.2,'이게 바로 {창}이에요'],q:[['f',2.2,'에잇, 야압!']],e:'너무 무거워…',x:4,
 r:()=>{pop('sp',.2);A('sp',[0,-14,10,360,360].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.4,1.6);s('wind',1.7);s('wind',2.3);sf(1,1.6);turn('sp',0,3.3,1.6);s('thud',3.4)}}),
垣:Q({b:'gr',p:['brown','stone'],
 f:()=>G('wl',[0,1,2,3].map(r=>[0,1,2].map(k=>bo(168+k*46-(r%2)*14,232-r*34,44,32,['#c98b4f','#d9a066','#b88a5a'][(r+k)%3],'#6a4a2c',4)).join('')).join('')),
 c:[.1,'[흙(土)]을 꾹꾹 반죽해',1.7,'옆으로 옆으로 {길게 뻗어(亘)}',3.4,'차곡차곡 쌓아 올리면',5.2,'우리 집 {담}이에요'],q:[['f',2.2,'한 장, 두 장…']],e:'앗, 문이 없네?',x:2,
 r:()=>{grow(0,.2,1.1);pop('wl',1.4);A('wl',[.2,.6,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.4,1.1);[1.6,2,2.4].forEach(t=>s('thud',t));turn('wl',1,3.2,1.6)}}),
欺:Q({b:'vi',p:['violet','red'],a:'CV',ao:'OHAT',
 f:()=>G('mo',pa('M200 130Q250 100 300 130Q306 196 250 204Q194 196 200 130Z','#8f1d1a','#5a1512',5)+pa('M208 134Q250 116 292 134L286 148H214Z','#fff')+el(250,184,24,13,'#ff8fae')),
 c:[.1,'[그(其)] 사람이 다가와서',1.8,'{입(欠)}을 크게 벌리고 술술~',3.5,'“이 돌이 황금이야!”',5.2,'깜빡 {속였어요}'],q:[['a',1.8,'나만 믿어!','#6a45ad'],['f',3.7,'정말요?!']],e:'그냥 돌이잖아!',x:4,ax:5,
 r:()=>{grow(0,.4,1.3);pop('mo',1.8);A('mo',[1,.6,1,.6,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),2,1.2);sa(1,1.8);sf(2,3.6);turn('mo',1,3.3,1.3)}}),
釣:Q({b:'wa',p:['iron','ink'],
 f:()=>G('hk',ln('M244 40V150Q246 196 212 192Q194 186 200 164M200 164l-10 10M200 164l12 6','#5d6976',9)+ci(244,96,11,'#ee5a4c','#8f1d1a',4))+G('fs',H.fish(230,206,1.2)),
 c:[.1,'반짝이는 [쇠(金)] 바늘을',1.7,'{국자(勺)}처럼 동그랗게 구부려',3.4,'물속에 퐁당 넣고 기다리면',5.2,'덥석! 물고기를 {낚아요}'],q:[['f',3.4,'왔다, 왔어!']],e:'오늘은 매운탕!',
 r:()=>{grow(0,.2,1.3);pop('hk',1.6);s('splash',2);fly('fs',[[140,20],[40,10],[0,0]],2,.8);mv('fs',[[0,0],[0,-8],[0,0]],2.8,.4);sf(2,3);hide('fs',3.6);turn('hk',1,3.6,1.2)}}),
缶:Q({b:'or',p:['iron'],
 f:()=>G('cn',pa('M150 110H250V230Q200 250 150 230Z','#ee5a4c','#8f1d1a',5)+el(200,110,50,15,'#dfe6ee','#5d6976',5)+el(200,110,16,6,'#fff','#5d6976',3)+word(200,186,'콜라','#fff',30)),
 c:[.1,'목마를 때 딱 좋은',1.6,'[배가 불룩한 항아리] 모양',3.2,'흔들흔들 흔들었더니',5.2,'펑! {깡통}이에요'],q:[['f',1.7,'시원하겠다!']],e:'뚜껑 열면 큰일 나',x:4,
 r:()=>{pop('cn',.2);sh.shake('cn',1.8,1,8);s('tick',1.9);s('tick',2.3);turn('cn',0,3,2);s('thud',5)}}),
粧:Q({b:'pk',p:['wool','pink'],a:'C2',
 f:()=>G('pf',[0,60,120,180,240,300].map(k=>ci(230+Math.cos(k/57.3)*24,146+Math.sin(k/57.3)*24,24,'#ffe3ec','#e8a0b6',4)).join('')+ci(230,146,30,'#ffe3ec')+pa('M230 146L204 130V162ZM230 146L256 130V162Z','#ff8fae','#a84a70',4)+ci(230,146,7,'#ff8fae','#a84a70',3))+G('dt',[[186,110],[280,120],[270,86],[200,84],[290,170]].map(q=>ci(q[0],q[1],6,'#fff','#e8b6c6',2)).join('')),
 c:[.1,'하얀 [쌀(米)]가루를 콩콩',1.8,'{농막(庄)} 아가씨가 톡톡 바르고',3.5,'거울 보며 방긋!',5.2,'곱게 {단장해요}'],q:[['a',2,'나 예뻐?','#c04a78'],['f',3.5,'밀가루 아니야?']],e:'눈부시게 예뻐!',
 r:()=>{grow(0,.2,1.2);pop('pf',1.5);mv('pf',[[0,0],[-14,8],[0,0],[-14,8],[0,0]],1.8,1);pop('dt',2);sa(3,2);turn('pf',1,3.1,1.7);hide('dt',3.4)}}),
隻:Q({b:'sky',p:['ink','skin'],
 f:()=>G('bd3',H.bird(196,120,1.7))+G('hn',H.hand(196,226,1.7,0)),
 c:[.1,'파닥파닥 [새(隹)] 한 마리가',1.8,'내 {손(又)} 위에 폴짝!',3.4,'짝꿍은 어디 갔을까?',5.2,'홀로 남은 {외짝}이에요'],q:[['f',2.3,'너 혼자야?']],e:'내가 짝꿍 할게!',
 r:()=>{fly('bd3',[[-240,-60],[-120,-80],[0,0]],.1,1.1);pop('hn',1.3);hop('bd3',1.9);sf(1,1.6);turn('hn',1,3.1,1);turn('bd3',0,3.6,1.5)}}),
葛:Q({b:'gr',p:['leaf','vine'],
 f:()=>G('vn',ln('M110 250Q160 160 200 200T290 110M130 130Q180 240 240 170T300 230M120 200Q200 120 280 200','#7a8a3a',9)+[[150,170],[210,130],[262,150],[180,220],[270,214]].map(q=>pa(`M${q[0]} ${q[1]}q-18 -22 0 -34q18 12 0 34z`,'#8fcf5a','#3f7f35',3)).join('')),
 c:[.1,'[풀(艹)] 덩굴이 뻗고 뻗어',1.8,'{어찌나(曷)} 꼬불꼬불 얽혔는지',3.6,'풀 수가 없네요',5.2,'질긴 {칡}이에요'],q:[['f',2.4,'발이 걸렸어!']],e:'나 좀 풀어 줘!',x:2,
 r:()=>{grow(0,.2,1.1);pop('vn',1);wob('vn',1.8,5,1);sf(2,2.3);sh.shake('f',2.4,.9,4);turn('vn',1,3.2,1.8)}}),
粛:Q({b:'be',p:['ink'],
 f:()=>G('pp',paper(120,200,160,56))+G('br',ln('M240 90L206 186','#8a5a2c',12)+pa('M212 172L190 214L220 190Z','#333','#222',3))+G('hn',H.hand(250,120,1.4,-30)),
 c:[.1,'쉿! 모두 숨을 죽이고',1.8,'[붓을 든 손]이 살금살금',3.5,'한 획, 한 획 조심조심',5.2,'아주 {엄숙해요}'],q:[['f',2.2,'에… 에…']],e:'에취!! 앗…',x:2,
 r:()=>{pop('pp',.2);fly('br',[[40,-40],[0,0]],1.1,.6);fly('hn',[[40,-40],[0,0]],1.1,.6);['br','hn'].forEach(n=>mv(n,[[0,0],[20,0],[-10,6],[20,8],[0,0]],1.9,1.1));hide('pp',3.1);hide('hn',3);turn('br',0,3,2);sf(5,2.2)}}),
愚:Q({b:'ye',p:['brown','red'],
 f:()=>G('mk',ci(150,140,17,'#f2c49a','#7a4f28',4)+ci(254,140,17,'#f2c49a','#7a4f28',4)+ci(202,136,50,'#a87a4a','#6a4a2c',5)+pa('M166 142Q168 108 202 122Q236 108 238 142Q236 180 202 180Q168 180 166 142Z','#f2c49a')+ci(186,136,5,'#222')+ci(218,136,5,'#222')+ln('M186 162Q202 172 218 162','#8f1d1a',4))+G('bn',ln('M262 176Q292 190 306 160','#ffd34d',13)),
 c:[.1,'장난꾸러기 [원숭이(禺)]가',1.8,'바나나는 버리고 껍질만 냠냠',3.4,'{마음(心)}도 딱 원숭이라',5.2,'참 {어리석어요}'],q:[['@202,78',1.9,'맛없는데?','#7a4f28'],['f',3.5,'알맹이를 먹어야지']],e:'나도 어제 그랬어…',x:4,
 r:()=>{pop('mk',.2);wob('mk',.7,8);pop('bn',1.4);hide('bn',2.6);turn('mk',0,2.8,1.5);grow(1,3.7,1.2)}})
});

/* N1 Part 43 (遭架鬼庶稚滋幻煮姫誓) — 2026-12-22 */
Object.assign(window.KTAKE,{
遭:Q({b:'gr',p:['brown','violet'],l:1,
 f:()=>G('gg',ppl(200,250,1,'#c3a2f5')+ppl(300,250,1,'#ff8fae')+ppl(250,262,1.1,'#ffd34d')),
 c:[.1,'콧노래 부르며 [길(辶)]을 가다',1.9,'시끌벅적 {무리(曹)}와 딱!',3.5,'피할 새도 없이 눈이 마주쳐',5.2,'우연히 {만났어요}'],q:[['f',.7,'랄랄라~'],['f',2.3,'헉, 누구세요?']],e:'동창회였구나!',
 r:()=>{grow(0,.3,1.4);fly('gg',[[160,0],[80,-8],[0,0]],1.7,.7);s('alert',2.2);sf(2,2.1);turn('gg',1,3.2,1.8)}}),
架:Q({b:'be',p:['orange','wood'],
 f:()=>G('sf2',bo(100,196,210,14,'#d9a066','#7a4f28',4)+ln('M122 210V260M288 210V260','#7a4f28',9))+G('bk',[0,1,2,3,4].map(i=>bo(126+i*30,140,24,56,['#ee5a4c','#7cc8ff','#ffd34d','#a9d88a','#c3a2f5'][i],'#555',3)).join('')),
 c:[.1,'[나무(木)] 판을 하나 걸고',1.9,'책을 자꾸 {더하고(加)} 더해',3.5,'가지런히 얹어 놓는',5.2,'튼튼한 {시렁}이에요'],q:[['f',2.4,'한 권만 더…']],e:'다 읽을 수 있을까?',x:4,
 r:()=>{pop('sf2',.2);sh.drop('bk',1.5);sf(1,2);turn('sf2',1,2.9,1.3);turn('bk',0,3.6,1.2)}}),
鬼:Q({b:'ni',p:['violet'],
 f:()=>G('gh',pa('M130 250V150Q130 70 200 70Q270 70 270 150V250L247 232L224 250L200 232L176 250L153 232Z','#fff','#6a45ad',5)+el(176,140,11,16,'#222')+el(224,140,11,16,'#222')+pa('M178 180Q200 214 222 180Z','#8f1d1a')),
 c:[.1,'깜깜한 밤, 스르르…',1.7,'[커다란 머리]가 둥둥!',3.3,'“내 다리 내놔라~”',5.2,'으스스한 {귀신}이에요'],q:[['@200,64',1.7,'워어어~','#6a45ad'],['f',3.4,'엄마야!!']],e:'이불 밖은 위험해',x:2,
 r:()=>{s('wind',.2);fly('gh',[[0,120],[0,-10],[0,0]],.9,.7);s('alert',1.4);mv('gh',[[0,0],[20,-12],[-20,-6],[0,0]],1.7,1.3);sf(2,1.6);sh.shake('f',1.8,1.4,3);turn('gh',0,3,2)}}),
庶:Q({b:'or',p:['wood','ink','red'],
 m:()=>G('ho',H.house(200,250,1.7),'50% 100%'),
 f:()=>G('pp',[130,164,198,232,266].map((x,i)=>ppl(x,206,.5,['#ff8fae','#7cc8ff','#ffd34d','#a9d88a','#c3a2f5'][i])).join(''))+G('fr',[150,190,230,270].map(x=>H.flame(x,270,.5)).join('')),
 c:[.1,'추운 겨울, 커다란 [집(广)] 안',1.8,'{스무(廿)} 명이 옹기종기',3.3,'[불(灬)]을 쬐며 모인',5.2,'{여러} 백성이에요'],q:[['f',2.3,'나도 끼워 줘!']],e:'스물한 명이 됐네!',
 r:()=>{pop('ho',.2);turn('ho',0,1.1,1.1);pop('pp',1.7);turn('pp',1,2.9,1.1);pop('fr',2.7);sh.puls('fr',2.9,.7);turn('fr',2,3.9,1)}}),
稚:Q({b:'fi',p:['gold','ink'],
 f:()=>G('gn',H.sprout(130,262,1.9),'50% 100%')+G('bd3',H.bird(250,150,1.6,'#ffe680',1)),
 c:[.1,'이제 막 돋아난 [벼(禾)] 싹',1.8,'아기 {새(隹)}가 콕콕!',3.4,'벼도 새도 아직 꼬마예요',5.2,'귀엽고 {어려요}'],q:[['f',2.1,'그건 먹지 마!']],e:'얼른 커서 만나자',
 r:()=>{pop('gn',.2);fly('bd3',[[150,-80],[60,-60],[0,0]],1.1,.8);mv('bd3',[[0,0,0],[-50,30,-20],[-20,10,0],[-50,30,-20],[0,0,0]],2,1.1);s('tick',2.3);s('tick',2.8);turn('gn',0,2.9,1.2);turn('bd3',1,3.6,1.4)}}),
滋:Q({b:'gr',p:['water','leaf'],
 f:()=>G('cn',pa('M120 90H176V140H120Z','#ee5a4c','#8f1d1a',5)+ln('M120 104L84 84','#8f1d1a',8))+G('gs',H.sprout(210,262,1.8)+H.sprout(256,262,2.4)+H.sprout(298,262,1.7),'50% 100%'),
 c:[.1,'[물(氵)]을 솔솔 뿌려 주니',1.9,'풀이 쑥쑥 {무성해지고(茲)}',3.6,'영양이 듬뿍 붙어서',5.2,'자꾸자꾸 {불어나요}'],q:[['f',2.3,'정글이 되겠어!']],e:'내 배도 불어났어',
 r:()=>{pop('gs',.2);mv('cn',[[80,-40,0],[80,-40,0]],0,.05);show('cn',.5);mv('cn',[[80,-40,0],[80,-40,-24]],.7,.4);s('splash',.9);turn('cn',0,1.3,1.1);A('gs',[1,1.3,1.6].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.7,1);turn('gs',1,3.1,1.7)}}),
幻:Q({b:'vi',p:['violet','iron'],
 f:()=>G('sw',ln('M150 30V96','#8d8d8d',3)+ci(150,120,24,'#ffd34d','#a87400',5)+ci(150,120,9,'#fff'))+G('sp',ci(256,140,46,'none','#c3a2f5',6)+ci(256,140,30,'none','#a56be0',6)+ci(256,140,14,'none','#6a45ad',6)),
 c:[.1,'[작은(幺)] 실에 매달린 동전이',1.9,'{갈고리(𠃌)} 끝에서 흔들흔들',3.6,'눈앞이 빙글빙글…',5.2,'{헛것이 보여요}'],q:[['f',2.4,'통닭이 날아다녀!']],e:'아, 내 배꼽시계…',x:4,
 r:()=>{pop('sw',.2);A('sw',[0,18,-18,18,-18,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),.6,1.9);pop('sp',1.7);sh.spin('sp',1.9,1.7);sf(2,1.9);turn('sw',0,2.8,1.1);turn('sp',1,3.7,1.1)}}),
煮:Q({b:'or',p:['skin','red'],o:'APRON',
 f:()=>G('pt',H.pot(200,204,1.9))+G('sm',ln('M176 100q-12 -14 0 -26t0 -24M200 96q-12 -14 0 -26t0 -24M224 100q-12 -14 0 -26t0 -24','#c4ccd6',7))+G('fr',[140,180,220,260].map(x=>H.flame(x,272,.55)).join('')),
 c:[.1,'솥을 걸고 [불(灬)]을 활활',1.8,'{사람(者)}이 지켜보며 휘휘',3.5,'보글보글 끓어오르면',5.2,'푹 {삶아요}'],q:[['f',2.2,'감자야, 익어라!']],e:'호호, 앗 뜨거워!',
 r:()=>{pop('pt',.2);pop('fr',.7);sh.puls('fr',1,1);pop('sm',1.5);mv('sm',[[0,10],[0,-6],[0,6],[0,0]],1.7,1.4);s('splash',1.9);turn('fr',1,2.8,1.2);hide('sm',3.3);turn('pt',0,3.5,1.5)}}),
姫:Q({b:'pk',p:['pink','violet'],a:'CB',ao:'MUST',
 f:()=>G('gi',girl(210,240,1.3,'#ff9ac0')+pa('M184 108L178 80L198 94L210 74L222 94L242 80L236 108Z','#ffd34d','#a87400',4)),
 c:[.1,'예쁜 왕관을 쓴 [여자(女)]아이',1.9,'{신하(臣)}가 꾸벅 모시니',3.5,'손을 살랑살랑 흔드는',5.2,'어여쁜 {아가씨}예요'],q:[['a',1.8,'공주마마!','#7a4f28'],['@210,70',3,'떡볶이 줘!','#c04a78']],e:'나도 왕자인데?',
 r:()=>{pop('gi',.2);mv('a',[[0,0,0],[0,6,18],[0,6,18],[0,0,0]],1.8,1.1);sf(2,.8);wob('gi',2.1,4);turn('gi',0,3.1,1.1);grow(1,3.7,1.4)}}),
誓:Q({b:'ye',p:['wood','ink'],a:'C1',
 f:()=>G('ar2',H.arrow(130,110,276,96))+G('hn',H.hand(200,220,2,0)),
 c:[.1,'힘껏 구부려도 [꺾이지(折)] 않아!',1.9,'손을 번쩍 들고',3.4,'큰 소리로 {말(言)}해요',5.2,'우리 우정, {맹세해요}!'],q:[['a',1.9,'절대 안 변해!','#2f78b8'],['f',3.4,'간식도 나눌게!']],e:'…조금만 나눌게',x:4,
 r:()=>{pop('ar2',.2);A('ar2',[1,.86,1,.86,1].map(k=>({opacity:1,transform:`scale(${k},${2-k})`})),.6,1);pop('hn',1.8);turn('ar2',0,2.5,1.4);sf(3,2.4);sa(3,2.4);turn('hn',1,3.6,1.4);s('ding',5)}})
});

/* N1 Part 44 (把践呈疎仰剛疾征砕謡) — 2026-12-22 */
Object.assign(window.KTAKE,{
把:Q({b:'gr',p:['frog','leaf'],
 f:()=>G('sn',H.snake('M190 240Q170 200 214 190T236 140Q220 100 262 96')+ci(266,94,17,'#8fbf3a','#5a7a1a',4)+ci(262,88,3.5,'#222')+ci(273,88,3.5,'#222')+ln('M280 100l16 4l8 -5M296 104l7 6','#d9302c',4)),
 c:[.1,'스르륵 나타난 {뱀(巴)}!',1.8,'[손(扌)]을 쭉 뻗어',3.4,'도망 못 가게 꽈악!',5.2,'단단히 {잡았어요}'],q:[['f',.9,'뱀이다!!'],['f',2.6,'에잇, 꼼짝 마!']],e:'놓을 수도 없어…',x:2,
 r:()=>{fly('sn',[[0,120],[0,40],[0,0]],.2,.7);s('alert',.6);sf(2,.7);wob('sn',1,6,.9);grow(0,1.7,1.1);sf(1,2.1);turn('sn',1,3.2,1.6)}}),
践:Q({b:'gr',p:['brown','iron'],
 f:()=>G('ft',[[150,220,-14],[206,186,14],[176,146,-10],[232,112,14]].map(q=>`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">`+el(0,0,11,16,'#c98b4f','#7a4f28',3)+[-9,0,9].map(k=>ci(k,-21+Math.abs(k)/3,4.5,'#c98b4f','#7a4f28',2)).join('')+'</g>').join('')),
 c:[.1,'말로만 하지 말고, 한 [발(足)]!',1.9,'또 한 발, 차곡차곡 {쌓아(戋)}',3.6,'매일매일 걸어가요',5.2,'꾹꾹 {밟아} 실천해요'],q:[['f',2.4,'작심삼일은 그만!']],e:'오늘이 사흘째야!',
 r:()=>{pop('ft',.3);[.4,.9,1.4,1.9].forEach(t=>s('hop',t));hop('f',1.8);hop('f',2.3);grow(0,1.9,1.4);turn('ft',1,3.2,1.8)}}),
呈:Q({b:'ye',p:['red','gold'],a:'C3',ao:'CROWN',
 f:()=>G('gf',bo(160,130,76,60,'#ff8fae','#a84a70',5)+ln('M198 130V190M160 156H236','#ffd34d',9)+ln('M198 130q-26 -30 -34 -8t34 8q26 -30 34 -8t-34 8','#ffd34d',7)),
 c:[.1,'{임금(王)}님 앞에 넙죽!',1.8,'[입(口)]으로 공손히 아뢰며',3.5,'선물을 높이높이 올려',5.2,'정중히 {드려요}'],q:[['f',1.7,'받아 주시옵소서'],['a',3.4,'오, 떡이냐?','#a87400']],e:'파리 세트입니다!',ax:2,
 r:()=>{pop('gf',.9);mv('gf',[[110,40],[60,10],[0,0]],1,1);sf(1,1);mv('f',[[0,0,0],[0,4,-12],[0,0,0]],1.6,.9);sa(2,3.3);turn('gf',0,2.8,1.2);grow(1,3.6,1.3)}}),
疎:Q({b:'be',p:['brown','wood'],
 f:()=>G('fw',[0,1,2,3,4,5].map(i=>ln(`M${196+i*15} 110L${190+i*17} 250`,'#a8723e',12)).join('')+ln('M184 180Q236 196 288 180','#d9302c',10)),
 c:[.1,'꽁꽁 {묶어(束)} 둔 장작을',1.8,'[발(𤴔)]로 툭! 찼더니',3.4,'우르르 풀어져 듬성듬성',5.2,'사이가 {트였어요}'],q:[['f',2,'어이쿠!']],e:'우리 사이는 말고!',x:4,
 r:()=>{pop('fw',.2);grow(0,1.3,1.3);sf(1,1.8);s('thud',2);A('fw',[1,1.2,1.12].map(k=>({opacity:1,transform:`scale(${k},1)`})),2.1,.6);wob('fw',2.7,5,.5);turn('fw',1,3.2,1.8)}}),
仰:Q({b:'sky',p:['ink','violet'],
 f:()=>G('mt',mtn(244,262,170,200),'50% 100%')+G('gm',ppl(110,262,1)),
 c:[.1,'작은 [사람(亻)] 하나가',1.8,'고개를 뒤로 젖히고',3.3,'높은 {나(卬)}를 올려다봐요',5.2,'존경하며 {우러러요}'],q:[['@110,150',1.8,'우아, 높다!','#4d5a94'],['f',3.3,'목이 안 보여!']],e:'아이고, 목이야…',x:5,
 r:()=>{pop('gm',.2);pop('mt',.8);s('thud',.9);mv('gm',[[0,0,0],[0,0,-14],[0,0,-14],[0,0,0]],1.6,1.2);sf(2,1.8);turn('gm',0,2.7,1.1);turn('mt',1,3.5,1.4)}}),
剛:Q({b:'re',p:['stone','iron'],o:'BAND',
 f:()=>G('mt',mtn(150,256,160,190),'50% 100%')+G('sw',swd(274,190,1.3,0)),
 c:[.1,'[언덕(岡)]처럼 끄떡없고',1.8,'{칼(刂)}처럼 단단하게!',3.4,'비바람에도 안 흔들려',5.2,'아주 {굳세요}'],q:[['f',2.2,'난 바위다, 바위…']],e:'간지럼은 안 돼!',x:2,
 r:()=>{pop('mt',.2);s('thud',.3);sh.drop('sw',1.7);s('ding',2.3);sf(6,2);turn('mt',0,2.8,1.5);turn('sw',1,3.9,1)}}),
疾:Q({b:'gy',p:['violet','red'],
 f:()=>G('bd2',H.bed(190,240,1.3))+G('ar2',H.arrow(130,120,270,140,'#d9302c')+wind(130)),
 c:[.1,'아이코, 침대에 끙끙…',1.8,'{화살(矢)}처럼 쌩! 하고',3.4,'순식간에 걸려 버린 [병(疒)]',5.2,'무서운 {병}이에요'],q:[['f',2.4,'에취, 벌써 옮았어!']],e:'약 먹고 푹 자자',x:5,
 r:()=>{pop('bd2',.2);fly('ar2',[[-260,-30],[0,0]],1.7,.35);s('thud',2);sf(5,2.1);turn('bd2',0,2.6,1.4);turn('ar2',1,3.6,1.4)}}),
征:Q({b:'re',p:['ink','red'],o:'HELM',
 f:()=>G('fg',H.flag(200,250,1.9,'#ee5a4c'),'0% 100%')+G('cs',bo(250,170,70,90,'#c9d3de','#5d6976',5)+pa('M244 172V146H260V158H276V146H294V158H310V146H326V172Z','#c9d3de','#5d6976',5)+bo(272,214,26,46,'#7a4f28','#5d6976',4)),
 c:[.1,'나쁜 성을 향해 [걸어가요(彳)]',1.9,'깃발 들고 척척척!',3.4,'{바로잡으러(正)} 나아가서',5.2,'힘차게 {쳐요}'],q:[['f',2,'돌격, 앞으로!']],e:'근데 배고프다…',x:4,
 r:()=>{pop('cs',.1);grow(0,.3,1.3);pop('fg',1.5);wob('fg',1.8,10,1);[1.8,2.1,2.4,2.7].forEach(t=>s('hop',t));sf(1,1.9);sh.shake('cs',2.6,.5);hide('fg',3.3);turn('cs',1,3.3,1.4);s('thud',3.4)}}),
砕:Q({b:'be',p:['stone','red'],o:'BAND',
 f:()=>G('st',H.stone(200,220,2.8))+G('hm',ln('M280 90L236 150','#8a5a2c',12)+bo(200,136,52,34,'#8d97a6','#3f4752',6))+G('pc',[[170,200],[210,180],[250,206],[190,236],[240,240]].map(q=>H.stone(q[0],q[1],.7)).join('')),
 c:[.1,'집채만 한 [돌(石)]덩이를',1.7,'망치로 쾅! 쾅!',3.2,'{끝(卆)}까지 두드리니',5.2,'산산이 {부쉈어요}'],q:[['f',1.8,'한 번 더!']],e:'손이 찌릿찌릿…',x:5,
 r:()=>{pop('st',.2);pop('hm',1);mv('hm',[[40,-40,20],[0,20,-30],[40,-40,20],[0,20,-30]],1.3,1.1);s('thud',1.7);s('thud',2.3);sf(1,1.2);hide('st',2.4,.1);pop('pc',2.4);hide('hm',2.7);turn('pc',0,3,1.2);grow(1,3.9,1)}}),
謡:Q({b:'or',p:['ink','orange'],a:'C2',
 f:()=>G('jr',pa('M210 130H270Q306 180 284 236Q240 256 196 236Q174 180 210 130Z','#c98b4f','#7a4f28',5)+bo(204,116,72,16,'#d9a066','#7a4f28',5))+G('nt',H.note(200,90,34,'#6a45ad')+H.note(250,74,40,'#ee5a4c')+H.note(296,100,30,'#2f78b8')),
 c:[.1,'[말(言)]에 가락을 실어',1.7,'{질그릇(䍃)}을 통통 두드려요',3.4,'어깨가 들썩들썩!',5.2,'신나는 {노래}예요'],q:[['a',1.8,'얼씨구!','#c04a78'],['f',3.3,'절씨구!']],e:'앙코르! 개굴!',
 r:()=>{grow(0,.2,1.2);pop('jr',1.4);[1.8,2.1,2.4,2.7].forEach(t=>s('tick',t));sh.puls('jr',1.8,1.1);pop('nt',2);mv('nt',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],2.1,1.2);hop('a',2);hop('f',2.4);hide('nt',3.6);turn('jr',1,3.2,1.8)}})
});

/* N1 Part 45 (嫁謙嘆菌鎌頻琴棚酷宰) — 2026-12-22 */
Object.assign(window.KTAKE,{
嫁:Q({b:'pk',p:['pink','wood'],
 m:()=>G('ho',H.house(240,250,1.4),'50% 100%'),
 f:()=>G('gi',girl(120,262,1.1,'#fff')+ci(100,158,7,'#ff8fae')+ci(120,152,8,'#ff8fae')+ci(140,158,7,'#ff8fae')),
 c:[.1,'꽃을 단 [여자(女)] 한 명이',1.8,'정든 집을 떠나서',3.4,'남의 {집(家)}으로 들어가니',5.2,'{시집가는} 날이에요'],q:[['f',1.9,'행복하세요!']],e:'잔칫밥 맛있다!',
 r:()=>{pop('gi',.2);pop('ho',.8);mv('gi',[[0,0],[20,-8],[40,0],[20,-8],[0,0]],1.2,1.3);s('ding',1.8);sf(3,1.8);turn('gi',0,2.6,1.1);turn('ho',1,3.4,1.6)}}),
謙:Q({b:'ye',p:['ink','leaf'],a:'C3',
 f:()=>G('md',pa('M212 70L240 124L268 70Z','#ee5a4c','#8f1d1a',4)+ci(240,154,32,'#ffd34d','#a87400',5)+H.star(240,154,17,'#fff')),
 c:[.1,'일등을 했는데도 [말(言)]은',1.8,'“다 함께 한 덕분이에요”',3.5,'공을 두루 {아울러(兼)} 나누니',5.2,'참 {겸손해요}'],q:[['a',1,'네가 최고야!','#a87400'],['f',2.6,'아니에요, 헤헤']],e:'(사실 좀 좋아)',
 r:()=>{pop('md',.3);s('ding',.4);sa(3,.9);grow(0,1.3,1.4);mv('f',[[0,0,0],[0,4,-14],[0,0,0]],2.5,.8);turn('md',1,3.2,1.8)}}),
嘆:Q({b:'gy',p:['red','brown'],
 f:()=>G('mu',pa('M160 262Q170 214 220 220Q250 190 290 222Q320 226 324 262Z','#a87a4a','#5a3f28',5)+ln('M190 240q10 8 20 0M250 244q12 8 24 0','#5a3f28',4))+G('br',H.cloud(180,130,.7,'#eef2f8')),
 c:[.1,'{진흙(𦰩)}에 철퍼덕 빠졌어요',1.9,'[입(口)]에서 절로 나오는',3.5,'하아아… 긴 한숨',5.2,'슬프게 {탄식해요}'],q:[['f',.9,'새 신발인데…'],['f',2.5,'하아아…']],e:'되는 일이 없네',x:5,
 r:()=>{pop('mu',.2);s('splash',.4);sf(5,.7);grow(0,1.8,1);fly('br',[[120,60],[50,20],[0,0]],2.3,.8);hide('br',3.3);turn('mu',1,3.1,1.8)}}),
菌:Q({b:'gr',p:['leaf','orange'],o:'GLS',
 f:()=>G('ms',pa('M176 170H224V250Q200 262 176 250Z','#fff6dd','#a88a5a',5)+pa('M120 174Q124 104 200 100Q276 104 280 174Z','#ee5a4c','#8f1d1a',5)+ci(162,144,11,'#fff')+ci(206,126,13,'#fff')+ci(246,150,10,'#fff'),'50% 100%'),
 c:[.1,'[풀(艹)] 아래 축축한 곳에',1.8,'둥근 {창고(囷)}처럼 불룩!',3.4,'하룻밤 새 쑤욱 자란',5.2,'{버섯}, 그리고 균이에요'],q:[['f',2,'우산인 줄 알았네']],e:'독버섯이면 어쩌지?',x:4,
 r:()=>{grow(0,.2,1.1);pop('ms',1.2);A('ms',[.4,.8,1.08,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.2,1.2);sf(1,2);turn('ms',1,3.1,1.9)}}),
鎌:Q({b:'fi',p:['iron','gold'],o:'BAND',
 f:()=>G('sk',ln('M250 250L230 150','#8a5a2c',13)+pa('M224 156Q190 70 290 76Q240 100 246 150Z','#dfe6ee','#5d6976',5))+G('gn',H.grain(290,262,1)+H.grain(316,262,.9)),
 c:[.1,'번쩍번쩍 [쇠(金)] 날로',1.8,'풀도 싹, 곡식도 싹!',3.4,'두 가지를 {겸해(兼)} 베는',5.2,'농부의 {낫}이에요'],q:[['f',2.2,'쓱싹, 추수다!']],e:'일당백이지!',
 r:()=>{grow(0,.2,1.3);pop('gn',.4);pop('sk',1.4);A('sk',[0,-30,14,-30,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.8,1.1);s('wind',2);s('wind',2.5);hide('gn',2.7);sf(1,1.8);turn('sk',1,3.2,1.8)}}),
頻:Q({b:'ye',p:['brown','skin'],a:'C1',
 f:()=>G('hd',ppl(240,230,1.4,'#ffab66')),
 c:[.1,'한 [걸음(歩)], 또 한 걸음',1.8,'만나는 사람마다 안녕!',3.4,'{머리(頁)}를 꾸벅, 또 꾸벅',5.2,'{자주} 인사해요'],q:[['a',1.9,'안녕!','#2f78b8'],['f',2.9,'안녕, 또 안녕!']],e:'목이 뻐근해…',x:4,
 r:()=>{grow(0,.2,1.5);pop('hd',1.4);mv('hd',[[0,0,0],[0,6,18],[0,0,0],[0,6,18],[0,0,0]],1.8,1.3);[1.9,2.5].forEach(t=>s('hop',t));mv('f',[[0,0,0],[0,4,-16],[0,0,0],[0,4,-16],[0,0,0]],2.6,1.2);turn('hd',1,3.3,1.7)}}),
琴:Q({b:'vi',p:['gold','wood'],
 f:()=>G('kg',pa('M110 220L300 180L312 214L120 254Z','#a8723e','#5e3a1c',6)+[0,1,2,3].map(i=>ln(`M${118+i} ${226+i*7}L${302+i*2} ${187+i*7}`,'#fff6dd',2.5)).join(''))+G('bd4',[130,164,198,232,266].map((x,i)=>ci(x,110-(i%2)*24,11,['#ff8fae','#7cc8ff','#ffd34d','#a9d88a','#c3a2f5'][i],'#6a45ad',3)).join('')),
 c:[.1,'무릎 위에 척 올려놓고',1.7,'[구슬(珏)] 굴러가는 소리를',3.4,'바로 {지금(今)} 둥기둥~',5.2,'고운 {거문고}예요'],q:[['f',2.1,'둥기당기 둥당!']],e:'손가락에 물집이…',x:4,
 r:()=>{pop('kg',.2);[1,1.3,1.6,2,2.3].forEach(t=>s('ding',t));pop('bd4',1.6);mv('bd4',[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.8,1);sf(6,1.8);turn('bd4',0,2.7,1.4);turn('kg',1,3.8,1.1)}}),
棚:Q({b:'be',p:['wood','ink'],
 f:()=>G('sv',[0,1,2].map(i=>bo(176,96+i*56,130,11,'#d9a066','#7a4f28',4)).join('')+ln('M180 80V256M302 80V256','#7a4f28',8))+G('it',ci(206,82,13,'#ee5a4c','#8f1d1a',3)+bo(232,66,24,28,'#7cc8ff','#2f78b8')+ci(276,82,12,'#ffd34d','#a87400',3)+bo(196,118,34,32,'#a9d88a','#4f7f45')+bo(250,122,40,28,'#c3a2f5','#6a45ad')),
 c:[.1,'[나무(木)] 판을 톡톡 박아',1.8,'{벗(朋)}처럼 나란히 나란히',3.5,'물건을 착착 올리는',5.2,'편리한 {선반}이에요'],q:[['f',2.3,'간식은 맨 위에!']],e:'앗, 손이 안 닿아…',x:5,
 r:()=>{grow(0,.2,1.2);pop('sv',1.2);s('thud',1.3);sh.drop('it',1.9);sf(1,2);turn('it',1,3.1,1.8);hide('sv',3.3)}}),
酷:Q({b:'re',p:['violet','red'],a:'CR',
 f:()=>G('bt',pa('M118 90H142V126Q166 140 166 166V226H94V166Q94 140 118 126Z','#fff','#5d6976',5)+word(130,192,'酒','#a8322a',28)),
 c:[.1,'[술(酉)]에 잔뜩 취해서는',1.8,'큰 소리로 {알려요(告)}',3.4,'“너 노래 진짜 못해!”',5.2,'말이 너무 {심해요}'],q:[['a',1.5,'딸꾹! 야!!','#a8322a'],['f',3.5,'으앙, 너무해!']],e:'마음에 멍들었어…',x:5,ax:5,
 r:()=>{pop('bt',.2);mv('a',[[0,0,0],[8,0,12],[-6,0,-12],[0,0,0]],1,1);turn('bt',0,1.5,1.3);sa(2,1.4);s('alert',3.4);grow(1,2.9,1.7);sf(5,3.4)}}),
宰:Q({b:'or',p:['wood','red'],a:'CB',ao:'MUST',
 m:()=>G('ho',H.house(200,250,1.6),'50% 100%'),
 f:()=>G('pl',[0,1,2,3,4,5].map(i=>paper(176+(i%2)*8,216-i*22,70,26)).join('')),
 c:[.1,'커다란 [집(宀)] 안에',1.7,'{힘든(辛)} 일이 산더미!',3.4,'척척 맡아 다스리는',5.2,'듬직한 {재상}이에요'],q:[['f',2.1,'이걸 다 해요?!'],['a',3.4,'제게 맡기시오','#7a4f28']],e:'나는 쉴게!',
 r:()=>{pop('ho',.2);turn('ho',0,1.3,1.1);sh.drop('pl',1.6);sf(2,2);sa(1,3);turn('pl',1,3.2,1.8)}})
});

/* N1 Part 46 (廊寂伏碁俗漠邪晶墨鎮) — 2026-12-22 */
Object.assign(window.KTAKE,{
廊:Q({b:'be',p:['wood','ink'],
 m:()=>G('ho',H.house(196,250,1.7),'50% 100%'),
 f:()=>G('mn',ppl(190,250,.9,'#7cc8ff')+ppl(250,256,.9,'#a9d88a')),
 c:[.1,'커다란 [집(广)] 안 긴 마루를',1.8,'{사내(郎)}들이 왔다 갔다',3.5,'뚜벅뚜벅, 삐걱삐걱',5.2,'집 안의 {복도}예요'],q:[['@200,150',1.9,'밥은 드셨소?','#4d5a94'],['f',3.4,'뛰면 안 돼요!']],e:'슬라이딩은 돼요?',x:4,
 r:()=>{pop('ho',.2);turn('ho',0,1.1,1.1);fly('mn',[[-200,0],[-100,-8],[0,0]],1.3,.8);mv('mn',[[0,0],[30,-6],[0,0],[-20,-6],[0,0]],2.1,1);[1.5,1.9,2.4].forEach(t=>s('hop',t));turn('mn',1,3.2,1.8)}}),
寂:Q({b:'gy',p:['wood','violet'],
 m:()=>G('ho',H.house(196,250,1.6),'50% 100%'),
 f:()=>G('un',ppl(196,256,1.2,'#8d9bd6',{h:'#8d8d8d',m:'M-6 -46Q0 -52 6 -46'})),
 c:[.1,'다들 떠나고 텅 빈 [집(宀)]',1.8,'{작은아버지(叔)}만 덩그러니',3.4,'째깍째깍 시계 소리뿐…',5.2,'너무 {고요하고} 쓸쓸해요'],q:[['@196,140',1.9,'아무도 없냐…','#4d5a94'],['f',3.4,'제가 왔어요!']],e:'개굴개굴 노래할게요',
 r:()=>{pop('ho',.2);turn('ho',0,1.1,1.1);pop('un',1.5);s('sad',2);[2.4,2.8].forEach(t=>s('tick',t));sf(4,1.6);turn('un',1,3.2,1.8)}}),
伏:Q({b:'gr',p:['ink','brown'],
 f:()=>G('dg',H.beast(236,250,1.5,'dog'))+G('gm',ppl(114,262,1)),
 c:[.1,'“엎드려!” 하니 {개(犬)}가 납작',1.8,'옆에 있던 [사람(亻)]도',3.4,'덩달아 바닥에 넙죽!',5.2,'나란히 {엎드렸어요}'],q:[['f',.6,'엎드려!'],['@114,150',2,'저, 저도요?','#4d5a94']],e:'사람은 왜 해?',x:2,
 r:()=>{pop('dg',.2);pop('gm',.3);A('dg',[1,.6,.7].map(k=>({opacity:1,transform:`translate(0,${(1-k)*60}px) scale(1.05,${k})`})),1.1,.4);mv('gm',[[0,0,0],[0,20,-70]],2,.5);s('thud',2.4);turn('gm',0,2.9,1);turn('dg',1,3.5,1.4)}}),
碁:Q({b:'be',p:['wood','stone'],a:'CW',
 f:()=>G('bd5',bo(116,80,160,128,'#e8c07a','#7a4f28',6)+[0,1,2,3,4].map(i=>ln(`M${132+i*32} 90V198M126 ${96+i*24}H266`,'#7a4f28',2.5)).join(''))+G('st',[[164,120,1],[196,144,0],[196,120,1],[164,144,0],[228,144,1],[228,168,0]].map(q=>ci(q[0],q[1],11,q[2]?'#333':'#fff','#333',3)).join('')),
 c:[.1,'네모난 [그(其)] 판 위에',1.8,'까만 {돌(石)}, 하얀 {돌(石)}',3.4,'번갈아 딱! 딱! 놓아요',5.2,'머리 쓰는 {바둑}이에요'],q:[['a',1.9,'딱! 어떠냐?','#666'],['f',3.4,'한 수만 물러 줘…']],e:'오목이 더 쉬워',x:4,
 r:()=>{pop('bd5',.2);pop('st',1.6);s('tick',1.7);s('tick',2.1);s('tick',2.5);sa(1,1.7);turn('bd5',0,2.7,1.4);turn('st',1,3.7,1.2)}}),
俗:Q({b:'gr',p:['ink','leaf'],a:'C3',
 m:()=>G('mt',mtn(180,250,120,130)+mtn(290,250,120,150),'50% 100%'),
 f:()=>G('gm',ppl(112,262,1,'#ff8fae',{x:'<path d="M20 -34L44 -56" stroke="#4d5a94" stroke-width="7" stroke-linecap="round"/>'+ci(48,-60,13,'#ffd34d','#a87400',3)})),
 c:[.1,'깊은 {골짜기(谷)} 마을에',1.8,'옹기종기 모인 [사람(亻)]들',3.4,'해마다 다 같이 북 치고 춤추는',5.2,'오래된 {풍속}이에요'],q:[['a',2,'덩실덩실!','#a87400'],['f',3.5,'나도 배울래!']],e:'떡도 주는 거지?',
 r:()=>{pop('mt',.2);pop('gm',1.2);mv('gm',[[0,0,0],[0,-10,8],[0,0,0],[0,-10,-8],[0,0,0]],1.7,1);[1.8,2.2,2.6].forEach(t=>s('thud',t));hop('a',2);turn('gm',0,2.8,1);turn('mt',1,3.5,1.5)}}),
漠:Q({b:'fi',p:['water','orange'],
 f:()=>G('dn',pa('M60 262Q140 190 220 236Q280 200 350 262Z','#f3d77a','#c98a2a',5))+G('cc',ln('M250 240V150M250 206H222V178M250 192H280V166','#5fae52',17))+G('dp',H.drop(110,130,1.6)),
 c:[.1,'목말라! [물(氵)] 한 방울이',1.8,'어디에도 {없어요(莫)}',3.4,'가도 가도 모래뿐…',5.2,'끝없이 {넓은} 사막이에요'],q:[['f',.8,'물… 물…'],['f',2.7,'신기루였나 봐']],e:'개구리 살려!',x:5,
 r:()=>{pop('dn',.1);pop('cc',.4);sf(5,.7);pop('dp',.9);A('dp',[1,.3,1,.2].map(o=>({opacity:o})),1.4,.8);turn('dp',0,2.2,1);turn('cc',1,3.2,1.8);hide('dn',3.3)}}),
邪:Q({b:'vi',p:['violet','iron'],a:'CV',ao:'ANG',
 f:()=>G('fg',pa('M90 110Q150 80 212 110Q204 176 152 180Q98 176 90 110Z','#8f1d1a','#5a1512',5)+pa('M104 110L116 160L130 104ZM172 104L186 160L198 110Z','#fff','#5a1512',3)),
 c:[.1,'조용한 {고을(阝)}에 나타나',1.8,'[어금니(牙)]를 스윽 드러내며',3.5,'“히히, 뭘 훔쳐 볼까?”',5.2,'속이 {간사해요}'],q:[['a',1.8,'크흐흐흐…','#6a45ad'],['f',3.5,'다 보이거든?']],e:'썩 물러가라!',x:0,ax:5,
 r:()=>{grow(1,.4,1.2);pop('fg',1.8);s('alert',1.9);sh.puls('fg',2,1);turn('fg',0,3.1,1.7)}}),
晶:Q({b:'ni',p:['gold'],
 f:()=>[[200,96],[146,206],[256,206]].map((q,i)=>G('sn'+i,H.sun(q[0],q[1],25))).join('')+G('cr',pa('M200 60L250 120L200 230L150 120Z','#dff6ff','#2f78b8',5)+ln('M150 120H250M200 60L180 120L200 230L220 120Z','#7cc8ff',4)),
 c:[.1,'해가 하나, 둘, 셋!',1.8,'[해(日) 셋]이 한꺼번에 반짝',3.4,'수정처럼 투명하게 빛나니',5.2,'참 {맑아요}'],q:[['f',2.1,'선글라스 어딨지?']],e:'눈부셔서 못 보겠어',x:4,
 r:()=>{[0,1,2].forEach(i=>{pop('sn'+i,.2+i*.5);s('ding',.3+i*.5);hide('sn'+i,2.5)});sf(2,1.5);pop('cr',2.3);s('ding',2.5);turn('cr',0,3.2,1.8)}}),
墨:Q({b:'be',p:['ink','brown'],
 f:()=>G('mk',bo(168,90,56,110,'#333','#111',7)+word(196,136,'墨','#ffd34d',28))+G('st',pa('M100 214H300L284 256H116Z','#8d97a6','#3f4752',6)+el(200,216,84,12,'#333','#222',4)),
 c:[.1,'{흙(土)}으로 만든 벼루 위에',1.8,'[검은(黒)] 덩어리를 쓱쓱',3.5,'까만 물이 스르르 나오니',5.2,'글씨 쓰는 {먹}이에요'],q:[['f',2.3,'언제까지 갈아?']],e:'콧구멍도 까매졌어',x:4,
 r:()=>{pop('st',.2);pop('mk',1);mv('mk',[[-20,10],[24,10],[-20,10],[24,10],[0,0]],1.6,1.2);s('wind',1.8);s('wind',2.3);turn('mk',0,2.8,1.6);turn('st',1,3.9,1.1)}}),
鎮:Q({b:'gr',p:['iron','gold'],
 f:()=>G('pp',paper(176,130,140,110)+ln('M190 172H290M190 190H270','#c4c4c4',4))+G('wt',bo(196,86,100,26,'#8d97a6','#3f4752',5)+ci(246,82,10,'#ffd34d','#a87400',4)),
 c:[.1,'바람에 종이가 펄럭펄럭!',1.7,'[쇠(金)]로 만든 누름돌을',3.4,'{참되게(真)} 꾹! 올리니',5.2,'들뜬 걸 {진압했어요}'],q:[['f',.8,'날아간다, 잡아!'],['f',3.1,'이제 꼼짝 마!']],e:'내 마음도 눌러 줘',x:4,
 r:()=>{pop('pp',.2);s('wind',.4);mv('pp',[[0,0,0],[0,-20,-8],[0,0,6],[0,-20,-8],[0,0,0]],.5,1.4);grow(0,1.4,1.3);fly('wt',[[0,-120],[0,56]],2.1,.4,'ease-in');s('thud',2.4);hide('pp',3.4);turn('wt',1,3.3,1.7)}})
});

/* N1 Part 47 (洞履劣那殴娠奉憂朴亭) — 2026-12-22 */
Object.assign(window.KTAKE,{
洞:Q({b:'gr',p:['water','stone'],
 f:()=>G('cv',pa('M150 262Q150 90 236 86Q326 90 326 262Z','#9a948a','#5f5a52',6)+pa('M194 262Q194 160 238 158Q284 160 284 262Z','#3a3630','#222',4)),
 c:[.1,'똑, 똑, 똑… [물(氵)]방울이',1.9,'늘 {같은(同)} 곳만 톡톡톡',3.5,'천 년, 만 년 파 내려가',5.2,'뻥 뚫린 {동굴}이에요'],q:[['f',2.4,'야호~ 호~ 호~']],e:'방금 누가 대답했어!',x:2,
 r:()=>{grow(0,.3,1.4);[.4,.8,1.2].forEach(t=>s('splash',t));pop('cv',1.5);sh.puls('cv',2.1,.8,.03);turn('cv',1,3.1,1.8)}}),
履:Q({b:'or',p:['skin','brown'],
 f:()=>G('sh',pa('M110 236Q104 196 132 196Q150 214 184 220Q198 226 196 240H112Z','#ee5a4c','#8f1d1a',5)+pa('M216 236Q210 196 238 196Q256 214 290 220Q304 226 302 240H218Z','#ee5a4c','#8f1d1a',5)+ln('M112 246H198M218 246H304','#fff',7)+ln('M146 210l10 -8M160 216l10 -8M252 210l10 -8M266 216l10 -8','#fff',4)),
 c:[.1,'새 신을 신고 뛰어 보자!',1.7,'[몸(尸)]이 갔다가 왔다가',3.4,'{되풀이(復)}해서 저벅저벅',5.2,'꾹꾹 {밟고} 다녀요'],q:[['f',.8,'폴짝!'],['f',2.7,'또 갔다 올게!']],e:'벌써 구멍 났어…',x:4,
 r:()=>{pop('sh',.2);mv('sh',[[0,0],[16,-16],[0,0],[-16,-16],[0,0],[16,-16],[0,0]],.7,1.8);[.8,1.3,1.8,2.3].forEach(t=>s('hop',t));hop('f',.8);grow(0,2,1.1);turn('sh',1,3.1,2)}}),
劣:Q({b:'gy',p:['water','red'],
 f:()=>G('db',ln('M130 200H270','#5d6976',11)+bo(104,164,30,72,'#8d97a6','#3f4752',8)+bo(266,164,30,72,'#8d97a6','#3f4752',8)),
 c:[.1,'끙! 역기를 들어 보지만',1.8,'{힘(力)}이 너무너무',3.4,'[적으니(少)] 꿈쩍도 안 해요',5.2,'친구보다 {못해요}'],q:[['f',1,'으라차차!'],['f',2.9,'…한 개도 못 들어']],e:'내일부터 운동!',x:5,
 r:()=>{pop('db',.2);sf(1,.8);sh.shake('db',1,1.2,3);s('thud',1.2);s('thud',2);sf(5,2.4);turn('db',1,2.5,1.2);grow(0,3.6,1.3)}}),
那:Q({b:'sky',p:['ink','leaf'],
 f:()=>G('vl',H.house(290,130,.4)+H.house(326,136,.35))+G('rd',ln('M60 250Q120 190 180 210T290 140','#c98b4f',12)+ln('M60 250Q120 190 180 210T290 140','#fff6dd',3)),
 c:[.1,'저 멀리 보이는 {고을(阝)}까지',1.9,'길은 자꾸 [늘어지는데(冄)]',3.5,'“대체 언제 도착해?”',5.2,'{어찌} 가면 좋을까요'],q:[['f',2.5,'아직도 멀었어?']],e:'업어 줘…',x:5,
 r:()=>{pop('vl',.1);hide('vl',1.4);pop('rd',.3);A('rd',[.5,.8,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.3,1.2);grow(1,1.3,1.1);sf(4,2);turn('rd',0,3.1,1.7)}}),
殴:Q({b:'re',p:['wood','red'],a:'CR',ao:'ANG',
 f:()=>G('bg7',pa('M110 100Q144 88 176 100L184 214Q144 232 102 214Z','#c98b4f','#7a4f28',5)+ln('M144 40V96','#5d6976',6)+word(144,168,'샌드백','#fff',20))+G('ft',ci(240,150,28,'#ee5a4c','#8f1d1a',5)+bo(260,136,34,28,'#fff','#8f1d1a',4)),
 c:[.1,'체육관 [구역(区)]마다 샌드백!',1.8,'{몽둥이(殳)} 같은 주먹으로',3.4,'퍽! 퍽! 퍽!',5.2,'세게 {때려요}'],q:[['a',1.9,'얍! 얍!','#a8322a'],['f',3.4,'샌드백만 쳐야 해!']],e:'사람은 안 돼요!',x:0,
 r:()=>{pop('bg7',.2);pop('ft',1.5);mv('ft',[[0,0],[-40,0],[0,0],[-40,0],[0,0]],1.7,1);[1.95,2.45].forEach(t=>s('thud',t));wob('bg7',2,12,1);turn('bg7',0,2.9,1.2);turn('ft',1,3.6,1.2)}}),
娠:Q({b:'pk',p:['pink','violet'],
 f:()=>G('gi',girl(210,256,1.4,'#ff9ac0')+ci(210,226,26,'#ffd6e2','#a84a70',4))+G('bb',H.tad(210,226,.2,'joy')),
 c:[.1,'[여자(女)]의 배가 볼록!',1.8,'그 안에서 아기가 꼬물꼬물',3.4,'{꿈틀(辰)}, 톡! 발로 찼어요',5.2,'아기를 {밴} 거예요'],q:[['f',2.2,'지금 움직였어!']],e:'혹시 올챙이…?',
 r:()=>{pop('gi',.2);pop('bb',1.3);mv('bb',[[0,0],[5,-3],[-5,3],[5,3],[0,0]],1.7,1.3);sf(2,2.1);hide('bb',3.1);turn('gi',0,3,1.1);grow(1,3.6,1.4)}}),
奉:Q({b:'ye',p:['skin','red'],
 f:()=>G('tr',bo(130,150,140,14,'#c98b4f','#7a4f28',5)+ci(174,128,20,'#ee5a4c','#8f1d1a',4)+ci(214,128,20,'#ffd34d','#a87400',4)+ci(194,100,20,'#a9d88a','#4f7f45',4))+G('hn',H.hand(150,210,1.2,14)+`<g transform="translate(400 0) scale(-1 1)">${H.hand(150,210,1.2,14)}</g>`),
 c:[.1,'귀한 과일을 준비했어요',1.7,'[두 손]으로 공손히',3.3,'{물건(丰)}을 높이높이 올려',5.2,'소중히 {받들어요}'],q:[['f',2.2,'할머니, 드세요!']],e:'하나만 먹어도 돼요?',x:4,
 r:()=>{pop('tr',.2);pop('hn',1.5);['tr','hn'].forEach(n=>mv(n,[[0,0],[0,-24]],2,.6));sf(3,2);turn('hn',0,2.8,1.2);turn('tr',1,3.6,1.2)}}),
憂:Q({b:'gy',p:['skin','violet@326,150','red','brown'],
 f:()=>G('hd',ppl(200,220,1.7,'#8d9bd6',{m:'M-6 -45Q0 -51 6 -45'}))+G('zz',ln('M150 46q12 -20 24 0t24 0t24 0','#6b7688',7)),
 c:[.1,'시험 전날, [머리(頁)]를',1.8,'두 팔로 폭 {감싸고(冖)}',3.3,'[마음(心)] 졸이며 {서성이니(夂)}',5.2,'{근심}이 가득해요'],q:[['f',1.9,'하나도 안 봤는데…']],e:'일단 자고 보자!',x:4,
 r:()=>{pop('hd',.2);pop('zz',.8);sh.shake('hd',1,1,4);sf(5,1.4);hide('zz',1.9);turn('hd',0,1.9,1);grow(1,2.7,.6);grow(2,3.3,.9);grow(3,4.1,.8)}}),
朴:Q({b:'gr',p:['wood','brown'],
 f:()=>G('lg',bo(110,150,170,70,'#c98b4f','#7a4f28',12)+el(280,185,17,35,'#f3d7a0','#7a4f28',5)+ci(280,185,8,'none','#7a4f28',3)+ln('M130 172H230M150 196H250','#7a4f28',4)),
 c:[.1,'칠도 안 하고 깎지도 않은',1.7,'통[나무(木)] 그대로!',3.3,'{점(卜)} 하나 콕 찍힌 게 전부',5.2,'참 {순박해요}'],q:[['f',2.1,'있는 그대로가 멋져']],e:'나도 세수 안 할래!',
 r:()=>{sh.drop('lg',.2);sh.puls('lg',1.7,.7,.05);turn('lg',0,2.5,1.4);grow(1,3.8,.9);s('tick',3.9)}}),
亭:Q({b:'gr',p:['wood','iron'],
 m:()=>G('hl',pa('M70 262Q100 206 200 204Q300 206 330 262Z','#8fbf7a','#4f7f45',5),'50% 100%'),
 f:()=>G('pv',pa('M124 116L200 66L276 116Z','#5fae52','#3f7f35',5)+ln('M146 116V206M254 116V206','#c0392b',11)+ln('M136 186H264','#c0392b',9))+G('nl',ln('M200 130V196M182 130H218','#5d6976',9)),
 c:[.1,'바람 솔솔 부는 [높은(高)] 곳에',1.9,'{못(丁)}을 쾅쾅 박아',3.5,'기둥 세우고 지붕 올리니',5.2,'쉬어 가는 {정자}예요'],q:[['f',2.2,'여기 명당이네!']],e:'낮잠 자러 가자~',x:6,
 r:()=>{pop('hl',.1);sh.drop('pv',.5);fly('nl',[[0,-110],[0,0]],1.8,.4,'ease-in');s('thud',2.1);s('thud',2.4);turn('pv',0,2.8,1.4);turn('nl',1,3.9,1);hide('hl',3.4)}})
});

/* N1 Part 48 (怪酔惜穫佳潤悼乏該赴) — 2026-12-22 */
Object.assign(window.KTAKE,{
怪:Q({b:'ni',p:['red','brown'],
 f:()=>G('ms',pa('M176 250Q160 140 230 120Q304 130 296 250Z','#a87a4a','#5a3f28',6)+ci(214,174,15,'#fff','#222',4)+ci(254,170,20,'#fff','#222',4)+ci(214,176,6,'#222')+ci(256,172,7,'#222')+ln('M206 212q12 12 24 0t24 0','#222',5)),
 c:[.1,'밤마다 들리는 이상한 소리…',1.8,'{흙덩이(圣)}가 벌떡 일어나!',3.4,'[마음(忄)]이 덜컹 무거워져요',5.2,'정말 {괴이한} 일이에요'],q:[['@240,104',2,'쿠르르릉…','#5a3f28'],['f',3.5,'이, 이게 뭐야?']],e:'꿈이었으면…',x:2,
 r:()=>{s('wind',.2);sh.shake('f',.5,.8,2);fly('ms',[[0,150],[0,-8],[0,0]],1.3,.6);s('alert',1.7);sf(2,1.8);sh.shake('ms',2,.9,4);turn('ms',1,2.8,1.4);grow(0,3.6,1.3)}}),
酔:Q({b:'or',p:['violet','red'],a:'CR',
 f:()=>G('bt',pa('M118 80H146V120Q172 134 172 162V230H92V162Q92 134 118 120Z','#fff','#5d6976',5)+word(132,190,'酒','#a8322a',30))+G('sw',ln('M230 90q30 -20 40 6t-30 26t-26 -34t56 -18t24 62','#ff8fae',8)),
 c:[.1,'[술(酉)] 한 병을 앞에 두고',1.8,'마지막 {끝(卒)}까지 꿀꺽꿀꺽!',3.5,'눈앞이 뱅글뱅글~',5.2,'잔뜩 {취했어요}'],q:[['a',2,'한 잔 더! 딸꾹','#a8322a'],['f',3.6,'이제 그만!']],e:'난 식혜가 좋아',ax:2,
 r:()=>{pop('bt',.2);wob('bt',1,14,.9);pop('sw',1.9);sh.spin('sw',2,1.3,360);mv('a',[[0,0,0],[10,0,16],[-6,0,-16],[10,0,14],[0,0,0]],1.9,1.6);turn('bt',0,2.8,1.3);turn('sw',1,3.8,1.1)}}),
惜:Q({b:'vi',p:['red','gold'],
 f:()=>G('tb',`<g transform="translate(240 170) scale(1.3)">`+ci(-24,-52,12,'#c98b4f','#7a4f28',4)+ci(24,-52,12,'#c98b4f','#7a4f28',4)+el(0,20,34,34,'#c98b4f','#7a4f28',4)+ci(0,-30,32,'#c98b4f','#7a4f28',4)+ci(-11,-34,4,'#222')+ci(11,-34,4,'#222')+el(0,-20,10,7,'#f3dcb0')+ln('M8 14l12 0M14 8v12','#fff',4)+'</g>'),
 c:[.1,'{옛날(昔)}부터 함께한 곰 인형',1.9,'이제 떠나보내려 하니',3.5,'[마음(忄)]이 자꾸 콕콕…',5.2,'너무 {아까워요}'],q:[['f',2.2,'안녕, 곰돌아…']],e:'역시 못 버리겠어!',x:5,
 r:()=>{pop('tb',.2);mv('tb',[[0,0],[30,0],[60,0],[0,0]],1.9,1.2);sf(5,2);s('sad',2.2);turn('tb',1,3,1.4);grow(0,3.9,1.1)}}),
穫:Q({b:'fi',p:['gold','leaf'],o:'BAND',
 f:()=>G('gn',H.grain(196,262,1.3)+H.grain(236,262,1.4)+H.grain(276,262,1.3),'50% 100%')+G('hn',H.hand(236,190,1.5,0)),
 c:[.1,'누렇게 익은 [벼(禾)]가 출렁',1.8,'한 움큼 꽉 {잡아(蒦)}',3.4,'쓱쓱 베어 담으니',5.2,'가을걷이, {거두어요}'],q:[['f',2.2,'풍년이로구나!']],e:'허리가 안 펴져…',x:5,
 r:()=>{pop('gn',.2);wob('gn',.5,5,1);grow(0,1.1,1.3);pop('hn',1.8);sf(1,1.8);mv('hn',[[0,0],[0,-20],[0,0]],2.2,.6);turn('hn',1,3,2);hide('gn',3.2)}}),
佳:Q({b:'pk',p:['ink','leaf'],
 f:()=>G('gi',girl(112,262,1.1,'#7cc8ff'))+G('jd',pa('M206 240V120L240 80L274 120V240Z','#a9e0c0','#3f8a5a',6)+ln('M224 150H256M224 180H256M224 210H256','#3f8a5a',5)+H.spark(286,90,13)+H.spark(196,120,9)),
 c:[.1,'귀한 옥 {홀(圭)}을 들고',1.8,'사뿐사뿐 걷는 [사람(亻)]',3.4,'모두가 “와아!” 돌아봐요',5.2,'참 {아름다워요}'],q:[['f',2.1,'눈을 못 떼겠어!']],e:'나도 나도! 찰칵!',
 r:()=>{pop('jd',.2);s('ding',.4);pop('gi',1);mv('gi',[[0,0],[8,-6],[16,0],[8,-6],[0,0]],1.4,1.2);sf(2,2);turn('gi',0,2.7,1);turn('jd',1,3.4,1.5)}}),
潤:Q({b:'gr',p:['water','ink'],
 f:()=>G('lf',pa('M170 180Q200 100 310 110Q300 220 200 224Q180 214 170 180Z','#a9d88a','#4f7f45',5)+ln('M176 214Q230 180 296 122','#4f7f45',4))+G('dr',H.drop(226,130,1.3)+H.drop(262,160,1.1)+H.drop(210,184,1.1)),
 c:[.1,'바싹 마른 잎사귀에',1.7,'[물(氵)]이 똑똑똑',3.3,'{덤(閏)}으로 한 방울 더!',5.2,'촉촉하고 {윤택해요}'],q:[['f',2.4,'내 피부도 촉촉!']],e:'개구리는 물이 최고!',
 r:()=>{pop('lf',.2);grow(0,1.3,1.1);fly('dr',[[0,-120],[0,0]],1.8,.6,'ease-in');s('splash',2.2);sh.puls('lf',2.3,.6,.06);hide('dr',3.2);turn('lf',1,3.2,1.9)}}),
悼:Q({b:'gy',p:['red','violet'],
 f:()=>G('fr',bo(186,90,100,124,'#333','#111',6)+bo(198,102,76,100,'#fff','#8d8d8d',2)+`<g transform="translate(236 200) scale(.85)">`+pa('M-34 0Q-30 -36 0 -36Q30 -36 34 0Z','#8d9bd6','#4d5a94',4)+ci(0,-62,25,'#f7d0aa','#c99a6a',4)+pa('M-25 -66Q-22 -92 0 -92Q22 -92 25 -66Q0 -78 -25 -66Z','#bbb')+ln('M-12 -60q4 4 8 0M4 -60q4 4 8 0M-6 -48Q0 -44 6 -48','#555',3)+'</g>')+G('fw',flw(200,236,12,'#fff')+flw(236,242,12,'#fff')+flw(272,236,12,'#fff')),
 c:[.1,'존경하던 {높은(卓)} 분이',1.8,'먼 곳으로 떠나셨어요',3.4,'[마음(忄)]을 모아 꽃을 놓고',5.2,'깊이 {슬퍼해요}'],q:[['f',2.2,'편히 쉬세요…']],e:'잊지 않을게요',x:5,
 r:()=>{pop('fr',.2);sf(5,.9);pop('fw',1.8);mv('f',[[0,0,0],[0,4,-14],[0,4,-14],[0,0,0]],1.9,1.2);turn('fr',1,3,1.6);hide('fw',3.3);grow(0,3.9,1.1)}}),
乏:Q({b:'gy',p:['red','brown'],
 f:()=>G('ps',H.money(200,170,2))+G('hl',ci(214,196,11,'#6a4a2c'))+G('cn',ci(214,196,11,'#ffd34d','#a87400',4)),
 c:[.1,'시장에 {가는(之)} 길에',1.7,'구멍으로 동전이 또르르…',3.3,'[빠진(丿)] 줄도 몰랐더니',5.2,'돈이 {모자라요}'],q:[['f',2,'어? 가벼운데?']],e:'두부 반 모만 주세요',x:5,
 r:()=>{pop('ps',.2);pop('hl',1.2);fly('cn',[[0,0],[-20,40],[-90,60],[-180,62]],1.5,1);s('ding',1.6);s('ding',2);hide('cn',2.5);sf(5,2.1);hide('hl',2.7);turn('ps',1,2.7,1.5);grow(0,4,.8)}}),
該:Q({b:'ye',p:['ink','brown'],
 f:()=>G('pg',pig(240,250,1.2))+G('ok',ci(296,110,26,'none','#d9302c',8)),
 c:[.1,'“코가 납작하고 꿀꿀!”',1.8,'그 [말(言)]에 딱 맞는 건?',3.3,'{돼지(亥)} 등장!',5.2,'전부 갖춰 {해당해요}'],q:[['f',.6,'이건 뭘까요?'],['@230,160',2.7,'저요, 꿀!','#c04a78']],e:'정답입니다!',
 r:()=>{grow(0,.9,1.5);fly('pg',[[180,0],[80,-10],[0,0]],2.1,.7);s('hop',2.3);pop('ok',2.9);s('ding',2.9);turn('pg',1,3.7,1.4);hide('ok',4)}}),
赴:Q({b:'gr',p:['orange','violet'],
 f:()=>G('sg',H.sign(262,200,'동쪽!','#6a45ad'))+G('ds',wind(200)),
 c:[.1,'{점(卜)}괘가 동쪽을 가리켜요',1.9,'그럼 바로 [달려가자(走)]!',3.5,'헉헉, 쉬지 않고 가서',5.2,'드디어 {다다랐어요}'],q:[['f',.9,'동쪽에 보물이?!'],['f',2.6,'간다아아!']],e:'우리 집이잖아…',x:4,
 r:()=>{pop('sg',.2);turn('sg',1,1.6,.9);pop('ds',2);s('wind',2.1);mv('f',[[0,0],[-14,-10],[0,0],[-14,-10],[0,0]],2.1,1.2);sf(2,2.2);turn('ds',0,3.1,1.8)}})
});

/* N1 Part 49 (桑髄虎盆穂壮堤飢傍疫) — 2026-12-22 */
Object.assign(window.KTAKE,{
桑:Q({b:'gr',p:['skin','wood'],
 m:()=>G('tr',H.tree(200,262,1.6),'50% 100%'),
 f:()=>G('hn',H.hand(130,140,1,20)+H.hand(200,96,1,0)+H.hand(268,140,1,-20)),
 c:[.1,'커다란 {나무(木)}에 잎이 가득',1.8,'[여러 손(又)]이 쑥쑥 나와',3.4,'누에 먹일 잎을 톡톡 따요',5.2,'고마운 {뽕나무}예요'],q:[['f',2.2,'누에야, 밥 먹자!']],e:'뽕! …나 아니야',x:4,
 r:()=>{pop('tr',.2);pop('hn',1.6);mv('hn',[[0,0],[0,14],[0,0],[0,14],[0,0]],1.9,1);[2,2.4].forEach(t=>s('tick',t));turn('tr',1,2.7,1.2);turn('hn',0,3.5,1.4)}}),
髄:Q({b:'re',p:['wool','red'],o:'GLS',
 f:()=>G('bn',`<g transform="rotate(-20 230 160)">`+pa('M170 140Q150 120 166 110Q182 104 184 124H276Q278 104 294 110Q310 120 290 140Q310 160 294 170Q278 176 276 156H184Q182 176 166 170Q150 160 170 140Z','#fff','#888',5)+'</g>')+G('mr',`<g transform="rotate(-20 230 160)">`+ln('M190 140H270','#ee5a4c',11)+'</g>'),
 c:[.1,'단단한 [뼈(骨)] 속을 보면',1.8,'빈 길을 {따라(随)} 졸졸졸',3.4,'빨간 피를 만드는',5.2,'뼛속 {골수}예요'],q:[['f',2.2,'공장이 돌아간다!']],e:'우유 많이 마시자!',
 r:()=>{pop('bn',.2);pop('mr',1.7);A('mr',[1,.4,1,.4,1].map(o=>({opacity:o})),1.9,.8);s('splash',1.9);sf(1,1.9);turn('bn',0,2.7,1.5);turn('mr',1,3.6,1.6)}}),
虎:Q({b:'gr',p:['orange','brown'],
 f:()=>G('tg',ci(152,104,18,'#ffab4a','#7a4f28',5)+ci(248,104,18,'#ffab4a','#7a4f28',5)+ci(200,144,58,'#ffab4a','#7a4f28',5)+el(200,170,28,20,'#fff')+ln('M200 92V112M182 94L186 110M218 94L214 110M146 140H162M148 156L164 154M254 140H238M252 156L236 154','#333',6)+ci(180,138,6,'#222')+ci(220,138,6,'#222')+pa('M192 158H208L200 168Z','#d96a7a')+ln('M200 168q-10 14 -18 4M200 168q10 14 18 4','#333',4))+G('lg',ln('M170 210V256M230 210V256','#ffab4a',24)),
 c:[.1,'어흥! [호랑이 머리(虍)]에',1.8,'튼튼한 {다리(儿)} 두 개!',3.4,'산속을 어슬렁어슬렁',5.2,'무서운 {범}이에요'],q:[['@200,70',1,'어흥!!','#7a4f28'],['f',3.1,'떡 없어요!']],e:'곶감 줄게요…',x:2,
 r:()=>{pop('tg',.2);s('alert',1);sh.puls('tg',1,.7);sf(2,1.1);pop('lg',1.8);['tg','lg'].forEach(n=>mv(n,[[0,0],[10,-4],[0,0],[-10,-4],[0,0]],2,.9));turn('tg',0,3,1.5);turn('lg',1,3.9,1)}}),
盆:Q({b:'be',p:['red','iron'],
 f:()=>G('fd',[[150,150,'#ee5a4c'],[200,136,'#ffd34d'],[250,150,'#a9d88a'],[176,116,'#c3a2f5'],[226,114,'#ff8fae']].map(q=>ci(q[0],q[1],21,q[2],'#7a4f28',4)).join(''))+G('ts',pa('M94 196H306L284 240H116Z','#c9d3de','#5d6976',6)),
 c:[.1,'맛있는 떡을 골고루',1.8,'친구 수대로 [나눠(分)]',3.4,'넓은 {그릇(皿)}에 담으니',5.2,'커다란 {동이}, 쟁반이에요'],q:[['f',2.1,'너 하나, 나 셋!']],e:'계산은 정확히!',
 r:()=>{pop('ts',.2);sh.drop('fd',.6);A('fd',[1,1.25,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.9,.7);s('tick',2);turn('fd',0,2.7,1.2);turn('ts',1,3.6,1.2)}}),
穂:Q({b:'fi',p:['gold','orange'],
 f:()=>G('gn',H.grain(236,262,1.9),'50% 100%'),
 c:[.1,'봄에 심은 [벼(禾)]가 자라',1.8,'고개를 푹 숙이며',3.3,'고마운 {은혜(恵)}를 베푸는',5.2,'알알이 {이삭}이에요'],q:[['f',2.1,'인사성도 바르네!']],e:'밥 두 그릇 예약!',
 r:()=>{pop('gn',.2);A('gn',[.4,.8,1].map(k=>({opacity:1,transform:`scale(${k})`})),.2,1);grow(0,1,1.3);wob('gn',1.8,10,1);turn('gn',1,3.1,1.9)}}),
壮:Q({b:'re',p:['wood','red'],o:'BAND',
 f:()=>G('sp',ln('M116 262V100','#8a5a2c',12)+pa('M116 50L134 100H98Z','#dfe6ee','#5d6976',5))+G('mn',ppl(236,262,1.6,'#ee5a4c',{m:'M-8 -48H8',x:'<path d="M-16 -70l10 5M16 -70l-10 5" stroke="#222" stroke-width="4"/>'})),
 c:[.1,'[나무 창(丬)]을 턱 짚고 선',1.8,'떡 벌어진 어깨의 {선비(士)}',3.5,'“덤벼라!” 우렁찬 목소리',5.2,'정말 {씩씩해요}'],q:[['@240,96',2.3,'덤벼라!!','#a8322a'],['f',3.5,'저는 구경만…']],e:'나도 근육 있다고!',
 r:()=>{pop('sp',.2);s('thud',.3);pop('mn',1.5);sh.puls('mn',1.9,.8,.06);turn('sp',0,2.6,1.1);turn('mn',1,3.4,1.5)}}),
堤:Q({b:'wa',p:['brown','stone'],
 f:()=>G('wv',pa('M-10 262V170q20 -20 40 0t40 0t40 0t40 0V262Z','#7cc8ff','#2f78b8',5))+G('dk',pa('M170 262L196 120H270L306 262Z','#b88a5a','#6a4a2c',6)+ln('M190 170H284M182 214H294','#6a4a2c',4)),
 c:[.1,'강물이 철썩철썩 넘쳐요!',1.8,'[흙(土)]을 {곧게(是)} 쌓아',3.4,'물길을 턱! 막아 주는',5.2,'든든한 {둑}이에요'],q:[['f',.7,'마을이 위험해!'],['f',2.7,'휴, 막았다']],e:'구멍은 없겠지?',x:4,
 r:()=>{fly('wv',[[-120,0],[-40,0],[0,0]],.1,1);s('splash',.3);sf(2,.6);pop('dk',1.6);s('thud',1.8);mv('wv',[[0,0],[-24,0],[0,0]],2,.9);s('splash',2.2);hide('wv',2.9);grow(0,2.8,1.1);turn('dk',1,3.6,1.5)}}),
飢:Q({b:'gy',p:['wool','wood'],
 f:()=>G('tb',ln('M120 200H300M144 200V256M276 200V256','#8a5a2c',11)+H.bowl(210,180,1.2)),
 c:[.1,'“[밥(食)] 먹자!” 달려왔더니',1.9,'빈 {받침(几)}뿐이에요',3.5,'꼬르륵, 꼬르르륵…',5.2,'너무 {굶주렸어요}'],q:[['f',.7,'밥이다, 밥!'],['f',2.3,'텅 비었어?!']],e:'배가 등에 붙었어',x:5,
 r:()=>{pop('tb',.2);sf(2,.7);grow(0,1.1,1.4);sf(5,2.2);s('sad',2.4);sh.shake('f',3.4,.8,2);turn('tb',1,3.2,1.6)}}),
傍:Q({b:'gr',p:['ink','leaf'],a:'C1',
 f:()=>G('gm',ppl(120,262,1))+G('ey',H.eye(236,140,1.3)+ln('M180 140H160M292 140h20M168 132l-10 8l10 8M304 132l10 8l-10 8','#4f7f45',6)),
 c:[.1,'한 [사람(亻)]이 서서',1.7,'{두루(旁)} 둘러봐요',3.3,'“바로 옆에 있었네!”',5.2,'가까운 {곁}이에요'],q:[['a',1.7,'나 여기 있어!','#2f78b8'],['f',3.2,'옆에 있어 줘서 고마워']],e:'우린 짝꿍!',
 r:()=>{pop('gm',.2);pop('ey',1.5);mv('ey',[[0,0],[-24,0],[24,0],[0,0]],1.7,1.1);turn('gm',0,2.6,1);turn('ey',1,3.3,1.7)}}),
疫:Q({b:'vi',p:['violet','red'],o:'STETH',
 f:()=>[[170,150],[240,120],[270,190],[200,210]].map((q,i)=>G('v'+i,[0,45,90,135].map(k=>`<path d="M-26 0H26" transform="translate(${q[0]} ${q[1]}) rotate(${k})" stroke="#4f7f45" stroke-width="6" stroke-linecap="round"/>`).join('')+ci(q[0],q[1],18,'#a9d88a','#4f7f45',4)+ci(q[0]-6,q[1]-3,3,'#222')+ci(q[0]+6,q[1]-3,3,'#222'))).join(''),
 c:[.1,'콜록! 무서운 [병(疒)]이',1.7,'{몽둥이(殳)}로 치듯 퍽퍽',3.3,'옆으로, 옆으로 번져요',5.2,'{전염병}이에요, 조심!'],q:[['f',2.2,'손부터 씻자!']],e:'마스크도 꼭!',x:0,
 r:()=>{[0,1,2,3].forEach(i=>{pop('v'+i,.3+i*.5);s('tick',.3+i*.5)});sf(2,1.5);hide('v0',2.7);hide('v1',2.7);grow(0,2.6,1.2);hide('v3',3.6);turn('v2',1,3.6,1.3)}})
});

/* N1 Part 50 (累痴搬癒郭尿凶吐宴賓) — 2026-12-22 */
Object.assign(window.KTAKE,{
累:Q({b:'fi',p:['leaf','red'],
 f:()=>G('fd',H.field(130,56,140,74))+G('sp',H.spool(150,220,1,'#ee5a4c')+H.spool(200,220,1,'#ffd34d')+H.spool(250,220,1,'#7cc8ff')+H.spool(175,164,1,'#a9d88a')+H.spool(225,164,1,'#c3a2f5')),
 c:[.1,'널따란 [밭(田)] 한쪽에',1.8,'{실(糸)}뭉치를 쌓고, 쌓고',3.4,'또 쌓아 올리니',5.2,'{여러} 겹이 됐어요'],q:[['f',2.1,'하나만 더 올릴까?']],e:'어어, 쓰러진다!',x:2,
 r:()=>{pop('fd',.2);sh.drop('sp',1.4);sh.shake('sp',2.3,.6,3);turn('fd',0,2.7,1.1);turn('sp',1,3.4,1.5)}}),
痴:Q({b:'vi',p:['violet','ink'],o:'GLS',
 f:()=>G('bk',H.book(210,170,1.6,'#6a45ad')+word(174,176,'가나','#d9302c',26)+word(248,176,'다라','#2f78b8',26))+G('qm',word(150,100,'?','#6a45ad',46)+word(210,80,'?','#ee5a4c',56)+word(270,100,'?','#2f78b8',46)),
 c:[.1,'{아는(知)} 게 많다더니',1.8,'책을 거꾸로 들고 있네요',3.4,'머리에 [병(疒)]이라도 났나?',5.2,'참 {어리석어요}'],q:[['f',1.9,'음, 어려운 책이군']],e:'앗, 거꾸로였어?',x:2,
 r:()=>{pop('bk',.2);A('bk',[0,180].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),.8,.6);sf(1,1);pop('qm',2);wob('qm',2.2,8);turn('bk',1,2.8,1.5);turn('qm',0,3.8,1.1)}}),
搬:Q({b:'wa',p:['frog','wood'],o:'BAND',
 f:()=>G('bt',pa('M176 210H320L296 250H200Z','#c98b4f','#7a4f28',6)+ln('M160 256q14 -10 28 0t28 0t28 0t28 0t28 0t28 0','#2f78b8',6))+G('bx',bo(206,162,42,44,'#ffd34d','#a87400',4)+bo(252,170,40,36,'#ff8fae','#a84a70',4)),
 c:[.1,'[손(扌)]으로 번쩍 들어서',1.8,'{배(般)}에 차곡차곡 싣고',3.5,'노를 저어 영차영차',5.2,'짐을 {옮겨요}'],q:[['f',2.2,'조심, 조심!']],e:'이사 비용은요?',
 r:()=>{pop('bt',.2);grow(0,.5,1.1);sf(1,1);fly('bx',[[-90,-60],[-40,-110],[0,0]],1.4,.8);s('thud',2.1);['bt','bx'].forEach(n=>mv(n,[[0,0],[0,6],[0,0],[0,6],[0,0]],2.3,.8));hide('bx',3.2);turn('bt',1,3.2,1.8)}}),
癒:Q({b:'pk',p:['violet','leaf'],a:'C2',ao:'STETH',
 f:()=>G('bd2',H.bed(200,250,1.3))+G('ht',H.heart(200,120,1.7)),
 c:[.1,'[병(疒)]이 나서 누웠는데',1.8,'따뜻하게 돌봐 주니',3.3,'하루하루 {나아져서(愈)}',5.2,'말끔히 {나았어요}'],q:[['a',1.9,'아, 해 보세요','#c04a78'],['f',3.4,'이제 안 아파!']],e:'주사는 싫어요…',x:4,
 r:()=>{pop('bd2',.2);sf(5,.7);pop('ht',1.7);sh.puls('ht',2,1,.18);turn('bd2',0,2.6,1.2);sf(3,3.3);turn('ht',1,3.4,1.7);s('ding',5)}}),
郭:Q({b:'gr',p:['stone','brown'],
 m:()=>G('ho',H.house(150,220,.7)+H.house(250,220,.7)+H.house(200,196,.7)),
 f:()=>G('wl',pa('M80 262V190H100V204H124V190H148V204H172V190H196V204H220V190H244V204H268V190H292V204H316V262Z','#c4beb4','#6f6a62',5)+ln('M82 232H314M130 204V232M190 232V260M250 204V232','#6f6a62',3)),
 c:[.1,'옹기종기 모인 {고을(阝)}을',1.8,'돌담으로 빙 [둘러싸(享)]',3.4,'아무도 못 들어오게!',5.2,'든든한 {둘레}, 성곽이에요'],q:[['f',2.2,'문은 어디 있지?']],e:'나도 못 들어가네?!',x:2,
 r:()=>{pop('ho',.2);fly('wl',[[0,120],[0,-6],[0,0]],1.4,.7);s('thud',2);turn('ho',1,2.6,1.1);turn('wl',0,3.3,1.7)}}),
尿:Q({b:'wa',p:['skin','gold'],
 f:()=>G('dr',H.door(200,250,1.6,'#7cc8ff')+word(200,150,'화장실','#fff',20))+G('dp',H.drop(180,190,1.3,'#ffd34d')+H.drop(210,220,1.5,'#ffd34d')+H.drop(236,186,1.2,'#ffd34d')),
 c:[.1,'급하다, 급해! 화장실로 뛰어',1.8,'[몸(尸)] 밖으로 쪼르르~',3.4,'시원하게 나오는 {물(水)}',5.2,'바로 {오줌}이에요'],q:[['f',.8,'비켜, 비켜!'],['f',2.6,'휴우… 살았다']],e:'손은 꼭 씻기!',
 r:()=>{pop('dr',.2);mv('f',[[0,0],[-6,-8],[0,0],[-6,-8],[0,0]],.8,.9);pop('dp',2);s('splash',2.1);sf(3,2.4);turn('dr',0,2.4,1.1);mv('dp',[[0,-10],[0,16],[0,0]],2.1,1);turn('dp',1,3.6,1.3)}}),
凶:Q({b:'gy',p:['red','brown'],w:0,
 f:()=>G('pt',pa('M100 150V250H304V150H280V226H124V150Z','#8a6a4a','#5a3f28',5))+G('sn',ln('M170 100L230 180M230 100L170 180','#d9302c',13)),
 c:[.1,'조심조심 걸어가다가',1.6,'[구덩이(凵)]에 쿵!',3,'다리가 {엇갈려(㐅)} 넘어졌어요',5.2,'오늘 운수, {흉해요}'],q:[['f',1.7,'으아아악!'],['f',3.2,'꼬리뼈가…']],e:'집에만 있을걸',x:5,
 r:()=>{pop('pt',.1);mv('f',[[0,0],[-40,-30],[-90,-60],[-148,-20],[-148,-50],[0,0]],.4,2.1);s('thud',1.5);sf(2,1.3);turn('pt',1,2.4,1.1);pop('sn',2.1);s('alert',2.2);sf(5,2.7);turn('sn',0,3.6,1.1)}}),
吐:Q({b:'be',p:['red','brown'],
 f:()=>G('mo',pa('M80 160Q128 130 174 160Q172 206 128 208Q82 206 80 160Z','#8f1d1a','#5a1512',5))+G('di',[[210,160],[240,140],[268,176],[230,196],[296,150],[280,210]].map(q=>ci(q[0],q[1],12,'#a87a4a','#5a3f28',3)).join('')),
 c:[.1,'모래밭에서 냠냠 먹었더니',1.8,'[입(口)]에서 우웩!',3.3,'{흙(土)}이 우수수 나와요',5.2,'모두 {토해} 냈어요'],q:[['f',.8,'쿠키인 줄 알았지'],['f',2.4,'퉤, 퉤퉤!']],e:'다시는 안 먹어…',x:5,
 r:()=>{pop('mo',.3);A('mo',[1,.7,1,.7,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.7,.9);sf(2,1.8);fly('di',[[-100,0],[-40,-14],[0,0]],1.8,.5);s('splash',1.9);turn('mo',0,2.6,1);turn('di',1,3.4,1.4)}}),
宴:Q({b:'or',p:['wood','red'],a:'C3',
 m:()=>G('ho',H.house(196,250,1.7),'50% 100%'),
 f:()=>G('fd',bo(120,214,160,12,'#c98b4f','#7a4f28',4)+ln('M140 226V258M260 226V258','#7a4f28',8)+pa('M168 204Q200 160 232 204Z','#d9a066','#7a4f28',4)+ci(140,200,11,'#ee5a4c','#8f1d1a',3)+ci(262,200,11,'#a9d88a','#4f7f45',3)),
 c:[.1,'따뜻한 [집(宀)] 안에 모여',1.8,'{편안히(妟)} 둘러앉아',3.3,'먹고 마시고 노래하는',5.2,'즐거운 {잔치}예요'],q:[['a',1.9,'건배!','#a87400'],['f',3.1,'통닭은 내 거!']],e:'배 터지겠다~',
 r:()=>{pop('ho',.2);turn('ho',0,1.2,1.1);pop('fd',1.7);s('ding',2.1);sa(3,2);hop('a',2);hop('f',2.4);turn('fd',1,3.2,1.8)}}),
賓:Q({b:'ye',p:['wood','violet@326,126','gold'],
 m:()=>G('ho',H.house(200,250,1.6),'50% 100%'),
 f:()=>G('gm',ppl(200,206,1,'#c3a2f5')+pa('M176 122H224L216 96H184Z','#6a45ad','#4d2f86',4)+ln('M166 124H234','#4d2f86',7))+G('cn',H.money(200,226,1.2)),
 c:[.1,'똑똑똑! 우리 [집(宀)]에',1.8,'모자로 얼굴 {가린(丏)} 사람이',3.4,'[돈(貝)] 꾸러미를 들고 왔어요',5.2,'귀한 {손님}이에요'],q:[['f',.9,'누구세요?'],['f',2.5,'어서 오세요!']],e:'제일 좋은 방석!',
 r:()=>{pop('ho',.2);s('tick',.5);s('tick',.8);turn('ho',0,1.2,1);pop('gm',1.7);turn('gm',1,2.7,1);pop('cn',2.6);turn('cn',2,3.6,1.3);s('ding',4.8)}})
});

/* N1 Part 51 (虜陶鐘憾畿弥昆粗訂尻) — 2026-12-22 */
Object.assign(window.KTAKE,{
虜:Q({b:'gr',p:['orange','ink'],
 f:()=>G('tg',ci(156,70,14,'#ffab4a','#7a4f28',4)+ci(236,70,14,'#ffab4a','#7a4f28',4)+ci(196,100,46,'#ffab4a','#7a4f28',5)+el(196,122,22,15,'#fff')+ln('M196 58V74M180 60L184 72M212 60L208 72','#333',5)+ci(180,96,5,'#222')+ci(212,96,5,'#222')+pa('M190 112H202L196 120Z','#d96a7a'))+G('mn',ppl(200,258,1.1,'#7cc8ff',{m:'M-6 -46Q0 -52 6 -46',x:'<path d="M-24 -26H24M-25 -12H25" stroke="#8a5a2c" stroke-width="6"/>'})),
 c:[.1,'[호랑이(虍)]가 어흥! 하더니',1.8,'{사내(男)}를 꽁꽁 묶어',3.4,'굴속으로 끌고 갔어요',5.2,'{사로잡힌} 신세예요'],q:[['@196,50',1,'어흥, 잡았다!','#7a4f28'],['f',3,'누가 좀 도와줘!']],e:'떡으로 바꿔 주세요',x:4,
 r:()=>{pop('mn',.1);fly('tg',[[0,-150],[0,6],[0,0]],.5,.5);s('alert',.9);sf(2,1);sh.shake('mn',1.4,1.2,4);turn('tg',0,2.6,1.4);turn('mn',1,3.7,1.3)}}),
陶:Q({b:'or',p:['brown','red','orange'],
 m:()=>G('mt',hill().replace('M60 262','M76 262'),'50% 100%'),
 f:()=>G('kn',pa('M176 262V150Q180 80 240 78Q300 80 306 150V262H280V160Q276 110 240 108Q206 110 204 160V262Z','#c0563a','#7a2a1a',5))+G('jr',pa('M222 160H262Q288 190 270 240H214Q196 190 222 160Z','#e8a060','#8a4a1a',5)+bo(218,148,48,14,'#f0b880','#8a4a1a',4))+G('fr',H.flame(222,262,.5)+H.flame(262,262,.5)),
 c:[.1,'[언덕(阝)] 위에 가마를 짓고',1.8,'불로 폭 {감싸(勹)} 구워 낸',3.4,'동글동글 [항아리(缶)]',5.2,'반질반질 {질그릇}이에요'],q:[['f',2.3,'잘 구워져라~']],e:'앗, 금 갔다…',x:5,
 r:()=>{pop('mt',.1);turn('mt',0,.9,1);pop('kn',1.1);pop('jr',1.5);pop('fr',1.8);sh.puls('fr',2,.6);hide('fr',2.8);turn('kn',1,2.9,.9);turn('jr',2,3.8,1.2)}}),
鐘:Q({b:'vi',p:['iron','gold'],a:'C3',
 f:()=>G('be',pa('M190 190Q194 90 242 86Q290 90 294 190L304 206H180Z','#e0b040','#8a6410',6)+ci(242,78,10,'none','#8a6410',6)+ln('M196 160H288M200 126H284','#8a6410',4)+ci(242,214,10,'#8a6410')),
 c:[.1,'[쇠(金)]로 만든 커다란 종을',1.8,'{아이(童)}가 있는 힘껏 땡!',3.4,'온 마을에 울려 퍼져요',5.2,'댕댕댕, {쇠북}이에요'],q:[['a',1.7,'내가 칠래!','#a87400'],['f',3.1,'귀가 멍멍해!']],e:'벌써 저녁이야?',x:2,
 r:()=>{pop('be',.2);grow(0,.6,1.3);mv('a',[[0,0],[80,-30],[0,0]],1.8,.6);['ding','ding','ding'].forEach((k,i)=>s(k,2.1+i*.4));A('be',[0,14,-14,10,-8,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),2.1,1);sf(2,2.2);turn('be',1,3.1,1.9)}}),
憾:Q({b:'gy',p:['red','violet'],
 f:()=>G('ck',pa('M190 190H290V236H190Z','#ffd6e2','#a84a70',5)+pa('M190 190q12 20 25 0q12 20 25 0q12 20 25 0q12 20 25 0','#fff','#a84a70',4)+ci(240,176,13,'#ee5a4c','#8f1d1a',4),'50% 100%')+G('em',el(240,238,66,10,'#fff','#8d8d8d',4)+[[214,232],[250,228],[270,234]].map(q=>ci(q[0],q[1],4,'#ffd6e2','#a84a70',2)).join('')),
 c:[.1,'냉장고에 아껴 둔 케이크가…',1.7,'부스러기만 남았어요!',3.2,'[마음(忄)]에 {느낌(感)}이 콕 남아',5.2,'너무 {섭섭해요}'],q:[['f',.7,'이따 먹어야지~'],['f',2.4,'누구야, 누구!!']],e:'한 입만 남겨 주지',x:5,
 r:()=>{pop('ck',.2);hide('ck',1.5,.15);pop('em',1.6);sf(2,1.8);s('sad',2);sf(5,2.8);turn('em',1,2.9,1.6);grow(0,3.8,1.1)}}),
畿:Q({b:'gr',p:['ink','leaf'],
 f:()=>G('pl',H.temple(200,190,.95))+G('fd',[[66,190],[128,214],[216,214],[280,190]].map(q=>H.field(q[0],q[1],50,36)).join('')),
 c:[.1,'임금님이 사는 도읍이 있고',1.8,'그 주변에 {밭(田)}이 빙 둘러',3.4,'[몇(幾)] 고을이나 될까?',5.2,'도읍 둘레, {경기}예요'],q:[['f',2.6,'하나, 둘, 셋…']],e:'너무 넓어서 못 세!',x:4,
 r:()=>{pop('pl',.2);pop('fd',1.4);s('ding',1.5);sf(1,2);turn('fd',1,2.6,1.1);turn('pl',0,3.4,1.7)}}),
弥:Q({b:'gr',p:['wood','red'],o:'BAND',
 f:()=>G('bw',ln('M130 70Q210 160 130 250','#8a5a2c',12)+ln('M130 70V250','#666',3))+G('ar2',H.arrow(110,160,240,160))+G('tr',ci(280,160,30,'#fff','#d9302c',8)+ci(280,160,12,'#d9302c')),
 c:[.1,'[활(弓)]시위에 화살을 걸고',1.8,'저 멀리 {너(尔)}에게까지',3.4,'더 힘껏, 더욱더 당겨 슝!',5.2,'{두루} 멀리 퍼져요'],q:[['f',1.8,'조금만 더, 끄응!'],['f',3.3,'명중이다!']],e:'아야, 어깨야…',x:4,
 r:()=>{pop('bw',.2);pop('ar2',.6);pop('tr',1);mv('ar2',[[0,0],[-30,0],[-30,0],[24,0]],1.3,1.1);s('wind',2.2);s('thud',2.4);sf(1,1.4);turn('bw',0,2.7,1);hide('ar2',3);turn('tr',1,3.4,1.5)}}),
昆:Q({b:'gr',p:['gold','leaf'],
 f:()=>G('sn',H.sun(198,96,32))+G('bg8',[0,1].map(i=>`<g transform="translate(${150+i*100} 220)">`+[-18,0,18].map(k=>ln(`M${k} 4L${k-5} 20`,'#3f7f35',4)).join('')+el(0,0,34,18,i?'#c3a2f5':'#8ccb6c','#3f7f35',4)+ci(34,-6,13,i?'#c3a2f5':'#8ccb6c','#3f7f35',4)+ci(38,-8,3,'#222')+ln('M36 -18q4 -14 14 -14M28 -18q0 -14 8 -18','#3f7f35',3)+'</g>').join('')),
 c:[.1,'따뜻한 [해(日)] 아래',1.7,'{나란히(比)} 기어가는 벌레 둘',3.4,'앞에 가는 게 형이래요',5.2,'{맏이}, 그리고 벌레예요'],q:[['@250,170',1.9,'동생아, 이리 와','#6a45ad'],['f',3.3,'줄 잘 맞춘다!']],e:'발 맞춰, 하나 둘!',
 r:()=>{pop('sn',.2);fly('bg8',[[-260,0],[-120,-4],[0,0]],.9,1.3,'linear');[1.1,1.5,1.9].forEach(t=>s('tick',t));turn('sn',0,2.6,1.2);turn('bg8',1,3.5,1.4)}}),
粗:Q({b:'be',p:['wool','brown'],o:'BAND',
 f:()=>G('mt',pa('M190 190H300L284 256H206Z','#8d97a6','#3f4752',6)+el(245,190,55,12,'#c4ccd6','#3f4752',4))+G('ps',ln('M245 80V160','#8a5a2c',14)+bo(230,150,30,40,'#d9a066','#7a4f28',5)),
 c:[.1,'[쌀(米)]을 절구에 붓고',1.8,'{또(且)} 쿵, {또(且)} 쿵!',3.3,'대충대충 빻았더니',5.2,'까끌까끌 {거칠어요}'],q:[['f',2.2,'이 정도면 됐지 뭐']],e:'퉤, 껍질이잖아!',x:4,
 r:()=>{pop('mt',.2);grow(0,.4,1.2);pop('ps',1.4);mv('ps',[[0,-20],[0,30],[0,-20],[0,30],[0,-20]],1.7,1.1);s('thud',2);s('thud',2.5);sf(1,1.7);hide('mt',3.2);turn('ps',1,3.1,1.7)}}),
訂:Q({b:'bl',p:['ink','red'],o:'GLS',
 f:()=>G('pp',paper(180,90,130,140)+ln('M196 172H280','#d9302c',5))+G('nl',ln('M246 66V126M226 66H266','#5d6976',10)),
 c:[.1,'잘못 쓴 [말(言)]을 찾아',1.8,'빨간 줄을 쭉 긋고',3.3,'{못(丁)}을 탕! 박듯 고정!',5.2,'바르게 {바로잡아요}'],q:[['f',2,'어라, 틀렸네']],e:'이제 진짜 끝!',
 r:()=>{grow(0,.2,1.3);pop('pp',1.1);s('tick',1.9);sf(1,1.8);fly('nl',[[0,-60],[0,16]],2.6,.35,'ease-in');s('thud',2.9);hide('pp',3.4);turn('nl',1,3.5,1.3)}}),
尻:Q({b:'or',p:['skin','red'],a:'C1',
 f:()=>G('bt',pa('M200 120Q150 110 130 160Q116 222 166 236Q190 240 204 224Q218 240 242 236Q292 222 278 160Q258 110 208 120Z','#ffd0a8','#c99a6a',6)+ln('M204 150V224','#c99a6a',5)+el(158,196,14,8,'#ffb0a0')+el(250,196,14,8,'#ffb0a0')),
 c:[.1,'머리, 어깨, 무릎, 발…',1.8,'[몸(尸)] 뒤쪽 저 끝에',3.3,'{아홉(九)} 번 씰룩씰룩!',5.2,'통통한 {꽁무니}예요'],q:[['a',1.9,'푸하하하!','#2f78b8'],['f',3.1,'보지 마, 부끄러워!']],e:'방귀 조심! 뿡~',
 r:()=>{pop('bt',.8);s('pop',1);A('bt',[0,8,-8,8,-8,8,-8,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.4,1.4);sa(3,1.8);turn('bt',0,2.8,1.2);grow(1,3.7,1.1)}})
});

/* N1 Part 52 (傘騎寧循忍怠如寮鉛珠) — 2026-12-22 */
Object.assign(window.KTAKE,{
傘:Q({b:'bl',p:['red','ink','wood'],
 f:()=>G('rn',H.rain(90,60,230)+H.rain(120,20,200))+G('um',pa('M90 140Q110 60 200 54Q290 60 310 140Q290 122 262 140Q230 122 200 140Q170 122 138 140Q110 122 90 140Z','#ee5a4c','#8f1d1a',6))+G('pp',[136,168,232,264].map((x,i)=>ppl(x,216,.55,['#7cc8ff','#ffd34d','#a9d88a','#c3a2f5'][i])).join(''))+G('st',ln('M200 60V240Q200 262 180 256','#8a5a2c',10)),
 c:[.1,'후드득! 소나기가 와요',1.7,'커다란 [지붕(人)]을 확 펴고',3.1,'{여럿(人人)}이 쏙! [손잡이(十)]를 꼭',5.2,'다 함께 쓰는 {우산}이에요'],q:[['f',2.1,'나도 들어갈래!']],e:'다 젖었잖아…',x:5,
 r:()=>{pop('rn',.1);s('splash',.3);pop('st',1);pop('um',1.1);pop('pp',1.8);hide('rn',2.3);turn('um',0,2.6,.9);turn('pp',1,3.2,1.2);turn('st',2,4.1,.8)}}),
騎:Q({b:'gr',p:['brown','red'],nf:0,
 f:()=>G('hs',horse(190,262,1.3)),
 c:[.1,'히히힝! 늠름한 [말(馬)] 위로',1.8,'{기이하게(奇)} 거꾸로 앉아서',3.4,'따그닥따그닥 달려요',5.2,'신나게 {말을 타요}'],q:[['f',2.2,'앞이 안 보여!']],e:'엉덩이가 얼얼해…',x:5,
 r:()=>{pop('hs',.2);mv('f',[[0,0],[-70,-150],[-150,-104]],1,.6);sf(3,1.6);['hs'].forEach(n=>mv(n,[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.8,1));mv('f',[[-150,-104],[-150,-118],[-150,-104],[-150,-118],[-150,-104]],1.8,1);[1.9,2.1,2.4,2.6].forEach(t=>s('hop',t));turn('hs',0,3,1.3);mv('f',[[-150,-104],[-60,-150],[0,0]],2.9,.6);grow(1,3.8,1.3)}}),
寧:Q({b:'ye',p:['wood','red@326,114','iron','violet'],
 m:()=>G('ho',H.house(196,250,1.5),'50% 100%'),
 f:()=>G('bw',H.bowl(200,200,1.6))+G('ht',H.heart(200,96,1.4)),
 c:[.1,'비바람 막아 주는 [집(宀)]에',1.8,'[그릇(皿)]엔 밥이 가득',3.2,'{마음(心)}도 {못(丁)} 박은 듯 든든!',5.2,'참 {편안해요}'],q:[['f',2.1,'더 바랄 게 없네~']],e:'후식은 없나?',x:6,
 r:()=>{pop('ho',.2);turn('ho',0,1,1);pop('bw',1.6);pop('ht',1.9);sh.puls('ht',2.1,.6);sf(6,2);turn('bw',2,2.7,1);turn('ht',1,3.4,.9);grow(3,4.2,.7)}}),
循:Q({b:'gr',p:['ink','iron'],o:'HELM',
 f:()=>G('sd',pa('M176 90Q224 96 232 76Q240 96 288 90V166Q280 220 232 238Q184 220 176 166Z','#c9d3de','#5d6976',6)+H.star(232,150,24)),
 c:[.1,'{방패(盾)}를 척 들고',1.7,'성 주위를 [걸어요(彳)]',3.2,'한 바퀴, 두 바퀴, 세 바퀴',5.2,'빙글빙글 {돌아요}'],q:[['f',1.8,'이상 무!'],['f',3.4,'또 이상 무!']],e:'어지러워…',x:4,
 r:()=>{pop('sd',.2);mv('f',[[0,0],[-60,-20],[-150,0],[-270,-10],[-150,14],[0,0]],1,1.7);[1.2,1.6,2,2.4].forEach(t=>s('hop',t));grow(0,1.7,1.1);turn('sd',1,3,1.9)}}),
忍:Q({b:'re',p:['iron','red'],o:'BAND',
 f:()=>G('kn',knf(170,120,1.5,20)+H.drop(250,170,.9,'#d9302c'))+G('ht',H.heart(200,190,2.4)),
 c:[.1,'[칼날(刃)]처럼 뾰족한 말이',1.8,'{마음(心)} 위에 툭!',3.3,'그래도 이 악물고 꾹…',5.2,'끝까지 {참아요}'],q:[['f',1.9,'으으으윽…'],['f',3.4,'하나, 둘, 셋…']],e:'나 다 컸지?',
 r:()=>{pop('ht',.2);sh.drop('kn',1.4);s('alert',2);sf(5,1.9);sh.shake('f',2,1,3);turn('kn',0,2.8,1.2);sf(6,3);turn('ht',1,3.7,1.2)}}),
怠:Q({b:'vi',p:['wood','pink'],
 f:()=>G('sf2',bo(120,190,170,50,'#7cc8ff','#2f78b8',14)+bo(112,150,34,90,'#7cc8ff','#2f78b8',12)+bo(264,170,34,70,'#7cc8ff','#2f78b8',12))+G('ht',H.heart(210,150,1.8))+G('zz',H.zz(250,110)),
 c:[.1,'푹신한 [받침대(台)]에',1.7,'{마음(心)}까지 척 기대 놓고',3.3,'“내일 하지 뭐…”',5.2,'한없이 {게을러요}'],q:[['f',1.9,'5분만 더…'],['f',3.5,'10분만 더…']],e:'벌써 밤이네?',x:2,
 r:()=>{pop('sf2',.2);pop('ht',1.4);mv('ht',[[0,-20,0],[0,0,-20]],1.6,.5);sf(6,.9);pop('zz',2.1);hide('zz',3);turn('sf2',0,2.8,1.3);turn('ht',1,3.7,1.2)}}),
如:Q({b:'pk',p:['pink','red'],a:'C2',
 f:()=>G('gi',girl(144,258,1.3))+G('mr',bo(222,100,84,150,'#dff1ff','#a84a70',14)+`<g transform="translate(408 0) scale(-1 1)">${girl(144,238,.75)}</g>`),
 c:[.1,'거울 앞에 선 [여자(女)]아이',1.8,'{입(口)}으로 말한 그대로',3.3,'거울 속 아이도 똑같이!',5.2,'서로 {같아요}'],q:[['@144,100',1.9,'안녕?','#c04a78'],['f',3.2,'쌍둥이인 줄!']],e:'나도 따라 해 봐!',
 r:()=>{pop('gi',.2);pop('mr',1);['gi','mr'].forEach(n=>A(n,[0,5,-5,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.9,.7));s('ding',2);turn('gi',0,2.7,1.1);turn('mr',1,3.5,1.1)}}),
寮:Q({b:'ni',p:['wood','red@326,150'],a:'C1',
 m:()=>G('ho',H.house(196,250,1.7),'50% 100%'),
 f:()=>G('tc',ln('M200 250V160','#8a5a2c',14)+H.flame(200,170,1.1)),
 c:[.1,'밤이 되면 큰 [집(宀)]에',1.8,'{횃불(尞)}을 환하게 켜고',3.4,'친구들이 모여 함께 살아요',5.2,'{동관}, 바로 기숙사예요'],q:[['a',1.9,'라면 먹자!','#2f78b8'],['f',3.4,'쉿, 사감 선생님!']],e:'베개 싸움이다!',
 r:()=>{pop('ho',.2);turn('ho',0,1.2,1.1);pop('tc',1.6);sh.puls('tc',1.9,1,.06);sa(3,1.9);turn('tc',1,3.1,1.9)}}),
鉛:Q({b:'gy',p:['iron','violet'],
 f:()=>G('pd',el(244,230,78,24,'#8d9bb6','#4d5a74',5)+el(230,226,26,7,'#b8c3d8'))+G('ig',pa('M206 130H282L296 170H192Z','#8d97a6','#3f4752',6)+word(244,158,'Pb','#fff',24)),
 c:[.1,'물렁물렁한 {늪(㕣)} 위로',1.8,'회색 [쇠(金)]가 풍덩!',3.3,'무겁고 무른 쇠붙이',5.2,'바로 {납}이에요'],q:[['f',2.2,'쑥 가라앉네!']],e:'먹으면 큰일 나요',x:4,
 r:()=>{pop('pd',.2);fly('ig',[[0,-140],[0,20]],1.5,.4,'ease-in');s('splash',1.9);mv('ig',[[0,20],[0,46]],2,.6);grow(0,1.9,1.3);hide('ig',2.9);turn('pd',1,3.1,1.7)}}),
珠:Q({b:'vi',p:['violet','red'],
 f:()=>G('nk',[0,1,2,3,4,5,6,7,8].map(i=>{const a=(200-i*27.5)/57.3;return ci(+(222+Math.cos(a)*66).toFixed(1),+(140-Math.sin(a)*-72).toFixed(1),14,'#ee5a4c','#8f1d1a',3)+ci(+(218+Math.cos(a)*66).toFixed(1),+(136+Math.sin(a)*72).toFixed(1),4,'#fff')}).join('')),
 c:[.1,'조개 속에서 나온 [구슬(王)]',1.8,'하나하나 실에 꿰니',3.3,'{붉게(朱)} 반짝반짝!',5.2,'영롱한 {구슬}이에요'],q:[['f',2.1,'눈이 부셔!']],e:'나한테 어울려?',
 r:()=>{pop('nk',.3);[.4,.8,1.2].forEach(t=>s('ding',t));sh.spin('nk',.8,1.4,120);grow(0,1.8,1);sf(2,2);turn('nk',1,3.1,1.7)}})
});

/* N1 Part 53 (凝苗獣哀跳匠蛇澄縫僧) — 2026-12-22 */
Object.assign(window.KTAKE,{
凝:Q({b:'sn',p:['water','violet'],
 f:()=>G('ic',pa('M170 110L200 90H300L310 106V210L284 228H176Z','#cfeeff','#6fa8dc',6)+ln('M170 110H282V226M282 110L308 98','#6fa8dc',4)+ln('M192 140L214 126M192 170L230 146','#fff',7))+G('fs',H.fish(226,176,1)),
 c:[.1,'휘잉~ 물이 [얼음(冫)]처럼',1.8,'{의심(疑)}할 새도 없이 꽁꽁!',3.4,'물고기까지 그대로 멈췄어요',5.2,'단단히 {엉겼어요}'],q:[['@226,130',2.2,'어… 어라…?','#2f78b8'],['f',3.6,'나도 얼겠어!']],e:'오들오들…',x:5,
 r:()=>{fly('fs',[[-90,0],[-40,-10],[0,0]],.2,.9);s('wind',.3);pop('ic',1.2);s('ding',1.4);grow(0,1.7,.9);sf(2,1.8);hide('fs',3);turn('ic',1,3,1.9)}}),
苗:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('fd',H.field(124,156,154,100))+G('sp',H.sprout(150,156,1.2)+H.sprout(200,156,1.6)+H.sprout(250,156,1.2),'50% 100%'),
 c:[.1,'잘 갈아 놓은 {밭(田)}에',1.8,'쏙, 쏙, 쏙! 돋아난',3.3,'어린 [풀(艹)] 하나하나',5.2,'귀여운 {모}예요'],q:[['f',2.2,'귀여워라!']],e:'밟으면 안 돼요!',
 r:()=>{pop('fd',.2);pop('sp',1.4);[1.5,1.8,2.1].forEach(t=>s('pop',t));wob('sp',2,6);turn('sp',0,2.9,1.1);turn('fd',1,3.6,1.4)}}),
獣:Q({b:'gr',p:['leaf@66,60','red','brown'],
 f:()=>G('bs',pa('M176 220Q160 120 200 104L190 74L222 92Q244 86 262 92L292 74L284 106Q322 126 306 222Z','#a87a4a','#5a3f28',6)+ci(220,136,8,'#ffe680','#222',4)+ci(264,136,8,'#ffe680','#222',4))+G('mo',pa('M206 166H280Q280 208 243 210Q206 208 206 166Z','#8f1d1a','#5a1512',4)+pa('M212 168L222 188L232 168ZM254 168L264 188L274 168Z','#fff')),
 c:[.1,'풀숲이 [홑(単)]으로 흔들흔들…',1.8,'{개(犬)}처럼 생긴 게 불쑥!',3.3,'[입(口)]을 쩍 벌리고 크아앙!',5.2,'사나운 {짐승}이에요'],q:[['f',1.9,'머, 멍멍이야?'],['f',3.5,'아니었어!!']],e:'저는 맛없어요…',x:2,
 r:()=>{grow(0,.2,1.4);s('wind',.4);fly('bs',[[0,170],[0,-8],[0,0]],1.4,.5);sf(4,1.8);pop('mo',2.3);s('alert',2.4);A('mo',[1,.6,1,.6,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),2.5,.7);sf(2,2.5);turn('mo',1,3.2,.8);turn('bs',2,3.8,1.2)}}),
哀:Q({b:'gy',p:['violet','red'],
 f:()=>G('gm',ppl(200,236,1.7,'#8d9bd6',{m:'M-6 -45Q0 -51 6 -45'}))+G('sl',pa('M156 160L200 146L246 160L252 214H150Z','#b8a3d6','#6a45ad',5))+G('tr',H.drop(180,166,1)+H.drop(222,166,1)),
 c:[.1,'눈물이 뚝, 뚝…',1.7,'[옷(衣)]깃을 끌어 올려',3.2,'떨리는 {입(口)}을 가려요',5.2,'너무 {슬퍼요}'],q:[['@200,64',1.2,'흑… 흑흑…','#4d5a94'],['f',3,'울지 마, 응?']],e:'나까지 눈물 나…',x:5,
 r:()=>{pop('gm',.2);pop('tr',.6);mv('tr',[[0,0],[0,40]],.7,.8);s('sad',.8);hide('tr',1.5);fly('sl',[[0,70],[0,0]],1.7,.6);sf(5,2);hide('gm',2.9);turn('sl',0,3,1.4);grow(1,4,.9)}}),
跳:Q({b:'sky',p:['brown','red'],
 f:()=>G('tr',pa('M120 226Q200 246 290 226L280 210H130Z','#2f78b8','#1f4f7a',5)+ln('M130 228L116 262M280 228L294 262','#5d6976',8))+G('cr',ln('M160 262L180 240L172 256M240 262L222 240L232 256','#7a4f28',5)),
 c:[.1,'[발(足)]에 힘을 꾹 주고',1.7,'땅이 {갈라지듯(兆)} 쿵! 차니',3.3,'구름까지 슈우웅~',5.2,'높이 {뛰어요}'],q:[['f',2.5,'난다, 날아!']],e:'착지를 안 배웠어!',x:2,
 r:()=>{pop('tr',.2);mv('f',[[0,0],[-70,-90],[-148,-40],[-148,-190],[-148,-40],[-148,-200],[-60,-120],[0,0]],.6,3);s('hop',.7);s('thud',1.5);pop('cr',1.5);s('thud',2.3);hide('cr',2.4);sf(2,1.6);grow(0,2.4,1.2);turn('tr',1,3.4,1.6)}}),
匠:Q({b:'be',p:['wood','iron'],o:'BAND',
 f:()=>G('bx',pa('M116 90V252H300V226H142V116H290V90Z','#c98b4f','#7a4f28',5))+G('ax',H.axe(214,214,1.5,16)),
 c:[.1,'오래된 연장 [상자(匚)]를 열면',1.8,'반짝이는 {도끼(斤)}가 딱!',3.4,'평생 나무를 다듬은 손',5.2,'솜씨 좋은 {장인}이에요'],q:[['f',2.2,'60년 된 도끼라네']],e:'난 다섯 살이지만',
 r:()=>{pop('bx',.2);pop('ax',1.4);s('ding',1.6);wob('ax',1.8,14);sf(1,1.9);turn('bx',0,2.8,1.2);turn('ax',1,3.6,1.3)}}),
蛇:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('bg9',[0,1,2,3,4].map(i=>ci(94+i*17,158-[0,12,17,12,0][i],14,i%2?'#c98b4f':'#a8723e','#5a3f28',3)).join('')+ci(166,152,3,'#222'))+G('sn',H.snake('M190 250Q170 214 230 210T290 176Q300 140 250 140')+ci(244,138,18,'#8fbf3a','#5a7a1a',4)+ci(238,132,3.6,'#222')+ci(250,132,3.6,'#222')+ln('M228 142l-16 4l-8 -5M212 146l-7 6','#d9302c',4)),
 c:[.1,'[벌레(虫)]처럼 꿈틀꿈틀',1.7,'땅을 기어 다니는데',3.2,'어라? 길어도 너무 긴 {뱀(它)}!',5.2,'스르르… {뱀}이에요'],q:[['f',.9,'지렁이인가?'],['f',3.1,'아니잖아!!']],e:'다리가 없네?',x:2,
 r:()=>{pop('bg9',.2);mv('bg9',[[0,0],[10,-8],[-10,0],[0,0]],.5,.9);turn('bg9',0,1.4,1.2);fly('sn',[[140,40],[60,10],[0,0]],1.9,.8);s('wind',2);sf(2,2.7);turn('sn',1,3.3,1.6)}}),
澄:Q({b:'wa',p:['water','leaf'],
 f:()=>G('jr',pa('M176 90H290V236Q234 254 176 236Z','#c9a878','#5d6976',6)+el(233,90,57,12,'#fff','#5d6976',5))+G('cl',pa('M180 104Q233 114 286 104V214Q233 226 180 214Z','#cfeeff')),
 c:[.1,'뿌연 흙탕[물(氵)]을 가만히',1.8,'기다리고 기다리면',3.3,'맑은 물이 위로 {올라와요(登)}',5.2,'바닥까지 보이게 {맑아요}'],q:[['f',1.9,'젓지 말고 기다려'],['f',3.5,'와, 다 보인다!']],e:'내 얼굴도 비치네!',
 r:()=>{pop('jr',.2);grow(0,.7,1.1);sf(6,1);show('cl',2);A('cl',[0,1].map(o=>({opacity:o})),1.9,.9);s('ding',2.7);hide('cl',3.2);turn('jr',1,3.1,1.8)}}),
縫:Q({b:'pk',p:['red','violet'],
 f:()=>G('c1',pa('M176 100H240V230H176Z','#7cc8ff','#2f78b8',5))+G('c2',pa('M244 100H308V230H244Z','#ffd34d','#a87400',5))+G('st',ln('M232 114l20 8M232 138l20 8M232 162l20 8M232 186l20 8M232 210l20 8','#d9302c',6)),
 c:[.1,'바늘에 [실(糸)]을 꿰고',1.8,'천 두 장이 {만나게(逢)}',3.3,'한 땀, 한 땀, 콕콕콕',5.2,'꼼꼼히 {꿰매요}'],q:[['f',2.3,'엉덩이가 터졌거든']],e:'감쪽같지?',
 r:()=>{pop('c1',.1);pop('c2',.2);['c1','c2'].forEach((n,i)=>mv(n,[[i?30:-10,0],[i?30:-10,0],[0,0]],.3,1.6));grow(0,.5,1.3);pop('st',2);[2,2.3,2.6].forEach(t=>s('tick',t));sf(1,2);hide('c1',3);hide('st',3.1);turn('c2',1,3,1.9)}}),
僧:Q({b:'or',p:['ink','orange'],
 m:()=>G('tp',H.temple(236,250,1.05),'50% 100%'),
 f:()=>G('gm',`<g transform="translate(120 262) scale(1.2)">`+pa('M-18 -38L-26 0H26L18 -38Z','#8d97a6','#4d5a64',4)+ln('M-14 -36L16 -4','#c98b4f',7)+ci(0,-62,25,'#f7d0aa','#c99a6a',4)+ln('M-13 -60q4 4 8 0M5 -60q4 4 8 0M-6 -49Q0 -45 6 -49','#555',3)+'</g>'),
 c:[.1,'{일찍(曽)}부터 산속 절에 들어온',1.9,'[사람(亻)] 하나가 목탁을 똑똑',3.5,'새벽마다 마음을 닦는',5.2,'마음 넓은 {중}, 스님이에요'],q:[['@120,136',2,'나무아미타불…','#4d5a64'],['f',3.7,'똑, 똑, 똑!']],e:'졸다가 혼났어…',x:4,
 r:()=>{pop('tp',.2);pop('gm',1);[1.8,2.1,2.4,2.7].forEach(t=>s('tick',t));sf(6,1.9);turn('gm',0,2.8,1.1);turn('tp',1,3.5,1.5)}})
});

/* N1 Part 54 (幾眺唐呉凡憩媛溝恭刈) — 2026-12-22 */
Object.assign(window.KTAKE,{
幾:Q({b:'gy',p:['red','ink'],o:'HELM',
 f:()=>G('th',ln('M150 40V110M200 40V120M250 40V110','#ee5a4c',6))+G('gt',pa('M100 262V130H300V262H254V180H146V262Z','#c9d3de','#5d6976',6)+H.stone(200,142,1.4)),
 c:[.1,'성문 위 바위를 붙든 건',1.8,'[작은 실(幺幺)] 몇 가닥뿐!',3.4,'그 아래서 {지키고(戍)} 서 있자니',5.2,'아슬아슬, {몇} 가닥 남았지?'],q:[['f',2,'하나, 둘, 셋…'],['f',3.6,'끊어지면 어쩌지?']],e:'다른 데서 지킬래',x:5,
 r:()=>{pop('gt',.2);pop('th',.8);wob('th',1.3,4,1.1);sf(4,1.4);turn('th',0,2.6,1.2);sf(5,3.4);turn('gt',1,3.4,1.6)}}),
眺:Q({b:'sky',p:['ink','violet'],
 m:()=>G('mt',H.cloud(262,106,1.1,'#b9c2d0','#6b7688')+mtn(270,250,120,120)+mtn(200,250,100,80),'50% 100%'),
 f:()=>G('ey',H.eye(122,150,1.4)),
 c:[.1,'언덕에 올라 [눈(目)]을 크게 뜨고',1.9,'저 멀리 비구름이 몰려올',3.4,'{조짐(兆)}까지 내다봐요',5.2,'가만히 {바라보아요}'],q:[['f',2.2,'곧 비가 오겠군']],e:'빨래 걷으러 가자!',x:2,
 r:()=>{pop('ey',.2);A('ey',[1,.1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.8,.3);pop('mt',1.2);turn('ey',0,2.3,1.2);turn('mt',1,3.3,1.6)}}),
唐:Q({b:'or',p:['wood','skin','red'],
 m:()=>G('ho',H.temple(196,250,1.35),'50% 100%'),
 f:()=>G('hn',H.hand(170,150,1.1,-10)+H.hand(230,150,1.1,14))+G('mo',pa('M170 210Q206 196 244 210Q240 246 206 248Q174 246 170 210Z','#8f1d1a','#5a1512',5)),
 c:[.1,'어마어마하게 큰 [집(广)] 안',1.8,'{손(⺕)}도 바쁘고, [입(口)]도 바빠요',3.5,'장사꾼, 손님이 와글와글',5.2,'크고 넓은 {당나라}예요'],q:[['f',2.2,'니하오! 만두 주세요']],e:'길을 잃었다…',x:4,
 r:()=>{pop('ho',.2);turn('ho',0,1.2,1);pop('hn',1.6);pop('mo',1.9);mv('hn',[[0,0],[0,-12],[0,0]],2,.7);A('mo',[1,.6,1,.6,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),2.1,.8);turn('hn',1,3,1.1);turn('mo',2,3.9,.9)}}),
呉:Q({b:'ye',p:['red','ink'],
 f:()=>G('gm',ppl(200,262,1.6,'#7cc8ff'))+G('nt',H.note(110,100,38,'#ee5a4c')+H.note(280,90,44,'#6a45ad')+H.note(300,150,32,'#2f78b8')),
 c:[.1,'[입(口)]을 크게 벌리고',1.8,'{고개를 뒤로 젖혀}',3.3,'“라라라~” 노래하는 나라',5.2,'강남의 {오나라}예요'],q:[['@200,96',1.2,'라라라~♪','#c04a78'],['f',3.3,'귀가 아파…']],e:'앙코르는 됐어요',x:4,
 r:()=>{pop('gm',.2);pop('nt',1);mv('nt',[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.2,1.6);mv('gm',[[0,0,0],[0,0,-14],[0,0,-14],[0,0,0]],1.6,1.1);grow(0,2.5,.9);turn('gm',1,3.2,1.6);hide('nt',3.1)}}),
凡:Q({b:'be',p:['wood','red'],
 f:()=>G('tb',ln('M130 90H270M146 90Q146 200 116 258M262 90V230Q262 258 292 250','#a8723e',13))+G('ap',ci(194,160,22,'#ee5a4c','#8f1d1a',5)+ln('M194 140q4 -14 14 -16','#5a3f28',5)),
 c:[.1,'어디에나 있는 [받침(几)] 위에',1.8,'사과가 {점(丶)}처럼 달랑 하나',3.4,'특별할 것 하나 없는',5.2,'{무릇} 평범한 풍경이에요'],q:[['f',2.2,'흔한 집 풍경이네']],e:'근데 사과는 내 거!',
 r:()=>{pop('tb',.2);sh.drop('ap',1.2);turn('tb',0,2.6,1.4);turn('ap',1,3.9,.8);s('tick',4)}}),
憩:Q({b:'gr',p:['red','skin','pink@78,222'],
 f:()=>G('mo',pa('M96 90Q140 74 186 90Q184 124 141 126Q98 124 96 90Z','#8f1d1a','#5a1512',5)+pa('M122 118Q122 176 142 178Q164 176 162 118Z','#ff8fae','#a84a70',4))+G('no',pa('M250 60Q240 130 222 150Q220 176 250 172Q282 176 280 150Q262 130 256 60Z','#f7d0aa','#c99a6a',5)+ci(238,162,5,'#7a4f28')+ci(264,162,5,'#7a4f28'))+G('ht',H.heart(200,200,2.1)),
 c:[.1,'수다 떨던 [혀(舌)]도 쉬고',1.8,'{코(自)}로 후우, 숨 쉬고',3.3,'콩닥콩닥 [마음(心)]도 쉬고',5.2,'나무 그늘에서 {쉬어요}'],q:[['f',2.2,'흐으음, 후우…']],e:'아, 좋다…',x:6,
 r:()=>{pop('mo',.2);pop('no',.9);pop('ht',1.4);turn('mo',0,1.7,1);sf(6,1.8);sh.puls('no',1.8,.9);turn('no',1,2.8,1);sh.puls('ht',2.6,.9);turn('ht',2,3.9,.9)}}),
媛:Q({b:'pk',p:['pink','violet'],a:'C1',
 f:()=>G('gi',girl(210,250,1.35,'#c3a2f5'))+G('ht',H.heart(140,90,1)+H.heart(286,90,1)),
 c:[.1,'지나가던 [여자(女)] 한 명',1.8,'저절로 눈길을 {끌어당겨요(爰)}',3.4,'다들 스르르 따라가네요',5.2,'아리따운 {여자}예요'],q:[['a',2,'우아아…','#2f78b8'],['f',3.3,'나도 끌려간다~']],e:'앗, 전봇대! 쿵',x:5,
 r:()=>{fly('gi',[[-120,0],[-60,-8],[0,0]],.2,1);pop('ht',1.6);sh.puls('ht',1.8,1,.2);mv('a',[[0,0],[24,-8],[40,0],[0,0]],2,1.3);mv('f',[[0,0],[-20,-6],[0,0]],2.6,1);turn('gi',0,2.7,1);turn('ht',1,3.4,1.7)}}),
溝:Q({b:'gr',p:['water','wood'],
 f:()=>G('fr',ln('M170 100V240M230 100V240M290 100V240M156 130H304M156 172H304M156 214H304','#a8723e',12))+G('wv',pa('M150 262V232q18 -12 38 0t38 0t38 0t46 0V262Z','#7cc8ff','#2f78b8',4)),
 c:[.1,'[물(氵)]이 넘치지 않게',1.8,'나무를 이리저리 {짜 맞춰(冓)}',3.4,'좁고 긴 물길을 팠어요',5.2,'졸졸 흐르는 {도랑}이에요'],q:[['f',2.2,'영차, 여기도 하나!']],e:'종이배 띄우자!',
 r:()=>{grow(0,.2,1.1);pop('fr',1.4);s('thud',1.5);s('thud',2);pop('wv',2);s('splash',2.1);mv('wv',[[-10,0],[8,0],[0,0]],2.1,.8);turn('fr',1,3,1.9);hide('wv',3.6)}}),
恭:Q({b:'ye',p:['orange','red'],a:'CW',ao:'MUST',
 f:()=>G('gf',bo(110,120,170,14,'#c98b4f','#7a4f28',5)+bo(166,76,62,42,'#ffd34d','#a87400',5)+ln('M197 76V118','#ee5a4c',8))+G('ht',H.heart(196,180,1.9)),
 c:[.1,'[함께(共)] 있는 할아버지께',1.8,'두 손 모아 선물을 올리고',3.3,'{마음(㣺)}까지 가득 담으니',5.2,'참 {공손해요}'],q:[['f',1.9,'만수무강하세요!'],['a',3.4,'허허, 기특하구나','#7a7a7a']],e:'세뱃돈은요…?',
 r:()=>{pop('gf',.3);mv('gf',[[80,30],[0,0]],.4,.8);mv('f',[[0,0,0],[0,5,-18],[0,5,-18],[0,0,0]],1.8,1.2);pop('ht',2);turn('gf',0,2.7,1.2);sa(3,3.3);turn('ht',1,3.8,1)}}),
刈:Q({b:'gr',p:['leaf','iron'],o:'BAND',
 f:()=>G('gs',[100,124,148,172,196].map((x,i)=>ln(`M${x} 262Q${x-8} 200 ${x+(i%2?16:-14)} 130`,'#5fae52',9)).join(''),'50% 100%')+G('sk',ln('M262 256L254 150','#8a5a2c',12)+pa('M250 156Q226 84 306 78Q270 104 266 150Z','#dfe6ee','#5d6976',5)),
 c:[.1,'풀이 무성하게 자랐어요',1.7,'{칼(刂)}을 들고',3,'[엇갈려(㐅)] 휙! 휙!',5.2,'말끔하게 {베어요}'],q:[['f',2.2,'이얍, 이얍!']],e:'대머리가 됐네!',x:2,
 r:()=>{pop('gs',.2);pop('sk',1.3);mv('sk',[[0,0,0],[-90,0,-40],[0,0,10],[-90,0,-40],[0,0,0]],1.8,1.1);s('wind',2);s('wind',2.5);A('gs',[1,1,.35].map(k=>({opacity:1,transform:`scale(1,${k})`})),2,.8);turn('gs',0,3,1.1);turn('sk',1,3.7,1.1)}})
});

/* N1 Part 55 (睡錯伯柿陵霧魂弊妃舶) — 2026-12-22 */
Object.assign(window.KTAKE,{
睡:Q({b:'ni',p:['ink','violet'],
 f:()=>G('mn',H.moon(270,90,34))+G('ey',H.eye(130,150,1.5))+G('ld',pa('M82 150Q130 108 178 150Q130 158 82 150Z','#ffd0a8','#c99a6a',5)+ln('M96 156l-6 12M118 160l-3 14M142 160l3 14M164 156l6 12','#333',4)),
 c:[.1,'책만 펴면 이상하게도',1.7,'[눈(目)]꺼풀이 스르르…',3.2,'무겁게 {드리워져요(垂)}',5.2,'꾸벅꾸벅 {졸려요}'],q:[['f',1.9,'안 자… 안 잔다…']],e:'쿠울… 드르렁…',x:6,
 r:()=>{pop('ey',.2);pop('mn',.5);fly('ld',[[0,-14],[0,-6],[0,0]],1.6,.8);sf(6,2);mv('f',[[0,0,0],[0,4,-12],[0,0,0],[0,4,-12],[0,0,0]],2,1.6);hide('ey',2.4);turn('ld',0,2.7,1.1);turn('mn',1,3.4,1.6)}}),
錯:Q({b:'vi',p:['iron','gold'],
 f:()=>G('cg',ci(140,140,34,'#c9d3de','#5d6976',8)+ci(140,140,11,'#fff','#5d6976',5))+G('vs',pa('M226 90H272V110Q300 140 280 200H218Q198 140 226 110Z','#d9a066','#7a4f28',5)+ln('M214 150H286','#7a4f28',5)),
 c:[.1,'반짝반짝 새 [쇠(金)]붙이와',1.8,'{옛날(昔)} 항아리를 한 상자에',3.4,'와르르 쏟았더니',5.2,'온통 {섞였어요}'],q:[['f',2.2,'어느 게 어느 거야?']],e:'정리는 내일…',x:4,
 r:()=>{pop('cg',.2);pop('vs',.8);mv('cg',[[0,0],[50,-40],[100,0],[50,40],[0,0]],1.7,1.1);mv('vs',[[0,0],[-50,40],[-100,0],[-50,-40],[0,0]],1.7,1.1);s('wind',1.8);sf(2,2);turn('cg',0,2.9,1.2);turn('vs',1,3.6,1.4)}}),
伯:Q({b:'be',p:['ink','wool'],
 f:()=>G('gm',ppl(140,262,1.3,'#8d9bd6',{h:'#fff',x:'<path d="M-25 -66Q-22 -92 0 -92Q22 -92 25 -66" fill="none" stroke="#999" stroke-width="4"/><path d="M-12 -46Q0 -24 12 -46Q0 -50 -12 -46Z" fill="#fff" stroke="#999" stroke-width="3"/>'}))+G('sr',H.spark(230,110,16,'#fff')+H.spark(270,150,12,'#fff')+H.spark(250,196,14,'#fff')),
 c:[.1,'머리가 {하얀(白)}',1.5,'[사람(亻)] 한 분이 오셨어요',3.2,'형제 중에 제일 큰 어른!',5.2,'집안의 {맏이}예요'],q:[['@140,120',1.6,'에헴, 다들 모였나','#4d5a94'],['f',3.2,'큰아버지, 안녕하세요!']],e:'용돈 감사합니다!',
 r:()=>{fly('gm',[[-160,0],[-80,-8],[0,0]],.1,1);pop('sr',.9);mv('f',[[0,0,0],[0,5,-16],[0,0,0]],2.2,.9);turn('gm',0,2.7,1.1);turn('sr',1,3.5,1.4)}}),
柿:Q({b:'gr',p:['wood','orange'],
 f:()=>G('tr',H.tree(130,262,1.3),'50% 100%')+G('ps',[[214,196],[262,196],[238,152]].map(q=>el(q[0],q[1],25,22,'#ff9a3c','#b3581a',5)+pa(`M${q[0]-14} ${q[1]-18}L${q[0]} ${q[1]-10}L${q[0]+14} ${q[1]-18}L${q[0]} ${q[1]-28}Z`,'#5fae52','#3f7f35',3)).join('')),
 c:[.1,'[나무(木)]에 주렁주렁 열린 걸',1.8,'톡톡 따서 {시장(市)}으로!',3.4,'“달아요, 달아!”',5.2,'주황빛 {감}이에요'],q:[['f',2.4,'다섯 개 주세요!']],e:'으, 떫은 감이잖아!',x:5,
 r:()=>{pop('tr',.2);fly('ps',[[-110,-90],[-60,-100],[0,0]],1.2,.7);s('thud',1.9);sf(3,2);turn('tr',0,2.7,1.2);turn('ps',1,3.5,1.4)}}),
陵:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('hl',pa('M90 262Q96 120 226 108Q330 120 336 262Z','#a9d06a','#4f7f45',6))+G('st',bo(196,200,44,62,'#c4beb4','#6f6a62',8)+word(218,238,'왕','#6f6a62',24)),
 c:[.1,'이게 다 무덤이라고요?',1.7,'[언덕(阝)]처럼 불룩하고',3.2,'{넘어가려면(夌)} 한나절!',5.2,'왕이 잠든 큰 {언덕}, 능이에요'],q:[['f',.8,'그냥 산인 줄…'],['f',3,'헥헥, 끝이 없어']],e:'미끄럼은 안 돼요!',x:4,
 r:()=>{pop('hl',.2);pop('st',1.1);mv('f',[[0,0],[-60,-90],[-130,-150],[-130,-150],[-60,-80],[0,0]],1.7,1.8);grow(0,2.3,1);turn('hl',1,3.3,1.7);hide('st',3.2)}}),
霧:Q({b:'gy',p:['water','iron'],
 f:()=>G('cl',H.cloud(200,80,1.6,'#d5dce8','#8d9bb0')+H.rain(150,110,110))+G('fg',[150,180,210,240].map((y,i)=>ln(`M${90+i*8} ${y}q30 -14 60 0t60 0t60 0`,'#b8c3d3',15)).join('')),
 c:[.1,'[비(雨)]구름이 있는 힘껏',1.8,'{힘써(務)} 후우 뿜어내니',3.3,'앞이 하나도 안 보여요',5.2,'뿌연 {안개}예요'],q:[['f',2.2,'어디야? 안 보여!']],e:'어이쿠, 내 코!',x:5,
 r:()=>{pop('cl',.2);s('splash',.4);A('cl',[1,1.15,.95,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.2,.7);pop('fg',1.7);s('wind',1.8);mv('fg',[[0,0],[16,0],[-16,0],[0,0]],1.9,1.2);sf(2,2);turn('cl',0,2.6,1.2);turn('fg',1,3.4,1.7)}}),
魂:Q({b:'ni',p:['wool','violet'],
 f:()=>G('cl',H.cloud(130,150,1,'#fff','#b8c3d8'))+G('gh',pa('M200 210V140Q202 88 244 86Q286 88 288 140V210Q296 250 326 244Q290 274 250 236Q222 240 200 210Z','#e9defc','#6a45ad',5)+ci(230,138,6,'#222')+ci(260,138,6,'#222')+ln('M238 158q8 6 14 0','#222',4)),
 c:[.1,'둥실둥실 [구름(云)]처럼',1.7,'{귀신(鬼)} 하나가 떠도네요',3.2,'몸을 빠져나온',5.2,'투명한 {넋}이에요'],q:[['@244,82',1.9,'내 몸 어딨지?','#6a45ad'],['f',3.4,'저, 저쪽이요…']],e:'나도 넋이 나갔어',x:2,
 r:()=>{fly('cl',[[-120,0],[0,0]],.1,1);fly('gh',[[120,-20],[40,10],[0,0]],1.2,.8);mv('gh',[[0,0],[10,-14],[-10,-4],[0,0]],2.1,1.1);s('wind',1.3);sf(2,1.7);turn('cl',0,2.6,1);turn('gh',1,3.4,1.7)}}),
弊:Q({b:'gy',p:['violet','skin'],
 f:()=>G('cl',pa('M130 70L160 60L176 78L196 60L216 78L236 60L270 72L280 160L256 148L240 172L216 152L196 174L172 152L150 170L122 156Z','#c3a2f5','#6a45ad',5)+ci(170,110,11,'#e6ebf5','#6a45ad',4)+ci(230,120,14,'#e6ebf5','#6a45ad',4))+G('hn',H.hand(150,220,1.2,10)+`<g transform="translate(400 0) scale(-1 1)">${H.hand(150,220,1.2,10)}</g>`),
 c:[.1,'너덜너덜 [해진(敝)] 옷을',1.8,'{두 손(廾)}으로 꽉 붙들고',3.4,'“아직 입을 수 있어!”',5.2,'고집부리면 {폐단}이 돼요'],q:[['f',2,'버리자니까…'],['f',3.5,'으악, 냄새!']],e:'새 옷 사러 가자!',x:2,
 r:()=>{pop('cl',.2);pop('hn',1.5);['cl','hn'].forEach(n=>sh.shake(n,1.9,1,4));sf(4,1.8);turn('cl',0,2.8,1.4);turn('hn',1,3.8,1.1)}}),
妃:Q({b:'pk',p:['pink','gold'],a:'C3',ao:'CROWN',
 f:()=>G('gi',girl(210,250,1.4,'#ff9ac0')+pa('M178 108Q210 84 242 108L236 92Q210 70 184 92Z','#ffd34d','#a87400',4)+ci(210,84,6,'#ee5a4c','#8f1d1a',2)),
 c:[.1,'임금님이 앉은 자리',1.6,'그 {몸(己)} 바로 곁에',3.1,'나란히 선 [여자(女)]',5.2,'나라의 {왕비}예요'],q:[['a',1.7,'짐의 짝꿍이오','#a87400'],['f',3.2,'왕비마마 납시오!']],e:'만세, 만세!',
 r:()=>{sa(3,1.6);fly('gi',[[180,0],[80,-8],[0,0]],1,.9);s('ding',1.9);mv('f',[[0,0,0],[0,5,-16],[0,0,0]],2.3,.9);turn('gi',0,3,1.1);grow(1,3.8,1);s('ding',4.6)}}),
舶:Q({b:'wa',p:['wood','wool'],
 f:()=>G('sa',ln('M210 70V200','#8a5a2c',9)+pa('M218 76Q300 120 290 188H218Z','#fff','#8d8d8d',5)+pa('M202 90Q140 130 150 188H202Z','#fff','#8d8d8d',5))+G('bt',pa('M104 204H318L288 254H136Z','#c98b4f','#7a4f28',6)+ln('M116 222H306','#7a4f28',4)),
 c:[.1,'[배(舟)] 한 척을 띄우고',1.7,'{하얀(白)} 돛을 활짝!',3.2,'바람 타고 바다를 건너는',5.2,'커다란 {배}, 선박이에요'],q:[['f',2,'출항이다!']],e:'우웩, 뱃멀미…',x:5,
 r:()=>{fly('bt',[[-300,0],[-100,4],[0,0]],.1,1);s('splash',.5);pop('sa',1.4);s('wind',1.6);['bt','sa'].forEach(n=>mv(n,[[0,0],[0,6],[0,0],[0,6],[0,0]],1.7,1));sf(1,1.7);turn('bt',0,2.7,1.2);turn('sa',1,3.5,1.3)}})
});

/* N1 Part 56 (餓腎窮掌麗臭釜悦刃縛) — 2026-12-22 */
Object.assign(window.KTAKE,{
餓:Q({b:'gy',p:['wool','red'],a:'C3',
 f:()=>G('bw',H.bowl(130,190,1.4))+G('dr',pa('M210 150Q200 100 236 96Q246 80 266 92Q300 96 292 140Q286 170 250 168Q216 172 210 150Z','#d9a066','#7a4f28',5)+ln('M286 152L312 176','#fff6dd',13)),
 c:[.1,'친구 [밥(食)]은 산더미',1.8,'그런데 {나(我)}는…?',3.2,'꼬르르륵, 꼬르르륵',5.2,'배가 너무 {주렸어요}'],q:[['a',.8,'냠냠 쩝쩝','#a87400'],['f',2.3,'내 밥은 어디에…']],e:'한 입만… 제발…',x:5,
 r:()=>{pop('bw',.2);sa(3,.7);pop('dr',1);sf(2,1.1);hide('dr',2,.2);sf(5,2.1);s('sad',2.1);turn('bw',0,2.5,1.3);grow(1,3.5,1.4)}}),
腎:Q({b:'re',p:['ink','red'],o:'STETH',
 f:()=>G('kd',pa('M176 110Q120 90 116 150Q120 210 170 206Q190 190 172 168Q160 152 178 138Q190 124 176 110Z','#d96a7a','#8f1d1a',6)+pa('M224 110Q280 90 284 150Q280 210 230 206Q210 190 228 168Q240 152 222 138Q210 124 224 110Z','#d96a7a','#8f1d1a',6)+ln('M172 154Q196 160 196 250M228 154Q204 160 204 250','#e8b35a',7)),
 c:[.1,'우리 {몸(月)}속 뒤쪽에',1.7,'콩처럼 생긴 게 두 개!',3.1,'[굳건히(臤)] 피를 걸러 줘요',5.2,'고마운 {콩팥}이에요'],q:[['f',1.9,'물 자주 드세요']],e:'짜게 먹지 마세요!',
 r:()=>{pop('kd',.3);sh.puls('kd',.8,1.6,.07);s('tick',1);s('tick',1.5);turn('kd',1,2.6,1.1);grow(0,3.3,1.6)}}),
窮:Q({b:'gy',p:['brown','ink'],
 f:()=>G('hl',pa('M90 90Q200 40 310 90V262H270V130Q200 96 130 130V262H90Z','#a87a4a','#5a3f28',6))+G('gm',ppl(200,262,1.45,'#7cc8ff',{m:'M-6 -45Q0 -51 6 -45'})),
 c:[.1,'좁은 [구멍(穴)]으로 쏙!',1.8,'어? {몸(躬)}이 꽉 끼었어요',3.3,'앞으로도, 뒤로도 못 가고',5.2,'이제 방법이 {다했어요}'],q:[['@200,96',1.9,'살 좀 뺄걸…','#4d5a94'],['f',3.3,'밀어 줄게, 영차!']],e:'119를 부르자!',x:2,
 r:()=>{pop('hl',.1);fly('gm',[[0,90],[0,0]],.9,.5);s('thud',1.3);sh.shake('gm',1.9,1.1,5);turn('hl',0,2.8,1.1);sf(1,3.2);turn('gm',1,3.5,1.6)}}),
掌:Q({b:'ye',p:['gold','skin'],a:'C2',
 f:()=>G('hn',H.hand(200,220,2.6,0))+G('ln',ln('M176 206Q200 190 232 204M178 224Q204 214 226 232','#c99a6a',5)),
 c:[.1,'{손(手)}을 하늘 [높이(尚)]',1.8,'쫙! 펼쳐서 보여 줘요',3.3,'생명선이 아주 기네요',5.2,'넓적한 {손바닥}이에요'],q:[['a',1.9,'하이 파이브!','#c04a78'],['f',3.3,'짝!']],e:'아야, 손 매워…',x:5,
 r:()=>{fly('hn',[[0,90],[0,-10],[0,0]],.2,.8);pop('ln',1);sh.puls('hn',1.7,.8,.05);sa(3,1.9);s('thud',2.4);hide('ln',2.6);turn('hn',1,2.7,1.1);grow(0,3.5,1.5)}}),
麗:Q({b:'gr',p:['gold','brown'],
 f:()=>G('dr',el(196,214,52,26,'#c98b4f','#7a4f28',5)+ln('M160 232V262M180 236V262M214 236V262M234 232V262','#7a4f28',9)+pa('M152 206L140 160L166 164L178 200Z','#c98b4f','#7a4f28',4)+el(142,154,24,16,'#c98b4f','#7a4f28',5)+ci(136,150,3.6,'#222')+ci(120,158,4,'#333')+[[186,206],[206,200],[222,212]].map(q=>ci(q[0],q[1],5,'#fff')).join(''))+G('hr',ln('M144 140V80M144 116L120 92M144 100L166 78M156 140Q190 120 200 74M182 116L214 108M194 94L176 70','#e0b040',9)),
 c:[.1,'숲속에 {사슴(鹿)} 한 마리',1.8,'[짝(丽)]을 이룬 두 뿔이',3.3,'햇살에 반짝반짝',5.2,'눈부시게 {고와요}'],q:[['f',2.2,'우아, 왕관 같아!']],e:'나도 나뭇가지 달까?',
 r:()=>{pop('dr',.2);pop('hr',1.5);s('ding',1.7);sf(2,1.9);['dr','hr'].forEach(n=>mv(n,[[0,0],[0,-8],[0,0]],2,.7));turn('hr',0,2.9,1.2);turn('dr',1,3.6,1.6)}}),
臭:Q({b:'fi',p:['skin','leaf'],
 f:()=>G('no',pa('M196 50Q184 110 162 130Q156 166 200 162Q246 166 240 130Q218 110 206 50Z','#f7d0aa','#c99a6a',6)+ci(182,148,7,'#7a4f28')+ci(220,148,7,'#7a4f28'))+G('sk',ln('M140 258q-20 -20 0 -36t0 -34M200 262q-20 -20 0 -36t0 -34M262 258q-20 -20 0 -36t0 -34','#a9bd5a',10)),
 c:[.1,'[코(自)]를 킁킁대는데',1.6,'{크게(大)} 훅! 찌르는 이것',3.2,'눈물이 핑 도네요',5.2,'지독한 {냄새}예요'],q:[['f',1.9,'윽, 누가 뀌었어?'],['f',3.5,'…나였네']],e:'미안, 고구마 먹었어',x:4,
 r:()=>{pop('no',.2);sh.puls('no',.6,.8);fly('sk',[[0,60],[0,0]],1.4,.7);mv('sk',[[0,0],[8,-8],[-8,-4],[0,0]],2.1,1);sf(2,1.8);turn('no',0,2.7,1.2);turn('sk',1,3.7,1.1)}}),
釜:Q({b:'or',p:['ink','iron'],a:'CB',ao:'MUST',
 f:()=>G('pt',pa('M110 160H290Q300 236 200 246Q100 236 110 160Z','#6b6b6b','#333',6)+bo(96,146,208,18,'#8d97a6','#333',5)+pa('M130 144Q200 100 270 144Z','#6b6b6b','#333',5)+ci(200,112,9,'#8d97a6','#333',4))+G('fr',H.flame(160,284,.6)+H.flame(200,284,.7)+H.flame(240,284,.6)),
 c:[.1,'[아버지(父)]가 부엌에 척!',1.8,'묵직한 {쇠(金)}솥을 걸고',3.3,'장작불을 활활 지펴요',5.2,'든든한 {가마}솥이에요'],q:[['a',1.8,'오늘은 내가 요리사!','#7a4f28'],['f',3.3,'밥 태우지 마세요']],e:'누룽지는 내 거!',
 r:()=>{sa(3,.8);sh.drop('pt',1.1);pop('fr',2);sh.puls('fr',2.1,.8);grow(0,2.4,1);turn('pt',1,3.4,1.5);hide('fr',3.6)}}),
悦:Q({b:'pk',p:['red','gold'],
 f:()=>G('ht',H.heart(130,110,1.8))+G('fc',ci(238,150,50,'#ffe680','#a87400',5)+ln('M214 138q8 -10 16 0M246 138q8 -10 16 0','#333',5)+pa('M210 160H266Q262 192 238 192Q214 192 210 160Z','#8f1d1a','#5a1512',3)),
 c:[.1,'선물을 받았어요!',1.5,'[마음(忄)]이 활짝 {열리고(兑)}',3.1,'입도 헤벌쭉 열려요',5.2,'정말 {기뻐요}'],q:[['f',.6,'이거 내 거야?!'],['f',2.6,'꺄아아!']],e:'매일 생일이면 좋겠다',
 r:()=>{pop('ht',.8);sf(2,.6);sh.puls('ht',1.2,1,.25);pop('fc',1.7);wob('fc',2,10,.9);hop('f',2.6);turn('ht',0,2.6,1);turn('fc',1,3.3,1.7);s('ding',4.8)}}),
刃:Q({b:'re',p:['iron','red'],
 f:()=>G('kf',knf(170,150,2.1,-30))+G('fl',H.spark(250,98,20)),
 c:[.1,'[칼(刀)]을 쓱싹쓱싹 갈아서',1.8,'가장 날카로운 데에',3.2,'콕! {점(丶)}을 찍어 표시하니',5.2,'번쩍이는 {칼날}이에요'],q:[['f',2.2,'만지면 안 돼요!']],e:'무도 싹둑 썰린대',x:4,
 r:()=>{pop('kf',.2);mv('kf',[[0,0],[24,-10],[0,0],[24,-10],[0,0]],.6,1.1);s('wind',.8);s('wind',1.3);pop('fl',1.8);s('ding',1.9);turn('kf',0,2.5,1.4);turn('fl',1,3.8,.8);s('tick',3.9)}}),
縛:Q({b:'be',p:['red','violet'],a:'CR',
 f:()=>G('bx',bo(196,110,110,120,'#d9a066','#7a4f28',6))+G('rp',ln('M196 150H306M196 190H306M232 110V230M270 110V230','#ee5a4c',9)+ln('M251 110q-30 -34 -34 -6t34 6q30 -34 34 -6t-34 6','#ee5a4c',7)),
 c:[.1,'이삿짐 상자가 자꾸 벌어져요',1.8,'[실(糸)]을 길게 {펼쳐(尃)}',3.3,'빙빙 돌려 칭칭칭!',5.2,'단단히 {얽어요}'],q:[['f',2.2,'한 바퀴 더!'],['a',3.4,'나도 묶였잖아!','#a8322a']],e:'앗, 미안해…',x:4,ax:5,
 r:()=>{pop('bx',.2);wob('bx',.7,5);grow(0,1.1,1.3);pop('rp',1.9);sh.shake('bx',2.1,.5,2);sf(1,2);sa(2,3.3);hide('bx',3.1);turn('rp',1,3.1,1.9)}})
});

/* N1 Part 57 (暦宜盲粋辱轄猿弦窒炊) — 2026-12-22 */
Object.assign(window.KTAKE,{
暦:Q({b:'gr',p:['brown','leaf','gold@298,246'],
 m:()=>G('cf',pa('M70 262V80H200Q150 100 130 140Q110 190 108 262Z','#b88a5a','#6a4a2c',5)),
 f:()=>G('tr',H.tree(176,190,.8)+H.tree(256,190,.8))+G('sn',H.sun(210,224,24)),
 c:[.1,'[언덕(厂)]과 {숲(林)} 위로',1.8,'[해(日)]가 뜨고, 지고, 또 뜨고',3.4,'하루하루 세어서 적으니',5.2,'벽에 거는 {책력}, 달력이에요'],q:[['f',2.4,'빨간 날은 언제?']],e:'오늘이 월요일이라니',x:5,
 r:()=>{pop('cf',.1);pop('tr',.5);fly('sn',[[0,-20],[60,-170],[0,-190],[-60,-170],[0,0]],1,1.6);turn('cf',0,2.3,.8);turn('tr',1,2.9,1.3);turn('sn',2,4,1)}}),
宜:Q({b:'or',p:['wood','red'],
 m:()=>G('ho',H.house(196,250,1.6),'50% 100%'),
 f:()=>G('fd',[[160,236],[200,236],[240,236],[180,208],[220,208],[200,180]].map(q=>bo(q[0]-19,q[1]-14,38,27,'#fff','#8d8d8d',5)).join('')),
 c:[.1,'제삿날, [집(宀)] 안에 상을 차려',1.8,'떡을 올리고 {또(且)} 올려요',3.4,'정성은 많을수록 좋으니까',5.2,'아주 {마땅한} 일이에요'],q:[['f',2.2,'하나 더 올릴게요!']],e:'이제 먹어도 돼요?',x:4,
 r:()=>{pop('ho',.2);turn('ho',0,1.2,1.1);sh.drop('fd',1.5);s('thud',2.4);sf(1,1.9);turn('fd',1,3.2,1.8)}}),
盲:Q({b:'gy',p:['violet','ink'],
 f:()=>G('gl',pa('M116 90H184V130Q150 156 116 130ZM216 90H284V130Q250 156 216 130Z','#333','#111',5)+ln('M184 100Q200 90 216 100','#111',7))+G('ey',H.eye(204,212,1.7)),
 c:[.1,'{눈(目)}이 잘 보이지 않아',1.8,'빛을 [잃어버렸으니(亡)]',3.3,'손끝과 귀로 세상을 봐요',5.2,'앞을 못 보는 {소경}이에요'],q:[['f',2.2,'제 팔을 잡으세요']],e:'같이 가요!',
 r:()=>{pop('ey',.2);A('ey',[1,.1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.1,.5);pop('gl',1.7);sf(1,2.1);turn('gl',0,2.7,1.1);turn('ey',1,3.5,1.4)}}),
粋:Q({b:'ye',p:['wool','red'],a:'C2',
 f:()=>G('sv',el(240,180,66,24,'#e8c07a','#7a4f28',6)+el(240,176,52,16,'#fff6dd','#7a4f28',3)+[[214,172],[232,180],[252,170],[266,180],[240,168]].map(q=>el(q[0],q[1],7,4,'#fff','#b8a878',2)).join('')),
 c:[.1,'[쌀(米)]을 체에 담아 살랑살랑',1.8,'돌은 빼고, 껍질도 빼고',3.3,'{끝(卆)}까지 골라낸 알짜만!',5.2,'티 없이 {순수해요}'],q:[['a',1.9,'이것도 돌이야!','#c04a78'],['f',3.4,'앗, 내 이빨이네']],e:'멋을 아는 개구리지',
 r:()=>{grow(0,.2,1.3);pop('sv',1);mv('sv',[[0,0],[14,0],[-14,0],[14,0],[-14,0],[0,0]],1.4,1.4);s('wind',1.6);s('wind',2.2);sa(1,1.9);turn('sv',1,3.3,1.5)}}),
辱:Q({b:'gy',p:['violet','skin'],
 f:()=>G('gm',ppl(200,190,1.3,'#8d9bd6',{m:'M-6 -45Q0 -51 6 -45',x:'<ellipse cx="-14" cy="-52" rx="6" ry="4" fill="#ff8fae"/><ellipse cx="14" cy="-52" rx="6" ry="4" fill="#ff8fae"/>'}))+G('hn',H.hand(200,240,1.4,0)),
 c:[.1,'무대에서 꽈당! 넘어졌어요',1.8,'{손(寸)}이 [부들부들 떨리고(辰)]',3.4,'얼굴은 화끈화끈…',5.2,'너무 {욕되어요}'],q:[['@200,60',1.5,'쥐구멍 어딨지…','#4d5a94'],['f',3.3,'괜찮아, 못 봤어!']],e:'(사실 다 봤어)',x:4,
 r:()=>{pop('gm',.2);mv('gm',[[0,0,0],[0,20,40],[0,0,0]],.5,.8);s('thud',.9);pop('hn',1.7);sh.shake('hn',1.9,1.2,6);turn('gm',0,2.7,1.4);turn('hn',1,3.9,1)}}),
轄:Q({b:'be',p:['wood','red'],o:'BAND',
 f:()=>G('wh',ci(150,170,66,'#fff6dd','#8a5a2c',13)+ln('M150 104V236M84 170H216M103 123L197 217M197 123L103 217','#8a5a2c',7)+ci(150,170,14,'#8a5a2c'))+G('pn',ln('M290 150H176','#5d6976',12)+bo(284,132,22,36,'#8d97a6','#3f4752',5)),
 c:[.1,'[수레(車)] 바퀴가 덜컹덜컹!',1.8,'{해(害)}를 입지 않도록',3.3,'굴대에 쐐기를 꽉 끼워',5.2,'단단히 {다스려요}'],q:[['f',.9,'바퀴 빠진다!'],['f',2.6,'휴, 고정 완료']],e:'내가 관할한다!',
 r:()=>{pop('wh',.2);A('wh',[0,14,-10,12,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),.6,1.1);sf(2,.8);fly('pn',[[120,0],[0,0]],1.8,.4);s('thud',2.1);sf(1,1.9);turn('wh',0,2.7,1.2);turn('pn',1,3.5,1.5)}}),
猿:Q({b:'gr',p:['brown','violet'],
 f:()=>G('mk',`<g transform="translate(220 170)">`+pa('M-44 86L-34 14H34L44 86Z','#c3a2f5','#6a45ad',5)+ln('M-34 26Q-70 50 -60 80M34 26Q70 50 60 80','#a87a4a',13)+ci(-42,-30,13,'#f2c49a','#7a4f28',4)+ci(42,-30,13,'#f2c49a','#7a4f28',4)+ci(0,-32,40,'#a87a4a','#6a4a2c',5)+pa('M-28 -26Q-26 -52 0 -42Q26 -52 28 -26Q26 2 0 2Q-26 2 -28 -26Z','#f2c49a')+ci(-12,-30,4.5,'#222')+ci(12,-30,4.5,'#222')+ln('M-12 -12Q0 -4 12 -12','#8f1d1a',4)+'</g>'),
 c:[.1,'나무를 타고 휙 내려온 [짐승(犭)]',1.9,'{긴 옷(袁)} 같은 털을 걸치고',3.4,'우끼끼! 춤을 춰요',5.2,'재주꾼 {원숭이}예요'],q:[['@220,76',1.9,'우끼끼!','#7a4f28'],['f',3.4,'내 바나나 내놔!']],e:'벌써 다 먹었대…',x:5,
 r:()=>{fly('mk',[[-60,-240],[20,-20],[0,0]],.2,.9);s('hop',.9);wob('mk',1.7,10,1);hop('mk',2.7,14);grow(0,2,1.1);turn('mk',1,3.2,1.7)}}),
弦:Q({b:'vi',p:['wood','ink'],
 f:()=>G('bw',ln('M116 66Q206 160 116 254','#8a5a2c',13))+G('st',ln('M116 66V254','#333',6))+G('nt',H.note(230,120,44,'#6a45ad')+H.note(276,170,36,'#ee5a4c')),
 c:[.1,'잘 휘어진 [활(弓)]에',1.7,'{검은(玄)} 줄을 팽팽히 매고',3.3,'손가락으로 튕기면 띠잉~',5.2,'{활시위}, 악기 줄이에요'],q:[['f',2.2,'띵~ 디리링~']],e:'활로 연주해도 돼?',
 r:()=>{pop('bw',.2);pop('st',1.2);sh.shake('st',1.8,1,4);s('ding',1.8);pop('nt',2);s('ding',2.3);turn('bw',0,2.7,1);hide('st',2.8);turn('nt',1,3.5,1.4)}}),
窒:Q({b:'gy',p:['brown','red'],w:0,
 f:()=>G('cv',pa('M80 262V120Q90 50 200 48Q310 50 320 120V262H276V130Q200 90 124 130V262Z','#a87a4a','#5a3f28',6))+G('rk',H.stone(200,226,2.4)),
 c:[.1,'어두운 [구멍(穴)] 속으로',1.7,'끝까지 {이르렀는데(至)}',3.2,'커다란 바위가 쿵!',5.2,'앞이 꽉 {막혔어요}'],q:[['f',2.6,'어? 길이 없네']],e:'숨 막혀! 나갈래!',x:2,
 r:()=>{pop('cv',.1);mv('f',[[0,0],[-60,0],[-120,-6],[-150,0]],.4,1);sh.drop('rk',1.5);sf(2,2);mv('f',[[-150,0],[-100,-30],[0,0]],1.7,.4);turn('cv',0,2.7,1.1);turn('rk',1,3.5,1.6)}}),
炊:Q({b:'or',p:['red','ink'],o:'APRON',
 f:()=>G('fr',H.flame(136,262,1.2))+G('pt',H.pot(136,150,1.3))+G('wn',ln('M296 200H190M300 180Q240 170 200 184M300 222Q240 230 200 214','#8fd0ff',8)),
 c:[.1,'밥솥 밑에 [불(火)]을 지피고',1.8,'{입김(欠)}을 후우우~ 불어',3.3,'불이 활활 살아나요',5.2,'밥을 {불 때서} 지어요'],q:[['f',1.8,'후우우우~~'],['f',3.4,'콜록콜록! 매워!']],e:'밥 다 됐다!',
 r:()=>{pop('pt',.1);pop('fr',.4);pop('wn',1.8);mv('wn',[[20,0],[-10,0],[20,0],[-10,0],[0,0]],1.8,1);s('wind',1.8);sf(1,1.7);A('fr',[1,1.25,1.05,1.3,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.9,1);hide('pt',2.7);turn('fr',0,2.8,1);turn('wn',1,3.6,1.2)}})
});

/* N1 Part 58 (洪摂飽冗桃狩朱渦紳枢) — 2026-12-22 */
Object.assign(window.KTAKE,{
洪:Q({b:'gy',p:['water','ink'],
 f:()=>G('ho',H.house(250,250,.8))+G('wv',pa('M-40 300V200q22 -26 44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0V300Z','#7cc8ff','#2f78b8',6)),
 c:[.1,'며칠째 비가 쏟아지더니',1.7,'[물(氵)]이 {한꺼번에(共)} 콸콸!',3.3,'집도 길도 다 잠겨요',5.2,'어마어마한 {큰물}이에요'],q:[['f',1.9,'빨리 높은 데로!'],['f',3.5,'난 헤엄치면 되지만']],e:'다들 무사하지?',x:4,
 r:()=>{pop('ho',.2);fly('wv',[[0,110],[0,60],[0,0]],1,1.1);s('splash',1.1);s('splash',1.8);sf(2,1.6);sh.shake('ho',1.6,.9,4);hide('ho',2.5);grow(0,2.3,1);turn('wv',1,3.3,1.6)}}),
摂:Q({b:'ye',p:['frog','skin','violet'],
 f:()=>G('ea',H.ear(232,120,1.7))+G('ap',ci(220,226,17,'#ee5a4c','#8f1d1a',4)+ci(260,226,17,'#ffd34d','#a87400',4)),
 c:[.1,'좋은 말은 {귀(耳)}로 쏙쏙',1.8,'좋은 음식은 [손(扌)]으로 척척',3.4,'[쌍(双)]으로 두루 받아들여',5.2,'내 몸을 잘 {다스려요}'],q:[['f',2.2,'골고루 냠냠!']],e:'당근은 빼 주세요',x:4,
 r:()=>{pop('ea',.2);sh.puls('ea',.6,.9);grow(0,1.6,1);pop('ap',1.8);sf(1,1.8);turn('ea',1,2.8,1);turn('ap',2,3.7,1)}}),
飽:Q({b:'or',p:['wool','orange'],
 f:()=>G('bw',H.bowl(130,180,1.4)+pa('M84 164Q130 104 176 164Z','#fff','#8a5a2c',4))+G('be',ci(250,170,30,'#a9e08a','#3f7f35',6)+ln('M246 176q4 6 8 0','#3f7f35',4)),
 c:[.1,'고봉으로 담은 [밥(食)]을',1.7,'배 속에 가득 {싸(包)} 넣었더니',3.3,'점점, 점점 부풀어서…',5.2,'정말 {배불러요}!'],q:[['f',.9,'잘 먹겠습니다!'],['f',2.6,'꺼어억~']],e:'후식 배는 따로 있지',x:4,
 r:()=>{pop('bw',.2);hop('f',.9);turn('bw',0,1.5,1.2);pop('be',1.9);A('be',[1,1.3,1.6,1.9].map(k=>({opacity:1,transform:`scale(${k})`})),2,1.1);turn('be',1,3.3,1.5)}}),
冗:Q({b:'gy',p:['violet','wood'],
 f:()=>G('lk',pa('M96 130Q200 40 304 130Z','#c3a2f5','#6a45ad',6)+ci(200,76,11,'#ffd34d','#a87400',4))+G('tb',ln('M120 160H280M136 160V258M264 160V258','#a8723e',13)),
 c:[.1,'번쩍이는 [덮개(冖)]를 열면',1.7,'짜잔! 텅 빈 {받침(几)}뿐',3.4,'“이걸 왜 덮어 뒀대?”',5.2,'참 {쓸데없어요}'],q:[['f',.8,'맛있는 거겠지?'],['f',2.5,'아무것도 없잖아!']],e:'괜히 침 흘렸네',x:5,
 r:()=>{pop('tb',.2);pop('lk',.3);mv('lk',[[0,24],[0,24],[0,-20],[0,0]],1.1,.8);sf(2,1.8);turn('lk',0,2.6,1);turn('tb',1,3.4,1.4)}}),
桃:Q({b:'pk',p:['wood','pink'],
 f:()=>G('tr',H.tree(130,262,1.3),'50% 100%')+G('pc',[[214,190],[270,190],[242,140]].map(q=>pa(`M${q[0]} ${q[1]-20}Q${q[0]-32} ${q[1]-28} ${q[0]-26} ${q[1]+4}Q${q[0]-16} ${q[1]+24} ${q[0]} ${q[1]+26}Q${q[0]+16} ${q[1]+24} ${q[0]+26} ${q[1]+4}Q${q[0]+32} ${q[1]-28} ${q[0]} ${q[1]-20}Z`,'#ffb0c0','#d6507a',4)+ln(`M${q[0]} ${q[1]-18}Q${q[0]-10} ${q[1]} ${q[0]} ${q[1]+16}`,'#d6507a',3)+pa(`M${q[0]} ${q[1]-20}q16 -18 26 -4q-12 10 -26 4z`,'#8ccb6c','#3f7f35',3)).join('')),
 c:[.1,'[나무(木)]에 분홍 열매가',1.7,'일억, 백억… {조(兆)} 개나!',3.3,'달콤한 향기가 솔솔~',5.2,'말랑말랑 {복숭아}예요'],q:[['f',2.1,'언제 다 먹지?']],e:'아, 털 간지러워!',
 r:()=>{pop('tr',.2);fly('pc',[[-110,-80],[-50,-90],[0,0]],1.2,.7);s('pop',1.8);sf(2,1.9);turn('tr',0,2.6,1.1);turn('pc',1,3.3,1.6)}}),
狩:Q({b:'gr',p:['brown','leaf'],o:'HELM',
 f:()=>G('dg',H.beast(130,250,1.4,'dog',1))+G('bs',ci(230,226,30,'#5fae52','#3f7f35',5)+ci(270,214,36,'#5fae52','#3f7f35',5)+ci(306,230,26,'#5fae52','#3f7f35',5)),
 c:[.1,'용감한 [개(犭)] 한 마리가',1.8,'길목을 딱 {지키고(守)} 있어요',3.4,'부스럭! 지금이다!',5.2,'날쌔게 {사냥해요}'],q:[['@130,130',2,'으르르릉…','#7a4f28'],['f',3.4,'잡아라!']],e:'다람쥐였잖아…',x:5,
 r:()=>{pop('bs',.1);fly('dg',[[-180,0],[-90,-10],[0,0]],.2,.9);sh.shake('bs',1.8,.9,4);s('wind',1.9);turn('dg',0,2.7,1.1);turn('bs',1,3.4,1.6)}}),
朱:Q({b:'gr',p:['wood','red'],
 f:()=>G('tr',H.tree(200,262,1.6),'50% 100%')+G('st',bo(160,170,80,92,'#a8723e','#6a4a2c',6)+el(200,170,42,18,'#ee5a4c','#8f1d1a',5)+el(200,170,24,9,'none','#ffb0a0',3))+G('ax',H.axe(290,180,1.3,-20)),
 c:[.1,'아름드리 [나무(木)]를',1.6,'도끼로 쿵! 잘랐더니',3.2,'{가운데} 드러난 새빨간 속!',5.2,'타는 듯이 {붉어요}'],q:[['f',1.8,'넘어간다~!'],['f',3.3,'와, 새빨개!']],e:'부끄럼 타나 봐',
 r:()=>{pop('tr',.2);pop('ax',.9);mv('ax',[[0,0,0],[-40,10,-30],[0,0,0],[-40,10,-30]],1.1,.8);s('thud',1.4);s('thud',1.9);hide('tr',1.9);hide('ax',2.2);pop('st',2);grow(0,2.6,1.2);hide('st',3.2);grow(1,3.7,1)}}),
渦:Q({b:'wa',p:['water','ink'],
 f:()=>G('sw',ln('M240 160q18 -14 28 6t-22 36t-52 -14t6 -62t84 -16t40 84t-70 56','#2f78b8',12)+ln('M240 160q18 -14 28 6t-22 36t-52 -14t6 -62t84 -16t40 84t-70 56','#a9d8f5',4)),
 c:[.1,'잔잔하던 [물(氵)]이',1.7,'{비뚤비뚤(咼)} 돌기 시작해',3.3,'뱅글뱅글 다 빨아들여요!',5.2,'무서운 {소용돌이}예요'],q:[['f',2.1,'꼬르르르륵…']],e:'눈이 핑핑 돌아~',x:2,
 r:()=>{grow(0,.2,1.1);pop('sw',1.3);sh.spin('sw',1.4,1.8,-540);s('wind',1.5);s('splash',2.2);sf(2,2);mv('f',[[0,0,0],[-10,-10,60],[0,0,0],[-10,-10,-60],[0,0,0]],2.1,1.2);turn('sw',1,3.2,1.8)}}),
紳:Q({b:'vi',p:['red','violet'],o:'OHAT',
 f:()=>G('gm',ppl(240,256,1.6,'#5a5f7a',{m:'M-8 -50Q0 -44 8 -50',x:'<path d="M-20 -88H20V-116H-20Z" fill="#333"/><path d="M-32 -88H32" stroke="#333" stroke-width="7" stroke-linecap="round"/><path d="M-10 -53Q-4 -58 0 -53Q4 -58 10 -53" stroke="#3a2a20" stroke-width="4" fill="none"/><path d="M-21 -18H21" stroke="#ee5a4c" stroke-width="9"/>'})),
 c:[.1,'[실(糸)]로 짠 비단 띠를',1.8,'길게 {펼쳐(申)} 허리에 두르고',3.4,'“먼저 지나가시지요”',5.2,'{큰 띠}를 두른 신사예요'],q:[['@240,70',1.9,'안녕하십니까','#4d5a94'],['f',3.4,'저도 신사랍니다']],e:'앗, 방귀가… 뿡',x:2,
 r:()=>{grow(0,.2,1.3);pop('gm',1.2);mv('gm',[[0,0,0],[0,4,-14],[0,0,0]],1.9,.9);mv('f',[[0,0,0],[0,4,-14],[0,0,0]],2.7,.8);turn('gm',1,3.2,1.6)}}),
枢:Q({b:'be',p:['wood','iron'],
 f:()=>G('dr',bo(196,80,100,176,'#c98b4f','#7a4f28',6)+ci(280,170,6,'#ffd34d','#a87400',3),'0% 50%')+G('hg',[110,210].map(y=>bo(180,y,34,20,'#8d97a6','#3f4752',4)+ci(188,y+10,6,'#3f4752')).join('')),
 c:[.1,'[나무(木)] 문이 끼이익~',1.7,'빙글 도는 그 {구역(区)}에',3.3,'작지만 중요한 쇠붙이가 있죠',5.2,'문의 중심, {지도리}예요'],q:[['f',1.9,'이게 없으면?'],['f',3.4,'문이 떨어져요!']],e:'나도 우리 반의 축!',
 r:()=>{pop('dr',.2);pop('hg',.4);A('dr',[1,.35,1,.35,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.8,1.6);s('wind',.9);s('wind',1.7);sh.puls('hg',1.9,.7);turn('dr',0,2.7,1.2);turn('hg',1,3.6,1.3)}})
});

/* N1 Part 59 (碑鍛鼓裸猶塊旋幣膜扇) — 2026-12-22 */
Object.assign(window.KTAKE,{
碑:Q({b:'gr',p:['stone','brown'],
 f:()=>G('bs',pa('M194 220V110Q196 74 244 72Q292 74 294 110V220Z','#c4beb4','#6f6a62',6)+word(244,122,'카에룽','#6f6a62',24)+word(244,156,'여기서','#6f6a62',20)+word(244,186,'낮잠 잠','#6f6a62',20))+G('gd',pa('M170 262Q176 214 244 212Q312 214 318 262Z','#8fbf7a','#4f7f45',5)),
 c:[.1,'커다란 [돌(石)]에 글을 새겨',1.8,'{낮게(卑)} 땅에 쿵! 박아 세우니',3.5,'천 년이 가도 안 지워져요',5.2,'우뚝한 {비석}이에요'],q:[['f',2.2,'내 업적을 봐라!']],e:'낮잠도 업적이야',
 r:()=>{grow(0,.2,1.2);sh.drop('bs',1.3);pop('gd',1.8);s('thud',1.9);sf(3,2.2);hide('gd',3.1);turn('bs',1,3.1,1.8)}}),
鍛:Q({b:'re',p:['iron','red'],o:'BAND',
 f:()=>G('an',pa('M196 200H310V218Q280 224 274 240H286V256H216V240H228Q222 222 196 214Z','#6b7688','#333',5)+ln('M206 194H290','#ff7a3c',11))+G('hm',ln('M300 90L254 158','#8a5a2c',12)+bo(222,150,50,32,'#8d97a6','#3f4752',6))+G('sk',H.spark(214,176,14)+H.spark(290,170,12)),
 c:[.1,'뜨겁게 달군 [쇠(金)]를',1.8,'깡! 깡! {단계(段)}별로 두드려',3.4,'점점 더 단단하게!',5.2,'끊임없이 {단련해요}'],q:[['f',2.2,'오백 번째! 깡!']],e:'팔뚝도 단련됐어',
 r:()=>{grow(0,.2,1.3);pop('an',.8);pop('hm',1.3);mv('hm',[[20,-40,20],[0,14,0],[20,-40,20],[0,14,0],[20,-40,20]],1.6,1.2);[1.9,2.5].forEach(t=>s('ding',t));pop('sk',1.9);A('sk',[1,.2,1,.2].map(o=>({opacity:o})),2,.9);sf(1,1.7);hide('hm',3);hide('sk',3);turn('an',1,3.1,1.8)}}),
鼓:Q({b:'or',p:['red','wood'],a:'C3',
 f:()=>G('dm',pa('M90 130H190V226Q140 246 90 226Z','#ee5a4c','#8f1d1a',6)+el(140,130,50,17,'#fff6dd','#8f1d1a',5)+ln('M92 150L116 226L140 156L164 226L188 150','#ffd34d',5))+G('st',ln('M280 90L196 126','#c98b4f',11)+ci(194,127,10,'#c98b4f','#7a4f28',4)),
 c:[.1,'빵빵하게 매어 놓은 [북(壴)]을',1.8,'{채(支)}로 신나게 둥! 둥!',3.4,'가슴까지 울려 퍼져요',5.2,'두둥, {북}이에요'],q:[['a',2,'덩기덕 쿵!','#a87400'],['f',3.3,'더러러러~']],e:'옆집에서 올라왔어',x:4,
 r:()=>{pop('dm',.2);pop('st',1.1);mv('st',[[0,0,0],[30,-30,14],[0,4,0],[30,-30,14],[0,4,0],[0,0,0]],1.5,1.2);[1.9,2.4].forEach(t=>s('thud',t));A('dm',[1,1.06,1,1.06,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.9,.8);hop('a',2);turn('dm',0,2.8,1.4);turn('st',1,3.8,1.2)}}),
裸:Q({b:'wa',p:['violet','red'],
 f:()=>G('cl',pa('M96 90L126 74Q140 86 154 74L184 90L196 130L172 136V220H108V136L84 130Z','#7cc8ff','#2f78b8',5))+G('fr',ci(240,170,40,'#ee5a4c','#8f1d1a',5)+ln('M240 130q4 -18 20 -22','#5a3f28',6)+ci(226,156,8,'#ffb0a0')),
 c:[.1,'목욕탕에 와서 [옷(衤)]을 훌렁!',1.8,'매끈매끈 {열매(果)}처럼',3.4,'아무것도 안 걸치고 풍덩!',5.2,'홀딱 {벌거벗었어요}'],q:[['f',.9,'훌러덩!'],['f',2.7,'어디 봐요!']],e:'난 원래 벗고 다녀',x:4,
 r:()=>{pop('cl',.2);mv('cl',[[60,40,0],[60,40,0],[0,0,-14],[0,0,0]],.2,1.2);s('wind',.9);pop('fr',1.8);sh.shake('fr',2.1,.6,3);turn('cl',0,2.7,1.2);turn('fr',1,3.5,1.5)}}),
猶:Q({b:'or',p:['brown','violet'],a:'CR',ao:'ANG',
 f:()=>G('dg',H.beast(140,250,1.4,'dog',1))+G('bn',ln('M226 170L276 170','#fff',14)+[[224,162],[224,178],[278,162],[278,178]].map(q=>ci(q[0],q[1],9,'#fff','#bbb',3)).join('')),
 c:[.1,'뼈다귀 앞의 [개(犭)] 한 마리',1.8,'무서운 {두목(酋)} 눈치를 보며',3.4,'먹을까… 말까… 머뭇머뭇',5.2,'{오히려} 배만 더 고파요'],q:[['a',1.8,'내 거다, 손대지 마','#a8322a'],['f',3.4,'하나 더 줄게!']],e:'사이좋게 나눠 먹자',ax:5,
 r:()=>{pop('dg',.2);pop('bn',.8);mv('dg',[[0,0],[16,0],[0,0],[16,0],[-6,0],[0,0]],1.2,1.6);turn('dg',0,2.7,1.2);turn('bn',1,3.4,1.6)}}),
塊:Q({b:'be',p:['brown','violet'],
 f:()=>G('mu',pa('M170 206Q160 150 200 130Q250 110 290 140Q318 170 300 214Q250 240 190 228Z','#a87a4a','#5a3f28',6)+ln('M196 160q12 -12 24 -8M262 150q14 4 18 16M210 210q14 8 28 4','#5a3f28',4))+G('fc',el(216,174,9,13,'#222')+el(262,170,9,13,'#222')+pa('M220 200Q240 216 262 198Z','#8f1d1a')),
 c:[.1,'[흙(土)]을 뭉치고 또 뭉쳐',1.8,'{귀신(鬼)} 머리만 해졌어요',3.4,'어라, 진짜 얼굴이 보여?!',5.2,'묵직한 {덩어리}예요'],q:[['f',1.3,'영차, 더 크게!'],['f',3,'으악, 웃었어!!']],e:'내가 만들었는데 무서워',x:2,
 r:()=>{grow(0,.2,1);pop('mu',.7);A('mu',[.4,.7,1].map(k=>({opacity:1,transform:`scale(${k})`})),.7,1);pop('fc',2);s('alert',2.1);sf(2,2.4);hide('fc',3.1);turn('mu',1,3.1,1.8)}}),
旋:Q({b:'sky',p:['red','brown'],
 f:()=>G('fg',H.flag(150,250,2,'#ee5a4c'),'0% 100%'),
 c:[.1,'펄럭이는 [깃발(方)] 아래에서',1.8,'{발(疋)}로 콩콩 뛰며',3.2,'빙글빙글 원을 그려요',5.2,'신나게 {돌아요}'],q:[['f',1.8,'이겼다, 이겼어!'],['f',3.4,'한 바퀴 더!']],e:'우웁, 어지러워',x:5,
 r:()=>{pop('fg',.2);wob('fg',.6,8,1.2);mv('f',[[0,0],[-80,-30],[-200,-10],[-240,10],[-120,20],[0,0]],1.1,1.4);[1.3,1.7,2.1].forEach(t=>s('hop',t));mv('f',[[0,0,0],[0,-10,180],[0,0,360]],2.7,.7);turn('fg',0,2.6,1.1);grow(1,3.6,1.3)}}),
幣:Q({b:'gr',p:['violet','gold'],a:'C3',
 f:()=>G('cl',pa('M120 70L280 66L270 100L284 128L256 122L236 150L210 126L180 152L160 128L124 146L132 104Z','#c3a2f5','#6a45ad',5))+G('mn',bo(130,186,140,66,'#a9d88a','#3f7f35',5)+ci(200,219,20,'#fff','#3f7f35',4)+word(200,227,'₩','#3f7f35',24)),
 c:[.1,'옛날엔 베와 비단이 돈이었대요',1.9,'[해진(敝)] {천(巾)}은 불편하니까',3.5,'얇은 종이로 바꿔서 짠!',5.2,'지갑 속 {화폐}예요'],q:[['a',2,'이 천은 못 받아요','#a87400'],['f',3.5,'그럼 만 원짜리로!']],e:'벌써 다 썼네…',x:5,
 r:()=>{pop('cl',.2);sh.shake('cl',1.9,.7,4);pop('mn',2.5);s('ding',2.6);turn('cl',0,2.8,1.4);turn('mn',1,3.8,1.1)}}),
膜:Q({b:'pk',p:['skin','water'],
 f:()=>G('bb',ci(240,160,64,'rgba(180,225,255,.45)','#6fb6e8',5)+pa('M204 130Q216 110 238 108Q218 120 212 142Z','#fff')),
 c:[.1,'우리 [몸(月)]속 구석구석을',1.8,'{없는(莫)} 듯 얇게 덮고서',3.4,'살살 감싸 지켜 줘요',5.2,'아주 얇은 {막}이에요'],q:[['f',2.2,'콕 찔러 볼까?']],e:'앗, 터졌다!',x:2,
 r:()=>{grow(0,.2,1.2);pop('bb',1.2);sh.puls('bb',1.7,1.1,.05);sf(1,2.1);turn('bb',1,3.2,1.8);s('pop',5.2)}}),
扇:Q({b:'wa',p:['wood','wool'],
 f:()=>G('fn',[-60,-36,-12,12,36,60].map((a,i)=>`<g transform="rotate(${a} 200 240)">`+pa('M200 240L176 96Q200 84 224 96Z',i%2?'#ffe3ec':'#ff8fae','#a84a70',4)+'</g>').join('')+ci(200,240,9,'#7a4f28'),'50% 100%'),
 c:[.1,'{날개(羽)}처럼 촤르륵 펴고',1.7,'[문(戸)]짝처럼 탁! 접고',3.2,'살랑살랑 바람이 솔솔~',5.2,'시원한 {부채}예요'],q:[['f',.8,'아, 시원하다~'],['f',3.4,'나비가 된 기분!']],e:'에어컨이 최고지만',x:4,
 r:()=>{pop('fn',.1);A('fn',[.15,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.2,.6);s('wind',.4);A('fn',[1,.15,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.6,.8);s('wind',2);wob('fn',2.4,10,.6);turn('fn',0,3,1.1);grow(1,3.7,1.3)}})
});

/* N1 Part 60 (脇槽鍋慈伐漬糾墳坪紺) — 2026-12-22 */
Object.assign(window.KTAKE,{
脇:Q({b:'or',p:['skin','red'],a:'C2',
 f:()=>G('gm',ppl(240,256,1.5,'#7cc8ff',{x:'<path d="M18 -34Q44 -44 40 -76M-18 -34Q-44 -44 -40 -76" stroke="#f7d0aa" stroke-width="11" fill="none" stroke-linecap="round"/>'}))+G('ht',word(196,190,'간질','#c04a78',18)+word(292,176,'간질','#c04a78',18)),
 c:[.1,'팔을 번쩍 들면 보이는 곳',1.8,'[몸(月)]에서 {힘(劦)}이 모이는데',3.4,'간지럼에는 약하대요!',5.2,'킥킥, {겨드랑이}예요'],q:[['a',1.9,'간질간질!','#c04a78'],['@240,96',3,'아하하, 그만!','#2f78b8']],e:'나는 안 간지러워… 풉',
 r:()=>{pop('gm',.2);pop('ht',1.8);sh.shake('gm',1.9,1.1,6);sh.shake('ht',1.9,1.1,4);sa(1,1.8);hide('ht',2.9);grow(0,2.5,1);turn('gm',1,3.4,1.6)}}),
槽:Q({b:'gr',p:['wood','brown'],
 f:()=>G('tk',pa('M168 190H318L300 252H186Z','#c98b4f','#7a4f28',6)+el(243,190,75,12,'#a9d88a','#7a4f28',4))+G('pg',pig(236,184,.55)+pig(300,184,.5)),
 c:[.1,'굵은 [나무(木)] 속을 움푹 파서',1.8,'{여럿(曹)}이 모여 꿀꿀꿀!',3.4,'맛있게 나눠 먹는',5.2,'돼지 밥통, {구유}예요'],q:[['@260,130',1.9,'꿀꿀! 더 줘!','#d6708e'],['f',3.4,'줄을 서시오!']],e:'나도 한 입만…',x:4,
 r:()=>{grow(0,.2,1.1);pop('tk',1);sh.drop('pg',1.4);mv('pg',[[0,0],[0,8],[0,0],[0,8],[0,0]],2.1,.9);hide('pg',3.1);turn('tk',1,3.1,1.8)}}),
鍋:Q({b:'or',p:['iron','orange'],o:'APRON',
 f:()=>G('pt',pa('M176 160H308Q306 232 242 236Q178 232 176 160Z','#ee5a4c','#8f1d1a',6)+ln('M176 172H156M308 172H328','#8f1d1a',10)+el(242,160,66,16,'#ffb36b','#8f1d1a',5)+ci(220,158,8,'#fff6dd','#a87400',2)+ci(250,162,9,'#8ccb6c','#3f7f35',2)+ci(272,157,7,'#ffd34d','#a87400',2))+G('sm',ln('M216 130q-12 -14 0 -26t0 -24M244 126q-12 -14 0 -26t0 -24M272 130q-12 -14 0 -26t0 -24','#c4ccd6',7)),
 c:[.1,'[쇠(金)]로 만든 데다',1.7,'{입이 넓적한(咼)} 그릇에',3.3,'고기, 두부, 버섯이 보글보글',5.2,'따끈한 {노구솥}, 냄비예요'],q:[['f',2.3,'간 좀 볼까? 후루룩']],e:'앗 뜨거! 근데 맛있다',
 r:()=>{grow(0,.2,1.3);pop('pt',1.2);pop('sm',1.7);mv('sm',[[0,8],[0,-6],[0,6],[0,0]],1.8,1.2);s('splash',1.9);sf(1,2.2);hide('sm',3.1);turn('pt',1,3.2,1.8)}}),
慈:Q({b:'pk',p:['leaf','red'],a:'C2',
 f:()=>G('gs',H.sprout(150,170,1.7)+H.sprout(200,170,2.2)+H.sprout(250,170,1.7),'50% 100%')+G('ht',H.heart(200,190,2.2)),
 c:[.1,'[무성한(茲)] 풀처럼',1.7,'넉넉하고 따뜻한 {마음(心)}으로',3.3,'언제나 꼭 안아 줘요',5.2,'끝없이 {사랑해요}'],q:[['a',1.9,'우리 아가 최고!','#c04a78'],['f',3.4,'엄마도 최고!']],e:'용돈도 최고로…',
 r:()=>{pop('gs',.2);pop('ht',1.4);sh.puls('ht',1.8,1.1,.18);mv('a',[[0,0],[30,-8],[0,0]],2,.9);sa(3,1.9);turn('gs',0,2.8,1.5);turn('ht',1,3.8,1.1)}}),
伐:Q({b:'gr',p:['ink','red'],
 f:()=>G('gm',ppl(120,262,1.15,'#ee5a4c'))+G('tr',H.tree(270,262,1.1),'50% 100%')+G('sp',ln('M150 236L226 170','#8a5a2c',9)+pa('M216 168L248 146L236 182Z','#dfe6ee','#5d6976',4)),
 c:[.1,'씩씩한 [사람(亻)] 하나가',1.7,'{창(戈)}을 휙휙 휘두르니',3.3,'우지끈, 쿵!',5.2,'단숨에 {쳐서} 벴어요'],q:[['f',2.2,'넘어온다, 피해!']],e:'나무야, 미안해…',x:5,
 r:()=>{pop('tr',.1);pop('gm',.2);pop('sp',.8);mv('sp',[[0,0,0],[24,-10,20],[0,0,0],[24,-10,20],[0,0,0]],1.4,1);[1.6,2.1].forEach(t=>s('wind',t));A('tr',[0,0,80].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.9,.7);s('thud',2.5);sf(2,2.2);hide('tr',2.7);turn('gm',0,2.8,1);turn('sp',1,3.5,1.4)}}),
漬:Q({b:'gr',p:['water','leaf'],
 f:()=>G('jr',pa('M178 110H298V236Q238 256 178 236Z','rgba(200,235,250,.6)','#5d6976',6)+el(238,110,60,13,'#dff1ff','#5d6976',5))+G('cb',[[214,176],[256,170],[236,212]].map(q=>pa(`M${q[0]-22} ${q[1]+14}Q${q[0]-30} ${q[1]-20} ${q[0]} ${q[1]-22}Q${q[0]+30} ${q[1]-20} ${q[0]+22} ${q[1]+14}Z`,'#a9d88a','#4f7f45',4)).join('')),
 c:[.1,'짭짤한 소금[물(氵)]에',1.7,'배추를 퐁당 넣고',3.2,'{꾸짖듯(責)} 꾹꾹 눌러요',5.2,'푹 {담가서} 절여요'],q:[['f',1.9,'잠수 시작!'],['f',3.3,'올라오지 마!']],e:'김치 담그는 날~',
 r:()=>{pop('jr',.2);grow(0,.4,1.1);sh.drop('cb',1.4);s('splash',1.9);mv('cb',[[0,0],[0,-10],[0,8],[0,-6],[0,0]],2,1);sf(1,2.8);hide('cb',3.2);turn('jr',1,3.2,1.8)}}),
糾:Q({b:'vi',p:['red','ink'],
 f:()=>G('nt',ln('M190 100Q300 120 220 170T300 230M300 90Q200 140 290 170T190 240M180 160Q240 90 310 160','#ee5a4c',8)),
 c:[.1,'서랍 속 [실(糸)]뭉치를 꺼내니',1.8,'이리저리 {얽혀서(丩)} 엉망!',3.4,'누가 그랬는지 따져 볼까요?',5.2,'잔뜩 {얽혔어요}'],q:[['f',2.1,'풀수록 더 꼬여…'],['f',3.7,'범인은… 나?!']],e:'그냥 새로 사자',x:4,
 r:()=>{grow(0,.2,1.2);pop('nt',1.4);sh.shake('nt',1.9,1.1,4);sf(4,1.8);turn('nt',1,3.2,1.6)}}),
墳:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('mo',pa('M170 262Q180 130 250 124Q320 130 330 262Z','#a9d06a','#4f7f45',6),'50% 100%')+G('st',bo(222,206,54,56,'#c4beb4','#6f6a62',10)),
 c:[.1,'[흙(土)]을 붓고 또 부어',1.7,'아주 {크게(賁)} 쌓아 올렸어요',3.3,'할아버지의 할아버지가',5.2,'편히 쉬는 {무덤}이에요'],q:[['f',2,'절 두 번 반!']],e:'간식 놓고 갈게요',
 r:()=>{grow(0,.2,1);pop('mo',.9);A('mo',[.3,.7,1].map(k=>({opacity:1,transform:`scale(${k})`})),.9,1);pop('st',1.9);mv('f',[[0,0,0],[0,8,-22],[0,0,0],[0,8,-22],[0,0,0]],2,1.2);hide('st',3.1);turn('mo',1,3.2,1.8)}}),
坪:Q({b:'gr',p:['brown','leaf'],o:'GLS',
 f:()=>G('ld',pa('M180 150H300L326 236H156Z','#a9d06a','#4f7f45',6)+ln('M240 150V236M168 194H314','#4f7f45',3))+G('rl',bo(168,116,144,20,'#ffd34d','#a87400',4)+[0,1,2,3,4,5,6].map(i=>ln(`M${182+i*19} 116v9`,'#a87400',3)).join('')),
 c:[.1,'집을 지을 [땅(土)]에 와서',1.7,'{평평한지(平)} 요리조리 보고',3.3,'자로 재면 얼마큼일까?',5.2,'“한 {평}, 두 {평}…”'],q:[['f',2.2,'딱 한 평이네']],e:'눕기엔 충분해!',
 r:()=>{grow(0,.2,1);pop('ld',.8);sf(1,1.7);fly('rl',[[-80,0],[0,0]],1.7,.7);s('tick',1.9);s('tick',2.3);hide('rl',3.1);turn('ld',1,3.1,1.5)}}),
紺:Q({b:'bl',p:['ink','violet'],
 f:()=>G('pt',pa('M176 170H306L292 250H190Z','#6b7688','#333',6)+el(241,170,65,14,'#2a3f8f','#1a2a5f',5))+G('cd',ci(241,100,22,'#ff8fae','#a84a70',5)+pa('M219 100L196 86V114ZM263 100L286 86V114Z','#ff8fae','#a84a70',4)),
 c:[.1,'하얀 [실(糸)]을 물들일 거예요',1.8,'사탕처럼 {단(甘)} 쪽빛 물에',3.4,'퐁당! 담갔다 꺼내니',5.2,'밤하늘 같은 {감색}이에요'],q:[['f',2.3,'먹는 거 아니었어?']],e:'혀가 파래졌다!',x:2,
 r:()=>{grow(0,.2,1.2);pop('pt',.8);pop('cd',1.6);mv('cd',[[0,0],[0,70]],2.4,.4,'ease-in');s('splash',2.7);hide('cd',2.75);turn('pt',1,3.3,1.6)}})
});

/* N1 Part 61 (慌娯羅峡俸厘峰醸弔乙) — 2026-12-22 */
Object.assign(window.KTAKE,{
慌:Q({b:'re',p:['red','leaf'],
 f:()=>G('ck',ci(240,130,48,'#fff','#d9302c',8)+ln('M240 130V98M240 130L264 140','#333',6)+ci(206,82,13,'#d9302c')+ci(274,82,13,'#d9302c')+word(240,214,'8:59','#d9302c',34)),
 c:[.1,'따르르릉! 늦잠을 잤어요',1.7,'[마음(忄)]이 {거칠게(荒)} 두근두근!',3.3,'양말은 어디? 가방은 어디?',5.2,'우왕좌왕 {어리둥절해요}'],q:[['f',.8,'으악, 지각이다!'],['f',2.6,'바지, 바지!!']],e:'어… 일요일이네?',x:4,
 r:()=>{pop('ck',.1);sh.shake('ck',.3,1.6,6);s('alert',.3);s('alert',1);sf(2,.7);mv('f',[[0,0],[-60,-14],[10,0],[-60,-14],[0,0]],1.4,1.6);grow(0,1.7,1);turn('ck',1,3.1,1.8)}}),
娯:Q({b:'pk',p:['pink','violet'],
 f:()=>G('gi',girl(130,262,1.2,'#ff9ac0'))+G('mc',ln('M250 250V160','#5d6976',8)+ci(250,146,17,'#333','#111',4)+ln('M226 254H274','#5d6976',8))+G('nt',H.note(210,100,40,'#ee5a4c')+H.note(290,90,46,'#6a45ad')),
 c:[.1,'노래방에 온 [여자(女)] 한 명',1.8,'{고개를 젖혀(呉)} 목청껏 “아아~”',3.5,'탬버린도 찰찰찰!',5.2,'마음껏 {즐겨요}'],q:[['@130,120',1.7,'소리 질러!','#c04a78'],['f',3.3,'다음은 내 차례!']],e:'개굴개굴~ 0점?!',x:2,
 r:()=>{pop('gi',.2);pop('mc',.5);pop('nt',1.7);mv('gi',[[0,0,0],[0,0,-12],[0,0,8],[0,0,-12],[0,0,0]],1.7,1.2);mv('nt',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1.8,1.1);hop('f',2);turn('gi',0,2.8,1);hide('nt',3.3);turn('mc',1,3.5,1.4)}}),
羅:Q({b:'wa',p:['ink','leaf'],
 f:()=>G('nt',[0,1,2,3,4].map(i=>ln(`M${110+i*45} 56V130`,'#2f78b8',5)).join('')+[0,1,2].map(i=>ln(`M104 ${60+i*34}H296`,'#2f78b8',5)).join(''))+G('fs',H.fish(140,180,.9)+H.fish(204,190,.9,'#ffd34d')+H.fish(268,180,.9,'#ff8fae')+H.fish(170,232,.9,'#a9d88a')+H.fish(238,236,.9,'#c3a2f5')),
 c:[.1,'촘촘한 [그물(罒)]을 던져',1.7,'{벼리(維)}째 쭈욱 잡아당겨',3.3,'물고기를 종류별로 죽~',5.2,'나란히 {벌여} 놓았어요'],q:[['f',2.2,'만선이다, 만선!']],e:'고양이만 안 오면…',x:4,
 r:()=>{fly('nt',[[120,-120],[40,-30],[0,0]],.2,.8);s('splash',.9);pop('fs',1.7);s('splash',1.8);sf(1,1.7);turn('nt',0,2.7,1.1);turn('fs',1,3.4,1.8)}}),
峡:Q({b:'gr',p:['leaf','red'],w:0,
 f:()=>G('m1',mtn(130,262,150,190),'50% 100%')+G('m2',mtn(290,262,130,170),'50% 100%'),
 c:[.1,'왼쪽도 [산(山)], 오른쪽도 [산(山)]!',1.8,'그 사이에 꽉 {끼여서(夹)}',3.4,'좁은 길을 옆걸음으로…',5.2,'깊은 {골짜기}예요'],q:[['f',1.8,'끄응, 배가 걸려!']],e:'다이어트 해야지',x:4,
 r:()=>{pop('m1',.2);pop('m2',.4);mv('f',[[0,0],[-60,-10],[-138,0],[-132,0],[-138,0],[-132,0],[0,0]],.8,2);sf(5,1.6);sh.shake('m2',1.8,.7,2);turn('m1',0,2.6,1.1);turn('m2',1,3.4,1.5)}}),
俸:Q({b:'ye',p:['ink','gold'],a:'CB',ao:'MUST',
 f:()=>G('gm',ppl(120,262,1.1,'#5a5f7a'))+G('ev',bo(200,120,100,64,'#fff6dd','#a87400',5)+ln('M200 120L250 158L300 120','#a87400',4)+word(250,176,'월급','#d9302c',19)),
 c:[.1,'한 달 내내 [사람(亻)]이',1.7,'정성껏 {받들어(奉)} 일했더니',3.3,'두툼한 봉투가 나왔어요!',5.2,'고마운 {녹봉}, 봉급이에요'],q:[['a',1.8,'수고 많았네!','#7a4f28'],['f',3.3,'치킨 두 마리!']],e:'통장을 스쳐 가네…',x:5,
 r:()=>{pop('gm',.2);mv('gm',[[0,0,0],[0,4,14],[0,0,0],[0,4,14],[0,0,0]],.7,1.2);fly('ev',[[-160,60],[-60,-10],[0,0]],1.7,.7);s('ding',2.4);turn('gm',0,2.7,1);turn('ev',1,3.4,1.6)}}),
厘:Q({b:'gr',p:['brown','ink'],
 m:()=>G('cf',pa('M70 262V80H230Q160 100 136 140Q110 190 108 262Z','#b88a5a','#6a4a2c',5)),
 f:()=>G('vl',H.house(176,250,.55)+H.house(232,250,.55)+H.house(204,206,.5)),
 c:[.1,'커다란 [언덕(厂)] 아래',1.7,'콩알만 한 {마을(里)}이 있어요',3.3,'멀리서 보면 점처럼 작죠',5.2,'아주 작은 단위, {리}예요'],q:[['f',2.2,'돋보기 어디 있지?']],e:'0.1보다 작대!',x:2,
 r:()=>{pop('cf',.2);pop('vl',1.3);A('vl',[1,.7,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.9,.8);turn('cf',0,2.7,1);turn('vl',1,3.4,1.6)}}),
峰:Q({b:'sky',p:['leaf','red'],w:0,
 f:()=>G('mt',mtn(220,262,240,200),'50% 100%')+G('fg',H.flag(226,66,.7,'#ee5a4c')),
 c:[.1,'뾰족뾰족 솟은 [산(山)]을',1.8,'서로 {끌어(夆)} 주며 올라가',3.4,'제일 꼭대기에 깃발 척!',5.2,'가장 높은 {봉우리}예요'],q:[['f',2.4,'야호! 정복이다!']],e:'내려갈 땐 어떡해…',x:2,
 r:()=>{pop('mt',.2);mv('f',[[0,0],[-30,-60],[-70,-120],[-104,-190],[-104,-190],[-50,-100],[0,0]],.7,2.6);[.9,1.3,1.7].forEach(t=>s('hop',t));pop('fg',2);sf(3,2.1);hide('fg',3);grow(0,2.8,1);turn('mt',1,3.4,1.6)}}),
醸:Q({b:'be',p:['violet','orange'],
 f:()=>G('jr',pa('M196 130H286Q326 180 300 250H182Q156 180 196 130Z','#8a5a3a','#4a2a1a',6)+bo(188,114,106,18,'#a8723e','#4a2a1a',6))+G('bb',ci(220,96,9,'#fff','#c98b4f',3)+ci(246,80,12,'#fff','#c98b4f',3)+ci(270,98,8,'#fff','#c98b4f',3)),
 c:[.1,'항아리 속 [술(酉)]이 익도록',1.8,'이불 덮고 토닥토닥 {도와(襄)}',3.4,'보글, 보글… 거품이 퐁퐁',5.2,'정성껏 {빚어요}'],q:[['f',2.2,'맛있어져라, 얍!']],e:'킁킁, 식초 됐네?',x:4,
 r:()=>{grow(0,.2,1.1);pop('jr',1);pop('bb',1.8);mv('bb',[[0,20],[0,-10],[0,14],[0,0]],1.9,1.2);s('splash',1.9);s('splash',2.4);sf(1,2);hide('bb',3.1);turn('jr',1,3.1,1.8)}}),
弔:Q({b:'gy',p:['violet','brown'],
 f:()=>G('bw',ln('M120 100Q200 40 280 100','#8a5a2c',12)+ln('M120 100H280','#666',3))+G('ps',ln('M200 70V262','#6a4a2c',11))+G('fw',flw(160,240,11,'#fff')+flw(240,240,11,'#fff')),
 c:[.1,'용감했던 장군이 떠났어요',1.8,'쓰던 [활(弓)]을 {막대(丨)}에 걸고',3.4,'조용히 고개를 숙여',5.2,'슬픔을 나누며 {조상해요}'],q:[['f',2.3,'편히 쉬세요']],e:'잊지 않을게요',x:5,
 r:()=>{pop('ps',.2);sh.drop('bw',1.2);pop('fw',1.9);sf(5,1.6);mv('f',[[0,0,0],[0,4,-16],[0,4,-16],[0,0,0]],2.2,1.2);turn('bw',0,2.7,1.2);hide('fw',3.3);turn('ps',1,3.9,.9)}}),
乙:Q({b:'wa',p:['ink'],
 f:()=>G('sw',pa('M120 210Q130 250 200 252Q280 252 296 200Q270 222 236 208Q220 160 192 130Q210 110 192 88Q168 70 146 92Q140 104 152 118Q176 124 172 150Q124 176 120 210Z','#fff','#5d6976',6)+ci(166,98,5,'#222')+pa('M146 92L120 100L148 112Z','#ff9a3c','#b3581a',3)),
 c:[.1,'호수 위의 새 한 마리',1.7,'목이 구불구불~',3.2,'[구부러진 새] 모양이죠',5.2,'둘째 천간, {새 을}이에요'],q:[['@200,72',1.7,'우아하죠?','#5d6976'],['f',3.2,'2처럼 생겼네']],e:'나는 1등 할래',
 r:()=>{fly('sw',[[-160,0],[-80,4],[0,0]],.1,1.3);s('splash',.6);wob('sw',1.7,4,1);turn('sw',0,3,1.6)}})
});

/* N1 Part 62 (汁尼遍衡薫瓦猟款閲偵) — 2026-12-22 */
Object.assign(window.KTAKE,{
汁:Q({b:'or',p:['water','orange'],
 f:()=>G('jg',pa('M196 180H290L280 254H206Z','rgba(210,238,255,.7)','#5d6976',6))+G('ju',pa('M202 206H284L278 250H208Z','#ffb347','#d07a1a',4))+G('or',ci(243,130,32,'#ff9a3c','#b3581a',5)+pa('M243 100q14 -20 26 -6q-10 12 -26 6z','#8ccb6c','#3f7f35',3))+G('dr',H.drop(230,172,.8,'#ffb347')+H.drop(254,180,.8,'#ffb347')),
 c:[.1,'오렌지를 꾹 짜면 [물(氵)]이 똑',1.8,'한 번, 두 번… {열(十)} 번!',3.4,'컵 가득 새콤달콤',5.2,'상큼한 {즙}이에요'],q:[['f',2.2,'아홉, 여어얼!']],e:'꿀꺽꿀꺽, 캬!',
 r:()=>{grow(0,.2,1);pop('jg',.3);pop('or',.6);A('or',[1,.8,1,.8,1,.8,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.2,1.6);pop('dr',1.3);mv('dr',[[0,0],[0,30],[0,0],[0,30]],1.4,1.2);s('splash',1.5);s('splash',2.2);pop('ju',1.9);sf(1,1.4);hide('dr',2.7);hide('or',3);hide('jg',3.3);turn('ju',1,3.2,1.3)}}),
尼:Q({b:'ye',p:['violet','ink'],
 m:()=>G('tm',H.temple(110,190,1),'50% 100%'),
 f:()=>G('nn',ppl(230,256,1.6,'#9aa3b5',{h:'#e8ebf2'})+[0,1,2,3,4,5].map(i=>ci(212+i*7,218+Math.sin(i/5*3.14)*12,4,'#8a5a2c')).join('')),
 c:[.1,'조용한 산속 절에서',1.7,'[몸(尸)]을 공손히 숙인 {사람(匕)}',3.3,'“나무아미타불…”',5.2,'절에 사는 {여승}이에요'],q:[['@230,96',1.8,'어서 오세요','#5d6976'],['f',3.4,'절밥 주시나요?']],e:'고기는 없대…',x:4,
 r:()=>{pop('tm',.1);pop('nn',.6);s('ding',.7);mv('nn',[[0,0,0],[0,4,-16],[0,4,-16],[0,0,0]],1.5,1.1);mv('f',[[0,0,0],[0,4,-16],[0,0,0]],2.6,.7);hide('tm',2.7);grow(0,2.6,1);turn('nn',1,3.4,1.5)}}),
遍:Q({b:'gr',p:['leaf','brown'],w:0,
 f:()=>G('rd',pa('M110 262Q200 210 130 160T200 90L230 90Q200 130 220 160T190 262Z','#e8d3a8','#a8823c',5))+G('ft',[[150,240],[176,216],[156,186],[176,156],[186,124],[212,100]].map(q=>el(q[0],q[1],7,10,'#7a4f28')).join(''))+G('sl',pa('M200 214H300V236H200Z','#c98b4f','#7a4f28',5)),
 c:[.1,'구불구불 이어진 [길(辶)]을',1.8,'{납작해지도록(扁)} 꾹꾹 밟고',3.4,'여기도 저기도 빠짐없이',5.2,'온 동네를 {두루} 다녀요'],q:[['f',2.4,'오늘 만 보 찍는다!']],e:'신발도 납작해졌어',x:4,
 r:()=>{pop('rd',.1);mv('f',[[-190,-10],[-140,-50],[-180,-90],[-120,-150],[-60,-80],[0,0]],.4,2.2);pop('ft',1);[.8,1.2,1.6,2].forEach(t=>s('hop',t));sh.drop('sl',1.9);hide('ft',2.6);turn('rd',0,3.9,1);turn('sl',1,2.8,1.5)}}),
衡:Q({b:'be',p:['brown','ink@336,90','red'],
 f:()=>G('ps',ln('M200 90V250M160 254H240','#7a4f28',11)+ci(200,84,9,'#ffd34d','#a87400',4))+G('bm',ln('M110 104H290','#c98b4f',10)+ln('M110 104L84 170M110 104L136 170M290 104L264 170M290 104L316 170','#8a5a2c',3)+pa('M78 170H142Q136 194 110 194Q84 194 78 170ZM258 170H322Q316 194 290 194Q264 194 258 170Z','#ffd34d','#a87400',4)+H.fish(110,162,.9)+bo(274,140,32,28,'#8d97a6','#3f4752',5)),
 c:[.1,'시장 [길(行)] 한복판에서',1.8,'{커다란(大)} 저울에 물고기를 턱!',3.5,'기우뚱… 딱 맞았다!',5.2,'균형 잡는 {저울대}예요'],q:[['f',2.2,'아저씨, 덤은요?']],e:'내 몸무게는 비밀',
 r:()=>{pop('ps',.2);pop('bm',.5);wob('bm',.9,12,1.5);s('tick',1.2);s('tick',1.8);s('ding',2.4);grow(0,2.6,1.1);turn('bm',1,3.2,1.2);turn('ps',2,4.1,.9)}}),
薫:Q({b:'gr',p:['leaf','brown','red'],
 f:()=>G('gs',H.sprout(150,90,1.2)+H.sprout(200,90,1.4)+H.sprout(250,90,1.2),'50% 100%')+G('rk',bo(130,150,140,18,'#c98b4f','#7a4f28',5)+bo(146,128,108,22,'#a9d88a','#4f7f45',5))+G('fr',H.flame(150,262,1)+H.flame(200,262,1.2)+H.flame(250,262,1))+G('sm',ln('M120 130q-20 -20 0 -44M282 130q20 -20 0 -44','#c4ccd6',8)),
 c:[.1,'향긋한 [풀(艹)]을 뜯어 와서',1.8,'[불(灬)]에 살살 그을리니',3.4,'향이 {무겁게(重)} 퍼져 나가요',5.2,'향기로운 {향풀}이에요'],q:[['f',2.2,'킁킁, 좋다~'],['f',3.6,'온 마을이 향수!']],e:'향수보다 싸네',x:4,
 r:()=>{pop('gs',.2);pop('rk',.7);pop('fr',1.5);wob('fr',1.8,4,1.2);pop('sm',1.9);mv('sm',[[0,6],[0,-10],[0,4],[0,0]],2,1);turn('gs',0,2.6,.9);hide('sm',3.2);turn('rk',1,3.2,1.4);turn('fr',2,4.3,.8)}}),
瓦:Q({b:'sky',p:['iron'],
 f:()=>G('rf',[0,1,2].map(r=>[0,1,2,3,4].map(i=>pa(`M${96+i*44-r*6} ${100+r*36}h44v26q-22 20 -44 0Z`,i%2^r%2?'#8d97a6':'#6b7688','#3f4752',4)).join('')).join('')),
 c:[.1,'지붕에 한 장, 또 한 장',1.7,'[맞물리게] 차곡차곡 이으면',3.3,'비가 와도 끄떡없어요',5.2,'지붕을 덮는 {기와}예요'],q:[['f',1.9,'마지막 한 장!'],['f',3.4,'격파는 안 돼요']],e:'이얍! …아야야',x:5,
 r:()=>{sh.drop('rf',.2);s('thud',.8);s('thud',1.3);sf(1,1.7);sh.puls('rf',2,.7,.05);turn('rf',0,3,1.6)}}),
猟:Q({b:'gr',p:['brown','orange'],o:'HELM',
 f:()=>G('dg',H.beast(120,250,1.2,'dog',1))+G('ln',ci(260,170,46,'#c98b4f','#7a4f28',5)+[0,45,90,135,180,225,270,315].map(a=>ci(260+46*Math.cos(a*.01745),170+46*Math.sin(a*.01745),14,'#c98b4f','#7a4f28',4)).join('')+ci(260,172,32,'#ffd98a','#b3701a',4)+ci(248,164,4,'#222')+ci(272,164,4,'#222')+pa('M254 176h12l-6 8z','#7a4f28')+ln('M250 190q10 6 20 0','#7a4f28',3)),
 c:[.1,'똑똑한 [개(犭)]를 앞세워',1.8,'{갈기(巤)}가 북슬북슬한 짐승을',3.4,'살금살금 뒤쫓아요',5.2,'숨죽여 {사냥해요}'],q:[['@260,104',2.1,'누가 누굴 잡아?','#a8501a'],['f',3.5,'작전상 후퇴!']],e:'내가 사냥당할 뻔',x:4,
 r:()=>{fly('dg',[[-160,0],[-80,-8],[0,0]],.2,.8);fly('ln',[[120,10],[50,0],[0,0]],1.2,.7);s('alert',1.9);sh.shake('ln',2.1,.6,4);sf(2,2);turn('dg',0,2.7,1.1);turn('ln',1,3.4,1.7)}}),
款:Q({b:'ye',p:['ink','brown','violet'],a:'CB',ao:'MUST',
 f:()=>G('pp',paper(96,70,104,180,'약속')+[0,1,2,3,4].map(i=>ln(`M${116} ${124+i*22}h${i%2?50:66}`,'#8d97a6',5)).join(''))+G('yw',el(262,150,30,38,'#8f1d1a','#5a1010',5)+el(262,172,16,12,'#ff8fae')),
 c:[.1,'점잖은 [선비(士)]가 종이를',1.8,'{보여(示)} 주며 읽어 나가요',3.4,'“제1조, 제2조…” [하암(欠)]~',5.2,'조목조목 적힌 {항목}이에요'],q:[['a',1.9,'다음은 제99조!','#7a4f28'],['f',3.4,'하아아암…']],e:'그냥 도장 찍을래',x:6,ax:2,
 r:()=>{pop('pp',.3);sh.puls('pp',1.4,.7,.05);pop('yw',2);sh.puls('yw',2.3,.8,.2);sf(6,2.2);grow(0,2.5,.6);turn('pp',1,3,1.1);turn('yw',2,3.9,1.1)}}),
閲:Q({b:'be',p:['wood','violet'],o:'GLS',
 f:()=>G('dr',H.gate(200,250,1.15))+G('bk',paper(168,130,64,90,'')+[0,1,2,3].map(i=>ln(`M180 ${152+i*15}h40`,'#8d97a6',4)).join(''))+G('mg',ci(210,170,22,'rgba(200,235,250,.6)','#5d6976',6)+ln('M226 186L246 208','#7a4f28',8)),
 c:[.1,'커다란 [문(門)] 앞에 앉아',1.8,'서류를 {바꿔(兑)} 가며 한 장씩',3.4,'위에서 아래로 꼼꼼하게',5.2,'하나하나 훑어 {보아요}'],q:[['f',2.2,'여기 오타 발견!']],e:'눈이 침침해…',x:4,
 r:()=>{pop('dr',.1);pop('bk',.8);fly('mg',[[60,30],[0,0]],1.2,.5);mv('mg',[[0,0],[-24,-20],[10,-16],[-20,10],[0,0]],1.7,1.2);s('tick',1.9);s('tick',2.4);turn('dr',0,2.7,1.4);hide('mg',3.2);turn('bk',1,3.7,1.3)}}),
偵:Q({b:'gy',p:['ink','violet'],o:'OHAT',
 f:()=>G('gm',ppl(110,262,1.1,'#5a5f7a',{x:'<path d="M-13 -74H13V-88H-13Z" fill="#7a5a3a"/><path d="M-22 -73H22" stroke="#7a5a3a" stroke-width="7" stroke-linecap="round"/>'}))+G('mg',ci(236,150,44,'rgba(200,235,250,.5)','#5d6976',9)+ln('M268 182L304 222','#7a4f28',14))+G('fp',[0,1,2].map(i=>ln(`M${222-i*6} ${168}Q${222-i*6} ${136-i*7} 236 ${136-i*7}T${250+i*6} 168`,'#8a5a2c',4)).join('')),
 c:[.1,'모자를 눌러쓴 [사람(亻)]이',1.8,'{곧은(貞)} 눈으로 요리조리',3.4,'앗, 발견! 이 자국은…',5.2,'몰래 살펴 {정탐해요}'],q:[['f',2.3,'범인은 이 안에 있다!']],e:'푸딩 먹은 거, 나야',x:4,
 r:()=>{pop('gm',.2);fly('mg',[[80,0],[0,0]],.9,.5);mv('mg',[[0,0],[-40,20],[10,-10],[0,0]],1.4,.8);pop('fp',2.1);s('alert',2.2);sf(1,2.2);hide('fp',3.2);turn('gm',0,2.7,1);turn('mg',1,3.4,1.6)}})
});

/* N1 Part 63 (喝敢胎酵憤豚遮扉硫赦) — 2026-12-22 */
Object.assign(window.KTAKE,{
喝:Q({b:'re',p:['red','orange'],a:'CR',ao:'ANG',
 f:()=>G('mo',el(126,146,36,46,'#8f1d1a','#5a1010',6)+el(126,172,20,14,'#ff8fae')+bo(106,102,40,12,'#fff','#ddd',3))+G('bm',boom(240,150,66,'#ffd34d')+word(240,160,'어찌!','#d9302c',30)),
 c:[.1,'[입(口)]을 있는 대로 벌리고',1.8,'“{어찌(曷)} 이럴 수가 있느냐!”',3.4,'온 마을이 쩌렁쩌렁',5.2,'무섭게 {꾸짖어요}'],q:[['f',1.9,'히익!'],['f',3.4,'귀청 떨어져요…']],e:'잘못했어요…',x:5,ax:1,
 r:()=>{pop('mo',.2);sh.puls('mo',.8,1.6,.15);pop('bm',1.6);s('thud',1.7);sh.shake('bm',1.8,.9,6);sf(5,1.8);turn('mo',0,2.7,.9);turn('bm',1,3.3,1.7)}}),
敢:Q({b:'or',p:['iron','skin','red'],o:'HELM',
 f:()=>G('er',H.ear(140,170,1.8))+G('mf',ln('M106 130Q140 60 176 130','#5d6976',9)+ci(140,166,28,'#7cc8ff','#2f78b8',6))+G('st',ln('M300 90L236 210','#a8723e',14)+boom(238,206,26,'#ffd34d')),
 c:[.1,'으스스한 소리에 [장인(工)]은',1.8,'{귀(耳)}를 틀어막고',3.2,'[두드리며(攵)] 앞으로 전진!',5.2,'무서워도 {감히} 나아가요'],q:[['f',1.9,'하나도 안 무섭다!'],['f',3.4,'에잇, 에잇!']],e:'다리는 떨리지만',x:5,
 r:()=>{pop('er',.2);sh.shake('er',.7,.6,4);sh.drop('mf',1.3);pop('st',1.7);mv('st',[[0,0,0],[20,-20,18],[0,0,0],[20,-20,18],[0,0,0]],1.9,1);s('thud',2.3);s('thud',2.8);grow(0,2.5,.6);hide('mf',2.9);turn('er',1,3,1);turn('st',2,3.9,1.1)}}),
胎:Q({b:'pk',p:['skin','pink'],
 f:()=>G('wm',el(246,160,66,76,'#ffd5de','#d6708e',6))+G('by',ci(240,136,26,'#f7d0aa','#c98b4f',4)+pa('M224 156Q200 200 244 212Q292 210 276 168Q262 156 248 162Z','#f7d0aa','#c98b4f',4)+ln('M228 138q4 4 8 0M244 138q4 4 8 0','#7a4f28',3)+ln('M276 190Q306 196 300 220','#d6708e',5)),
 c:[.1,'엄마 [몸(月)]속 아늑한 방에',1.8,'{받침(台)}에 얹은 듯 소중하게',3.4,'콩닥콩닥, 심장이 뛰어요',5.2,'아기를 품은 {태아}예요'],q:[['f',1.9,'쉿, 자고 있어'],['f',3.4,'앗, 발로 찼다!']],e:'얼른 만나자!',
 r:()=>{grow(0,.2,1.1);pop('wm',1);pop('by',1.4);sh.puls('by',1.9,1.1,.06);s('thud',2);s('thud',2.6);hide('wm',3.1);turn('by',1,3.2,1.5)}}),
酵:Q({b:'be',p:['violet','orange'],
 f:()=>G('jr',pa('M186 160H298V244Q242 262 186 244Z','rgba(210,238,255,.7)','#5d6976',6))+G('dg',pa('M194 214Q196 176 242 172Q290 176 290 214V240Q242 254 194 240Z','#ffe8b8','#b3701a',5)+ci(222,206,4,'#c98b4f')+ci(258,198,5,'#c98b4f')+ci(244,224,4,'#c98b4f'),'50% 100%'),
 c:[.1,'[술(酉)]처럼 병에 담아 두고',1.8,'{효도하듯(孝)} 정성껏 돌보면',3.4,'뽀글뽀글 부풀어 올라요!',5.2,'천천히 {삭혀요}'],q:[['f',2.1,'잘 자고 있니?'],['f',3.5,'넘친다, 넘쳐!']],e:'빵 냄새가 솔솔',
 r:()=>{grow(0,.2,1.1);pop('jr',.9);pop('dg',1.3);A('dg',[.7,.9,1.1,1.45].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.7,1.3);s('pop',2.1);s('pop',2.7);hide('jr',3.2);turn('dg',1,3.2,1.8)}}),
憤:Q({b:'re',p:['red','orange'],o:'ANG',
 f:()=>G('bl',ci(240,146,52,'#ee5a4c','#8f1d1a',6)+ln('M214 128l18 10M266 128l-18 10','#5a1010',6)+ln('M222 172q18 -14 36 0','#5a1010',5)+pa('M232 198h16l5 14h-26z','#ee5a4c','#8f1d1a',4)),
 c:[.1,'내 푸딩을 누가 먹었어?!',1.8,'[마음(忄)]이 {크게(賁)} 부풀어서',3.4,'빵! 하고 터질 것 같아요',5.2,'너무너무 {분해요}!'],q:[['f',.5,'내 푸딩이!!'],['f',3.1,'누구야! 나와!']],e:'어제 내가 먹었구나',x:4,
 r:()=>{grow(0,1.4,.9);pop('bl',.9);A('bl',[.6,.8,1,1.25].map(k=>({opacity:1,transform:`scale(${k})`})),1.2,1.4);sh.shake('bl',2.6,.5,5);s('alert',.6);s('thud',3.1);turn('bl',1,3.1,1.8)}}),
豚:Q({b:'gr',p:['skin','pink'],
 f:()=>G('pi',pig(246,240,1.5)),
 c:[.1,'오동통한 [고기(月)]로 유명한',1.7,'{돼지(豕)}가 뒤뚱뒤뚱 와요',3.3,'“저 채식주의자예요, 꿀!”',5.2,'분홍빛 {돼지}예요'],q:[['@246,130',1.9,'꿀꿀, 안녕!','#d6708e'],['f',3.4,'친구 하자!']],e:'오늘 점심은 상추쌈',
 r:()=>{grow(0,.2,1.1);fly('pi',[[130,0],[90,-10],[50,0],[20,-10],[0,0]],1,.9);s('hop',1.2);s('hop',1.6);wob('pi',2,5,.8);turn('pi',1,3.1,1.7)}}),
遮:Q({b:'gr',p:['brown','violet'],w:0,
 f:()=>G('rd',pa('M90 262L170 130H230L320 262Z','#e8d3a8','#a8823c',5))+G('pp',kid(160,230,.95,'#ee5a4c')+kid(202,236,1,'#7cc8ff')+kid(246,230,.95,'#ffd34d')),
 c:[.1,'곧게 뻗은 [길(辶)]인데',1.7,'{여럿(庶)}이 나란히 서서',3.3,'“여긴 못 지나가!”',5.2,'앞을 딱 {가려요}'],q:[['@202,130',1.9,'통행료 사탕 하나!','#6a45ad'],['f',3.4,'내 사탕은 안 돼!']],e:'옆으로 돌아가지 뭐',x:5,
 r:()=>{pop('rd',.1);pop('pp',1);sf(4,1.7);sh.shake('pp',2,.7,4);turn('pp',1,2.8,1.4);turn('rd',0,4,.9)}}),
扉:Q({b:'be',p:['wood','brown'],
 f:()=>G('fr',pa('M92 262V60H308V262H290V78H110V262Z','#8a5a2c','#5a3a1a',4))+G('dl',bo(112,80,87,180,'#c98b4f','#7a4f28',3)+ci(186,172,6,'#ffd34d','#a87400',3),'0% 50%')+G('dg',bo(201,80,87,180,'#c98b4f','#7a4f28',3)+ci(214,172,6,'#ffd34d','#a87400',3),'100% 50%'),
 c:[.1,'똑똑, 커다란 [문(戸)]이 있어요',1.8,'양쪽으로 {갈라지며(非)} 활짝!',3.4,'어서 들어오세요',5.2,'좌우로 열리는 {문짝}이에요'],q:[['f',.9,'열려라 참깨!'],['f',3.3,'자동문인가?']],e:'들깨는 안 되네',
 r:()=>{pop('fr',.1);pop('dl',.2);pop('dg',.2);['dl','dg'].forEach(n=>A(n,[1,.3,.3,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.7,1.2));s('wind',1.8);sf(2,1.9);hide('fr',2.9);hide('dl',3.1);turn('dg',1,3.4,1.6);grow(0,2.6,.9)}}),
硫:Q({b:'ye',p:['stone','gold'],o:'MUST',
 f:()=>G('rk',mtn(240,262,150,130)+pa('M214 150Q240 132 266 150L258 164H222Z','#5a4a3a'))+G('fl',pa('M224 158Q204 200 214 230Q222 244 230 226Q236 200 240 214Q246 250 262 236Q270 204 256 158Z','#ffd34d','#a87400',5))+G('sm',ln('M226 128q-14 -16 0 -30t0 -30M254 128q-14 -16 0 -30t0 -30','#e6cf6a',9)),
 c:[.1,'화산 [돌(石)] 틈에서',1.7,'노란 것이 {흘러(㐬)} 나와요',3.3,'킁킁… 달걀 썩는 냄새?!',5.2,'샛노란 {유황}이에요'],q:[['f',2.1,'누가 방귀 뀌었어?'],['f',3.6,'난 아니야!']],e:'온천이나 가자',x:4,
 r:()=>{grow(0,.2,1.1);pop('rk',.7);pop('fl',1.6);pop('sm',1.8);mv('sm',[[0,8],[0,-8],[0,6],[0,0]],1.9,1);sf(2,2.1);hide('sm',3);hide('rk',3.2);turn('fl',1,3.2,1.7)}}),
赦:Q({b:'pk',p:['red','brown'],a:'CR',
 f:()=>G('st',ln('M270 80L240 200','#8a5a2c',12))+G('ht',H.heart(150,160,2.4,'#ee5a4c')),
 c:[.1,'잘못해서 손바닥 맞을 차례',1.7,'[붉은(赤)] 얼굴로 훌쩍이니',3.3,'{회초리(攵)}를 툭 내려놓아요',5.2,'“이번만 {용서할게}”'],q:[['f',.7,'잘못했어요, 흑흑'],['a',2.3,'…그래, 알았다','#a8322a']],e:'다신 안 그럴게요!',x:3,
 r:()=>{sf(5,.5);pop('st',.2);mv('st',[[0,0,0],[10,-14,16],[0,0,0]],.7,.7);mv('st',[[0,0,0],[20,10,40],[20,50,84]],1.9,.6,'ease-in');s('thud',2.5);pop('ht',1.9);sh.puls('ht',2.1,.6,.15);turn('ht',0,2.8,1.1);turn('st',1,3.6,1.4)}})
});

/* N1 Part 64 (挫窃泡又慨紡恨肪扶戯) — 2026-12-22 */
Object.assign(window.KTAKE,{
挫:Q({b:'gy',p:['skin','brown'],
 f:()=>G('gm',ppl(240,240,1.4,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('fl',H.flag(300,250,1.1,'#ffd34d')+word(326,216,'결승','#a87400',15)),
 c:[.1,'결승선이 바로 저긴데…',1.8,'[손(扌)]을 짚고 {주저앉아(坐)}',3.4,'힘이 쭈욱 빠졌어요',5.2,'의지가 {꺾여} 버렸어요'],q:[['@240,96',1.7,'더는 못 뛰어…','#2f78b8'],['f',3.4,'힘내! 세 걸음만!']],e:'업혀, 같이 가자',
 r:()=>{pop('fl',.1);fly('gm',[[-160,10],[-80,-4],[0,0]],.2,.9);mv('gm',[[0,0,0],[0,22,8],[0,20,4]],1.4,.5);s('thud',1.8);s('sad',2);grow(0,2.1,1);hide('fl',3);turn('gm',1,3.1,1.6)}}),
窃:Q({b:'ni',p:['violet','iron'],w:0,
 m:()=>G('wl',bo(90,60,220,200,'#a8894a','#6a4a2c',6)+[0,1,2,3].map(i=>ln(`M94 ${100+i*40}H306`,'#6a4a2c',2)).join('')),
 f:()=>G('hl',el(200,170,52,56,'#1c2030','#6a4a2c',6))+G('sw',ln('M120 210L190 150','#8a5a2c',12)+pa('M184 144L250 96L262 112L200 166Z','#dfe6ee','#5d6976',4))+G('bx',bo(178,196,46,28,'#ffd34d','#a87400',5)),
 c:[.1,'깜깜한 밤, 벽에 [구멍(穴)]을',1.8,'톱으로 {끊고(切)} 살금살금',3.4,'보물 상자를 슬쩍!',5.2,'남몰래 {훔쳐요}'],q:[['f',2.2,'쉿, 조용히…'],['f',3.5,'앗, 경보기!!']],e:'내 저금통이었네',x:2,
 r:()=>{pop('wl',.1);pop('sw',.4);mv('sw',[[0,0],[20,-14],[0,0],[20,-14],[0,0],[20,-14],[0,0]],.6,1.1);s('tick',.8);s('tick',1.2);pop('hl',1.5);pop('bx',1.8);hide('wl',2.7);hide('bx',2.9);turn('hl',0,2.8,1.1);turn('sw',1,3.6,1.3)}}),
泡:Q({b:'wa',p:['water','violet'],
 f:()=>G('bu',ci(240,170,44,'rgba(200,225,255,.6)','#6fb6e8',5)+pa('M216 150Q224 134 242 134Q226 142 222 158Z','#fff'))+G('bv',[[190,90,16],[284,96,22],[300,190,14],[196,226,12]].map(q=>ci(q[0],q[1],q[2],'rgba(230,210,255,.6)','#a78bdc',4)).join('')),
 c:[.1,'비누 녹인 [물(氵)]에 후~',1.7,'공기를 동그랗게 {감싸면(包)}',3.3,'둥실둥실, 무지갯빛!',5.2,'톡 터지는 {거품}이에요'],q:[['f',1.3,'후우우~'],['f',3.1,'잡았… 터졌다!']],e:'입에 비누 맛…',x:4,
 r:()=>{grow(0,.2,1);sf(1,1);pop('bu',1.2);A('bu',[.3,.7,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.2,.7);pop('bv',1.9);mv('bv',[[0,10],[0,-14],[0,4],[0,-6]],2,1.2);s('pop',3);hide('bv',3.1);turn('bu',1,3.2,1.5)}}),
又:Q({b:'or',p:['skin'],
 f:()=>G('hd',H.hand(200,170,2.4,0),'50% 100%')+G('ck',ci(290,110,26,'#d9a35c','#8a5a2c',5)+[[282,102],[298,106],[288,120]].map(q=>ci(q[0],q[1],4,'#5a3a1a')).join('')),
 c:[.1,'과자 상자 앞에 [오른손]이 쑥!',1.8,'하나 먹고, 손이 또 쑥!',3.4,'분명 마지막이라 했는데…',5.2,'{또} 나왔어요!'],q:[['f',.9,'딱 하나만!'],['f',2.4,'진짜 마지막!']],e:'어라, 빈 상자네',x:4,
 r:()=>{pop('ck',.2);fly('hd',[[-120,60],[0,0]],.5,.5);hide('ck',1.2);s('pop',1.2);mv('hd',[[0,0],[-100,50],[0,0],[-100,50],[0,0]],1.3,1.6);s('hop',1.8);s('hop',2.5);turn('hd',0,3.1,1.5)}}),
慨:Q({b:'gy',p:['red','violet'],
 f:()=>G('ph',bo(180,84,120,100,'#fff','#8a5a2c',5)+bo(192,96,96,68,'#cfe6ff','#8a5a2c',2)+kid(222,158,.55,'#ee5a4c')+kid(256,158,.55,'#ffd34d'))+G('tr',H.drop(214,206,1)+H.drop(262,216,1.1)),
 c:[.1,'오래된 사진을 꺼내 보니',1.8,'{이미(既)} 다 지나간 일인데',3.4,'[마음(忄)]이 울컥 북받쳐요',5.2,'그리워서 {슬퍼해요}'],q:[['f',1.9,'그때 참 좋았지…'],['f',3.5,'훌쩍…']],e:'다들 잘 지내지?',x:5,
 r:()=>{pop('ph',.2);sf(5,1.7);pop('tr',1.7);mv('tr',[[0,-10],[0,26],[0,-10],[0,26]],1.8,1.3);s('sad',1.9);hide('tr',3.1);grow(0,2.9,.9);turn('ph',1,3.5,1.6)}}),
紡:Q({b:'vi',p:['red','violet'],a:'C2',
 f:()=>G('wh',ci(240,170,54,'none','#8a5a2c',9)+[0,45,90,135].map(a=>`<path d="M240 118V222" stroke="#c98b4f" stroke-width="5" transform="rotate(${a} 240 170)"/>`).join('')+ci(240,170,9,'#ffd34d','#a87400',4))+G('st',ln('M240 170L200 256M240 170L280 256','#7a4f28',9))+G('fl',cloud2(200,80,.6)+cloud2(286,84,.55)),
 c:[.1,'폭신한 솜에서 [실(糸)]을 뽑아',1.8,'{사방(方)}에서 모아 빙글빙글',3.4,'물레가 드르륵드르륵~',5.2,'부지런히 {길쌈해요}'],q:[['a',1.9,'노래 부르며 돌돌~','#c04a78'],['f',3.4,'눈도 돌돌~']],e:'양말 한 짝 완성!',
 r:()=>{grow(0,.2,1.2);pop('st',.6);pop('wh',.7);pop('fl',1.1);sh.spin('wh',1.1,2,540);s('wind',1.3);s('wind',2.1);mv('fl',[[0,0],[0,14],[0,0]],1.7,.9);hide('fl',2.8);hide('st',3.1);turn('wh',1,3.2,1.5)}}),
恨:Q({b:'ni',p:['red','violet'],
 f:()=>G('lk',H.heart(240,160,3,'#8b6bc9')+bo(216,150,48,40,'#8d97a6','#3f4752',6)+ln('M226 150V136Q240 118 254 136V150','#3f4752',7)+ci(240,170,6,'#222')),
 c:[.1,'섭섭했던 그날 이후로',1.7,'[마음(忄)]이 그 자리에 {멈춰(艮)}',3.3,'꽁꽁 잠겨서 풀리지 않아요',5.2,'가슴에 맺힌 {한}이에요'],q:[['f',1.9,'아직도 생각나…'],['f',3.4,'내 생일을 까먹다니']],e:'케이크 주면 풀게',x:4,
 r:()=>{pop('lk',.3);sh.shake('lk',1.2,.7,4);s('thud',1.3);sf(4,1.6);grow(0,1.7,1);turn('lk',1,3.1,1.6)}}),
肪:Q({b:'or',p:['skin','gold'],
 f:()=>G('bd',ppl(240,252,1.45,'#ffd34d'))+G('ft',[[196,190],[284,190],[200,226],[280,226]].map(q=>ci(q[0],q[1],20,'#fff0b8','#d9a520',4)).join('')),
 c:[.1,'겨우내 먹고 자고, 또 먹고',1.8,'[몸(月)] {사방(方)}에 붙었어요',3.4,'꼬집꼬집, 말랑말랑',5.2,'포근한 {기름}, 지방이에요'],q:[['@240,96',1.8,'이게 언제 이렇게?','#a87400'],['f',3.4,'겨울 준비 완료!']],e:'내일부터 운동!',
 r:()=>{pop('bd',.2);pop('ft',1.6);s('pop',1.7);sh.puls('ft',1.9,1,.15);grow(0,2.4,.9);hide('ft',3.1);turn('bd',1,3.2,1.6)}}),
扶:Q({b:'gr',p:['skin','ink'],a:'CW',
 f:()=>G('gm',ppl(236,256,1.4,'#7cc8ff'))+G('hd',ln('M212 214Q180 200 156 224','#f7d0aa',15)+ci(154,226,11,'#f7d0aa','#c98b4f',3)),
 c:[.1,'에구구, 넘어진 할아버지께',1.8,'젊은 {사내(夫)}가 달려와서',3.4,'[손(扌)]을 쑥 내밀었어요',5.2,'다정하게 {도와요}'],q:[['a',.7,'에구구, 허리야','#5d6976'],['@236,92',2,'제 손 잡으세요!','#2f78b8']],e:'짐은 내가 들게!',
 r:()=>{sa(5,.3);fly('gm',[[150,0],[70,-10],[0,0]],1,.8);pop('hd',2);sa(3,2.5);s('ding',2.5);hop('a',2.6);turn('hd',0,3,1);turn('gm',1,3.7,1.3)}}),
戯:Q({b:'ye',p:['violet','red'],a:'C3',ao:'HELM',
 f:()=>G('bx',bo(110,140,90,84,'#c3a2f5','#6a45ad',6)+pa('M110 140L92 112M200 140L218 112','none','#6a45ad',6)+word(155,192,'텅~','#6a45ad',24))+G('sp',swd(262,210,1.5,30)),
 c:[.1,'속이 텅 [빈(虚)] 상자를 쓰고',1.8,'장난감 {창(戈)}을 휘둘러요',3.4,'“받아라!” “으악, 졌다!”',5.2,'깔깔대며 {놀아요}'],q:[['a',1.8,'나는 왕이다!','#a87400'],['f',3.4,'나는 용이다, 크앙!']],e:'저녁 먹으러 오래',x:2,
 r:()=>{pop('bx',.2);pop('sp',1);mv('sp',[[0,0,0],[-20,-10,-40],[10,0,20],[-20,-10,-40],[0,0,0]],1.6,1.2);s('wind',1.8);s('wind',2.3);hop('a',1.9);turn('bx',0,2.8,1.6);turn('sp',1,3.8,1.2)}})
});

/* N1 Part 65 (忌濁奔斗迅肖鉢朽殻享) — 2026-12-22 */
Object.assign(window.KTAKE,{
忌:Q({b:'vi',p:['ink','red'],
 f:()=>G('ct',pa('M236 150Q262 150 258 112','none','#333',9)+ln('M176 150V172M192 152V174M220 152V174M234 150V172','#333',9)+el(204,138,42,22,'#3a3a46','#222',4)+pa('M142 122L146 92L160 104H172L186 92L190 122Q186 142 166 142Q146 142 142 122Z','#3a3a46','#222',4)+ci(157,118,5,'#ffd34d')+ci(175,118,5,'#ffd34d')+pa('M163 127h6l-3 4z','#ff8fae'))+G('ht',H.heart(200,214,1.9)+pa('M196 200l10 12l-12 6l10 14','none','#8f1d1a',5)),
 c:[.1,'까만 그림자가 휙! 지나가니',1.8,'[몸(己)]도 움찔, {마음(心)}도 철렁',3.4,'괜히 피하고 싶어요',5.2,'께름칙해서 {꺼려요}'],q:[['f',1.8,'저, 저리 가!'],['f',3.4,'소금 뿌려야 하나…']],e:'귀여운 고양이였네',x:2,
 r:()=>{fly('ct',[[-200,0],[-90,-10],[0,0]],.1,.9);sf(5,1);pop('ht',1.5);sh.shake('ht',1.9,.8,5);s('alert',1.6);turn('ct',0,2.8,1.2);turn('ht',1,3.7,1.2)}}),
濁:Q({b:'be',p:['water','brown'],
 f:()=>G('gl',pa('M184 110H300L288 246H196Z','rgba(190,170,130,.75)','#5d6976',6))+G('wm',ln('M206 160q14 -16 28 0t28 0','#ff8fae',10)+ln('M216 206q14 -16 28 0t28 0','#a9d88a',10)+ci(262,158,3,'#222')+ci(272,204,3,'#222')),
 c:[.1,'맑고 투명하던 [물(氵)]에',1.7,'{벌레(蜀)}가 꿈틀꿈틀!',3.3,'흙탕물이 뿌옇게 일어나서',5.2,'잔뜩 {흐려졌어요}'],q:[['f',2.1,'으악, 마실 뻔했어!']],e:'생수 사 올게…',x:4,
 r:()=>{grow(0,.2,1);pop('gl',.8);pop('wm',1.6);mv('wm',[[0,0,0],[10,-6,6],[-10,6,-6],[8,0,4],[0,0,0]],1.7,1.4);s('splash',1.8);sf(2,1.9);hide('wm',3.2);turn('gl',1,3.2,1.8)}}),
奔:Q({b:'gr',p:['red','leaf'],w:0,
 f:()=>G('gm',ppl(200,190,1.15,'#ee5a4c',{x:'<path d="M-10 0L-26 22M10 0L22 20" stroke="#5a3a1a" stroke-width="9" stroke-linecap="round"/>'}))+G('gs',[110,150,190,230,270].map(x=>H.sprout(x,262,1)).join(''),'50% 100%'),
 c:[.1,'[크게(大)] 성큼성큼 뛰어서',1.7,'{풀(卉)}밭을 가로질러 다다다!',3.3,'바람보다 빠르게~',5.2,'힘껏 {달려요}'],q:[['@200,84',1.8,'비켜, 비켜!','#a8322a'],['f',3.4,'화장실 급한가 봐']],e:'휴… 세이프!',
 r:()=>{pop('gs',.1);fly('gm',[[-200,10],[-130,-20],[-70,10],[-30,-18],[0,0]],.3,1.3);[.5,.8,1.1,1.4].forEach(t=>s('hop',t));mv('gm',[[0,0,0],[0,-16,6],[0,0,0],[0,-16,6],[0,0,0]],1.7,.9);wob('gs',1.2,5,1.4);turn('gm',0,2.8,1);turn('gs',1,3.5,1.6)}}),
斗:Q({b:'be',p:['wood'],
 f:()=>G('dp',ln('M210 170L310 80','#8a5a2c',13)+pa('M96 150H220Q218 226 158 230Q98 226 96 150Z','#c98b4f','#7a4f28',6)+el(158,150,62,14,'#fff6dd','#7a4f28',5))+G('rc',[[118,122],[136,112],[156,106],[178,112],[198,122],[128,132],[148,124],[168,122],[188,132]].map(q=>el(q[0],q[1],6,9,'#fff','#c98b4f',3)).join('')),
 c:[.1,'[자루 달린 국자]를 들고',1.7,'쌀독에서 푸욱~ 떠요',3.3,'수북하게 담으면 딱 한 번!',5.2,'곡식을 재는 {말}이에요'],q:[['f',1.9,'넘치게 주세요!'],['f',3.4,'히힝 말 아니고요']],e:'밥은 많이 먹을래',
 r:()=>{pop('dp',.2);mv('dp',[[0,0,0],[-10,20,-14],[0,0,0]],1,.8);sh.drop('rc',1.6);s('pop',1.9);hide('rc',2.8);turn('dp',0,3,1.6)}}),
迅:Q({b:'sky',p:['leaf','violet'],w:0,
 f:()=>G('rd',pa('M70 262Q180 236 330 262Z','#e8d3a8','#a8823c',5))+G('bd',H.bird(236,130,1.7,'#a78bdc'))+G('wd',wind(110)),
 c:[.1,'저 멀리 뻗은 [길(辶)] 위를',1.8,'새가 {날아가듯(卂)} 쌔앵!',3.4,'앗, 벌써 지나갔어?',5.2,'눈 깜짝할 새, {빨라요}'],q:[['f',2.1,'방금 뭐였지?']],e:'나도 번개처럼… 헉헉',x:4,
 r:()=>{pop('rd',.1);fly('bd',[[-240,40],[-60,0],[200,-60]],.5,.6);s('wind',.6);fly('bd',[[-240,-20],[0,0]],1.6,.5);pop('wd',1.6);s('wind',1.7);sf(2,1.9);hide('wd',2.9);turn('bd',1,2.8,1.2);turn('rd',0,3.9,1)}}),
肖:Q({b:'pk',p:['leaf','skin'],a:'CB',ao:'MUST',
 f:()=>G('mr',el(200,180,62,76,'#dff1ff','#a87400',8)+pa('M160 150Q180 120 206 118Q176 136 170 166Z','#fff'))+G('kd',ppl(200,240,1.05,'#7cc8ff',{m:'M-7 -51Q0 -45 7 -51',x:'<path d="M-9 -53Q-4 -58 0 -53Q4 -58 9 -53" stroke="#3a2a20" stroke-width="4" fill="none"/>'})),
 c:[.1,'[작은(⺌)] 아이가 거울을 보니',1.8,'{몸(月)}이며 콧수염까지',3.4,'어쩜, 아빠랑 똑같네!',5.2,'쏙 빼 {닮았어요}'],q:[['a',1.9,'역시 내 아들!','#7a4f28'],['f',3.4,'붕어빵이네!']],e:'나는 올챙이였는데',x:4,
 r:()=>{pop('mr',.2);pop('kd',.9);sh.puls('kd',1.8,.7,.08);sa(3,1.9);s('ding',2);grow(0,2.6,.8);hide('mr',3);turn('kd',1,3.3,1.5)}}),
鉢:Q({b:'be',p:['iron','brown'],
 f:()=>G('bw',pa('M174 160H312Q308 232 243 238Q178 232 174 160Z','#a8723e','#5a3a1a',6)+el(243,160,69,15,'#7a4f28','#5a3a1a',5)+bo(218,234,50,14,'#a8723e','#5a3a1a',4))+G('rc',pa('M190 158Q214 112 243 112Q276 112 298 158Z','#fff','#8a5a2c',4)+ci(243,122,9,'#ee5a4c','#8f1d1a',3)),
 c:[.1,'단단한 [쇠(金)]로 만든',1.8,'스님의 {근본(本)} 살림살이예요',3.5,'밥도 국도 여기 하나면 끝!',5.2,'둥근 그릇, {바리때}예요'],q:[['f',2.1,'설거지도 하나!']],e:'한 그릇 더요!',
 r:()=>{grow(0,.2,1.3);pop('bw',1);sh.drop('rc',1.5);sf(1,2);hop('f',2.4);hide('rc',3.1);turn('bw',1,3.2,1.7)}}),
朽:Q({b:'gy',p:['wood','brown'],
 f:()=>G('lg',ln('M250 262Q236 200 262 160Q280 120 236 96','#8a7a5a',30)+ln('M250 262Q236 200 262 160Q280 120 236 96','#6a5a3a',6),'50% 100%')+G('ms',[[214,196],[286,170],[268,104]].map(q=>pa(`M${q[0]-18} ${q[1]}Q${q[0]} ${q[1]-28} ${q[0]+18} ${q[1]}Z`,'#ee5a4c','#8f1d1a',4)+bo(q[0]-5,q[1],10,15,'#fff6dd','#8a5a2c',3)).join('')),
 c:[.1,'꼿꼿하던 [나무(木)]도',1.7,'세월이 흘러 {굽고(丂)}',3.3,'버섯이 송송, 속은 텅텅',5.2,'푸석푸석 {썩었어요}'],q:[['f',2.1,'살짝만 만져 볼까?'],['f',3.5,'헉, 부러졌다!']],e:'버섯은 신났네',x:2,
 r:()=>{grow(0,.2,1);pop('lg',.7);A('lg',[0,-4,3,-6].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.2,1.1);pop('ms',1.9);s('pop',2.1);sf(1,2.2);hide('ms',3);turn('lg',1,3.1,1.5)}}),
殻:Q({b:'or',p:['ink','skin','red'],
 f:()=>G('eg',pa('M92 190Q96 120 138 118Q180 120 184 190L170 180L156 194L140 180L124 194L108 180Z','#fff6e8','#c98b4f',5))+G('ck',ci(138,214,34,'#ffd34d','#a87400',5)+ci(128,208,4,'#222')+ci(148,208,4,'#222')+pa('M132 216h12l-6 9z','#ff9a3c','#b3581a',2))+G('hm',ln('M300 100L220 160','#a8723e',14)+boom(210,160,22,'#ffd34d')),
 c:[.1,'[선비(士)]가 궁금해서',1.7,'단단한 {덮개(冖)}를 톡톡',3.2,'[몽둥이(殳)]로 깡! 깼더니',5.2,'떨어진 건 {껍질}이에요'],q:[['f',1.9,'뭐가 들었을까?'],['@138,110',3.1,'삐약!','#a87400']],e:'달걀은 노크해 주세요',x:2,
 r:()=>{pop('eg',.2);pop('hm',.9);mv('hm',[[0,0,0],[20,-20,16],[0,0,0],[20,-20,16],[0,0,0]],1.1,1.2);s('tick',1.6);s('thud',2.2);pop('ck',2.3);mv('eg',[[0,0],[0,-26]],2.2,.3);grow(0,2.6,.7);hide('ck',3.3);turn('eg',1,3.1,1.1);turn('hm',2,4,1.1)}}),
享:Q({b:'ye',p:['ink','red','gold'],
 f:()=>G('rf',pa('M100 84L200 40L300 84Z','#6b7688','#333',5))+G('fd',H.bowl(200,136,1)+pa('M170 126Q200 86 230 126Z','#fff','#8a5a2c',3))+G('kd',ppl(200,262,1,'#ffd34d')),
 c:[.1,'기와지붕 [머리(亠)] 아래 앉아',1.8,'[아들(子)]이 {입(口)}으로 냠냠',3.4,'따뜻한 밥에 웃음이 가득',5.2,'큰 복을 {누려요}'],q:[['@200,176',1.9,'잘 먹겠습니다!','#a87400'],['f',3.4,'행복이 별거냐~']],e:'설거지는 네가 해!',
 r:()=>{pop('rf',.1);pop('kd',.6);sh.drop('fd',1.1);mv('kd',[[0,0],[0,-8],[0,0],[0,-8],[0,0]],1.8,.9);turn('rf',0,2.6,.7);turn('fd',1,3.1,.9);turn('kd',2,3.8,1.2)}})
});

/* N1 Part 66 (藩沙媒鶏禅嘱胴迭挿嵐) — 2026-12-22 */
Object.assign(window.KTAKE,{
藩:Q({b:'gr',p:['leaf','violet'],
 m:()=>G('cs',H.house(200,190,1.1)),
 f:()=>G('gs',[110,150,190,230,270].map(x=>H.sprout(x,262,1.1)).join(''),'50% 100%')+G('fn',[0,1,2,3,4,5].map(i=>pa(`M${100+i*36} 260V206L${112+i*36} 190L${124+i*36} 206V260Z`,'#c98b4f','#7a4f28',4)).join('')+ln('M94 226H312','#7a4f28',7)),
 c:[.1,'영주님 성 둘레에 [풀(艹)]을 심고',1.8,'빙 둘러 {울타리(潘)}를 쳤어요',3.4,'여기부터는 내 땅!',5.2,'영지를 지키는 {울타리}예요'],q:[['f',2.2,'암호를 대라!']],e:'암호… 까먹었다',x:4,
 r:()=>{pop('cs',.1);pop('gs',.6);sh.drop('fn',1.4);s('thud',1.9);sf(4,2);hide('cs',2.7);turn('gs',0,2.6,.9);turn('fn',1,3.3,1.8)}}),
沙:Q({b:'wa',p:['water','gold'],
 f:()=>G('sd',pa('M160 262Q170 200 236 196Q306 200 320 262Z','#ffe08a','#c79a2a',5)+[[200,234],[230,220],[262,236],[290,250],[216,252],[246,250]].map(q=>ci(q[0],q[1],3,'#c79a2a')).join(''))+G('cs',pa('M196 214V150H212V162H226V150H246V162H260V150H276V214Z','#ffd34d','#a87400',5)+pa('M226 214V190Q236 176 246 190V214Z','#a87400')+H.flag(236,150,.6,'#ee5a4c')),
 c:[.1,'파도치는 [물(氵)]가에서',1.8,'{작디작은(少)} 알갱이를 모아',3.4,'멋진 성을 쌓았어요',5.2,'반짝반짝 {모래}예요'],q:[['f',2.2,'내 집 장만 성공!']],e:'앗, 파도가… 안 돼!',x:2,
 r:()=>{grow(0,.2,1);pop('sd',.8);pop('cs',1.6);sf(3,1.9);hide('cs',3);s('splash',3.1);turn('sd',1,3.2,1.6)}}),
媒:Q({b:'pk',p:['pink','violet'],a:'C2',
 f:()=>G('gl',girl(120,250,1.15,'#ff9ac0'))+G('by',ppl(262,250,1.2,'#7cc8ff'))+G('th',ln('M146 200Q200 150 238 204','#ee5a4c',5)+H.heart(196,156,1)),
 c:[.1,'수줍은 [여자(女)]와',1.7,'멀리 사는 {아무개(某)}를',3.3,'붉은 실로 살짝 이어 줬더니',5.2,'짝짝! {중매} 성공이에요'],q:[['a',1.8,'둘이 딱이야!','#c04a78'],['f',3.4,'나도 소개해 줘!']],e:'파리 말고 개구리로…',x:4,
 r:()=>{pop('gl',.2);fly('by',[[130,0],[60,-8],[0,0]],1.1,.7);pop('th',1.9);s('ding',2);sh.puls('th',2.1,.7,.1);hide('th',2.9);turn('gl',0,2.7,1);turn('by',1,3.4,1.6)}}),
鶏:Q({b:'gr',p:['violet','red'],
 f:()=>G('hn',pa('M150 210Q140 150 186 150Q200 104 236 110Q262 118 256 150Q262 220 206 228Q160 230 150 210Z','#fff','#8a5a2c',5)+pa('M212 110q-4 -20 10 -14q6 -14 14 0q14 -4 10 14z','#ee5a4c','#8f1d1a',4)+pa('M258 134L282 142L256 150Z','#ff9a3c','#b3581a',3)+ci(238,132,5,'#222')+pa('M246 154q10 6 4 18q-10 -4 -4 -18z','#ee5a4c','#8f1d1a',3)+pa('M168 180Q196 168 214 190Q194 210 170 200Z','#f0e4d0','#8a5a2c',4)+ln('M190 230V256M216 228V256','#ff9a3c',6)),
 c:[.1,'날개도 있는 {새(鳥)}인데',1.8,'[어찌(奚)] 하늘을 못 날까요?',3.4,'파닥파닥… 쿵!',5.2,'그래도 멋진 {닭}이에요'],q:[['@220,86',1.8,'꼬끼오~ 날 거야!','#a8322a'],['f',3.4,'점프는 잘하네']],e:'치킨 얘기는 비밀로',x:4,
 r:()=>{pop('hn',.2);mv('hn',[[0,0,0],[0,-40,-8],[0,-30,8],[0,0,0]],1.2,1.2);s('wind',1.3);s('thud',2.3);sf(2,2.2);grow(0,2.6,1);turn('hn',1,3.4,1.7)}}),
禅:Q({b:'be',p:['violet','ink'],
 m:()=>G('al',bo(96,170,76,20,'#a8723e','#6a4a2c',5)+bo(108,190,12,66,'#a8723e','#6a4a2c',4)+bo(148,190,12,66,'#a8723e','#6a4a2c',4)+ln('M134 170V130','#8a5a2c',5)+ci(134,126,5,'#ff7a3c')),
 f:()=>G('mk',ppl(246,240,1.4,'#e0a24a',{h:'#f7d0aa',x:'<path d="M-34 4Q0 -14 34 4Q0 16 -34 4Z" fill="#c9852c" stroke="#8a5a2c" stroke-width="4"/>'}))+G('sm',ln('M134 118q-12 -14 0 -28t0 -26','#c4ccd6',7)),
 c:[.1,'향을 피운 [제단(礻)] 앞에',1.8,'{홀로(単)} 가만히 앉아서',3.4,'아무 생각도 하지 않아요',5.2,'고요한 마음, {선}이에요'],q:[['f',1.9,'점심 뭐 먹지…'],['f',3.5,'앗, 생각해 버렸다']],e:'쿨쿨… 도 닦는 중',x:6,
 r:()=>{pop('al',.2);pop('sm',.6);mv('sm',[[0,6],[0,-8],[0,4],[0,-6]],.8,1.8);pop('mk',1.1);sf(6,2);hide('sm',2.7);turn('al',0,2.7,1.1);turn('mk',1,3.5,1.5)}}),
嘱:Q({b:'or',p:['red','violet'],a:'CW',
 f:()=>G('mo',el(118,140,30,34,'#8f1d1a','#5a1010',6)+el(118,158,17,11,'#ff8fae'))+G('nt',paper(196,90,100,120,'부탁')+[0,1,2].map(i=>ln(`M214 ${144+i*20}h64`,'#8d97a6',5)).join('')+bo(228,78,36,18,'#ffd34d','#a87400',4)),
 c:[.1,'할머니가 [입(口)]으로 당부하고',1.8,'쪽지까지 {붙여(属)} 놓았어요',3.4,'화분에 물 주기, 꼭이야!',5.2,'이렇게 {부탁해요}'],q:[['a',1.9,'잊지 말거라~','#5d6976'],['f',3.4,'걱정 마세요!']],e:'앗… 선인장이었네',x:4,
 r:()=>{pop('mo',.2);sh.puls('mo',.6,1.6,.15);sh.drop('nt',1.2);s('tick',1.9);turn('mo',0,2.7,1);turn('nt',1,3.4,1.7)}}),
胴:Q({b:'or',p:['skin','iron'],
 f:()=>G('ar',pa('M186 90H222Q240 112 258 90H294V236H186Z','#8d97a6','#3f4752',6)+ln('M190 140H290M190 186H290','#3f4752',4)+ci(240,116,8,'#ffd34d','#a87400',3)),
 c:[.1,'목 아래, 다리 위의 [몸(月)]',1.8,'위아래 굵기가 {같아서(同)}',3.4,'통나무처럼 일자예요',5.2,'든든한 {몸통}이에요'],q:[['f',2.2,'갑옷이 딱 맞아!']],e:'허리는 어디 갔지?',x:4,
 r:()=>{grow(0,.2,1.1);sh.drop('ar',1.2);s('thud',1.8);sh.shake('ar',2.1,.5,3);turn('ar',1,3.1,1.4)}}),
迭:Q({b:'gr',p:['brown','red'],a:'C3',w:0,
 f:()=>G('rd',pa('M90 262Q200 210 320 262Z','#e8d3a8','#a8823c',5))+G('ch',bo(196,150,60,14,'#c98b4f','#7a4f28',5)+ln('M204 164V230M248 164V230M200 150V96H252V150','#7a4f28',8)+bo(200,96,52,28,'#c98b4f','#7a4f28',5)),
 c:[.1,'먼 [길(辶)] 가다 의자를 발견!',1.8,'잠깐 일어난 사이 {잃고(失)}',3.4,'앉았다 섰다, 또 앉았다',5.2,'번갈아 {갈마들어요}'],q:[['a',1.9,'이제 내 차례!','#a87400'],['f',3.4,'내 자리였는데!']],e:'의자 하나 더 사자',x:5,
 r:()=>{pop('rd',.1);pop('ch',.4);mv('f',[[0,0],[-60,-60],[-100,-104],[-100,-104],[-40,-40],[0,0]],.8,1.3);s('hop',.9);mv('a',[[0,0],[90,-60],[190,-104],[190,-104],[60,-40],[0,0]],2,1.2);s('hop',2.1);turn('ch',1,3.1,1.1);turn('rd',0,3.9,1)}}),
挿:Q({b:'gr',p:['skin','iron'],
 f:()=>G('sv',ln('M242 60V170','#8a5a2c',13)+ln('M222 60H262','#8a5a2c',13)+pa('M210 160H274V204Q264 236 242 244Q220 236 210 204Z','#8d97a6','#3f4752',6))+G('sl',pa('M180 262Q196 228 242 226Q290 228 306 262Z','#a87a4a','#6a4a2c',5)),
 c:[.1,'[손(扌)]에 침을 퉤퉤 뱉고',1.7,'{가래(臿)}를 번쩍 들어 올려',3.3,'땅에 푹! 박았어요',5.2,'깊숙이 {꽂아요}'],q:[['f',2.2,'보물아, 나와라!']],e:'지렁이만 나왔네',x:4,
 r:()=>{grow(0,.2,1);pop('sl',.4);pop('sv',.8);mv('sv',[[0,-16],[0,-40],[0,14]],1.4,.8,'ease-in');s('thud',2.1);sh.shake('sl',2.1,.4,4);sf(3,2.2);hide('sl',3.1);turn('sv',1,3.2,1.4)}}),
嵐:Q({b:'gy',p:['leaf','ink'],
 f:()=>G('mt',mtn(200,160,190,120),'50% 100%')+G('wd',wind(170)+wind(214))+G('lf',[[120,196],[180,226],[250,186],[300,236]].map(q=>pa(`M${q[0]} ${q[1]}q12 -14 26 -4q-10 14 -26 4z`,'#8ccb6c','#3f7f35',3)).join('')),
 c:[.1,'잠잠하던 [산(山)] 꼭대기에서',1.8,'거센 {바람(風)}이 휘이잉!',3.4,'나뭇잎도 우산도 휙휙~',5.2,'무서운 {폭풍}이에요'],q:[['f',2,'날아간다아~!']],e:'머리카락 없어 다행',x:4,
 r:()=>{pop('mt',.2);pop('wd',1.4);s('wind',1.4);s('wind',2.2);pop('lf',1.6);mv('lf',[[-60,0,0],[60,-20,90],[-40,10,0],[80,-10,90]],1.7,1.3);sf(2,1.8);mv('f',[[0,0,0],[20,-30,-24],[10,-14,16],[0,0,0]],2,1);turn('mt',0,2.6,.9);hide('lf',3);turn('wd',1,3.3,1.7)}})
});

/* N1 Part 67 (椎陪剖譜悠淑帆暁傑奴) — 2026-12-22 */
Object.assign(window.KTAKE,{
椎:Q({b:'be',p:['wood','wool'],
 f:()=>G('sp',ln('M240 86V252','#c9b48a',10)+[0,1,2,3,4,5].map(i=>pa(`M224 ${96+i*26}L202 ${90+i*26}L206 ${106+i*26}ZM256 ${96+i*26}L278 ${90+i*26}L274 ${106+i*26}Z`,'#fff6e8','#a88a5a',4)+bo(220,90+i*26,40,20,'#fff6e8','#a88a5a',7)).join('')),
 c:[.1,'통통 [나무(木)] 방망이로',1.8,'{새(隹)} 꼬리 같은 마디를 톡톡',3.4,'하나, 둘… 줄줄이 이어진 등뼈',5.2,'두드리는 {몽치}예요'],q:[['f',2.1,'허리 펴고 앉기!']],e:'나 등뼈 있었나?',x:4,
 r:()=>{grow(0,.2,1.1);pop('sp',1);A('sp',[0,-4,4,-3,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.8,1.1);s('tick',1.9);s('tick',2.2);s('tick',2.5);turn('sp',1,3.2,1.8)}}),
陪:Q({b:'gr',p:['brown','violet'],a:'CW',w:0,
 f:()=>G('hl',pa('M70 262Q90 150 150 150Q190 160 200 262Z','#a9d06a','#4f7f45',5))+G('gp',ppl(270,256,1.2,'#8a7ab0',{h:'#e8ebf2',x:'<path d="M26 -34V6" stroke="#7a4f28" stroke-width="7" stroke-linecap="round"/>'})),
 c:[.1,'가파른 [언덕(阝)]을 내려올 땐',1.8,'할아버지 옆에 꼭 붙어 {부(咅)}축',3.4,'천천히, 한 걸음씩',5.2,'곁에서 정성껏 {모셔요}'],q:[['@270,120',1.9,'고맙구나, 아가','#6a45ad'],['f',3.4,'천천히 가세요!']],e:'용돈은 괜찮… 감사합니다',x:4,
 r:()=>{pop('hl',.1);fly('gp',[[-110,-90],[-60,-40],[0,0]],.4,1.2);mv('f',[[0,0],[-12,-4],[0,0],[-12,-4],[0,0]],1.8,.9);s('hop',1.9);turn('hl',0,2.8,1);turn('gp',1,3.5,1.5)}}),
剖:Q({b:'gr',p:['leaf','iron'],
 f:()=>G('wl',pa('M200 170H98Q100 222 149 224Q198 222 200 170Z','#4fae5a','#2f7a45',5)+pa('M106 172H192Q188 210 149 212Q110 210 106 172Z','#ff6b5e')+[[130,186],[150,196],[170,186]].map(q=>el(q[0],q[1],3,5,'#222')).join(''))+G('wm',ci(149,170,52,'#4fae5a','#2f7a45',5)+ln('M112 142q16 26 0 56M149 120q14 48 0 100M186 142q-16 26 0 56','#2f7a45',6))+G('kn',knf(266,150,1.6,-10)),
 c:[.1,'속이 궁금한 [통(咅)]수박을 놓고',1.8,'{칼(刂)}로 단번에 쫘악!',3.4,'새빨갛게 잘 익었어요',5.2,'반으로 {쪼개어} 봐요'],q:[['f',.8,'통통, 좋은 소리!'],['f',3,'와, 달겠다!']],e:'씨 멀리 뱉기 하자!',
 r:()=>{pop('wm',.2);sh.shake('wm',.8,.4,3);pop('kn',1);mv('kn',[[0,-30,0],[-90,20,-20],[0,0,0]],1.6,.7);s('wind',1.7);hide('wm',2);pop('wl',2);s('thud',2);sf(2,2.1);turn('wl',0,2.8,1.4);turn('kn',1,3.8,1)}}),
譜:Q({b:'vi',p:['ink','violet'],
 f:()=>G('sh',paper(182,80,130,140,'')+[0,1,2,3,4].map(i=>ln(`M194 ${116+i*16}H300`,'#8d97a6',3)).join(''))+G('nt',H.note(214,158,34,'#6a45ad')+H.note(246,142,34,'#ee5a4c')+H.note(278,166,34,'#2f78b8')),
 c:[.1,'입으로 전하던 노랫[말(言)]을',1.8,'{널리(普)} 부르라고 차례차례',3.4,'또박또박 적어 두었어요',5.2,'악보와 {족보}예요'],q:[['f',2,'도레미파~ 삑!'],['f',3.6,'음 이탈이다…']],e:'개굴 교향곡 1번',x:4,
 r:()=>{grow(0,.2,1.2);pop('sh',1);pop('nt',1.6);mv('nt',[[0,0],[0,-8],[0,0],[0,-8],[0,0]],1.8,1.1);['ding','tick','ding'].forEach((q,i)=>s(q,1.8+i*.35));sf(2,1.9);hide('nt',3);turn('sh',1,3.2,1.9)}}),
悠:Q({b:'wa',p:['leaf','red'],w:0,
 f:()=>G('rv',pa('M60 130Q130 110 200 130T340 130V170Q270 190 200 170T60 170Z','#a9d8f5','#2f78b8',5))+G('bt',pa('M150 132H244L228 156H166Z','#c98b4f','#7a4f28',5)+ppl(196,134,.55,'#ee5a4c'))+G('ht',H.heart(200,226,1.7)),
 c:[.1,'강물이 [흐르듯(攸)] 졸졸졸',1.8,'{마음(心)}도 둥둥 떠내려가요',3.4,'급할 것 하나 없지요',5.2,'멀리멀리, {느긋하고 멀어요}'],q:[['f',2.1,'서두르지 말자구'],['f',3.6,'흐아암~']],e:'앗, 약속 시간이…!',x:6,
 r:()=>{pop('rv',.1);fly('bt',[[-140,0],[-70,-4],[0,0]],.2,1.6);s('splash',.5);pop('ht',1.6);sh.puls('ht',1.9,.8,.12);sf(6,2);hide('bt',2.6);turn('rv',0,2.7,1.3);turn('ht',1,3.7,1.2)}}),
淑:Q({b:'pk',p:['water','violet'],
 f:()=>G('un',ppl(222,256,1.5,'#8fd0c0',{h:'#5a4a3a'}))+G('fw',flw(284,206,13,'#ffb0d0')+ln('M284 220V248','#4f9f45',5)),
 c:[.1,'맑은 [물(氵)]처럼 고요한',1.8,'우리 {작은아버지(叔)}는요',3.4,'목소리도 나긋나긋, 얌전해요',5.2,'마음씨가 {맑아요}'],q:[['@222,88',1.9,'꽃이 참 곱구나','#2f8f7a'],['f',3.4,'화내는 걸 못 봤어']],e:'삼촌, 용돈~ 헤헤',
 r:()=>{grow(0,.2,1);pop('un',.9);pop('fw',1.6);mv('un',[[0,0,0],[0,2,8],[0,0,0]],1.9,.9);s('ding',1.9);hide('fw',3);turn('un',1,3.1,1.7)}}),
帆:Q({b:'wa',p:['wool','brown'],w:0,
 f:()=>G('sl',ln('M200 60V210','#7a4f28',9)+pa('M206 70Q300 120 280 196H206Z','#fff','#5d6976',5)+pa('M194 80Q130 130 140 196H194Z','#ffe3ec','#a84a70',5),'50% 100%')+G('hu',pa('M110 210H296L268 252H140Z','#c98b4f','#7a4f28',6)),
 c:[.1,'커다란 [천(巾)]을 활짝 펴고',1.8,'{무릇(凡)} 바람이란 바람은 다!',3.4,'빵빵하게 받으며 출발~',5.2,'배를 미는 {돛}이에요'],q:[['f',2,'선장님, 출항이요!'],['f',3.5,'후우~ 후우~']],e:'우욱, 뱃멀미…',x:5,
 r:()=>{pop('hu',.2);pop('sl',.6);A('sl',[.7,1.1,.95,1.08,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.4,1.2);s('wind',1.5);s('splash',2);mv('hu',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.5,1.2);turn('sl',0,2.8,1.1);turn('hu',1,3.6,1.3)}}),
暁:Q({b:'or',p:['red','gold'],
 f:()=>G('sn',H.sun(122,170,30))+G('hl',mtn(246,262,150,120))+G('ck',word(264,110,'꼬끼오!','#d9302c',24)),
 c:[.1,'아직 졸린 하늘에 [해(日)]가',1.7,'{높이(尭)}높이 떠오를 준비!',3.3,'세상이 발그레 물들어요',5.2,'하루의 시작, {새벽}이에요'],q:[['f',.8,'5분만 더…'],['f',2.4,'으악, 눈부셔!']],e:'오늘은 지각 안 해!',
 r:()=>{sf(6,.1);pop('hl',.1);fly('sn',[[0,110],[0,60],[0,0]],.4,1.4);pop('ck',1.8);s('alert',1.8);sf(2,2.3);hide('ck',2.9);turn('sn',0,2.7,1);turn('hl',1,3.4,1.6)}}),
傑:Q({b:'ye',p:['ink','wood'],
 f:()=>G('st',ln('M150 180H290M176 180V262M264 180V262','#a8723e',13))+G('gm',ppl(220,172,1.05,'#ee5a4c',{x:'<path d="M18 -34L38 -66M-18 -34L-38 -66" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'}))+G('sr',H.star(140,80,16)+H.star(300,80,16)+H.star(220,40,14)),
 c:[.1,'높다란 {홰(桀)} 위에',1.8,'우뚝 올라선 [사람(亻)]!',3.4,'누구보다 눈에 띄어요',5.2,'단연 {뛰어나요}'],q:[['f',1.9,'와, 영웅이다!'],['f',3.4,'사인해 주세요!']],e:'나도 올라가… 쿵!',x:5,
 r:()=>{pop('st',.2);fly('gm',[[0,-140],[0,10],[0,0]],1,.6);s('thud',1.5);pop('sr',1.8);s('ding',1.9);sf(2,1.9);hide('sr',2.9);turn('gm',0,2.7,1);turn('st',1,3.5,1.6)}}),
奴:Q({b:'be',p:['pink','skin'],
 f:()=>G('gl',girl(126,256,1.25,'#c9b28a'))+G('hd',H.hand(262,160,1.7,-90))+G('br',ln('M170 250L196 170','#8a5a2c',9)+pa('M154 262L170 236L186 244L184 262Z','#ffd98a','#a87400',4)),
 c:[.1,'빗자루를 든 [여자(女)]에게',1.8,'{손(又)}으로 이리저리 부려요',3.4,'“여기 쓸어! 저기도 닦아!”',5.2,'일만 하던 {종}이에요'],q:[['@126,110',1.9,'힘들어요…','#c04a78'],['f',3.4,'자기 일은 스스로!']],e:'같이 쉬자, 차 한잔',
 r:()=>{pop('gl',.2);pop('br',.4);pop('hd',1.5);mv('hd',[[0,0],[-14,0],[0,0],[-14,0],[0,0]],1.7,.9);mv('br',[[0,0],[16,0],[0,0],[16,0],[0,0]],.8,1.6);s('wind',1);hide('br',2.7);turn('gl',0,2.7,1.1);turn('hd',1,3.6,1.1)}})
});

/* N1 Part 68 (誰錠拳遷拙侍峠篤渇俺) — 2026-12-22 */
Object.assign(window.KTAKE,{
誰:Q({b:'gr',p:['ink','orange'],
 f:()=>G('dr',H.door(120,256,1.5,'#c98b4f'))+G('bd',H.bird(246,150,1.6,'#ff9a5a')+word(300,100,'?','#d9302c',40)),
 c:[.1,'똑똑! 문밖에서 [말(言)]소리가',1.8,'{새(隹)}처럼 재잘재잘~',3.4,'거기 있는 게 대체…',5.2,'{누구}세요?'],q:[['f',.9,'누구세요?'],['@246,86',2.2,'짹짹! 저예요!','#b3581a']],e:'저가 누군데…',x:4,
 r:()=>{pop('dr',.2);s('thud',.4);s('thud',.7);fly('bd',[[120,-60],[0,0]],1.3,.6);wob('bd',2,6,.8);turn('dr',0,2.7,1.2);turn('bd',1,3.5,1.6)}}),
錠:Q({b:'gy',p:['iron','violet'],
 f:()=>G('lk',ln('M210 160V124Q242 74 274 124V160','#5d6976',12)+bo(190,154,104,80,'#ffd34d','#a87400',10)+ci(242,184,10,'#5a3a1a')+pa('M237 186h10l5 24h-20z','#5a3a1a')),
 c:[.1,'튼튼한 [쇠(金)]로 만들어서',1.8,'문에 딱 {고정(定)}하면',3.4,'철컥! 아무도 못 열어요',5.2,'자물쇠도 되는 {덩이}예요'],q:[['f',2.2,'간식 창고 잠금!']],e:'열쇠를 안에 뒀네…',x:5,
 r:()=>{grow(0,.2,1.2);sh.drop('lk',1.2);s('tick',2);sh.puls('lk',2,.6,.06);sf(3,2.1);turn('lk',1,3,1.8)}}),
拳:Q({b:'re',p:['red','skin'],o:'BAND',
 f:()=>G('fs',pa('M130 236V150Q130 116 156 118Q160 96 186 104Q200 88 218 104Q240 94 250 116Q276 118 272 150V190Q270 236 220 240Z','#f7d0aa','#c98b4f',6)+ln('M160 120V158M190 108V154M220 108V154M250 120V158','#c98b4f',5)+pa('M130 170Q180 156 214 178Q210 198 176 192L136 196Z','#f7d0aa','#c98b4f',5))+G('bm',boom(300,96,30,'#ffd34d')),
 c:[.1,'다섯 손가락을 [둥글게 말아(龹)]',1.8,'{손(手)}을 꽉! 쥐었더니',3.4,'돌멩이처럼 단단해요',5.2,'불끈, {주먹}이에요'],q:[['f',2.1,'얍! 개굴 펀치!']],e:'가위바위보였어? 졌다',x:2,
 r:()=>{pop('fs',.2);A('fs',[1.15,1,1.1,1].map(k=>({opacity:1,transform:`scale(${k})`})),1,.8);mv('fs',[[0,0],[30,-20],[0,0]],1.9,.5);pop('bm',2);s('thud',2.1);hide('bm',2.8);grow(0,2.7,1);turn('fs',1,3.4,1.5)}}),
遷:Q({b:'gr',p:['brown','violet'],w:0,
 f:()=>G('rd',pa('M60 262Q200 226 340 262Z','#e8d3a8','#a8823c',5))+G('tk',bo(130,120,110,90,'#fff','#5d6976',6)+pa('M240 150H284L304 182V210H240Z','#7cc8ff','#2f78b8',6)+bo(252,160,26,20,'#dff1ff','#2f78b8',3)+ci(160,216,17,'#333','#111',4)+ci(270,216,17,'#333','#111',4)+word(185,172,'이사','#6a45ad',28)),
 c:[.1,'짐을 한가득 싣고',1.7,'[길(辶)] 따라 부릉부릉~',3.3,'신선처럼 훌쩍, {새집으로(䙴)}',5.2,'사는 곳을 {옮겨요}'],q:[['f',1.8,'짜장면 먹는 날!'],['f',3.4,'새 연못 최고!']],e:'앗, 나를 두고 갔네',x:4,
 r:()=>{pop('rd',.1);fly('tk',[[-240,0],[-80,-4],[0,0]],.3,1.3);s('wind',.5);mv('tk',[[0,0],[0,-5],[0,0],[0,-5],[0,0]],1.7,.9);turn('tk',1,2.8,1.4);turn('rd',0,4,.9)}}),
拙:Q({b:'ye',p:['skin','orange'],o:'APRON',
 f:()=>G('dl',ci(242,126,34,'#ffe3c8','#b3701a',5)+pa('M212 158H272L286 232H198Z','#ff9a5a','#b3581a',5)+ci(230,120,7,'#222')+ci(258,130,4,'#222')+ln('M228 146q14 -8 26 4','#8f1d1a',4)+ln('M208 104l-14 -20M224 94l-4 -24M262 96l16 -20','#5a3f28',5)+ln('M286 190l24 -12M284 206l26 6M200 200l-20 10','#d9302c',4)),
 c:[.1,'[손(扌)]으로 인형을 만들었는데',1.8,'솜이 막 {삐져나와요(出)}',3.4,'눈은 짝짝이, 입은 삐뚤',5.2,'솜씨가 {서툴러요}, 졸해요'],q:[['f',2.1,'이게… 곰이야'],['f',3.7,'웃지 마!']],e:'그래도 내 보물 1호',
 r:()=>{grow(0,.2,1);pop('dl',.9);wob('dl',1.8,6,.9);s('sad',1.9);sf(4,1.8);turn('dl',1,3.2,1.5)}}),
侍:Q({b:'vi',p:['ink','red'],a:'CW',
 m:()=>G('tm',H.temple(240,200,1)),
 f:()=>G('gm',ppl(130,256,1.25,'#5a7ab0'))+G('te',bo(168,214,40,10,'#a8723e','#6a4a2c',4)+pa('M178 214V198H200V214Z','#dff1ff','#5d6976',4)),
 c:[.1,'고즈넉한 {절(寺)}에서',1.8,'[사람(亻)] 하나가 공손히',3.4,'“따뜻한 차 올립니다”',5.2,'어른을 곁에서 {모셔요}'],q:[['@130,110',1.9,'드시지요','#2f78b8'],['a',3.4,'오냐, 향이 좋구나','#5d6976']],e:'나는 사탕이 좋은데',
 r:()=>{pop('tm',.1);pop('gm',.6);pop('te',1);mv('gm',[[0,0,0],[0,4,14],[0,0,0]],1.7,.9);hide('te',2.7);turn('gm',0,2.7,1);turn('tm',1,3.4,1.6)}}),
峠:Q({b:'gr',p:['leaf','red','ink'],w:0,
 f:()=>G('mt',pa('M60 262Q130 250 190 120Q200 104 212 120Q270 250 340 262Z','#8fbf7a','#4f7f45',6),'50% 100%')+G('up',H.arrow(110,210,164,120,'#ee5a4c'))+G('dn',H.arrow(238,120,292,210,'#4a90d9')),
 c:[.1,'굽이굽이 [산(山)]길이에요',1.6,'헉헉, {위로(上)} 올라갔다가',3.1,'이제 신나게 [아래로(下)]!',5.2,'넘어가는 {고개}예요'],q:[['f',1.6,'아직 멀었어…?'],['f',3.3,'야호, 내리막!']],e:'집에 갈 때 또 넘네',x:5,
 r:()=>{pop('mt',.2);fly('up',[[-40,50],[0,0]],.7,.6);mv('f',[[0,0],[-60,-40],[-138,-150],[-200,-40],[-260,0]],.7,1.4);pop('dn',1.9);s('hop',1);s('hop',1.4);mv('f',[[-260,0],[-138,-160],[0,0]],2.3,.8);turn('mt',0,2.8,.9);turn('up',1,3.5,.8);turn('dn',2,4.2,.8)}}),
篤:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('bb',H.bamboo(130,120,80)+H.bamboo(200,120,84)+H.bamboo(260,120,80))+G('hs',horse(196,262,1.2)),
 c:[.1,'[대나무(竹)] 채찍을 맞아도',1.8,'{말(馬)}은 묵묵히 걸어요',3.4,'주인을 끝까지 믿으니까요',5.2,'정이 {도타워요}'],q:[['@196,136',1.9,'히힝, 괜찮아','#7a4f28'],['f',3.4,'채찍 말고 당근!']],e:'이제 내가 업어 줄게',x:4,
 r:()=>{pop('bb',.2);wob('bb',.6,5,1);pop('hs',.9);mv('hs',[[0,0],[-6,-6],[0,0],[-6,-6],[0,0]],1.6,1.1);s('hop',1.7);s('hop',2.2);turn('bb',0,2.6,1);turn('hs',1,3.4,1.7)}}),
渇:Q({b:'or',p:['water','orange'],
 f:()=>G('sn',H.sun(290,70,30))+G('bt',pa('M216 120H260V140Q282 152 282 174V240H194V174Q194 152 216 140Z','rgba(210,238,255,.6)','#5d6976',6)+bo(218,102,40,18,'#ee5a4c','#8f1d1a',4))+G('cr',ln('M150 252l24 -8l16 12l26 -10M250 256l22 -10l20 8','#a8723c',5)),
 c:[.1,'시원한 [물(氵)] 한 모금만…',1.8,'{어찌(曷)} 한 방울도 없단 말이냐!',3.4,'탈탈 털어도 빈 병이에요',5.2,'목이 바싹 {말라요}'],q:[['f',1.8,'무, 물 좀…'],['f',3.4,'개구리 말라 죽네']],e:'비다! 비가 온다!',x:3,
 r:()=>{pop('sn',.2);pop('bt',.7);pop('cr',.5);mv('bt',[[0,0,0],[0,-10,150],[0,-4,160],[0,-10,150],[0,0,0]],1.6,1.3);sf(5,1.7);grow(0,2.6,.8);hide('sn',3);hide('cr',3);turn('bt',1,3.2,1.6)}}),
俺:Q({b:'bl',p:['ink','violet'],
 f:()=>G('gm',ppl(210,256,1.6,'#3a3a46',{x:'<path d="M-24 -62Q-10 -72 0 -60Q10 -72 24 -62V-54Q14 -46 4 -56H-4Q-14 -46 -24 -54Z" fill="#111"/><path d="M0 -36V-6" stroke="#ffd34d" stroke-width="3"/><path d="M18 -26Q6 -14 -2 -28" stroke="#f7d0aa" stroke-width="10" fill="none" stroke-linecap="round"/>'})),
 c:[.1,'선글라스를 낀 [사람(亻)]이',1.8,'{문득(奄)} 엄지로 자기를 가리켜',3.4,'“바로 이 몸이시다!”',5.2,'거칠게 말하는 {나}예요'],q:[['@210,76',1.9,'나야, 나!','#333'],['f',3.4,'그러니까 누구…?']],e:'나도 해 볼래, 나다!',x:4,
 r:()=>{pop('gm',.3);mv('gm',[[0,0,0],[0,0,-8],[0,0,0]],1,.6);sh.puls('gm',1.8,.5,.08);s('ding',1.9);grow(0,2.5,.9);turn('gm',1,3.2,1.6)}})
});

/* N1 Part 69 (叔雌堪叙酢吟逓痕袖甚) — 2026-12-22 */
Object.assign(window.KTAKE,{
叔:Q({b:'gr',p:['leaf','skin'],
 f:()=>G('bn',[[120,170],[150,186],[176,166],[136,206],[168,212]].map(q=>el(q[0],q[1],14,11,'#a9d88a','#4f7f45',4)).join(''))+G('un',ppl(262,250,1.25,'#8fd0c0',{h:'#5a4a3a',m:'M-7 -50Q0 -44 7 -50'})),
 c:[.1,'와르르, [콩(尗)]이 쏟아졌네!',1.8,'{손(又)}으로 하나하나 주워 주는',3.4,'아빠의 자상한 남동생',5.2,'작은아버지, {아재비}예요'],q:[['f',.6,'앗, 엎질렀다!'],['@262,110',2.2,'삼촌이 도와줄게','#2f8f7a']],e:'삼촌, 하나 먹었죠?',
 r:()=>{sh.drop('bn',.2);s('pop',.7);s('pop',.9);fly('un',[[130,0],[0,0]],1,.6);mv('un',[[0,0,0],[-14,6,-16],[0,0,0],[-14,6,-16],[0,0,0]],1.7,1.1);turn('bn',0,2.7,1.3);turn('un',1,3.7,1.1)}}),
雌:Q({b:'or',p:['ink','pink'],
 f:()=>G('ns',pa('M176 210H318Q306 256 247 258Q188 256 176 210Z','#c98b4f','#7a4f28',5)+ln('M184 224L306 236M196 244L312 220','#7a4f28',3))+G('eg',el(218,206,14,18,'#fff','#c98b4f',4)+el(248,204,14,18,'#fff','#c98b4f',4)+el(278,206,14,18,'#fff','#c98b4f',4))+G('bd',H.bird(250,160,1.7,'#ff9ac0')),
 c:[.1,'“[이(此)] 알은 내가 지킬 거야”',1.8,'{새(隹)} 한 마리가 폭 품어요',3.4,'따뜻하게, 따뜻하게…',5.2,'알을 낳는 {암컷}이에요'],q:[['@250,96',2,'건드리지 마요!','#c04a78'],['f',3.4,'구경만 할게요']],e:'삐약! 태어났다!',x:2,
 r:()=>{pop('ns',.2);pop('eg',.6);fly('bd',[[80,-100],[0,0]],1.2,.6);sh.puls('bd',1.9,.8,.05);grow(0,1.9,1);hide('eg',3);hide('ns',3.2);turn('bd',1,3.1,1.6)}}),
堪:Q({b:'gr',p:['brown','iron'],o:'BAND',
 f:()=>G('rk',pa('M178 210Q166 130 214 106Q262 88 298 126Q320 180 300 212Z','#a9a39a','#5f5a52',6)+word(240,172,'100톤','#5a3a1a',28)),
 c:[.1,'단단하고 넓은 [땅(土)]은요',1.8,'{심하게(甚)} 무거운 바위가 쿵!',3.4,'끙… 그래도 끄떡없어요',5.2,'꿋꿋하게 {견뎌요}'],q:[['f',2,'으으… 버텨!'],['f',3.6,'포기는 없다!']],e:'종이 바위였지롱',x:3,
 r:()=>{grow(0,.2,1);sh.drop('rk',1.3);s('thud',1.9);sh.shake('rk',2,.5,5);sf(5,2);turn('rk',1,3.1,1.7)}}),
叙:Q({b:'be',p:['ink','skin'],o:'GLS',
 f:()=>G('bk',H.book(140,190,2,'#7cc8ff'))+G('hd',H.hand(262,190,1.5,-50)+ln('M222 170L186 210','#ffd34d',9)+ln('M190 206l-8 8','#333',6)),
 c:[.1,'“[내(余)]가 태어난 날은…”',1.8,'{손(又)}으로 연필을 쥐고 술술',3.4,'처음부터 끝까지 차례대로',5.2,'자세히 이야기를 {베풀어요}'],q:[['f',1.9,'나는 알이었다'],['f',3.4,'그리고 올챙이였다']],e:'2편은 유료입니다',
 r:()=>{pop('bk',.2);pop('hd',1);mv('hd',[[0,0],[-14,6],[0,0],[-14,12],[0,0]],1.4,1.4);s('tick',1.6);s('tick',2.1);turn('bk',0,2.7,1.4);turn('hd',1,3.8,1.1)}}),
酢:Q({b:'ye',p:['violet','gold'],
 f:()=>G('bt',pa('M222 110H262V138Q288 152 288 182V246H196V182Q196 152 222 138Z','#ffe9a8','#a87400',6)+bo(224,92,36,20,'#a8723e','#6a4a2c',4)+bo(208,176,68,40,'#fff','#a87400',4)+word(242,204,'시큼','#d9302c',20)),
 c:[.1,'맛있는 [술(酉)]이었는데',1.8,'{잠깐(乍)} 깜빡한 사이에…',3.4,'윽! 시큼해져 버렸어요',5.2,'새콤한 {초}, 식초예요'],q:[['f',2.2,'한 모금만… 으엑!']],e:'냉면에 넣으면 최고',
 r:()=>{grow(0,.2,1.2);pop('bt',1);sh.puls('bt',1.8,.7,.06);sf(5,2.3);s('sad',2.4);mv('f',[[0,0,0],[0,0,-16],[0,0,16],[0,0,0]],2.4,.6);turn('bt',1,3.2,1.4)}}),
吟:Q({b:'ni',p:['red','violet'],o:'OHAT',
 f:()=>G('mn',H.moon(250,90,34))+G('sc',pa('M176 150H306V226H176Z','#fff6dd','#a87400',5)+bo(166,142,12,92,'#a8723e','#6a4a2c',4)+bo(304,142,12,92,'#a8723e','#6a4a2c',4)+ln('M196 170H286M196 190H270M196 210H280','#8d97a6',4)),
 c:[.1,'달 밝은 밤, [입(口)]을 열어',1.8,'{지금(今)} 이 마음을 담아',3.4,'“달아~ 둥근 달아~”',5.2,'가락을 넣어 {읊어요}'],q:[['f',1.9,'달을 보니~'],['f',3.4,'호떡이 먹고 싶네~']],e:'짝짝짝! 앙코르!',
 r:()=>{pop('mn',.2);pop('sc',.8);mv('f',[[0,0,0],[0,0,-10],[0,0,10],[0,0,0]],1.8,1.1);s('ding',1.9);s('ding',2.5);grow(0,2.5,.8);hide('mn',3);turn('sc',1,3.2,1.3)}}),
逓:Q({b:'gr',p:['brown','red'],a:'C1',w:0,
 f:()=>G('rd',pa('M60 262Q200 220 340 262Z','#e8d3a8','#a8823c',5))+G('pb',bo(166,96,84,150,'#ee5a4c','#8f1d1a',9)+bo(184,130,48,10,'#5a1010')+word(208,186,'〒','#fff',40))+G('lt',H.letter(280,140,1.2)),
 c:[.1,'멀리 이어진 [길(辶)]을 따라',1.8,'너에서 나로, {뿔(虒)}피리 불며',3.4,'편지를 차례차례 전해요',5.2,'번갈아 전하며 {갈마들어요}'],q:[['a',1.9,'다음 주자, 받아!','#2f78b8'],['f',3.4,'연애편지인가?!']],e:'고지서였네…',x:5,
 r:()=>{pop('rd',.1);pop('pb',.4);fly('lt',[[-200,60],[-90,-40],[0,0]],1.7,.8);s('wind',1.8);hop('a',1.7);hide('lt',2.8);turn('pb',1,2.8,1.2);turn('rd',0,3.8,1)}}),
痕:Q({b:'pk',p:['violet','red'],o:'BAND',
 f:()=>G('ar',pa('M110 190Q190 150 310 170V220Q190 226 120 236Q92 214 110 190Z','#f7d0aa','#c98b4f',5))+G('sc',ln('M190 176L230 214','#d9302c',6)+ln('M196 192l12 -10M208 204l12 -10M220 214l10 -10','#d9302c',4))+G('bd',`<g transform="rotate(-20 210 196)">`+bo(168,180,84,32,'#ffd9a0','#c98b4f',12)+bo(194,184,32,24,'#fff')+'</g>'),
 c:[.1,'아프던 [병(疒)]은 다 나았어요',1.8,'고통은 {멈췄지만(艮)}',3.4,'반창고를 떼어 보니 앗!',5.2,'자국이 남은 {흔적}이에요'],q:[['f',1.9,'이제 안 아파!'],['f',3.4,'영광의 상처지']],e:'넘어진 건데 뭐…',x:4,
 r:()=>{pop('ar',.2);pop('bd',.5);pop('sc',2);mv('bd',[[0,0],[40,-60]],2,.6);hide('bd',2.5);s('tick',2);grow(0,2.6,1);turn('sc',1,3.5,1.4);hide('ar',3.4)}}),
袖:Q({b:'vi',p:['violet','orange'],
 f:()=>G('kn',pa('M160 92L196 74Q206 88 218 74L252 92L320 150L296 190L250 158V250H162V158L116 190L92 150Z','#ff9a5a','#b3581a',6)+ln('M196 76L206 130L218 76M206 130V250','#fff6dd',6))+G('hd',H.hand(318,196,.8,120)),
 c:[.1,'새 [옷(衤)]에 팔을 쑤욱~',1.8,'이리로 {말미암아(由)} 나와요',3.4,'어라, 손은 어디 있지?',5.2,'팔을 넣는 {소매}예요'],q:[['f',2.2,'까꿍! 손 나왔다']],e:'콧물은 닦지 말기',
 r:()=>{pop('kn',.2);wob('kn',.7,4,.8);pop('hd',1.9);s('pop',1.9);mv('hd',[[0,0],[8,10],[0,0],[8,10],[0,0]],2.1,.7);grow(0,2.5,1);hide('hd',3.1);turn('kn',1,3.3,1.3)}}),
甚:Q({b:'pk',p:['pink','violet@332,196'],a:'C2',
 f:()=>G('ck',pa('M130 176H270V128Q200 100 130 128Z','#ffd5de','#d6708e',6)+ln('M130 152H270','#fff',7)+[150,200,250].map(x=>ci(x,112,10,'#ee5a4c','#8f1d1a',3)).join(''))+G('ht',H.heart(170,226,1.6)+H.heart(230,226,1.6)),
 c:[.1,'[달콤한(甘)] 케이크에 푹!',1.8,'사랑하는 {짝(匹)}에게도 푹!',3.4,'헤어 나올 수가 없어요',5.2,'정도가 너무 {심해요}'],q:[['f',.8,'열 조각째!'],['a',2.2,'좀 심한데…?','#c04a78']],e:'충치가 욱신욱신',x:5,
 r:()=>{pop('ck',.2);A('ck',[1,.92,1,.92,1].map(k=>({opacity:1,transform:`scale(${k})`})),.8,.8);pop('ht',1.7);sh.puls('ht',1.9,1,.2);turn('ck',0,2.7,1.2);turn('ht',1,3.6,1.2)}})
});

/* N1 Part 70 (妖闇崇漆岬癖愉捉礁屯) — 2026-12-22 */
Object.assign(window.KTAKE,{
妖:Q({b:'vi',p:['pink','violet'],
 f:()=>G('gl',girl(200,256,1.6,'#a86ad0'),'50% 100%')+G('sm',ln('M110 230q-20 -20 0 -40t0 -40M300 230q20 -20 0 -40t0 -40','#c3a2f5',9))+G('sp',H.spark(130,110,14,'#ffd34d')+H.spark(284,100,16,'#ffd34d')),
 c:[.1,'안개 속에 나타난 [여자(女)]가',1.8,'고개를 {갸웃(夭)} 기울이며',3.4,'배시시 웃어요… 호호호',5.2,'홀릴 듯 {요사해요}'],q:[['@200,86',1.9,'어디 가세요~?','#8a4ab0'],['f',3.4,'꼬리 아홉 개 봤어!']],e:'난 안 넘어가… 헤벌쭉',x:4,
 r:()=>{pop('sm',.2);pop('gl',.6);A('gl',[0,-12,-12,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.5,1.4);pop('sp',1.8);sf(5,1.9);hide('sp',2.7);hide('sm',2.9);turn('gl',0,2.8,1);grow(1,3.5,1.4)}}),
闇:Q({b:'ni',p:['wood','violet'],w:0,
 m:()=>G('dk',bo(120,70,160,192,'#14162a','#14162a',4)),
 f:()=>G('dr',pa('M96 262V56H304V262H284V76H116V262Z','#8a5a2c','#5a3a1a',4))+G('ey',el(180,140,9,13,'#ffe97a')+el(214,140,9,13,'#ffe97a')+ci(181,142,4,'#222')+ci(215,142,4,'#222'))+G('sn',word(200,210,'부스럭…','#c3a2f5',26)),
 c:[.1,'끼익, [문(門)]을 닫으면',1.7,'깜깜해서 {소리(音)}만 들려요',3.3,'부스럭… 부스럭…?!',5.2,'빛이 {숨은} 어둠이에요'],q:[['f',1.8,'거, 거기 누구야?'],['f',3.4,'불 켜! 불!']],e:'그냥 쥐였어… 휴',x:2,
 r:()=>{pop('dr',.2);pop('dk',.6);s('thud',.7);pop('ey',1.4);pop('sn',1.8);sh.shake('sn',1.9,.8,3);A('ey',[1,.1,1,1,.1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.7,1);sf(5,1.7);turn('dr',0,2.7,1.3);hide('ey',3);hide('dk',3);turn('sn',1,3.6,1.5)}}),
崇:Q({b:'sky',p:['leaf','gold'],
 f:()=>G('mt',mtn(200,130,180,90),'50% 100%')+G('kg',ppl(200,256,1.35,'#8a5ad0',{x:'<path d="M-24 -70L-20 -96L-8 -82L0 -100L8 -82L20 -96L24 -70Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>'})),
 c:[.1,'우러러보는 [산(山)]처럼',1.8,'집안의 {으뜸(宗)} 어른께서',3.4,'“에헴!” 하고 앉으셨어요',5.2,'우러러 {높이} 받들어요'],q:[['f',2,'만수무강하세요~'],['f',3.6,'넙죽!']],e:'세뱃돈 주시나요?',
 r:()=>{pop('mt',.2);pop('kg',.9);mv('f',[[0,0,0],[0,10,-24],[0,0,0],[0,10,-24],[0,0,0]],1.8,1.3);s('ding',1.8);turn('mt',0,2.7,.9);turn('kg',1,3.4,1.7)}}),
漆:Q({b:'be',p:['water','brown'],
 f:()=>G('tr',ln('M250 262V80M250 130L300 96M250 116L204 86','#7a4f28',20)+ci(200,76,26,'#5fae52','#3f7f35',4)+ci(250,58,30,'#5fae52','#3f7f35',4)+ci(304,84,26,'#5fae52','#3f7f35',4)+ln('M238 156l24 10M238 176l24 10','#3a2010',5))+G('dr',H.drop(236,196,.8,'#5a1a14')+H.drop(236,222,.8,'#5a1a14'))+G('bw',H.bowl(206,248,.9)),
 c:[.1,'{옻나무(桼)}에 살짝 금을 내면',1.8,'검붉은 [물(氵)]이 주르륵…',3.4,'그릇에 바르면 반짝반짝!',5.2,'윤이 나는 {옻}이에요'],q:[['f',1.9,'만지면 안 돼!'],['f',3.5,'이미 가려워…']],e:'벅벅벅벅벅',x:5,
 r:()=>{pop('tr',.2);pop('bw',.8);pop('dr',1.6);mv('dr',[[0,-14],[0,16],[0,-14],[0,16]],1.7,1.2);s('splash',2);hide('dr',2.8);hide('bw',3);grow(0,2.5,.9);turn('tr',1,3.3,1.7)}}),
岬:Q({b:'wa',p:['leaf','iron'],w:0,
 m:()=>G('se',pa('M0 220q20 -12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V262H0Z','#8ccdf5','#2f78b8',4)),
 f:()=>G('mt',mtn(120,236,130,150),'50% 100%')+G('cp',pa('M170 236L190 196Q250 170 316 186Q310 210 270 222Q230 236 170 236Z','#a9d06a','#4f7f45',5))+G('lh',pa('M262 184L268 118H292L298 184Z','#fff','#d9302c',5)+bo(266,100,28,18,'#ffd34d','#a87400',4)+ln('M266 150H294','#d9302c',9)),
 c:[.1,'[산(山)] 하나가 바다를 향해',1.8,'{갑옷(甲)} 두른 듯 쑥 내밀었어요',3.4,'끝에는 등대가 반짝!',5.2,'바다로 튀어나온 {곶}이에요'],q:[['f',2.1,'갈매기야 안녕~']],e:'새우 과자 뺏겼다!',x:2,
 r:()=>{pop('se',.1);pop('mt',.3);fly('cp',[[-90,20],[0,0]],1.2,.6);pop('lh',1.8);s('splash',1.4);turn('mt',0,2.7,1);hide('lh',3.2);hide('se',3.4);turn('cp',1,3.4,1.6)}}),
癖:Q({b:'pk',p:['violet','orange@330,130'],a:'C2',
 f:()=>G('bd',H.bed(210,240,1.2))+G('kd',`<g transform="rotate(68 220 180)">`+kid(220,190,1,'#7cc8ff')+'</g>'),
 c:[.1,'[병(疒)]은 아닌데 참 이상해요',1.8,'자꾸 한쪽으로 {치우쳐(辟)} 자요',3.4,'눈 떠 보면 늘 발치에!',5.2,'고치기 힘든 {버릇}이에요'],q:[['a',1.9,'또 굴러가네…','#c04a78'],['f',3.4,'나도 코 파는 버릇이…']],e:'손 씻고 올게요',x:4,
 r:()=>{pop('bd',.2);pop('kd',.7);mv('kd',[[0,0,0],[24,-10,40],[44,0,90],[20,-8,30],[0,0,0]],1.4,1.4);s('hop',1.6);s('thud',2.1);grow(0,2.7,1);hide('bd',3);turn('kd',1,3.5,1.6)}}),
愉:Q({b:'ye',p:['red','orange'],a:'C3',
 f:()=>G('bl',[[190,120,'#ee5a4c'],[230,96,'#ffd34d'],[272,118,'#7cc8ff']].map(q=>ln(`M${q[0]} ${q[1]+26}Q230 180 232 236`,'#8d97a6',3)+el(q[0],q[1],20,26,q[2],'#8a5a2c',4)).join('')),
 c:[.1,'꽁꽁 얼었던 [마음(忄)]이',1.8,'친구랑 놀다 {점점(俞)} 풀려요',3.4,'깔깔깔, 배꼽 잡고 웃어요',5.2,'하하 호호 {즐거워요}'],q:[['a',1.9,'하하하하!','#a87400'],['f',3.4,'왜 웃는진 몰라도!']],e:'내일도 또 놀자!',
 r:()=>{grow(0,.2,1.1);pop('bl',1.1);mv('bl',[[0,0],[0,-12],[0,0],[0,-12],[0,0]],1.5,1.5);hop('a',1.8);hop('f',2);hop('a',2.4);hop('f',2.6);turn('bl',1,3.2,1.7)}}),
捉:Q({b:'gr',p:['skin','brown'],a:'C1',
 f:()=>G('ft',ln('M262 120V214','#f7d0aa',26)+ln('M262 120V214','#c98b4f',3)+pa('M246 208H278V232H214Q212 214 246 208Z','#ee5a4c','#8f1d1a',5)+bo(244,196,36,14,'#fff','#8a5a2c',3))+G('hd',H.hand(180,204,1.2,70)),
 c:[.1,'술래다! 도망가자, 후다닥!',1.8,'[손(扌)]을 쭉 뻗어서',3.4,'달아나는 {발(足)}을 덥석!',5.2,'꽉 {잡았어요}'],q:[['a',1.8,'잡히면 술래야!','#2f78b8'],['f',3.3,'으악, 놔 줘~']],e:'다음엔 네가 술래!',x:2,
 r:()=>{fly('ft',[[-120,0],[-50,-20],[0,0],[24,-14],[0,0]],.2,1.3);s('hop',.5);s('hop',.9);fly('hd',[[-100,20],[0,0]],1.6,.5);s('pop',2);sh.shake('ft',2.1,.6,5);turn('hd',0,2.8,1);turn('ft',1,3.6,1.5)}}),
礁:Q({b:'wa',p:['stone','ink'],w:0,
 f:()=>G('rk',pa('M180 240L200 176L226 196L246 150L272 190L292 172L316 240Z','#4a4f5f','#2a2d38',6))+G('sh',pa('M130 118H232L214 146H146Z','#c98b4f','#7a4f28',5)+ln('M180 118V64','#7a4f28',5)+pa('M184 66L222 106H184Z','#fff','#5d6976',4))+G('se',pa('M0 160q20 -12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V262H0Z','rgba(124,200,255,.55)','#2f78b8',4)),
 c:[.1,'바닷속 [돌(石)] 하나가',1.8,'{그을린(焦)} 듯 새까맣게 숨어',3.4,'지나는 배를 노려요… 쿵!',5.2,'물밑에 숨은 {암초}예요'],q:[['f',1.9,'앞에 뭐 있어요!'],['f',3.3,'배 바닥 긁었다…']],e:'보험 들었나요?',x:2,
 r:()=>{pop('rk',.2);pop('se',.3);fly('sh',[[-120,0],[-40,-4],[10,0],[0,0]],.8,1.3);s('thud',1.9);sh.shake('sh',2,.6,6);sf(2,2);hide('sh',2.8);grow(0,2.5,1);hide('se',3.1);turn('rk',1,3.3,1.8)}}),
屯:Q({b:'gr',p:['leaf','brown'],o:'HELM',
 f:()=>G('gd',bo(100,150,200,22,'#a87a4a','#6a4a2c',8))+G('sp',[150,200,250].map(x=>H.sprout(x,154,1.3)).join(''),'50% 100%')+G('tt',[140,200,260].map(x=>pa(`M${x-30} 262L${x} 206L${x+30} 262Z`,'#8fbf7a','#4f7f45',5)+pa(`M${x-8} 262L${x} 236L${x+8} 262Z`,'#3f5f35')).join('')),
 c:[.1,'단단한 {땅(一)}을 뚫고',1.7,'[싹(屮)]들이 뾰족뾰족 모였어요',3.3,'병사들도 옹기종기 천막을!',5.2,'한데 모여 {진 쳐요}'],q:[['f',1.9,'전원 집합!'],['f',3.4,'저녁은 라면이다!']],e:'모기만 없으면 최고',x:4,
 r:()=>{pop('gd',.2);pop('sp',1.2);A('sp',[.2,.7,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.2,.7);pop('tt',1.9);s('hop',2);hide('tt',3);turn('gd',1,2.8,.7);turn('sp',0,3.4,1.5)}})
});

/* N1 Part 71 (姻賭擬塀唇睦閑幽曹詠) — 2026-12-22 */
Object.assign(window.KTAKE,{
姻:Q({b:'pk',p:['pink','violet'],a:'C2',
 f:()=>G('gl',girl(150,256,1.25,'#ffffff')+pa('M124 176Q150 130 178 176','none','#fff',7)+flw(150,152,7,'#ffb0d0'))+G('by',ppl(250,256,1.25,'#3a3a46',{x:'<path d="M-9 -34L0 -28L9 -34V-22L0 -28L-9 -22Z" fill="#ee5a4c"/>'}))+G('ht',H.heart(200,130,1.6)),
 c:[.1,'하얀 드레스 입은 [여자(女)]가',1.8,'사랑으로 {인(因)}해 손을 잡고',3.4,'“네, 맹세합니다!”',5.2,'백년가약, {혼인}이에요'],q:[['a',1.9,'축하해! 흑흑','#c04a78'],['f',3.4,'뷔페는 어디지?']],e:'부케 내가 받았다!',x:4,
 r:()=>{pop('gl',.2);fly('by',[[120,0],[0,0]],.8,.6);pop('ht',1.7);sh.puls('ht',1.9,.8,.2);s('ding',1.8);hide('ht',2.7);turn('gl',0,2.8,1);turn('by',1,3.5,1.5)}}),
賭:Q({b:'gy',p:['gold','red'],
 f:()=>G('cn',H.coin(126,200,20)+H.coin(126,180,20)+H.coin(126,160,20)+H.coin(126,140,20))+G('mn',ppl(256,256,1.3,'#ee5a4c'))+G('dc',bo(176,214,34,34,'#fff','#333',7)+ci(186,224,3,'#d9302c')+ci(200,238,3,'#333')+ci(200,224,3,'#333')+ci(186,238,3,'#333')),
 c:[.1,'짤랑짤랑 [돈(貝)]을 쌓아 두고',1.8,'한 {사람(者)}이 주사위를 휙!',3.4,'“이번엔 꼭 이긴다!”',5.2,'전 재산을 {걸었어요}'],q:[['f',2.2,'안 돼, 그러지 마!'],['f',3.7,'거봐, 다 잃었지']],e:'나는 사탕만 건다',x:5,
 r:()=>{pop('cn',.2);s('ding',.3);pop('mn',.9);fly('dc',[[60,-60,0],[20,-80,200],[0,0,360]],1.6,.7);s('tick',2.2);turn('cn',0,2.7,1.1);hide('dc',3);turn('mn',1,3.5,1.7)}}),
擬:Q({b:'gr',p:['skin','violet'],
 f:()=>G('mr',bo(176,70,130,180,'#dff1ff','#a87400',9)+pa('M190 130L230 84H250L190 156Z','#fff'))+G('fk',ppl(240,244,1.35,'#5fae52',{h:'#5fae52',x:'<circle cx="-15" cy="-80" r="9" fill="#5fae52" stroke="#3f7f35" stroke-width="3"/><circle cx="15" cy="-80" r="9" fill="#5fae52" stroke="#3f7f35" stroke-width="3"/><circle cx="-15" cy="-80" r="4" fill="#222"/><circle cx="15" cy="-80" r="4" fill="#222"/>'})),
 c:[.1,'[손(扌)]으로 조물조물 만든 옷',1.8,'진짜 개구리인지 {의심(疑)}돼요',3.4,'“개굴! 안 속네?”',5.2,'꼭 닮게 {비겨요}, 흉내 내요'],q:[['f',2,'너… 사촌이야?'],['f',3.5,'파리 먹어 봐!']],e:'못 먹네, 가짜다!',x:2,
 r:()=>{grow(0,.2,1);pop('mr',.7);pop('fk',1.4);mv('fk',[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.8,1);s('hop',1.9);sf(2,1.9);hide('mr',3);turn('fk',1,3.1,1.9)}}),
塀:Q({b:'gr',p:['brown','stone'],
 f:()=>G('wl',[0,1,2,3,4].map(r=>[0,1,2,3].map(i=>bo(174+i*36-(r%2)*14,120+r*28,34,26,'#d9a878','#8a5a3a',4)).join('')).join('')+pa('M150 118L168 98H312L324 118Z','#6b7688','#333',4)),
 c:[.1,'[흙(土)]벽돌을 하나씩 쌓아',1.8,'{병풍(屏)}처럼 빙 둘렀어요',3.4,'옆집 감나무만 삐죽~',5.2,'집을 두른 {담}이에요'],q:[['f',2.1,'까치발 들어도 안 보여']],e:'감 하나만 떨어져라',x:4,
 r:()=>{grow(0,.2,1);sh.drop('wl',1.1);s('thud',1.7);mv('f',[[0,0],[0,-40],[0,0],[0,-40],[0,0]],2,1);s('hop',2.1);turn('wl',1,3.1,1.7)}}),
唇:Q({b:'pk',p:['violet','red'],
 f:()=>G('lp',pa('M120 200Q160 164 188 176Q200 184 212 176Q240 164 280 200Q240 210 200 206Q160 210 120 200Z','#ee5a7c','#a8325a',5)+pa('M120 200Q160 212 200 208Q240 212 280 200Q250 250 200 250Q150 250 120 200Z','#ff8fa8','#a8325a',5))+G('st',H.star(140,110,15)+H.star(200,86,18)+H.star(260,110,15)),
 c:[.1,'{입(口)} 언저리가 가만히 있질 않고',1.8,'[꿈틀(辰)]꿈틀 움직여요',3.4,'쪽! 뽀뽀하려나 봐',5.2,'빨간 {입술}이에요'],q:[['f',2.1,'오, 오지 마!'],['f',3.5,'쪽~']],e:'볼에 자국 남았어',x:5,
 r:()=>{pop('lp',.2);A('lp',[[1,1],[1.1,.8],[.85,1.15],[1.1,.8],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.4,1.4);pop('st',1.8);sf(2,2);turn('st',0,2.7,1.3);turn('lp',1,3.8,1.1)}}),
睦:Q({b:'or',p:['ink','brown'],a:'C2',
 f:()=>G('ey',H.eye(130,120,1.6))+G('fm',ppl(210,256,1.05,'#7cc8ff')+girl(262,256,1,'#ff9ac0')+kid(236,258,.7,'#ffd34d'))+G('ht',H.heart(240,120,1.4)),
 c:[.1,'서로 [눈(目)]을 마주 보며',1.8,'{흙덩이(坴)}처럼 옹기종기 모여',3.4,'오순도순 이야기꽃이 활짝',5.2,'사이좋게 {화목해요}'],q:[['a',1.9,'우리 집이 최고!','#c04a78'],['f',3.4,'리모컨만 빼고…']],e:'채널은 가위바위보!',
 r:()=>{pop('ey',.2);A('ey',[1,.1,1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.9,.6);pop('fm',1);pop('ht',1.8);sh.puls('ht',2,.8,.2);hide('ht',2.9);turn('ey',0,2.7,1);turn('fm',1,3.4,1.7)}}),
閑:Q({b:'gr',p:['wood','leaf'],
 f:()=>G('dr',pa('M92 262V56H190V262M210 262V56H308V262','none','#8a5a2c',11)+ln('M92 100H190M210 100H308M92 78H190M210 78H308','#8a5a2c',7))+G('br',bo(128,172,144,22,'#c98b4f','#7a4f28',6))+G('ct',word(200,150,'오늘은 쉽니다','#d9302c',21)),
 c:[.1,'가게 [문(門)]을 스르륵 닫고',1.8,'{나무(木)} 빗장을 턱! 걸면',3.4,'할 일이 하나도 없어요',5.2,'아아, {한가해요}~'],q:[['f',1.9,'오늘 장사 끝!'],['f',3.4,'구름이나 세자…']],e:'양 한 마리… 쿨쿨',x:6,
 r:()=>{pop('dr',.2);fly('br',[[130,0],[0,0]],1.3,.5);s('thud',1.8);pop('ct',1.9);sf(6,2.2);hide('ct',2.8);turn('dr',0,2.7,1.4);turn('br',1,3.8,1.1)}}),
幽:Q({b:'ni',p:['leaf','violet@332,110'],w:0,
 f:()=>G('mt',mtn(130,250,150,170)+mtn(280,250,140,150),'50% 100%')+G('lt',[[180,190],[220,170],[200,220],[240,214]].map(q=>ci(q[0],q[1],12,'rgba(200,170,255,.35)')+ci(q[0],q[1],5,'#e9d5ff','#a78bdc',2)).join('')),
 c:[.1,'깊고 깊은 [산(山)] 사이에',1.8,'{작디작은(幺幺)} 불빛 두어 개',3.4,'바람 소리만 솔솔…',5.2,'고요하고 {그윽해요}'],q:[['f',2,'도깨비불인가…?']],e:'반딧불이야, 예쁘다',x:5,
 r:()=>{pop('mt',.2);pop('lt',1.4);A('lt',[1,.3,1,.4,1].map(o=>({opacity:o})),1.7,1.5);mv('f',[[0,0],[-6,0],[4,0],[0,0]],1.9,.6);s('wind',1.8);turn('mt',0,2.8,1.2);turn('lt',1,3.8,1.2)}}),
曹:Q({b:'or',p:['violet','red'],
 f:()=>G('sn',H.sun(290,62,24))+G('gm',[120,175,230].map((x,i)=>`<g transform="rotate(38 ${x} 176)">`+ppl(x,186,.95,['#7cc8ff','#ffd34d','#a9d88a'][i])+'</g>').join(''))+G('rc',[110,150,190,230,270].map(x=>H.sprout(x,262,.9)).join(''),'50% 100%'),
 c:[.1,'쨍쨍한 {해(日)} 아래에서',1.8,'허리를 [구부려(曲)] 다 같이',3.4,'영차영차 모를 심어요',5.2,'함께 일하는 {무리}예요'],q:[['f',1.9,'허리 펴고 새참!'],['f',3.4,'막걸리 말고 우유!']],e:'에구, 내 허리…',x:5,
 r:()=>{pop('sn',.2);pop('gm',.7);mv('gm',[[0,0,0],[0,8,4],[0,0,0],[0,8,4],[0,0,0]],1.3,1.4);pop('rc',1.7);s('hop',1.8);s('hop',2.3);turn('gm',0,2.8,1.3);hide('rc',3.5);turn('sn',1,3.8,1.1)}}),
詠:Q({b:'vi',p:['ink','water'],
 f:()=>G('wv',ln('M190 110q20 -26 40 0t40 0t40 0M190 150q20 -26 40 0t40 0t40 0M190 190q20 -26 40 0t40 0t40 0','#7aa8e8',9))+G('nt',H.note(210,90,34,'#6a45ad')+H.note(290,224,34,'#ee5a4c')),
 c:[.1,'짧은 [말(言)] 한마디를',1.8,'{길게(永)} 길~게 늘이면',3.4,'어느새 노래가 되지요',5.2,'시를 지어 {읊어요}'],q:[['f',1.8,'배~가~고~프~'],['f',3.4,'~다아아아~♪']],e:'감동의 눈물… 쩝',
 r:()=>{grow(0,.2,1.2);pop('wv',1.4);A('wv',[.3,.7,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.4,.9);pop('nt',1.9);mv('nt',[[0,0],[0,-10],[0,0]],2,.8);s('ding',1.9);s('ding',2.4);hide('nt',3.1);turn('wv',1,3.2,1.4)}})
});

/* N1 Part 72 (卑侮鋳抹尉隷禍酪茎汎) — 2026-12-22 */
Object.assign(window.KTAKE,{
卑:Q({b:'be',p:['red@96,110','ink','brown@326,70'],
 f:()=>G('kg',pa('M262 96L268 70L280 84L290 64L300 84L312 70L318 96Z','#ffd34d','#a87400',4))+G('gm',ppl(196,236,1.7,'#c9b28a'),'50% 100%')+G('dw',H.arrow(110,90,110,190,'#ee5a4c')),
 c:[.1,'임금님 앞에 선 사람 하나',1.7,'[머리(田)]를 {열(十)} 번 숙이고',3.3,'[삐침(丿)] 하나 없이 납작 엎드려',5.2,'스스로를 {낮추어요}'],q:[['@196,60',1.8,'황송하옵니다','#7a5a2a'],['f',3.4,'허리 아프겠다']],e:'이제 그만 일어나요',x:5,
 r:()=>{pop('kg',.2);pop('gm',.4);A('gm',[0,26,0,26,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.2,1.5);pop('dw',1.8);hide('kg',2.7);turn('dw',2,2.8,.6);turn('gm',0,3.2,1);grow(1,4.1,.9)}}),
侮:Q({b:'gy',p:['ink','violet'],a:'CR',
 f:()=>G('gm',ppl(120,250,1.25,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('fg',H.hand(262,150,1.5,-90)+word(268,90,'메롱~','#d9302c',28)),
 c:[.1,'착하고 순한 [사람(亻)]에게',1.8,'만날 때마다 {매번(毎)} 메롱메롱',3.4,'그러면 정말 속상하지요',5.2,'남을 {업신여기면} 안 돼요'],q:[['a',1.8,'느림보래요~','#a8322a'],['f',3.3,'그만해!']],e:'사과할 때까지 안 놀아',x:4,ax:5,
 r:()=>{pop('gm',.2);pop('fg',1.6);mv('fg',[[0,0],[-10,6],[0,0],[-10,6],[0,0]],1.8,.9);hop('a',1.9);hop('a',2.4);s('sad',2.2);sf(4,2.2);turn('gm',0,2.8,1);turn('fg',1,3.5,1.6)}}),
鋳:Q({b:'re',p:['iron','red'],o:'HELM',
 f:()=>G('pt',`<g transform="rotate(35 200 100)">`+pa('M170 70H236L228 124H178Z','#6b7688','#333',6)+el(203,70,33,9,'#ff9a3c','#333',4)+'</g>')+G('fl',pa('M240 116Q256 130 250 206H238Q240 140 228 124Z','#ff7a3c','#d9302c',3))+G('md',bo(196,206,104,44,'#a87a4a','#6a4a2c',6)+pa('M218 206H278V226Q248 240 218 226Z','#ff9a3c','#d9302c',3)),
 c:[.1,'이글이글 녹인 [쇠(金)]를',1.8,'틀에 조르륵… {오래오래(寿)} 식혀',3.5,'톡 깨면 반짝이는 종이 뎅~',5.2,'쇠를 {부어 만들어요}'],q:[['f',2,'붕어빵 같다!'],['f',3.6,'팥은 없나요?']],e:'뜨거우니 호호~',x:4,
 r:()=>{grow(0,.2,1.2);pop('md',.7);pop('pt',1);pop('fl',1.6);s('splash',1.7);A('fl',[[1,.2],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.6,.5);sf(2,2);hide('fl',2.7);hide('pt',2.9);turn('md',1,3.2,1.8)}}),
抹:Q({b:'ye',p:['skin','ink'],
 f:()=>G('bd',bo(180,80,130,110,'#2f6f5a','#8a5a2c',5))+G('wd',word(245,126,'바보','#fff',30)+word(245,166,'카에룽','#fff',26))+G('er',bo(190,170,54,28,'#ffd34d','#a87400',5)+bo(190,190,54,12,'#fff','#a87400',3)),
 c:[.1,'칠판에 누가 낙서를 했네!',1.7,'[손(扌)]으로 지우개를 쥐고',3.3,'{끝(末)}에서 끝까지 쓱쓱싹싹',5.2,'깨끗하게 {지웠어요}'],q:[['f',.8,'누, 누구야!'],['f',2.6,'증거 인멸!']],e:'근데 내 글씨체네…',x:4,
 r:()=>{pop('bd',.2);pop('wd',.4);sf(2,.8);pop('er',1.5);mv('er',[[0,0],[50,-70],[-6,-40],[60,-20],[0,0]],1.8,1.3);hide('wd',2.2);s('wind',1.9);s('wind',2.4);grow(0,1.7,1);hide('bd',3.2);turn('er',1,3.2,1.5)}}),
尉:Q({b:'gr',p:['violet@80,72','ink','skin'],
 f:()=>G('bd',bo(90,196,210,16,'#c98b4f','#7a4f28',5)+ln('M120 212L150 262M270 212L240 262','#7a4f28',8)+pa('M116 194Q130 176 190 180T270 194Z','#c3a2f5','#6a45ad',4))+G('ir',pa('M170 178Q174 136 232 136L254 178Z','#8d97a6','#3f4752',6)+ln('M186 136Q200 108 240 128','#3f4752',9))+G('hd',H.hand(262,110,1.2,-50)),
 c:[.1,'구겨진 [몸(尸)]을 펴듯이',1.7,'{보여(示)} 주는 다림질 솜씨!',3.3,'[손(寸)]으로 꾹꾹 눌러 반듯하게',5.2,'백성을 다스리는 {벼슬}이에요'],q:[['f',2.1,'주름이 사라졌다!'],['f',3.7,'충성!']],e:'앗, 옷에 구멍 났다',x:2,
 r:()=>{pop('bd',.2);pop('ir',.7);pop('hd',.9);['ir','hd'].forEach(n=>mv(n,[[0,0],[-40,0],[20,0],[-40,0],[0,0]],1.2,1.5));s('wind',1.4);s('wind',2);turn('bd',0,2.8,.9);turn('ir',1,3.4,.9);turn('hd',2,4,1)}}),
隷:Q({b:'gy',p:['ink','brown','iron'],
 f:()=>G('gm',ppl(140,256,1.3,'#c9b28a',{m:'M-7 -47Q0 -53 7 -47'}))+G('ch',[0,1,2,3].map(i=>el(186+i*22,216-i*6,13,8,'none','#5d6976',6)).join(''))+G('bl',ci(286,190,30,'#5d6976','#333',6)+ci(276,180,7,'#8d97a6')),
 c:[.1,'옛날엔 [선비(士)]도 전쟁에 지면',1.8,'본{보기(示)}로 쇠사슬에 묶여',3.4,'[붙잡힌(隶)] 채 일해야 했어요',5.2,'자유를 잃은 {종}이에요'],q:[['@140,104',1.9,'집에 가고 싶어…','#7a5a2a'],['f',3.4,'내가 풀어 줄게!']],e:'철컥! 이제 자유야!',
 r:()=>{pop('gm',.2);pop('ch',.9);pop('bl',1.1);s('thud',1.2);sh.shake('ch',1.8,.8,4);s('sad',2);grow(0,2.5,.6);turn('gm',1,3,1);hide('ch',3.3);turn('bl',2,3.8,1.2)}}),
禍:Q({b:'gy',p:['violet','ink'],
 m:()=>G('al',bo(92,176,90,20,'#a8723e','#6a4a2c',5)+bo(104,196,12,62,'#a8723e','#6a4a2c',4)+bo(158,196,12,62,'#a8723e','#6a4a2c',4)+H.lamp(137,150,.7)),
 f:()=>G('gm',ppl(250,256,1.4,'#7cc8ff',{m:'M-9 -48Q-2 -58 10 -44'}))+G('bt',H.bolt(290,70,1.3)+H.cloud(250,60,.8,'#6b7688','#3f4752')),
 c:[.1,'[제단(礻)] 앞에서 거짓말했더니',1.8,'우르릉! {입이 비뚤(咼)}어졌어요',3.5,'지갑도 잃고, 새똥도 맞고…',5.2,'줄줄이 {재앙}이에요'],q:[['@250,100',2,'자모해써여…','#2f78b8'],['f',3.6,'얼른 사과드려!']],e:'나도 착하게 살래',x:4,
 r:()=>{pop('al',.2);pop('gm',.6);pop('bt',1.4);s('thud',1.5);s('thud',2);sh.shake('gm',1.8,.7,5);sf(2,1.7);hide('bt',2.7);turn('al',0,2.7,1);turn('gm',1,3.4,1.7)}}),
酪:Q({b:'be',p:['violet','wool'],
 f:()=>G('cw',cow(250,190,.9))+G('ch',pa('M176 250L296 214L306 250Z','#ffd34d','#a87400',5)+pa('M176 250H306V262H176Z','#ffc21a','#a87400',4)+ci(250,240,6,'#e0a800')+ci(278,232,5,'#e0a800')),
 c:[.1,'우유를 [술(酉)]처럼 묵혀 두면',1.8,'몽글몽글 {각각(各)} 뭉쳐서',3.4,'치즈도 되고 요구르트도 되고!',5.2,'고소한 {쇠젖}이에요'],q:[['@250,110',1.9,'음매~ 내 덕이야','#5d6976'],['f',3.4,'쭈우욱 늘어난다!']],e:'피자 시킬 사람?',
 r:()=>{grow(0,.2,1.2);pop('cw',1);sh.drop('ch',1.7);s('pop',2.1);hop('f',2.3);hide('cw',3);turn('ch',1,3.2,1.6)}}),
茎:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('lf',pa('M200 104Q150 60 116 92Q150 124 200 108ZM200 104Q250 60 284 92Q250 124 200 108Z','#8ccb6c','#3f7f35',5)+flw(200,70,16,'#ff9ac0'))+G('st',ln('M200 104V262','#4f9f45',15)+ln('M200 170L236 150M200 206L166 186','#4f9f45',7),'50% 100%'),
 c:[.1,'예쁜 [풀(艹)]과 꽃 아래에서',1.8,'{힘껏(圣)} 떠받치고 있어요',3.4,'비바람에도 꼿꼿하게!',5.2,'물이 지나는 {줄기}예요'],q:[['f',2.1,'네가 진짜 주인공!'],['f',3.6,'힘내라, 힘!']],e:'콩나물국 먹고 싶다',
 r:()=>{pop('st',.3);A('st',[.2,.7,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.3,.8);pop('lf',1);s('wind',1.7);mv('lf',[[0,0],[8,0],[-8,0],[0,0]],1.8,.9);turn('lf',0,2.8,.9);turn('st',1,3.5,1.4)}}),
汎:Q({b:'wa',p:['water','violet'],
 f:()=>G('dr',H.drop(200,100,1.6))+G('rp',[26,50,76,102].map(r=>el(210,210,r,r*.38,'none','#6fb6e8',6)).join('')),
 c:[.1,'퐁! [물(氵)] 한 방울이 떨어져',1.8,'{무릇(凡)} 온 사방으로',3.4,'동글동글 퍼져 나가요',5.2,'끝없이 {넓어요}'],q:[['f',2,'우주까지 가겠네!']],e:'앗, 내 발 젖었다',x:2,
 r:()=>{fly('dr',[[0,-90],[0,90]],.2,.7,'ease-in');hide('dr',.9);s('splash',.9);pop('rp',1);A('rp',[.2,.6,1].map(k=>({opacity:1,transform:`scale(${k})`})),1,1.3);s('ding',1.5);grow(0,2.5,.9);turn('rp',1,3.4,1.3)}})
});

/* N1 Part 73 (頃帥逝謎匿爪鍵襟蛍寡) — 2026-12-22 */
Object.assign(window.KTAKE,{
頃:Q({b:'or',p:['iron','skin'],
 f:()=>G('ck',H.clock(130,130,34))+G('gm',ppl(246,256,1.6,'#ffd34d'),'50% 100%'),
 c:[.1,'“몇 시쯤 만날까?” 물으니',1.8,'{머리(頁)}를 갸웃 기울이고',3.4,'[비수(匕)] 같은 시곗바늘만 째깍',5.2,'아주 {잠깐} 사이예요'],q:[['@246,80',1.9,'음… 세 시쯤?','#a87400'],['f',3.4,'벌써 지났는데!']],e:'컵라면 불겠다!',x:4,
 r:()=>{pop('ck',.2);['tick','tick','tick','tick'].forEach((q,i)=>s(q,.6+i*.5));pop('gm',.8);A('gm',[0,-14,-14,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.6,1.3);turn('ck',0,2.8,.9);turn('gm',1,3.4,1.6)}}),
帥:Q({b:'gr',p:['brown','red'],o:'HELM',w:0,
 f:()=>G('hl',pa('M70 262Q86 160 146 156Q200 166 214 262Z','#a9d06a','#4f7f45',5))+G('gn',ppl(146,164,1,'#ee5a4c',{x:'<path d="M-22 -58Q-20 -84 0 -86Q20 -84 22 -58Z" fill="#8d97a6" stroke="#3f4752" stroke-width="3"/><path d="M0 -86V-98" stroke="#ee5a4c" stroke-width="6"/>'}))+G('fg',ln('M250 262V70','#7a4f28',8)+pa('M254 74H322L304 104L322 134H254Z','#ee5a4c','#8f1d1a',5)+word(282,114,'帥','#fff',28)),
 c:[.1,'높은 [언덕(𠂤)] 위에 올라서서',1.8,'커다란 {깃발(巾)}을 척 꽂고',3.4,'“나를 따르라!”',5.2,'군대를 이끄는 {장수}예요'],q:[['@146,60',1.9,'돌격 앞으로!','#a8322a'],['f',3.4,'네! …점심 먹고요']],e:'장군님, 같이 가요~',x:4,
 r:()=>{pop('hl',.2);pop('gn',.6);sh.drop('fg',1.3);s('thud',1.9);s('alert',2);sf(3,2.1);hide('gn',2.7);turn('hl',0,2.8,1.2);turn('fg',1,3.8,1.2)}}),
逝:Q({b:'ni',p:['brown','violet'],w:0,
 f:()=>G('rd',pa('M90 262Q180 220 200 160T290 60L304 66Q240 130 226 176T200 262Z','#d9cbe8','#8a7ab0',5))+G('sl',ci(200,150,20,'rgba(255,255,255,.7)','#c3a2f5',4)+ci(194,146,3,'#5a4a7a')+ci(206,146,3,'#5a4a7a')+ln('M195 156q5 4 10 0','#5a4a7a',3))+G('st',H.star(290,50,14)+H.star(120,70,9)+H.star(210,40,9)),
 c:[.1,'함께 걷던 [길(辶)]이 여기서',1.8,'뚝 {꺾여(折)} 하늘로 이어지고',3.4,'이제 별이 되었어요',5.2,'먼 곳으로 {가셨어요}'],q:[['@200,120',1.9,'고마웠어, 안녕','#6a5a9a'],['f',3.5,'잊지 않을게요…']],e:'별이 반짝, 웃었다',x:5,
 r:()=>{pop('rd',.2);pop('sl',.5);mv('sl',[[0,60],[0,0],[40,-50],[86,-96]],1.2,1.9);pop('st',2.2);s('ding',2.3);sf(5,1.9);hide('sl',3);hide('st',3.6);turn('rd',0,3.9,1);grow(1,2.9,1.2)}}),
謎:Q({b:'vi',p:['ink','violet'],o:'OHAT',
 f:()=>G('mz',ln('M176 90H310V230H176V130H280V200H206V160H250','#8b6bc9',9))+G('qq',word(240,186,'?','#d9302c',44)),
 c:[.1,'“아침엔 네 발, 낮엔 두 발…”',1.8,'이상한 [말(言)]에 {헤매게(迷)} 돼요',3.5,'미로처럼 뱅글뱅글',5.2,'알쏭달쏭 {수수께끼}예요'],q:[['f',2.1,'저녁엔 세 발…?'],['f',3.7,'정답, 돼지!']],e:'땡! 정답은 사람이래',x:4,
 r:()=>{pop('mz',.4);pop('qq',1.4);sh.spin('qq',1.8,.8,360);sf(4,1.9);grow(0,2.1,1.1);hide('qq',3.1);turn('mz',1,3.2,1.9)}}),
匿:Q({b:'gr',p:['wood','leaf'],w:0,
 f:()=>G('kd',kid(204,230,1.2,'#ffd34d'))+G('bx',pa('M108 74H302V94H128V240H302V260H108Z','#c98b4f','#7a4f28',5))+G('bs',ci(176,216,28,'#8ccb6c','#3f7f35',5)+ci(212,206,34,'#8ccb6c','#3f7f35',5)+ci(250,216,28,'#8ccb6c','#3f7f35',5)),
 c:[.1,'상자 속에 몸을 [감추고(匸)]',1.8,'풀숲과 {같은(若)} 척 가만히…',3.4,'“못 찾겠다, 꾀꼬리!”',5.2,'꼭꼭 {숨겨요}'],q:[['f',.9,'어디 숨었지?'],['@204,130',2.4,'(쉿… 난 풀이다)','#3f7f35']],e:'발가락 보인다~',x:4,
 r:()=>{pop('bx',.2);pop('kd',.4);sh.drop('bs',1.4);sh.shake('bs',2,.6,3);hide('kd',2.8);turn('bx',0,2.8,1);turn('bs',1,3.6,1.5)}}),
爪:Q({b:'pk',p:['skin'],
 f:()=>G('pw',pa('M130 76Q200 50 270 76Q290 130 262 150H138Q110 130 130 76Z','#e8b878','#8a5a2c',6)+[150,200,250].map(x=>el(x,150,24,28,'#e8b878','#8a5a2c',5)+pa(`M${x-13} 166Q${x-8} 214 ${x-14} 236Q${x+14} 214 ${x+13} 166Z`,'#fff','#8a5a2c',4)).join('')),
 c:[.1,'야옹~ 귀여운 앞발인데',1.7,'[아래로 향한] 뾰족한 것들이',3.3,'할퀴려고 쓱! 나왔어요',5.2,'날카로운 {손톱}이에요'],q:[['f',.8,'발바닥 만져도 돼?'],['f',2.6,'으악, 취소!']],e:'손톱깎이 어디 있지?',x:2,
 r:()=>{pop('pw',.2);mv('pw',[[0,0,0],[0,-20,-6],[0,20,6],[0,0,0]],1.7,.8);s('wind',2);sf(2,2.2);turn('pw',0,3,1.5)}}),
鍵:Q({b:'gy',p:['iron','gold'],
 f:()=>G('dr',H.door(246,256,1.6,'#a8723e'))+G('ky',ci(206,130,22,'none','#e0a800',10)+ln('M228 130H296M276 130V150M292 130V150','#e0a800',10)),
 c:[.1,'[쇠(金)]로 만든 작은 물건을',1.8,'{세워(建)} 둔 문에 쏙 넣고',3.4,'찰칵! 문이 열렸어요',5.2,'문을 여는 {열쇠}예요'],q:[['f',2,'열려라, 간식 창고!']],e:'텅… 엄마가 먼저 왔네',x:5,
 r:()=>{grow(0,.2,1.2);pop('dr',.8);fly('ky',[[-60,-40],[0,0]],1.4,.5);A('ky',[0,0,90,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),2,.8);s('tick',2.3);s('ding',2.7);sf(3,2.4);hide('dr',3);turn('ky',1,3.1,1.9)}}),
襟:Q({b:'vi',p:['violet','red'],
 f:()=>G('bd',ppl(246,262,1.9,'#8fb0f0'))+G('cl',pa('M206 206L246 246L286 206L270 196L246 222L222 196Z','#fff','#6a45ad',5))+G('no',word(246,72,'열지 마세요','#d9302c',22)),
 c:[.1,'고운 [옷(衤)]을 차려입고',1.8,'함부로 못 열게 {금(禁)}하듯이',3.4,'목 앞을 단단히 여며요',5.2,'단정한 {옷깃}이에요'],q:[['f',2,'추우니까 꼭 여며!']],e:'김치 국물 튀었네…',x:4,
 r:()=>{grow(0,.2,1);pop('bd',.7);fly('cl',[[0,-50],[0,0]],1.3,.5);pop('no',1.8);s('alert',1.8);sh.puls('cl',1.9,.7,.1);hide('no',2.8);hide('bd',3.1);turn('cl',1,3.1,1.9)}}),
蛍:Q({b:'ni',p:['gold','violet','leaf'],
 f:()=>G('lt',[[140,80],[200,60],[262,84]].map(q=>ci(q[0],q[1],20,'rgba(255,240,120,.35)')+ci(q[0],q[1],8,'#fff3a0','#e0c000',3)).join(''))+G('cv',pa('M96 160Q200 90 304 160Z','rgba(170,150,230,.55)','#8b6bc9',5))+G('bu',el(200,206,20,34,'#3f5f45','#222',5)+ci(200,166,13,'#5a4a3a','#222',4)+el(200,226,17,15,'#fff06a','#e0c000',4)+ln('M182 190L160 178M218 190L240 178M182 208L158 212M218 208L242 212','#222',4)),
 c:[.1,'깜깜한 여름밤, [빛(⺍)]이 깜빡!',1.8,'{덮개(冖)} 아래 숨은 [벌레(虫)]가',3.4,'엉덩이에 등을 켰어요',5.2,'반짝반짝 {반딧불}이에요'],q:[['f',2,'꼬마전구다!'],['f',3.5,'나도 방귀로… 뿡']],e:'불은 안 켜지네',x:4,
 r:()=>{pop('cv',.3);pop('bu',.7);pop('lt',.2);['lt'].forEach(n=>A(n,[1,.2,1,.2,1].map(o=>({opacity:o})),.9,1.7));sh.puls('bu',1.9,.8,.06);s('ding',1.2);s('ding',2);turn('lt',0,2.7,.7);turn('cv',1,3.2,.8);turn('bu',2,3.8,1.2)}}),
寡:Q({b:'gy',p:['violet','ink@326,140','red@326,196'],
 f:()=>G('hs',pa('M96 110L200 46L304 110Z','#8a7ab0','#4a3a6a',5)+ln('M112 112V262M288 112V262','#4a3a6a',7))+G('gm',ppl(170,236,1.2,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('ck',ci(244,220,26,'#ffd9a0','#b3701a',4)+ln('M244 194V246M220 212L268 228','#b3701a',3)),
 c:[.1,'북적이던 [집(宀)]에서 모두 떠나',1.8,'{머리(頁)} 하나만 덩그러니',3.4,'[나눌(分)] 사람도 없는 피자…',5.2,'남은 게 {적어요}'],q:[['@170,104',1.9,'다들 어디 갔지…','#2f78b8'],['f',3.5,'나랑 같이 먹자!']],e:'내가 여덟 조각 먹을게',
 r:()=>{pop('hs',.2);pop('gm',.5);pop('ck',1.5);s('sad',1.8);sf(5,1.8);turn('hs',0,2.7,.7);turn('gm',1,3.2,1);turn('ck',2,4,1)}})
});

/* N1 Part 74 (痢庸坑藍賊搾臼畔唄孔) — 2026-12-22 */
Object.assign(window.KTAKE,{
痢:Q({b:'gr',p:['violet','red@330,120'],
 f:()=>G('gm',ppl(170,256,1.4,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('kn',knf(236,214,1,180))+G('tl',bo(262,150,60,108,'#fff','#5d6976',6)+word(292,196,'화장실','#2f78b8',16)+ci(312,216,4,'#a87400')),
 c:[.1,'상한 우유를 마셨더니 [배탈(疒)]이',1.8,'칼로 {날카롭게(利)} 찌르는 듯해요',3.4,'화장실! 화장실 어디예요!',5.2,'쫙쫙 쏟는 {설사}예요'],q:[['@170,104',1.9,'꾸르르륵…','#2f78b8'],['f',3.4,'저기야, 빨리!']],e:'휴지 여기 있어…',x:4,
 r:()=>{pop('gm',.2);pop('kn',1.5);mv('kn',[[0,0],[-20,0],[0,0],[-20,0],[0,0]],1.7,.9);sh.shake('gm',1.8,.9,4);pop('tl',2);hide('tl',3.1);turn('gm',0,2.7,1.1);turn('kn',1,3.6,1.5)}}),
庸:Q({b:'be',p:['wood','ink@330,100','violet@330,160'],
 f:()=>G('hs',pa('M86 110L190 50L304 104','none','#8a5a2c',11)+ln('M100 106V262','#8a5a2c',11))+G('br',ln('M200 190V110','#a8723e',10)+pa('M186 186H214L208 226L200 236L192 226Z','#333','#111',3))+G('cp',bo(240,190,50,50,'#dff1ff','#2f78b8',9)+pa('M290 200q22 0 22 16t-22 16','none','#2f78b8',6)),
 c:[.1,'우리 [집(广)]에서 아빠가',1.7,'늘 {붓(肀)}으로 일기를 쓰고',3.2,'매일 [쓰는(用)] 컵으로 물 한잔',5.2,'평범해도 {떳떳해요}'],q:[['f',1.9,'오늘도 어제랑 똑같네'],['f',3.5,'그게 좋은 거야']],e:'평범한 게 최고!',
 r:()=>{pop('hs',.2);pop('br',.9);mv('br',[[0,0],[12,6],[-8,0],[10,8],[0,0]],1.3,1.3);pop('cp',1.8);turn('hs',0,2.6,.8);turn('br',1,3.2,.8);turn('cp',2,3.9,1.1)}}),
坑:Q({b:'gr',p:['brown','violet'],
 f:()=>G('hl',pa('M150 180H320L300 200V262H176V200Z','#5a3f28','#3a2618',6)+pa('M190 200H286V262H190Z','#2a1a10'))+G('gf',ln('M236 256V120','#ffd98a',20)+ci(240,108,18,'#ffd98a','#b3701a',4)+ci(246,104,4,'#222')+ln('M230 92v-14M246 92v-14','#b3701a',5)+[150,176,206].map(y=>ci(236,y,5,'#b3701a')).join('')),
 c:[.1,'[흙(土)]을 파고, 또 파고',1.8,'기린 {목(亢)}만큼 깊어졌어요',3.4,'어? 나가는 길이 없네!',5.2,'깊은 {구덩이}예요'],q:[['f',.8,'영차, 영차!'],['f',2.6,'기린 있어요?']],e:'사다리 좀 던져 줘~',x:4,
 r:()=>{grow(0,.2,1);pop('hl',.7);s('thud',.9);s('thud',1.3);fly('gf',[[0,140],[0,0]],1.7,.6);sf(2,2);hide('hl',3);turn('gf',1,3.1,1.4)}}),
藍:Q({b:'wa',p:['leaf','ink'],
 f:()=>G('gs',[130,165,200,235,270].map(x=>H.sprout(x,100,1.1)).join(''),'50% 100%')+G('ey',H.eye(200,150,1.6))+G('cl',pa('M120 196H280V252Q260 240 240 252T200 252T160 252T120 252Z','#fff','#2f5fa8',5))+G('dy',pa('M120 196H280V252Q260 240 240 252T200 252T160 252T120 252Z','#2f6fd0','#1f3f8f',5)),
 c:[.1,'평범한 [풀(艹)] 같은데요',1.8,'가만히 {보면(監)} 신기해요',3.4,'흰 천을 담그니 파랗게!',5.2,'파란 물이 드는 {쪽}이에요'],q:[['f',2.4,'우와, 하늘색이다!']],e:'내 손도 파래졌어',x:2,
 r:()=>{pop('gs',.2);pop('cl',.7);pop('ey',1.3);A('ey',[1,.1,1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.7,.5);pop('dy',2);s('splash',2);hide('cl',2.4);turn('gs',0,2.7,.9);hide('ey',3.1);turn('dy',1,3.4,1.8)}}),
賊:Q({b:'ni',p:['gold','red'],
 f:()=>G('mb',H.money(130,180,1.8))+G('th',ppl(250,256,1.4,'#3a3a46',{x:'<path d="M-22 -68H22V-52H-22Z" fill="#111"/><circle cx="-8" cy="-60" r="4" fill="#fff"/><circle cx="8" cy="-60" r="4" fill="#fff"/>'})+swd(300,220,1,20)),
 c:[.1,'차곡차곡 모은 [돈(貝)]인데',1.8,'{무기(戎)}를 든 검은 그림자가 휙!',3.4,'“꼼짝 마, 다 내놔!”',5.2,'남의 것을 뺏는 {도둑}이에요'],q:[['@250,110',2,'흐흐흐…','#555'],['f',3.4,'경찰 아저씨~!']],e:'그거 장난감 돈인데',x:4,
 r:()=>{pop('mb',.2);fly('th',[[140,0],[60,-10],[0,0]],1.2,.7);s('alert',1.9);sf(5,1.8);turn('mb',0,2.7,1.2);turn('th',1,3.6,1.6)}}),
搾:Q({b:'ye',p:['skin','gold'],
 f:()=>G('lm',el(240,120,44,32,'#ffe14d','#c79a00',5)+ci(286,120,5,'#c79a00')+ln('M214 108q14 -12 30 -8','#fff',5))+G('dr',H.drop(230,176,.9,'#ffe14d')+H.drop(250,190,.9,'#ffe14d'))+G('cp',pa('M200 210H280L270 256H210Z','rgba(210,238,255,.7)','#5d6976',5)),
 c:[.1,'노란 레몬을 [손(扌)]에 쥐고',1.8,'{좁게(窄)}, 더 좁게 꽈아악!',3.4,'한 방울도 남김없이 쭉쭉',5.2,'있는 힘껏 {짜요}'],q:[['f',2,'으라차차!'],['f',3.5,'눈에 튀었다!!']],e:'시다 셔… 윙크 아냐',x:5,
 r:()=>{grow(0,.2,1);pop('lm',.8);pop('cp',.9);A('lm',[[1,1],[.7,1.1],[1,1],[.6,1.1],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.5,1.4);pop('dr',1.7);mv('dr',[[0,-10],[0,20],[0,-10],[0,20]],1.8,1.1);s('splash',2);hide('dr',2.9);hide('cp',3);turn('lm',1,3.1,1.8)}}),
臼:Q({b:'or',p:['stone'],
 f:()=>G('mt',pa('M116 130H284Q276 220 236 236V258H164V236Q124 220 116 130Z','#a9a39a','#5f5a52',7)+el(200,130,84,18,'#6f6a62','#5f5a52',6))+G('ps',ln('M200 20V110','#c98b4f',26)+ln('M200 96V126','#a8723e',32))+G('rc',cloud2(200,122,.6)),
 c:[.1,'가운데가 움푹 파인 돌에',1.7,'쌀을 넣고 [절구]질 쿵덕쿵덕!',3.3,'달나라 토끼처럼 신나게~',5.2,'떡 찧는 {절구}예요'],q:[['f',1.9,'쿵덕! 쿵덕!'],['f',3.4,'인절미 먹자!']],e:'팔 빠지겠다…',x:5,
 r:()=>{pop('mt',.2);pop('rc',.7);pop('ps',1);mv('ps',[[0,0],[0,-26],[0,8],[0,-26],[0,8],[0,0]],1.2,1.5);s('thud',1.7);s('thud',2.3);hide('ps',2.9);hide('rc',2.9);turn('mt',0,3,1.6)}}),
畔:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('fd',H.field(100,110,90,110))+G('fe',H.field(220,110,90,110))+G('rd',pa('M194 90H216L222 262H188Z','#a87a4a','#6a4a2c',5)),
 c:[.1,'넓고 푸른 [밭(田)] 한가운데',1.8,'정확히 {반(半)}으로 길을 내었어요',3.4,'왼쪽은 네 밭, 오른쪽은 내 밭',5.2,'밭 사이 {두둑}이에요'],q:[['f',2,'이 선 넘지 마!'],['f',3.5,'참외가 넘어왔네?']],e:'그럼 내 참외지, 냠',
 r:()=>{pop('fd',.2);pop('fe',.3);sh.drop('rd',1.2);s('thud',1.8);hide('fe',2.7);turn('fd',0,2.7,1);turn('rd',1,3.5,1.5)}}),
唄:Q({b:'pk',p:['red','gold'],
 f:()=>G('sh',H.shell(240,180,1.9))+G('nt',H.note(190,90,38,'#6a45ad')+H.note(300,110,38,'#ee5a4c')),
 c:[.1,'[입(口)]을 동그랗게 벌리고',1.8,'{조개(貝)}껍데기 짝짝 두드리며',3.4,'어깨가 들썩들썩~',5.2,'흥얼대는 {노래}, 염불 소리예요'],q:[['f',1.9,'랄라라~♪'],['f',3.4,'앙코르 받습니다']],e:'조개야, 고생했다',
 r:()=>{grow(0,.2,.9);pop('sh',1);A('sh',[1,.88,1,.88,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.6,1.1);s('tick',1.8);s('tick',2.3);pop('nt',1.8);mv('nt',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1.9,.9);mv('f',[[0,0,0],[0,0,-8],[0,0,8],[0,0,0]],1.9,.9);hide('nt',3);turn('sh',1,3.1,1.7)}}),
孔:Q({b:'or',p:['skin','red'],
 f:()=>G('kd',kid(136,250,1.5,'#ffd34d'))+G('ch',bo(196,96,110,150,'#ffd97a','#c79a2a',12)+[[226,130,13],[270,150,18],[232,190,17],[276,212,11]].map(q=>ci(q[0],q[1],q[2],'#a8723e','#7a4f28',4)).join('')),
 c:[.1,'호기심 많은 [아이(子)]가',1.8,'{굽은(乚)} 손가락을 쏙 넣어 보니',3.4,'어? 안 빠져요!',5.2,'뻥 뚫린 {구멍}이에요'],q:[['@136,110',1.9,'쏘옥~','#a87400'],['f',3.4,'힘껏 당겨 봐!']],e:'뽕! 휴, 빠졌다',x:2,
 r:()=>{pop('kd',.2);pop('ch',.7);mv('kd',[[0,0,0],[24,0,8],[14,0,0],[24,0,8],[0,0,0]],1.5,1.3);s('pop',1.9);turn('kd',0,2.8,1.1);turn('ch',1,3.9,1)}})
});

/* N1 Part 75 (呂拷嬢渓翁廉牙謹瞳湧) — 2026-12-22 */
Object.assign(window.KTAKE,{
呂:Q({b:'ye',p:['gold'],
 f:()=>G('ba',pa('M150 118Q164 102 164 82Q166 48 200 46Q234 48 236 82Q236 102 250 118Z','#ffd34d','#a87400',6)+ci(200,126,9,'#a87400'),'50% 0%')+G('bc',pa('M150 234Q164 218 164 198Q166 164 200 162Q234 164 236 198Q236 218 250 234Z','#ffd34d','#a87400',6)+ci(200,242,9,'#a87400'),'50% 0%')+G('nt',H.note(120,130,40,'#6a45ad')+H.note(280,170,40,'#ee5a4c')),
 c:[.1,'댕~ 종 하나에 종 또 하나',1.7,'[등뼈]처럼 나란히 매달려',3.3,'정해진 음을 정확히 울려요',5.2,'소리의 {법칙}, 음률이에요'],q:[['f',1.9,'댕~ 도!'],['f',3.4,'동~ 솔!']],e:'귀가 멍멍하네',x:4,
 r:()=>{pop('ba',.2);pop('bc',.6);wob('ba',.9,10,1);wob('bc',1.4,10,1);s('ding',.9);s('ding',1.5);pop('nt',1.8);hide('nt',2.8);turn('ba',0,3,1.6);hide('bc',3.4)}}),
拷:Q({b:'gy',p:['skin','violet'],
 f:()=>G('gm',ppl(240,256,1.4,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('fe',pa('M176 210Q190 160 214 176Q200 200 180 214Z','#ffb0d0','#a84a70',4)+ln('M170 222L212 178','#a84a70',4)),
 c:[.1,'[손(扌)]에 든 깃털로 간질간질',1.8,'{생각(考)}한 걸 다 말할 때까지!',3.4,'“으하하, 말할게, 말할게!”',5.2,'다그치며 {쳐서} 캐물어요'],q:[['f',1.9,'과자 어디 숨겼어?'],['@240,96',3.3,'냉장고 뒤에요!','#2f78b8']],e:'이건 재미로만 하기',x:4,
 r:()=>{grow(0,.2,1);pop('gm',.7);pop('fe',1.3);sh.shake('fe',1.7,1.2,6);sh.shake('gm',1.9,1,4);hide('fe',3);turn('gm',1,3.2,1.4)}}),
嬢:Q({b:'pk',p:['pink','violet'],
 f:()=>G('gl',girl(130,256,1.35,'#ff9ac0'))+G('bs',pa('M212 200H308L294 252H226Z','#ffe3a0','#a87400',5)+ci(232,196,15,'#7cc8ff','#2f78b8',4)+ci(258,190,17,'#ff9ac0','#a84a70',4)+ci(286,196,15,'#fff','#8d97a6',4)),
 c:[.1,'상냥한 젊은 [여자(女)]가',1.8,'빨래며 청소며 척척 {도와요(襄)}',3.4,'“이리 주세요, 제가 할게요!”',5.2,'예쁜 {아가씨}예요'],q:[['@130,104',1.9,'제가 들게요!','#c04a78'],['f',3.4,'앗, 반했다…']],e:'누나, 이름이 뭐예요?',
 r:()=>{pop('gl',.2);sh.drop('bs',1.1);mv('gl',[[0,0],[16,0],[0,0]],1.8,.7);s('ding',1.9);turn('gl',0,2.7,1);turn('bs',1,3.4,1.9)}}),
渓:Q({b:'gr',p:['water','leaf'],w:0,
 f:()=>G('mt',mtn(140,190,150,140)+mtn(270,190,140,120),'50% 100%')+G('rv',pa('M196 176Q170 206 210 222T190 262H262Q276 236 246 218T220 176Z','#8ccdf5','#2f78b8',5)),
 c:[.1,'졸졸졸, 맑은 [물(氵)]이',1.8,'{어찌(奚)} 이리 깊은 산골을?',3.4,'가재도 살고 다슬기도 살고',5.2,'산골짜기 {시내}예요'],q:[['f',2,'앗 차가워! 첨벙']],e:'수박 담가 놓자!',x:2,
 r:()=>{pop('mt',.2);pop('rv',.9);A('rv',[.3,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.9,.6);s('splash',1.2);sh.puls('rv',1.7,.8,.05);s('splash',2);grow(0,2.2,.8);hide('rv',2.9);turn('mt',1,3.1,1.7)}}),
翁:Q({b:'sky',p:['violet','wool'],
 f:()=>G('gp',ppl(200,220,1.7,'#8a7ab0',{h:'#e8ebf2',x:'<path d="M-24 -34Q0 -24 24 -34Q26 -4 0 6Q-26 -4 -24 -34Z" fill="#fff" stroke="#8d97a6" stroke-width="4"/>'}))+G('wg',[150,176,224,250].map((x,i)=>pa(`M${x} 170Q${x-14} 206 ${x-6} 246Q${x+14} 214 ${x+8} 172Z`,'#fff','#8d97a6',4)).join('')),
 c:[.1,'누구에게나 [공평한(公)] 할아버지',1.8,'새하얀 {깃털(羽)} 같은 수염이',3.4,'바람에 살랑살랑 날려요',5.2,'지혜로운 {늙은이}예요'],q:[['@200,60',1.9,'허허허, 어서 오렴','#6a45ad'],['f',3.4,'산타 할아버지?!']],e:'선물은요? 없어요?',x:5,
 r:()=>{pop('gp',.2);pop('wg',1.4);wob('wg',1.8,6,1);s('wind',1.9);turn('gp',0,2.7,1);turn('wg',1,3.5,1.5)}}),
廉:Q({b:'be',p:['wood','ink@332,140'],
 f:()=>G('hs',pa('M86 110L190 50L304 104','none','#8a5a2c',11)+ln('M100 106V262','#8a5a2c',11))+G('mn',ppl(180,256,1.25,'#c9b28a',{x:'<path d="M-12 -14h14v14h-14z" fill="#e8d3a8" stroke="#7a5a2a" stroke-width="3"/>'}))+G('gd',H.bag(268,220,1.5,'#ffd34d')+ln('M238 180L298 250M298 180L238 250','#d9302c',8)),
 c:[.1,'작은 [집(广)]에 사는 원님은',1.8,'욕심까지 {겸하지(兼)} 않아요',3.4,'“뇌물은 도로 가져가시오!”',5.2,'깨끗하고 {청렴해요}'],q:[['@180,112',1.9,'필요 없소!','#7a5a2a'],['f',3.5,'그럼 저 주세… 농담!']],e:'나도 간식 나눠야지',
 r:()=>{pop('hs',.2);pop('mn',.6);pop('gd',1.4);s('alert',1.9);sh.shake('gd',1.9,.6,4);hide('gd',2.6);turn('hs',0,2.7,.9);turn('mn',1,3.4,1.7)}}),
牙:Q({b:'pk',p:['wool'],
 f:()=>G('mo',el(200,160,100,86,'#d9486a','#8f1d3a',7))+G('tt',pa('M140 104H260V150Q250 178 236 150Q228 134 220 152Q210 186 200 152Q190 134 182 152Q172 180 158 150Q148 134 140 150Z','#fff','#8d97a6',4)+pa('M148 226H252V190Q240 164 226 190Q214 206 200 180Q186 206 174 190Q160 164 148 190Z','#fff','#8d97a6',4)),
 c:[.1,'“아~” 하고 입을 벌리면',1.7,'위아래로 [맞물린] 게 보여요',3.3,'와그작와그작 잘도 씹죠',5.2,'깊숙이 있는 {어금니}예요'],q:[['f',.8,'아~~~'],['f',2.4,'충치는 없어요!']],e:'윙~ 소리는 싫어…',x:4,
 r:()=>{pop('mo',.2);pop('tt',.4);A('mo',[[1,1],[1,.8],[1,1],[1,.8],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.6,1.1);A('tt',[[1,1],[1,.8],[1,1],[1,.8],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.6,1.1);s('tick',1.8);s('tick',2.3);hide('mo',3.1);turn('tt',0,3,1.6)}}),
謹:Q({b:'be',p:['ink','brown'],o:'GLS',
 f:()=>G('md',pa('M150 240Q170 214 210 224Q250 206 290 226Q320 226 326 262H140Z','#8a6a4a','#5a3f28',5)+el(200,244,12,5,'#5a3f28')+el(256,240,12,5,'#5a3f28'))+G('sh',word(240,130,'쉿!','#d9302c',52)),
 c:[.1,'함부로 내뱉은 [말(言)]은',1.8,'{진흙(堇)}에 찍힌 발자국 같아요',3.4,'지우기가 참 어렵거든요',5.2,'그러니 조심조심 {삼가요}'],q:[['f',1.9,'살금… 살금…'],['f',3.5,'한 번 더 생각하기!']],e:'읍! (입 꾹)',x:4,
 r:()=>{grow(0,.2,1.2);pop('md',.8);mv('f',[[0,0],[-24,-8],[-40,0],[-24,-8],[0,0]],1.6,1.3);s('hop',1.8);pop('sh',1.9);hide('sh',2.9);turn('md',1,3.2,1.9)}}),
瞳:Q({b:'bl',p:['ink','violet'],
 f:()=>G('ey',pa('M166 160Q240 80 316 160Q240 238 166 160Z','#fff','#333',7)+ci(241,158,40,'#5a3a2a','#2a1a10',5)+ci(241,158,24,'#1a1010'))+G('kd',kid(241,176,.6,'#ffd34d')),
 c:[.1,'너의 [눈(目)]을 가만히 보면',1.8,'조그만 {아이(童)}가 서 있어요',3.4,'누구지? 아, 나구나!',5.2,'반짝이는 {눈동자}예요'],q:[['f',2.2,'안녕? 나야 나!']],e:'깜빡하면 사라져',
 r:()=>{grow(0,.2,1);pop('ey',.8);pop('kd',1.7);s('ding',1.8);mv('kd',[[0,0],[0,-4],[0,0],[0,-4],[0,0]],1.9,.9);hide('kd',3);turn('ey',1,3.1,1.9)}}),
湧:Q({b:'wa',p:['water','ink'],
 f:()=>G('ft',pa('M214 256Q222 180 206 130Q180 90 160 126Q170 70 220 84Q238 50 260 84Q312 70 318 126Q296 90 272 130Q258 180 266 256Z','#8ccdf5','#2f78b8',5),'50% 100%')+G('rk',H.stone(196,256,.8)+H.stone(284,256,.8)),
 c:[.1,'바위틈에 고여 있던 [물(氵)]이',1.8,'{용감하게(勇)} 푸슉! 뛰쳐나와',3.4,'하늘까지 닿을 기세예요',5.2,'콸콸 {솟아요}'],q:[['f',1.9,'온천이다아!'],['f',3.4,'달걀 삶아 먹자!']],e:'앗 뜨뜨뜨!',x:4,
 r:()=>{grow(0,.2,1);pop('rk',.4);pop('ft',1.5);A('ft',[.1,.6,1.1,.95,1.05,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.5,1.4);s('splash',1.6);s('splash',2.3);sf(2,1.9);hide('rk',3);turn('ft',1,3.2,1.7)}})
});

/* N1 Part 76 (窯褒醜升殉煩枕劾堕丼) — 2026-12-22 */
Object.assign(window.KTAKE,{
窯:Q({b:'or',p:['violet','red'],
 f:()=>G('kl',pa('M96 262Q96 110 200 96Q304 110 304 262Z','#b8704a','#6a3a1a',7)+pa('M150 262V206Q160 166 200 164Q240 166 250 206V262Z','#3a1a10','#6a3a1a',5))+G('fr',H.flame(178,260,.9)+H.flame(222,260,.9))+G('pt',pa('M180 214Q168 236 184 252H216Q232 236 220 214ZM184 206H216V214H184Z','#dff1ff','#2f78b8',4))+G('ch',bo(250,56,26,56,'#b8704a','#6a3a1a',4)),
 c:[.1,'산비탈에 뚫은 [구멍(穴)] 속에',1.8,'{새끼 양(羔)} 굽듯 불을 지펴',3.4,'그릇이 노릇노릇, 단단하게!',5.2,'도자기 굽는 {가마}예요'],q:[['f',1.9,'고구마도 넣자!'],['f',3.4,'냄새 좋다~']],e:'타기 전에 꺼내야지',x:4,
 r:()=>{pop('kl',.2);pop('ch',.4);pop('pt',.9);pop('fr',1.5);wob('fr',1.7,5,1.2);hide('ch',2.6);hide('pt',2.9);turn('kl',0,2.7,1);turn('fr',1,3.4,1.8)}}),
褒:Q({b:'ye',p:['violet','orange'],a:'CB',ao:'MUST',
 f:()=>G('kd',kid(200,240,1.5,'#ffd34d'))+G('md',ln('M180 176L200 206L220 176','#ee5a4c',9)+ci(200,220,20,'#ffd34d','#a87400',5)+word(200,227,'1','#a87400',20))+G('sr',H.star(120,110,18)+H.star(280,110,18)+H.star(200,70,16)),
 c:[.1,'귀한 [옷(衣)]을 입혀 주고',1.8,'소중히 {지켜(保)} 품어 주며',3.4,'“장하다, 우리 아들!”',5.2,'아낌없이 {기려요}, 칭찬해요'],q:[['a',1.9,'참 잘했어요!','#7a4f28'],['f',3.4,'나도 칭찬해 줘요']],e:'숨쉬기 1등상!',
 r:()=>{pop('kd',.2);fly('md',[[-100,-60],[0,0]],1.2,.6);s('ding',1.8);pop('sr',1.9);hop('a',1.9);hide('sr',2.8);turn('md',0,2.8,1.1);turn('kd',1,3.7,1.4)}}),
醜:Q({b:'vi',p:['violet','ink'],
 f:()=>G('gs',pa('M180 250V150Q182 88 240 86Q300 88 302 150V250L282 234L262 250L240 234L220 250L200 234Z','#e8e0ff','#6a45ad',6)+ln('M210 136l16 12M226 136l-16 12M256 136l16 12M272 136l-16 12','#333',5)+pa('M216 180Q240 160 266 184Q254 200 240 188Q228 202 216 180Z','#8f1d1a')+ci(204,166,11,'#ff9aa8')+ci(280,166,11,'#ff9aa8')),
 c:[.1,'[술(酉)]을 꿀꺽꿀꺽 마시고',1.8,'잔뜩 취한 {귀신(鬼)}이 비틀비틀',3.4,'머리는 산발, 코는 새빨개',5.2,'그 모습이 {추해요}'],q:[['@240,70',1.9,'딸꾹! 한 잔 더~','#6a45ad'],['f',3.4,'하나도 안 무서워']],e:'집에 가서 주무세요',x:4,
 r:()=>{grow(0,.2,1.1);pop('gs',1);mv('gs',[[0,0,0],[-8,0,-10],[10,0,12],[-6,0,-8],[0,0,0]],1.5,1.5);sf(2,1.9);turn('gs',1,3.2,1.9)}}),
升:Q({b:'be',p:['wood'],
 f:()=>G('bx',pa('M110 140L150 116H300L262 140ZM110 140H262V240H110ZM262 140L300 116V212L262 240Z','#c98b4f','#7a4f28',6))+G('rc',pa('M126 138Q196 70 284 122L258 140Z','#fff','#c98b4f',4)+[[170,118],[200,106],[230,112],[210,126],[180,130],[246,126]].map(q=>el(q[0],q[1],5,3,'#e0c9a0')).join('')),
 c:[.1,'시장 할머니의 나무 [되]에',1.7,'쌀을 수북수북 담아요',3.3,'에이, 한 주먹 더!',5.2,'곡식 재는 {되}예요'],q:[['f',1.8,'덤 많이 주세요~'],['f',3.4,'할머니 최고!']],e:'집에 오니 다 흘렸네',x:5,
 r:()=>{pop('bx',.2);sh.drop('rc',1.1);s('pop',1.7);sh.puls('rc',2,.6,.1);hide('rc',3);turn('bx',0,3,1.6)}}),
殉:Q({b:'gy',p:['ink','violet'],
 f:()=>G('tb',pa('M170 262Q176 170 246 166Q316 170 322 262Z','#a9d06a','#4f7f45',6))+G('dg',H.beast(130,250,1,'dog',1))+G('cr',word(246,226,'10일','#4f7f45',26)),
 c:[.1,'주인님의 [죽음(歹)]을 슬퍼하며',1.8,'{열흘(旬)} 동안 곁을 지키다가',3.4,'조용히 따라간 강아지',5.2,'주인을 {따라 죽었어요}'],q:[['f',2,'밥도 안 먹었대…'],['f',3.6,'하늘에서 만났을까']],e:'둘이 산책 중일 거야',x:5,
 r:()=>{pop('tb',.2);pop('dg',.7);pop('cr',1.7);s('sad',1.8);sf(5,1.8);hide('cr',2.8);turn('dg',0,2.7,1.1);turn('tb',1,3.6,1.3)}}),
煩:Q({b:'re',p:['red','violet'],
 f:()=>G('gm',ppl(240,256,1.6,'#7cc8ff',{m:'M-9 -46Q0 -54 9 -46'}))+G('fr',H.flame(214,130,.9)+H.flame(242,124,1.1)+H.flame(270,130,.9)),
 c:[.1,'숙제, 청소, 심부름… 으악!',1.7,'{머리(頁)}에 [불(火)]이 났어요',3.3,'활활, 생각이 꼬리를 물어',5.2,'너무 {번거로워요}!'],q:[['@240,60',1.7,'할 일이 너무 많아!','#a8322a'],['f',3.3,'물 뿌려 줄까?']],e:'그럴 땐 낮잠이지',x:4,
 r:()=>{pop('gm',.2);pop('fr',1.4);wob('fr',1.6,6,1.3);s('alert',1.5);sh.shake('gm',1.7,1,3);turn('fr',0,2.8,1);turn('gm',1,3.5,1.7)}}),
枕:Q({b:'ni',p:['wood','violet'],
 f:()=>G('bd',bo(160,196,160,54,'#cfe6ff','#2f78b8',9)+bo(152,160,14,98,'#a8723e','#6a4a2c',4)+bo(314,160,14,98,'#a8723e','#6a4a2c',4))+G('pl',pa('M176 196Q170 164 196 170Q230 162 262 170Q288 164 282 196Q288 210 262 206H196Q170 210 176 196Z','#fff','#6a45ad',5)),
 c:[.1,'옛날엔 [나무(木)]토막에',1.8,'머리를 기대 {머뭇(冘)}거리다',3.4,'스르르 잠이 들었대요',5.2,'잠잘 때 베는 {베개}예요'],q:[['f',1.9,'딱딱하지 않나?'],['f',3.4,'요즘 건 폭신폭신~']],e:'5분만… 드르렁',x:6,
 r:()=>{grow(0,.2,1);pop('bd',.7);sh.drop('pl',1.2);s('pop',1.8);sf(6,2.2);hide('bd',3);turn('pl',1,3.1,1.5)}}),
劾:Q({b:'gy',p:['brown','red'],a:'CR',ao:'ANG',
 f:()=>G('pg',pig(140,236,1.2))+G('lt',pa('M280 60L304 76L246 230H160Z','rgba(255,240,140,.6)')+pa('M270 50L310 74L298 94L260 70Z','#5d6976','#333',4)),
 c:[.1,'“누가 당근을 다 먹었지?”',1.8,'[돼지(亥)]를 앉혀 놓고',3.4,'{힘(力)}주어 하나하나 물어요',5.2,'죄를 {캐물어요}'],q:[['a',1.9,'바른대로 말해!','#a8322a'],['@140,140',3,'꿀… 맛있었어요','#d6708e']],e:'입가에 묻었잖아',x:2,ax:1,
 r:()=>{pop('pg',.2);pop('lt',1.3);s('alert',1.4);sh.shake('pg',1.9,.8,3);sa(1,1.8);turn('pg',0,2.7,1.2);turn('lt',1,3.8,1.1)}}),
堕:Q({b:'sky',p:['ink','brown'],w:0,
 f:()=>G('cf',pa('M60 262V110H150Q170 150 150 200L164 262Z','#a9a39a','#5f5a52',6))+G('gm',ppl(230,140,1.1,'#ee5a4c',{m:'M-6 -50Q0 -40 6 -50',x:'<path d="M18 -32L34 -58M-18 -32L-34 -58" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'}))+G('gd',pa('M170 262Q190 240 230 244Q280 238 310 262Z','#a87a4a','#6a4a2c',5)),
 c:[.1,'[따라(隋)] 걷던 길이 뚝 끊겨서',1.7,'으아아, 아래로 아래로…',3.3,'{땅(土)}에 철퍼덕!',5.2,'그만 {떨어졌어요}'],q:[['@230,60',1.6,'으아아악!','#a8322a'],['f',3.3,'엉덩이 괜찮아?']],e:'하늘이 빙글빙글…',x:2,
 r:()=>{pop('cf',.2);pop('gd',.4);fly('gm',[[-130,-26],[-60,-60],[0,-30]],.4,.9);mv('gm',[[0,-30,0],[0,40,100],[0,110,180]],1.4,.7,'ease-in');s('thud',2.1);sf(2,1.7);hide('cf',2.7);turn('gm',0,2.7,1.4);turn('gd',1,4,1)}}),
丼:Q({b:'or',p:['wood','orange'],
 f:()=>G('bw',pa('M106 150H294Q288 236 226 244V256H174V244Q112 236 106 150Z','#2f6fa8','#1f3f6f',7)+pa('M112 150Q200 110 288 150Z','#fff','#8a5a2c',4))+G('sp',pa('M156 138Q150 100 200 96Q214 96 216 130Z','#ffb36b','#b3581a',5)+ln('M216 128l20 -8l-6 14','#d9302c',6)),
 c:[.1,'네모난 [우물(井)]에 돌멩이가',1.8,'퐁! 한 {점(丶)} 빠진 것처럼',3.4,'밥 위에 새우튀김을 척!',5.2,'{우물} 같은 덮밥 그릇이에요'],q:[['f',2.1,'새우튀김 덮밥!'],['f',3.6,'곱빼기로요!']],e:'한 그릇 뚝딱!',
 r:()=>{pop('bw',.2);sh.drop('sp',1.3);s('splash',1.9);sf(1,2);hide('sp',2.8);turn('bw',0,2.8,1.3);grow(1,4.1,.6)}})
});

/* N1 Part 77 (租桟惧婿慕罷矯某囚虹) — 2026-12-22 */
Object.assign(window.KTAKE,{
租:Q({b:'ye',p:['leaf','red'],a:'CB',ao:'MUST',
 f:()=>G('rc',H.grain(130,250,1.5))+G('bk',H.bag(216,230,1.3,'#e8c98a')+H.bag(280,230,1.3,'#e8c98a')+H.bag(248,170,1.3,'#e8c98a')),
 c:[.1,'잘 익은 [벼(禾)]를 거뒀더니',1.8,'“한 가마 더! {또(且)} 한 가마!”',3.4,'나라에 내야 할 몫이래요',5.2,'세금으로 내는 {구실}이에요'],q:[['a',1.9,'하나 더 내시오!','#7a4f28'],['f',3.4,'내 밥은 남겨 줘요']],e:'텅 빈 곳간이네…',x:5,
 r:()=>{pop('rc',.2);wob('rc',.6,5,.8);pop('bk',1.5);s('thud',1.6);s('thud',2);sh.shake('bk',1.9,.6,3);turn('rc',0,2.7,1.1);turn('bk',1,3.6,1.3)}}),
桟:Q({b:'sky',p:['wood','brown'],w:0,
 f:()=>G('cf',pa('M60 60H120L132 120L120 180L134 262H60Z','#a9a39a','#5f5a52',6)+pa('M340 60H290L300 130L286 190L298 262H340Z','#a9a39a','#5f5a52',6))+G('br',[0,1,2,3,4].map(i=>bo(122+i*36,170,32,16,'#c98b4f','#7a4f28',4)).join('')+ln('M120 146Q210 170 300 146','#8a5a2c',5)+[0,1,2,3].map(i=>ln(`M${150+i*38} 156V172`,'#8a5a2c',3)).join('')),
 c:[.1,'까마득한 절벽과 절벽 사이',1.8,'[나무(木)]판을 차곡차곡 {쌓아(戋)}',3.4,'아슬아슬 길을 놓았어요',5.2,'벼랑에 걸친 {잔도}예요'],q:[['f',1.9,'아래 보지 마…'],['f',3.4,'봐 버렸다!!']],e:'다리가 후들후들',x:5,
 r:()=>{pop('cf',.2);pop('br',1.3);['tick','tick','tick'].forEach((q,i)=>s(q,1.3+i*.25));sf(5,1.7);wob('br',1.9,3,.9);hide('cf',2.7);grow(0,2.5,.9);turn('br',1,3.3,1.3)}}),
惧:Q({b:'ni',p:['red','iron'],o:'HELM',
 f:()=>G('ar',bo(196,150,96,90,'#8d97a6','#3f4752',10)+ln('M196 180H292M244 150V240','#3f4752',4)+pa('M208 136Q210 96 244 94Q278 96 280 136Z','#8d97a6','#3f4752',6)+bo(222,112,44,10,'#222'))+G('gh',pa('M280 110V74Q282 50 304 50Q326 52 326 76V110L314 102L302 110L292 102Z','#fff','#a78bdc',4)+ci(296,74,4,'#333')+ci(312,74,4,'#333')),
 c:[.1,'귀신의 집에 들어가는 날',1.8,'투구에 갑옷, 다 {갖췄는데도(具)}',3.4,'[마음(忄)]은 덜덜덜…',5.2,'그래도 {두려워요}'],q:[['@304,40',1.7,'까꿍~','#6a45ad'],['f',2.4,'엄마야!!']],e:'한 발짝도 못 가겠어',x:5,
 r:()=>{pop('ar',.3);fly('gh',[[0,-80],[0,0]],1.5,.4);s('alert',1.7);sf(5,1.9);sh.shake('ar',1.9,1.1,5);sh.shake('f',2.2,.8,3);hide('gh',2.9);grow(0,2.6,1);turn('ar',1,3.4,1.5)}}),
婿:Q({b:'pk',p:['pink','ink'],a:'CB',ao:'MUST',
 f:()=>G('gl',girl(150,250,1.2,'#ff9ac0'))+G('by',ppl(256,250,1.25,'#3a4a7a',{x:'<path d="M-9 -34L0 -28L9 -34V-22L0 -28L-9 -22Z" fill="#ee5a4c"/>'}))+G('gf',bo(270,214,44,34,'#ee5a4c','#8f1d1a',5)+ln('M292 214V248M270 230H314','#ffd34d',5)),
 c:[.1,'우리 집 귀한 딸, [여자(女)]와',1.8,'{서로(胥)} 사랑해 맺어진 청년',3.4,'“장인어른, 절 받으세요!”',5.2,'딸의 남편, {사위}예요'],q:[['a',1.9,'흠… 술은 좀 하나?','#7a4f28'],['f',3.4,'씨암탉 잡아야겠네']],e:'사위 사랑은 장모님!',ax:3,
 r:()=>{pop('gl',.2);fly('by',[[120,0],[0,0]],.8,.6);pop('gf',1.6);mv('by',[[0,0,0],[-6,8,-20],[0,0,0]],2,.8);turn('gl',0,2.8,1);hide('gf',3.3);turn('by',1,3.5,1.6)}}),
慕:Q({b:'or',p:['violet','red'],
 f:()=>G('sn',H.sun(200,140,38)+[110,150,250,290].map(x=>H.sprout(x,180,1)).join(''))+G('ht',H.heart(200,226,1.8)),
 c:[.1,'풀숲 너머로 해가 [저물(莫)] 때면',1.8,'{마음(㣺)}에 떠오르는 얼굴…',3.4,'지금쯤 뭐 하고 있을까?',5.2,'애틋하게 {그리워해요}'],q:[['f',2,'할머니 보고 싶다'],['f',3.6,'전화해야지!']],e:'할머니~ 저예요!',x:5,
 r:()=>{pop('sn',.2);mv('sn',[[0,-40],[0,0]],.3,1.4);pop('ht',1.6);sh.puls('ht',1.9,1,.14);sf(5,1.9);turn('sn',0,2.7,1.5);turn('ht',1,3.9,1)}}),
罷:Q({b:'gr',p:['iron','brown'],
 f:()=>G('bw',el(200,220,48,42,'#8a5a3a','#5a3a1a',5)+el(200,228,28,26,'#c9966a')+ci(168,136,14,'#8a5a3a','#5a3a1a',5)+ci(232,136,14,'#8a5a3a','#5a3a1a',5)+ci(200,160,40,'#8a5a3a','#5a3a1a',5)+el(200,174,18,13,'#e8c9a0')+el(200,168,7,5,'#222')+ci(184,154,4,'#222')+ci(216,154,4,'#222')+el(150,210,13,20,'#8a5a3a','#5a3a1a',5)+el(250,210,13,20,'#8a5a3a','#5a3a1a',5))+G('nt',[0,1,2,3,4,5].map(i=>ln(`M${116+i*34} 50V110`,'#5d6976',5)).join('')+[0,1,2].map(i=>ln(`M108 ${54+i*26}H294`,'#5d6976',5)).join('')),
 c:[.1,'힘세고 {능(能)}한 곰이라도',1.8,'[그물(罒)]에 덜컥 걸리면',3.4,'“에이, 오늘은 그만할래”',5.2,'하던 일을 {마쳐요}'],q:[['@200,112',2,'졌다, 졌어…','#7a4f28'],['f',3.4,'꿀 줄게, 가자!']],e:'나도 숙제 그만…?',
 r:()=>{pop('bw',.2);fly('nt',[[0,-110],[0,40],[0,0]],1.2,.7);s('thud',1.7);sh.shake('bw',1.8,.8,5);turn('nt',0,2.7,.9);turn('bw',1,3.4,1.7)}}),
矯:Q({b:'gr',p:['wood','violet'],o:'BAND',
 f:()=>G('ar',ln('M220 250Q290 170 230 70','#a8723e',9)+pa('M230 48L214 80H246Z','#8d97a6','#3f4752',4)+pa('M214 246L200 262M224 252L226 270','none','#ee5a4c',7))+G('as',ln('M250 250V80','#a8723e',9)+pa('M250 52L234 84H266Z','#8d97a6','#3f4752',4)+ln('M238 240L250 252L262 240M238 256L250 268L262 256','#ee5a4c',6)),
 c:[.1,'어라? [화살(矢)]이 휘었네',1.8,'{높이(喬)} 들고 이리 보고 저리 보고',3.5,'꾹꾹 눌러 반듯하게 쫙!',5.2,'곧게 {바로잡아요}'],q:[['f',1.9,'왼쪽으로 조금만…'],['f',3.5,'완벽해!']],e:'내 자세도 펴야지, 쭉',
 r:()=>{pop('ar',.3);mv('ar',[[0,0],[0,-16],[0,-8]],1.6,.6);sf(1,1.8);pop('as',2.4);s('ding',2.4);hide('ar',2.35);grow(0,2.2,1);turn('as',1,3.3,1.8)}}),
某:Q({b:'gr',p:['orange','wood'],
 f:()=>G('tr',ln('M200 262V170','#8a5a2c',20)+ci(160,140,40,'#5fae52','#3f7f35',5)+ci(240,140,40,'#5fae52','#3f7f35',5)+ci(200,116,46,'#5fae52','#3f7f35',5),'50% 100%')+G('fr',[[160,136],[200,104],[240,136],[200,152]].map(q=>ci(q[0],q[1],14,'#ff9a3c','#b3581a',4)).join(''))+G('ps',word(290,100,'???','#d9302c',34)),
 c:[.1,'[달콤한(甘)] 열매가 주렁주렁',1.8,'이 {나무(木)}가 있는 집은…',3.4,'“글쎄, 어디 누구네라던데?”',5.2,'이름 모를 {아무개}네예요'],q:[['f',2,'주인이 누구지?'],['f',3.6,'쉿, 하나만 딸까']],e:'주인 왔다, 튀어!',x:2,
 r:()=>{pop('tr',.2);pop('fr',.7);sh.puls('fr',1,.6,.1);pop('ps',1.8);wob('ps',2,8,.6);hide('ps',2.8);turn('fr',0,2.8,1);turn('tr',1,3.6,1.5)}}),
囚:Q({b:'gy',p:['iron','ink'],
 f:()=>G('gm',ppl(200,236,1.5,'#c9ced8',{m:'M-7 -47Q0 -53 7 -47'}))+G('cg',bo(104,62,190,200,'none','#5d6976',6)+[0,1,2,3,4].map(i=>ln(`M${136+i*32} 62V262`,'#5d6976',7)).join('')),
 c:[.1,'나쁜 짓을 한 {사람(人)}이',1.8,'사방 [울타리(囗)] 안에 철컹!',3.4,'“반성할게요, 꺼내 줘요…”',5.2,'감옥에 {가둬요}'],q:[['f',2,'그러게 왜 그랬어'],['@200,50',3.2,'배고파서 그만…','#5d6976']],e:'콩밥 맛있게 드세요',
 r:()=>{pop('gm',.2);sh.drop('cg',1.2);s('thud',1.8);sh.shake('gm',2,.7,4);turn('cg',0,2.8,1.3);turn('gm',1,3.9,1.1)}}),
虹:Q({b:'sky',p:['leaf','red'],w:0,
 f:()=>G('rb',['#ee5a4c','#ff9a3c','#ffd34d','#8ccb6c','#7cc8ff','#a78bdc'].map((c,i)=>`<path d="M${70+i*13} 250A${130-i*13} ${150-i*13} 0 0 1 ${330-i*13} 250" fill="none" stroke="${c}" stroke-width="13"/>`).join(''),'50% 100%')+G('cl',H.cloud(110,240,.9)+H.cloud(290,240,.9))+G('gm',ppl(200,256,.9,'#ffd34d',{h:'#a8723e'})),
 c:[.1,'비 그친 하늘을 보세요!',1.8,'{장인(工)}이 붓으로 쓱쓱 그린 듯',3.4,'[용(虫)]처럼 길게 뻗은',5.2,'일곱 빛깔 {무지개}예요'],q:[['f',1.3,'우와아아!'],['f',3,'소원 빌어야지!']],e:'끝에 가면 보물이?',x:3,
 r:()=>{pop('cl',.2);pop('rb',.6);A('rb',[.1,.6,1].map(k=>({opacity:1,transform:`scale(${k})`})),.6,1);s('ding',1.2);sf(3,1.3);pop('gm',1.7);hide('cl',2.8);turn('rb',0,2.8,1.3);turn('gm',1,3.9,1)}})
});

/* N1 Part 78 (泌漸膳蚊厄藻嫡呪斬怨) — 2026-12-22 */
Object.assign(window.KTAKE,{
泌:Q({b:'be',p:['water','red'],
 f:()=>G('pt',pa('M190 120H290Q312 180 286 240H194Q168 180 190 120Z','#c98b4f','#7a4f28',6)+bo(184,106,112,16,'#a8723e','#7a4f28',7)+ln('M250 170l-12 18l14 12l-10 20','#5a3a1a',5))+G('dr',H.drop(244,232,.9)+H.drop(262,246,.7)),
 c:[.1,'금이 간 항아리에 [물(氵)]을 담으면',1.8,'{반드시(必)} 새어 나와요',3.4,'똑… 똑… 또로록',5.2,'조금씩 {스며} 나와요'],q:[['f',2,'두꺼비야, 막아 줘!'],['f',3.5,'아니, 난 개구리야']],e:'엉덩이로 막아 볼까',
 r:()=>{grow(0,.2,1);pop('pt',.8);pop('dr',1.7);mv('dr',[[0,-14],[0,12],[0,-14],[0,12]],1.8,1.2);s('splash',2);s('splash',2.6);hide('dr',3);turn('pt',1,3.1,1.5)}}),
漸:Q({b:'wa',p:['water','stone'],
 f:()=>G('rk',pa('M176 250L190 130L236 90L290 116L316 180L306 250Z','#a9a39a','#5f5a52',6))+G('nt',pa('M176 250L190 190Q220 200 214 170Q230 140 262 146L300 150L316 190L306 250Z','#c4beb4','#5f5a52',6)),
 c:[.1,'철썩철썩, 약한 [물(氵)]인데도',1.8,'큰 바위를 {베어(斬)} 내듯',3.4,'날마다 조금씩, 조금씩…',5.2,'{점점} 작아졌어요'],q:[['f',2,'백 년째 구경 중'],['f',3.5,'물이 이겼다!']],e:'내 군것질도 점점…',
 r:()=>{grow(0,.2,1);pop('rk',.6);s('splash',1.4);sh.shake('rk',1.4,.4,3);pop('nt',1.9);s('splash',1.9);hide('rk',2);s('splash',2.5);turn('nt',1,3.1,1.9)}}),
膳:Q({b:'or',p:['skin','orange'],
 f:()=>G('tb',el(244,206,76,20,'#a8723e','#6a4a2c',6)+ln('M190 218V256M298 218V256','#6a4a2c',9))+G('ds',H.bowl(206,192,.55)+pa('M190 184Q206 164 222 184Z','#fff','#8a5a2c',3)+el(252,196,26,8,'#fff','#8d97a6',4)+H.fish(252,188,.7)+H.bowl(298,196,.45)),
 c:[.1,'지글지글 구운 [고기(月)]에',1.8,'{좋은(善)} 것만 골라 담아서',3.4,'상다리가 휘어지겠어요!',5.2,'맛깔난 {반찬}이에요'],q:[['f',1.9,'잘 먹겠습니다!'],['f',3.4,'밥 한 공기 더!']],e:'당근은 살짝 옆으로…',
 r:()=>{grow(0,.2,1.1);pop('tb',.9);sh.drop('ds',1.3);s('pop',1.9);sf(2,1.9);hide('tb',3);turn('ds',1,3.1,1.9)}}),
蚊:Q({b:'ni',p:['ink','violet'],
 f:()=>G('mk',`<g transform="translate(240 140) scale(1.7)">`+el(0,6,8,22,'#5a5f7a','#222',3)+ci(0,-22,9,'#5a5f7a','#222',3)+ln('M0 -30V-50','#222',3)+el(-22,-4,20,8,'rgba(220,235,255,.8)','#8d97a6',2)+el(22,-4,20,8,'rgba(220,235,255,.8)','#8d97a6',2)+ln('M-6 14L-22 34M6 14L22 34M-7 4L-26 20M7 4L26 20','#222',2)+ci(-4,-24,2,'#fff')+ci(4,-24,2,'#fff')+'</g>'),
 c:[.1,'앵~ 밤마다 찾아오는 [벌레(虫)]',1.8,'{글자(文)}만큼 쪼끄매서',3.4,'불을 켜면 감쪽같이 사라져요',5.2,'얄미운 {모기}예요'],q:[['@240,64',1.8,'애애앵~♪','#5a5f7a'],['f',3.4,'짝! …놓쳤다']],e:'벅벅, 열 군데 물렸어',x:5,
 r:()=>{fly('mk',[[100,-60,0],[-60,20,-20],[40,-30,20],[-20,10,-10],[0,0,0]],.2,1.7);s('wind',.4);s('wind',1.2);sf(4,1.6);grow(0,1.9,1);turn('mk',1,3.1,1.5)}}),
厄:Q({b:'gy',p:['stone','red'],w:0,
 m:()=>G('cf',pa('M70 262V62H260Q180 90 150 130Q120 180 118 262Z','#a9a39a','#5f5a52',6)),
 f:()=>G('gm',ppl(226,256,1.2,'#ee5a4c',{m:'M-7 -47Q0 -53 7 -47'}),'50% 100%')+G('rk',H.stone(200,110,.8)+H.stone(250,90,.7)+H.stone(284,120,.6)),
 c:[.1,'비를 피해 [벼랑(厂)] 밑에 갔더니',1.8,'우르르! 몸을 {웅크렸어요(㔾)}',3.4,'신발도 잃고, 지갑도 잃고…',5.2,'오늘은 {재앙}의 날이에요'],q:[['@226,130',1.9,'왜 나만 이래!','#a8322a'],['f',3.4,'네잎클로버 줄게']],e:'하늘에서 돌이 내려와',x:2,
 r:()=>{pop('cf',.2);pop('gm',.5);sh.drop('rk',1.2);s('thud',1.8);A('gm',[1,.75,.75].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.5,.4);sh.shake('gm',2,.7,4);hide('rk',2.7);turn('cf',0,2.7,1);turn('gm',1,3.6,1.4)}}),
藻:Q({b:'wa',p:['leaf','water'],
 f:()=>G('wd',[130,170,210,250,290].map((x,i)=>ln(`M${x} 262q-18 -30 0 -60t0 -60${i%2?'t0 -30':''}`,'#4f9f45',11)).join(''),'50% 100%')+G('fs',H.fish(170,130,.9)+H.fish(250,170,.9,'#ffd34d'))+G('bb',[[140,90,8],[220,70,11],[280,100,7],[200,110,6]].map(q=>ci(q[0],q[1],q[2],'rgba(220,240,255,.7)','#6fb6e8',3)).join('')),
 c:[.1,'물속에서 자라는 [풀(艹)]은',1.8,'하루 종일 {씻어요(澡)}, 살랑살랑',3.5,'물고기들의 놀이터죠',5.2,'흔들흔들 {마름}, 물풀이에요'],q:[['f',2,'수영하다 발에 감겼어'],['f',3.7,'간지러워!']],e:'미역국 생각난다',
 r:()=>{pop('wd',.2);wob('wd',.6,5,2);pop('fs',.9);mv('fs',[[0,0],[30,0],[0,0]],1.2,1.5);pop('bb',1.6);mv('bb',[[0,20],[0,-14]],1.7,1);s('splash',1.7);hide('fs',2.7);turn('bb',0,2.7,.8);turn('wd',1,3.3,1.9)}}),
嫡:Q({b:'pk',p:['pink','violet'],a:'CB',ao:'MUST',
 f:()=>G('gl',girl(140,256,1.4,'#d9486a')+ln('M116 156H164','#ffd34d',7))+G('hs',H.house(256,250,1.05)),
 c:[.1,'혼례를 올린 [여자(女)]가',1.8,'집안의 든든한 {밑동(啇)}이 되어',3.4,'살림을 척척 이끌어요',5.2,'정식 부인, {정실}이에요'],q:[['a',1.9,'부인 말이 다 맞소','#7a4f28'],['f',3.4,'이 집 대장이셔!']],e:'그게 평화의 비결이지',ax:4,
 r:()=>{pop('hs',.2);pop('gl',.6);s('ding',.8);mv('gl',[[0,0],[0,-8],[0,0]],1.8,.6);turn('gl',0,2.7,1);turn('hs',1,3.5,1.6)}}),
呪:Q({b:'vi',p:['red','ink'],
 f:()=>G('mo',el(120,130,28,34,'#5a1a5a','#2a0a2a',6))+G('gm',ppl(246,256,1.45,'#4a3a6a',{x:'<path d="M-30 -62L0 -112L30 -62Z" fill="#4a3a6a" stroke="#2a1a4a" stroke-width="4"/>'}))+G('sp',word(190,90,'수리수리','#8b3ab0',24)+H.star(300,90,12,'#c3a2f5')+H.star(180,190,10,'#c3a2f5')),
 c:[.1,'[입(口)]으로 중얼중얼…',1.8,'{맏이(兄)}가 이상한 주문을 외워요',3.4,'“시험 문제야, 쉬워져라!”',5.2,'간절히 {빌어요}'],q:[['f',2,'나한테 하는 거야?'],['f',3.6,'그 시간에 공부를…']],e:'앗, 머리에 뿔이!',x:2,
 r:()=>{pop('mo',.2);sh.puls('mo',.6,1.6,.15);pop('gm',.8);pop('sp',1.6);sh.puls('sp',1.8,.8,.08);s('wind',1.7);hide('sp',2.8);turn('mo',0,2.7,.9);turn('gm',1,3.3,1.4)}}),
斬:Q({b:'re',p:['brown','iron'],
 f:()=>G('ct',bo(90,170,110,50,'#c98b4f','#7a4f28',6)+ci(116,232,24,'none','#5a3a1a',7)+ci(176,232,24,'none','#5a3a1a',7)+ln('M200 196H226','#7a4f28',8))+G('lg',ln('M100 150H196','#a8723e',26)+ci(196,150,13,'#e8c9a0','#7a4f28',4))+G('ax',H.axe(270,130,1.7,20)),
 c:[.1,'통나무를 실은 [수레(車)] 위로',1.8,'{도끼(斤)}를 번쩍 들어 올려',3.4,'얍! 단번에 두 동강!',5.2,'싹둑 {베었어요}'],q:[['f',1.9,'조심조심!'],['f',3.4,'장작 완성!']],e:'수레까지 베면 어떡해',x:2,
 r:()=>{pop('ct',.2);pop('lg',.4);pop('ax',1);mv('ax',[[0,0,0],[20,-30,30],[-60,10,-50],[0,0,0]],1.6,.8);s('thud',2.1);sh.shake('lg',2.1,.4,5);hide('lg',2.7);turn('ct',0,2.8,1.2);turn('ax',1,3.8,1.2)}}),
怨:Q({b:'ni',p:['violet','red'],
 f:()=>G('bd',H.bed(200,160,1.2))+G('gm',`<g transform="rotate(80 200 116)">`+ppl(200,130,1,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'})+'</g>')+G('ht',H.heart(200,226,1.7,'#8b6bc9')),
 c:[.1,'이리 [뒤척(夗)], 저리 뒤척',1.8,'분한 {마음(心)}에 잠이 안 와요',3.4,'“두고 봐, 절대 안 잊어!”',5.2,'밤새도록 {원망해요}'],q:[['f',2,'벌써 새벽 세 시야'],['f',3.6,'그냥 용서하고 자자']],e:'내일 되면 까먹겠지',x:4,
 r:()=>{pop('bd',.2);pop('gm',.4);mv('gm',[[0,0,0],[-10,-4,-14],[10,-4,14],[-10,-4,-14],[0,0,0]],.9,1.6);pop('ht',1.7);sh.shake('ht',1.9,.8,4);hide('bd',2.7);turn('gm',0,2.8,1);turn('ht',1,3.7,1.1)}})
});

/* N1 Part 79 (串嚇凸腫韻霜餅硝箸勅) — 2026-12-22 */
Object.assign(window.KTAKE,{
串:Q({b:'or',p:['orange'],
 f:()=>G('sk',ln('M200 36V272','#c98b4f',9)+ci(200,96,36,'#ffb0c0','#d6507a',5)+ci(200,160,36,'#fff','#8d97a6',5)+ci(200,224,36,'#a9d88a','#4f7f45',5)),
 c:[.1,'말랑말랑 경단을 하나, 둘',1.7,'기다란 [꼬치]에 쏙쏙!',3.3,'달콤한 소스도 발라 볼까?',5.2,'줄줄이 {꿰었어요}'],q:[['f',1.9,'당고당고~'],['f',3.4,'위에 건 내 거!']],e:'막대기만 남았네',x:4,
 r:()=>{sh.drop('sk',.2);s('pop',.8);s('pop',1.2);s('pop',1.6);wob('sk',1.9,6,.9);turn('sk',0,3,1.7)}}),
嚇:Q({b:'re',p:['red','red'],
 f:()=>G('mo',el(110,146,24,32,'#8f1d1a','#5a1010',6)+el(110,164,14,9,'#ff8fae'))+G('fc',ci(240,150,60,'#ee5a4c','#8f1d1a',6)+ln('M206 122l26 14M274 122l-26 14','#5a1010',7)+ci(222,146,6,'#222')+ci(258,146,6,'#222')+pa('M214 180Q240 164 266 180V190Q240 178 214 190Z','#5a1010')+ln('M190 84q-10 -14 0 -26M290 84q10 -14 0 -26','#c4ccd6',7)),
 c:[.1,'[입(口)]을 크게 벌려 버럭!',1.8,'얼굴이 {붉으락(赫)}푸르락',3.4,'“누가 내 라면 먹었어!!”',5.2,'무섭게 {성내요}'],q:[['f',1.9,'히이익!'],['f',3.4,'국물은 남겼는데…']],e:'새로 끓여 올게요!',x:5,
 r:()=>{pop('mo',.2);sh.puls('mo',.7,1.6,.15);pop('fc',1.1);sh.shake('fc',1.8,1,6);s('alert',1.8);sf(5,1.9);turn('mo',0,2.7,.8);turn('fc',1,3.2,1.9)}}),
凸:Q({b:'sky',p:['stone'],
 f:()=>G('bk',pa('M110 256V160H164V70H236V160H290V256Z','#d9a878','#8a5a3a',7)+ln('M110 208H290M164 160H236M164 114H236M200 208V256M150 160V208M250 160V208','#8a5a3a',4),'50% 100%'),
 c:[.1,'블록을 차곡차곡 쌓았더니',1.7,'[가운데만 솟은] 모양!',3.3,'시상대 1등 자리 같죠?',5.2,'위로 {볼록해요}'],q:[['f',1.9,'내가 1등 자리!'],['f',3.4,'만세!']],e:'내 배도 볼록하지',x:3,
 r:()=>{pop('bk',.2);A('bk',[.4,1.1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.9,.7);s('pop',1.1);mv('f',[[0,0],[-60,-120],[-146,-184],[-146,-184],[-60,-120],[0,0]],1.6,1.4);s('hop',1.7);sf(3,2);turn('bk',0,3.1,1.5)}}),
腫:Q({b:'pk',p:['skin','red'],
 f:()=>G('ck',pa('M180 200Q180 110 246 104Q312 110 312 200Q300 240 246 242Q192 240 180 200Z','#f7d0aa','#c98b4f',6)+ci(224,170,5,'#222')+ci(262,170,5,'#222')+pa('M232 206Q244 196 256 206','none','#a8322a',5))+G('bp',ci(290,150,24,'#ff7a7a','#c0392b',5)+ci(284,142,6,'#ffd0d0')),
 c:[.1,'벌에 쏘인 [몸(月)] 한쪽이',1.8,'{무겁게(重)} 부어올랐어요',3.4,'빵빵, 욱신욱신…',5.2,'퉁퉁 부은 {종기}예요'],q:[['f',2.1,'혹이 두 개였어?'],['f',3.6,'만지지 마!']],e:'호~ 해 줄게',x:4,
 r:()=>{grow(0,.2,1.1);pop('ck',.8);pop('bp',1.6);A('bp',[.5,.8,1.1,1.4].map(k=>({opacity:1,transform:`scale(${k})`})),1.6,1);s('sad',2);hide('bp',3);turn('ck',1,3.1,1.7)}}),
韻:Q({b:'vi',p:['violet','gold'],
 f:()=>G('dr',pa('M92 120H176V196Q134 214 92 196Z','#ee5a4c','#8f1d1a',6)+el(134,120,42,15,'#fff6dd','#8f1d1a',5))+G('wv',[0,1,2].map(i=>ln(`M${200+i*34} ${130-i*14}q${14+i*4} 30 0 ${60+i*28}`,'#e0a800',9)).join('')),
 c:[.1,'둥~ 북을 치면 [소리(音)]가',1.8,'{줄줄이(員)} 따라 나와요',3.4,'둥~ 두웅~ 두우웅~',5.2,'길게 남는 {운}, 여운이에요'],q:[['f',2,'~웅~ ~웅~'],['f',3.5,'라임이 살아 있네!']],e:'오예, 랩 해 볼까',
 r:()=>{pop('dr',.2);s('thud',.9);sh.shake('dr',.9,.4,4);pop('wv',1.3);A('wv',[1,.3,1,.4,1].map(o=>({opacity:o})),1.6,1.5);s('ding',1.5);s('ding',2.1);turn('dr',0,2.8,1.1);turn('wv',1,3.7,1.5)}}),
霜:Q({b:'bl',p:['water','leaf'],
 f:()=>G('cl',H.cloud(200,80,1.5)+H.snow(8))+G('lf',[[140,220],[200,200],[260,220]].map(q=>pa(`M${q[0]-34} ${q[1]+20}Q${q[0]-20} ${q[1]-26} ${q[0]+34} ${q[1]-22}Q${q[0]+26} ${q[1]+20} ${q[0]-34} ${q[1]+20}Z`,'#a9d88a','#4f7f45',4)+ln(`M${q[0]-34} ${q[1]+20}L${q[0]+18} ${q[1]-12}`,'#4f7f45',3)+[[-10,0],[8,-8],[2,8],[18,-2]].map(p=>H.spark(q[0]+p[0],q[1]+p[1],7,'#fff')).join('')).join('')),
 c:[.1,'밤새 내린 [비(雨)]가 꽁꽁 얼어',1.8,'풀잎과 {서로(相)} 꼭 붙었어요',3.4,'아침 햇살에 반짝반짝!',5.2,'하얀 {서리}예요'],q:[['f',1.9,'으으, 발 시려'],['f',3.4,'설탕 뿌린 줄!']],e:'핥으면 혀가 붙… 읍!',x:2,
 r:()=>{pop('cl',.2);pop('lf',.9);sh.puls('lf',1.9,.8,.05);s('ding',1.9);turn('cl',0,2.7,1.1);turn('lf',1,3.6,1.6)}}),
餅:Q({b:'or',p:['wool','orange'],a:'C3',
 f:()=>G('mc',el(210,190,44,28,'#fff','#c98b4f',5)+el(276,196,40,26,'#ffd5de','#d6708e',5)+el(244,164,42,27,'#d9efc4','#6f9f55',5)),
 c:[.1,'김이 모락모락 [밥(食)]알을',1.8,'쿵덕쿵덕 {아울러(并)} 뭉쳐서',3.4,'동글동글 빚어요',5.2,'쫀득쫀득 {떡}이에요'],q:[['a',1.9,'콩고물 듬뿍!','#a87400'],['f',3.4,'쭈우우욱~']],e:'목 막혀… 물, 물!',x:2,
 r:()=>{grow(0,.2,1.3);sh.drop('mc',1.3);A('mc',[[1,1],[1.15,.8],[1,1],[1.15,.8],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.9,1);s('thud',2);s('thud',2.4);turn('mc',1,3.2,1.6)}}),
硝:Q({b:'gy',p:['stone','red'],
 f:()=>G('fw',ln('M242 256V160','#a8723e',7)+bo(222,150,40,70,'#ee5a4c','#8f1d1a',6)+pa('M216 150L242 112L268 150Z','#ffd34d','#a87400',5))+G('bm',boom(242,100,56,'#ffd34d')+H.star(180,70,12,'#ee5a4c')+H.star(304,70,12,'#7cc8ff')+H.star(300,140,10,'#8ccb6c')),
 c:[.1,'하얀 가루가 나오는 [돌(石)]인데',1.8,'소금을 {닮았지만(肖)} 먹으면 안 돼',3.5,'불을 붙이면 펑펑!',5.2,'불꽃놀이 재료, {초석}이에요'],q:[['f',1.9,'짭짤하려나?'],['f',3.5,'안 먹길 잘했다!!']],e:'피유우웅~ 펑!',x:2,
 r:()=>{grow(0,.2,1);pop('fw',.9);mv('fw',[[0,0],[0,-10],[0,0]],1.6,.4);pop('bm',2.1);s('thud',2.2);sf(2,2.2);hide('bm',3);turn('fw',1,3.2,1.5)}}),
箸:Q({b:'or',p:['leaf','red'],
 f:()=>G('bb',H.bamboo(130,120,80)+H.bamboo(190,120,84)+H.bamboo(250,120,80))+G('bw',H.bowl(200,240,1.5)+pa('M150 224Q200 170 250 224Z','#ffe9b8','#8a5a2c',4))+G('ck',ln('M300 120L216 210M320 134L230 214','#8a5a2c',8)),
 c:[.1,'곧은 [대나무(竹)]를 깎아서',1.8,'{사람(者)}이 두 손가락으로 척!',3.4,'국수도 콩도 문제없어요',5.2,'집어 먹는 {젓가락}이에요'],q:[['f',2,'후루룩, 후루룩!'],['f',3.5,'콩 집기 도전!']],e:'또르르… 포크 주세요',x:5,
 r:()=>{pop('bb',.2);pop('bw',.8);pop('ck',1.4);mv('ck',[[0,0],[14,-20],[0,0],[14,-20],[0,0]],1.7,1);s('tick',1.9);s('tick',2.4);turn('bb',0,2.7,1);hide('ck',3);turn('bw',1,3.5,1.6)}}),
勅:Q({b:'ye',p:['wood','red'],a:'CB',ao:'CROWN',
 f:()=>G('sc',`<g transform="rotate(-8 200 150)">`+bo(110,106,180,76,'#fff6dd','#a87400',6)+bo(98,96,16,96,'#c98b4f','#7a4f28',5)+bo(286,96,16,96,'#c98b4f','#7a4f28',5)+word(200,156,'어명이오','#8f1d1a',30)+'</g>')+G('st',bo(246,170,40,40,'#d9302c','#8f1d1a',5)+word(266,199,'王','#fff',26)),
 c:[.1,'돌돌 [묶은(束)] 두루마리에',1.8,'{힘(力)}주어 도장을 쾅!',3.4,'“여봐라, 당장 시행하라!”',5.2,'임금님의 명령, {칙서}예요'],q:[['a',1.9,'일요일은 쉬어라!','#a87400'],['f',3.4,'임금님 만세!!']],e:'매일 일요일로 해 줘요',x:3,ax:1,
 r:()=>{pop('sc',.3);A('sc',[.1,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.3,.7);sh.drop('st',1.4);s('thud',2);sf(3,2.6);turn('sc',0,2.8,1.2);turn('st',1,3.8,1)}})
});

/* N1 Part 80 (棺儒斑摯愁楼眉薪堆褐) — 2026-12-22 */
Object.assign(window.KTAKE,{
棺:Q({b:'gy',p:['wood','violet'],
 f:()=>G('bx',pa('M176 130L214 96H276L312 130L290 252H198Z','#a8723e','#5a3a1a',7)+ln('M244 126V200M222 150H266','#ffd34d',8))+G('fw',flw(200,250,12,'#fff')+flw(244,256,12,'#ffe3ec')+flw(288,250,12,'#fff')),
 c:[.1,'좋은 [나무(木)]로 정성껏 짠 상자',1.8,'{벼슬(官)}아치도 마지막엔 여기에',3.4,'꽃을 놓고 인사드려요',5.2,'편히 누이는 {관}이에요'],q:[['f',2,'고생 많으셨어요'],['f',3.6,'…달그락?!']],e:'쥐였네, 깜짝이야',x:5,
 r:()=>{grow(0,.2,1.1);pop('bx',.9);pop('fw',1.7);mv('f',[[0,0,0],[0,6,-18],[0,0,0]],1.9,.9);sf(5,1.8);hide('fw',3);turn('bx',1,3.1,1.6)}}),
儒:Q({b:'be',p:['ink','violet'],
 f:()=>G('gm',ppl(140,256,1.35,'#5a7ab0',{x:'<path d="M-30 -66H30M-18 -68V-98H18V-68" fill="#222" stroke="#222" stroke-width="7" stroke-linecap="round"/><path d="M-8 -40Q0 -20 8 -40" fill="#8d97a6"/>'}))+G('bk',[0,1,2,3].map(i=>bo(220+(i%2)*6,220-i*26,84,24,['#7cc8ff','#ffd34d','#a9d88a','#ff9ac0'][i],'#6a4a2c',4)).join('')),
 c:[.1,'갓을 쓴 점잖은 [사람(亻)]은',1.8,'세상에 {쓰일(需)} 공부를 해요',3.4,'“하늘 천, 땅 지~”',5.2,'글 읽는 {선비}예요'],q:[['@140,100',1.9,'에헴, 공자 왈…','#5a7ab0'],['f',3.4,'맹자 왈, 졸려…']],e:'하늘 천 따 지… 쿨',x:6,
 r:()=>{pop('gm',.2);sh.drop('bk',1);s('thud',1.6);mv('gm',[[0,0,0],[0,0,-6],[0,0,6],[0,0,0]],1.8,.9);turn('gm',0,2.7,1);turn('bk',1,3.5,1.9)}}),
斑:Q({b:'gr',p:['gold','orange@336,150'],
 f:()=>G('lp',H.beast(200,240,1.8,'dog')+[[150,190,9],[176,206,8],[200,186,9],[222,204,7],[166,176,6],[190,214,6]].map(q=>ci(q[0],q[1],q[2],'#7a4f28')).join('')),
 c:[.1,'[구슬(王)] 사이사이로',1.8,'{무늬(文)}가 콕콕 찍힌 것처럼',3.4,'점박이 강아지 등장!',5.2,'알록달록 {얼룩}이에요'],q:[['f',1.9,'점이 몇 개지?'],['f',3.4,'하나, 둘… 움직이지 마!']],e:'나도 점 하나 있어',
 r:()=>{pop('lp',.3);mv('lp',[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.3,1.2);s('hop',1.4);s('hop',2);turn('lp',0,2.7,1.4);grow(1,3.9,.9)}}),
摯:Q({b:'pk',p:['violet','skin'],a:'C2',
 f:()=>G('bq',pa('M176 160L156 80M200 160V66M224 160L244 80','none','#4f9f45',7)+flw(156,76,17,'#ff9ac0')+flw(200,60,19,'#ffd34d')+flw(244,76,17,'#c3a2f5')+pa('M164 150H236L214 200H186Z','#fff6dd','#a87400',5))+G('hd',H.hand(150,224,1.2,60)+`<g transform="translate(400 0) scale(-1 1)">`+H.hand(150,224,1.2,60)+'</g>'),
 c:[.1,'꽃다발을 꼭 [잡고(執)] 섰어요',1.8,'두 {손(手)}을 모아 내밀며',3.4,'“진심으로 좋아합니다!”',5.2,'마음까지 꼭 {잡아요}'],q:[['f',2,'바, 받아 주세요'],['a',3.4,'어머, 고마워~','#c04a78']],e:'콩닥콩닥콩닥',ax:3,
 r:()=>{pop('bq',.3);pop('hd',1.3);sh.puls('hd',1.8,.8,.08);sf(1,1.9);s('ding',2);turn('bq',0,2.7,1.4);turn('hd',1,3.8,1.1)}}),
愁:Q({b:'or',p:['orange','violet'],
 f:()=>G('mp',H.maple(130,90,1.4)+H.maple(200,70,1.7)+H.maple(270,100,1.4))+G('ht',H.heart(200,224,1.9,'#8b6bc9')),
 c:[.1,'낙엽 지는 [가을(秋)]이 오면',1.8,'괜히 {마음(心)}이 싱숭생숭',3.4,'하아… 한숨만 나와요',5.2,'쓸쓸한 {근심}이에요'],q:[['f',1.9,'인생이란 뭘까…'],['f',3.5,'군고구마 냄새다!']],e:'근심 끝! 냠냠',x:5,
 r:()=>{fly('mp',[[-20,-120,-20],[20,-60,20],[0,0,0]],.2,1.2);s('wind',.4);pop('ht',1.6);sf(5,1.8);s('sad',1.9);mv('mp',[[0,0],[6,6],[-6,8],[0,0]],1.6,1);turn('mp',0,2.7,1.2);turn('ht',1,3.7,1.1)}}),
楼:Q({b:'sky',p:['wood','red'],
 f:()=>G('tw',[0,1,2].map(i=>bo(206+i*8,196-i*58,76-i*16,44,'#ee5a4c','#8f1d1a',4)+pa(`M${184+i*10} ${196-i*58}Q244 ${166-i*58} ${304-i*10} ${196-i*58}Z`,'#6b7688','#333',4)+bo(236,206-i*58,16,22,'#ffd98a','#8f1d1a',3)).join('')+bo(196,240,96,16,'#a9a39a','#5f5a52',4),'50% 100%'),
 c:[.1,'튼튼한 [나무(木)] 기둥 위에',1.8,'{별(娄)}에 닿을 듯 층층이 쌓아',3.4,'마을이 한눈에 보여요',5.2,'높다란 {다락}집이에요'],q:[['f',2.1,'엘리베이터는요?']],e:'헉헉… 3층까지 왔어',x:5,
 r:()=>{grow(0,.2,1);pop('tw',1);A('tw',[.3,.65,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1,1);['thud','thud','thud'].forEach((q,i)=>s(q,1.1+i*.35));turn('tw',1,3.1,1.7)}}),
眉:Q({b:'pk',p:['brown'],
 f:()=>G('ey',H.eye(150,170,1.7)+H.eye(256,170,1.7))+G('bw',pa('M100 118Q150 76 196 112Q150 100 104 130Z','#3a2a20','#222',4)+pa('M306 118Q256 76 210 112Q256 100 302 130Z','#3a2a20','#222',4)),
 c:[.1,'동그란 눈을 자세히 보면',1.7,'[눈 위에 털]이 송송송!',3.3,'으쓱으쓱, 춤도 춰요',5.2,'표정 담당 {눈썹}이에요'],q:[['f',1.9,'송충이인 줄!'],['f',3.4,'으쓱~ 으쓱~']],e:'나는 눈썹이 없네',x:5,
 r:()=>{pop('ey',.2);pop('bw',1.1);mv('bw',[[0,0],[0,-16],[0,0],[0,-16],[0,0]],1.7,1.1);s('hop',1.8);s('hop',2.3);hide('ey',2.9);turn('bw',0,3,1.9)}}),
薪:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('gs',[130,170,210,250,280].map(x=>H.sprout(x,100,1)).join(''),'50% 100%')+G('wd',[[130,230],[176,230],[222,230],[268,230],[153,192],[199,192],[245,192],[176,154],[222,154]].map(q=>ci(q[0],q[1],22,'#c98b4f','#7a4f28',5)+ci(q[0],q[1],11,'none','#a8723e',3)).join('')),
 c:[.1,'마른 [풀(艹)]을 한 아름 모으고',1.8,'{새로(新)} 벤 나무도 척척 쌓아',3.4,'겨울 준비 끝!',5.2,'불 때는 {섶}, 땔감이에요'],q:[['f',1.9,'지게꾼 나가신다~'],['f',3.5,'고구마 구워야지']],e:'에고, 도끼병 났네',
 r:()=>{pop('gs',.2);sh.drop('wd',1);s('thud',1.6);s('thud',1.9);turn('gs',0,2.7,.8);turn('wd',1,3.2,1.9)}}),
堆:Q({b:'gr',p:['brown','violet'],
 f:()=>G('hp',pa('M170 262Q200 180 244 150Q290 180 322 262Z','#a87a4a','#6a4a2c',6)+[[210,230],[250,200],[280,240],[240,246]].map(q=>ci(q[0],q[1],5,'#6a4a2c')).join(''),'50% 100%')+G('bd',H.bird(244,128,1.2,'#a78bdc')),
 c:[.1,'[흙(土)]을 콕콕 물어 와서',1.8,'{새(隹)}가 둥지를 자꾸 높여요',3.4,'어느새 작은 산이 됐네!',5.2,'높이높이 {쌓아요}'],q:[['@244,72',1.9,'하나 더, 짹!','#6a45ad'],['f',3.4,'내 방 빨래 같다']],e:'치워야지… 내일',x:4,
 r:()=>{grow(0,.2,1);pop('hp',.7);A('hp',[.3,.6,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.7,1);fly('bd',[[100,-60],[0,0]],1.4,.5);wob('bd',2,8,.7);hide('hp',3);turn('bd',1,3.1,1.8)}}),
褐:Q({b:'be',p:['violet','brown'],
 f:()=>G('cl',pa('M196 100L226 84Q240 98 254 84L284 100L312 156L286 170V248H194V170L168 156Z','#a8723e','#5a3a1a',6)+pa('M210 190h22v20h-22zM250 140h20v18h-20z','#c98b4f','#5a3a1a',3)),
 c:[.1,'거친 천으로 지은 [옷(衤)]이',1.8,'{어찌(曷)} 이리 흙빛일까요?',3.4,'입으면 까슬까슬, 그래도 튼튼!',5.2,'나무 같은 {갈색}이에요'],q:[['f',1.9,'초콜릿 색이다!'],['f',3.5,'먹지는 마세요']],e:'한 입만… 퉤!',x:5,
 r:()=>{grow(0,.2,1);pop('cl',.8);wob('cl',1.7,5,.9);s('wind',1.8);turn('cl',1,3.1,1.6)}})
});

/* N1 Part 81 (賜繕栓芯蜜凹艶股匂玩) — 2026-12-22 */
Object.assign(window.KTAKE,{
賜:Q({b:'ye',p:['gold','red'],a:'CB',ao:'CROWN',
 f:()=>G('ch',pa('M90 150Q90 110 134 110Q178 110 178 150Z','#a8723e','#5a3a1a',6)+bo(90,150,88,70,'#c98b4f','#5a3a1a',6)+bo(126,142,16,22,'#ffd34d','#a87400',4)+H.coin(112,146,9)+H.coin(152,146,9))+G('gf',bo(220,170,80,74,'#ee5a4c','#8f1d1a',6)+ln('M260 170V244M220 204H300','#ffd34d',8)+pa('M260 170Q230 130 226 156Q232 172 260 170Q290 130 294 156Q288 172 260 170Z','#ffd34d','#a87400',4)),
 c:[.1,'임금님께서 [돈(貝)] 상자를',1.8,'귀한 선물로 {바꿔(易)} 놓으시고',3.4,'“이걸 받도록 하여라”',5.2,'아랫사람에게 {주셨어요}'],q:[['a',1.9,'수고했느니라','#a87400'],['f',3.4,'성은이 망극하옵니다!']],e:'열어 보니 양말…',x:3,ax:1,
 r:()=>{pop('ch',.2);s('ding',.4);fly('gf',[[-90,0],[-40,-30],[0,0]],1.5,.6);mv('f',[[0,0,0],[0,8,-20],[0,0,0]],2.2,.8);turn('ch',0,2.7,1.1);turn('gf',1,3.5,1.4)}}),
繕:Q({b:'vi',p:['red','violet'],
 f:()=>G('br',ci(240,190,44,'#c98b4f','#7a4f28',5)+ci(240,122,36,'#c98b4f','#7a4f28',5)+ci(212,94,13,'#c98b4f','#7a4f28',5)+ci(268,94,13,'#c98b4f','#7a4f28',5)+ci(228,118,4,'#222')+ci(252,118,4,'#222')+el(240,132,6,4,'#222')+ln('M218 184L262 204','#5a3a1a',4))+G('nd',ln('M222 176l-4 14M234 180l-4 16M246 186l-4 16M258 192l-4 16','#ee5a4c',5)+ln('M286 160L262 200','#8d97a6',5)),
 c:[.1,'배가 터진 곰 인형을 [실(糸)]로',1.8,'한 땀 한 땀 {좋게(善)} 고쳐요',3.4,'“조금만 참아, 다 됐어!”',5.2,'꼼꼼하게 {기웠어요}'],q:[['f',2,'따끔해도 참기!'],['f',3.5,'수술 성공입니다']],e:'나보다 새것 같네',
 r:()=>{grow(0,.2,1.2);pop('br',.7);pop('nd',1.7);mv('nd',[[0,0],[4,-8],[0,0],[4,-8],[0,0]],1.8,1);s('tick',1.9);s('tick',2.3);hide('nd',3);turn('br',1,3.1,1.9)}}),
栓:Q({b:'wa',p:['wood','ink'],
 f:()=>G('bt',pa('M206 130H280V150Q304 164 304 196V250H182V196Q182 164 206 150Z','#a9d8f5','#2f78b8',6))+G('ck',pa('M218 96H268L262 140H224Z','#c98b4f','#7a4f28',5)),
 c:[.1,'동그랗게 깎은 [나무(木)]로',1.8,'병 입구를 {온전히(全)} 막아요',3.4,'흔들어도 한 방울도 안 새요',5.2,'꽉 막는 {마개}예요'],q:[['f',2.1,'이제 안심!'],['f',3.5,'근데 어떻게 열지?']],e:'뽕! 천장에 박혔다',x:2,
 r:()=>{grow(0,.2,1);pop('bt',.7);sh.drop('ck',1.3);s('pop',1.9);sh.shake('bt',2.1,.5,4);hide('ck',3);turn('bt',1,3.1,1.5)}}),
芯:Q({b:'gr',p:['leaf','red'],
 f:()=>G('gs',[130,165,200,235,270].map(x=>H.sprout(x,130,1.4)).join(''),'50% 100%')+G('cd',bo(176,176,48,84,'#fff6dd','#a87400',7)+ln('M200 176V156','#333',5)+H.flame(200,158,.7)),
 c:[.1,'길쭉한 [풀(艹)]을 쪼개 보면',1.8,'한가운데 {마음(心)} 같은 심이!',3.4,'기름을 먹이면 불이 활활',5.2,'등잔불 켜는 {골풀}이에요'],q:[['f',2,'풀에도 마음이 있네'],['f',3.5,'따뜻한 마음이야']],e:'내 심지는 떡볶이',
 r:()=>{pop('gs',.2);wob('gs',.6,5,1);pop('cd',1.6);sh.puls('cd',1.9,.8,.05);s('ding',1.8);turn('gs',0,2.8,1);turn('cd',1,3.6,1)}}),
蜜:Q({b:'ye',p:['violet','gold'],
 f:()=>G('hv',pa('M130 170Q130 60 200 54Q270 60 270 170Z','#ffd34d','#a87400',6)+ln('M142 118H258M136 146H264M156 90H244','#a87400',4)+el(200,156,16,12,'#5a3a1a'))+G('be',[[120,220],[290,210]].map(q=>el(q[0],q[1],17,12,'#ffd34d','#333',4)+ln(`M${q[0]-5} ${q[1]-11}V${q[1]+11}M${q[0]+5} ${q[1]-11}V${q[1]+11}`,'#333',4)+el(q[0]-4,q[1]-16,8,11,'rgba(220,240,255,.9)','#8d97a6',2)+el(q[0]+8,q[1]-16,8,11,'rgba(220,240,255,.9)','#8d97a6',2)).join(''))+G('hn',pa('M186 168Q184 220 192 236Q200 246 206 234Q214 214 212 168Z','#ffb300','#c77a00',4)),
 c:[.1,'벌집에서 [편안히(宓)] 지내며',1.8,'{벌레(虫)}들이 부지런히 모은 것',3.4,'주르륵~ 황금빛으로 흘러요',5.2,'달콤한 {꿀}이에요'],q:[['@120,190',1.9,'붕붕, 손대지 마!','#a87400'],['f',3.4,'한 숟갈만… 응?']],e:'쏘였지만 행복해',x:4,
 r:()=>{pop('hv',.2);fly('be',[[0,-160],[40,-60],[-20,-20],[0,0]],.7,1.1);s('wind',.9);pop('hn',1.9);s('splash',2);turn('hv',0,2.7,1.2);hide('hn',3.1);turn('be',1,3.7,1.3)}}),
凹:Q({b:'sky',p:['stone'],
 f:()=>G('bk',pa('M110 250V74H164V170H236V74H290V250Z','#d9a878','#8a5a3a',7)+ln('M110 210H290M110 170H164M236 170H290M110 122H164M236 122H290M200 210V250M150 170V210M250 170V210','#8a5a3a',4)),
 c:[.1,'블록 한가운데를 쑥 빼면',1.7,'[가운데만 꺼진] 모양!',3.3,'딱 내가 들어갈 자리네?',5.2,'안으로 {오목해요}'],q:[['f',1.9,'쏙! 편하다~'],['f',3.4,'볼록이랑 합체!']],e:'엉덩이가 끼었어…',x:5,
 r:()=>{pop('bk',.2);s('pop',.5);mv('f',[[0,0],[-60,-120],[-146,-160],[-146,-92],[-146,-92],[-146,-170],[0,0]],1,2);s('hop',1.1);s('thud',1.7);turn('bk',0,3.1,1.5)}}),
艶:Q({b:'pk',p:['orange','violet'],
 f:()=>G('gl',girl(240,256,1.6,'#d9486a')+flw(270,118,10,'#ffd34d'))+G('fr',H.bowl(130,200,1.1)+ci(112,178,14,'#ee5a4c','#8f1d1a',3)+ci(136,170,15,'#ffd34d','#a87400',3)+ci(154,182,12,'#a78bdc','#6a45ad',3))+G('sp',H.spark(180,90,14)+H.spark(304,110,14)+H.spark(300,190,11)),
 c:[.1,'먹을 것도 [풍성(豊)], 웃음도 풍성',1.8,'{빛(色)}이 반짝반짝 나니까',3.4,'얼굴에서 윤기가 좔좔~',5.2,'참으로 {고와요}'],q:[['@240,76',1.9,'비결은 잘 먹기!','#c04a78'],['f',3.4,'눈부셔!']],e:'나도 원래 촉촉해',x:5,
 r:()=>{pop('fr',.2);pop('gl',.7);pop('sp',1.7);A('sp',[1,.2,1,.3,1].map(o=>({opacity:o})),1.9,1);s('ding',1.9);hide('sp',3);turn('fr',0,2.7,1.5);turn('gl',1,3.8,1.4)}}),
股:Q({b:'gr',p:['skin','red'],
 f:()=>G('gm',ppl(244,176,1.2,'#7cc8ff')+ln('M234 176L196 254M254 176L294 254','#4a6ad0',24)+ln('M196 254h-14M294 254h14','#333',13)),
 c:[.1,'[몸(月)] 아래로 쭉 뻗은 두 줄기',1.8,'{몽둥이(殳)}처럼 굵고 튼튼해요',3.4,'하나, 둘! 스쿼트 백 번!',5.2,'힘센 {넓적다리}예요'],q:[['@244,60',1.9,'허벅지가 최고지!','#2f78b8'],['f',3.4,'내 뒷다리도 볼래?']],e:'팔짝! 3미터!',x:3,
 r:()=>{grow(0,.2,1);pop('gm',.8);mv('gm',[[0,0],[0,14],[0,0],[0,14],[0,0]],1.6,1.3);s('hop',1.8);s('hop',2.4);turn('gm',1,3.1,1.5)}}),
匂:Q({b:'or',p:['violet','orange'],
 f:()=>G('dm',pa('M110 210Q110 100 200 96Q290 100 290 210Z','#dfe6ee','#5d6976',6)+ci(200,86,11,'#ffd34d','#a87400',4))+G('ch',el(200,216,100,14,'#fff','#8d97a6',5)+pa('M160 206Q154 150 204 146Q250 150 244 206Z','#d98a3a','#7a4f28',5)+pa('M244 196l26 -14q12 2 6 12l-28 12z','#d98a3a','#7a4f28',5))+G('sm',ln('M160 130q-14 -16 0 -32t0 -32M204 124q-14 -16 0 -32t0 -32M246 130q-14 -16 0 -32t0 -32','#ffb36b',8)),
 c:[.1,'뚜껑으로 [감싸(勹)] 두어도',1.7,'솔솔 새어 나오는 이 냄새!',3.3,'{비수(匕)}로 썰면 더 진하게~',5.2,'코끝에 맴도는 {향내}예요'],q:[['f',.9,'킁킁, 이건…'],['f',2.6,'통닭이다아!']],e:'다리는 내 거!',x:2,
 r:()=>{pop('ch',.2);pop('dm',.3);sf(1,.9);mv('dm',[[0,0],[0,-60]],1.7,.4);hide('dm',2.3);pop('sm',2);mv('sm',[[0,10],[0,-8],[0,4]],2.1,.8);sf(2,2.3);hide('sm',3.2);turn('ch',1,3.6,.9);grow(0,2.6,1.1)}}),
玩:Q({b:'pk',p:['water','violet'],a:'C3',
 f:()=>G('mb',ci(200,150,22,'#7cc8ff','#2f78b8',5)+ci(192,142,6,'#fff')+ci(256,130,28,'#ff9ac0','#a84a70',5)+ci(246,120,7,'#fff')+ci(262,200,24,'#a9e08a','#4f7f45',5)+ci(254,192,6,'#fff')),
 c:[.1,'또르르 굴러온 [구슬(王)] 중에',1.8,'{으뜸(元)}가는 걸 골라 들고',3.4,'데굴데굴, 톡톡, 데구르르',5.2,'하루 종일 {희롱하며} 놀아요'],q:[['a',1.9,'나랑 구슬치기!','#a87400'],['f',3.4,'다 따 버려야지']],e:'다 잃었어… 엉엉',x:4,ax:3,
 r:()=>{grow(0,.2,1);fly('mb',[[140,0,360],[60,-20,160],[0,0,0]],.8,.8);mv('mb',[[0,0,0],[-14,6,-40],[10,-6,30],[0,0,0]],1.8,1.1);s('tick',1.9);s('tick',2.3);turn('mb',1,3.1,1.4)}})
});

/* N1 Part 82 (錬蜂衷逐斥詔椅挨憧宵) — 2026-12-22 */
Object.assign(window.KTAKE,{
錬:Q({b:'re',p:['iron','red'],o:'BAND',
 f:()=>G('sw',ln('M200 230L300 100','#ff7a3c',17)+ln('M200 230L300 100','#ffd34d',6)+ln('M190 214L216 236','#7a4f28',10))+G('sn',H.sun(290,66,22))+G('sp',H.spark(236,140,13)+H.spark(270,180,11)+H.spark(210,170,10)),
 c:[.1,'시뻘건 [쇠(金)]를 땅! 땅!',1.8,'{동녘(東)}에 해 뜰 때까지 두드려요',3.4,'접고 또 두드리고, 또 접고',5.2,'거듭거듭 {불려요}, 단련해요'],q:[['f',2,'팔이 안 움직여…'],['f',3.5,'벌써 아침이야?!']],e:'명검… 아니, 부엌칼 완성',x:5,
 r:()=>{grow(0,.2,1.2);pop('sw',.8);pop('sp',1.4);A('sp',[1,.2,1,.2,1].map(o=>({opacity:o})),1.5,1.3);[1.5,2,2.5].forEach(t=>s('ding',t));fly('sn',[[0,120],[0,0]],1.7,.8);hide('sp',3);hide('sn',3);turn('sw',1,3.1,1.8)}}),
蜂:Q({b:'ye',p:['gold','ink'],
 f:()=>G('be',el(236,150,46,32,'#ffd34d','#333',6)+ln('M222 120V180M244 119V181','#333',9)+ci(196,146,20,'#ffd34d','#333',5)+ci(190,142,4,'#222')+el(230,104,16,26,'rgba(220,240,255,.9)','#8d97a6',4)+el(256,108,15,24,'rgba(220,240,255,.9)','#8d97a6',4)+pa('M280 142L312 152L280 160Z','#333')),
 c:[.1,'붕붕~ 노란 [벌레(虫)]가 와요',1.8,'뾰족한 침을 {끌고(夆)} 다니네',3.4,'꽃에서 꽃으로 바쁘다 바빠',5.2,'부지런한 {벌}이에요'],q:[['@216,76',1.9,'침 조심하세요!','#a87400'],['f',3.4,'가, 가만히 있자…']],e:'으악, 엉덩이!',x:2,
 r:()=>{fly('be',[[160,-40,0],[60,30,10],[-40,-10,-10],[0,0,0]],.2,1.4);s('wind',.4);s('wind',1.2);mv('be',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1.8,1);sf(5,1.9);grow(0,1.9,1);turn('be',1,3.2,1.5)}}),
衷:Q({b:'pk',p:['violet','red@332,110'],
 f:()=>G('ct',pa('M130 90L180 66Q200 84 220 66L270 90L300 180L268 188V256H132V188L100 180Z','#c3a2f5','#6a45ad',6)+ln('M200 80V256','#6a45ad',4))+G('ht',H.heart(200,158,2)),
 c:[.1,'겹겹이 입은 [옷(衣)]을 열면',1.8,'한{가운데(中)} 빨간 진심이!',3.4,'“사실은… 정말 고마워”',5.2,'깊숙이 숨긴 {속마음}이에요'],q:[['f',2,'두근두근…'],['f',3.6,'나도 고마워!']],e:'쑥스러우니까 다시 닫자',
 r:()=>{pop('ct',.2);pop('ht',1.4);sh.puls('ht',1.8,1.1,.15);s('ding',1.8);turn('ct',0,2.8,1.3);turn('ht',1,3.8,1.1)}}),
逐:Q({b:'gr',p:['brown','pink'],a:'C1',w:0,
 f:()=>G('rd',pa('M60 262Q200 222 340 262Z','#e8d3a8','#a8823c',5))+G('pg',pig(210,210,1.3)),
 c:[.1,'울타리를 넘은 {돼지(豕)}가 후다닥!',1.8,'[길(辶)]을 따라 헐레벌떡',3.4,'“거기 서! 저녁밥 줄게!”',5.2,'끝까지 {쫓아가요}'],q:[['@210,110',1.7,'꿀꿀! 자유다!','#d6708e'],['a',3.3,'같이 가~!','#2f78b8']],e:'돼지가 더 빠르네…',x:5,
 r:()=>{pop('rd',.1);fly('pg',[[180,0],[90,-14],[30,0],[-50,-14],[0,0]],.2,1.4);[.4,.8,1.2].forEach(t=>s('hop',t));mv('a',[[0,0],[40,-14],[80,0],[30,-14],[0,0]],1.2,1.5);wob('pg',1.8,5,.8);turn('pg',1,2.8,1.4);turn('rd',0,3.9,1)}}),
斥:Q({b:'gr',p:['iron','red'],o:'HELM',
 f:()=>G('ax',H.axe(180,170,2.1,-14))+G('wf',H.beast(280,250,1,'dog',1)),
 c:[.1,'어슬렁대는 늑대에게',1.7,'[도끼(斤)]를 들고 {한 번(丶)} 휙!',3.4,'깨갱! 꽁지 빠지게 도망가요',5.2,'단번에 {물리쳤어요}'],q:[['f',1.9,'저리 가라, 이얍!'],['f',3.4,'다신 오지 마!']],e:'사실 나도 떨었어',x:4,
 r:()=>{fly('wf',[[90,0],[0,0]],.2,.7);pop('ax',1);mv('ax',[[0,0,0],[10,-20,20],[40,10,60],[0,0,0]],1.6,.8);s('wind',1.9);sf(3,2);mv('wf',[[0,0],[-20,-20],[160,-10]],2,.7);hide('wf',2.6);turn('ax',0,2.8,1.4);grow(1,4.2,.6)}}),
詔:Q({b:'ye',p:['ink','red'],a:'CB',ao:'CROWN',
 f:()=>G('sc',bo(186,86,116,140,'#fff6dd','#a87400',6)+bo(176,76,136,16,'#c98b4f','#7a4f28',5)+bo(176,220,136,16,'#c98b4f','#7a4f28',5)+[0,1,2,3].map(i=>ln(`M206 ${118+i*22}h76`,'#8d97a6',5)).join('')+bo(258,186,26,26,'#d9302c','#8f1d1a',3)),
 c:[.1,'임금님의 무거운 [말(言)]씀을',1.8,'신하를 {불러(召)} 받아 적게 해',3.4,'온 나라에 붙여요',5.2,'백성에게 내리는 {조서}예요'],q:[['a',1.9,'받아 적어라!','#a87400'],['f',3.4,'글씨가 너무 많아요']],e:'요약: 간식은 하루 두 번',ax:1,
 r:()=>{grow(0,.2,1.2);pop('sc',1.1);A('sc',[.1,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.1,.6);s('tick',1.9);s('tick',2.3);turn('sc',1,3.2,1.6)}}),
椅:Q({b:'be',p:['wood','violet'],
 f:()=>G('ch',pa('M200 60Q180 90 204 104V176H292V104Q316 90 296 60Q288 84 270 70Q248 50 226 70Q208 84 200 60Z','#c3a2f5','#6a45ad',6)+bo(192,172,112,20,'#c98b4f','#7a4f28',7)+ln('M204 192V256M292 192V256','#7a4f28',11)),
 c:[.1,'단단한 [나무(木)]로 만들었는데',1.8,'등받이 모양이 {기이해요(奇)}',3.4,'그래도 앉으니 편하네!',5.2,'걸터앉는 {의자}예요'],q:[['f',1.9,'예술 작품인가?'],['f',3.5,'내가 찜!']],e:'삐걱… 부러졌다',x:2,
 r:()=>{grow(0,.2,1);pop('ch',.8);wob('ch',1.8,3,.6);mv('f',[[0,0],[-50,-110],[-82,-92],[-82,-92],[-40,-60],[0,0]],2,1.2);s('hop',2.1);turn('ch',1,3.1,1.7)}}),
挨:Q({b:'pk',p:['skin','violet'],a:'C2',
 f:()=>G('gm',ppl(214,256,1.3,'#7cc8ff',{x:'<path d="M18 -32L40 -62" stroke="#f7d0aa" stroke-width="11" stroke-linecap="round"/>'})),
 c:[.1,'“어, 저기 친구다!”',1.7,'[손(扌)]을 번쩍 들고 다가가',3.3,'{화살(矣)}처럼 빠르게 “안녕!”',5.2,'툭 {밀치며} 인사해요'],q:[['@214,110',1.8,'안녕! 오랜만!','#2f78b8'],['a',3.4,'깜짝이야!','#c04a78']],e:'나도 인사해 줘~',x:5,
 r:()=>{fly('gm',[[150,0],[70,-10],[0,0]],.7,.8);wob('gm',1.8,7,.8);s('hop',1.2);hop('a',2);grow(0,2.4,.9);turn('gm',1,3.2,1.6)}}),
憧:Q({b:'vi',p:['red','violet'],
 f:()=>G('kd',kid(236,256,1.3,'#ffd34d'))+G('st',H.star(236,70,32))+G('sp',H.spark(180,90,12)+H.spark(296,100,12)),
 c:[.1,'무대 위 별을 올려다보는',1.8,'{아이(童)} 같은 [마음(忄)]이 두근두근',3.5,'“나도 저렇게 되고 싶어!”',5.2,'반짝반짝 {동경해요}'],q:[['@236,134',2,'멋지다…!','#a87400'],['f',3.6,'사인 받으러 가자!']],e:'나도 언젠가 스타!',x:3,
 r:()=>{pop('kd',.2);pop('st',.6);sh.puls('st',1.1,1.6,.1);pop('sp',1.6);s('ding',.8);s('ding',1.8);grow(0,2.1,1);hide('sp',3);hide('st',3.1);turn('kd',1,3.3,1.6)}}),
宵:Q({b:'ni',p:['violet','gold@332,170'],
 f:()=>G('hs',H.house(180,250,1.2))+G('mn',H.moon(290,76,26)+H.star(110,60,8)+H.star(200,50,8)),
 c:[.1,'해가 지고 [집(宀)] 위로',1.8,'달빛을 {닮은(肖)} 불이 켜져요',3.4,'솔솔, 저녁밥 냄새…',5.2,'이제 막 시작된 {밤}이에요'],q:[['f',2,'집에 가자~'],['f',3.5,'오늘 저녁은 뭐지?']],e:'파리 튀김이면 좋겠다',
 r:()=>{pop('hs',.2);fly('mn',[[0,60],[0,0]],1.2,.8);s('ding',1.8);sh.puls('mn',2,.6,.08);turn('hs',0,2.8,1);turn('mn',1,3.6,1.3)}})
});

/* N1 Part 83 (妄酌餌頒肢謄脊嗣凄嫉) — 2026-12-22 */
Object.assign(window.KTAKE,{
妄:Q({b:'vi',p:['ink','pink'],
 f:()=>G('gl',girl(200,262,1.4,'#ff9ac0'))+G('cl',cloud2(200,70,1.2)+word(200,76,'나는 여왕!','#6a45ad',20)),
 c:[.1,'정신이 {여자(女)}를 떠나',1.7,'어디론가 [사라진(亡)] 듯',3.3,'헛된 생각만 뭉게뭉게…',5.2,'허황되고 {망령돼요}'],q:[['f',1.9,'정신 차려요!'],['@200,120',3,'어머, 내 왕관은?','#c04a78']],e:'왕관은 냄비인데요',x:4,
 r:()=>{pop('gl',.2);pop('cl',.9);sh.puls('cl',1.5,1,.06);turn('cl',0,2.6,.9);turn('gl',1,3.6,1.3)}}),
酌:Q({b:'or',p:['violet','orange'],a:'CB',ao:'MUST',
 f:()=>G('ld',ln('M306 90L244 160','#8a5a2c',9)+pa('M206 150H262Q260 186 234 188Q208 186 206 150Z','#c98b4f','#7a4f28',5))+G('cp',pa('M206 222H262L254 254H214Z','#fff','#2f78b8',5))+G('dr',H.drop(234,206,.9,'#ffd98a')),
 c:[.1,'항아리에서 [술(酉)]을 푸욱',1.8,'{구기(勺)}로 떠서 쪼르르~',3.4,'잔이 넘치지 않게 살살',5.2,'정답게 {술을 부어요}'],q:[['a',1.9,'한 잔 받게나','#7a4f28'],['f',3.4,'저는 요구르트요']],e:'짠! 건배~',
 r:()=>{grow(0,.2,1.1);pop('cp',.8);pop('ld',1.1);mv('ld',[[0,0,0],[0,4,-24],[0,4,-24],[0,0,0]],1.7,1.2);pop('dr',1.9);mv('dr',[[0,-10],[0,14],[0,-10],[0,14]],1.9,.8);s('splash',2);hide('dr',2.8);hide('cp',3.1);turn('ld',1,3.2,1.3)}}),
餌:Q({b:'wa',p:['wool','skin'],
 f:()=>G('hk',ln('M230 40V150Q230 184 252 182Q270 178 266 158','#5d6976',7)+pa('M266 150l-10 14h18z','#5d6976')+ln('M236 176q-16 14 -4 30q14 12 8 26','#ff8fae',10))+G('fs',H.fish(270,236,1.4)),
 c:[.1,'쌀[밥(食)] 한 덩이를 뭉쳐서',1.8,'{귀(耳)}고리처럼 바늘에 달랑~',3.4,'물고기야, 이리 온!',5.2,'맛있는 {먹이}예요'],q:[['@270,206',2,'냄새 좋은데?','#d07a1a'],['f',3.5,'물어라, 물어라…']],e:'앗, 내가 먹어 버렸다',x:5,
 r:()=>{grow(0,.2,1.2);pop('hk',1);wob('hk',1.5,6,1.3);fly('fs',[[110,0],[0,0]],1.6,.5);s('splash',1.7);hide('fs',3);turn('hk',1,3.2,1.5)}}),
頒:Q({b:'ye',p:['orange','violet'],
 f:()=>G('pz',ci(136,170,46,'#ffd34d','#b3701a',6)+ln('M136 126V214M98 148L174 192M174 148L98 192','#b3701a',4)+[[120,150],[152,150],[120,188],[152,190]].map(q=>ci(q[0],q[1],6,'#ee5a4c')).join(''))+G('kd',kid(224,250,.95,'#7cc8ff')+kid(264,250,.95,'#ff9ac0')+kid(304,250,.95,'#a9d88a')),
 c:[.1,'동그란 피자를 똑같이 [나눠(分)]',1.8,'{머리(頁)} 수대로 한 조각씩!',3.4,'누구 하나 섭섭하지 않게',5.2,'골고루 {나누어요}'],q:[['f',1.9,'하나, 둘, 셋… 나!'],['f',3.5,'큰 쪽이 내 거지?']],e:'꼬투리만 남았네',x:5,
 r:()=>{pop('pz',.2);pop('kd',.9);mv('kd',[[0,0],[0,-8],[0,0],[0,-8],[0,0]],1.7,.9);sh.puls('pz',1.2,.6,.06);turn('pz',0,2.7,1);turn('kd',1,3.5,1.7)}}),
肢:Q({b:'gr',p:['skin','leaf'],
 f:()=>G('gm',ppl(242,180,1.15,'#7cc8ff',{x:'<path d="M18 -32L48 -54M-18 -32L-48 -54" stroke="#f7d0aa" stroke-width="12" stroke-linecap="round"/><path d="M-9 0L-24 52M9 0L24 52" stroke="#4a6ad0" stroke-width="15" stroke-linecap="round"/>'})),
 c:[.1,'[몸(月)]통에서 쭉쭉 뻗어 나온',1.8,'나뭇{가지(支)} 네 개!',3.4,'하나 둘, 하나 둘, 체조 시작!',5.2,'두 팔 두 다리, {팔다리}예요'],q:[['@242,70',1.9,'국민 체조 시~작!','#2f78b8'],['f',3.4,'난 뒷다리가 자신 있어']],e:'쥐 났다, 으악!',x:3,
 r:()=>{grow(0,.2,1);pop('gm',.8);mv('gm',[[0,0,0],[0,-8,-8],[0,0,8],[0,-8,-8],[0,0,0]],1.6,1.3);s('hop',1.8);s('hop',2.3);turn('gm',1,3.1,1.5)}}),
謄:Q({b:'be',p:['violet','ink@336,220'],o:'GLS',
 f:()=>G('pz',paper(100,84,90,120,'원본'))+G('pb',paper(216,84,90,120,'사본'))+G('pn',ln('M320 90L284 150','#ffd34d',10)+ln('M284 150l-5 9','#333',6)),
 c:[.1,'[나(朕)]의 귀한 문서를',1.7,'또박또박 옆에 옮겨 적어요',3.3,'{말(言)} 한마디도 안 틀리게!',5.2,'그대로 {베꼈어요}'],q:[['f',1.9,'눈 빠지겠다…'],['f',3.5,'복사기 발명 좀!']],e:'앗, 한 줄 빼먹었다',x:4,
 r:()=>{pop('pz',.2);pop('pn',.9);mv('pn',[[0,0],[-30,4],[0,20],[-30,26],[0,0]],1.1,1.4);s('tick',1.4);s('tick',1.9);pop('pb',1.7);hide('pn',2.6);turn('pz',0,2.7,1.3);turn('pb',1,3.7,1.3)}}),
脊:Q({b:'pk',p:['wool','skin@336,220'],
 f:()=>G('sp',ln('M200 50V190','#c9b48a',9)+[0,1,2,3,4].map(i=>pa(`M184 ${62+i*27}L150 ${50+i*27}L158 ${72+i*27}ZM216 ${62+i*27}L250 ${50+i*27}L242 ${72+i*27}Z`,'#fff6e8','#a88a5a',4)+bo(180,54+i*27,40,20,'#fff6e8','#a88a5a',7)).join(''))+G('bt',pa('M150 200Q200 186 250 200Q262 256 200 258Q138 256 150 200Z','#f7d0aa','#c98b4f',5)),
 c:[.1,'차곡차곡 쌓인 [등뼈 마디]가',1.8,'온{몸(月)}을 꼿꼿이 받쳐 줘요',3.4,'허리 펴고, 어깨 펴고!',5.2,'몸의 기둥 {등마루}예요'],q:[['f',2,'우두둑… 시원하다'],['f',3.6,'바른 자세!']],e:'다시 구부정…',x:5,
 r:()=>{pop('sp',.2);pop('bt',.9);wob('sp',1.4,4,1);s('tick',1.8);s('tick',2.1);turn('sp',0,2.7,1.4);turn('bt',1,3.9,1)}}),
嗣:Q({b:'be',p:['red@80,86','ink','violet'],a:'CW',
 f:()=>G('mo',el(136,96,26,18,'#8f1d1a','#5a1010',5)+el(136,103,14,7,'#ff8fae'))+G('bk',H.book(146,190,1.4,'#7cc8ff'))+G('kd',ppl(264,256,1.35,'#ffd34d')),
 c:[.1,'할아버지가 [입(口)]으로 들려주고',1.8,'{책(冊)}으로도 남긴 가게의 비법',3.4,'“이제 제가 [맡을(司)]게요!”',5.2,'대를 {이어요}'],q:[['a',1.8,'떡볶이 비법이다…','#5d6976'],['f',3.4,'설탕이 비밀이구나!']],e:'3대째 맛집 탄생!',
 r:()=>{pop('mo',.2);sh.puls('mo',.6,1.3,.15);pop('bk',.9);fly('kd',[[110,0],[0,0]],1.4,.6);turn('mo',0,2.6,.7);turn('bk',1,3.1,.9);turn('kd',2,3.8,1.1)}}),
凄:Q({b:'bl',p:['water','violet'],
 f:()=>G('ic',pa('M96 90L116 74L134 96L122 130L104 124ZM92 170L118 156L134 184L112 210L94 200Z','#d5f0ff','#4aa3dc',5))+G('gl',girl(230,256,1.4,'#8ea0c8'))+G('wd',wind(100)),
 c:[.1,'[얼음(冫)]장 같은 바람이 쌩~',1.8,'홀로 남은 {아내(妻)}의 뒷모습',3.4,'빈집에 찬 기운만 휘잉…',5.2,'오싹하고 {쓸쓸해요}'],q:[['f',2,'목도리라도 두르세요'],['f',3.6,'따뜻한 차 드릴게요']],e:'훌쩍… 콧물 얼었다',x:5,
 r:()=>{pop('ic',.2);pop('gl',.7);pop('wd',1.6);s('wind',1.6);mv('wd',[[-30,0],[30,0],[-10,0]],1.7,1);sf(5,1.8);hide('wd',2.8);turn('ic',0,2.7,.9);turn('gl',1,3.4,1.5)}}),
嫉:Q({b:'gy',p:['pink','violet'],a:'C2',ax:3,
 f:()=>G('gl',girl(136,256,1.35,'#8ccb6c')+ln('M112 160l16 7M160 160l-16 7','#3a2a20',5))+G('fi',H.flame(270,170,1.5)+word(270,214,'부글부글','#8a4ab0',22)),
 c:[.1,'친구의 새 가방을 본 [여자(女)]',1.8,'{병(疾)}이 날 만큼 속이 부글부글',3.4,'“흥, 하나도 안 예뻐!”',5.2,'샘나서 {미워해요}'],q:[['@136,106',1.8,'나보다 좋잖아…','#4f7f45'],['f',3.5,'사실 부러운 거지?']],e:'칭찬하면 편해져',x:5,
 r:()=>{pop('gl',.2);pop('fi',1.5);wob('fi',1.7,6,1.1);sh.shake('gl',1.8,.8,3);s('alert',1.7);turn('gl',0,2.7,1.1);turn('fi',1,3.6,1.5)}})
});

/* N1 Part 84 (膝恣畝抄麺戴爽裾惰蛮) — 2026-12-22 */
Object.assign(window.KTAKE,{
膝:Q({b:'or',p:['skin','brown'],
 f:()=>G('lg',ln('M190 130L262 150L226 246','#f7d0aa',34)+ln('M262 150h.1','#f0b88a',40)+ci(266,148,13,'none','#c98b4f',4)+ln('M226 250H200','#333',18))+G('bz',`<g transform="rotate(20 268 146)">`+bo(246,136,46,18,'#ffd9a0','#c98b4f',8)+bo(262,138,14,14,'#fff')+'</g>'),
 c:[.1,'[몸(月)]에서 척척 구부러지는 곳',1.8,'{옻나무(桼)} 옹이처럼 볼록해요',3.4,'넘어지면 제일 먼저 까지죠',5.2,'다리 가운데 {무릎}이에요'],q:[['f',1.8,'자, 구부렸다 펴기!'],['f',3.4,'반창고 붙이면 끝']],e:'무릎 베고 낮잠 잘래',x:6,
 r:()=>{grow(0,.2,1.1);pop('lg',.8);mv('lg',[[0,0,0],[0,-8,10],[0,0,0],[0,-8,10],[0,0,0]],1.4,1.2);pop('bz',2.3);s('tick',2.3);hide('bz',3);turn('lg',1,3.1,1.7)}}),
恣:Q({b:'pk',p:['violet','red'],
 f:()=>G('nb',[[120,110],[200,90],[280,110]].map((q,i)=>bo(q[0]-30,q[1]-26,60,52,['#7cc8ff','#ffd34d','#ff9ac0'][i],'#6a45ad',8)+word(q[0],q[1]+10,i+1,'#5a3a8a',28)).join(''))+G('ht',H.heart(200,216,2)),
 c:[.1,'지켜야 할 [차례(次)]가 있는데',1.8,'{마음(心)} 가는 대로 쏙 끼어들어',3.4,'“나는 내 맘대로 할 거야!”',5.2,'제멋대로 {방자해요}'],q:[['f',2,'새치기 안 돼요!'],['f',3.6,'줄 서세요, 줄!']],e:'…사실 나도 했어',x:4,
 r:()=>{pop('nb',.2);pop('ht',1.4);mv('ht',[[0,0],[-60,-60],[60,-70],[0,0]],1.6,1.1);s('hop',1.8);sf(4,2);turn('nb',0,2.7,1);turn('ht',1,3.5,1.3)}}),
畝:Q({b:'gr',p:['ink@96,70','leaf','brown'],
 f:()=>G('ht',pa('M90 100Q136 40 184 100Z','#ffe08a','#a87400',5)+el(137,102,60,11,'#ffe08a','#a87400',5))+G('fd',H.field(94,140,90,110))+G('rg',[0,1,2,3].map(i=>pa(`M204 ${124+i*36}Q220 ${100+i*36} 250 ${106+i*36}T308 ${124+i*36}Z`,'#a87a4a','#6a4a2c',4)+H.sprout(230,110+i*36,.5)+H.sprout(276,112+i*36,.5)).join('')),
 c:[.1,'[머리(亠)]에 밀짚모자를 쓰고',1.7,'{밭(田)}에 나와 쟁기질 영차!',3.2,'[오래(久)]오래, 길게 길게~',5.2,'줄지어 선 {이랑}이에요'],q:[['f',1.9,'허리가 끊어질 듯…'],['f',3.5,'줄이 삐뚤어졌네']],e:'예술적인 이랑이야',x:5,
 r:()=>{pop('ht',.2);pop('fd',.7);pop('rg',1.5);s('hop',1.6);s('hop',2);turn('ht',0,2.6,.6);turn('fd',1,3.1,.9);turn('rg',2,3.8,1.1)}}),
抄:Q({b:'be',p:['skin','violet'],
 f:()=>G('bk',H.book(240,200,1.8,'#7cc8ff'))+G('sl',bo(214,86,52,50,'#fff6a8','#a87400',4)+ln('M224 102h32M224 116h24','#d9302c',5)),
 c:[.1,'두꺼운 책을 펼쳐 놓고',1.7,'[손(扌)]으로 {조금(少)}만 쏙쏙',3.3,'중요한 것만 메모지에!',5.2,'알맹이를 {뽑아} 적어요'],q:[['f',1.9,'시험에 나올 것만…'],['f',3.5,'다 중요해 보이는데?']],e:'결국 다 적었다',x:5,
 r:()=>{pop('bk',.2);fly('sl',[[0,100],[0,0]],1.6,.6);s('tick',1.8);s('tick',2.2);grow(0,2,1);hide('bk',3);turn('sl',1,3.2,1.4)}}),
麺:Q({b:'or',p:['gold','orange@336,190'],o:'APRON',
 f:()=>G('dg',pa('M96 190Q90 160 150 158H270Q306 160 304 190Q306 214 250 214H146Q92 214 96 190Z','#ffe9b8','#b3701a',5))+G('rl',bo(150,130,110,24,'#c98b4f','#7a4f28',11)+ln('M130 142H280','#7a4f28',9))+G('nd',H.bowl(200,240,1.7)+ln('M156 218q10 -20 22 0t22 0t22 0t22 0M160 206q10 -16 20 0t20 0t20 0t20 0','#ffcf6a',6)),
 c:[.1,'[보리(麦)]랑 밀가루를 반죽해서',1.8,'{얼굴(面)}만큼 넓게 밀어요',3.4,'송송 썰어 팔팔 끓이면',5.2,'후루룩! {국수} 완성이에요'],q:[['f',1.9,'밀고, 또 밀고!'],['f',3.5,'한 가닥 먼저…']],e:'후루루루룩!',x:3,
 r:()=>{pop('dg',.2);pop('rl',.7);mv('rl',[[0,0],[-30,0],[30,0],[-30,0],[0,0]],1.1,1.1);s('wind',1.3);hide('rl',2.2);pop('nd',2.2);hide('dg',2.7);grow(0,2.6,1.1);turn('nd',1,3.7,1.4)}}),
戴:Q({b:'ye',p:['red','violet@336,190'],
 f:()=>G('gl',girl(180,262,1.4,'#7cc8ff'))+G('jr',pa('M150 100Q136 60 160 50H200Q224 60 210 100Z','#c98b4f','#7a4f28',6)+bo(156,40,48,12,'#a8723e','#7a4f28',4))+G('sw',word(284,110,'흔들흔들','#d9302c',20)),
 c:[.1,'물동이를 머리 위에 척!',1.7,'[다칠(𢦏)]까 봐 살금살금',3.3,'손 놓고도 걷다니, {다르네요(異)}!',5.2,'머리에 {이고} 가요'],q:[['f',1.9,'와, 서커스다!'],['f',3.5,'나도 해 볼래']],e:'와장창! …죄송해요',x:2,
 r:()=>{pop('gl',.2);sh.drop('jr',.8);['gl','jr'].forEach(n=>mv(n,[[0,0,0],[20,0,3],[-10,0,-3],[0,0,0]],1.5,1.2));pop('sw',1.8);sh.shake('sw',1.9,.7,3);hide('sw',2.8);turn('jr',0,2.8,1.1);turn('gl',1,3.8,1.3)}}),
爽:Q({b:'sky',p:['wood','water@336,140'],
 f:()=>G('wn',bo(110,64,180,170,'#dff1ff','#8a5a2c',9)+ln('M200 64V234','#8a5a2c',8)+H.cloud(150,110,.5)+H.cloud(246,130,.5))+G('wd',wind(120)+wind(170)),
 c:[.1,'[큰(大)] 창문을 활짝 열면',1.8,'{엇갈려(㸚)} 부는 바람이 솔솔~',3.4,'땀이 쏙 들어가요',5.2,'아아, {시원해요}!'],q:[['f',2,'살 것 같다~'],['f',3.5,'수박 한 조각 더!']],e:'에취! 너무 시원해',x:3,
 r:()=>{pop('wn',.2);A('wn',[1,.85,1].map(k=>({opacity:1,transform:`scale(${k},1)`})),.8,.5);pop('wd',1.4);s('wind',1.4);s('wind',2.1);mv('wd',[[-40,0],[40,0],[-10,0]],1.6,1.1);sf(3,2);turn('wn',0,2.8,1);turn('wd',1,3.6,1.6)}}),
裾:Q({b:'pk',p:['violet','pink'],
 f:()=>G('ds',pa('M224 80H266L272 130L316 246Q290 262 268 246Q246 262 224 246Q200 262 174 246L218 130Z','#ff9ac0','#a84a70',6)+ln('M218 132H272','#fff',7)+ln('M186 226Q206 240 224 228Q246 240 268 228Q290 240 304 226','#fff',6)),
 c:[.1,'살랑살랑 긴 [옷(衤)]을 입으면',1.8,'땅에 {머무르듯(居)} 닿는 부분',3.4,'밟지 않게 살짝 들어 올려요',5.2,'끝에 달린 {옷자락}이에요'],q:[['f',2,'앗, 밟았다!'],['f',3.5,'바, 바느질할게요!']],e:'도망가자, 폴짝',x:5,
 r:()=>{grow(0,.2,1);pop('ds',.8);wob('ds',1.6,6,1.2);s('wind',1.7);turn('ds',1,3.1,1.7)}}),
惰:Q({b:'be',p:['red','brown@336,90','skin@336,200'],
 f:()=>G('sf',bo(150,170,164,60,'#8ccb6c','#3f7f35',14)+bo(140,150,28,84,'#8ccb6c','#3f7f35',10)+bo(296,150,28,84,'#8ccb6c','#3f7f35',10))+G('gm',`<g transform="rotate(-78 236 170)">`+ppl(236,196,1.05,'#7cc8ff')+'</g>')+G('ck',H.clock(250,80,28)),
 c:[.1,'[마음(忄)]이 축 늘어진 일요일',1.7,'[몸(月)]도 소파에 눌어붙어',3.3,'{왼(左)}쪽으로 뒹굴, 또 뒹굴~',5.2,'아이고, {게을러요}'],q:[['f',1.9,'벌써 저녁이야!'],['@236,130',3.2,'내일부터 할래…','#2f78b8']],e:'리모컨 좀 집어 줘',x:6,
 r:()=>{pop('sf',.2);pop('gm',.5);mv('gm',[[0,0,0],[0,-6,-8],[0,0,6],[0,0,0]],1.2,1.2);pop('ck',1.4);sh.spin('ck',1.7,.8,360);grow(0,2.2,.8);hide('ck',2.9);turn('sf',1,3,1);turn('gm',2,3.9,1)}}),
蛮:Q({b:'gr',p:['violet','leaf'],
 f:()=>G('gm',ppl(200,170,1.4,'#c98b4f',{x:'<path d="M-20 -72L-34 -92M20 -72L34 -92" stroke="#fff6dd" stroke-width="9" stroke-linecap="round"/>',m:'M-8 -50Q0 -42 8 -50'}))+G('wm',[[130,220],[200,236],[270,220]].map((q,i)=>ln(`M${q[0]-22} ${q[1]+8}q11 -26 22 0t22 0`,['#6fbf5a','#8ccb6c','#5fae52'][i],13)+ci(q[0]+22,q[1]+6,9,'#6fbf5a','#3f7f35',3)+ci(q[0]+24,q[1]+4,2.5,'#222')).join('')),
 c:[.1,'어제도 쿵쾅, 오늘 [또(亦)] 쿵쾅!',1.8,'{벌레(虫)}처럼 사방에서 날뛰어요',3.4,'“우가우가! 고기 내놔!”',5.2,'거칠기 짝이 없는 {오랑캐}예요'],q:[['@200,50',1.8,'우가우가!','#7a4f28'],['f',3.5,'밥은 앉아서 먹자']],e:'알고 보니 착하네',x:2,
 r:()=>{pop('gm',.2);mv('gm',[[0,0],[-20,-20],[0,0],[20,-20],[0,0]],.8,1.6);s('thud',1.2);s('thud',2);pop('wm',1.6);sh.shake('wm',1.8,.9,5);turn('gm',0,2.7,1);turn('wm',1,3.5,1.4)}})
});

/* N1 Part 85 (旺冥壱瑠侯麓弧稽蹴訃) — 2026-12-22 */
Object.assign(window.KTAKE,{
旺:Q({b:'or',p:['red','gold'],
 f:()=>G('sn',H.sun(122,150,32))+G('kg',ppl(244,256,1.55,'#d9302c',{x:'<path d="M-24 -70L-20 -96L-8 -82L0 -100L8 -82L20 -96L24 -70Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/><path d="M18 -34L36 -56M-18 -34L-36 -56" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'})),
 c:[.1,'이글이글 떠오른 [해(日)]처럼',1.8,'{임금(王)}님 기운이 펄펄!',3.4,'“오늘도 힘이 넘치는구나!”',5.2,'활활 {왕성해요}'],q:[['@244,66',1.9,'으하하하!','#a87400'],['f',3.4,'눈부셔서 못 보겠어']],e:'나도 기운 충전!',x:3,
 r:()=>{pop('sn',.2);sh.puls('sn',.7,1.8,.12);pop('kg',.9);s('ding',1);mv('kg',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1.7,1);turn('sn',0,2.7,1);turn('kg',1,3.5,1.3)}}),
冥:Q({b:'ni',p:['violet','gold@332,126','ink'],
 f:()=>G('sn',H.sun(200,130,32))+G('cv',pa('M100 170Q104 60 200 56Q296 60 300 170Z','rgba(40,34,80,.88)','#2a2050',5))+G('sx',word(200,250,'6시','#fff3a0',40)),
 c:[.1,'환하게 빛나던 {해(日)}를',1.7,'커다란 [덮개(冖)]로 푹 덮고',3.3,'저녁 [여섯(六)] 시 종이 댕~',5.2,'앞이 안 보여요, {어두워요}'],q:[['f',1.9,'누가 불 껐어?!'],['f',3.5,'손전등, 손전등…']],e:'쿵! 벽이었네',x:5,
 r:()=>{pop('sn',.2);fly('cv',[[0,-150],[0,0]],1.2,.7);sf(5,1.8);pop('sx',1.9);s('ding',2);turn('cv',0,2.7,.7);turn('sn',1,3.2,.9);turn('sx',2,3.9,1)}}),
壱:Q({b:'ye',p:['ink','violet','orange'],
 f:()=>G('ck',paper(100,70,200,96,'')+word(160,132,'一','#333',40)+word(240,132,'원','#333',26))+G('bn',word(200,236,'一 → 二 ?!','#d9302c',28)),
 c:[.1,'[선비(士)]가 돈 문서에 一을 썼는데',1.8,'누가 줄 하나 슥, 二가 됐네!',3.4,'{덮개(冖)}랑 [숟가락(匕)]을 붙여 꽁꽁',5.2,'못 고치는 {한 일}이에요'],q:[['f',2,'내 돈이 두 배로?!'],['f',3.6,'이제 못 속이지!']],e:'글자에 자물쇠 채웠어',
 r:()=>{pop('ck',.2);pop('bn',1.8);s('alert',1.8);sh.shake('bn',1.9,.6,4);sf(2,1.9);hide('bn',2.8);turn('ck',0,2.7,.7);grow(1,3.3,.8);grow(2,4,.8)}}),
瑠:Q({b:'wa',p:['water','violet'],
 f:()=>G('gm',pa('M206 110H282L312 150L244 236L176 150Z','#3f7fe0','#1f4f9f',6)+pa('M206 110L222 150L244 110L266 150L282 110M176 150H312M222 150L244 236L266 150','none','#a9d0ff',4))+G('sp',H.spark(300,96,15,'#fff')+H.spark(190,200,12,'#fff')),
 c:[.1,'데구르르, 파란 [구슬(王)] 속에',1.8,'맑은 하늘이 {머물러(留)} 있어요',3.4,'빛에 비추면 반짝반짝',5.2,'파랗고 {맑은 유리}, 청보석이에요'],q:[['f',2,'하늘을 담았나 봐'],['f',3.5,'주머니에 쏙!']],e:'사탕인 줄… 이가!',x:5,
 r:()=>{grow(0,.2,1);pop('gm',.8);pop('sp',1.7);A('sp',[1,.2,1,.3,1].map(o=>({opacity:o})),1.8,1);s('ding',1.8);hide('sp',2.9);turn('gm',1,3.1,1.7)}}),
侯:Q({b:'gr',p:['ink','red'],
 f:()=>G('gm',ppl(110,256,1.2,'#5a7ab0'))+G('tg',ln('M240 262V200','#7a4f28',10)+ci(240,150,56,'#fff','#333',5)+ci(240,150,38,'#ee5a4c','#333',3)+ci(240,150,20,'#ffd34d','#333',3))+G('ar',ln('M160 150H234','#8a5a2c',7)+pa('M242 150l-14 -8v16z','#5d6976')+ln('M160 150l-10 -8M160 150l-10 8','#ee5a4c',5)),
 c:[.1,'활 잘 쏘는 [사람(亻)]이',1.8,'{과녁(矦)} 한가운데를 쏘았어요, 팍!',3.5,'“명중이오! 땅을 내리겠소!”',5.2,'높은 벼슬, {제후}가 됐어요'],q:[['f',2.1,'우와, 만점이다!'],['f',3.7,'나도 쏴 볼래!']],e:'앗, 새가 맞을 뻔',x:2,
 r:()=>{pop('gm',.2);pop('tg',.6);fly('ar',[[-90,0],[0,0]],1.6,.25);s('thud',1.8);sh.shake('tg',1.85,.4,4);sf(3,2);hide('ar',2.9);turn('gm',0,2.7,1);turn('tg',1,3.5,1.6)}}),
麓:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('fo',H.tree(130,130,.75)+H.tree(180,130,.8)+H.tree(230,130,.75)+H.tree(278,130,.75))+G('dr',el(196,204,50,26,'#c98b4f','#7a4f28',5)+ln('M164 220V258M184 226V258M214 226V258M232 220V258','#7a4f28',8)+ln('M232 190L254 160','#c98b4f',20)+el(262,154,20,14,'#c98b4f','#7a4f28',5)+ci(266,150,3,'#222')+ln('M254 142L244 118M250 128L234 124M266 142L272 116M270 128L286 122','#7a4f28',5)+[[180,198],[204,194],[194,212]].map(q=>ci(q[0],q[1],4,'#fff')).join('')),
 c:[.1,'울창한 [수풀(林)] 아래로',1.8,'{사슴(鹿)}이 물 마시러 내려와요',3.4,'사뿐사뿐, 쫑긋쫑긋',5.2,'산 아래쪽 {산기슭}이에요'],q:[['f',1.9,'쉿, 놀라지 않게…'],['f',3.5,'루돌프 아니야?']],e:'빨간 코는 아니네',x:5,
 r:()=>{pop('fo',.2);fly('dr',[[130,-10],[70,-20],[0,0]],.9,.9);s('hop',1.2);s('hop',1.6);mv('dr',[[0,0],[0,4],[0,0]],1.9,.7);turn('fo',0,2.7,1);turn('dr',1,3.5,1.8)}}),
弧:Q({b:'gr',p:['brown','leaf'],
 f:()=>G('bw',ln('M110 70Q180 160 110 250','#8a5a2c',12)+ln('M110 70V250','#8d97a6',3))+G('cu',pa('M210 90Q300 110 296 216Q290 246 268 238Q264 150 206 116Q190 96 210 90Z','#6fbf5a','#3f7f35',6)+[[230,110],[258,140],[274,180],[280,212]].map(q=>ci(q[0],q[1],3,'#3f7f35')).join('')),
 c:[.1,'팽팽하게 당긴 [활(弓)]이랑',1.8,'밭에서 딴 {오이(瓜)}랑',3.4,'둘 다 멋지게 휘었네!',5.2,'둥글게 굽은 {활} 모양이에요'],q:[['f',1.9,'오이로 쏴 볼까?'],['f',3.5,'오이 부메랑!']],e:'아삭! 그냥 먹자',x:5,
 r:()=>{pop('bw',.2);wob('bw',.7,5,.8);pop('cu',1.2);sh.spin('cu',1.8,.8,360);s('wind',1.9);turn('bw',0,2.7,1);turn('cu',1,3.5,1.4)}}),
稽:Q({b:'be',p:['leaf','ink@338,60','violet@336,190'],o:'GLS',
 f:()=>G('rc',H.grain(126,256,1.7))+G('mg',ci(232,120,34,'rgba(200,235,250,.5)','#5d6976',7)+ln('M256 146L284 178','#7a4f28',11))+G('bk',H.book(244,230,1.2,'#7cc8ff')),
 c:[.1,'잘 자란 [벼(禾)]를 살펴보듯',1.7,'{더욱(尤)} 가까이 들여다보고',3.3,'그 [뜻(旨)]을 거듭거듭 생각해요',5.2,'곰곰이 {상고해요}'],q:[['f',1.9,'음… 음음…'],['f',3.5,'알 것 같기도…?']],e:'결론: 배고프다',x:4,
 r:()=>{pop('rc',.2);pop('mg',.9);mv('mg',[[0,0],[-70,20],[-40,60],[0,0]],1.2,1.3);pop('bk',1.7);s('tick',1.9);turn('rc',0,2.6,.8);turn('mg',1,3.2,.7);turn('bk',2,3.8,1.1)}}),
蹴:Q({b:'gr',p:['skin','violet'],
 f:()=>G('ft',ln('M110 90L150 190','#f7d0aa',26)+pa('M136 182L172 176L208 204Q206 220 188 218L146 214Z','#ee5a4c','#8f1d1a',5))+G('bl',ci(250,200,28,'#fff','#333',5)+pa('M250 188l12 9l-5 14h-14l-5 -14z','#333')+ln('M250 188V174M262 197l14 -5M257 211l8 12M243 211l-8 12M238 197l-14 -5','#333',3)),
 c:[.1,'[발(足)]을 뒤로 쭉 뺐다가',1.8,'앞으로 {나아가며(就)} 뻥!',3.4,'공이 하늘로 슈우웅~',5.2,'힘차게 {찼어요}'],q:[['f',2,'슛~! 골인!!'],['f',3.5,'골 세리머니!']],e:'신발도 같이 날아갔네',x:3,
 r:()=>{pop('ft',.2);pop('bl',.5);mv('ft',[[0,0,0],[-20,0,24],[26,-6,-26],[0,0,0]],1.2,.9);s('thud',1.8);mv('bl',[[0,0,0],[50,-90,200],[0,-130,360],[0,0,720]],1.8,1);sf(3,2);turn('ft',0,2.7,1.1);turn('bl',1,3.6,1.8)}}),
訃:Q({b:'gy',p:['ink','violet'],
 f:()=>G('ph',bo(214,150,60,80,'#3a3a46','#222',8)+bo(222,162,44,44,'#cfe6ff','#222',3)+ln('M262 120q18 -14 0 -30M282 130q30 -28 0 -58','#d9302c',6)),
 c:[.1,'따르릉… 전화기 너머 [말(言)]소리',1.8,'{점(卜)}쳐도 몰랐던 슬픈 소식',3.4,'“할아버지께서…”',5.2,'떠나심을 알리는 {부고}예요'],q:[['f',2.1,'아… 정말요…'],['f',3.7,'얼른 갈게요']],e:'편히 쉬세요, 할아버지',x:5,
 r:()=>{grow(0,.2,1.2);pop('ph',.8);sh.shake('ph',1,.9,5);s('ding',1);s('ding',1.5);sf(5,1.9);s('sad',2.2);turn('ph',1,3.3,.9)}})
});

/* N1 Part 86 (蓋畏喉附但芋拭婆貼倣) — 2026-12-22 */
Object.assign(window.KTAKE,{
蓋:Q({b:'gr',p:['leaf','violet@336,140','ink'],
 f:()=>G('lf',pa('M104 110Q120 56 200 50Q280 56 296 110Q200 130 104 110Z','#8ccb6c','#3f7f35',6)+ln('M200 50V118M150 64L140 112M250 64L260 112','#3f7f35',4))+G('sm',ln('M160 170q-12 -14 0 -28M200 168q-12 -14 0 -28M240 170q-12 -14 0 -28','#c4ccd6',7))+G('bw',pa('M116 190H284Q278 246 200 250Q122 246 116 190Z','#7cc8ff','#2f78b8',6)+el(200,190,84,14,'#ffb36b','#2f78b8',5)),
 c:[.1,'뜨끈한 국을 [그릇(皿)]에 담고',1.7,'[풀(艹)]잎을 엮어 위에 폭!',3.3,'김이 달아나지 못하게요',5.2,'살포시 {덮어요}'],q:[['f',1.9,'식기 전에 얼른!'],['f',3.5,'열어 보고 싶다…']],e:'딱 한 번만 열어 볼까',x:5,
 r:()=>{pop('bw',.2);pop('sm',.6);fly('lf',[[0,-120],[0,60],[0,0]],1.3,.7);s('thud',1.8);hide('sm',1.9);sh.shake('lf',2,.5,3);turn('lf',0,2.7,.7);grow(1,3.2,.7);turn('bw',2,3.8,1.1)}}),
畏:Q({b:'ni',p:['ink','violet'],
 f:()=>G('gh',pa('M150 150Q150 60 200 56Q250 60 250 150Z','#fff','#6a45ad',6)+ci(182,104,9,'#222')+ci(218,104,9,'#222')+el(200,130,9,13,'#8f1d1a'))+G('cl',pa('M146 160H254L300 262Q270 246 250 262Q226 246 200 262Q174 246 150 262Q130 246 100 262Z','#c3a2f5','#6a45ad',6)),
 c:[.1,'어둠 속 둥둥 [귀신 머리(田)]!',1.8,'아래로 {옷(衣)}자락이 스르르…',3.4,'“내 다리 내놔~”',5.2,'등골이 오싹, {두려워요}'],q:[['f',1.5,'으아아악!!'],['f',3.4,'나, 난 다리 짧아요!']],e:'이불 속으로 숨자',x:5,
 r:()=>{pop('gh',.2);mv('gh',[[0,0],[-20,-8],[20,-4],[0,0]],.6,1.6);s('wind',.5);pop('cl',1.4);wob('cl',1.6,4,1);sf(5,1.4);s('alert',1.5);turn('gh',0,2.7,1);turn('cl',1,3.5,1.3)}}),
喉:Q({b:'pk',p:['red','violet'],
 f:()=>G('th',pa('M180 90Q180 60 240 60Q306 60 306 100V150Q300 176 276 180V250H210V180Q184 170 180 150Z','#f7d0aa','#c98b4f',6)+el(240,120,40,34,'#c0394f','#8f1d3a',5)+ln('M240 88V108','#ff8fae',12)+ci(240,112,8,'#ff8fae')+el(240,146,22,9,'#ff8fae')),
 c:[.1,'“아~” 하고 [입(口)]을 벌리면',1.8,'{제후(侯)}처럼 안쪽에 떡 버티고',3.5,'꿀꺽꿀꺽, 밥이 지나가요',5.2,'깊숙한 {목구멍}이에요'],q:[['f',1.9,'아~ 부었나요?'],['f',3.6,'약은 달게 주세요']],e:'가래떡이 걸렸어, 켁',x:4,
 r:()=>{grow(0,.2,.9);pop('th',.9);sh.puls('th',1.6,1,.05);s('tick',1.8);s('sad',2.3);turn('th',1,3.1,1.7)}}),
附:Q({b:'gr',p:['brown','violet'],w:0,
 f:()=>G('hl',pa('M70 262V90Q150 84 170 150Q180 200 190 262Z','#a9d06a','#4f7f45',6))+G('hs',H.house(240,254,1.05)),
 c:[.1,'비탈진 [언덕(阝)]에다가',1.8,'집을 딱 {붙여(付)} 지었더니',3.4,'바람이 불어도 끄떡없어요',5.2,'찰싹 {붙어} 있어요'],q:[['f',2,'접착제 발랐나?'],['f',3.5,'나도 붙어 있을래']],e:'안 떨어져… 도와줘',x:2,
 r:()=>{pop('hl',.2);fly('hs',[[130,-20],[0,0]],1.1,.6);s('thud',1.7);sh.shake('hs',1.7,.4,3);turn('hl',0,2.7,1);turn('hs',1,3.5,1.3)}}),
但:Q({b:'or',p:['ink','gold'],
 f:()=>G('gm',ppl(120,256,1.25,'#7cc8ff'))+G('sn',H.sun(246,130,36)+ln('M180 196H312','#8a5a2c',9)),
 c:[.1,'“다 좋아요!” 하던 [사람(亻)]이',1.8,'{아침(旦)}만 되면 한마디 덧붙여요',3.5,'“음… 하나만 빼고요”',5.2,'“{다만}, 5분만 더 잘게요”'],q:[['@120,116',2,'다만 말이죠…','#2f78b8'],['f',3.6,'또 시작이네!']],e:'다만, 나도 졸리다',x:6,
 r:()=>{pop('gm',.2);fly('sn',[[0,120],[0,0]],1,.8);s('ding',1.7);wob('gm',1.9,5,.8);turn('gm',0,2.8,1);turn('sn',1,3.6,1.1)}}),
芋:Q({b:'gr',p:['leaf','brown'],
 m:()=>G('gd',bo(90,130,220,132,'#c9a070','#8a5a3a',10)),
 f:()=>G('gs',ln('M200 130V90M200 110Q170 100 160 70M200 110Q230 100 240 70','#4f9f45',7)+pa('M200 96Q170 70 200 44Q230 70 200 96ZM160 74Q130 70 132 40Q166 44 160 74ZM240 74Q270 70 268 40Q234 44 240 74Z','#8ccb6c','#3f7f35',4),'50% 100%')+G('tr',el(200,190,34,28,'#a8723e','#5a3a1a',5)+el(150,206,22,18,'#a8723e','#5a3a1a',4)+el(250,206,22,18,'#a8723e','#5a3a1a',4)+ln('M180 180h40M176 194h48','#5a3a1a',3)),
 c:[.1,'파릇한 [풀(艹)]을 쑤욱 당기면',1.8,'{둥글둥글(于)} 알이 주렁주렁!',3.4,'미끌미끌, 포슬포슬',5.2,'땅속의 {토란}이에요'],q:[['f',1.8,'영차! 뽑았다!'],['f',3.4,'대박, 세 개나!']],e:'토란국 먹자~',x:3,
 r:()=>{pop('gd',.1);pop('gs',.2);wob('gs',.8,6,.8);pop('tr',1.4);mv('tr',[[0,0],[0,-12],[0,0]],1.7,.6);s('pop',1.6);sf(3,2);turn('gs',0,2.6,.9);hide('gd',3);turn('tr',1,3.4,1.2)}}),
拭:Q({b:'wa',p:['skin','violet'],
 f:()=>G('wd',bo(180,80,130,140,'#dff1ff','#8a5a2c',9)+ln('M245 80V220M180 150H310','#8a5a2c',6))+G('mu',ci(210,112,13,'rgba(130,100,60,.5)')+ci(280,118,16,'rgba(130,100,60,.5)')+ci(216,186,15,'rgba(130,100,60,.5)')+ci(284,190,12,'rgba(130,100,60,.5)'))+G('cl',pa('M196 180Q210 160 240 166Q270 160 276 186Q280 212 250 206Q214 214 196 180Z','#ffd34d','#a87400',5)),
 c:[.1,'[손(扌)]에 걸레를 쥐고서',1.8,'위에서 아래로, {격식(式)}대로!',3.4,'뽀득뽀득, 반짝반짝',5.2,'깨끗하게 {닦아요}'],q:[['f',2,'호~ 쓱쓱'],['f',3.5,'유리가 사라졌다!']],e:'쿵! 유리 있었네',x:5,
 r:()=>{grow(0,.2,1);pop('wd',.5);pop('mu',.7);pop('cl',1.1);mv('cl',[[0,0],[-20,-70],[40,-70],[-10,0],[40,10],[0,0]],1.4,1.4);s('wind',1.6);s('wind',2.2);hide('mu',2.2);hide('wd',3);turn('cl',1,3.2,1.5)}}),
婆:Q({b:'pk',p:['water','pink'],
 f:()=>G('gr',ppl(200,262,1.75,'#d98ab0',{h:'#e8ebf2',x:'<circle cx="0" cy="-86" r="10" fill="#e8ebf2" stroke="#c98b4f" stroke-width="2"/>'}))+G('wr',ln('M178 158q8 -7 16 0t16 0t16 0M172 184q5 -5 10 0M218 184q5 -5 10 0','#b8845a',3)),
 c:[.1,'이마에 잔잔한 [물결(波)] 주름',1.8,'평생 가족을 돌본 {여자(女)}',3.4,'“우리 강아지, 밥 먹었니?”',5.2,'다정한 {할미}예요'],q:[['@200,88',1.9,'많이 먹어라~','#a84a70'],['f',3.4,'벌써 세 그릇째예요']],e:'할머니 밥이 최고!',
 r:()=>{pop('gr',.2);pop('wr',1.2);mv('gr',[[0,0],[0,4],[0,0]],1.8,.7);mv('wr',[[0,0],[0,4],[0,0]],1.8,.7);s('ding',1.9);turn('wr',0,2.7,1.1);turn('gr',1,3.6,1.3)}}),
貼:Q({b:'ye',p:['gold','red'],
 f:()=>G('wl',bo(196,70,110,170,'#e8d3a8','#a8823c',6))+G('st',bo(212,90,36,44,'#fff','#d9302c',4)+word(230,120,'福','#d9302c',24)+bo(258,96,34,34,'#7cc8ff','#2f78b8',4)+H.star(275,113,10)+bo(216,150,72,40,'#ff9ac0','#a84a70',4)+word(252,177,'세일','#fff',22)),
 c:[.1,'[돈(貝)]처럼 얇은 종이에 풀칠을',1.8,'자리를 {차지하게(占)} 척!',3.4,'여기도 척, 저기도 척척',5.2,'찰싹 {붙였어요}'],q:[['f',2,'스티커 놀이 좋아!'],['f',3.5,'벽이 안 보여!']],e:'이마에도 하나, 척',x:5,
 r:()=>{grow(0,.2,1.1);pop('wl',.6);sh.drop('st',1.3);s('tick',1.9);s('tick',2.2);hide('wl',3);turn('st',1,3.2,1.3)}}),
倣:Q({b:'or',p:['ink','violet'],
 f:()=>G('gm',ppl(120,256,1.25,'#ffd34d',{x:'<path d="M18 -34L40 -60" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'}))+G('gn',ppl(256,256,1.25,'#7cc8ff',{x:'<path d="M18 -34L40 -60" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'})),
 c:[.1,'앞에 선 [사람(亻)]이 손을 들면',1.8,'뒷사람도 {놓칠세라(放)} 번쩍!',3.4,'깡충 뛰면 똑같이 깡충!',5.2,'그대로 {본떠요}'],q:[['@120,116',1.7,'따라 하지 마!','#a87400'],['@256,116',2.7,'따라 하지 마!','#2f78b8']],e:'따라 하지 마! …나도?',x:2,
 r:()=>{pop('gm',.2);pop('gn',.6);mv('gm',[[0,0],[0,-24],[0,0]],1.3,.5);mv('gn',[[0,0],[0,-24],[0,0]],1.8,.5);s('hop',1.4);s('hop',1.9);turn('gm',0,2.9,1);turn('gn',1,3.7,1.4)}})
});

/* N1 Part 87 (諦煎緻哺罵乞倹嗅蔑繭) — 2026-12-22 */
Object.assign(window.KTAKE,{
諦:Q({b:'ye',p:['ink','gold'],
 f:()=>G('kg',ppl(246,256,1.55,'#d9302c',{x:'<path d="M-24 -70L-20 -96L-8 -82L0 -100L8 -82L20 -96L24 -70Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>'})),
 c:[.1,'“안 된다!” 딱 잘라 [말(言)]하는',1.8,'높고 높은 {임금(帝)}님',3.4,'곰곰이 살펴보고는 끄덕…',5.2,'뜻을 {살펴} 받아들여요'],q:[['@246,66',1.9,'안 된다면 안 돼!','#a8322a'],['f',3.4,'네… 단념할게요']],e:'간식은 포기 못 해!',x:4,
 r:()=>{grow(0,.2,1.2);pop('kg',1);sh.shake('kg',1.9,.5,3);s('alert',1.9);sf(5,2);turn('kg',1,3.2,1.5)}}),
煎:Q({b:'or',p:['violet','red'],
 f:()=>G('pt',pa('M136 120H264Q276 190 240 200H160Q124 190 136 120Z','#8a5a3a','#4a2a1a',6)+bo(128,106,144,18,'#a8723e','#4a2a1a',8)+ln('M272 140L312 124','#4a2a1a',12))+G('fr',H.flame(150,262,.9)+H.flame(200,262,1)+H.flame(250,262,.9))+G('sm',ln('M170 96q-12 -14 0 -26t0 -26M200 92q-12 -14 0 -26t0 -26M230 96q-12 -14 0 -26t0 -26','#c4ccd6',7)),
 c:[.1,'약탕기 [앞(前)]에 쪼그려 앉아',1.8,'{불(灬)}을 살살 부채질해요',3.4,'보글보글, 한나절이나…',5.2,'정성으로 {달여요}'],q:[['f',2,'졸면 안 돼… 쿨'],['f',3.5,'앗, 다 졸았나?!']],e:'으, 써! 사탕 주세요',x:5,
 r:()=>{pop('pt',.2);pop('fr',1);wob('fr',1.2,5,1.6);pop('sm',1.7);mv('sm',[[0,8],[0,-8],[0,4]],1.8,1);hide('sm',2.8);turn('pt',0,2.7,1.1);turn('fr',1,3.7,1.1)}}),
緻:Q({b:'vi',p:['red','violet'],
 f:()=>G('wv',bo(176,90,136,140,'#fff6dd','#8a5a2c',5)+[0,1,2,3,4,5,6].map(i=>ln(`M180 ${106+i*18}H308`,i%2?'#7cc8ff':'#ee5a4c',7)).join('')+[0,1,2,3,4,5,6].map(i=>ln(`M${190+i*18} 94V226`,'#c3a2f5',5)).join('')),
 c:[.1,'고운 [실(糸)] 한 올 한 올을',1.8,'끝까지 {이르게(致)} 엮고 또 엮어',3.4,'바늘 하나 못 들어가겠네!',5.2,'촘촘하고 {빽빽해요}'],q:[['f',2,'눈이 빙글빙글 돌아'],['f',3.6,'물도 안 새겠다!']],e:'한 올 삐져나왔는데…',x:4,
 r:()=>{grow(0,.2,1.2);pop('wv',.9);A('wv',[.1,.5,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.9,1.2);s('tick',1.2);s('tick',1.6);s('tick',2);turn('wv',1,3.1,1.8)}}),
哺:Q({b:'pk',p:['red','violet'],
 f:()=>G('bd',H.bird(250,120,1.5,'#ff9a5a'))+G('ns',pa('M176 210H312Q300 252 244 254Q188 252 176 210Z','#c98b4f','#7a4f28',5)+[214,246,278].map(x=>ci(x,196,15,'#ffd34d','#a87400',4)+pa(`M${x-6} 184L${x} 172L${x+6} 184Z`,'#ff7a3c')+ci(x-5,194,2.5,'#222')+ci(x+5,194,2.5,'#222')).join('')),
 c:[.1,'짹짹! [입(口)]을 쩍 벌린 아기 새',1.8,'어미가 물어다 {크게(甫)} 키워요',3.5,'자, 아~ 하렴',5.2,'정성껏 {먹여요}'],q:[['@246,166',1.9,'나 먼저! 나!','#a87400'],['f',3.6,'나도 아~~']],e:'지렁이였어… 퉤',x:4,
 r:()=>{grow(0,.2,.9);pop('ns',.7);fly('bd',[[130,-60],[0,0]],1.2,.6);mv('ns',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.7,1);mv('bd',[[0,0,0],[-6,20,20],[0,0,0]],2,.7);hide('bd',3);turn('ns',1,3.2,1.4)}}),
罵:Q({b:'re',p:['iron','brown'],a:'CR',ao:'ANG',
 f:()=>G('hs',horse(200,262,1.3))+G('nt',[0,1,2,3,4,5].map(i=>ln(`M${116+i*34} 50V104`,'#5d6976',5)).join('')+[0,1,2].map(i=>ln(`M108 ${54+i*24}H294`,'#5d6976',5)).join('')),
 c:[.1,'사고뭉치 {말(馬)}을 붙잡아',1.8,'[그물(罒)]을 휙 씌워 놓고',3.4,'“당근 밭을 다 망쳤잖아!!”',5.2,'버럭버럭 {욕해요}'],q:[['a',2,'이 말썽꾸러기!','#a8322a'],['f',3.4,'고운 말 쓰세요~']],e:'말한테 말로 하네',x:4,ax:1,
 r:()=>{pop('hs',.2);fly('nt',[[0,-110],[0,30],[0,0]],1.3,.6);s('thud',1.7);sh.shake('hs',1.9,.7,4);turn('nt',0,2.7,.9);turn('hs',1,3.4,1.7)}}),
乞:Q({b:'gy',p:['ink','violet'],w:0,
 f:()=>G('gm',ppl(190,240,1.5,'#a8a29a',{m:'M-7 -47Q0 -53 7 -47'}),'50% 100%')+G('bw',H.bowl(276,240,.8)),
 c:[.1,'며칠 굶은 [사람(𠂉)] 하나가',1.8,'허리를 {굽히고(乙)} 또 굽혀',3.4,'“한 푼만 줍쇼…”',5.2,'간절하게 {빌어요}'],q:[['@190,90',1.9,'배가 고파요…','#5d6976'],['f',3.4,'제 도시락 나눠요!']],e:'같이 먹으니 더 맛있다',
 r:()=>{pop('gm',.2);pop('bw',.5);A('gm',[0,24,0,24,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1,1.6);s('sad',1.8);hide('bw',2.9);turn('gm',1,3.3,1.2);grow(0,2.6,.8)}}),
倹:Q({b:'gr',p:['ink','leaf'],
 f:()=>G('gm',ppl(116,256,1.2,'#a9b87a',{x:'<path d="M-14 -16h12v12h-12z" fill="#e8d3a8" stroke="#6a6a3a" stroke-width="3"/>'}))+G('pg',pig(250,220,1.2)+bo(240,150,26,6,'#8f3a5a','#8f3a5a',2))+G('cn',H.coin(253,118,13)),
 c:[.1,'낡은 옷을 기워 입는 [사람(亻)]',1.8,'{모두(佥)} 아껴서 저금통에 쏙!',3.4,'불도 끄고, 물도 잠그고',5.2,'알뜰하고 {검소해요}'],q:[['@116,116',1.9,'티끌 모아 태산!','#6a7a3a'],['f',3.5,'나도 저금할래']],e:'짤랑… 100원 끝',x:5,
 r:()=>{pop('gm',.2);pop('pg',.7);fly('cn',[[0,-90],[0,0],[0,30]],1.4,.8,'ease-in');s('ding',2);hide('cn',2.2);wob('pg',2.1,5,.5);turn('gm',0,2.7,1);turn('pg',1,3.5,1.2)}}),
嗅:Q({b:'or',p:['red','violet'],
 f:()=>G('no',pa('M210 80Q240 74 246 100L268 176Q280 214 236 216Q190 216 200 178Z','#f7d0aa','#c98b4f',6)+el(220,202,8,6,'#8a5a3a')+el(248,202,8,6,'#8a5a3a'))+G('fw',flw(290,240,13,'#ff9ac0')+ln('M290 254V262','#4f9f45',5)+ln('M290 220q-14 -10 -10 -22M302 222q8 -14 0 -26','#ffb36b',5)),
 c:[.1,'[입(口)]은 꼭 다물고',1.7,'킁킁! {냄새(臭)}를 따라가요',3.3,'꽃향기? 아니, 이건 설마…',5.2,'코로 {맡아요}'],q:[['f',2,'킁킁킁…'],['f',3.5,'군만두다!!']],e:'어느 집이지? 돌격!',x:2,
 r:()=>{grow(0,.2,.9);pop('no',.8);pop('fw',1.3);A('no',[[1,1],[1.12,.94],[1,1],[1.12,.94],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.7,1);s('wind',1.8);s('wind',2.3);hide('fw',3);turn('no',1,3.1,1.7)}}),
蔑:Q({b:'gy',p:['leaf','ink@332,120','violet'],a:'CR',
 f:()=>G('gs',[120,160,200,240,280].map(x=>H.sprout(x,90,1)).join(''),'50% 100%')+G('ey',H.eye(160,130,1.2)+H.eye(244,130,1.2)+pa('M128 104H196V130H128ZM212 104H280V130H212Z','#f7d0aa'))+G('gm',ppl(200,262,1.15,'#6a45ad',{m:'M-8 -48L8 -52'})),
 c:[.1,'남을 [풀(艹)] 보듯 하찮게',1.7,'{눈(罒)}을 내리깔고 “흥!”',3.3,'[지킬(戍)] 예의도 다 잊었어요',5.2,'그렇게 {업신여기면} 안 돼요'],q:[['a',1.8,'별것도 아닌 게','#a8322a'],['f',3.4,'너, 후회할걸?']],e:'친절하면 친구가 생겨',x:4,ax:5,
 r:()=>{pop('gs',.2);pop('ey',.8);pop('gm',1.2);sh.puls('ey',1.6,.8,.06);s('alert',1.7);turn('gs',0,2.6,.7);turn('ey',1,3.1,.8);turn('gm',2,3.8,1.1)}}),
繭:Q({b:'gr',p:['leaf','violet@336,140','red@92,200','ink@336,200'],
 f:()=>G('gs',ln('M110 90Q200 50 296 80','#7a4f28',10)+[140,190,250].map(x=>pa(`M${x} 74q14 -30 36 -16q-6 24 -36 16z`,'#8ccb6c','#3f7f35',4)).join(''))+G('co',el(200,180,72,54,'#fff','#8d97a6',6)+ln('M136 164Q200 130 264 166M130 186Q200 160 270 188M140 206Q200 186 260 208','#c4ccd6',5))+G('wm',ln('M168 186q16 -24 32 0t32 0','#8ccb6c',15)+ci(236,184,10,'#8ccb6c','#3f7f35',3)+ci(238,182,2.5,'#222')),
 c:[.1,'뽕잎 [풀(艹)]을 실컷 먹은 [벌레(虫)]',1.8,'[실(糸)]을 뽑아 {덮고(冂)} 쏙 들어가',3.5,'“봄에 나방이 될 거야!”',5.2,'하얀 실 집, {고치}예요'],q:[['f',2.1,'이불이 푹신하겠다'],['f',3.7,'잘 자~']],e:'나도 이불 돌돌돌',x:6,
 r:()=>{pop('gs',.2);pop('wm',.4);mv('wm',[[-60,-90],[-20,-60],[0,0]],.5,.9);pop('co',1.6);A('co',[.2,.7,1].map(k=>({opacity:Math.min(1,k+.2),transform:`scale(${k})`})),1.6,.7);hide('wm',2.3);turn('gs',0,2.6,.6);turn('co',1,3,.7);grow(2,3.6,.7);grow(3,4.2,.7)}})
});

/* N1 Part 88 (拶捗捻拉淫潰汰溺氾沃) — 2026-12-22 */
Object.assign(window.KTAKE,{
拶:Q({b:'ni',p:['skin','water','gold'],a:'C2',
 f:()=>G('mn',H.moon(280,80,28)+H.star(200,60,8)+H.star(160,90,7))+G('rv',pa('M170 130q16 -14 32 0t32 0t32 0t32 0v24q-16 14 -32 0t-32 0t-32 0t-32 0z','#8ccdf5','#2f78b8',4)),
 c:[.1,'[손(扌)]을 꼭 모으고',1.7,'{냇물(巛)}처럼 졸졸 따라다니며',3.3,'[저녁(夕)]에도 꾸벅, 인사해요',5.2,'꾹 {짓누르듯} 바짝 다가가요'],q:[['a',1.8,'안녕히 주무세요~','#c04a78'],['f',3.4,'벌써 열 번째 인사야']],e:'꾸벅꾸벅… 졸려',x:6,
 r:()=>{grow(0,.2,1);pop('mn',.5);pop('rv',1.3);mv('a',[[0,0,0],[0,4,16],[0,0,0],[0,4,16],[0,0,0]],1.7,1.2);turn('rv',1,2.7,.9);turn('mn',2,3.6,1.2)}}),
捗:Q({b:'ye',p:['skin','red'],
 f:()=>G('ch',bo(190,80,116,150,'#fff','#5d6976',6)+ln('M206 206L236 170L262 180L294 110','#ee5a4c',8)+pa('M300 98l-18 6l14 14z','#ee5a4c')+word(230,112,'진도','#2f78b8',22)),
 c:[.1,'[손(扌)]을 부지런히 놀리면',1.8,'한 {걸음(歩)}, 또 한 걸음',3.4,'어느새 이만큼이나 왔어요!',5.2,'일을 척척 {쳐} 나가요'],q:[['f',2,'오늘도 한 파트 끝!'],['f',3.6,'그래프가 쑥쑥!']],e:'이제 놀아도 되지?',x:3,
 r:()=>{grow(0,.2,1);pop('ch',.8);mv('f',[[0,0],[-14,-10],[-28,0],[-14,-10],[0,0]],1.6,1);s('hop',1.7);s('hop',2.1);s('ding',2.3);turn('ch',1,3.1,1.3)}}),
捻:Q({b:'or',p:['skin','violet'],
 f:()=>G('tw',pa('M190 90Q244 130 296 90V130Q250 150 296 178V214Q244 176 190 214V178Q238 150 190 130Z','#7cc8ff','#2f78b8',6)+ln('M200 110Q244 142 286 110M200 194Q244 162 286 194','#dff1ff',5))+G('dr',H.drop(230,232,.8)+H.drop(256,238,.8)),
 c:[.1,'젖은 수건을 [손(扌)]에 쥐고',1.8,'{생각(念)}을 짜내듯 꽈악!',3.4,'물이 뚝뚝, 아이디어도 뚝뚝',5.2,'돌돌 {비틀어요}'],q:[['f',2,'으으으… 나와라!'],['f',3.5,'떠올랐다! 떡볶이!']],e:'그건 저녁 메뉴잖아',x:4,
 r:()=>{grow(0,.2,1);pop('tw',.8);A('tw',[[1,1],[.8,1.05],[1,1],[.75,1.05],[1,1]].map(k=>({opacity:1,transform:`scale(${k[0]},${k[1]})`})),1.5,1.3);pop('dr',1.9);mv('dr',[[0,-10],[0,14],[0,-10],[0,14]],1.9,.9);s('splash',2);hide('dr',2.9);turn('tw',1,3.1,1.3)}}),
拉:Q({b:'gr',p:['skin','violet'],a:'C1',
 f:()=>G('gm',ppl(256,256,1.3,'#ffd34d',{m:'M-7 -47Q0 -53 7 -47'}))+G('rp',ln('M96 222Q160 236 230 214','#a8723e',7)),
 c:[.1,'우두커니 {서(立)} 있는 사람을',1.8,'[손(扌)]으로 덥석 잡아서',3.4,'“이리 와, 빨리빨리!”',5.2,'질질 {끌고} 가요'],q:[['a',1.8,'병원 가자!','#2f78b8'],['@256,110',3,'주사 싫어요~!','#a87400']],e:'나도 끌려간다아',x:5,ax:1,
 r:()=>{pop('gm',.2);pop('rp',1.3);['gm','rp'].forEach(n=>mv(n,[[0,0],[-26,0],[-16,0],[-34,0],[0,0]],1.6,1.3));s('wind',1.8);s('wind',2.3);grow(0,2.6,.9);hide('rp',3);turn('gm',1,3.4,1.2)}}),
淫:Q({b:'vi',p:['water','violet@336,90','ink@336,190'],
 f:()=>G('tv',bo(180,90,124,96,'#333','#111',9)+bo(192,102,100,72,'#7cc8ff')+H.heart(242,136,1.2)+ln('M210 186L200 204M274 186L284 204','#333',7))+G('hd',H.hand(240,236,1.1,0)),
 c:[.1,'달콤한 유혹에 [물(氵)] 젖듯 폭',1.8,'{손(爫)}을 뻗어 자꾸 “한 편만 더”',3.5,'할 일을 [짊어진(壬)] 것도 잊고',5.2,'지나치게 빠져 {음란해요}'],q:[['f',2.1,'벌써 새벽이야!'],['f',3.7,'이제 그만 끄자']],e:'절제, 절제! 딸깍',x:4,
 r:()=>{grow(0,.2,1);pop('tv',.6);pop('hd',1.5);mv('hd',[[0,0],[0,-14],[0,0],[0,-14],[0,0]],1.7,1);sf(4,2);turn('hd',1,2.7,1);turn('tv',2,3.6,1.1)}}),
潰:Q({b:'wa',p:['water','brown'],
 f:()=>G('wl',[0,1,2,3].map(r=>[0,1,2].map(i=>bo(176+i*44-(r%2)*12,130+r*32,42,30,'#c4beb4','#6f6a62',5)).join('')).join(''))+G('wv',pa('M60 262V170Q90 120 140 130Q180 140 170 170Q160 160 146 168Q170 200 190 262Z','#7cc8ff','#2f78b8',5)),
 c:[.1,'[물(氵)]이 자꾸자꾸 불어나서',1.8,'{귀한(貴)} 둑을 철썩철썩!',3.4,'금이 쩍… 와르르르!',5.2,'한꺼번에 {무너졌어요}'],q:[['f',2,'어, 어, 어?!'],['f',3.4,'도망쳐!!']],e:'다시 쌓자, 튼튼하게',x:2,
 r:()=>{pop('wl',.2);fly('wv',[[-160,40],[-40,0],[0,0]],.9,.9);s('splash',1.5);sh.shake('wl',1.7,1,6);s('thud',2.2);s('thud',2.6);sf(2,2);turn('wv',0,2.7,1);turn('wl',1,3.4,1.5)}}),
汰:Q({b:'be',p:['water','orange'],
 f:()=>G('sv',pa('M166 150H314Q304 196 240 198Q176 196 166 150Z','#c98b4f','#7a4f28',6)+el(240,150,74,14,'#e8d3a8','#7a4f28',5)+[210,230,250,270].map(x=>ci(x,150,5,'#fff','#c98b4f',2)).join(''))+G('st',[[206,220],[240,232],[272,220]].map(q=>ci(q[0],q[1],7,'#8d97a6','#5d6976',3)).join('')),
 c:[.1,'바가지에 [물(氵)]을 붓고',1.7,'{크게(太)} 이리저리 흔들흔들',3.3,'쌀은 남고 돌은 쏙쏙 빠져요',5.2,'조리로 {일어서} 가려내요'],q:[['f',1.9,'흔들어 흔들어~'],['f',3.5,'밥에서 돌 안 씹혀!']],e:'쌀도 다 흘렸네…',x:5,
 r:()=>{grow(0,.2,1);pop('sv',.7);mv('sv',[[0,0],[-24,0],[24,0],[-24,0],[24,0],[0,0]],1.3,1.5);s('splash',1.4);s('splash',2);pop('st',1.9);mv('st',[[0,-20],[0,20]],1.9,.8);hide('st',2.8);turn('sv',1,3,1.3)}}),
溺:Q({b:'wa',p:['water','violet'],
 f:()=>G('gm',ppl(230,200,1.2,'#ee5a4c',{m:'M-7 -47Q0 -54 7 -47',x:'<path d="M18 -32L36 -66M-18 -32L-36 -66" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'}))+G('se',pa('M130 176q17 -14 34 0t34 0t34 0t34 0t34 0t34 0V262H130Z','rgba(124,200,255,.85)','#2f78b8',5))+G('tb',ci(300,166,24,'none','#ee5a4c',13)+ci(300,166,24,'none','#8f1d1a',1)),
 c:[.1,'깊은 [물(氵)]에 풍덩!',1.7,'힘이 {약해서(弱)} 허우적허우적',3.3,'“어푸! 살려 주세요!”',5.2,'그만 물에 {빠졌어요}'],q:[['@230,80',1.7,'어푸어푸!','#a8322a'],['f',2.8,'튜브 받아!']],e:'휴, 준비 운동은 필수!',x:4,
 r:()=>{grow(0,.2,1);pop('se',.4);fly('gm',[[0,-150],[0,10],[0,0]],.7,.5);s('splash',1.1);mv('gm',[[0,0],[0,20],[0,-4],[0,20],[0,0]],1.4,1.4);sf(2,1.5);fly('tb',[[60,-60],[0,0]],2.2,.5);hide('tb',3.1);hide('se',3.1);turn('gm',1,3.2,1.3)}}),
氾:Q({b:'gy',p:['water','ink'],
 f:()=>G('hs',H.house(240,236,.9))+G('fl',pa('M60 214q20 -16 40 0t40 0t40 0t40 0t40 0t40 0t40 0V262H60Z','#8ccdf5','#2f78b8',5)),
 c:[.1,'장맛비에 불어난 [강물(氵)]이',1.8,'{구부정한(㔾)} 둑을 훌쩍 넘어',3.4,'마을까지 졸졸, 콸콸!',5.2,'사방으로 {넘쳐요}'],q:[['f',2,'신발이 떠내려가!'],['f',3.5,'지붕 위로 가자!']],e:'개구리는 신났지롱',x:3,
 r:()=>{grow(0,.2,1);pop('hs',.4);fly('fl',[[0,70],[0,20],[0,0]],1.1,1.1);s('splash',1.5);s('splash',2.1);mv('fl',[[0,0],[-10,-6],[8,-4],[0,0]],2.1,.8);hide('hs',3);turn('fl',1,3.1,1.1)}}),
沃:Q({b:'gr',p:['water','leaf'],
 f:()=>G('gd',pa('M150 262Q180 230 240 230Q300 230 330 262Z','#7a4f28','#4a2a1a',5))+G('sp',H.sprout(240,234,2.4),'50% 100%'),
 c:[.1,'촉촉한 [물(氵)]을 듬뿍 주니',1.8,'{어린(夭)} 싹이 쑥쑥 자라요',3.4,'지렁이도 꿈틀, 흙이 포슬포슬',5.2,'땅이 {기름져요}'],q:[['f',2,'하루 만에 이만큼!'],['f',3.6,'수박도 심을까?']],e:'나한테도 물 좀 줘',x:5,
 r:()=>{grow(0,.2,1);pop('gd',.4);pop('sp',1.1);A('sp',[.2,.5,.8,1].map(k=>({opacity:1,transform:`scale(${k})`})),1.1,1.4);s('pop',1.3);s('pop',1.9);hide('gd',3);turn('sp',1,3.1,1.3)}})
});

/* N1 Part 89 (濫伎僅傲侶憬慄楷桁梗) — 2026-12-22 */
Object.assign(window.KTAKE,{
濫:Q({b:'wa',p:['water','ink'],
 f:()=>G('tb',bo(178,170,136,80,'#fff','#5d6976',18)+ln('M196 250v10M296 250v10','#5d6976',8)+ln('M300 170V130H270V144','#5d6976',9))+G('wt',pa('M170 172q18 -16 36 0t36 0t36 0t36 0q16 30 6 90H290V200H200V262H164Q156 200 170 172Z','#8ccdf5','#2f78b8',5)),
 c:[.1,'욕조에 [물(氵)]을 틀어 놓고',1.8,'빤히 {보고(監)} 있었는데도',3.4,'어어, 콸콸콸!',5.2,'순식간에 {넘쳤어요}'],q:[['f',2,'잠깐 딴생각했더니…'],['f',3.6,'아래층에 비 온대!']],e:'걸레! 걸레 가져와!',x:2,
 r:()=>{grow(0,.2,1);pop('tb',.7);pop('wt',1.7);s('splash',1.8);s('splash',2.4);sh.puls('wt',2,.8,.05);sf(2,2);hide('tb',3);turn('wt',1,3.1,1.8)}}),
伎:Q({b:'re',p:['ink','violet'],
 f:()=>G('gm',ppl(210,250,1.5,'#d9302c',{x:'<path d="M18 -34L44 -62M-18 -34L-44 -62" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'}))+G('bl',ci(130,96,14,'#ffd34d','#a87400',4)+ci(210,60,14,'#7cc8ff','#2f78b8',4)+ci(290,96,14,'#8ccb6c','#3f7f35',4)),
 c:[.1,'무대에 오른 광대 [사람(亻)]',1.8,'팔다리를 {가르며(支)} 휙휙 돌고',3.4,'공 세 개도 척척!',5.2,'놀라운 {재간}이에요'],q:[['@210,110',1.9,'자, 보시라!','#a8322a'],['f',3.5,'앙코르! 앙코르!']],e:'나는 혀로 파리 잡기!',x:3,
 r:()=>{pop('gm',.2);pop('bl',.9);A('bl',[0,120,240,360].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.2,1.4);mv('gm',[[0,0,0],[0,-10,-8],[0,0,8],[0,0,0]],1.6,1);s('hop',1.6);s('hop',2.1);hide('bl',2.9);turn('gm',1,3.4,1.2);grow(0,2.6,.9)}}),
僅:Q({b:'gr',p:['ink','brown'],
 f:()=>G('gm',ppl(230,206,1.2,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('md',pa('M150 200Q190 186 232 196Q280 184 322 202L326 262H146Z','#8a6a4a','#5a3f28',5)+el(190,226,14,6,'#5a3f28')+el(276,232,14,6,'#5a3f28')),
 c:[.1,'어쩌다 늪에 빠진 [사람(亻)]',1.8,'{진흙(堇)}이 허리까지 꿀렁꿀렁',3.4,'끙… 뽕! 신발만 두고 나왔네',5.2,'{겨우} 빠져나왔어요'],q:[['@230,96',1.9,'으으, 안 빠져!','#2f78b8'],['f',3.5,'내 손 잡아!']],e:'신발은 진흙이 먹었대',x:5,
 r:()=>{pop('md',.2);pop('gm',.4);mv('gm',[[0,0],[-6,-8],[6,0],[-6,-10],[0,-26]],1.1,1.6);s('splash',1.4);s('pop',2.6);grow(0,2.5,.9);hide('gm',3.1);turn('md',1,3.4,1.5)}}),
傲:Q({b:'ye',p:['ink','violet'],
 f:()=>G('gm',ppl(130,256,1.3,'#8a5ad0',{h:'#ffcf4d',m:'M-8 -50Q2 -46 9 -52',x:'<path d="M-6 -36Q0 -28 6 -36" stroke="#ffd34d" stroke-width="5" fill="none"/>'}),'50% 100%')+G('th',pa('M210 256V130Q212 80 252 78Q292 80 294 130V256Z','#d9486a','#8f1d3a',6)+bo(200,196,104,22,'#ffd34d','#a87400',6)+ci(252,104,9,'#ffd34d','#a87400',3)),
 c:[.1,'콧대가 하늘까지 솟은 [사람(亻)]',1.8,'일은 안 하고 {놀기(敖)}만 해요',3.4,'“내가 제일 잘났지, 흥!”',5.2,'잘난 척 {거만해요}'],q:[['@130,110',1.9,'부채질 좀 해 봐','#6a45ad'],['f',3.4,'콧구멍 다 보여요']],e:'벼는 익을수록 숙인대',x:4,
 r:()=>{pop('th',.2);pop('gm',.7);A('gm',[0,-14,-14,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.5,1.3);s('alert',1.8);turn('gm',0,2.7,1);turn('th',1,3.5,1.4)}}),
侶:Q({b:'pk',p:['ink','red'],
 f:()=>G('gm',ppl(150,256,1.3,'#7cc8ff')+girl(224,256,1.2,'#ff9ac0'))+G('ht',H.heart(190,110,1.5)),
 c:[.1,'어디를 가든 꼭 둘이서',1.8,'[사람(亻)]이 {등뼈(呂)}처럼 나란히',3.4,'추울 때도 더울 때도 함께!',5.2,'평생의 {짝}이에요'],q:[['f',1.9,'손 꼭 잡았네~'],['f',3.5,'나는 파리랑…']],e:'내 짝은 어디 있을까',x:5,
 r:()=>{pop('gm',.2);mv('gm',[[0,0],[0,-8],[0,0],[0,-8],[0,0]],1,1.4);s('hop',1.1);s('hop',1.7);pop('ht',1.7);sh.puls('ht',1.9,.8,.15);hide('ht',2.8);grow(0,2.6,.9);turn('gm',1,3.3,1.3)}}),
憬:Q({b:'sky',p:['red','violet'],
 f:()=>G('pi',bo(170,84,142,120,'#cfe9ff','#8a5a2c',8)+mtn(222,196,80,70)+mtn(274,196,64,54)+H.sun(286,110,12)),
 c:[.1,'그림 속 아름다운 {경치(景)}를',1.8,'[마음(忄)]에 살며시 그려 보니',3.4,'아, 이래서 다들 가는구나!',5.2,'가슴 깊이 {깨달아요}'],q:[['f',2,'나도 가 보고 싶다…'],['f',3.6,'비행기표는 얼마지?']],e:'일단 동네 뒷산부터',x:5,
 r:()=>{pop('pi',.2);sh.puls('pi',.9,1,.04);grow(0,1.6,1);s('ding',1.9);sh.puls('pi',2,.7,.06);turn('pi',1,3,1.7)}}),
慄:Q({b:'or',p:['red','brown'],
 f:()=>G('ch',[[210,200],[274,206],[242,150]].map(q=>Array.from({length:14},(_,i)=>{const a=i*.449;return ln(`M${q[0]+20*Math.cos(a)} ${q[1]+20*Math.sin(a)}L${q[0]+34*Math.cos(a)} ${q[1]+34*Math.sin(a)}`,'#6f8f3a',4)}).join('')+ci(q[0],q[1],23,'#a9c86a','#6f8f3a',4)+pa(`M${q[0]-12} ${q[1]+6}Q${q[0]} ${q[1]-20} ${q[0]+12} ${q[1]+6}Z`,'#8a4a2a','#5a2a1a',3)).join('')),
 c:[.1,'가을 산에서 {밤송이(栗)}가 툭!',1.8,'가시에 찔릴까 [마음(忄)]이 덜덜',3.4,'머리 위로 떨어지면 어쩌지?',5.2,'무서워서 {떨려요}'],q:[['f',2,'모자 쓰고 올걸…'],['f',3.5,'으악, 또 떨어진다!']],e:'군밤은 하나도 안 무서워',x:5,
 r:()=>{sh.drop('ch',.2);s('thud',.8);s('thud',1.2);sf(5,1.4);sh.shake('f',1.8,1.1,3);grow(0,1.7,1);turn('ch',1,3,1.7)}}),
楷:Q({b:'be',p:['wood','violet'],o:'GLS',
 f:()=>G('pp',bo(190,80,116,150,'#fff','#8a5a2c',6)+word(248,150,'永','#222',58)+word(248,210,'一二三','#222',26))+G('br',ln('M326 76L292 140','#a8723e',9)+pa('M296 132L284 160L280 142Z','#333','#111',3)),
 c:[.1,'곧게 자란 [나무(木)]처럼',1.8,'획이 {모두(皆)} 반듯반듯!',3.4,'“이대로 따라 쓰면 돼요”',5.2,'글씨의 {본보기}예요'],q:[['f',2,'와, 인쇄한 것 같아'],['f',3.6,'나도 써 볼래!']],e:'…지렁이가 됐네',x:4,
 r:()=>{grow(0,.2,1);pop('pp',.7);pop('br',1.2);mv('br',[[0,0],[-60,-10],[-20,30],[-60,60],[0,0]],1.4,1.4);s('tick',1.6);s('tick',2.1);hide('br',3);turn('pp',1,3.1,1.8)}}),
桁:Q({b:'gr',p:['wood','ink'],
 f:()=>G('ps',bo(184,130,20,130,'#c98b4f','#7a4f28',5)+bo(286,130,20,130,'#c98b4f','#7a4f28',5))+G('bm',bo(164,104,162,26,'#a8723e','#6a4a2c',6)+[0,1,2,3].map(i=>ln(`M${184+i*40} 108v18`,'#6a4a2c',3)).join('')),
 c:[.1,'기둥과 기둥 사이에',1.8,'[나무(木)]를 {가로로(行)} 척 걸쳐요',3.4,'지붕을 떠받치는 도리랍니다',5.2,'옛날엔 {차꼬}로도 썼대요'],q:[['f',2,'조금만 더 왼쪽!'],['f',3.6,'딱 맞았다!']],e:'철봉 해도 될까?',x:3,
 r:()=>{pop('ps',.2);sh.drop('bm',1.1);s('thud',1.7);sh.shake('ps',1.7,.4,3);hide('ps',2.9);grow(0,2.4,.9);turn('bm',1,3.2,1.2)}}),
梗:Q({b:'gr',p:['wood','leaf'],
 f:()=>G('fl',ln('M240 260Q236 190 244 130','#4f9f45',11)+ln('M240 210Q210 200 200 176M240 190Q270 180 282 156','#4f9f45',7)+pa('M244 130L216 112L222 84L244 98L266 84L272 112Z','#a78bdc','#6a45ad',5)+ci(244,112,8,'#ffd34d'),'50% 100%'),
 c:[.1,'[나무(木)]처럼 단단해진 풀 한 포기',1.8,'{고쳐(更)} 세워도 꼿꼿꼿!',3.4,'꽃을 받치느라 굳었대요',5.2,'뻣뻣한 {줄기}예요'],q:[['f',2,'휘지도 않네?'],['f',3.5,'도라지 꽃이다!']],e:'도라지무침 먹고 싶다',x:5,
 r:()=>{grow(0,.2,1);pop('fl',.8);A('fl',[0,10,-6,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.6,1);s('wind',1.7);turn('fl',1,3.1,1.4)}})
});

/* N1 Part 90 (柵謁諧詣詮咽𠮟唾嘲喩) — 2026-12-22 */
Object.assign(window.KTAKE,{
柵:Q({b:'gr',p:['wood','ink'],
 f:()=>G('tr',H.tree(120,258,1.4))+G('fc',[0,1,2,3,4].map(i=>pa(`M${190+i*25} 256V150L${200+i*25} 134L${210+i*25} 150V256Z`,'#e8c08a','#7a4f28',4)).join('')+ln('M182 176H318M182 222H318','#7a4f28',8)),
 c:[.1,'[나무(木)]를 길쭉길쭉 잘라서',1.8,'{책(冊)}처럼 나란히 엮어 세우면',3.4,'늑대도 못 넘어와요',5.2,'튼튼한 {울타리}예요'],q:[['f',2,'하나, 둘, 셋…'],['f',3.5,'양들아, 안심해!']],e:'개구리는 폴짝 넘지롱',x:3,
 r:()=>{pop('tr',.2);pop('fc',1.2);s('tick',1.3);s('tick',1.6);s('tick',1.9);turn('tr',0,2.7,1);turn('fc',1,3.5,1.3)}}),
謁:Q({b:'re',p:['ink','violet'],
 f:()=>G('tn',ppl(250,220,1.35,'#8a5ad0',{x:'<path d="M-20 -68L-17 -86L-7 -76L0 -90L7 -76L17 -86L20 -68Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>'})+bo(196,220,108,40,'#d9302c','#8f1d1a',6)),
 c:[.1,'공손히 [말(言)]씀을 올리려고',1.8,'{어찌(曷)}할까 떨며 기다리다가',3.4,'드디어 문이 활짝!',5.2,'높은 분을 {뵈었어요}'],q:[['f',2,'머리 단정한가?'],['f',3.5,'저, 저, 안녕하세요!']],e:'떨려서 이름도 까먹었어',x:5,
 r:()=>{grow(0,.2,1.2);pop('tn',1.2);s('ding',1.4);sh.shake('f',1.8,.8,2);turn('tn',1,3.1,1.6)}}),
諧:Q({b:'pk',p:['ink','orange'],a:'C2',
 f:()=>G('kd',ppl(214,256,.95,'#7cc8ff',{m:'M-6 -52Q0 -44 6 -52Z'})+ppl(290,256,.95,'#8ccb6c',{m:'M-6 -52Q0 -44 6 -52Z'}))+G('nt',H.note(210,130,34,'#d9486a')+H.note(250,100,40,'#8a5ad0')+H.note(296,130,34,'#2f78b8')),
 c:[.1,'한 사람 한 사람의 [말(言)]이',1.8,'{모두(皆)} 어울려 노래가 돼요',3.4,'도, 미, 솔~ 아름다운 화음!',5.2,'사이좋게 {화해요}'],q:[['a',1.9,'미~♪','#c04a78'],['f',2.6,'솔~♪']],e:'나만 음이 틀렸나…',x:3,ax:3,
 r:()=>{grow(0,.2,1.2);pop('kd',.8);pop('nt',1.5);mv('nt',[[0,0],[0,-12],[0,0],[0,-12],[0,0]],1.7,1.3);mv('kd',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.7,1.2);s('ding',1.8);s('ding',2.3);hide('kd',3);turn('nt',1,3.2,1.5)}}),
詣:Q({b:'or',p:['ink','red'],
 f:()=>G('gt',H.gate(250,256,1.35)),
 c:[.1,'마음속 {뜻(旨)}을 품고 한 걸음씩',1.8,'신사에 가서 [말(言)]해요',3.4,'“시험에 붙게 해 주세요!”',5.2,'드디어 이곳에 {이르렀어요}'],q:[['f',1.9,'딸랑딸랑, 짝짝!'],['f',3.5,'간식도 많이 주세요']],e:'이제 공부도 해야지',x:4,
 r:()=>{pop('gt',.2);s('ding',1.8);s('tick',2.1);s('tick',2.3);grow(0,1.4,1.2);turn('gt',1,3.1,1.6)}}),
詮:Q({b:'be',p:['ink','violet'],o:'GLS',
 f:()=>G('bd',bo(180,80,132,110,'#4f8f6a','#8a5a2c',7)+word(246,122,'1 + 1','#fff',28)+word(246,166,'= 2','#ffe98a',30)),
 c:[.1,'[말(言)] 하나하나 꼼꼼하게',1.8,'빠짐없이 {온전히(全)} 풀어 주니',3.4,'“아하, 결국 그거였구나!”',5.2,'차근차근 {설명해요}'],q:[['f',2,'자, 여기 보세요'],['f',3.5,'이해됐죠?']],e:'사실 나도 방금 알았어',x:1,
 r:()=>{grow(0,.2,1.2);pop('bd',.9);s('tick',1.8);s('tick',2.1);sh.puls('bd',2,.6,.06);s('ding',2.4);turn('bd',1,3.1,1.6)}}),
咽:Q({b:'pk',p:['red','violet'],
 f:()=>G('tb',pa('M170 90Q210 96 214 130V256H266V130Q270 96 310 90Z','#ffc4cf','#c0394f',6))+G('rb',el(240,96,20,15,'#fff','#8d97a6',4)+bo(226,92,28,14,'#2f4f3a','#2f4f3a',3)),
 c:[.1,'[입(口)]으로 앙! 넣은 주먹밥이',1.8,'{이어지고(因)} 이어져 쭈욱~',3.4,'꿀꺽! 배 속으로 쏙',5.2,'밥이 지나는 {목구멍}'],q:[['f',2,'꾸울꺽'],['f',3.5,'하나 더!']],e:'꼭꼭 씹어 먹을걸…',x:4,
 r:()=>{grow(0,.2,.9);pop('tb',.7);pop('rb',1.1);mv('rb',[[0,0],[0,30],[0,70],[0,140]],1.5,1.2);s('pop',1.7);s('pop',2.3);hide('rb',2.7);turn('tb',1,3.1,1.5)}}),
𠮟:Q({b:'re',p:['red','violet'],a:'CB',ao:'ANG',
 f:()=>G('nm',[1,2,3,4,5,6,7].map((n,i)=>word(196+(i%4)*36,i<4?120:176,''+n,i==6?'#d9302c':'#8a5ad0',i==6?46:32)).join('')),
 c:[.1,'우렁찬 [입(口)]으로',1.7,'“하나, 둘… {일곱(七)} 번째야!”',3.3,'양말 뒤집어 벗지 말랬지!',5.2,'따끔하게 {꾸짖어요}'],q:[['a',1.8,'일곱 번 말했다!','#7a4f28'],['f',3.4,'잘못했어요…']],e:'여덟 번째는 없을 거야',x:4,ax:1,
 r:()=>{grow(0,.2,.9);pop('nm',.9);s('tick',1.2);s('tick',1.5);s('tick',1.8);sh.shake('nm',1.9,.6,4);s('alert',1.9);sf(4,2);turn('nm',1,3.1,1.2)}}),
唾:Q({b:'sky',p:['red','leaf'],
 f:()=>G('pz',pa('M170 80L310 96L214 176Z','#ffd34d','#a87400',6)+ln('M172 80L308 96','#c98b4f',13)+ci(222,112,9,'#ee5a4c')+ci(258,118,9,'#ee5a4c')+ci(222,144,8,'#ee5a4c'))+G('dr',H.drop(250,206,1.1)+H.drop(274,234,.9)),
 c:[.1,'맛있는 피자를 본 [입(口)]에서',1.8,'주르륵… {드리워지는(垂)} 이것은?',3.4,'“아직 뜨거워, 기다려!”',5.2,'꼴깍, {침}이에요'],q:[['f',2,'츄릅… 못 참아'],['f',3.5,'한 입만요, 네?']],e:'삼키자, 꿀꺽!',x:4,
 r:()=>{grow(0,.2,.9);pop('pz',.7);sh.puls('pz',1,.7,.06);pop('dr',1.6);mv('dr',[[0,-16],[0,14],[0,-16],[0,14]],1.7,1.1);s('splash',2);hide('dr',2.8);turn('pz',1,3.1,1.5)}}),
嘲:Q({b:'ye',p:['red','gold'],a:'CR',
 f:()=>G('sn',H.sun(240,120,34)+ln('M170 184H310','#8a5a2c',8))+G('cw',pa('M196 214l22 -18l4 14l22 -4l-10 16l12 16l-24 -4l-10 14l-6 -18l-20 0z','#ff8a5c','#a84a1a',4)),
 c:[.1,'밝은 {아침(朝)}부터 누군가',1.8,'[입(口)]을 삐죽 내밀고 “푸훗!”',3.4,'“머리 까치집 지었네~”',5.2,'얄밉게 {비웃어요}'],q:[['a',1.9,'푸하하하!','#a8322a'],['f',3.4,'너도 눈곱 꼈거든?']],e:'거울 보고 같이 웃자',x:4,ax:3,
 r:()=>{fly('sn',[[0,90],[0,0]],.2,.8);pop('cw',1.6);sh.shake('cw',1.8,.7,4);s('alert',1.8);grow(0,1.4,.9);hide('cw',2.8);turn('sn',1,3,1.8)}}),
喩:Q({b:'gr',p:['red','violet'],o:'GLS',
 f:()=>G('ap',ci(196,150,28,'#ee5a4c','#8f1d1a',5)+ln('M196 122q2 -14 12 -18','#7a4f28',6))+G('eq',word(240,160,'≒','#5d6976',34))+G('er',H.sun(286,150,24)),
 c:[.1,'[입(口)]으로 어려운 걸 설명할 때',1.8,'{점점(俞)} 쉬운 것에 빗대어서',3.4,'“해는 빨간 사과 같은 거야”',5.2,'아하! 하고 {깨우쳐요}'],q:[['f',2,'예를 들면 말이지…'],['f',3.5,'이제 알겠지?']],e:'배고파서 다 사과로 보여',x:1,
 r:()=>{grow(0,.2,.9);pop('er',.7);pop('eq',1.3);pop('ap',1.6);sh.puls('ap',2,.6,.12);s('ding',2.1);hide('eq',2.8);hide('er',2.9);turn('ap',1,3.1,1.5)}})
});

/* N1 Part 91 (吏綻墾塞塑塡臆腺肘萎) — 2026-12-22 */
Object.assign(window.KTAKE,{
吏:Q({b:'be',p:['wood','violet'],o:'OHAT',
 f:()=>G('sh',bo(110,72,180,12,'#c98b4f','#7a4f28',4))+G('gm',ppl(200,256,1.6,'#2f78b8',{x:'<path d="M-20 -66H20L14 -80H-14Z" fill="#333" stroke="#111" stroke-width="2"/><path d="M-32 -66H32" stroke="#333" stroke-width="5"/><path d="M-6 -30h24v18h-24z" fill="#fff" stroke="#5d6976" stroke-width="2"/>'})),
 c:[.1,'[한(一)] 줄도 빠뜨리지 않고',1.8,'나랏일을 {역사(史)}로 기록해요',3.4,'“붓이 닳도록 써야지!”',5.2,'성실한 {벼슬아치}예요'],q:[['f',2,'오늘 날씨, 맑음'],['f',3.5,'임금님 방귀도 적나요?']],e:'그건 비밀로 해 주자',x:5,
 r:()=>{pop('sh',.2);pop('gm',.7);wob('gm',1.6,4,1);s('tick',1.7);s('tick',2.1);turn('sh',0,2.7,.6);turn('gm',1,3.3,1.5)}}),
綻:Q({b:'pk',p:['red','violet'],
 f:()=>G('pn',pa('M176 80H310V110L296 236H250L244 150L236 236H190L176 110Z','#7cc8ff','#2f78b8',6)+ln('M180 104H306','#2f78b8',5))+G('rp',pa('M236 150L230 168L240 178L232 200L254 182L248 168L258 156L244 146Z','#fff','#d9302c',4)),
 c:[.1,'바지를 꿰맨 [실(糸)]이',1.8,'{정해진(定)} 솔기에서 투두둑!',3.4,'점심을 너무 많이 먹었나…',5.2,'부욱! {터졌어요}'],q:[['f',2,'지금 무슨 소리야?'],['f',3.5,'아무도 못 봤지?']],e:'뒤로 걸어가야지',x:6,
 r:()=>{grow(0,.2,1.2);pop('pn',.7);sh.puls('pn',1.3,.5,.08);pop('rp',1.8);s('alert',1.8);sh.shake('pn',1.8,.4,4);hide('rp',2.8);turn('pn',1,3.1,1.5)}}),
墾:Q({b:'gr',p:['violet','brown'],o:'OHAT',
 f:()=>G('st',H.stone(150,170,1.1)+H.stone(250,176,.9)+H.sprout(206,176,1))+G('gd',pa('M90 200Q200 180 310 200V262H90Z','#8a5a3a','#5a3a1a',6)+ln('M110 222H290M106 242H294','#5a3a1a',4))+G('hw',ln('M280 60L226 160','#c98b4f',10)+pa('M226 150L196 170L206 184L238 166Z','#c4ccd6','#5d6976',4),'100% 0%'),
 c:[.1,'돌투성이 거친 땅에 서서',1.8,'[간절하게(貇)] 괭이를 내리쳐요',3.4,'{흙(土)}을 뒤집고, 돌을 골라내고',5.2,'새 밭을 {개간해요}'],q:[['f',2,'영차! 영차!'],['f',3.5,'지렁이야, 안녕?']],e:'여기는 딸기밭이 될 거야',x:3,
 r:()=>{pop('gd',.1);pop('st',.3);pop('hw',.9);A('hw',[0,-22,8,-22,8,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.2,1.4);s('thud',1.6);s('thud',2.2);hide('hw',2.7);turn('st',0,2.7,1.2);turn('gd',1,3.9,1)}}),
塞:Q({b:'or',p:['violet','ink@332,150','brown@92,230'],a:'C1',
 f:()=>G('hs',H.house(200,250,1.7))+G('dt',[[176,200],[204,204],[226,198],[188,222],[214,224],[170,240],[200,244],[230,240]].map(q=>ci(q[0],q[1],17,'#a8723e','#5a3a1a',4)).join('')),
 c:[.1,'찬 바람이 [집(宀)]으로 휘이잉',1.7,'친구와 {함께(共)} 문 앞에',3.3,'[흙(土)]을 차곡차곡 쌓았더니',5.2,'빈틈없이 {막혔어요}'],q:[['a',1.8,'이쪽도 메워!','#2f78b8'],['f',3.4,'이제 안 춥다!']],e:'근데 어떻게 나가지…?',x:6,ax:6,
 r:()=>{pop('hs',.2);s('wind',.5);sh.drop('dt',1.4);s('thud',2);turn('hs',0,2.7,.7);grow(1,3.2,.8);turn('dt',2,3.9,.9)}}),
塑:Q({b:'be',p:['violet','brown'],
 f:()=>G('cl',pa('M140 240Q130 200 170 196Q200 186 234 196Q272 200 262 240Z','#c9a070','#8a5a3a',6))+G('fg',ci(200,150,40,'#c9a070','#8a5a3a',6)+ci(176,112,15,'#c9a070','#8a5a3a',5)+ci(224,112,15,'#c9a070','#8a5a3a',5)+ci(176,110,5,'#5a3a1a')+ci(224,110,5,'#5a3a1a')+ln('M182 160q18 14 36 0','#5a3a1a',5),'50% 100%'),
 c:[.1,'물렁물렁 [흙(土)] 한 덩이를',1.8,'{초하루(朔)}부터 매일매일 조물조물',3.4,'눈도 콕, 입도 쓱',5.2,'멋진 모양을 {빚었어요}'],q:[['f',2,'나랑 닮게 만들자'],['f',3.5,'코는 빼먹었네?']],e:'내가 더 잘생겼지?',x:1,
 r:()=>{pop('cl',.2);sh.puls('cl',.7,.8,.08);pop('fg',1.3);A('fg',[.3,.7,.6,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.3,1.2);s('pop',1.4);s('pop',2);turn('fg',0,2.7,1.2);turn('cl',1,3.8,1)}}),
塡:Q({b:'gr',p:['brown','violet'],
 m:()=>G('hl',bo(170,150,140,112,'#8a5a3a','#5a3a1a',8)+el(240,152,56,13,'#3a2412','#5a3a1a',4)),
 f:()=>G('sv',ln('M300 40L262 100','#c98b4f',10)+pa('M268 88L238 110L246 132L276 108Z','#c4ccd6','#5d6976',5))+G('so',ci(230,150,14,'#a8723e','#5a3a1a',4)+ci(254,148,15,'#a8723e','#5a3a1a',4)+ci(210,152,11,'#a8723e','#5a3a1a',4)+ci(272,152,11,'#a8723e','#5a3a1a',4)),
 c:[.1,'마당에 뻥 뚫린 구멍 하나',1.8,'[흙(土)]을 {참(真)}으로 꼼꼼히 부어',3.4,'꾹꾹 밟고, 또 붓고',5.2,'감쪽같이 {메웠어요}'],q:[['f',2,'한 삽, 두 삽'],['f',3.5,'보물 묻은 거 아니에요']],e:'앗, 신발도 묻었다',x:2,
 r:()=>{pop('hl',.2);pop('sv',.8);mv('sv',[[0,0],[-20,16],[0,0],[-20,16],[0,0]],1.2,1.3);sh.drop('so',1.5);s('thud',2.1);hide('sv',2.7);grow(0,2.4,.8);hide('so',3.1);turn('hl',1,3.2,1.5)}}),
臆:Q({b:'vi',p:['skin','red'],
 f:()=>G('ht',H.heart(240,150,3)+ln('M222 140l10 5M258 140l-10 5M232 164q8 -8 16 0','#8f1d3a',5)),
 c:[.1,'콩닥콩닥, [몸(月)] 속에서',1.8,'{뜻(意)}이 자꾸만 움츠러들어요',3.4,'“발표 틀리면 어떡하지…”',5.2,'두근두근 {가슴}이에요'],q:[['f',2,'심장이 귀에서 뛰어'],['f',3.5,'후우… 심호흡!']],e:'할 수 있다! 아마도…',x:4,
 r:()=>{grow(0,.2,1.1);pop('ht',.8);sh.puls('ht',1.2,.5,.12);sh.puls('ht',1.8,.5,.14);A('ht',[1,.7,.75,.7].map(k=>({opacity:1,transform:`scale(${k})`})),2.3,.6);sf(4,1.8);turn('ht',1,3.1,1.7)}}),
腺:Q({b:'wa',p:['skin','water'],
 f:()=>G('sp',pa('M176 256Q180 200 240 196Q300 200 306 256Z','#c4beb4','#6f6a62',6)+el(240,204,36,12,'#7cc8ff','#2f78b8',5))+G('wt',ln('M240 200V130M240 140Q210 110 196 150M240 140Q270 110 284 150','#7cc8ff',9)+H.drop(196,166,.8)+H.drop(284,166,.8),'50% 100%'),
 c:[.1,'우리 [몸(月)] 속 어딘가에도',1.8,'{샘(泉)}이 퐁퐁 솟는대요',3.4,'눈물도 침도 땀도 여기서!',5.2,'그 이름도 {샘}이에요'],q:[['f',2,'퐁퐁퐁~'],['f',3.5,'그래서 눈물이 났구나']],e:'침샘이 제일 바빠',x:4,
 r:()=>{grow(0,.2,1.1);pop('sp',.7);pop('wt',1.4);A('wt',[.4,1.05,.8,1.05,.9].map(k=>({opacity:1,transform:`scale(1,${k})`})),1.4,1.4);s('splash',1.6);s('splash',2.2);hide('wt',3);turn('sp',1,3.1,1.6)}}),
肘:Q({b:'or',p:['skin','violet'],
 f:()=>G('am',ln('M196 90L280 180L190 236','#c98b4f',34)+ln('M196 90L280 180L190 236','#f7d0aa',25)+ci(188,238,18,'#f7d0aa','#c98b4f',5))+G('mk',ci(288,182,26,'none','#d9302c',6)),
 c:[.1,'[몸(月)]에 달린 팔을 굽히면',1.8,'똑 꺾이는 {마디(寸)}가 있어요',3.4,'여기를 찧으면 찌르르르!',5.2,'바로 {팔꿈치}예요'],q:[['f',2,'까딱까딱'],['f',3.4,'아야! 전기 왔어!']],e:'혀로 핥아 볼래? 안 돼!',x:4,
 r:()=>{grow(0,.2,1);pop('am',.7);wob('am',1.1,8,.8);pop('mk',1.8);sh.puls('mk',2,.7,.15);s('ding',2);hide('mk',2.9);turn('am',1,3.1,1.2)}}),
萎:Q({b:'gy',p:['leaf','violet'],
 f:()=>G('fw',ln('M200 250Q198 170 230 130Q250 112 262 140','#7f9f45',9)+flw(264,154,17,'#d98ab0')+pa('M202 200Q160 190 150 226Q190 228 202 206Z','#a9b85a','#6a7a3a',4),'20% 100%')+G('pt',pa('M160 220H244L232 262H172Z','#d9823a','#8a4a1a',6)),
 c:[.1,'물을 깜빡한 [풀(艹)] 한 포기',1.8,'힘없이 몸을 {맡기고(委)} 축~',3.4,'잎도 꽃도 고개를 떨궜네',5.2,'그만 {시들었어요}'],q:[['f',2,'앗! 물 주는 날이…'],['f',3.5,'미안해, 일어나 봐!']],e:'물 먹고 힘내라, 졸졸',x:4,
 r:()=>{pop('pt',.1);pop('fw',.3);A('fw',[-12,-4,6,12].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.1,1.4);s('sad',1.8);sf(4,1.8);grow(0,2.6,.7);hide('pt',3);turn('fw',1,3.2,1.4)}})
});

/* N1 Part 92 (苛蔽妬錮遵遡遜隙貪弐) — 2026-12-22 */
Object.assign(window.KTAKE,{
苛:Q({b:'re',p:['leaf','violet'],
 f:()=>G('br',ln('M96 120Q150 60 200 110T306 100','#4f7f45',11)+[[120,92],[150,86],[180,96],[214,118],[246,122],[280,110]].map((q,i)=>pa(`M${q[0]-7} ${q[1]}L${q[0]} ${q[1]-(i%2?-24:24)}L${q[0]+7} ${q[1]}Z`,'#8ccb6c','#3f7f35',3)).join(''))+G('gm',ppl(200,262,1.5,'#8a9ab0',{m:'M-7 -47Q0 -53 7 -47',x:'<path d="M-24 -10h48v14h-48z" fill="#5d6976" stroke="#333" stroke-width="2"/>'})),
 c:[.1,'가시 돋친 [풀(艹)]로 콕콕',1.8,'“이게 {옳다(可)}!” 우기면서',3.4,'쉬는 시간도 안 준대요',5.2,'너무너무 {가혹해요}'],q:[['f',2,'아야, 따가워!'],['f',3.5,'숙제가 백 장?!']],e:'살살 좀 해 주세요…',x:4,
 r:()=>{pop('gm',.2);fly('br',[[0,-90],[0,12],[0,0]],.9,.6);sh.shake('gm',1.5,1,4);s('sad',1.8);turn('br',0,2.7,1);turn('gm',1,3.5,1.3)}}),
蔽:Q({b:'gr',p:['leaf','brown'],
 f:()=>G('tt',pa('M110 256L200 110L290 256Z','#e8b25a','#7a4f28',6)+pa('M186 256L200 210L214 256Z','#5a3a1a')+pa('M222 168l22 6l-4 22l-22 -8z','#333','#111',3))+G('lf',[[212,160,20],[236,172,-20],[224,194,10],[206,184,-40],[246,196,30]].map(q=>`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">`+pa('M-24 0Q0 -22 24 0Q0 22 -24 0Z','#8ccb6c','#3f7f35',4)+'</g>').join('')),
 c:[.1,'텐트가 {해져서(敝)} 구멍이 뽕!',1.8,'[풀(艹)]잎을 겹겹이 얹어서',3.4,'비도 바람도 못 들어와요',5.2,'빈틈없이 {덮었어요}'],q:[['f',1.9,'응급 처치 완료!'],['f',3.5,'꽤 멋진데?']],e:'염소가 먹으면 안 되는데',x:5,
 r:()=>{pop('tt',.2);s('alert',.6);fly('lf',[[60,-110],[-20,-40],[0,0]],1.4,.8);s('pop',2.1);turn('lf',0,2.7,1);turn('tt',1,3.4,1.5)}}),
妬:Q({b:'gy',p:['pink','ink'],a:'C2',
 f:()=>G('gl',girl(130,256,1.35,'#8ccb6c'))+G('st',H.stone(248,220,2.2)),
 c:[.1,'옆 친구만 칭찬받은 날',1.8,'[여자(女)]의 마음이 {돌(石)}처럼 딱딱',3.4,'“나도 열심히 했는데…”',5.2,'부러워서 {샘내요}'],q:[['a',2,'축하해… 흥','#c04a78'],['f',3.4,'너도 멋졌어!']],e:'칭찬 하나에 스르르',x:3,ax:3,
 r:()=>{pop('gl',.2);sh.drop('st',1.2);s('thud',1.8);wob('gl',1.9,4,.8);turn('gl',0,2.7,1);turn('st',1,3.5,1.2)}}),
錮:Q({b:'ni',p:['gold','iron'],
 f:()=>G('lk',pa('M206 140V104Q206 70 246 70Q286 70 286 104V140','none','#8d97a6',15)+bo(180,134,132,104,'#ffd34d','#a87400',16)+ci(246,176,13,'#5a3a1a')+pa('M240 180h12l5 30h-22z','#5a3a1a')),
 c:[.1,'번쩍번쩍 [쇠(金)]로 만든 자물쇠',1.8,'{굳게(固)} 철커덕 잠그면',3.4,'당겨도 밀어도 꿈쩍 안 해요',5.2,'단단히 {막았어요}'],q:[['f',1.9,'철컥! 완벽해'],['f',3.5,'이제 과자는 안전해']],e:'열쇠를 안에 뒀네…',x:4,
 r:()=>{grow(0,.2,1.3);pop('lk',.9);sh.shake('lk',1.7,.4,5);s('thud',1.8);sh.shake('lk',2.3,.4,3);turn('lk',1,3.1,1.5)}}),
遵:Q({b:'ye',p:['water','violet'],
 f:()=>G('gm',ppl(230,206,1.5,'#6a45ad',{h:'#e8ebf2',x:'<path d="M-10 -42Q0 -16 10 -42Z" fill="#e8ebf2" stroke="#8d97a6" stroke-width="2"/>'}))+G('ft',[[120,236],[156,248],[192,236],[228,248],[264,236]].map(q=>el(q[0],q[1],10,6,'#c98b4f','#7a4f28',3)).join('')),
 c:[.1,'{높은(尊)} 어른이 앞장서 걸어가면',1.8,'그 [길(辶)]의 발자국을 따라',3.4,'한 걸음도 벗어나지 않고',5.2,'가르침을 그대로 {좇아요}'],q:[['@230,60',1.8,'잘 따라오너라~','#6a45ad'],['f',3.4,'네! 총총총']],e:'발자국이 너무 커!',x:5,
 r:()=>{pop('gm',.2);mv('gm',[[0,0],[-5,-8],[0,0],[5,-8],[0,0]],.9,1.4);pop('ft',1.3);s('hop',1.4);s('hop',2);turn('gm',1,2.7,1.6);turn('ft',0,4,1)}}),
遡:Q({b:'wa',p:['water','violet'],
 f:()=>G('rv',pa('M90 262Q120 170 200 150Q270 130 310 70V150Q290 200 230 220Q180 236 170 262Z','#8ccdf5','#2f78b8',5))+G('fs',H.fish(210,184,1.3,'#ff8a5c')),
 c:[.1,'연어가 힘차게 헤엄쳐요',1.8,'태어난 {처음(朔)} 그곳을 향해',3.4,'거센 물[길(辶)]도 폴짝폴짝!',5.2,'강을 {거슬러} 올라가요'],q:[['@210,130',1.8,'고향으로!','#a84a1a'],['f',3.4,'힘내라, 연어야!']],e:'나는 그냥 떠내려갈래',x:3,
 r:()=>{pop('rv',.2);pop('fs',.6);mv('fs',[[-60,40,-20],[-30,-10,-40],[0,0,-10],[30,-50,-40],[60,-60,-20]],.9,1.7);s('splash',1.3);s('splash',2);hide('fs',2.7);turn('rv',1,2.7,1.5);grow(0,4,1)}}),
遜:Q({b:'gr',p:['water','orange'],
 f:()=>G('rd',pa('M60 262L170 150H250L330 262Z','#e8d3a8','#a8823c',5))+G('kd',ppl(180,236,1.2,'#ff9a5a'))+G('gp',ppl(270,236,1.25,'#8a9ab0',{h:'#e8ebf2',x:'<path d="M22 -30L30 4" stroke="#7a4f28" stroke-width="5"/>'})),
 c:[.1,'좁은 길에서 마주친 두 사람',1.8,'{손자(孫)}가 냉큼 [길(辶)]을 비키며',3.4,'“먼저 지나가세요”',5.2,'몸을 낮추니 {겸손해요}'],q:[['@180,98',1.9,'할아버지 먼저!','#a84a1a'],['f',3.5,'참 착하다!']],e:'나도 비켰는데 봤어?',x:1,
 r:()=>{pop('rd',.1);pop('kd',.4);fly('gp',[[80,0],[0,0]],.7,.7);mv('kd',[[0,0,0],[-30,0,0],[-30,4,14],[-30,0,0]],1.7,1);s('ding',2.1);hide('gp',2.8);turn('kd',1,2.8,1.5);turn('rd',0,4,1)}}),
隙:Q({b:'ni',p:['brown','violet@330,86','gold@334,200'],
 f:()=>G('cl',pa('M60 262V60Q150 50 170 120Q176 190 196 262Z','#8a7a6a','#5a4a3a',6)+pa('M330 262V70Q260 60 240 120Q238 190 222 262Z','#8a7a6a','#5a4a3a',6))+G('ly',pa('M196 40L214 40L222 262H196Z','rgba(255,226,120,.75)')+H.sun(208,70,15)),
 c:[.1,'커다란 [언덕(阝)]과 언덕 사이로',1.7,'{조금(小)} 새어 드는',3.3,'한 줄기 [햇빛(日)]',5.2,'요기가 바로 {틈}이에요'],q:[['f',1.9,'저기 뭐가 반짝!'],['f',3.5,'옆으로 걸으면 되겠다']],e:'끼… 끼었어요',x:4,
 r:()=>{pop('cl',.2);pop('ly',1.2);s('ding',1.4);sh.puls('ly',1.6,1,.04);turn('cl',0,2.6,.8);grow(1,3.2,.6);turn('ly',2,3.7,1.1)}}),
貪:Q({b:'gr',p:['violet','gold'],a:'CV',
 f:()=>G('bg1',H.bag(200,250,2,'#c98b4f'))+G('mo',H.money(200,120,1.3)+H.coin(150,140,14)+H.coin(250,140,14)+H.coin(176,92,13)+H.coin(228,92,13)),
 c:[.1,'“[지금(今)] 당장 다 줘!”',1.8,'{돈(貝)}만 보면 눈이 반짝반짝',3.4,'자루가 터져도 꾹꾹 눌러 담고',5.2,'끝없이 {탐내요}'],q:[['a',1.9,'다 내 거야!','#6a45ad'],['f',3.5,'자루가 찢어지겠어']],e:'나눠야 더 행복해',x:4,ax:2,
 r:()=>{pop('bg1',.2);pop('mo',.9);mv('mo',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1.3,1.3);s('ding',1.5);s('ding',2);sa(2,1.6);grow(0,2.6,.7);hide('bg1',3.1);turn('mo',1,3.3,1.4)}}),
弐:Q({b:'sky',p:['wood','red'],
 f:()=>G('ar',ln('M110 100L290 100','#c98b4f',8)+pa('M290 84L318 100L290 116Z','#c4ccd6','#5d6976',4)+pa('M110 100l-20 -14v28z','#ee5a4c','#8f1d1a',4))+G('ln2',ln('M150 180H250M130 220H270','#d9302c',11)),
 c:[.1,'줄 달린 화살, [주살(弋)]을 휙!',1.8,'명중할 때마다 줄을 그어요',3.4,'한 줄, 또 한 줄, {둘(二)}!',5.2,'그래서 숫자 {두} 이'],q:[['f',1.9,'맞았다! 한 줄!'],['f',3.5,'또 맞았다! 두 줄!']],e:'세 번째는 빗나갔어…',x:4,
 r:()=>{fly('ar',[[-220,30],[0,0]],.3,.5);s('wind',.4);s('thud',.8);sh.shake('ar',.9,.4,3);pop('ln2',1.7);s('tick',1.8);s('tick',2.3);turn('ar',0,2.7,1.2);turn('ln2',1,3.7,.9)}})
});

/* N1 Part 93 (賦賂宛曖旦昧刹剝崖瞭) — 2026-12-22 */
Object.assign(window.KTAKE,{
賦:Q({b:'or',p:['gold','violet'],o:'OHAT',
 f:()=>G('cn',H.coin(116,236,18)+H.coin(116,212,18)+H.coin(116,188,18)+H.coin(116,164,18))+G('gm',ppl(240,256,1.5,'#8a9ab0',{h:'#5d6976',m:'M-8 -48H8',x:'<path d="M30 6V-84" stroke="#7a4f28" stroke-width="5"/><path d="M22 -84L30 -108L38 -84Z" fill="#c4ccd6" stroke="#5d6976" stroke-width="3"/>'})),
 c:[.1,'{무력(武)}을 갖춘 관리가 와서',1.8,'집집마다 [돈(貝)]을 거둬요',3.4,'다리도 놓고, 길도 닦고!',5.2,'나라에 내는 {구실(세금)}'],q:[['@240,106',1.9,'세금 내시오!','#5d6976'],['f',3.5,'나눠서 내도 돼요?']],e:'지갑이 홀쭉해졌네',x:4,
 r:()=>{fly('gm',[[90,0],[0,0]],.2,.7);pop('cn',1.3);s('ding',1.5);s('ding',2);turn('cn',0,2.7,1.1);turn('gm',1,3.5,1.6)}}),
賂:Q({b:'ni',p:['gold','violet'],a:'CV',
 f:()=>G('tb',bo(120,190,170,14,'#8a5a3a','#4a2a1a',5)+ln('M140 204V260M270 204V260','#4a2a1a',9))+G('ev',bo(150,130,110,60,'#fff6dd','#a87400',6)+pa('M152 132L205 168L258 132','none','#a87400',5)+H.coin(205,124,15)),
 c:[.1,'깜깜한 밤, 슬쩍 내민 [돈(貝)]',1.8,'{각각(各)} 따로 몰래 건네며',3.4,'“이건 우리끼리 비밀이야…”',5.2,'안 돼요, {뇌물}이에요!'],q:[['a',1.9,'잘 부탁해, 히히','#6a45ad'],['f',3.4,'안 받아요! 삐뽀!']],e:'정정당당이 최고!',x:3,ax:4,
 r:()=>{pop('tb',.2);fly('ev',[[-110,0],[0,0]],.9,.8);mv('ev',[[0,0],[22,0],[-10,0],[0,0]],1.8,.8);s('alert',2);turn('ev',0,2.7,1.1);turn('tb',1,3.5,1.4)}}),
宛:Q({b:'ni',p:['violet','ink'],
 f:()=>G('hs',H.house(200,180,1.5))+G('gb',ln('M120 236H280M124 236v22M276 236v22','#8a5a3a',10)+el(146,220,18,14,'#fff','#8d97a6',4)+ci(148,214,17,'#f7d0aa','#c98b4f',3)+ln('M140 214h8M152 214h6','#333',3)+pa('M166 232V216Q220 200 278 220V232Z','#7cc8ff','#2f78b8',4)),
 c:[.1,'[집(宀)]에서 뒹굴뒹굴',1.8,'{누워(夗)} 있는 모습이 창에 비쳐',3.4,'안 봐도 눈에 선하네!',5.2,'뚜렷하게 {완연해요}'],q:[['f',2,'또 누워 있지?'],['f',3.5,'편지 왔어, 일어나!']],e:'나도 눕고 싶다…',x:6,
 r:()=>{pop('hs',.2);pop('gb',.9);mv('gb',[[0,0],[-8,0],[8,0],[0,0]],1.4,1.3);turn('hs',0,2.7,1);turn('gb',1,3.5,1.2)}}),
曖:Q({b:'gy',p:['gold','pink'],
 f:()=>G('ht',H.heart(236,140,2.6))+G('fg',ln('M160 110H300M176 150H320M160 190H296','#dfe5ee',17)),
 c:[.1,'하늘에 뜬 [해(日)]가 그만',1.8,'{사랑(愛)}에 빠져 몽롱~',3.4,'좋아하나? 아닌가? 안개 속…',5.2,'가물가물 {희미해요}'],q:[['f',2,'얼굴이 빨개졌어!'],['f',3.5,'그래서 좋다는 거야?']],e:'나도 모르겠다, 헤롱',x:5,
 r:()=>{grow(0,.2,1);pop('ht',.7);sh.puls('ht',1.1,.8,.1);fly('fg',[[120,0],[0,0]],1.6,.8);mv('fg',[[0,0],[-14,0],[10,0],[0,0]],2.4,.6);hide('fg',3);turn('ht',1,3.1,1.8)}}),
旦:Q({b:'or',p:['gold','brown'],w:0,
 f:()=>G('sn',H.sun(200,150,48))+G('hz',ln('M80 246H320','#8a5a3a',13)),
 c:[.1,'고요한 [지평선(一)] 위로',1.8,'{해(日)}가 두둥실 떠올라요',3.4,'“꼬끼오~! 일어나세요!”',5.2,'상쾌한 {아침}이에요'],q:[['f',2,'눈부셔…'],['f',3.5,'5분만 더…']],e:'좋은 아침! 쿨쿨',x:6,
 r:()=>{pop('hz',.1);fly('sn',[[0,120],[0,40],[0,0]],.7,1.2);s('ding',1.8);sh.puls('sn',2,.7,.08);turn('sn',0,2.7,1.2);turn('hz',1,3.9,.7)}}),
昧:Q({b:'ni',p:['gold','ink'],
 f:()=>G('hl',pa('M150 262Q190 170 240 190Q290 170 320 262Z','#3a3a5a','#222240',5))+G('st',H.star(200,80,9)+H.star(250,60,8)+H.star(296,96,9))+G('zs',H.zz(240,170)),
 c:[.1,'새벽 네 시, [해(日)]는',1.8,'{아직(未)} 이불 속에서 쿨쿨',3.4,'길도 산도 안 보여요',5.2,'깜깜하고 {어두워요}'],q:[['f',2,'해야, 언제 와?'],['f',3.5,'화장실이 어디더라']],e:'쿵! 여긴 벽이네',x:4,
 r:()=>{pop('hl',.2);pop('st',.5);pop('zs',1.4);mv('zs',[[0,0],[8,-12],[0,0]],1.6,1.2);sf(5,1.8);grow(0,2.4,.8);hide('st',2.9);hide('zs',2.9);turn('hl',1,3.2,1.2)}}),
刹:Q({b:'or',p:['violet','iron'],w:0,
 f:()=>G('tp',H.temple(150,254,1.35))+G('sw',swd(272,150,1.3,0)),
 c:[.1,'고요한 산속 {절} 앞에서',1.8,'[죽일(杀)] 듯 달려든 모기를',3.4,'{칼(刂)}로 휙! 눈 깜짝할 찰나',5.2,'다시 고요한 {절}이에요'],q:[['f',1.9,'앵~ 앵~'],['f',3.5,'…봤어? 못 봤지?']],e:'어, 또 물렸네',x:4,
 r:()=>{pop('tp',.2);s('ding',.5);pop('sw',1.3);A('sw',[0,-50,30,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.8,.6);s('wind',2);turn('tp',0,2.7,1);turn('sw',1,3.6,1)}}),
剝:Q({b:'gr',p:['leaf','iron'],
 f:()=>G('ap',ci(146,170,50,'#fff6dd','#c98b4f',5)+pa('M100 150Q110 118 146 120Q184 120 194 158Q160 140 100 150Z','#ee5a4c','#8f1d1a',4)+ln('M146 120q2 -18 14 -24','#7a4f28',7))+G('pl',ln('M196 170q30 20 10 40t10 40','#ee5a4c',11))+G('kf',knf(262,150,1.5,180)),
 c:[.1,'무늬를 [새기듯(彔)] 조심조심',1.8,'{칼(刂)}로 사과 껍질을 돌돌돌',3.4,'한 번도 안 끊겼어요!',5.2,'얇게 {벗겼어요}'],q:[['f',2,'쉿, 집중하는 중'],['f',3.5,'신기록이다!']],e:'껍질만 남기고 냠냠',x:3,
 r:()=>{pop('ap',.2);pop('kf',.7);mv('kf',[[0,0],[-34,14],[-24,-14],[-34,20],[0,0]],1.1,1.4);wob('ap',1.2,8,1.2);A('pl',[0,.5,1].map(k=>({opacity:Math.min(1,k*2),transform:`scale(1,${k})`})),1.4,1);s('tick',1.5);s('tick',2);hide('pl',2.9);turn('ap',0,2.7,1.1);turn('kf',1,3.7,1)}}),
崖:Q({b:'sky',p:['leaf','brown'],
 f:()=>G('mt',mtn(180,124,150,74))+G('cf',pa('M100 262V120H270Q264 150 234 156Q240 200 214 214Q220 244 200 262Z','#a88a6a','#5a4a3a',6)+ln('M120 150h60M130 190h50M116 226h50','#5a4a3a',5)),
 c:[.1,'높다란 [산(山)]을 오르다가',1.8,'깎아지른 {벼랑(厓)} 앞에서 멈칫!',3.4,'돌멩이가 또르르… 아득해요',5.2,'아찔한 {언덕} 끝이에요'],q:[['f',2,'다, 다리가 후들…'],['f',3.5,'밑을 보면 안 돼!']],e:'뒤로, 뒤로, 살금살금',x:5,
 r:()=>{pop('cf',.2);pop('mt',.6);sf(5,1.6);sh.shake('f',1.8,1,3);s('alert',1.8);turn('mt',0,2.7,.8);turn('cf',1,3.4,1.5)}}),
瞭:Q({b:'ni',p:['ink','orange'],
 f:()=>G('tc',pa('M226 256L216 180H264L254 256Z','#a8723e','#5a3a1a',6)+bo(208,166,64,18,'#c98b4f','#5a3a1a',6)+H.flame(240,168,1.5)),
 c:[.1,'어두워서 [눈(目)]을 비비다가',1.8,'{횃불(尞)}을 화르르 밝히니',3.4,'“거기 숨은 사람, 나와!”',5.2,'또렷하고 {밝아요}'],q:[['f',2,'오, 다 보인다!'],['f',3.5,'앗, 내 그림자였네']],e:'마시멜로도 구울까',x:5,
 r:()=>{grow(0,.2,1.1);pop('tc',1.1);s('ding',1.3);sh.puls('tc',1.5,1.1,.05);turn('tc',1,3,1.9)}})
});

/* N1 Part 94 (箇箋籠醒酎痩痘瘍顎頓) — 2026-12-22 */
Object.assign(window.KTAKE,{
箇:Q({b:'gr',p:['leaf','ink'],
 f:()=>G('bm',H.bamboo(130,200,150)+H.bamboo(200,200,150)+H.bamboo(270,200,150))+G('nm',['1','2','3'].map((n,i)=>ci(130+i*70,230,20,'#fff','#d9302c',5)+word(130+i*70,239,n,'#d9302c',26)).join('')),
 c:[.1,'쭉쭉 뻗은 [대나무(竹)] 마디를',1.8,'하나, 둘, 셋, {굳게(固)} 세어요',3.4,'하나라도 빠뜨리면 다시!',5.2,'한 개 한 개, {낱개}예요'],q:[['f',2,'하나, 둘, 셋!'],['f',3.5,'넷… 어, 까먹었다']],e:'처음부터 다시 세자',x:4,
 r:()=>{pop('bm',.2);pop('nm',1.2);s('tick',1.3);s('tick',1.7);s('tick',2.1);turn('bm',0,2.7,1);turn('nm',1,3.6,1.3)}}),
箋:Q({b:'ye',p:['leaf','violet'],
 f:()=>G('bm',ln('M110 90H290','#5fae52',22)+ln('M170 79V101M230 79V101','#3f7f35',5))+G('nt',[0,1,2].map(i=>`<g transform="rotate(${(i-1)*6} 210 190)">`+bo(140+i*10,130+i*10,116,90,['#ffe98a','#ffc4dd','#c4e6ff'][i],'#a87400',4)+'</g>').join('')+word(216,204,'메모!','#5a3a1a',28)),
 c:[.1,'[대나무(竹)]를 얇게 저민 쪽에',1.8,'한 장씩 {쌓아(戋)} 메모를 적어요',3.4,'“우유 사기, 카에룽 밥 주기”',5.2,'작은 쪽지, {찌지}예요'],q:[['f',2,'잊기 전에 쓱쓱'],['f',3.5,'제일 중요한 메모네!']],e:'이마에 붙여 놔야지',x:5,
 r:()=>{pop('bm',.2);fly('nt',[[90,-60],[0,0]],1.1,.7);s('tick',1.8);s('tick',2.1);turn('bm',0,2.7,.9);turn('nt',1,3.4,1.5)}}),
籠:Q({b:'or',p:['leaf','violet'],
 f:()=>G('hd',ln('M130 160Q140 60 200 60Q260 60 270 160','#5fae52',13))+G('bk',pa('M110 156H290L268 256H132Z','#e8c08a','#7a4f28',7)+ln('M116 182H284M122 208H278M128 234H272','#a8723e',7)+ln('M150 158L160 254M180 158L184 254M220 158L216 254M250 158L240 254','#a8723e',6)),
 c:[.1,'[대나무(竹)]를 가늘게 쪼개서',1.8,'{용(竜)}이 똬리를 틀듯 빙글빙글',3.4,'이리 엮고 저리 엮으면',5.2,'짜잔! {대바구니} 완성'],q:[['f',2,'빙글빙글 어지러워'],['f',3.5,'딸기 따러 가자!']],e:'내가 들어가도 되겠다',x:3,
 r:()=>{pop('bk',.4);A('bk',[.15,.45,.75,1].map(k=>({opacity:1,transform:`scale(1,${k})`})),.4,1.5);s('tick',.8);s('tick',1.3);pop('hd',1.8);turn('hd',0,2.7,.9);turn('bk',1,3.3,1.9)}}),
醒:Q({b:'ni',p:['brown','gold'],
 f:()=>G('st',H.star(240,130,44)+ci(228,130,4,'#5a3a1a')+ci(252,130,4,'#5a3a1a')+ln('M232 142q8 7 16 0','#5a3a1a',4))+G('sk',H.spark(190,80,12,'#fff3a0')+H.spark(296,90,10,'#fff3a0')+H.spark(296,186,12,'#fff3a0')),
 c:[.1,'[술(酉)]에 취해 비틀비틀 걷다가',1.8,'반짝! {별(星)} 하나와 눈이 마주쳐',3.4,'찬 바람에 정신이 번쩍!',5.2,'말똥말똥 {깼어요}'],q:[['f',2,'어? 여기 어디지?'],['f',3.5,'집은 반대쪽이었네!']],e:'꿀물 한 잔 주세요',x:2,
 r:()=>{grow(0,.2,1.1);pop('st',1);sh.puls('st',1.5,.7,.12);pop('sk',1.8);s('ding',1.9);sf(2,2);hide('sk',2.9);turn('st',1,3.1,1.6)}}),
酎:Q({b:'be',p:['brown','violet'],a:'CB',
 f:()=>G('bt',pa('M216 70H252V110Q282 126 282 160V240Q282 254 268 254H200Q186 254 186 240V160Q186 126 216 110Z','#a9d8c0','#3f7f6a',6)+bo(196,160,76,56,'#fff','#3f7f6a',4)+word(234,200,'소주','#d9302c',30)+bo(214,56,40,16,'#c98b4f','#7a4f28',5)),
 c:[.1,'잘 익은 [술(酉)]을 거르고',1.8,'또 거르고, {마디(寸)}마디 정성껏',3.4,'한 방울, 한 방울, 똑똑…',5.2,'독하고 {진한 술}이에요'],q:[['a',1.9,'크으~ 진하다!','#7a4f28'],['f',3.4,'난 사이다로 할래']],e:'어른만 마시는 거예요',x:5,ax:3,
 r:()=>{grow(0,.2,1.1);pop('bt',1);wob('bt',1.5,6,1);s('splash',1.7);s('splash',2.2);turn('bt',1,3.1,1.3)}}),
痩:Q({b:'gy',p:['violet','ink'],
 f:()=>G('bd',ln('M96 250V150M300 250V210','#8a5a3a',11)+bo(100,214,200,24,'#e8d3a8','#8a5a3a',6))+G('gm',ci(200,130,23,'#f7d0aa','#c98b4f',4)+ln('M192 128h4M206 128h4M194 142q6 -5 12 0','#333',3)+pa('M184 146Q200 190 216 146Z','#e8ebf2','#8d97a6',3)+ln('M200 160V214M200 176L178 200M200 176L224 200','#c98b4f',8)),
 c:[.1,'[병(疒)]든 {늙은이(叟)} 한 분',1.8,'밥맛이 없어 한 숟갈도 못 뜨고',3.4,'바지가 자꾸만 흘러내려요',5.2,'홀쭉하게 {여위었어요}'],q:[['@200,92',1.9,'기운이 없구먼…','#5d6976'],['f',3.5,'죽 끓여 왔어요!']],e:'많이 드시고 힘내세요',x:4,
 r:()=>{pop('bd',.2);pop('gm',.6);A('gm',[1,.8,.86,.8].map(k=>({opacity:1,transform:`scale(${k},1)`})),1.2,1.2);s('sad',1.9);sf(4,1.9);turn('bd',0,2.7,1);turn('gm',1,3.5,1.2)}}),
痘:Q({b:'pk',p:['violet','red'],
 f:()=>G('kd',ppl(200,262,1.7,'#7cc8ff',{m:'M-7 -47Q0 -53 7 -47'}))+G('pk',[[176,160],[190,172],[214,170],[226,158],[184,186],[218,188],[200,150]].map(q=>ci(q[0],q[1],5,'#ee5a4c','#8f1d1a',2)).join('')),
 c:[.1,'으슬으슬 [병(疒)]이 나더니',1.8,'{콩(豆)}알 같은 게 볼록볼록!',3.4,'“긁으면 자국 남아요!”',5.2,'무서운 {천연두}예요'],q:[['@200,96',1.9,'가려워요…','#a8322a'],['f',3.5,'지금은 사라진 병이래']],e:'예방 주사 덕분이야!',x:4,
 r:()=>{pop('kd',.2);sh.shake('kd',.8,.7,3);pop('pk',1.4);s('pop',1.5);s('pop',1.8);turn('kd',0,2.7,1.1);turn('pk',1,3.6,1.2)}}),
瘍:Q({b:'or',p:['violet','gold'],
 f:()=>G('sn',H.sun(284,84,28))+G('am',ln('M110 200Q190 150 280 200','#c98b4f',50)+ln('M110 200Q190 150 280 200','#f7d0aa',40))+G('wd',el(196,176,24,14,'#ee5a4c','#8f1d1a',4)+el(196,176,11,6,'#8f1d1a')),
 c:[.1,'[병(疒)]이 난 자리가',1.8,'뜨거운 {볕(昜)}에 덴 듯 화끈화끈',3.4,'만지지 말고 약부터!',5.2,'상처가 {헐었어요}'],q:[['f',1.9,'으, 따갑겠다'],['f',3.5,'후우~ 약 발라 줄게']],e:'나아라, 얍!',x:1,
 r:()=>{pop('am',.2);pop('sn',.7);sh.puls('sn',1,.7,.1);pop('wd',1.5);sh.puls('wd',1.8,.8,.12);s('sad',1.8);turn('am',0,2.7,1);hide('wd',2.9);turn('sn',1,3.5,1.3)}}),
顎:Q({b:'sky',p:['violet','ink'],
 f:()=>G('up',pa('M170 150Q160 70 230 66Q306 66 310 150Z','#f7d0aa','#c98b4f',6)+ci(212,112,7,'#222')+ci(262,112,7,'#222')+ln('M202 92q10 -8 20 0M252 92q10 -8 20 0','#5a3a1a',4))+G('jw',pa('M174 154H306Q300 226 240 228Q180 226 174 154Z','#f7d0aa','#c98b4f',6)+pa('M192 156H288Q282 192 240 194Q198 192 192 156Z','#8f1d1a')+el(240,184,22,9,'#ff8fae')),
 c:[.1,'“내가 1등이라고?!” [놀라면(咢)]',1.8,'{머리(頁)} 아래가 떡 벌어져요',3.4,'덜그럭! 바닥까지 닿겠네',5.2,'여기가 바로 {턱}이에요'],q:[['f',2,'파리 들어간다!'],['f',3.5,'손으로 받쳐 줄까?']],e:'딱! 다시 닫혔다',x:2,
 r:()=>{pop('up',.2);pop('jw',.3);mv('jw',[[0,-10],[0,0],[0,26],[0,0],[0,26]],.9,1.5);s('alert',1.2);s('thud',1.9);sf(2,1.8);hide('up',3);turn('jw',1,3.6,1.7);grow(0,2.6,1.1)}}),
頓:Q({b:'be',p:['leaf','violet'],a:'C3',
 f:()=>G('gm',ppl(240,250,1.5,'#8a9ab0'),'50% 100%'),
 c:[.1,'씩씩하게 [진 치고(屯)] 있다가',1.8,'대장님이 오시자 얼른',3.4,'{머리(頁)}를 땅에 콩!',5.2,'꾸벅 {조아려요}'],q:[['a',1.9,'모두 차렷!','#a87400'],['f',3.4,'이마에 혹 났어']],e:'너무 세게 숙였나 봐',x:4,
 r:()=>{grow(0,.2,.9);pop('gm',.5);A('gm',[0,62,0,62,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.3,1.4);s('thud',1.7);s('thud',2.4);turn('gm',1,3.1,1.5)}})
});

/* N1 Part 95 (頰勃璽璧璃巾踪窟且丙) — 2026-12-22 */
Object.assign(window.KTAKE,{
頰:Q({b:'pk',p:['violet','skin'],
 f:()=>G('fc',ci(200,150,64,'#f7d0aa','#c98b4f',6)+ci(178,140,6,'#222')+ci(222,140,6,'#222')+ln('M190 172q10 8 20 0','#d9486a',5)+pa('M136 142Q140 84 200 84Q260 84 264 142Q200 100 136 142Z','#3a2a1f'))+G('ck',ci(152,166,24,'#ffb0b8','#d9486a',4)+ci(248,166,24,'#ffb0b8','#d9486a',4)),
 c:[.1,'{머리(頁)} 양쪽에',1.8,'도토리를 [끼운(夾)] 듯 볼록!',3.4,'콕 찌르면 말랑말랑',5.2,'발그레한 {뺨}이에요'],q:[['f',2,'다람쥐인 줄 알았어'],['f',3.5,'한 번만 만져 볼게']],e:'나도 볼에 바람 뿌우',x:1,
 r:()=>{pop('fc',.2);pop('ck',1.3);sh.puls('ck',1.7,.9,.15);s('pop',1.4);s('pop',2);turn('ck',0,2.7,1);turn('fc',1,3.5,1.7)}}),
勃:Q({b:'ni',p:['gold','red'],
 f:()=>G('cm',pa('M300 40Q220 60 150 130L176 156Q240 90 300 40Z','#ffe98a','#e0a83a',4)+ci(154,144,28,'#ffd34d','#a87400',5))+G('gm',ppl(250,256,1.2,'#ee5a4c',{x:'<path d="M18 -34L36 -62M-18 -34L-36 -62" stroke="#f7d0aa" stroke-width="10" stroke-linecap="round"/>'})),
 c:[.1,'밤하늘에 [혜성(孛)]이 쉬이익!',1.8,'그걸 보니 {힘(力)}이 불끈불끈',3.4,'“나도 할 수 있다!!”',5.2,'벌떡 {우쩍 일어나요}'],q:[['@250,130',2,'우오오오!','#a8322a'],['f',3.4,'소원 빌었어?']],e:'나도 벌떡! …졸려',x:2,
 r:()=>{fly('cm',[[170,-110],[0,0]],.2,.7);s('wind',.3);pop('gm',1);mv('gm',[[0,40],[0,-26],[0,0],[0,-16],[0,0]],1.4,1.2);s('hop',1.6);s('ding',2);turn('cm',0,2.7,1.1);turn('gm',1,3.7,1)}}),
璽:Q({b:'re',p:['violet','leaf'],o:'CROWN',
 f:()=>G('pp',bo(96,140,208,116,'#fff6dd','#a87400',6)+word(200,206,'王','#d9302c',50)+bo(166,160,68,62,'none','#d9302c',6))+G('sl',bo(156,104,88,48,'#7cc8a0','#2f7f5a',7)+pa('M178 104Q176 66 200 62Q224 66 222 104Z','#7cc8a0','#2f7f5a',6)),
 c:[.1,'“[너(爾)]를 장군으로 임명한다!”',1.8,'{옥(玉)}으로 깎은 도장을 쾅!',3.4,'임금님만 쓸 수 있대요',5.2,'나라의 도장, {옥새}예요'],q:[['f',2,'쾅! 도장 찍었다'],['f',3.5,'내 숙제에도 쾅!']],e:'참 잘했어요 도장 아냐?',x:3,
 r:()=>{pop('sl',.2);mv('sl',[[0,0],[0,-24],[0,40],[0,-10]],1.2,.9);pop('pp',1.8);s('thud',1.8);hide('sl',2.6);grow(0,2.6,1.3);turn('pp',1,3.9,1)}}),
璧:Q({b:'vi',p:['violet','leaf'],o:'CROWN',
 f:()=>G('jd',ci(200,150,64,'#8ccb9c','#2f7f5a',7)+ci(200,150,20,'#ece6fb','#2f7f5a',6)+ln('M156 126q12 -24 36 -28','#e4f7ea',9))+G('sk',H.spark(276,90,14,'#fff')+H.spark(124,206,11,'#fff')),
 c:[.1,'[임금(辟)]님이 아끼는 보물',1.8,'티끌 하나 없는 {옥(玉)}이에요',3.4,'떨어뜨리면 큰일 나요!',5.2,'둥글고 완벽한 {구슬}'],q:[['f',2,'도넛처럼 생겼네'],['f',3.5,'조, 조심조심…']],e:'진짜 도넛이면 좋겠다',x:5,
 r:()=>{pop('jd',.2);sh.spin('jd',.8,1.2,360);pop('sk',1.7);s('ding',1.8);sh.puls('sk',1.9,.7,.3);hide('sk',2.8);grow(0,2.6,1.3);turn('jd',1,3.8,1)}}),
璃:Q({b:'sky',p:['leaf','water'],
 f:()=>G('gl',pa('M186 80H296L280 236Q240 248 202 236Z','rgba(190,232,255,.75)','#2f78b8',6)+pa('M192 140H290L281 232Q240 242 203 232Z','rgba(255,179,107,.75)')+ln('M204 96L210 190','#fff',8)),
 c:[.1,'맑고 고운 [구슬(王)]처럼',1.8,'빛이 {떠나(离)} 지나가요, 투명!',3.4,'떨어뜨리면 쨍그랑!',5.2,'반짝반짝 {유리}예요'],q:[['f',2,'저쪽이 다 보여!'],['f',3.5,'컵 들고 뛰지 마!']],e:'주스는 내가 마실게',x:1,
 r:()=>{grow(0,.2,1);pop('gl',.8);wob('gl',1.4,5,1);s('ding',1.7);s('ding',2.2);turn('gl',1,3.1,1.7)}}),
巾:Q({b:'wa',p:['ink'],
 f:()=>G('tw',ln('M96 80H304','#a8723e',10)+pa('M140 80H260V236H140Z','#7cc8ff','#2f78b8',6)+ln('M144 196H256M144 212H256','#fff',7)+ln('M200 80V256','#5aa8e0',5)),
 c:[.1,'빨랫대에 척 걸어 놓은',1.8,'[걸린 천 모양(巾)] 그대로!',3.4,'바람에 팔랑팔랑 말라요',5.2,'뽀송뽀송 {수건}이에요'],q:[['f',2,'햇볕 냄새 좋다~'],['f',3.5,'세수하고 써야지']],e:'머리에 쓰면 양머리!',x:3,
 r:()=>{pop('tw',.2);wob('tw',.8,4,1.6);s('wind',1);s('wind',1.8);turn('tw',0,2.9,1.8)}}),
踪:Q({b:'gr',p:['ink','violet'],o:'GLS',
 f:()=>G('ft',[[176,236,-20],[204,206,10],[226,176,-20],[254,146,10],[276,114,-20]].map(q=>`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">`+el(0,0,9,13,'#a8723e','#5a3a1a',3)+ci(-8,-16,3.5,'#5a3a1a')+ci(0,-19,3.5,'#5a3a1a')+ci(8,-16,3.5,'#5a3a1a')+'</g>').join(''))+G('mg',ci(210,196,32,'rgba(200,235,250,.45)','#5d6976',7)+ln('M234 220L262 250','#7a4f28',11)),
 c:[.1,'누군가 [발(足)]로 다녀간 흔적',1.8,'{마루(宗)}까지 콕콕 찍혀 있어요',3.4,'“범인은 이쪽으로 갔군!”',5.2,'남아 있는 {자취}예요'],q:[['f',2,'킁킁, 수상해'],['f',3.5,'어? 내 발자국이네']],e:'범인은 바로 나…',x:4,
 r:()=>{grow(0,.2,1.1);pop('ft',.9);pop('mg',1.4);mv('mg',[[-20,30],[0,0],[30,-40],[56,-80]],1.6,1.3);s('tick',1.8);s('tick',2.3);hide('mg',2.9);turn('ft',1,3.1,1.6)}}),
窟:Q({b:'ni',p:['violet','brown'],
 f:()=>G('cv',pa('M80 262Q70 90 200 76Q330 90 320 262Z','#8a7a6a','#5a4a3a',6)+pa('M140 262Q136 150 200 146Q264 150 260 262Z','#2a2018','#1a120c',5))+G('gm',ppl(200,256,.95,'#ee5a4c',{x:'<path d="M-20 -66Q0 -84 20 -66Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>'}),'50% 100%'),
 c:[.1,'산속에 뻥 뚫린 [구멍(穴)]으로',1.8,'몸을 {굽혀(屈)} 엉금엉금',3.4,'“안에 누구 있어요~? 요~ 요~”',5.2,'메아리치는 {굴}이에요'],q:[['f',2,'머리 조심해!'],['f',3.5,'박쥐가 대답했어!']],e:'밖에서 기다릴게…',x:5,
 r:()=>{pop('cv',.2);pop('gm',.8);A('gm',[1,.72,.78,.7].map((k,i)=>({opacity:1,transform:`rotate(${i*7}deg) scale(1,${k})`})),1.4,1.2);s('tick',1.7);hide('gm',2.8);grow(0,2.6,.9);turn('cv',1,3.4,1.5)}}),
且:Q({b:'ye',p:['violet'],
 f:()=>G('bx',bo(130,206,140,48,'#c98b4f','#7a4f28',7)+ln('M200 206v20','#7a4f28',5))+G('by',bo(136,154,128,50,'#e8b25a','#7a4f28',7)+ln('M200 154v20','#7a4f28',5))+G('bw1',bo(142,102,116,50,'#ffd38a','#7a4f28',7)+ln('M200 102v20','#7a4f28',5)),
 c:[.1,'택배가 하나 왔는데',1.8,'[쌓아 올린 모양(且)]이 될 만큼',3.4,'하나 오고, 또 오고, 또!',5.2,'“{또} 왔어요, 딩동!”'],q:[['f',2,'누가 이렇게 시켰어?'],['f',3.5,'…나였구나']],e:'상자는 내 집으로!',x:2,
 r:()=>{pop('bx',.2);sh.drop('by',.9);s('thud',1.5);sh.drop('bw1',1.6);s('thud',2.2);hide('by',3);hide('bw1',3.1);turn('bx',0,2.9,1.8)}}),
丙:Q({b:'or',p:['wood','ink'],
 f:()=>G('rf',pa('M90 100L200 46L310 100Z','#ee5a4c','#8f1d1a',7))+G('kd',bo(110,100,180,156,'#fff6dd','#8a5a2c',6)+['甲','乙','丙'].map((t,i)=>ppl(146+i*54,250,i==2?1.05:.8,['#7cc8ff','#8ccb6c','#ff9a5a'][i])+word(146+i*54,i==2?146:162,t,i==2?'#d9302c':'#8d97a6',26)).join('')),
 c:[.1,'[한(一)] 지붕 아래 세 형제',1.8,'{안(内)}에서 순서대로 갑, 을, 병!',3.4,'막내는 햇볕 드는 남쪽 방',5.2,'셋째 천간, {남녘} 병'],q:[['f',2,'셋째 손 들어 봐!'],['f',3.5,'제일 따뜻한 방이네']],e:'막내가 최고 부러워',x:4,
 r:()=>{pop('kd',.2);fly('rf',[[0,-90],[0,0]],.8,.6);s('thud',1.4);mv('kd',[[0,0],[0,-5],[0,0]],1.9,.6);s('ding',2);turn('rf',0,2.7,.8);turn('kd',1,3.4,1.3)}})
});

/* N1 Part 96 (戚虞冶羞羨舷斤毀爵勾) — 2026-12-22 */
Object.assign(window.KTAKE,{
戚:Q({b:'or',p:['iron','leaf'],
 f:()=>G('ax',H.axe(270,190,1.6,0))+G('pp3',ppl(110,256,.9,'#7cc8ff')+girl(160,256,.85,'#ff9ac0')+ppl(210,256,.9,'#8ccb6c'))+G('bn',ci(120,120,13,'#a9d06a','#4f7f45',4)+ci(150,112,13,'#a9d06a','#4f7f45',4)+ci(180,120,13,'#a9d06a','#4f7f45',4)),
 c:[.1,'[도끼(戊)]를 들고 서로 지켜 주고',1.8,'한 꼬투리 {콩(尗)}처럼 꼭 붙어요',3.4,'명절마다 시끌벅적!',5.2,'가까운 {겨레}붙이예요'],q:[['f',2,'다들 닮았네!'],['f',3.5,'용돈 주실 분~?']],e:'나는 올챙이만 천 마리',x:3,
 r:()=>{pop('ax',.2);pop('pp3',.7);pop('bn',1.5);mv('pp3',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],1.6,1.1);s('pop',1.7);hide('pp3',2.8);turn('ax',0,2.7,1.2);turn('bn',1,3.8,1)}}),
虞:Q({b:'ni',p:['orange','ink'],
 f:()=>G('tg',ci(200,130,52,'#ffb04a','#a85a00',6)+pa('M156 104L150 66L184 84ZM244 104L250 66L216 84Z','#ffb04a','#a85a00',5)+ln('M200 82V104M184 86L188 104M216 86L212 104M150 130h18M150 146h18M250 130h-18M250 146h-18','#5a3010',6)+ci(180,126,6,'#222')+ci(220,126,6,'#222')+ln('M188 152q12 10 24 0','#5a3010',5)+pa('M194 140h12l-6 8z','#5a3010'))+G('bs',[110,150,200,250,290].map(x=>ci(x,214,34,'#4f8f45','#2f5f2a',5)).join('')),
 c:[.1,'부스럭! [호랑이(虍)]가 나올까 봐',1.8,'{오나라(呉)} 사람은 잠도 못 자요',3.4,'풀숲이 흔들흔들…',5.2,'밤새 {염려해요}'],q:[['f',2,'바, 방금 뭐였어?'],['f',3.5,'저 지금 맛없어요!']],e:'호랑이도 우리가 무서웠대',x:5,
 r:()=>{pop('bs',.2);sh.shake('bs',.7,.6,4);fly('tg',[[0,80],[0,0]],1.3,.5);s('alert',1.5);sf(5,1.5);turn('tg',0,2.7,1.1);turn('bs',1,3.6,1.3)}}),
冶:Q({b:'re',p:['water','red'],o:'BAND',
 f:()=>G('fn',pa('M170 256V150Q176 96 240 92Q304 96 310 150V256Z','#8a7a6a','#5a4a3a',6)+pa('M200 256V190Q204 160 240 158Q276 160 280 190V256Z','#3a1a10','#1a0a08',5))+G('fr',H.flame(240,256,1.35))+G('br',bo(206,108,68,22,'#c4ccd6','#5d6976',6)),
 c:[.1,'[얼음(冫)]처럼 차고 딱딱한 쇠를',1.8,'{별(台)}처럼 이글대는 불에 넣어',3.4,'녹이고 두드리고, 땅땅땅!',5.2,'말랑하게 {쇠를 불려요}'],q:[['f',2,'앗 뜨, 앗 뜨거!'],['f',3.5,'땀이 비 오듯…']],e:'고기 굽기 딱 좋은데',x:4,
 r:()=>{grow(0,.2,.8);pop('fn',.3);pop('br',.7);pop('fr',1);wob('fr',1.2,5,1.4);mv('br',[[0,0],[0,30],[0,60]],1.4,.7);s('thud',1.9);s('thud',2.3);hide('br',2.5);hide('fn',3);turn('fr',1,3.2,1.2)}}),
羞:Q({b:'pk',p:['wool','red'],w:0,
 f:()=>G('sp',sheep(180,250,1.7))+G('bl',el(98,176,9,6,'#ff8fae')+el(120,178,8,5,'#ff8fae'))+G('fl2',flw(286,216,17,'#ff9ac0')+ln('M286 234V262','#4f9f45',6)),
 c:[.1,'좋아하는 친구에게 [양(羊)]이',1.8,'{소(丑)}처럼 느릿느릿 꽃을 내밀며',3.4,'“이, 이거… 받아 줄래?”',5.2,'얼굴이 빨개져 {부끄러워해요}'],q:[['f',2,'오오~ 고백이다!'],['f',3.5,'내가 더 떨려!']],e:'꺄, 나까지 빨개졌어',x:4,
 r:()=>{pop('sp',.2);pop('fl2',1);pop('bl',1.7);sh.puls('bl',1.9,.7,.25);wob('sp',1.8,4,.8);s('ding',1.9);hide('bl',2.6);turn('sp',0,2.7,1.2);turn('fl2',1,3.8,1)}}),
羨:Q({b:'or',p:['wool','violet'],
 f:()=>G('mt',el(200,190,84,17,'#fff','#8d97a6',5)+pa('M136 180Q140 110 210 114Q268 118 262 180Z','#c9743a','#7a3f1a',6)+ln('M262 150L296 122','#fff',12)+ci(298,116,10,'#fff','#8d97a6',4)+ci(304,126,9,'#fff','#8d97a6',4)+ln('M160 160q30 -26 66 -20','#e8a06a',7))+G('dr',H.drop(180,240,.9)+H.drop(222,240,.9)),
 c:[.1,'지글지글 잘 익은 [양(羊)]고기',1.8,'{다음(次)}은 내 차례? 침이 주르륵',3.4,'“옆 테이블은 좋겠다…”',5.2,'꼴깍꼴깍 {부러워해요}'],q:[['f',2,'츄릅… 한 점만…'],['f',3.5,'우리 건 언제 나와?']],e:'냄새로 밥 한 그릇 뚝딱',x:4,
 r:()=>{pop('mt',.2);s('ding',.5);sh.puls('mt',.9,.7,.05);pop('dr',1.6);mv('dr',[[0,-20],[0,12],[0,-20],[0,12]],1.7,1.1);s('splash',2);turn('mt',0,2.7,1);turn('dr',1,3.5,1.3)}}),
舷:Q({b:'wa',p:['wood','ink'],
 f:()=>G('sh',pa('M96 170H304L276 236H124Z','#c98b4f','#7a4f28',6)+ln('M200 170V70','#7a4f28',8)+pa('M206 76L270 156H206Z','#fff','#8d97a6',5))+G('eg',ln('M92 170H308','#26313f',15))+G('wv',pa('M60 232q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0V262H60Z','#7cc8ff','#2f78b8',4)),
 c:[.1,'둥실둥실 떠가는 [배(舟)]',1.8,'가장자리에 {검은(玄)} 테가 쭈욱',3.4,'“기대면 빠져요, 조심!”',5.2,'배의 옆 끝, {뱃전}이에요'],q:[['f',2,'여기에 턱 괴고 싶다'],['f',3.5,'돌고래다! 어디?']],e:'풍덩! …개구리라 괜찮아',x:5,
 r:()=>{pop('sh',.2);pop('wv',.3);mv('sh',[[0,0],[0,-6],[0,0],[0,-6],[0,0]],.6,1.8);A('eg',[0,.5,1].map(k=>({opacity:Math.min(1,k*3),transform:`scale(${k},1)`})),1.5,.7);s('splash',1.7);hide('wv',2.9);turn('sh',0,2.7,1.1);turn('eg',1,3.6,1.1)}}),
斤:Q({b:'gr',p:['iron'],
 f:()=>G('ax',H.axe(190,170,2.2,0),'50% 100%')+G('lg',bo(120,214,160,40,'#a8723e','#5a3a1a',12)+el(270,234,12,18,'#e8c08a','#5a3a1a',4)),
 c:[.1,'나무꾼의 [도끼 모양(斤)]이에요',1.8,'통나무를 쿵! 쿵! 찍고',3.4,'고기 무게도 한 근, 두 근',5.2,'날이 번쩍 {도끼}예요'],q:[['f',2,'하나, 둘, 쿵!'],['f',3.5,'금도끼가 네 도끼냐?']],e:'아뇨, 제 건 그냥 도끼요',x:5,
 r:()=>{pop('lg',.2);pop('ax',.4);A('ax',[0,-30,12,-30,12,0].map(a=>({opacity:1,transform:`rotate(${a}deg)`})),1.1,1.5);s('thud',1.6);s('thud',2.2);hide('lg',2.8);turn('ax',0,3,1.6)}}),
毀:Q({b:'gy',p:['violet','ink@92,220','wood'],
 f:()=>G('mr',pa('M96 150H200Q198 200 172 210V236H190V252H106V236H124V210Q98 200 96 150Z','#c4beb4','#6f6a62',6))+G('ck',ln('M140 152L150 176L136 192L152 214','#333',5))+G('cb',pa('M296 60L316 76L236 168L216 150Z','#a8723e','#5a3a1a',6)),
 c:[.1,'[장인(工)]이 공들여 만든',1.7,'{절구(臼)}를 그만',3.3,'[몽둥이(殳)]로 쾅! 쩌억…',5.2,'와장창 {헐었어요}'],q:[['f',1.8,'떡 좀 세게 쳤더니…'],['f',3.5,'풀로 붙일까?']],e:'떡은 무사하답니다',x:4,
 r:()=>{pop('mr',.2);pop('cb',.8);mv('cb',[[0,0,0],[20,-20,20],[-44,14,-20],[0,0,0]],1.3,.9);s('thud',1.9);pop('ck',1.9);sh.shake('mr',1.9,.5,5);sf(2,2);hide('ck',2.7);turn('mr',0,2.7,.9);grow(1,3.3,.6);turn('cb',2,3.8,1)}}),
爵:Q({b:'vi',p:['skin@200,28','violet@330,130','ink@92,220','gold@336,200'],o:'CROWN',
 f:()=>G('hd',H.hand(150,110,1,0))+G('cp',pa('M156 110H264Q262 180 222 192V222H252V242H168V222H198V192Q158 180 156 110Z','#ffd34d','#a87400',6)+ci(210,146,11,'#ee5a4c','#8f1d1a',4)+ln('M172 122q2 30 16 44','#fff3c4',7)),
 c:[.1,'[손(爫)]으로 받아 든 금 술잔에',1.8,'{그물(罒)}무늬가 촘촘히 새겨 있네',3.5,'[그칠(艮)] 줄 모르는 축하 {손(寸)}뼉',5.2,'귀족의 {벼슬}이에요'],q:[['f',2.1,'폼 난다~'],['f',3.7,'포도 주스 주세요']],e:'이제 나는 파리 백작!',x:3,
 r:()=>{pop('hd',.2);fly('cp',[[0,-120],[0,0]],.7,.6);s('ding',1.4);sh.puls('cp',1.7,.7,.06);s('ding',2);turn('hd',0,2.6,.7);grow(1,3.1,.6);grow(2,3.6,.7);turn('cp',3,4.2,.8)}}),
勾:Q({b:'sky',p:['iron','red'],
 f:()=>G('hk',pa('M200 40V150Q200 220 260 216Q300 210 296 170','none','#5d6976',22)+pa('M200 40V150Q200 220 260 216Q300 210 296 170','none','#c4ccd6',13))+G('bt',H.bug(296,150,1.1)),
 c:[.1,'쇠막대를 [감싸듯(勹)] 구부려서',1.8,'“이 미끼는 {나(厶)} 줘!”',3.4,'낚싯바늘처럼 휘었네요',5.2,'동그랗게 {굽었어요}'],q:[['f',2,'어, 파리다! 냠…'],['f',3.5,'앗, 낚시였잖아!']],e:'파리 앞에선 못 참아',x:4,
 r:()=>{pop('hk',.2);wob('hk',.8,6,1.4);pop('bt',1.4);sh.shake('bt',1.6,1,3);s('tick',1.8);turn('hk',0,2.7,1.2);turn('bt',1,3.7,.9)}})
});

/* N1 Part 97 (弄朕辣采骸彙耗貌鬱) — 2026-12-22 */
Object.assign(window.KTAKE,{
弄:Q({b:'pk',p:['leaf','skin'],
 f:()=>G('bl',ci(140,110,20,'#8ccb9c','#2f7f5a',5)+ci(200,84,20,'#7cc8ff','#2f78b8',5)+ci(260,110,20,'#ffd34d','#a87400',5))+G('hd',H.hand(150,230,1.4,0)+H.hand(250,230,1.4,0)),
 c:[.1,'{두 손(廾)}으로',1.8,'[구슬(王)]을 요리조리 데굴데굴',3.4,'던지고 받고, 또 던지고',5.2,'가지고 놀며 {희롱해요}'],q:[['f',2,'나도 해 볼래!'],['f',3.5,'앗, 하나 굴러갔다']],e:'소파 밑으로 쏙…',x:3,
 r:()=>{pop('hd',.2);pop('bl',.7);mv('bl',[[0,30],[0,-20],[0,30],[0,-20],[0,0]],1,1.6);mv('hd',[[0,0],[0,-10],[0,0],[0,-10],[0,0]],1,1.6);s('hop',1.3);s('hop',2);turn('bl',0,2.7,1);turn('hd',1,3.6,1.2)}}),
朕:Q({b:'wa',p:['ink','gold'],o:'CROWN',
 f:()=>G('bt',pa('M90 200H310Q290 250 250 250H150Q110 250 90 200Z','#c98b4f','#7a4f28',6)+ppl(190,204,1.15,'#d9302c',{x:'<path d="M-22 -68L-18 -92L-8 -78L0 -96L8 -78L18 -92L22 -68Z" fill="#ffd34d" stroke="#a87400" stroke-width="3"/>'}))+G('or2',ln('M290 100L236 250','#ffd34d',10)+el(232,254,11,17,'#ffd34d','#a87400',4)),
 c:[.1,'나라라는 커다란 [배(月)]에 올라',1.8,'{노(关)}를 잡은 우두머리',3.4,'“나를 따르라, 영차!”',5.2,'임금이 스스로를 {나} 짐'],q:[['@190,72',1.9,'짐이 저어 주마!','#a8322a'],['f',3.4,'짐이 무거운 줄 알았네']],e:'짐은 이제 자겠노라',x:6,
 r:()=>{pop('bt',.2);pop('or2',.8);mv('bt',[[0,0,0],[0,-5,-3],[0,0,3],[0,-5,-3],[0,0,0]],1,1.6);mv('or2',[[0,0],[-20,0],[10,0],[-20,0],[0,0]],1,1.6);s('splash',1.4);s('splash',2.1);turn('bt',0,2.7,1.1);turn('or2',1,3.6,1.2)}}),
辣:Q({b:'re',p:['red','leaf'],
 f:()=>G('pp2',[0,1,2,3].map(i=>pa(`M${190+i*28} 120Q${180+i*28} 190 ${206+i*28} 230Q${222+i*28} 180 ${212+i*28} 120Z`,'#ee3a2c','#8f1d1a',5)+pa(`M${188+i*28} 122Q${200+i*28} 104 ${214+i*28} 122Z`,'#5fae52','#2f6f2a',4)+ln(`M${201+i*28} 110V92`,'#3f7f35',6)).join('')+ln('M176 100H310','#c98b4f',9))+G('fr',H.flame(240,90,.9)),
 c:[.1,'눈물 나게 [매운(辛)] 고추를',1.8,'한 다발 {묶어(束)} 통째로 덥석!',3.4,'“물! 물! 입에서 불이…!”',5.2,'얼얼하게 {매워요}'],q:[['f',2,'이 정도쯤이야'],['f',3.4,'끄아아아!!']],e:'우유… 우유 주세요…',x:5,
 r:()=>{grow(0,.2,1);pop('pp2',.8);wob('pp2',1.4,5,.8);pop('fr',1.9);s('alert',2);sf(5,2.1);hide('fr',2.9);turn('pp2',1,3.1,1.6)}}),
采:Q({b:'gr',p:['skin','wood'],
 f:()=>G('tr',H.tree(200,258,1.6))+G('fu',ci(150,96,12,'#ee3a2c','#8f1d1a',4)+ci(192,118,12,'#ee3a2c','#8f1d1a',4)+ci(244,102,12,'#ee3a2c','#8f1d1a',4))+G('hd',H.hand(244,60,1.1,180)),
 c:[.1,'빨갛게 익은 {나무(木)} 열매를',1.8,'위에서 [손(爫)]을 뻗어 살짝',3.4,'톡! 톡! 바구니에 쏙',5.2,'조심조심 {캐요}'],q:[['f',2,'제일 큰 걸로!'],['f',3.5,'아삭, 달다!']],e:'하나는 새들 몫이야',x:3,
 r:()=>{pop('tr',.2);pop('fu',.6);pop('hd',1.2);mv('hd',[[0,0],[0,18],[0,-6],[14,20],[0,0]],1.5,1.2);s('pop',1.8);s('pop',2.3);hide('fu',2.6);turn('hd',0,2.7,.8);turn('tr',1,3.4,1.4)}}),
骸:Q({b:'ni',p:['wool','pink'],
 f:()=>G('sk',pa('M184 130Q184 76 244 76Q304 76 304 130Q304 156 288 164V186H200V164Q184 156 184 130Z','#fff','#8d97a6',6)+ci(222,132,14,'#333')+ci(266,132,14,'#333')+pa('M240 150h8l5 10h-18z','#333')+ln('M222 170V186M244 170V186M266 170V186','#8d97a6',5))+G('bn',ln('M190 214L298 246M298 214L190 246','#fff',13)+ln('M200 217L288 243','#dfe5ee',3)),
 c:[.1,'오래된 동굴에서 찾은 [뼈(骨)]',1.8,'{돼지(亥)}인지 공룡인지 달그락',3.4,'“안녕? 난 이제 안 아파”',5.2,'살은 없고 {뼈}만 남았어요'],q:[['f',1.9,'으악! 해골이다!'],['f',3.5,'말, 말을 했어?!']],e:'우유 많이 마셔야지',x:5,
 r:()=>{grow(0,.2,1.4);pop('sk',.9);pop('bn',1.3);sh.shake('sk',1.8,.8,3);s('alert',1.8);sf(5,1.8);hide('bn',2.9);turn('sk',1,3.1,1.5)}}),
彙:Q({b:'gr',p:['violet','brown'],
 f:()=>G('hg',pa('M110 220L104 196L124 196L122 168L144 176L148 146L168 162L180 134L196 156L214 134L226 160L246 146L252 174L274 168L274 194L294 200L286 222Z','#8a5a3a','#4a2a1a',5)+pa('M280 196Q318 206 322 228Q300 240 270 236H124Q108 234 108 216Z','#e8c08a','#7a4f28',5)+ci(292,212,5,'#222')+ci(322,228,6,'#333'))+G('fr2',ci(170,136,12,'#ee3a2c','#8f1d1a',4)+ci(200,124,12,'#ee3a2c','#8f1d1a',4)+ci(232,134,12,'#ee3a2c','#8f1d1a',4)),
 c:[.1,'[돼지 머리(彑)]처럼 뾰족한 코',1.8,'등 가시에 {열매(果)}를 콕콕 모아',3.4,'가시도 한데, 열매도 한데!',5.2,'옹기종기 모인 {무리}예요'],q:[['f',2,'고슴도치 배달부네'],['f',3.5,'단어를 모으면 어휘!']],e:'안아 줄… 아야!',x:4,
 r:()=>{pop('hg',.2);mv('hg',[[-20,0],[0,0],[-10,0],[0,0]],.7,1);sh.drop('fr2',1.4);s('pop',2);turn('hg',0,2.7,1.1);turn('fr2',1,3.7,1.3)}}),
耗:Q({b:'or',p:['wood','ink'],o:'OHAT',
 f:()=>G('br',ln('M236 60V150','#c98b4f',15)+bo(196,150,84,20,'#a8723e','#5a3a1a',5)+[0,1,2,3,4,5,6].map(i=>ln(`M${202+i*12} 170V${206+(i%3)*8}`,'#e8d3a8',7)).join(''))+G('hr',ln('M196 240l12 -10M224 250l14 -6M256 240l12 8M284 250l10 -12','#c98b4f',5)),
 c:[.1,'[쟁기(耒)]로 밭을 갈고 또 갈고',1.8,'빗자루 {털(毛)}처럼 술술 빠져요',3.4,'처음엔 이렇게 길었는데…',5.2,'닳고 닳아 {소모했어요}'],q:[['f',2,'대머리 빗자루네'],['f',3.5,'내 기운도 닳았어…']],e:'배터리 1퍼센트',x:6,
 r:()=>{grow(0,.2,1.1);pop('br',.8);mv('br',[[0,0,0],[-16,0,10],[16,0,-10],[-16,0,10],[0,0,0]],1.2,1.4);pop('hr',1.8);s('wind',1.4);s('wind',2);hide('hr',2.9);turn('br',1,3.1,1.3)}}),
貌:Q({b:'gr',p:['brown','violet'],
 f:()=>G('mk',pa('M180 110Q190 70 240 70Q292 70 300 110Q306 190 240 226Q176 190 180 110Z','#ffb04a','#a85a00',6)+pa('M186 92L176 50L214 74ZM294 92L304 50L266 74Z','#ffb04a','#a85a00',5)+el(218,124,10,13,'#fff','#5a3010',4)+el(262,124,10,13,'#fff','#5a3010',4)+ci(219,126,5,'#222')+ci(261,126,5,'#222')+pa('M212 164Q240 190 268 164Z','#8f1d1a','#5a1010',4)+pa('M222 166l6 12l6 -10zM246 168l6 10l6 -12z','#fff')),
 c:[.1,'어흥! [맹수(豸)]처럼',1.8,'무서운 {얼굴(皃)}이 드러났어요',3.4,'알고 보니 가면이었네?',5.2,'겉으로 보이는 {모양}이에요'],q:[['f',2,'으악, 사자다!'],['f',3.5,'휴… 귀엽잖아']],e:'나는 원래 귀여운 모양',x:3,
 r:()=>{grow(0,.2,1.1);fly('mk',[[60,60],[0,0]],1,.5);s('alert',1.4);sh.shake('mk',1.6,.7,4);sf(5,1.6);turn('mk',1,3.1,1.7)}}),
鬱:Q({b:'gy',p:['leaf','brown@200,26','violet@92,210'],
 f:()=>G('tr',H.tree(110,200,1.2)+H.tree(290,200,1.2)+H.tree(150,176,.9)+H.tree(250,176,.9))+G('pt',H.pot(200,200,1.2))+G('cd',H.cloud(200,80,1.6,'#aeb6c4','#5d6976')),
 c:[.1,'빽빽한 [숲(林)] 한가운데',1.6,'꽉 막힌 {항아리(缶)} 속에 [술(鬯)]이',3.2,'29획이나 써야 한대요, 휴우…',5.2,'꽉 막혀서 {답답해요}'],q:[['f',1.8,'숨이 턱 막혀…'],['f',3.4,'아직도 쓰는 중이야?']],e:'다 썼다! N1 끝!!',x:3,z:5.6,
 r:()=>{pop('tr',.2);pop('pt',.6);fly('cd',[[0,-80],[0,0]],1.1,.7);s('sad',1.5);sf(4,1.6);hide('cd',2.5);turn('tr',0,2.5,1.4);turn('pt',1,3.7,.6);grow(2,4.2,1)}})
});
}
