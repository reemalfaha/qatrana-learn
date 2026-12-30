/* تجارب الكيمياء — الفصل الدراسي الثاني — الصف التاسع — المختبر الافتراضي
   تصميمُ المنصّة وتنفيذُها: نوال بني عطية */
(function(){
const T=window.THREE,V3=window.VLab3D||{},M=V3.MAT||{};const H=VLab.s2;const {lbl,relabel,tubeLine,screen,rack,metalCol,clamp,C,G1}=H;
const U3="الوحدة 3: نشاط الفلزات",U4="الوحدة 4: الكيمياء الكهربائية";
const strip=(k,w=.08,h=.6,d=.012)=>new T.Mesh(new T.BoxGeometry(w,h,d),M.metal(metalCol(k),{roughness:.35}));
const sub=t=>t.replace(/(\d)/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]);

/* ===== 1) الخصائص الفيزيائية للفلزات ===== */
const MP={Cu:["النحاس",8.96,1085,"ممتاز","أسلاك الكهرباء"],Al:["الألمنيوم",2.70,660,"جيّد جدًّا","علب المشروبات وأواني الطبخ"],Fe:["الحديد",7.87,1538,"جيّد","البناء والجسور"],Zn:["الخارصين",7.14,420,"جيّد","طلاء الحديد (الجلفنة)"],Mg:["المغنيسيوم",1.74,650,"جيّد","السبائك الخفيفة"]};
VLab.reg({sem:2,id:"c9-metals3d",three:1,icon:"🔩",grade:G1,subject:"الكيمياء",unit:U3,src:"كتاب الأنشطة ص4",
 title:"بعض الخصائص الفيزيائية للفلزات",question:"ما الخصائص الفيزيائية التي تشترك فيها الفلزات؟ وفيمَ تختلف؟",view:{th:0,ph:.9,r:3.1,min:1.8,max:5.5},target:[0,0,-.1],dyn:1,
 vars:[{k:"mt",label:"الفلز (أو انقري الشريط)",type:"seg",val:"Cu",c:"#7A1F2E",opts:Object.keys(MP).map(k=>[k,MP[k][0]+" "+k])},
  {k:"tl",label:"الأداة",type:"seg",val:"s",c:"#B8902A",opts:[["s","ورق الصنفرة: اللمعان"],["h","المطرقة: قابلية الطرق"],["e","الدارة: التوصيل الكهربائي"]]}],
 read(s){const X=MP[s.mt];return[{label:"الفلز",val:X[0]+" ("+s.mt+")"},{label:"اللمعان بعد الصنفرة",val:"لامع ✔"},{label:"قابلية الطرق",val:"يتسطّح ولا يتكسّر ✔"},{label:"التوصيل الكهربائي",val:X[3]+" — يضيء المصباح"},{label:"الكثافة",val:X[1].toFixed(2),unit:"g/cm³"},{label:"درجة الانصهار",val:X[2],unit:"°C"},{label:"من استخداماته",val:X[4]}]},
 tap(k){VLab.cur.set("mt",k)},
 build(c,S){const{scene}=c;const Wd={st:{}};const tray=new T.Mesh(new T.BoxGeometry(2.4,.05,.9),M.std("#e9eef2",{roughness:.3}));tray.position.y=.025;scene.add(tray);
  Object.keys(MP).forEach((k,i)=>{const m=new T.Mesh(new T.BoxGeometry(.32,.012,.12),new T.MeshStandardMaterial({color:C(metalCol(k)).multiplyScalar(.55),metalness:.6,roughness:.85}));m.position.set(-.9+i*.45,.06,0);m.userData.tap=k;scene.add(m);c.taps.push(m);
   const l=lbl(scene,MP[k][0],-.9+i*.45,.2,.25,28,.55);Wd.st[k]={m,sand:0,flat:1,l}});
  // مطرقة
  Wd.ham=new T.Group();scene.add(Wd.ham);const hd=new T.Mesh(new T.BoxGeometry(.24,.1,.1),M.metal("#5a5e66",{roughness:.3}));hd.position.y=.42;Wd.ham.add(hd);const hn=new T.Mesh(new T.CylinderGeometry(.025,.025,.6,12),M.std("#8a5a36"));hn.rotation.z=Math.PI/2;hn.position.set(.38,.42,0);Wd.ham.add(hn);
  // ورق صنفرة
  Wd.sp=new T.Mesh(new T.BoxGeometry(.2,.02,.12),M.std("#b89565",{roughness:1}));scene.add(Wd.sp);
  // الدارة
  Wd.ck=new T.Group();scene.add(Wd.ck);const bat=new T.Mesh(new T.CylinderGeometry(.07,.07,.3,24),M.std("#2b7bd6",{roughness:.3}));bat.rotation.z=Math.PI/2;bat.position.set(-.5,.08,-.55);Wd.ck.add(bat);
  Wd.bulb=new T.Mesh(new T.SphereGeometry(.07,24,18),new T.MeshStandardMaterial({color:"#fff8e0",emissive:"#ffcf4a",emissiveIntensity:0,transparent:true,opacity:.8}));Wd.bulb.position.set(.5,.2,-.55);Wd.ck.add(Wd.bulb);
  const bs=new T.Mesh(new T.CylinderGeometry(.04,.05,.1,16),M.metal());bs.position.set(.5,.1,-.55);Wd.ck.add(bs);Wd.lamp=new T.PointLight("#ffcf4a",0,2.5);Wd.lamp.position.copy(Wd.bulb.position);Wd.ck.add(Wd.lamp);
  Wd.wires=null;Wd.tt=0;return Wd},
 update(c,Wd,s,t,dt,S){const E=Wd.st[S.mt];const x=E.m.position.x;Object.values(Wd.st).forEach(o=>{o.m.position.y=.06+(o===E?.02:0)});
  Wd.ham.visible=S.tl==="h";Wd.sp.visible=S.tl==="s";Wd.ck.visible=S.tl==="e";Wd.tt+=dt;
  if(S.tl==="s"){Wd.sp.position.set(x+Math.sin(t*9)*.08,.085,0);E.sand=Math.min(1,E.sand+dt*.5)}
  if(S.tl==="h"){const ph=(t*1.6)%1;const up=ph<.6?ph/.6:1-(ph-.6)/.4;Wd.ham.position.set(x-.0,.0+up*.3-.28,0);if(ph>.95)E.flat=Math.min(1.5,E.flat+.01)}
  E.m.material.roughness=.85-.7*E.sand;E.m.material.color.copy(C(metalCol(S.mt)).multiplyScalar(.55+.45*E.sand));E.m.scale.set(E.flat,1/E.flat,1+.3*(E.flat-1));
  if(S.tl==="e"){if(Wd.wk!==S.mt){Wd.wk=S.mt;if(Wd.wires)Wd.wires.forEach(w=>c.scene.remove(w));Wd.wires=[tubeLine([[-.65,.08,-.55],[-.8,.08,-.2],[x-.16,.08,0]],.01,M.std("#d84a3a")),tubeLine([[-.35,.08,-.55],[.3,.12,-.5],[.5,.12,-.55]],.01,M.std("#3a6fd8")),tubeLine([[.5,.12,-.5],[.6,.1,-.2],[x+.16,.08,0]],.01,M.std("#3a6fd8"))];Wd.wires.forEach(w=>c.scene.add(w))}
   const I={Cu:1,Al:.9,Fe:.75,Zn:.8,Mg:.8}[S.mt];Wd.bulb.material.emissiveIntensity=2.2*I;Wd.lamp.intensity=1.2*I}else if(Wd.wires){Wd.wires.forEach(w=>c.scene.remove(w));Wd.wires=null;Wd.wk=null}},
 challenges:[{t:"صنفري الفلزات الخمسة",test:(s,h)=>s.tl==="s"&&h.mt.size>=5},{t:"اطرقي النحاس والألمنيوم",test:(s,h)=>h.tl.has("h")&&h.mt.has("Cu")&&h.mt.has("Al")},{t:"اختبري توصيل فلزّين",test:(s,h)=>s.tl==="e"&&h.mt.size>=2},{t:"سجّلي 5 قراءات",test:(s,h,r)=>r.length>=5}],
 notebook:{goal:"أتعرّف بعض الخصائص الفيزيائية للفلزات.",mats:"عيّنات من فلزات مختلفة (Cu، Al، Fe، Zn، Mg)، مطرقة صغيرة، ورق صنفرة، بطارية، أسلاك توصيل، مصباح.",
  steps:["اختاري ورق الصنفرة وانقري كل شريط وراقبي لمعانه.","اختاري المطرقة واطرقي الشرائط وراقبي شكلها.","اختاري الدارة ووصّلي كل شريط ولاحظي إضاءة المصباح.","سجّلي خصائص كل فلز في دفترك."],
  questions:[{q:"ما الخصائص المشتركة بين الفلزات؟",a:"اللمعان، وقابلية الطرق والسحب، والتوصيل الجيّد للحرارة والكهرباء."},{q:"فيمَ تختلف الفلزات؟",a:"في الكثافة ودرجة الانصهار والصلابة ودرجة التوصيل."},{q:"لماذا تُصنع الأسلاك الكهربائية من النحاس؟",a:"لأنّه موصل ممتاز للكهرباء وقابل للسحب على شكل أسلاك."}],
  concl:"تشترك الفلزات في اللمعان وقابلية الطرق والتوصيل الكهربائي والحراري، وتتباين في الكثافة ودرجات الانصهار."}});

/* ===== 2) تفاعل الفلزات مع الماء وحمض HCl ===== */
const RX={Ca:["الكالسيوم",.85,1,"Ca + 2H₂O → Ca(OH)₂ + H₂","Ca + 2HCl → CaCl₂ + H₂"],Mg:["المغنيسيوم",.04,.8,"Mg + 2H₂O → Mg(OH)₂ + H₂ (بطيء جدًّا)","Mg + 2HCl → MgCl₂ + H₂"],Zn:["الخارصين",0,.35,"لا يتفاعل مع الماء البارد","Zn + 2HCl → ZnCl₂ + H₂"],Cu:["النحاس",0,0,"لا يتفاعل","لا يتفاعل"]};
const rate=r=>r>.7?"سريع جدًّا":r>.3?"متوسط":r>.02?"بطيء جدًّا":"لا يحدث تفاعل";
VLab.reg({sem:2,id:"c9-metalreact3d",three:1,icon:"🧪",grade:G1,subject:"الكيمياء",unit:U3,src:"كتاب الأنشطة ص6",
 title:"تفاعل الفلزات مع الماء وحمض الهيدروكلوريك",question:"هل تتفاعل الفلزات جميعها مع الماء وحمض HCl المخفّف بالسرعة نفسها؟",view:{th:0,ph:1.2,r:3.3,min:2,max:6},target:[0,.55,0],
 vars:[{k:"mt",label:"الفلز",type:"seg",val:"Mg",c:"#7A1F2E",opts:Object.keys(RX).map(k=>[k,RX[k][0]])},
  {k:"lq",label:"المحلول (أو انقري الأنبوب)",type:"seg",val:"a",c:"#2b7bd6",opts:[["w","ماء مقطّر"],["a","حمض HCl مخفّف 0.5M"]]},
  {k:"sp",label:"عود الثقاب",type:"seg",val:0,c:"#e8a33b",opts:[[0,"دون اختبار"],[1,"قرّبي عود ثقاب مشتعلًا"]]}],
 read(s){const X=RX[s.mt],r=s.lq==="w"?X[1]:X[2];return[{label:"الفلز",val:X[0]},{label:"سرعة تصاعد الفقاعات",val:rate(r)},{label:"المعادلة",val:s.lq==="w"?X[3]:X[4]},{label:"اختبار الغاز",val:!s.sp?"قرّبي عود الثقاب":r>.1?"فرقعة: الغاز هيدروجين H₂":r>.02?"فقاعات قليلة جدًّا لا تكفي للفرقعة":"لا يوجد غاز"},{label:"ملاحظة",val:s.mt==="Ca"&&s.lq==="w"?"يتعكّر الماء (هيدروكسيد الكالسيوم)":"—"}]},
 tap(k){const [m,l]=k.split(":");VLab.cur.set("mt",m);VLab.cur.set("lq",l)},
 build(c,S){const{scene}=c;const Wd={tb:{}};rack(scene,8,2.4,.5);
  ["w","a"].forEach((l,row)=>Object.keys(RX).forEach((m,i)=>{const x=-.9+i*.6+(row?.0:0),z=row?-.12:.14;const tb=V3.tube({r:.085,h:.85,level:.45,color:l==="w"?"#cfe6f7":"#e4ecc8"});tb.mat.opacity=.55;tb.g.position.set(x+(row?.18:-.0),.05,z);tb.g.userData.tap=m+":"+l;scene.add(tb.g);c.taps.push(tb.g);
   const p=new T.Mesh(new T.DodecahedronGeometry(.03,0),M.metal(metalCol(m),{roughness:.5}));p.position.set(0,.04,0);tb.g.add(p);if(m==="Mg"){p.scale.set(.6,2.2,.6)}
   const b=V3.bubbles(tb.g,26,.05,.36,"#ffffff");b.im.position.y=.03;Wd.tb[m+":"+l]={tb,b,p,x:tb.g.position.x,z}}));
  Object.keys(RX).forEach((m,i)=>lbl(scene,RX[m][0],-.9+i*.6+.09,1.05,.2,26,.55));lbl(scene,"الأمام: ماء · الخلف: حمض",0,1.3,-.2,26,.6);
  Wd.spl=new T.Group();scene.add(Wd.spl);const st=new T.Mesh(new T.CylinderGeometry(.008,.008,.5,8),M.std("#d9b77a"));st.rotation.z=.9;Wd.spl.add(st);Wd.fl=new T.Mesh(new T.SphereGeometry(.03,12,10),M.glow("#ffb02e",1));Wd.fl.scale.set(.8,1.6,.8);Wd.fl.position.set(-.2,-.14,0);Wd.spl.add(Wd.fl);
  Wd.pop=lbl(scene,"💥 فرقعة!",0,1.25,0,40,.8);Wd.pop.visible=false;Wd.pt=0;return Wd},
 update(c,Wd,s,t,dt,S){Object.entries(Wd.tb).forEach(([k,E])=>{const [m,l]=k.split(":");const r=l==="w"?RX[m][1]:RX[m][2];const sel=m===S.mt&&l===S.lq;E.b.on=r>.02;E.b.update(dt*(.3+r*3),.38);E.tb.g.position.y=.05+(sel?.06:0);
   if(m==="Ca"&&l==="w")E.tb.mat.color.lerp(C("#f2f2ee"),dt*.3);E.p.rotation.y+=dt*r*3});
  const E=Wd.tb[S.mt+":"+S.lq];Wd.spl.visible=!!S.sp;if(S.sp){Wd.spl.position.set(E.tb.g.position.x+.18,1.15,E.z);const r=S.lq==="w"?RX[S.mt][1]:RX[S.mt][2];if(r>.1){Wd.pt+=dt;Wd.pop.visible=(Wd.pt%1.4)<.5;Wd.pop.position.set(E.tb.g.position.x,1.38,E.z)}else Wd.pop.visible=false;Wd.fl.scale.y=1.6+Math.sin(t*15)*.2}else Wd.pop.visible=false},
 challenges:[{t:"سجّلي قراءة للفلزات الأربعة مع الحمض",test:(s,h,r)=>new Set(r.filter(x=>String(x.lq).includes("حمض")).map(x=>x.mt)).size>=4},{t:"جدي الفلز الذي يتفاعل مع الماء البارد بسرعة",test:s=>s.mt==="Ca"&&s.lq==="w"},{t:"اكشفي عن الهيدروجين بعود الثقاب",test:s=>s.sp===1&&(s.lq==="w"?RX[s.mt][1]:RX[s.mt][2])>.1},{t:"سجّلي 5 قراءات",test:(s,h,r)=>r.length>=5}],
 notebook:{goal:"أقارن بين سرعة تفاعل بعض الفلزات مع الماء ومع حمض الهيدروكلوريك المخفّف.",mats:"حبيبات كالسيوم، شريط مغنيسيوم، قطع خارصين ونحاس، ماء مقطّر، 8 أنابيب اختبار، حامل، أعواد ثقاب، حمض HCl 0.5M.",
  steps:["اختاري الفلز والمحلول (أو انقري الأنبوب مباشرة).","راقبي سرعة تصاعد الفقاعات في كل أنبوب.","قرّبي عود ثقاب مشتعلًا من فوهة الأنبوب واستمعي.","رتّبي الفلزات حسب نشاطها."],
  questions:[{q:"رتّبي الفلزات الأربعة حسب سرعة تفاعلها مع الحمض.",a:"الكالسيوم > المغنيسيوم > الخارصين > النحاس (لا يتفاعل)."},{q:"ما الغاز الناتج؟ وكيف كشفتِ عنه؟",a:"غاز الهيدروجين، يحترق بفرقعة عند تقريب عود ثقاب مشتعل."},{q:"لماذا لا يتفاعل النحاس مع الحمض المخفّف؟",a:"لأنّه أقل نشاطًا من الهيدروجين فلا يستطيع إحلاله."}],
  concl:"تتفاوت الفلزات في نشاطها؛ فالنشطة تتفاعل مع الماء والحموض بسرعة وتطلق الهيدروجين، والنحاس لا يتفاعل."}});

/* ===== 3) تفاعلات الإحلال ===== */
const ACT=["Mg","Zn","Fe","Cu"];const SOL={Mg:["MgSO₄","#d6e6f2"],Zn:["ZnSO₄","#d6e6f2"],Fe:["FeSO₄","#b9e0a8"],Cu:["CuSO₄","#2f7fd6"]};const MN={Mg:"المغنيسيوم",Zn:"الخارصين",Fe:"الحديد",Cu:"النحاس"};
const reacts=(m,sl)=>ACT.indexOf(m)<ACT.indexOf(sl);
VLab.reg({sem:2,id:"c9-displace3d",three:1,icon:"🔄",grade:G1,subject:"الكيمياء",unit:U3,src:"نشاط من كتاب الطالب",
 title:"تفاعلات الإحلال وسلسلة النشاط",question:"متى يحلّ فلز محلّ فلز آخر في محلول أحد أملاحه؟",view:{th:0,ph:1.22,r:3.1,min:2,max:6},target:[0,.55,0],
 vars:[{k:"mt",label:"شريط الفلز في الأنابيب",type:"seg",val:"Zn",c:"#7A1F2E",opts:ACT.map(k=>[k,MN[k]+" "+k])},{k:"tm",label:"الزمن",unit:"دقيقة",min:0,max:10,step:1,val:0,c:"#2b7bd6",ticks:[0,5,10]}],
 read(s){return ACT.map(sl=>{const r=reacts(s.mt,sl);return{label:"في "+SOL[sl][0],val:s.mt===sl?"الفلز نفسه":r?(s.tm?"تفاعل ✔ يترسّب "+MN[sl]:"انتظري…"):"لا تفاعل ✘"}}).concat([{label:"المعادلة (مع كبريتات النحاس)",val:reacts(s.mt,"Cu")?s.mt+" + CuSO₄ → "+s.mt+"SO₄ + Cu":"لا يحدث"}])},
 build(c,S){const{scene}=c;const Wd={tb:{}};rack(scene,4,2,.5);
  ACT.forEach((sl,i)=>{const x=-.75+i*.5;const tb=V3.tube({r:.09,h:.85,level:.6,color:SOL[sl][1]});tb.mat.opacity=sl==="Cu"?.85:.55;tb.g.position.set(x,.05,0);scene.add(tb.g);const st=strip("Zn",.05,.75,.01);st.position.set(0,.5,0);tb.g.add(st);
   const ct=new T.Mesh(new T.BoxGeometry(.056,.46,.016),new T.MeshStandardMaterial({color:"#b5643a",roughness:1,transparent:true,opacity:0}));ct.position.set(0,.3,0);tb.g.add(ct);lbl(scene,SOL[sl][0],x,1.12,0,30,.6);Wd.tb[sl]={tb,st,ct}});
  Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){ACT.forEach(sl=>{const E=Wd.tb[sl];if(Wd.lk!==S.mt){E.st.material.color.set(metalCol(S.mt));E.p=0}const r=reacts(S.mt,sl)&&S.tm>0;const p=r?Math.min(1,s.tm/6):0;
   E.ct.material.opacity=p*.95;E.ct.material.color.set(sl==="Cu"?"#a8552c":sl==="Fe"?"#3a3a3e":"#7d828a");
   let col=C(SOL[sl][1]);if(r){col=col.lerp(C(S.mt==="Fe"?"#b9e0a8":"#d6e6f2"),Math.min(1,s.tm/10))}E.tb.mat.color.lerp(col,Math.min(1,dt*4))});Wd.lk=S.mt},
 challenges:[{t:"ضعي الخارصين واتركيه 6 دقائق",test:s=>s.mt==="Zn"&&s.tm>=6},{t:"جرّبي الفلزات الأربعة",test:(s,h)=>h.mt.size>=4},{t:"جدي الفلز الذي يتفاعل في ثلاثة أنابيب",test:s=>s.mt==="Mg"&&s.tm>0},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أستقصي حلول فلز محلّ فلز آخر في محلول أحد أملاحه، وأرتّب الفلزات حسب نشاطها.",mats:"4 أنابيب اختبار، ورق صنفرة، أشرطة Mg وZn وFe وCu، محاليل 0.1M من CuSO₄ وMgSO₄ وZnSO₄ وFeSO₄، حامل أنابيب.",
  steps:["اختاري الفلز الذي تضعين منه شريطًا في كل أنبوب.","حرّكي الزمن وراقبي سطح الشريط ولون المحلول.","كرّري للفلزات الأربعة وسجّلي النتائج في جدول (✔ / ✘)."],
  questions:[{q:"لماذا تغيّر لون محلول كبريتات النحاس الأزرق عند وضع الخارصين فيه؟",a:"لأنّ الخارصين أنشط من النحاس فيحلّ محلّه، فتقلّ أيونات Cu²⁺ الزرقاء ويترسّب النحاس البنّي."},{q:"رتّبي الفلزات الأربعة حسب نشاطها.",a:"Mg > Zn > Fe > Cu."},{q:"هل يتفاعل النحاس مع محلول كبريتات الخارصين؟ لماذا؟",a:"لا؛ لأنّ النحاس أقل نشاطًا من الخارصين."}],
  concl:"يحلّ الفلز الأنشط محلّ الفلز الأقل نشاطًا في محاليل مركّباته، وبذلك نرتّب الفلزات في سلسلة النشاط الكيميائي."}});

/* ===== 4) صدأ الحديد وإزالته ===== */
const RC=[["هواء وماء",.6,"#e6f2fb"],["هواء جاف",0,"#ffffff"],["ماء مغلي وطبقة زيت",.03,"#f4e9b8"],["ماء مالح",1,"#e3efe8"],["مسمار مجلفن في ماء",0,"#e6f2fb"]];
const RM={b:["عجينة كربونات الصوديوم الهيدروجينية",.75],o:["نصف بصلة",.45],a:["ورق ألمنيوم مبلّل",.9]};
VLab.reg({sem:2,id:"c9-rust3d",three:1,icon:"🧲",grade:G1,subject:"الكيمياء",unit:U3,src:"كتاب الأنشطة ص8",
 title:"صدأ الحديد وطرائق إزالته",question:"ما الظروف التي يصدأ فيها الحديد؟ وكيف نزيل الصدأ ونحمي الحديد منه؟",view:{th:0,ph:1.22,r:3.3,min:2,max:6},target:[0,.5,0],dyn:1,
 vars:[{k:"md",label:"النشاط",type:"seg",val:"r",c:"#7A1F2E",opts:[["r","ظروف الصدأ"],["x","إزالة الصدأ (إثرائي)"]]},
  {k:"d",label:"عدد الأيام",unit:"يوم",min:0,max:7,step:1,val:0,c:"#2b7bd6",ticks:[0,2,4,7],hide:s=>s.md!=="r"},
  {k:"m",label:"طريقة الإزالة",type:"seg",val:"b",c:"#B8902A",opts:Object.keys(RM).map(k=>[k,RM[k][0]]),hide:s=>s.md!=="x"},
  {k:"rb",label:"زمن الفرك",unit:"دقيقة",min:0,max:10,step:1,val:0,c:"#2f8f5b",ticks:[0,5,10],hide:s=>s.md!=="x"}],
 read(s){if(s.md==="r")return RC.map(([n,r])=>{const p=Math.min(1,r*s.d/5);return{label:n,val:p<.05?"لا صدأ":p<.4?"صدأ خفيف":"صدأ واضح"}});const left=Math.max(0,1-RM[s.m][1]*s.rb/8);return[{label:"الطريقة",val:RM[s.m][0]},{label:"الصدأ المتبقّي",val:(left*100).toFixed(0),unit:"%"},{label:"التقييم",val:left<.2?"فعّالة جدًّا":left<.55?"متوسطة الفاعلية":"تحتاج وقتًا أطول"}]},
 build(c,S){const{scene}=c;const Wd={};Wd.r=new T.Group();scene.add(Wd.r);const R=rack(scene,5,2.4,.5);Wd.rk=R;
  Wd.n=RC.map(([nm,r,col],i)=>{const x=-.96+i*.48;const tb=V3.tube({r:.09,h:.85,level:i===1?0:i===2?.55:.5,color:col});tb.mat.opacity=.5;tb.g.position.set(x,.05,0);Wd.r.add(tb.g);
   const nail=new T.Group();const sh=new T.Mesh(new T.CylinderGeometry(.012,.012,.6,12),new T.MeshStandardMaterial({color:i===4?"#c9ccd3":"#8a8d94",metalness:.8,roughness:.35}));const hd=new T.Mesh(new T.CylinderGeometry(.03,.03,.012,16),sh.material);hd.position.y=.3;const tp=new T.Mesh(new T.ConeGeometry(.012,.05,12),sh.material);tp.rotation.x=Math.PI;tp.position.y=-.32;nail.add(sh,hd,tp);nail.position.set(0,.42,0);nail.rotation.z=.12;tb.g.add(nail);
   if(i===2){const oil=new T.Mesh(new T.CylinderGeometry(.078,.078,.04,24),M.liquid("#e8c45a"));oil.position.y=.5;tb.g.add(oil)}
   if(i===1){const cc=new T.Mesh(new T.DodecahedronGeometry(.04,0),M.std("#fff"));cc.position.y=.06;tb.g.add(cc)}
   const l=lbl(Wd.r,nm,x,1.05+(i%2)*.14,0,24,.5);return{mat:sh.material,r,i}});
  Wd.x=new T.Group();scene.add(Wd.x);Wd.sk=[0,1,2].map(i=>{const m=new T.Mesh(new T.CylinderGeometry(.02,.02,1.4,12),new T.MeshStandardMaterial({color:"#8a4b22",metalness:.4,roughness:.95}));m.rotation.z=Math.PI/2;m.position.set(0,.12,-.3+i*.3);Wd.x.add(m);return m});
  Wd.tool=new T.Mesh(new T.BoxGeometry(.22,.08,.12),M.std("#f3e9d2",{roughness:1}));Wd.x.add(Wd.tool);return Wd},
 update(c,Wd,s,t,dt,S){const rr=S.md==="r";Wd.r.visible=Wd.rk.visible=rr;Wd.x.visible=!rr;
  if(rr)Wd.n.forEach(N=>{const p=Math.min(1,N.r*s.d/5);const base=C(N.i===4?"#c9ccd3":"#8a8d94");N.mat.color.copy(base.lerp(C("#9a4a1c"),p));N.mat.metalness=.8-.6*p;N.mat.roughness=.35+.6*p});
  else{const left=Math.max(0,1-RM[S.m][1]*s.rb/8);Wd.sk.forEach((m,i)=>{const L=i===1?left:1;m.material.color.copy(C("#8a8d94").lerp(C("#8a4b22"),L));m.material.metalness=.85-.45*L;m.material.roughness=.3+.65*L});
   Wd.tool.material.color.set(S.m==="b"?"#f3f3ee":S.m==="o"?"#e9d8a6":"#d6d9de");Wd.tool.position.set(Math.sin(t*6)*.4*(S.rb>0?1:0),.18,0)}},
 challenges:[{t:"راقبي المسامير 7 أيام",test:s=>s.md==="r"&&s.d>=7},{t:"راقبي المسامير 3 أيام وسجّلي",test:(s,h,r)=>s.md==="r"&&s.d>=3&&r.length>=1},{t:"جرّبي طرائق الإزالة الثلاث",test:(s,h)=>s.md==="x"&&h.m.size>=3&&s.rb>0},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أستقصي ظروف صدأ الحديد وطرائق إزالة الصدأ وحماية الحديد منه.",mats:"مسامير حديد، أنابيب اختبار، ماء، ماء مالح، زيت، كلوريد الكالسيوم (مجفّف)، مسمار مجلفن؛ كربونات الصوديوم الهيدروجينية، بصل، ورق ألمنيوم، أدوات حديدية صدئة.",
  steps:["في «ظروف الصدأ» حرّكي الأيام وراقبي المسامير الخمسة.","سجّلي الظرف الذي صدأ فيه المسمار أسرع، والظرف الذي لم يصدأ فيه.","في «إزالة الصدأ» اختاري الطريقة وحرّكي زمن الفرك وقارني الصدأ المتبقّي."],
  questions:[{q:"ما شرطا صدأ الحديد؟",a:"وجود الأكسجين والماء معًا."},{q:"لماذا لم يصدأ المسمار في الهواء الجاف وتحت الزيت؟",a:"في الهواء الجاف لا يوجد ماء، وتحت الزيت مع الماء المغلي لا يوجد أكسجين."},{q:"لماذا لا يصدأ المسمار المجلفن؟",a:"لأنّ طبقة الخارصين الأنشط تحميه، فتتأكسد بدلًا منه."},{q:"أيّ طرائق الإزالة كانت أكثر فاعلية؟",a:"ورق الألمنيوم المبلّل ثم عجينة كربونات الصوديوم الهيدروجينية، ثم البصل."}],
  concl:"يصدأ الحديد بوجود الأكسجين والماء ويتسارع بالأملاح، ونحميه بالطلاء والزيت والجلفنة."}});

/* ===== 5) الخلايا الجلفانية وبطارية الليمون ===== */
const EV={Mg:2.71,Al:2.0,Zn:1.10,Pb:.47,Cu:0};const EN={Mg:"المغنيسيوم",Al:"الألمنيوم",Zn:"الخارصين",Pb:"الرصاص",Cu:"النحاس"};
VLab.reg({sem:2,id:"c9-galvanic3d",three:1,icon:"🍋",grade:G1,subject:"الكيمياء",unit:U4,src:"كتاب الأنشطة ص15",
 title:"الخلايا الجلفانية وبطارية الليمون",question:"كيف نحصل على تيار كهربائي من تفاعل كيميائي؟ وما الذي يحدّد مقدار فرق الجهد؟",view:{th:0,ph:1.2,r:3.4,min:2,max:6},target:[0,.5,0],dyn:1,
 vars:[{k:"md",label:"الخلية",type:"seg",val:"c",c:"#7A1F2E",opts:[["l","بطارية الليمون"],["c","خلية في محلول كبريتات النحاس"]]},
  {k:"mt",label:"الفلز الثاني (مع النحاس)",type:"seg",val:"Zn",c:"#2b7bd6",opts:Object.keys(EV).map(k=>[k,EN[k]+" "+k])},
  {k:"n",label:"عدد الليمونات (على التوالي)",unit:"",min:1,max:4,step:1,val:1,c:"#e8b04a",ticks:[1,2,3,4],hide:s=>s.md!=="l"}],
 read(s){const E=EV[s.mt]*(s.md==="l"?.82*s.n:1);return[{label:"فرق الجهد (قراءة الفولتميتر)",val:E.toFixed(2),unit:"V"},{label:"المصعد (−): يحدث التأكسد",val:s.mt==="Cu"?"لا يوجد":EN[s.mt]+": "+s.mt+" → "+s.mt+({Mg:"²⁺ + 2e⁻",Al:"³⁺ + 3e⁻",Zn:"²⁺ + 2e⁻",Pb:"²⁺ + 2e⁻"})[s.mt]},{label:"المهبط (+): يحدث الاختزال",val:s.mt==="Cu"?"لا يوجد":s.md==="l"?"على النحاس: 2H⁺ + 2e⁻ → H₂":"Cu²⁺ + 2e⁻ → Cu"},{label:"اتجاه الإلكترونات",val:s.mt==="Cu"?"لا تيار (فلزّان متماثلان)":"من "+EN[s.mt]+" إلى النحاس عبر السلك"},{label:"مصباح LED",val:E>1.6?"يضيء ✔":"لا يضيء (الجهد غير كافٍ)"}]},
 build(c,S){const{scene}=c;const Wd={};
  Wd.c=new T.Group();scene.add(Wd.c);Wd.bk=V3.beaker({r:.42,h:.75,level:.7,color:"#3f8ee0"});Wd.c.add(Wd.bk.g);Wd.cu=strip("Cu",.12,.8,.015);Wd.cu.position.set(.2,.55,0);Wd.c.add(Wd.cu);Wd.m2=strip("Zn",.12,.8,.015);Wd.m2.position.set(-.2,.55,0);Wd.c.add(Wd.m2);
  Wd.l=new T.Group();scene.add(Wd.l);Wd.lem=[];for(let i=0;i<4;i++){const g=new T.Group();g.position.set(-.9+i*.6,.22,0);Wd.l.add(g);const lm=new T.Mesh(new T.SphereGeometry(.2,40,30),new T.MeshPhysicalMaterial({color:"#f4d03f",roughness:.55,clearcoat:.3,map:V3.canvasTex(256,128,(x,w,h)=>{x.fillStyle="#f4d03f";x.fillRect(0,0,w,h);for(let k=0;k<1500;k++){x.fillStyle=`rgba(${190+Math.random()*40|0},${150+Math.random()*40|0},20,.35)`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,1+Math.random()*1.5,0,7);x.fill()}})}));lm.scale.set(1.35,1,1);g.add(lm);
   const a=strip("Zn",.06,.3,.01);a.position.set(-.1,.18,0);g.add(a);const b=strip("Cu",.06,.3,.01);b.position.set(.1,.18,0);g.add(b);Wd.lem.push({g,a})}
  // الفولتميتر والمصباح
  const vm=new T.Group();vm.position.set(0,.0,-.7);scene.add(vm);const box=new T.Mesh(new T.BoxGeometry(.6,.36,.18),M.std("#f0b429",{roughness:.4}));box.position.y=.2;vm.add(box);Wd.scr=screen(vm,.42,.16,0,.24,.091,"#bfe7c0","#1d3b0a");
  Wd.bulb=new T.Mesh(new T.SphereGeometry(.08,24,18),new T.MeshStandardMaterial({color:"#fff8e0",emissive:"#ffcf4a",emissiveIntensity:0,transparent:true,opacity:.85}));Wd.bulb.position.set(.75,.32,-.6);scene.add(Wd.bulb);const bs=new T.Mesh(new T.CylinderGeometry(.045,.055,.12,16),M.metal());bs.position.set(.75,.2,-.6);scene.add(bs);
  Wd.lamp=new T.PointLight("#ffcf4a",0,2.5);Wd.lamp.position.set(.75,.4,-.6);scene.add(Wd.lamp);
  Wd.e=[];const eg=new T.SphereGeometry(.018,10,8);for(let i=0;i<10;i++){const m=new T.Mesh(eg,M.glow("#3fd0ff",1));scene.add(m);Wd.e.push(m)}
  Wd.wl=null;Wd.lk="";Wd.al=lbl(scene,"",0,1.25,0,28,.6);Wd.cl=lbl(scene,"",0,1.25,0,28,.6);return Wd},
 update(c,Wd,s,t,dt,S){const cell=S.md==="c";Wd.c.visible=cell;Wd.l.visible=!cell;Wd.lem.forEach((L,i)=>{L.g.visible=i<S.n;L.a.material.color.set(metalCol(S.mt))});Wd.m2.material.color.set(metalCol(S.mt));
  const E=EV[S.mt]*(cell?1:.82*S.n);Wd.scr.set(E.toFixed(2)+" V");const I=E>1.6?clamp((E-1.2)/1.2,.4,1):0;Wd.bulb.material.emissiveIntensity=I*2.4;Wd.lamp.intensity=I*1.4;
  const key=S.md+"|"+S.n+"|"+S.mt;let pts;if(cell){pts=[[-.2,.98,0],[-.3,1.2,-.3],[-.15,.4,-.62],[.15,.4,-.62],[.5,.55,-.6],[.75,.4,-.6],[.6,1.2,-.3],[.2,.98,0]]}else{const xa=-.9-.1,xb=-.9+(S.n-1)*.6+.1;pts=[[xa,.4,0],[xa-.1,.6,-.3],[-.15,.4,-.62],[.15,.4,-.62],[.5,.55,-.6],[.75,.4,-.6],[xb+.2,.6,-.3],[xb,.4,0]]}
  if(key!==Wd.lk){Wd.lk=key;if(Wd.wl)c.scene.remove(Wd.wl);Wd.curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));Wd.wl=new T.Mesh(new T.TubeGeometry(Wd.curve,80,.01,6),M.std("#d84a3a",{roughness:.5}));c.scene.add(Wd.wl);
   Wd.al=relabel(c.scene,Wd.al,S.mt==="Cu"?"":"المصعد (−)",28,.6);Wd.cl=relabel(c.scene,Wd.cl,S.mt==="Cu"?"":"المهبط (+)",28,.6);
   if(cell){Wd.al.position.set(-.45,1.15,0);Wd.cl.position.set(.45,1.15,0)}else{Wd.al.position.set(-1.05,.75,.1);Wd.cl.position.set(-.9+(S.n-1)*.6+.25,.75,.1)}}
  if(Wd.lw2!==S.n+"|"+S.md){Wd.lw2=S.n+"|"+S.md;(Wd.lws||[]).forEach(w=>c.scene.remove(w));Wd.lws=[];if(!cell)for(let i=0;i<S.n-1;i++){const w=tubeLine([[-.8+i*.6,.4,0],[-.6+i*.6,.58,0],[-.4+i*.6,.4,0]],.008,M.std("#d84a3a",{roughness:.5}));c.scene.add(w);Wd.lws.push(w)}}
  Wd.e.forEach((m,i)=>{m.visible=E>.05;if(m.visible){const u=((t*.12*(.5+E)+i/10)%1);m.position.copy(Wd.curve.getPointAt(u))}})},
 challenges:[{t:"أضيئي مصباح LED ببطارية الليمون",test:s=>s.md==="l"&&EV[s.mt]*.82*s.n>1.6},{t:"قارني الخلايا الثلاث Pb وAl وMg",test:(s,h)=>s.md==="c"&&h.mt.has("Pb")&&h.mt.has("Al")&&h.mt.has("Mg")},{t:"جدي أكبر فرق جهد",test:s=>s.md==="c"&&s.mt==="Mg"},{t:"جرّبي فلزّين متماثلين",test:s=>s.mt==="Cu"},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أكوّن بطارية الليمون وخلايا جلفانية، وأستقصي العلاقة بين موقع الفلزّين في سلسلة النشاط وفرق الجهد.",mats:"ليمون، صفائح Zn وCu وPb وAl وشريط Mg، محلول CuSO₄ 1M، فولتميتر، أسلاك، مصباح صغير، كؤوس 200 mL.",
  steps:["في «بطارية الليمون» اختاري الخارصين وزيدي عدد الليمونات وراقبي الجهد والمصباح.","في «الخلية» اختاري Pb ثم Al ثم Mg مع النحاس، وسجّلي فرق الجهد.","جرّبي النحاس مع النحاس ولاحظي القراءة.","راقبي اتجاه حركة الإلكترونات في السلك."],
  questions:[{q:"أيّ الخلايا أعطت أكبر فرق جهد؟ ولماذا؟",a:"خلية Mg–Cu؛ لأنّ المغنيسيوم أبعد الفلزات عن النحاس في سلسلة النشاط."},{q:"لماذا لم يتولّد جهد عند استخدام فلزّين متماثلين؟",a:"لأنّه لا يوجد فرق في الميل لفقد الإلكترونات، فلا يحدث تأكسد واختزال تلقائي."},{q:"ما مصدر الطاقة في بطارية الليمون؟",a:"تفاعل تأكسد الخارصين واختزال أيونات الهيدروجين الحمضية على النحاس؛ تتحوّل الطاقة الكيميائية إلى كهربائية."},{q:"لماذا زاد الجهد بزيادة عدد الليمونات؟",a:"لأنّ الخلايا موصولة على التوالي فتُجمع فروق جهدها."}],
  concl:"تحوّل الخلية الجلفانية الطاقة الكيميائية إلى كهربائية، ويزداد فرق جهدها بزيادة البعد بين الفلزّين في سلسلة النشاط."}});

/* ===== 6) التحليل الكهربائي: يوديد البوتاسيوم والماء ===== */
VLab.reg({sem:2,id:"c9-electro3d",three:1,icon:"⚡",grade:G1,subject:"الكيمياء",unit:U4,src:"كتاب الأنشطة ص17",
 title:"التحليل الكهربائي لمحلول KI وللماء",question:"ما الذي يتكوّن عند كلّ قطب عند تمرير تيار كهربائي في محلول كهرلي؟",view:{th:0,ph:1.25,r:3.4,min:2,max:6},target:[0,.75,0],dyn:1,
 vars:[{k:"md",label:"المحلول",type:"seg",val:"k",c:"#7A1F2E",opts:[["k","يوديد البوتاسيوم KI + فينولفثالين"],["w","ماء + قطرات H₂SO₄ (جهاز هوفمان)"]]},
  {k:"tm",label:"زمن التحليل",unit:"دقيقة",min:0,max:10,step:1,val:0,c:"#2b7bd6",ticks:[0,5,10]},
  {k:"sp",label:"اختبار الغاز",type:"seg",val:0,c:"#e8a33b",opts:[[0,"دون اختبار"],[1,"عود مشتعل عند المهبط"],[2,"عود متوهّج عند المصعد"]],hide:s=>s.md!=="w"}],
 read(s){if(s.md==="k")return[{label:"عند المصعد (+)",val:s.tm?"لون بنّي مصفرّ: يود I₂ (2I⁻ → I₂ + 2e⁻)":"—"},{label:"عند المهبط (−)",val:s.tm?"فقاعات H₂ ولون زهري (تكوّن OH⁻)":"—"},{label:"لماذا الزهري؟",val:s.tm?"الفينولفثالين يتلوّن بالزهري في الوسط القاعدي":"—"}];
  const h=s.tm*2.4,o=s.tm*1.2;return[{label:"حجم الهيدروجين (المهبط)",val:h.toFixed(1),unit:"mL"},{label:"حجم الأكسجين (المصعد)",val:o.toFixed(1),unit:"mL"},{label:"النسبة H₂ : O₂",val:s.tm?"2 : 1":"—"},{label:"نتيجة الاختبار",val:s.sp===1&&s.tm?"فرقعة: هيدروجين":s.sp===2&&s.tm?"يتوهّج العود ويشتعل: أكسجين":"—"}]},
 build(c,S){const{scene}=c;const Wd={};
  // أنبوب U
  Wd.k=new T.Group();scene.add(Wd.k);const up=[[-.3,1.1,0],[-.3,.35,0],[-.25,.18,0],[0,.12,0],[.25,.18,0],[.3,.35,0],[.3,1.1,0]];const ut=tubeLine(up,.085,M.glass(),80);Wd.k.add(ut);
  const arm=(x,col)=>{const m=new T.Mesh(new T.CylinderGeometry(.072,.072,.62,28),M.liquid(col));m.position.set(x,.68,0);m.renderOrder=3;Wd.k.add(m);return m};Wd.aL=arm(-.3,"#eef3f6");Wd.aR=arm(.3,"#eef3f6");
  const bot=tubeLine(up.slice(1,6),.07,M.liquid("#eef3f6"),40);bot.renderOrder=3;Wd.k.add(bot);
  [-.3,.3].forEach(x=>{const r=new T.Mesh(new T.CylinderGeometry(.018,.018,.75,12),M.std("#2b2b30",{roughness:.85}));r.position.set(x,.85,0);Wd.k.add(r)});
  Wd.kb=V3.bubbles(Wd.k,24,.03,.5,"#ffffff");Wd.kb.im.position.set(-.3,.4,0);
  lbl(Wd.k,"المهبط (−)",-.45,1.35,0,28,.6);lbl(Wd.k,"المصعد (+)",.45,1.35,0,28,.6);
  // هوفمان
  Wd.w=new T.Group();scene.add(Wd.w);Wd.col=[-.35,.35].map((x,i)=>{const tb=new T.Mesh(new T.CylinderGeometry(.08,.08,1.3,28,1,true),M.glass());tb.position.set(x,.85,0);Wd.w.add(tb);const lq=new T.Mesh(new T.CylinderGeometry(.072,.072,1,28),M.liquid("#e6f2fb"));lq.renderOrder=3;Wd.w.add(lq);
   const el=new T.Mesh(new T.CylinderGeometry(.012,.012,.18,10),M.metal("#c9ccd3"));el.position.set(x,.28,0);Wd.w.add(el);const vl=new T.Mesh(new T.CylinderGeometry(.03,.03,.08,12),M.std("#30343c"));vl.position.set(x,1.54,0);Wd.w.add(vl);return{lq,x}});
  const mid=new T.Mesh(new T.CylinderGeometry(.06,.06,1.4,24,1,true),M.glass());mid.position.set(0,.95,-.05);Wd.w.add(mid);const bulb=new T.Mesh(new T.SphereGeometry(.14,24,18),M.glass());bulb.position.set(0,1.72,-.05);Wd.w.add(bulb);
  const brg=tubeLine([[-.35,.22,0],[0,.18,-.05],[.35,.22,0]],.05,M.glass(),30);Wd.w.add(brg);Wd.hb=[-.35,.35].map(x=>{const b=V3.bubbles(Wd.w,18,.03,.9,"#ffffff");b.im.position.set(x,.32,0);return b});
  lbl(Wd.w,"H₂ (−)",-.35,1.7,0,30,.6);lbl(Wd.w,"O₂ (+)",.35,1.7,0,30,.6);
  // البطارية
  const bt=new T.Mesh(new T.BoxGeometry(.42,.26,.26),M.std("#30343c",{roughness:.4}));bt.position.set(1.0,.13,.2);scene.add(bt);Wd.bs=screen(bt,.3,.1,0,.05,.131);Wd.bs.set("6 V");
  Wd.spl=new T.Group();scene.add(Wd.spl);const st=new T.Mesh(new T.CylinderGeometry(.008,.008,.45,8),M.std("#d9b77a"));st.rotation.z=.8;Wd.spl.add(st);Wd.fl=new T.Mesh(new T.SphereGeometry(.03,12,10),M.glow("#ffb02e",1));Wd.fl.position.set(-.16,-.16,0);Wd.fl.scale.set(.8,1.6,.8);Wd.spl.add(Wd.fl);
  Wd.pop=lbl(scene,"",0,1.95,0,36,.75);Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){const k=S.md==="k";Wd.k.visible=k;Wd.w.visible=!k;const p=Math.min(1,s.tm/8);
  if(k){Wd.aR.material.color.copy(C("#eef3f6").lerp(C("#b4651c"),p*.95));Wd.aL.material.color.copy(C("#eef3f6").lerp(C("#ff4fa3"),p*.85));Wd.kb.on=S.tm>0;Wd.kb.update(dt*.6,.55)}
  else{const vh=s.tm*2.4,vo=s.tm*1.2;[vh,vo].forEach((v,i)=>{const gas=Math.min(1.1,v/24*1.1);const L=1.25-gas;const E=Wd.col[i];E.lq.scale.y=L;E.lq.position.set(E.x,.22+L/2,0);Wd.hb[i].on=S.tm>0;Wd.hb[i].update(dt*(i?.4:.7),L)})}
  Wd.spl.visible=!k&&S.sp>0;if(Wd.spl.visible){const x=S.sp===1?-.35:.35;Wd.spl.position.set(x+.16,1.78,0);Wd.fl.material.color.set(S.sp===1?"#ffb02e":"#ff5a1a");Wd.fl.scale.y=(S.sp===2&&S.tm?2.2:1.4)+Math.sin(t*14)*.2}
  const msg=!k&&S.tm&&S.sp?(S.sp===1?"💥 فرقعة: H₂":"🔥 اشتعل العود: O₂"):"";if(msg!==Wd.lk){Wd.lk=msg;Wd.pop=relabel(c.scene,Wd.pop,msg||" ",36,.75)}Wd.pop.visible=!!msg},
 challenges:[{t:"حلّلي محلول KI ولاحظي اللونين",test:s=>s.md==="k"&&s.tm>=5},{t:"حلّلي الماء 10 دقائق",test:s=>s.md==="w"&&s.tm>=10},{t:"اكشفي عن الغازين",test:(s,h)=>s.md==="w"&&h.sp.has(1)&&h.sp.has(2)&&s.tm>0},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أستقصي نواتج التحليل الكهربائي لمحلول يوديد البوتاسيوم وللماء.",mats:"محلول KI 1M، فينولفثالين، أنبوب U، قطبا غرافيت، بطارية 6V، أسلاك؛ جهاز هوفمان، ماء، حمض H₂SO₄، أعواد ثقاب.",
  steps:["اختاري محلول KI وحرّكي الزمن، وراقبي لون المحلول عند كل قطب.","اختاري جهاز هوفمان وحرّكي الزمن، وقارني حجمي الغازين.","اكشفي عن الغاز عند المهبط بعود مشتعل، وعند المصعد بعود متوهّج."],
  questions:[{q:"ما سبب اللون البنّي عند المصعد في تحليل KI؟",a:"تأكسد أيونات اليوديد إلى يود: 2I⁻ → I₂ + 2e⁻."},{q:"لماذا تلوّن المحلول حول المهبط باللون الزهري؟",a:"لأنّ اختزال الماء عند المهبط ينتج غاز الهيدروجين وأيونات OH⁻ فيصبح الوسط قاعديًّا ويتلوّن الفينولفثالين."},{q:"لماذا كان حجم الهيدروجين ضعف حجم الأكسجين؟",a:"لأنّ جزيء الماء H₂O يحوي ذرّتي هيدروجين لكل ذرّة أكسجين: 2H₂O → 2H₂ + O₂."},{q:"لماذا نضيف قطرات من حمض الكبريتيك إلى الماء؟",a:"لزيادة توصيل الماء للكهرباء، فالماء النقي ضعيف التوصيل."}],
  concl:"في خلية التحليل الكهربائي يحدث التأكسد عند المصعد والاختزال عند المهبط، وتتحوّل الطاقة الكهربائية إلى طاقة كيميائية."}});
})();
