/* 카에룽 연상 장면 N2. 도우미(fr·bd·svg 등)는 scenes.js의 window.KSCH */
(function(){const H=window.KSCH,S=window.KSC;if(!H||!S)return;with(H){
/* 공용 소품 (N3에서 복사) */
const ROOF=(c,o)=>pa('M30 110L200 46L370 110Z',c||'#e0604a',o||'#a03a2a')+bx(50,110,300,150,'#fff4e0','#8a5a2c',0);
const tray=(x,y)=>bx(x-40,y,80,10,'#c98b4f','#8a5a2c',3);
const sack=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-30 30Q-40 -20 -10 -30L10 -30Q40 -20 30 30Z" fill="'+(c||'#e8c48a')+'" stroke="#a8723e" stroke-width="4"/><path d="M-12 -30l12 -12l12 12" stroke="#a8723e" stroke-width="4" fill="none"/>');
const yarn=(x,y,c)=>ci(x,y,20,c,'#0002',3)+ln('M'+(x-14)+' '+(y-6)+'q14 10 28 0M'+(x-14)+' '+(y+6)+'q14 10 28 0','#0003',2);
const rod=(x,y,r)=>tg(x,y,1,r||0,'<path d="M0 0L0 -80" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/>');
const altar=(x,y)=>bx(x-50,y-40,100,40,'#c98b4f','#8a5a2c',4)+ln('M'+(x-40)+' '+y+'V'+(y+20)+'M'+(x+40)+' '+y+'V'+(y+20),'#8a5a2c',6);
const ball=(x,y,r,c)=>ci(x,y,r,c||'#fff','#555',3)+ln('M'+(x-r)+' '+y+'Q'+x+' '+(y-r/2)+' '+(x+r)+' '+y,'#e5383b',2);
const gate2=(x,y,c)=>bx(x-70,y-150,140,150,c||'#c98b4f','#8a5a2c',4)+ln('M'+x+' '+(y-150)+'V'+y,'#8a5a2c',4);
const jar=(x,y,s)=>tg(x,y,s,0,'<path d="M-16 -60H16V-46Q40 -36 40 0Q40 30 0 30Q-40 30 -40 0Q-40 -36 -16 -46Z" fill="#e8b878" stroke="#8a5a2c" stroke-width="4"/><rect x="-20" y="-70" width="40" height="12" rx="4" fill="#8a5a2c"/><rect x="-18" y="-24" width="36" height="28" fill="#fff" stroke="#a03a2a" stroke-width="2"/>');
const net=(x,y,w,h)=>bx(x,y,w,h,'none','#6b4a36',0)+Array.from({length:6},(_,i)=>ln('M'+(x+i*w/5)+' '+y+'V'+(y+h)+'M'+x+' '+(y+i*h/5)+'H'+(x+w),'#6b4a36',2)).join('');
const boat=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-80 0H80L56 34H-56Z" fill="'+(c||'#c98b4f')+'" stroke="#8a5a2c" stroke-width="4"/><path d="M0 0V-80L50 -10Z" fill="#fff" stroke="#999" stroke-width="3"/>');
const cane=(x,y)=>ln('M'+x+' '+y+'V'+(y-90)+'q0 -16 -16 -16','#8a5a2c',6);
const path2=(y)=>pa('M0 '+y+'Q200 '+(y-40)+' 400 '+y+'V300H0Z','#e8d6b0');
const cat=(x,y,s,c)=>tg(x,y,s,0,'<ellipse cy="10" rx="34" ry="24" fill="'+(c||'#f0b060')+'" stroke="#8a5a2c" stroke-width="4"/><circle cx="26" cy="-14" r="20" fill="'+(c||'#f0b060')+'" stroke="#8a5a2c" stroke-width="4"/><path d="M12 -28L14 -46L26 -32M30 -32L40 -46L42 -26" fill="'+(c||'#f0b060')+'" stroke="#8a5a2c" stroke-width="4" stroke-linejoin="round"/><circle cx="20" cy="-16" r="3"/><circle cx="34" cy="-16" r="3"/><path d="M-34 10Q-56 -10 -46 -30" stroke="#8a5a2c" stroke-width="6" fill="none"/>');
const cup=(x,y,s)=>tg(x,y,s,0,'<path d="M-20 -30H20L14 20H-14Z" fill="#e8b878" stroke="#8a5a2c" stroke-width="4"/><path d="M-12 -20H12" stroke="#7cc8ff" stroke-width="6"/>');
const shoe=(x,y,s)=>tg(x,y,s,0,'<path d="M-30 0V-30H0Q10 -10 30 -6Q44 0 40 10H-30Z" fill="#8a4a2a" stroke="#5a2a1a" stroke-width="4"/>');
const ripple=(x,y)=>el(x,y,40,8,'none','#fff',3)+el(x,y,60,12,'none','#fff8',2);
const bow2=(x,y,s,r)=>tg(x,y,s,r||0,'<path d="M0 -70Q50 0 0 70" stroke="#8a5a2c" stroke-width="7" fill="none"/><path d="M0 -70V70" stroke="#999" stroke-width="2"/>');
const brush=(x,y,s,r)=>tg(x,y,s,r||0,'<rect x="-5" y="-70" width="10" height="70" rx="3" fill="#7ac06a" stroke="#3e8a3a" stroke-width="2"/><path d="M-6 0Q0 30 6 0Z" fill="#333"/>');
const pillar=(x,y,h)=>bx(x-12,y-h,24,h,'#c98b4f','#8a5a2c',3);
const elephant=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="70" ry="50" fill="#a8aab8" stroke="#6a6a7a" stroke-width="5"/><circle cx="60" cy="-30" r="36" fill="#a8aab8" stroke="#6a6a7a" stroke-width="5"/><path d="M84 -10Q110 30 96 70" stroke="#6a6a7a" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M84 -10Q110 30 96 70" stroke="#a8aab8" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="-30" rx="22" ry="30" fill="#c8cad8" stroke="#6a6a7a" stroke-width="4"/><circle cx="70" cy="-36" r="5"/><path d="M-40 46v24M-10 46v24M20 46v24M44 46v24" stroke="#6a6a7a" stroke-width="14"/>');
const target=(x,y,r)=>ci(x,y,r,'#fff','#e5383b',6)+ci(x,y,r*.55,'#fff','#e5383b',6)+ci(x,y,r*.2,'#e5383b');
const stamp=(x,y,s)=>tg(x,y,s,0,'<rect x="-14" y="-50" width="28" height="40" rx="8" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><rect x="-24" y="-12" width="48" height="16" rx="3" fill="#e0604a" stroke="#a03a2a" stroke-width="3"/>');
const pine=(x,y,s)=>tg(x,y,s,0,'<rect x="-8" y="-30" width="16" height="30" fill="#8a5a2c"/><path d="M0 -130L40 -70H20L50 -30H-50L-20 -70H-40Z" fill="#3e8a3a" stroke="#2a6a2a" stroke-width="4" stroke-linejoin="round"/>');
const mush=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-40 0Q-40 -44 0 -44Q40 -44 40 0Z" fill="'+(c||'#b48ad8')+'" stroke="#5a2fa0" stroke-width="4"/><circle cx="-16" cy="-24" r="6" fill="#fff"/><circle cx="14" cy="-14" r="5" fill="#fff"/><rect x="-12" y="0" width="24" height="30" rx="6" fill="#fff4e0" stroke="#5a2fa0" stroke-width="3"/>');
const nest=(x,y,s)=>tg(x,y,s,0,'<path d="M-50 0Q0 40 50 0Z" fill="#a8723e" stroke="#6b4a28" stroke-width="4"/><path d="M-44 6l20 -6M-10 14l24 -8M20 10l20 -10" stroke="#6b4a28" stroke-width="3"/>');
const lantern=(x,y,s)=>tg(x,y,s,0,'<path d="M0 -70V-50" stroke="#555" stroke-width="3"/><ellipse cy="-14" rx="30" ry="38" fill="#ff8a5a" stroke="#c0453a" stroke-width="4"/><path d="M-26 -30H26M-28 -14H28M-26 2H26" stroke="#c0453a" stroke-width="2"/><ellipse cy="-14" rx="12" ry="20" fill="#ffd34d" opacity=".7"/>');
const podium=(x,y)=>bx(x-40,y-60,80,60,'#c98b4f','#8a5a2c',4)+ln('M'+(x-10)+' '+(y-60)+'L'+(x-20)+' '+(y-90),'#555',3)+ci(x-20,y-94,6,'#555');
const chart=(x,y,up)=>bx(x,y,120,90,'#fff','#c9a27a',4)+ln(up?'M'+(x+10)+' '+(y+80)+'L'+(x+50)+' '+(y+50)+'L'+(x+80)+' '+(y+60)+'L'+(x+110)+' '+(y+15):'M'+(x+10)+' '+(y+15)+'L'+(x+50)+' '+(y+40)+'L'+(x+80)+' '+(y+35)+'L'+(x+110)+' '+(y+80),up?'#3e8a3a':'#e5383b',5);
const wall=(x,y,w,h)=>bx(x,y,w,h,'#c9a27a','#8a6a3a',2)+Array.from({length:Math.floor(h/20)},(_,i)=>ln('M'+x+' '+(y+i*20)+'H'+(x+w),'#8a6a3a',2)).join('');
/* N2 Part 1 (党統総領設保派査策団) — 2026-12-13 */
Object.assign(S,{
党:()=>svg(sky('#fff6e6','#fffaf2')+ROOF()+gr(260)+flame(200,150,.4)+[120,170,230,280].map((x,i)=>F(x,262,.28,'joy','up',{col:[0,CB,CP,CY][i]||undefined})).join('')+txt(200,190,'우리 당!',16,'#a03a2a')+bd(200,80,'⺌','#a03a2a')+bd(60,200,'冖','#999')+bd(340,200,'儿','#2c8a45')),
統:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[60,100,140,180].map((x,i)=>ln('M'+x+' 80Q200 '+(140+i*10)+' 260 200',['#ff8fb0','#7cc8ff','#7ac06a','#ffd34d'][i],5)).join('')+ci(260,200,14,'#b48ad8','#7a4fc0',3)+F(320,262,.42,'joy','reachL')+bd(60,200,'糸','#7a4fc0')+bd(340,80,'充','#7a4fc0')),
総:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[[70,110],[90,200],[320,90],[330,180]].map((p,i)=>yarn(p[0],p[1],['#ff8fb0','#7cc8ff','#7ac06a','#ffd34d'][i])).join('')+F(200,262,.6,'joy','wide')+heart(200,100,1)+bd(200,40,'公','#2f78b8')+bd(60,270,'糸','#2f78b8')+bd(340,260,'心','#e0604a')),
領:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(110,262,.56,'base','reachR',{over:CROWN})+[230,290,350].map((x,i)=>F(x,262,.28,'joy','down',{col:[CB,CP,CY][i]})).join('')+arrow(170,170,230,170,'#b8862a')+bd(60,120,'令','#b8862a')+bd(300,100,'頁','#7a4fc0')),
設:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(200,140,120,116,'none','#8a5a2c',0)+ln('M200 256V140H320V256M200 180H320M260 140V256','#a8723e',6)+F(110,262,.5,'base','reachR',{over:HELM})+bubble(110,140,'여기 세워!',14)+bd(60,60,'言','#2f78b8')+bd(340,80,'殳','#8a5a2c')),
保:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,140,40],[140,140,-40]],under:'<g transform="translate(70,90) scale(.3)"><ellipse cx="100" cy="100" rx="80" ry="70" fill="#ffd34d" stroke="#b8862a" stroke-width="8"/></g>'})+F(200,200,.24,'zz','down',{col:CY})+heart(320,90,1)+bd(60,120,'亻','#2c8a45')+bd(340,200,'呆','#b8862a')),
派:()=>svg(sky('#e3f4ff','#fbfdff')+gr(240,'#bfe7a6')+ln('M200 260V180M200 180L100 60M200 180L200 50M200 180L300 60','#7cc8ff',16)+F(110,262,.3,'joy','waveR')+F(300,262,.3,'joy','waveL',{col:CB})+bd(60,160,'氵','#2f78b8')+bd(340,160,'𠂢','#2f78b8')),
査:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[0,1,2,3].map(i=>bx(100,220-i*30,140,26,'#e8b878','#a8723e',6)).join('')+F(310,262,.5,'base','reachL',{over:GLS})+tg(250,160,1,0,'<circle r="20" fill="#e3f4ff" stroke="#555" stroke-width="5"/><path d="M14 14L34 34" stroke="#555" stroke-width="6"/>')+bd(60,100,'木','#8a5a2c')+bd(170,100,'且','#8a5a2c')),
策:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bx(80,110,150,110,'#fff','#c9a27a',4)+ln('M100 140h40M100 165h80M100 190h60','#bbb',4)+arrow(170,200,210,140,'#e0604a')+F(310,262,.5,'base','reachL',{over:GLS})+bubble(300,120,'꾀를 내자',14)+bd(60,60,'竹','#3e8a3a')+bd(60,250,'朿','#3e8a3a')),
団:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(70,120,260,136,'none','#8a5a2c',8)+[120,170,230,280].map((x,i)=>F(x,250,.28,'joy','reachR',{col:[0,CB,CP,CY][i]||undefined})).join('')+heart(200,160,.8)+bd(40,80,'囗','#8a5a2c')+bd(360,80,'寸','#2c8a45'))
});
/* N2 Part 2 (基革価提勢減応再税検) — 2026-12-13 */
Object.assign(S,{
基:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+wall(100,220,200,36)+ln('M120 220V120M280 220V120','#a8723e',6)+F(330,262,.42,'base','reachL',{over:HELM})+txt(200,100,'튼튼한 터',17,'#8a6a3a')+bd(60,120,'其','#2f78b8')+bd(60,240,'土','#8a6a3a')),
革:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+ln('M60 70H300','#8a5a2c',4)+tg(180,150,1.2,0,'<path d="M-70 -50L-50 -60L-30 -50H30L50 -60L70 -50L60 0L70 50L40 40H-40L-70 50L-60 0Z" fill="#c9a27a" stroke="#8a5a2c" stroke-width="4"/>')+F(330,262,.4,'wow','up')+bd(60,200,'革','#8a5a2c')),
価:()=>svg(sky('#ffd9a8','#fff1e0',150)+sun(60,170,30)+gr(256)+bx(150,170,120,60,'#c98b4f','#8a5a2c',4)+tg(210,150,1,0,'<rect x="-30" y="-16" width="60" height="30" rx="6" fill="#fff" stroke="#e0604a" stroke-width="3"/>')+txt(210,156,'₩₩',16,'#e0604a',700)+F(330,262,.42,'joy','reachL')+bd(60,240,'亻','#2c8a45')+bd(140,80,'西','#e0604a')),
提:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(150,262,.56,'joy','up')+bx(110,70,120,80,'#fff','#2f78b8',5)+txt(170,116,'제안!',18,'#2f78b8',700)+F(320,262,.36,'wow','up',{col:CB})+bd(60,180,'扌','#2c8a45')+bd(320,100,'是','#2f78b8')),
勢:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#a8723e')+[90,150,210].map((x,i)=>sprout(x,244,1+i*.4)).join('')+arrow(70,200,250,90,'#e0604a')+F(320,262,.5,'joy','up',{over:BAND})+bd(60,80,'埶','#3e8a3a')+bd(340,140,'力','#e0604a')),
減:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(110,90,120,160,'#fff','#8aa0b8',5)+bx(114,210,112,36,'#7cc8ff','none',0)+arrow(260,110,260,210,'#e5383b')+F(320,262,.4,'sad','down')+bd(60,120,'氵','#2f78b8')+bd(170,60,'咸','#8aa0b8')),
応:()=>svg(sky('#fff6e6','#fffaf2')+pa('M20 80H380V100H40V300H20Z','#c98b4f','#8a5a2c')+gr(256)+door(320,256,.8)+F(170,262,.56,'joy','waveR')+bubble(170,140,'네~ 나가요!',14)+bd(60,140,'广','#8a5a2c')+bd(250,200,'心','#e0604a')),
再:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[0,1].map(i=>bx(110+i*20,150-i*30,140,90,'#fff','#2f78b8',4)).join('')+txt(200,170,'2',40,'#2f78b8',700)+F(340,262,.36,'joy','reachL')+txt(200,60,'한 번 더!',18,'#2f78b8')+bd(60,120,'一','#2f78b8')+bd(60,220,'冉','#2f78b8')),
税:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+sack(110,220,1)+arrow(150,210,220,210,'#e0604a')+bx(230,120,120,136,'#fff4e0','#8a5a2c',4)+pa('M220 120L290 80L360 120Z','#2a4a7a')+F(90,262,.3,'sad','up')+bd(60,120,'禾','#b8862a')+bd(290,180,'兑','#e0604a')),
検:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[100,150,200].map(x=>bx(x-20,180,40,60,'#e8b878','#a8723e',4)+ln('M'+(x-10)+' 210l8 8l14 -18','#3e8a3a',4)).join('')+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,100,'木','#8a5a2c')+bd(200,100,'佥','#3e8a3a'))
});
/* N2 Part 3 (裁営証可比防補境護展) — 2026-12-13 */
Object.assign(S,{
裁:()=>svg(sky('#f3f3ff','#fbfbff')+gr(256)+bx(80,170,180,70,'#7cc8ff','#2f78b8',4)+tg(170,150,1,0,'<path d="M-30 -10L30 10M-30 10L30 -10" stroke="#777" stroke-width="6"/><circle cx="-34" cy="-14" r="8" fill="none" stroke="#777" stroke-width="4"/><circle cx="-34" cy="14" r="8" fill="none" stroke="#777" stroke-width="4"/>')+F(320,262,.5,'base','reachL',{over:OHAT})+txt(320,110,'딱 판결!',16,'#2a4a7a')+bd(60,100,'𢦏','#777')+bd(60,250,'衣','#2f78b8')),
営:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+bx(80,110,240,146,'#fff4e0','#8a5a2c',4)+lamp(200,110,.7)+[130,200,270].map((x,i)=>F(x,250,.28,'joy','reachR',{col:[0,CB,CP][i]||undefined})).join('')+txt(200,160,'영업 중',16,'#a03a2a',700)+bd(60,60,'⺍','#ffd34d')+bd(340,60,'呂','#ffd34d')),
証:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(130,262,.56,'base','reachR')+bx(210,100,120,140,'#fff','#c9a27a',4)+ci(270,200,18,'none','#e5383b',4)+ln('M225 130h90M225 150h90M225 170h50','#bbb',3)+bubble(130,140,'이게 증거!',14)+bd(60,180,'言','#2f78b8')+bd(270,70,'正','#2a4a7a')),
可:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','waveR')+ci(320,110,36,'none','#3e8a3a',8)+txt(200,80,'좋다!',22,'#3e8a3a')+bd(60,140,'丁','#777')+bd(60,230,'口','#d9302c')),
比:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(140,262,.5,'base','down')+F(260,262,.56,'base','down',{col:CB})+ln('M80 120H320','#e0604a',3)+ln('M80 110V130M320 110V130','#e0604a',3)+txt(200,70,'누가 더 클까?',17,'#e0604a')+bd(200,240,'匕','#2c8a45')),
防:()=>svg(sky('#ececf4','#fbfbff')+pa('M60 300V180H140V300Z','#c9a27a','#8a6a3a')+pa('M260 300V180H340V300Z','#c9a27a','#8a6a3a')+gr(256)+F(200,262,.5,'base','wide',{over:HELM})+arrow(30,120,90,160,'#e5383b')+arrow(370,120,310,160,'#e5383b')+bd(100,140,'阝','#8a6a3a')+bd(300,140,'方','#8a5a2c')),
補:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(160,170,1.4,0,'<path d="M-50 -40L-20 -50L0 -30L20 -50L50 -40L70 0L40 6V60H-40V6L-70 0Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="4" stroke-linejoin="round"/><rect x="0" y="10" width="26" height="24" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/><path d="M4 14l18 16" stroke="#b8862a" stroke-dasharray="3 3"/>')+F(320,262,.44,'joy','reachL')+bd(60,240,'衤','#2f78b8')+bd(330,100,'甫','#3e8a3a')),
境:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V200H200V300Z','#c9a27a','#8a6a3a')+pa('M200 300V200H400V300Z','#9ad07a','#5a9a4a')+ln('M200 120V300','#e5383b',4)+flag(200,200,1,'#e5383b')+F(110,206,.34,'joy','waveR')+F(300,206,.34,'joy','waveL',{col:CB})+bd(60,80,'土','#8a6a3a')+bd(340,80,'竟','#5a9a4a')),
護:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(150,262,.66,'base','wide')+F(290,262,.3,'sad','down',{col:CP})+cloud(320,80,.6,'#777')+drop(300,140,.6)+txt(100,80,'내가 지켜 줄게',15,'#d64f80')+bd(60,180,'言','#2f78b8')+bd(220,80,'蒦','#d64f80')),
展:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+ln('M40 80H360','#8a5a2c',5)+[90,160,230,300].map((x,i)=>tg(x,140,.7,0,'<path d="M-50 -40L-20 -50L0 -30L20 -50L50 -40L70 0L40 6V60H-40V6L-70 0Z" fill="'+['#ff8fb0','#7cc8ff','#ffd34d','#7ac06a'][i]+'" stroke="#555" stroke-width="4"/>')).join('')+F(200,262,.36,'joy','wide')+bd(40,240,'尸','#a03a2a')+bd(120,240,'共','#2c8a45')+bd(360,240,'衣','#2f78b8'))
});
/* N2 Part 4 (態導視条幹独輸述率武) — 2026-12-13 */
Object.assign(S,{
態:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'joy','up',{col:CV})+[[90,90,'😊'],[310,90,'💪']].map(p=>ci(p[0],p[1],26,'#fff','#b48ad8',4)).join('')+heart(90,90,.7)+star(310,90,14)+bd(60,200,'能','#7a4fc0')+bd(340,200,'心','#e0604a')),
導:()=>svg(sky('#e3f4ff','#fbfdff')+path2(230)+F(250,236,.44,'joy','reachL',{hat:true})+F(150,236,.32,'joy','reachR',{col:CY})+arrow(280,120,350,120,'#2f78b8')+bd(60,80,'道','#555')+bd(340,200,'寸','#2c8a45')),
視:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(130,262,.56,'wow','reachR')+tg(240,150,1,0,'<rect x="-16" y="-10" width="70" height="20" rx="6" fill="#555"/><circle cx="54" r="14" fill="#bfe4ff" stroke="#555" stroke-width="4"/>')+star(340,80,14)+bd(60,160,'礻','#a03a2a')+bd(340,200,'見','#7a4fc0')),
条:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(200,256,1.2)+ln('M240 120L330 80M160 120L80 90','#7a4f28',6)+F(330,262,.36,'joy','up')+bd(60,180,'夂','#2c8a45')+bd(200,30,'木','#8a5a2c')),
幹:()=>svg(sky('#fff6dd','#fffaf2')+sun(330,60,30)+gr(256)+ln('M200 256V60','#7a4f28',20)+tree(200,110,.6)+F(90,262,.4,'wow','up')+bd(320,150,'𠦝','#e0604a')+bd(320,230,'干','#8a5a2c')),
独:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.56,'sad','down')+beast(80,256,.4,'dog')+bug(330,180,1)+txt(200,100,'나 혼자…',18,'#777')+bd(60,180,'犭','#555')+bd(330,240,'虫','#3e8a3a')),
輸:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(220,'#7cc8ff')+gr(220)+car(110,210,.9,'#e0604a')+boat(300,230,.8)+[110,300].map(x=>sack(x,x>200?194:170,.4)).join('')+arrow(160,180,250,180,'#2f78b8')+bd(60,80,'車','#2f78b8')+bd(340,80,'兪','#8a5a2c')),
述:()=>svg(sky('#fff6dd','#fffaf2')+road(240)+F(150,262,.56,'joy','reachR')+grain(320,240,1)+bubble(150,140,'옛날에…',15)+bd(60,200,'辶','#555')+bd(320,120,'朮','#b8862a')),
率:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(100,262,.5,'joy','reachR',{over:CROWN})+[190,250,310,360].map((x,i)=>F(x,262,.26,'joy','down',{col:[CB,CP,CY,CG][i]})).join('')+ln('M130 200H360','#555',2)+bd(60,100,'玄','#555')+bd(330,100,'十','#555')),
武:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.66,'base','down',{over:HELM})+tg(310,170,1,0,'<rect x="-4" y="-90" width="8" height="180" fill="#8a5a2c"/><path d="M-12 -90L0 -120L12 -90Z" fill="#999"/>')+txt(100,90,'멈춰!',20,'#e5383b')+bd(60,200,'止','#2c8a45')+bd(340,60,'弋','#8a5a2c'))
});
/* N2 Part 5 (域衛張額環義欧担準造) — 2026-12-13 */
Object.assign(S,{
域:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#bfe7a6')+bx(80,120,240,130,'none','#e5383b',0)+ln('M80 120H320V250H80Z','#e5383b',4)+house(200,240,.6)+F(340,262,.3,'wow','up')+bd(60,80,'土','#8a6a3a')+bd(340,80,'或','#e5383b')),
衛:()=>svg(sky('#eef3f8','#fbfdff')+road(250)+F(200,262,.62,'base','wide',{over:HELM})+house(80,230,.5)+arrow(260,240,340,240,'#2f78b8')+arrow(140,240,60,240,'#2f78b8')+bd(200,80,'行','#555')+bd(340,140,'韋','#8a5a2c')),
張:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bow2(230,170,1.3)+ln('M230 80L160 170L230 260','#999',2)+F(120,262,.5,'base','reachR')+bd(330,80,'弓','#8a5a2c')+bd(330,220,'長','#e0604a')),
額:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,280,1,'joy','down',{over:'<path d="M50 30Q100 10 150 30" stroke="#ffd34d" stroke-width="12"/>'})+txt(320,80,'반짝 이마',17,'#b8862a')+bd(60,80,'客','#2f78b8')+bd(60,200,'頁','#7a4fc0')),
環:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>tg(170,160,1,a,'<circle cy="-70" r="12" fill="#bfe4ff" stroke="#2f78b8" stroke-width="3"/>')).join('')+F(170,230,.3,'joy','up')+F(330,262,.4,'wow','reachL')+bd(60,60,'王','#2f78b8')+bd(330,80,'睘','#7a4fc0')),
義:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+beast(130,240,.8,'sheep')+F(280,262,.6,'base','down',{over:OHAT})+txt(280,110,'바르게!',20,'#2f78b8')+bd(60,100,'羊','#999')+bd(360,190,'我','#2c8a45')),
欧:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(290,170,1,0,'<path d="M-40 70V-30L0 -80L40 -30V70Z" fill="#fff4e0" stroke="#8a5a2c" stroke-width="4"/><circle cy="-20" r="14" fill="#bfe4ff" stroke="#8a5a2c" stroke-width="3"/>')+F(130,262,.56,'zz','down',{hat:true})+txt(130,110,'멀다~ 하암',16,'#777')+bd(60,180,'区','#8a5a2c')+bd(200,70,'欠','#777')),
担:()=>svg(sky('#fff6dd','#fffaf2')+sun(70,60,28)+gr(256)+ln('M120 150H300','#8a5a2c',8)+sack(110,190,.8)+sack(310,190,.8)+F(210,262,.56,'base','up',{over:BAND})+bd(60,200,'扌','#2c8a45')+bd(150,60,'旦','#e0604a')),
準:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(220,'#7cc8ff')+ln('M40 220H360','#e0604a',3)+bird(200,120,1.6,'#8a5a2c')+F(330,224,.32,'wow','up')+bd(60,180,'氵','#2f78b8')+bd(200,60,'隼','#8a5a2c')+bd(340,140,'十','#555')),
造:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(150,262,.5,'base','reachR',{over:HELM})+bubble(150,140,'길 내겠습니다!',13)+tg(290,220,1,0,'<path d="M-20 0H20L14 -40H-14Z" fill="#ff8a3a" stroke="#c0603a" stroke-width="3"/><path d="M-16 -20H16" stroke="#fff" stroke-width="4"/>')+bd(60,200,'辶','#555')+bd(330,110,'告','#e0604a'))
});
const SH=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-50 -40L-20 -50L0 -30L20 -50L50 -40L70 0L40 6V60H-40V6L-70 0Z" fill="'+c+'" stroke="#555" stroke-width="4" stroke-linejoin="round"/>');
const paper=(x,y,w,h)=>bx(x,y,w,h,'#fff','#c9a27a',4)+ln('M'+(x+14)+' '+(y+24)+'h'+(w-28)+'M'+(x+14)+' '+(y+44)+'h'+(w-28)+'M'+(x+14)+' '+(y+64)+'h'+(w*.5),'#bbb',3);
/* N2 Part 6 (被株技復姿閣移衆個評) — 2026-12-13 */
Object.assign(S,{
被:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+tg(200,150,1.6,0,'<path d="M-60 -40Q0 -70 60 -40L70 60H-70Z" fill="#c9a27a" stroke="#8a5a2c" stroke-width="4"/><circle cx="-14" cy="0" r="7" fill="#333"/><circle cx="14" cy="0" r="7" fill="#333"/>')+drop(300,90,.8)+bd(60,200,'衤','#2f78b8')+bd(340,200,'皮','#8a5a2c')),
株:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+el(200,230,70,22,'#c9302c','#8a5a2c',5)+pa('M130 230V260H270V230','#a8723e','#7a4f28')+ln('M190 230l10 -6M210 230l-8 -10','#8a5a2c',3)+F(310,262,.42,'wow','reachL')+chart(40,60,1)+bd(200,180,'朱','#c9302c')+bd(360,120,'木','#8a5a2c')),
技:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.6,'joy','up')+[[130,110,-30],[200,80,0],[270,110,30]].map(p=>tg(p[0],p[1],1,p[2],'<rect x="-4" y="-30" width="8" height="60" rx="4" fill="#a8723e" stroke="#7a4f28" stroke-width="2"/>')).join('')+star(330,60,14)+bd(60,160,'扌','#2c8a45')+bd(340,180,'支','#8a5a2c')),
復:()=>svg(sky('#eef3f8','#fbfdff')+road(240)+arrow(320,180,100,180,'#2f78b8')+F(120,262,.5,'joy','waveR')+house(70,230,.4)+heart(170,110,1)+txt(260,140,'돌아왔다!',16,'#2f78b8')+bd(330,80,'彳','#555')+bd(360,220,'复','#2f78b8')),
姿:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+bx(230,80,100,170,'#bfe4ff','#8a5a2c',6)+F(150,262,.6,'joy','reachR',{col:CP,bow:true})+F(280,240,.4,'joy','reachL',{col:CP,bow:true,o:.6})+spark(320,70,10)+bd(60,100,'次','#d64f80')+bd(60,220,'女','#d64f80')),
閣:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M100 110L200 50L300 110Z','#c9302c','#7a1a1a')+bx(120,110,160,146,'#fff4e0','#8a5a2c',4)+[150,200,250].map(x=>bx(x-16,140,32,40,'#bfe4ff','#8a5a2c',3)).join('')+bx(178,200,44,56,'#8a5a2c','none',0)+F(340,262,.36,'joy','up')+bd(60,80,'門','#8a5a2c')+bd(60,200,'各','#2f78b8')),
移:()=>svg(sky('#fff6dd','#fffaf2')+road(240)+[100,140].map(x=>grain(x,240,1)).join('')+arrow(170,200,260,200,'#e0604a')+F(310,262,.5,'base','up',{over:'<g transform="translate(60,-10)">'+[0,20,40].map(d=>'<path d="M'+d+' 40V0" stroke="#d4a537" stroke-width="5"/><ellipse cx="'+d+'" cy="0" rx="7" ry="12" fill="#ffd34d"/>').join('')+'</g>'})+bd(60,120,'禾','#b8862a')+bd(200,80,'多','#e0604a')),
衆:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[60,100,140,180,220,260,300,340].map((x,i)=>F(x,262-(i%2)*20,.24,'joy','up',{col:[0,CB,CP,CY,CG,CO,CV,CR][i]||undefined})).join('')+heart(200,80,1.2)+bd(60,80,'血','#d9302c')+bd(340,80,'乑','#7a4fc0')),
個:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+stone(200,256,1.4)+F(200,200,.44,'base','down')+txt(200,70,'나 하나',20,'#555')+bd(60,180,'亻','#2c8a45')+bd(340,180,'固','#8a6a3a')),
評:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+ln('M200 80V200M120 110H280','#8a5a2c',6)+bowl(120,150,.7)+bowl(280,150,.7)+F(200,262,.5,'base','down',{over:GLS})+[1,2,3].map(i=>star(250+i*26,240,11)).join('')+bd(60,80,'言','#2f78b8')+bd(340,80,'平','#2c8a45'))
});
/* N2 Part 7 (脳含蔵製況針専推接討) — 2026-12-13 */
Object.assign(S,{
脳:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'wow','down')+tg(200,80,1.2,0,'<path d="M-40 10Q-50 -30 -10 -34Q0 -50 20 -34Q50 -30 44 10Z" fill="#ffb3c6" stroke="#d64f80" stroke-width="4"/><path d="M-30 -10q10 -10 20 0t20 0t20 0" stroke="#d64f80" stroke-width="3" fill="none"/>')+bd(60,200,'月','#d64f80')+bd(330,60,'⺍','#d64f80')+bd(340,180,'凶','#d64f80')),
含:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.7,'base','down',{over:'<ellipse cx="80" cy="96" rx="22" ry="12" fill="#ff8fb0"/>'})+tg(140,170,1,0,'<circle r="16" fill="#e5383b"/>')+clock(320,80,26)+bd(60,80,'今','#2f78b8')+bd(60,200,'口','#d9302c')),
蔵:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pa('M80 256V150Q200 80 320 150V256Z','#7ac06a','#3e8a3a')+[110,160,240,290].map(x=>ln('M'+x+' 150l-6 -20M'+x+' 150l6 -20','#3e8a3a',4)).join('')+F(200,262,.5,'base','down',{over:HELM})+tg(280,200,1,0,'<rect x="-4" y="-70" width="8" height="140" fill="#8a5a2c"/><path d="M-12 -70L0 -94L12 -70Z" fill="#999"/>')+bd(60,80,'艹','#3e8a3a')+bd(200,60,'臣','#2f78b8')+bd(340,80,'戈','#8a5a2c')),
製:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(60,190,200,30,'#e8b878','#a8723e',4)+tg(160,170,1,0,'<path d="M-60 -10L60 -10L50 20H-50Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/><path d="M-30 -20L30 0M-30 0L30 -20" stroke="#777" stroke-width="5"/>')+F(320,262,.5,'joy','reachL',{over:BAND})+SH(160,90,.5,'#7cc8ff')+bd(60,80,'制','#777')+bd(340,80,'衣','#2f78b8')),
況:()=>svg(sky('#bfe4ff','#e8f6ff',160)+water(210,'#7cc8ff')+gr(210)+F(240,214,.56,'base','reachL',{over:GLS})+F(320,214,.3,'wow','down',{col:CB})+tg(140,200,1,0,'<circle r="10" fill="#fff"/>')+ripple(140,214)+bd(60,100,'氵','#2f78b8')+bd(240,60,'兄','#2c8a45')),
針:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(200,150,1,-30,'<rect x="-120" y="-5" width="240" height="10" rx="5" fill="#bbb" stroke="#777" stroke-width="3"/><ellipse cx="-100" rx="10" ry="4" fill="#fff" stroke="#777" stroke-width="2"/><path d="M120 -5L140 0L120 5Z" fill="#777"/>')+ln('M90 200Q60 240 100 250','#e5383b',3)+F(330,262,.4,'wow','up')+bd(60,80,'金','#b8862a')+bd(340,140,'十','#555')),
専:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+spool(160,170,1.6)+F(290,262,.56,'base','reachL',{over:GLS})+txt(160,80,'이것만!',20,'#7a4fc0')+bd(60,180,'亩','#7a4fc0')+bd(360,150,'寸','#2c8a45')),
推:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(180,262,.6,'joy','up')+bird(220,80,1.2,'#7cc8ff')+arrow(260,140,320,70,'#2f78b8')+bd(60,180,'扌','#2c8a45')+bd(340,180,'隹','#2f78b8')),
接:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(140,262,.56,'joy','reachR')+F(260,262,.56,'joy','reachL',{col:CP,bow:true})+heart(200,100,1)+spark(200,170,10)+bd(60,100,'扌','#2c8a45')+bd(340,100,'妾','#d64f80')),
討:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(130,262,.5,'base','reachR',{over:GLS})+F(280,262,.5,'wow','reachL',{col:CB})+bubble(130,130,'따져 보자!',14)+bolt(210,120,.8)+bd(60,60,'言','#2f78b8')+bd(340,80,'寸','#2c8a45'))
});
/* N2 Part 8 (授効湾旧憲激系批券盟) — 2026-12-13 */
Object.assign(S,{
授:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(120,262,.56,'joy','reachR',{over:OHAT})+book(200,170,1)+F(290,262,.4,'joy','reachL',{col:CY})+arrow(160,130,250,130,'#b8862a')+bd(60,80,'扌','#2c8a45')+bd(340,80,'受','#d64f80')),
効:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(150,262,.5,'joy','up',{over:BAND})+F(250,262,.5,'joy','up',{col:CB,over:BAND})+[1,2,3].map(i=>spark(120+i*40,80,12)).join('')+bd(60,180,'交','#2f78b8')+bd(340,180,'力','#e0604a')),
湾:()=>svg(sky('#bfe4ff','#e8f6ff',120)+pa('M0 300V150Q100 140 140 200Q200 260 260 200Q300 140 400 150V300Z','#9ad07a','#5a9a4a')+pa('M140 200Q200 260 260 200Q240 150 200 150Q160 150 140 200Z','#7cc8ff')+boat(200,200,.6)+F(330,180,.3,'joy','waveL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'弯','#5a9a4a')),
旧:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+ln('M160 256V100','#8a5a2c',8)+pa('M160 256L320 256','#999',10)+sun(260,80,30)+F(90,262,.4,'base','down',{over:GLS,col:CO})+bd(160,60,'丨','#8a5a2c')+bd(340,170,'日','#e0604a')),
憲:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+ROOF()+bx(140,120,120,120,'#fff','#8a5a2c',5)+txt(200,170,'법',30,'#2a4a7a',700)+heart(200,210,.7)+[110,290].map((x,i)=>F(x,262,.3,'base','down',{col:i?CB:undefined})).join('')+bd(60,60,'宀','#a03a2a')+bd(340,60,'罒','#2a4a7a')+bd(340,170,'心','#e0604a')),
激:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M60 40L140 40L200 256L80 256Z','#7cc8ff')+[0,1,2].map(i=>ci(120+i*30,230-i*10,14,'#fff')).join('')+F(300,262,.56,'wow','up')+drop(230,140,.8)+bd(330,80,'氵','#2f78b8')+bd(200,80,'白','#999')+bd(360,170,'放','#e0604a')),
系:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[80,160,240,320].map((x,i)=>ci(x,140,22,['#ff8fb0','#7cc8ff','#ffd34d','#7ac06a'][i],'#555',3)).join('')+ln('M40 140H360','#b48ad8',4)+F(370,262,.3,'joy','reachL')+F(40,262,.3,'joy','reachR',{col:CV})+bd(200,60,'丿','#7a4fc0')+bd(200,220,'糸','#7a4fc0')),
批:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+paper(80,90,130,130)+tg(230,140,1,0,'<path d="M0 0L-30 -20" stroke="#e5383b" stroke-width="5"/>')+F(300,262,.5,'base','reachL',{over:GLS})+[0,1].map(i=>ln('M100 '+(150+i*30)+'l20 10l20 -20','#e5383b',4)).join('')+bd(60,60,'扌','#2c8a45')+bd(340,80,'比','#2f78b8')),
券:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(180,150,1.4,0,'<rect x="-70" y="-30" width="140" height="60" rx="8" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><path d="M20 -30V30" stroke="#b8862a" stroke-width="3" stroke-dasharray="5 5"/>')+knife(300,120,1,-30)+F(320,262,.4,'joy','reachL')+bd(60,80,'龹','#b8862a')+bd(60,240,'刀','#777')),
盟:()=>svg(sky('#e3f4ff','#fbfdff')+sun(200,60,26)+gr(256)+bowl(200,210,1)+F(110,262,.5,'base','reachR')+F(290,262,.5,'base','reachL',{col:CB})+heart(200,150,.8)+bd(60,90,'明','#e0604a')+bd(340,90,'皿','#2f78b8'))
});
/* N2 Part 9 (編捜超並療従修採織拡) — 2026-12-13 */
Object.assign(S,{
編:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[0,1,2,3,4].map(i=>bx(100+i*30,100,22,120,'#c8e6a0','#5a9a4a',3)).join('')+ln('M90 130H260M90 190H260','#e5383b',4)+F(320,262,.5,'joy','reachL')+bd(60,80,'糸','#e5383b')+bd(180,60,'扁','#5a9a4a')),
捜:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+F(160,262,.56,'base','reachR',{col:CO,over:GLS})+pa('M200 180L360 140L360 240Z','#ffe9a0',null,.5)+lamp(210,190,.4)+coin(330,200,12)+bd(60,80,'扌','#7ac06a')+bd(200,80,'叟','#ffd34d')),
超:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(170,200,60,56,'#e8b878','#a8723e',4)+pa('M80 230Q200 40 320 230','none','#2f78b8')+F(200,140,.44,'joy','up')+F(330,262,.3,'joy','waveL',{col:CB})+bubble(330,170,'이리 와!',12)+bd(60,100,'走','#2c8a45')+bd(60,200,'召','#2f78b8')),
並:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[100,170,240,310].map((x,i)=>F(x,262,.36,'base','down',{col:[0,CB,CP,CY][i]||undefined})).join('')+ln('M60 140H350','#2f78b8',3)+bd(200,60,'立','#2f78b8')),
療:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bed(150,220,1)+F(150,200,.36,'zz','down',{col:CB})+F(300,262,.5,'joy','reachL',{over:STETH})+flame(230,110,.4)+heart(230,160,.6)+bd(60,80,'疒','#999')+bd(330,80,'尞','#e0604a')),
従:()=>svg(sky('#eef7ee','#fbfdfb')+path2(230)+F(280,236,.44,'joy','reachR',{hat:true})+F(190,236,.34,'joy','reachR',{col:CY})+F(110,236,.28,'joy','reachR',{col:CB})+bd(60,80,'彳','#555')+bd(340,80,'从','#2c8a45')),
修:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,140,160,90,'#e8b878','#a8723e',4)+ln('M100 170q20 -10 40 0t40 0t40 0','#8a5a2c',3)+ln('M100 200q20 -10 40 0t40 0t40 0','#8a5a2c',3)+F(310,262,.5,'base','reachL')+tg(260,140,1,-30,'<rect x="-5" y="-40" width="10" height="80" fill="#a8723e"/>')+bd(60,80,'亻','#2c8a45')+bd(160,80,'攵','#e0604a')+bd(340,80,'彡','#8a5a2c')),
採:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(150,256,1.1)+[[120,120],[170,110],[150,150]].map(p=>ci(p[0],p[1],10,'#e5383b')).join('')+F(290,262,.5,'joy','up')+tg(290,140,1,0,'<circle r="10" fill="#e5383b"/>')+bd(60,200,'扌','#2c8a45')+bd(340,80,'采','#e5383b')),
織:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+bx(80,90,180,150,'#fff8e8','#8a5a2c',6)+[0,1,2,3,4,5].map(i=>ln('M'+(100+i*28)+' 90V240','#7cc8ff',4)).join('')+[0,1,2,3].map(i=>ln('M80 '+(120+i*30)+'H260','#ff8fb0',4)).join('')+F(320,262,.46,'joy','reachL')+bd(330,80,'糸','#7a4fc0')+bd(170,60,'戠','#8a5a2c')),
拡:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.6,'joy','wide')+arrow(130,170,40,170,'#2f78b8')+arrow(270,170,360,170,'#2f78b8')+bx(120,60,160,40,'#bfe4ff','#2f78b8',3)+bd(60,90,'扌','#2c8a45')+bd(340,90,'広','#2f78b8'))
});
/* N2 Part 10 (故介弁就販異将厳幅遺) — 2026-12-13 */
Object.assign(S,{
故:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+book(150,170,1.2)+F(300,262,.5,'base','reachL',{over:GLS,col:CO})+bubble(300,130,'그래서였구나',13)+bd(60,80,'古','#8a5a2c')+bd(340,200,'攵','#e0604a')),
介:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(100,262,.44,'base','reachR')+F(300,262,.44,'base','reachL',{col:CP,bow:true})+F(200,262,.5,'joy','wide',{col:CY})+bubble(200,120,'인사해~',14)+bd(200,60,'人','#2c8a45')),
弁:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+podium(200,256)+F(200,200,.4,'base','up',{over:OHAT})+bubble(300,90,'제 말은요!',14)+bd(60,80,'厶','#7a4fc0')+bd(60,200,'廾','#2c8a45')),
就:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[260,300,340].map((x,i)=>bx(x-18,150-i*20,36,106+i*20,'#d0d8e8','#8aa0b8',3)).join('')+road(250)+F(130,262,.5,'joy','reachR',{hat:true})+arrow(170,200,230,200,'#2f78b8')+bd(60,80,'京','#2f78b8')+bd(200,80,'尤','#e0604a')),
販:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(60,160,180,70,'#c98b4f','#8a5a2c',4)+[100,150,200].map(x=>ci(x,150,14,'#e5383b')).join('')+F(150,140,.3,'joy','waveR',{col:CY})+coin(300,140,14)+arrow(280,170,230,170,'#b8862a')+F(320,262,.4,'joy','reachL',{col:CB})+bd(60,80,'貝','#b8862a')+bd(340,80,'反','#2f78b8')),
異:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(150,262,.5,'joy','up',{over:'<rect x="60" y="40" width="80" height="70" fill="#9ad07a" stroke="#3e8a3a" stroke-width="5"/><path d="M100 40V110M60 75H140" stroke="#3e8a3a" stroke-width="5"/>'})+F(270,262,.5,'wow','down',{col:CB})+note(330,90,24,'#7a4fc0','♪')+bd(60,80,'田','#3e8a3a')+bd(60,200,'共','#2c8a45')),
将:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(330,60,26)+gr(256,'#2a3a6a')+F(180,262,.62,'base','up',{over:HELM})+flag(250,120,1,'#e5383b')+[290,340].map((x,i)=>F(x,262,.26,'joy','down',{col:i?CB:CY})).join('')+bd(60,80,'丬','#c9a27a')+bd(60,180,'夕','#ffd34d')+bd(230,40,'寸','#7ac06a')),
厳:()=>svg(sky('#ececf4','#fbfbff')+mt(260,260,240,200,'#b8b8c8')+gr(256)+F(100,262,.5,'sad','down')+txt(260,120,'출입 금지',18,'#e5383b',700)+bd(60,80,'⺍','#999')+bd(160,60,'厂','#777')+bd(360,200,'敢','#e5383b')),
幅:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(60,110,260,90,'#ffd0e0','#d64f80',4)+ln('M60 220H320','#d64f80',3)+ln('M60 210V230M320 210V230','#d64f80',3)+F(360,262,.3,'wow','up')+bd(40,70,'巾','#d64f80')+bd(190,70,'畐','#d64f80')),
遺:()=>svg(sky('#f5e6c8','#fbf3e2')+road(240)+tg(160,220,1,0,'<rect x="-30" y="-24" width="60" height="44" rx="6" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><circle cy="-2" r="8" fill="#e5383b"/>')+F(300,262,.44,'sad','waveR',{col:CO})+arrow(250,170,340,170,'#999')+bd(60,80,'辶','#555')+bd(160,140,'貴','#b8862a'))
});
/* N2 Part 11 (般貿講装諸素劇河模益) — 2026-12-13 */
Object.assign(S,{
般:()=>svg(sky('#bfe4ff','#e8f6ff',160)+water(200,'#7cc8ff')+boat(200,200,1)+F(200,186,.34,'joy','up')+ln('M240 160L300 230','#8a5a2c',5)+bd(60,80,'舟','#8a5a2c')+bd(340,80,'殳','#8a5a2c')),
貿:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+beast(110,240,.5,'dog')+F(140,262,.4,'joy','reachR')+sack(200,210,.6)+coin(240,170,14)+F(300,262,.4,'joy','reachL',{col:CB})+arrow(170,150,250,150,'#b8862a')+arrow(250,190,170,190,'#2f78b8')+bd(60,80,'卯','#a03a2a')+bd(340,80,'貝','#b8862a')),
講:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(40,60,200,110,'#2a5a3a','#8a5a2c',6)+ln('M60 90h80M60 120h120M60 150h60','#fff',4)+F(300,262,.5,'base','reachL',{over:GLS})+[90,150].map(x=>F(x,262,.26,'joy','up',{col:CY})).join('')+bd(330,80,'言','#2f78b8')+bd(220,220,'冓','#8a5a2c')),
装:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','wide',{bow:true,over:'<path d="M60 150H140" stroke="#ffd34d" stroke-width="10"/>'})+SH(80,100,.5,'#7cc8ff')+spark(330,80,12)+bd(60,200,'壮','#2c8a45')+bd(340,200,'衣','#2f78b8')),
諸:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[80,150,220,290].map((x,i)=>F(x,262,.3,'joy','up',{col:[0,CB,CP,CY][i]||undefined})+bubble(x,170,'!',12)).join('')+bd(360,80,'言','#2f78b8')+bd(360,200,'者','#2c8a45')),
素:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[120,160,200].map(x=>sprout(x,256,1.4)).join('')+yarn(290,190,'#fff8e8')+F(330,262,.36,'joy','reachL')+bd(60,80,'龶','#3e8a3a')+bd(290,100,'糸','#999')),
劇:()=>svg(sky('#2a1e3a','#4a3a5a')+pa('M0 40H400V70Q200 90 0 70Z','#c9302c')+gr(256,'#8a5a2c')+beast(140,240,.6,'pig')+F(250,262,.5,'wow','reachL',{over:'<path d="M60 40L80 10L100 40L120 10L140 40Z" fill="#ffd34d"/>'})+knife(200,160,.8,-30)+bd(60,140,'豦','#ffd34d')+bd(340,140,'刂','#bbb')),
河:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V140H400V300Z','#9ad07a')+pa('M0 300Q120 220 180 170Q260 130 400 140V200Q280 190 220 230Q160 270 140 300Z','#7cc8ff')+boat(260,180,.5)+F(70,200,.36,'joy','waveR')+bd(60,80,'氵','#2f78b8')+bd(340,80,'可','#3e8a3a')),
模:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(110,262,.5,'base','down')+tg(260,200,1,0,'<path d="M-40 56C-40 10 -40 -20 0 -40C40 -20 40 10 40 56Z" fill="#e8b878" stroke="#a8723e" stroke-width="4"/>')+txt(260,180,'?',30,'#a8723e',700)+arrow(160,200,210,200,'#8a5a2c')+bd(60,80,'木','#8a5a2c')+bd(340,80,'莫','#3e8a3a')),
益:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bowl(200,220,1.4)+[170,200,230].map(x=>drop(x,150,.6)).join('')+pa('M150 200Q200 180 250 200','#7cc8ff')+F(330,262,.4,'joy','up')+txt(200,80,'+ 더!',22,'#3e8a3a')+bd(60,120,'八','#2c8a45')+bd(60,220,'皿','#2f78b8'))
});
/* N2 Part 12 (禁逆換久暴占宣盛均圧) — 2026-12-13 */
Object.assign(S,{
禁:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[70,330].map(x=>tree(x,256,.9)).join('')+altar(200,256)+tg(200,110,1,0,'<circle r="30" fill="#fff" stroke="#e5383b" stroke-width="7"/><path d="M-20 20L20 -20" stroke="#e5383b" stroke-width="7"/>')+F(300,262,.36,'wow','down')+bd(60,60,'林','#3e8a3a')+bd(340,60,'示','#a03a2a')),
逆:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+[100,170].map((x,i)=>F(x,262,.3,'base','reachR',{col:i?CB:CY})).join('')+arrow(60,180,220,180,'#2f78b8')+F(300,262,.42,'wow','reachL',{flip:true})+arrow(360,140,260,140,'#e5383b')+bd(60,80,'辶','#555')+bd(330,80,'屰','#e5383b')),
換:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.56,'joy','wide')+stone(100,180,.6)+star(300,170,20)+spark(320,140,10)+arrow(140,120,260,120,'#b8862a')+arrow(260,140,140,140,'#2f78b8')+bd(60,80,'扌','#2c8a45')+bd(340,80,'奐','#b8862a')),
久:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+F(200,262,.6,'zz','down',{col:CO})+zz(280,100,1)+clock(80,90,30)+txt(200,60,'오래오래~',18,'#8a6a3a')+bd(340,200,'久','#8a6a3a')),
暴:()=>svg(sky('#5a6a8a','#8a9ab8')+sun(80,70,26)+gr(256)+rain(200,200)+pa('M200 256Q240 180 330 200Q300 230 330 256Z','#7cc8ff')+cloud(260,70,.9,'#666')+F(140,262,.5,'wow','up')+bd(40,160,'日','#e0604a')+bd(360,120,'共','#2c8a45')+bd(360,230,'氺','#2f78b8')),
占:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+bx(130,190,140,66,'#7a4fc0','#4a2a8a',4)+ci(200,170,34,'#bfe4ff','#7a9ab8',4)+spark(200,170,10)+F(320,262,.5,'base','reachL',{col:CV})+bubble(320,140,'음… 보인다',13)+bd(60,80,'卜','#ffd34d')+bd(60,200,'口','#ff8fb0')),
宣:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+house(110,256,.8)+F(260,262,.56,'joy','up')+tg(330,130,1,0,'<path d="M-20 -10L10 -24V24L-20 10Z" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>')+arrow(350,110,390,80,'#e0604a')+bd(60,80,'宀','#a03a2a')+bd(200,80,'亘','#2f78b8')),
盛:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bowl(180,220,1.4)+pa('M110 200Q180 80 250 200Z','#fff','#ddd')+[150,180,210].map(x=>ci(x,140,8,'#e5383b')).join('')+F(320,262,.5,'joy','up')+bd(60,80,'成','#b8862a')+bd(60,220,'皿','#2f78b8')),
均:()=>svg(sky('#eef7ee','#fbfdfb')+gr(220,'#c9a27a')+ln('M60 220H340','#8a6a3a',3)+tg(160,190,1,0,'<rect x="-60" y="0" width="120" height="14" fill="#a8723e"/><rect x="-4" y="-50" width="8" height="54" fill="#a8723e"/>')+F(300,226,.44,'joy','reachL',{over:HELM})+bd(60,80,'土','#8a6a3a')+bd(340,80,'勻','#2c8a45')),
圧:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+pa('M40 40H360L300 140H40Z','#b8b8c8','#777')+stone(200,180,1.2)+arrow(200,100,200,150,'#e5383b')+F(320,262,.42,'wow','up')+bd(60,200,'厂','#777')+bd(200,240,'土','#8a6a3a'))
});
/* N2 Part 13 (皇臨署伸興爆源創障筋) — 2026-12-13 */
Object.assign(S,{
皇:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'base','down',{over:CROWN})+[80,320].map(x=>spark(x,90,14)).join('')+bd(60,200,'白','#999')+bd(340,200,'王','#b8862a')),
臨:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(60,190,200,30,'#e8b878','#a8723e',4)+[100,160,220].map((x,i)=>ci(x,176,14,['#e5383b','#ffd34d','#7cc8ff'][i])).join('')+F(310,262,.56,'wow','reachL',{over:GLS})+eye(160,90,1)+bd(60,80,'臣','#2f78b8')+bd(340,80,'品','#e0604a')),
署:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(80,90,240,166,'#fff4e0','#8a5a2c',4)+[0,1].map(r=>[0,1,2].map(c=>bx(100+c*76,110+r*70,60,54,'#bfe4ff','#8a5a2c',3)+F(130+c*76,160+r*70,.18,'base','down',{col:[0,CB,CP][c]||undefined})).join('')).join('')+bd(40,60,'罒','#2a4a7a')+bd(360,60,'者','#2c8a45')),
伸:()=>svg(sky('#eef7ee','#fbfdfb')+sun(330,60,26)+gr(256)+F(200,262,.66,'joy','up')+arrow(140,120,100,70,'#2f78b8')+arrow(260,120,300,70,'#2f78b8')+bd(60,200,'亻','#2c8a45')+bd(340,200,'申','#2f78b8')),
興:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(130,100,140,40,'#ffd34d','#b8862a',4)+[120,170,230,280].map((x,i)=>F(x,262,.32,'joy','up',{col:[0,CB,CP,CY][i]||undefined})).join('')+[1,2].map(i=>note(100+i*120,70,22,'#e0604a','♪')).join('')+bd(40,80,'臼','#8a5a2c')+bd(360,80,'同','#2f78b8')+bd(40,200,'八','#2c8a45')),
爆:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+[0,45,90,135,180,225,270,315].map(a=>tg(200,130,1,a,'<path d="M0 -20L6 -70L-6 -70Z" fill="#ffd34d"/>')).join('')+ci(200,130,30,'#ff8a3a')+F(320,262,.4,'wow','up')+bd(60,200,'火','#e0604a')+bd(340,80,'暴','#ffd34d')),
源:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,300,180,'#9ad07a')+pa('M200 110Q210 180 180 256H220Q240 180 200 110Z','#7cc8ff')+ci(200,110,14,'#7cc8ff')+F(320,262,.4,'joy','reachL')+bd(60,100,'氵','#2f78b8')+bd(340,100,'原','#3e8a3a')),
創:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,140,140,116,'#e8b878','#a8723e',4)+pa('M70 140L150 90L230 140Z','#c98b4f','#8a5a2c')+F(300,262,.5,'joy','reachL',{over:HELM})+tg(260,150,1,0,'<path d="M-6 -30L6 -30L4 20H-4Z" fill="#bbb"/><rect x="-8" y="20" width="16" height="20" fill="#8a5a2c"/>')+txt(150,60,'처음 만들기!',15,'#a8723e')+bd(40,200,'倉','#8a5a2c')+bd(360,80,'刂','#777')),
障:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+wall(160,110,80,146)+F(90,262,.5,'sad','reachR')+paper(270,130,90,90)+bd(60,80,'阝','#8a6a3a')+bd(315,80,'章','#2f78b8')),
筋:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,90].map(x=>bamboo(x,256,1)).join('')+F(230,262,.66,'joy','up',{over:BAND})+[[150,140],[310,140]].map(p=>spark(p[0],p[1],10)).join('')+bd(60,60,'竹','#3e8a3a')+bd(340,80,'月','#d64f80')+bd(340,200,'力','#e0604a'))
});
/* N2 Part 14 (延則乱普測豊善厚齢略) — 2026-12-13 */
Object.assign(S,{
延:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+ln('M40 200H380','#2f78b8',4)+arrow(300,200,390,200,'#2f78b8')+F(110,262,.44,'joy','reachR',{hat:true})+txt(240,150,'길~게',20,'#2f78b8')+bd(60,80,'廴','#555')+bd(340,80,'正','#2a4a7a')),
則:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[150,250].map(x=>coin(x,180,22)).join('')+ln('M200 120V240','#e5383b',4)+knife(200,110,1,90)+F(330,262,.4,'base','reachL',{over:GLS})+bd(60,80,'貝','#b8862a')+bd(60,200,'刂','#777')),
乱:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.6,'wow','wide',{over:'<path d="M90 110q10 30 20 0" fill="#ff8fb0"/>'})+[[100,90],[300,80],[320,170]].map(p=>txt(p[0],p[1],'@#?',18,'#7a4fc0',700)).join('')+bd(60,200,'舌','#d64f80')+bd(340,240,'乚','#7a4fc0')),
普:()=>svg(sky('#fff6dd','#fffaf2')+sun(200,70,40)+gr(256)+[80,140,200,260,320].map((x,i)=>F(x,262,.28,'joy','up',{col:[0,CB,CP,CY,CG][i]||undefined})).join('')+[100,300].map(x=>ln('M200 110L'+x+' 200','#ffd34d',3)).join('')+bd(60,80,'並','#2f78b8')+bd(340,80,'日','#e0604a')),
測:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(160,'#7cc8ff')+ln('M180 100V280','#e5383b',4)+[0,1,2,3,4,5].map(i=>ln('M180 '+(170+i*20)+'h14','#e5383b',3)).join('')+boat(120,160,.5)+F(300,164,.4,'base','reachL',{over:GLS})+bd(60,80,'氵','#2f78b8')+bd(340,80,'則','#e5383b')),
豊:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tg(200,220,1.2,0,'<path d="M-40 0H40L20 30H-20Z M-6 30V60H6V30Z M-30 60H30" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/>')+pa('M140 220Q200 100 260 220Z','#ffd34d','#b8862a')+[170,200,230].map(x=>grain(x,140,.6)).join('')+F(330,262,.4,'joy','up')+bd(60,80,'曲','#b8862a')+bd(60,220,'豆','#8a5a2c')),
善:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(130,240,.8,'sheep')+F(270,262,.56,'joy','reachL')+heart(200,100,1)+bubble(270,140,'고마워~',14)+bd(60,80,'羊','#999')+bd(340,80,'口','#d9302c')),
厚:()=>svg(sky('#fff6dd','#fffaf2')+pa('M0 60H220L160 256H0Z','#c9a27a','#8a6a3a')+sun(320,70,30)+gr(256)+F(260,262,.5,'joy','down',{over:'<path d="M50 140h100v30h-100z" fill="#ff8fb0"/>'})+F(270,200,.24,'zz','down',{col:CY})+bd(60,120,'厂','#8a6a3a')+bd(340,160,'子','#2c8a45')),
齢:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(150,262,.6,'joy','down',{col:CO,over:GLS})+tg(150,170,1,0,'<rect x="-20" y="-6" width="40" height="14" fill="#fff" stroke="#999"/>')+txt(290,110,'나이 몇?',18,'#d64f80')+[1,2,3].map(i=>ci(250+i*20,170,6,'#ffd34d')).join('')+bd(60,80,'歯','#999')+bd(340,200,'令','#d64f80')),
略:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+field(60,130,200,110)+ln('M160 130V240M60 185H260','#8a5a2c',3)+ln('M70 140L250 230','#e5383b',3)+F(320,262,.44,'zz','reachL')+bd(40,90,'田','#3e8a3a')+bd(360,90,'各','#2f78b8'))
});
/* N2 Part 15 (承了庁城層版絡損募裏) — 2026-12-13 */
Object.assign(S,{
承:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[120,200,280].map((x,i)=>F(x,262,.4,'joy','up',{col:[0,CB,CP][i]||undefined})).join('')+bx(110,90,180,30,'#ffd34d','#b8862a',4)+F(200,90,.3,'joy','up',{col:CY})+bd(40,80,'了','#2c8a45')+bd(360,80,'手','#2f78b8')+bd(360,200,'水','#2f78b8')),
了:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'joy','down',{arms:[[110,140,20],[90,140,-20]]})+flag(320,120,1,'#3e8a3a')+txt(200,70,'끝!',26,'#3e8a3a',700)+bd(60,180,'了','#3e8a3a')),
庁:()=>svg(sky('#eef3f8','#fbfdff')+pa('M60 80H340V100H80V256H60Z','#c98b4f','#8a5a2c')+gr(256)+bx(130,140,180,116,'#fff4e0','#8a5a2c',3)+[170,230,290].map((x,i)=>F(x,250,.24,'base','down',{over:HELM,col:[0,CB,CY][i]||undefined})).join('')+bd(60,60,'广','#8a5a2c')+bd(360,60,'丁','#2c8a45')),
城:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(80,120,240,136,'#d0c0a0','#8a6a3a',4)+[80,140,200,260].map(x=>bx(x,100,30,24,'#d0c0a0','#8a6a3a',3)).join('')+bx(180,200,40,56,'#8a5a2c','none',0)+flag(200,100,1,'#e5383b')+F(350,262,.3,'joy','up')+bd(40,60,'土','#8a6a3a')+bd(360,60,'成','#e5383b')),
層:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1,2,3].map(i=>bx(120,200-i*40,160,40,['#ffb3c6','#ffd34d','#bfe4ff','#c8e6a0'][i],'#555',3)).join('')+pa('M110 80L200 40L290 80Z','#c9302c')+F(330,262,.4,'wow','up')+bd(60,60,'尸','#a03a2a')+bd(60,200,'曽','#2f78b8')),
版:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,140,110,80,'#c98b4f','#8a5a2c',4)+txt(135,190,'カ',36,'#8a5a2c',700)+arrow(200,180,240,180,'#8a5a2c')+paper(250,120,100,110)+F(140,130,.3,'joy','up')+bd(60,80,'片','#8a5a2c')+bd(340,80,'反','#2f78b8')),
絡:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[[80,120],[200,80],[320,120],[140,200],[260,200]].map((p,i)=>ci(p[0],p[1],18,['#ff8fb0','#7cc8ff','#ffd34d','#7ac06a','#b48ad8'][i],'#555',3)).join('')+ln('M80 120L200 80L320 120L260 200L140 200Z M80 120L260 200M200 80L140 200','#b48ad8',3)+F(200,262,.3,'joy','up')+bd(40,240,'糸','#7a4fc0')+bd(360,240,'各','#2f78b8')),
損:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(160,262,.56,'sad','reachR')+[230,260,290].map((x,i)=>coin(x,180+i*24,12)).join('')+arrow(220,150,320,250,'#e5383b')+bd(60,80,'扌','#2c8a45')+bd(340,80,'員','#b8862a')),
募:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+sign(120,140,'모집!','#e0604a')+F(220,262,.5,'joy','waveR',{over:BAND})+[300,350].map((x,i)=>F(x,262,.26,'wow','reachL',{col:i?CB:CY})).join('')+bd(60,60,'莫','#3e8a3a')+bd(340,80,'力','#e0604a')),
裏:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+SH(200,150,1.6,'#b48ad8')+house(200,190,.4)+F(330,262,.4,'wow','reachL')+bd(60,80,'衣','#7a4fc0')+bd(200,60,'里','#3e8a3a'))
});
/* N2 Part 16 (密仏績築志混昇我幕染) — 2026-12-13 */
Object.assign(S,{
密:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,256,360,180,'#5a9a4a')+[100,140,260,300].map(x=>pine(x,250,.7)).join('')+house(200,250,.5)+F(340,262,.3,'zz','down')+bd(60,60,'宀','#a03a2a')+bd(200,60,'必','#2f78b8')+bd(340,60,'山','#3e8a3a')),
仏:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[90,140,260,310].map((x,i)=>tg(x,240,1,0,'<path d="M0 0Q-20 -20 0 -30Q20 -20 0 0" fill="#ffb3c6"/>')).join('')+F(200,262,.56,'zz','down',{col:CY})+txt(200,70,'마음이 고요~',16,'#b8862a')+bd(60,120,'亻','#2c8a45')+bd(340,120,'ム','#b8862a')),
績:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+spool(120,180,1.4)+ln('M140 160Q220 120 280 170','#ff8fb0',4)+F(290,262,.5,'base','reachL',{over:BAND})+chart(40,40,1)+bd(340,80,'糸','#7a4fc0')+bd(200,240,'責','#e5383b')),
築:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1,2].map(i=>bx(100,210-i*36,160,36,'#e8b878','#a8723e',3)).join('')+bamboo(80,256,1)+F(310,262,.5,'joy','reachL',{over:HELM})+bd(60,60,'竹','#3e8a3a')+bd(180,70,'巩','#555')+bd(360,120,'木','#8a5a2c')),
志:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'base','up',{over:OHAT})+heart(160,70,1.3)+star(310,80,20)+arrow(200,80,280,80,'#e0604a')+bd(60,200,'士','#2a4a7a')+bd(330,200,'心','#e0604a')),
混:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bowl(170,230,1.6)+pa('M90 200Q170 190 250 200','#7cc8ff')+[[140,200],[180,195],[210,205]].map(p=>bug(p[0],p[1],.6)).join('')+ln('M170 200q20 -30 0 -60','#555',3)+F(320,262,.42,'wow','reachL')+bd(60,80,'氵','#2f78b8')+bd(200,80,'昆','#5a4a3a')),
昇:()=>svg(sky('#ffd9a8','#fff1e0',150)+gr(256)+sun(200,120,40)+arrow(200,240,200,180,'#e0604a')+F(320,262,.44,'joy','up')+bd(60,80,'日','#e0604a')+bd(60,200,'升','#8a5a2c')),
我:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.7,'base','down',{over:HELM})+tg(300,160,1,0,'<rect x="-4" y="-90" width="8" height="180" fill="#8a5a2c"/><path d="M-12 -90L0 -116L12 -90Z" fill="#999"/>')+txt(100,90,'나야 나!',18,'#2a4a7a')+bd(60,200,'手','#2c8a45')+bd(340,60,'戈','#8a5a2c')),
幕:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#8a5a2c')+pa('M0 30H200Q150 150 120 256H0Z','#c9302c','#7a1a1a')+pa('M400 30H200Q250 150 280 256H400Z','#c9302c','#7a1a1a')+F(200,262,.4,'wow','up')+bd(60,80,'莫','#7ac06a')+bd(340,80,'巾','#ffd34d')),
染:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+pot(160,250,1.2,'#7a4fc0')+pa('M110 200Q160 190 210 200','#b48ad8')+tg(160,160,1,0,'<rect x="-30" y="-20" width="60" height="50" fill="#b48ad8" stroke="#7a4fc0" stroke-width="3"/>')+F(300,262,.5,'joy','reachL',{col:CV})+bd(60,80,'氵','#2f78b8')+bd(240,60,'九','#7a4fc0')+bd(360,120,'木','#8a5a2c'))
});
/* N2 Part 17 (傷永著誌刊像香秘布宇) — 2026-12-13 */
Object.assign(S,{
傷:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,70,34)+gr(256)+F(170,262,.6,'sad','down',{over:'<rect x="80" y="110" width="40" height="14" rx="5" fill="#fff" stroke="#e8b878" stroke-width="3"/>'})+drop(240,140,.6)+bd(60,80,'亻','#2c8a45')+bd(60,200,'𠂉','#777')+bd(330,200,'昜','#e0604a')),
永:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M200 40Q180 120 200 200Q140 230 60 256H120Q180 240 200 220Q220 240 280 256H340Q260 230 200 200Q220 120 200 40Z','#7cc8ff')+F(330,180,.3,'zz','down')+txt(100,90,'끝없이~',18,'#2f78b8')+bd(340,80,'永','#2f78b8')),
著:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,100,140,260,300,340].map(x=>sprout(x,256,1.4)).join('')+F(200,262,.5,'joy','up',{over:CROWN})+spark(200,100,14)+bd(60,80,'艹','#3e8a3a')+bd(340,80,'者','#2c8a45')),
誌:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+bx(90,80,130,170,'#ffd0e0','#d64f80',4)+txt(155,120,'MAG',18,'#d64f80',700)+heart(155,180,.8)+F(300,262,.5,'joy','reachL')+bd(330,80,'言','#2f78b8')+bd(330,170,'志','#e0604a')),
刊:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(90,110,150,110,'#e8b878','#a8723e',4)+txt(165,175,'新',36,'#8a5a2c',700)+knife(260,130,1,-30)+F(320,262,.4,'base','reachL')+bd(60,80,'干','#8a5a2c')+bd(340,80,'刂','#777')),
像:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+elephant(120,240,.8)+bx(230,80,110,130,'#fff','#c9a27a',4)+tg(285,150,.4,0,'<ellipse rx="60" ry="40" fill="#bbb"/>')+F(300,262,.36,'joy','reachL')+bd(60,80,'亻','#2c8a45')+bd(220,60,'象','#777')),
香:()=>svg(sky('#fff6dd','#fffaf2')+sun(330,60,28)+gr(256)+[100,140].map(x=>grain(x,256,1.2)).join('')+ln('M150 120q10 -20 0 -40M170 120q10 -20 0 -40','#e0a050',3)+F(260,262,.56,'joy','down')+heart(300,130,.6)+bd(60,80,'禾','#b8862a')+bd(340,200,'日','#e0604a')),
秘:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+[100,150].map(x=>grain(x,256,1.2)).join('')+tg(130,230,1,0,'<rect x="-14" y="-14" width="28" height="22" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>')+F(280,262,.5,'base','reachL',{col:CO,over:'<path d="M90 120V80" stroke="#555" stroke-width="5"/>'})+txt(280,120,'쉿!',18,'#ffd34d')+bd(60,60,'禾','#ffd34d')+bd(340,60,'必','#bfe4ff')),
布:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M40 70H360','#8a5a2c',4)+pa('M60 70H300V200Q180 220 60 200Z','#fff8e8','#c9a27a')+F(340,262,.4,'joy','reachL')+hand(70,100,1,0)+bd(60,240,'𠂇','#2c8a45')+bd(180,120,'巾','#8a5a2c')),
宇:()=>svg(sky('#0e1630','#2a3a6a')+[[60,60],[140,40],[260,70],[340,40],[300,140],[90,140]].map(p=>star(p[0],p[1],6,'#fff')).join('')+moon(330,90,20)+gr(256,'#2a3a6a')+ROOF()+F(200,262,.5,'wow','up')+bd(60,220,'宀','#bfe4ff')+bd(340,220,'于','#ffd34d'))
});
const env=(x,y,s)=>tg(x,y,s,0,'<rect x="-40" y="-26" width="80" height="52" rx="4" fill="#fff" stroke="#c9a27a" stroke-width="4"/><path d="M-40 -26L0 6L40 -26" fill="none" stroke="#c9a27a" stroke-width="4"/>');
const bone=(x,y,s,r)=>tg(x,y,s,r||0,'<rect x="-40" y="-7" width="80" height="14" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="-42" cy="-8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="-42" cy="8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="42" cy="-8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="42" cy="8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/>');
const gem=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-20 -10L-10 -22H10L20 -10L0 18Z" fill="'+(c||'#7cc8ff')+'" stroke="#2f78b8" stroke-width="3"/>');
/* N2 Part 18 (巨震触依汚縮枚属複郵) — 2026-12-13 */
Object.assign(S,{
巨:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(150,262,1,'joy','down')+F(330,262,.24,'wow','up',{col:CB})+txt(330,180,'크다!',16,'#2f78b8')+bd(330,60,'匚','#2f78b8')),
震:()=>svg(sky('#5a6a8a','#8a9ab8')+cloud(200,60,1,'#666')+bolt(200,110,1)+rain(80,140)+gr(256)+[0,1,2].map(i=>ln('M'+(60+i*20)+' 250l-8 -10M'+(330+i*12)+' 250l8 -10','#555',3)).join('')+F(200,262,.5,'wow','wide')+bd(60,80,'雨','#2f78b8')+bd(340,170,'辰','#ffd34d')),
触:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bug(250,180,2)+tg(250,150,1,0,'<path d="M-6 -10Q-16 -40 -26 -50M6 -10Q16 -40 26 -50" stroke="#5a4a3a" stroke-width="3" fill="none"/>')+F(120,262,.5,'wow','reachR')+spark(200,170,10)+bd(60,80,'角','#8a5a2c')+bd(340,80,'虫','#3e8a3a')),
依:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(150,262,.6,'joy','down',{col:CP})+F(240,262,.4,'zz','reachL',{col:CY})+SH(150,190,.6,'#7cc8ff')+heart(200,90,.9)+bd(60,80,'亻','#2c8a45')+bd(340,80,'衣','#2f78b8')),
汚:()=>svg(sky('#c8c0b0','#e8e0d0')+gr(256,'#8a7a5a')+pa('M60 230Q200 200 340 230L330 256H70Z','#6a5a3a')+[100,180,260].map(x=>ci(x,220,8,'#3a2a1a')).join('')+F(300,262,.44,'sad','down')+bd(60,80,'氵','#2f78b8')+bd(340,80,'亏','#5a4a3a')),
縮:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+SH(120,150,1.1,'#b48ad8')+arrow(200,150,240,150,'#7a4fc0')+SH(290,180,.5,'#b48ad8')+F(330,262,.3,'wow','up')+bd(60,240,'糸','#7a4fc0')+bd(200,60,'宿','#a03a2a')),
枚:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[0,1,2,3].map(i=>bx(80+i*16,200-i*22,140,18,'#e8b878','#a8723e',3)).join('')+F(310,262,.5,'joy','reachL')+txt(300,110,'한 장, 두 장',14,'#8a5a2c')+bd(60,60,'木','#8a5a2c')+bd(200,60,'攵','#e0604a')),
属:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[90,150,210].map((x,i)=>bug(x,230,1+i*.2)).join('')+F(310,262,.5,'joy','reachL',{over:BAND})+txt(160,150,'우리 팀',18,'#3e8a3a')+bd(60,80,'尸','#a03a2a')+bd(340,80,'禹','#3e8a3a')),
複:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1,2].map(i=>SH(120+i*30,140+i*20,.8,['#ff8fb0','#ffd34d','#7cc8ff'][i])).join('')+F(320,262,.5,'joy','reachL',{over:SCARF})+bd(60,80,'衤','#2f78b8')+bd(340,80,'复','#2f78b8')),
郵:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(110,200,1,0,'<rect x="-30" y="-50" width="60" height="70" rx="10" fill="#e5383b" stroke="#a01a1a" stroke-width="4"/><rect x="-18" y="-30" width="36" height="6" fill="#333"/><rect x="-4" y="20" width="8" height="36" fill="#555"/>')+env(220,140,.8)+F(310,262,.5,'joy','reachL',{hat:true})+bd(60,60,'垂','#3e8a3a')+bd(360,80,'阝','#8a6a3a'))
});
/* N2 Part 19 (恵骨射傾届巻揮燃駐賃) — 2026-12-13 */
Object.assign(S,{
恵:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.5,'joy','reachR')+F(280,262,.4,'joy','up',{col:CP})+tg(200,160,1,0,'<rect x="-22" y="-20" width="44" height="40" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/><path d="M0 -20V20M-22 0H22" stroke="#e5383b" stroke-width="4"/>')+heart(200,80,1.2)+bd(60,80,'叀','#d64f80')+bd(340,80,'心','#e0604a')),
骨:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bone(170,150,1.4,-20)+F(320,262,.5,'wow','reachL')+beast(90,250,.4,'dog')+bd(60,60,'冎','#999')+bd(340,80,'月','#d64f80')),
射:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bow2(120,170,1)+F(80,262,.4,'base','reachR')+arrow(140,170,280,170,'#8a5a2c')+target(320,170,40)+bd(200,60,'身','#2c8a45')+bd(200,240,'寸','#2c8a45')),
傾:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(200,256,1,15,'<rect x="-12" y="-200" width="24" height="200" fill="#c9a27a" stroke="#8a5a2c" stroke-width="3"/>')+F(110,262,.5,'wow','reachR',{rot:-12})+bd(340,80,'亻','#2c8a45')+bd(340,200,'頃','#2f78b8')),
届:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+house(110,256,.8)+tg(220,220,1,0,'<rect x="-30" y="-24" width="60" height="44" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/><path d="M-30 -10H30" stroke="#8a5a2c"/>')+F(310,262,.5,'joy','reachL',{hat:true})+txt(220,140,'도착!',18,'#2f78b8')+bd(60,60,'尸','#a03a2a')+bd(360,80,'由','#2f78b8')),
巻:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(170,170,1.2,0,'<rect x="-60" y="-20" width="120" height="40" fill="#fff8e8" stroke="#c9a27a" stroke-width="3"/><ellipse cx="-60" rx="12" ry="22" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/><ellipse cx="60" rx="12" ry="22" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/>')+F(320,262,.5,'joy','reachL')+bd(60,80,'龹','#b8862a')+bd(60,220,'㔾','#8a5a2c')),
揮:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+podium(150,256)+F(150,196,.44,'joy','up',{over:'<path d="M150 40L190 0" stroke="#555" stroke-width="5"/>'})+[260,320].map((x,i)=>F(x,262,.3,'joy','down',{over:HELM,col:i?CB:CY})).join('')+note(250,90,24,'#2f78b8','♪')+bd(40,80,'扌','#2c8a45')+bd(360,80,'軍','#2a4a7a')),
燃:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+[0,1,2].map(i=>tg(200,240,1,i*60-60,'<rect x="-50" y="-6" width="100" height="12" fill="#8a5a2c"/>')).join('')+flame(200,180,1.2)+F(320,262,.4,'joy','reachL',{col:CO})+bd(60,80,'火','#e0604a')+bd(340,80,'然','#ffd34d')),
駐:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(160,240,1,'horse')+ln('M230 256V160','#8a5a2c',6)+ln('M210 190L230 180','#8a5a2c',3)+F(310,262,.5,'base','reachL',{hat:true})+txt(330,130,'워~',18,'#8a5a2c')+bd(60,80,'馬','#8a5a2c')+bd(200,70,'主','#2c8a45')),
賃:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'base','reachR',{over:HELM})+env(230,150,.8)+coin(230,200,16)+F(320,262,.44,'joy','reachL',{over:GLS})+bd(60,80,'任','#2c8a45')+bd(340,80,'貝','#b8862a'))
});
/* N2 Part 20 (紹貴雇災替預簡納樹臓) — 2026-12-13 */
Object.assign(S,{
紹:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(100,262,.44,'joy','reachR')+F(300,262,.44,'joy','reachL',{col:CP})+ln('M130 170Q200 120 270 170','#ff8fb0',4)+F(200,262,.36,'joy','waveR',{col:CY})+bubble(200,150,'이쪽은~',13)+bd(60,80,'糸','#d64f80')+bd(340,80,'召','#2f78b8')),
貴:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(140,180,120,40,'#c9302c','#7a1a1a',4)+gem(200,150,1.6,'#ffd34d')+spark(150,110,10)+spark(250,110,10)+F(330,262,.4,'wow','reachL')+bd(60,80,'中','#e0604a')+bd(60,200,'貝','#b8862a')),
雇:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+door(130,256,1)+bird(220,170,1,'#7cc8ff')+F(310,262,.5,'joy','reachL',{over:OHAT})+bubble(310,140,'일해 줄래?',13)+bd(60,60,'戸','#8a5a2c')+bd(220,90,'隹','#2f78b8')),
災:()=>svg(sky('#5a4a3a','#8a6a5a')+gr(256)+pa('M0 210Q100 190 200 210T400 210V256H0Z','#7cc8ff')+flame(300,150,.8)+house(120,230,.6)+F(330,262,.36,'wow','up')+bd(60,80,'巛','#2f78b8')+bd(220,80,'火','#e0604a')),
替:()=>svg(sky('#fff6e6','#fffaf2')+sun(200,60,26)+gr(256)+F(120,262,.5,'joy','reachR')+F(280,262,.5,'joy','reachL',{col:CB})+arrow(150,150,250,150,'#e0604a')+arrow(250,180,150,180,'#2f78b8')+bd(60,80,'夫','#2c8a45')+bd(340,80,'日','#e0604a')),
預:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(200,120,140,136,'#fff4e0','#8a5a2c',4)+bag(270,200,1)+F(120,262,.5,'joy','reachR')+txt(270,100,'맡겨 둘게',14,'#8a5a2c')+bd(60,80,'予','#2c8a45')+bd(60,200,'頁','#7a4fc0')),
簡:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[0,1,2,3,4].map(i=>bx(90+i*30,110,24,120,'#d8eab0','#5a9a4a',3)).join('')+ln('M100 140h120','#555',2)+F(320,262,.5,'joy','reachL')+txt(320,120,'간단!',18,'#3e8a3a')+bd(60,60,'竹','#3e8a3a')+bd(60,240,'間','#8a5a2c')),
納:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(170,130,150,126,'#c98b4f','#8a5a2c',4)+bx(210,170,70,86,'#3a2a1a','none',0)+yarn(150,240,'#ff8fb0')+F(90,262,.44,'joy','reachR')+arrow(160,200,220,200,'#e0604a')+bd(60,80,'糸','#d64f80')+bd(340,80,'内','#8a5a2c')),
樹:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(170,256,1.5)+F(310,262,.5,'joy','reachL',{over:HELM})+sprout(260,256,1)+bd(60,80,'木','#8a5a2c')+bd(340,80,'尌','#2c8a45')),
臓:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.8,'base','down')+heart(180,200,1)+tg(225,205,1,0,'<ellipse rx="12" ry="16" fill="#d64f80"/>')+bd(60,80,'月','#d64f80')+bd(340,80,'蔵','#3e8a3a'))
});
/* N2 Part 21 (律至宗贈宙銭薄群操奥) — 2026-12-13 */
Object.assign(S,{
律:()=>svg(sky('#eef3f8','#fbfdff')+road(240)+brush(160,150,1)+paper(200,80,120,120)+F(90,262,.44,'base','reachR',{over:OHAT})+bd(60,80,'彳','#555')+bd(340,220,'聿','#2a4a7a')),
至:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(200,220,1,0,'<rect x="-3" y="-100" width="6" height="100" fill="#8a5a2c"/><path d="M-12 -100L0 -120L12 -100" fill="#999"/><path d="M-16 0L0 -10L16 0" fill="#8a5a2c"/>')+ln('M120 256H280','#8a6a3a',5)+F(320,262,.4,'joy','waveL')+txt(100,90,'도착!',20,'#2f78b8')+bd(60,200,'至','#2f78b8')),
宗:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+ROOF()+altar(200,256)+[120,280].map((x,i)=>F(x,262,.32,'base','down',{col:i?CO:undefined})).join('')+txt(200,130,'우리 집안 뿌리',14,'#8a5a2c')+bd(60,60,'宀','#a03a2a')+bd(340,60,'示','#a03a2a')),
贈:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(120,262,.5,'joy','reachR')+tg(200,180,1,0,'<rect x="-28" y="-24" width="56" height="48" fill="#ff8fb0" stroke="#d64f80" stroke-width="4"/><path d="M0 -24V24M-28 0H28" stroke="#ffd34d" stroke-width="6"/>')+F(290,262,.44,'wow','reachL',{col:CP})+coin(200,110,14)+bd(60,80,'貝','#b8862a')+bd(340,80,'曽','#2f78b8')),
宙:()=>svg(sky('#0e1630','#2a3a6a')+[[60,60],[140,40],[260,70],[340,40],[300,160],[90,170],[200,200]].map(p=>star(p[0],p[1],6,'#fff')).join('')+ci(300,100,24,'#ffb36b')+el(300,100,40,8,'none','#ffd34d',3)+F(160,200,.44,'wow','wide',{rot:-15,over:HELM})+bd(60,250,'宀','#bfe4ff')+bd(340,250,'由','#ffd34d')),
銭:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[0,1,2,3,4].map(i=>coin(170,240-i*16,22)).join('')+F(300,262,.5,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(60,200,'戋','#8a5a2c')),
薄:()=>svg(sky('#eef7ee','#fbfdfb')+water(220,'#bfe4ff')+gr(220)+pa('M80 210Q200 200 320 210','none','#7cc8ff')+tg(200,150,1.4,0,'<rect x="-60" y="-2" width="120" height="4" fill="#c8e6a0" stroke="#5a9a4a"/>')+F(330,226,.36,'wow','up')+bd(60,80,'艹','#3e8a3a')+bd(60,200,'氵','#2f78b8')+bd(200,70,'尃','#5a9a4a')),
群:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[90,150,210,270].map((x,i)=>beast(x,240-(i%2)*14,.5,'sheep')).join('')+F(340,262,.4,'joy','reachL',{over:CROWN})+bd(60,80,'君','#b8862a')+bd(200,80,'羊','#999')),
操:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.5,'joy','up')+[[130,80],[200,60],[270,80]].map(p=>ln('M200 160L'+p[0]+' '+p[1],'#777',2)+bird(p[0],p[1],.6,'#7cc8ff')).join('')+bd(60,180,'扌','#2c8a45')+bd(340,180,'喿','#2f78b8')),
奥:()=>svg(sky('#2a2a3a','#4a4a5a')+gr(256,'#3a3a4a')+bx(130,90,140,166,'#1a1a2a','#777',4)+sack(200,220,.6)+F(330,262,.44,'wow','reachL',{col:CO})+lamp(330,170,.4)+bd(60,80,'冂','#bbb')+bd(200,70,'米','#ffd34d')+bd(60,200,'大','#bbb'))
});
/* N2 Part 22 (詰誕謝双孝刺壁仮純訳) — 2026-12-13 */
Object.assign(S,{
詰:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(130,262,.56,'base','reachR',{over:GLS})+F(290,262,.44,'sad','down',{col:CB})+bubble(140,130,'왜 그랬어?',14)+drop(320,180,.5)+bd(60,60,'言','#2f78b8')+bd(340,80,'吉','#3e8a3a')),
誕:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(200,210,1,0,'<rect x="-60" y="-30" width="120" height="50" rx="6" fill="#fff" stroke="#ff8fb0" stroke-width="4"/><path d="M-60 -10Q-30 0 0 -10T60 -10" stroke="#ff8fb0" stroke-width="4" fill="none"/>')+[170,200,230].map(x=>ln('M'+x+' 180V150','#7cc8ff',5)+flame(x,140,.2)).join('')+F(320,262,.4,'joy','up')+bd(60,80,'言','#2f78b8')+bd(60,220,'延','#d64f80')),
謝:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(150,262,.56,'joy','down',{rot:20})+F(290,262,.44,'joy','waveL',{col:CB})+bubble(150,130,'고마워요!',14)+heart(220,90,.8)+bd(60,60,'言','#2f78b8')+bd(340,80,'射','#8a5a2c')),
双:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(140,262,.5,'joy','reachR')+F(260,262,.5,'joy','reachL',{flip:true})+heart(200,100,1)+bd(60,80,'又','#2c8a45')+bd(340,80,'又','#2c8a45')),
孝:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+F(200,262,.5,'joy','up',{col:CY})+F(200,170,.46,'joy','down',{col:CO,over:GLS})+cane(260,256,1)+bd(60,80,'耂','#8a5a2c')+bd(340,200,'子','#2c8a45')),
刺:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(150,180,1.2,0,'<ellipse rx="40" ry="34" fill="#7ac06a" stroke="#3e8a3a" stroke-width="4"/>'+[0,40,80,120,160,200,240,280,320].map(a=>'<path transform="rotate('+a+')" d="M0 -34L4 -48L-4 -48Z" fill="#3e8a3a"/>').join('')+'')+F(300,262,.5,'wow','reachL')+spark(230,180,10)+bd(60,80,'朿','#3e8a3a')+bd(340,80,'刂','#777')),
壁:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+wall(150,50,100,206)+F(90,262,.5,'sad','reachR')+bd(60,80,'辟','#2a4a7a')+bd(330,200,'土','#8a6a3a')),
仮:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'joy','down',{over:'<rect x="40" y="40" width="120" height="70" rx="30" fill="#fff" stroke="#7a4fc0" stroke-width="4"/><circle cx="75" cy="75" r="8" fill="#333"/><circle cx="125" cy="75" r="8" fill="#333"/>'})+txt(330,90,'진짜 아님~',14,'#7a4fc0')+bd(60,200,'亻','#2c8a45')+bd(340,200,'反','#7a4fc0')),
純:()=>svg(sky('#f6fbff','#ffffff')+gr(256)+sprout(170,256,1.6)+yarn(260,200,'#fff')+F(330,262,.36,'joy','reachL')+spark(170,100,12)+bd(60,80,'糸','#999')+bd(340,80,'屯','#3e8a3a')),
訳:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(110,262,.44,'base','reachR')+bubble(110,140,'Hello',14)+arrow(170,130,230,130,'#2f78b8')+F(290,262,.44,'joy','reachL',{col:CB})+bubble(290,140,'안녕',14)+bd(60,60,'言','#2f78b8')+bd(340,60,'尺','#8a5a2c'))
});
/* N2 Part 23 (賀看奏翌快片郷敬悩泉) — 2026-12-13 */
Object.assign(S,{
賀:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.6,'joy','up')+[100,300].map(x=>coin(x,150,16)).join('')+[[90,70],[200,50],[310,70]].map(p=>star(p[0],p[1],12)).join('')+txt(200,110,'축하해!',18,'#d64f80')+bd(60,220,'加','#e0604a')+bd(340,220,'貝','#b8862a')),
看:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'base','down',{over:'<path d="M50 50H150" stroke="#2c8a45" stroke-width="14" stroke-linecap="round"/>'})+mt(330,256,140,80,'#9ad07a')+bd(60,80,'手','#2c8a45')+bd(60,200,'目','#2f78b8')),
奏:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.6,'joy','up',{over:'<g transform="translate(60,20)"><path d="M0 50Q40 -10 80 50" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><path d="M20 50V20M40 50V10M60 50V20" stroke="#b8862a" stroke-width="2"/></g>'})+[1,2,3].map(i=>note(60+i*80,70,24,'#e0604a','♪')).join('')+bd(60,200,'𡗗','#2c8a45')+bd(340,200,'天','#2f78b8')),
翌:()=>svg(sky('#ffd9a8','#fff1e0',150)+gr(256)+sun(200,120,30)+F(200,262,.5,'joy','up',{over:'<path d="M20 120Q-20 80 10 60Q30 90 40 110M180 120Q220 80 190 60Q170 90 160 110" fill="#fff" stroke="#999" stroke-width="3"/>'})+txt(330,80,'내일 봐!',16,'#e0604a')+bd(60,80,'羽','#999')+bd(60,200,'立','#2f78b8')),
快:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','up')+[[100,90],[300,90]].map(p=>spark(p[0],p[1],14)).join('')+cloud(320,170,.4,'#fff')+txt(200,60,'시원해~',20,'#2f78b8')+bd(60,200,'忄','#e0604a')+bd(340,200,'夬','#2f78b8')),
片:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(140,180,1,0,'<rect x="-50" y="-50" width="45" height="100" fill="#e8b878" stroke="#a8723e" stroke-width="4"/><rect x="15" y="-50" width="45" height="100" fill="#e8b878" stroke="#a8723e" stroke-width="4"/>')+axe(240,140,1,-30)+F(320,262,.44,'joy','reachL')+bd(60,60,'片','#8a5a2c')),
郷:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,240,400,120,'#9ad07a')+gr(240,'#bfe7a6')+[110,180,260].map(x=>house(x,240,.5)).join('')+F(330,262,.4,'joy','waveL')+heart(200,80,.9)+bd(60,80,'乡','#3e8a3a')+bd(340,80,'阝','#8a6a3a')),
敬:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+F(120,262,.5,'base','down',{rot:30})+F(280,262,.56,'joy','down',{col:CO,over:GLS})+cane(330,256,1)+bd(60,80,'苟','#3e8a3a')+bd(200,80,'攵','#e0604a')),
悩:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down',{over:'<path d="M70 50q20 -20 40 0t40 0" stroke="#555" stroke-width="4" fill="none"/>'})+ln('M280 70q20 -20 0 -30t0 -30','#777',3)+txt(100,80,'어떡하지…',16,'#777')+bd(60,200,'忄','#e0604a')+bd(340,200,'凶','#555')),
泉:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+stone(200,256,1.6)+pa('M200 180Q160 120 200 80Q240 120 200 180Z','#bfe4ff','#7cc8ff')+[170,230].map(x=>drop(x,120,.6)).join('')+F(320,262,.4,'joy','reachL')+bd(60,80,'白','#999')+bd(60,200,'水','#2f78b8'))
});
/* N2 Part 24 (徳己荒硬埋忠沿袋誠俳) — 2026-12-13 */
Object.assign(S,{
徳:()=>svg(sky('#fff6dd','#fffaf2')+road(240)+F(150,262,.5,'joy','reachR')+F(250,262,.3,'sad','down',{col:CB})+heart(200,120,1)+eye(80,90,.8)+bd(40,170,'彳','#555')+bd(200,60,'十','#555')+bd(330,60,'罒','#2f78b8')+bd(360,170,'心','#e0604a')),
己:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(220,80,100,170,'#bfe4ff','#8a5a2c',6)+F(140,262,.56,'base','reachR')+F(270,240,.36,'base','reachL',{o:.6})+bd(60,80,'己','#2f78b8')),
荒:()=>svg(sky('#d8c8a8','#efe4cc')+gr(240,'#c9a27a')+[80,160,280].map(x=>ln('M'+x+' 240l-10 -30M'+x+' 240l10 -30M'+x+' 240v-40','#8a6a3a',3)).join('')+ln('M120 250L200 230L260 250','#8a6a3a',3)+F(330,250,.4,'sad','down')+bd(60,80,'艹','#3e8a3a')+bd(200,80,'亡','#555')+bd(340,80,'川','#2f78b8')),
硬:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+stone(160,256,2)+F(300,262,.5,'sad','reachL')+bolt(230,160,.5)+txt(160,90,'딱딱!',20,'#555')+bd(60,80,'石','#777')+bd(340,80,'更','#2f78b8')),
埋:()=>svg(sky('#eef7ee','#fbfdfb')+gr(200,'#a8723e')+pa('M140 200Q200 170 260 200','#c98b4f')+tg(200,240,1,0,'<rect x="-24" y="-18" width="48" height="36" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>')+F(320,206,.44,'base','reachL')+house(80,200,.5)+bd(60,120,'土','#8a6a3a')+bd(340,120,'里','#3e8a3a')),
忠:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'base','down',{over:HELM,rot:0})+target(200,90,34)+heart(330,180,1)+bd(60,90,'中','#e0604a')+bd(60,200,'心','#e0604a')),
沿:()=>svg(sky('#bfe4ff','#e8f6ff',150)+pa('M0 300V200Q200 180 400 200V300Z','#7cc8ff')+road(190)+[100,170,240].map((x,i)=>F(x,196,.28,'joy','reachR',{col:[0,CB,CY][i]||undefined})).join('')+bd(60,80,'氵','#2f78b8')+bd(340,80,'㕣','#2f78b8')),
袋:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bag(180,220,1.6)+F(310,262,.5,'joy','reachL')+bd(60,80,'代','#2c8a45')+bd(60,200,'衣','#2f78b8')),
誠:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(160,262,.6,'base','down',{arms:[[110,140,0],[90,140,0]]})+heart(160,170,.8)+bubble(160,90,'진심이야',14)+star(310,120,16)+bd(330,200,'言','#2f78b8')+bd(60,200,'成','#e0604a')),
俳:()=>svg(sky('#2a1e3a','#4a3a5a')+pa('M0 30H400V60Q200 80 0 60Z','#c9302c')+gr(256,'#8a5a2c')+F(200,262,.6,'joy','wide',{over:OHAT})+[100,300].map(x=>spark(x,140,12)).join('')+bd(60,200,'亻','#7ac06a')+bd(340,200,'非','#ffd34d'))
});
/* N2 Part 25 (宝封胸砂賢序腕聖舎較) — 2026-12-13 */
Object.assign(S,{
宝:()=>svg(sky('#fff6dd','#fffaf2')+ROOF()+gr(256)+tg(200,210,1,0,'<rect x="-60" y="-30" width="120" height="70" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/><path d="M-60 -30Q0 -70 60 -30" fill="#a8723e" stroke="#8a5a2c" stroke-width="4"/>')+gem(200,160,1.2,'#7cc8ff')+spark(250,140,10)+F(330,262,.36,'wow','up')+bd(60,60,'宀','#a03a2a')+bd(340,60,'玉','#2f78b8')),
封:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+env(170,160,1.6)+ci(170,170,14,'#e5383b')+F(320,262,.5,'base','reachL')+bd(60,80,'圭','#8a6a3a')+bd(340,80,'寸','#2c8a45')),
胸:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.8,'joy','down',{arms:[[60,150,20],[140,150,-20]]})+heart(200,210,1)+bd(60,80,'月','#d64f80')+bd(340,80,'勹','#d64f80')),
砂:()=>svg(sky('#ffe9b0','#fff6dd')+pa('M0 300V200Q200 160 400 200V300Z','#f0d090','#c9a050')+[[100,220],[150,240],[250,230],[300,250]].map(p=>ci(p[0],p[1],3,'#a88040')).join('')+stone(320,220,.5)+F(180,212,.4,'joy','up',{hat:true})+bd(60,80,'石','#777')+bd(340,80,'少','#b8862a')),
賢:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.66,'base','down',{over:GLS})+book(90,180,.8)+coin(320,160,14)+txt(200,60,'똑똑!',20,'#2f78b8')+bd(60,80,'臣','#2f78b8')+bd(340,80,'又','#2c8a45')+bd(340,230,'貝','#b8862a')),
序:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M20 80H380V100H40V256H20Z','#c98b4f','#8a5a2c')+gr(256)+[100,170,240,310].map((x,i)=>F(x,262,.32,'base','down',{col:[0,CB,CP,CY][i]||undefined})+txt(x,150,String(i+1),18,'#2f78b8',700)).join('')+bd(60,60,'广','#8a5a2c')+bd(340,60,'予','#2c8a45')),
腕:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.7,'joy','up',{over:BAND})+[[110,90],[290,90]].map(p=>ci(p[0],p[1],22,'none','#e0604a',3)).join('')+bd(60,200,'月','#d64f80')+bd(340,200,'宛','#2f78b8')),
聖:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'joy','down',{over:CROWN})+ear(80,150,1)+bubble(320,110,'잘 들을게',13)+bd(60,60,'耳','#d64f80')+bd(330,210,'口','#d9302c')+bd(200,40,'王','#b8862a')),
舎:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M100 140L200 70L300 140Z','#c9302c','#7a1a1a')+bx(120,140,160,116,'#fff4e0','#8a5a2c',4)+F(200,256,.4,'joy','waveR',{over:'<path d="M100 120q0 20 10 20" fill="#ff8fb0"/>'})+bd(60,80,'人','#2c8a45')+bd(340,80,'舌','#d64f80')),
較:()=>svg(sky('#eef3f8','#fbfdff')+road(250)+car(120,240,.7,'#e0604a')+car(280,240,.9,'#2f78b8')+ln('M80 160H320','#555',2)+txt(200,120,'어느 쪽?',18,'#555')+F(360,262,.26,'wow','up')+bd(60,80,'車','#2f78b8')+bd(340,80,'交','#2c8a45'))
});
const lemon=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="30" ry="22" fill="#ffe14d" stroke="#c9a520" stroke-width="4"/><path d="M28 0l8 -3l0 6z" fill="#c9a520"/>');
const bottle=(x,y,s,c)=>tg(x,y,s,0,'<rect x="-18" y="-40" width="36" height="70" rx="10" fill="'+(c||'#fff')+'" stroke="#8aa0b8" stroke-width="4"/><rect x="-10" y="-56" width="20" height="18" fill="#bfe4ff" stroke="#8aa0b8" stroke-width="3"/>');
const egg=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="16" ry="21" fill="#fff8e8" stroke="#d8c8a0" stroke-width="3"/>');
/* N2 Part 26 (床尊柔殿濃敵液肩零酸) — 2026-12-13 */
Object.assign(S,{
床:()=>svg(sky('#fff6e6','#fffaf2')+pa('M20 80H380V100H40V300H20Z','#c98b4f','#8a5a2c')+gr(256)+bed(200,230,1.2)+F(200,206,.36,'zz','down')+zz(270,140,1)+bd(60,60,'广','#8a5a2c')+bd(340,200,'木','#8a5a2c')),
尊:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'base','down',{rot:30})+F(280,262,.6,'joy','down',{col:CO,over:CROWN})+jar(190,200,.8)+bd(60,80,'酋','#a03a2a')+bd(340,80,'寸','#2c8a45')),
柔:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(150,256,1,0,'<path d="M0 0Q30 -80 -10 -160" stroke="#7a4f28" stroke-width="10" fill="none"/>')+[[140,120],[130,90]].map(p=>maple(p[0],p[1],.4,'#7ac06a')).join('')+F(290,262,.56,'joy','down',{col:CP})+cloud(290,90,.4,'#fff')+bd(60,80,'矛','#777')+bd(60,200,'木','#8a5a2c')),
殿:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M60 110L200 50L340 110Z','#c9302c','#7a1a1a')+[90,150,250,310].map(x=>pillar(x,256,146)).join('')+F(200,262,.5,'base','down',{over:CROWN})+bd(40,200,'尸','#a03a2a')+bd(200,30,'共','#2c8a45')+bd(360,200,'殳','#8a5a2c')),
濃:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+cup(150,220,1.4)+pa('M110 180H190','#3a2010')+F(300,262,.56,'wow','reachL')+txt(150,110,'진하다!',18,'#5a3a1a')+bd(60,80,'氵','#2f78b8')+bd(340,80,'農','#3e8a3a')),
敵:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(110,262,.5,'base','reachR',{over:HELM})+F(290,262,.5,'base','reachL',{col:CR,over:HELM,flip:true})+bolt(200,140,.8)+bd(60,60,'啇','#555')+bd(340,60,'攵','#e0604a')),
液:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(320,60,24)+gr(256,'#2a3a6a')+bottle(170,220,1.4,'#bfe4ff')+drop(240,170,.7)+F(310,262,.44,'joy','reachL',{col:CO})+bd(60,80,'氵','#7cc8ff')+bd(200,80,'夜','#ffd34d')),
肩:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'joy','down')+F(140,150,.3,'joy','up',{col:CY})+door(330,256,.7)+bd(60,80,'戸','#8a5a2c')+bd(60,200,'月','#d64f80')),
零:()=>svg(sky('#e3f4ff','#fbfdff')+cloud(200,60,1,'#bbb')+rain(120,140)+gr(256)+txt(200,170,'0',50,'#2f78b8',700)+F(320,262,.4,'sad','down')+bd(60,80,'雨','#2f78b8')+bd(340,80,'令','#d64f80')),
酸:()=>svg(sky('#fffbe0','#fffdf0')+gr(256)+lemon(140,180,1.4)+jar(80,220,.6)+F(290,262,.6,'sad','down',{over:'<path d="M80 110q20 -10 40 0" stroke="#333" stroke-width="4" fill="none"/>'})+bd(60,80,'酉','#a03a2a')+bd(340,80,'夋','#2c8a45'))
});
/* N2 Part 27 (幼潮泊桜句鋼甘掃掘縦) — 2026-12-13 */
Object.assign(S,{
幼:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.32,'joy','up',{col:CY})+tad(110,230,1)+F(320,262,.5,'joy','reachL',{col:CP})+heart(200,140,.8)+bd(60,80,'幺','#d64f80')+bd(340,80,'力','#e0604a')),
潮:()=>svg(sky('#ffd9a8','#fff1e0',150)+sun(300,110,30)+water(190,'#7cc8ff')+pa('M0 200Q100 180 200 200T400 200V220H0Z','#bfe4ff')+arrow(80,230,160,190,'#fff')+F(100,196,.36,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(200,80,'朝','#e0604a')),
泊:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(320,60,24)+water(210,'#3a5a9a')+gr(210,'#2a3a6a')+boat(200,210,1)+F(200,196,.34,'zz','down')+bd(60,80,'氵','#7cc8ff')+bd(340,140,'白','#fff8e8')),
桜:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(150,256,1,0,'<path d="M-8 0V-100H8V0Z" fill="#7a4f28"/>')+[[110,110],[150,90],[190,110],[150,130]].map(p=>ci(p[0],p[1],34,'#ffc0d6')).join('')+[[260,120],[300,170]].map(p=>tg(p[0],p[1],1,20,'<ellipse rx="7" ry="4" fill="#ff8fb0"/>')).join('')+F(300,262,.5,'joy','up',{col:CP,bow:true})+bd(60,200,'木','#8a5a2c')+bd(340,60,'⺍','#d64f80')),
句:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(150,262,.6,'joy','down')+bubble(250,110,'한 구절',16)+ln('M210 150Q280 160 330 140','#2f78b8',3)+bd(60,80,'勹','#2f78b8')+bd(340,200,'口','#d9302c')),
鋼:()=>svg(sky('#ececf4','#fbfbff')+mt(150,256,240,140,'#b8b8c8')+gr(256)+tg(280,210,1,0,'<rect x="-50" y="-20" width="100" height="40" fill="#9aa8b8" stroke="#556" stroke-width="4"/>')+F(320,170,.36,'joy','up',{over:HELM})+bd(60,80,'金','#b8862a')+bd(150,140,'岡','#777')),
甘:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{over:'<path d="M80 110q20 30 40 0" fill="#ff8fb0"/>'})+tg(90,170,1,0,'<circle r="20" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/><rect x="-3" y="18" width="6" height="40" fill="#fff"/>')+heart(320,90,1)+bd(60,60,'廿','#d64f80')+bd(340,200,'一','#d64f80')),
掃:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.56,'joy','reachR')+tg(240,220,1,-20,'<rect x="-3" y="-90" width="6" height="90" fill="#a8723e"/><path d="M-20 0L20 0L14 30H-14Z" fill="#e8c060"/>')+[290,320,350].map(x=>ci(x,250,4,'#c9a27a')).join('')+spark(120,120,10)+bd(60,80,'扌','#2c8a45')+bd(340,80,'帚','#b8862a')),
掘:()=>svg(sky('#eef7ee','#fbfdfb')+gr(200,'#a8723e')+pa('M140 200Q200 270 260 200','#5a3a1a')+F(300,206,.44,'base','reachL',{over:HELM})+tg(240,170,1,30,'<rect x="-3" y="-50" width="6" height="60" fill="#8a5a2c"/><path d="M-12 10H12L0 30Z" fill="#999"/>')+bd(60,100,'扌','#2c8a45')+bd(340,100,'屈','#a03a2a')),
縦:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[120,170,220].map((x,i)=>ln('M'+x+' 40V240',['#ff8fb0','#7cc8ff','#ffd34d'][i],6)).join('')+F(310,262,.5,'joy','up')+arrow(310,140,310,60,'#7a4fc0')+bd(60,80,'糸','#7a4fc0')+bd(60,200,'従','#555'))
});
/* N2 Part 28 (捨軟沈凍乳恋紅郊腰踊) — 2026-12-13 */
Object.assign(S,{
捨:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(290,220,1,0,'<path d="M-30 -40H30L24 36H-24Z" fill="#9aa8b8" stroke="#556" stroke-width="4"/>')+F(140,262,.56,'base','reachR')+tg(220,140,1,30,'<rect x="-14" y="-10" width="28" height="20" fill="#e8b878" stroke="#a8723e" stroke-width="3"/>')+arrow(230,150,280,180,'#555')+bd(60,80,'扌','#2c8a45')+bd(340,80,'舎','#a03a2a')),
軟:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+car(130,240,.8,'#ffb3c6')+tg(250,170,1,0,'<path d="M-30 20Q-40 -30 0 -30Q40 -30 30 20Z" fill="#fff" stroke="#ddd" stroke-width="3"/>')+F(320,262,.5,'zz','down')+txt(320,120,'하~암',16,'#777')+bd(60,80,'車','#2f78b8')+bd(200,80,'欠','#777')),
沈:()=>svg(sky('#bfe4ff','#e8f6ff',100)+water(120,'#5a9ad8')+tg(200,220,1,0,'<rect x="-30" y="-20" width="60" height="40" fill="#8a5a2c"/>')+[0,1,2].map(i=>ci(200+i*10,180-i*30,6,'#fff')).join('')+F(320,120,.36,'wow','down')+bd(60,80,'氵','#2f78b8')+bd(60,200,'冘','#fff')),
凍:()=>svg(sky('#e8f4ff','#f8fcff')+gr(256,'#dff0ff')+tg(200,180,1.4,0,'<rect x="-50" y="-50" width="100" height="100" rx="10" fill="#bfe4ff" stroke="#7cc8ff" stroke-width="4" opacity=".8"/>')+F(200,226,.36,'wow','down',{col:CB})+snow(14)+sun(80,70,24)+bd(330,200,'冫','#2f78b8')+bd(60,200,'東','#e0604a')),
乳:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bottle(140,210,1.4)+F(270,262,.4,'joy','up',{col:CY})+drop(200,150,.6,'#fff')+bd(60,80,'爫','#d64f80')+bd(340,80,'子','#2c8a45')+bd(340,200,'乚','#999')),
恋:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(140,262,.5,'joy','reachR')+F(260,262,.5,'joy','reachL',{col:CP,bow:true})+[[200,90],[170,130],[230,130]].map((p,i)=>heart(p[0],p[1],i?.6:1.2)).join('')+bd(60,80,'亦','#d64f80')+bd(340,80,'心','#e0604a')),
紅:()=>svg(sky('#fff0f0','#fffafa')+gr(256)+yarn(130,200,'#e5383b')+ln('M150 180Q220 140 260 200','#e5383b',5)+F(310,262,.5,'joy','reachL',{over:HELM})+bd(60,80,'糸','#e5383b')+bd(340,80,'工','#555')),
郊:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#bfe7a6')+[90,150].map(x=>house(x,240,.4)).join('')+[250,300,350].map(x=>tree(x,240,.5)).join('')+road(250)+F(200,262,.4,'joy','reachR',{hat:true})+bd(60,80,'交','#2c8a45')+bd(340,80,'阝','#8a6a3a')),
腰:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,170,60],[140,170,-60]],over:'<path d="M50 170H150" stroke="#e0604a" stroke-width="10"/>'})+star(320,100,14)+bd(60,80,'月','#d64f80')+bd(340,200,'要','#e0604a')),
踊:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,230,.6,'joy','up',{rot:-15})+[1,2,3].map(i=>note(60+i*80,70,24,'#7a4fc0','♪')).join('')+ln('M170 250l-10 10M230 250l10 10','#7a4fc0',3)+bd(60,200,'足','#2c8a45')+bd(340,200,'甬','#7a4fc0'))
});
/* N2 Part 29 (冊珍仁墓卵狭喫干溶穴) — 2026-12-13 */
Object.assign(S,{
冊:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[0,1,2,3].map(i=>bx(100+i*32,90,24,140,'#e8d8a0','#a8723e',3)).join('')+ln('M90 130H240M90 190H240','#e5383b',4)+F(310,262,.5,'base','reachL',{over:GLS})+bd(330,80,'冊','#8a5a2c')),
珍:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+gem(170,170,2,'#ff8fb0')+[1,2,3].map(i=>spark(100+i*40,100+(i%2)*20,10)).join('')+F(320,262,.5,'wow','reachL')+bd(60,80,'王','#2f78b8')+bd(340,80,'㐱','#d64f80')),
仁:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(140,262,.5,'joy','reachR')+F(260,262,.36,'sad','down',{col:CB})+heart(200,120,1.1)+bd(60,80,'亻','#2c8a45')+bd(340,80,'二','#d64f80')),
墓:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256,'#bfe7a6')+pa('M120 256Q200 160 280 256Z','#9ad07a','#5a9a4a')+stone(200,200,.6)+[140,260].map(x=>tg(x,250,1,0,'<circle r="6" fill="#ffd34d"/>')).join('')+F(330,262,.36,'base','down')+bd(60,80,'莫','#3e8a3a')+bd(60,200,'土','#8a6a3a')),
卵:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+nest(200,220,1.2)+[175,200,225].map(x=>egg(x,198,1)).join('')+F(320,262,.44,'wow','reachL')+bd(60,80,'卯','#a03a2a')+bd(340,80,'丶','#b8862a')),
狭:()=>svg(sky('#ececf4','#fbfbff')+wall(40,40,120,216)+wall(240,40,120,216)+gr(256)+F(200,262,.4,'sad','down',{arms:[[80,160,0],[120,160,0]]})+beast(200,150,.3,'dog')+bd(200,80,'犭','#555')+bd(200,30,'夹','#e0604a')),
喫:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,180,180,20,'#c98b4f','#8a5a2c',3)+cup(120,170,.8)+tg(200,165,1,0,'<path d="M-20 0H20Q20 -16 0 -16Q-20 -16 -20 0Z" fill="#e8b878"/>')+F(320,262,.5,'joy','reachL')+bd(60,80,'口','#d9302c')+bd(340,80,'契','#2f78b8')),
干:()=>svg(sky('#e3f4ff','#fbfdff')+sun(330,60,30)+gr(256)+ln('M40 90H300','#8a5a2c',4)+[90,170,250].map((x,i)=>SH(x,130,.5,['#ff8fb0','#7cc8ff','#ffd34d'][i])).join('')+F(320,262,.44,'joy','up')+bd(60,220,'干','#8a5a2c')),
溶:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,60,30)+gr(256)+tg(160,200,1.4,0,'<path d="M-30 0Q-30 -40 0 -40Q30 -40 30 0Q50 30 0 30Q-50 30 -30 0Z" fill="#fff" stroke="#ddd" stroke-width="3"/>')+pa('M100 240Q160 230 220 240','#bfe4ff')+F(300,262,.44,'wow','down')+bd(60,80,'氵','#2f78b8')+bd(200,80,'容','#d64f80')),
穴:()=>svg(sky('#eef7ee','#fbfdfb')+gr(220,'#a8723e')+el(200,240,70,26,'#2a1a0a')+F(200,250,.3,'wow','up')+F(320,226,.36,'joy','reachL',{col:CB})+bd(60,80,'宀','#a03a2a')+bd(340,80,'八','#2c8a45'))
});
/* N2 Part 30 (暖朗鉱涙匹肺飼鋭枝塗) — 2026-12-13 */
Object.assign(S,{
暖:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,70,36)+gr(256)+F(180,262,.6,'joy','down',{over:SCARF})+heart(260,130,.8)+ln('M290 100L220 180','#ffd34d',3)+bd(60,80,'日','#e0604a')+bd(60,200,'爰','#2c8a45')),
朗:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(300,80,34)+gr(256,'#2a3a6a')+F(160,262,.6,'joy','up',{col:CO})+bubble(160,130,'라라~',14)+bd(60,80,'良','#ffd34d')+bd(340,200,'月','#ffd34d')),
鉱:()=>svg(sky('#5a5a6a','#8a8a9a')+gr(256,'#5a4a3a')+pa('M40 256V120Q200 60 360 120V256Z','#3a2a1a')+[[120,180],[200,150],[270,200]].map(p=>gem(p[0],p[1],.7,'#ffd34d')).join('')+F(330,262,.36,'joy','up',{over:HELM})+bd(60,60,'金','#ffd34d')+bd(340,60,'広','#bfe4ff')),
涙:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.7,'sad','down')+[170,230].map(x=>drop(x,170,.8)).join('')+door(330,256,.6)+bd(60,80,'氵','#2f78b8')+bd(340,80,'戻','#8a5a2c')),
匹:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bx(80,150,160,106,'#e8b878','#a8723e',4)+[130,190].map((x,i)=>F(x,250,.3,'joy','up',{col:i?CB:undefined})).join('')+txt(160,120,'한 쌍',16,'#8a5a2c')+beast(320,240,.5,'dog')+bd(60,80,'匚','#8a5a2c')+bd(340,80,'儿','#2c8a45')),
肺:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.7,'joy','down',{over:'<path d="M70 150q-20 40 10 50q20 0 20 -50M130 150q20 40 -10 50q-20 0 -20 -50" fill="#ffb3c6" stroke="#d64f80" stroke-width="3"/>'})+cloud(320,80,.5,'#fff')+arrow(300,110,250,150,'#7cc8ff')+bd(60,80,'月','#d64f80')+bd(60,200,'市','#2f78b8')),
飼:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(240,240,.7,'dog')+bowl(170,240,.6)+F(100,262,.5,'joy','reachR')+heart(240,140,.7)+bd(60,80,'食','#b8862a')+bd(340,80,'司','#2f78b8')),
鋭:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+knife(180,150,1.6,-30)+spark(250,100,12)+F(320,262,.44,'wow','reachL')+bd(60,80,'金','#b8862a')+bd(60,220,'兑','#777')),
枝:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+ln('M120 256V100M120 160L220 110M120 130L60 90','#7a4f28',8)+[[230,110],[60,90]].map(p=>maple(p[0],p[1],.5,'#7ac06a')).join('')+F(230,100,.24,'joy','up')+F(320,262,.4,'joy','waveL',{col:CB})+bd(340,80,'木','#8a5a2c')+bd(340,180,'支','#8a5a2c')),
塗:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+wall(80,90,160,166)+pa('M80 90H180V256H80Z','#7cc8ff',null,.8)+tg(200,150,1,-20,'<rect x="-6" y="-40" width="12" height="50" fill="#8a5a2c"/><rect x="-18" y="10" width="36" height="20" fill="#7cc8ff"/>')+F(310,262,.5,'joy','reachL')+bd(40,60,'氵','#2f78b8')+bd(200,60,'余','#2c8a45')+bd(360,60,'土','#8a6a3a'))
});
/* N2 Part 31 (熟軒恩往叫陛拝乾棒祈) — 2026-12-13 */
Object.assign(S,{
熟:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+pot(170,230,1.2)+flame(170,256,.5)+tg(170,170,1,0,'<circle r="18" fill="#e5383b"/><circle cx="20" cy="6" r="16" fill="#ff6b3a"/>')+F(310,262,.5,'joy','reachL')+bd(60,80,'孰','#2f78b8')+bd(60,220,'灬','#e0604a')),
軒:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M60 120L200 70L340 120L320 130H80Z','#c9302c','#7a1a1a')+bx(90,130,220,126,'#fff4e0','#8a5a2c',3)+lantern(120,160,.5)+F(200,256,.4,'joy','waveR')+bd(40,200,'車','#2f78b8')+bd(360,200,'干','#8a5a2c')),
恩:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.5,'joy','reachR',{col:CO,over:GLS})+F(270,262,.44,'joy','down',{rot:20})+heart(200,100,1.2)+bd(60,80,'因','#2f78b8')+bd(340,80,'心','#e0604a')),
往:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(120,262,.5,'joy','reachR',{over:CROWN})+arrow(170,200,360,200,'#2f78b8')+house(330,180,.4)+bd(60,80,'彳','#555')+bd(200,80,'主','#2c8a45')),
叫:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(150,262,.66,'wow','up')+[0,1,2].map(i=>ln('M'+(230+i*20)+' '+(100+i*10)+'q20 30 0 60','#e0604a',4)).join('')+txt(310,90,'으아!',20,'#e0604a',700)+bd(60,80,'口','#d9302c')+bd(340,200,'丩','#e0604a')),
陛:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[0,1,2,3].map(i=>bx(120+i*20,230-i*22,200-i*40,22,'#e8d8c0','#a8906a',3)).join('')+F(220,166,.36,'base','down',{over:CROWN})+F(80,262,.3,'base','down',{rot:30})+bd(40,80,'阝','#8a6a3a')+bd(200,50,'比','#2f78b8')+bd(360,80,'土','#8a6a3a')),
拝:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(160,262,.56,'base','down',{rot:35,arms:[[110,120,-40],[90,120,40]]})+F(300,262,.4,'joy','waveL',{col:CO,over:GLS})+bd(60,80,'扌','#2c8a45')+bd(340,80,'丰','#3e8a3a')),
乾:()=>svg(sky('#ffe9b0','#fff6dd')+sun(320,70,36)+gr(240,'#d8b070')+[[80,250],[150,245],[220,252]].map(p=>ln('M'+p[0]+' '+p[1]+'l20 -6l10 8','#a88040',3)).join('')+F(200,246,.5,'sad','down',{over:'<path d="M60 50q20 -10 30 0" stroke="#e0a050" stroke-width="3"/>'})+bd(60,80,'𠦝','#e0604a')+bd(340,180,'乞','#b8862a')),
棒:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(180,170,1,-20,'<rect x="-10" y="-90" width="20" height="180" rx="8" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/>')+F(300,262,.56,'joy','up')+bd(60,80,'木','#8a5a2c')+bd(340,80,'奉','#2c8a45')),
祈:()=>svg(sky('#1e2a5a','#3a4a8a')+star(300,70,20,'#ffd34d')+[[80,60],[200,40]].map(p=>star(p[0],p[1],6,'#fff')).join('')+gr(256,'#2a3a6a')+F(180,262,.6,'base','down',{col:CO,arms:[[100,120,-30],[100,120,30]]})+bubble(300,150,'이루어져라',13)+bd(60,200,'礻','#ff8fb0')+bd(340,230,'斤','#bfe4ff'))
});
/* N2 Part 32 (肥糖俵綿汗銅覧湿奮眼) — 2026-12-13 */
Object.assign(S,{
肥:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(180,262,.9,'joy','down')+snake(320,230,.7)+bd(60,80,'月','#d64f80')+bd(340,140,'巴','#3e8a3a')),
糖:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+bowl(150,230,1)+[[120,190],[150,180],[180,190]].map(p=>bx(p[0]-10,p[1]-10,20,20,'#fff','#ddd',2)).join('')+F(300,262,.5,'joy','down',{over:'<path d="M80 110q20 30 40 0" fill="#ff8fb0"/>'})+bd(60,80,'米','#b8862a')+bd(340,80,'唐','#d64f80')),
俵:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[[120,230],[200,230],[160,190]].map(p=>tg(p[0],p[1],1,0,'<ellipse rx="40" ry="22" fill="#e8d090" stroke="#a8803a" stroke-width="4"/><path d="M-30 -10V10M30 -10V10" stroke="#a8803a" stroke-width="4"/>')).join('')+F(320,262,.5,'joy','reachL',{hat:true})+bd(60,80,'亻','#2c8a45')+bd(340,80,'表','#b8862a')),
綿:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[[120,160],[180,140],[150,200]].map(p=>cloud(p[0],p[1],.4,'#fff')).join('')+ln('M150 256V200','#5a9a4a',4)+F(310,262,.5,'zz','reachL')+bd(60,80,'糸','#999')+bd(340,80,'帛','#d64f80')),
汗:()=>svg(sky('#fff6dd','#fffaf2')+sun(330,60,34)+gr(256)+F(180,262,.66,'sad','down',{over:HELM})+[[110,120],[260,110],[250,160]].map(p=>drop(p[0],p[1],.7)).join('')+bd(60,200,'氵','#2f78b8')+bd(340,200,'干','#8a5a2c')),
銅:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,200,1,0,'<circle r="50" fill="#d08a4a" stroke="#8a5a2c" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" fill="#8a5a2c" font-weight="700">3</text><path d="M-30 -48L-20 -90H20L30 -48" fill="#e5383b"/>')+F(310,262,.5,'joy','up')+bd(60,80,'金','#b8862a')+bd(340,80,'同','#2f78b8')),
覧:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[90,180,270].map((x,i)=>bx(x-30,70,60,80,['#ffd0e0','#bfe4ff','#fff4b0'][i],'#8a5a2c',4)).join('')+[130,230].map((x,i)=>F(x,262,.4,'wow','up',{col:i?CB:undefined})).join('')+bd(40,200,'臣','#2f78b8')+bd(360,200,'見','#7a4fc0')),
湿:()=>svg(sky('#a8b8c8','#d8e0e8')+rain(200,200)+gr(256)+F(200,262,.6,'sad','down',{col:CB})+[150,250].map(x=>drop(x,180,.6)).join('')+bd(60,80,'氵','#2f78b8')+bd(340,80,'显','#555')),
奮:()=>svg(sky('#fff6e6','#fffaf2')+field(40,200,320,56)+bird(200,90,1.6,'#e0604a')+F(320,206,.44,'joy','up',{over:BAND})+arrow(200,140,200,60,'#e0604a')+bd(60,80,'大','#2c8a45')+bd(330,80,'隹','#e0604a')+bd(60,180,'田','#3e8a3a')),
眼:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+eye(170,140,2.2)+F(320,262,.5,'joy','reachL',{over:GLS})+bd(60,80,'目','#2f78b8')+bd(60,220,'艮','#555'))
});
/* N2 Part 33 (咲召脂蒸肌耕鈍后泥班) — 2026-12-13 */
Object.assign(S,{
咲:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+[[90,200],[150,180],[250,190]].map((p,i)=>tg(p[0],p[1],1,0,'<path d="M0 60V0" stroke="#5a9a4a" stroke-width="4"/>'+[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+')" cy="-14" rx="8" ry="14" fill="'+['#ff8fb0','#ffd34d','#b48ad8'][i]+'"/>').join('')+'<circle r="6" fill="#ffd34d"/>')).join('')+F(330,262,.44,'joy','up')+bd(60,80,'口','#d9302c')+bd(200,80,'关','#d64f80')),
召:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(130,262,.56,'joy','waveR',{over:CROWN})+bubble(130,130,'이리 오너라!',13)+F(320,262,.36,'wow','reachL',{col:CB})+bd(60,200,'刀','#777')+bd(330,140,'口','#d9302c')),
脂:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,200,1.4,0,'<path d="M-50 20Q-50 -30 0 -30Q50 -30 50 20Z" fill="#ffd0c0" stroke="#d64f80" stroke-width="3"/><path d="M-30 -10q20 10 40 -4" stroke="#fff" stroke-width="5"/>')+bx(90,236,140,14,'#555','#333',3)+F(310,262,.5,'joy','down',{over:'<path d="M80 110q20 30 40 0" fill="#ff8fb0"/>'})+bd(60,80,'月','#d64f80')+bd(340,80,'旨','#b8862a')),
蒸:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(170,230,1.2)+flame(170,256,.4)+[150,170,190].map(x=>ln('M'+x+' 170q10 -20 0 -40t0 -40','#ccc',4)).join('')+F(310,262,.5,'wow','reachL')+bd(60,80,'艹','#3e8a3a')+bd(60,180,'丞','#2c8a45')+bd(340,80,'灬','#e0604a')),
肌:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,150,0],[150,150,-40]]})+[[150,170],[250,160]].map(p=>spark(p[0],p[1],10)).join('')+bx(300,200,70,40,'#c98b4f','#8a5a2c',3)+bd(60,80,'月','#d64f80')+bd(340,140,'几','#8a5a2c')),
耕:()=>svg(sky('#eef7ee','#fbfdfb')+field(40,180,320,76)+[0,1,2,3].map(i=>ln('M40 '+(195+i*18)+'H360','#8a5a2c',2)).join('')+beast(160,200,.7,'cow')+F(300,186,.44,'base','reachL',{hat:true})+ln('M200 180L280 160','#8a5a2c',4)+bd(60,80,'耒','#8a5a2c')+bd(340,80,'井','#2f78b8')),
鈍:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+tg(150,170,1.4,-20,'<rect x="-60" y="-10" width="100" height="20" rx="10" fill="#bbb" stroke="#777" stroke-width="3"/><rect x="40" y="-8" width="40" height="16" fill="#8a5a2c"/>')+F(300,262,.56,'zz','down')+bd(60,80,'金','#b8862a')+bd(340,80,'屯','#3e8a3a')),
后:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','down',{col:CP,over:CROWN,bow:true})+[[90,100],[310,100]].map(p=>spark(p[0],p[1],12)).join('')+bd(60,200,'厂','#d64f80')+bd(340,200,'口','#d9302c')),
泥:()=>svg(sky('#e3f4ff','#fbfdff')+gr(220,'#7a5a3a')+pa('M60 230Q200 210 340 230L330 256H70Z','#5a3a1a')+F(200,250,.5,'wow','up',{col:CO})+drop(130,170,.6,'#8a6a4a')+bd(60,80,'氵','#2f78b8')+bd(340,80,'尼','#a03a2a')),
班:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M200 60V256','#e5383b',4)+[[100,0],[150,CB]].map(p=>F(p[0],262,.3,'joy','up',{col:p[1]||undefined})).join('')+[[250,CP],[300,CY]].map(p=>F(p[0],262,.3,'joy','up',{col:p[1]})).join('')+knife(200,90,.8,90)+bd(60,80,'王','#2f78b8')+bd(340,80,'王','#2f78b8'))
});
/* N2 Part 34 (潔隅辛磨姓筒粒詞畳寸) — 2026-12-13 */
Object.assign(S,{
潔:()=>svg(sky('#f6fbff','#ffffff')+gr(256)+SH(150,150,1.2,'#fff')+[[90,90],[220,100],[200,200]].map(p=>spark(p[0],p[1],12)).join('')+F(310,262,.5,'joy','reachL')+drop(250,160,.6)+bd(60,220,'氵','#2f78b8')+bd(340,80,'絜','#999')),
隅:()=>svg(sky('#eef3f8','#fbfdff')+pa('M0 40H200V256H0Z','#e8e0d0','#a8906a')+pa('M200 40L400 80V256H200Z','#f0e8d8','#a8906a')+gr(256)+F(200,262,.3,'zz','down')+beast(260,250,.3,'dog')+bd(60,80,'阝','#8a6a3a')+bd(340,140,'禺','#8a5a2c')),
辛:()=>svg(sky('#fff0f0','#fffafa')+gr(256)+tg(130,190,1.4,20,'<path d="M0 -50Q30 0 10 50Q-20 10 0 -50Z" fill="#e5383b" stroke="#a01a1a" stroke-width="3"/><path d="M0 -50l-6 -10" stroke="#3e8a3a" stroke-width="5"/>')+F(280,262,.6,'wow','down',{col:CR})+flame(280,110,.4)+bd(60,80,'立','#2f78b8')+bd(60,240,'十','#555')),
磨:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+stone(150,256,1.6)+knife(170,180,1,-10)+spark(230,170,10)+F(300,262,.5,'base','reachL',{over:BAND})+bd(60,80,'麻','#3e8a3a')+bd(340,80,'石','#777')),
姓:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(150,262,.56,'joy','down',{col:CP,bow:true})+F(220,262,.28,'joy','up',{col:CY})+sign(310,170,'김','#d64f80')+bd(60,80,'女','#d64f80')+bd(340,80,'生','#3e8a3a')),
筒:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,170,1.4,0,'<rect x="-24" y="-70" width="48" height="140" fill="#9ad07a" stroke="#3e8a3a" stroke-width="4"/><ellipse cy="-70" rx="24" ry="8" fill="#5a9a4a"/><path d="M-24 0H24" stroke="#3e8a3a" stroke-width="3"/>')+F(300,262,.5,'wow','reachL')+bd(60,80,'竹','#3e8a3a')+bd(340,80,'同','#2f78b8')),
粒:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(150,230,1)+[[120,180],[140,170],[160,180],[180,172]].map(p=>el(p[0],p[1],6,9,'#fff','#ddd',2)).join('')+F(300,262,.5,'wow','reachL',{over:GLS})+el(240,150,10,14,'#fff','#ddd',2)+bd(60,80,'米','#b8862a')+bd(340,80,'立','#2f78b8')),
詞:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+paper(80,80,150,150)+note(260,100,26,'#2f78b8','♪')+F(310,262,.5,'joy','up')+bd(60,240,'言','#2f78b8')+bd(340,80,'司','#2c8a45')),
畳:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[0,1,2].map(i=>bx(100,220-i*24,180,24,'#c8d890','#7a8a4a',3)).join('')+F(310,262,.4,'joy','reachL')+bd(60,80,'田','#3e8a3a')+bd(190,80,'冖','#999')+bd(340,80,'且','#8a5a2c')),
寸:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+hand(160,170,2,0)+ln('M190 210h40','#e5383b',4)+ln('M190 200v20M230 200v20','#e5383b',3)+F(320,262,.44,'base','reachL',{over:GLS})+bd(330,80,'寸','#2c8a45'))
});
/* N2 Part 35 (机膚磁濯塔沸灰菓垂帽) — 2026-12-13 */
Object.assign(S,{
机:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(100,170,200,20,'#c98b4f','#8a5a2c',4)+ln('M120 190V256M280 190V256','#8a5a2c',8)+book(160,160,.6)+lamp(250,150,.5)+F(200,262,.36,'base','down',{over:GLS})+bd(60,80,'木','#8a5a2c')+bd(340,80,'几','#8a5a2c')),
膚:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,150,0],[150,150,-40]]})+[[150,170],[250,160]].map(p=>spark(p[0],p[1],10)).join('')+beast(330,250,.3,'cow')+bd(60,80,'虍','#e0a050')+bd(340,80,'胃','#d64f80')),
磁:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(150,170,1.4,0,'<path d="M-40 -40V10A40 40 0 0 0 40 10V-40H20V10A20 20 0 0 1 -20 10V-40Z" fill="#e5383b" stroke="#a01a1a" stroke-width="3"/><rect x="-40" y="-50" width="20" height="14" fill="#ccc"/><rect x="20" y="-50" width="20" height="14" fill="#ccc"/>')+[240,270].map(x=>tg(x,120,1,30,'<rect x="-14" y="-3" width="28" height="6" fill="#777"/>')).join('')+F(320,262,.44,'wow','reachL')+bd(60,80,'石','#777')+bd(340,80,'茲','#3e8a3a')),
濯:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(160,220,1.4,0,'<path d="M-50 -20H50L40 30H-40Z" fill="#9aa8b8" stroke="#556" stroke-width="4"/><path d="M-46 -16H46" stroke="#7cc8ff" stroke-width="10"/>')+[140,180].map(x=>ci(x,180,10,'#fff','#bfe4ff',2)).join('')+bird(160,110,.8,'#e0604a')+F(310,262,.5,'joy','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'翟','#e0604a')),
塔:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1,2,3,4].map(i=>pa('M'+(130+i*12)+' '+(250-i*40)+'L'+(200)+' '+(225-i*40)+'L'+(270-i*12)+' '+(250-i*40)+'Z','#c9302c','#7a1a1a')+bx(150+i*12,225-i*40,100-i*24,25,'#fff4e0','#8a5a2c',2)).join('')+F(330,262,.36,'wow','up')+bd(60,80,'土','#8a6a3a')+bd(60,200,'艹','#3e8a3a')+bd(340,80,'合','#2f78b8')),
沸:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(170,230,1.2)+flame(170,256,.5)+[[140,170],[170,160],[200,172]].map(p=>ci(p[0],p[1],10,'#fff','#bfe4ff',2)).join('')+F(310,262,.5,'wow','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'弗','#e0604a')),
灰:()=>svg(sky('#d8d8e0','#ececf0')+pa('M0 60H220L170 256H0Z','#b8b8c8','#777')+gr(256)+pa('M200 256Q240 210 280 256Z','#999')+ln('M240 210q10 -20 0 -40','#bbb',4)+F(330,262,.4,'sad','down')+bd(60,120,'厂','#777')+bd(240,120,'火','#e0604a')),
菓:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(160,210,1,0,'<rect x="-60" y="-10" width="120" height="30" rx="6" fill="#ffd0e0" stroke="#d64f80" stroke-width="3"/>')+[[120,195],[160,190],[200,195]].map((p,i)=>ci(p[0],p[1],14,['#ff8fb0','#ffd34d','#7ac06a'][i])).join('')+F(310,262,.5,'joy','down',{over:'<path d="M80 110q20 30 40 0" fill="#ff8fb0"/>'})+bd(60,80,'艹','#3e8a3a')+bd(340,80,'果','#e5383b')),
垂:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+ln('M60 60H300','#7a4f28',8)+[90,130,170,210,250].map(x=>ln('M'+x+' 60Q'+(x+10)+' 140 '+x+' 200','#7ac06a',4)).join('')+F(330,262,.4,'wow','up')+bd(340,80,'垂','#3e8a3a')),
帽:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.7,'joy','down',{hat:true})+tg(330,140,1,0,'<path d="M-30 10Q-30 -30 0 -30Q30 -30 30 10Z" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/><path d="M-40 10H40" stroke="#d64f80" stroke-width="6"/>')+bd(60,80,'巾','#d64f80')+bd(60,200,'冒','#2f78b8'))
});
/* N2 Part 36 (穀枯涼舟符憎肯燥畜舌) — 2026-12-13 */
Object.assign(S,{
穀:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[90,130,170].map(x=>grain(x,256,1.2)).join('')+sack(250,220,.8)+ln('M300 140L280 200','#8a5a2c',6)+F(330,262,.44,'joy','reachL',{hat:true})+bd(60,80,'禾','#b8862a')+bd(200,80,'殳','#8a5a2c')),
枯:()=>svg(sky('#e8dcc8','#f5efe4')+gr(256,'#c9a27a')+ln('M150 256V120M150 170L200 130M150 150L100 110','#8a6a4a',8)+maple(220,240,.5,'#c9a050')+F(300,262,.44,'sad','down',{col:CO})+bd(60,200,'木','#8a5a2c')+bd(340,80,'古','#8a6a3a')),
涼:()=>svg(sky('#e3f4ff','#fbfdff')+water(220,'#7cc8ff')+gr(220)+[260,300,340].map((x,i)=>bx(x-15,140-i*10,30,80+i*10,'#d0d8e8','#8aa0b8',3)).join('')+F(140,226,.5,'joy','down')+[[90,120],[180,100]].map(p=>ln('M'+p[0]+' '+p[1]+'q20 -10 40 0','#7cc8ff',4)).join('')+bd(60,80,'氵','#2f78b8')+bd(300,60,'京','#2f78b8')),
舟:()=>svg(sky('#bfe4ff','#e8f6ff',160)+water(200,'#7cc8ff')+tg(200,200,1.4,0,'<path d="M-70 -10H70L50 20H-50Z" fill="#c98b4f" stroke="#8a5a2c" stroke-width="4"/>')+F(200,186,.36,'joy','up')+bd(340,80,'舟','#8a5a2c')),
符:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,170,1.4,0,'<rect x="-14" y="-60" width="28" height="120" fill="#e8d8a0" stroke="#a8723e" stroke-width="3"/><path d="M-6 -30h12M-6 0h12M-6 30h12" stroke="#e5383b" stroke-width="3"/>')+F(300,262,.5,'joy','reachL')+bd(60,80,'竹','#3e8a3a')+bd(340,80,'付','#2c8a45')),
憎:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(140,262,.56,'sad','down',{over:'<path d="M60 60L90 70M140 60L110 70" stroke="#333" stroke-width="5"/>'})+cloud(140,70,.5,'#888')+F(300,262,.44,'base','reachL',{col:CB})+bd(60,200,'忄','#e0604a')+bd(340,80,'曽','#555')),
肯:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'joy','down',{rot:10})+ci(320,110,30,'none','#3e8a3a',7)+txt(100,90,'응, 좋아',18,'#3e8a3a')+bd(60,200,'止','#2c8a45')+bd(340,200,'月','#d64f80')),
燥:()=>svg(sky('#ffe9b0','#fff6dd')+sun(200,60,30)+gr(256)+ln('M60 120H340','#8a5a2c',3)+[100,180,260].map((x,i)=>SH(x,160,.4,['#ff8fb0','#7cc8ff','#ffd34d'][i])).join('')+[90,300].map(x=>bird(x,90,.5,'#7cc8ff')).join('')+F(330,262,.36,'joy','up')+bd(40,200,'火','#e0604a')+bd(360,200,'喿','#2f78b8')),
畜:()=>svg(sky('#eef7ee','#fbfdfb')+field(30,180,340,76)+beast(120,240,.7,'cow')+beast(230,240,.6,'pig')+F(320,262,.4,'joy','reachL',{hat:true})+bd(60,80,'玄','#555')+bd(340,80,'田','#3e8a3a')),
舌:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.8,'joy','down',{over:'<path d="M85 105Q100 160 115 105Z" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/>'})+bd(60,80,'千','#2f78b8')+bd(340,80,'口','#d9302c'))
});
/* N2 Part 37 (坊挟曇絹尺滴伺蚕) — 2026-12-13 */
Object.assign(S,{
坊:()=>svg(sky('#e3f4ff','#fbfdff')+gr(240,'#bfe7a6')+[80,150,220].map(x=>house(x,240,.45)).join('')+road(250)+F(320,262,.4,'joy','waveL',{col:CY})+bd(60,80,'土','#8a6a3a')+bd(340,80,'方','#8a5a2c')),
挟:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.4,'wow','down',{col:CY})+F(110,262,.5,'joy','reachR')+F(290,262,.5,'joy','reachL',{col:CB})+bd(60,80,'扌','#2c8a45')+bd(340,80,'夹','#e0604a')),
曇:()=>svg(sky('#c0c8d0','#e0e4e8')+sun(140,90,30)+cloud(180,90,1,'#aaa')+cloud(300,70,.7,'#bbb')+gr(256)+F(220,262,.56,'sad','up')+bd(60,200,'日','#e0604a')+bd(340,200,'雲','#777')),
絹:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pa('M60 90H260Q240 180 260 250H60Q80 170 60 90Z','#fff8e8','#d8c8a0')+[[100,130],[180,200]].map(p=>spark(p[0],p[1],10)).join('')+bug(300,180,.8)+F(330,262,.36,'joy','reachL')+bd(40,240,'糸','#b8862a')+bd(340,80,'肙','#5a4a3a')),
尺:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(180,160,1,0,'<rect x="-120" y="-14" width="240" height="28" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>'+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>'<path d="M'+(-120+i*20)+' -14v'+(i%5?8:14)+'" stroke="#b8862a" stroke-width="2"/>').join('')+'')+F(300,262,.44,'base','up',{over:GLS})+bd(60,80,'尸','#a03a2a')+bd(340,80,'乀','#2c8a45')),
滴:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M120 40V100','#555',6)+[130,170,210].map(y=>drop(120,y,.8)).join('')+ripple(120,250)+F(280,262,.56,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'啇','#555')),
伺:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+wall(160,80,60,176)+F(140,262,.5,'base','reachR',{over:GLS})+F(300,262,.36,'joy','down',{col:CB})+eye(200,110,.6)+bd(60,80,'亻','#2c8a45')+bd(340,80,'司','#2f78b8')),
蚕:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[110,150],[170,130],[230,150]].map(p=>maple(p[0],p[1],.8,'#7ac06a')).join('')+tg(170,200,1.4,0,'<path d="M-40 0q10 -16 20 0t20 0t20 0t20 0" stroke="#fff8e8" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="40" cy="-2" r="3" fill="#333"/>')+F(320,262,.44,'wow','reachL')+bd(60,80,'天','#2f78b8')+bd(60,220,'虫','#3e8a3a'))
});
}})();
