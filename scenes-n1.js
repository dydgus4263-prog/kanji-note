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
}})();
