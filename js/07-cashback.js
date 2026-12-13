// کش‌بک: منطق، تسویه‌ی تحویل، یادآوری‌ها و صفحه‌ی کش‌بک
/* کش‌بک */
function bal(ph){var t=Date.now();return D.lots.reduce(function(s,l){return l.ph==ph&&l.exp>t?s+l.left:s},0)}
function useCb(ph,amt){var u=[],need=amt,t=Date.now();D.lots.filter(function(l){return l.ph==ph&&l.exp>t&&l.left>0}).sort(function(a,b){return a.exp-b.exp}).forEach(function(l){if(need<=0)return;var x=Math.min(l.left,need);l.left-=x;need-=x;u.push({id:l.id,amt:x})});return u}
function tl(){return D.set.shop+(D.set.tel?'\nتلفن: '+D.set.tel:'')}
function cbText(o,amt,exp){return o.name+' عزیز، جهت قدردانی از خرید شما از '+D.set.shop+'، مبلغ '+N(amt)+' تومان به اعتبار شما اضافه شد که در سفارش بعدی قابل استفاده می‌باشد.\nمهلت اعتبار: '+CPF.format(exp)+'\n'+tl()}
function remText(name,left,dl,exp){return name+' عزیز، '+N(left)+' تومان از اعتبار شما '+(dl<=1?'تا فردا':'تا '+N(dl)+' روز دیگر')+' ('+CPF.format(exp)+') منقضی می‌شود. برای استفاده از آن به '+D.set.shop+' مراجعه کنید.\n'+tl()}
function remCheck(){
 var now=Date.now(),ch=false;
 D.lots.forEach(function(l){
  if(l.left<=0||l.exp<=now)return;if(!l.sent)l.sent=[];
  var dl=Math.ceil((l.exp-now)/864e5);
  var ps=D.set.cb.rem.filter(function(r){return dl<=r&&l.sent.indexOf(r)<0});
  if(!ps.length)return;
  var c=D.cust[l.ph];
  D.sms.push({ts:now,ph:l.ph,id:l.oid,text:remText(c?c.name:'',l.left,dl,l.exp)});
  ps.forEach(function(r){l.sent.push(r)});ch=true;
 });
 if(ch){D.sms.sort(function(a,b){return a.ts-b.ts});save()}
}
function dlPanel(o){
 var B=bal(o.ph);
 return '<div class="card" style="background:var(--bg);margin-top:10px"><div class="row2"><span class="mut">مبلغ سفارش</span><b>'+N(o.price)+' تومان</b></div><div class="row2" style="margin-top:4px"><span class="mut">کش‌بک قبلی مشتری</span><b>'+N(B)+' تومان</b></div>'+
 (B>0?'<label class="row2" style="margin-top:12px;padding:12px;background:var(--tint);border-radius:12px"><span style="font-weight:800">استفاده از کش‌بک</span><input type="checkbox" id="cbu" style="width:30px;height:30px"></label>':'')+
 '<div id="dsum"></div></div><button class="act" data-dv="'+o.id+'">تسویه و تحویل شد</button><button class="bk" data-cx="1">انصراف</button>';
}
function dsum(){
 var o=fo(ex);if(!o)return;
 var B=bal(o.ph),on=$('#cbu')&&$('#cbu').checked,U=on?Math.min(B,o.price):0,pay=o.price-U,earn=Math.round(pay*D.set.cb.pct/100);
 $('#dsum').innerHTML=(U?'<div class="row2" style="margin-top:10px"><span class="mut">کسر کش‌بک</span><b style="color:var(--bad)">− '+N(U)+' تومان</b></div>':'')+
 '<div class="row2" style="margin-top:10px"><b>مبلغ قابل دریافت</b><b style="font-size:26px;color:var(--ok)">'+N(pay)+' تومان</b></div><div class="mut" style="margin-top:8px">پس از تسویه، '+N(earn)+' تومان کش‌بک جدید به مشتری اضافه می‌شود (تا '+CPF.format(Date.now()+D.set.cb.days*864e5)+').</div>';
}
function deliver(id){
 var o=fo(id);if(!o||o.st!=2)return;
 var B=bal(o.ph),on=$('#cbu')&&$('#cbu').checked,U=on?Math.min(B,o.price):0,now=Date.now();
 o.cbLots=U?useCb(o.ph,U):[];o.used=U;o.pay=o.price-U;o.st=3;o.delTs=now;
 var earn=Math.round(o.pay*D.set.cb.pct/100);o.earn=earn;
 if(earn>0){var exp=now+D.set.cb.days*864e5;D.lots.push({id:D.cbSeq++,ph:o.ph,oid:o.id,amt:earn,left:earn,ts:now,exp:exp,sent:[]});D.sms.push({ts:now,ph:o.ph,id:o.id,text:cbText(o,earn,exp)})}
 ex=null;save();drawOrders();
}
function revert(o){
 if(o.st!=3)return true;
 var lot=D.lots.filter(function(l){return l.oid==o.id})[0];
 if(lot&&lot.left<lot.amt){toast('کش‌بک این سفارش قبلاً خرج شده و برگشت ممکن نیست.');return false}
 D.lots=D.lots.filter(function(l){return l.oid!=o.id});
 (o.cbLots||[]).forEach(function(u){var l=D.lots.filter(function(x){return x.id==u.id})[0];if(l)l.left+=u.amt});
 o.used=0;delete o.pay;delete o.earn;delete o.cbLots;delete o.delTs;
 return true;
}
function cbCard(ph){
 var now=Date.now(),ev=[],b=0,nx=0;
 D.lots.forEach(function(l){if(l.ph!=ph)return;ev.push({ts:l.ts,a:l.amt,t:'اضافه شد (سفارش '+PN(l.oid)+') · معتبر تا '+CPF.format(l.exp)});
  if(l.exp>now&&l.left>0){b+=l.left;if(!nx||l.exp<nx)nx=l.exp}else if(l.left>0)ev.push({ts:l.exp,a:-l.left,t:'منقضی شد'})});
 D.orders.forEach(function(o){if(o.ph==ph&&o.used)ev.push({ts:o.delTs||o.ts,a:-o.used,t:'استفاده در سفارش '+PN(o.id)})});
 ev.sort(function(x,y){return y.ts-x.ts});
 return '<div class="card"><div style="font-weight:800;margin-bottom:6px">کش‌بک</div><div class="row2"><span class="mut">موجودی فعال</span><b style="font-size:24px;color:var(--ok)">'+N(b)+' تومان</b></div>'+(nx?'<div class="mut">نزدیک‌ترین انقضا: '+CPF.format(nx)+'</div>':'')+
 (ev.length?'<div style="margin-top:8px">'+ev.map(function(e){return '<div class="row2" style="padding:8px 0;border-top:1px solid var(--line)"><span>'+e.t+'<br><span class="mut">'+CPF.format(e.ts)+'</span></span><b style="color:'+(e.a>0?'var(--ok)':'var(--bad)')+'">'+(e.a>0?'+':'−')+N(Math.abs(e.a))+'</b></div>'}).join('')+'</div>':'<div class="mut" style="margin-top:6px">هنوز کش‌بکی نداشته است.</div>')+'</div>';
}
var cbq='',cbt='has';
function cbData(){
 var now=Date.now(),G={},act=0,given=0,used=0,exp=0,win=Math.max.apply(null,D.set.cb.rem.concat([30]));
 D.lots.forEach(function(l){given+=l.amt;if(l.exp>now){act+=l.left;if(l.left>0){var g=G[l.ph]||(G[l.ph]={ph:l.ph,b:0,nx:0});g.b+=l.left;if(!g.nx||l.exp<g.nx)g.nx=l.exp}}else exp+=l.left});
 D.orders.forEach(function(o){used+=o.used||0});
 var soon=D.lots.filter(function(l){return l.left>0&&l.exp>now&&l.exp-now<=win*864e5}).sort(function(a,b){return a.exp-b.exp});
 return{now:now,G:G,act:act,given:given,used:used,exp:exp,soon:soon};
}
function cbPage(){
 remCheck();cbq='';cbt='has';
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>کش‌بک</h1></div><div class="tabs" id="cbf"></div><input class="f" id="cbs" placeholder="جستجو: نام یا شماره موبایل" style="font-size:18px;height:54px;margin-bottom:12px"><div id="cbl"></div>';
 $('#cbs').oninput=function(e){cbq=e.target.value.trim();drawCb()};
 drawCb();
}
function drawCb(){
 var d=cbData(),qq=/^[\d۰-۹٠-٩]+$/.test(cbq)?dig(cbq):cbq,has=Object.keys(d.G).map(function(k){return d.G[k]});
 function nm(ph){var c=D.cust[ph];return c?c.name:ph}
 function f(ph){return !qq||(nm(ph)+ph).indexOf(qq)>-1}
 var hl=has.filter(function(g){return f(g.ph)}).sort(function(a,b){return b.b-a.b}),sl=d.soon.filter(function(l){return f(l.ph)});
 $('#cbf').innerHTML=[['has','دارای کش‌بک',N(has.length)],['soon','به‌زودی منقضی',N(d.soon.length)],['sum','خلاصه'],['set','تنظیمات']].map(function(t){return '<button class="'+(cbt==t[0]?'on':'')+'" data-ct="'+t[0]+'">'+(t[2]!==undefined?'<b>'+t[2]+'</b>':'')+t[1]+'</button>'}).join('');
 $('#cbs').style.display=cbt=='sum'||cbt=='set'?'none':'';
 if(cbt=='set'){setDraw();return}
 var em=function(m){return '<div class="card mut" style="text-align:center;padding:30px 14px">'+m+'</div>'};
 var h='';
 if(cbt=='has')h=hl.length?hl.map(function(g){return '<div class="card"><button class="cbtn" data-cu="'+g.ph+'"><div class="row2"><b style="font-size:19px">'+esc(nm(g.ph))+'</b><b style="color:var(--ok)">'+N(g.b)+' تومان</b></div><div class="mut">نزدیک‌ترین انقضا: '+CPF.format(g.nx)+'</div></button><a class="tel" href="tel:'+g.ph+'">'+PN(g.ph)+'</a></div>'}).join(''):em(D.lots.length?'مشتری‌ای پیدا نشد.':'هنوز کش‌بکی داده نشده. با اولین «تحویل شد»، کش‌بک ساخته می‌شود.');
 else if(cbt=='soon')h=sl.length?sl.map(function(l){var dl=Math.ceil((l.exp-d.now)/864e5);return '<div class="card"><button class="cbtn" data-cu="'+l.ph+'"><div class="row2"><b style="font-size:19px">'+esc(nm(l.ph))+'</b><b style="color:var(--bad)">'+N(l.left)+' تومان</b></div><div class="mut">'+N(dl)+' روز مانده · تا '+CPF.format(l.exp)+'</div></button><a class="tel" href="tel:'+l.ph+'">'+PN(l.ph)+'</a></div>'}).join(''):em(d.soon.length?'مشتری‌ای پیدا نشد.':'کش‌بکی در آستانه‌ی انقضا نیست.');
 else h='<div class="g2">'+ms('موجودی فعال مشتریان',N(d.act)+' تومان')+ms('کل کش‌بک داده‌شده',N(d.given)+' تومان')+ms('کل استفاده‌شده',N(d.used)+' تومان')+ms('منقضی‌شده',N(d.exp)+' تومان')+'</div>';
 $('#cbl').innerHTML=h;
}
