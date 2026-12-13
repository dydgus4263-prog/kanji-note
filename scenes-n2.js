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
}})();
