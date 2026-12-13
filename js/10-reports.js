// گزارش‌های هفتگی و ماهانه
/* گزارش‌ها */
var rt='w',rk=0,PL=new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});
function pdp(ts){var o={};PL.formatToParts(ts).forEach(function(p){if(p.type=='year'||p.type=='month'||p.type=='day')o[p.type.charAt(0)]=+p.value});return o}
function sod(ts){var d=new Date(ts);d.setHours(0,0,0,0);return d.getTime()}
function addD(ts,n){var d=new Date(ts);d.setDate(d.getDate()+n);return d.getTime()}
function wStart(ts){var d=new Date(sod(ts));return addD(d.getTime(),-((d.getDay()+1)%7))}
function mStart(ts){var t=sod(ts)+12*36e5,p=pdp(t);return sod(t-(p.d-1)*864e5)}
function mNext(ms){var t=ms+12*36e5,m=pdp(t).m;while(pdp(t).m==m)t+=864e5;return sod(t)}
function rangeK(k){
 var now=Date.now(),fd=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long'}),fy=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long'}),fyy=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{year:'numeric'});
 if(rt=='w'){var s=addD(wStart(now),7*k),e=addD(s,7);return{s:s,e:e,label:fd.format(s)+' تا '+fd.format(addD(e,-1))}}
 var ms=mStart(now);for(var i=0;i<-k;i++)ms=mStart(ms-36e5*12);
 return{s:ms,e:mNext(ms),label:fy.format(ms+12*36e5)+' '+fyy.format(ms+12*36e5).replace(/\s*ه.*$/,'')};
}
function met(s,e){
 var O=D.orders,fi={},cs={},items={},svcs={},units=0,sales=0,sc=0,cash=0,used=0,given=0;
 O.forEach(function(o){if(!fi[o.ph]||o.ts<fi[o.ph])fi[o.ph]=o.ts});
 var inO=O.filter(function(o){return o.ts>=s&&o.ts<e});
 inO.forEach(function(o){cs[o.ph]=1;o.lines.forEach(function(l){units+=l.q;if(l.item)items[l.item]=(items[l.item]||0)+l.q;svcs[l.svc]=(svcs[l.svc]||0)+l.q})});
 var cust=Object.keys(cs),nw=cust.filter(function(ph){return fi[ph]>=s&&fi[ph]<e}).length;
 O.forEach(function(o){if(o.st==3&&o.delTs>=s&&o.delTs<e){if(o.price){sales+=o.price;sc++}cash+=o.pay||0;used+=o.used||0}});
 D.lots.forEach(function(l){if(l.ts>=s&&l.ts<e)given+=l.amt});
 return{orders:inO.length,units:units,cust:cust.length,nw:nw,rep:cust.length-nw,items:items,svcs:svcs,sales:sales,avg:sc?sales/sc:0,cash:cash,used:used,given:given};
}
function cmp(c,p,money){var t='دوره‌ی قبل: '+N(p)+(money?' تومان':'');if(p>0){var x=Math.round((c-p)/p*100);t+=x==0?' (بدون تغییر)':' ('+(x>0?'▲ ':'▼ ')+N(Math.abs(x))+'٪)'}return t}
function rm(l,c,p,money){return '<div class="ms"><b>'+N(c)+(money?' تومان':'')+'</b><span>'+l+'</span><div class="mut" style="font-size:12px;line-height:1.5">'+cmp(c,p,money)+'</div></div>'}
function bd(t,o){
 var k=Object.keys(o).sort(function(a,b){return o[b]-o[a]}),mx=k.length?o[k[0]]:1;
 return '<div class="card"><div style="font-weight:800;margin-bottom:4px">'+t+'</div>'+(k.length?k.map(function(n){return '<div style="margin-top:10px"><div class="row2"><span>'+esc(n)+'</span><b>'+N(o[n])+'</b></div><div class="bb" style="width:'+Math.max(3,Math.round(o[n]/mx*100))+'%"></div></div>'}).join(''):'<div class="mut">در این بازه داده‌ای نیست.</div>')+'</div>';
}
function repPage(){rt='w';rk=0;drawRep()}
function drawRep(){
 var r=rangeK(rk),q=rangeK(rk-1),m=met(r.s,r.e),pm=met(q.s,q.e),W=rt=='w';
 var bk=[],mx=1,n=W?7:Math.ceil((r.e-r.s)/864e5/7),names=['ش','ی','د','س','چ','پ','ج'];
 for(var i=0;i<n;i++){var a=addD(r.s,i*(W?1:7)),b=Math.min(r.e,addD(a,W?1:7)),v=0;
  D.orders.forEach(function(o){if(o.st==3&&o.price&&o.delTs>=a&&o.delTs<b)v+=o.price});
  mx=Math.max(mx,v);bk.push({v:v,l:W?names[i]:'هفته '+N(i+1)})}
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>گزارش‌ها</h1></div>'+
 '<div class="fl"><button class="chip'+(W?' on':'')+'" data-rt="w">هفته</button><button class="chip'+(W?'':' on')+'" data-rt="m">ماه</button></div>'+
 '<div class="row2" style="margin-bottom:12px"><button class="back" data-rn="-1">قبلی</button><b style="text-align:center">'+r.label+(rk==0?'<div class="mut" style="font-weight:400;font-size:13px">'+(W?'این هفته':'این ماه')+'</div>':'')+'</b><button class="back" data-rn="1"'+(rk>=0?' disabled style="opacity:.35"':'')+'>بعدی</button></div>'+
 '<div class="card" style="text-align:center"><div class="mut">فروش</div><div style="font-size:30px;font-weight:800;color:var(--ok)">'+N(m.sales)+' تومان</div><div class="mut">'+cmp(m.sales,pm.sales,true)+'</div>'+
 '<div class="chart">'+bk.map(function(x){return '<div><i style="height:'+Math.round(x.v/mx*90)+'px"></i>'+x.l+'</div>'}).join('')+'</div></div>'+
 '<div class="g2" style="margin-bottom:12px">'+rm('سفارش',m.orders,pm.orders)+rm('اقلام',m.units,pm.units)+rm('مشتریان',m.cust,pm.cust)+rm('مشتریان جدید (اولین خرید)',m.nw,pm.nw)+rm('مشتریان تکراری',m.rep,pm.rep)+rm('میانگین هر سفارش',Math.round(m.avg),Math.round(pm.avg),true)+'</div>'+
 '<div class="card"><div style="font-weight:800;margin-bottom:2px">دریافتی و کش‌بک</div>'+sr('دریافتی نقدی',N(m.cash)+' تومان')+sr('کش‌بک استفاده‌شده',N(m.used)+' تومان')+sr('کش‌بک داده‌شده',N(m.given)+' تومان')+'</div>'+
 bd('اقلام به تفکیک نوع',m.items)+bd('خدمات به تفکیک نوع',m.svcs)+
 '<div class="mut" style="font-size:13px;margin:4px 2px">فروش بر اساس روز تحویل و تسویه‌ی سفارش به مشتری حساب می‌شود و بقیه‌ی آمار بر اساس روز ثبت سفارش. هفته از شنبه شروع می‌شود.</div>';
}
function repAct(d){
 if(d.rt){rt=d.rt;rk=0;drawRep();return true}
 if(d.rn){rk=Math.min(0,rk+ +d.rn);drawRep();return true}
 return false;
}
