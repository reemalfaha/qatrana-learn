/* تجارب علوم الأرض والعلوم الحياتية — الفصل الدراسي الثاني — الصف التاسع — المختبر الافتراضي
   تصميمُ المنصّة وتنفيذُها: نوال بني عطية */
(function(){
const {W,H,g}=VLab;const {rr,card,label}=g;
const T=window.THREE,V3=window.VLab3D||{},M=V3.MAT||{};const X=VLab.s2;const {lbl,relabel,tubeLine,screen,clamp,ltr,C,G1,GY}=X;
const E3="الوحدة 3: النظام الشمسي",E4="الوحدة 4: النفايات الصلبة",E5="الوحدة 5: الغلاف الجوي",B3="الوحدة 3: الأنسجة",B4="الوحدة 4: العلاقات البيئية";

/* ===== 1) النظام الشمسي: الأحجام والمدارات ===== */
const PL=[["عطارد",.38,.39,.24,47.9,"#a8a29a"],["الزهرة",.95,.72,.62,35.0,"#e8c78a"],["الأرض",1,1,1,29.8,"#3b7dd8"],["المريخ",.53,1.52,1.88,24.1,"#c8643a"],["المشتري",11.2,5.2,11.9,13.1,"#d8b48a"],["زحل",9.45,9.58,29.5,9.7,"#e6cf94"],["أورانوس",4.0,19.2,84,6.8,"#9fd8e0"],["نبتون",3.88,30.1,165,5.4,"#4a6fd8"]];
function planetTex(i){const col=PL[i][5];return V3.canvasTex(256,128,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);if(i>=4&&i<=5){for(let k=0;k<14;k++){x.fillStyle=`rgba(${120+Math.random()*80|0},${80+Math.random()*60|0},40,${.15+Math.random()*.25})`;x.fillRect(0,k*h/14+Math.random()*4,w,h/28+Math.random()*6)}if(i===4){x.fillStyle="rgba(180,70,40,.7)";x.beginPath();x.ellipse(w*.65,h*.62,16,9,0,0,7);x.fill()}}
 else if(i===2){x.fillStyle="#2f8f5b";for(let k=0;k<9;k++){x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,18+Math.random()*26,10+Math.random()*16,Math.random(),0,7);x.fill()}x.fillStyle="rgba(255,255,255,.55)";for(let k=0;k<12;k++){x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,20,5,Math.random(),0,7);x.fill()}}
 else{for(let k=0;k<160;k++){x.fillStyle=`rgba(0,0,0,${Math.random()*.15})`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,1+Math.random()*4,0,7);x.fill()}}})}
VLab.reg({sem:2,id:"e9-solar3d",three:1,icon:"🪐",grade:G1,subject:"علوم الأرض",unit:E3,src:"كتاب الأنشطة ص4",
 title:"كواكب النظام الشمسي: الأحجام والمدارات",question:"كيف تختلف الكواكب في حجومها؟ وما العلاقة بين بعد الكوكب عن الشمس وسرعته وزمن دورانه؟",view:{th:0,ph:1.05,r:7.5,min:3,max:11},target:[0,.4,0],dyn:1,aspect:.7,
 vars:[{k:"md",label:"العرض",type:"seg",val:"s",c:"#7A1F2E",opts:[["s","مقارنة الأحجام بالأرض"],["o","المدارات والسرعة"]]},
  {k:"p",label:"الكوكب (أو انقريه)",type:"seg",val:2,c:"#2b7bd6",opts:PL.map((p,i)=>[i,p[0]])},
  {k:"sp",label:"سرعة الزمن",unit:"×",min:0,max:10,step:1,val:4,c:"#B8902A",ticks:[0,5,10],hide:s=>s.md!=="o"}],
 read(s){const P=PL[s.p];return[{label:"الكوكب",val:P[0]},{label:"القطر مقارنة بالأرض",val:P[1]+" مرّة"},{label:"البعد عن الشمس",val:P[2],unit:"AU"},{label:"زمن الدوران حول الشمس",val:P[3]<1?(P[3]*365).toFixed(0)+" يومًا":P[3]+" سنة أرضية"},{label:"السرعة المدارية",val:P[4],unit:"km/s"},{label:"النوع",val:s.p<4?"كوكب أرضي صخري":"كوكب عملاق غازي"}]},
 tap(k){VLab.cur.set("p",+k)},
 build(c,S){const{scene}=c;const Wd={};scene.background=C("#05060d");scene.fog=null;scene.traverse(o=>{if(o.isMesh||o.isSprite)o.visible=false});
  const stars=new T.BufferGeometry();const N=1500,P=new Float32Array(N*3);for(let i=0;i<N;i++){const r=14+Math.random()*6,a=Math.random()*6.28,b=Math.acos(2*Math.random()-1);P[i*3]=r*Math.sin(b)*Math.cos(a);P[i*3+1]=r*Math.cos(b);P[i*3+2]=r*Math.sin(b)*Math.sin(a)}stars.setAttribute("position",new T.BufferAttribute(P,3));scene.add(new T.Points(stars,new T.PointsMaterial({color:"#ffffff",size:.04})));
  Wd.sun=new T.Mesh(new T.SphereGeometry(.45,48,32),new T.MeshBasicMaterial({color:"#ffcf4a"}));scene.add(Wd.sun);Wd.glow=new T.Mesh(new T.SphereGeometry(.7,32,24),M.glow("#ff9a1a",.35));scene.add(Wd.glow);Wd.sl=new T.PointLight("#fff2d0",3,40,0);scene.add(Wd.sl);
  Wd.pl=PL.map((p,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,40,28),new T.MeshStandardMaterial({map:planetTex(i),roughness:.9}));m.userData.tap=String(i);scene.add(m);c.taps.push(m);
   if(i===5){const ring=new T.Mesh(new T.RingGeometry(1.25,1.7,64),new T.MeshBasicMaterial({color:"#e6cf94",side:T.DoubleSide,transparent:true,opacity:.6}));ring.rotation.x=Math.PI/2.3;m.add(ring)}
   const orb=new T.Mesh(new T.RingGeometry(1,1.004,128),new T.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.18,side:T.DoubleSide}));orb.rotation.x=-Math.PI/2;scene.add(orb);
   const l=lbl(scene,p[0],0,0,0,28,.55);return{m,orb,l,a:Math.random()*6.28}});
  Wd.sel=new T.Mesh(new T.TorusGeometry(1,.015,8,64),M.glow("#3fd0ff",.9));scene.add(Wd.sel);return Wd},
 update(c,Wd,s,t,dt,S){const so=S.md==="o";Wd.sun.visible=Wd.glow.visible=so;Wd.glow.scale.setScalar(1+Math.sin(t*2)*.03);
  Wd.pl.forEach((E,i)=>{const P=PL[i];let x,z,y=.4,r;if(so){const R=.75+Math.log(1+P[2]*1.4)*.75;E.a+=dt*S.sp*.35/Math.pow(P[2],1.5)*.6;x=Math.cos(E.a)*R;z=Math.sin(E.a)*R;r=.06+Math.sqrt(P[1])*.06;E.orb.visible=true;E.orb.scale.setScalar(R);E.orb.position.y=y}
   else{E.orb.visible=false;const L=Wd.lay||(Wd.lay=(()=>{const ex=PL.map((p,j)=>p[1]*.12*(j===5?1.7:1));let tot=ex.reduce((a,b)=>a+2*b+.12,0);const k=Math.min(1,6.6/tot);let cx=-tot*k/2;return ex.map(e=>{const xx=cx+e*k;cx+=(2*e+.12)*k;return[xx,k]})})());r=P[1]*.12*L[i][1];x=L[i][0];z=0;y=r}
   E.m.scale.setScalar(r);E.m.position.set(x,y,z);E.m.rotation.y+=dt*(i===4?2:.6);E.l.position.set(x,y+r+.2,z);E.l.visible=so||true});
  const E=Wd.pl[S.p];Wd.sel.position.copy(E.m.position);Wd.sel.scale.setScalar(E.m.scale.x*1.35);Wd.sel.quaternion.copy(c.cam.quaternion);Wd.sl.intensity=so?3:0;
  if(!so){c.scene.background.set("#0a0b16")}},
 challenges:[{t:"حدّدي أكبر كواكب المجموعة",test:s=>s.p===4},{t:"شغّلي المدارات وقارني سرعة عطارد ونبتون",test:(s,h)=>s.md==="o"&&h.p.has(0)&&h.p.has(7)},{t:"افحصي الكواكب الثمانية",test:(s,h)=>h.p.size>=8},{t:"سجّلي 5 قراءات",test:(s,h,r)=>r.length>=5}],
 notebook:{goal:"أقارن حجوم الكواكب بحجم الأرض، وأستنتج العلاقة بين بعد الكوكب عن الشمس وسرعته المدارية وزمن دورانه.",mats:"معجون أطفال بألوان مختلفة، مسطرة، بطاقات، جدول بيانات الكواكب.",
  steps:["في «مقارنة الأحجام» انقري كل كوكب وسجّلي قطره مقارنة بالأرض.","في «المدارات» شغّلي الزمن وراقبي سرعة الكواكب.","سجّلي البعد والسرعة المدارية وزمن الدوران لكل كوكب ومثّليها بيانيًّا."],
  questions:[{q:"ما أكبر الكواكب وأصغرها؟",a:"أكبرها المشتري (قطره نحو 11 ضعف قطر الأرض)، وأصغرها عطارد."},{q:"ما العلاقة بين بعد الكوكب عن الشمس وسرعته المدارية؟",a:"عكسية: كلّما زاد البعد قلّت السرعة المدارية."},{q:"ما العلاقة بين البعد وزمن الدوران؟",a:"طردية: كلّما زاد البعد طال زمن الدوران حول الشمس."},{q:"صنّفي الكواكب إلى أرضية وعملاقة.",a:"الأرضية: عطارد والزهرة والأرض والمريخ. العملاقة: المشتري وزحل وأورانوس ونبتون."}],
  concl:"تختلف الكواكب في حجومها، وكلّما بعد الكوكب عن الشمس قلّت سرعته المدارية وطال زمن دورانه حولها."}});

/* ===== 2) العلاقة بين نصف القطر وسرعة الدوران ===== */
VLab.reg({sem:2,id:"e9-spin3d",three:1,icon:"🪀",grade:G1,subject:"علوم الأرض",unit:E3,src:"كتاب الأنشطة ص8",
 title:"العلاقة بين نصف القطر وسرعة الدوران",question:"ماذا يحدث لسرعة دوران الكرة عندما نقصّر نصف قطر مدارها؟",view:{th:0,ph:1.1,r:3.6,min:2,max:6},target:[0,1.1,0],
 vars:[{k:"r",label:"طول الخيط (نصف القطر)",unit:"cm",min:10,max:50,step:5,val:50,c:"#2b7bd6",ticks:[10,30,50]}],
 read(s){const v=1.2*50/s.r;return[{label:"نصف القطر",val:s.r,unit:"cm"},{label:"السرعة الخطّية للكرة",val:v.toFixed(2),unit:"m/s"},{label:"زمن الدورة الواحدة",val:(2*Math.PI*s.r/100/v).toFixed(2),unit:"s"},{label:"الاستنتاج",val:s.r<30?"نصف قطر أصغر ← سرعة أكبر":"نصف قطر أكبر ← سرعة أقل"}]},
 build(c,S){const{scene}=c;const Wd={};Wd.pen=new T.Mesh(new T.CylinderGeometry(.03,.03,.5,16),M.std("#2b7bd6",{roughness:.3}));Wd.pen.position.set(0,1.1,0);scene.add(Wd.pen);
  Wd.hand=new T.Mesh(new T.SphereGeometry(.1,20,16),M.std("#f0c9a0",{roughness:.7}));Wd.hand.scale.set(1,1.4,1);Wd.hand.position.set(0,.88,0);scene.add(Wd.hand);
  Wd.ball=new T.Mesh(new T.SphereGeometry(.09,32,24),M.metal("#d8783a",{roughness:.25}));scene.add(Wd.ball);Wd.str=null;Wd.a=0;
  Wd.trail=[];for(let i=0;i<24;i++){const m=new T.Mesh(new T.SphereGeometry(.03,8,6),M.glow("#ffd34d",.5));scene.add(m);Wd.trail.push(m)}Wd.hi=[];return Wd},
 update(c,Wd,s,t,dt,S){const R=s.r/100*2.2,v=1.2*50/s.r;Wd.a+=dt*v/(s.r/100)*.5;const p=new T.Vector3(Math.cos(Wd.a)*R,1.35,Math.sin(Wd.a)*R);Wd.ball.position.copy(p);
  if(Wd.str){c.scene.remove(Wd.str);Wd.str.geometry.dispose()}Wd.str=tubeLine([[0,1.36,0],p],.006,M.std("#f3f3ee"),2);c.scene.add(Wd.str);Wd.hi.unshift(p.clone());Wd.hi.length=Math.min(Wd.hi.length,24);Wd.trail.forEach((m,i)=>{const q=Wd.hi[i];m.visible=!!q;if(q){m.position.copy(q);m.material.opacity=.5*(1-i/24)}})},
 challenges:[{t:"قصّري الخيط إلى 20 cm",test:s=>s.r<=20},{t:"جرّبي 4 أطوال مختلفة",test:(s,h)=>h.r.size>=4},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أتعرّف العلاقة بين نصف قطر المدار وسرعة الدوران.",mats:"كرة صغيرة مربوطة بخيط طوله 50 cm، أنبوبة قلم حبر جاف.",
  steps:["دوّري الكرة والخيط بطوله الكامل، وراقبي سرعتها.","قصّري الخيط تدريجيًّا (اسحبيه من أسفل الأنبوبة) وراقبي.","سجّلي السرعة وزمن الدورة لكل طول."],
  questions:[{q:"ماذا حدث لسرعة الكرة عند تقصير الخيط؟",a:"ازدادت سرعتها وقصر زمن دورتها."},{q:"كيف ترتبط النتيجة بحركة الكواكب؟",a:"الكواكب القريبة من الشمس (نصف قطر مداري صغير) تدور بسرعة أكبر من البعيدة."}],
  concl:"كلّما قلّ نصف قطر المدار ازدادت سرعة الدوران، كما تدور الكواكب القريبة من الشمس أسرع من البعيدة."}});

/* ===== 3) تصميم مكبّ نفايات صحّي ===== */
VLab.reg({sem:2,id:"e9-landfill3d",three:1,icon:"🗑️",grade:G1,subject:"علوم الأرض",unit:E4,src:"كتاب الأنشطة ص18",
 title:"تصميم مكبّ نفايات صحّي",question:"كيف نصمّم مكبّ نفايات يمنع تلوّث المياه الجوفية ويحمي السكّان؟",view:{th:0,ph:1.38,r:3.4,min:2,max:6},target:[0,.4,0],
 vars:[{k:"cl",label:"تبطين القاع بالطين",type:"seg",val:0,c:"#8a5a36",opts:[[0,"لا"],[1,"نعم"]]},{k:"pl",label:"غشاء بلاستيكي عازل",type:"seg",val:0,c:"#2b7bd6",opts:[[0,"لا"],[1,"نعم"]]},{k:"cv",label:"تغطية يومية بالتراب",type:"seg",val:0,c:"#2f8f5b",opts:[[0,"لا"],[1,"نعم"]]},
  {k:"ds",label:"البعد عن البنايات السكنية",unit:"km",min:1,max:5,step:1,val:2,c:"#B8902A",ticks:[1,3,5]},{k:"rn",label:"كمّية المطر (الماء الملوّن)",unit:"%",min:0,max:100,step:10,val:0,c:"#e04848",ticks:[0,50,100]}],
 read(s){const leak=(1-.6*s.cl-.4*s.pl)*s.rn/100;const sc=s.cl+s.pl+s.cv+(s.ds>=4?1:0);return[{label:"وصول الملوّث إلى المياه الجوفية",val:Math.max(0,leak*100).toFixed(0),unit:"%"},{label:"الروائح والحشرات",val:s.cv?"قليلة (مغطّى)":"كثيرة (مكشوف)"},{label:"موقع المكبّ",val:s.ds>=4?"بعيد عن السكّان ✔":"قريب من السكّان ✘"},{label:"معايير متحقّقة",val:sc+" من 4"},{label:"التقييم",val:sc===4?"مكبّ صحّي ✔":"يحتاج تحسينًا"}]},
 build(c,S){const{scene}=c;const Wd={};const tw=1.8,td=.8;const tank=new T.Mesh(new T.BoxGeometry(tw,1,td),M.glass({thickness:.1}));tank.position.y=.5;scene.add(tank);
  const layer=(h,y,col,rough=1)=>{const m=new T.Mesh(new T.BoxGeometry(tw-.04,h,td-.04),M.std(col,{roughness:rough}));m.position.y=y;scene.add(m);return m};
  Wd.gw=layer(.16,.1,"#3f8ee0",.2);Wd.gw.material.transparent=true;Wd.gw.material.opacity=.85;layer(.18,.27,"#9a8e7c");layer(.16,.44,"#d9c08a");
  Wd.clay=new T.Mesh(new T.BoxGeometry(.9,.05,td-.06),M.std("#8a5a36"));Wd.clay.position.set(-.3,.545,0);scene.add(Wd.clay);Wd.pl=new T.Mesh(new T.BoxGeometry(.9,.012,td-.06),M.std("#1f3a5a",{roughness:.3}));Wd.pl.position.set(-.3,.578,0);scene.add(Wd.pl);
  Wd.trash=new T.Group();Wd.trash.position.set(-.3,.6,0);scene.add(Wd.trash);for(let i=0;i<40;i++){const m=new T.Mesh(i%3?new T.BoxGeometry(.06+Math.random()*.06,.03,.05):new T.SphereGeometry(.03,8,6),M.std(["#e0d9c8","#d84a3a","#f0b429","#2f8f5b","#8a5a36"][i%5]));m.position.set((Math.random()-.5)*.8,Math.random()*.12,(Math.random()-.5)*.6);m.rotation.set(Math.random()*3,Math.random()*3,0);Wd.trash.add(m)}
  Wd.cov=new T.Mesh(new T.BoxGeometry(.92,.06,td-.06),M.std("#6b4a33"));Wd.cov.position.set(-.3,.78,0);scene.add(Wd.cov);
  layer(.2,.62,"#7a6a4a").scale.set(.48,1,1);scene.children[scene.children.length-1].position.x=.6;
  Wd.dye=new T.Mesh(new T.CylinderGeometry(.05,.12,1,16),M.liquid("#e04848",{opacity:.6}));Wd.dye.renderOrder=4;scene.add(Wd.dye);Wd.plume=new T.Mesh(new T.SphereGeometry(.2,20,14),M.liquid("#e04848",{opacity:.45}));Wd.plume.scale.set(2,.35,1.2);scene.add(Wd.plume);
  Wd.hs=new T.Group();scene.add(Wd.hs);for(let i=0;i<3;i++){const b=new T.Mesh(new T.BoxGeometry(.16,.28+i*.06,.16),M.std("#e9e4dc"));b.position.set(i*.2,.86+i*.03,0);Wd.hs.add(b);const r=new T.Mesh(new T.ConeGeometry(.13,.1,4),M.std("#7A1F2E"));r.rotation.y=Math.PI/4;r.position.set(i*.2,1.05+i*.06,0);Wd.hs.add(r)}
  Wd.rain=V3.drops(scene,"#e04848",30);return Wd},
 update(c,Wd,s,t,dt,S){Wd.clay.visible=!!S.cl;Wd.pl.visible=!!S.pl;Wd.cov.visible=!!S.cv;Wd.hs.position.set(.35+(S.ds-1)*.32,-.12,0);Wd.hs.scale.setScalar(.8);
  const leak=Math.max(0,(1-.6*S.cl-.4*S.pl))*s.rn/100;Wd.dye.visible=leak>.02;Wd.dye.scale.set(1,.4*leak+.01,1);Wd.dye.position.set(-.3,.55-.2*leak,0);Wd.plume.visible=leak>.15;Wd.plume.scale.set(2*leak+.2,.3,1.2*leak+.2);Wd.plume.position.set(-.3,.12,0);
  if(S.rn>0&&Math.random()<S.rn/100*.8)Wd.rain.emit(-.3+(Math.random()-.5)*.8,1.5,(Math.random()-.5)*.5);Wd.rain.update(dt,.8)},
 challenges:[{t:"صمّمي مكبًّا يحقّق المعايير الأربعة",test:s=>s.cl&&s.pl&&s.cv&&s.ds>=4},{t:"أمطري على مكبّ بلا تبطين",test:s=>!s.cl&&!s.pl&&s.rn>=60},{t:"امنعي وصول الملوّث مع مطر غزير",test:s=>s.rn>=80&&s.cl&&s.pl},{t:"سجّلي 3 قراءات",test:(s,h,r)=>r.length>=3}],
 notebook:{goal:"أصمّم مكبّ نفايات صحّيًّا وفق معايير محدّدة.",mats:"حوض بلاستيكي شفّاف، طين أو صلصال، رمل، حصى، ماء، بقايا مواد، مجسّمات بنايات، ملوّن طعام، شرائط بلاستيكية، ماصّة.",
  steps:["أمطري على المكبّ دون تبطين ولاحظي وصول الماء الملوّن إلى المياه الجوفية.","أضيفي طبقة الطين ثم الغشاء البلاستيكي، وكرّري المطر.","أضيفي التغطية اليومية وأبعدي المكبّ عن البنايات، وراقبي التقييم."],
  questions:[{q:"ما دور طبقة الطين والغشاء البلاستيكي في قاع المكبّ؟",a:"تمنعان تسرّب العصارة الملوّثة إلى التربة والمياه الجوفية؛ لأنّهما غير منفذتين للماء."},{q:"لماذا يُغطّى المكبّ يوميًّا بالتراب؟",a:"لمنع انتشار الروائح والحشرات والقوارض وتطاير النفايات."},{q:"لماذا يُختار موقع المكبّ بعيدًا عن السكّان؟",a:"لحماية صحّة السكّان من الروائح والغازات والتلوّث."}],
  concl:"المكبّ الصحّي مبطّن بطبقة غير منفذة، ويُغطّى يوميًّا، ويقع بعيدًا عن السكّان ومصادر المياه."}});

/* ===== 4) النفايات من حولنا: الفرز ومدد التحلّل (ثنائي الأبعاد بالسحب) ===== */
const WI=[["قشر موز","o",.1,"🍌"],["بقايا خبز","o",.05,"🍞"],["جريدة","p",.3,"📰"],["علبة كرتون","p",.4,"📦"],["قارورة بلاستيك","l",450,"🧴"],["كيس بلاستيك","l",20,"🛍️"],["علبة ألمنيوم","m",200,"🥫"],["علبة حديد","m",80,"🥫"],["قارورة زجاج","g",1e6,"🍾"],["كأس زجاج","g",1e6,"🥛"]];
const BINS={o:["عضوية","#2f8f5b"],p:["ورق وكرتون","#2b7bd6"],l:["بلاستيك","#f0b429"],m:["فلزّات","#9aa3ad"],g:["زجاج","#3fae9f"]};
const dur=y=>y<.1?"أسابيع":y<1?"أشهر":y>=1e5?"مليون سنة تقريبًا":y+" سنة";
VLab.reg({sem:2,id:"e9-waste",icon:"♻️",preview:{},grade:G1,subject:"علوم الأرض",unit:E4,src:"كتاب الأنشطة ص14",
 title:"النفايات الصلبة: الفرز ومدد التحلّل",question:"كيف نفرز النفايات الصلبة المنزلية؟ وكم تحتاج كل منها لتتحلّل؟",
 vars:[{k:"vw",label:"العرض",type:"seg",val:"s",c:"#7A1F2E",opts:[["s","فرز النفايات بالسحب"],["d","مدد التحلّل"],["c","مكوّنات النفايات المنزلية في الأردن"]]}],
 read(s){const S=VLab.cur&&VLab.cur.S||{};const n=(S._ok||0);return[{label:"نفايات فُرزت صحيحًا",val:n+" من "+WI.length},{label:"أخطاء الفرز",val:S._bad||0},{label:"آخر قطعة",val:S._last||"—"},{label:"أطول مدّة تحلّل",val:"الزجاج"},{label:"أكبر مكوّن منزلي في الأردن",val:"بقايا الطعام (نحو النصف)"}]},
 reset(S){S._it=null;S._ok=0;S._bad=0;S._last=null;S._dr=null},
 ptr(type,x,y,S){if(S.vw!=="s")return false;S._it=S._it||WI.map((w,i)=>({i,x:120+(i%5)*170,y:150+Math.floor(i/5)*90,done:0}));const it=S._it;
  if(type==="hover")return it.some(o=>!o.done&&Math.hypot(x-o.x,y-o.y)<36);
  if(type==="down"){const o=it.find(o=>!o.done&&Math.hypot(x-o.x,y-o.y)<40);if(!o)return false;S._dr={o,dx:x-o.x,dy:y-o.y};return true}
  if(type==="move"){if(S._dr){S._dr.o.x=x-S._dr.dx;S._dr.o.y=y-S._dr.dy}return true}
  if(type==="up"){const d=S._dr;S._dr=null;if(!d)return true;const ks=Object.keys(BINS);const bi=ks.findIndex((k,j)=>Math.abs(x-(110+j*185))<80&&y>360);const w=WI[d.o.i];
   if(bi>=0){if(ks[bi]===w[1]){d.o.done=1;S._ok=(S._ok||0)+1;S._last=w[0]+" ✔ "+BINS[w[1]][0]+" · يتحلّل في "+dur(w[2])}else{S._bad=(S._bad||0)+1;S._last=w[0]+" ✘ ليست في "+BINS[ks[bi]][0];d.o.x=120+(d.o.i%5)*170;d.o.y=150+Math.floor(d.o.i/5)*90}VLab.cur.set("vw","s")}else{d.o.x=120+(d.o.i%5)*170;d.o.y=150+Math.floor(d.o.i/5)*90}return true}},
 draw(c,s,t,dt,S){if(S.vw==="s"){S._it=S._it||WI.map((w,i)=>({i,x:120+(i%5)*170,y:150+Math.floor(i/5)*90,done:0}));
   Object.keys(BINS).forEach((k,j)=>{const x=110+j*185,B=BINS[k];c.fillStyle=B[1];rr(c,x-75,380,150,150,16);c.fill();c.fillStyle="rgba(0,0,0,.25)";rr(c,x-82,370,164,22,8);c.fill();c.fillStyle="rgba(255,255,255,.18)";for(let q=0;q<4;q++)c.fillRect(x-55+q*32,400,12,110);label(c,x,555,B[0],"#fff",20)});
   S._it.forEach(o=>{if(o.done)return;const w=WI[o.i];c.fillStyle="rgba(255,255,255,.92)";rr(c,o.x-70,o.y-32,140,64,14);c.fill();c.textAlign="center";c.textBaseline="middle";c.font="30px serif";c.fillText(w[3],o.x+44,o.y);c.font="700 16px Cairo, sans-serif";c.fillStyle="#3a1a1f";c.direction="rtl";c.fillText(w[0],o.x-14,o.y)});
   label(c,W/2,100,"👆 اسحبي كل قطعة إلى الحاوية المناسبة","#f3dfa8",18);if((S._ok||0)>=WI.length)label(c,W/2,300,"🏆 أحسنتِ! فرزتِ النفايات كلها","#ffd34d",30)}
  else if(S.vw==="d"){const lg=y=>Math.log10(y*52+1)/Math.log10(1e6*52+1);const sorted=WI.slice().sort((a,b)=>a[2]-b[2]);sorted.forEach((w,i)=>{const y=120+i*36,L=lg(w[2])*560;c.fillStyle=BINS[w[1]][1];rr(c,300,y-12,Math.max(8,L),24,8);c.fill();label(c,290,y,w[3]+" "+w[0],"#fff",16,"right");label(c,310+L+60,y,dur(w[2]),"#f3dfa8",15)});label(c,W/2,96,"مدد تحلّل النفايات (مقياس لوغاريتمي)","#f3dfa8",19)}
  else{const P=[["بقايا الطعام",50,"#2f8f5b"],["البلاستيك",16,"#f0b429"],["الورق والكرتون",15,"#2b7bd6"],["الزجاج",3,"#3fae9f"],["الفلزّات",2,"#9aa3ad"],["أخرى",14,"#8a6a9a"]];let a0=-Math.PI/2;const cx=330,cy=300,R=170;
   P.forEach(([n,v,col],i)=>{const a1=a0+v/100*Math.PI*2;c.fillStyle=col;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,a0,a1);c.closePath();c.fill();c.strokeStyle="#22171a";c.lineWidth=3;c.stroke();const am=(a0+a1)/2;ltr(c,()=>label(c,cx+Math.cos(am)*R*.66,cy+Math.sin(am)*R*.66,v+"%","#fff",18));a0=a1;
    c.fillStyle=col;rr(c,600,150+i*46,26,26,6);c.fill();label(c,800,163+i*46,n,"#fff",18)});label(c,W/2,96,"نسب مكوّنات النفايات الصلبة المنزلية (تقريبية)","#f3dfa8",19)}},
 challenges:[{t:"افرزي 5 قطع صحيحًا",test:()=>(VLab.cur&&VLab.cur.S._ok||0)>=5},{t:"افرزي النفايات كلّها",test:()=>(VLab.cur&&VLab.cur.S._ok||0)>=WI.length},{t:"اعرضي مدد التحلّل",test:s=>s.vw==="d"},{t:"اعرضي مكوّنات النفايات المنزلية",test:s=>s.vw==="c"}],
 notebook:{goal:"أتعرّف مدد تحلّل النفايات الصلبة ومكوّنات النفايات المنزلية، وأتدرّب على فرزها.",mats:"جدول مدد تحلّل النفايات، الشكل البياني لمكوّنات النفايات المنزلية، ميزان رقمي، علب فلزية.",
  steps:["اسحبي كل قطعة نفايات إلى الحاوية المناسبة.","اعرضي مدد التحلّل ورتّبي النفايات من الأسرع إلى الأبطأ تحلّلًا.","اعرضي مكوّنات النفايات المنزلية وحدّدي أكبرها."],
  questions:[{q:"أيّ النفايات أطول مدّة تحلّل؟ وما أثر ذلك؟",a:"الزجاج والبلاستيك؛ تتراكم في البيئة مئات السنين أو أكثر وتشغل مساحات المكبّات."},{q:"ما المكوّن الأكبر في النفايات المنزلية في الأردن؟ وكيف نقلّله؟",a:"بقايا الطعام؛ بالتخطيط للشراء، وحفظ الطعام، وتحويل البقايا إلى سماد عضوي."},{q:"لماذا يُعدّ الفرز من المصدر مهمًّا؟",a:"لأنّه يسهّل التدوير ويقلّل كمّية النفايات المرسلة إلى المكبّات."}],
  concl:"تختلف النفايات في مدد تحلّلها، وفرزها من المصدر وتدويرها يقلّلان أثرها في البيئة."}});

/* ===== 5) الهواء: وجوده وكتلته ===== */
VLab.reg({sem:2,id:"e9-air3d",three:1,icon:"🎈",grade:G1,subject:"علوم الأرض",unit:E5,src:"كتاب الأنشطة ص26",
 title:"الهواء في الغلاف الجوي: وجوده وكتلته",question:"كيف نستدلّ على وجود الهواء؟ وهل للهواء كتلة؟",view:{th:0,ph:1.3,r:3.6,min:2,max:6},target:[0,.8,0],dyn:1,
 vars:[{k:"md",label:"النشاط",type:"seg",val:"m",c:"#7A1F2E",opts:[["j","البرطمان والكيس"],["m","كتلة الهواء: البالونان والعصا"]]},
  {k:"pu",label:"قوّة سحب الكيس",unit:"N",min:0,max:30,step:1,val:0,c:"#e04848",ticks:[0,15,30],hide:s=>s.md!=="j"},
  {k:"inf",label:"نفخ البالون الأيمن",unit:"%",min:0,max:100,step:5,val:0,c:"#2b7bd6",ticks:[0,50,100],hide:s=>s.md!=="m"},
  {k:"pop",label:"الدبوس",type:"seg",val:0,c:"#B8902A",opts:[[0,"دون ثقب"],[1,"اثقبي البالون المنفوخ"]],hide:s=>s.md!=="m"}],
 read(s){if(s.md==="j"){const lift=clamp(s.pu/30*.12,0,.12);return[{label:"قوّة السحب",val:s.pu,unit:"N"},{label:"حركة الكيس",val:s.pu<5?"لا يتحرّك":"يتحرّك قليلًا جدًّا"},{label:"السبب",val:"عند السحب يقلّ ضغط الهواء المحصور بين الكيس والبرطمان، فيدفع الهواء الخارجي الكيس إلى الداخل"}]}
  const m=s.pop?0:s.inf/100*3.5;return[{label:"كتلة الهواء المضغوط في البالون",val:m.toFixed(1),unit:"g"},{label:"ميل العصا",val:m>.2?"نحو البالون المنفوخ":"متّزنة"},{label:"الاستنتاج",val:m>.2?"للهواء كتلة":s.pop?"خرج الهواء فعادت متّزنة":"انفخي البالون"}]},
 build(c,S){const{scene}=c;const Wd={};
  Wd.j=new T.Group();scene.add(Wd.j);const jar=V3.beaker({r:.34,h:.7,level:0});Wd.j.add(jar.g);Wd.bag=new T.Mesh(new T.CylinderGeometry(.31,.26,.66,40,1,true),new T.MeshPhysicalMaterial({color:"#dfe8ef",transparent:true,opacity:.45,roughness:.3,side:T.DoubleSide}));Wd.bag.position.y=.38;Wd.j.add(Wd.bag);
  const band=new T.Mesh(new T.TorusGeometry(.35,.02,10,40),M.std("#d84a3a"));band.rotation.x=Math.PI/2;band.position.y=.67;Wd.j.add(band);Wd.hand=new T.Mesh(new T.SphereGeometry(.1,20,16),M.std("#f0c9a0",{roughness:.7}));Wd.j.add(Wd.hand);
  Wd.m=new T.Group();scene.add(Wd.m);const st=new T.Mesh(new T.CylinderGeometry(.03,.04,1.6,12),M.metal("#9aa0a8"));st.position.y=.8;Wd.m.add(st);const bs=new T.Mesh(new T.CylinderGeometry(.25,.28,.05,24),M.metal("#9aa0a8"));bs.position.y=.025;Wd.m.add(bs);
  Wd.bar=new T.Group();Wd.bar.position.y=1.5;Wd.m.add(Wd.bar);const stick=new T.Mesh(new T.BoxGeometry(1.6,.04,.04),M.std("#c9a26b"));Wd.bar.add(stick);
  const bal=(x,col)=>{const g=new T.Group();g.position.x=x;Wd.bar.add(g);const s=new T.Mesh(new T.CylinderGeometry(.003,.003,.3,4),M.std("#eee"));s.position.y=-.15;g.add(s);const b=new T.Mesh(new T.SphereGeometry(.12,32,24),new T.MeshPhysicalMaterial({color:col,roughness:.35,clearcoat:1}));b.scale.set(.5,.7,.5);b.position.y=-.42;g.add(b);return{g,b}};
  Wd.bl=bal(-.75,"#2b7bd6");Wd.br=bal(.75,"#e0443a");Wd.ang=0;return Wd},
 update(c,Wd,s,t,dt,S){const jm=S.md==="j";Wd.j.visible=jm;Wd.m.visible=!jm;
  if(jm){const lift=clamp(s.pu/30*.05,0,.05);Wd.bag.position.y=.38+lift;Wd.bag.scale.set(1-lift,1,1-lift);Wd.hand.position.set(0,.8+lift*2,0);Wd.hand.visible=S.pu>0}
  else{const f=S.pop?0:s.inf/100;Wd.br.b.scale.set(.5+f*1.4,.7+f*1.4,.5+f*1.4);Wd.br.b.position.y=-.42-f*.18;const m=f*3.5;const tgt=-clamp(m*.045,0,.16);Wd.ang+=(tgt-Wd.ang)*Math.min(1,dt*2);Wd.bar.rotation.z=Wd.ang;[Wd.bl,Wd.br].forEach(B=>B.g.rotation.z=-Wd.ang)}},
 challenges:[{t:"حاولي سحب الكيس",test:s=>s.md==="j"&&s.pu>=20},{t:"انفخي البالون وراقبي العصا",test:s=>s.md==="m"&&s.inf>=80&&!s.pop},{t:"اثقبي البالون المنفوخ",test:s=>s.md==="m"&&s.pop===1&&s.inf>=50},{t:"سجّلي 3 قراءات",test:(s,h,r)=>r.length>=3}],
 notebook:{goal:"أستنتج وجود الهواء في الغلاف الجوي وأنّ له كتلة.",mats:"برطمان واسع الفوهة، كيس بلاستيكي، شريط مطاطي؛ عصا خشبية 40 cm، خيط، بالونان متماثلان، دبوس، منفاخ.",
  steps:["في «البرطمان والكيس» زيدي قوّة سحب الكيس ولاحظي صعوبة سحبه.","في «كتلة الهواء» انفخي البالون الأيمن تدريجيًّا وراقبي العصا.","اثقبي البالون المنفوخ بالدبوس وراقبي العصا."],
  questions:[{q:"لماذا يصعب سحب الكيس من البرطمان؟",a:"لأنّ ضغط الهواء الخارجي يدفع الكيس إلى الداخل، ولا يوجد هواء كافٍ بين الكيس والبرطمان ليعادله."},{q:"لماذا مالت العصا نحو البالون المنفوخ؟",a:"لأنّ الهواء المضغوط داخله له كتلة فزاد وزن ذلك الطرف."},{q:"ماذا حدث بعد ثقب البالون؟",a:"خرج الهواء فقلّت كتلته وعادت العصا متّزنة."}],
  concl:"الهواء مادة تشغل حيّزًا ولها كتلة وتؤثّر بضغط."}});

/* ===== 6) طبقات الغلاف الجوي والإشعاع الشمسي (ثنائي الأبعاد) ===== */
const LAY=[["التروبوسفير",0,12,"#4aa3df","الظواهر الجوية والغيوم، وتقلّ الحرارة بالارتفاع"],["الستراتوسفير",12,50,"#3a7fc0","طبقة الأوزون، وتزداد الحرارة بالارتفاع؛ تطير فيها الطائرات النفّاثة في أسفلها"],["الميزوسفير",50,85,"#2a4f9a","أبرد الطبقات، وتحترق فيها النيازك"],["الثيرموسفير",85,600,"#1f2f6a","ترتفع الحرارة كثيرًا، ويحدث الشفق القطبي"],["الإكسوسفير",600,10000,"#12173a","الطبقة الخارجية، وتدور فيها الأقمار الصناعية"]];
const tempAt=h=>h<=12?15-6.5*h:h<=20?-63:h<=50?-63+(h-20)*2:h<=85?-3-(h-50)*2.4:-87+(h-85)*4;
const EM=[["موجات الراديو",1e9,"#8a8f99","تنفذ إلى سطح الأرض"],["الموجات الدقيقة",1e7,"#a0784a","تنفذ جزئيًّا"],["الأشعة تحت الحمراء",1e4,"#d8483a","يمتصّ جزءًا منها بخار الماء وCO₂ (حرارة)"],["الضوء المرئي",550,"#ffd34d","ينفذ إلى سطح الأرض"],["فوق البنفسجية",200,"#9a5ad8","يمتصّ الأوزون معظمها في الستراتوسفير"],["الأشعة السينية",1,"#5ad8c8","يمتصّها الغلاف الجوي العلوي"],["أشعة غاما",.001,"#e8e8ff","يمتصّها الغلاف الجوي العلوي"]];
VLab.reg({sem:2,id:"e9-atmos",icon:"🌍",preview:{h:30},grade:G1,subject:"علوم الأرض",unit:E5,src:"كتاب الأنشطة ص28",
 title:"طبقات الغلاف الجوي والإشعاع الشمسي",question:"كيف تتغيّر درجة الحرارة بالارتفاع في طبقات الغلاف الجوي؟ وأيّ الأشعة الشمسية تصل إلى سطح الأرض؟",dyn:1,
 vars:[{k:"md",label:"العرض",type:"seg",val:"l",c:"#7A1F2E",opts:[["l","طبقات الغلاف الجوي"],["e","الطيف الكهرمغناطيسي"]]},
  {k:"h",label:"الارتفاع (أو اسحبي المنطاد)",unit:"km",min:0,max:120,step:1,val:8,c:"#2b7bd6",ticks:[0,12,50,85,120],hide:s=>s.md!=="l"},
  {k:"w",label:"نوع الإشعاع",type:"seg",val:3,c:"#B8902A",opts:EM.map((e,i)=>[i,e[0]]),hide:s=>s.md!=="e"}],
 read(s){if(s.md==="l"){const L=LAY.find(l=>s.h>=l[1]&&s.h<l[2])||LAY[3];return[{label:"الارتفاع",val:s.h,unit:"km"},{label:"الطبقة",val:L[0]},{label:"درجة الحرارة التقريبية",val:tempAt(s.h).toFixed(0),unit:"°C"},{label:"ما يميّزها",val:L[4]}]}
  const E=EM[s.w];return[{label:"الإشعاع",val:E[0]},{label:"الطول الموجي التقريبي",val:E[1]>=1e6?(E[1]/1e9).toFixed(E[1]>=1e9?0:2)+" m":E[1]>=1000?(E[1]/1000).toFixed(0)+" μm":E[1]+" nm"},{label:"الطاقة",val:s.w>=4?"عالية":s.w===3?"متوسطة":"منخفضة"},{label:"مروره في الغلاف الجوي",val:E[3]}]},
 ptr(type,x,y,S){if(S.md!=="l")return false;if(type==="hover")return x>130&&x<560;if(type==="down"||type==="move"){if(x<130||x>560)return type==="move";const h=clamp(Math.round((GY-y)/(GY-70)*120),0,120);VLab.cur.set("h",h);return true}return true},
 draw(c,s,t,dt,S){if(S.md==="l"){const Y=h=>GY-h/120*(GY-70);LAY.forEach(L=>{if(L[1]>120)return;const y1=Y(Math.min(L[2],120)),y0=Y(L[1]);const gr=c.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,L[3]);gr.addColorStop(1,"#0a0f2a");c.fillStyle=gr;c.fillRect(130,y1,430,y0-y1);label(c,345,(y0+y1)/2,L[0],"#fff",20);c.strokeStyle="rgba(255,255,255,.25)";c.beginPath();c.moveTo(130,y1);c.lineTo(560,y1);c.stroke();ltr(c,()=>label(c,110,y1,L[2]>120?"":String(L[2]),"#cfd5de",14))});
   c.fillStyle="#2f8f5b";c.beginPath();c.ellipse(345,GY+260,520,270,0,Math.PI,0);c.fill();c.fillStyle="#3b7dd8";c.fillRect(130,GY-4,90,8);
   for(let i=0;i<5;i++){c.fillStyle="rgba(255,255,255,.85)";const cx=170+i*85,cy=Y(4+(i%2)*3);c.beginPath();c.arc(cx,cy,14,0,7);c.arc(cx+16,cy-6,16,0,7);c.arc(cx+32,cy,13,0,7);c.fill()}
   c.fillStyle="rgba(120,220,255,.35)";c.fillRect(130,Y(35),430,Y(20)-Y(35));label(c,500,Y(27),"الأوزون","#bff",14);
   c.font="28px serif";c.textAlign="center";c.fillText("✈️",460,Y(11));c.fillText("☄️",250+Math.sin(t)*20,Y(70));c.fillText("🛰️",480,Y(117));label(c,420,Y(118),"↑ الإكسوسفير","#cfd5de",13);
   c.strokeStyle="#7cf0a0";c.lineWidth=3;c.globalAlpha=.6+Math.sin(t*2)*.3;c.beginPath();for(let x=140;x<550;x+=6)c.lineTo(x,Y(100)+Math.sin(x*.03+t)*6);c.stroke();c.globalAlpha=1;
   const by=Y(s.h);c.fillStyle="#e04848";c.beginPath();c.arc(345,by-26,18,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=1.5;c.beginPath();c.moveTo(335,by-12);c.lineTo(340,by-4);c.moveTo(355,by-12);c.lineTo(350,by-4);c.stroke();c.fillStyle="#8a5a36";c.fillRect(338,by-6,14,10);
   // منحنى الحرارة
   const gx=610,gw=300;c.fillStyle="rgba(20,10,14,.85)";rr(c,gx-20,60,gw+40,GY-50,14);c.fill();const XT=T=>gx+(T+100)/150*gw;c.strokeStyle="rgba(255,255,255,.2)";[-100,-50,0,50].forEach(T=>{c.beginPath();c.moveTo(XT(T),70);c.lineTo(XT(T),GY);c.stroke();ltr(c,()=>label(c,XT(T),GY+14,T+"°","#cfd5de",13))});
   c.strokeStyle="#ffd34d";c.lineWidth=3;c.beginPath();for(let h=0;h<=120;h++){const x=XT(clamp(tempAt(h),-100,50)),y=Y(h);h?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle="#fff";c.beginPath();c.arc(XT(clamp(tempAt(s.h),-100,50)),by,7,0,7);c.fill();label(c,gx+gw/2,GY+36,"درجة الحرارة مقابل الارتفاع","#f3dfa8",16)}
  else{const n=EM.length;EM.forEach((E,i)=>{const x=80+i*(W-160)/(n-1);const on=i===S.w;const amp=on?44:26,len=12+ (n-1-i)*10;c.strokeStyle=E[2];c.lineWidth=on?5:3;c.globalAlpha=on?1:.55;c.beginPath();for(let k=-50;k<=50;k+=2)c.lineTo(x+k*.9,200+Math.sin(k/len*Math.PI*2+t*4)*amp*.5);c.stroke();c.globalAlpha=1;label(c,x,270,E[0],on?"#fff":"#cfd5de",on?17:14)});
   ltr(c,()=>{label(c,90,300,"← طول موجي أطول · طاقة أقل","#cfd5de",14,"left")});label(c,W-90,300,"طول موجي أقصر · طاقة أعلى →","#cfd5de",14,"right");
   const E=EM[S.w];const reach=/تنفذ إلى/.test(E[3]),part=/جزئيًّا|جزءًا/.test(E[3]);c.fillStyle="#1f2f6a";c.fillRect(120,330,W-240,60);c.fillStyle="#3a7fc0";c.fillRect(120,390,W-240,40);c.fillStyle="#2f8f5b";c.fillRect(120,430,W-240,30);
   label(c,W-160,345,"الغلاف الجوي العلوي","#fff",13);label(c,W-160,410,"الستراتوسفير","#fff",13);label(c,W-160,445,"سطح الأرض","#fff",13);
   const stop=reach?445:part?410:350;c.strokeStyle=E[2];c.lineWidth=6;c.setLineDash([12,8]);c.beginPath();c.moveTo(W/2,310);c.lineTo(W/2,stop);c.stroke();c.setLineDash([]);c.fillStyle=E[2];c.beginPath();c.arc(W/2,stop,10,0,7);c.fill();label(c,W/2,GY+40,E[3],"#f3dfa8",19)}},
 challenges:[{t:"اصعدي إلى طبقة الأوزون",test:s=>s.md==="l"&&s.h>=20&&s.h<=35},{t:"جدي أبرد نقطة في الغلاف الجوي",test:s=>s.md==="l"&&s.h>=80&&s.h<=90},{t:"جدي الإشعاع الذي يمتصّه الأوزون",test:s=>s.md==="e"&&s.w===4},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أنمذج طبقات الغلاف الجوي وأصف خصائصها، وأتعرّف مكوّنات الطيف الكهرمغناطيسي للشمس.",mats:"لوح كرتون، أقلام تلوين، قطن، نماذج طائرات، صورة الكرة الأرضية؛ شكل الطيف الكهرمغناطيسي.",
  steps:["اسحبي المنطاد إلى الأعلى عبر الطبقات وسجّلي الطبقة ودرجة الحرارة كل 10 km.","لاحظي أين تكون الغيوم والطائرات والنيازك والأقمار الصناعية.","انتقلي إلى الطيف الكهرمغناطيسي واختاري كل إشعاع ولاحظي أين يتوقّف."],
  questions:[{q:"كيف تتغيّر درجة الحرارة في التروبوسفير؟",a:"تقلّ بالارتفاع بنحو 6.5°C لكل كيلومتر."},{q:"لماذا ترتفع الحرارة في الستراتوسفير؟",a:"لأنّ الأوزون يمتصّ الأشعة فوق البنفسجية فيسخن."},{q:"ما العلاقة بين الطول الموجي وطاقة الإشعاع؟",a:"عكسية: كلّما قصر الطول الموجي زادت الطاقة."},{q:"أيّ الأشعة تصل إلى سطح الأرض بسهولة؟",a:"الضوء المرئي وموجات الراديو، وجزء من الأشعة تحت الحمراء."}],
  concl:"يتكوّن الغلاف الجوي من خمس طبقات تختلف في الحرارة والخصائص، ويحمينا من الأشعة الضارّة عالية الطاقة."}});

/* =====================================================================
   العلوم الحياتية
   ===================================================================== */
/* 7) دراسة نظام بيئي مصغّر ووعاء بوتر (ثنائي الأبعاد بالإصبع) */
const BUGS=[["خنفساء","🪲"],["نملة","🐜"],["عنكبوت","🕷️"],["دودة أرض","🪱"],["حلزون","🐌"],["دعسوقة","🐞"]];
VLab.reg({sem:2,id:"b9-sampling",icon:"🪲",preview:{md:"p",n:100},grade:G1,subject:"العلوم الحياتية",unit:B4,src:"كتاب الأنشطة ص22",
 title:"دراسة نظام بيئي مصغّر ووعاء بوتر",question:"كيف نأخذ عيّنة من الكائنات الحيّة في نظام بيئي دون الإضرار بها؟",dyn:1,
 vars:[{k:"md",label:"الطريقة",type:"seg",val:"p",c:"#7A1F2E",opts:[["p","مصيدة الحفرة (علبة في التربة)"],["b","وعاء بوتر على جذع شجرة"]]},
  {k:"n",label:"مرور الليل",unit:"%",min:0,max:100,step:5,val:0,c:"#2a4f9a",ticks:[0,50,100],hide:s=>s.md!=="p"}],
 read(s){const S=VLab.cur&&VLab.cur.S||{};if(s.md==="p"){const k=Math.round(s.n/100*9);return[{label:"الكائنات في العلبة صباحًا",val:k},{label:"أنواعها",val:k?BUGS.slice(0,Math.min(5,1+k/2|0)).map(b=>b[0]).join("، "):"—"},{label:"مكوّنات غير حيّة",val:"تربة، أوراق جافّة، حصى"},{label:"بعد الدراسة",val:"أعيدي الكائنات إلى بيئتها"}]}
  return[{label:"حشرات جُمعت بالشفط",val:S._got||0},{label:"أنواعها",val:(S._sp||[]).join("، ")||"—"},{label:"دور الشاش",val:"يمنع دخول الحشرات إلى فمك"}]},
 reset(S){S._bug=null;S._got=0;S._sp=[]},
 ptr(type,x,y,S){if(S.md!=="b")return false;S._tip=S._tip||[600,300];if(type==="hover")return Math.hypot(x-S._tip[0],y-S._tip[1])<60;
  if(type==="down"){if(Math.hypot(x-S._tip[0],y-S._tip[1])>70)return false;S._dg=1;return true}if(type==="move"){if(S._dg){S._tip=[x,y];(S._bug||[]).forEach(b=>{if(!b.in&&Math.hypot(b.x-x,b.y-y)<30){b.in=1;S._got=(S._got||0)+1;S._sp=[...new Set([...(S._sp||[]),b.n])];VLab.cur.set("md","b")}})}return true}if(type==="up"){S._dg=0;return true}},
 draw(c,s,t,dt,S){if(S.md==="p"){c.fillStyle="#5a3a24";c.fillRect(0,300,W,GY-300);for(let i=0;i<300;i++){c.fillStyle=i%2?"#4a2f1c":"#6b4a33";c.fillRect((i*67)%W,300+(i*41)%(GY-300),4,3)}
   c.fillStyle="#3f7a2f";for(let i=0;i<60;i++){const x=(i*37)%W;c.beginPath();c.moveTo(x,302);c.lineTo(x+4,270-(i%5)*6);c.lineTo(x+8,302);c.fill()}
   const sky=c.createLinearGradient(0,60,0,300);const n=s.n/100;sky.addColorStop(0,n>.15&&n<.85?"#0a0f2a":"#7fb5e6");sky.addColorStop(1,n>.15&&n<.85?"#1f2f6a":"#cfe6f7");c.fillStyle=sky;c.fillRect(0,60,W,240);
   if(n>.15&&n<.85){c.fillStyle="#f3f3ee";c.beginPath();c.arc(800,120,26,0,7);c.fill()}else{c.fillStyle="#ffd34d";c.beginPath();c.arc(800,120,30,0,7);c.fill()}
   c.fillStyle="rgba(230,240,250,.55)";c.fillRect(430,300,100,110);c.strokeStyle="#fff";c.lineWidth=2;c.strokeRect(430,300,100,110);
   const k=Math.round(n*9);for(let i=0;i<k;i++){const B=BUGS[i%5];c.font="26px serif";c.textAlign="center";c.fillText(B[1],450+(i%3)*30,330+Math.floor(i/3)*28+Math.sin(t*3+i)*2)}
   for(let i=0;i<6;i++){const B=BUGS[i%5],x=((t*30*(i%2?1:-1)+i*160)%W+W)%W;c.font="22px serif";c.fillText(B[1],x,290+(i%3)*4)}
   label(c,480,GY+24,"علبة مدفونة فوهتها بمستوى سطح التربة","#f3dfa8",18);ltr(c,()=>card(c,40,90,200,90,"الكائنات في العلبة",String(k),null))}
  else{if(!S._bug){S._bug=[];for(let i=0;i<9;i++){const B=BUGS[i%6];S._bug.push({n:B[0],e:B[1],x:220+(i%3)*60+Math.random()*20,y:130+i*36,in:0,ph:Math.random()*6})}}
   const tg=c.createLinearGradient(160,0,420,0);tg.addColorStop(0,"#4a2f1c");tg.addColorStop(.5,"#7a5236");tg.addColorStop(1,"#3a2414");c.fillStyle=tg;c.fillRect(170,60,240,GY-60);c.strokeStyle="rgba(0,0,0,.3)";for(let i=0;i<14;i++){c.beginPath();c.moveTo(180+i*16,60);c.bezierCurveTo(170+i*16,200,200+i*16,300,180+i*16,GY);c.stroke()}
   S._bug.forEach(b=>{if(b.in)return;b.x+=Math.sin(t+b.ph)*.4;b.y+=Math.cos(t*.7+b.ph)*.3;c.font="26px serif";c.textAlign="center";c.fillText(b.e,b.x,b.y)});
   const tip=S._tip||[600,300];const jx=700,jy=360;c.fillStyle="rgba(220,235,245,.35)";rr(c,jx-70,jy-60,140,150,18);c.fill();c.strokeStyle="#fff";c.lineWidth=2;c.stroke();c.fillStyle="#30343c";c.fillRect(jx-75,jy-72,150,16);
   c.strokeStyle="#2b7bd6";c.lineWidth=8;c.lineCap="round";c.beginPath();c.moveTo(jx-30,jy-72);c.quadraticCurveTo(jx-60,jy-140,tip[0],tip[1]);c.stroke();c.strokeStyle="#e04848";c.beginPath();c.moveTo(jx+30,jy-72);c.quadraticCurveTo(jx+60,jy-150,jx+130,jy-170);c.stroke();
   c.fillStyle="#fff";c.beginPath();c.arc(tip[0],tip[1],7,0,7);c.fill();label(c,jx+150,jy-185,"ماصّة الشفط (عليها شاش)","#f3dfa8",14);
   const n=S._bug.filter(b=>b.in).length;for(let i=0;i<n;i++){c.font="22px serif";c.fillText(S._bug.filter(b=>b.in)[i].e,jx-40+(i%4)*26,jy+40+Math.floor(i/4)*24)}
   label(c,W/2+120,GY+24,"👆 اسحبي طرف الماصّة الزرقاء إلى الحشرات لتجمعيها","#f3dfa8",17)}},
 challenges:[{t:"اتركي العلبة طوال الليل",test:s=>s.md==="p"&&s.n>=100},{t:"اجمعي 5 حشرات بوعاء بوتر",test:()=>(VLab.cur&&VLab.cur.S._got||0)>=5},{t:"اجمعي 4 أنواع مختلفة",test:()=>((VLab.cur&&VLab.cur.S._sp)||[]).length>=4},{t:"سجّلي قراءتين",test:(s,h,r)=>r.length>=2}],
 notebook:{goal:"أصمّم نموذجًا لاستخلاص عيّنة عشوائية من مكوّنات نظام بيئي، وأصنع جهاز بوتر لجمع الحشرات.",mats:"علبة بلاستيكية صغيرة، مجرفة، عدسة مكبّرة، صحن أبيض، فرشاة؛ وعاء زجاجي مع غطاء، ماصّتان، شاش، شريط لاصق.",
  steps:["في «مصيدة الحفرة» حرّكي مرور الليل وراقبي ما يسقط في العلبة.","صنّفي ما وجدتِه إلى مكوّنات حيّة وغير حيّة.","في «وعاء بوتر» اسحبي طرف الماصّة إلى الحشرات على الجذع لجمعها، ثم أعيديها إلى بيئتها."],
  questions:[{q:"لماذا تُدفن العلبة بحيث تكون فوهتها بمستوى السطح؟",a:"لتسقط فيها الكائنات التي تتحرّك على سطح التربة دون أن تشعر بها."},{q:"ما فائدة قطعة الشاش في وعاء بوتر؟",a:"تمنع دخول الحشرات أو الأتربة إلى فم الشخص عند الشفط."},{q:"لماذا نعيد الكائنات إلى بيئتها بعد الدراسة؟",a:"للحفاظ على النظام البيئي والرفق بالكائنات الحيّة."}],
  concl:"يأخذ العلماء عيّنات من الكائنات الحيّة بطرائق علمية بسيطة، ويدرسونها ثم يعيدونها إلى بيئتها."}});

/* 8) تحديد كمية الأكسجين في الهواء */
VLab.reg({sem:2,id:"b9-oxygen3d",three:1,icon:"🫧",grade:G1,subject:"العلوم الحياتية",unit:B4,src:"نشاط من كتاب الطالب",
 title:"تحديد كمية الأكسجين في الهواء",question:"ما النسبة التقريبية للأكسجين في الهواء؟",view:{th:0,ph:1.28,r:3,min:1.8,max:5},target:[0,.55,0],
 vars:[{k:"hr",label:"الزمن",unit:"ساعة",min:0,max:24,step:1,val:0,c:"#2b7bd6",ticks:[0,6,12,24]},{k:"wl",label:"الليف المعدني",type:"seg",val:1,c:"#7A1F2E",opts:[[1,"ليف منقوع بالخلّ"],[0,"أنبوب ضابط (بلا ليف)"]]}],
 read(s){const p=21*(1-Math.exp(-s.hr/5));return[{label:"ارتفاع الماء في أنبوب الليف",val:p.toFixed(1),unit:"% من طول الهواء"},{label:"ارتفاع الماء في الأنبوب الضابط",val:"0.0",unit:"%"},{label:"لون الليف",val:s.hr>3?"بنّي محمرّ (صدأ)":"رمادي لامع"},{label:"الاستنتاج",val:p>18?"الأكسجين نحو 21% من الهواء":"انتظري وقتًا أطول"}]},
 build(c,S){const{scene}=c;const Wd={};const dish=V3.beaker({r:.55,h:.16,level:.6,color:"#4a8fe0"});scene.add(dish.g);dish.liq.material.opacity=.75;
  const L=1.05;Wd.tb=[-.18,.18].map((x,i)=>{const g=new T.Group();g.position.set(x,.03,0);scene.add(g);const tb=new T.Mesh(new T.CylinderGeometry(.08,.08,L,32,1,true),M.glass());tb.position.y=L/2;g.add(tb);const cap=new T.Mesh(new T.SphereGeometry(.08,24,12,0,Math.PI*2,0,Math.PI/2),M.glass());cap.position.y=L;g.add(cap);
   const w=new T.Mesh(new T.CylinderGeometry(.072,.072,1,28),M.liquid("#4a8fe0"));w.renderOrder=3;g.add(w);let wool=null;if(i===0){wool=new T.Group();for(let k=0;k<26;k++){const m=new T.Mesh(new T.TorusGeometry(.035+Math.random()*.02,.003,4,20),new T.MeshStandardMaterial({color:"#a0a4ab",metalness:.9,roughness:.4}));m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);m.position.set((Math.random()-.5)*.06,(Math.random()-.5)*.1,(Math.random()-.5)*.06);wool.add(m)}wool.position.y=L-.08;g.add(wool)}
   const marks=new T.Mesh(new T.PlaneGeometry(.04,L),new T.MeshBasicMaterial({map:V3.canvasTex(32,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle="#fff";for(let k=0;k<=10;k++)x.fillRect(0,h-k*h/10-2,k%5?12:24,3)}),transparent:true}));marks.position.set(-.085,L/2,.03);g.add(marks);return{g,w,wool}});
  lbl(scene,"مع الليف",-.18,1.3,0,26,.55);lbl(scene,"ضابط",.18,1.3,0,26,.55);Wd.L=L;return Wd},
 update(c,Wd,s,t,dt,S){const L=Wd.L;Wd.tb.forEach((E,i)=>{const has=i===0;const p=has?.21*(1-Math.exp(-s.hr/5)):0;const h=.06+p*L;E.w.scale.y=h;E.w.position.y=h/2;if(E.wool)E.wool.children.forEach(m=>m.material.color.copy(C("#a0a4ab").lerp(C("#9a4a1c"),Math.min(1,s.hr/8))))});Wd.tb[0].g.visible=true},
 challenges:[{t:"راقبي الأنبوبين 24 ساعة",test:s=>s.hr>=24},{t:"قارني بالأنبوب الضابط بعد 12 ساعة",test:s=>s.hr>=12},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أقدّر نسبة الأكسجين في الهواء عمليًّا.",mats:"أنبوب اختبار كبير، خلّ أبيض، ليف معدني، صحن واسع، ماء ملوّن، قفّازان، كمامة، قلم، مسطرة.",
  steps:["انقعي الليف المعدني في الخلّ ثم ضعيه في قاع الأنبوب، واقلبيه في صحن الماء الملوّن.","حرّكي الزمن وراقبي ارتفاع الماء داخل الأنبوب ولون الليف.","قارني بالأنبوب الضابط، واحسبي النسبة = ارتفاع الماء ÷ طول عمود الهواء الأصلي × 100%."],
  questions:[{q:"لماذا ارتفع الماء داخل الأنبوب؟",a:"لأنّ الحديد في الليف تفاعل مع الأكسجين (صدأ) فاستُهلك الأكسجين وقلّ ضغط الغاز داخل الأنبوب، فدفع الضغط الجوي الماء إلى الداخل."},{q:"ما النسبة التقريبية للأكسجين في الهواء؟",a:"نحو 21%."},{q:"ما فائدة الأنبوب الضابط؟",a:"للتأكّد من أنّ ارتفاع الماء سببه استهلاك الأكسجين بالليف، لا عامل آخر."}],
  concl:"يشكّل الأكسجين نحو خُمس الهواء (21%)، وهو عامل غير حيوي مهمّ في الأنظمة البيئية."}});

/* 9) السلسلة الغذائية والهرم البيئي (ثنائي الأبعاد بالسحب) */
const ORG=[["عشب","🌾","م",0],["جرادة","🦗","1",1],["أرنب","🐇","1",1],["عصفور","🐦","2",2],["أفعى","🐍","2",2],["صقر","🦅","3",3]];
VLab.reg({sem:2,id:"b9-foodweb",icon:"🦅",preview:{},grade:G1,subject:"العلوم الحياتية",unit:B4,src:"كتاب الأنشطة ص26",
 title:"بناء سلسلة غذائية وهرم بيئي",question:"كيف تنتقل الطاقة بين الكائنات الحيّة في السلسلة الغذائية؟ ولماذا تقلّ كلّما صعدنا في الهرم؟",dyn:1,
 vars:[{k:"md",label:"العرض",type:"seg",val:"c",c:"#7A1F2E",opts:[["c","بناء السلسلة بالسحب"],["p","الهرم البيئي للطاقة"]]},{k:"E",label:"طاقة المنتجات",unit:"kJ",min:1000,max:100000,step:1000,val:10000,c:"#2f8f5b",ticks:[1000,50000,100000],hide:s=>s.md!=="p"}],
 read(s){const S=VLab.cur&&VLab.cur.S||{};if(s.md==="p")return[0,1,2,3].map(i=>({label:["المنتجات","المستهلك الأول","المستهلك الثاني","المستهلك الثالث"][i],val:(s.E*Math.pow(.1,i)).toLocaleString("en"),unit:"kJ"}));
  const sl=S._sl||[];return[{label:"السلسلة",val:sl.filter(Boolean).map(o=>ORG[o][0]).join(" ← ")||"اسحبي الكائنات إلى الخانات"},{label:"صحّة الترتيب",val:S._ok?"سلسلة صحيحة ✔":"—"},{label:"مصدر الطاقة الأول",val:"الشمس ☀️"}]},
 reset(S){S._sl=null;S._ok=false;S._dr=null},
 ptr(type,x,y,S){if(S.md!=="c")return false;S._sl=S._sl||[null,null,null,null];const pos=i=>[110+(i%3)*90,160+Math.floor(i/3)*90];
  if(type==="hover")return x<380&&y>110&&y<360;if(type==="down"){for(let i=0;i<ORG.length;i++){const[p,q]=pos(i);if(Math.hypot(x-p,y-q)<38){S._dr={i,x,y};return true}}return false}
  if(type==="move"){if(S._dr){S._dr.x=x;S._dr.y=y}return true}
  if(type==="up"){const d=S._dr;S._dr=null;if(!d)return true;for(let k=0;k<4;k++){const sx=470+k*120;if(Math.abs(x-sx)<55&&Math.abs(y-260)<60){S._sl[k]=d.i}}const sl=S._sl,EATS={1:[0],2:[0],3:[1],4:[2,3],5:[2,3,4]};S._ok=sl.every(v=>v!=null)&&sl[0]===0&&[1,2,3].every(k=>(EATS[sl[k]]||[]).includes(sl[k-1]));VLab.cur.set("md","c");return true}return true},
 draw(c,s,t,dt,S){if(S.md==="c"){S._sl=S._sl||[null,null,null,null];c.fillStyle="#ffd34d";c.beginPath();c.arc(470,110,26,0,7);c.fill();label(c,470,150,"الشمس","#ffd34d",15);
   ORG.forEach((o,i)=>{const p=110+(i%3)*90,q=160+Math.floor(i/3)*90;c.fillStyle="rgba(255,255,255,.9)";c.beginPath();c.arc(p,q,36,0,7);c.fill();c.font="34px serif";c.textAlign="center";c.textBaseline="middle";c.fillText(o[1],p,q-4);label(c,p,q+46,o[0],"#f3dfa8",15)});
   for(let k=0;k<4;k++){const sx=470+k*120;c.strokeStyle="rgba(243,223,168,.6)";c.setLineDash([6,5]);c.lineWidth=2;rr(c,sx-50,210,100,100,16);c.stroke();c.setLineDash([]);label(c,sx,330,["منتج","مستهلك أول","مستهلك ثانٍ","مستهلك ثالث"][k],"#cfd5de",14);const v=S._sl[k];if(v!=null){c.font="46px serif";c.textAlign="center";c.fillText(ORG[v][1],sx,262)}if(k<3)VLab.arrow(c,sx+52,260,sx+68,260,"#ffd34d",4)}
   if(S._dr){c.font="40px serif";c.textAlign="center";c.fillText(ORG[S._dr.i][1],S._dr.x,S._dr.y)}label(c,W/2,GY+24,S._ok?"🏆 سلسلة صحيحة! الأسهم تشير إلى اتجاه انتقال الطاقة":"👆 اسحبي الكائنات إلى الخانات بالترتيب الصحيح","#f3dfa8",18)}
  else{const lv=[["المنتجات","🌾","#2f8f5b"],["المستهلك الأول","🦗","#8bbf3f"],["المستهلك الثاني","🐦","#e8b04a"],["المستهلك الثالث","🦅","#c8643a"]];lv.forEach((L,i)=>{const w=640-i*140,y=GY-40-i*90;c.fillStyle=L[2];rr(c,W/2-w/2,y-40,w,80,10);c.fill();const tx=(s.E*Math.pow(.1,i)).toLocaleString("en")+" kJ";if(w<380){label(c,W/2,y-16,L[1]+" "+L[0],"#fff",15);ltr(c,()=>label(c,W/2,y+18,tx,"#fff",16))}else{label(c,W/2-w/2+80,y,L[1]+" "+L[0],"#fff",17);ltr(c,()=>label(c,W/2+w/2-90,y,tx,"#fff",18))}});
   label(c,W/2,96,"ينتقل نحو 10% فقط من الطاقة إلى المستوى التالي، ويُفقد الباقي حرارةً","#f3dfa8",18)}},
 challenges:[{t:"ابني سلسلة غذائية صحيحة",test:()=>!!(VLab.cur&&VLab.cur.S._ok)},{t:"اعرضي الهرم البيئي",test:s=>s.md==="p"},{t:"غيّري طاقة المنتجات وقارني",test:(s,h)=>h.E.size>=3},{t:"سجّلي 3 قراءات",test:(s,h,r)=>r.length>=3}],
 notebook:{goal:"أبني سلسلة غذائية من كائنات البيئة المحلية، وأرسم هرمًا بيئيًّا يبيّن انتقال الطاقة.",mats:"شريط لاصق، أقلام ملوّنة، لوحة، صور لنباتات وحيوانات من البيئة المحلية، بطاقات بيضاء.",
  steps:["اسحبي الكائنات إلى الخانات: منتج ثم مستهلك أول ثم ثانٍ ثم ثالث.","لاحظي اتجاه الأسهم (اتجاه انتقال الطاقة).","اعرضي الهرم البيئي وغيّري طاقة المنتجات، وسجّلي الطاقة في كل مستوى."],
  questions:[{q:"ما مصدر الطاقة الأول في السلسلة الغذائية؟",a:"الشمس؛ تحوّلها المنتجات إلى غذاء بالبناء الضوئي."},{q:"لماذا تكون قاعدة الهرم البيئي أعرض؟",a:"لأنّ المنتجات تحوي أكبر قدر من الطاقة، ويقلّ ما ينتقل إلى كل مستوى تالٍ."},{q:"إذا كانت طاقة المنتجات 10000 kJ فكم يصل إلى المستهلك الثالث؟",a:"نحو 10 kJ (10000 → 1000 → 100 → 10)."},{q:"ماذا يحدث إذا اختفت الجرادة من النظام البيئي؟",a:"يقلّ غذاء العصفور فيتناقص عدده، ويزداد العشب، فيتأثّر توازن النظام البيئي."}],
  concl:"تنتقل الطاقة في السلسلة الغذائية من المنتجات إلى المستهلكات، وينتقل نحو 10% منها فقط إلى كل مستوى تالٍ."}});
})();
