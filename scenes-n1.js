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
const tiger=(x,y,s)=>tg(x,y,s,0,'<ellipse cy="-30" rx="44" ry="28" fill="#ffa040" stroke="#a85a1a" stroke-width="3"/><path d="M-20 -54v20M0 -58v22M20 -54v20" stroke="#333" stroke-width="5"/><circle cx="46" cy="-52" r="24" fill="#ffa040" stroke="#a85a1a" stroke-width="3"/><circle cx="32" cy="-72" r="7" fill="#ffa040" stroke="#a85a1a" stroke-width="3"/><circle cx="60" cy="-72" r="7" fill="#ffa040" stroke="#a85a1a" stroke-width="3"/><circle cx="40" cy="-56" r="3" fill="#222"/><circle cx="54" cy="-56" r="3" fill="#222"/><ellipse cx="48" cy="-44" rx="10" ry="7" fill="#fff"/><path d="M-44 -30Q-70 -40 -64 -60" stroke="#ffa040" stroke-width="6" fill="none"/><rect x="-34" y="-8" width="10" height="16" fill="#ffa040"/><rect x="24" y="-8" width="10" height="16" fill="#ffa040"/>');
const whale=(x,y,s)=>tg(x,y,s,0,'<path d="M-80 0Q-80 -50 0 -50Q70 -50 80 0Q60 30 0 30Q-60 30 -80 0Z" fill="#5a8ac0" stroke="#2a4a7a" stroke-width="3"/><path d="M-80 0L-110 -24L-104 10Z" fill="#5a8ac0" stroke="#2a4a7a" stroke-width="3"/><path d="M-30 14Q20 26 70 6" stroke="#bfe4ff" stroke-width="10" fill="none"/><circle cx="44" cy="-14" r="5" fill="#222"/><path d="M10 -50q-6 -20 -16 -28M10 -50q6 -20 16 -28" stroke="#7cc8ff" stroke-width="4" fill="none"/>');
const fall=(x,w)=>pa('M'+x+' 40H'+(x+w)+'V256H'+x+'Z','#bfe4ff')+[0,1,2,3].map(i=>ln('M'+(x+10+i*w/4)+' 40V256','#fff',3)).join('');
const horns=(c)=>'<path d="M70 70L60 30L90 60M130 70L140 30L110 60" fill="'+(c||'#e5383b')+'"/>';
const harp=(x,y,s)=>tg(x,y,s,0,'<rect x="-90" y="-12" width="180" height="24" rx="10" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/>'+[-70,-40,-10,20,50,80].map(v=>'<path d="M'+v+' -12V12" stroke="#fff" stroke-width="2"/>').join(''));
/* N1 Part 37 (悔諭惨虐翻墜沼据徐搭) — 2026-12-13 */
Object.assign(S,{
悔:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down',{arms:[[80,110,20],[120,110,-20]]})+bowl(320,240,.6)+tg(330,226,1,0,'<path d="M-10 0l20 0" stroke="#e5383b" stroke-width="3"/>')+txt(200,70,'아, 그러지 말걸…',14,'#555')+bd(60,200,'忄','#e0604a')+bd(340,140,'毎','#d64f80')),
諭:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.6,'base','reachR',{over:GLS,col:CO})+F(280,262,.36,'sad','down',{col:CB})+bubble(150,90,'천천히 해 보자',12)+bd(60,200,'言','#2f78b8')+bd(340,80,'俞','#3e8a3a')),
惨:()=>svg(sky('#a8b0c0','#d8dce4')+rain(40,360)+gr(256,'#8a8a7a')+tg(140,240,1,0,'<path d="M0 0Q-6 -40 -30 -50M0 0Q4 -30 20 -40" stroke="#6a7a5a" stroke-width="4" fill="none"/><circle cx="-30" cy="-50" r="8" fill="#a89a8a"/>')+F(280,262,.56,'sad','down')+bd(60,80,'忄','#e0604a')+bd(340,80,'参','#555')),
虐:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+tiger(140,250,1.1)+F(320,262,.36,'sad','down',{col:CY})+tg(250,110,1,0,'<circle r="26" fill="#fff" stroke="#e5383b" stroke-width="5"/><path d="M-18 18L18 -18" stroke="#e5383b" stroke-width="5"/>')+bd(60,80,'虍','#e0904a')+bd(340,80,'⺕','#d64f80')),
翻:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+flag(170,230,1.2,'#7cc8ff')+arrow(260,90,300,140,'#2f78b8')+F(300,262,.5,'wow','up')+bd(60,200,'番','#8a5a2c')+bd(340,80,'羽','#999')),
墜:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[[200,80],[200,130]].map(p=>ln('M'+(p[0]-20)+' '+(p[1]-20)+'v-20M'+(p[0]+20)+' '+(p[1]-20)+'v-20','#bbb',2)).join('')+F(200,220,.4,'wow','up',{rot:180})+el(200,252,60,8,'#c9a27a')+bd(60,80,'隊','#2f78b8')+bd(340,200,'土','#a8723e')),
沼:()=>svg(sky('#d8e0c8','#ecf0e4')+gr(256,'#9aa870')+el(200,230,150,36,'#6a8a5a','#4a6a3a',3)+[[140,220],[260,236]].map(p=>el(p[0],p[1],20,8,'#7ac06a')).join('')+F(200,236,.34,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'召','#d9302c')),
据:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+house(110,256,.6)+bx(200,200,80,56,'#c98b4f','#8a5a2c',3)+F(300,262,.5,'base','reachL',{over:BAND})+arrow(290,140,250,190,'#555')+bd(60,80,'扌','#2c8a45')+bd(340,80,'居','#8a5a2c')),
徐:()=>svg(sky('#eef7ee','#fbfdfb')+path2(240)+tg(130,236,1,0,'<path d="M-20 0Q-20 -30 0 -30Q20 -30 20 0Z" fill="#c9a050"/><circle cx="26" cy="-8" r="8" fill="#b8d88a"/>')+F(280,250,.44,'zz','reachL')+txt(200,120,'천천히~',16,'#3e8a3a')+bd(60,80,'彳','#555')+bd(340,80,'余','#2f78b8')),
搭:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+car(200,236,1.2,'#ffd34d')+F(170,186,.26,'joy','up')+F(230,186,.26,'joy','up',{col:CB})+F(330,262,.36,'joy','reachL',{col:CP})+bd(60,80,'扌','#2c8a45')+bd(340,80,'荅','#3e8a3a'))
});
/* N1 Part 38 (盾滝軌妨擦鯨荘諾雷漂) — 2026-12-13 */
Object.assign(S,{
盾:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+rain(60,340)+F(180,262,.6,'base','wide')+tg(240,180,1,0,'<path d="M-36 -50H36V0Q36 40 0 56Q-36 40 -36 0Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="5"/>')+bd(60,80,'𠂆','#555')+bd(340,80,'目','#2f78b8')),
滝:()=>svg(sky('#e3f4ff','#fbfdff')+mt(80,256,200,240,'#7a9a8a')+mt(330,256,200,240,'#7a9a8a')+fall(160,80)+el(200,256,100,16,'#fff')+F(310,262,.36,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,60,'竜','#3e8a3a')),
軌:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[200,230].map(y=>ln('M20 '+y+'Q200 '+(y-60)+' 380 '+y,'#777',5)).join('')+[60,120,180,240,300].map(x=>ln('M'+x+' 190v50','#8a5a2c',5)).join('')+car(200,186,.6,'#e0604a')+F(340,262,.3,'joy','up')+bd(60,80,'車','#2f78b8')+bd(340,80,'九','#2c8a45')),
妨:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(110,262,.44,'sad','reachR')+F(230,262,.5,'joy','wide',{col:CP,bow:true})+flag(330,170,.8,'#e5383b')+bd(60,80,'女','#d64f80')+bd(340,80,'方','#8a5a2c')),
擦:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,170,140,40,'#ffffff','#999',3)+tg(160,180,1,0,'<rect x="-30" y="-10" width="60" height="20" rx="6" fill="#ff8fb0" stroke="#d64f80" stroke-width="2"/>')+[[110,200],[220,200]].map(p=>spark(p[0],p[1],8,'#999')).join('')+F(300,262,.56,'joy','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'察','#2f78b8')),
鯨:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(180,'#5aa8e0')+whale(190,200,1.3)+F(330,176,.3,'wow','up')+bd(60,80,'魚','#2f78b8')+bd(340,80,'京','#8a5a2c')),
荘:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,340].map(x=>tree(x,256,.9)).join('')+house(200,256,1.1,'#fff8e8')+F(200,262,.36,'base','down',{over:CROWN})+bd(60,60,'艹','#3e8a3a')+bd(340,60,'壮','#2f78b8')),
諾:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'base','reachR',{col:CB})+F(270,262,.56,'joy','up')+tg(270,90,1,0,'<circle r="24" fill="none" stroke="#e5383b" stroke-width="6"/>')+bubble(120,100,'될까요?',12)+bd(60,200,'言','#2f78b8')+bd(340,200,'若','#3e8a3a')),
雷:()=>svg(sky('#5a6a8a','#8a9ab8')+cloud(200,80,1.2,'#bbc')+bolt(200,160,1.2)+field(60,220,280,36)+F(340,262,.36,'wow','up')+bd(60,60,'雨','#bfe4ff')+bd(60,200,'田','#8a5a2c')),
漂:()=>svg(sky('#bfe4ff','#e8f6ff',160)+water(200,'#7cc8ff')+tg(200,206,1,0,'<ellipse rx="40" ry="10" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/>')+F(200,206,.3,'zz','down',{rot:10})+[0,1].map(i=>pa('M'+(100+i*180)+' 220q10 -6 20 0','none','#fff')).join('')+bd(60,80,'氵','#2f78b8')+bd(340,80,'票','#e0604a'))
});
/* N1 Part 39 (懐勘栽拐駄添冠斜浪亜) — 2026-12-13 */
Object.assign(S,{
懐:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{arms:[[60,150,40],[140,150,-40]]})+tg(200,186,1,0,'<path d="M-30 0H30V30H-30Z" fill="#fff" stroke="#999" stroke-width="2"/><circle r="10" cy="15" fill="#ffd34d"/>')+heart(300,90,.8)+bd(60,80,'忄','#e0604a')+bd(340,200,'褱','#2f78b8')),
勘:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(160,262,.6,'base','down',{over:GLS})+tg(270,170,1,0,'<rect x="-34" y="-46" width="68" height="92" rx="8" fill="#555"/><rect x="-26" y="-38" width="52" height="24" fill="#bfe4ff"/>'+[0,1,2].map(r=>[0,1,2].map(c=>'<rect x="'+(-24+c*18)+'" y="'+(-6+r*16)+'" width="12" height="10" fill="#ddd"/>').join('')).join(''))+bd(60,80,'甚','#e0604a')+bd(340,80,'力','#e0604a')),
栽:()=>svg(sky('#eef7ee','#fbfdfb')+gr(240,'#8a5a2c')+sprout(200,240,1.6)+F(300,246,.5,'joy','reachL',{hat:true})+tg(120,220,1,0,'<path d="M0 -40V10M-10 10H10" stroke="#777" stroke-width="5"/>')+bd(60,80,'𢦏','#777')+bd(340,80,'木','#8a5a2c')),
拐:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bird(260,80,1.2,'#333')+tg(290,100,1,0,'<path d="M-20 0Q0 -24 20 0Z" fill="#c9302c"/>')+F(150,262,.56,'wow','reachR')+txt(150,110,'내 모자!',14,'#e5383b')+bd(60,200,'扌','#2c8a45')+bd(340,200,'另','#2f78b8')),
駄:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+beast(170,240,1.2,'horse')+[140,180].map(x=>sack(x,170,.4)).join('')+F(330,262,.4,'joy','reachL')+bd(60,80,'馬','#8a5a2c')+bd(340,80,'太','#2c8a45')),
添:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(110,170,120,86,'#ff8fb0','#d64f80',4)+bx(160,140,40,30,'#ffd34d','#b8862a',3)+F(300,262,.5,'joy','reachL')+arrow(260,120,200,140,'#3e8a3a')+bd(60,80,'氵','#2f78b8')+bd(340,80,'天','#2f78b8')),
冠:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'joy','up',{over:CROWN})+[[110,90],[290,90]].map(p=>spark(p[0],p[1],14,'#ffd34d')).join('')+bd(60,200,'冖','#999')+bd(340,200,'元','#2c8a45')),
斜:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 256L400 130V256Z','#9ad07a','#3e8a3a')+F(200,196,.4,'wow','up',{rot:-18})+ball(120,226,16,'#e0604a')+bd(60,80,'余','#2f78b8')+bd(340,80,'斗','#8a5a2c')),
浪:()=>svg(sky('#bfe4ff','#e8f6ff',150)+pa('M0 300V200Q60 140 120 200T240 200T360 200T400 200V300Z','#5aa8e0','#2f78b8')+[60,180,300].map(x=>pa('M'+x+' 200q20 -30 50 -20','none','#fff')).join('')+boat(200,190,.8)+F(200,180,.24,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'良','#2c8a45')),
亜:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(110,200,80,56,'#ffd34d','#b8862a',3)+txt(150,240,'1',26,'#b8862a',700)+bx(220,220,80,36,'#ddd','#999',3)+txt(260,250,'2',22,'#777',700)+F(150,200,.3,'joy','up')+F(260,220,.3,'joy','up',{col:CB})+bd(340,80,'亜','#8a5a2c'))
});
/* N1 Part 40 (詐壇勲魔酬紫紋卸欄逸) — 2026-12-13 */
Object.assign(S,{
詐:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.56,'joy','reachR',{col:CV,over:'<path d="M50 50h100v20h-100z" fill="#333"/>'})+coin(240,180,24)+txt(240,186,'?',22,'#b8862a',700)+F(320,262,.36,'wow','up',{col:CB})+bd(60,80,'言','#2f78b8')+bd(340,80,'乍','#e0604a')),
壇:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(120,190,160,66,'#c98b4f','#8a5a2c',4)+F(200,190,.44,'joy','waveR')+[60,340].map(x=>F(x,262,.24,'joy','up',{col:CB})).join('')+bd(40,80,'土','#a8723e')+bd(360,80,'亶','#2f78b8')),
勲:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'joy','down',{over:'<circle cx="100" cy="150" r="14" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/><path d="M92 130L100 140L108 130" stroke="#e5383b" stroke-width="6"/>'})+[[90,90],[310,90]].map(p=>star(p[0],p[1],14,'#ffd34d')).join('')+bd(60,200,'熏','#999')+bd(340,200,'力','#e0604a')),
魔:()=>svg(sky('#2a1e3a','#4a3a5a')+moon(320,60,22)+gr(256,'#4a3a5a')+F(200,262,.66,'joy','wide',{col:CV,over:horns()})+tg(280,200,1,0,'<path d="M0 0Q20 -10 10 -30L20 -36L0 -40" stroke="#e5383b" stroke-width="5" fill="none"/>')+bd(60,80,'麻','#7ac06a')+bd(60,200,'鬼','#bfe4ff')),
酬:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'joy','reachR')+F(280,262,.5,'joy','reachL',{col:CB})+bag(200,190,.6)+arrow(240,140,170,140,'#3e8a3a')+bd(60,80,'酉','#a03a2a')+bd(340,80,'州','#2f78b8')),
紫:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[[120,130],[160,110],[200,140],[140,170],[180,180]].map(p=>tg(p[0],p[1],1,0,'<ellipse rx="12" ry="18" fill="#9a6ad8"/>')).join('')+ln('M160 190V256','#3e8a3a',4)+yarn(260,220,'#9a6ad8')+F(330,262,.4,'joy','up',{col:CV})+bd(60,80,'此','#2c8a45')+bd(340,80,'糸','#7a4fc0')),
紋:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,160,1,0,'<rect x="-70" y="-60" width="140" height="120" fill="#2f78b8"/>'+[-40,0,40].map(x=>[-30,10,50].map(y=>'<circle cx="'+x+'" cy="'+(y-10)+'" r="10" fill="none" stroke="#fff" stroke-width="3"/>').join('')).join(''))+F(310,262,.5,'joy','reachL')+bd(60,240,'糸','#7a4fc0')+bd(340,80,'文','#2f78b8')),
卸:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+car(130,236,1.1,'#2f78b8')+[230,270].map(x=>bx(x,206,34,30,'#e8b878','#a8723e',3)).join('')+F(330,250,.4,'joy','reachL')+arrow(180,170,230,200,'#555')+bd(60,80,'午','#e0604a')+bd(340,80,'卩','#2c8a45')),
欄:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M40 170H360','#8a5a2c',8)+[60,110,160,210,260,310].map(x=>ln('M'+x+' 170V256','#8a5a2c',5)).join('')+F(200,170,.3,'joy','waveR')+bd(40,80,'木','#8a5a2c')+bd(360,80,'闌','#2f78b8')),
逸:()=>svg(sky('#eef7ee','#fbfdfb')+path2(240)+tg(110,236,1,0,'<ellipse cy="-16" rx="22" ry="16" fill="#fff" stroke="#999" stroke-width="2"/><circle cx="18" cy="-30" r="12" fill="#fff" stroke="#999" stroke-width="2"/><ellipse cx="14" cy="-54" rx="5" ry="16" fill="#fff" stroke="#999" stroke-width="2"/><ellipse cx="26" cy="-52" rx="5" ry="16" fill="#fff" stroke="#999" stroke-width="2"/><circle cx="22" cy="-32" r="2.5" fill="#e5383b"/>')+[60,80].map(x=>pa('M'+x+' 220h-30','none','#bbb')).join('')+F(290,250,.44,'wow','reachL')+bd(60,80,'辶','#555')+bd(340,80,'兔','#999'))
});
/* N1 Part 41 (涯拓瓶獄尚阜彫穏顕巧) — 2026-12-13 */
Object.assign(S,{
涯:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#5aa8e0')+pa('M220 300V120H400V300Z','#a8723e','#6a4a2a')+F(280,120,.36,'wow','up')+txt(120,110,'끝없는 바다',14,'#2f78b8')+bd(60,60,'氵','#2f78b8')+bd(340,240,'厓','#8a5a2c')),
拓:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[90,240],[130,250]].map(p=>stone(p[0],p[1],.6)).join('')+field(180,200,180,56)+F(150,262,.5,'joy','reachR',{hat:true})+bd(60,80,'扌','#2c8a45')+bd(340,80,'石','#777')),
瓶:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[140,200,260].map((x,i)=>bottle(x,256,1,['#7cc8ff','#7ac06a','#ff8fb0'][i])).join('')+F(340,262,.3,'joy','up')+bd(60,80,'并','#2c8a45')+bd(60,200,'瓦','#a03a2a')),
獄:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bx(110,100,180,156,'#c8c8d0','#777',4)+[140,170,200,230,260].map(x=>ln('M'+x+' 100V256','#555',6)).join('')+F(200,256,.36,'sad','down')+beast(330,240,.5,'dog')+bd(60,80,'犭','#8a5a2c')+bd(340,80,'言','#2f78b8')),
尚:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+house(200,256,1.1)+[[160,80],[200,64],[240,80]].map(p=>spark(p[0],p[1],10,'#ffd34d')).join('')+F(330,262,.36,'joy','up')+bd(60,80,'⺌','#2c8a45')+bd(60,200,'冋','#8a5a2c')),
阜:()=>svg(sky('#e3f4ff','#fbfdff')+[0,1,2].map(i=>pa('M'+(60+i*40)+' '+(256-i*50)+'H'+(340-i*40)+'V'+(256-(i+1)*50+50),'#9ad07a','#3e8a3a')).join('')+bx(60,206,280,50,'#9ad07a','#3e8a3a',0)+bx(100,156,200,50,'#b8d88a','#3e8a3a',0)+bx(140,106,120,50,'#d0e8a8','#3e8a3a',0)+F(200,106,.3,'joy','up')+bd(340,60,'阜','#3e8a3a')),
彫:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(150,200,1.2,0,'<rect x="-40" y="-60" width="80" height="116" rx="10" fill="#e8b878" stroke="#a8723e" stroke-width="3"/><circle cy="-20" r="20" fill="none" stroke="#8a5a2c" stroke-width="3"/><circle cx="-7" cy="-24" r="3" fill="#8a5a2c"/><circle cx="7" cy="-24" r="3" fill="#8a5a2c"/>')+F(290,262,.5,'base','reachL',{over:GLS})+[[220,150],[230,170]].map(p=>spark(p[0],p[1],6,'#a8723e')).join('')+bd(60,80,'周','#2f78b8')+bd(340,80,'彡','#7a4fc0')),
穏:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[80,120].map(x=>grain(x,256,1)).join('')+F(230,262,.6,'zz','down')+zz(290,100)+bd(60,80,'禾','#b8862a')+bd(340,200,'急','#e5383b')),
顕:()=>svg(sky('#fff6dd','#fffaf2')+sun(200,70,30)+gr(256)+F(200,262,.6,'wow','up')+[[110,130],[290,130]].map(p=>spark(p[0],p[1],14,'#ffd34d')).join('')+txt(320,200,'짠!',18,'#e0604a')+bd(60,200,'㬎','#e0604a')+bd(60,80,'頁','#7a4fc0')),
巧:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,200,1.2,0,'<path d="M-50 0H50L30 -50H-30Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/><path d="M-30 -50L0 -80L30 -50" stroke="#2f78b8" stroke-width="3" fill="#bfe4ff"/>')+F(300,262,.5,'joy','reachL',{over:GLS})+spark(220,120,10)+bd(60,80,'工','#2f78b8')+bd(340,80,'丂','#2c8a45'))
});
/* N1 Part 42 (矛垣欺釣缶粧隻葛粛愚) — 2026-12-13 */
Object.assign(S,{
矛:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+ln('M150 256L230 50','#8a5a2c',6)+tg(232,46,1,21,'<path d="M0 -24L8 0L0 6L-8 0Z" fill="#bbb" stroke="#777" stroke-width="2"/>')+flag(222,74,.5,'#e0604a')+F(300,262,.5,'base','reachL',{over:HELM})+bd(60,80,'矛','#777')),
垣:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+wall(40,170,320,86)+tree(320,170,.7)+F(120,170,.3,'joy','waveR')+bd(40,60,'土','#a8723e')+bd(360,60,'亘','#2f78b8')),
欺:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.5,'joy','reachR',{col:CV})+bx(190,200,60,56,'#e8b878','#a8723e',3)+txt(220,190,'?',22,'#7a4fc0',700)+F(320,262,.44,'wow','reachL',{col:CB})+bd(60,80,'其','#2c8a45')+bd(340,80,'欠','#2f78b8')),
釣:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#7cc8ff')+pa('M260 200H400V300H260Z','#9ad07a')+F(320,206,.44,'joy','reachL')+ln('M290 130L150 70','#8a5a2c',4)+ln('M150 70V220','#555',1)+fish(150,240,.6,'#ffb36b')+bd(60,80,'金','#b8862a')+bd(60,200,'勺','#2f78b8')),
缶:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[140,200].map((x,i)=>tg(x,256,1,0,'<rect x="-22" y="-70" width="44" height="70" rx="6" fill="'+['#e5383b','#7cc8ff'][i]+'" stroke="#555" stroke-width="3"/><rect x="-22" y="-50" width="44" height="20" fill="#fff"/>')).join('')+F(310,262,.5,'joy','reachL')+bd(340,80,'缶','#b8862a')),
粧:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(150,160,1,0,'<ellipse rx="44" ry="56" fill="#e0eef8" stroke="#d64f80" stroke-width="6"/>')+F(270,262,.56,'joy','reachL',{col:CP,bow:true})+brush(200,150,.6,-30)+bd(60,240,'米','#b8862a')+bd(340,80,'庄','#8a5a2c')),
隻:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(150,262,.56,'joy','reachR')+bird(250,150,1.2,'#ffd34d')+txt(250,90,'한 마리',16,'#2f78b8')+bd(60,80,'隹','#2f78b8')+bd(340,200,'又','#2c8a45')),
葛:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pine(120,256,1)+pa('M120 250Q80 200 130 160Q170 120 120 90','none','#5a9a4a')+[[110,200],[140,160],[120,110]].map(p=>el(p[0],p[1],12,8,'#7ac06a')).join('')+F(290,262,.5,'wow','up')+bd(60,60,'艹','#3e8a3a')+bd(340,80,'曷','#2f78b8')),
粛:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[100,170,240,310].map((x,i)=>F(x,262,.3,'base','down',{col:[undefined,CB,CY,CP][i]})).join('')+txt(200,90,'쉿… 조용',16,'#555')+bd(340,60,'粛','#2a4a7a')),
愚:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(140,250,1,0,'<ellipse cy="-40" rx="24" ry="30" fill="#a86a3a"/><circle cy="-80" r="20" fill="#a86a3a"/><ellipse cy="-76" rx="13" ry="10" fill="#f0c8a0"/><circle cx="-6" cy="-82" r="2.5" fill="#222"/><circle cx="6" cy="-82" r="2.5" fill="#222"/>')+tg(140,150,1,0,'<path d="M-14 0Q0 -20 14 0Q0 -10 -14 0Z" fill="#ffd34d"/>')+F(290,262,.5,'wow','reachL')+txt(140,120,'?',20,'#a86a3a',700)+bd(60,80,'禺','#a86a3a')+bd(340,80,'心','#e0604a'))
});
/* N1 Part 43 (遭架鬼庶稚滋幻煮姫誓) — 2026-12-13 */
Object.assign(S,{
遭:()=>svg(sky('#a8b0c0','#d8dce4')+rain(40,360)+road(240)+F(200,250,.5,'wow','wide')+tg(200,130,1,0,'<path d="M-40 0Q0 -40 40 0Z" fill="#7cc8ff" stroke="#2f78b8" stroke-width="3"/>')+bd(60,80,'辶','#555')+bd(340,80,'曹','#2f78b8')),
架:()=>svg(sky('#e3f4ff','#fbfdff')+water(220,'#7cc8ff')+pa('M40 220Q200 130 360 220','none','#8a5a2c')+ln('M40 220H360','#8a5a2c',8)+[100,160,240,300].map(x=>ln('M'+x+' 220V'+(220-Math.round(90*Math.sin(Math.PI*(x-40)/320))+40),'#8a5a2c',3)).join('')+F(200,216,.34,'joy','up')+bd(60,80,'加','#e0604a')+bd(340,80,'木','#8a5a2c')),
鬼:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'joy','wide',{col:CR,over:horns('#ffd34d')})+[[100,180],[300,180],[120,120]].map(p=>bean(p[0],p[1],.5)).join('')+bd(340,80,'鬼','#bfe4ff')),
庶:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pa('M30 100L200 50L370 100Z','#a8723e')+[70,120,170,220,270,320].map((x,i)=>F(x,262,.26,'joy','up',{col:[undefined,CB,CP,CY,CG,CO][i]})).join('')+flame(200,180,.4)+bd(40,160,'广','#8a5a2c')+bd(360,160,'灬','#e0604a')),
稚:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[90,120].map(x=>sprout(x,256,.8)).join('')+bird(200,220,.7,'#ffd34d')+F(300,262,.3,'joy','up',{col:CY})+bd(60,80,'禾','#b8862a')+bd(340,80,'隹','#2f78b8')),
滋:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[100,220],[150,200],[200,210],[250,190]].map(p=>tg(p[0],p[1],1.2,0,'<path d="M0 30Q-20 -10 0 -40Q20 -10 0 30" fill="#7ac06a" stroke="#3e8a3a" stroke-width="2"/>')).join('')+drop(170,90,1)+F(330,262,.4,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'茲','#3e8a3a')),
幻:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.5,'wow','up')+tg(270,150,1,0,'<g opacity=".4"><circle r="40" fill="#b48ad8"/><path d="M-20 -50L0 -80L20 -50" fill="#b48ad8"/></g>')+[[240,90],[300,110],[260,200]].map(p=>spark(p[0],p[1],10,'#b48ad8')).join('')+bd(60,80,'幺','#7a4fc0')+bd(340,80,'𠃌','#7a4fc0')),
煮:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(170,220,1.4)+flame(170,250,.5)+[150,190].map(x=>pa('M'+x+' 160q10 -20 0 -40','none','#bbb')).join('')+F(310,262,.5,'joy','reachL',{col:CO})+bd(60,80,'者','#2c8a45')+bd(340,80,'灬','#e0604a')),
姫:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{col:CP,over:CROWN,bow:true})+[[100,100],[300,100]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,200,'女','#d64f80')+bd(340,200,'臣','#2f78b8')),
誓:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'base','up',{arms:[[60,120,-60],[140,150,-20]]})+star(110,60,14,'#ffd34d')+bubble(290,110,'약속해!',14)+bd(60,200,'折','#3e8a3a')+bd(340,200,'言','#2f78b8'))
});
/* N1 Part 44 (把践呈疎仰剛疾征砕謡) — 2026-12-13 */
Object.assign(S,{
把:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(160,262,.6,'joy','reachR')+snake('M220 230Q250 190 280 220T340 200')+bd(60,80,'扌','#2c8a45')+bd(340,80,'巴','#3e8a3a')),
践:()=>svg(sky('#eef7ee','#fbfdfb')+path2(240)+[100,150,200,250].map((x,i)=>tg(x,236-i*4,1,0,'<ellipse rx="10" ry="6" fill="#3e8a3a" opacity=".5"/>')).join('')+F(310,250,.44,'joy','up')+bd(60,80,'足','#2c8a45')+bd(340,80,'戋','#777')),
呈:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.5,'joy','reachR',{rot:15})+letter(210,170,1)+F(300,262,.5,'base','down',{over:CROWN})+bd(60,80,'口','#d9302c')+bd(340,80,'王','#b8862a')),
疎:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[70,330].map((x,i)=>F(x,262,.3,'sad','down',{col:i?CB:undefined})).join('')+[150,250].map(x=>tree(x,256,.6)).join('')+arrow(160,140,240,140,'#bbb')+bd(200,60,'𤴔','#2c8a45')+bd(340,60,'束','#8a5a2c')),
仰:()=>svg(sky('#1e2a5a','#3a4a8a')+[[80,60],[150,40],[240,70],[320,40],[200,110]].map(p=>star(p[0],p[1],6,'#ffd34d')).join('')+moon(320,110,20)+gr(256,'#2a3a6a')+F(200,262,.6,'wow','up',{rot:-15})+bd(60,200,'亻','#bfe4ff')+bd(340,200,'卬','#bfe4ff')),
剛:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+mt(140,256,200,140,'#8a8a8a')+F(270,262,.6,'base','wide',{over:BAND})+txt(270,80,'끄떡없음',14,'#555')+bd(60,80,'岡','#777')+bd(340,200,'刂','#777')),
疾:()=>svg(sky('#e3f4ff','#fbfdff')+path2(240)+F(220,250,.5,'wow','reachR',{rot:20})+[0,1,2].map(i=>ln('M'+(120-i*10)+' '+(180+i*20)+'h-40','#bbb',3)).join('')+arrow(260,130,350,130,'#e5383b')+bd(60,80,'疒','#999')+bd(340,80,'矢','#e5383b')),
征:()=>svg(sky('#fff6dd','#fffaf2')+path2(240)+[90,160,230].map((x,i)=>F(x,250,.3,'base','up',{col:[undefined,CB,CY][i],over:HELM})).join('')+flag(300,120,1,'#e5383b')+bd(60,80,'彳','#555')+bd(340,80,'正','#2a4a7a')),
砕:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+[[130,246,.5,10],[170,240,.4,-20],[110,226,.3,30]].map(p=>tg(p[0],p[1],p[2]*2,p[3],'<path d="M-20 10L-10 -16L14 -10L20 10Z" fill="#aaa" stroke="#777" stroke-width="3"/>')).join('')+spark(150,190,14,'#ffd34d')+F(290,262,.56,'wow','reachL',{over:HELM})+bd(60,80,'石','#777')+bd(340,80,'卆','#2c8a45')),
謡:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(180,262,.6,'joy','waveR',{col:CO})+jar(300,250,.8)+[[100,90,'♪'],[150,70,'♫'],[240,90,'♪']].map(p=>note(p[0],p[1],24,'#e0604a',p[2])).join('')+bd(60,200,'言','#2f78b8')+bd(340,80,'䍃','#8a5a2c'))
});
/* N1 Part 45 (嫁謙嘆菌鎌頻琴棚酷宰) — 2026-12-13 */
Object.assign(S,{
嫁:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+house(300,256,.8,'#ffd0e0')+F(160,262,.6,'joy','down',{col:CP,bow:true,over:'<path d="M50 60Q100 20 150 60L170 150Q100 130 30 150Z" fill="#fff" opacity=".7"/>'})+[[90,90],[240,80]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,200,'女','#d64f80')+bd(340,80,'家','#a03a2a')),
謙:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.6,'joy','down',{rot:25})+txt(300,100,'아니에요~',14,'#2f78b8')+trophy(90,230,.8)+bd(60,80,'言','#2f78b8')+bd(340,200,'兼','#b8862a')),
嘆:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down')+tg(290,140,1,0,'<path d="M0 0Q20 -10 40 0Q60 10 80 0" stroke="#bbb" stroke-width="5" fill="none"/>')+txt(320,100,'하아…',16,'#777')+bd(60,80,'口','#d9302c')+bd(60,200,'𦰩','#8a5a2c')),
菌:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[110,256,1],[160,256,1.4],[220,256,.9]].map(p=>mush(p[0],p[1],p[2])).join('')+F(320,262,.44,'wow','reachL',{over:GLS})+bd(60,80,'艹','#3e8a3a')+bd(340,80,'囷','#8a5a2c')),
鎌:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[70,110,150].map(x=>grain(x,256,1.1)).join('')+tg(220,190,1,0,'<rect x="-4" y="-10" width="8" height="70" fill="#8a5a2c"/><path d="M-4 -10Q30 -40 60 -10Q30 -26 4 -2Z" fill="#bbb" stroke="#777" stroke-width="2"/>')+F(300,262,.5,'joy','reachL',{hat:true})+bd(60,80,'金','#b8862a')+bd(340,80,'兼','#b8862a')),
頻:()=>svg(sky('#e3f4ff','#fbfdff')+path2(240)+[90,140,190,240].map((x,i)=>F(x,250,.22,'joy','up',{col:[undefined,CB,CY,CP][i]})).join('')+[0,1,2].map(i=>clock(300+i*0,80+i*0,0)).join('')+clock(320,90,22)+txt(320,150,'또, 또!',14,'#e0604a')+bd(60,80,'歩','#2c8a45')+bd(200,80,'頁','#7a4fc0')),
琴:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+harp(160,200,1)+F(300,262,.5,'joy','reachL',{col:CO})+[[110,140],[200,130]].map(p=>note(p[0],p[1],22,'#8a5a2c','♪')).join('')+bd(60,80,'珏','#2f78b8')+bd(340,80,'今','#2c8a45')),
棚:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[120,170,220].map(y=>bx(70,y,200,10,'#c98b4f','#8a5a2c',2)).join('')+jar(110,116,.5)+book(180,166,.5)+bottle(230,216,.6)+F(330,262,.4,'joy','reachL')+bd(40,60,'木','#8a5a2c')+bd(360,60,'朋','#d64f80')),
酷:()=>svg(sky('#ffd8a8','#fff0e0')+sun(200,70,44)+gr(256,'#e8c080')+F(200,262,.6,'sad','down',{col:CO})+[[140,150],[260,150]].map(p=>drop(p[0],p[1],.6)).join('')+txt(320,160,'너무 더워',14,'#e5383b')+bd(60,80,'酉','#a03a2a')+bd(340,80,'告','#2f78b8')),
宰:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+pa('M60 110L200 60L340 110Z','#a8723e')+bx(130,190,140,14,'#c98b4f','#8a5a2c',3)+F(200,190,.4,'base','reachR',{over:CROWN})+book(250,180,.5)+bd(40,60,'宀','#8a5a2c')+bd(360,60,'辛','#e5383b'))
});
/* N1 Part 46 (廊寂伏碁俗漠邪晶墨鎮) — 2026-12-13 */
Object.assign(S,{
廊:()=>svg(sky('#fff6e6','#fffaf2')+pa('M0 256L120 110H280L400 256Z','#e8c89a','#a8723e')+pa('M120 110H280V60H120Z','#fff8e8','#a8723e')+[150,250].map(x=>ln('M'+x+' 110L'+(x<200?x-60:x+60)+' 256','#a8723e',2)).join('')+F(200,200,.34,'joy','up')+bd(60,60,'广','#8a5a2c')+bd(340,60,'郎','#2f78b8')),
寂:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(300,70,26)+pa('M80 150L200 90L320 150Z','#555')+bx(100,150,200,106,'#3a3a5a','#222',3)+bx(180,190,40,30,'#ffd34d','#b8862a',2)+F(330,262,.3,'zz','down')+gr(256,'#2a3a6a')+bd(40,60,'宀','#bfe4ff')+bd(40,200,'叔','#bfe4ff')),
伏:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(130,240,.9,'dog')+F(280,262,.5,'base','down',{rot:80})+bd(60,80,'亻','#2c8a45')+bd(340,80,'犬','#8a5a2c')),
碁:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(110,180,180,60,'#e8b878','#a8723e',4)+[0,1,2,3,4].map(i=>ln('M'+(130+i*35)+' 180V240','#8a5a2c',1)).join('')+[[150,200,'#222'],[185,215,'#fff'],[220,200,'#222'],[255,220,'#fff']].map(p=>ci(p[0],p[1],10,p[2],'#555',2)).join('')+F(330,262,.4,'base','reachL',{over:GLS})+bd(60,80,'其','#2c8a45')+bd(60,200,'石','#777')),
俗:()=>svg(sky('#fff6dd','#fffaf2')+mt(200,256,400,160,'#b8d88a')+[110,180,250].map((x,i)=>F(x,262,.3,'joy','waveR',{col:[undefined,CB,CP][i],hat:i==1})).join('')+lantern(320,100,.8)+bd(60,80,'亻','#2c8a45')+bd(340,200,'谷','#3e8a3a')),
漠:()=>svg(sky('#ffe8b8','#fff6e0')+pa('M0 300V200Q100 170 200 200T400 190V300Z','#f0d080','#c8a050')+sun(320,60,30)+F(200,206,.4,'sad','down')+drop(240,150,.5)+bd(60,80,'氵','#2f78b8')+bd(60,180,'莫','#e0604a')),
邪:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(180,262,.6,'joy','reachR',{col:CV,over:horns('#7a4fc0')})+tg(290,180,1,0,'<path d="M-20 0Q0 -30 20 0Z" fill="#fff" stroke="#999" stroke-width="2"/>')+txt(180,80,'히히',16,'#7a4fc0')+bd(60,200,'牙','#999')+bd(340,80,'阝','#8a6a3a')),
晶:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[[200,120],[150,200],[250,200]].map(p=>gem(p[0],p[1],1,'#bfe4ff')).join('')+[[120,100],[280,100]].map(p=>spark(p[0],p[1],10,'#7cc8ff')).join('')+F(340,262,.3,'wow','up')+bd(60,60,'日','#e0604a')),
墨:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(150,220,1,0,'<rect x="-50" y="-20" width="100" height="40" rx="10" fill="#555" stroke="#222" stroke-width="3"/><rect x="-30" y="-14" width="30" height="20" fill="#111"/>')+brush(200,150,1,30)+paper(80,90,100,60)+F(310,262,.5,'base','reachL')+bd(60,200,'黒','#333')+bd(340,80,'土','#a8723e')),
鎮:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+paper(90,180,140,60)+tg(160,180,1,0,'<rect x="-40" y="-14" width="80" height="20" rx="6" fill="#b8862a" stroke="#8a5a2c" stroke-width="3"/>')+[[60,140],[80,120]].map(p=>pa('M'+p[0]+' '+p[1]+'q20 -10 40 0','none','#bbb')).join('')+F(310,262,.5,'zz','down')+bd(60,80,'金','#b8862a')+bd(340,80,'真','#2f78b8'))
});
const tub=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-50 -40H50L40 0H-40Z" fill="'+(c||'#c98b4f')+'" stroke="#8a5a2c" stroke-width="3"/>');
const umb=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-60 0Q0 -70 60 0Q45 -10 30 0Q15 -10 0 0Q-15 -10 -30 0Q-45 -10 -60 0Z" fill="'+(c||'#e5383b')+'" stroke="#7a1a1a" stroke-width="3"/><path d="M0 0V60Q0 72 -12 68" stroke="#555" stroke-width="4" fill="none"/>');
const mask=(c)=>'<path d="M60 105Q100 95 140 105V130Q100 145 60 130Z" fill="'+(c||'#fff')+'" stroke="#999" stroke-width="2"/>';
/* N1 Part 47 (洞履劣那殴娠奉憂朴亭) — 2026-12-13 */
Object.assign(S,{
洞:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,380,220,'#8a8a7a')+el(200,220,70,50,'#2a2a2a')+F(200,256,.34,'wow','up')+drop(170,190,.4)+bd(60,80,'氵','#2f78b8')+bd(340,80,'同','#2c8a45')),
履:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[140,190].map(x=>shoe(x,240,.9)).join('')+F(300,262,.5,'joy','reachL')+bd(60,80,'尸','#555')+bd(340,80,'復','#2c8a45')),
劣:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bx(110,170,70,86,'#ffd34d','#b8862a',3)+bx(220,220,70,36,'#ddd','#999',3)+F(145,170,.3,'joy','up',{col:CB})+F(255,220,.3,'sad','down')+bd(60,80,'少','#7a4fc0')+bd(340,80,'力','#e0604a')),
那:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'wow','wide')+txt(200,70,'어찌하여?',18,'#7a4fc0')+bd(60,200,'冄','#2c8a45')+bd(340,200,'阝','#8a6a3a')),
殴:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+ln('M220 40V100','#555',4)+tg(220,160,1,0,'<rect x="-26" y="-60" width="52" height="120" rx="20" fill="#e5383b" stroke="#7a1a1a" stroke-width="3"/>')+F(130,262,.5,'base','reachR',{over:BAND})+spark(190,150,10)+bd(60,80,'区','#2f78b8')+bd(340,80,'殳','#8a5a2c')),
娠:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(180,262,.66,'joy','down',{col:CP,bow:true,arms:[[60,150,40],[140,150,-40]]})+heart(180,170,.7)+star(310,80,14,'#ffd34d')+bd(60,80,'女','#d64f80')+bd(340,200,'辰','#2f78b8')),
奉:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.6,'joy','up',{arms:[[60,100,-30],[140,100,30]]})+tray(200,80)+cup(200,70,.6)+bd(60,200,'𡗗','#2c8a45')+bd(340,200,'丰','#3e8a3a')),
憂:()=>svg(sky('#c8ccd8','#e8eaf0')+cloud(200,70,.9,'#999')+gr(256)+F(200,262,.6,'sad','down',{arms:[[80,110,20],[120,110,-20]]})+bd(60,80,'頁','#7a4fc0')+bd(340,200,'心','#e0604a')),
朴:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(130,256,1.1)+F(280,262,.56,'joy','down',{hat:true})+bd(60,80,'木','#8a5a2c')+bd(340,80,'卜','#555')),
亭:()=>svg(sky('#e3f4ff','#fbfdff')+water(240,'#7cc8ff')+pa('M110 120L200 70L290 120Z','#c9302c','#7a1a1a')+[130,270].map(x=>ln('M'+x+' 120V240','#c9302c',8)).join('')+bx(120,210,160,10,'#c98b4f','#8a5a2c',2)+F(200,210,.3,'zz','down')+bd(60,80,'高','#2f78b8')+bd(340,80,'丁','#555'))
});
/* N1 Part 48 (怪酔惜穫佳潤悼乏該赴) — 2026-12-13 */
Object.assign(S,{
怪:()=>svg(sky('#2a1e3a','#4a3a5a')+moon(320,60,22)+gr(256,'#4a3a5a')+tg(130,180,1.2,0,'<ellipse rx="40" ry="50" fill="#9ad07a"/><circle cx="-14" cy="-10" r="10" fill="#fff"/><circle cx="14" cy="-14" r="6" fill="#fff"/><circle cx="-14" cy="-10" r="4" fill="#222"/><circle cx="14" cy="-14" r="3" fill="#222"/><path d="M-12 20q12 10 24 0" stroke="#3e8a3a" stroke-width="3" fill="none"/>')+F(290,262,.5,'wow','up')+txt(130,90,'?',22,'#ffd34d',700)+bd(60,240,'忄','#e0604a')+bd(340,80,'圣','#bfe4ff')),
酔:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.6,'zz','down',{rot:15,over:'<ellipse cx="80" cy="115" rx="12" ry="7" fill="#ff8fb0"/><ellipse cx="120" cy="115" rx="12" ry="7" fill="#ff8fb0"/>'})+bottle(320,256,1,'#7ac06a')+[[150,90],[250,80]].map(p=>spark(p[0],p[1],10,'#b48ad8')).join('')+bd(60,80,'酉','#a03a2a')+bd(340,80,'卒','#2c8a45')),
惜:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'sad','down',{arms:[[60,150,40],[140,150,-40]]})+ball(200,190,22,'#ffd34d')+heart(300,90,.6)+bd(60,80,'忄','#e0604a')+bd(340,200,'昔','#e0604a')),
穫:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[70,110,150].map(x=>grain(x,256,1.1)).join('')+sack(220,256,.8)+F(320,262,.5,'joy','up',{hat:true})+bd(60,80,'禾','#b8862a')+bd(340,80,'蒦','#2f78b8')),
佳:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','down',{col:CP,bow:true})+[[100,100],[300,100],[200,60]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+bd(60,200,'亻','#2c8a45')+bd(340,200,'圭','#a8723e')),
潤:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[[120,150],[170,120],[220,160]].map(p=>drop(p[0],p[1],.8)).join('')+F(200,262,.56,'joy','up',{over:'<ellipse cx="100" cy="90" rx="60" ry="20" fill="#fff" opacity=".4"/>'})+bd(60,80,'氵','#2f78b8')+bd(340,80,'閏','#b8862a')),
悼:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+pa('M120 256Q170 200 220 256Z','#9ad07a')+[150,170,190].map(x=>tg(x,224,1,0,'<circle r="6" fill="#fff"/><circle r="2" fill="#ffd34d"/>')).join('')+F(300,262,.5,'sad','down')+bd(60,80,'忄','#e0604a')+bd(340,80,'卓','#2f78b8')),
乏:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bag(150,230,.9)+txt(150,180,'텅',18,'#777')+F(280,262,.5,'sad','down')+bd(60,80,'丿','#555')+bd(340,80,'之','#2c8a45')),
該:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+beast(130,240,.7,'pig')+tg(250,150,1,0,'<rect x="-50" y="-40" width="100" height="80" fill="#fff" stroke="#2f78b8" stroke-width="3"/><path d="M-30 -14l10 10l20 -20M-30 20h50" stroke="#3e8a3a" stroke-width="4" fill="none"/>')+F(330,262,.36,'base','reachL',{over:GLS})+bd(60,80,'言','#2f78b8')+bd(60,200,'亥','#d64f80')),
赴:()=>svg(sky('#e3f4ff','#fbfdff')+path2(240)+F(170,250,.5,'joy','reachR',{rot:15})+house(330,240,.5)+arrow(220,170,290,170,'#3e8a3a')+bd(60,80,'走','#2c8a45')+bd(340,80,'卜','#555'))
});
/* N1 Part 49 (桑髄虎盆穂壮堤飢傍疫) — 2026-12-13 */
Object.assign(S,{
桑:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(170,256,1.2)+[[140,120],[190,110],[170,150]].map(p=>ci(p[0],p[1],7,'#7a2a5a')).join('')+bug(250,200,.8)+F(320,262,.44,'joy','reachL')+bd(60,80,'又','#2c8a45')+bd(340,80,'木','#8a5a2c')),
髄:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bone(170,170,1.6,0)+ci(170,170,10,'#ffd34d')+F(310,262,.5,'wow','reachL',{over:GLS})+bd(60,80,'骨','#999')+bd(340,80,'随','#2f78b8')),
虎:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bamboo(60,256,200)+tiger(180,250,1.3)+F(330,262,.4,'wow','up')+bd(340,80,'虍','#e0904a')+bd(60,80,'儿','#2c8a45')),
盆:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tub(170,250,1.4,'#7cc8ff')+F(170,210,.3,'joy','up')+F(320,262,.4,'joy','reachL',{col:CB})+bd(60,80,'分','#e0604a')+bd(340,80,'皿','#555')),
穂:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[120,170,220].map(x=>grain(x,256,1.4)).join('')+F(320,262,.44,'joy','up',{hat:true})+bd(60,80,'禾','#b8862a')+bd(340,80,'恵','#d64f80')),
壮:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.76,'joy','up',{over:BAND})+tg(200,80,1,0,'<rect x="-70" y="-6" width="140" height="12" fill="#555"/><circle cx="-70" r="20" fill="#333"/><circle cx="70" r="20" fill="#333"/>')+bd(60,200,'丬','#8a5a2c')+bd(340,200,'士','#2a4a7a')),
堤:()=>svg(sky('#e3f4ff','#fbfdff')+water(220,'#7cc8ff')+pa('M180 300L230 170H400V300Z','#9ad07a','#3e8a3a')+F(300,174,.36,'joy','up')+bd(60,80,'土','#a8723e')+bd(340,80,'是','#e0604a')),
飢:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bowl(140,240,1.2)+F(270,262,.56,'sad','down',{arms:[[70,160,30],[130,160,-30]]})+txt(270,90,'꼬르륵',16,'#777')+bd(60,80,'食','#b8862a')+bd(340,200,'几','#8a5a2c')),
傍:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(130,256,1)+F(210,262,.44,'joy','up')+F(270,262,.3,'joy','up',{col:CY})+bd(60,80,'亻','#2c8a45')+bd(340,80,'旁','#2f78b8')),
疫:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[120,200,280].map((x,i)=>F(x,262,.4,'base','down',{col:[undefined,CB,CP][i],over:mask()})).join('')+bd(60,80,'疒','#999')+bd(340,80,'殳','#8a5a2c'))
});
/* N1 Part 50 (累痴搬癒郭尿凶吐宴賓) — 2026-12-13 */
Object.assign(S,{
累:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[0,1,2,3].map(i=>bx(140,230-i*34,100,30,['#ffb36b','#7cc8ff','#7ac06a','#ff8fb0'][i],'#555',3)).join('')+F(310,262,.5,'wow','up')+bd(60,80,'田','#8a5a2c')+bd(60,200,'糸','#7a4fc0')),
痴:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'joy','wide',{rot:-10})+[[140,70],[260,70]].map(p=>txt(p[0],p[1],'@',22,'#7a4fc0')).join('')+txt(200,40,'헤헤',16,'#7a4fc0')+bd(60,200,'疒','#999')+bd(340,200,'知','#2f78b8')),
搬:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(130,140,100,80,'#e8b878','#a8723e',4)+F(180,262,.5,'base','up',{over:BAND})+arrow(260,200,330,200,'#555')+bd(60,80,'扌','#2c8a45')+bd(340,80,'般','#8a5a2c')),
癒:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.6,'joy','up',{over:'<rect x="80" y="60" width="40" height="12" rx="4" fill="#ffe0c0" stroke="#e0904a" stroke-width="2"/>'})+[[100,100],[300,100]].map(p=>spark(p[0],p[1],12,'#7ac06a')).join('')+bd(60,200,'疒','#999')+bd(340,200,'愈','#2c8a45')),
郭:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+wall(40,140,320,116)+[60,140,220,300].map(x=>bx(x,120,40,20,'#c9a27a','#8a6a3a',2)).join('')+F(200,140,.3,'base','reachR',{over:HELM})+bd(40,60,'享','#2f78b8')+bd(360,60,'阝','#8a6a3a')),
尿:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+door(150,256,1.2)+tg(150,140,1,0,'<rect x="-30" y="-20" width="60" height="40" rx="6" fill="#2f78b8"/><text y="10" text-anchor="middle" font-size="24" fill="#fff" font-weight="700">WC</text>')+F(290,262,.5,'wow','down',{arms:[[80,150,30],[120,150,-30]]})+bd(60,80,'尸','#555')+bd(340,80,'水','#2f78b8')),
凶:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+tg(140,160,1,0,'<rect x="-30" y="-60" width="60" height="120" fill="#fff" stroke="#999" stroke-width="3"/><text y="10" text-anchor="middle" font-size="40" fill="#333" font-weight="700">凶</text>')+F(280,262,.56,'sad','reachL')+bd(340,80,'凵','#555')),
吐:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(160,262,.6,'wow','down')+[[240,150],[270,170],[300,160]].map(p=>el(p[0],p[1],4,6,'#222')).join('')+tg(330,240,1,0,'<path d="M-30 0A30 30 0 0 1 30 0Z" fill="#e5383b"/><path d="M-26 0A26 22 0 0 1 26 0" fill="#7ac06a"/>')+bd(60,80,'口','#d9302c')+bd(340,80,'土','#a8723e')),
宴:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(80,190,240,14,'#c98b4f','#8a5a2c',3)+[120,200,280].map(x=>bowl(x,184,.5)).join('')+[100,170,240,310].map((x,i)=>F(x,262,.26,'joy','up',{col:[undefined,CB,CP,CY][i]})).join('')+lantern(200,60,.6)+bd(40,60,'宀','#8a5a2c')+bd(360,60,'妟','#d64f80')),
賓:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+door(120,256,1.2)+pa('M150 256H380','none','#e5383b',14)+F(260,262,.5,'joy','waveL',{col:CB,hat:true})+F(170,262,.36,'joy','up')+bd(40,60,'宀','#8a5a2c')+bd(360,60,'貝','#b8862a'))
});
/* N1 Part 51 (虜陶鐘憾畿弥昆粗訂尻) — 2026-12-13 */
Object.assign(S,{
虜:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(160,262,.5,'sad','down')+net(100,150,120,110)+tiger(300,250,.7)+bd(60,80,'虍','#e0904a')+bd(340,80,'男','#2f78b8')),
陶:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+[120,190].map((x,i)=>jar(x,256,1+i*.3)).join('')+F(310,262,.5,'joy','reachL',{over:BAND})+bd(60,80,'阝','#8a6a3a')+bd(340,80,'缶','#b8862a')),
鐘:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M100 60H300','none','#8a5a2c',8)+bell(200,170,1.4)+F(320,262,.36,'joy','up',{col:CY})+[[120,150],[280,150]].map(p=>note(p[0],p[1],20,'#b8862a','♪')).join('')+bd(60,200,'金','#b8862a')+bd(340,80,'童','#2c8a45')),
憾:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down')+tg(320,140,1,-20,'<path d="M-30 0H30" stroke="#e5383b" stroke-width="5"/><circle r="20" fill="none" stroke="#e5383b" stroke-width="4"/>')+txt(200,70,'아쉽다…',16,'#777')+bd(60,200,'忄','#e0604a')+bd(60,80,'感','#d64f80')),
畿:()=>svg(sky('#eef7ee','#fbfdfb')+field(60,180,280,76)+house(200,180,.6,'#ffd0e0')+F(340,262,.3,'joy','up')+bd(60,80,'幾','#7a4fc0')+bd(340,80,'田','#8a5a2c')),
弥:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bow2(120,170,1)+[0,1,2].map(i=>pa('M180 '+(120+i*30)+'Q260 '+(100+i*30)+' 340 '+(120+i*30),'none',['#7cc8ff','#7ac06a','#ffd34d'][i])).join('')+F(200,262,.4,'joy','up')+bd(60,60,'弓','#8a5a2c')+bd(340,60,'尔','#2c8a45')),
昆:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,60,26)+gr(256)+[[120,200],[180,210],[240,200]].map(p=>bug(p[0],p[1],.8)).join('')+F(330,262,.3,'wow','reachL')+bd(60,80,'日','#e0604a')+bd(60,200,'比','#2f78b8')),
粗:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(150,240,1.2)+[[130,200],[150,190],[170,200],[140,214],[165,214]].map(p=>el(p[0],p[1],8,5,'#c9a050')).join('')+F(290,262,.5,'base','reachL',{over:GLS})+bd(60,80,'米','#b8862a')+bd(340,80,'且','#8a5a2c')),
訂:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+paper(80,90,140,140)+pa('M100 150h80','none','#e5383b',3)+txt(150,140,'수정',14,'#e5383b')+F(300,262,.5,'base','reachL',{over:GLS})+bd(60,60,'言','#2f78b8')+bd(340,80,'丁','#555')),
尻:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'joy','down',{flip:true})+tg(200,220,1,0,'<path d="M-20 0Q-20 20 0 20Q20 20 20 0" stroke="#3e8a3a" stroke-width="3" fill="none"/>')+txt(300,100,'뒤태~',16,'#3e8a3a')+bd(60,80,'尸','#555')+bd(340,200,'九','#2c8a45'))
});
/* N1 Part 52 (傘騎寧循忍怠如寮鉛珠) — 2026-12-13 */
Object.assign(S,{
傘:()=>svg(sky('#a8b8d0','#d8e0ec')+rain(40,360)+gr(256)+umb(200,140,1.6)+[160,200,240].map((x,i)=>F(x,262,.26,'joy','up',{col:[undefined,CB,CP][i]})).join('')+bd(60,80,'人','#2c8a45')+bd(340,80,'十','#555')),
騎:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(180,240,1.3,'horse')+F(180,160,.36,'joy','up',{over:HELM})+bd(60,80,'馬','#8a5a2c')+bd(340,80,'奇','#7a4fc0')),
寧:()=>svg(sky('#fff6e6','#fffaf2')+pa('M60 120L200 60L340 120Z','#a8723e')+bx(80,120,240,136,'#fff8e8','#8a5a2c',3)+bowl(150,240,.7)+F(240,256,.4,'zz','down')+heart(200,160,.5)+bd(40,60,'宀','#8a5a2c')+bd(360,60,'心','#e0604a')),
循:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+el(200,180,120,50,'none','#bbb',3)+[[80,180],[200,130],[320,180],[200,230]].map((p,i)=>tg(p[0],p[1],1,i*90,'<path d="M-10 -6L10 0L-10 6Z" fill="#2f78b8"/>')).join('')+F(200,246,.3,'joy','up')+bd(60,60,'彳','#555')+bd(340,60,'盾','#2f78b8')),
忍:()=>svg(sky('#2a1e3a','#4a3a5a')+moon(300,70,24)+gr(256,'#4a3a5a')+F(200,262,.6,'base','down',{col:CV,over:'<path d="M50 90H150V110H50Z" fill="#333"/>'})+knife(320,220,.6,-30)+bd(60,80,'刃','#bfe4ff')+bd(60,200,'心','#e0604a')),
怠:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.6,'zz','down',{rot:85})+zz(270,130)+book(110,240,.6)+bd(60,80,'台','#2f78b8')+bd(340,80,'心','#e0604a')),
如:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(130,262,.5,'joy','waveR',{col:CP})+F(270,262,.5,'joy','waveL',{col:CP})+txt(200,110,'=',36,'#d64f80',700)+bd(60,80,'女','#d64f80')+bd(340,80,'口','#d9302c')),
寮:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(90,80,220,176,'#fff8e8','#8a5a2c',4)+[0,1,2].map(r=>[0,1,2].map(c=>bx(110+c*70,100+r*50,40,30,'#bfe4ff','#2f78b8',2)).join('')).join('')+F(340,262,.3,'joy','waveL')+bd(40,60,'宀','#8a5a2c')+bd(360,60,'尞','#e0604a')),
鉛:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(170,190,1.4,30,'<rect x="-60" y="-8" width="100" height="16" fill="#ffd34d" stroke="#b8862a" stroke-width="2"/><path d="M40 -8L64 0L40 8Z" fill="#e8c49a"/><path d="M58 -2L64 0L58 2Z" fill="#555"/>')+F(310,262,.5,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'㕣','#2f78b8')),
珠:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+[0,1,2,3,4,5,6].map(i=>ci(110+i*25,150+Math.round(30*Math.sin(i*.5)),11,'#fff','#d8c8e0',3)).join('')+F(320,262,.5,'joy','up',{col:CP})+bd(60,80,'王','#b8862a')+bd(60,200,'朱','#e5383b'))
});
/* N1 Part 53 (凝苗獣哀跳匠蛇澄縫僧) — 2026-12-13 */
Object.assign(S,{
凝:()=>svg(sky('#e8f4ff','#f8fcff')+gr(256,'#dff0ff')+F(200,262,.6,'base','down',{over:GLS})+[[100,110],[300,110],[200,60]].map(p=>spark(p[0],p[1],10,'#7cc8ff')).join('')+txt(200,40,'집중',14,'#2f78b8')+bd(60,200,'冫','#2f78b8')+bd(340,200,'疑','#7a4fc0')),
苗:()=>svg(sky('#eef7ee','#fbfdfb')+pa('M0 200H400V300H0Z','#8ac0d0')+[80,140,200,260].map(x=>[0,1].map(r=>sprout(x+r*30,220+r*30,.7)).join('')).join('')+F(340,206,.34,'joy','up',{hat:true})+bd(60,80,'艹','#3e8a3a')+bd(340,80,'田','#8a5a2c')),
獣:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bear(120,250,.8)+beast(240,240,.7,'dog')+F(340,262,.3,'wow','up')+bd(60,80,'単','#2f78b8')+bd(340,80,'犬','#8a5a2c')),
哀:()=>svg(sky('#c8ccd8','#e8eaf0')+rain(40,360)+gr(256)+F(200,262,.66,'sad','down')+[[160,150],[240,150]].map(p=>drop(p[0],p[1],.5)).join('')+bd(60,80,'衣','#2f78b8')+bd(340,80,'口','#d9302c')),
跳:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,150,.56,'joy','up',{rot:-10})+[0,1,2].map(i=>pa('M'+(170+i*30)+' 230q0 -20 10 -30','none','#bbb')).join('')+el(200,252,50,6,'#c9a27a')+bd(60,80,'足','#2c8a45')+bd(340,80,'兆','#7a4fc0')),
匠:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,200,140,56,'#e8b878','#a8723e',3)+axe(150,160,1,-30)+F(300,262,.56,'base','reachL',{over:BAND})+bd(60,80,'匚','#555')+bd(340,80,'斤','#777')),
蛇:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+snake('M80 230Q120 190 160 230T240 230T300 200')+tg(306,196,1,0,'<circle r="12" fill="#8fbf3a"/><circle cx="4" cy="-3" r="2.5" fill="#222"/><path d="M12 2l10 0l4 -4M22 2l4 4" stroke="#e5383b" stroke-width="2"/>')+F(340,262,.3,'wow','up')+bd(60,80,'虫','#3e8a3a')+bd(340,80,'它','#2c8a45')),
澄:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(180,'#9adcff')+[[120,240],[220,260]].map(p=>stone(p[0],p[1],.4)).join('')+fish(280,230,.6,'#ffb36b')+F(330,186,.3,'joy','up')+[[100,140],[300,140]].map(p=>spark(p[0],p[1],10,'#fff')).join('')+bd(60,80,'氵','#2f78b8')+bd(340,80,'登','#2c8a45')),
縫:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+SH(150,170,1,'#ff8fb0')+pa('M110 200l10 -6l10 6l10 -6l10 6l10 -6l10 6','none','#333',2)+tg(220,150,1,40,'<path d="M0 -30V30" stroke="#999" stroke-width="3"/>')+F(300,262,.5,'base','reachL',{over:GLS})+bd(60,80,'糸','#7a4fc0')+bd(340,80,'逢','#2c8a45')),
僧:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+temple(110,256,.6)+F(260,262,.56,'zz','down',{col:CO})+[[300,240],[320,250],[340,236]].map(p=>maple(p[0],p[1],.4)).join('')+bd(60,80,'亻','#2c8a45')+bd(340,80,'曽','#8a5a2c'))
});
/* N1 Part 54 (幾眺唐呉凡憩媛溝恭刈) — 2026-12-13 */
Object.assign(S,{
幾:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[[100,200],[130,180],[160,210],[190,190]].map(p=>yarn(p[0],p[1],'#b48ad8')).join('')+F(300,262,.5,'wow','up')+txt(300,80,'몇 개?',16,'#7a4fc0')+bd(60,80,'幺','#7a4fc0')+bd(340,200,'戍','#777')),
眺:()=>svg(sky('#e3f4ff','#fbfdff')+mt(260,256,300,160,'#9ad07a')+mt(120,256,200,110,'#b8d88a')+F(100,262,.44,'joy','reachR',{rot:-10})+sun(330,60,24)+bd(60,80,'目','#2f78b8')+bd(200,80,'兆','#7a4fc0')),
唐:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+pa('M100 110L200 60L300 110Z','#c9302c','#7a1a1a')+bx(120,110,160,146,'#fff8e8','#c9302c',4)+lantern(160,140,.5)+F(240,256,.36,'joy','up')+bd(40,60,'广','#8a5a2c')+bd(360,60,'口','#d9302c')),
呉:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','up',{rot:-15})+[[120,80],[160,60]].map(p=>note(p[0],p[1],22,'#2f78b8','♪')).join('')+bd(60,200,'口','#d9302c')+bd(340,200,'呉','#2f78b8')),
凡:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[80,140,200,260,320].map(x=>F(x,262,.28,'base','down')).join('')+txt(200,90,'평범~',16,'#555')+bd(60,60,'几','#8a5a2c')+bd(340,60,'丶','#555')),
憩:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tree(120,256,1.1)+bx(170,210,130,12,'#c98b4f','#8a5a2c',3)+F(230,210,.36,'zz','down')+cup(300,250,.5)+bd(60,80,'舌','#d64f80')+bd(340,80,'心','#e0604a')),
媛:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','down',{col:CP,bow:true})+[[110,110],[290,110]].map(p=>tg(p[0],p[1],1,0,[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+')" cy="-10" rx="7" ry="11" fill="#ff8fb0"/>').join(''))).join('')+bd(60,200,'女','#d64f80')+bd(340,200,'爰','#2f78b8')),
溝:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pa('M0 210H400V240H0Z','#7cc8ff','#2f78b8')+ln('M0 210H400M0 240H400','#8a6a3a',4)+F(300,206,.36,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'冓','#8a5a2c')),
恭:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(150,262,.56,'base','down',{rot:30})+F(290,262,.44,'joy','up',{col:CO,over:CROWN})+bd(60,80,'共','#2f78b8')+bd(340,200,'㣺','#e0604a')),
刈:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[60,90,120,150].map(x=>tg(x,256,1,0,'<path d="M0 0V-30M-6 0V-24M6 0V-26" stroke="#5a9a4a" stroke-width="3"/>')).join('')+[200,230,260].map(x=>ln('M'+x+' 256v-6','#5a9a4a',3)).join('')+tg(220,200,1,0,'<rect x="-4" y="-10" width="8" height="50" fill="#8a5a2c"/><path d="M-4 -10Q30 -40 50 -10Q30 -24 4 -2Z" fill="#bbb" stroke="#777" stroke-width="2"/>')+F(310,262,.44,'joy','reachL',{hat:true})+bd(60,80,'㐅','#555')+bd(340,80,'刂','#777'))
});
/* N1 Part 55 (睡錯伯柿陵霧魂弊妃舶) — 2026-12-13 */
Object.assign(S,{
睡:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(320,60,24)+gr(256,'#2a3a6a')+bed(200,240,1.3)+F(200,214,.4,'zz','down')+zz(260,140)+bd(60,80,'目','#bfe4ff')+bd(60,200,'垂','#bfe4ff')),
錯:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+[[100,200,'#e5383b'],[140,180,'#2f78b8'],[180,210,'#ffd34d'],[220,190,'#7ac06a']].map(p=>pa('M'+(p[0]-30)+' '+p[1]+'L'+(p[0]+30)+' '+(p[1]-20),'none',p[2],6)).join('')+F(320,262,.5,'wow','reachL')+txt(150,120,'뒤죽박죽',14,'#7a4fc0')+bd(60,80,'金','#b8862a')+bd(340,80,'昔','#e0604a')),
伯:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(150,262,.66,'joy','waveR',{col:CO,over:GLS})+F(280,262,.34,'joy','up')+bd(60,80,'亻','#2c8a45')+bd(340,80,'白','#999')),
柿:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tree(150,256,1.2)+[[120,130],[160,110],[190,140],[140,160]].map(p=>ci(p[0],p[1],10,'#ff8a3a','#c0603a',2)).join('')+F(300,262,.5,'joy','reachL')+bd(60,80,'木','#8a5a2c')+bd(340,80,'市','#2f78b8')),
陵:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 256Q120 120 240 256Z','#9ad07a','#3e8a3a')+pa('M160 256Q280 150 400 256Z','#b8d88a','#3e8a3a')+F(120,190,.3,'joy','up')+bd(60,80,'阝','#8a6a3a')+bd(340,80,'夌','#2c8a45')),
霧:()=>svg(sky('#d8dce4','#eceef2')+gr(256)+tree(100,256,1)+tree(300,256,.8)+[0,1,2,3].map(i=>el(200,120+i*40,220,16,'#fff')).join('')+F(200,262,.4,'wow','up')+bd(60,60,'雨','#7cc8ff')+bd(340,60,'務','#2c8a45')),
魂:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+tg(150,140,1.3,0,'<path d="M0 30Q-30 30 -30 0Q-30 -30 0 -40Q-10 -20 10 -20Q30 -10 30 10Q30 30 0 30Z" fill="#bfe4ff" opacity=".8"/><circle cx="-8" cy="4" r="3" fill="#2a3a6a"/><circle cx="8" cy="4" r="3" fill="#2a3a6a"/>')+F(290,262,.5,'wow','up')+bd(60,240,'云','#bfe4ff')+bd(340,80,'鬼','#bfe4ff')),
弊:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+SH(150,170,1,'#a8b8c8')+[[130,160],[170,190]].map(p=>ci(p[0],p[1],10,'#e6e6ee','#888',2)).join('')+F(290,262,.5,'sad','reachL')+bd(60,80,'敝','#555')+bd(340,80,'廾','#2c8a45')),
妃:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.7,'joy','down',{col:CP,over:CROWN,bow:true})+[[110,110],[290,110]].map(p=>gem(p[0],p[1],.6,'#ff8fb0')).join('')+bd(60,200,'女','#d64f80')+bd(340,200,'己','#2c8a45')),
舶:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#7cc8ff')+tg(200,200,1.5,0,'<path d="M-100 0H100L80 30H-80Z" fill="#fff" stroke="#555" stroke-width="3"/><rect x="-60" y="-30" width="120" height="30" fill="#e5383b" stroke="#555" stroke-width="3"/><rect x="-20" y="-56" width="20" height="26" fill="#333"/>')+F(320,170,.26,'joy','waveL')+bd(60,80,'舟','#8a5a2c')+bd(340,80,'白','#999'))
});
/* N1 Part 56 (餓腎窮掌麗臭釜悦刃縛) — 2026-12-13 */
Object.assign(S,{
餓:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bowl(140,240,1.2)+txt(140,190,'텅',18,'#777')+F(270,262,.56,'sad','down',{rot:10})+bd(60,80,'食','#b8862a')+bd(340,80,'我','#2c8a45')),
腎:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.76,'joy','down',{over:'<path d="M70 140Q60 120 76 110Q92 110 88 130Q96 150 76 154Q66 150 70 140Z" fill="#a03a2a"/><path d="M130 140Q140 120 124 110Q108 110 112 130Q104 150 124 154Q134 150 130 140Z" fill="#a03a2a"/>'})+bd(60,80,'臤','#2f78b8')+bd(340,80,'月','#d64f80')),
窮:()=>svg(sky('#e6e6ee','#f6f6fa')+mt(200,256,400,220,'#8a8a7a')+el(200,220,60,46,'#2a2a2a')+F(200,256,.34,'sad','down')+txt(330,90,'막다른 곳',14,'#555')+bd(60,80,'穴','#555')+bd(340,200,'躬','#2c8a45')),
掌:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+hand(160,150,2,0)+F(300,262,.5,'joy','up')+bd(60,80,'尚','#2f78b8')+bd(340,80,'手','#2c8a45')),
麗:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+deer(150,250,1.3)+[[100,90],[200,70],[270,110]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+F(320,262,.44,'joy','up',{col:CP,bow:true})+bd(60,80,'丽','#d64f80')+bd(340,80,'鹿','#8a5a2c')),
臭:()=>svg(sky('#d8e0c8','#ecf0e4')+gr(256)+beast(130,240,.9,'dog')+[150,180,210].map(x=>pa('M'+x+' 190q10 -20 0 -40q-10 -20 0 -40','none','#8a9a50',3)).join('')+F(300,262,.56,'sad','down',{over:'<path d="M90 100h20" stroke="#333" stroke-width="6"/>'})+bd(60,80,'自','#2f78b8')+bd(340,80,'大','#2c8a45')),
釜:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(170,230,1.6)+flame(170,256,.4)+F(310,262,.5,'joy','reachL',{col:CO})+bd(60,80,'父','#2f78b8')+bd(340,80,'金','#b8862a')),
悦:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'joy','up')+[[100,100],[300,100],[150,60],[250,60]].map(p=>heart(p[0],p[1],.5)).join('')+bd(60,200,'忄','#e0604a')+bd(340,200,'兑','#2c8a45')),
刃:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,210,160,30,'#e8b878','#a8723e',3)+tg(140,200,1,0,'<path d="M-10 0L10 -6L10 6Z" fill="#ff8a3a"/><rect x="10" y="-4" width="40" height="8" rx="4" fill="#ff8a3a"/>')+knife(200,180,.8,0)+spark(190,170,6)+F(320,262,.5,'base','reachL')+bd(60,80,'刀','#777')+bd(340,80,'丶','#555')),
縛:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(110,160,120,96,'#e8b878','#a8723e',4)+pa('M170 160V256M110 208H230','none','#e5383b',6)+tg(170,160,1,0,'<path d="M0 0Q-20 -20 -10 -24Q0 -20 0 0Q0 -20 10 -24Q20 -20 0 0" fill="#e5383b"/>')+F(310,262,.5,'joy','reachL')+bd(60,80,'糸','#7a4fc0')+bd(340,80,'尃','#2f78b8'))
});
const monkey=(x,y,s)=>tg(x,y,s,0,'<ellipse cy="-40" rx="24" ry="30" fill="#a86a3a"/><circle cy="-80" r="20" fill="#a86a3a"/><ellipse cy="-76" rx="13" ry="10" fill="#f0c8a0"/><circle cx="-6" cy="-82" r="2.5" fill="#222"/><circle cx="6" cy="-82" r="2.5" fill="#222"/><circle cx="-20" cy="-82" r="7" fill="#f0c8a0"/><circle cx="20" cy="-82" r="7" fill="#f0c8a0"/><path d="M22 -30Q50 -30 44 -60" stroke="#a86a3a" stroke-width="6" fill="none"/>');
const peach=(x,y,s)=>tg(x,y,s,0,'<path d="M0 -24Q24 -24 22 0Q18 22 0 22Q-18 22 -22 0Q-24 -24 0 -24Z" fill="#ffb0a0" stroke="#e07060" stroke-width="2"/><path d="M0 -24Q-4 0 0 20" stroke="#e07060" stroke-width="2" fill="none"/><ellipse cx="10" cy="-28" rx="10" ry="5" fill="#7ac06a"/>');
const fan=(x,y,s,c)=>tg(x,y,s,0,'<path d="M0 0L-50 -50A70 70 0 0 1 50 -50Z" fill="'+(c||'#ff8fb0')+'" stroke="#a03a5a" stroke-width="3"/>'+[-30,-15,0,15,30].map(a=>'<path d="M0 0L'+Math.round(70*Math.sin(a*Math.PI/180))+' '+Math.round(-70*Math.cos(a*Math.PI/180))+'" stroke="#a03a5a" stroke-width="1"/>').join(''));
const swirl=(x,y,r,c)=>pa('M'+x+' '+y+'m-'+r+' 0a'+r+' '+r+' 0 1 1 '+r*2+' 0a'+r*.7+' '+r*.7+' 0 1 1 -'+r*1.4+' 0a'+r*.4+' '+r*.4+' 0 1 1 '+r*.8+' 0','none',c||'#fff',4);
const chick=(x,y,s,c)=>tg(x,y,s,0,'<ellipse cy="-24" rx="26" ry="22" fill="'+(c||'#fff')+'" stroke="#999" stroke-width="2"/><circle cx="18" cy="-46" r="14" fill="'+(c||'#fff')+'" stroke="#999" stroke-width="2"/><path d="M14 -60l4 -10l4 8l4 -8l2 10" fill="#e5383b"/><path d="M30 -46l10 3l-10 3z" fill="#ffb020"/><circle cx="22" cy="-48" r="2.5" fill="#222"/><path d="M-6 -2v10M6 -2v10" stroke="#ffb020" stroke-width="3"/>');
/* N1 Part 57 (暦宜盲粋辱轄猿弦窒炊) — 2026-12-13 */
Object.assign(S,{
暦:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+tg(160,160,1.3,0,'<rect x="-60" y="-50" width="120" height="100" fill="#fff" stroke="#2f78b8" stroke-width="4"/><rect x="-60" y="-50" width="120" height="22" fill="#2f78b8"/>'+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>'<rect x="'+(-50+c*22)+'" y="'+(-20+r*16)+'" width="14" height="10" fill="'+(r==1&&c==2?'#e5383b':'#ddd')+'"/>').join('')).join(''))+F(310,262,.5,'joy','reachL')+bd(60,60,'厂','#555')+bd(340,60,'林','#3e8a3a')),
宜:()=>svg(sky('#fff6e6','#fffaf2')+pa('M70 120L200 60L330 120Z','#a8723e')+bx(90,120,220,136,'#fff8e8','#8a5a2c',3)+F(200,256,.44,'joy','up')+tg(290,160,1,0,'<circle r="18" fill="none" stroke="#e5383b" stroke-width="5"/>')+bd(40,60,'宀','#8a5a2c')+bd(360,60,'且','#8a5a2c')),
盲:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'base','reachR',{over:'<rect x="50" y="68" width="100" height="22" rx="8" fill="#e5383b"/>'})+cane(290,256)+bd(60,80,'亡','#555')+bd(340,80,'目','#2f78b8')),
粋:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','down',{over:GLS+'<path d="M60 40H140V60H60Z" fill="#333"/>'})+[[110,100],[300,100]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+bd(60,200,'米','#b8862a')+bd(340,200,'卆','#2c8a45')),
辱:()=>svg(sky('#ffe8ea','#fff8f8')+gr(256)+F(200,262,.66,'sad','down',{arms:[[80,110,20],[120,110,-20]],over:'<ellipse cx="80" cy="115" rx="14" ry="8" fill="#ff6b8a"/><ellipse cx="120" cy="115" rx="14" ry="8" fill="#ff6b8a"/>'})+txt(320,100,'창피해…',14,'#d64f80')+bd(60,80,'辰','#2f78b8')+bd(340,200,'寸','#2c8a45')),
轄:()=>svg(sky('#eef3f8','#fbfdff')+road(240)+car(150,236,1,'#2f78b8')+tg(150,236,1,0,'<circle r="8" fill="#ffd34d"/>')+F(300,250,.5,'base','reachL',{over:HELM})+flag(340,150,.6,'#e5383b')+bd(60,80,'車','#2f78b8')+bd(200,80,'害','#e5383b')),
猿:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(130,256,1.1)+monkey(140,150,.9)+F(300,262,.5,'joy','waveL')+bd(60,200,'犭','#8a5a2c')+bd(340,80,'袁','#2f78b8')),
弦:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bow2(140,170,1.2)+[[220,110],[260,90]].map(p=>note(p[0],p[1],22,'#8a5a2c','♪')).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'弓','#8a5a2c')+bd(340,80,'玄','#7a4fc0')),
窒:()=>svg(sky('#e6e6ee','#f6f6fa')+bx(80,90,240,166,'#ddd','#777',4)+[110,160,210,250].map(x=>pa('M'+x+' 140q10 -10 20 0','none','#999')).join('')+F(200,256,.5,'sad','down')+txt(200,120,'답답…',16,'#555')+bd(40,60,'穴','#555')+bd(360,60,'至','#e0604a')),
炊:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(160,226,1.3)+flame(160,256,.4)+[140,170].map(x=>pa('M'+x+' 170q10 -20 0 -40','none','#bbb')).join('')+F(300,262,.5,'joy','reachL',{col:CO})+bd(60,80,'火','#e0604a')+bd(340,80,'欠','#2f78b8'))
});
/* N1 Part 58 (洪摂飽冗桃狩朱渦紳枢) — 2026-12-13 */
Object.assign(S,{
洪:()=>svg(sky('#a8b8d0','#d8e0ec')+rain(40,360)+pa('M0 300V170Q100 150 200 170T400 170V300Z','#7cc8ff','#2f78b8')+house(110,190,.5)+F(300,176,.36,'wow','up')+bd(60,60,'氵','#2f78b8')+bd(340,60,'共','#2f78b8')),
摂:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'joy','reachR')+[[290,120,'#ff8a3a'],[300,170,'#7ac06a']].map(p=>ci(p[0],p[1],14,p[2],'#555',2)).join('')+arrow(280,150,240,150,'#3e8a3a')+bd(60,80,'扌','#2c8a45')+bd(60,200,'耳','#d64f80')),
飽:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.8,'joy','down',{over:'<ellipse cx="100" cy="150" rx="70" ry="40" fill="#9ad07a" opacity=".4"/>'})+[100,300].map(x=>bowl(x,250,.6)).join('')+txt(200,60,'배불러~',16,'#e0604a')+bd(40,200,'食','#b8862a')+bd(360,200,'包','#2f78b8')),
冗:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(130,262,.5,'base','reachR')+bubble(260,130,'어쩌구 저쩌구 블라블라…',11)+F(320,262,.36,'zz','down',{col:CB})+bd(60,80,'冖','#999')+bd(60,200,'几','#8a5a2c')),
桃:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tree(150,256,1.2)+[[120,130],[170,110],[180,160]].map(p=>peach(p[0],p[1],.6)).join('')+F(300,262,.5,'joy','reachL',{col:CP})+bd(60,80,'木','#8a5a2c')+bd(340,80,'兆','#7a4fc0')),
狩:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(150,262,.56,'joy','reachR',{hat:true})+net(210,100,60,60)+ln('M200 220L240 160','#8a5a2c',4)+tg(300,110,1,0,'<path d="M0 0Q-16 -16 -20 0Q-16 16 0 0Q16 -16 20 0Q16 16 0 0" fill="#ffd34d" stroke="#b8862a" stroke-width="2"/>')+beast(80,250,.5,'dog')+bd(60,80,'犭','#8a5a2c')+bd(340,200,'守','#2f78b8')),
朱:()=>svg(sky('#fff0e8','#fffaf6')+gr(256)+pa('M100 120L200 70L300 120Z','#e5383b')+[130,270].map(x=>ln('M'+x+' 110V256','#e5383b',12)).join('')+ln('M110 140H290','#e5383b',10)+F(200,262,.4,'joy','up')+bd(340,200,'朱','#e5383b')),
渦:()=>svg(sky('#5aa8e0','#7cc8ff')+swirl(200,150,70,'#fff')+swirl(200,150,40,'#bfe4ff')+F(200,170,.3,'wow','up',{rot:30})+bd(60,60,'氵','#fff')+bd(340,60,'咼','#ffd34d')),
紳:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+F(200,262,.7,'joy','waveR',{over:'<path d="M60 40H140V50H60Z" fill="#222"/><rect x="74" y="0" width="52" height="42" fill="#222"/><path d="M90 140L100 150L110 140L100 130Z" fill="#e5383b"/>'})+cane(290,256)+bd(60,80,'糸','#7a4fc0')+bd(340,80,'申','#2f78b8')),
枢:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+door(180,256,1.3)+tg(140,150,1,0,'<rect x="-8" y="-16" width="16" height="32" fill="#777"/><circle r="5" fill="#ffd34d"/>')+tg(140,220,1,0,'<rect x="-8" y="-16" width="16" height="32" fill="#777"/><circle r="5" fill="#ffd34d"/>')+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,80,'木','#8a5a2c')+bd(340,80,'区','#2f78b8'))
});
/* N1 Part 59 (碑鍛鼓裸猶塊旋幣膜扇) — 2026-12-13 */
Object.assign(S,{
碑:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(130,90,80,166,'#aaa','#666',6)+pa('M145 120h50M145 150h40M145 180h50','none','#666',3)+[110,230].map(x=>sprout(x,256,.8)).join('')+F(310,262,.5,'base','down')+bd(60,80,'石','#777')+bd(340,80,'卑','#2c8a45')),
鍛:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+bx(110,200,120,30,'#555','#333',3)+ln('M170 226V256','#333',14)+tg(170,190,1,0,'<rect x="-30" y="-6" width="60" height="12" fill="#ff8a3a"/>')+tg(230,140,1,-30,'<rect x="-4" y="0" width="8" height="70" fill="#8a5a2c"/><rect x="-18" y="-16" width="36" height="20" fill="#777"/>')+spark(170,170,12,'#ffd34d')+F(320,262,.5,'base','reachL',{over:BAND})+bd(60,80,'金','#b8862a')+bd(340,80,'段','#2f78b8')),
鼓:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+drum(170,230,1.4)+F(300,262,.5,'joy','reachL',{over:BAND})+[[120,120],[220,110]].map(p=>note(p[0],p[1],22,'#e0604a','♪')).join('')+bd(60,80,'壴','#e0604a')+bd(340,80,'支','#2c8a45')),
裸:()=>svg(sky('#bfe4ff','#e8f6ff',170)+pa('M0 200H400V300H0Z','#f0d890')+pa('M0 180H400V210H0Z','#7cc8ff')+umb(110,150,1,'#ffd34d')+F(250,256,.56,'joy','up',{over:'<path d="M70 160H130V178H70Z" fill="#2f78b8"/>'})+sun(340,50,24)+bd(60,60,'衤','#2f78b8')+bd(340,140,'果','#e0604a')),
猶:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+beast(140,240,.8,'dog')+F(280,262,.5,'base','down')+clock(280,90,24)+txt(140,150,'아직…?',14,'#555')+bd(60,80,'犭','#8a5a2c')+bd(340,200,'酋','#a03a2a')),
塊:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+pa('M100 256Q90 180 150 170Q220 160 230 220Q240 256 230 256Z','#a8723e','#6a4a2a')+F(310,262,.5,'wow','reachL')+bd(60,80,'土','#a8723e')+bd(340,80,'鬼','#555')),
旋:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.6,'joy','wide',{rot:20})+swirl(200,150,90,'#7cc8ff')+flag(320,200,.7,'#e5383b')+bd(60,80,'方','#8a5a2c')+bd(60,200,'疋','#2c8a45')),
幣:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+money(150,190,1.4)+[[230,230],[250,214]].map(p=>coin(p[0],p[1],16)).join('')+F(320,262,.44,'joy','up')+bd(60,80,'敝','#555')+bd(340,80,'巾','#c9302c')),
膜:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+ci(170,160,60,'#bfe4ff','#2f78b8',2)+ci(170,160,66,'none','#7cc8ff',2)+ci(170,160,16,'#7ac06a')+F(310,262,.5,'wow','reachL',{over:GLS})+bd(60,80,'月','#d64f80')+bd(340,80,'莫','#e0604a')),
扇:()=>svg(sky('#fff0e0','#fffaf2')+sun(320,60,26)+gr(256)+F(180,262,.6,'joy','down')+fan(260,170,.9)+[0,1].map(i=>pa('M'+(220-i*10)+' '+(120+i*20)+'q-20 -6 -40 0','none','#bfe4ff')).join('')+bd(60,80,'戸','#8a5a2c')+bd(340,200,'羽','#999'))
});
/* N1 Part 60 (脇槽鍋慈伐漬糾墳坪紺) — 2026-12-13 */
Object.assign(S,{
脇:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'joy','down',{arms:[[50,140,-40],[150,150,10]]})+book(270,160,.5)+arrow(330,110,280,150,'#e5383b')+bd(60,80,'月','#d64f80')+bd(340,200,'劦','#e0604a')),
槽:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(90,170,220,86,'#7cc8ff','#2f78b8',4)+[150,230].map(x=>fish(x,210,.5,'#ffb36b')).join('')+F(340,262,.3,'joy','up')+bd(60,80,'木','#8a5a2c')+bd(340,80,'曹','#2f78b8')),
鍋:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pot(180,230,1.6)+[[160,180],[200,186]].map(p=>el(p[0],p[1],10,6,'#ff8a3a')).join('')+[160,200].map(x=>pa('M'+x+' 160q10 -20 0 -40','none','#bbb')).join('')+F(320,262,.44,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'咼','#d9302c')),
慈:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(180,262,.7,'joy','down',{col:CO,arms:[[60,150,40],[140,150,-40]]})+F(180,206,.24,'joy','up',{col:CY})+heart(300,90,1)+bd(60,80,'茲','#3e8a3a')+bd(340,200,'心','#e0604a')),
伐:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(130,256,1)+tg(220,256,1,0,'<rect x="-14" y="-24" width="28" height="24" fill="#a8723e"/><ellipse cy="-24" rx="14" ry="5" fill="#e8c49a"/>')+axe(260,190,1,-20)+F(320,262,.44,'base','reachL',{hat:true})+bd(60,80,'亻','#2c8a45')+bd(340,80,'戈','#777')),
漬:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+jar(170,256,1.8)+[[150,180],[175,170],[195,186]].map(p=>el(p[0],p[1],12,6,'#7ac06a')).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'責','#e5383b')),
糾:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+pa('M80 180Q120 120 160 180T240 180Q200 220 160 160T100 200','none','#b48ad8',6)+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,80,'糸','#7a4fc0')+bd(340,80,'丩','#2f78b8')),
墳:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M60 256Q200 120 340 256Z','#9ad07a','#3e8a3a')+[[150,200],[250,200]].map(p=>tg(p[0],p[1],1,0,'<circle r="6" fill="#fff"/><circle r="2" fill="#ffd34d"/>')).join('')+F(350,262,.28,'base','down')+bd(60,80,'土','#a8723e')+bd(340,80,'賁','#b8862a')),
坪:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+pa('M60 200H260L300 256H20Z','#d8e0a0','#8a8a50')+pa('M140 200L160 256M60 228H280','none','#8a8a50',3)+F(160,240,.3,'joy','up')+F(330,262,.36,'base','reachL',{over:GLS})+bd(60,80,'土','#a8723e')+bd(340,80,'平','#2f78b8')),
紺:()=>svg(sky('#1e2a5a','#3a4a8a')+gr(256,'#2a3a6a')+SH(150,170,1,'#2a3a7a')+yarn(240,230,'#2a3a7a')+F(320,262,.44,'joy','up',{col:CB})+bd(60,80,'糸','#b48ad8')+bd(340,80,'甘','#ffd34d'))
});
/* N1 Part 61 (慌娯羅峡俸厘峰醸弔乙) — 2026-12-13 */
Object.assign(S,{
慌:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+F(200,262,.6,'wow','wide',{rot:-10})+clock(320,80,24)+[[120,100],[290,170]].map(p=>drop(p[0],p[1],.5)).join('')+txt(200,60,'으악 늦었다!',14,'#e5383b')+bd(60,200,'忄','#e0604a')+bd(340,200,'荒','#8a5a2c')),
娯:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tv(150,190,1)+F(290,262,.56,'joy','up',{col:CP})+[[220,90],[330,80]].map(p=>note(p[0],p[1],22,'#d64f80','♪')).join('')+bd(60,80,'女','#d64f80')+bd(340,180,'呉','#2f78b8')),
羅:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+pa('M80 80Q200 60 320 80L300 220Q200 240 100 220Z','#e8d8f8','#b48ad8',2)+F(200,262,.44,'joy','up',{col:CV})+bd(60,60,'罒','#2a4a7a')+bd(340,60,'維','#7a4fc0')),
峡:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 40L140 60L160 300H0Z','#8a8a7a','#5a5a4a')+pa('M400 40L260 60L240 300H400Z','#8a8a7a','#5a5a4a')+pa('M160 300L180 200H220L240 300Z','#7cc8ff')+boat(200,250,.5)+F(200,240,.2,'wow','up')+bd(60,100,'山','#3e8a3a')+bd(340,100,'夹','#2f78b8')),
俸:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(150,262,.56,'joy','up',{arms:[[60,110,-30],[140,110,30]]})+env(150,70,.8)+[[260,230],[280,214],[300,230]].map(p=>coin(p[0],p[1],14)).join('')+bd(60,200,'亻','#2c8a45')+bd(340,80,'奉','#e0604a')),
厘:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(160,190,1,0,'<circle r="40" fill="#bfe4ff" stroke="#555" stroke-width="5" opacity=".8"/><path d="M28 28L54 54" stroke="#555" stroke-width="6"/><circle r="2" fill="#e5383b"/>')+F(310,262,.5,'wow','reachL',{over:GLS})+txt(160,110,'0.001',14,'#2f78b8')+bd(60,60,'厂','#555')+bd(340,80,'里','#3e8a3a')),
峰:()=>svg(sky('#e3f4ff','#fbfdff')+mt(140,256,220,200,'#7a9a8a')+mt(270,256,240,170,'#9ab8a8')+mt(140,74,60,18,'#fff')+F(140,60,.24,'joy','up')+flag(160,40,.4,'#e5383b')+bd(340,60,'山','#3e8a3a')+bd(340,140,'夆','#2c8a45')),
醸:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tub(170,256,1.6,'#c98b4f')+[[150,200],[170,190],[190,200]].map(p=>ci(p[0],p[1],6,'#fff','#ccc',2)).join('')+F(310,262,.5,'base','reachL',{over:BAND})+bd(60,80,'酉','#a03a2a')+bd(340,80,'襄','#2c8a45')),
弔:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+[140,170,200].map(x=>tg(x,220,1,0,'<circle r="8" fill="#fff" stroke="#ccc" stroke-width="2"/><circle r="3" fill="#ffd34d"/>')+ln('M'+x+' 228V256','#3e8a3a',3)).join('')+F(300,262,.5,'sad','down')+bd(60,80,'弓','#8a5a2c')+bd(340,80,'丨','#555')),
乙:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(110,190,80,66,'#ddd','#999',3)+txt(150,234,'B',30,'#2f78b8',700)+bx(220,170,80,86,'#ffd34d','#b8862a',3)+txt(260,220,'A',30,'#b8862a',700)+F(150,190,.3,'joy','up',{col:CB})+bird(340,240,.6,'#fff')+bd(340,80,'乙','#2f78b8'))
});
/* N1 Part 62 (汁尼遍衡薫瓦猟款閲偵) — 2026-12-13 */
Object.assign(S,{
汁:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(160,236,1.5)+pa('M120 200Q160 190 200 200','none','#c98b4f',6)+[150,180].map(x=>pa('M'+x+' 170q10 -20 0 -40','none','#bbb')).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'十','#555')),
尼:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'zz','down',{col:CO,over:'<path d="M40 100Q40 10 100 10Q160 10 160 100Q140 60 100 60Q60 60 40 100Z" fill="#555"/>'})+[[310,240],[330,250]].map(p=>maple(p[0],p[1],.4)).join('')+bd(60,80,'尸','#555')+bd(340,80,'匕','#777')),
遍:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[[80,120],[160,90],[240,130],[320,100],[120,190],[280,200]].map(p=>tg(p[0],p[1],1,0,'<circle r="6" fill="#ffd34d"/>')).join('')+F(200,262,.44,'joy','wide')+bd(60,240,'辶','#555')+bd(340,240,'扁','#8a5a2c')),
衡:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(200,120,1.4,0,'<path d="M0 0V90M-30 90H30M-70 0H70" stroke="#555" stroke-width="5"/><path d="M-70 0L-90 30H-50ZM70 0L50 30H90Z" fill="#ddd" stroke="#555" stroke-width="3"/>')+fish(130,150,.4,'#ffb36b')+F(270,170,.2,'joy','up')+bd(60,80,'行','#2c8a45')+bd(340,80,'大','#2c8a45')),
薫:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[120,160].map(x=>sprout(x,256,1)).join('')+[0,1,2].map(i=>pa('M'+(130+i*20)+' '+(180-i*20)+'q20 -10 40 0q20 10 40 0','none','#7ac06a')).join('')+F(300,262,.5,'joy','down',{over:'<path d="M80 100q20 -10 40 0" stroke="#333" stroke-width="3" fill="none"/>'})+bd(60,80,'艹','#3e8a3a')+bd(340,80,'灬','#e0604a')),
瓦:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+pa('M40 160L200 70L360 160Z','#7a8aa0','#4a5a6a')+[0,1,2,3].map(i=>pa('M'+(70+i*20)+' '+(150-i*18)+'H'+(330-i*20),'none','#4a5a6a',3)).join('')+bx(70,160,260,96,'#fff8e8','#8a5a2c',3)+F(200,256,.4,'joy','up')+bd(340,200,'瓦','#4a5a6a')),
猟:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(110,250,.6,'dog')+F(200,262,.5,'joy','reachR',{hat:true})+tg(280,170,1,0,'<rect x="-20" y="-8" width="16" height="16" rx="6" fill="#333"/><rect x="4" y="-8" width="16" height="16" rx="6" fill="#333"/>')+bird(320,90,.8,'#ffd34d')+bd(60,80,'犭','#8a5a2c')+bd(200,80,'巤','#555')),
款:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+paper(90,70,150,180)+[0,1,2,3].map(i=>txt(110,110+i*36,(i+1)+'.',16,'#2f78b8')+ln('M130 '+(104+i*36)+'h90','#999',3)).join('')+F(310,262,.5,'base','reachL',{over:GLS})+bd(340,60,'欠','#2f78b8')),
閲:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,90,120,166,'#c98b4f','#8a5a2c',4)+paper(140,110,120,90)+F(300,262,.5,'base','reachL',{over:GLS})+tg(220,150,1,0,'<circle r="20" fill="#bfe4ff" stroke="#555" stroke-width="4" opacity=".8"/>')+bd(60,60,'門','#8a5a2c')+bd(340,80,'兑','#2c8a45')),
偵:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(160,262,.6,'base','reachR',{over:'<path d="M40 50Q100 10 160 50Z" fill="#8a6a3a"/><rect x="40" y="46" width="120" height="8" fill="#5a3a1a"/>'})+tg(260,170,1,0,'<circle r="24" fill="#bfe4ff" stroke="#555" stroke-width="5" opacity=".8"/><path d="M16 16L36 36" stroke="#555" stroke-width="6"/>')+[[300,240],[330,232]].map(p=>el(p[0],p[1],8,5,'#555')).join('')+bd(60,80,'亻','#2c8a45')+bd(340,80,'貞','#b8862a'))
});
/* N1 Part 63 (喝敢胎酵憤豚遮扉硫赦) — 2026-12-13 */
Object.assign(S,{
喝:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+F(150,262,.66,'wow','wide',{col:CO})+[0,1,2].map(i=>pa('M'+(250+i*20)+' '+(120-i*10)+'q20 30 0 60','none','#e5383b')).join('')+txt(320,90,'잇!',22,'#e5383b',700)+bd(60,80,'口','#d9302c')+bd(340,200,'曷','#2f78b8')),
敢:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 300V170H160V300Z','#a8723e')+pa('M240 300V170H400V300Z','#a8723e')+F(200,140,.4,'base','reachR',{rot:-10,over:BAND})+[0,1].map(i=>pa('M'+(120-i*10)+' '+(140+i*16)+'h-30','none','#bbb')).join('')+bd(60,60,'耳','#d64f80')+bd(340,60,'攵','#e0604a')),
胎:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+tg(170,170,1.6,0,'<ellipse rx="40" ry="46" fill="#e8f4ff" stroke="#7cc8ff" stroke-width="3" opacity=".9"/>')+tad(170,170,.3,'zz')+F(310,262,.5,'joy','reachL',{col:CP})+heart(300,90,.6)+bd(60,80,'月','#d64f80')+bd(340,200,'台','#2f78b8')),
酵:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(160,240,1.4)+pa('M100 220Q100 150 160 150Q220 150 220 220Z','#f0d8a0','#c8a060')+[[140,180],[175,170],[190,195]].map(p=>ci(p[0],p[1],5,'#fff','#c8a060',2)).join('')+arrow(250,210,250,150,'#e0604a')+F(320,262,.44,'wow','up',{col:CO})+bd(60,80,'酉','#a03a2a')+bd(340,80,'孝','#2c8a45')),
憤:()=>svg(sky('#ffe0d8','#fff4f0')+gr(256)+F(200,262,.7,'sad','wide',{col:CR})+[[150,90],[250,90]].map(p=>tg(p[0],p[1],1,0,'<path d="M-10 -10L10 10M10 -10L-10 10" stroke="#e5383b" stroke-width="5"/>')).join('')+pa('M190 60q10 -20 20 0q10 -20 20 0','none','#bbb')+bd(60,200,'忄','#e0604a')+bd(340,200,'賁','#b8862a')),
豚:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+beast(170,240,1.4,'pig')+F(320,262,.44,'joy','reachL')+bd(60,80,'月','#d64f80')+bd(340,80,'豕','#d64f80')),
遮:()=>svg(sky('#fff0e0','#fffaf2')+sun(320,50,30)+[0,1,2].map(i=>ln('M'+(300-i*20)+' '+(80+i*10)+'L'+(240-i*20)+' '+(130+i*10),'#ffd34d',3)).join('')+gr(256)+umb(200,140,1.4,'#7cc8ff')+F(200,262,.44,'joy','down')+bd(60,80,'辶','#555')+bd(60,200,'庶','#e0604a')),
扉:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(120,90,160,166,'#c98b4f','#8a5a2c',4)+ln('M200 90V256','#8a5a2c',3)+[190,210].map(x=>ci(x,180,5,'#ffd34d')).join('')+F(320,262,.44,'joy','reachL')+bd(60,80,'戸','#8a5a2c')+bd(340,80,'非','#e5383b')),
硫:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+el(170,230,110,26,'#bfe8d8','#8ac0a8',3)+[130,170,210].map(x=>pa('M'+x+' 200q10 -20 0 -40q-10 -20 0 -40','none','#ccc')).join('')+stone(260,232,.5,'#e8d860')+F(170,236,.3,'zz','down')+bd(60,80,'石','#777')+bd(340,80,'㐬','#2f78b8')),
赦:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(140,262,.56,'joy','reachR',{col:CO,over:CROWN})+F(280,262,.44,'wow','up',{col:CB})+heart(210,110,.8)+bd(60,80,'赤','#e5383b')+bd(340,80,'攵','#e0604a'))
});
/* N1 Part 64 (挫窃泡又慨紡恨肪扶戯) — 2026-12-13 */
Object.assign(S,{
挫:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+stone(140,250,.6)+F(240,262,.6,'sad','down',{rot:20})+bx(270,230,40,16,'#fff','#ccc',2)+txt(240,90,'삐끗…',16,'#777')+bd(60,80,'扌','#2c8a45')+bd(340,80,'坐','#2f78b8')),
窃:()=>svg(sky('#2a1e3a','#4a3a5a')+moon(320,60,22)+gr(256,'#4a3a5a')+cat(150,250,1,'#888')+fish(190,200,.5,'#ffb36b')+F(300,262,.5,'wow','up')+bd(60,80,'穴','#bfe4ff')+bd(340,180,'切','#bfe4ff')),
泡:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+bx(110,200,180,56,'#bfe4ff','#2f78b8',3)+[[130,190,14],[170,170,20],[220,180,16],[260,160,12],[200,120,24],[150,100,14]].map(p=>ci(p[0],p[1],p[2],'#fff','#7cc8ff',2)).join('')+F(200,236,.3,'joy','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'包','#2f78b8')),
又:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.66,'joy','waveR')+hand(310,140,1,0)+txt(200,70,'또!',22,'#2f78b8',700)+bd(60,80,'又','#2c8a45')),
慨:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','down')+tv(320,180,.6)+txt(200,70,'세상에…',16,'#555')+bd(60,200,'忄','#e0604a')+bd(340,80,'既','#2c8a45')),
紡:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(150,190,1.2,0,'<circle r="50" fill="none" stroke="#8a5a2c" stroke-width="6"/>'+[0,45,90,135].map(a=>'<path transform="rotate('+a+')" d="M-50 0H50" stroke="#8a5a2c" stroke-width="3"/>').join('')+'<rect x="-4" y="0" width="8" height="70" fill="#8a5a2c"/>')+pa('M200 190Q240 200 260 230','none','#b48ad8',3)+yarn(270,236,'#b48ad8')+F(330,262,.36,'joy','reachL')+bd(60,80,'糸','#7a4fc0')+bd(340,80,'方','#8a5a2c')),
恨:()=>svg(sky('#d8d0e0','#ece8f0')+gr(256)+F(200,262,.66,'sad','down',{col:CV,over:'<path d="M70 70L92 80M130 70L108 80" stroke="#333" stroke-width="5"/>'})+cloud(320,70,.5,'#888')+txt(200,40,'두고 보자…',14,'#7a4fc0')+bd(60,200,'忄','#e0604a')+bd(340,200,'艮','#8a5a2c')),
肪:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.86,'joy','down',{over:'<ellipse cx="100" cy="160" rx="80" ry="40" fill="#ffe08a" opacity=".5"/>'})+bd(60,80,'月','#d64f80')+bd(340,80,'方','#8a5a2c')),
扶:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(150,262,.56,'joy','reachR')+F(250,262,.44,'sad','reachL',{col:CO,rot:10})+cane(300,256)+heart(200,110,.6)+bd(60,80,'扌','#2c8a45')+bd(340,80,'夫','#2f78b8')),
戯:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+[130,270].map((x,i)=>F(x,262,.44,'joy','wide',{col:i?CB:undefined,rot:i?10:-10})).join('')+ball(200,140,18,'#e0604a')+[[100,90],[300,90]].map(p=>note(p[0],p[1],22,'#d64f80','♪')).join('')+bd(60,200,'虚','#e0904a')+bd(340,200,'戈','#777'))
});
/* N1 Part 65 (忌濁奔斗迅肖鉢朽殻享) — 2026-12-13 */
Object.assign(S,{
忌:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+F(200,262,.66,'sad','reachL',{flip:true})+tg(90,200,1,0,'<path d="M-20 20Q-30 -20 0 -30Q30 -20 20 20Z" fill="#7a4fc0"/>')+tg(90,200,1,0,'<circle r="34" fill="none" stroke="#e5383b" stroke-width="5"/><path d="M-24 24L24 -24" stroke="#e5383b" stroke-width="5"/>')+bd(340,80,'己','#2c8a45')+bd(340,200,'心','#e0604a')),
濁:()=>svg(sky('#d8e0c8','#ecf0e4')+water(180,'#8a8a5a')+[[120,240],[220,220],[300,250]].map(p=>el(p[0],p[1],16,8,'#6a6a3a')).join('')+F(200,186,.36,'sad','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'蜀','#555')),
奔:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+[90,140,200].map(x=>tg(x,256,1,0,'<path d="M0 0V-20M-6 0V-14M6 0V-16" stroke="#5a9a4a" stroke-width="3"/>')).join('')+F(260,262,.56,'wow','reachR',{rot:20})+[0,1,2].map(i=>ln('M'+(200-i*10)+' '+(190+i*20)+'h-40','#bbb',3)).join('')+bd(60,80,'大','#2c8a45')+bd(340,80,'卉','#3e8a3a')),
斗:()=>svg(sky('#1e2a5a','#3a4a8a')+[[100,80],[150,70],[200,90],[230,130],[280,140],[300,190],[250,200]].map(p=>star(p[0],p[1],8,'#ffd34d')).join('')+pa('M100 80L150 70L200 90L230 130L280 140L300 190L250 200L230 130','none','#ffd34d55',2)+gr(256,'#2a3a6a')+F(120,262,.4,'wow','up')+bd(340,60,'斗','#ffd34d')),
迅:()=>svg(sky('#e3f4ff','#fbfdff')+road(240)+F(240,250,.5,'joy','reachR',{rot:20})+bolt(320,150,.7)+[0,1,2].map(i=>ln('M'+(180-i*20)+' '+(180+i*20)+'h-60','#bbb',4)).join('')+bd(60,80,'辶','#555')+bd(200,80,'卂','#2f78b8')),
肖:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,90,120,140,'#fff','#b8862a',6)+F(140,210,.4,'joy','down')+F(300,262,.56,'joy','down')+txt(240,110,'=',30,'#d64f80',700)+bd(340,60,'⺌','#2c8a45')+bd(40,240,'月','#d64f80')),
鉢:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tg(170,256,1.4,0,'<path d="M-40 -50H40L30 0H-30Z" fill="#c9602c" stroke="#7a3a1a" stroke-width="3"/>')+sprout(170,186,1.2)+F(310,262,.5,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'本','#8a5a2c')),
朽:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+tg(160,240,1.2,0,'<path d="M-70 0V-30Q-70 -40 -60 -40H60Q70 -40 70 -30V0Z" fill="#8a7a5a" stroke="#5a4a3a" stroke-width="3"/><circle cx="-20" cy="-20" r="8" fill="#5a4a3a"/><circle cx="30" cy="-14" r="5" fill="#5a4a3a"/>')+mush(220,196,.4)+F(320,262,.44,'sad','reachL')+bd(60,80,'木','#8a5a2c')+bd(340,80,'丂','#2c8a45')),
殻:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,230,1.4,0,'<path d="M-30 0Q-30 -40 0 -40Q30 -40 30 0L20 -10L10 0L0 -10L-10 0L-20 -10Z" fill="#fff" stroke="#ccc" stroke-width="3"/>')+chick(240,256,.7,'#ffe060')+F(330,262,.36,'wow','up')+bd(60,80,'士','#2a4a7a')+bd(60,200,'殳','#8a5a2c')),
享:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+bx(130,210,140,12,'#7cc8ff','#2f78b8',3)+F(200,210,.4,'joy','down',{rot:60})+cup(300,250,.6)+sun(320,60,26)+bd(60,80,'亠','#555')+bd(60,200,'子','#2c8a45'))
});
/* N1 Part 66 (藩沙媒鶏禅嘱胴迭挿嵐) — 2026-12-13 */
Object.assign(S,{
藩:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+wall(100,150,200,106)+pa('M90 150L200 90L310 150Z','#555')+flag(200,90,.6,'#e5383b')+F(340,262,.3,'base','up',{over:HELM})+bd(60,60,'艹','#3e8a3a')+bd(340,60,'潘','#2f78b8')),
沙:()=>svg(sky('#bfe4ff','#e8f6ff',170)+pa('M0 300V190Q200 160 400 190V300Z','#f0d890','#c8a850')+[[80,230],[160,250],[260,240]].map(p=>ci(p[0],p[1],2,'#c8a850')).join('')+F(200,236,.4,'joy','reachR')+tg(280,220,1,0,'<path d="M-20 20L-14 -10H14L20 20Z" fill="#e5383b"/>')+bd(60,80,'氵','#2f78b8')+bd(340,80,'少','#7a4fc0')),
媒:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(90,262,.4,'joy','reachR')+F(310,262,.4,'joy','reachL',{col:CP})+F(200,262,.5,'joy','wide',{col:CO})+[[140,120],[260,120]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,80,'女','#d64f80')+bd(340,80,'某','#3e8a3a')),
鶏:()=>svg(sky('#fff6dd','#fffaf2')+sun(320,60,26)+gr(256)+chick(160,256,1.8)+F(310,262,.44,'wow','up')+txt(240,90,'꼬끼오!',16,'#e0604a')+bd(60,80,'奚','#2f78b8')+bd(60,200,'鳥','#999')),
禅:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[[90,240],[310,240]].map(p=>stone(p[0],p[1],.5)).join('')+[0,1,2].map(i=>pa('M60 '+(220+i*12)+'H340','none','#d8c8a0',2)).join('')+F(200,236,.5,'zz','down',{col:CO})+bd(60,80,'礻','#a03a2a')+bd(340,80,'単','#2f78b8')),
嘱:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(130,262,.56,'base','reachR',{col:CO,over:GLS})+bag(210,180,.5)+F(290,262,.44,'joy','reachL')+bubble(130,100,'부탁해',12)+bd(60,200,'口','#d9302c')+bd(340,80,'属','#2f78b8')),
胴:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(200,262,.76,'joy','down',{over:'<path d="M40 120H160V170H40Z" fill="#c9302c" opacity=".7"/>'})+bd(60,80,'月','#d64f80')+bd(340,80,'同','#2c8a45')),
迭:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(120,262,.44,'joy','waveR')+F(280,262,.44,'joy','waveL',{col:CB})+pa('M150 150Q200 100 250 150','none','#e5383b')+pa('M250 180Q200 230 150 180','none','#2f78b8')+bd(60,80,'辶','#555')+bd(340,80,'失','#e0604a')),
挿:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+bottle(170,256,1.3,'#7cc8ff')+[[150,140,'#ff8fb0'],[180,120,'#ffd34d'],[200,150,'#b48ad8']].map(p=>ln('M170 200L'+p[0]+' '+p[1],'#3e8a3a',3)+ci(p[0],p[1],12,p[2])).join('')+F(310,262,.5,'joy','reachL')+bd(60,80,'扌','#2c8a45')+bd(340,80,'臿','#8a5a2c')),
嵐:()=>svg(sky('#5a6a8a','#8a9ab8')+mt(200,256,380,160,'#5a7a6a')+[0,1,2].map(i=>pa('M'+(40+i*40)+' '+(80+i*30)+'q60 -20 120 0q60 20 120 0','none','#ddd',4)).join('')+tree(320,256,.6)+F(120,262,.4,'wow','wide',{rot:-15})+bd(60,60,'山','#3e8a3a')+bd(340,60,'風','#bfe4ff'))
});
const key=(x,y,s,r)=>tg(x,y,s,r||0,'<circle cx="-20" r="14" fill="none" stroke="#b8862a" stroke-width="6"/><path d="M-6 0H40M28 0V12M38 0V10" stroke="#b8862a" stroke-width="6"/>');
const fly=(x,y)=>tg(x,y,1,0,'<ellipse rx="5" ry="4" fill="#333"/><ellipse cx="-3" cy="-5" rx="4" ry="3" fill="#bfe4ff"/><ellipse cx="3" cy="-5" rx="4" ry="3" fill="#bfe4ff"/>');
const tent=(x,y,s,c)=>tg(x,y,s,0,'<path d="M-50 0L0 -70L50 0Z" fill="'+(c||'#7ac06a')+'" stroke="#3e8a3a" stroke-width="3"/><path d="M0 -70L-14 0H14Z" fill="#2a4a2a"/>');
const kimono='<path d="M50 130L100 160L150 130V180H50Z" fill="#2f78b8"/><path d="M90 130L100 150L110 130" stroke="#fff" stroke-width="4" fill="none"/>';
/* N1 Part 67 (椎陪剖譜悠淑帆暁傑奴) — 2026-12-13 */
Object.assign(S,{
椎:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+tree(130,256,1.1)+bird(150,110,.8,'#a86a3a')+F(280,262,.56,'joy','down',{arms:[[60,150,0],[140,150,0]],over:'<path d="M100 60V180" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>'})+bd(60,80,'木','#8a5a2c')+bd(340,80,'隹','#2f78b8')),
陪:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(160,262,.6,'base','down',{over:CROWN,col:CO})+F(270,262,.4,'joy','up',{over:'<path d="M70 130L130 130" stroke="#333" stroke-width="0"/>'})+umb(290,140,.6,'#e5383b')+bd(60,80,'阝','#8a6a3a')+bd(340,80,'咅','#d9302c')),
剖:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bx(80,210,160,30,'#e8b878','#a8723e',3)+tg(130,200,1,0,'<path d="M-30 0A30 30 0 0 1 30 0Z" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/><path d="M-24 0A24 22 0 0 1 24 0Z" fill="#e5383b"/>')+tg(200,200,1,0,'<path d="M-30 0A30 30 0 0 1 30 0Z" fill="#7ac06a" stroke="#3e8a3a" stroke-width="3"/><path d="M-24 0A24 22 0 0 1 24 0Z" fill="#e5383b"/>')+knife(165,150,.7,90)+F(320,262,.5,'base','reachL',{over:GLS})+bd(60,80,'咅','#d9302c')+bd(340,80,'刂','#777')),
譜:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+paper(70,90,200,120)+[0,1,2,3,4].map(i=>ln('M80 '+(110+i*16)+'H260','#999',1)).join('')+[[110,134],[150,118],[190,142],[230,126]].map(p=>note(p[0],p[1]+10,20,'#333','♪')).join('')+F(330,262,.4,'joy','up')+bd(60,240,'言','#2f78b8')+bd(340,80,'普','#e0604a')),
悠:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#7cc8ff')+boat(200,206,1,'#c98b4f')+F(200,196,.3,'zz','down',{rot:60})+cloud(100,80,.6,'#fff')+sun(330,60,24)+bd(60,160,'攸','#2f78b8')+bd(340,160,'心','#e0604a')),
淑:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','down',{col:CP,bow:true})+cup(300,250,.6)+[[100,110],[300,110]].map(p=>tg(p[0],p[1],1,0,[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+')" cy="-10" rx="7" ry="11" fill="#ff8fb0"/>').join(''))).join('')+bd(60,200,'氵','#2f78b8')+bd(340,80,'叔','#7a4fc0')),
帆:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#7cc8ff')+boat(200,206,1.6,'#fff')+F(170,196,.26,'joy','up')+bd(60,80,'巾','#c9302c')+bd(340,80,'凡','#8a5a2c')),
暁:()=>svg(sky('#ffb880','#ffe8c8')+pa('M0 256H400V300H0Z','#c9a27a')+ci(200,256,60,'#ffd34d')+[0,1,2,3,4].map(i=>tg(200,256,1,-60+i*30,'<path d="M0 -76V-100" stroke="#ffd34d" stroke-width="5"/>')).join('')+F(330,262,.4,'joy','up')+bd(60,80,'日','#e0604a')+bd(340,80,'尭','#2f78b8')),
傑:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.76,'joy','up',{over:CROWN+'<path d="M40 150L10 220H70Z" fill="#e5383b"/>'})+[[90,90],[310,90]].map(p=>star(p[0],p[1],16,'#ffd34d')).join('')+bd(60,200,'亻','#2c8a45')+bd(340,200,'桀','#8a5a2c')),
奴:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(130,262,.5,'joy','reachR')+F(270,262,.5,'joy','waveL',{col:CY})+txt(200,100,'이 녀석!',16,'#2f78b8')+bd(60,80,'女','#d64f80')+bd(340,80,'又','#2c8a45'))
});
/* N1 Part 68 (誰錠拳遷拙侍峠篤渇俺) — 2026-12-13 */
Object.assign(S,{
誰:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+door(140,256,1.3)+tg(140,160,1,0,'<circle cx="-6" r="4" fill="#ffd34d"/><circle cx="8" r="4" fill="#ffd34d"/>')+F(290,262,.5,'wow','up')+txt(290,90,'누구세요?',14,'#ffd34d')+bd(60,80,'言','#bfe4ff')+bd(340,200,'隹','#bfe4ff')),
錠:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+tg(160,180,1.4,0,'<path d="M-24 -10V-30Q-24 -54 0 -54Q24 -54 24 -30V-10" stroke="#777" stroke-width="8" fill="none"/><rect x="-36" y="-10" width="72" height="56" rx="8" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/><circle cy="14" r="7" fill="#333"/>')+key(270,140,.8,-30)+F(310,262,.44,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'定','#2f78b8')),
拳:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(180,262,.7,'base','reachR',{over:BAND})+tg(300,150,1.2,0,'<rect x="-24" y="-20" width="48" height="40" rx="14" fill="#9ad07a" stroke="#3e8a3a" stroke-width="3"/><path d="M-12 -20V0M0 -20V0M12 -20V0" stroke="#3e8a3a" stroke-width="2"/>')+spark(340,130,12)+bd(60,80,'龹','#8a5a2c')+bd(60,200,'手','#2c8a45')),
遷:()=>svg(sky('#e3f4ff','#fbfdff')+path2(240)+house(90,240,.5)+house(330,240,.5,'#ffd0e0')+bx(170,196,60,44,'#e8b878','#a8723e',3)+F(250,250,.4,'joy','up')+arrow(130,160,300,160,'#3e8a3a')+bd(60,80,'辶','#555')+bd(340,80,'䙴','#2f78b8')),
拙:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.6,'sad','down',{rot:10})+tg(120,230,1,0,'<path d="M-30 0L-20 -24L0 -10L14 -30L30 0Z" fill="#e8b878" stroke="#a8723e" stroke-width="3"/>')+txt(300,100,'서툴러…',16,'#777')+bd(60,80,'扌','#2c8a45')+bd(340,200,'出','#e0604a')),
侍:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'base','down',{over:kimono+'<path d="M80 20Q100 0 120 20" stroke="#333" stroke-width="10" fill="none"/>'})+temple(330,256,.4)+bd(60,80,'亻','#2c8a45')+bd(60,200,'寺','#a03a2a')),
峠:()=>svg(sky('#e3f4ff','#fbfdff')+pa('M0 256L200 90L400 256Z','#9ad07a','#3e8a3a')+pa('M60 256Q140 180 200 96Q260 180 340 256','none','#c9a050',6)+F(200,100,.3,'joy','up')+sign(250,150,'↑↓','#8a5a2c')+bd(60,80,'山','#3e8a3a')+bd(340,80,'上下','#2f78b8')),
篤:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bamboo(80,256,200)+beast(190,240,1,'horse')+F(320,262,.5,'base','down',{over:GLS})+bd(60,60,'竹','#3e8a3a')+bd(340,80,'馬','#8a5a2c')),
渇:()=>svg(sky('#ffe8b8','#fff6e0')+sun(320,60,32)+pa('M0 300V200H400V300Z','#e8c080')+pa('M100 220l20 10l-10 10l20 6','none','#a8723e',2)+F(200,226,.56,'sad','reachR')+drop(290,150,.8)+bd(60,80,'氵','#2f78b8')+bd(60,180,'曷','#2f78b8')),
俺:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.7,'joy','down',{arms:[[90,140,60],[110,140,-60]],over:GLS})+txt(200,60,'나라고!',18,'#e0604a')+bd(60,200,'亻','#2c8a45')+bd(340,200,'奄','#2f78b8'))
});
/* N1 Part 69 (叔雌堪叙酢吟逓痕袖甚) — 2026-12-13 */
Object.assign(S,{
叔:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(150,262,.6,'joy','waveR',{col:CG,over:GLS})+F(270,262,.36,'joy','up')+[[100,110],[300,120]].map(p=>bean(p[0],p[1],.5)).join('')+bd(60,200,'尗','#3e8a3a')+bd(340,80,'又','#2c8a45')),
雌:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+chick(160,256,1.4,'#ffe8a0')+[[220,250],[250,250]].map(p=>tg(p[0],p[1],1,0,'<ellipse rx="10" ry="12" fill="#fff" stroke="#ccc" stroke-width="2"/>')).join('')+F(330,262,.36,'joy','up',{col:CP,bow:true})+bd(60,80,'此','#2c8a45')+bd(340,80,'隹','#2f78b8')),
堪:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(200,262,.6,'base','up',{arms:[[60,100,-40],[140,100,40]]})+stone(200,90,1)+drop(280,150,.5)+bd(60,80,'土','#a8723e')+bd(340,200,'甚','#e0604a')),
叙:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+book(120,200,1)+F(250,262,.56,'joy','waveL',{over:GLS,col:CO})+bubble(250,100,'옛날 옛적에…',12)+bd(60,80,'余','#2f78b8')+bd(340,200,'又','#2c8a45')),
酢:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bottle(130,256,1.3,'#e8d080')+F(260,262,.66,'sad','down',{over:'<path d="M70 80L90 70L80 90M130 80L110 70L120 90" stroke="#333" stroke-width="3" fill="none"/>'})+txt(260,60,'시큼!',16,'#b8862a')+bd(340,200,'乍','#e0604a')+bd(60,80,'酉','#a03a2a')),
吟:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.66,'zz','down',{col:CO})+paper(270,100,90,70)+[[120,90],[160,70]].map(p=>note(p[0],p[1],20,'#3e8a3a','♪')).join('')+bd(60,200,'口','#d9302c')+bd(340,200,'今','#2c8a45')),
逓:()=>svg(sky('#e3f4ff','#fbfdff')+path2(240)+[110,220].map((x,i)=>F(x,250,.36,'joy',i?'reachL':'reachR',{col:i?CB:undefined})).join('')+letter(165,170,.7)+F(330,250,.3,'joy','up',{col:CY})+bd(60,80,'辶','#555')+bd(340,80,'虒','#e0904a')),
痕:()=>svg(sky('#fff6e6','#fffaf2')+pa('M0 300V200H400V300Z','#f0e8d8')+[[80,240],[120,226],[160,240],[200,226],[240,240]].map(p=>tg(p[0],p[1],1,0,'<ellipse rx="8" ry="5" fill="#a8906a"/><circle cx="-6" cy="-6" r="2" fill="#a8906a"/><circle cx="0" cy="-8" r="2" fill="#a8906a"/><circle cx="6" cy="-6" r="2" fill="#a8906a"/>')).join('')+F(320,226,.4,'wow','reachL')+bd(60,80,'疒','#999')+bd(340,80,'艮','#8a5a2c')),
袖:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+SH(170,180,1.4,'#7cc8ff')+tg(100,180,1,0,'<circle r="26" fill="none" stroke="#e5383b" stroke-width="4" stroke-dasharray="6 4"/>')+F(320,262,.44,'joy','reachL')+bd(60,80,'衤','#2f78b8')+bd(340,80,'由','#2f78b8')),
甚:()=>svg(sky('#ffe0d8','#fff4f0')+gr(256)+F(200,262,.66,'wow','wide')+[0,1,2].map(i=>txt(100+i*100,80,'!!',24,'#e5383b',700)).join('')+bd(60,200,'甘','#ffd34d')+bd(340,200,'匹','#2f78b8'))
});
/* N1 Part 70 (妖闇崇漆岬癖愉捉礁屯) — 2026-12-13 */
Object.assign(S,{
妖:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.6,'joy','up',{col:CV,over:'<path d="M30 120Q-20 60 40 70Q60 100 50 130M170 120Q220 60 160 70Q140 100 150 130" fill="#e8d8f8" stroke="#b48ad8" stroke-width="2"/>'})+[[100,80],[300,80],[200,40]].map(p=>spark(p[0],p[1],10,'#b48ad8')).join('')+bd(60,200,'女','#d64f80')+bd(340,200,'夭','#7a4fc0')),
闇:()=>svg(sky('#111','#222')+gr(256,'#222')+tg(200,200,1,0,'<circle cx="-10" r="5" fill="#fff"/><circle cx="10" r="5" fill="#fff"/>')+bx(60,80,120,176,'none','#555',4)+txt(200,100,'깜깜…',16,'#777')+bd(340,80,'門','#777')+bd(340,200,'音','#777')),
崇:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,360,220,'#7a9a8a')+mt(200,50,70,30,'#fff')+F(200,262,.4,'wow','up',{rot:-20})+[[100,80],[300,80]].map(p=>spark(p[0],p[1],12,'#ffd34d')).join('')+bd(60,180,'山','#3e8a3a')+bd(340,180,'宗','#a03a2a')),
漆:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,220,1.4,0,'<path d="M-50 -40H50Q50 20 0 24Q-50 20 -50 -40Z" fill="#2a1a1a" stroke="#000" stroke-width="2"/><path d="M-50 -40H50" stroke="#c9302c" stroke-width="6"/><path d="M-30 -20Q-20 0 0 -6" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>')+brush(240,170,.7,-30)+F(320,262,.44,'joy','reachL')+bd(60,80,'氵','#2f78b8')+bd(340,80,'桼','#8a5a2c')),
岬:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(200,'#5aa8e0')+pa('M0 300V140L120 120L260 190L280 300Z','#9ad07a','#3e8a3a')+lamp(240,176,.6)+F(130,124,.3,'joy','up')+bd(340,60,'山','#3e8a3a')+bd(340,140,'甲','#8a5a2c')),
癖:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'base','down',{over:'<path d="M80 40Q100 20 120 40Q110 10 100 30" stroke="#333" stroke-width="4" fill="none"/>',arms:[[80,60,-60],[140,150,0]]})+txt(310,100,'또 그 버릇',14,'#7a4fc0')+bd(60,80,'疒','#999')+bd(60,200,'辟','#7a4fc0')),
愉:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'joy','wide')+[[110,90],[290,90]].map(p=>note(p[0],p[1],24,'#e0604a','♪')).join('')+heart(200,50,.6)+bd(60,200,'忄','#e0604a')+bd(340,200,'俞','#3e8a3a')),
捉:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(160,262,.6,'joy','reachR')+bug(260,160,1.2)+net(230,130,60,60)+bd(60,80,'扌','#2c8a45')+bd(340,80,'足','#2c8a45')),
礁:()=>svg(sky('#5aa8e0','#7cc8ff')+water(100,'#3a88c0')+[[100,250],[200,230],[300,260]].map(p=>tg(p[0],p[1],1,0,'<path d="M-40 30L-30 -20L-10 0L0 -40L20 -10L30 -30L40 30Z" fill="#ff8a7a" stroke="#c05040" stroke-width="3"/>')).join('')+fish(250,170,.6,'#ffd34d')+F(150,170,.3,'joy','up')+bd(60,60,'石','#777')+bd(340,60,'焦','#e0604a')),
屯:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+[110,200,290].map(x=>tent(x,256,.9)).join('')+flag(200,120,.6,'#e5383b')+F(350,262,.28,'base','up',{over:HELM})+bd(60,80,'屮','#3e8a3a')+bd(340,80,'一','#555'))
});
/* N1 Part 71 (姻賭擬塀唇睦閑幽曹詠) — 2026-12-13 */
Object.assign(S,{
姻:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(140,262,.5,'joy','reachR')+F(260,262,.5,'joy','reachL',{col:CP,bow:true})+tg(200,120,1,0,'<circle cx="-12" r="14" fill="none" stroke="#ffd34d" stroke-width="5"/><circle cx="12" r="14" fill="none" stroke="#ffd34d" stroke-width="5"/>')+heart(200,70,.6)+bd(60,80,'女','#d64f80')+bd(340,80,'因','#2f78b8')),
賭:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(120,262,.44,'wow','reachR')+F(280,262,.44,'joy','reachL',{col:CB})+coin(200,120,24)+pa('M200 150Q200 200 200 220','none','#bbb',2)+txt(200,90,'앞? 뒤?',14,'#7a4fc0')+bd(60,80,'貝','#b8862a')+bd(340,80,'者','#2c8a45')),
擬:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(130,262,.5,'joy','waveR',{col:CB})+F(270,262,.5,'joy','waveL',{flip:true})+txt(200,100,'따라 하기',14,'#2f78b8')+bd(60,80,'扌','#2c8a45')+bd(340,80,'疑','#7a4fc0')),
塀:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+wall(30,160,340,96)+tree(320,160,.6)+F(150,160,.3,'wow','up')+bd(60,60,'土','#a8723e')+bd(200,60,'屏','#2f78b8')),
唇:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.76,'joy','down',{col:CP,over:'<path d="M78 120Q100 108 122 120Q100 140 78 120Z" fill="#e5383b"/>'})+heart(310,100,.6)+bd(60,80,'辰','#2f78b8')+bd(340,200,'口','#d9302c')),
睦:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+[100,180,260].map((x,i)=>F(x,262,.36,'joy','waveR',{col:[CB,undefined,CP][i]})).join('')+[[140,100],[220,100]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,60,'目','#2f78b8')+bd(340,60,'坴','#a8723e')),
閑:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bx(80,90,140,166,'none','#8a5a2c',4)+tree(150,256,.8)+F(300,262,.5,'zz','down')+cup(240,250,.5)+bd(340,80,'門','#8a5a2c')+bd(340,180,'木','#8a5a2c')),
幽:()=>svg(sky('#c8d8d0','#e8f0ec')+mt(200,256,380,200,'#7a9a8a')+[0,1].map(i=>el(200,140+i*40,180,14,'#fff')).join('')+pine(120,256,1)+F(280,262,.36,'zz','down')+bd(340,60,'山','#3e8a3a')+bd(60,60,'幺','#7a4fc0')),
曹:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,180,240,14,'#c98b4f','#8a5a2c',3)+[120,200,280].map((x,i)=>F(x,180,.3,'base','down',{col:[undefined,CB,CO][i],over:GLS})).join('')+sun(330,60,22)+bd(60,60,'曲','#2f78b8')+bd(200,60,'日','#e0604a')),
詠:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(160,262,.6,'joy','up',{col:CO})+paper(250,100,100,80)+tg(270,180,1,0,'<path d="M0 0L-6 -14" stroke="#ff8fb0" stroke-width="2"/>')+[[90,80],[150,50]].map(p=>note(p[0],p[1],22,'#d64f80','♪')).join('')+bd(60,200,'言','#2f78b8')+bd(340,220,'永','#2f78b8'))
});
/* N1 Part 72 (卑侮鋳抹尉隷禍酪茎汎) — 2026-12-13 */
Object.assign(S,{
卑:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bx(220,170,100,86,'#ffd34d','#b8862a',3)+F(270,170,.34,'joy','up',{over:CROWN})+F(130,262,.44,'sad','down',{rot:20})+bd(60,80,'田','#8a5a2c')+bd(340,80,'十','#555')),
侮:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+F(130,262,.56,'joy','down',{col:CV,over:'<path d="M60 40L140 60" stroke="#333" stroke-width="0"/>'})+F(280,262,.4,'sad','down')+txt(150,80,'흥!',18,'#7a4fc0')+bd(60,200,'亻','#2c8a45')+bd(340,80,'毎','#d64f80')),
鋳:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+tg(160,150,1,30,'<path d="M-30 -20H30L20 20H-20Z" fill="#777"/>')+pa('M170 170Q180 200 180 210','none','#ff8a3a',8)+bx(130,210,100,46,'#555','#333',3)+bell(180,232)+F(310,262,.5,'base','reachL',{over:BAND})+bd(60,80,'金','#b8862a')+bd(340,80,'寿','#2a4a7a')),
抹:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+bx(80,90,180,120,'#3a5a4a','#8a5a2c',4)+txt(140,150,'あい',20,'#fff')+tg(210,150,1,0,'<rect x="-24" y="-12" width="48" height="24" rx="4" fill="#ffd34d"/>')+F(320,262,.5,'base','reachL')+bd(60,240,'扌','#2c8a45')+bd(340,80,'末','#8a5a2c')),
尉:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+F(200,262,.7,'base','down',{over:HELM+'<path d="M60 140H90M60 150H90" stroke="#ffd34d" stroke-width="4"/>'})+flag(320,170,.7,'#2f78b8')+bd(60,80,'尸','#555')+bd(60,200,'寸','#2c8a45')),
隷:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+paper(80,80,140,150)+tg(150,155,1,0,'<text text-anchor="middle" y="20" font-size="60" fill="#333" font-family="serif">隷</text>')+brush(250,150,.8,-30)+F(320,262,.44,'base','reachL')+bd(340,80,'隶','#2f78b8')),
禍:()=>svg(sky('#5a6a8a','#8a9ab8')+cloud(200,70,1,'#888')+bolt(200,140,.8)+gr(256)+tg(120,240,1,0,'<path d="M-30 0L-20 -24L0 -10L14 -30L30 0Z" fill="#a8723e"/>')+F(280,262,.5,'wow','wide')+bd(60,60,'礻','#a03a2a')+bd(340,60,'咼','#d9302c')),
酪:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+beast(120,240,.8,'cow')+bottle(220,256,1,'#fff')+tg(270,240,1,0,'<path d="M-30 0L30 0L0 -30Z" fill="#ffd34d" stroke="#b8862a" stroke-width="2"/><circle cx="4" cy="-10" r="4" fill="#e8b830"/>')+F(340,262,.3,'joy','up')+bd(60,60,'酉','#a03a2a')+bd(340,60,'各','#2c8a45')),
茎:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+ln('M170 256V80','#3e8a3a',8)+[[170,140,-1],[170,190,1]].map(p=>el(p[0]+p[2]*26,p[1],24,10,'#7ac06a')).join('')+ci(170,70,20,'#ff8fb0')+arrow(250,170,190,170,'#e5383b')+F(310,262,.5,'wow','reachL')+bd(60,80,'艹','#3e8a3a')+bd(340,80,'圣','#2f78b8')),
汎:()=>svg(sky('#bfe4ff','#e8f6ff',170)+water(180,'#7cc8ff')+[0,1,2].map(i=>el(200,220,60+i*60,10+i*10,'none','#fff')).join('')+F(200,226,.3,'joy','wide')+bd(60,80,'氵','#2f78b8')+bd(340,80,'凡','#8a5a2c'))
});
/* N1 Part 73 (頃帥逝謎匿爪鍵襟蛍寡) — 2026-12-13 */
Object.assign(S,{
頃:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+clock(150,150,50)+txt(150,240,'~쯤',18,'#2f78b8')+F(300,262,.5,'base','down',{rot:-15})+bd(60,80,'匕','#777')+bd(340,80,'頁','#7a4fc0')),
帥:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+F(150,262,.66,'base','reachR',{over:HELM+'<path d="M40 130L0 220H60Z" fill="#c9302c"/>'})+[240,290,340].map(x=>F(x,262,.26,'base','up',{col:CB})).join('')+flag(150,40,.6,'#e5383b')+bd(340,60,'巾','#c9302c')),
逝:()=>svg(sky('#ffb880','#ffe8c8')+ci(200,230,46,'#ffd34d')+gr(230,'#d8a870')+[[120,120],[160,160],[260,110],[300,150]].map(p=>maple(p[0],p[1],.5)).join('')+F(330,236,.3,'sad','down')+bd(60,80,'辶','#555')+bd(340,80,'折','#3e8a3a')),
謎:()=>svg(sky('#f3eaff','#fbf8ff')+gr(256)+F(200,262,.66,'wow','down',{col:CV})+[[100,80],[200,50],[300,80]].map(p=>txt(p[0],p[1],'?',30,'#7a4fc0',700)).join('')+bd(60,200,'言','#2f78b8')+bd(340,200,'迷','#7a4fc0')),
匿:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bx(100,170,120,86,'#e8b878','#a8723e',3)+tg(160,160,1,0,'<circle cx="-8" r="4" fill="#222"/><circle cx="8" r="4" fill="#222"/>')+F(300,262,.5,'wow','reachL')+txt(160,130,'?',20,'#555',700)+bd(60,80,'匸','#555')+bd(340,80,'若','#3e8a3a')),
爪:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+cat(140,250,1.2,'#ffb36b')+tg(200,200,1,0,'<path d="M0 0l10 -14M8 4l14 -10M14 10l16 -6" stroke="#fff" stroke-width="4"/>')+F(320,262,.44,'wow','reachL')+bd(340,80,'爪','#8a5a2c')),
鍵:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+door(150,256,1.3)+key(240,160,1.2,-20)+F(320,262,.44,'joy','reachL')+bd(60,80,'金','#b8862a')+bd(340,80,'建','#2f78b8')),
襟:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+SH(160,180,1.4,'#fff')+pa('M130 130L160 160L190 130','none','#2f78b8',6)+F(310,262,.5,'base','reachL',{over:GLS})+bd(60,80,'衤','#2f78b8')+bd(340,80,'禁','#e5383b')),
蛍:()=>svg(sky('#1e2a3a','#3a4a5a')+gr(256,'#2a3a4a')+[[100,120],[150,180],[220,100],[280,160],[320,110],[180,140]].map(p=>ci(p[0],p[1],10,'#e8ff80')+ci(p[0],p[1],4,'#fff')).join('')+F(200,262,.44,'wow','up')+bd(60,60,'⺍','#e8ff80')+bd(340,60,'虫','#7ac06a')),
寡:()=>svg(sky('#eef3f8','#fbfdff')+pa('M70 120L200 60L330 120Z','#a8723e')+bx(90,120,220,136,'#fff8e8','#8a5a2c',3)+F(200,256,.4,'zz','down')+txt(200,160,'혼자',14,'#777')+bd(40,60,'宀','#8a5a2c')+bd(360,60,'分','#e0604a'))
});
/* N1 Part 74 (痢庸坑藍賊搾臼畔唄孔) — 2026-12-13 */
Object.assign(S,{
痢:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+door(300,256,1.2)+tg(300,150,1,0,'<rect x="-26" y="-16" width="52" height="32" rx="6" fill="#2f78b8"/><text y="8" text-anchor="middle" font-size="18" fill="#fff" font-weight="700">WC</text>')+F(160,262,.6,'sad','down',{arms:[[80,150,30],[120,150,-30]]})+txt(160,70,'꾸르륵',16,'#777')+bd(60,80,'疒','#999')+bd(60,200,'利','#e0604a')),
庸:()=>svg(sky('#eef3f8','#fbfdff')+gr(256)+[100,170,240,310].map(x=>F(x,262,.28,'base','down')).join('')+txt(200,100,'보통이 최고',14,'#555')+bd(60,60,'广','#8a5a2c')+bd(340,60,'用','#2f78b8')),
坑:()=>svg(sky('#e3f4ff','#fbfdff')+mt(200,256,380,180,'#8a7a6a')+pa('M160 256V170H240V256Z','#2a1a0a')+[180,220].map(x=>ln('M'+x+' 170V256','#8a5a2c',5)).join('')+ln('M160 170H240','#8a5a2c',8)+F(300,262,.36,'base','reachL',{over:HELM})+bd(60,80,'土','#a8723e')+bd(340,80,'亢','#2f78b8')),
藍:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tub(150,256,1.4,'#2a4a9a')+tg(150,190,1,0,'<path d="M-30 0Q0 -10 30 0V30H-30Z" fill="#3a5ab0"/>')+[60,100].map(x=>sprout(x,256,.8)).join('')+F(310,262,.5,'joy','reachL',{col:CB})+bd(60,80,'艹','#3e8a3a')+bd(340,80,'監','#2f78b8')),
賊:()=>svg(sky('#e6e6ee','#f6f6fa')+gr(256)+bird(220,110,1.2,'#333')+coin(250,130,12)+F(140,262,.56,'wow','reachR')+txt(140,80,'도둑이야!',14,'#e5383b')+bd(60,200,'貝','#b8862a')+bd(340,200,'戎','#777')),
搾:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(180,262,.6,'base','down',{arms:[[80,120,0],[120,120,0]]})+ci(180,130,22,'#ffd34d','#b8862a',3)+[0,1,2].map(i=>drop(170+i*10,180+i*14,.4)).join('')+cup(180,250,.6)+bd(60,80,'扌','#2c8a45')+bd(340,80,'窄','#2f78b8')),
臼:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(160,256,1.4,0,'<path d="M-50 -50H50L40 0H-40Z" fill="#a8723e" stroke="#6a4a2a" stroke-width="3"/><ellipse cy="-50" rx="50" ry="10" fill="#8a5a2c"/><ellipse cy="-52" rx="30" ry="8" fill="#fff"/>')+tg(220,150,1,-30,'<rect x="-4" y="0" width="8" height="80" fill="#8a5a2c"/><rect x="-24" y="-20" width="48" height="24" rx="6" fill="#c98b4f"/>')+F(320,262,.44,'joy','reachL')+bd(340,80,'臼','#8a5a2c')),
畔:()=>svg(sky('#e3f4ff','#fbfdff')+field(40,200,160,56)+pa('M200 256V180H400V256Z','#7cc8ff')+F(200,196,.36,'joy','up')+bd(60,80,'田','#8a5a2c')+bd(340,80,'半','#2f78b8')),
唄:()=>svg(sky('#bfe4ff','#e8f6ff',170)+pa('M0 300V200Q200 180 400 200V300Z','#f0d890')+shell(120,230,1)+F(240,206,.56,'joy','up')+[[180,90],[300,80]].map(p=>note(p[0],p[1],22,'#2f78b8','♪')).join('')+bd(60,80,'口','#d9302c')+bd(340,200,'貝','#b8862a')),
孔:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+wall(60,110,200,146)+ci(160,170,24,'#2a1a0a')+tg(160,170,1,0,'<circle cx="-6" r="3" fill="#fff"/><circle cx="6" r="3" fill="#fff"/>')+F(320,262,.44,'wow','reachL')+bd(60,60,'子','#2c8a45')+bd(340,60,'乚','#555'))
});
/* N1 Part 75 (呂拷嬢渓翁廉牙謹瞳湧) — 2026-12-13 */
Object.assign(S,{
呂:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tub(180,256,1.5,'#e8b878')+[150,200].map(x=>pa('M'+x+' 160q10 -20 0 -40','none','#ccc')).join('')+F(180,190,.3,'zz','down')+bd(340,80,'口','#d9302c')+bd(340,180,'口','#d9302c')),
拷:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(160,262,.6,'joy','wide',{rot:10})+tg(270,160,1,30,'<path d="M0 40Q-10 0 0 -40Q14 0 0 40" fill="#fff" stroke="#999" stroke-width="2"/>')+txt(160,70,'간지러워!',14,'#e0604a')+bd(60,200,'扌','#2c8a45')+bd(340,80,'考','#2f78b8')),
嬢:()=>svg(sky('#fff0f5','#fffafc')+gr(256)+F(200,262,.66,'joy','down',{col:CP,bow:true,over:'<path d="M60 160L140 160L160 220H40Z" fill="#ff8fb0" opacity=".7"/>'})+[[100,100],[300,100]].map(p=>heart(p[0],p[1],.6)).join('')+bd(60,200,'女','#d64f80')+bd(340,200,'襄','#2c8a45')),
渓:()=>svg(sky('#e3f4ff','#fbfdff')+mt(80,256,200,200,'#7a9a8a')+mt(320,256,200,200,'#7a9a8a')+pa('M180 300Q200 200 200 120Q210 200 230 300Z','#7cc8ff')+[[190,250],[210,220]].map(p=>stone(p[0],p[1],.3)).join('')+F(330,262,.3,'joy','up')+bd(60,60,'氵','#2f78b8')+bd(340,60,'奚','#2f78b8')),
翁:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'joy','down',{col:CO,over:'<path d="M80 130Q100 200 120 130" fill="#fff"/>'})+cane(280,256)+bd(60,80,'公','#2f78b8')+bd(340,80,'羽','#999')),
廉:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+bx(80,180,160,76,'#c98b4f','#8a5a2c',3)+[120,170,210].map(x=>lemon(x,176,.5)).join('')+sign(160,130,'싸요','#e5383b')+F(320,262,.44,'joy','reachL')+bd(60,60,'广','#8a5a2c')+bd(340,60,'兼','#b8862a')),
牙:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(160,170,1.4,0,'<path d="M-40 -30Q0 -50 40 -30V0H-40Z" fill="#e5383b"/><path d="M-30 -30L-24 -10L-18 -30M18 -30L24 -10L30 -30" fill="#fff"/><path d="M-40 0Q0 30 40 0" fill="#e5383b"/>')+F(310,262,.5,'wow','reachL')+bd(340,80,'牙','#999')),
謹:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(200,262,.66,'base','down',{rot:30})+letter(310,200,.8)+txt(200,60,'삼가…',14,'#555')+bd(60,80,'言','#2f78b8')+bd(60,200,'堇','#a8723e')),
瞳:()=>svg(sky('#e3f4ff','#fbfdff')+gr(256)+tg(170,150,2.2,0,'<ellipse rx="40" ry="26" fill="#fff" stroke="#555" stroke-width="3"/><circle r="18" fill="#7a4f28"/><circle r="9" fill="#111"/><circle cx="6" cy="-6" r="4" fill="#fff"/>')+F(330,262,.36,'joy','up',{col:CY})+bd(60,80,'目','#2f78b8')+bd(340,80,'童','#2c8a45')),
湧:()=>svg(sky('#eef7ee','#fbfdfb')+gr(256)+stone(180,256,1.2)+pa('M180 230Q170 140 180 90Q190 140 180 230Z','#bfe4ff','#7cc8ff')+[[150,130],[210,120],[160,100],[200,90]].map(p=>drop(p[0],p[1],.4)).join('')+F(320,262,.44,'wow','up')+bd(60,80,'氵','#2f78b8')+bd(340,80,'勇','#e0604a'))
});
/* N1 Part 76 (窯褒醜升殉煩枕劾堕丼) — 2026-12-13 */
Object.assign(S,{
窯:()=>svg(sky('#fff0e0','#fffaf2')+gr(256)+pa('M80 256Q80 120 200 120Q320 120 320 256Z','#a8723e','#6a4a2a')+pa('M170 256V210Q200 190 230 210V256Z','#2a1a0a')+flame(200,250,.4)+jar(110,256,.5)+F(340,262,.3,'joy','up')+bd(60,80,'穴','#555')+bd(340,80,'羔','#999')),
褒:()=>svg(sky('#fff6dd','#fffaf2')+gr(256)+F(140,262,.56,'joy','reachR',{col:CO,over:GLS})+F(280,262,.5,'joy','up',{over:'<circle cx="100" cy="150" r="12" fill="#ffd34d" stroke="#b8862a" stroke-width="3"/>'})+[[230,80],[320,80]].map(p=>star(p[0],p[1],12,'#ffd34d')).join('')+bubble(140,100,'잘했어!',14)+bd(60,200,'衣','#2f78b8')+bd(340,200,'保','#2c8a45')),
醜:()=>svg(sky('#e8e0d0','#f4f0e8')+gr(256)+F(200,262,.66,'sad','down',{over:'<circle cx="80" cy="120" r="10" fill="#8a5a2c" opacity=".7"/><circle cx="120" cy="100" r="8" fill="#8a5a2c" opacity=".7"/><path d="M60 50L80 70L70 40" stroke="#333" stroke-width="3" fill="none"/>'})+el(320,250,40,8,'#8a5a2c')+bd(60,80,'酉','#a03a2a')+bd(340,80,'鬼','#555')),
升:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+tg(170,240,1.4,0,'<path d="M-40 -60H40L30 0H-30Z" fill="#e8c49a" stroke="#a8723e" stroke-width="3"/><path d="M-40 -60L-30 -52H30L40 -60" fill="#c98b4f"/>')+pa('M140 156Q170 140 200 156','none','#fff',6)+F(310,262,.5,'joy','reachL')+bd(340,80,'升','#8a5a2c')),
殉:()=>svg(sky('#2a1e3a','#4a3a5a')+gr(256,'#4a3a5a')+F(200,262,.6,'base','up',{arms:[[150,100,-30],[50,150,0]]})+tg(270,130,1,0,'<rect x="-6" y="0" width="12" height="60" fill="#8a5a2c"/>')+flame(270,130,.4)+[[100,80],[320,70]].map(p=>star(p[0],p[1],6,'#ffd34d')).join('')+bd(60,200,'歹','#bfe4ff')+bd(340,200,'旬','#ffd34d')),
煩:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+F(200,262,.66,'sad','wide',{over:'<path d="M70 40l10 10M130 40l-10 10" stroke="#333" stroke-width="3"/>'})+[[110,80],[290,90],[200,40],[150,140]].map(p=>fly(p[0],p[1])).join('')+bd(60,200,'火','#e0604a')+bd(340,200,'頁','#7a4fc0')),
枕:()=>svg(sky('#1e2a5a','#3a4a8a')+moon(320,60,24)+gr(256,'#2a3a6a')+bx(110,210,200,40,'#fff8e8','#ccc',10)+F(170,230,.36,'zz','down',{rot:80})+zz(260,140)+bd(60,80,'木','#bfe4ff')+bd(60,200,'冘','#bfe4ff')),
劾:()=>svg(sky('#ececf4','#fbfbff')+gr(256)+podium(200,256)+gavel(300,180,1)+F(200,186,.36,'base','reachR',{over:GLS})+F(80,262,.3,'wow','up',{col:CB})+bd(60,80,'亥','#d64f80')+bd(340,80,'力','#e0604a')),
堕:()=>svg(sky('#e3f4ff','#fbfdff')+gr(220)+el(200,240,80,20,'#2a1a0a')+F(200,240,.36,'wow','up',{rot:180})+[0,1].map(i=>pa('M'+(180+i*40)+' 140v40','none','#bbb')).join('')+bd(60,80,'隋','#2f78b8')+bd(340,80,'土','#a8723e')),
丼:()=>svg(sky('#fff6e6','#fffaf2')+gr(256)+bowl(170,240,1.6)+[[140,190,'#ffb36b'],[170,180,'#ffd34d'],[200,190,'#e07040']].map(p=>el(p[0],p[1],20,10,p[2],'#a85a1a',2)).join('')+F(320,262,.5,'joy','reachL')+bd(60,80,'井','#2f78b8')+bd(340,80,'丶','#555'))
});
}})();
