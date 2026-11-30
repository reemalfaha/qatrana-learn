/* زرّ الرجوع في كل صفحات منصّة القطرانة — تصميم وتنفيذ: نوال بني عطية */
(function(){
if(window.__qback)return;window.__qback=1;
const p=location.pathname;
if(p==="/"||p==="/index.html"||p==="/offline.html")return;
function parent(){let a=p.replace(/\/index\.html$/,"/");if(/\/[^\/]+\.[a-z0-9]+$/i.test(a))return a.replace(/[^\/]+$/,"");a=a.replace(/\/$/,"");return a.slice(0,a.lastIndexOf("/")+1)||"/"}
function go(){const here=location.href;const sameRef=document.referrer&&document.referrer.indexOf(location.origin)===0;
 if(history.length>1&&(sameRef||location.hash)){history.back();setTimeout(()=>{if(location.href===here)location.href=parent()},450)}else location.href=parent()}
function mount(){if(document.querySelector(".qback"))return;
 const s=document.createElement("style");
 s.textContent=".qback{position:fixed;z-index:9998;left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:6px;height:46px;padding:0 16px 0 14px;border-radius:23px;border:2px solid #B8902A;background:#7A1F2E;color:#fff;font:800 15px/1 'Cairo',system-ui,sans-serif;box-shadow:0 6px 18px rgba(60,10,20,.3);cursor:pointer;direction:rtl;opacity:.92;-webkit-tap-highlight-color:transparent}.qback:active{transform:scale(.96)}.qback span{font-size:19px}body:has(.qpwa) .qback{bottom:calc(96px + env(safe-area-inset-bottom,0px))}@media print{.qback{display:none}}";
 document.head.appendChild(s);
 const b=document.createElement("button");b.type="button";b.className="qback";b.setAttribute("aria-label","رجوع");b.innerHTML="<span>→</span>رجوع";b.addEventListener("click",go);document.body.appendChild(b)}
if(document.body)mount();else addEventListener("DOMContentLoaded",mount);
})();
