// صفحه‌ی سفارش‌ها: تب‌ها، جستجو، تغییر وضعیت
/* سفارش‌ها */
var of='0',oq='',ex=null,STN=['در انتظار','در حال انجام','آماده تحویل','تحویل شد'];
function readyText(o){return o.name+' عزیز، سفارش شما به شماره '+PN(o.id)+' آماده تحویل است.\nمبلغ: '+N(o.price)+' تومان\n'+D.set.shop+(D.set.tel?'\nتلفن: '+D.set.tel:'')}
function ordersPage(tab){
 of=tab||'0';oq='';ex=null;
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>سفارش‌ها</h1></div><div class="tabs" id="fl"></div><input class="f" id="oq" placeholder="جستجو: نام، موبایل یا شماره سفارش" style="font-size:18px;height:54px;margin-bottom:12px"><div id="ol"></div>';
 $('#oq').oninput=function(e){oq=e.target.value.trim();ex=null;drawOrders()};
 drawOrders();
}
function fo(id){return D.orders.filter(function(o){return o.id==id})[0]}
function drawOrders(){
 var cnt=function(s){return D.orders.filter(function(o){return s=='act'?o.st<3:s=='all'?true:o.st==+s}).length};
 $('#fl').innerHTML=[['0','در انتظار','#a86d0a'],['1','در حال انجام','#2f72b0'],['2','آماده تحویل','#1f8a4c'],['3','تحویل شده','#6b7f87']].map(function(f){return '<button class="'+(of==f[0]?'on':'')+'" data-of="'+f[0]+'" style="border-bottom-color:'+f[2]+'"><b>'+N(cnt(f[0]))+'</b>'+f[1]+'</button>'}).join('');
 var qq=oq.replace(/^(سفارش|رسید|شماره)\s*/,'');qq=/^[\d۰-۹٠-٩]+$/.test(qq)?dig(qq):qq;
 var L=D.orders.slice().reverse().filter(function(o){
  if(o.st!=+of)return false;
  return !qq||String(o.id).indexOf(qq)>-1||o.ph.indexOf(qq)>-1||o.name.indexOf(qq)>-1});
 var fm=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long',day:'numeric'});
 $('#ol').innerHTML=L.length?L.map(function(o){
  var a='';
  if(o.st==0)a='<button class="act" data-adv="'+o.id+'">شروع کار</button>';
  else if(o.st==1)a=ex==o.id?'<label class="t" for="pr" style="margin-top:12px">مبلغ کل (تومان)</label><input class="f num" id="pr" inputmode="numeric" placeholder="مثلاً 450,000"><label class="t" for="nt" style="margin-top:6px">توضیحات (اختیاری)</label><textarea class="f" id="nt" rows="3" placeholder="مثلاً لکه پاک نشد">'+esc(o.note||'')+'</textarea><div class="hint" id="prh"></div><button class="act" data-pay="'+o.id+'">ثبت مبلغ و آماده تحویل</button><button class="bk" data-cx="1">انصراف</button>':'<button class="act" data-rdy="'+o.id+'">آماده تحویل</button>';
  else if(o.st==2)a=ex==o.id?dlPanel(o):'<button class="act" data-dl="'+o.id+'">تحویل شد</button>';
  if(o.st>0&&ex!=o.id)a+='<button class="bk" data-bk="'+o.id+'">برگشت به «'+STN[o.st-1]+'»</button>';
  return '<div class="card"><div class="row2"><b style="font-size:19px">سفارش '+PN(o.id)+' · '+esc(o.name)+'</b><span class="stg s'+o.st+'">'+STN[o.st]+'</span></div>'+
  '<div class="mut" style="margin:4px 0">'+o.lines.map(function(l){return esc(lt(l))+' × '+N(l.q)}).join('، ')+'</div>'+
  '<div class="row2"><a href="tel:'+o.ph+'" style="color:var(--ac);text-decoration:none;font-weight:600;padding:6px 0">'+PN(o.ph)+'</a><span class="mut">'+fm.format(o.ts)+'</span></div>'+
  (o.st>=2&&o.price?'<div class="pr">'+N(o.price)+' تومان</div>':'')+(o.st==3&&o.pay!==undefined?'<div class="mut">دریافتی: '+N(o.pay)+' تومان'+(o.used?' · کسر کش‌بک: '+N(o.used)+' تومان':'')+(o.earn?' · کش‌بک جدید: '+N(o.earn)+' تومان':'')+'</div>':'')+(o.note&&o.st>=2?'<div class="nt">توضیحات: '+esc(o.note)+'</div>':'')+a+'</div>'}).join(''):'<div class="card mut" style="text-align:center;padding:30px 14px">'+(D.orders.length?'سفارشی با این فیلتر پیدا نشد.':'هنوز سفارشی ثبت نشده.')+'</div>';
 var p=$('#pr');if(p){p.oninput=function(e){var v=dig(e.target.value);e.target.value=v?Number(v).toLocaleString('en-US'):''};p.focus()}
 var cbx=$('#cbu');if(cbx)cbx.onchange=dsum;if($('#dsum'))dsum();
}
function ordAct(d){
 var o;
 if(d.of!==undefined){of=d.of;ex=null;drawOrders();return true}
 if(d.adv){o=fo(d.adv);if(o&&(o.st==0||o.st==2))o.st++;ex=null;save();drawOrders();return true}
 if(d.rdy){ex=+d.rdy;drawOrders();return true}
 if(d.dl){ex=+d.dl;drawOrders();return true}
 if(d.dv){deliver(+d.dv);return true}
 if(d.cx){ex=null;drawOrders();return true}
 if(d.bk){o=fo(d.bk);if(o&&!revert(o))return true;if(o&&o.st>0)o.st--;ex=null;save();drawOrders();return true}
 if(d.pay){o=fo(d.pay);var p=+dig($('#pr').value);if(!p){$('#prh').textContent='مبلغ را وارد کنید';return true}
  o.price=p;o.note=$('#nt').value.trim();o.st=2;o.readyTs=Date.now();ex=null;D.sms.push({ts:o.readyTs,ph:o.ph,id:o.id,text:readyText(o)});save();drawOrders();return true}
 return false;
}
