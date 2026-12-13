// مسیریابی (کلیک‌ها) و راه‌اندازی برنامه. این فایل باید آخر بارگذاری شود
$('#app').onchange=function(e){var t=e.target;if(t.dataset&&t.dataset.ti)tiChange(t)};
$('#app').onclick=function(e){
 var t=e.target.closest('button');if(!t)return;var d=t.dataset;
 if(d.go){d.go=='home'?home():d.go=='new'?newOrder():d.go=='sms'?smsPage():d.go=='orders'?ordersPage(d.tab):d.go=='cust'?custPage():d.go=='set'?stgPage():d.go=='cash'?cbPage():d.go=='rep'?repPage():stub(d.go);window.scrollTo(0,0);return}
 if(ordAct(d)||custAct(d)||setAct(d)||gAct(d)||repAct(d))return;
 if(d.i){item=d.i;sel('#items','i',item);$('#hint').textContent=''}
 else if(d.s){svc=d.s;sel('#svcs','s',svc);$('#hint').textContent=''}
 else if(d.q){qty=Math.max(1,Math.min(99,qty+ +d.q));$('#qv').textContent=N(qty)}
 else if(d.add)addLine();
 else if(d.del!==undefined){lines.splice(+d.del,1);drawLines()}
 else if(d.ok&&lines.length)submit();
};
D.orders.forEach(function(o){if(!D.sms.some(function(m){return m.id==o.id&&/ثبت شد/.test(m.text)}))D.sms.push({ts:o.ts,ph:o.ph,id:o.id,text:smsText(o)})});
Object.keys(D.cust).forEach(function(k){var c=D.cust[k];if(!c.since){var t=D.orders.filter(function(o){return o.ph==k}).map(function(o){return o.ts});c.since=t.length?Math.min.apply(null,t):Date.now()}});
D.sms.sort(function(a,b){return a.ts-b.ts});save();
remCheck();
home();
