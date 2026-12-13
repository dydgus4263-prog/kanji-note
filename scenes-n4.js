/* 카에룽 연상 장면 N4. 도우미(fr·bd·svg 등)는 scenes.js의 window.KSCH */
(function(){const H=window.KSCH,S=window.KSC;if(!H||!S)return;with(H){
/* N4 공용 소품 */
const GLS='<g fill="none" stroke="#333" stroke-width="4"><circle cx="64" cy="82" r="22"/><circle cx="136" cy="82" r="22"/><path d="M86 80H114"/></g>';
const OHAT='<rect x="68" y="24" width="64" height="30" rx="6" fill="#333"/><rect x="48" y="48" width="104" height="9" rx="4" fill="#333"/>';
const CROWN='<path d="M74 52L80 24L92 40L100 18L108 40L120 24L126 52Z" fill="#ffc83d" stroke="#c98a00" stroke-width="3.5" stroke-linejoin="round"/>';
const SAW='<path d="M0 0H90L90 -26L0 -10Z" fill="#dfe6ee" stroke="#7a8796" stroke-width="3"/><path d="M0 0l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6" stroke="#7a8796" stroke-width="2" fill="none"/><rect x="-26" y="-14" width="28" height="18" rx="6" fill="#8a5a2c"/>';
/* N4 Part 2 (品味同員知京図夕夜代) — 2026-12-13 */
Object.assign(S,{
品:()=>svg(sky('#fff1e0','#fffaf2')+gr(240)+bx(30,172,220,68,'#e8c79a')+bx(95,60,70,56,'#ffb27a','#c96a2a')+bx(55,116,70,56,'#9fd2ff','#3d9be0')+bx(135,116,70,56,'#b8e68a','#5a9a3a')+
F(320,262,.46,'joy','waveL')+txt(320,120,'골라 골라~',18,'#c96a2a')+bd(130,88,'口','#c96a2a')+bd(90,144,'口','#3d9be0')+bd(170,144,'口','#5a9a3a')),
味:()=>svg(sky('#fff6dd','#fffaf2')+gr(250,'#e8d3ad')+tree(70,250,.7)+F(170,270,.7,'wow','reachR')+ci(250,214,20,'#9fd36a','#5a8a2a')+pa('M250 194q8 -14 20 -10q-8 12 -20 10Z','#5a9a3a')+
txt(300,100,'시큼! 아직 덜 익었네',16,'#5a8a2a')+bd(120,232,'口','#d9302c')+bd(290,214,'未','#5a8a2a')),
同:()=>svg(sky('#e3f4ff','#fbf8ff')+gr(250)+ln('M60 250V96H340V250','#a03a2a',12)+ln('M60 124H340','#e0604a',8)+
F(130,252,.36,'joy','down')+F(200,252,.36,'joy','down',{col:CB})+F(270,252,.36,'joy','down',{col:CP})+bubble(200,178,'다 같이: 안녕!',15)+
bd(200,124,'一','#e0604a')+bd(370,150,'冂','#a03a2a')+bd(350,232,'口','#d9302c')),
員:()=>svg(sky('#eaf6ff','#fbfdff')+gr(240)+bx(250,90,120,60,'#fff','#8a5a2c')+txt(310,128,'월급날',18,'#a03a2a')+
F(160,262,.6,'joy','reachR',{hat:true})+shell(246,214,1.1)+spark(270,186,8)+spark(226,190,6)+bd(100,200,'口','#d9302c')+bd(300,230,'貝','#c98a00')),
知:()=>svg(sky('#eef7ee','#fbfdfb')+gr(250,'#e8d3ad')+bx(26,60,150,96,'#2f5e4a','#6b4a36')+txt(101,118,'1+1=?',24,'#fff')+
F(310,262,.55,'joy','waveL')+arrow(268,212,182,118)+txt(320,110,'정답, 2!',18,'#d9302c')+bd(214,180,'矢','#8a5a2c')+bd(372,220,'口','#d9302c')),
京:()=>svg(sky('#cfeaff','#f4fbff')+gr(240)+pa('M100 92L200 46L300 92Z','#e0604a','#a03a2a')+ln('M200 46V28','#a03a2a',5)+bx(140,92,120,68,'#fff4e0')+
[150,193,236].map(x=>`<rect x="${x}" y="160" width="14" height="80" fill="#c98b4f" stroke="#8a5a2c" stroke-width="3"/>`).join('')+
F(330,262,.42,'joy','waveL',{hat:true})+txt(332,140,'서울이다!',16,'#a03a2a')+bd(300,64,'亠','#a03a2a')+bd(200,126,'口','#8a5a2c')+bd(110,200,'小','#8a5a2c')),
図:()=>svg(sky('#f3eaff','#fbf8ff')+gr(255)+ln('M150 180L128 262M260 180L282 262M205 180V256','#8a5a2c',6)+`<rect x="120" y="48" width="170" height="132" fill="#fff" stroke="#8a5a2c" stroke-width="9"/>`+
ln('M150 150L260 84M150 84L260 150','#2f78b8',5)+ci(185,74,6,'#e0604a')+ci(205,68,6,'#e0604a')+ci(225,74,6,'#e0604a')+
F(338,262,.46,'joy','reachL')+ln('M296 234L278 206','#8a5a2c',5)+ci(276,202,6,'#2f78b8')+bd(90,60,'囗','#8a5a2c')+bd(330,70,'ツ','#e0604a')+bd(90,140,'ㄨ','#2f78b8')),
夕:()=>svg(sky('#ff9a6a','#ffd7a8')+moon(214,80,30)+mt(110,244,280,130,'#7a6aa8','#5a4a88')+mt(310,244,240,92,'#9a86c0','#6a5a98')+gr(240,'#6a5a8a')+
F(320,272,.42,'base','down')+txt(310,186,'집에 가자~',16,'#fff')+bd(260,70,'夕','#e6a000')),
夜:()=>svg(sky('#1e2a5a','#3a4a8a')+spark(40,40,7)+spark(240,30,6)+spark(370,120,6)+moon(326,50,26)+gr(250,'#2a3a6a')+
pa('M40 142L160 82L280 142Z','#5a6aa8','#3a4a78')+bx(60,142,200,108,'#fff4d0','#8a5a2c',0)+bed(166,240,.9)+F(150,224,.32,'zz','down')+zz(186,174)+
bd(160,62,'亠','#3a4a78')+bd(96,186,'亻','#2c8a45')+bd(370,70,'夕','#e6a000')),
代:()=>svg(sky('#eef7ff','#fbfdff')+gr(250)+plank(50,206,200,18)+ln('M70 224V252M230 224V252','#8a5a2c',8)+ln('M130 206V128M130 150L108 136','#8a5a2c',10)+
bx(142,124,86,34,'#fff','#c9b48e')+txt(185,147,'자리 있음',14,'#6b4a36')+F(330,262,.46,'joy','waveL')+txt(322,140,'잠깐 대신 맡아줘',14,'#2c8a45')+
bd(90,130,'弋','#8a5a2c')+bd(372,200,'亻','#2c8a45'))
});
/* N4 Part 3 (仕作使住借体以元兄弟) — 2026-12-13 */
Object.assign(S,{
仕:()=>svg(sky('#f3eaff','#fbf8ff')+gr(250)+F(110,262,.56,'base','hold',{col:CV,over:GLS})+book(110,236,.5,'#7a4fc0')+
F(290,262,.52,'joy','hold',{over:'<rect x="40" y="134" width="120" height="10" rx="4" fill="#c98b4f"/><path d="M84 112H116L112 134H88Z" fill="#fff" stroke="#8a5a2c" stroke-width="3"/>'})+
txt(290,150,'차 드세요',16,'#2c8a45')+bd(52,170,'士','#7a4fc0')+bd(360,206,'亻','#2c8a45')),
作:()=>svg(sky('#fff6e6','#fffaf2')+gr(250)+bx(160,212,190,20,'#e8b878','#a8723e')+bx(180,232,26,20,'#a8723e','#7a4f28')+bx(310,232,26,20,'#a8723e','#7a4f28')+
tg(236,206,1,-14,SAW)+ci(250,240,3,'#e8b878')+ci(262,246,3,'#e8b878')+ci(244,248,2.5,'#e8b878')+F(130,262,.56,'base','reachR')+txt(300,100,'쓱싹쓱싹',20,'#a8723e')+
bd(60,170,'亻','#2c8a45')+bd(330,170,'乍','#7a8796')),
使:()=>svg(sky('#fff1e0','#fffaf2')+gr(250)+F(110,262,.56,'base','waveR',{col:CR,over:OHAT})+txt(120,128,'이것 좀 옮겨!',16,'#c0453a')+
F(290,262,.52,'sad','up',{over:'<rect x="38" y="-6" width="124" height="66" rx="6" fill="#e8c79a" stroke="#8a5a2c" stroke-width="5"/>'})+
bd(40,200,'吏','#c0453a')+bd(368,220,'亻','#2c8a45')),
住:()=>svg(sky('#e3f4ff','#fbfdff')+hill(236)+house(140,252,1.2)+F(300,262,.52,'joy','down')+txt(302,140,'우리 집 최고',16,'#2c8a45')+
bd(236,186,'主','#a03a2a')+bd(366,206,'亻','#2c8a45')),
借:()=>svg(sky('#fff6dd','#fffaf2')+gr(250)+F(110,262,.52,'joy','reachR',{col:CG,over:'<path d="M28 140L18 182" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M80 116Q100 140 120 116" stroke="#fff" stroke-width="8" fill="none"/>'})+
coinF(178,222,11)+coinF(192,210,11)+F(290,262,.52,'sad','reachL')+bubble(290,166,'조금만 빌려줘',14)+bd(60,170,'昔','#7a7a7a')+bd(368,210,'亻','#2c8a45')),
体:()=>svg(sky('#e8fbe8','#fbfdfb')+gr(240,'#c9a27a')+tree(110,240,.9)+ln('M110 240L80 276M110 240L110 284M110 240L140 276','#7a4f28',7)+
F(285,262,.6,'joy','up')+txt(285,108,'몸이 튼튼!',18,'#2c8a45')+bd(176,270,'本','#7a4f28')+bd(368,200,'亻','#2c8a45')),
以:()=>svg(sky('#eef7ff','#fbfdff')+gr(228,'#a8723e')+ln('M0 256H400M0 282H400','#8a5a2c',3)+sprout(60,240,.6)+sprout(104,240,.6)+
F(190,232,.5,'base','reachR')+ln('M232 210L268 250L306 240','#8a5a2c',8)+ci(318,250,5,'#6b4a36')+ci(332,262,4,'#6b4a36')+
txt(290,100,'이걸로 먹고 살지',16,'#6b4a36')+bd(300,206,'レ','#8a5a2c')+bd(350,282,'丶','#6b4a36')+bd(140,150,'人','#2c8a45')),
元:()=>svg(sky('#fff6dd','#fffaf2')+gr(260)+bx(140,200,120,60,'#ffd34d','#b8862a',4)+txt(200,248,'1',36,'#8a5a2c',900)+bx(40,224,100,36,'#e6e6e6','#999',4)+txt(90,252,'2',24,'#777',900)+bx(260,232,100,28,'#f2c49a','#a8723e',4)+txt(310,256,'3',22,'#8a5a2c',900)+
F(200,200,.5,'joy','up',{over:CROWN})+spark(150,110,9)+spark(254,100,8)+bd(276,124,'二','#e0a400')+bd(122,184,'儿','#2c8a45')),
兄:()=>svg(sky('#e3f4ff','#fbfdff')+gr(250)+F(140,264,.64,'wow','waveR')+bubble(150,166,'따라와!',16)+F(272,262,.3,'joy','down',{col:CB})+F(342,262,.28,'joy','down',{col:CP})+
bd(56,200,'口','#d9302c')+bd(214,254,'儿','#2c8a45')),
弟:()=>svg(sky('#eef7ee','#fbfdfb')+gr(250)+F(300,264,.56,'base','waveL')+F(140,262,.36,'joy','reachR',{over:'<path d="M84 50L76 28M116 50L124 28" stroke="#2c8a45" stroke-width="7" stroke-linecap="round"/>'})+
tg(180,224,1,0,'<path d="M0 -30Q26 0 0 30" stroke="#8a5a2c" stroke-width="5" fill="none"/><path d="M0 -30V30" stroke="#bbb" stroke-width="2"/>')+txt(160,150,'형아 같이 가!',15,'#2c8a45')+
bd(80,150,'丷','#2c8a45')+bd(214,254,'弓','#8a5a2c')+bd(44,236,'丿','#8a5a2c'))
});
}})();
