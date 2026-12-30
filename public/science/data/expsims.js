/* ربط كل تجربة بموقعها في المختبر التفاعلي (بترتيب التجارب داخل الدرس) */
(function(){
const M={t:"مختبر القياس الدقيق"};
const S=(lab,id,t)=>({lab,id,t});
const MAP={
 "b9-1-1":[S("biology","micro","المجهر والكائنات الدقيقة")],
 "b9-1-2":[S("biology","photo","البناء الضوئي والضوء"),S("biology","photo","العوامل المؤثّرة في نموّ النبات")],
 "b9-1-3":[S("biology","micro","خصائص الكائنات الحية"),S("biology","eco","النظام البيئي")],
 "b9-2-1":[S("biology","cell","الخلية تحت المجهر"),S("biology","osmo","الانتشار والخاصية الأسموزية"),S("lab3d","osmosis","الأسموزية في البطاطا (مختبر ثلاثي الأبعاد)")],
 "b9-2-2":[S("biology","resp","التنفّس الخلوي"),S("biology","photo","البناء الضوئي وتكوّن النشا")],
 "c9-1-1":[S("lab3d","flame","كشف اللهب (مختبر ثلاثي الأبعاد)"),S("chemistry","cell","التحليل الكهربائي"),S("chem3d","atom3d","الذرّة ثلاثية الأبعاد")],
 "c9-1-2":[S("chem3d","ptable","الجدول الدوري التفاعلي")],
 "c9-2-1":[S("lab3d","indicator","الكواشف (مختبر ثلاثي الأبعاد)"),S("chem3d","titr","قوّة الحموض والقواعد")],
 "c9-2-2":[S("chem3d","titr","المعايرة والتعادل"),S("chem3d","titr","الرقم الهيدروجيني")],
 "p9-1-1":[S("measure","ruler","المسطرة وخطأ المنظر")],
 "p9-1-2":[S("measure","vernier","الورنية")],
 "p9-1-3":[S("measure","micro","الميكروميتر")],
 "p9-2-1":[S("lab3d","surface","القوّة والحركة (مختبر ثلاثي الأبعاد)")],
 "p9-2-2":[S("physics","kinematics","السقوط ومقاومة الهواء")],
 "p9-3-1":[S("physics","incline","الشغل والقدرة"),S("physics","pendulum","الشغل والطاقة")],
 "p9-3-2":[S("physics","incline","كفاءة المستوى المائل")],
 "e9-1-1":[S("chem3d","crystal3d","البلّورات والمعادن"),S("chem3d","crystal3d","عناصر شكل البلّورة"),S("chem3d","crystal3d","الخصائص الفيزيائية")],
 "e9-1-2":[S("chem3d","crystal3d","رباعي أوجه السيليكا")],
 "e9-2-1":[S("earth","water","دورة الماء والأمطار"),S("earth","water","الموازنة المائية")],
 "e9-2-2":[S("earth","water","المياه الجوفية"),S("earth","water","المسامية والنفاذية")]};
/* مختبر القياس لدروس القياس */
const MS={"p9-1-1":[S("measure","ruler","المسطرة وخطأ اختلاف المنظر")],"p9-1-2":[S("measure","vernier","الورنية"),S("measure","micro","الميكروميتر")],"p9-1-3":[S("measure","micro","الميكروميتر وتكرار القياس"),S("measure","vernier","الورنية")]};
/* التجارب التي لها محاكاة مطابقة سابقة نُبقيها */
const KEEP={};
/* التجارب المطوّرة في المختبر الافتراضي الجديد (ثنائي وثلاثي الأبعاد) */
const VX={"p9-4-1-0":"p9-airwater3d","p9-4-1-1":"p9-jets3d","p9-4-2-0":"p9-baro3d","p9-4-2-1":"p9-hydraulic3d","p9-5-1-0":"p9-roll","p9-5-1-1":"p9-refract3d","p9-5-1-2":"p9-refract3d&md=b","p9-5-2-0":"p9-refract3d&md=t","p9-5-3-0":"p9-lens3d",
"c9-3-1-0":"c9-metals3d","c9-3-1-1":"c9-metalreact3d","c9-3-2-0":"c9-displace3d","c9-3-2-1":"c9-rust3d&md=x","c9-4-1-0":"c9-galvanic3d&md=l","c9-4-1-1":"c9-galvanic3d","c9-4-1-2":"c9-galvanic3d&mt=Mg","c9-4-2-0":"c9-electro3d","c9-4-2-1":"c9-electro3d&md=w",
"e9-3-1-0":"e9-solar3d","e9-3-2-0":"e9-solar3d&md=o","e9-3-2-1":"e9-spin3d","e9-4-1-0":"e9-waste&vw=d","e9-4-1-1":"e9-waste&vw=c","e9-4-2-0":"e9-landfill3d","e9-4-2-1":"e9-waste","e9-5-1-0":"e9-air3d&md=j","e9-5-1-1":"e9-air3d","e9-5-1-2":"e9-atmos","e9-5-2-0":"e9-atmos&md=e",
"b9-3-1-0":"b9-microscope&g=tis&s=skin","b9-3-1-1":"b9-microscope&g=tis&s=muscle","b9-3-1-2":"b9-microscope&g=tis&s=blood","b9-3-2-0":"b9-microscope&g=tis&s=paren","b9-3-2-1":"b9-microscope&g=tis&s=colle","b9-3-2-2":"b9-microscope&g=tis&s=scler","b9-4-1-0":"b9-sampling","b9-4-1-1":"b9-quadrat","b9-4-1-2":"b9-sampling&md=b","b9-4-1-3":"b9-oxygen3d","b9-4-2-0":"b9-foodweb","b9-4-2-1":"b9-foodweb&md=p",
"b9-1-1-0":"b9-mold3d","b9-1-2-1":"b9-acidrain3d","b9-1-3-0":"b9-microscope&g=mic&s=param","b9-1-3-1":"b9-quadrat","c9-1-1-0":"c9-discharge3d","c9-1-1-2":"c9-discharge3d&g=Ne","c9-1-2-0":"s8-atom3d&Z=11","c9-2-1-1":"c9-strength3d","c9-2-2-1":"c9-salts3d","p9-1-1-0":"p9-measure&i=ru","p9-1-2-0":"p9-measure","p9-1-3-0":"p9-measure&i=mi&o=wire","p9-2-1-0":"p10-newton2","p9-2-2-0":"p10-freefall3d&o=pf","p9-3-1-0":"p9-incline","p9-3-1-1":"p9-incline","e9-1-1-0":"e9-minerals3d","e9-1-1-1":"e9-minerals3d&m=fl","e9-1-1-2":"e9-minerals3d&t=streak","e9-1-2-0":"e9-silica3d","e9-1-2-1":"e9-production","e9-2-1-0":"e9-raingauge3d","e9-2-1-1":"e9-budget","e9-2-2-0":"e9-porosity","s8-1-1-1":"s8-dnamodel3d","s8-1-2-0":"b9-microscope&g=mic&s=yeast","s8-1-3-0":"s8-gel","s8-2-1-0":"s8-mystery","s8-2-1-1":"s8-atom3d","s8-2-2-0":"s8-atom3d&Z=12","s8-2-2-1":"s8-atom3d&Z=17","s8-3-1-0":"s8-diver3d","s8-4-1-0":"s8-divergent","s8-4-2-0":"s8-halite3d","s8-4-3-0":"s8-pollution","s8-4-3-1":"s8-sustain","b10-1-1-0":"b10-finches","b10-1-1-1":"b10-fossil3d","b10-2-1-0":"b10-virus","b10-2-2-0":"b10-prion","b10-3-1-0":"b10-classify","b10-3-4-1":"b10-dough3d","c10-1-1-0":"c9-discharge3d&g=H","c10-1-2-0":"c10-photo","c10-2-1-0":"s8-atom3d&Z=19","c10-2-2-0":"s8-atom3d&Z=11&ion=1","p10-1-1-0":"p10-forces3d","p10-1-2-0":"p10-forces3d&eq=1","p10-1-2-1":"p10-forces3d&cp=1","p10-2-1-0":"p10-newton2","p10-2-1-1":"p10-freefall3d&o=pc","p10-2-1-2":"p10-freefall3d&o=fe","p10-2-2-1":"p10-freefall3d&o=pa","p10-3-1-0":"p10-inertia3d","p10-3-2-1":"p10-inertia3d&b=1","e10-1-2-0":"s8-halite3d","e10-1-2-1":"b9-microscope&g=rock&s=basalt","e10-1-3-0":"e10-rockwool","e10-2-1-0":"e10-stars","e10-2-1-2":"e10-stars","e10-2-2-0":"e10-zodiac3d","e10-2-3-0":"e10-blackhole3d","c9-1-1-1":"c9-electrolysis3d","b9-2-2-0":"b9-respiration3d","b9-1-2-0":"b9-light3d","s8-1-1-0":"s8-dna3d","s8-3-1-1":"s8-pressure","s8-4-3-2":"s8-salinity","s8-3-2-0":"s8-density3d","s8-3-2-1":"s8-density3d","s8-4-1-1":"s8-divergent","s8-1-2-1":"b9-microscope&g=mit&s=m1",
 "b9-2-1-0":"b9-microscope","b9-2-1-1":"b9-diffusion","b9-2-1-2":"b9-potato","b9-2-2-1":"b9-starch",
 "c9-2-1-0":"c9-indicator3d","c9-2-2-0":"c9-titration3d","c10-1-1-1":"c10-flame3d","c10-3-1-0":"c10-molecules3d","c10-3-2-0":"c10-conduct3d","c10-3-2-1":"c10-conduct3d&m=sug_aq",
 "e10-1-1-1":"e10-crystals","e10-2-1-1":"e10-stars","e9-2-2-1":"e9-porosity","p10-2-2-0":"p10-projectile","p10-3-2-0":"p10-newton2","p9-3-2-0":"p9-incline",
 "b10-3-2-0":"b9-microscope&g=mic&s=bacilli","b10-3-2-1":"b9-microscope&g=mic&s=lacto","b10-3-3-0":"b9-microscope&g=mic&s=param","b10-3-4-0":"b9-microscope&g=mic&s=mold","e10-1-1-0":"b9-microscope&g=rock&s=granite"};
const BXDONE=/^(s8|b9|c9|p9|e9|b10|c10|p10|e10)-/;
const XE={"s8-2-1":1,"s8-2-2":1,"c9-1-1":1,"c9-1-2":1,"c10-1-1":1,"c10-2-1":1},XP={"s8-2-2":1,"s8-2-1":1,"c9-1-2":1,"c10-2-1":1,"c10-2-2":1};
const X3={"b9-2-1":["osmosis","الخاصية الأسموزية في البطاطا 🔬"],"c9-1-1":["flame","كشف اللهب 🔬"],"c10-1-1":["flame","كشف اللهب 🔬"],"c9-2-1":["indicator","الكواشف والحموض والقواعد 🔬"],"p9-2-1":["surface","أثر نوع السطح في الحركة 🔬"],"e10-1-1":["crystals","معدّل التبريد وحجم البلّورات 🔬"],"s8-3-2":["density","حساب الكثافة بالإزاحة 🔬"]};
for(const g in SCI.data)for(const k in SCI.data[g])SCI.data[g][k].units.forEach(u=>u.lessons.forEach(l=>{if(X3[l.id]&&!l.sims.some(s=>s.lab==="lab3d"))l.sims.unshift(S("lab3d",X3[l.id][0],X3[l.id][1]));if(XP[l.id]&&!l.sims.some(s=>s.lab==="chem3d"&&s.id==="ptable"))l.sims.unshift(S("chem3d","ptable","الجدول الدوري التفاعلي"));if(XE[l.id]&&!l.sims.some(s=>s.lab==="electrons"))l.sims.unshift(S("electrons","z","ابني الذرّة: عبّئي الإلكترونات ⚛️"));if((l.id==="c10-3-1"||l.id==="c10-3-2")&&!l.sims.some(s=>s.lab==="shapes"))l.sims.unshift(S("shapes","3","الشكل الفراغي والتهجين والقطبية (ثلاثي الأبعاد) 🧊"));if(l.id==="c10-3-1"&&!l.sims.some(s=>s.lab==="bonds"))l.sims.unshift(S("bonds","ionic","أنواع الروابط الكيميائية: قرّبي الذرّات 🔗"));if(l.id==="c10-2-1"&&!l.sims.some(s=>s.lab==="orbitals"))l.sims.unshift(S("orbitals","21","التوزيع الإلكتروني بالأفلاك (أوفباو وهوند وباولي) 🧪"));
  const m=MAP[l.id];if(m)l.exps.forEach((x,i)=>{if(!x.sim)x.sim=m[Math.min(i,m.length-1)];});
  if(MS[l.id])l.sims=MS[l.id].concat(l.sims.filter(s=>s.lab!=="measure"));
  /* محاكاة لكل تجربة كما في الكتاب (مختبر تجارب الكتاب) */
  /* نصوص التجربة من الكتاب نفسه (المواد، والخطوات، والأسئلة) لتطابق بطاقة الدرس وورقة العمل الكتاب */
  if(window.BOOKX)l.exps.forEach((x,i)=>{const b=BOOKX[l.id+"-"+i];if(!b)return;["kind","src","goal","mats","safety"].forEach(k=>{if(b[k])x[k]=b[k];});if(b.steps&&b.steps.length)x.steps=b.steps.slice();if(b.qs&&b.qs.length)x.qs=b.qs.slice();});
  const bx=[];l.exps.forEach((x,i)=>{const key=l.id+"-"+i;if(KEEP[key]){x.sim=KEEP[key];return;}if(VX[key]){x.sim=S("vlab",VX[key],"🔬 "+x.t);bx.push(x.sim);return;}if(BXDONE.test(l.id)&&!(l.unit&&l.unit.sem===2)){x.sim=S("bx",key,"🧪 "+x.t);bx.push(x.sim);}});
  if(bx.length)l.sims=bx.concat(l.sims.filter(s=>s.lab!=="bx"));}));
})();
