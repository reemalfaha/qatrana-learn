/* تجارب الفصل الدراسي الثاني — الصف التاسع — المختبر الافتراضي
   الفيزياء · الكيمياء · علوم الأرض · العلوم الحياتية
   تصميمُ المنصّة وتنفيذُها: نوال بني عطية */
(function(){
const {W,H,g}=VLab;const {rr,card,label}=g;const GY=468;
const T=window.THREE,V3=window.VLab3D||{},M=V3.MAT||{};
const C=c=>new T.Color(c);
const lbl=(scene,t,x,y,z,sz=32,k=1)=>{const l=V3.label(t,{size:sz});l.scale.multiplyScalar(k);l.position.set(x,y,z);scene.add(l);return l};
const relabel=(scene,old,t,sz=32,k=1)=>{const par=old.parent||scene,p=old.position.clone();par.remove(old);old.material.map&&old.material.map.dispose();return lbl(par,t,p.x,p.y,p.z,sz,k)};
const tubeLine=(pts,r,mat,seg)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new T.Vector3(...p))),seg||Math.max(8,pts.length*10),r,8),mat);
const D=Math.PI/180;const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ltr=(c,f)=>{c.save();c.direction="ltr";f();c.restore()};
const G1="الصف التاسع";
/* شاشة رقمية لجهاز قياس */
function screen(parent,w,h,x,y,z,bg="#0e1a2a",fg="#7ad0ff"){const tex=V3.canvasTex(256,96,()=>{});const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,toneMapped:false}));m.position.set(x,y,z);parent.add(m);
 let last=null;return{m,set(t){if(t===last)return;last=t;const c=tex._x;c.fillStyle=bg;c.fillRect(0,0,256,96);c.fillStyle=fg;c.font="800 50px monospace";c.textAlign="center";c.textBaseline="middle";c.direction="ltr";c.fillText(t,128,52);tex.needsUpdate=true}}}
/* شعاع ضوئي متوهّج */
function beam(scene,col="#ff4d4d"){const core=new T.Mesh(new T.CylinderGeometry(.008,.008,1,8),M.glow("#fff6f0",.95));const halo=new T.Mesh(new T.CylinderGeometry(.022,.022,1,10),M.glow(col,.5));core.renderOrder=halo.renderOrder=30;scene.add(core,halo);
 const up=new T.Vector3(0,1,0);return{set(a,b,vis=true,op=1){core.visible=halo.visible=vis&&a.distanceTo(b)>.002;if(!core.visible)return;const d=b.clone().sub(a),L=d.length();[core,halo].forEach(m=>{m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(up,d.normalize())});core.material.opacity=.95*op;halo.material.opacity=.5*op}}}
function rack(scene,n,w=2.2,y=.45){const R=new T.Group();const top=new T.Mesh(new T.BoxGeometry(w,.06,.42),M.std("#8a5a36",{roughness:.6}));top.position.y=y;R.add(top);const b=top.clone();b.position.y=.04;R.add(b);
 [-w/2+.05,w/2-.05].forEach(x=>{const p=new T.Mesh(new T.BoxGeometry(.06,y,.42),M.std("#7a4f30"));p.position.set(x,y/2,0);R.add(p)});scene.add(R);return R}
function metalCol(k){return{Cu:"#c96f3b",Mg:"#c9ccd3",Zn:"#9aa3ad",Fe:"#7d7f86",Ca:"#d9d2c0",Al:"#d6d9de",Pb:"#6f7480",Au:"#e8c25a"}[k]||"#aaa"}

/* =====================================================================
   الفيزياء — الوحدة 4: ميكانيكا الموائع
   ===================================================================== */
const LQ={w:["ماء",1000,"#7fc4ff"],s:["ماء مالح",1200,"#9fd8e8"],o:["زيت",800,"#e8c45a"]};
/* 1) ضغط الماء وضغط الهواء (الاستهلالية) */
VLab.reg({sem:2,id:"p9-airwater3d",three:1,icon:"🎈",grade:G1,subject:"الفيزياء",unit:"الوحدة 4: ميكانيكا الموائع",src:"كتاب الأنشطة ص4",
 title:"ضغط الماء وضغط الهواء",question:"هل للماء ضغط؟ وهل للهواء ضغط؟ كيف نستدلّ على ذلك؟",view:{th:.15,ph:1.3,r:3.6,min:2,max:6},target:[0,.8,0],dyn:1,
 vars:[{k:"m",label:"النشاط",type:"seg",val:"t",c:"#7A1F2E",opts:[["t","الأنبوب والبالون"],["c","الكأس المقلوبة"]]},
  {k:"h",label:"ارتفاع الماء في الأنبوب",unit:"cm",min:0,max:40,step:1,val:0,c:"#2b7bd6",ticks:[0,10,20,30,40],hide:s=>s.m!=="t"},
  {k:"cd",label:"قطعة الكرتون",type:"seg",val:1,c:"#B8902A",opts:[[1,"بوجود الكرتون"],[0,"بلا كرتون"]],hide:s=>s.m!=="c"},
  {k:"fl",label:"الكأس",type:"seg",val:0,c:"#2f8f5b",opts:[[0,"قائمة"],[1,"مقلوبة"]],hide:s=>s.m!=="c"}],
 read(s){if(s.m==="t"){const P=1000*9.8*s.h/100;return[{label:"عمق الماء فوق البالون",val:s.h.toFixed(0),unit:"cm"},{label:"ضغط الماء على البالون",val:P.toFixed(0),unit:"Pa"},{label:"حالة البالون",val:s.h<2?"غير منتفخ":s.h<20?"ينتفخ قليلًا":"منتفخ كثيرًا"}]}
  const ok=s.cd===1;return[{label:"الكأس",val:s.fl?"مقلوبة":"قائمة"},{label:"ماذا يحدث؟",val:!s.fl?"اقلبي الكأس":ok?"يبقى الكرتون ملتصقًا ولا ينسكب الماء":"ينسكب الماء"},{label:"السبب",val:s.fl&&ok?"ضغط الهواء من الأسفل أكبر من ضغط الماء على الكرتون":"—"}]},
 build(c,S){const{scene}=c;const W={};
  // الأنبوب والبالون
  W.t=new T.Group();scene.add(W.t);const st=new T.Mesh(new T.CylinderGeometry(.035,.05,1.9,16),M.metal("#9aa0a8"));st.position.set(-.45,.95,0);W.t.add(st);
  const cl=new T.Mesh(new T.BoxGeometry(.5,.05,.06),M.metal("#9aa0a8"));cl.position.set(-.2,1.4,0);W.t.add(cl);
  const tb=new T.Mesh(new T.CylinderGeometry(.09,.09,1.1,40,1,true),M.glass());tb.position.set(0,1.05,0);W.t.add(tb);
  W.wat=new T.Mesh(new T.CylinderGeometry(.082,.082,1,32),M.liquid("#7fc4ff"));W.wat.renderOrder=3;W.t.add(W.wat);
  W.bal=new T.Mesh(new T.SphereGeometry(.1,40,30),new T.MeshPhysicalMaterial({color:"#e0443a",roughness:.35,clearcoat:1,clearcoatRoughness:.15,sheen:.4}));W.bal.position.set(0,.42,0);W.t.add(W.bal);
  const ring=new T.Mesh(new T.TorusGeometry(.095,.012,10,32),M.std("#f3c21f"));ring.rotation.x=Math.PI/2;ring.position.y=.5;W.t.add(ring);
  const bk=V3.beaker({r:.18,h:.35,level:.7,color:"#7fc4ff"});bk.g.position.set(.6,0,.1);W.t.add(bk.g);
  W.lt=lbl(W.t,"ضغط الماء يدفع البالون",0,1.85,0,30,.75);
  // الكأس المقلوبة
  W.c=new T.Group();scene.add(W.c);const sink=new T.Mesh(new T.BoxGeometry(1.4,.12,.9),M.metal("#c9ccd3",{roughness:.2}));sink.position.y=.06;W.c.add(sink);
  const sinkIn=new T.Mesh(new T.BoxGeometry(1.25,.1,.75),M.std("#9aa3ad",{roughness:.3}));sinkIn.position.y=.1;W.c.add(sinkIn);
  W.cup=new T.Group();W.c.add(W.cup);W.cb=V3.beaker({r:.2,h:.45,level:.9,color:"#7fc4ff"});W.cb.g.position.y=-.225;W.cup.add(W.cb.g);
  W.card=new T.Mesh(new T.BoxGeometry(.5,.01,.5),M.std("#f3e9d2",{roughness:.9}));W.card.position.y=.235;W.cup.add(W.card);W.cup.position.set(0,.8,0);
  W.drop=V3.drops(scene,"#7fc4ff",10);W.ang=0;W.spill=0;
  W.arr=[];for(let i=0;i<5;i++){const a=new T.ArrowHelper(new T.Vector3(0,1,0),new T.Vector3(-.2+i*.1,.35,0),.22,0x3fd0ff,.07,.05);W.c.add(a);W.arr.push(a)}
  W.lc=lbl(W.c,"ضغط الهواء يدفع الكرتون للأعلى",0,1.55,0,30,.75);return W},
 update(c,W,s,t,dt,S){W.t.visible=S.m==="t";W.c.visible=S.m==="c";
  if(S.m==="t"){const h=s.h/100;W.wat.visible=h>.004;W.wat.scale.set(1,Math.max(.001,h*2.4),1);W.wat.position.y=.5+h*1.2;const r=1+h*2.3;W.bal.scale.set(r,r*1.05,r);W.bal.position.y=.5-.1*r}
  else{const tgt=S.fl?Math.PI:0;W.ang+=(tgt-W.ang)*Math.min(1,dt*3);W.cup.rotation.z=W.ang;const flipped=Math.abs(W.ang-Math.PI)<.2;
   W.card.visible=S.cd===1;if(!S.fl)W.spill=0;
   if(S.fl&&S.cd===0){W.spill=Math.min(1,W.spill+dt*.6);if(Math.random()<.6)W.drop.emit((Math.random()-.5)*.25,.55,(Math.random()-.5)*.25)}
   W.cb.set(.9*(1-W.spill),"#7fc4ff");W.drop.update(dt,.12);W.arr.forEach(a=>a.visible=flipped&&S.cd===1);W.lc.visible=flipped&&S.cd===1}},
 challenges:[{t:"اجعلي البالون ينتفخ كثيرًا",test:s=>s.m==="t"&&s.h>=30},{t:"اقلبي الكأس بوجود الكرتون",test:s=>s.m==="c"&&s.fl===1&&s.cd===1},{t:"جرّبي القلب بلا كرتون",test:s=>s.m==="c"&&s.fl===1&&s.cd===0},{t:"سجّلي 3 قراءات",test:(s,h,r)=>r.length>=3}],
 notebook:{goal:"أتوصّل إلى أنّ للماء والهواء ضغطًا.",mats:"أنبوب مفتوح الطرفين، بالون، حلقة مطاطية، ماء، كأس زجاجية، قطعة كرتون.",
  steps:["اختاري «الأنبوب والبالون» وزيدي ارتفاع الماء تدريجيًّا وراقبي البالون.","سجّلي الضغط عند ثلاثة ارتفاعات.","اختاري «الكأس المقلوبة» واقلبي الكأس بوجود الكرتون ثم بدونه."],
  questions:[{q:"لماذا ينتفخ البالون أكثر بزيادة ارتفاع الماء؟",a:"لأنّ ضغط الماء على البالون يزداد بزيادة العمق (P = ρgh)."},{q:"لماذا لم يسقط الكرتون عن الكأس المقلوبة؟",a:"لأنّ ضغط الهواء الجوي المؤثّر في الكرتون من الأسفل أكبر من ضغط الماء عليه من الأعلى."},{q:"ماذا حدث بلا كرتون؟ ولماذا؟",a:"انسكب الماء؛ لأنّ الهواء يدخل الكأس فيتساوى الضغط ولا يبقى ما يحمل الماء."}],
  concl:"للماء ضغط يزداد بالعمق، وللهواء ضغط يؤثّر في جميع الاتجاهات."}});

/* 2) العوامل التي يعتمد عليها ضغط المائع: القارورة المثقوبة */
VLab.reg({sem:2,id:"p9-jets3d",three:1,icon:"⛲",grade:G1,subject:"الفيزياء",unit:"الوحدة 4: ميكانيكا الموائع",src:"كتاب الأنشطة ص6",
 title:"العوامل التي يعتمد عليها ضغط المائع",question:"كيف يتغيّر ضغط السائل بتغيّر العمق ونوع السائل؟",view:{th:-.55,ph:1.25,r:4.6,min:2.2,max:7.5},target:[.6,.7,0],
 vars:[{k:"lv",label:"ارتفاع السائل في القارورة",unit:"cm",min:5,max:30,step:1,val:26,c:"#2b7bd6",ticks:[5,15,25,30]},
  {k:"l",label:"نوع السائل",type:"seg",val:"w",c:"#B8902A",opts:Object.keys(LQ).map(k=>[k,LQ[k][0]])},
  {k:"o",label:"الثقوب المفتوحة (أو انقري الثقب)",type:"seg",val:7,c:"#7A1F2E",opts:[[7,"الثلاثة"],[1,"العلوي"],[2,"الأوسط"],[4,"السفلي"],[3,"العلوي والأوسط"],[6,"الأوسط والسفلي"],[5,"العلوي والسفلي"],[0,"مغلقة"]]}],
 read(s){const L=LQ[s.l];const hs=[22,13,4];return hs.map((hh,i)=>{const d=Math.max(0,s.lv-hh)/100;const P=L[1]*9.8*d;return{label:["الثقب العلوي","الثقب الأوسط","الثقب السفلي"][i]+" (العمق "+(d*100).toFixed(0)+" cm)",val:d>0?P.toFixed(0):"فوق السطح",unit:d>0?"Pa":""}}).concat([{label:"مدى الاندفاع الأبعد",val:(()=>{let b=-1,bi=0;hs.forEach((hh,i)=>{if(!(s.o>>i&1))return;const d=Math.max(0,s.lv-hh)/100;const R=2*Math.sqrt(d*(hh/100+.20));if(R>b){b=R;bi=i}});return b>0?["العلوي","الأوسط","السفلي"][bi]:"—"})()}])},
 tap(k,S){const b=1<<(+k);VLab.cur.set("o",(S.o^b)&7)},
 build(c,S){const{scene}=c;const Wd={};const bx=0,bh=.9,RA=.45;const blk=new T.Mesh(new T.BoxGeometry(.55,RA,.55),M.std("#8a5a36",{roughness:.7}));blk.position.set(bx,.08+RA/2,0);scene.add(blk);
  const tray=new T.Mesh(new T.BoxGeometry(2.6,.08,1.2),M.std("#30343c",{roughness:.3}));tray.position.set(.8,.04,0);scene.add(tray);
  const btl=new T.Mesh(new T.CylinderGeometry(.22,.22,bh,48,1,true),M.glass({ior:1.45}));btl.position.set(bx,.1+RA+bh/2,0);scene.add(btl);
  const neck=new T.Mesh(new T.CylinderGeometry(.08,.2,.18,32,1,true),M.glass());neck.position.set(bx,.1+RA+bh+.09,0);scene.add(neck);
  Wd.liq=new T.Mesh(new T.CylinderGeometry(.205,.205,1,48),M.liquid("#7fc4ff"));Wd.liq.renderOrder=3;scene.add(Wd.liq);
  Wd.holes=[.22,.13,.04].map((hh,i)=>{const y=.1+RA+hh*bh/.3;const m=new T.Mesh(new T.CylinderGeometry(.018,.018,.02,16),M.std("#111"));m.rotation.z=Math.PI/2;m.position.set(bx+.22,y,0);m.userData.tap=String(i);scene.add(m);c.taps.push(m);
   const tp=new T.Mesh(new T.BoxGeometry(.012,.06,.08),M.std("#f3e9d2",{roughness:.9}));tp.position.set(bx+.225,y,0);scene.add(tp);return{y,tp,hh,jet:null}});
  Wd.mat=M.liquid("#7fc4ff",{opacity:.75});
  const ruler=new T.Mesh(new T.BoxGeometry(2.4,.005,.12),M.std("#fff",{map:V3.canvasTex(1024,64,(x,w,h)=>{x.fillStyle="#f6e7b8";x.fillRect(0,0,w,h);x.fillStyle="#3b2a1a";for(let i=0;i<=60;i++){x.fillRect(i*w/60,0,2,i%5?18:34);if(i%10===0){x.font="700 26px Cairo";x.direction="ltr";x.fillText(String(i),i*w/60+4,58)}}})}));ruler.position.set(bx+1.42,.085,.32);scene.add(ruler);
  Wd.lk="";Wd.drops=V3.drops(scene,"#7fc4ff",24);Wd.tt=0;return Wd},
 update(c,Wd,s,t,dt,S){const bh=.9,RA=.45,lvY=.1+RA+s.lv/30*bh;const col=LQ[S.l][2];Wd.liq.scale.y=lvY-.1-RA;Wd.liq.position.y=.1+RA+(lvY-.1-RA)/2;Wd.liq.material.color.lerp(C(col),Math.min(1,dt*3));Wd.mat.color.copy(Wd.liq.material.color);
  const key=S.lv+"|"+S.o+"|"+S.l;if(key!==Wd.lk){Wd.lk=key;Wd.holes.forEach((H,i)=>{if(H.jet){c.scene.remove(H.jet);H.jet.geometry.dispose();H.jet=null}const open=S.o>>i&1;H.tp.visible=!open;const d=(lvY-H.y);if(!open||d<=0)return;
    const v=Math.sqrt(2*9.8*d*.35),pts=[];const y0=H.y,x0=.23;for(let k=0;k<=24;k++){const tt=k/24*Math.sqrt(2*(y0-.09)/9.8*3);const x=x0+v*tt*.9,y=y0-.5*9.8/3*tt*tt;if(y<.09){pts.push(new T.Vector3(x,.09,0));break}pts.push(new T.Vector3(x,y,0))}
    if(pts.length<2)return;H.jet=tubeLine(pts,.012+.01*Math.min(1,d*2),Wd.mat,40);H.jet.renderOrder=4;H.pts=pts;c.scene.add(H.jet)})}
  Wd.tt+=dt;if(Wd.tt>.06){Wd.tt=0;Wd.holes.forEach(H=>{if(H.jet&&H.pts){const p=H.pts[H.pts.length-1];Wd.drops.emit(p.x,.16,(Math.random()-.5)*.08)}})}Wd.drops.update(dt,.09)},
 challenges:[{t:"افتحي الثقوب الثلاثة وقارني الاندفاع",test:s=>s.o===7&&s.lv>=24},{t:"قلّلي ارتفاع السائل وراقبي",test:(s,h)=>h.lv.size>=3},{t:"قارني الماء بالماء المالح",test:(s,h)=>h.l.has("w")&&h.l.has("s")},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أستقصي العوامل التي يعتمد عليها ضغط المائع عند نقطة داخله.",mats:"ثلاث قوارير بلاستيكية متماثلة، مسمار، لاصق، مسطرة، قلم، وعاء بلاستيكي عميق.",
  steps:["افتحي الثقوب الثلاثة وقارني بُعد اندفاع الماء من كل ثقب على المسطرة.","سجّلي الضغط المحسوب عند كل ثقب من «القراءات».","غيّري ارتفاع السائل، ثم غيّري نوعه، وسجّلي الضغط في كل حالة."],
  questions:[{q:"من أيّ ثقب اندفع الماء أبعد؟ ماذا تستنتجين؟",a:"من الثقب السفلي؛ لأنّ عمقه أكبر فضغط الماء عنده أكبر، فالضغط يزداد بزيادة العمق."},{q:"كيف تغيّر الضغط عند استخدام الماء المالح؟",a:"ازداد الضغط عند العمق نفسه؛ لأنّ كثافة الماء المالح أكبر، والضغط يتناسب طرديًّا مع الكثافة."},{q:"اكتبي العلاقة التي تجمع العوامل.",a:"P = ρgh: الضغط = الكثافة × تسارع السقوط الحرّ × العمق."}],
  concl:"يزداد ضغط المائع عند نقطة داخله بزيادة عمقها وبزيادة كثافة المائع."}});

/* 3) الباروميتر: النموذج والزئبقي */
VLab.reg({sem:2,id:"p9-baro3d",three:1,icon:"🌡️",grade:G1,subject:"الفيزياء",unit:"الوحدة 4: ميكانيكا الموائع",src:"كتاب الأنشطة ص8",
 title:"أصنع نموذج باروميتر",question:"كيف يتغيّر الضغط الجوي؟ وكيف نقيسه بالباروميتر؟",view:{th:.2,ph:1.3,r:3.8,min:2,max:6.5},target:[0,.75,0],dyn:1,
 vars:[{k:"m",label:"الجهاز",type:"seg",val:"j",c:"#7A1F2E",opts:[["j","نموذج الباروميتر (وعاء وبالون)"],["h","الباروميتر الزئبقي"]]},
  {k:"a",label:"الارتفاع عن سطح البحر",unit:"m",min:-400,max:3000,step:100,val:0,c:"#2b7bd6",ticks:[-400,0,1000,2000,3000]},
  {k:"wx",label:"حالة الطقس",type:"seg",val:0,c:"#B8902A",opts:[[0,"معتدل"],[1,"منخفض جوّي (ماطر)"],[-1,"مرتفع جوّي (صحو)"]]}],
 read(s){const P=101.3*Math.exp(-s.a/8400)-s.wx*1.5;const hmm=P*1000/(13600*9.8)*1000;return[{label:"الضغط الجوي",val:P.toFixed(1),unit:"kPa"},{label:"ارتفاع عمود الزئبق",val:hmm.toFixed(0),unit:"mm Hg"},{label:"مؤشّر النموذج",val:P>101.5?"يرتفع (ضغط أعلى)":P<100.5?"ينخفض (ضغط أقل)":"في المنتصف"},{label:"المكان",val:s.a<0?"قرب البحر الميت":s.a<300?"قرب سطح البحر":s.a<1200?"عمّان تقريبًا":"جبل مرتفع"}]},
 build(c,S){const{scene}=c;const Wd={};
  Wd.j=new T.Group();scene.add(Wd.j);const jar=V3.beaker({r:.32,h:.6,level:0});Wd.j.add(jar.g);
  Wd.mem=new T.Mesh(new T.SphereGeometry(.34,40,12,0,Math.PI*2,0,Math.PI/2),new T.MeshPhysicalMaterial({color:"#e0443a",roughness:.4,clearcoat:.8}));Wd.mem.position.y=.6;Wd.mem.scale.y=.05;Wd.j.add(Wd.mem);
  const rg=new T.Mesh(new T.TorusGeometry(.33,.014,10,40),M.std("#f3c21f"));rg.rotation.x=Math.PI/2;rg.position.y=.58;Wd.j.add(rg);
  Wd.straw=new T.Group();Wd.straw.position.set(0,.62,0);Wd.j.add(Wd.straw);const sw=new T.Mesh(new T.CylinderGeometry(.012,.012,1,12),M.std("#2b7bd6",{roughness:.3}));sw.rotation.z=Math.PI/2;sw.position.x=.5;Wd.straw.add(sw);
  const tip=new T.Mesh(new T.ConeGeometry(.025,.08,12),M.std("#2b7bd6"));tip.rotation.z=-Math.PI/2;tip.position.x=1.02;Wd.straw.add(tip);
  const brd=new T.Mesh(new T.BoxGeometry(.04,1,.5),M.std("#fff",{map:V3.canvasTex(256,512,(x,w,h)=>{x.fillStyle="#fffaf0";x.fillRect(0,0,w,h);x.strokeStyle="#7A1F2E";x.lineWidth=3;for(let i=0;i<=20;i++){const y=40+i*(h-80)/20;x.beginPath();x.moveTo(w-90,y);x.lineTo(w-(i%5?60:30),y);x.stroke()}x.fillStyle="#7A1F2E";x.font="700 30px Cairo";x.textAlign="center";x.direction="rtl";x.fillText("ضغط مرتفع",w/2-20,30);x.fillText("ضغط منخفض",w/2-20,h-10)})}));brd.position.set(1.12,.62,0);brd.rotation.y=-Math.PI/2;Wd.j.add(brd);
  Wd.h=new T.Group();scene.add(Wd.h);const dish=V3.beaker({r:.3,h:.12,level:.6,color:"#c9ccd3"});Wd.h.add(dish.g);dish.liq.material=M.metal("#d9dde3",{roughness:.08});
  const tb=new T.Mesh(new T.CylinderGeometry(.04,.04,1.5,24,1,true),M.glass());tb.position.y=.8;Wd.h.add(tb);const cap=new T.Mesh(new T.SphereGeometry(.04,20,10,0,Math.PI*2,0,Math.PI/2),M.glass());cap.position.y=1.55;Wd.h.add(cap);
  Wd.hg=new T.Mesh(new T.CylinderGeometry(.034,.034,1,20),M.metal("#dfe3e8",{roughness:.06}));Wd.h.add(Wd.hg);
  const sc=new T.Mesh(new T.BoxGeometry(.12,1.5,.02),M.std("#fff",{map:V3.canvasTex(128,1024,(x,w,h)=>{x.fillStyle="#f6e7b8";x.fillRect(0,0,w,h);x.fillStyle="#3b2a1a";for(let i=0;i<=80;i++){const y=h-i*h/80;x.fillRect(0,y,i%10?30:60,3);if(i%10===0){x.font="700 22px monospace";x.fillText(String(i*10),64,y+8)}}})}));sc.position.set(-.13,.8,0);Wd.h.add(sc);
  Wd.lb=lbl(Wd.h,"",0,1.75,0,34,.8);Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){Wd.j.visible=S.m==="j";Wd.h.visible=S.m==="h";const P=101.3*Math.exp(-s.a/8400)-s.wx*1.5;
  const dp=P-101.3;Wd.mem.scale.y=clamp(.05-dp*.025,.005,.25);Wd.mem.position.y=.6;Wd.straw.rotation.z=clamp(dp*.06,-.35,.35);
  const hmm=P*1000/(13600*9.8)*1000;const L=hmm/800*1.5;Wd.hg.scale.y=L;Wd.hg.position.y=.07+L/2;
  const k=hmm.toFixed(0);if(k!==Wd.lk&&S.m==="h"){Wd.lk=k;Wd.lb=relabel(c.scene,Wd.lb,k+" mm Hg",34,.8)}},
 challenges:[{t:"اصعدي جبلًا وراقبي الزئبق",test:s=>s.m==="h"&&s.a>=2000},{t:"انزلي إلى البحر الميت",test:s=>s.a<=-300},{t:"قارني الطقس الماطر بالصحو في النموذج",test:(s,h)=>s.m==="j"&&h.wx.has(1)&&h.wx.has(-1)},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أصنع نموذجًا لقياس الضغط الجوي، وأتعرّف مبدأ الباروميتر الزئبقي.",mats:"وعاء زجاجي، ماصّة، بالون، حلقة مطاطية، صمغ، شريط لاصق، كرتون، قلم تخطيط، مقص.",
  steps:["اختاري نموذج الباروميتر وغيّري حالة الطقس، وراقبي غشاء البالون والمؤشّر.","انتقلي إلى الباروميتر الزئبقي وغيّري الارتفاع عن سطح البحر.","سجّلي الضغط وارتفاع عمود الزئبق عند 4 ارتفاعات."],
  questions:[{q:"لماذا يرتفع مؤشّر الماصّة عند زيادة الضغط الجوي؟",a:"لأنّ الضغط الخارجي الأكبر يدفع غشاء البالون إلى الداخل فيرتفع الطرف الآخر للماصّة."},{q:"لماذا يقصر عمود الزئبق عند صعود الجبل؟",a:"لأنّ الضغط الجوي يقلّ بالارتفاع، فلا يحمل إلّا عمودًا أقصر من الزئبق."},{q:"لماذا يُستخدم الزئبق في الباروميتر؟",a:"لأنّ كثافته كبيرة (13600 kg/m³) فيكون العمود قصيرًا نحو 76 cm، أمّا الماء فيحتاج نحو 10 m."}],
  concl:"يقلّ الضغط الجوي بالارتفاع عن سطح البحر ويتغيّر مع الطقس، ونقيسه بالباروميتر."}});

/* 4) الرافعة الهيدروليكية */
VLab.reg({sem:2,id:"p9-hydraulic3d",three:1,icon:"🏗️",grade:G1,subject:"الفيزياء",unit:"الوحدة 4: ميكانيكا الموائع",src:"كتاب الأنشطة ص10",
 title:"أصنع نموذج رافعة هيدروليكية",question:"كيف نرفع حملًا ثقيلًا بقوّة صغيرة باستخدام سائل محصور؟",view:{th:0,ph:1.28,r:3.8,min:2,max:6},target:[0,.7,0],
 vars:[{k:"F",label:"القوّة على المكبس الصغير",unit:"N",min:0,max:40,step:1,val:0,c:"#e04848",ticks:[0,10,20,30,40]},
  {k:"A",label:"مساحة المكبس الكبير ÷ الصغير",type:"seg",val:5,c:"#2b7bd6",opts:[[1,"1 (متساويان)"],[5,"5 أضعاف"],[10,"10 أضعاف"]]},
  {k:"m",label:"كتلة الحمل",unit:"kg",min:1,max:30,step:1,val:10,c:"#B8902A",ticks:[1,10,20,30]}],
 read(s){const F2=s.F*s.A,w=s.m*9.8;return[{label:"الضغط في السائل",val:(s.F/0.0004).toFixed(0),unit:"Pa"},{label:"القوّة على المكبس الكبير",val:F2.toFixed(0),unit:"N"},{label:"وزن الحمل",val:w.toFixed(0),unit:"N"},{label:"النتيجة",val:F2>=w&&s.F>0?"يرتفع الحمل ✔":"لا يرتفع الحمل"}]},
 build(c,S){const{scene}=c;const Wd={};const base=new T.Mesh(new T.BoxGeometry(2.4,.06,.8),M.std("#fff",{map:V3.canvasTex(256,256,(x)=>{x.fillStyle="#c9a26b";x.fillRect(0,0,256,256);for(let i=0;i<40;i++){x.fillStyle="rgba(90,60,30,.15)";x.fillRect(0,i*7,256,2)}})}));base.position.y=.03;scene.add(base);
  const syr=(x,r,h)=>{const g=new T.Group();g.position.set(x,.06,0);scene.add(g);const b=new T.Mesh(new T.CylinderGeometry(r,r,h,40,1,true),M.glass());b.position.y=h/2;g.add(b);
   const liq=new T.Mesh(new T.CylinderGeometry(r*.92,r*.92,1,32),M.liquid("#7fc4ff"));liq.renderOrder=3;g.add(liq);const pis=new T.Group();g.add(pis);const head=new T.Mesh(new T.CylinderGeometry(r*.95,r*.95,.04,32),M.std("#30343c"));pis.add(head);
   const rod=new T.Mesh(new T.CylinderGeometry(.02,.02,.5,12),M.std("#eee",{roughness:.3}));rod.position.y=.27;pis.add(rod);const top=new T.Mesh(new T.CylinderGeometry(r*.9,r*.9,.03,32),M.std("#eee"));top.position.y=.53;pis.add(top);return{g,liq,pis,h,r}};
  Wd.s=syr(-.75,.07,.8);Wd.b=syr(.65,.22,.8);
  const tub=tubeLine([[-.75,.08,0],[-.5,.08,.15],[0,.08,.2],[.4,.08,.15],[.65,.08,0]],.025,M.liquid("#7fc4ff",{opacity:.8}));scene.add(tub);
  Wd.load=new T.Mesh(new T.BoxGeometry(.38,.3,.38),M.std("#7A1F2E",{roughness:.5}));scene.add(Wd.load);Wd.ll=lbl(scene,"",.65,1.7,0,30,.7);
  Wd.hand=new T.Mesh(new T.SphereGeometry(.09,20,16),M.std("#f0c9a0",{roughness:.7}));scene.add(Wd.hand);Wd.y=0;Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){const F2=s.F*S.A,w=S.m*9.8;const tgt=F2>=w&&S.F>0?clamp((F2-w)/w*.4+.15,0,.35):0;Wd.y+=(tgt-Wd.y)*Math.min(1,dt*2.5);
  const dSmall=Wd.y*S.A*.5;Wd.s.pis.position.y=.62-clamp(dSmall,0,.45);Wd.b.pis.position.y=.25+Wd.y;
  Wd.s.liq.scale.y=Wd.s.pis.position.y;Wd.s.liq.position.y=Wd.s.pis.position.y/2;Wd.b.liq.scale.y=Wd.b.pis.position.y;Wd.b.liq.position.y=Wd.b.pis.position.y/2;
  Wd.load.position.set(.65,.06+Wd.b.pis.position.y+.55+.15,0);const sc=.7+S.m/30*.6;const kk=Math.sqrt(S.A)*.07/.22;Wd.b.g.scale.set(kk,1,kk);Wd.load.scale.set(sc*Math.max(.45,kk),sc,sc*Math.max(.45,kk));
  Wd.hand.position.set(-.75,.06+Wd.s.pis.position.y+.62+.08,0);Wd.hand.visible=S.F>0;
  const k=S.m+" kg";if(k!==Wd.lk){Wd.lk=k;Wd.ll=relabel(c.scene,Wd.ll,"الحمل "+k,30,.7)}Wd.ll.position.y=Wd.load.position.y+.35},
 challenges:[{t:"ارفعي حملًا كتلته 20 kg",test:s=>s.m>=20&&s.F*s.A>=s.m*9.8&&s.F>0},{t:"ارفعي 10 kg بأقلّ من 25 N",test:s=>s.m>=10&&s.F<25&&s.F>0&&s.F*s.A>=s.m*9.8},{t:"جرّبي المكبسين المتساويين",test:s=>s.A===1&&s.F>0},{t:"سجّلي 4 قراءات",test:(s,h,r)=>r.length>=4}],
 notebook:{goal:"أصنع نموذج نظام هيدروليكي وأفسّر عمله.",mats:"محقنان طبيّان (صغير وكبير)، أنبوب رفيع، ماء، كرتون، أعواد خشبية، لاصق.",
  steps:["اختاري نسبة مساحتي المكبسين وكتلة الحمل.","زيدي القوّة على المكبس الصغير حتى يرتفع الحمل.","سجّلي أقلّ قوّة ترفع الحمل لكل نسبة مساحات."],
  questions:[{q:"لماذا يرتفع المكبس الكبير عند الضغط على الصغير؟",a:"لأنّ الضغط ينتقل بالتساوي في السائل المحصور إلى جميع أجزائه."},{q:"كيف حصلنا على قوّة كبيرة من قوّة صغيرة؟",a:"القوّة = الضغط × المساحة، فمساحة المكبس الكبير الأكبر تعطي قوّة أكبر بالنسبة نفسها."},{q:"ما الثمن الذي ندفعه؟",a:"يتحرّك المكبس الصغير مسافة أكبر بكثير من المسافة التي يرتفعها الكبير."}],
  concl:"ينقل السائل المحصور الضغط بالتساوي، فتُنتج قوّة صغيرة على مساحة صغيرة قوّة كبيرة على مساحة كبيرة."}});

/* =====================================================================
   الفيزياء — الوحدة 5: انكسار الضوء
   ===================================================================== */
const NM={g:["زجاج",1.5],w:["ماء (حوض)",1.33],a:["أكريليك",1.49],d:["ألماس",2.42]};
function protractorTex(){return V3.canvasTex(1024,1024,(x,w,h)=>{x.fillStyle="#fffdf6";x.fillRect(0,0,w,h);const cx=w/2,cy=h/2,R=470;x.strokeStyle="#3b2a1a";x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 for(let a=0;a<360;a++){const r1=R-(a%10?14:a%30?28:40);x.lineWidth=a%10?1.5:3;x.beginPath();x.moveTo(cx+R*Math.cos(a*D),cy+R*Math.sin(a*D));x.lineTo(cx+r1*Math.cos(a*D),cy+r1*Math.sin(a*D));x.stroke();
  if(a%10===0){const v=a<=90?90-a:a<=180?a-90:a<=270?270-a:a-270;x.save();x.translate(cx+(R-62)*Math.cos(a*D),cy+(R-62)*Math.sin(a*D));x.rotate(a*D+Math.PI/2);x.fillStyle="#7A1F2E";x.font="700 24px monospace";x.textAlign="center";x.fillText(String(v),0,8);x.restore()}}
 x.strokeStyle="#2b7bd6";x.setLineDash([16,10]);x.lineWidth=3;x.beginPath();x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();x.setLineDash([]);x.strokeStyle="#999";x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.stroke();
 x.fillStyle="#2b7bd6";x.font="700 30px Cairo";x.direction="rtl";x.fillText("العمود المقام",cx+150,cy-R+80)})}
VLab.reg({sem:2,id:"p9-refract3d",three:1,icon:"🔦",grade:G1,subject:"الفيزياء",unit:"الوحدة 5: انكسار الضوء وتطبيقاته",src:"كتاب الأنشطة ص16",
 title:"انكسار الضوء وقانون سنل والانعكاس الكلي",question:"كيف ينكسر الضوء عند انتقاله بين وسطين؟ ومتى ينعكس انعكاسًا كليًّا داخليًّا؟",view:{th:0,ph:.62,r:3.2,min:1.8,max:5},target:[0,.1,0],dyn:1,aspect:.8,
 vars:[{k:"md",label:"التجربة",type:"seg",val:"s",c:"#7A1F2E",opts:[["s","قانون سنل (من الهواء إلى الزجاج)"],["t","الانعكاس الكلي (من الزجاج إلى الهواء)"],["b","قالب زجاجي مستطيل"]]},
  {k:"a",label:"زاوية السقوط",unit:"°",min:0,max:85,step:1,val:30,c:"#e04848",ticks:[0,20,40,60,85]},
  {k:"n",label:"مادة القرص",type:"seg",val:"g",c:"#2b7bd6",opts:Object.keys(NM).map(k=>[k,NM[k][0]+" ("+NM[k][1]+")"])}],
 read(s){const n=NM[s.n][1],a=s.a*D;if(s.md==="t"){const cr=Math.asin(1/n)/D,sr=n*Math.sin(a);return[{label:"زاوية السقوط داخل القرص",val:s.a.toFixed(0),unit:"°"},{label:"الزاوية الحرجة",val:cr.toFixed(1),unit:"°"},{label:"زاوية الانكسار في الهواء",val:sr<1?(Math.asin(sr)/D).toFixed(1):"لا يوجد",unit:sr<1?"°":""},{label:"ماذا يحدث؟",val:sr<.995?"انكسار وانعكاس جزئي":sr<1.005?"زاوية حرجة: الشعاع مماسّ للسطح":"انعكاس كلي داخلي ✔"}]}
  const r=Math.asin(Math.sin(a)/n);const rows=[{label:"زاوية السقوط θ₁",val:s.a.toFixed(0),unit:"°"},{label:"زاوية الانكسار θ₂",val:(r/D).toFixed(1),unit:"°"},{label:"sinθ₁ ÷ sinθ₂",val:s.a>0?(Math.sin(a)/Math.sin(r)).toFixed(2):"—"}];
  if(s.md==="b"){const sh=.5*Math.sin(a-r)/Math.cos(r);rows.push({label:"الإزاحة الجانبية للشعاع الخارج",val:(sh*10).toFixed(1),unit:"cm"},{label:"الشعاع الخارج",val:"موازٍ للشعاع الساقط"})}else rows.push({label:"اتجاه الانكسار",val:s.a===0?"دون انحراف (سقوط عمودي)":"يقترب من العمود"});return rows},
 build(c,S){const{scene}=c;const Wd={};const pap=new T.Mesh(new T.PlaneGeometry(2.3,2.3),M.std("#fff",{map:protractorTex(),roughness:.85}));pap.rotation.x=-Math.PI/2;pap.position.y=.005;scene.add(pap);
  Wd.semi=new T.Mesh(new T.CylinderGeometry(.62,.62,.16,64,1,false,-Math.PI/2,Math.PI),M.glass({thickness:.5,ior:1.5,color:"#dff2ff"}));Wd.semi.position.y=.085;scene.add(Wd.semi);Wd.semi.add(new T.LineSegments(new T.EdgesGeometry(Wd.semi.geometry,30),new T.LineBasicMaterial({color:"#5aa9e6",transparent:true,opacity:.7})));
  Wd.blk=new T.Mesh(new T.BoxGeometry(1.1,.16,.5),M.glass({thickness:.5,ior:1.5,color:"#e8f6ff"}));Wd.blk.position.set(0,.085,.25);scene.add(Wd.blk);Wd.blk.add(new T.LineSegments(new T.EdgesGeometry(Wd.blk.geometry),new T.LineBasicMaterial({color:"#5aa9e6",transparent:true,opacity:.7})));
  Wd.box=new T.Group();scene.add(Wd.box);const bb=new T.Mesh(new T.BoxGeometry(.28,.2,.22),M.std("#2a2d34",{roughness:.4}));bb.position.y=.1;Wd.box.add(bb);const sl=new T.Mesh(new T.PlaneGeometry(.03,.08),M.glow("#fff3e0",1));sl.position.set(0,.09,.111);Wd.box.add(sl);
  Wd.b=[beam(scene),beam(scene),beam(scene),beam(scene)];Wd.arc=lbl(scene,"",0,.5,-.95,30,.7);Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){const n=NM[S.n][1],a=s.a*D,Y=.09;const P=(x,z)=>new T.Vector3(x,Y,z);Wd.semi.visible=S.md!=="b";Wd.blk.visible=S.md==="b";Wd.semi.material.ior=n;Wd.blk.material.ior=n;
  // القرص: السطح المستوي على الخط z=0، والمنحني نحو +z. العمود المقام هو محور z.
  const R=.62,L=1.05;Wd.b.forEach(b=>b.set(P(0,0),P(0,0),false));
  if(S.md==="s"){const src=P(-Math.sin(a)*L,-Math.cos(a)*L);Wd.box.position.copy(src).setY(0);Wd.box.rotation.y=Math.atan2(Math.sin(a),Math.cos(a));Wd.b[0].set(src,P(0,0));const r=Math.asin(Math.sin(a)/n);Wd.b[1].set(P(0,0),P(Math.sin(r)*R,Math.cos(r)*R));Wd.b[2].set(P(Math.sin(r)*R,Math.cos(r)*R),P(Math.sin(r)*L,Math.cos(r)*L));
   const rf=.08+.25*Math.pow(Math.sin(a),4);Wd.b[3].set(P(0,0),P(Math.sin(a)*.8,-Math.cos(a)*.8),true,rf)}
  else if(S.md==="t"){const ent=P(-Math.sin(a)*R,Math.cos(a)*R),src=P(-Math.sin(a)*L,Math.cos(a)*L);Wd.box.position.copy(src).setY(0);Wd.box.rotation.y=Math.atan2(Math.sin(a),-Math.cos(a));Wd.b[0].set(src,ent);Wd.b[1].set(ent,P(0,0));
   const sr=n*Math.sin(a);const tir=sr>=1;const rflOp=tir?1:.15+.6*Math.pow(sr,6);Wd.b[2].set(P(0,0),P(Math.sin(a)*R,Math.cos(a)*R),true,rflOp);
   if(!tir){const r=Math.asin(sr);Wd.b[3].set(P(0,0),P(Math.sin(r)*L,-Math.cos(r)*L),true,1-.7*Math.pow(sr,6))}}
  else{const z0=0,z1=.5,src=P(-Math.sin(a)*L,z0-Math.cos(a)*L);Wd.box.position.copy(src).setY(0);Wd.box.rotation.y=Math.atan2(Math.sin(a),Math.cos(a));Wd.b[0].set(src,P(0,z0));const r=Math.asin(Math.sin(a)/n);const x1=Math.tan(r)*(z1-z0);
   Wd.b[1].set(P(0,z0),P(x1,z1));Wd.b[2].set(P(x1,z1),P(x1+Math.sin(a)*.8,z1+Math.cos(a)*.8))}
  const key=S.md+"|"+S.a+"|"+S.n;if(key!==Wd.lk){Wd.lk=key;let txt;if(S.md==="t"){const cr=Math.asin(1/n)/D;txt=n*Math.sin(a)>=1?"انعكاس كلي داخلي":"θc = "+cr.toFixed(1)+"°"}else{const r=Math.asin(Math.sin(a)/n)/D;txt="θ₁ = "+S.a+"°   θ₂ = "+r.toFixed(1)+"°"}Wd.arc=relabel(c.scene,Wd.arc,txt,30,.7)}},
 challenges:[{t:"أسقطي الضوء عموديًّا (0°)",test:s=>s.md==="s"&&s.a===0},{t:"قيسي 4 زوايا سقوط مختلفة",test:(s,h)=>h.a.size>=5},{t:"أحدثي انعكاسًا كليًّا داخليًّا",test:s=>s.md==="t"&&NM[s.n][1]*Math.sin(s.a*D)>=1},{t:"جدي الزاوية الحرجة للزجاج (±1°)",test:s=>s.md==="t"&&s.n==="g"&&Math.abs(s.a-41.8)<=1},{t:"سجّلي 5 قراءات",test:(s,h,r)=>r.length>=5}],
 notebook:{goal:"أتوصّل إلى قانون سنل عمليًّا، وأستقصي شروط الانعكاس الكلي الداخلي وأقيس الزاوية الحرجة.",mats:"صندوق ضوئي، قرص زجاجي نصف دائري معامل انكساره معلوم، منقلة دائرية، قالب زجاجي، ورق أبيض A4، قلم.",
  steps:["في «قانون سنل» غيّري زاوية السقوط 20° و30° و40° و50° وسجّلي زاوية الانكسار في كل مرّة.","احسبي sinθ₁ ÷ sinθ₂ ولاحظي ثباتها.","في «الانعكاس الكلي» زيدي زاوية السقوط تدريجيًّا حتى يختفي الشعاع المنكسر، وسجّلي الزاوية الحرجة.","في «القالب الزجاجي» لاحظي اتجاه الشعاع الخارج."],
  questions:[{q:"ماذا تلاحظين على قيمة sinθ₁ ÷ sinθ₂؟",a:"ثابتة تقريبًا، وتساوي معامل انكسار الزجاج (1.5)، وهذا قانون سنل: n₁ sinθ₁ = n₂ sinθ₂."},{q:"ما شرطا حدوث الانعكاس الكلي الداخلي؟",a:"أن ينتقل الضوء من وسط معامل انكساره أكبر إلى وسط معامل انكساره أقل، وأن تكون زاوية السقوط أكبر من الزاوية الحرجة."},{q:"احسبي الزاوية الحرجة للزجاج.",a:"sinθc = 1/1.5 = 0.67، إذن θc ≈ 41.8°."},{q:"ما اتجاه الشعاع الخارج من القالب المستطيل؟",a:"موازٍ للشعاع الساقط، لكنّه مُزاح جانبيًّا."}],
  concl:"ينكسر الضوء وفق قانون سنل، وينعكس كليًّا داخل الوسط الأكثف بصريًّا عندما تزيد زاوية السقوط على الزاوية الحرجة."}});

/* 6) انحراف مسار الحركة لجسم (الاستهلالية) — ثنائي الأبعاد مع السحب بالإصبع */
VLab.reg({sem:2,id:"p9-roll",icon:"🛢️",preview:{a:35},grade:G1,subject:"الفيزياء",unit:"الوحدة 5: انكسار الضوء وتطبيقاته",src:"كتاب الأنشطة ص14",
 title:"انحراف مسار الحركة لجسم",question:"ماذا يحدث لمسار أسطوانة تتدحرج من سطح أملس إلى سطح خشن؟ وما علاقة ذلك بانكسار الضوء؟",
 vars:[{k:"a",label:"زاوية الاقتراب من الحدّ (عن العمود)",unit:"°",min:0,max:70,step:5,val:35,c:"#e04848",ticks:[0,20,40,70]},{k:"k",label:"خشونة القماش",unit:"%",min:10,max:80,step:10,val:50,c:"#B8902A",ticks:[10,40,80]}],
 read(s){const r=Math.asin(Math.sin(s.a*D)*(1-s.k/100*.8))/D;return[{label:"زاوية الاقتراب",val:s.a,unit:"°"},{label:"زاوية المسار على القماش",val:r.toFixed(0),unit:"°"},{label:"السرعة على القماش",val:(100-s.k*.8).toFixed(0)+"% من السرعة الأصلية"},{label:"المسار",val:s.a===0?"لا ينحرف":"ينحرف مقتربًا من العمود"}]},
 ptr(type,x,y,S){const bx=W/2,by=290;if(type==="hover")return y>120&&y<440&&x>70&&x<bx-20;if(type==="down"||type==="move"){if(x>bx-20)return type==="move";const a=Math.atan2(by-y,bx-x)/D;VLab.cur.set("a",Math.round(clamp(a,0,70)/5)*5);return true}return true},
 draw(c,s,t,dt,S){const bx=W/2,by=290;c.fillStyle="#6b4a33";rr(c,60,110,W-120,340,16);c.fill();c.fillStyle="#7d5a3f";rr(c,70,120,W-140,320,12);c.fill();
  // القماش الخشن
  c.fillStyle="#4f6b3a";c.fillRect(bx,120,W/2-70,320);c.globalAlpha=.25;for(let i=0;i<500;i++){c.fillStyle=i%2?"#2f4a22":"#7f9a5a";c.fillRect(bx+((i*53)%(W/2-72)),120+((i*97)%318),3,3)}c.globalAlpha=1;
  c.strokeStyle="#f3dfa8";c.setLineDash([10,8]);c.lineWidth=2;c.beginPath();c.moveTo(bx-200,by);c.lineTo(bx+200,by);c.stroke();c.setLineDash([]);label(c,bx+150,by-14,"العمود","#f3dfa8",16);
  label(c,220,140,"سطح أملس","#ffe9c0",20);label(c,W-220,140,"قماش خشن","#e6ffd0",20);
  const a=s.a*D,f=1-s.k/100*.8,r=Math.asin(Math.sin(a)*f);const L1=320,v1=170,v2=v1*f;
  const dir1=[Math.cos(a),Math.sin(a)],dir2=[Math.cos(r),Math.sin(r)];const A0=[bx-dir1[0]*L1,by-dir1[1]*L1];
  c.strokeStyle="rgba(255,211,77,.45)";c.setLineDash([6,6]);c.beginPath();c.moveTo(A0[0],A0[1]);c.lineTo(bx,by);c.lineTo(bx+dir2[0]*340,by+dir2[1]*340);c.stroke();c.setLineDash([]);
  c.strokeStyle="rgba(255,255,255,.25)";c.beginPath();c.moveTo(bx,by);c.lineTo(bx+dir1[0]*300,by+dir1[1]*300);c.stroke();
  const T1=L1/v1,T2=340/v2,cyc=T1+T2+1;const tt=(t%cyc);let px,py,rot;if(tt<T1){px=A0[0]+dir1[0]*v1*tt;py=A0[1]+dir1[1]*v1*tt;rot=tt*v1/30}else{const q=Math.min(tt-T1,T2);px=bx+dir2[0]*v2*q;py=by+dir2[1]*v2*q;rot=(T1*v1+q*v2)/30}
  if(py>120&&py<440&&px>70&&px<W-70){c.save();c.translate(px,py);c.rotate(Math.atan2(tt<T1?dir1[1]:dir2[1],tt<T1?dir1[0]:dir2[0]));const gr=c.createLinearGradient(0,-26,0,26);gr.addColorStop(0,"#5a5e68");gr.addColorStop(.5,"#e6e9ef");gr.addColorStop(1,"#3a3e48");c.fillStyle=gr;rr(c,-14,-28,28,56,6);c.fill();
   c.strokeStyle="rgba(0,0,0,.35)";for(let k=0;k<4;k++){const yy=((rot*20+k*14)%56)-28;c.beginPath();c.moveTo(-14,yy);c.lineTo(14,yy);c.stroke()}c.restore()}
  label(c,W/2,99,"👆 اسحبي بإصبعك على الجهة الملساء لتحديد اتجاه دحرجة الأسطوانة","#f3dfa8",16);
  ltr(c,()=>card(c,70,476,220,96,"زاوية الاقتراب",s.a.toFixed(0)+"°",null));ltr(c,()=>card(c,W-290,476,220,96,"على القماش",(r/D).toFixed(0)+"°",null))},
 challenges:[{t:"دحرجيها عموديًّا على الحدّ",test:s=>s.a===0},{t:"جرّبي زاوية كبيرة (60° فأكثر)",test:s=>s.a>=60},{t:"غيّري خشونة القماش",test:(s,h)=>h.k.size>=3},{t:"سجّلي 3 قراءات",test:(s,h,r)=>r.length>=3}],
 notebook:{goal:"أتعرّف تغيّر مسار جسم وسرعته عند انتقاله من سطح أملس إلى خشن، وأتوصّل إلى مفهوم الانكسار.",mats:"أسطوانة فلزية أو خشبية، قطعة قماش خشن، طاولة، ورق A4.",
  steps:["اسحبي بإصبعك لتحديد اتجاه الأسطوانة، أو غيّري الزاوية من المتغيّرات.","راقبي سرعة الأسطوانة ومسارها بعد دخول القماش.","كرّري بزاوية صفر ثم بزوايا أكبر، وغيّري الخشونة."],
  questions:[{q:"متى انحرف مسار الأسطوانة؟ ومتى لم ينحرف؟",a:"انحرف عندما دخلت القماش بزاوية مائلة، ولم ينحرف عندما دخلت عموديًّا على الحدّ."},{q:"لماذا ينحرف المسار؟",a:"لأنّ الطرف الذي يدخل القماش أوّلًا يتباطأ قبل الطرف الآخر فيدور اتجاه الحركة."},{q:"ما وجه الشبه مع الضوء؟",a:"ينحرف الضوء (ينكسر) عند انتقاله إلى وسط تقلّ فيه سرعته مقتربًا من العمود، كما حدث للأسطوانة."}],
  concl:"تغيّر السرعة عند الانتقال بين وسطين بزاوية مائلة يسبّب تغيّر الاتجاه، وهذا أساس فهم انكسار الضوء."}});

/* 7) صفات الأخيلة المتكوّنة في العدسات */
function lensGeo(convex){const N=24,R=.34,t=.07;
 const prof=[];for(let i=0;i<=N;i++){const r=R*i/N;const k=1-(r/R)**2;const hw=convex?.012+t*k:.012+t*(1-k)*1.1;prof.push(new T.Vector2(r,-hw))}for(let i=N;i>=0;i--){const r=R*i/N;const k=1-(r/R)**2;const hw=convex?.012+t*k:.012+t*(1-k)*1.1;prof.push(new T.Vector2(r,hw))}
 const lg=new T.LatheGeometry(prof,64);lg.rotateZ(Math.PI/2);return lg}
function flameTex(blur,inv,k=1){return V3.canvasTex(256,256,(x,w,h)=>{x.fillStyle="#fffdf8";x.fillRect(0,0,w,h);x.save();if(inv){x.translate(0,h);x.scale(1,-1)}x.translate(128,140);x.scale(k,k);x.translate(-128,-140);x.filter="blur("+Math.round(blur)+"px)";
 const gr=x.createRadialGradient(128,120,4,128,140,70);gr.addColorStop(0,"#fffbe0");gr.addColorStop(.35,"#ffd23a");gr.addColorStop(.75,"rgba(255,110,20,.8)");gr.addColorStop(1,"rgba(255,80,0,0)");x.fillStyle=gr;x.beginPath();x.moveTo(128,40);x.quadraticCurveTo(178,150,128,190);x.quadraticCurveTo(78,150,128,40);x.fill();
 x.fillStyle="#efe6d2";x.fillRect(108,190,40,60);x.restore()})}
VLab.reg({sem:2,id:"p9-lens3d",three:1,icon:"🕯️",grade:G1,subject:"الفيزياء",unit:"الوحدة 5: انكسار الضوء وتطبيقاته",src:"كتاب الأنشطة ص22",
 title:"صفات الأخيلة المتكوّنة في العدسات",question:"كيف تتغيّر صفات الخيال بتغيّر بُعد الجسم عن العدسة المحدّبة والمقعّرة؟",view:{th:-.5,ph:1.3,r:3.9,min:2,max:7},target:[0,.55,0],dyn:1,
 vars:[{k:"L",label:"نوع العدسة",type:"seg",val:"x",c:"#7A1F2E",opts:[["x","محدّبة"],["v","مقعّرة"]]},
  {k:"f",label:"البعد البؤري",unit:"cm",min:10,max:20,step:5,val:15,c:"#B8902A",ticks:[10,15,20]},
  {k:"u",label:"بُعد الشمعة عن العدسة",unit:"cm",min:5,max:60,step:1,val:40,c:"#e04848",ticks:[5,15,30,45,60]},
  {k:"sc",label:"بُعد الحاجز (الكرتون) عن العدسة",unit:"cm",min:5,max:70,step:1,val:30,c:"#2b7bd6",ticks:[5,30,50,70],hide:s=>s.L!=="x"}],
 read(s){const f=s.L==="x"?s.f:-s.f;const v=1/(1/f-1/s.u);const m=-v/s.u;const real=v>0;const on=real&&s.L==="x"&&Math.abs(s.sc-v)<=1.5;
  return[{label:"بُعد الخيال (من القانون)",val:Math.abs(v)>500?"∞":Math.abs(v).toFixed(1),unit:Math.abs(v)>500?"":"cm"},{label:"نوع الخيال",val:Math.abs(v)>500?"لا يتكوّن (الجسم في البؤرة)":real?"حقيقي (يُستقبل على حاجز)":"وهمي (يُرى عبر العدسة)"},{label:"الاتجاه",val:Math.abs(v)>500?"—":real?"مقلوب":"معتدل"},{label:"الحجم",val:Math.abs(v)>500?"—":Math.abs(m)>1.05?"مكبّر":Math.abs(m)<.95?"مصغّر":"مساوٍ للجسم"},{label:"التكبير",val:Math.abs(v)>500?"—":Math.abs(m).toFixed(2)},{label:"الخيال على الحاجز",val:s.L!=="x"?"—":on?"واضح ✔":real?"ضبابي: حرّكي الحاجز":"لا يظهر على الحاجز"}]},
 build(c,S){const{scene}=c;const Wd={};const K=.025;Wd.K=K;
  const rail=new T.Mesh(new T.BoxGeometry(3.6,.05,.16),M.std("#fff",{map:V3.canvasTex(2048,64,(x,w,h)=>{x.fillStyle="#d9dde3";x.fillRect(0,0,w,h);x.fillStyle="#2a2d34";for(let i=0;i<=144;i++){x.fillRect(i*w/144,0,2,i%10?16:30);if(i%10===0){x.font="700 22px monospace";x.fillText(String(Math.abs(i-72)),i*w/144+3,56)}}}),metalness:.4,roughness:.35}));rail.position.y=.025;scene.add(rail);
  const stand=(x)=>{const g=new T.Group();g.position.x=x;scene.add(g);const b=new T.Mesh(new T.BoxGeometry(.16,.06,.22),M.std("#30343c"));b.position.y=.08;g.add(b);const p=new T.Mesh(new T.CylinderGeometry(.015,.015,.4,12),M.metal());p.position.y=.3;g.add(p);return g};
  Wd.lens=stand(0);Wd.lm=new T.Mesh(lensGeo(true),M.glass({thickness:.2,ior:1.5}));Wd.lm.position.y=.62;Wd.lens.add(Wd.lm);const rim=new T.Mesh(new T.TorusGeometry(.345,.012,8,48),M.metal("#30343c"));rim.rotation.y=Math.PI/2;rim.position.y=.62;Wd.lens.add(rim);Wd.cx=true;
  Wd.cand=stand(-1);const wax=new T.Mesh(new T.CylinderGeometry(.05,.05,.24,24),M.std("#f2ead8",{roughness:.6}));wax.position.y=.62;Wd.cand.add(wax);
  Wd.fl=new T.Mesh(new T.SphereGeometry(.04,16,12),M.glow("#ffb02e",1));Wd.fl.scale.set(.7,1.6,.7);Wd.fl.position.y=.8;Wd.cand.add(Wd.fl);Wd.lt=new T.PointLight("#ffb347",.8,3);Wd.lt.position.y=.82;Wd.cand.add(Wd.lt);
  Wd.scr=stand(1);Wd.tex=flameTex(8,true);Wd.card=new T.Mesh(new T.PlaneGeometry(.5,.5),new T.MeshStandardMaterial({map:Wd.tex,roughness:.9}));Wd.card.rotation.y=-Math.PI/2;Wd.card.position.y=.66;Wd.scr.add(Wd.card);
  Wd.ghost=new T.Group();scene.add(Wd.ghost);const gw=new T.Mesh(new T.CylinderGeometry(.05,.05,.24,24),new T.MeshBasicMaterial({color:"#f2ead8",transparent:true,opacity:.35,depthWrite:false}));Wd.ghost.add(gw);const gf=new T.Mesh(new T.SphereGeometry(.04,12,10),M.glow("#ffb02e",.45));gf.scale.set(.7,1.6,.7);gf.position.y=.18;Wd.ghost.add(gf);
  Wd.gl=lbl(scene,"خيال وهمي: يُرى من خلال العدسة",0,1.25,0,28,.7);Wd.F=[-1,1].map(sg=>{const m=new T.Mesh(new T.SphereGeometry(.025,12,10),M.std("#e04848"));scene.add(m);return m});Wd.fl2=lbl(scene,"F",0,.15,.18,26,.5);Wd.fl3=lbl(scene,"F",0,.15,.18,26,.5);Wd.lk="";return Wd},
 update(c,Wd,s,t,dt,S){const K=Wd.K;const cx=S.L==="x";if(cx!==Wd.cx){Wd.cx=cx;Wd.lm.geometry.dispose();Wd.lm.geometry=lensGeo(cx)}
  Wd.cand.position.x=-s.u*K;Wd.scr.visible=cx;Wd.scr.position.x=s.sc*K;Wd.F[0].position.set(-S.f*K,.06,.1);Wd.F[1].position.set(S.f*K,.06,.1);Wd.fl2.position.set(-S.f*K,.15,.12);Wd.fl3.position.set(S.f*K,.15,.12);
  Wd.fl.scale.y=1.6+Math.sin(t*13)*.15;Wd.lt.intensity=.7+Math.sin(t*17)*.08;
  const f=cx?S.f:-S.f;const v=1/(1/f-1/s.u),m=-v/s.u;const real=v>0&&Math.abs(v)<500;
  const blur=real?Math.min(14,Math.abs(s.sc-v)*1.4):20;const kz=clamp(Math.abs(m),.3,1.8);const key=Math.round(blur*2)+"|"+cx+"|"+kz.toFixed(1);if(key!==Wd.lk){Wd.lk=key;const x=Wd.tex._x;x.clearRect(0,0,256,256);const nt=flameTex(blur,true,kz);x.drawImage(nt._c,0,0);if(!real){x.fillStyle="rgba(255,253,248,.92)";x.fillRect(0,0,256,256)}Wd.tex.needsUpdate=true;nt.dispose()}
  const mag=clamp(Math.abs(m),.15,2.2);Wd.card.scale.set(1,1,1);
  Wd.ghost.visible=!real&&Math.abs(v)<500;Wd.gl.visible=Wd.ghost.visible;if(Wd.ghost.visible){Wd.ghost.position.set(v*K,.62*1+0,0);Wd.ghost.position.y=.62-.12*mag+.0;Wd.ghost.scale.set(mag,mag,mag)}},
 challenges:[{t:"كوّني خيالًا حقيقيًّا واضحًا على الحاجز",test:s=>{if(s.L!=="x")return false;const v=1/(1/s.f-1/s.u);return v>0&&Math.abs(s.sc-v)<=1.5}},{t:"كوّني خيالًا مكبّرًا على الحاجز",test:s=>{if(s.L!=="x")return false;const v=1/(1/s.f-1/s.u);return v>0&&v/s.u>1.05&&Math.abs(s.sc-v)<=1.5}},{t:"اجعلي العدسة المحدّبة مكبّرة (خيال وهمي)",test:s=>s.L==="x"&&s.u<s.f},{t:"جرّبي العدسة المقعّرة",test:s=>s.L==="v"},{t:"سجّلي 5 قراءات",test:(s,h,r)=>r.length>=5}],
 notebook:{goal:"أتوصّل عمليًّا إلى صفات الأخيلة المتكوّنة في العدسات، وأميّز بين الخيال الحقيقي والوهمي.",mats:"عدسة محدّبة وأخرى مقعّرة، حامل عدسات، شمعة، كرتون أبيض، مسطرة مترية.",
  steps:["ضعي الشمعة على بعد أكبر من ضعفي البعد البؤري، وحرّكي الحاجز حتى يتّضح الخيال.","سجّلي بُعد الخيال وصفاته.","كرّري والشمعة بين f و2f، ثم أقرب من f.","بدّلي إلى العدسة المقعّرة وسجّلي صفات الخيال."],
  questions:[{q:"متى لم تستطيعي التقاط الخيال على الحاجز؟ ماذا يعني ذلك؟",a:"عندما كانت الشمعة أقرب إلى العدسة من البؤرة، أو مع العدسة المقعّرة؛ فالخيال وهمي لا يُستقبل على حاجز."},{q:"ما صفات الخيال عندما تكون الشمعة بين f و2f؟",a:"حقيقي، مقلوب، مكبّر، وأبعد من 2f في الجهة الأخرى."},{q:"ما صفات الخيال في العدسة المقعّرة؟",a:"وهمي، معتدل، مصغّر، دائمًا."}],
  concl:"تعتمد صفات الخيال في العدسة المحدّبة على بُعد الجسم بالنسبة إلى البؤرة، أمّا العدسة المقعّرة فخيالها وهمي معتدل مصغّر دائمًا."}});
VLab.s2={lbl,relabel,tubeLine,screen,beam,rack,metalCol,clamp,ltr,C,D,G1,GY};
})();
