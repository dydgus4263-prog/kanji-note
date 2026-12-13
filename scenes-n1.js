/* 카에룽 연상 장면 N1. 도우미(fr·bd·svg 등)는 scenes.js의 window.KSCH */
(function(){const H=window.KSCH,S=window.KSC;if(!H||!S)return;with(H){
/* 공용 소품 (N2에서 복사) */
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
const SH=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-50 -40L-20 -50L0 -30L20 -50L50 -40L70 0L40 6V60H-40V6L-70 0Z" fill="'+c+'" stroke="#555" stroke-width="4" stroke-linejoin="round"/>');
const paper=(x,y,w,h)=>bx(x,y,w,h,'#fff','#c9a27a',4)+ln('M'+(x+14)+' '+(y+24)+'h'+(w-28)+'M'+(x+14)+' '+(y+44)+'h'+(w-28)+'M'+(x+14)+' '+(y+64)+'h'+(w*.5),'#bbb',3);
const env=(x,y,s)=>tg(x,y,s,0,'<rect x="-40" y="-26" width="80" height="52" rx="4" fill="#fff" stroke="#c9a27a" stroke-width="4"/><path d="M-40 -26L0 6L40 -26" fill="none" stroke="#c9a27a" stroke-width="4"/>');
const bone=(x,y,s,r)=>tg(x,y,s,r||0,'<rect x="-40" y="-7" width="80" height="14" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="-42" cy="-8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="-42" cy="8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="42" cy="-8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/><circle cx="42" cy="8" r="9" fill="#fff8e8" stroke="#bba" stroke-width="3"/>');
const gem=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-20 -10L-10 -22H10L20 -10L0 18Z" fill="'+(c||'#7cc8ff')+'" stroke="#2f78b8" stroke-width="3"/>');
const lemon=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="30" ry="22" fill="#ffe14d" stroke="#c9a520" stroke-width="4"/><path d="M28 0l8 -3l0 6z" fill="#c9a520"/>');
const bottle=(x,y,s,c)=>tg(x,y,s,0,'<rect x="-18" y="-40" width="36" height="70" rx="10" fill="'+(c||'#fff')+'" stroke="#8aa0b8" stroke-width="4"/><rect x="-10" y="-56" width="20" height="18" fill="#bfe4ff" stroke="#8aa0b8" stroke-width="3"/>');
const egg=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="16" ry="21" fill="#fff8e8" stroke="#d8c8a0" stroke-width="3"/>');
const well=(x,y,s)=>tg(x,y,s,0,'<rect x="-40" y="-30" width="80" height="40" fill="#bbb" stroke="#777" stroke-width="4"/><path d="M-40 -30H40" stroke="#777" stroke-width="4"/><rect x="-36" y="-80" width="6" height="50" fill="#8a5a2c"/><rect x="30" y="-80" width="6" height="50" fill="#8a5a2c"/><rect x="-44" y="-86" width="88" height="10" fill="#a8723e"/><path d="M0 -76V-40" stroke="#555" stroke-width="2"/><rect x="-8" y="-44" width="16" height="12" fill="#c98b4f"/>');
const drum=(x,y,s)=>tg(x,y,s,0,'<ellipse rx="40" ry="12" fill="#fff8e8" stroke="#8a5a2c" stroke-width="4"/><path d="M-40 0V40Q0 56 40 40V0" fill="#e5383b" stroke="#8a5a2c" stroke-width="4"/>');
const gavel=(x,y,s)=>tg(x,y,s,-30,'<rect x="-4" y="0" width="8" height="60" fill="#8a5a2c"/><rect x="-24" y="-14" width="48" height="22" rx="4" fill="#a8723e" stroke="#7a4f28" stroke-width="3"/>');
/* N1 Part 1 (企藤沢援施井鮮監審訴) — 2026-12-13 */
Object.assign(S,{
企:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'base','up',{over:GLS})+bubble(260,90,'계획 중…',14)+paper(250,140,100,90)+bd(60,80,'人','#2c8a45')+bd(60,200,'止','#2c8a45')),
藤:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+ln('M40 60H360','#8a5a2c',6)+[90,150,210,270].map(x=>[0,1,2,3].map(i=>ci(x,80+i*24,10-i,'#b48ad8')).join('')).join('')+F(330,262,.44,'joy','up',{col:CV})+bd(60,200,'艹','#3e8a3a')+bd(200,220,'滕','#7a4fc0')),
沢:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256,'#9ad07a')+el(180,220,140,30,'#7cc8ff','#5a9ad8',3)+[90,280].map(x=>ln('M'+x+' 220v-40M'+(x+8)+' 220v-30','#3e8a3a',3)).join('')+F(330,262,.4,'joy','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'尺','#8a5a2c')),
援:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.56,'joy','reachR')+el(260,250,50,12,'#7cc8ff')+F(260,250,.36,'sad','up',{col:CB})+ln('M170 170L250 200','#8a5a2c',4)+bd(60,80,'扌','#2c8a45')+bd(340,80,'爰','#2f78b8')),
施:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+flag(80,140,1,'#e0604a')+F(180,262,.56,'joy','reachR')+[260,310].map((x,i)=>F(x,262,.3,'joy','up',{col:i?CB:CY})).join('')+tg(230,160,1,0,'<circle r="14" fill="#e5383b"/>')+bd(60,60,'方','#8a5a2c')+bd(340,80,'也','#2c8a45')),
井:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+well(170,256,1.4)+F(310,262,.5,'joy','reachL')+bd(340,80,'井','#2f78b8')),
鮮:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+fish(130,170,1.4,'#7cc8ff')+beast(250,240,.5,'sheep')+[1,2,3].map(i=>spark(60+i*60,100,10)).join('')+F(340,262,.3,'joy','up')+bd(60,240,'魚','#2f78b8')+bd(340,80,'羊','#999')),
監:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bowl(140,230,1)+F(280,262,.6,'base','reachL',{over:GLS})+eye(140,120,1)+bd(60,80,'臣','#2f78b8')+bd(340,80,'𠂉','#2c8a45')+bd(60,220,'皿','#2f78b8')),
審:()=>svg(sky('#eef3f8','#fbfdff')+ROOF()+gr(256)+[110,160,210].map((x,i)=>F(x,262,.26,'base','down',{col:[0,CB,CP][i]||undefined})+txt(x,190,String(i+1),14,'#2f78b8',700)).join('')+F(310,262,.44,'base','reachL',{over:GLS})+bd(60,60,'宀','#a03a2a')+bd(340,60,'番','#2f78b8')),
訴:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(140,262,.56,'sad','up')+bubble(150,120,'들어 주세요!',13)+podium(300,256)+gavel(300,150,.8)+bd(60,60,'言','#2f78b8')+bd(340,80,'斥','#e0604a'))
});
/* N1 Part 2 (韓岡影撃佐核融渉響阪) — 2026-12-13 */
Object.assign(S,{
韓:()=>svg(sky('#ffd9a8','#fff1e0',150)+sun(120,130,34)+gr(256)+tg(270,190,1.2,0,'<path d="M-40 -40L-20 -50L0 -40L20 -50L40 -40L36 40H-36Z" fill="#c9a27a" stroke="#8a5a2c" stroke-width="4"/>')+F(340,262,.3,'joy','waveL')+bd(60,80,'𠦝','#e0604a')+bd(270,80,'韋','#8a5a2c')),
岡:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,256,300,140,'#9ad07a')+ln('M60 70H340V100','#8a5a2c',5)+F(200,130,.36,'joy','up')+bd(40,180,'冂','#8a5a2c')+bd(340,180,'山','#3e8a3a')),
影:()=>svg(sky('#fff6dd','#fffaf2')+sun(70,70,28)+gr(256)+pa('M200 262L380 280L380 250Z','#c0b090',null,.6)+tg(300,262,.9,-80,'<ellipse rx="40" ry="20" fill="#bba" opacity=".6"/>')+F(190,262,.56,'joy','down')+bd(340,80,'景','#e0604a')+bd(60,200,'彡','#8a5a2c')),
撃:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+drum(170,210,1.4)+tg(240,150,1,-40,'<rect x="-4" y="-40" width="8" height="70" fill="#8a5a2c"/><circle cy="-40" r="10" fill="#a8723e"/>')+spark(170,160,14)+F(310,262,.5,'joy','reachL')+bd(60,60,'車','#2f78b8')+bd(200,60,'殳','#8a5a2c')+bd(340,80,'手','#2c8a45')),
佐:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(220,262,.56,'base','reachR',{over:OHAT})+F(120,262,.4,'joy','reachR',{col:CY})+tg(290,170,1,0,'<rect x="-20" y="-24" width="40" height="48" fill="#fff" stroke="#c9a27a" stroke-width="3"/>')+arrow(150,150,190,150,'#2c8a45')+bd(60,80,'亻','#2c8a45')+bd(340,80,'左','#2f78b8')),
核:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,170,1.6,0,'<circle r="40" fill="#e5383b" stroke="#a01a1a" stroke-width="4"/><path d="M0 -40V40" stroke="#fff" stroke-width="2"/><ellipse rx="12" ry="18" fill="#8a5a2c"/>')+beast(300,240,.4,'pig')+F(330,262,.3,'wow','up')+bd(60,80,'木','#8a5a2c')+bd(340,80,'亥','#d64f80')),
融:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(170,230,1.4)+flame(170,256,.5)+tg(170,170,1,0,'<path d="M-30 0Q-20 -20 0 -10Q20 0 30 -20V10H-30Z" fill="#bfe4ff" stroke="#7cc8ff" stroke-width="3"/>')+bug(250,140,.8)+F(320,262,.44,'wow','reachL')+bd(60,80,'鬲','#555')+bd(340,80,'虫','#3e8a3a')),
渉:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(200,'#7cc8ff')+[[100,220],[170,230],[240,220],[310,230]].map(p=>stone(p[0],p[1],.5)).join('')+F(170,214,.4,'joy','reachR',{hat:true})+bd(60,80,'氵','#2f78b8')+bd(340,80,'歩','#2c8a45')),
響:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,240,400,120,'#9ad07a')+gr(240,'#bfe7a6')+bell(200,120,1)+[0,1,2].map(i=>ci(200,120,40+i*24,'none','#ffd34d',3)).join('')+F(330,262,.4,'wow','up')+house(80,240,.4)+bd(60,80,'郷','#3e8a3a')+bd(340,80,'音','#b8862a')),
阪:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 256L400 120V300H0Z','#c9a27a','#8a6a3a')+F(200,200,.44,'sad','reachR',{rot:-18})+bd(60,80,'阝','#8a6a3a')+bd(340,80,'反','#2f78b8'))
});
/* N1 Part 3 (請攻崎督催及離摘郎振) — 2026-12-13 */
Object.assign(S,{
請:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(140,262,.56,'joy','down',{rot:20,arms:[[100,120,-30],[100,120,30]]})+bubble(150,100,'부탁해요~',14)+F(300,262,.44,'base','down',{col:CB})+bd(60,200,'言','#2f78b8')+bd(340,80,'青','#2f78b8')),
攻:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+bx(260,120,100,136,'#d0c0a0','#8a6a3a',4)+F(130,262,.56,'base','reachR',{over:HELM})+arrow(180,170,250,170,'#e5383b')+bd(60,80,'工','#555')+bd(200,80,'攵','#e0604a')),
崎:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V180L120 80L220 200L300 60L400 200V300Z','#a8a8b8','#777')+F(300,80,.3,'wow','up',{over:HELM})+bd(60,240,'山','#3e8a3a')+bd(340,240,'奇','#7a4fc0')),
督:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[90,150,210].map((x,i)=>F(x,262,.3,'base','reachR',{over:HELM,col:[0,CB,CY][i]||undefined})).join('')+F(310,262,.56,'base','reachL',{over:GLS})+eye(310,100,.8)+bd(60,80,'叔','#2c8a45')+bd(200,80,'目','#2f78b8')),
催:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+clock(310,90,30)+F(130,262,.5,'wow','reachR',{rot:-10})+F(230,262,.44,'base','reachR',{col:CB})+txt(200,90,'빨리빨리!',18,'#e0604a')+bd(60,80,'亻','#2c8a45')+bd(340,200,'崔','#3e8a3a')),
及:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(270,262,.44,'wow','reachR',{col:CY})+F(150,262,.5,'joy','reachR')+hand(220,170,1,0)+bd(60,80,'人','#2c8a45')+bd(340,80,'又','#2c8a45')),
離:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+nest(120,200,1)+bird(280,90,1.2,'#7cc8ff')+arrow(160,170,260,110,'#2f78b8')+F(330,262,.4,'sad','waveL')+bd(60,80,'离','#7a4fc0')+bd(200,60,'隹','#2f78b8')),
摘:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[90,140].map(x=>sprout(x,256,1.5)).join('')+tg(140,200,1,0,'<circle r="10" fill="#e5383b"/>')+F(260,262,.56,'joy','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'啇','#555')),
郎:()=>svg(sky('#e3f4ff','#fbfdff')+gr(240,'#bfe7a6')+house(80,240,.5)+F(210,262,.66,'joy','wide',{over:BAND})+star(330,90,16)+bd(340,180,'良','#2c8a45')+bd(60,80,'阝','#8a6a3a')),
振:()=>svg(sky('#1e2a5a','#3a4a8a')+[[80,60],[300,50],[200,40]].map(p=>star(p[0],p[1],8,'#ffd34d')).join('')+gr(256,'#2a3a6a')+F(200,262,.6,'joy','waveR',{col:CO})+[1,2].map(i=>ln('M'+(260+i*14)+' 150q10 -20 0 -40','#fff',3)).join('')+bd(60,200,'扌','#7ac06a')+bd(340,200,'辰','#ffd34d'))
});
/* N1 Part 4 (献維浜塁邦遣抗雄緊廃) — 2026-12-13 */
Object.assign(S,{
献:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+beast(110,240,.6,'dog')+tg(200,200,1,0,'<rect x="-28" y="-24" width="56" height="48" fill="#ff8fb0" stroke="#d64f80" stroke-width="4"/><path d="M0 -24V24M-28 0H28" stroke="#ffd34d" stroke-width="6"/>')+F(310,262,.5,'joy','up',{over:CROWN})+bd(60,80,'南','#e0604a')+bd(200,80,'犬','#8a5a2c')),
維:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+ln('M80 120L320 120M80 120L200 230M320 120L200 230','#b48ad8',5)+bird(200,100,1,'#7cc8ff')+F(330,262,.4,'joy','reachL')+bd(60,200,'糸','#7a4fc0')+bd(340,80,'隹','#2f78b8')),
浜:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(180,'#7cc8ff')+pa('M0 300V220Q200 190 400 220V300Z','#f0d090')+F(200,250,.5,'joy','up',{over:HELM})+shell(110,250,.8)+bd(60,80,'氵','#2f78b8')+bd(340,80,'兵','#2c8a45')),
塁:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1,2].map(r=>[0,1,2].map(c=>bx(110+c*50+r*25,210-r*40,48,40,'#c9b8a0','#8a7a5a',3)).join('')).join('')+flag(210,130,1,'#e5383b')+F(330,262,.36,'joy','up',{over:HELM})+bd(60,80,'田','#3e8a3a')+bd(60,220,'土','#8a6a3a')),
邦:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#bfe7a6')+[80,150,220].map(x=>house(x,240,.45)).join('')+[60,290].map(x=>sprout(x,240,1.6)).join('')+F(330,262,.4,'joy','waveL')+bd(60,80,'丰','#3e8a3a')+bd(340,80,'阝','#8a6a3a')),
遣:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(100,262,.5,'base','waveR',{over:OHAT})+[200,250,300].map((x,i)=>F(x,262,.3,'joy','reachR',{col:[CB,CP,CY][i]})).join('')+arrow(200,180,370,180,'#2f78b8')+bd(60,80,'辶','#555')+bd(340,80,'㠯','#2f78b8')),
抗:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(130,262,.5,'base','wide')+F(270,262,.5,'base','wide',{col:CB,flip:true})+arrow(180,150,220,150,'#e5383b')+arrow(220,170,180,170,'#2f78b8')+bd(60,80,'扌','#2c8a45')+bd(340,80,'亢','#555')),
雄:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(160,262,.66,'joy','up',{over:BAND})+bird(300,140,1.4,'#e0604a')+tg(300,108,1,0,'<path d="M-6 0L0 -14L6 0Z" fill="#e5383b"/>')+bd(60,80,'厷','#2c8a45')+bd(340,60,'隹','#e0604a')),
緊:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+sack(200,200,1.2)+ln('M150 170H250','#e5383b',6)+F(90,262,.44,'wow','reachR')+F(310,262,.44,'wow','reachL',{col:CB})+bd(60,60,'臣','#2f78b8')+bd(200,60,'又','#2c8a45')+bd(340,60,'糸','#e5383b')),
廃:()=>svg(sky('#d8d0c8','#ece8e4')+pa('M20 80H380V100H40V300H20Z','#a89080','#7a6a5a')+gr(256,'#b8a890')+tg(220,200,1,10,'<rect x="-70" y="-50" width="140" height="100" fill="#c8b8a0" stroke="#7a6a5a" stroke-width="3"/><path d="M-60 -40L20 40M0 -50L-30 20" stroke="#7a6a5a" stroke-width="3"/>')+F(330,262,.36,'sad','down')+bd(60,60,'广','#7a6a5a')+bd(200,60,'発','#e0604a'))
});
/* N1 Part 5 (江僚吉踏壊債儀継狙闘) — 2026-12-13 */
Object.assign(S,{
江:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V150H400V300Z','#9ad07a')+pa('M0 220Q200 180 400 210V260Q200 230 0 270Z','#7cc8ff')+boat(200,220,.6)+F(320,160,.36,'joy','up',{over:HELM})+bd(60,80,'氵','#2f78b8')+bd(340,80,'工','#555')),
僚:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+flame(200,200,.6)+[110,290].map((x,i)=>F(x,262,.44,'joy','reachR',{col:i?CB:undefined,flip:!!i})).join('')+bd(60,80,'亻','#7ac06a')+bd(340,80,'尞','#ffd34d')),
吉:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'joy','up',{over:OHAT})+[[90,90],[310,90]].map(p=>star(p[0],p[1],16)).join('')+txt(200,60,'대길!',22,'#e0604a',700)+bd(60,200,'士','#2a4a7a')+bd(340,200,'口','#d9302c')),
踏:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,220,.6,'joy','up',{rot:-8})+[[120,250],[280,250]].map(p=>el(p[0],p[1],18,8,'#8a6a3a')).join('')+bubble(320,110,'쿵쿵',14)+bd(60,80,'足','#2c8a45')+bd(60,200,'沓','#2f78b8')),
壊:()=>svg(sky('#d8d0c8','#ece8e4')+gr(256)+[[120,230,10],[170,220,-20],[150,190,30],[220,240,0]].map(p=>tg(p[0],p[1],1,p[2],'<rect x="-22" y="-14" width="44" height="28" fill="#c9b8a0" stroke="#8a7a5a" stroke-width="3"/>')).join('')+F(310,262,.5,'wow','up')+bd(60,80,'土','#8a6a3a')+bd(340,80,'褱','#7a4fc0')),
債:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(150,262,.56,'sad','down')+paper(230,100,110,120)+coin(285,190,14)+txt(285,130,'-₩',18,'#e5383b',700)+bd(60,80,'亻','#2c8a45')+bd(340,240,'責','#e5383b')),
儀:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(150,262,.56,'base','down',{rot:30,over:OHAT})+F(280,262,.5,'base','down',{rot:30,col:CB,over:OHAT})+bd(60,80,'亻','#2c8a45')+bd(340,80,'義','#2f78b8')),
継:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+ln('M60 170H180','#b48ad8',6)+ln('M220 170H340','#b48ad8',6)+tg(200,170,1,0,'<path d="M-20 -10Q0 10 20 -10M-20 10Q0 -10 20 10" stroke="#e5383b" stroke-width="5" fill="none"/>')+F(80,262,.4,'joy','reachR')+F(330,262,.4,'joy','reachL',{col:CV})+bd(60,80,'糸','#7a4fc0')+bd(340,80,'㡭','#e5383b')),
狙:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(110,240,.6,'dog')+F(190,262,.5,'base','reachR',{over:GLS})+target(320,160,40)+ln('M220 170L280 160','#e5383b',2)+bd(60,80,'犭','#555')+bd(200,80,'且','#8a5a2c')),
闘:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(60,60,280,30,'#c98b4f','#8a5a2c',4)+[[130,'reachR',0],[270,'reachL',CB]].map(p=>F(p[0],262,.5,'base',p[1],{col:p[2]||undefined,over:BAND})+ci(p[0]+(p[1]=='reachR'?60:-60),180,16,'#e5383b')).join('')+bolt(200,150,.6)+bd(40,140,'門','#8a5a2c')+bd(200,240,'豆','#8a5a2c')+bd(360,140,'寸','#2c8a45'))
});
/* N1 Part 6 (葬避逮迫惑崩聴脱患締) — 2026-12-13 */
Object.assign(S,{
葬:()=>svg(sky('#eef3f8','#fbfdff')+gr(256,'#bfe7a6')+pa('M120 256Q200 170 280 256Z','#9ad07a','#5a9a4a')+[150,200,250].map(x=>tg(x,232,1,0,'<circle r="8" fill="#fff"/><circle r="3" fill="#ffd34d"/>')).join('')+F(330,262,.4,'sad','down',{arms:[[100,140,-20],[100,140,20]]})+bd(60,80,'艹','#3e8a3a')+bd(200,80,'死','#777')+bd(60,200,'廾','#2c8a45')),
避:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+ball(150,150,24)+arrow(80,150,130,150,'#e5383b')+F(260,262,.5,'wow','reachR',{rot:15})+bd(60,80,'辶','#555')+bd(340,80,'辟','#2a4a7a')),
逮:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(160,262,.5,'joy','reachR')+tg(270,200,1,0,'<circle r="20" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/>')+hand(240,190,1,0)+bd(60,80,'辶','#555')+bd(340,80,'隶','#2c8a45')),
迫:()=>svg(sky('#ececf4','#fbfbff')+road(240)+tg(100,180,1.4,0,'<circle r="40" fill="#bbb" stroke="#777" stroke-width="4"/>')+arrow(150,180,220,180,'#e5383b')+F(300,262,.5,'wow','up')+bd(60,80,'辶','#555')+bd(340,80,'白','#999')),
惑:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'wow','down')+[[110,90],[200,60],[290,90]].map(p=>txt(p[0],p[1],'?',28,'#7a4fc0',700)).join('')+arrow(120,170,80,140,'#2f78b8')+arrow(280,170,320,140,'#e0604a')+bd(60,200,'或','#7a4fc0')+bd(340,200,'心','#e0604a')),
崩:()=>svg(sky('#e3f4ff','#fbfdff')+mt(150,256,240,180,'#a8a8b8')+[[250,200],[280,230],[300,180]].map(p=>stone(p[0],p[1],.4)).join('')+F(350,262,.3,'wow','up')+bd(60,80,'山','#3e8a3a')+bd(340,80,'朋','#2f78b8')),
聴:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'joy','down')+ear(90,150,1.2)+[1,2].map(i=>note(260+i*40,90,24,'#3e8a3a','♪')).join('')+bd(60,60,'耳','#d64f80')+bd(340,200,'徳','#2c8a45')),
脱:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'joy','up')+tg(270,140,1,30,'<path d="M-30 -20L-10 -26L0 -16L10 -26L30 -20L40 0L24 4V34H-24V4L-40 0Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/>')+arrow(200,140,240,130,'#2f78b8')+bd(60,80,'月','#d64f80')+bd(340,220,'兑','#2f78b8')),
患:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down')+tg(290,90,1,0,'<path d="M0 -40V40" stroke="#8a5a2c" stroke-width="4"/><circle cy="-20" r="10" fill="#bba"/><circle cy="10" r="10" fill="#bba"/>')+cloud(110,80,.5,'#888')+bd(60,200,'串','#8a5a2c')+bd(340,200,'心','#e0604a')),
締:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(170,170,1.4,0,'<rect x="-40" y="-30" width="80" height="60" fill="#e8b878" stroke="#a8723e" stroke-width="4"/><path d="M-40 0H40M0 -30V30" stroke="#e5383b" stroke-width="6"/><path d="M0 0l-14 -14M0 0l14 -14" stroke="#e5383b" stroke-width="5"/>')+F(300,262,.5,'base','reachL',{over:CROWN})+bd(60,80,'糸','#e5383b')+bd(340,80,'帝','#b8862a'))
});
/* N1 Part 7 (執房撤削措載陣為抑奈) — 2026-12-13 */
Object.assign(S,{
執:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(160,262,.6,'base','down',{arms:[[110,150,0],[90,150,0]]})+ball(160,170,24)+[1,2].map(i=>ln('M'+(120+i*20)+' 150v40','#555',2)).join('')+bd(60,80,'幸','#2f78b8')+bd(340,80,'丸','#e0604a')),
房:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,80,240,176,'#fff8e8','#8a5a2c',4)+door(130,256,.7)+bed(250,240,.7)+F(250,226,.3,'zz','down')+bd(40,60,'戸','#8a5a2c')+bd(360,60,'方','#8a5a2c')),
撤:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(150,220,1,0,'<path d="M-50 0L0 -60L50 0Z" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/>')+arrow(200,200,280,200,'#555')+F(320,262,.5,'base','reachL',{over:HELM})+bd(40,80,'扌','#2c8a45')+bd(200,80,'育','#2c8a45')+bd(360,80,'攵','#e0604a')),
削:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,180,1.2,30,'<rect x="-8" y="-60" width="16" height="100" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/><path d="M-8 40L0 60L8 40Z" fill="#e8b878"/>')+knife(220,200,.8,0)+[240,260,280].map(x=>tg(x,250,1,20,'<path d="M0 0q6 -10 12 0" stroke="#e8b878" stroke-width="3" fill="none"/>')).join('')+F(330,262,.4,'joy','reachL')+bd(60,80,'肖','#2f78b8')+bd(340,80,'刂','#777')),
措:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,190,200,20,'#c98b4f','#8a5a2c',3)+[110,170,230].map((x,i)=>bx(x,160,40,30,['#ffd0e0','#bfe4ff','#fff4b0'][i],'#8a5a2c',3)).join('')+F(320,262,.5,'base','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'昔','#8a6a3a')),
載:()=>svg(sky('#e3f4ff','#fbfdff')+road(250)+car(180,240,1.1,'#2f78b8')+[150,190].map(x=>sack(x,190,.5)).join('')+F(330,262,.4,'joy','reachL')+bd(60,80,'𢦏','#777')+bd(340,80,'車','#2f78b8')),
陣:()=>svg(sky('#eef7ee','#fbfdfb')+mt(80,256,160,120,'#9ad07a')+gr(256)+[200,250,300].map((x,i)=>tg(x,240,1,0,'<path d="M-24 0L0 -40L24 0Z" fill="'+['#ff8fb0','#7cc8ff','#ffd34d'][i]+'" stroke="#555" stroke-width="3"/>')).join('')+F(350,262,.3,'base','up',{over:HELM})+bd(60,80,'阝','#8a6a3a')+bd(250,80,'車','#2f78b8')),
為:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+elephant(160,240,1)+F(300,262,.5,'joy','reachL',{hat:true})+hand(240,150,1,0)+bd(340,80,'為','#7a4fc0')),
抑:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+tg(200,200,1,0,'<rect x="-40" y="-20" width="80" height="60" fill="#e8b878" stroke="#a8723e" stroke-width="4"/>')+tg(200,150,1,0,'<path d="M-30 0Q0 -30 30 0" stroke="#7ac06a" stroke-width="14" fill="none"/>')+F(320,262,.5,'base','reachL')+arrow(200,100,200,140,'#e5383b')+bd(60,80,'扌','#2c8a45')+bd(340,80,'卬','#2f78b8')),
奈:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'wow','wide')+txt(200,70,'어찌하나?',20,'#7a4fc0')+bd(60,200,'大','#2c8a45')+bd(340,200,'示','#a03a2a'))
});
/* N1 Part 8 (択秀徴弾償拠拒刑塚致) — 2026-12-13 */
Object.assign(S,{
択:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[100,170,240].map((x,i)=>ci(x,180,22,['#e5383b','#ffd34d','#7ac06a'][i],'#555',3)).join('')+hand(170,130,1,0)+F(330,262,.44,'base','reachL',{over:GLS})+bd(60,80,'扌','#2c8a45')+bd(340,80,'尺','#8a5a2c')),
秀:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[80,120,200,240].map(x=>grain(x,256,.9)).join('')+grain(160,256,1.6)+star(160,70,16)+F(320,262,.44,'wow','up')+bd(60,80,'禾','#b8862a')+bd(340,80,'乃','#2c8a45')),
徴:()=>svg(sky('#eef3f8','#fbfdff')+mt(260,256,240,140,'#9ad07a')+road(250)+F(120,262,.5,'base','waveR',{over:CROWN})+bubble(130,130,'모여라!',14)+bd(40,180,'彳','#555')+bd(260,90,'山','#3e8a3a')+bd(360,180,'攵','#e0604a')),
弾:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bow2(120,170,1)+ball(250,140,16)+arrow(150,170,230,145,'#e0604a')+F(330,262,.44,'wow','up')+bd(60,80,'弓','#8a5a2c')+bd(340,80,'単','#2f78b8')),
償:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'sad','reachR',{rot:15})+[0,1,2].map(i=>coin(210,230-i*16,18)).join('')+F(310,262,.44,'base','reachL',{col:CB})+bd(60,80,'亻','#2c8a45')+bd(340,80,'賞','#b8862a')),
拠:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+flag(200,200,1.4,'#e5383b')+house(200,256,.5)+F(320,262,.5,'joy','reachL')+bd(60,80,'扌','#2c8a45')+bd(60,200,'処','#8a5a2c')),
拒:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(220,262,.66,'base','waveL',{over:'<path d="M40 60L60 80M60 60L40 80" stroke="#e5383b" stroke-width="6"/>'})+tg(90,180,1,0,'<rect x="-24" y="-20" width="48" height="40" fill="#e8b878" stroke="#a8723e" stroke-width="3"/>')+txt(320,90,'싫어!',20,'#e5383b')+bd(60,80,'扌','#2c8a45')+bd(340,200,'巨','#2f78b8')),
刑:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+podium(150,256)+gavel(150,160,1)+F(310,262,.44,'sad','down',{col:CB})+bd(60,80,'开','#555')+bd(340,80,'刂','#777')),
塚:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256,'#bfe7a6')+pa('M90 256Q200 140 310 256Z','#9ad07a','#5a9a4a')+[150,250].map(x=>sprout(x,230,.8)).join('')+F(350,262,.3,'base','down')+bd(60,80,'土','#8a6a3a')+bd(340,80,'冢','#3e8a3a')),
致:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(120,262,.5,'joy','reachR',{hat:true})+arrow(160,190,290,190,'#2f78b8')+flag(330,190,1,'#3e8a3a')+bd(60,80,'至','#2f78b8')+bd(340,80,'攵','#e0604a'))
});
const deer=(x,y,s)=>tg(x,y,s,0,'<ellipse cx="0" cy="-40" rx="40" ry="22" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/><rect x="-30" y="-22" width="7" height="22" fill="#8a5a2c"/><rect x="22" y="-22" width="7" height="22" fill="#8a5a2c"/><circle cx="40" cy="-66" r="14" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/><path d="M36 -80L30 -104M30 -96L20 -100M46 -80L52 -104M52 -96L62 -100" stroke="#8a5a2c" stroke-width="4"/><circle cx="-10" cy="-44" r="3" fill="#fff"/><circle cx="10" cy="-36" r="3" fill="#fff"/><circle cx="44" cy="-68" r="2.5" fill="#333"/>');
const cam=(x,y,s)=>tg(x,y,s,0,'<rect x="-36" y="-22" width="72" height="44" rx="8" fill="#555" stroke="#333" stroke-width="3"/><circle r="14" fill="#bfe4ff" stroke="#333" stroke-width="4"/><rect x="-26" y="-30" width="16" height="8" fill="#333"/>');
/* N1 Part 9 (繰尾描鈴盤項喪伴懸契) — 2026-12-13 */
Object.assign(S,{
繰:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+spool(160,180,1.4)+ln('M180 160Q260 100 300 160','#b48ad8',4)+[[240,90],[280,70]].map(p=>bird(p[0],p[1],.5,'#7cc8ff')).join('')+F(310,262,.44,'joy','reachL')+bd(60,80,'糸','#7a4fc0')+bd(340,200,'喿','#2f78b8')),
尾:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+cat(150,250,1.2,'#e8a050')+tg(220,200,1,0,'<path d="M0 0Q40 -40 20 -80" stroke="#e8a050" stroke-width="12" fill="none" stroke-linecap="round"/>')+F(320,262,.44,'wow','reachL')+bd(60,80,'尸','#a03a2a')+bd(340,80,'毛','#8a5a2c')),
描:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(90,80,150,130,'#fff','#c9a27a',5)+sprout(165,190,1.2)+brush(250,150,1,-30)+F(310,262,.5,'joy','reachL')+bd(60,240,'扌','#2c8a45')+bd(340,80,'苗','#3e8a3a')),
鈴:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+ln('M200 30V80','#e5383b',4)+bell(200,140,1.4)+[1,2].map(i=>ln('M'+(250+i*14)+' 120q10 -20 0 -40','#ffd34d',3)).join('')+F(320,262,.44,'joy','up')+bd(60,80,'金','#b8862a')+bd(60,200,'令','#d64f80')),
盤:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+el(180,200,110,30,'#c98b4f','#8a5a2c',5)+[140,180,220].map((x,i)=>ci(x,190,12,['#e5383b','#ffd34d','#7ac06a'][i])).join('')+F(330,262,.44,'joy','reachL')+bd(60,80,'般','#8a5a2c')+bd(60,240,'皿','#2f78b8')),
項:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+paper(80,70,170,170)+[0,1,2].map(i=>txt(100,110+i*40,String(i+1)+'.',16,'#2f78b8',700)).join('')+F(320,262,.5,'base','reachL',{over:GLS})+bd(340,80,'工','#555')+bd(340,180,'頁','#7a4fc0')),
喪:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down',{over:SCARF})+drop(160,180,.6)+tg(320,150,1,20,'<path d="M-24 -20L-8 -24L0 -16L8 -24L24 -20L28 0L16 2V22H-16V2L-28 0Z" fill="#999" stroke="#666" stroke-width="3"/>')+bd(60,80,'十','#555')+bd(60,200,'口','#d9302c')+bd(340,80,'衣','#777')),
伴:()=>svg(sky('#fff0f5','#fffafc')+road(240)+F(150,262,.5,'joy','reachR')+F(250,262,.5,'joy','reachL',{col:CP})+heart(200,110,.9)+bd(60,80,'亻','#2c8a45')+bd(340,80,'半','#d64f80')),
懸:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+ln('M60 60H340','#8a5a2c',6)+ln('M200 60V130','#b48ad8',3)+F(200,200,.4,'wow','up',{rot:5})+house(80,256,.4)+heart(320,140,.8)+bd(60,140,'県','#3e8a3a')+bd(320,80,'系','#7a4fc0')+bd(340,220,'心','#e0604a')),
契:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(120,110,140,120,'#fff8e8','#c9a27a',4)+ln('M140 140h100M140 170h80','#bbb',3)+knife(260,170,.7,-40)+ci(220,205,12,'#e5383b')+F(330,262,.4,'joy','reachL',{over:OHAT})+bd(60,80,'丰','#3e8a3a')+bd(60,200,'刀','#777')+bd(340,80,'大','#2c8a45'))
});
/* N1 Part 10 (掲躍棄邸籍還慮枠露沖) — 2026-12-13 */
Object.assign(S,{
掲:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M200 256V60','#8a5a2c',6)+bx(130,60,140,80,'#fff','#2f78b8',4)+txt(200,108,'공지!',18,'#2f78b8',700)+F(300,262,.5,'joy','up')+bd(60,80,'扌','#2c8a45')+bd(60,200,'曷','#8a5a2c')),
躍:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,170,.56,'joy','up',{rot:-10})+ln('M170 250q30 -10 60 0','#ccc',3)+bird(320,90,.8,'#e0604a')+bd(60,80,'足','#2c8a45')+bd(340,200,'翟','#e0604a')),
棄:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(290,220,1,0,'<path d="M-30 -40H30L24 36H-24Z" fill="#9aa8b8" stroke="#556" stroke-width="4"/>')+F(140,262,.56,'base','reachR')+tg(230,140,1,40,'<rect x="-6" y="-40" width="12" height="80" fill="#a8723e"/>')+arrow(240,160,280,190,'#555')+bd(60,60,'𠫓','#d64f80')+bd(200,60,'廾','#2c8a45')+bd(340,80,'木','#8a5a2c')),
邸:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M60 140L200 70L340 140Z','#2a4a7a')+bx(80,140,240,116,'#fff4e0','#8a5a2c',4)+[120,280].map(x=>bx(x-20,160,40,40,'#bfe4ff','#8a5a2c',3)).join('')+door(200,256,.6)+tree(40,256,.6)+bd(60,60,'氐','#2f78b8')+bd(360,60,'阝','#8a6a3a')),
籍:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+book(150,170,1.4)+ln('M100 130h100','#bbb',2)+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,60,'竹','#3e8a3a')+bd(200,60,'耒','#8a5a2c')+bd(340,80,'昔','#8a6a3a')),
還:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+pa('M100 180Q200 60 300 180','none','#2f78b8')+arrow(290,170,300,190,'#2f78b8')+house(80,230,.5)+F(300,262,.44,'joy','waveL',{hat:true})+bd(60,80,'辶','#555')+bd(340,80,'睘','#7a4fc0')),
慮:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'base','down',{over:GLS})+bubble(200,90,'음…',16)+tg(320,170,1,0,'<circle r="26" fill="#ffb36b" stroke="#c0603a" stroke-width="3"/><path d="M-20 -10h10M10 -10h10M-14 6h28" stroke="#333" stroke-width="3"/>')+bd(60,200,'虍','#e0a050')+bd(60,80,'思','#e0604a')),
枠:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(90,80,180,150,'none','#a8723e',14)+F(180,226,.4,'joy','wide')+F(330,262,.36,'joy','reachL',{col:CB})+bd(40,60,'木','#8a5a2c')+bd(360,60,'卆','#2c8a45')),
露:()=>svg(sky('#e3f4ff','#fbfdff')+road(250)+[90,150,210].map(x=>sprout(x,240,1.2)).join('')+[[100,200],[160,195],[220,200]].map(p=>drop(p[0],p[1],.5)).join('')+F(320,262,.44,'wow','reachL')+bd(60,80,'雨','#2f78b8')+bd(340,80,'路','#555')),
沖:()=>svg(sky('#bfe4ff','#e8f6ff',130)+water(150,'#5a9ad8')+boat(200,170,1)+F(200,156,.3,'joy','up')+pa('M0 300V260Q100 240 200 260V300Z','#f0d090')+bd(60,80,'氵','#2f78b8')+bd(340,80,'中','#e0604a'))
});
/* N1 Part 11 (緩需購充跡貢鹿却端獲) — 2026-12-13 */
Object.assign(S,{
緩:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+ln('M80 150Q200 230 320 150','#b48ad8',5)+F(200,210,.44,'zz','down')+zz(280,100,1)+bd(60,80,'糸','#7a4fc0')+bd(340,80,'爰','#2f78b8')),
需:()=>svg(sky('#a8b8c8','#d8e0e8')+cloud(200,60,1,'#999')+rain(80,120)+gr(256)+F(200,262,.6,'joy','up',{over:'<path d="M40 40Q100 -20 160 40Z" fill="#ff8fb0" stroke="#d64f80" stroke-width="3"/>'})+txt(320,170,'필요해!',16,'#2f78b8')+bd(60,200,'雨','#2f78b8')+bd(340,230,'而','#555')),
購:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bag(150,220,1.2)+coin(230,170,16)+F(310,262,.5,'joy','reachL')+bd(60,80,'貝','#b8862a')+bd(340,80,'冓','#8a5a2c')),
充:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,170,1.2,0,'<rect x="-50" y="-30" width="100" height="60" rx="8" fill="#fff" stroke="#555" stroke-width="4"/><rect x="50" y="-10" width="10" height="20" fill="#555"/><rect x="-44" y="-24" width="88" height="48" fill="#7ac06a"/>')+bolt(160,100,.5)+F(310,262,.5,'joy','up')+bd(60,80,'亠','#555')+bd(60,240,'厶','#7a4fc0')+bd(340,80,'儿','#2c8a45')),
跡:()=>svg(sky('#f6fbff','#ffffff')+gr(256,'#eef4fa')+[[80,240],[120,220],[160,240],[200,220],[240,240]].map(p=>el(p[0],p[1],8,6,'#8a6a3a')).join('')+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,80,'足','#2c8a45')+bd(200,80,'亦','#d64f80')),
貢:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(120,262,.5,'base','reachR',{rot:20})+tg(200,200,1,0,'<rect x="-30" y="-14" width="60" height="28" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/>')+[185,215].map(x=>coin(x,180,10)).join('')+F(300,262,.56,'joy','down',{over:CROWN})+bd(60,80,'工','#555')+bd(340,80,'貝','#b8862a')),
鹿:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(60,256,.8)+deer(190,250,1.4)+F(330,262,.4,'wow','reachL')+bd(340,80,'鹿','#8a5a2c')),
却:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(140,262,.56,'base','waveR',{over:'<path d="M40 60L60 80M60 60L40 80" stroke="#e5383b" stroke-width="6"/>'})+env(260,150,.8)+arrow(230,190,320,190,'#e5383b')+bd(60,80,'去','#2f78b8')+bd(340,80,'卩','#2c8a45')),
端:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V200H280V300Z','#c9a27a','#8a6a3a')+pa('M280 200V300H400V200Z','#bfe4ff')+F(260,206,.44,'wow','up')+sprout(100,200,1)+bd(60,80,'立','#2f78b8')+bd(340,80,'耑','#3e8a3a')),
獲:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(100,240,.6,'dog')+net(180,140,90,90)+fish(225,190,.8,'#7cc8ff')+F(330,262,.44,'joy','up')+bd(60,80,'犭','#555')+bd(340,80,'蒦','#3e8a3a'))
});
/* N1 Part 12 (併徹埼衝焦奪浦析譲称) — 2026-12-13 */
Object.assign(S,{
併:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[0,1].map(i=>bx(100+i*100,130,90,90,['#ffd0e0','#bfe4ff'][i],'#555',3)).join('')+ln('M190 175h20','#2c8a45',8)+F(320,262,.44,'joy','reachL')+bd(60,80,'亻','#2c8a45')+bd(200,80,'并','#2f78b8')),
徹:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(320,60,24)+gr(256,'#2a3a6a')+bx(80,190,180,20,'#c98b4f','#8a5a2c',3)+book(170,180,.7)+lamp(240,170,.5)+F(150,262,.5,'base','down',{col:CO,over:GLS})+bd(40,80,'彳','#bfe4ff')+bd(200,80,'育','#7ac06a')+bd(360,170,'攵','#ff8fb0')),
埼:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(200,'#7cc8ff')+pa('M0 300V200L240 180L320 220L240 260L0 270Z','#c9a27a','#8a6a3a')+F(280,224,.34,'wow','reachR')+bd(60,80,'土','#8a6a3a')+bd(340,80,'奇','#7a4fc0')),
衝:()=>svg(sky('#ececf4','#fbfbff')+road(240)+tg(120,200,1,0,'<rect x="-40" y="-30" width="80" height="60" fill="#777" stroke="#444" stroke-width="3"/>')+bolt(190,170,.7)+F(270,262,.5,'wow','wide',{rot:15})+bd(60,80,'行','#555')+bd(340,80,'重','#2f78b8')),
焦:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bird(180,150,1.4,'#7cc8ff')+flame(180,230,.7)+ln('M220 120q10 -20 0 -40','#999',3)+F(320,262,.44,'wow','reachL')+bd(60,80,'隹','#2f78b8')+bd(60,220,'灬','#e0604a')),
奪:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bird(270,110,1.2,'#e0604a')+tg(270,140,1,0,'<circle r="10" fill="#e5383b"/>')+F(150,262,.56,'sad','up')+arrow(180,150,250,120,'#e5383b')+bd(60,80,'大','#2c8a45')+bd(340,60,'隹','#e0604a')+bd(340,200,'寸','#2c8a45')),
浦:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(190,'#7cc8ff')+pa('M0 300V230Q200 200 400 230V300Z','#f0d090')+[60,320].map(x=>sprout(x,230,1)).join('')+boat(200,190,.5)+F(200,236,.36,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'甫','#3e8a3a')),
析:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,220,1,0,'<rect x="-40" y="-30" width="34" height="60" fill="#e8b878" stroke="#a8723e" stroke-width="3"/><rect x="6" y="-30" width="34" height="60" fill="#e8b878" stroke="#a8723e" stroke-width="3"/>')+axe(200,140,1,-30)+F(320,262,.44,'base','reachL',{over:GLS})+bd(60,80,'木','#8a5a2c')+bd(340,80,'斤','#777')),
譲:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(200,180,1,0,'<rect x="-20" y="-30" width="40" height="60" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/>')+F(110,262,.5,'joy','waveR')+F(290,262,.5,'joy','down',{col:CO,over:GLS})+bubble(110,140,'먼저 앉으세요',12)+bd(60,60,'言','#2f78b8')+bd(340,80,'襄','#2c8a45')),
称:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+grain(90,256,1.2)+F(170,262,.5,'joy','reachR')+F(290,262,.5,'joy','up',{col:CB})+bubble(290,140,'최고야!',14)+bd(60,80,'禾','#b8862a')+bd(340,80,'尔','#2f78b8'))
});
/* N1 Part 13 (挑誘紛促慎控握俊渋銃) — 2026-12-13 */
Object.assign(S,{
挑:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(140,262,.56,'base','reachR',{over:BAND})+F(290,262,.5,'wow','reachL',{col:CB})+bubble(140,130,'덤벼!',14)+spark(220,120,10)+bd(60,80,'扌','#2c8a45')+bd(340,80,'兆','#e0604a')),
誘:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.5,'joy','waveR')+bubble(140,130,'같이 가자~',13)+tg(200,190,1,0,'<circle r="14" fill="#ff8fb0"/>')+F(300,262,.44,'wow','reachL',{col:CY})+bd(60,80,'言','#2f78b8')+bd(340,80,'秀','#b8862a')),
紛:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[0,1,2].map(i=>ln('M'+(80+i*30)+' 90Q200 '+(260-i*40)+' '+(320-i*20)+' 100',['#ff8fb0','#7cc8ff','#ffd34d'][i],4)).join('')+F(200,262,.44,'wow','wide')+bd(60,200,'糸','#7a4fc0')+bd(340,200,'分','#2f78b8')),
促:()=>svg(sky('#fff6e6','#fffaf2')+road(240)+F(150,262,.5,'base','reachR')+F(260,262,.44,'wow','reachR',{col:CY})+hand(210,170,1,0)+txt(260,120,'얼른!',16,'#e0604a')+bd(60,80,'亻','#2c8a45')+bd(340,80,'足','#2c8a45')),
慎:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(200,170,1,0,'<rect x="-40" y="-30" width="80" height="60" fill="#bfe4ff" stroke="#2f78b8" stroke-width="3"/><path d="M-30 30L30 -30" stroke="#fff" stroke-width="4"/>')+F(120,262,.5,'base','reachR',{over:GLS})+heart(310,120,.8)+bd(60,80,'忄','#e0604a')+bd(340,200,'真','#2f78b8')),
控:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(220,120,120,136,'#fff','#c9a27a',4)+F(130,262,.5,'base','reachR')+ln('M170 170L220 170','#8a5a2c',3)+bd(60,80,'扌','#2c8a45')+bd(280,90,'空','#2f78b8')),
握:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+house(330,256,.5)+F(140,262,.5,'joy','reachR')+F(240,262,.5,'joy','reachL',{col:CP})+tg(190,180,1,0,'<circle r="14" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/>')+bd(60,80,'扌','#2c8a45')+bd(330,80,'屋','#a03a2a')),
俊:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','up',{over:GLS})+[[90,90],[310,90]].map(p=>star(p[0],p[1],14)).join('')+bd(60,200,'亻','#2c8a45')+bd(340,200,'夋','#2c8a45')),
渋:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(130,180,1.4,0,'<circle r="26" fill="#e8a050" stroke="#a8603a" stroke-width="3"/><path d="M-6 -26L0 -36L10 -30" stroke="#5a9a4a" stroke-width="4" fill="none"/>')+F(280,262,.6,'sad','down',{over:'<path d="M80 110q20 -10 40 0" stroke="#333" stroke-width="4" fill="none"/>'})+bd(60,80,'氵','#2f78b8')+bd(340,80,'止','#2c8a45')),
銃:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(160,170,1.4,0,'<rect x="-40" y="-14" width="70" height="22" rx="6" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/><rect x="-36" y="4" width="18" height="30" rx="4" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>')+[1,2,3].map(i=>drop(220+i*24,160,.5)).join('')+F(320,262,.44,'wow','up')+txt(160,100,'물총',16,'#2f78b8')+bd(60,80,'金','#b8862a')+bd(60,220,'充','#3e8a3a'))
});
/* N1 Part 14 (携診託撮侵括掛駆透津) — 2026-12-13 */
Object.assign(S,{
携:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(160,262,.56,'joy','reachR',{hat:true})+bag(230,200,.7)+bird(160,100,.6,'#7cc8ff')+bd(60,80,'扌','#2c8a45')+bd(240,80,'隹','#2f78b8')+bd(340,80,'乃','#2c8a45')),
診:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(130,262,.5,'base','reachR',{over:STETH})+F(280,262,.5,'base','down',{col:CB})+bubble(130,130,'어디 볼까요',13)+bd(60,60,'言','#2f78b8')+bd(340,80,'㐱','#d64f80')),
託:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(120,262,.5,'joy','reachR')+sprout(200,220,1)+pot(200,240,.5)+F(290,262,.5,'joy','reachL',{col:CB})+bubble(120,140,'부탁해!',13)+bd(60,60,'言','#2f78b8')+bd(340,80,'乇','#3e8a3a')),
撮:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+cam(150,170,1.4)+spark(200,120,14)+F(300,262,.5,'joy','wide',{col:CY})+bd(60,80,'扌','#2c8a45')+bd(340,80,'最','#e0604a')),
侵:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+wall(60,140,140,116)+F(260,262,.5,'base','reachL',{flip:true})+arrow(240,170,210,170,'#e5383b')+bd(60,80,'亻','#2c8a45')+bd(200,80,'冖','#999')+bd(340,80,'又','#2c8a45')),
括:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[150,170,190,210].map(x=>ln('M'+x+' 120V240','#a8723e',8)).join('')+ln('M140 180H220','#e5383b',6)+F(310,262,.5,'joy','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'舌','#d64f80')),
掛:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M60 70H260','#8a5a2c',5)+[110,200].map(x=>ln('M'+x+' 70V90','#555',3)+SH(x,130,.4,x>150?'#ffd34d':'#7cc8ff')).join('')+F(310,262,.5,'joy','reachL')+bd(60,200,'扌','#2c8a45')+bd(340,80,'圭','#8a6a3a')),
駆:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(200,240,1.1,'horse')+F(200,150,.3,'joy','up',{hat:true})+[60,90].map(x=>ln('M'+x+' 220h30','#ccc',3)).join('')+bd(340,80,'馬','#8a5a2c')+bd(60,80,'区','#8a5a2c')),
透:()=>svg(sky('#f6fbff','#ffffff')+gr(256)+tg(180,170,1.2,0,'<rect x="-60" y="-70" width="120" height="140" fill="#bfe4ff" stroke="#7cc8ff" stroke-width="4" opacity=".5"/>')+F(180,226,.36,'joy','up')+F(320,262,.4,'wow','reachL')+bd(60,80,'辶','#555')+bd(340,80,'秀','#b8862a')),
津:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(200,'#7cc8ff')+pa('M0 300V210H160V300Z','#c98b4f','#8a5a2c')+boat(260,200,.8)+F(100,214,.4,'joy','waveR')+bd(60,80,'氵','#2f78b8')+bd(340,80,'聿','#2a4a7a'))
});
/* N1 Part 15 (稲裂敏是排裕堅芝綱扱) — 2026-12-13 */
Object.assign(S,{
稲:()=>svg(sky('#fff6dd','#fffaf2')+field(30,190,340,66)+[70,120,170,220,270].map(x=>grain(x,240,1)).join('')+F(330,226,.4,'joy','reachL',{hat:true})+bd(60,80,'禾','#b8862a')+bd(340,80,'舀','#8a5a2c')),
裂:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+SH(170,160,1.4,'#7cc8ff')+ln('M170 110l-10 30l14 20l-10 30','#fff',6)+F(320,262,.5,'wow','up')+bd(60,80,'列','#2f78b8')+bd(60,220,'衣','#2f78b8')),
敏:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,220,.56,'joy','reachR',{rot:-10})+[0,1,2].map(i=>ln('M'+(80+i*10)+' '+(160+i*20)+'h50','#ccc',3)).join('')+bug(330,150,1)+bd(60,80,'毎','#2f78b8')+bd(340,240,'攵','#e0604a')),
是:()=>svg(sky('#fff6dd','#fffaf2')+sun(200,60,30)+gr(256)+F(200,262,.66,'joy','down')+ci(320,140,30,'none','#3e8a3a',7)+bd(60,80,'日','#e0604a')+bd(60,200,'正','#2a4a7a')),
排:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(140,262,.56,'base','reachR')+tg(250,210,1,0,'<rect x="-30" y="-30" width="60" height="60" fill="#e8b878" stroke="#a8723e" stroke-width="3"/>')+arrow(290,210,360,210,'#555')+bd(60,80,'扌','#2c8a45')+bd(340,80,'非','#e5383b')),
裕:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,256,400,150,'#9ad07a')+pa('M140 256L200 150L260 256Z','#bfe7a6')+F(200,262,.6,'joy','wide',{over:SCARF})+bd(60,80,'衤','#2f78b8')+bd(340,80,'谷','#3e8a3a')),
堅:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+wall(80,120,200,136)+F(330,262,.44,'base','reachL',{over:HELM})+bd(60,80,'臣','#2f78b8')+bd(180,80,'又','#2c8a45')+bd(340,140,'土','#8a6a3a')),
芝:()=>svg(sky('#e3f4ff','#fbfdff')+gr(230,'#7ac06a')+[60,100,140,180,220,260,300,340].map(x=>ln('M'+x+' 230l-4 -12M'+x+' 230l4 -12','#3e8a3a',3)).join('')+F(200,236,.5,'joy','up')+bd(60,80,'艹','#3e8a3a')+bd(340,80,'之','#2c8a45')),
綱:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,256,200,120,'#9ad07a')+ln('M40 200H360','#a8723e',10)+F(80,262,.4,'base','reachR',{over:BAND})+F(320,262,.4,'base','reachL',{col:CB,over:BAND})+bd(60,80,'糸','#7a4fc0')+bd(340,80,'岡','#3e8a3a')),
扱:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(180,262,.6,'base','reachR')+tg(260,180,1,0,'<rect x="-30" y="-24" width="60" height="48" fill="#bfe4ff" stroke="#2f78b8" stroke-width="3"/><text y="6" text-anchor="middle" font-size="14" fill="#e5383b">취급주의</text>')+bd(60,80,'扌','#2c8a45')+bd(340,80,'及','#2c8a45'))
});
/* N1 Part 16 (顧訟戒祉誉歓勧騒閥甲) — 2026-12-13 */
Object.assign(S,{
顧:()=>svg(sky('#f5e6c8','#fbf3e2')+road(240)+F(250,262,.56,'base','reachL',{flip:true})+arrow(200,150,100,150,'#8a6a3a')+house(80,230,.4)+bd(60,80,'雇','#8a5a2c')+bd(340,80,'頁','#7a4fc0')),
訟:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+podium(200,256)+gavel(200,150,.8)+F(80,262,.4,'sad','reachR')+F(320,262,.4,'sad','reachL',{col:CB})+bd(60,80,'言','#2f78b8')+bd(340,80,'公','#2c8a45')),
戒:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(200,262,.6,'base','wide',{over:HELM})+tg(300,170,1,0,'<rect x="-4" y="-90" width="8" height="180" fill="#8a5a2c"/><path d="M-12 -90L0 -116L12 -90Z" fill="#999"/>')+txt(100,80,'조심!',20,'#e5383b')+bd(340,60,'戈','#8a5a2c')+bd(60,200,'廾','#2c8a45')),
祉:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+house(200,256,.8)+heart(200,100,1.2)+[100,300].map((x,i)=>F(x,262,.36,'joy','up',{col:i?CO:undefined})).join('')+bd(60,80,'礻','#a03a2a')+bd(340,80,'止','#2c8a45')),
誉:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.6,'joy','up')+tg(200,120,1,0,'<circle r="26" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><path d="M-14 22L-20 50M14 22L20 50" stroke="#e5383b" stroke-width="8"/>')+[[90,80],[310,80]].map(p=>spark(p[0],p[1],12)).join('')+bd(60,200,'⺍','#ffd34d')+bd(340,200,'言','#2f78b8')),
歓:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'joy','up')+bird(290,140,1.2,'#fff')+[1,2,3].map(i=>note(40+i*70,70,22,'#e0604a','♪')).join('')+bd(60,200,'雚','#2f78b8')+bd(340,240,'欠','#777')),
勧:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(140,262,.56,'joy','reachR',{over:BAND})+book(240,180,.8)+F(320,262,.36,'wow','reachL',{col:CY})+bubble(140,130,'이거 해봐!',13)+bd(60,80,'隹','#2f78b8')+bd(340,80,'力','#e0604a')),
騒:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+beast(170,240,.9,'horse')+[[90,90],[200,60],[300,90]].map(p=>txt(p[0],p[1],'!!',20,'#e5383b',700)).join('')+F(330,262,.4,'wow','up')+bd(60,200,'馬','#8a5a2c')+bd(340,180,'蚤','#5a4a3a')),
閥:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+gate2(200,256)+[150,200,250].map((x,i)=>F(x,256,.26,'base','down',{over:OHAT,col:[0,CB,CY][i]||undefined})).join('')+bd(60,80,'門','#8a5a2c')+bd(340,80,'伐','#777')),
甲:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.66,'base','down',{over:'<rect x="40" y="110" width="120" height="70" rx="10" fill="#9aa8b8" stroke="#556" stroke-width="4"/><path d="M100 110V180M40 145H160" stroke="#556" stroke-width="3"/>'})+bd(60,80,'田','#3e8a3a')+bd(340,80,'丨','#555'))
});
const dragon=(x,y,s)=>tg(x,y,s,0,'<path d="M-60 20Q-40 -20 -10 0T40 -10" stroke="#7ac06a" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="50" cy="-20" r="20" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/><path d="M44 -38L40 -56M58 -38L62 -56" stroke="#ffd34d" stroke-width="4"/><circle cx="56" cy="-22" r="3" fill="#333"/><path d="M-50 4l-6 -12M-30 -4l-4 -12M-10 -6l0 -12" stroke="#ffd34d" stroke-width="4"/>');
const bear=(x,y,s)=>tg(x,y,s,0,'<ellipse cy="-36" rx="38" ry="36" fill="#8a5a2c" stroke="#5a3a1a" stroke-width="3"/><circle cy="-80" r="26" fill="#8a5a2c" stroke="#5a3a1a" stroke-width="3"/><circle cx="-20" cy="-100" r="9" fill="#8a5a2c" stroke="#5a3a1a" stroke-width="3"/><circle cx="20" cy="-100" r="9" fill="#8a5a2c" stroke="#5a3a1a" stroke-width="3"/><ellipse cy="-72" rx="12" ry="9" fill="#e8c49a"/><circle cx="-9" cy="-86" r="3" fill="#222"/><circle cx="9" cy="-86" r="3" fill="#222"/><circle cy="-75" r="3.5" fill="#222"/>');
const rope=(x1,y1,x2,y2)=>ln('M'+x1+' '+y1+'L'+x2+' '+y2,'#c9a050',7)+ln('M'+x1+' '+y1+'L'+x2+' '+y2,'#8a6a2a',2);
const trophy=(x,y,s)=>tg(x,y,s,0,'<path d="M-24 -40H24V-14Q24 10 0 10Q-24 10 -24 -14Z" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/><path d="M-24 -32Q-40 -32 -36 -16Q-32 -6 -22 -8M24 -32Q40 -32 36 -16Q32 -6 22 -8" stroke="#b8862a" stroke-width="4" fill="none"/><rect x="-6" y="10" width="12" height="14" fill="#b8862a"/><rect x="-20" y="24" width="40" height="10" fill="#8a5a2c"/>');
/* N1 Part 17 (縄揺免既薦隣華範隠哲) — 2026-12-13 */
Object.assign(S,{
縄:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+rope(60,150,300,150)+F(200,262,.44,'joy','up')+F(80,262,.3,'joy','reachR',{col:CY})+F(320,262,.3,'joy','reachL',{col:CB})+bd(60,60,'糸','#7a4fc0')+bd(340,60,'黾','#3e8a3a')),
揺:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M120 40V150M280 40V150','#8a5a2c',4)+bx(110,150,180,14,'#c98b4f','#8a5a2c',3)+F(200,150,.36,'joy','up',{rot:-12})+[[90,170],[310,170]].map(p=>ln('M'+p[0]+' '+p[1]+'q10 10 0 20','#999',3)).join('')+jar(330,250,.6)+bd(60,80,'扌','#2c8a45')+bd(340,80,'䍃','#8a5a2c')),
免:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(160,262,.56,'joy','wide')+tg(290,150,1,0,'<rect x="-40" y="-26" width="80" height="52" rx="6" fill="#fff" stroke="#3e8a3a" stroke-width="4"/><circle cx="-18" r="12" fill="#bfe4ff"/><path d="M4 -8h26M4 8h20" stroke="#3e8a3a" stroke-width="3"/>')+bd(60,80,'⺈','#2c8a45')+bd(60,200,'儿','#2c8a45')),
既:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(140,230,1.2)+F(280,262,.6,'joy','down',{over:'<path d="M60 150q40 20 80 0" stroke="#e0604a" stroke-width="3" fill="none"/>'})+txt(140,150,'다 먹었다!',16,'#8a5a2c')+bd(60,80,'艮','#8a5a2c')+bd(340,80,'旡','#2c8a45')),
薦:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(130,262,.5,'joy','reachR')+F(270,262,.56,'wow','up',{col:CB})+arrow(160,150,240,120,'#3e8a3a')+[100,330].map(x=>sprout(x,256,1)).join('')+star(270,70,14)+bd(60,60,'艹','#3e8a3a')+bd(340,80,'廌','#2f78b8')),
隣:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+house(110,256,.7)+house(290,256,.7,'#ffd0e0')+F(170,262,.36,'joy','waveR')+F(230,262,.36,'joy','waveL',{col:CP})+bd(60,80,'阝','#8a6a3a')+bd(340,80,'粦','#2f78b8')),
華:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+[[100,150],[160,120],[220,150],[130,190],[190,190]].map((p,i)=>tg(p[0],p[1],1,0,[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+')" cy="-14" rx="10" ry="16" fill="'+['#ff8fb0','#ffd34d','#b48ad8','#ff6b8a','#ffb36b'][i]+'"/>').join('')+'<circle r="7" fill="#fff"/>')).join('')+F(320,262,.5,'joy','up',{col:CP,bow:true})+bd(60,60,'艹','#3e8a3a')+bd(340,80,'𠦒','#d64f80')),
範:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,90,170,130,'#fff','#2f78b8',4)+ln('M110 190L150 130L190 170L230 110','#2f78b8',4)+F(310,262,.5,'base','reachL',{over:OHAT})+bd(60,60,'竹','#3e8a3a')+bd(160,250,'車','#2f78b8')+bd(340,80,'㔾','#2c8a45')),
隠:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(150,256,1.2)+F(210,262,.3,'joy','reachL',{col:CY})+F(330,262,.44,'base','reachL',{over:GLS})+heart(210,180,.5)+bd(40,80,'阝','#8a6a3a')+bd(330,80,'爫','#d64f80')+bd(330,180,'心','#e0604a')),
哲:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'base','down',{over:GLS,col:CO})+lamp(320,140,.6)+book(80,200,.7)+bubble(200,80,'왜 사는가…',14)+bd(60,80,'折','#3e8a3a')+bd(340,230,'口','#d9302c'))
});
/* N1 Part 18 (杉釈妥威豪熊滞微隆症) — 2026-12-13 */
Object.assign(S,{
杉:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[120,200,280].map((x,i)=>pine(x,256,1+i*.2)).join('')+F(350,262,.3,'joy','up')+bd(60,80,'木','#8a5a2c')+bd(60,200,'彡','#3e8a3a')),
釈:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+paper(80,90,140,140)+F(300,262,.56,'joy','reachL',{over:GLS})+bubble(300,120,'그 뜻은…',14)+bd(60,60,'釆','#8a5a2c')+bd(340,60,'尺','#8a5a2c')),
妥:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.5,'joy','reachR',{col:CP})+F(270,262,.5,'joy','reachL')+hand(200,170,1,0)+ci(200,100,22,'none','#3e8a3a',5)+bd(60,80,'爫','#d64f80')+bd(340,80,'女','#d64f80')),
威:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(200,262,.7,'base','down',{col:CP,over:CROWN})+axe(320,160,1.2,-20)+F(80,262,.26,'wow','up',{col:CY})+bd(60,80,'戌','#777')+bd(340,240,'女','#d64f80')),
豪:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(100,90,80,166,'#d0d8e8','#8aa0b8',3)+beast(250,240,1,'pig')+F(250,170,.36,'joy','up',{over:CROWN})+bd(60,60,'高','#2f78b8')+bd(340,80,'豕','#d64f80')),
熊:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pine(80,256,1)+bear(200,256,1.2)+F(330,262,.4,'wow','reachL')+bd(340,80,'能','#7a4fc0')+bd(60,200,'灬','#e0604a')),
滞:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+[90,150,210,270].map((x,i)=>car(x,236,.5,['#e0604a','#2f78b8','#ffd34d','#7ac06a'][i])).join('')+F(340,262,.36,'sad','down')+txt(180,140,'꽉 막힘',18,'#e5383b')+bd(60,80,'氵','#2f78b8')+bd(340,80,'帯','#7a4fc0')),
微:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(180,262,.6,'base','reachR',{over:GLS})+tg(290,180,1,0,'<circle r="40" fill="#bfe4ff" stroke="#555" stroke-width="5" opacity=".8"/><circle r="4" fill="#e5383b"/>')+bd(40,80,'彳','#555')+bd(200,60,'山','#3e8a3a')+bd(360,80,'攵','#e0604a')),
隆:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,300,200,'#9ad07a')+sprout(200,60,1.2)+F(330,262,.36,'wow','up')+arrow(200,250,200,120,'#3e8a3a')+bd(60,80,'阝','#8a6a3a')+bd(60,200,'夂','#2c8a45')+bd(340,80,'生','#3e8a3a')),
症:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bed(150,230,1)+F(150,206,.36,'sad','down',{col:CB})+tg(230,150,1,30,'<rect x="-4" y="-24" width="8" height="40" rx="4" fill="#fff" stroke="#e5383b" stroke-width="2"/><rect x="-2" y="0" width="4" height="14" fill="#e5383b"/>')+F(310,262,.44,'base','reachL',{over:STETH})+bd(60,80,'疒','#999')+bd(340,80,'正','#2a4a7a'))
});
/* N1 Part 19 (暫肝喚妙索襲懇柄驚麻) — 2026-12-13 */
Object.assign(S,{
暫:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,70,28)+gr(256)+F(180,262,.6,'joy','waveR')+clock(80,100,28)+txt(180,80,'잠깐만!',18,'#e0604a')+bd(60,200,'斬','#777')+bd(340,200,'日','#e0604a')),
肝:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.8,'joy','down',{over:'<path d="M70 150Q100 130 130 150Q130 180 90 175Z" fill="#a03a2a" stroke="#7a1a1a" stroke-width="3"/>'})+bd(60,80,'月','#d64f80')+bd(340,80,'干','#8a5a2c')),
喚:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(130,262,.56,'wow','up')+[0,1].map(i=>ln('M'+(200+i*20)+' 110q20 30 0 60','#e0604a',4)).join('')+F(310,262,.36,'joy','waveL',{col:CB})+star(320,90,14)+bd(60,80,'口','#d9302c')+bd(340,200,'奐','#b8862a')),
妙:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(180,262,.6,'joy','wide',{col:CP,bow:true})+[[90,90],[200,60],[300,100]].map(p=>spark(p[0],p[1],12)).join('')+txt(300,170,'오묘~',16,'#7a4fc0')+bd(60,200,'女','#d64f80')+bd(340,220,'少','#7a4fc0')),
索:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+rope(80,150,240,230)+F(300,262,.5,'base','reachL',{over:GLS})+tg(240,230,1,0,'<circle r="10" fill="#ffd34d"/>')+bd(60,60,'十','#555')+bd(160,60,'冖','#999')+bd(340,80,'糸','#7a4fc0')),
襲:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+dragon(160,140,1.3)+F(310,262,.5,'wow','up')+SH(90,220,.4,'#7cc8ff')+bd(60,80,'竜','#3e8a3a')+bd(340,80,'衣','#2f78b8')),
懇:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(160,262,.6,'base','down',{rot:20,arms:[[100,120,-30],[100,120,30]]})+heart(260,140,1.2)+F(320,262,.36,'joy','down',{col:CB})+bubble(160,100,'제발요',14)+bd(60,80,'貇','#a03a2a')+bd(340,80,'心','#e0604a')),
柄:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+axe(170,170,1.6,-20)+tg(140,220,1,-20,'<rect x="-10" y="-20" width="20" height="40" fill="none" stroke="#e5383b" stroke-width="3"/>')+F(310,262,.5,'joy','reachL')+bd(60,80,'木','#8a5a2c')+bd(340,80,'丙','#e0604a')),
驚:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+beast(140,240,.9,'horse')+F(290,262,.6,'wow','wide')+[[260,90],[320,80]].map(p=>txt(p[0],p[1],'!',28,'#e5383b',700)).join('')+bd(60,80,'敬','#2f78b8')+bd(60,200,'馬','#8a5a2c')),
麻:()=>svg(sky('#eef7ee','#fbfdfb')+pa('M20 80H380V100H40V256H20Z','#c98b4f','#8a5a2c')+gr(256)+[100,140,180,220].map(x=>ln('M'+x+' 256V130','#5a9a4a',5)+ln('M'+x+' 160l-14 -10M'+x+' 190l14 -10','#5a9a4a',3)).join('')+F(310,262,.44,'joy','reachL')+bd(60,60,'广','#8a5a2c')+bd(160,110,'林','#3e8a3a'))
});
/* N1 Part 20 (剤瀬趣陥斎貫仙慰旬兼) — 2026-12-13 */
Object.assign(S,{
剤:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[120,170,220].map((x,i)=>el(x,200,14,9,['#ff8fb0','#ffd34d','#7cc8ff'][i],'#555',2)).join('')+knife(170,140,.7,90)+bottle(80,230,.8)+F(320,262,.5,'base','reachL',{over:STETH})+bd(60,80,'斉','#2f78b8')+bd(340,80,'刂','#777')),
瀬:()=>svg(sky('#bfe4ff','#e8f6ff',120)+pa('M0 300V170Q200 140 400 170V300Z','#7cc8ff')+[[80,210],[160,240],[240,200],[320,230]].map(p=>stone(p[0],p[1],.4)).join('')+[1,2,3].map(i=>ln('M'+(60+i*80)+' 190q20 -8 40 0','#fff',3)).join('')+F(340,180,.3,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'頼','#2c8a45')),
趣:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(160,262,.56,'joy','reachR')+net(240,110,80,80)+bug(280,150,1)+heart(140,100,.8)+bd(60,80,'走','#2c8a45')+bd(340,80,'取','#d64f80')),
陥:()=>svg(sky('#eef7ee','#fbfdfb')+gr(220,'#a8723e')+el(200,240,80,24,'#2a1a0a')+F(200,260,.36,'wow','up')+txt(200,120,'으악!',20,'#e5383b')+bd(60,80,'阝','#8a6a3a')+bd(340,80,'臽','#5a3a1a')),
斎:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,90,240,166,'#fff8e8','#8a5a2c',4)+bx(120,190,160,14,'#c98b4f','#8a5a2c',3)+book(160,180,.6)+F(240,250,.36,'zz','down',{over:GLS})+bd(60,60,'文','#2f78b8')+bd(340,60,'示','#a03a2a')),
貫:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+ln('M60 150H340','#8a5a2c',4)+[110,160,210,260].map(x=>coin(x,150,18)).join('')+F(330,262,.4,'joy','reachL')+bd(60,80,'毌','#8a5a2c')+bd(200,240,'貝','#b8862a')),
仙:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,300,170,'#9ad07a')+cloud(200,110,.8,'#fff')+F(200,110,.4,'zz','down',{col:CO,over:GLS})+cloud(80,80,.5,'#fff')+bd(60,200,'亻','#2c8a45')+bd(340,200,'山','#3e8a3a')),
慰:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(150,262,.56,'joy','reachR')+F(260,262,.44,'sad','down',{col:CB})+hand(220,150,.8,0)+heart(200,90,1)+bd(60,80,'尉','#2f78b8')+bd(340,80,'心','#e0604a')),
旬:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tg(160,150,1.2,0,'<rect x="-60" y="-50" width="120" height="100" fill="#fff" stroke="#e5383b" stroke-width="4"/><rect x="-60" y="-50" width="120" height="20" fill="#e5383b"/><text y="30" text-anchor="middle" font-size="40" fill="#e5383b" font-weight="700">10</text>')+F(310,262,.5,'joy','reachL')+bd(60,240,'勹','#2f78b8')+bd(340,80,'日','#e0604a')),
兼:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.6,'joy','up')+[140,260].map(x=>grain(x,140,1)).join('')+bd(340,200,'兼','#b8862a'))
});
/* N1 Part 21 (旨即柳偽覇詳抵脅茂犠) — 2026-12-13 */
Object.assign(S,{
旨:()=>svg(sky('#fff6e6','#fffaf2')+sun(320,60,26)+gr(256)+F(200,262,.66,'joy','down',{over:'<path d="M80 110q20 30 40 0" fill="#ff8fb0"/>'})+tg(100,170,1,30,'<ellipse cy="-20" rx="14" ry="10" fill="#bbb"/><rect x="-3" y="-12" width="6" height="40" fill="#bbb"/>')+heart(300,140,.8)+bd(60,80,'匕','#777')+bd(340,200,'日','#e0604a')),
即:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(130,230,1)+F(260,262,.5,'joy','reachL',{rot:15})+bolt(200,120,.6)+txt(260,90,'바로!',18,'#e0604a')+bd(60,80,'艮','#8a5a2c')+bd(340,180,'卩','#2c8a45')),
柳:()=>svg(sky('#e3f4ff','#fbfdff')+water(230,'#7cc8ff')+gr(230)+ln('M150 230V80','#7a4f28',10)+[100,130,170,200].map(x=>ln('M150 80Q'+x+' 120 '+x+' 200','#7ac06a',3)).join('')+F(300,236,.4,'joy','up')+bd(60,80,'木','#8a5a2c')+bd(340,80,'卯','#a03a2a')),
偽:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'joy','down',{over:'<path d="M80 80L92 70L104 80M96 80L108 70L120 80" stroke="#333" stroke-width="3" fill="none"/><rect x="50" y="30" width="100" height="40" fill="#555"/>'})+txt(320,90,'가짜!',18,'#e5383b')+bd(60,200,'亻','#2c8a45')+bd(340,200,'為','#7a4fc0')),
覇:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(150,190,100,66,'#ffd34d','#b8862a',4)+txt(200,236,'1',36,'#b8862a',700)+F(200,190,.44,'joy','up',{over:CROWN})+trophy(320,200,1)+moon(80,70,20)+bd(60,140,'覀','#555')+bd(340,80,'革','#8a5a2c')),
詳:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+beast(120,240,.7,'sheep')+tg(200,170,1,0,'<circle r="30" fill="#bfe4ff" stroke="#555" stroke-width="5" opacity=".8"/><path d="M20 20L44 44" stroke="#555" stroke-width="6"/>')+F(320,262,.5,'base','reachL',{over:GLS})+bd(60,80,'言','#2f78b8')+bd(340,80,'羊','#999')),
抵:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(180,262,.6,'base','wide')+tg(290,180,1,0,'<rect x="-30" y="-40" width="60" height="80" fill="#e8b878" stroke="#a8723e" stroke-width="4"/>')+arrow(360,180,330,180,'#e5383b')+bd(60,80,'扌','#2c8a45')+bd(340,80,'氐','#2f78b8')),
脅:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(130,262,.6,'base','wide',{over:BAND})+F(290,262,.4,'wow','down',{col:CB})+drop(320,170,.5)+bd(60,80,'劦','#e0604a')+bd(340,80,'月','#d64f80')),
茂:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,100,140,180,220,260].map((x,i)=>tg(x,256,1+(i%3)*.2,0,'<path d="M0 0Q-20 -40 0 -80Q20 -40 0 0" fill="#7ac06a" stroke="#3e8a3a" stroke-width="2"/>')).join('')+F(320,262,.44,'wow','up')+bd(60,80,'艹','#3e8a3a')+bd(340,80,'戊','#777')),
犠:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+beast(140,240,.9,'cow')+F(290,262,.5,'joy','down',{rot:20})+heart(220,110,1)+bd(60,80,'牛','#8a5a2c')+bd(340,80,'義','#2f78b8'))
});
/* N1 Part 22 (距雅飾網竜繁翼茨潟魅) — 2026-12-13 */
Object.assign(S,{
距:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(90,262,.4,'base','reachR')+F(320,262,.4,'base','reachL',{col:CB})+ln('M130 170H280','#e5383b',3)+ln('M130 160V180M280 160V180','#e5383b',3)+txt(205,150,'멀다~',16,'#e5383b')+bd(60,80,'足','#2c8a45')+bd(340,80,'巨','#2f78b8')),
雅:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+bird(150,130,1.6,'#fff')+F(300,262,.56,'joy','down',{col:CV,bow:true})+note(300,100,24,'#7a4fc0','♪')+bd(60,80,'牙','#999')+bd(60,220,'隹','#2f78b8')),
飾:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+ln('M60 70Q200 130 340 70','#ff8fb0',4)+[100,150,200,250,300].map((x,i)=>tg(x,90+(i%2?16:24),1,0,'<path d="M-10 0L10 0L0 18Z" fill="'+['#ffd34d','#7cc8ff','#ff8fb0'][i%3]+'"/>')).join('')+F(200,262,.6,'joy','up',{bow:true})+bd(60,200,'食','#b8862a')+bd(340,200,'布','#d64f80')),
網:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(200,'#7cc8ff')+net(120,170,160,80)+[170,230].map(x=>fish(x,215,.6,'#ffb36b')).join('')+F(330,196,.4,'joy','reachL')+bd(60,80,'糸','#7a4fc0')+bd(200,80,'罔','#2f78b8')),
竜:()=>svg(sky('#e3f4ff','#fbfdff')+cloud(90,80,.6,'#fff')+gr(256)+dragon(190,150,1.6)+bolt(330,80,.6)+F(330,262,.36,'wow','up')+bd(60,200,'立','#2f78b8')+bd(340,180,'电','#ffd34d')),
繁:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,100,140,180,220,260,300].map((x,i)=>F(x,262-(i%2)*14,.22,'joy','up',{col:[0,CB,CP,CY,CG,CO,CV][i]||undefined})).join('')+[80,200,320].map(x=>sprout(x,120,1)).join('')+bd(60,60,'敏','#2f78b8')+bd(340,60,'糸','#7a4fc0')),
翼:()=>svg(sky('#e3f4ff','#fbfdff')+cloud(80,220,.5,'#fff')+F(200,200,.6,'joy','up',{over:'<path d="M20 120Q-60 60 -10 30Q20 80 40 110M180 120Q260 60 210 30Q180 80 160 110" fill="#fff" stroke="#999" stroke-width="3"/>'})+cloud(320,240,.6,'#fff')+bd(60,80,'羽','#999')+bd(340,80,'異','#3e8a3a')),
茨:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(160,200,1.6,0,'<path d="M-50 40Q-20 -40 50 -30" stroke="#3e8a3a" stroke-width="6" fill="none"/>'+[[-40,20],[-20,-10],[10,-30],[40,-30]].map(p=>'<path d="M'+p[0]+' '+p[1]+'l-6 -10l12 0Z" fill="#3e8a3a"/>').join('')+'<circle cx="50" cy="-30" r="10" fill="#fff"/>')+F(310,262,.5,'wow','reachL')+bd(60,80,'艹','#3e8a3a')+bd(340,80,'次','#2f78b8')),
潟:()=>svg(sky('#bfe4ff','#e8f6ff',150)+pa('M0 300V200Q200 180 400 200V300Z','#8a7a5a')+[[100,230],[200,250],[300,230]].map(p=>el(p[0],p[1],30,8,'#7cc8ff')).join('')+shoe(160,220,.8)+F(300,206,.4,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'舄','#8a5a2c')),
魅:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+tg(130,170,1.2,0,'<path d="M-30 40V-10Q-30 -40 0 -40Q30 -40 30 -10V40L20 30L10 40L0 30L-10 40L-20 30Z" fill="#fff" opacity=".9"/><circle cx="-10" cy="-10" r="4" fill="#333"/><circle cx="10" cy="-10" r="4" fill="#333"/><path d="M-6 4Q0 10 6 4" stroke="#ff8fb0" stroke-width="3" fill="none"/>')+F(290,262,.5,'joy','down',{col:CP})+[[220,140],[250,110]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,80,'鬼','#bfe4ff')+bd(340,80,'未','#7ac06a'))
});
/* N1 Part 23 (嫌斉敷擁圏罰滅礎腐脚) — 2026-12-13 */
Object.assign(S,{
嫌:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','waveR',{col:CP,flip:true})+tg(80,190,1,0,'<path d="M-20 20Q-30 -20 0 -30Q30 -20 20 20Z" fill="#7ac06a"/>')+txt(300,90,'싫어~',18,'#d64f80')+bd(60,80,'女','#d64f80')+bd(340,200,'兼','#b8862a')),
斉:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[90,140,190,240,290].map(x=>grain(x,256,1.1)).join('')+ln('M60 110H320','#b8862a',2)+F(350,262,.3,'joy','up')+bd(340,80,'斉','#b8862a')),
敷:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pa('M60 230H300L340 256H20Z','#ff8fb0','#d64f80')+F(200,240,.4,'joy','wide')+arrow(260,210,330,210,'#d64f80')+bd(60,80,'甫','#3e8a3a')+bd(200,80,'方','#8a5a2c')+bd(340,80,'攵','#e0604a')),
擁:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,140,40],[140,140,-40]]})+F(200,206,.28,'joy','up',{col:CY})+[[90,90],[310,90]].map(p=>heart(p[0],p[1],.8)).join('')+bd(60,200,'扌','#2c8a45')+bd(340,200,'雍','#2f78b8')),
圏:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ci(200,170,90,'#bfe4ff','#2f78b8',4)+[160,240].map((x,i)=>F(x,220,.28,'joy','up',{col:i?CB:undefined})).join('')+F(340,262,.3,'wow','up',{col:CY})+bd(60,60,'囗','#2f78b8')+bd(340,60,'巻','#b8862a')),
罰:()=>svg(sky('#ececf4','#fbfbff')+pa('M0 40H200V256H0Z','#e8e0d0','#a8906a')+pa('M200 40L400 80V256H200Z','#f0e8d8','#a8906a')+gr(256)+F(200,262,.4,'sad','down')+tg(270,120,1,0,'<rect x="-36" y="-16" width="72" height="32" fill="#fff" stroke="#e5383b" stroke-width="3"/>')+txt(270,126,'반성 중',13,'#e5383b')+bd(60,80,'罒','#2a4a7a')+bd(60,200,'言','#2f78b8')+bd(340,200,'刂','#777')),
滅:()=>svg(sky('#d8d0c8','#ece8e4')+gr(256)+ln('M170 230q10 -30 0 -60','#999',4)+pa('M120 256Q170 220 220 256Z','#555')+[[150,120],[180,100],[210,120]].map(p=>drop(p[0],p[1],.7)).join('')+F(310,262,.5,'base','reachL')+bd(60,80,'氵','#2f78b8')+bd(60,200,'戌','#777')+bd(340,80,'火','#e0604a')),
礎:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+stone(200,256,2)+pillar(200,200,140)+F(330,262,.4,'joy','reachL',{over:HELM})+bd(60,80,'石','#777')+bd(60,200,'楚','#3e8a3a')),
腐:()=>svg(sky('#d8e0c8','#ecf0e4')+gr(256)+tg(160,210,1.4,0,'<path d="M-40 20Q-40 -20 0 -20Q40 -20 40 20Z" fill="#a8a060" stroke="#6a6030" stroke-width="3"/><circle cx="-10" cy="0" r="6" fill="#6a8a30"/><circle cx="16" cy="6" r="5" fill="#6a8a30"/>')+[140,170].map(x=>ln('M'+x+' 170q10 -20 0 -40','#8a9a50',3)).join('')+F(300,262,.56,'sad','down',{over:'<path d="M80 110q20 -10 40 0" stroke="#333" stroke-width="4" fill="none"/>'})+bd(60,80,'府','#8a5a2c')+bd(340,80,'肉','#d64f80')),
脚:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(120,150,160,20,'#c98b4f','#8a5a2c',3)+[130,270].map(x=>ln('M'+x+' 170V256','#8a5a2c',10)).join('')+F(200,150,.36,'joy','up')+bd(60,80,'月','#d64f80')+bd(340,80,'却','#2f78b8'))
});
/* N1 Part 24 (尽僕滑孤炎賠寿頑鎖彩) — 2026-12-13 */
Object.assign(S,{
尽:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'zz','down')+tg(320,150,1,0,'<rect x="-30" y="-14" width="56" height="28" rx="4" fill="#fff" stroke="#555" stroke-width="3"/><rect x="26" y="-6" width="6" height="12" fill="#555"/><rect x="-26" y="-10" width="10" height="20" fill="#e5383b"/>')+bd(60,80,'尺','#8a5a2c')+bd(60,200,'冫','#2f78b8')),
僕:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(160,262,.56,'base','down',{over:'<path d="M50 150h100v40h-100z" fill="#fff" stroke="#999" stroke-width="2"/>'})+tray(160,150)+cup(160,140,.6)+F(310,262,.44,'joy','reachL',{col:CO,over:CROWN})+bd(60,80,'亻','#2c8a45')+bd(340,80,'菐','#8a5a2c')),
滑:()=>svg(sky('#e8f4ff','#f8fcff')+gr(256,'#dff0ff')+el(200,250,150,12,'#bfe4ff')+F(200,240,.5,'wow','wide',{rot:-25})+bone(320,120,.6)+bd(60,80,'氵','#2f78b8')+bd(340,200,'骨','#999')),
孤:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.5,'sad','down',{col:CY})+tg(290,240,1,0,'<ellipse rx="34" ry="18" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/>')+moon(320,70,22)+bd(60,80,'子','#2c8a45')+bd(60,200,'瓜','#3e8a3a')),
炎:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+flame(200,140,.8)+flame(200,220,1)+F(330,262,.4,'wow','up',{col:CO})+bd(60,80,'火','#e0604a')+bd(60,200,'火','#e0604a')),
賠:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+tg(140,230,1,0,'<path d="M-20 0L-10 -30L10 -20L20 0Z" fill="#bfe4ff" stroke="#2f78b8" stroke-width="3"/>')+F(200,262,.5,'sad','reachR',{rot:15})+[0,1].map(i=>coin(270,220-i*16,16)).join('')+bd(60,80,'貝','#b8862a')+bd(340,80,'咅','#d9302c')),
寿:()=>svg(sky('#f5e6c8','#fbf3e2')+gr(256,'#d8b98a')+F(200,262,.66,'joy','down',{col:CO,over:GLS})+cane(270,256)+tg(100,140,1,0,'<rect x="-40" y="-20" width="80" height="40" fill="#fff" stroke="#ff8fb0" stroke-width="4"/>')+txt(100,146,'100세',16,'#d64f80')+bd(340,80,'士','#2a4a7a')+bd(340,200,'寸','#2c8a45')),
頑:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+stone(130,256,1.4)+F(260,262,.6,'base','wide',{over:'<path d="M60 70L90 80M140 70L110 80" stroke="#333" stroke-width="5"/>'})+txt(260,90,'절대 안 해',16,'#555')+bd(60,80,'元','#2c8a45')+bd(340,80,'頁','#7a4fc0')),
鎖:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+[0,1,2,3,4].map(i=>el(90+i*40,170,24,14,'none','#777',7)).join('')+F(330,262,.44,'wow','reachL')+bd(60,80,'金','#b8862a')+bd(200,80,'貨','#b8862a')),
彩:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+[0,1,2,3,4].map(i=>pa('M'+(60+i*8)+' 220Q200 '+(40+i*16)+' '+(340-i*8)+' 220','none',['#ff6b6b','#ffb36b','#ffd34d','#7ac06a','#7cc8ff'][i])).join('')+F(200,262,.44,'joy','up')+brush(300,200,.8,-30)+bd(60,80,'采','#e5383b')+bd(340,80,'彡','#7a4fc0'))
});
/* N1 Part 25 (摩励輝蓄軸巡稼瞬砲噴) — 2026-12-13 */
Object.assign(S,{
摩:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'joy','down',{arms:[[60,150,20],[140,150,-20]]})+[[120,170],[280,170]].map(p=>spark(p[0],p[1],10)).join('')+[100,300].map(x=>ln('M'+x+' 120q10 10 0 20','#e0604a',3)).join('')+bd(60,80,'麻','#3e8a3a')+bd(340,80,'手','#2c8a45')),
励:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'joy','up',{over:BAND})+F(280,262,.5,'sad','reachL',{col:CB,over:BAND})+bubble(130,130,'힘내!',14)+bd(60,80,'厉','#777')+bd(340,80,'力','#e0604a')),
輝:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+star(200,120,40,'#ffd34d')+[0,45,90,135,180,225,270,315].map(a=>tg(200,120,1,a,'<path d="M0 -50V-70" stroke="#ffd34d" stroke-width="4"/>')).join('')+F(320,262,.4,'wow','up',{col:CO,over:HELM})+bd(60,80,'光','#ffd34d')+bd(60,200,'軍','#bfe4ff')),
蓄:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bx(80,150,160,106,'#c98b4f','#8a5a2c',4)+[110,150,190].map(x=>sack(x,200,.4)).join('')+beast(300,240,.5,'pig')+bd(60,80,'艹','#3e8a3a')+bd(340,80,'畜','#d64f80')),
軸:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M100 200H300','#555',8)+[100,300].map(x=>ci(x,200,36,'#555','#333',4)+ci(x,200,10,'#bbb')).join('')+F(200,180,.3,'joy','up')+bd(60,80,'車','#2f78b8')+bd(340,80,'由','#2f78b8')),
巡:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+el(200,190,140,50,'none','#555',20)+el(200,190,140,50,'none','#fff',2)+F(80,200,.3,'base','reachR',{over:HELM})+arrow(240,140,300,150,'#2f78b8')+bd(60,80,'巛','#2f78b8')+bd(340,80,'辶','#555')),
稼:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[70,110,150].map(x=>grain(x,256,1.1)).join('')+house(260,256,.6)+F(340,262,.36,'joy','up',{hat:true})+coin(200,120,16)+bd(60,80,'禾','#b8862a')+bd(340,80,'家','#a03a2a')),
瞬:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+eye(140,140,1.6)+bolt(260,130,.8)+F(320,262,.44,'wow','up')+txt(140,220,'깜빡!',18,'#2f78b8')+bd(60,60,'目','#2f78b8')+bd(340,60,'舜','#b8862a')),
砲:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(150,210,1,-30,'<rect x="-20" y="-60" width="40" height="80" rx="10" fill="#ffd34d" stroke="#b8862a" stroke-width="4"/>')+[[220,80,'#ff8fb0'],[260,110,'#7cc8ff'],[240,60,'#7ac06a'],[280,80,'#ffd34d']].map(p=>tg(p[0],p[1],1,30,'<rect x="-6" y="-3" width="12" height="6" fill="'+p[2]+'"/>')).join('')+F(320,262,.44,'joy','up')+bd(60,80,'石','#777')+bd(60,200,'包','#2f78b8')),
噴:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bowl(200,240,1.4)+pa('M200 220Q180 120 200 60Q220 120 200 220Z','#bfe4ff','#7cc8ff')+[[150,120],[250,120],[170,80],[230,80]].map(p=>drop(p[0],p[1],.5)).join('')+F(330,262,.4,'wow','up')+bd(60,80,'口','#d9302c')+bd(340,80,'賁','#b8862a'))
});
/* N1 Part 26 (誇祥牲秩帝唆阻泰賄撲) — 2026-12-13 */
Object.assign(S,{
誇:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(180,262,.66,'joy','down',{over:'<path d="M60 150q40 30 80 0" stroke="#e0604a" stroke-width="0"/>',arms:[[60,150,60],[140,150,-60]]})+trophy(320,190,1)+bubble(180,80,'내가 최고!',14)+bd(60,200,'言','#2f78b8')+bd(340,80,'夸','#e0604a')),
祥:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+beast(160,240,.9,'sheep')+[[90,90],[200,60],[300,100]].map(p=>star(p[0],p[1],12)).join('')+F(320,262,.44,'joy','up')+bd(60,200,'礻','#a03a2a')+bd(340,200,'羊','#999')),
牲:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(150,240,.9,'cow')+sprout(260,256,1.4)+F(330,262,.36,'joy','reachL')+bd(60,80,'牛','#8a5a2c')+bd(340,80,'生','#3e8a3a')),
秩:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[80,140,200,260].map((x,i)=>grain(x,256,.6+i*.2)).join('')+arrow(70,120,280,120,'#2f78b8')+F(340,262,.36,'joy','up')+bd(60,200,'禾','#b8862a')+bd(340,80,'失','#e0604a')),
帝:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+pa('M100 100L200 50L300 100Z','#c9302c','#7a1a1a')+F(200,262,.66,'base','down',{over:CROWN})+tg(200,200,1,0,'<rect x="-60" y="0" width="120" height="40" fill="#c9302c" opacity=".3"/>')+bd(60,80,'亠','#555')+bd(340,80,'巾','#c9302c')),
唆:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.5,'joy','reachR',{col:CV})+F(260,262,.5,'wow','down')+bubble(170,120,'해 봐, 해 봐~',12)+bd(60,80,'口','#d9302c')+bd(340,80,'夋','#7a4fc0')),
阻:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+tg(200,220,1,0,'<rect x="-80" y="-20" width="160" height="30" fill="#ff8a3a" stroke="#c0603a" stroke-width="3"/><path d="M-60 -20L-40 10M-20 -20L0 10M20 -20L40 10" stroke="#fff" stroke-width="6"/><rect x="-74" y="10" width="8" height="30" fill="#555"/><rect x="66" y="10" width="8" height="30" fill="#555"/>')+F(80,262,.4,'sad','reachR')+bd(60,80,'阝','#8a6a3a')+bd(340,80,'且','#8a5a2c')),
泰:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(220,'#7cc8ff')+gr(220)+F(200,226,.6,'zz','down',{rot:0,over:'<path d="M40 150Q100 120 160 150" stroke="#fff" stroke-width="0"/>'})+sun(320,70,28)+bd(60,80,'三','#2f78b8')+bd(60,180,'人','#2c8a45')+bd(340,180,'氺','#2f78b8')),
賄:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+bx(140,180,120,20,'#c98b4f','#8a5a2c',3)+env(200,226,.5)+F(100,262,.44,'joy','reachR',{over:GLS})+F(300,262,.44,'wow','reachL',{col:CB})+txt(200,120,'쉿…',18,'#555')+bd(60,80,'貝','#b8862a')+bd(340,80,'有','#2c8a45')),
撲:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bug(220,160,1.2)+F(130,262,.56,'base','reachR')+tg(200,120,1,30,'<rect x="-4" y="0" width="8" height="60" fill="#8a5a2c"/><rect x="-20" y="-30" width="40" height="34" rx="4" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/>')+bd(60,80,'扌','#2c8a45')+bd(340,80,'菐','#8a5a2c'))
});
const towel=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-50 -10Q-25 -24 0 -10T50 -10V10Q25 -4 0 10T-50 10Z" fill="'+(c||'#7cc8ff')+'" stroke="#2f78b8" stroke-width="3"/>');
const turtle=(x,y,s)=>tg(x,y,s,0,'<ellipse cy="-20" rx="44" ry="26" fill="#6aa84f" stroke="#3e7a2a" stroke-width="3"/><path d="M-20 -36L0 -20L20 -36M-30 -16H30" stroke="#3e7a2a" stroke-width="3" fill="none"/><circle cx="52" cy="-14" r="12" fill="#b8d88a" stroke="#3e7a2a" stroke-width="3"/><circle cx="56" cy="-17" r="2.5" fill="#222"/><ellipse cx="-30" cy="4" rx="9" ry="6" fill="#b8d88a"/><ellipse cx="30" cy="4" rx="9" ry="6" fill="#b8d88a"/>');
const roofL=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-90 0L0 -60L90 0Z" fill="'+(c||'#c9302c')+'" stroke="#7a1a1a" stroke-width="3"/><rect x="-70" y="0" width="140" height="80" fill="#fff8e8" stroke="#8a5a2c" stroke-width="3"/>');
/* N1 Part 27 (堀菊絞縁唯膨耐塾漏慶) — 2026-12-13 */
Object.assign(S,{
堀:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M0 200H400V230H0Z','#7cc8ff')+bx(140,110,120,90,'#d0d8e8','#8aa0b8',3)+F(80,200,.3,'joy','reachR',{hat:true})+bd(60,60,'土','#a8723e')+bd(340,60,'屈','#2f78b8')),
菊:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[[140,140,'#ffd34d'],[220,170,'#ffb36b']].map(p=>tg(p[0],p[1],1,0,Array.from({length:16},(_,i)=>'<ellipse transform="rotate('+i*22.5+')" cy="-22" rx="5" ry="16" fill="'+p[2]+'"/>').join('')+'<circle r="9" fill="#e0904a"/>')+ln('M'+p[0]+' '+(p[1]+20)+'V256','#3e8a3a',4)).join('')+F(320,262,.44,'joy','up')+bd(60,60,'艹','#3e8a3a')+bd(340,80,'匊','#b8862a')),
絞:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.6,'base','down',{arms:[[50,140,0],[150,140,0]]})+towel(200,150,1)+[[130,200],[200,210],[270,200]].map(p=>drop(p[0],p[1],.5)).join('')+bd(60,80,'糸','#7a4fc0')+bd(340,80,'交','#2c8a45')),
縁:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(110,262,.44,'joy','reachR')+F(290,262,.44,'joy','reachL',{col:CP})+pa('M150 170Q200 120 250 170','none','#e5383b')+heart(200,110,.8)+bd(60,80,'糸','#7a4fc0')+bd(340,80,'彖','#8a5a2c')),
唯:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bird(200,120,1.6,'#ffd34d')+note(270,90,26,'#2f78b8','♪')+F(320,262,.44,'joy','up')+txt(120,220,'오직 하나',16,'#2f78b8')+bd(60,80,'口','#d9302c')+bd(340,180,'隹','#2f78b8')),
膨:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(180,262,.9,'wow','wide',{over:'<ellipse cx="100" cy="150" rx="84" ry="56" fill="#9ad07a" opacity=".5"/>'})+drum(330,230,.6)+bd(60,80,'月','#d64f80')+bd(340,120,'彭','#e0604a')),
耐:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+rain(60,340)+F(200,262,.66,'base','down',{over:'<path d="M70 120q30 -10 60 0" stroke="#333" stroke-width="4" fill="none"/>'})+txt(200,70,'참는다…',16,'#555')+bd(40,200,'而','#2f78b8')+bd(360,200,'寸','#2c8a45')),
塾:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(80,90,240,70,'#3a5a4a','#8a5a2c',4)+txt(200,134,'あいう',22,'#fff')+[140,200,260].map((x,i)=>F(x,262,.26,'joy','up',{col:[undefined,CB,CY][i]})).join('')+F(60,262,.36,'base','reachR',{over:GLS,col:CO})+bd(340,60,'孰','#7a4fc0')+bd(360,220,'土','#a8723e')),
漏:()=>svg(sky('#bfc8d8','#e4e8f0')+rain(40,360)+pa('M80 130L200 70L320 130Z','#a8723e','#6a4a2a')+bx(100,130,200,126,'#fff8e8','#8a5a2c',3)+[180,230].map(x=>drop(x,170,.5)).join('')+pot(200,240,.8)+F(130,252,.3,'wow','up')+bd(40,60,'氵','#2f78b8')+bd(360,60,'屚','#555')),
慶:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+deer(110,250,1)+F(260,262,.56,'joy','up',{bow:true})+[[220,80],[300,60],[340,110]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+bd(60,60,'鹿','#8a5a2c')+bd(340,200,'心','#e0604a'))
});
/* N1 Part 28 (猛芳懲剣彰棋恒揚冒曽) — 2026-12-13 */
Object.assign(S,{
猛:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+beast(160,240,1.4,'dog')+txt(160,120,'왈왈!',20,'#e5383b')+F(320,262,.44,'wow','up')+bd(60,80,'犭','#8a5a2c')+bd(340,80,'孟','#2c8a45')),
芳:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(150,190,1.2,0,[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+')" cy="-14" rx="10" ry="16" fill="#ff8fb0"/>').join('')+'<circle r="7" fill="#ffd34d"/>')+ln('M150 210V256','#3e8a3a',4)+[0,1,2].map(i=>pa('M'+(170+i*10)+' '+(160-i*14)+'q20 -10 40 0','none','#d64f80')).join('')+F(310,262,.5,'joy','down',{col:CP})+bd(60,60,'艹','#3e8a3a')+bd(340,80,'方','#8a5a2c')),
懲:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(130,262,.56,'base','reachR',{over:GLS,col:CO})+F(280,262,.44,'sad','down')+bubble(130,110,'다신 하지 마!',12)+bd(60,200,'徴','#2f78b8')+bd(340,80,'心','#e0604a')),
剣:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'base','reachR',{over:HELM})+tg(250,160,1,40,'<rect x="-5" y="-80" width="10" height="110" rx="4" fill="#c9a050" stroke="#8a6a2a" stroke-width="2"/><rect x="-16" y="28" width="32" height="6" fill="#555"/><rect x="-4" y="34" width="8" height="28" fill="#555"/>')+bd(60,80,'佥','#2f78b8')+bd(340,80,'刂','#777')),
彰:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tg(160,150,1,0,'<rect x="-60" y="-50" width="120" height="100" fill="#fff" stroke="#b8862a" stroke-width="5"/><circle cx="30" cy="20" r="16" fill="#e5383b"/><path d="M-40 -20h70M-40 0h50" stroke="#999" stroke-width="4"/>')+[[80,80],[240,80]].map(p=>spark(p[0],p[1],14,'#ffd34d')).join('')+F(310,262,.5,'joy','up',{over:CROWN})+bd(60,230,'章','#2f78b8')+bd(340,80,'彡','#7a4fc0')),
棋:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(120,170,160,60,'#e8b878','#a8723e',4)+[0,1,2,3].map(i=>ln('M'+(140+i*40)+' 170V230','#8a5a2c',1)).join('')+[[160,200,'#222'],[200,190,'#fff'],[240,210,'#222']].map(p=>ci(p[0],p[1],9,p[2],'#555',2)).join('')+F(80,262,.36,'base','reachR')+F(330,262,.36,'joy','reachL',{col:CB})+bd(60,60,'木','#8a5a2c')+bd(340,60,'其','#2c8a45')),
恒:()=>svg(sky('#e3f4ff','#fbfdff')+sun(80,70,24)+gr(256)+ln('M60 180H340','#2f78b8',4)+[60,160,260].map(x=>clock(x+40,140,16)).join('')+F(200,262,.44,'joy','down')+bd(60,230,'忄','#e0604a')+bd(340,230,'亘','#2f78b8')),
揚:()=>svg(sky('#e3f4ff','#fbfdff')+sun(320,60,28)+gr(256)+F(160,262,.56,'joy','up')+flag(160,40,1,'#e0604a')+bd(60,80,'扌','#2c8a45')+bd(340,200,'昜','#e0604a')),
冒:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+mt(260,256,260,160,'#9ad07a')+F(130,262,.6,'base','up',{over:'<path d="M50 70Q100 20 150 70Z" fill="#c9302c"/><rect x="40" y="66" width="120" height="10" fill="#7a1a1a"/>'})+flag(300,96,.8,'#ffd34d')+bd(60,60,'冃','#c9302c')+bd(340,200,'目','#2f78b8')),
曽:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(200,240,1.4)+[170,200,230].map(x=>pa('M'+x+' 180q10 -20 0 -40q-10 -20 0 -40','none','#ccc')).join('')+F(320,262,.4,'joy','reachL',{col:CO})+bd(60,80,'八','#999')+bd(60,200,'田','#8a5a2c'))
});
/* N1 Part 29 (倫陳憶潜梨克岳概拘黙) — 2026-12-13 */
Object.assign(S,{
倫:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[100,170,240,310].map((x,i)=>F(x,262,.3,'joy','waveR',{col:[undefined,CB,CP,CY][i]})).join('')+ln('M100 190H310','#2f78b8',3)+book(200,100,.6)+bd(60,80,'亻','#2c8a45')+bd(340,80,'侖','#2f78b8')),
陳:()=>svg(sky('#fff6dd','#fffaf2')+sun(330,60,24)+gr(256)+bx(80,200,240,14,'#c98b4f','#8a5a2c',3)+[110,160,210,260].map((x,i)=>i%2?lemon(x,190,.6):egg(x,190,.6)).join('')+F(340,262,.3,'joy','reachL')+bd(60,80,'阝','#8a6a3a')+bd(200,80,'東','#e0604a')),
憶:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.6,'base','down',{over:GLS})+cloud(270,110,.9,'#fff')+tg(270,110,1,0,'<rect x="-30" y="-18" width="60" height="36" fill="#bfe4ff" stroke="#2f78b8" stroke-width="2"/><circle r="8" fill="#ffd34d"/>')+bd(60,80,'忄','#e0604a')+bd(340,220,'意','#7a4fc0')),
潜:()=>svg(sky('#7cc8ff','#bfe4ff')+pa('M0 80H400','none','#fff')+F(200,200,.5,'joy','down',{rot:160})+[[260,120],[280,100],[270,80]].map(p=>ci(p[0],p[1],6,'none','#fff',2)).join('')+fish(100,200,.6,'#ffb36b')+bd(60,40,'氵','#2f78b8')+bd(340,40,'替','#e0604a')),
梨:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(150,256,1.2)+[[120,130],[180,140],[150,100]].map(p=>tg(p[0],p[1],1,0,'<path d="M0 -14Q10 -14 10 0Q14 14 0 16Q-14 14 -10 0Q-10 -14 0 -14Z" fill="#e8d870" stroke="#a89030" stroke-width="2"/>')).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'利','#e0604a')+bd(340,80,'木','#8a5a2c')),
克:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+mt(140,256,200,140,'#9ad07a')+F(140,120,.36,'joy','up',{over:HELM})+flag(180,60,.7,'#e0604a')+F(320,262,.4,'joy','up',{col:CB})+bd(340,80,'十','#555')+bd(60,80,'兄','#2c8a45')),
岳:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,380,210,'#7a9a8a')+mt(200,120,120,60,'#fff')+F(330,262,.36,'wow','up')+bd(60,80,'丘','#8a6a3a')+bd(60,200,'山','#3e8a3a')),
概:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(130,180,120,60,'#c98b4f','#8a5a2c',3)+pa('M130 180Q190 150 250 180Z','#ffe08a')+ln('M110 176H270','#8a5a2c',5)+F(320,262,.44,'joy','reachL')+bd(60,80,'木','#8a5a2c')+bd(340,80,'既','#2c8a45')),
拘:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(200,262,.6,'sad','down')+rope(140,180,260,180)+rope(140,190,260,190)+bd(60,80,'扌','#2c8a45')+bd(340,80,'句','#d9302c')),
黙:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+beast(140,240,1,'dog')+tg(140,200,1,0,'<rect x="-8" y="-6" width="16" height="12" fill="#333"/>')+F(300,262,.5,'base','down',{over:'<path d="M80 110h40" stroke="#333" stroke-width="4"/>'})+txt(300,90,'…',24,'#555')+bd(60,80,'黒','#333')+bd(60,200,'犬','#8a5a2c'))
});
/* N1 Part 30 (須偏雰遇諮卓亀糧簿炉) — 2026-12-13 */
Object.assign(S,{
須:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'base','down',{col:CO,over:'<path d="M80 120Q100 150 100 170M120 120Q100 150 100 170" stroke="#999" stroke-width="5" fill="none"/>'})+txt(310,90,'꼭!',20,'#e5383b')+bd(60,80,'彡','#7a4fc0')+bd(60,200,'頁','#2f78b8')),
偏:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M60 220L340 160','#8a5a2c',8)+ln('M200 190V256','#555',6)+[[100,200],[130,194],[160,188]].map((p,i)=>F(p[0],p[1],.24,'wow','up',{col:[undefined,CB,CP][i]})).join('')+bd(60,80,'亻','#2c8a45')+bd(340,80,'扁','#8a5a2c')),
雰:()=>svg(sky('#e0e6ee','#f4f6fa')+gr(256)+[80,160,240,320].map((x,i)=>el(x,100+(i%2)*30,60,18,'#fff')).join('')+F(200,262,.5,'zz','down')+[[100,200],[300,200]].map(p=>el(p[0],p[1],70,14,'#fff')).join('')+bd(60,60,'雨','#2f78b8')+bd(340,60,'分','#e0604a')),
遇:()=>svg(sky('#eef7ee','#fbfdfb')+road(240)+F(120,250,.5,'wow','waveR')+tg(280,250,1,0,'<ellipse cy="-40" rx="24" ry="30" fill="#a86a3a"/><circle cy="-80" r="20" fill="#a86a3a"/><ellipse cy="-76" rx="13" ry="10" fill="#f0c8a0"/><circle cx="-6" cy="-82" r="2.5" fill="#222"/><circle cx="6" cy="-82" r="2.5" fill="#222"/><circle cx="-20" cy="-82" r="7" fill="#f0c8a0"/><circle cx="20" cy="-82" r="7" fill="#f0c8a0"/>')+bd(60,80,'辶','#555')+bd(340,80,'禺','#a86a3a')),
諮:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(120,190,160,14,'#c98b4f','#8a5a2c',3)+[110,200,290].map((x,i)=>F(x,186,.3,'base','reachR',{col:[undefined,CB,CY][i],flip:i==2})).join('')+bubble(200,80,'어떻게 할까?',12)+bd(40,60,'言','#2f78b8')+bd(360,60,'咨','#2c8a45')),
卓:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(100,160,200,16,'#c98b4f','#8a5a2c',3)+[120,280].map(x=>ln('M'+x+' 176V256','#8a5a2c',8)).join('')+cup(170,150,.6)+bowl(230,154,.6)+F(330,262,.4,'joy','up')+bd(60,80,'⺊','#555')+bd(340,80,'早','#e0604a')),
亀:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+turtle(160,250,1.4)+F(320,262,.44,'joy','reachL')+bd(60,80,'亀','#3e7a2a')),
糧:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[100,150,200].map(x=>sack(x,256,.7)).join('')+tg(280,190,1,0,'<path d="M-40 0H40M0 0V-40M-40 0L-50 30H-30ZM40 0L30 30H50Z" stroke="#555" stroke-width="3" fill="#ddd"/>')+F(340,262,.3,'joy','up')+bd(60,80,'米','#b8862a')+bd(340,80,'量','#2f78b8')),
簿:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+book(150,180,1.4)+tg(150,150,1,0,'<path d="M-40 -10h70M-40 10h60" stroke="#999" stroke-width="3"/>')+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,60,'竹','#3e8a3a')+bd(340,80,'溥','#2f78b8')),
炉:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+bx(130,150,140,106,'#555','#333',4)+bx(160,180,80,60,'#2a1a0a','#333',3)+flame(200,236,.5)+F(330,262,.4,'joy','reachL',{col:CO})+bd(60,80,'火','#e0604a')+bd(340,80,'戸','#8a5a2c'))
});
/* N1 Part 31 (殊殖艦輩奇慢鶴謀拍丈) — 2026-12-13 */
Object.assign(S,{
殊:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[100,160,220].map(x=>F(x,262,.26,'base','down')).join('')+F(290,262,.36,'joy','up',{col:CR,over:CROWN})+spark(290,100,16,'#ffd34d')+bd(60,80,'歹','#555')+bd(340,80,'朱','#e5383b')),
殖:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[90,1],[140,1.2],[190,1],[240,1.3],[290,1]].map(p=>sprout(p[0],256,p[1])).join('')+arrow(80,90,300,90,'#3e8a3a')+F(350,262,.28,'joy','up')+bd(60,140,'歹','#555')+bd(340,140,'直','#2f78b8')),
艦:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#7cc8ff')+tg(200,200,1.4,0,'<path d="M-110 0H110L90 30H-90Z" fill="#8aa0b8" stroke="#4a5a6a" stroke-width="3"/><rect x="-40" y="-34" width="80" height="34" fill="#a8b8c8" stroke="#4a5a6a" stroke-width="3"/><rect x="-10" y="-60" width="20" height="26" fill="#a8b8c8" stroke="#4a5a6a" stroke-width="3"/>')+F(200,120,.26,'base','reachR',{over:GLS})+bd(60,60,'舟','#8a5a2c')+bd(340,60,'監','#2f78b8')),
輩:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+[80,170,260].map((x,i)=>car(x,236,.5,['#e0604a','#2f78b8','#ffd34d'][i])).join('')+[80,170,260].map((x,i)=>F(x,196,.2,'joy','up',{col:[undefined,CB,CY][i]})).join('')+bd(60,80,'非','#e5383b')+bd(340,80,'車','#2f78b8')),
奇:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.6,'wow','wide',{col:CV})+tg(200,90,1,0,'<text text-anchor="middle" font-size="44" fill="#7a4fc0" font-weight="700">?!</text>')+[[90,100],[310,100]].map(p=>star(p[0],p[1],12,'#b48ad8')).join('')+bd(60,200,'大','#2c8a45')+bd(340,200,'可','#2f78b8')),
慢:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bed(200,240,1.2)+F(200,216,.4,'zz','down',{rot:80})+zz(250,140)+F(340,262,.3,'sad','reachL',{col:CB})+bd(60,80,'忄','#e0604a')+bd(60,200,'曼','#7a4fc0')),
鶴:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(160,220,1.4,0,'<path d="M0 0V60M10 0V60" stroke="#333" stroke-width="3"/><ellipse cy="-10" rx="40" ry="20" fill="#fff" stroke="#999" stroke-width="2"/><path d="M30 -16Q50 -60 40 -80" stroke="#fff" stroke-width="8" fill="none"/><circle cx="40" cy="-82" r="8" fill="#fff" stroke="#999" stroke-width="2"/><circle cx="40" cy="-88" r="4" fill="#e5383b"/><path d="M46 -82L64 -78" stroke="#333" stroke-width="3"/><path d="M-40 -10Q-60 0 -44 10" fill="#333"/>')+F(320,262,.44,'wow','up')+bd(60,60,'隺','#2f78b8')+bd(340,80,'鳥','#999')),
謀:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(150,262,.5,'base','reachR',{over:GLS})+F(250,262,.5,'joy','reachL',{col:CV})+paper(160,90,80,60)+txt(200,180,'쉿',16,'#555')+bd(60,80,'言','#2f78b8')+bd(340,80,'某','#3e8a3a')),
拍:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'joy','up',{arms:[[80,110,30],[120,110,-30]]})+[[160,90],[240,90]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+txt(200,60,'짝짝!',18,'#e0604a')+bd(60,200,'扌','#2c8a45')+bd(340,200,'白','#999')),
丈:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M100 256V60','#e0604a',4)+[0,1,2,3,4].map(i=>ln('M100 '+(256-i*48)+'h14','#e0604a',3)).join('')+F(200,262,.7,'joy','up',{col:CO})+bd(340,80,'丈','#2c8a45'))
});
/* N1 Part 32 (寛覆胞隔浄没暇貞鑑陰) — 2026-12-13 */
Object.assign(S,{
寛:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pa('M60 110L200 50L340 110Z','#a8723e','#6a4a2a')+bx(80,110,240,146,'#fff8e8','#8a5a2c',3)+beast(160,250,.6,'sheep')+F(250,262,.44,'joy','wide')+bd(40,60,'宀','#8a5a2c')+bd(360,60,'萈','#999')),
覆:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bowl(160,180,1.6)+tg(160,140,1,180,'')+F(300,262,.5,'wow','up')+arrow(230,120,240,190,'#e5383b')+txt(160,240,'뒤집!',16,'#e5383b')+bd(60,80,'覀','#555')+bd(340,80,'復','#2c8a45')),
胞:()=>svg(sky('#f3fff3','#fbfffb')+gr(256)+[[120,140,40],[200,110,30],[180,190,34]].map(p=>ci(p[0],p[1],p[2],'#d8f0c8','#7ac06a',3)+ci(p[0],p[1],p[2]/3,'#9ad07a')).join('')+F(320,262,.44,'wow','up',{over:GLS})+bd(60,230,'月','#d64f80')+bd(340,80,'包','#2f78b8')),
隔:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+wall(190,100,20,156)+F(110,262,.44,'sad','reachR')+F(290,262,.44,'sad','reachL',{col:CB})+bd(60,80,'阝','#8a6a3a')+bd(340,80,'鬲','#555')),
浄:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(120,200,160,56,'#bfe4ff','#2f78b8',3)+[[150,180],[200,170],[250,180]].map(p=>ci(p[0],p[1],10,'#fff','#bfe4ff',2)).join('')+F(200,236,.36,'joy','down')+[[100,100],[300,100]].map(p=>spark(p[0],p[1],12,'#7cc8ff')).join('')+bd(60,60,'氵','#2f78b8')+bd(340,60,'争','#e0604a')),
没:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(170,'#7cc8ff')+stone(200,240,1)+[[200,180],[210,160],[195,140]].map(p=>ci(p[0],p[1],6,'none','#fff',2)).join('')+F(320,176,.36,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,60,'殳','#8a5a2c')),
暇:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,60,28)+gr(256)+bx(80,210,160,14,'#7cc8ff','#2f78b8',3)+F(160,210,.4,'zz','down',{rot:70})+cup(280,240,.6)+bd(60,80,'日','#e0604a')+bd(340,200,'叚','#8a5a2c')),
貞:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.66,'base','down',{over:'<path d="M60 150h80" stroke="#2f78b8" stroke-width="0"/>'})+[80,320].map(x=>coin(x,200,18)).join('')+arrow(130,200,100,200,'#999')+arrow(270,200,300,200,'#999')+bd(60,80,'卜','#555')+bd(340,80,'貝','#b8862a')),
鑑:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+tg(140,170,1,0,'<ellipse rx="50" ry="64" fill="#e0eef8" stroke="#b8862a" stroke-width="8"/><path d="M-20 -30L10 -40" stroke="#fff" stroke-width="6"/>')+ln('M140 234V256','#b8862a',8)+F(290,262,.5,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'監','#2f78b8')),
陰:()=>svg(sky('#e3f4ff','#fbfdff')+sun(340,50,24)+cloud(300,80,.7,'#ddd')+gr(256)+tree(150,256,1.3)+el(150,256,90,14,'#7a9a6a')+F(160,262,.36,'zz','down')+bd(60,80,'阝','#8a6a3a')+bd(60,200,'今','#2c8a45')+bd(340,200,'云','#999'))
});
/* N1 Part 33 (銘随烈尋稿丹啓丘棟壌) — 2026-12-13 */
Object.assign(S,{
銘:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tg(160,170,1,0,'<rect x="-70" y="-50" width="140" height="100" rx="6" fill="#d8b860" stroke="#8a6a2a" stroke-width="5"/><path d="M-40 -10h80M-40 14h50" stroke="#8a6a2a" stroke-width="4"/>')+F(310,262,.5,'base','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'名','#2f78b8')),
随:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,256,400,100,'#b8d88a')+path2(240)+[100,170,240,310].map((x,i)=>F(x,252,.26-i*.02,'joy','up',{col:[undefined,CB,CP,CY][i]})).join('')+bd(60,80,'阝','#8a6a3a')+bd(340,80,'辶','#555')),
烈:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+[90,160,230,300].map(x=>flame(x,236,.8)).join('')+F(350,262,.28,'wow','up',{col:CO})+bd(60,80,'列','#2f78b8')+bd(340,80,'灬','#e0604a')),
尋:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(150,262,.56,'base','reachR',{over:GLS})+tg(240,170,1,0,'<circle r="26" fill="#bfe4ff" stroke="#555" stroke-width="5" opacity=".8"/><path d="M18 18L40 40" stroke="#555" stroke-width="6"/>')+bubble(150,100,'어디 있지?',12)+bd(60,80,'⺕','#d64f80')+bd(340,80,'寸','#2c8a45')),
稿:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[0,1,2,3].map(i=>paper(100+i*6,200-i*30,100,26)).join('')+grain(260,256,1)+F(330,262,.4,'joy','reachL')+bd(60,80,'禾','#b8862a')+bd(340,80,'高','#2f78b8')),
丹:()=>svg(sky('#fff0e8','#fffaf6')+gr(256)+mt(160,256,240,140,'#a8723e')+gem(160,200,1.2,'#e5383b')+F(320,262,.44,'wow','up')+bd(340,80,'丹','#e5383b')),
啓:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+door(150,256,1.2)+F(270,262,.56,'joy','reachL')+bubble(280,100,'똑똑!',14)+sun(80,60,20)+bd(40,200,'戸','#8a5a2c')+bd(360,200,'口','#d9302c')),
丘:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 256Q100 160 200 220Q300 160 400 256Z','#9ad07a','#3e8a3a')+F(100,200,.3,'joy','up')+F(300,200,.3,'joy','waveL',{col:CB})+bd(340,80,'丘','#3e8a3a')),
棟:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M70 140L200 70L330 140','none','#8a5a2c')+ln('M60 140H340','#7a4f28',12)+[90,310].map(x=>ln('M'+x+' 146V256','#8a5a2c',8)).join('')+F(200,262,.4,'joy','up',{over:HELM})+bd(40,60,'木','#8a5a2c')+bd(360,60,'東','#e0604a')),
壌:()=>svg(sky('#eef7ee','#fbfdfb')+pa('M0 210H400V300H0Z','#8a5a2c')+[[80,240],[160,260],[240,240],[320,260]].map(p=>el(p[0],p[1],14,6,'#6a3a1a')).join('')+[120,200,280].map(x=>sprout(x,210,1)).join('')+F(350,216,.3,'joy','up',{hat:true})+bd(60,80,'土','#a8723e')+bd(340,80,'襄','#2c8a45'))
});
/* N1 Part 34 (漫玄粘悟舗妊騰遂狂栃) — 2026-12-13 */
Object.assign(S,{
漫:()=>svg(sky('#bfe4ff','#e8f6ff',150)+water(190,'#7cc8ff')+[0,1,2].map(i=>el(200,220+i*20,60+i*60,10+i*4,'none','#fff')).join('')+F(200,226,.36,'zz','down')+bd(60,80,'氵','#2f78b8')+bd(340,80,'曼','#7a4fc0')),
玄:()=>svg(sky('#1e1a3a','#3a3460')+[[80,60],[200,90],[320,50],[140,140],[280,160]].map(p=>star(p[0],p[1],5,'#fff')).join('')+gr(256,'#2a2a4a')+F(200,262,.5,'wow','up',{col:CV})+bd(60,200,'亠','#bfe4ff')+bd(340,200,'幺','#b48ad8')),
粘:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(160,230,1.2)+pa('M150 200Q160 150 140 120','none','#fff')+tg(150,120,1,0,'<circle r="10" fill="#fff" stroke="#ccc" stroke-width="2"/>')+F(290,262,.5,'wow','reachL')+bd(60,80,'米','#b8862a')+bd(340,80,'占','#2f78b8')),
悟:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'wow','up')+lamp(200,60,.7)+[[120,90],[280,90]].map(p=>spark(p[0],p[1],14,'#ffd34d')).join('')+txt(310,170,'아하!',18,'#e0604a')+bd(60,200,'忄','#e0604a')+bd(340,240,'吾','#2c8a45')),
舗:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+house(200,256,1.1)+pa('M110 150H290L300 170H100Z','#e5383b')+sign(200,120,'가게','#2f78b8')+F(330,262,.36,'joy','waveL')+bd(60,80,'舎','#8a5a2c')+bd(340,80,'甫','#3e8a3a')),
妊:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(180,262,.66,'joy','down',{col:CP,arms:[[60,150,40],[140,150,-40]]})+heart(180,170,.8)+[[300,110],[330,140]].map(p=>tad(p[0],p[1],.2,'joy')).join('')+bd(60,80,'女','#d64f80')+bd(340,220,'壬','#2c8a45')),
騰:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+beast(140,200,1,'horse')+arrow(240,240,300,90,'#e5383b')+chart(300,160,1)+F(350,262,.28,'wow','up')+bd(60,80,'朕','#7a4fc0')+bd(60,240,'馬','#8a5a2c')),
遂:()=>svg(sky('#fff6dd','#fffaf2')+path2(240)+beast(110,236,.7,'pig')+flag(330,150,.8,'#e5383b')+F(260,250,.44,'joy','up')+bd(60,80,'辶','#555')+bd(200,80,'㒸','#d64f80')),
狂:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+beast(160,240,1.1,'dog')+tg(150,170,1,0,'<path d="M-20 0L0 -20L20 0Z" fill="#ffd34d" stroke="#b8862a" stroke-width="2"/>')+[[90,120],[230,110]].map(p=>note(p[0],p[1],22,'#e0604a','♪')).join('')+F(320,262,.44,'wow','up')+bd(60,80,'犭','#8a5a2c')+bd(340,80,'王','#b8862a')),
栃:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(160,256,1.3)+[[120,140],[150,110],[190,130],[170,160],[200,100]].map(p=>ci(p[0],p[1],8,'#8a5a2c','#5a3a1a',2)).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'木','#8a5a2c')+bd(340,80,'万','#2f78b8'))
});
/* N1 Part 35 (岐緯培衰艇屈淡抽披廷) — 2026-12-13 */
Object.assign(S,{
岐:()=>svg(sky('#eef7ee','#fbfdfb')+mt(200,180,380,120,'#b8d88a')+pa('M200 300L200 220L120 170M200 220L280 170','none','#c9a050')+F(200,262,.4,'wow','up')+sign(200,170,'?','#2f78b8')+bd(60,80,'山','#3e8a3a')+bd(340,80,'支','#2c8a45')),
緯:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(90,90,180,140,'#fff8e8','#8a5a2c',4)+[0,1,2,3,4,5].map(i=>ln('M'+(110+i*28)+' 90V230','#bbb',2)).join('')+[0,1,2,3].map(i=>ln('M90 '+(120+i*30)+'H270','#e0604a',4)).join('')+F(330,262,.4,'joy','reachL')+bd(40,60,'糸','#7a4fc0')+bd(360,60,'韋','#8a5a2c')),
培:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#8a5a2c')+pa('M120 240Q170 200 220 240Z','#a8723e')+sprout(170,210,1.4)+F(300,246,.5,'joy','reachL',{hat:true})+bd(60,80,'土','#a8723e')+bd(340,80,'咅','#d9302c')),
衰:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+SH(150,170,1,'#a8b8c8')+[[140,170],[160,190]].map(p=>ci(p[0],p[1],8,'#e6e6ee','#888',2)).join('')+tg(150,240,1,0,'<path d="M-10 0q4 -8 8 0q4 8 8 0" stroke="#888" stroke-width="2" fill="none"/>')+F(300,262,.5,'sad','down',{col:CO})+bd(60,80,'衣','#2f78b8')+bd(340,80,'中','#e5383b')),
艇:()=>svg(sky('#bfe4ff','#e8f6ff',160)+water(200,'#7cc8ff')+boat(200,206,1.2,'#e0604a')+F(200,196,.3,'joy','reachR')+[0,1,2].map(i=>pa('M'+(80-i*20)+' '+(214+i*6)+'h30','none','#fff')).join('')+bd(60,80,'舟','#8a5a2c')+bd(340,80,'廷','#2f78b8')),
屈:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pa('M200 256V120Q200 80 240 80H360V256Z','#a8723e','#6a4a2a')+pa('M260 256V170Q260 150 280 150H300Q320 150 320 170V256Z','#2a1a0a')+F(230,262,.4,'base','down',{rot:30})+bd(60,80,'尸','#555')+bd(60,200,'出','#e0604a')),
淡:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+cup(170,230,1.4)+pa('M150 180h40','none','#bfe4ff')+F(300,262,.5,'joy','down')+txt(170,120,'싱겁~',16,'#2f78b8')+bd(60,80,'氵','#2f78b8')+bd(340,80,'炎','#e0604a')),
抽:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+bx(110,170,120,86,'#ffd34d','#b8862a',4)+ci(170,170,14,'#333')+tg(170,120,1,10,'<rect x="-14" y="-24" width="28" height="44" fill="#fff" stroke="#e5383b" stroke-width="3"/>')+F(300,262,.5,'wow','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'由','#2f78b8')),
披:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.6,'joy','wide')+paper(90,80,220,50)+txt(200,112,'짜잔!',18,'#e0604a')+bd(60,230,'扌','#2c8a45')+bd(340,230,'皮','#8a5a2c')),
廷:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+pa('M80 120L200 60L320 120Z','#c9302c','#7a1a1a')+[110,170,230,290].map(x=>ln('M'+x+' 120V256','#c9302c',10)).join('')+F(200,262,.44,'base','down',{over:CROWN})+bd(40,200,'廴','#555')+bd(360,200,'壬','#2c8a45'))
});
/* N1 Part 36 (錦准奨浸剰胆繊駒虚霊) — 2026-12-13 */
Object.assign(S,{
錦:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(160,160,1,0,'<path d="M-70 -50H70V50H-70Z" fill="#c9302c" stroke="#b8862a" stroke-width="5"/>'+[[-40,-20],[0,10],[40,-20],[-20,30],[30,30]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="#ffd34d"/>').join(''))+F(310,262,.5,'joy','up',{bow:true})+bd(60,240,'金','#b8862a')+bd(340,80,'帛','#c9302c')),
准:()=>svg(sky('#e8f4ff','#f8fcff')+gr(256,'#dff0ff')+bird(150,200,1.2,'#bfe4ff')+stamp(250,170,1)+F(330,262,.4,'joy','up')+bd(60,80,'冫','#2f78b8')+bd(340,80,'隹','#2f78b8')),
奨:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.56,'joy','waveR',{over:HELM})+F(280,262,.44,'wow','up',{col:CB})+star(280,90,16,'#ffd34d')+bubble(130,100,'힘내!',14)+bd(60,200,'将','#2f78b8')+bd(340,200,'大','#2c8a45')),
浸:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(110,190,180,66,'#7cc8ff','#2f78b8',4)+F(200,236,.4,'joy','down')+[[150,150],[250,150]].map(p=>pa('M'+p[0]+' '+p[1]+'q10 -20 0 -40','none','#bbb')).join('')+bd(60,80,'氵','#2f78b8')+bd(340,80,'⺕','#d64f80')),
剰:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,200,1.4,0,'<path d="M-50 0A50 50 0 0 1 50 0Z" fill="#ffb36b" stroke="#c0603a" stroke-width="3"/><path d="M10 0L40 -30" stroke="#fff" stroke-width="3"/>')+tg(260,200,1,0,'<path d="M0 0L30 -30A42 42 0 0 1 40 0Z" fill="#ffb36b" stroke="#c0603a" stroke-width="3"/>')+F(330,262,.36,'joy','up')+bd(60,80,'乗','#2f78b8')+bd(340,80,'刂','#777')),
胆:()=>svg(sky('#fff6dd','#fffaf2')+sun(80,60,24)+gr(256)+F(200,262,.66,'base','wide',{over:BAND})+txt(320,100,'대담!',18,'#e0604a')+bd(60,200,'月','#d64f80')+bd(340,200,'旦','#e0604a')),
繊:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[0,1,2,3,4,5].map(i=>pa('M60 '+(110+i*10)+'Q200 '+(90+i*10)+' 300 '+(120+i*10),'none',['#ff8fb0','#ffd34d','#7cc8ff','#7ac06a','#b48ad8','#ffb36b'][i])).join('')+F(330,262,.44,'joy','reachL')+bd(60,220,'糸','#7a4fc0')+bd(340,80,'韱','#3e8a3a')),
駒:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(150,240,.6,'horse')+F(280,262,.5,'joy','reachL')+heart(150,140,.6)+bd(60,80,'馬','#8a5a2c')+bd(340,80,'句','#d9302c')),
虚:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bx(100,170,120,86,'#e8b878','#a8723e',4)+pa('M100 170L80 140H200L220 170','#d8a868','#a8723e')+F(300,262,.5,'sad','reachL')+txt(160,120,'텅…',18,'#555')+bd(60,60,'虍','#e0904a')+bd(340,80,'业','#3e8a3a')),
霊:()=>svg(sky('#1e2a3a','#3a4a5a')+rain(40,360)+gr(256,'#2a3a4a')+[[100,150],[160,120],[240,160],[300,130],[200,190]].map(p=>ci(p[0],p[1],6,'#fff8a0')+ci(p[0],p[1],14,'#fff8a0',undefined,undefined)).join('')+F(200,262,.44,'wow','up',{col:CV})+bd(60,60,'雨','#7cc8ff')+bd(340,60,'亚','#b48ad8'))
});
}})();
