/* مختبر تجارب الكتاب التفاعلي — لكل تجربة في الكتاب محاكاة تتبع خطواتها نفسها.
   تصميمُ المنصّة وتنفيذُها: نوال بني عطية */
var SCI={data:{},add(g,k,d){(SCI.data[g]=SCI.data[g]||{})[k]=d;},more(g,k,o){const s=(SCI.data[g]||{})[k];if(s)o.units.forEach(u=>{u.sem=2;s.units.push(u)});}};
var BX=(function(){
const REG={};const LIFE={"p9-1-1-0":"النجّار والخيّاطة يقيسان بالمتر لا بالشبر؛ لذلك تتطابق قطع الأثاث والملابس مع المقاسات المطلوبة في أي مكان في العالم.","p9-1-2-0":"الصيدلانية تزن الدواء بميزان حسّاس، والمهندس يقيس الأرض بشريط أو جهاز ليزر؛ لكل كمّية أداة تناسب مقدارها والدقّة المطلوبة.","p9-1-3-0":"يقيس الفنيّون سُمك الأسلاك الكهربائية وقطع المحرّكات بالميكروميتر؛ فخطأ بجزء من المليمتر قد يعطّل الآلة.","p9-2-1-0":"يُرشّ الرمل والملح على الطرق المتجمّدة في الشتاء لزيادة الاحتكاك ومنع انزلاق السيارات.","p9-2-2-0":"تصميم المظلّات والطائرات والسيارات الانسيابية يعتمد على التحكّم بمقاومة الهواء.","p9-3-1-0":"المصعد الأعلى قدرةً يرفع الحمولة نفسها في زمن أقل، مع أن الشغل المبذول هو نفسه.","p9-3-1-1":"محطّات توليد الكهرباء من السدود تخزّن الماء على ارتفاع كبير (طاقة وضع)، ثم تحوّلها إلى طاقة حركية تدير التوربينات.","p9-3-2-0":"منحدرات الكراسي المتحرّكة والطرق الجبلية المتعرّجة مستويات مائلة تقلّل القوّة اللازمة للصعود.","p10-1-1-0":"عندما يسحب شخصان صندوقًا بحبلين، تقلّ القوّة الفعّالة كلما اتّسعت الزاوية بين الحبلين؛ لذا يسحبان بالاتجاه نفسه قدر الإمكان.","p10-1-2-0":"مصابيح الشوارع المعلّقة بأسلاك والجسور المعلّقة تبقى ثابتة لأن محصّلة القوى المؤثّرة فيها صفر.","p10-1-2-1":"يوضع مقبض الباب بعيدًا عن المفصّلات، وندفع الباب عموديًّا عليه ليُفتح بأقل جهد.","p10-2-1-0":"أنظمة «متوسّط السرعة» على الطرق تحسب سرعة السيارة بقسمة المسافة بين نقطتين على زمن قطعها، كما فعلت البوّابتان الضوئيتان.","p10-2-1-1":"يقيس الجيولوجيون تغيّرات صغيرة جدًّا في تسارع الجاذبية للكشف عن الخامات والمياه الجوفية تحت سطح الأرض.","p10-2-1-2":"يغيّر لاعبو القفز الحرّ وضع أجسامهم لتغيير مساحة السطح المعرّض للهواء، فيتحكّمون بسرعتهم الحدّية.","p10-2-2-0":"رمية كرة السلة واندفاع الماء من خراطيم الإطفاء حركة مقذوفات؛ فالزاوية والسرعة تحدّدان أين تصل.","p10-2-2-1":"تُسقِط فرق الإغاثة المساعدات الغذائية والطبية بالمظلّات لتصل سليمة إلى المناطق التي يصعب الوصول إليها.","p10-3-1-0":"حزام الأمان ومسند الرأس في السيارة يحميان الراكب من آثار القصور الذاتي عند التوقّف المفاجئ.","p10-3-2-0":"الشاحنة المحمّلة تحتاج قوّة كبح أكبر ومسافة أطول للتوقّف من السيارة الصغيرة؛ لأن تسارعها أقل عند القوّة نفسها.","p10-3-2-1":"يختبر مهندسو السلامة السيارات بدمى اصطدام مزوّدة بحسّاسات لتصميم أحزمة أمان وأكياس هوائية أفضل.","e9-1-1-0":"الكوارتز في ساعات اليد، والهاليت ملح الطعام، والجبس في جدران البيوت؛ المعادن حولنا في كل مكان.","e9-1-1-1":"يقطع صانعو المجوهرات الأحجار الكريمة بزوايا تراعي بلّورتها لتعكس الضوء وتلمع.","e9-1-1-2":"يستخدم الجيولوجيون الحكاكة والقساوة في الميدان لتمييز الذهب الحقيقي من البيريت «ذهب المغفّلين».","e9-1-2-0":"زجاج النوافذ والشاشات ورقائق الحاسوب مصنوعة من السيليكا ومركّباتها.","e9-1-2-1":"الفوسفات من أهم صادرات الأردن، ويُصنع منه السماد الذي يزيد إنتاج المحاصيل الزراعية.","e9-2-1-0":"تعتمد الأرصاد الجوية ووزارة المياه على مقاييس المطر لتقدير مخزون السدود وتخطيط توزيع المياه.","e9-2-1-1":"الأردن من أفقر دول العالم مائيًّا؛ والعجز المائي يعني أن نرشّد الاستهلاك ونحصد مياه الأمطار.","e9-2-2-0":"معظم مياه الشرب في الأردن مياه جوفية، مثل حوض الديسي الذي يزوّد عمّان بالمياه.","e9-2-2-1":"تُحفر الآبار في الطبقات الرملية والحصوية عالية النفاذية، وتُبنى السدود فوق طبقات قليلة النفاذية.","e10-1-1-0":"الغرانيت والرخام في المطابخ والأرضيات، والحجر الجيري في واجهات المباني الأردنية؛ لكلّ صخر استخدام يناسب خصائصه.","e10-1-2-0":"يُستخرج الملح والبوتاس من البحر الميت، ويُصنع من الجبس ألواح الجبس المستخدمة في البناء.","e10-1-2-1":"يحدّد المهندسون نوع الصخر قبل شقّ الأنفاق والطرق؛ لأن صلابته ونفاذيته تؤثّران في سلامة البناء.","e10-1-1-1":"بازلت حرّة الشام شرق الأردن بلّوراته دقيقة لأنه برد بسرعة على السطح، أمّا غرانيت العقبة فبلّوراته كبيرة لأنه برد ببطء في الأعماق.","e10-1-3-0":"يُستخدم الصوف الصخري في عزل البيوت فيقلّل فاتورة التدفئة والتبريد، ويقاوم انتشار الحرائق.","e10-2-1-0":"صحراء وادي رم من أجمل أماكن رصد النجوم في الأردن لصفاء سمائها وبُعدها عن أضواء المدن.","e10-2-1-1":"يعرف الحدّاد درجة حرارة الحديد من لونه: أحمر ثم برتقالي ثم أصفر ثم أبيض، تمامًا كما تدلّ ألوان النجوم على حرارتها.","e10-2-1-2":"الشمس نجم متوسّط في التسلسل الرئيس، وستتحوّل بعد مليارات السنين إلى عملاق أحمر.","e10-2-2-0":"استخدم البحّارة والمسافرون في الصحراء الكوكبات ونجم القطب لتحديد الاتجاهات ليلًا.","e10-2-3-0":"في عام 2019 التُقطت أوّل صورة لظلّ ثقب أسود، ويستخدم العلماء انحناء الضوء حول المجرّات لتقدير كتلها.","s8-1-1-0":"تستخلص مختبرات الطبّ الشرعي DNA من قطرة دم أو شعرة للتعرّف على الأشخاص، بالفكرة نفسها التي استخلصتِ بها DNA الفراولة أو البصل.","s8-1-1-1":"قاعدة A مقابل T وC مقابل G هي ما يسمح للخلية بنسخ DNA بدقّة في كل انقسام؛ وعليها تقوم فحوص الأمراض الوراثية.","s8-1-2-0":"يُكثَّر النعناع والورد والعنب في المشاتل الأردنية بالعُقل، فتنتج نباتات مطابقة للأم بسرعة ودون بذور.","s8-1-2-1":"يفحص أطبّاء المختبرات الكروموسومات في الخلايا المنقسمة لتشخيص بعض المتلازمات الوراثية مثل متلازمة داون.","s8-1-3-0":"تُستخدم بصمة DNA في إثبات النسب، وكشف الجرائم، والتعرّف على المفقودين في الكوارث.","s8-2-1-0":"يستنتج الأطبّاء ما بداخل الجسم دون فتحه، بالأشعة السينية والتصوير بالموجات فوق الصوتية، كما استنتج العلماء تركيب الذرّة.","s8-2-1-1":"شاشات الهواتف ورقائق الحاسوب تعمل بالتحكّم في حركة الإلكترونات داخل الذرّات والمواد.","s8-2-2-0":"موقع العنصر في الجدول الدوري يتنبّأ بسلوكه؛ لذلك يُخزَّن الصوديوم والبوتاسيوم (المجموعة الأولى) تحت الزيت لشدّة نشاطهما.","s8-2-2-1":"يختار المهندسون عناصر من المجموعة نفسها لصناعة بدائل متشابهة الخصائص، مثل السيليكون والجرمانيوم في الإلكترونيات.","s8-3-1-0":"تغطس الغوّاصات وتطفو بإدخال الماء إلى خزّاناتها أو إخراجه، تمامًا كالغوّاص الديكارتي في القارورة.","s8-3-1-1":"تُبنى السدود أعرض عند قاعدتها لأن ضغط الماء يزداد بزيادة العمق، مثل سدّ الملك طلال.","s8-3-2-0":"يكشف الصاغة الذهب المغشوش بقياس كثافته بإزاحة الماء، كما فعل أرخميدس مع تاج الملك.","s8-3-2-1":"تطفو السفن الحديدية الضخمة لأن كثافتها الكلّية (الحديد مع الهواء داخلها) أقل من كثافة الماء.","s8-4-1-0":"البحر الميت ووادي عربة في الأردن يقعان على حدّ صفيحتين تنزلق إحداهما بجانب الأخرى (صدع البحر الميت التحويلي).","s8-4-1-1":"البحر الأحمر يتّسع ببطء لأن صفيحتيه تتباعدان، فتتكوّن قشرة محيطية جديدة في منتصفه.","s8-4-2-0":"تُستخرج الأملاح من البحر الميت بتبخير مياهه في برك شمسية واسعة، فتترسّب البلّورات كما في التجربة.","s8-4-3-0":"ترصد محطّات قياس جودة الهواء في المدن الدقائق العالقة يوميًّا، وتحذّر مرضى الربو عند ارتفاع التلوّث.","s8-4-3-1":"الزراعة في العبوات المعاد استخدامها فكرة حدائق المنازل والأسطح، وتقلّل النفايات البلاستيكية التي تبقى مئات السنين.","s8-4-3-2":"تملّح التربة بسبب الريّ بمياه مالحة مشكلة زراعية في وادي الأردن، ويواجهها المزارعون بالريّ بالتنقيط واختيار نباتات تتحمّل الملوحة.","b9-1-1-0":"نحفظ الخبز في الثلّاجة أو الفريزر ليتأخّر نموّ العفن، ونرمي الخبز المتعفّن كاملًا لأن خيوط الفطر تنتشر داخله.","b9-1-2-0":"تتّجه نباتات الزينة في البيت نحو النافذة؛ لذلك ندير الأصيص بين حين وآخر لينمو النبات مستقيمًا.","b9-1-2-1":"المطر الحمضي الناتج من عوادم المصانع والسيارات يضرّ بالغابات والمحاصيل ويُتلف واجهات المباني الحجرية.","b9-1-3-0":"يبحث العلماء عن الحياة على الكواكب الأخرى بالبحث عن خصائص الحياة نفسها، مثل الحاجة إلى الماء والطاقة.","b9-1-3-1":"يحصي الباحثون في محميّة ضانا وغابات عجلون أنواع الكائنات لمتابعة التنوّع الحيوي وحمايته.","b9-2-1-0":"الجدار الخلوي الصلب هو ما يجعل الخضار مقرمشة، ويعطي الأشجار قدرتها على الوقوف عاليًا.","b9-2-1-1":"يذوب السكّر وينتشر في الشاي الساخن أسرع من البارد؛ لأن الجزيئات تتحرّك أسرع بارتفاع درجة الحرارة.","b9-2-1-2":"نحفظ المخلّلات في محلول ملحي مركّز لأن البكتيريا تفقد ماءها بالخاصية الأسموزية فلا تنمو.","b9-2-2-0":"يضع الخبّاز العجين في مكان دافئ لا ساخن جدًّا ليختمر جيّدًا؛ فالخميرة كائن حيّ تقتلها الحرارة العالية.","b9-2-2-1":"تُزرع الخضار في البيوت البلاستيكية في الأغوار لتحصل على ضوء وحرارة مناسبين فتصنع غذاءها وتنمو أسرع.","b10-1-1-0":"تكيّف مناقير طيور الدوري وغيرها مع غذائها مثال حيّ على الانتقاء الطبيعي، كما لاحظ داروين في عصافير جزر غالاباغوس.","b10-1-1-1":"تُعرض في متاحف التاريخ الطبيعي أحافير طبعات وقوالب لكائنات بحرية قديمة، ووجود أحافير بحرية في صخور الأردن يدلّ على أن أرضه كانت مغمورة بالبحر قديمًا.","b10-2-1-0":"تتبّع المخالطين هو ما فعلته وزارة الصحّة في الأوبئة للحدّ من انتشار العدوى، مثل جائحة كورونا.","b10-2-2-0":"مرض جنون البقر سببه بريونات؛ لذلك تُفحص اللحوم المستوردة وتُمنع أعلاف معيّنة للحيوانات.","b10-3-1-0":"تفتح الهواتف بالبصمة، وتستخدم الأجهزة الأمنية تصنيف البصمات للتعرّف على الأشخاص؛ فلا تتطابق بصمتان أبدًا.","b10-3-2-0":"يحدّد الأطبّاء شكل البكتيريا المسبّبة للمرض تحت المجهر ليختاروا المضاد الحيوي المناسب.","b10-3-2-1":"البكتيريا النافعة في اللبن تساعد على الهضم، وتُستخدم مع الحليب في صناعة اللبنة والجبنة واللبن الجميد.","b10-3-3-0":"تراقب مختبرات المياه الطلائعيات في مياه الشرب لأن بعضها مثل الأميبا قد يسبّب أمراض الجهاز الهضمي.","b10-3-4-0":"المشروم الذي نأكله فطر، لكن بعض الفطريات البرّية سامّة جدًّا؛ فلا نقطف الفطر من البرّية أبدًا.","b10-3-4-1":"نفخ العجين وفتحاته الصغيرة في الخبز سببها غاز CO₂ الذي تنتجه الخميرة.","c9-1-1-0":"لافتات النيون الملوّنة ومصابيح الشوارع الصفراء (بخار الصوديوم) تعمل بتوهّج الغازات عند مرور التيار فيها.","c9-1-1-1":"تُطلى الحلي والأدوات بطبقة رقيقة من الفلزّ بالتحليل الكهربائي، ويُنقّى النحاس المستخدم في الأسلاك بالطريقة نفسها.","c9-1-1-2":"شاشات التلفاز القديمة كانت أنابيب أشعة مهبطية توجّه الإلكترونات بمجال مغناطيسي لترسم الصورة.","c9-1-2-0":"الغازات النبيلة متشابهة في خمولها؛ لذلك يُملأ بالأرغون داخل بعض المصابيح، ويُستخدم الهيليوم الخفيف في البالونات.","c9-2-1-0":"يقيس المزارعون pH التربة قبل الزراعة، ويضبط مربّو الأسماك pH مياه الأحواض للحفاظ على حياتها.","c9-2-1-1":"حمض المعدة (HCl) قويّ يساعد على الهضم وقتل الجراثيم، ولذلك تُبطَّن المعدة بمخاط يحميها.","c9-2-2-0":"دواء حموضة المعدة قاعدة ضعيفة تعادل الحمض الزائد، ويُضاف الجير إلى التربة الحمضية لمعادلتها.","c9-2-2-1":"محلول صودا الخبز قاعدي فيُستخدم في تنظيف بقايا الحموض وإزالة الروائح، بينما محلول ملح الطعام متعادل لا يؤثّر في الكواشف.","c10-1-1-0":"يحلّل علماء الفلك طيف ضوء النجوم الخطّي ليعرفوا العناصر المكوّنة لها دون الوصول إليها.","c10-1-1-1":"ألوان الألعاب النارية سببها أملاح الفلزّات: السترونشيوم أحمر، والنحاس أخضر مزرقّ، والصوديوم أصفر.","c10-1-2-0":"الخلايا الشمسية في المزارع الشمسية الأردنية مثل معان تحوّل ضوء الشمس إلى كهرباء بالتأثير الكهروضوئي.","c10-2-1-0":"يتنبّأ الكيميائيون بخصائص عنصر جديد من موقعه في الجدول، كما تنبّأ مندليف بعناصر قبل اكتشافها.","c10-2-2-0":"حجم أيون الليثيوم الصغير يجعله يتحرّك بسهولة داخل البطّاريات، لذلك تعمل بطّاريات الهواتف بأيونات الليثيوم.","c10-3-1-0":"الروابط التساهمية القويّة في الماس تجعله أقسى مادّة طبيعية، وتُستخدم في أدوات القطع والحفر.","c10-3-2-0":"عرق الجسم يحتوي على أيونات ذائبة؛ لذلك يكون الجلد المبلّل أخطر عند لمس الكهرباء.","c10-3-2-1":"محلول السكّر لا يوصل الكهرباء، بخلاف المشروبات الرياضية التي تحتوي على أملاح (إلكتروليتات) تعوّض ما يفقده الجسم بالعرق."};const NS="http://www.w3.org/2000/svg";
const FILES={s8:"g8-sci",b9:"g9-bio",c9:"g9-chem",p9:"g9-phys",e9:"g9-earth",b10:"g10-bio",c10:"g10-chem",p10:"g10-phys",e10:"g10-earth"};
const $=s=>document.querySelector(s);
function h(t,a={},...k){const e=document.createElement(t);for(const[x,y]of Object.entries(a)){if(y==null||y===false)continue;if(x==="class")e.className=y;else if(x==="style"&&typeof y==="object")Object.assign(e.style,y);else if(x.startsWith("on"))e.addEventListener(x.slice(2),y);else e.setAttribute(x,y===true?"":y);}for(const c of k.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e;}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),2600);}
function load(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.append(s);});}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const lerp=(a,b,t)=>a+(b-a)*t;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/* ================= مكتبة الرسم ================= */
function Scene(svg){
  const S={svg,W:800,H:500};let gid=0;const defs=mk("defs",{},svg);
  function mk(tag,at={},par){const e=document.createElementNS(NS,tag);for(const k in at)if(at[k]!=null)e.setAttribute(k,at[k]);if(par)par.append(e);return e;}
  S.mk=mk;
  S.g=(par,at)=>mk("g",at||{},par||S.layer);
  S.lg=(stops,vert,x1)=>{const id="g"+(++gid);const g=mk("linearGradient",vert?{id,x1:0,y1:0,x2:0,y2:1}:{id,x1:x1||0,y1:0,x2:1,y2:0},defs);stops.forEach((c,i)=>mk("stop",{offset:(Array.isArray(c)?c[1]:i/(stops.length-1)),"stop-color":Array.isArray(c)?c[0]:c,...(Array.isArray(c)&&c[2]!=null?{"stop-opacity":c[2]}:{})},g));return "url(#"+id+")";};
  S.rg=(stops,cx,cy,r)=>{const id="g"+(++gid);const g=mk("radialGradient",{id,cx:cx??.5,cy:cy??.5,r:r??.5},defs);stops.forEach((c,i)=>mk("stop",{offset:(Array.isArray(c)?c[1]:i/(stops.length-1)),"stop-color":Array.isArray(c)?c[0]:c,...(Array.isArray(c)&&c[2]!=null?{"stop-opacity":c[2]}:{})},g));return "url(#"+id+")";};
  S.clip=(shape)=>{const id="c"+(++gid);const c=mk("clipPath",{id},defs);c.append(shape);return "url(#"+id+")";};
  S.filt=(()=>{const f=mk("filter",{id:"sh",x:"-20%",y:"-20%",width:"140%",height:"150%"},defs);mk("feDropShadow",{dx:0,dy:4,stdDeviation:4,"flood-opacity":.25},f);
    const f2=mk("filter",{id:"bl"},defs);mk("feGaussianBlur",{stdDeviation:3},f2);return 1;})();
  S.rect=(x,y,w,h,at,par)=>mk("rect",{x,y,width:w,height:h,...at},par||S.layer);
  S.circ=(cx,cy,r,at,par)=>mk("circle",{cx,cy,r,...at},par||S.layer);
  S.ell=(cx,cy,rx,ry,at,par)=>mk("ellipse",{cx,cy,rx,ry,...at},par||S.layer);
  S.path=(d,at,par)=>mk("path",{d,...at},par||S.layer);
  S.line=(x1,y1,x2,y2,at,par)=>mk("line",{x1,y1,x2,y2,stroke:"#333","stroke-width":2,...at},par||S.layer);
  S.text=(x,y,s,at,par)=>{const t=mk("text",{x,y,"text-anchor":"middle","font-size":16,"font-weight":700,fill:"#2B1218","font-family":"Noto Naskh Arabic,Tahoma,sans-serif",...(/[\u0600-\u06FF]/.test(s)?{}:{direction:"ltr","unicode-bidi":"plaintext"}),...at},par||S.layer);t.textContent=s;return t;};
  S.emo=(x,y,ch,size,par)=>{const t=mk("text",{x,y,"text-anchor":"middle","dominant-baseline":"central","font-size":size||40},par||S.layer);t.textContent=ch;return t;};
  S.tr=(g,x,y,r,s)=>{g._x=x;g._y=y;g._r=r||0;g._s=s??1;g.setAttribute("transform","translate("+x+" "+y+")"+(r?" rotate("+r+")":"")+(s!=null&&s!==1?" scale("+s+")":""));return g;};
  S.label=(x,y,s,par,col)=>{const g=S.g(par);const r=S.rect(-20,-17,40,24,{rx:12,fill:col||"#7A1F2E",opacity:.92},g);const t=S.text(0,0,s,{"font-size":14,fill:"#fff"},g);
    const fit=()=>{let w;try{w=t.getComputedTextLength();}catch(e){w=0;}if(!w)w=String(t.textContent).length*8;w=Math.max(40,w+20);r.setAttribute("x",-w/2);r.setAttribute("width",w);};
    g.set=v=>{t.textContent=v;t.setAttribute("direction",/[\u0600-\u06FF]/.test(v)?"rtl":"ltr");fit();};S.tr(g,x,y);requestAnimationFrame(fit);fit();return g;};
  /* المسرح: جدار ومنضدة */
  S.room=(opt={})=>{const b=S.g(S.bg);S.rect(0,0,800,500,{fill:S.lg([opt.wall1||"#e8f1f6",opt.wall2||"#d4e3ec"],1)},b);
    for(let i=0;i<6;i++)S.rect(40+i*130,30,90,4,{fill:"#c8d9e3",rx:2},b);
    if(opt.table!==false){S.rect(0,392,800,108,{fill:S.lg(["#c9945c","#a8743f"],1)},b);S.rect(0,388,800,10,{fill:"#e0b47c"},b);for(let i=0;i<9;i++)S.path("M"+(i*100+20)+" 400 q 30 40 10 100",{stroke:"#9d6a37","stroke-width":1.5,fill:"none",opacity:.35},b);}
    return b;};
  /* ---------- أدوات المختبر ---------- */
  S.beaker=(x,y,w,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const L={g,w,h,lvl:o.lvl||0,col:o.col||"#7cc4f2"};
    const cl=S.clip(mk("rect",{x:-w/2+4,y:-h,width:w-8,height:h-4,rx:6}));
    L.cl=cl;L.liq=S.rect(-w/2+4,0,w-8,0,{fill:L.col,"clip-path":cl,opacity:.85},g);L.top=S.ell(0,0,w/2-4,4,{fill:"#fff",opacity:.35},g);
    S.path("M"+(-w/2)+" "+(-h)+" L"+(-w/2)+" -6 Q"+(-w/2)+" 0 "+(-w/2+6)+" 0 L"+(w/2-6)+" 0 Q"+(w/2)+" 0 "+(w/2)+" -6 L"+(w/2)+" "+(-h)+" M"+(-w/2)+" "+(-h)+" l -6 -5",{fill:S.lg([["#fff",0,.35],["#cfe6f5",.5,.15],["#fff",1,.4]]),stroke:"#7f9fb3","stroke-width":2.5},g);
    for(let i=1;i<5;i++)S.line(w/2-14,-i*h/5,w/2-4,-i*h/5,{stroke:"#7f9fb3","stroke-width":1.5},g);
    S.rect(-w/2+7,-h+8,6,h-20,{fill:"#fff",opacity:.5,rx:3},g);
    if(o.label)S.text(0,18,o.label,{"font-size":13,fill:"#3b4a55"},g);
    L.set=(lv,col)=>{if(lv!=null)L.lvl=lv;if(col)L.col=col;const hh=(h-6)*clamp(L.lvl,0,1);L.liq.setAttribute("y",-hh-2);L.liq.setAttribute("height",hh);L.liq.setAttribute("fill",L.col);L.top.setAttribute("cy",-hh-2);L.top.style.display=L.lvl>0?"":"none";};
    L.to=(lv,ms,col)=>{const a=L.lvl;if(col)L.set(null,col);return S.tween(ms||700,t=>L.set(lerp(a,lv,t)));};L.set();return L;};
  S.tube=(x,y,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y,o.rot||0);const w=o.w||30;const T={g,h,w,lvl:o.lvl||0,col:o.col||"#7cc4f2"};
    const shape="M"+(-w/2)+" "+(-h)+" L"+(-w/2)+" "+(-w/2)+" A"+(w/2)+" "+(w/2)+" 0 0 0 "+(w/2)+" "+(-w/2)+" L"+(w/2)+" "+(-h);
    const cl=S.clip(mk("path",{d:shape+"Z"}));T.liq=S.rect(-w/2,0,w,0,{fill:T.col,"clip-path":cl,opacity:.88},g);T.inner=S.g(g);T.inner.setAttribute("clip-path",cl);
    S.path(shape,{fill:S.lg([["#fff",0,.3],["#dff0fb",.5,.08],["#fff",1,.35]]),stroke:"#7f9fb3","stroke-width":2.5},g);S.rect(-w/2+4,-h+8,4,h-w,{fill:"#fff",opacity:.55,rx:2},g);
    S.ell(0,-h,w/2+3,4,{fill:"none",stroke:"#7f9fb3","stroke-width":2.5},g);if(o.label)S.text(0,22,o.label,{"font-size":13,fill:"#3b4a55"},g);
    T.set=(lv,col)=>{if(lv!=null)T.lvl=lv;if(col)T.col=col;const hh=h*clamp(T.lvl,0,1);T.liq.setAttribute("y",-hh);T.liq.setAttribute("height",hh);T.liq.setAttribute("fill",T.col);};
    T.to=(lv,ms,col)=>{const a=T.lvl;if(col)T.set(null,col);return S.tween(ms||700,t=>T.set(lerp(a,lv,t)));};T.set();return T;};
  S.flask=(x,y,s,o={})=>{const g=S.g(o.par);S.tr(g,x,y);s=s||1;const F={g,lvl:o.lvl||0,col:o.col||"#7cc4f2"};const d="M-14 -120 L-14 -70 L-55 -8 Q-60 0 -50 0 L50 0 Q60 0 55 -8 L14 -70 L14 -120";
    const cl=S.clip(mk("path",{d:d+"Z"}));F.liq=S.rect(-60,0,120,0,{fill:F.col,"clip-path":cl,opacity:.85},g);F.inner=S.g(g);F.inner.setAttribute("clip-path",cl);S.path(d,{fill:S.lg([["#fff",0,.3],["#dff0fb",.5,.1],["#fff",1,.35]]),stroke:"#7f9fb3","stroke-width":2.5},g);
    if(o.label)S.text(0,20,o.label,{"font-size":13,fill:"#3b4a55"},g);
    F.set=(lv,col)=>{if(lv!=null)F.lvl=lv;if(col)F.col=col;const hh=110*clamp(F.lvl,0,1);F.liq.setAttribute("y",-hh);F.liq.setAttribute("height",hh);F.liq.setAttribute("fill",F.col);};
    F.to=(lv,ms,col)=>{const a=F.lvl;if(col)F.set(null,col);return S.tween(ms||700,t=>F.set(lerp(a,lv,t)));};F.set();if(s!==1)g.setAttribute("transform",g.getAttribute("transform")+" scale("+s+")");return F;};
  S.dish=(x,y,r,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.ell(0,6,r+6,(r+6)*.32,{fill:"#000",opacity:.12},g);S.ell(0,0,r,r*.35,{fill:o.fill||"#f4efe2",stroke:"#9fb7c6","stroke-width":2},g);const inner=S.g(g);S.ell(0,-4,r,r*.35,{fill:"#fff",opacity:.2,stroke:"#b9cfdc","stroke-width":2},g);if(o.label)S.text(0,r*.35+22,o.label,{"font-size":13,fill:"#3b4a55"},g);return {g,inner};};
  S.burner=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-30,-12,60,12,{rx:4,fill:"#5c6770"},g);S.rect(-9,-80,18,70,{fill:S.lg(["#8a99a4","#cfd8de","#7d8b95"]),rx:3},g);S.rect(-12,-40,24,10,{fill:"#4d5961",rx:2},g);
    const fl=S.g(g);S.path("M0 -82 C -18 -110 -6 -140 0 -170 C 6 -140 18 -110 0 -82Z",{fill:S.lg([["#ffe27a",0],["#ff8a1f",.6],["#ff4d00",1]],1)},fl);S.path("M0 -84 C -8 -100 -3 -115 0 -128 C 3 -115 8 -100 0 -84Z",{fill:"#5aa9ff",opacity:.9},fl);
    fl.style.transformOrigin="0px -82px";fl.style.transformBox="view-box";const B={g,fl,lit:false};B.on=(v)=>{B.lit=v;fl.style.display=v?"":"none";};B.on(!!o.on);
    let t0=0;const fk=ts=>{if(B.lit){const s=1+Math.sin(ts/90)*.05+Math.sin(ts/37)*.03;fl.setAttribute("transform","translate(0 -82) scale("+(1/s)+" "+s+") translate(0 82)");}requestAnimationFrame(fk);};requestAnimationFrame(fk);return B;};
  S.lamp=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y,o.rot||0);const beam=S.path("M-10 30 L-120 300 L120 300 L10 30Z",{fill:S.lg([["#fff6b0",0,.75],["#fff6b0",1,0]],1),opacity:0},g);
    S.rect(-6,-60,12,60,{fill:"#666"},g);S.path("M-40 0 L40 0 L22 -38 L-22 -38Z",{fill:S.lg(["#c62828","#ef5350"]),stroke:"#8e1d1d","stroke-width":2},g);const bulb=S.circ(0,6,14,{fill:"#ddd"},g);
    const L={g,beam,bulb,on(v,k){beam.setAttribute("opacity",v?(k??1)*.9:0);bulb.setAttribute("fill",v?"#fff59d":"#ddd");}};L.on(!!o.on);return L;};
  S.thermo=(x,y,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const mn=o.min??0,mx=o.max??100;S.rect(-9,-h,18,h,{rx:9,fill:"#fff",stroke:"#8aa",["stroke-width"]:2},g);S.circ(0,10,14,{fill:"#e53935",stroke:"#8aa","stroke-width":2},g);
    const col=S.rect(-4,0,8,0,{fill:"#e53935"},g);for(let i=0;i<=5;i++){const yy=-12-(h-24)*i/5;S.line(9,yy,16,yy,{stroke:"#556","stroke-width":1.5},g);S.text(30,yy+5,String(Math.round(mn+(mx-mn)*i/5)),{"font-size":11,fill:"#334"},g);}
    const lab=S.label(0,-h-18,"",g,"#c62828");const T={g,v:o.val??20,set(v){T.v=v;const hh=12+(h-24)*clamp((v-mn)/(mx-mn),0,1);col.setAttribute("y",-hh);col.setAttribute("height",hh+6);const tx=lab.querySelector("text");tx.textContent=Math.round(v*10)/10+" °C";tx.setAttribute("direction","ltr");}};T.set(T.v);return T;};
  S.screen=(x,y,w,txt,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-w/2,-22,w,40,{rx:8,fill:"#1d2a22",stroke:o.frame||"#556","stroke-width":3},g);const t=S.text(0,6,txt,{"font-size":20,fill:"#7dfc9a","font-family":"ui-monospace,monospace",direction:"ltr"},g);return {g,set(s){t.textContent=s;}};};
  S.balance=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.path("M-80 0 L80 0 L70 -36 L-70 -36Z",{fill:S.lg(["#e8edf1","#b8c4cc"],1),stroke:"#7d8b95","stroke-width":2},g);S.rect(-60,-46,120,10,{rx:4,fill:"#9aa8b1"},g);S.ell(0,-48,70,8,{fill:"#dfe6eb",stroke:"#7d8b95","stroke-width":2},g);
    const sc=S.screen(0,-12,90,"0.00 g",{par:g});sc.g.setAttribute("transform","translate(0 -12) scale(.7)");return {g,set(v){sc.set(v.toFixed(o.dp??2)+" g");}};};
  S.watch=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-6,-46,12,10,{fill:"#555",rx:2},g);S.circ(0,0,38,{fill:"#fff",stroke:"#455a64","stroke-width":5},g);for(let i=0;i<12;i++){const a=i*Math.PI/6;S.line(Math.sin(a)*30,-Math.cos(a)*30,Math.sin(a)*35,-Math.cos(a)*35,{stroke:"#455a64","stroke-width":2},g);}
    const hand=S.line(0,0,0,-30,{stroke:"#c62828","stroke-width":3},g);S.circ(0,0,4,{fill:"#c62828"},g);const lab=S.text(0,60,"0.0 s",{"font-size":15,direction:"ltr"},g);return {g,set(s,unit){hand.setAttribute("transform","rotate("+(s%60*6)+")");lab.textContent=(unit?s:s.toFixed(1)+" s");}};};
  S.dropper=(x,y,col,o={})=>{const g=S.g(o.par);S.tr(g,x,y,o.rot||0);S.rect(-7,-70,14,60,{fill:S.lg([["#fff",0,.5],["#dff0fb",1,.3]]),stroke:"#7f9fb3","stroke-width":2,rx:3},g);S.rect(-6,-40,12,28,{fill:col||"#888",opacity:.8},g);S.path("M-4 -10 L0 8 L4 -10Z",{fill:"#cfe",stroke:"#7f9fb3","stroke-width":1.5},g);S.rect(-10,-100,20,32,{rx:9,fill:o.bulb||"#e53935"},g);if(o.label)S.text(0,-108,o.label,{"font-size":12,fill:"#334"},g);return g;};
  S.bottle=(x,y,col,label,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-24,-80,48,80,{rx:8,fill:S.lg([[col,0,.9],["#fff",.45,.6],[col,1,.9]]),stroke:"#5d4037","stroke-width":2},g);S.rect(-10,-100,20,22,{fill:o.cap||"#37474f",rx:3},g);S.rect(-20,-58,40,30,{fill:"#fff",rx:4,opacity:.95},g);
    S.text(0,-38,label||"",{"font-size":label&&label.length>6?9:12,fill:"#333"},g);return g;};
  S.pot=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.path("M-45 -55 L45 -55 L35 0 L-35 0Z",{fill:S.lg(["#c76b3c","#e08a52","#b85b2e"])},g);S.rect(-50,-62,100,12,{rx:4,fill:"#a8532b"},g);S.ell(0,-60,44,7,{fill:"#5b3a22"},g);
    const plant=S.g(g);plant.setAttribute("transform","translate(0 -60)");if(o.label)S.text(0,22,o.label,{"font-size":13,fill:"#3b4a55"},g);
    const P={g,plant,h:0,bend:0,n:o.n||3,col:o.col||"#43a047",draw(){plant.innerHTML="";const n=P.n;for(let i=0;i<n;i++){const ox=(i-(n-1)/2)*18,hh=P.h*(0.85+0.15*Math.sin(i*2.1));if(hh<2)continue;const b=P.bend*hh*.7;
      S.path("M"+ox+" 0 Q"+(ox+b*.2)+" "+(-hh*.6)+" "+(ox+b)+" "+(-hh),{stroke:P.col==="#43a047"?"#2e7d32":P.col,"stroke-width":3,fill:"none","stroke-linecap":"round"},plant);
      if(hh>12){S.ell(ox+b-8,-hh,9,4.5,{fill:P.col,transform:"rotate(-25 "+(ox+b-8)+" "+(-hh)+")"},plant);S.ell(ox+b+8,-hh,9,4.5,{fill:P.col,transform:"rotate(25 "+(ox+b+8)+" "+(-hh)+")"},plant);}}}};P.draw();return P;};
  S.bulb=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const glow=S.circ(0,-30,50,{fill:S.rg([["#fff59d",0,.9],["#fff59d",1,0]]),opacity:0},g);const gl=S.circ(0,-30,22,{fill:"#eee",stroke:"#999","stroke-width":2},g);S.rect(-11,-10,22,16,{fill:"#9e9e9e",rx:3},g);S.path("M-6 -22 l4 -10 l4 10 l4 -10",{stroke:"#666","stroke-width":1.5,fill:"none"},g);
    return {g,on(k){glow.setAttribute("opacity",k?Math.min(1,k):0);gl.setAttribute("fill",k?"#fff59d":"#eee");}};};
  S.battery=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-40,-22,80,44,{rx:6,fill:S.lg(["#263238","#455a64"],1)},g);S.rect(-40,-22,26,44,{rx:6,fill:"#f9a825"},g);S.rect(40,-8,6,16,{fill:"#90a4ae"},g);S.text(-2,6,o.v||"6 V",{"font-size":14,fill:"#fff",direction:"ltr"},g);S.text(52,-12,"+",{"font-size":16,fill:"#c62828"},g);S.text(-52,-12,"−",{"font-size":16,fill:"#1565c0"},g);return g;};
  S.wire=(pts,col,par)=>S.path("M"+pts.map(p=>p.join(" ")).join(" L"),{stroke:col||"#d32f2f","stroke-width":4,fill:"none","stroke-linejoin":"round","stroke-linecap":"round"},par||S.layer);
  S.ruler=(x,y,len,o={})=>{const g=S.g(o.par);S.tr(g,x,y,o.rot||0);const n=o.n||10,pp=len/n;S.rect(0,-26,len,26,{fill:S.lg(["#fff3b0","#ffe082"],1),stroke:"#b08b2a","stroke-width":1.5,rx:3},g);for(let i=0;i<=n;i++){S.line(i*pp,-26,i*pp,-14,{stroke:"#333","stroke-width":1.5},g);if(o.sub)for(let j=1;j<o.sub&&i<n;j++)S.line(i*pp+j*pp/o.sub,-26,i*pp+j*pp/o.sub,-20,{stroke:"#333","stroke-width":.8},g);S.text(i*pp,-2,String(i*(o.step||1)),{"font-size":10,fill:"#333",direction:"ltr"},g);}return g;};
  S.arrow=(x1,y1,x2,y2,col,par,w)=>{const g=S.g(par);const a=Math.atan2(y2-y1,x2-x1);S.line(x1,y1,x2-Math.cos(a)*10,y2-Math.sin(a)*10,{stroke:col||"#c62828","stroke-width":w||4,"stroke-linecap":"round"},g);S.path("M"+x2+" "+y2+" L"+(x2-Math.cos(a-0.45)*16)+" "+(y2-Math.sin(a-0.45)*16)+" L"+(x2-Math.cos(a+0.45)*16)+" "+(y2-Math.sin(a+0.45)*16)+"Z",{fill:col||"#c62828"},g);return g;};
  S.bag=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.path("M-50 -110 L50 -110 L56 0 Q0 10 -56 0Z",{fill:S.lg([["#fff",0,.55],["#e3f2fd",1,.35]]),stroke:"#90a4ae","stroke-width":2},g);S.rect(-52,-118,104,8,{fill:"#42a5f5",rx:3},g);const inner=S.g(g);return {g,inner};};
  S.spring=(x,y,o={})=>{const g=S.g(o.par);S.tr(g,x,y);S.rect(-16,0,32,150,{rx:8,fill:S.lg(["#eceff1","#cfd8dc"]),stroke:"#78909c","stroke-width":2},g);for(let i=0;i<=10;i++){S.line(-16,12+i*12,-6,12+i*12,{stroke:"#455a64"},g);if(i%2===0)S.text(-28,16+i*12,String(i/2),{"font-size":10,direction:"ltr"},g);}
    const ptr=S.rect(-12,10,24,4,{fill:"#c62828"},g);const rod=S.line(0,150,0,170,{stroke:"#555","stroke-width":3},g);const hook=S.path("M0 170 q 8 4 0 12 q -8 4 -4 -4",{stroke:"#555","stroke-width":3,fill:"none"},g);
    return {g,set(N){const d=clamp(N,0,5)*24;ptr.setAttribute("y",10+d);rod.setAttribute("y2",170+d);hook.setAttribute("transform","translate(0 "+d+")");},hookY:()=>170};};
  S.cylinder=(x,y,h,o={})=>{const w=o.w||40;const B=S.beaker(x,y,w,h,{...o,label:o.label});for(let i=1;i<10;i++)S.line(-w/2+3,-i*h/10,-w/2+12,-i*h/10,{stroke:"#7f9fb3","stroke-width":1.2},B.g);S.rect(-w/2-14,-2,w+28,8,{rx:3,fill:"#7f9fb3"},B.g);return B;};
  S.star=(x,y,r,col,par)=>S.path(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;return (i?"L":"M")+(x+Math.cos(a)*rr)+" "+(y+Math.sin(a)*rr);}).join("")+"Z",{fill:col||"#ffd54f"},par||S.layer);
  S.bubbles=(x,y,w,n,o={})=>{const g=S.g(o.par);for(let i=0;i<n;i++){const b=S.circ(x+(Math.random()-.5)*w,y,2+Math.random()*3,{fill:o.col||"#fff",opacity:.8},g);const sp=.4+Math.random()*.8,d=Math.random()*1000,H=o.h||80;let t0=null;const st=ts=>{if(!b.isConnected)return;if(t0==null)t0=ts;const p=((ts-t0)/1000*sp+d/1000)%1;b.setAttribute("cy",y-p*H);b.setAttribute("opacity",.85*(1-p));requestAnimationFrame(st);};requestAnimationFrame(st);}return g;};
  S.tween=(ms,fn)=>new Promise(res=>{const t0=performance.now()*1;const f=now=>{const t=clamp((now-t0)/ms/(S.speed||1),0,1);fn(ease(t),t);if(t<1)requestAnimationFrame(f);else res();};requestAnimationFrame(f);});
  S.moveTo=(g,x,y,ms,r)=>{const x0=g._x||0,y0=g._y||0,r0=g._r||0,s=g._s??1;return S.tween(ms||600,t=>S.tr(g,lerp(x0,x,t),lerp(y0,y,t),r!=null?lerp(r0,r,t):r0,s));};
  S.pour=async(g,x,y,ang,fn,ms)=>{const ox=g._x,oy=g._y;await S.moveTo(g,x,y,500);await S.moveTo(g,x,y,350,ang);if(fn)await fn();await S.moveTo(g,x,y,300,0);await S.moveTo(g,ox,oy,450,0);};
  S.stream=(x1,y1,y2,col,ms)=>{const l=S.line(x1,y1,x1,y1,{stroke:col,"stroke-width":6,"stroke-linecap":"round",opacity:.8},S.fx);return S.tween(300,t=>l.setAttribute("y2",lerp(y1,y2,t))).then(()=>sleep(ms||600)).then(()=>S.tween(250,t=>l.setAttribute("y1",lerp(y1,y2,t)))).then(()=>l.remove());};
  /* ===== مظهر واقعي للمختبر والأدوات الزجاجية (يحلّ محلّ الرسوم البسيطة أعلاه) ===== */
  const GE="#7f97a6";
  const glassFill=()=>S.lg([["#93adbd",0,.55],["#e3f0f7",.1,.2],["#ffffff",.42,.04],["#e3f0f7",.86,.2],["#93adbd",1,.5]]);
  const liqShade=()=>S.lg([["#000",0,.24],["#000",.16,0],["#fff",.38,.16],["#fff",.52,0],["#000",.84,.05],["#000",1,.26]]);
  const shadow=(g,rx,ry,dy)=>S.ell(0,dy||3,rx,ry||5,{fill:"#2b2016",opacity:.22,filter:"url(#bl)"},g);
  S.room=(opt={})=>{const b=S.g(S.bg);S.rect(0,0,800,500,{fill:S.lg([opt.wall1||"#f2f6f8",opt.wall2||"#dde6ec"],1)},b);
    const tiles=S.g(b);tiles.setAttribute("opacity",".55");for(let x=0;x<=800;x+=48)S.line(x,0,x,opt.table===false?500:388,{stroke:"#fff","stroke-width":1.4},tiles);for(let y=0;y<(opt.table===false?500:388);y+=48)S.line(0,y,800,y,{stroke:"#fff","stroke-width":1.4},tiles);
    S.ell(400,-40,420,170,{fill:S.rg([["#ffffff",0,.75],["#ffffff",1,0]]),opacity:.9},b);
    if(opt.table!==false){S.rect(0,372,800,18,{fill:S.lg(["#dfe5e9","#cdd5db"],1)},b);
      S.rect(0,390,800,110,{fill:S.lg([["#e9edf0",0],["#cfd6db",.35],["#b7c0c6",1]],1)},b);
      S.rect(0,388,800,6,{fill:"#f8fafb"},b);S.line(0,394,800,394,{stroke:"#9aa6ae","stroke-width":1.2},b);
      S.rect(0,396,800,40,{fill:S.lg([["#ffffff",0,.35],["#ffffff",1,0]],1)},b);}
    return b;};
  S.beaker=(x,y,w,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const L={g,w,h,lvl:o.lvl||0,col:o.col||"#7cc4f2"};const ry=Math.max(3,w*.07);
    shadow(g,w/2+8,5,2);
    const cl=S.clip(mk("rect",{x:-w/2+3,y:-h,width:w-6,height:h-3,rx:6}));L.cl=cl;
    S.ell(0,-h,w/2-1,ry,{fill:"#d7e6ee",opacity:.35},g);
    L.liq=S.rect(-w/2+3,0,w-6,0,{fill:L.col,"clip-path":cl,opacity:.82},g);L.sh=S.rect(-w/2+3,0,w-6,0,{fill:liqShade(),"clip-path":cl},g);
    L.top2=S.ell(0,0,w/2-3,ry*.8,{fill:L.col,opacity:.95},g);L.top=S.ell(0,0,w/2-3,ry*.8,{fill:"#fff",opacity:.32,stroke:"#000","stroke-opacity":.12},g);
    S.path("M"+(-w/2)+" "+(-h)+" L"+(-w/2)+" -6 Q"+(-w/2)+" 0 "+(-w/2+6)+" 0 L"+(w/2-6)+" 0 Q"+(w/2)+" 0 "+(w/2)+" -6 L"+(w/2)+" "+(-h)+" M"+(-w/2)+" "+(-h)+" l -7 -4",{fill:glassFill(),stroke:GE,"stroke-width":1.8,"stroke-linejoin":"round"},g);
    S.rect(-w/2+4,-6,w-8,4,{fill:"#fff",opacity:.35,rx:2},g);
    for(let i=1;i<5;i++){S.line(w/2-16,-i*h/5,w/2-6,-i*h/5,{stroke:"#4b5d68","stroke-width":1.3,opacity:.75},g);if(i%2===0)S.line(w/2-11,-i*h/5+h/10,w/2-6,-i*h/5+h/10,{stroke:"#4b5d68","stroke-width":1,opacity:.6},g);}
    S.rect(-w/2+6,-h+10,5,h-22,{fill:"#fff",opacity:.78,rx:2.5},g);S.rect(-w/2+14,-h+16,2,h-46,{fill:"#fff",opacity:.35,rx:1},g);S.rect(w/2-9,-h+12,2.5,h-34,{fill:"#fff",opacity:.45,rx:1},g);
    S.ell(0,-h,w/2,ry,{fill:"none",stroke:GE,"stroke-width":1.8},g);S.path("M"+(-w/2+4)+" "+(-h+ry*.4)+" Q0 "+(-h+ry*1.3)+" "+(w/2-4)+" "+(-h+ry*.4),{stroke:"#fff","stroke-width":1.5,fill:"none",opacity:.7},g);
    if(o.label)S.text(0,20,o.label,{"font-size":13,fill:"#3b4a55"},g);
    L.set=(lv,col)=>{if(lv!=null)L.lvl=lv;if(col)L.col=col;const hh=(h-6)*clamp(L.lvl,0,1);[L.liq,L.sh].forEach(r=>{r.setAttribute("y",-hh-2);r.setAttribute("height",hh);});L.liq.setAttribute("fill",L.col);L.top2.setAttribute("fill",L.col);
      [L.top,L.top2].forEach(e=>{e.setAttribute("cy",-hh-2);e.style.display=L.lvl>0?"":"none";});};
    L.to=(lv,ms,col)=>{const a=L.lvl;if(col)L.set(null,col);return S.tween(ms||700,t=>L.set(lerp(a,lv,t)));};L.set();return L;};
  S.tube=(x,y,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y,o.rot||0);const w=o.w||30;const T={g,h,w,lvl:o.lvl||0,col:o.col||"#7cc4f2"};
    if(!o.rot)shadow(g,w/2+5,4,2);
    const shape="M"+(-w/2)+" "+(-h)+" L"+(-w/2)+" "+(-w/2)+" A"+(w/2)+" "+(w/2)+" 0 0 0 "+(w/2)+" "+(-w/2)+" L"+(w/2)+" "+(-h);
    const cl=S.clip(mk("path",{d:shape+"Z"}));T.liq=S.rect(-w/2,0,w,0,{fill:T.col,"clip-path":cl,opacity:.86},g);T.sh=S.rect(-w/2,0,w,0,{fill:liqShade(),"clip-path":cl},g);
    T.top=S.ell(0,0,w/2-1.5,2.6,{fill:"#fff",opacity:.35,"clip-path":cl},g);T.inner=S.g(g);T.inner.setAttribute("clip-path",cl);
    S.path(shape,{fill:glassFill(),stroke:GE,"stroke-width":1.8},g);S.rect(-w/2+4,-h+8,3.5,h-w,{fill:"#fff",opacity:.75,rx:2},g);S.rect(w/2-7,-h+12,2,h-w-8,{fill:"#fff",opacity:.4,rx:1},g);
    S.ell(0,-h,w/2+2.5,3.6,{fill:"none",stroke:GE,"stroke-width":2.2},g);if(o.label)S.text(0,22,o.label,{"font-size":13,fill:"#3b4a55"},g);
    T.set=(lv,col)=>{if(lv!=null)T.lvl=lv;if(col)T.col=col;const hh=h*clamp(T.lvl,0,1);[T.liq,T.sh].forEach(r=>{r.setAttribute("y",-hh);r.setAttribute("height",hh);});T.liq.setAttribute("fill",T.col);T.top.setAttribute("cy",-hh);T.top.style.display=T.lvl>0.05&&T.lvl<.99?"":"none";};
    T.to=(lv,ms,col)=>{const a=T.lvl;if(col)T.set(null,col);return S.tween(ms||700,t=>T.set(lerp(a,lv,t)));};T.set();return T;};
  S.flask=(x,y,s,o={})=>{const g=S.g(o.par);S.tr(g,x,y);s=s||1;const F={g,lvl:o.lvl||0,col:o.col||"#7cc4f2"};const d="M-14 -120 L-14 -70 L-55 -8 Q-60 0 -50 0 L50 0 Q60 0 55 -8 L14 -70 L14 -120";
    shadow(g,62,6,2);
    const cl=S.clip(mk("path",{d:d+"Z"}));F.liq=S.rect(-60,0,120,0,{fill:F.col,"clip-path":cl,opacity:.84},g);F.sh=S.rect(-60,0,120,0,{fill:liqShade(),"clip-path":cl},g);
    F.top=S.ell(0,0,50,4,{fill:"#fff",opacity:.32,"clip-path":cl},g);F.inner=S.g(g);F.inner.setAttribute("clip-path",cl);
    S.path(d,{fill:glassFill(),stroke:GE,"stroke-width":1.8,"stroke-linejoin":"round"},g);
    S.path("M-44 -14 L-11 -64",{stroke:"#fff","stroke-width":4.5,opacity:.7,"stroke-linecap":"round"},g);S.rect(-11,-116,3.5,44,{fill:"#fff",opacity:.7,rx:1.5},g);S.path("M40 -12 L14 -50",{stroke:"#fff","stroke-width":2,opacity:.4,"stroke-linecap":"round"},g);
    S.ell(0,-120,16,3.5,{fill:"none",stroke:GE,"stroke-width":2.2},g);
    if(o.label)S.text(0,20,o.label,{"font-size":13,fill:"#3b4a55"},g);
    F.set=(lv,col)=>{if(lv!=null)F.lvl=lv;if(col)F.col=col;const hh=110*clamp(F.lvl,0,1);[F.liq,F.sh].forEach(r=>{r.setAttribute("y",-hh);r.setAttribute("height",hh);});F.liq.setAttribute("fill",F.col);
      const hw=hh<8?52:hh<70?55-41*((hh-8)/62):14;F.top.setAttribute("cy",-hh);F.top.setAttribute("rx",Math.max(4,hw-2));F.top.style.display=F.lvl>0.03?"":"none";};
    F.to=(lv,ms,col)=>{const a=F.lvl;if(col)F.set(null,col);return S.tween(ms||700,t=>F.set(lerp(a,lv,t)));};F.set();if(s!==1)g.setAttribute("transform",g.getAttribute("transform")+" scale("+s+")");return F;};
  S.dish=(x,y,r,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const ry=r*.35;shadow(g,r+8,ry*.6,ry*.9);
    S.path("M"+(-r)+" 0 Q"+(-r)+" "+(ry*1.7)+" 0 "+(ry*1.7)+" Q"+r+" "+(ry*1.7)+" "+r+" 0Z",{fill:S.lg([["#cfd6dc",0],["#ffffff",.35],["#e7ebee",.7],["#b9c2c9",1]]),stroke:"#a7b2ba","stroke-width":1.5},g);
    S.ell(0,0,r,ry,{fill:o.fill||"#f6f7f8",stroke:"#a7b2ba","stroke-width":2},g);S.ell(0,ry*.15,r*.86,ry*.78,{fill:S.rg([["#000",0,0],["#000",.75,.03],["#000",1,.12]]),opacity:o.fill?.6:1},g);
    const inner=S.g(g);S.path("M"+(-r*.8)+" "+(-ry*.55)+" Q0 "+(-ry*1.05)+" "+(r*.8)+" "+(-ry*.55),{stroke:"#fff","stroke-width":2.5,fill:"none",opacity:.8},g);
    if(o.label)S.text(0,ry*1.7+22,o.label,{"font-size":13,fill:"#3b4a55"},g);return {g,inner};};
  S.thermo=(x,y,h,o={})=>{const g=S.g(o.par);S.tr(g,x,y);const mn=o.min??0,mx=o.max??100;
    S.rect(-7,-h,14,h+8,{rx:7,fill:S.lg([["#cfe0ea",0,.9],["#ffffff",.35,.95],["#e8f1f6",.7,.9],["#b9ccd8",1,.9]]),stroke:"#8ea3b0","stroke-width":1.5},g);
    S.rect(-1.8,-h+8,3.6,h,{fill:"#eef3f6"},g);const col=S.rect(-1.8,0,3.6,0,{fill:"#d32f2f"},g);
    S.circ(0,10,9.5,{fill:S.rg([["#ff8a80",0],["#e53935",.5],["#9b1b1b",1]],.4,.35,.7),stroke:"#8ea3b0","stroke-width":1.5},g);S.rect(-4.5,-h+6,2,h-10,{fill:"#fff",opacity:.8,rx:1},g);
    for(let i=0;i<=5;i++){const yy=-12-(h-24)*i/5;S.line(3,yy,8,yy,{stroke:"#37474f","stroke-width":1.2},g);S.text(22,yy+4,String(Math.round(mn+(mx-mn)*i/5)),{"font-size":10.5,fill:"#334"},g);}
    const lab=S.label(0,-h-18,"",g,"#c62828");const T={g,v:o.val??20,set(v){T.v=v;const hh=12+(h-24)*clamp((v-mn)/(mx-mn),0,1);col.setAttribute("y",-hh);col.setAttribute("height",hh+6);const tx=lab.querySelector("text");tx.textContent=Math.round(v*10)/10+" °C";tx.setAttribute("direction","ltr");}};T.set(T.v);return T;};
  S.bottle=(x,y,col,label,o={})=>{const g=S.g(o.par);S.tr(g,x,y);shadow(g,28,5,2);
    const body="M-24 0 L-24 -60 Q-24 -72 -12 -76 L-10 -84 L10 -84 L12 -76 Q24 -72 24 -60 L24 0Z";
    const cl=S.clip(mk("path",{d:body}));S.rect(-24,-64,48,64,{fill:col,opacity:.55,"clip-path":cl},g);S.rect(-24,-64,48,64,{fill:liqShade(),"clip-path":cl},g);S.ell(0,-64,23,3,{fill:"#fff",opacity:.3,"clip-path":cl},g);
    S.path(body,{fill:glassFill(),stroke:o.amber?"#6d4c41":GE,"stroke-width":1.8},g);
    S.rect(-12,-100,24,18,{fill:o.cap||"#37474f",rx:3},g);for(let i=0;i<5;i++)S.line(-9+i*4.5,-98,-9+i*4.5,-84,{stroke:"#000",opacity:.25,"stroke-width":1},g);S.rect(-12,-100,24,4,{fill:"#fff",opacity:.18,rx:2},g);
    S.rect(-19,-52,38,30,{fill:"#fffdf6",rx:3,stroke:"#c9c2b0","stroke-width":1},g);S.rect(-19,-52,38,5,{fill:"#7A1F2E",rx:2},g);
    S.text(0,-31,label||"",{"font-size":label&&label.length>6?8.5:11.5,fill:"#2b2b2b"},g);
    S.rect(-20,-58,4,52,{fill:"#fff",opacity:.6,rx:2},g);S.rect(17,-56,2,46,{fill:"#fff",opacity:.35,rx:1},g);return g;};
  /* ---------- التفاعل ---------- */
  function pt(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}
  S.pt=pt;
  S.glow=(g,on,r)=>{if(g._glow){g._glow.remove();g._glow=null;}if(!on)return;const b=g.getBBox();const m=g.getCTM&&g.getCTM();const ring=S.mk("rect",{x:b.x-8,y:b.y-8,width:b.width+16,height:b.height+16,rx:14,fill:"none",stroke:"#B8902A","stroke-width":4,"stroke-dasharray":"8 6",class:"glow","pointer-events":"none"});g.insertBefore(ring,g.firstChild);g._glow=ring;};
  S.tap=(g,fn,o={})=>{g.classList.add("hit");g.addEventListener("pointerdown",e=>{e.stopPropagation();});g.addEventListener("click",e=>{e.stopPropagation();if(g._off||S.busy||Date.now()-(g._nc||0)<500)return;fn(e);});if(o.glow)S.glow(g,true);return g;};
  /* drag: targets=[{g|box:[x,y,w,h], fn}] */
  S.drag=(g,o={})=>{g.classList.add("drag");let st=null;try{const b=g.getBBox();const p=o.hitPad??12;g.insertBefore(S.mk("rect",{x:b.x-p,y:b.y-p,width:b.width+2*p,height:b.height+2*p,fill:"#fff","fill-opacity":0,rx:10}),g.firstChild);}catch(e){}
    const tgBox=t=>{if(t.box)return t.box;const b=t.g.getBBox(),inv=svg.getScreenCTM().inverse().multiply(t.g.getScreenCTM());const p1=svg.createSVGPoint();p1.x=b.x;p1.y=b.y;const q1=p1.matrixTransform(inv);const p2=svg.createSVGPoint();p2.x=b.x+b.width;p2.y=b.y+b.height;const q2=p2.matrixTransform(inv);return [q1.x,q1.y,q2.x-q1.x,q2.y-q1.y];};
    g.addEventListener("pointerdown",e=>{if(g._off||st||S.busy)return;e.preventDefault();const p=pt(e);st={dx:p.x-(g._x||0),dy:p.y-(g._y||0),x0:g._x||0,y0:g._y||0,id:e.pointerId};(o.targets?o.targets():[]).forEach(t=>t.g&&S.glow(t.g,true));if(o.start)o.start();
      addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up);});
    const mv=e=>{if(!st||e.pointerId!==st.id)return;e.preventDefault();const p=pt(e);st.px=p.x;st.py=p.y;st.m=(st.m||0)+1;if(st.m===2)g.parentNode.append(g);S.tr(g,clamp(p.x-st.dx,0,800),clamp(p.y-st.dy,0,500),g._r,g._s);if(o.move)o.move(g._x,g._y);};
    const T0=()=>o.targets?o.targets():[];const up=async e=>{if(!st||e.pointerId!==st.id)return;removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);const s0=st;st=null;if(s0.m>2)g._nc=Date.now();else{T0().forEach(t=>t.g&&S.glow(t.g,false));return;}const T=o.targets?o.targets():[];T.forEach(t=>t.g&&S.glow(t.g,false));
      const P2=[[g._x+(o.ox||0),g._y+(o.oy||0)]];if(s0.px!=null)P2.push([s0.px,s0.py]);let hit=null;for(const t of T){const [x,y,w,hh]=tgBox(t);const pad=t.pad??30;if(P2.some(([cx,cy])=>cx>x-pad&&cx<x+w+pad&&cy>y-pad&&cy<y+hh+pad)){hit=t;break;}}
      if(hit){S.busy=window.__busy=1;let r;try{r=await hit.fn(g);}finally{S.busy=window.__busy=0;}if(r===false||(o.back&&r!=="stay"))await S.moveTo(g,s0.x0,s0.y0,300);}else{if(o.miss)o.miss();if(o.free!==true)await S.moveTo(g,s0.x0,s0.y0,300);}};
    return g;};
  /* ضابط مجهر قابل للّمس: اسحبي للأعلى/للأسفل أو اضغطي ▲▼ — يتزامن مع شريط «الضابط» */
  S.knob=(par,x,y,sl,o={})=>{const g=S.g(par);S.tr(g,x,y);const mn=+sl.min,mx=+sl.max,stp=o.step||4;
    const ring=S.circ(0,0,30,{fill:"#B8902A",opacity:.25},g);ring.innerHTML='<animate attributeName="r" values="24;34;24" dur="1.6s" repeatCount="indefinite"/>';
    const body=S.g(g);S.circ(0,0,22,{fill:"#455a64",stroke:"#B8902A","stroke-width":4},body);for(let i=0;i<12;i++){const a=i*Math.PI/6;S.line(Math.cos(a)*15,Math.sin(a)*15,Math.cos(a)*21,Math.sin(a)*21,{stroke:"#90a4ae","stroke-width":2},body);}
    S.line(0,0,0,-17,{stroke:"#fff59d","stroke-width":4,"stroke-linecap":"round"},body);
    const tag=S.label(0,46,"🔧 الضابط",g,"#7A1F2E");
    const btn=(dy,t,d)=>{const b=S.g(g);S.tr(b,-50,dy);S.circ(0,0,17,{fill:"#7A1F2E"},b);S.text(0,6,t,{"font-size":16,fill:"#fff","text-anchor":"middle"},b);S.tap(b,()=>{set(+sl.value+d*stp);if(ring.isConnected)ring.remove();});return b;};
    btn(-20,"▲",1);btn(20,"▼",-1);
    const rot=()=>{const v=(+sl.value-mn)/(mx-mn);body.setAttribute("transform","rotate("+(v*540-270)+")");};
    function set(v){v=clamp(Math.round(v),mn,mx);if(v===+sl.value)return;sl.value=v;sl.dispatchEvent(new Event("input",{bubbles:true}));}
    sl.addEventListener("input",rot);rot();
    let st=null;body.style.cursor="ns-resize";body.classList.add("hit");
    body.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();st={y:S.pt(e).y,v:+sl.value,id:e.pointerId};if(ring.isConnected)ring.remove();addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up);});
    const mv=e=>{if(!st||e.pointerId!==st.id)return;e.preventDefault();set(st.v+(st.y-S.pt(e).y)*(mx-mn)/160);};
    const up=e=>{if(!st||e.pointerId!==st.id)return;st=null;removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);};
    return g;};
  S.off=(g,v)=>{g._off=v;g.style.opacity=v?.45:"";};
  S.clear=()=>{S.layer.innerHTML="";S.fx.innerHTML="";S.bg.innerHTML="";};
  S.bg=mk("g",{},svg);S.layer=mk("g",{},svg);S.fx=mk("g",{"pointer-events":"none"},svg);
  return S;}

/* ================= الرسم البياني ================= */
function chart(box,rows,c){box.innerHTML="";if(!rows.length)return;const xs=rows.map(r=>r[c.x]);const ys=(Array.isArray(c.y)?c.y:[c.y]);const W=640,H=300,P=[60,20,20,50];
  const vals=rows.flatMap(r=>ys.map(k=>+r[k])).filter(v=>!isNaN(v));let mn=Math.min(0,...vals),mx=Math.max(...vals,1e-9);if(c.min!=null)mn=c.min;if(c.max!=null)mx=c.max;const sp=(mx-mn)||1;
  const num=c.type!=="bar"&&rows.every(r=>!isNaN(+r[c.x]));let xmn=0,xmx=1;if(num){xmn=Math.min(...xs.map(Number));xmx=Math.max(...xs.map(Number));if(xmx===xmn)xmx=xmn+1;}
  const X=i=>num?P[0]+(W-P[0]-P[1])*(+xs[i]-xmn)/(xmx-xmn):P[0]+(W-P[0]-P[1])*(i+.5)/rows.length;const Y=v=>H-P[3]-(H-P[2]-P[3])*(v-mn)/sp;
  const COL=["#7A1F2E","#1d7f8c","#B8902A","#2f8f5b","#2563c9","#c2297a"];let s=`<svg viewBox="0 0 ${W} ${H}" font-family="Noto Naskh Arabic,Tahoma" direction="rtl">`;
  for(let i=0;i<=4;i++){const v=mn+sp*i/4,y=Y(v);s+=`<line x1="${P[0]}" x2="${W-P[1]}" y1="${y}" y2="${y}" stroke="#ddd"/><text x="${P[0]-6}" y="${y+4}" font-size="12" text-anchor="end" direction="ltr">${Math.round(v*100)/100}</text>`;}
  s+=`<line x1="${P[0]}" y1="${H-P[3]}" x2="${W-P[1]}" y2="${H-P[3]}" stroke="#555" stroke-width="2"/><line x1="${P[0]}" y1="${P[2]}" x2="${P[0]}" y2="${H-P[3]}" stroke="#555" stroke-width="2"/>`;
  const ordered=rows.map((r,i)=>i);if(num)ordered.sort((a,b)=>+xs[a]-+xs[b]);
  ys.forEach((k,j)=>{const col=COL[j%6];if(c.type==="bar"){const bw=(W-P[0]-P[1])/rows.length/(ys.length+1);rows.forEach((r,i)=>{const v=+r[k];if(isNaN(v))return;const x=X(i)-bw*ys.length/2+j*bw;s+=`<rect x="${x}" y="${Y(Math.max(v,0))}" width="${bw*.9}" height="${Math.abs(Y(v)-Y(0))}" fill="${col}" rx="3"/>`;});}
    else{const pts=ordered.filter(i=>!isNaN(+rows[i][k])).map(i=>X(i)+","+Y(+rows[i][k]));s+=`<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="3"/>`;pts.forEach(p=>{const[a,b]=p.split(",");s+=`<circle cx="${a}" cy="${b}" r="5" fill="${col}"/>`;});}});
  rows.forEach((r,i)=>{if(!num||rows.length<=12)s+=`<text x="${X(i)}" y="${H-P[3]+18}" font-size="12" text-anchor="middle">${r[c.x]}</text>`;});
  s+=`<text x="${(W+P[0])/2}" y="${H-6}" font-size="14" font-weight="700" text-anchor="middle">${c.xl||""}</text><text x="14" y="${H/2}" font-size="14" font-weight="700" text-anchor="middle" transform="rotate(-90 14 ${H/2})">${c.yl||""}</text>`;
  if(ys.length>1)ys.forEach((k,j)=>{s+=`<rect x="${W-P[1]-120}" y="${P[2]+j*18}" width="12" height="12" fill="${COL[j%6]}"/><text x="${W-P[1]-126}" y="${P[2]+j*18+11}" font-size="12" text-anchor="end">${(c.names||{})[k]||k}</text>`;});
  box.innerHTML=s+"</svg>";}

/* ================= تشغيل التجربة ================= */
async function boot(){const key=(location.hash||"").slice(1);const m=key.match(/^((s8|b9|c9|p9|e9|b10|c10|p10|e10)-\d+-\d+)-(\d+)$/);const app=$("#app");
  if(!m){app.innerHTML='<div class="card">لم تُحدَّد التجربة.</div>';return;}
  const [_,lid,pre,idx]=m;try{await load("../../data/"+FILES[pre]+".js");if(/9$/.test(pre))try{await load("../../data/g9-s2.js")}catch(_){}await load("../../data/bookexps.js");await load("m-"+pre+".js?v=1");}catch(e){}
  let L=null;for(const g in SCI.data)for(const k in SCI.data[g])SCI.data[g][k].units.forEach(u=>u.lessons.forEach(l=>{if(l.id===lid){L=l;L._s=SCI.data[g][k];L._u=u;L._g=g;}}));
  const X=L&&L.exps[+idx];if(!X){app.innerHTML='<div class="card">التجربة غير موجودة.</div>';return;}
  run(app,key,L,X,REG[key]);}
function run(app,key,L,X,M){app.innerHTML="";document.title=X.t+" · تجارب الكتاب";
  const sub=L._s;app.append(h("div",{class:"top noprint"},h("a",{href:"../../#/l/"+L.id+"/exp",class:"btn g"},"→ الدرس"),h("span",{class:"credit"},"🔬 مختبر تجارب الكتاب")));
  app.append(h("header",{class:"hd"},h("div",{class:"meta"},h("span",{class:"tag"},X.kind||"تجربة")," ",sub.name+" · الصف "+L._g+" · "+L.title+" · "+(X.src||"")),h("h1",{},X.t),h("div",{class:"goal"},"🎯 "+((M&&M.goal)||X.goal))));
  const mats=h("div",{class:"card noprint"},h("h2",{},"🧰 المواد والأدوات"),h("div",{class:"mats"},...String((M&&M.mats)||X.mats||"").replace(/\.$/,"").split(/،|,/).map(s=>s.trim()).filter(Boolean).map(s=>h("span",{},s))),((M&&M.safety)||X.safety)?h("div",{class:"safe"},"⚠️ "+((M&&M.safety)||X.safety)):null);
  const say=h("div",{class:"say","aria-live":"polite"},h("span",{class:"n"},"1"),h("span",{class:"t"},""));
  const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 800 500");svg.setAttribute("class","sc");svg.setAttribute("role","img");svg.setAttribute("aria-label",X.t);
  const ctl=h("div",{class:"ctl"});const stage=h("div",{class:"card stage"},say,svg,ctl);
  const ol=h("ol",{class:"steps"});const steps=(M&&M.steps)||X.steps||[];steps.forEach(s=>ol.append(h("li",{},s)));
  const side=h("div",{class:"card"},h("h2",{},"📋 خطوات التجربة (من الكتاب)"),ol,h("div",{class:"row noprint",style:{marginTop:"8px",display:"flex",gap:"6px",flexWrap:"wrap"}},h("button",{class:"btn g",onclick:()=>run(app,key,L,X,M)},"↺ إعادة التجربة"),h("button",{class:"btn g",onclick:()=>print()},"🖨️ طباعة التقرير")));
  /* توقّعي أولًا (POE) */
  let pv="";try{pv=localStorage.getItem("bx.pred."+key)||"";}catch(e){}
  const pta=h("textarea",{id:"pred-"+key,placeholder:"ماذا تتوقّعين أن يحدث؟ ولماذا؟",style:{width:"100%",minHeight:"54px",font:"15px var(--f)",border:"1.5px solid var(--line)",borderRadius:"10px",padding:"6px",background:"var(--card)",color:"var(--ink)"}});pta.value=pv;
  pta.oninput=()=>{try{localStorage.setItem("bx.pred."+key,pta.value);}catch(e){}};
  if(M)app.append(h("div",{class:"card noprint pred"},h("h2",{},"🔮 توقّعي أولًا"),h("div",{style:{fontSize:"14px",color:"var(--muted)",marginBottom:"4px"}},"اكتبي توقّعكِ قبل أن تبدئي، وفي النهاية نقارنه بما حدث فعلًا."),pta));
  app.append(h("div",{class:"bench"},stage,side),mats);
  if(LIFE[key])app.append(h("div",{class:"card"},h("h2",{},"🌍 العلم في حياتي"),h("div",{},LIFE[key])));
  const rows=[];let dcard=null,tb=null,cbox=null;
  if(M&&M.cols){tb=h("tbody");cbox=h("div",{class:"chart"});dcard=h("div",{class:"card"},h("h2",{},"📊 جدول البيانات"),h("div",{style:{overflowX:"auto"}},h("table",{class:"dt"},h("thead",{},h("tr",{},...M.cols.map(c=>h("th",{},c[1])))),tb)),M.chart?cbox:null);app.append(dcard);}
  const obs=h("ol",{class:"obs"});const ocard=h("div",{class:"card",style:{display:"none"}},h("h2",{},"📝 ملاحظاتي"),obs);app.append(ocard);
  const fin=h("div");app.append(fin);
  const qs=(M&&M.qs)||X.qs||[];const ans=(M&&M.ans)||[];let qa={};try{qa=JSON.parse(localStorage.getItem("bx.qa."+key))||{};}catch(e){}
  if(qs.length){const qc=h("div",{class:"card"},h("h2",{},"❓ أسئلة التحليل والاستنتاج (من الكتاب)"));qs.forEach((q,i)=>{const ta=h("textarea",{placeholder:"اكتبي إجابتكِ…"});ta.value=qa[i]||"";ta.oninput=()=>{qa[i]=ta.value;try{localStorage.setItem("bx.qa."+key,JSON.stringify(qa));}catch(e){}};
      qc.append(h("div",{class:"q"},h("b",{},(i+1)+") "+q),ta,ans[i]?h("details",{class:"noprint"},h("summary",{},"💡 الإجابة النموذجية"),h("div",{},ans[i])):null));});app.append(qc);}
  app.append(h("div",{class:"credit"},"منصّة العلوم · مدرسة القطرانة الثانوية للبنات · تصميمُ المنصّة وتنفيذُها: نوال بني عطية"));
  /* الحالة */
  const done=new Set();let cur=0,hint=null;
  const paint=()=>{[...ol.children].forEach((li,i)=>{li.className=done.has(i)?"ok":i===cur?"cur":"";});say.querySelector(".n").textContent=cur<steps.length?String(cur+1):"✓";say.querySelector(".t").textContent=hint||(cur<steps.length?steps[cur]:"أحسنتِ! أكملتِ خطوات التجربة. سجّلي ملاحظاتكِ وأجيبي عن الأسئلة.");};
  const predBox=()=>{const t=(pta.value||"").trim();if(!t)return null;const r=h("div",{style:{marginTop:"8px",fontWeight:400,textAlign:"right",background:"var(--soft)",borderRadius:"12px",padding:"8px 10px"}},h("div",{},h("b",{},"🔮 توقّعكِ: "),t),h("div",{style:{marginTop:"4px"}},"هل تحقّق توقّعكِ؟ "));
    const out=h("div",{style:{marginTop:"4px",color:"var(--muted)"}});const opts=[["✅ تحقّق","رائع! فسّري لماذا كان توقّعكِ صحيحًا مستخدمةً الاستنتاج."],["🌗 جزئيًّا","ما الجزء الذي تحقّق؟ وما الذي فاجأكِ؟"],["❌ لم يتحقّق","هذا جوهر العلم! ما الفكرة التي غيّرتها التجربة عندكِ؟"]];
    opts.forEach(([a,b])=>r.children[1].append(h("button",{class:"btn g",style:{margin:"2px",minHeight:"34px",padding:"3px 10px"},onclick:()=>{out.textContent=b;}},a)));r.append(out);return r;};
  const A={key,L,X,rows,
    step(i){if(i==null)i=cur;done.add(i);while(done.has(cur))cur++;hint=null;paint();const li=ol.children[i];if(li&&innerWidth>900)li.scrollIntoView({block:"nearest",behavior:"smooth"});if(cur>=steps.length&&!A._fin)A.finish();},
    get cur(){return cur;},is:i=>done.has(i),
    say(t){hint=t;paint();},
    toast,sleep,
    rec(r){rows.push(r);if(!tb)return;tb.querySelectorAll("tr.new").forEach(x=>x.classList.remove("new"));tb.append(h("tr",{class:"new"},...M.cols.map(c=>h("td",{},r[c[0]]??""))));if(M.chart)chart(cbox,rows,M.chart);},
    setRows(rs){rows.length=0;tb.innerHTML="";rs.forEach(r=>A.rec(r));},
    obs(t){ocard.style.display="";obs.append(h("li",{},t));},
    finish(msg){if(A._fin)return;A._fin=1;try{localStorage.setItem("bx.done."+key,"1");}catch(e){}fin.innerHTML="";fin.append(h("div",{class:"done"},"🎉 "+(msg||"أكملتِ التجربة! انتقلي إلى الأسئلة في الأسفل."),M&&M.conclude?h("div",{style:{fontWeight:400,marginTop:"6px"}},"📌 الاستنتاج: "+M.conclude):null,predBox()));confetti(svg);},
    ui:{clear:()=>{ctl.innerHTML="";},
      group(label,...kids){const g=h("div",{class:"grp"},label?h("b",{},label):null,...kids);ctl.append(g);return g;},
      btn(t,fn,cls){const b=h("button",{class:"btn "+(cls||""),onclick:()=>fn(b)},t);return b;},
      add(...k){ctl.append(...k);},
      choice(label,opts,fn,sel){const bs=[];const g=A.ui.group(label,...opts.map(([v,t])=>{const b=h("button",{class:"btn g"+(v===sel?" on":""),onclick:()=>{bs.forEach(x=>x.classList.remove("on"));b.classList.add("on");fn(v);}},t);bs.push(b);return b;}));g._bs=bs;return g;},
      slider(label,mn,mx,st,v,fn,unit){const val=h("span",{class:"val"},v+(unit?" "+unit:""));const r=h("input",{type:"range",min:mn,max:mx,step:st,value:v,"aria-label":label,oninput:()=>{val.textContent=r.value+(unit?" "+unit:"");fn(+r.value);}});A.ui.group(label,r,val);return r;}}};
  const S=Scene(svg);S.room(M&&M.room);paint();
  if(!M){S.text(400,240,"المحاكاة قيد التحضير…",{"font-size":26});return;}
  try{M.build(S,A);}catch(e){console.error(e);S.text(400,250,"حدث خطأ في تحميل المحاكاة",{"font-size":22,fill:"#c62828"});}}
function confetti(svg){const g=document.createElementNS(NS,"g");svg.append(g);const C=["#7A1F2E","#B8902A","#1d7f8c","#2f8f5b","#c2297a","#f9a825"];const ps=[];for(let i=0;i<60;i++){const r=document.createElementNS(NS,"rect");r.setAttribute("width",8);r.setAttribute("height",12);r.setAttribute("fill",C[i%6]);g.append(r);ps.push({r,x:400+(Math.random()-.5)*200,y:-20-Math.random()*100,vx:(Math.random()-.5)*6,vy:2+Math.random()*3,a:Math.random()*360});}
  let n=0;const f=()=>{n++;ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.a+=6;p.r.setAttribute("transform","translate("+p.x+" "+p.y+") rotate("+p.a+")");});if(n<180)requestAnimationFrame(f);else g.remove();};requestAnimationFrame(f);}
addEventListener("hashchange",()=>location.reload());
addEventListener("DOMContentLoaded",boot);
/* أسئلة متتابعة بأزرار: [[سؤال,[[قيمة,نص]...],الصحيح أو null,تعليق]] */
function quiz(A,list,done){let k=0;const ask=()=>{A.ui.clear();if(k>=list.length){done&&done();return;}const [q,opts,ok,fb]=list[k];A.say(q);
  A.ui.choice(q,opts,v=>{if(ok!=null&&v!==ok&&!(Array.isArray(ok)&&ok.includes(v))){A.toast(fb||"فكّري مرّة أخرى…");return;}const t=opts.find(o=>o[0]===v)[1];A.obs(q.replace(/[:؟?]\s*$/,"")+": "+t);k++;ask();});};ask();}
/* اختيار متعدّد: يجب اختيار كل الصحيح دون الخطأ */
function pickMany(A,label,items,good,done){A.ui.clear();A.say(label);const sel=new Set();const g=A.ui.group(label);
  items.forEach(t=>{const b=A.ui.btn(t,()=>{sel.has(t)?sel.delete(t):sel.add(t);b.classList.toggle("on");},"g");g.append(b);});
  g.append(A.ui.btn("✔ تحقّقي",()=>{const ok=good.every(x=>sel.has(x))&&[...sel].every(x=>good.includes(x));if(!ok){const miss=good.filter(x=>!sel.has(x)).length,bad=[...sel].filter(x=>!good.includes(x)).length;A.toast((miss?"ينقص "+miss+" ":"")+(bad?(miss?"، و":"")+bad+" غير مناسب":"")+" — راجعي اختياركِ");return;}A.obs(label.replace(/[:؟]\s*$/,"")+": "+good.join("، "));A.ui.clear();done&&done();},"gold"));}

function mix(a,b,t){const p=c=>{c=c.replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16));};const A=p(a),B=p(b);t=clamp(t,0,1);return "rgb("+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(",")+")";}
return {reg:(k,m)=>{REG[k]=m;},sleep,lerp,clamp,mix,quiz,pickMany};})();
