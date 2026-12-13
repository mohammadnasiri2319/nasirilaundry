// هسته: وضعیت برنامه (D)، ذخیره‌سازی، مقدارهای پیش‌فرض، مهاجرت داده‌ها و ابزارهای کمکی
function defSvc(){return ['شستشو و اتو البسه ساده','شستشو و اتو لباس مجلسی','فقط اتو لباس','شستشو کفش','شستشو پتو','شستشو روتختی','شستشو روفرشی','شستشو و اتو پرده','رنگرزی لباس','تعمیرات خیاطی','لکه‌برداری لباس'].map(function(n){return{n:n,on:true}})}
function defItems(){return ['لباس','پتو','روتختی','روفرشی','پرده','کفش'].map(function(n){return{n:n,on:true}})}
function defSvs(){return [['شستشو',1],['شستشو و اتو',1],['لکه‌برداری',1],['فقط اتو',1],['رنگرزی',1],['تعمیرات خیاطی',0]].map(function(a){return{n:a[0],on:!!a[1]}})}
function lt(l){return l.item?l.item+' ('+l.svc+')':l.svc}
var D={seq:1001,cust:{},orders:[]},$=function(s){return document.querySelector(s)};
try{var r=JSON.parse(localStorage.getItem('dc2'));if(r&&r.orders)D=r}catch(e){}
if(!D.sms)D.sms=[];if(!D.set)D.set={shop:'خشکشویی شما',tel:''};
if(!D.set.cb)D.set.cb={pct:10,days:60,rem:[30,5]};
if(!D.lots)D.lots=[];if(!D.cbSeq)D.cbSeq=1;
if(D.set.addr===undefined)D.set.addr='';
if(!D.set.hrs){D.set.hrs=[];for(var hi=0;hi<7;hi++)D.set.hrs.push({on:hi<6,s:[[480,1200]]})}
D.set.hrs.forEach(function(h){if(!h.s){h.s=[[h.f==null?480:h.f,h.t==null?1200:h.t]];delete h.f;delete h.t}});
if(!D.svc)D.svc=defSvc();
if(!D.items)D.items=defItems();if(!D.svs)D.svs=defSvs();
if(!D.set.rg){var rg=D.svs.filter(function(x){return x.n=='رنگرزی'})[0];if(rg)rg.on=true;D.set.rg=1}
D.orders.forEach(function(o){if(o.id<1000)o.id+=1000});D.lots.forEach(function(l){if(l.oid<1000)l.oid+=1000});D.sms.forEach(function(m){if(m.id<1000)m.id+=1000});if(D.seq<1001)D.seq+=1000;
function save(){try{localStorage.setItem('dc2',JSON.stringify(D))}catch(e){}}
var N=function(x){return Number(x).toLocaleString('fa-IR')};
function PN(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dig(s){return String(s).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function ico(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(function(){t.style.display='none'},3500)}
