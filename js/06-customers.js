// مشتریان: لیست، جزئیات، ویرایش
/* مشتریان */
var cq='',ccur=null,ced=false,CPF=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{year:'numeric',month:'long',day:'numeric'});
function dur(ms){var d=Math.floor(ms/864e5);if(d<1)return 'امروز';if(d<30)return N(d)+' روز';if(d<365){var m=Math.floor(d/30),r=d%30;return N(m)+' ماه'+(r?' و '+N(r)+' روز':'')}var y=Math.floor(d/365),m2=Math.floor(d%365/30);return N(y)+' سال'+(m2?' و '+N(m2)+' ماه':'')}
function cst(ph){var O=D.orders.filter(function(o){return o.ph==ph}),tot=0,pn=0;O.forEach(function(o){if(o.st==3&&o.price){tot+=o.price;pn++}});return{O:O,n:O.length,tot:tot,avg:pn?tot/pn:0,last:O.length?Math.max.apply(null,O.map(function(o){return o.ts})):0}}
function custPage(){
 cq='';ccur=null;ced=false;
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>مشتریان</h1></div><input class="f" id="cq" placeholder="جستجو: نام یا شماره موبایل" style="font-size:18px;height:54px"><div class="mut" id="cc" style="margin:10px 2px"></div><div id="cl"></div>';
 $('#cq').oninput=function(e){cq=e.target.value.trim();drawCust()};
 drawCust();
}
function drawCust(){
 var qq=/^[\d۰-۹٠-٩]+$/.test(cq)?dig(cq):cq;
 var L=Object.keys(D.cust).map(function(k){return{c:D.cust[k],s:cst(k)}}).filter(function(x){return !qq||(x.c.name+x.c.ph).indexOf(qq)>-1}).sort(function(a,b){return (b.s.last||b.c.since||0)-(a.s.last||a.c.since||0)});
 $('#cc').textContent=N(L.length)+' مشتری';
 $('#cl').innerHTML=L.length?L.map(function(x){var c=x.c,s=x.s;return '<div class="card"><button class="cbtn" data-cu="'+c.ph+'"><div class="row2"><b style="font-size:19px">'+esc(c.name)+'</b><span class="mut">‹</span></div><div class="mut">'+N(s.n)+' سفارش · کل خرید '+N(s.tot)+' تومان</div><div class="mut">'+(s.last?'آخرین سفارش: '+CPF.format(s.last):'هنوز سفارشی ندارد')+'</div></button><a class="tel" href="tel:'+c.ph+'">'+PN(c.ph)+'</a></div>'}).join(''):'<div class="card mut" style="text-align:center;padding:30px 14px">'+(Object.keys(D.cust).length?'مشتری‌ای پیدا نشد.':'هنوز مشتری‌ای ثبت نشده. با ثبت اولین سفارش، مشتری اینجا اضافه می‌شود.')+'</div>';
}
function ms(l,v){return '<div class="ms"><b>'+v+'</b><span>'+l+'</span></div>'}
function custDetail(){
 var c=D.cust[ccur],s=cst(ccur);
 var top=ced?'<label class="t" for="en">نام و نام خانوادگی</label><input class="f" id="en" value="'+esc(c.name)+'" style="margin-bottom:10px"><label class="t" for="ep">شماره موبایل</label><input class="f num" id="ep" inputmode="numeric" maxlength="11" value="'+c.ph+'"><div class="hint" id="eh"></div><button class="act" data-sv="1">ذخیره</button><button class="bk" data-ce="1">انصراف</button>':'<a class="tel" href="tel:'+c.ph+'" style="font-size:20px">'+PN(c.ph)+'</a><button class="bk" data-ed="1" style="border:2px solid var(--line);border-radius:14px;color:var(--ink);margin-top:6px;font-weight:600">ویرایش نام و شماره</button>';
 var fm=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long',day:'numeric'});
 var hist=s.O.length?s.O.slice().reverse().map(function(o){return '<div class="card"><div class="row2"><b>سفارش '+PN(o.id)+'</b><span class="stg s'+o.st+'">'+STN[o.st]+'</span></div><div class="mut" style="margin:4px 0">'+o.lines.map(function(l){return esc(lt(l))+' × '+N(l.q)}).join('، ')+'</div><div class="mut">'+fm.format(o.ts)+'</div>'+(o.price?'<div class="pr">'+N(o.price)+' تومان</div>':'')+(o.note?'<div class="nt">توضیحات: '+esc(o.note)+'</div>':'')+'</div>'}).join(''):'<div class="card mut" style="text-align:center">هنوز سفارشی ندارد.</div>';
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="cust">بازگشت</button><h1>'+esc(c.name)+'</h1></div><div class="card">'+top+'</div>'+
 '<div class="card"><div style="font-weight:800;margin-bottom:8px">گزارش مشتری</div><div class="g2">'+ms('تاریخ عضویت',CPF.format(c.since))+ms('مدت عضویت',dur(Date.now()-c.since))+ms('تعداد سفارش',N(s.n))+ms('کل خرید',N(s.tot)+' تومان')+ms('میانگین هر سفارش',N(s.avg)+' تومان')+ms('آخرین سفارش',s.last?CPF.format(s.last):'—')+'</div></div>'+cbCard(ccur)+'<h2>تاریخچه سفارش‌ها</h2>'+hist;
 var ep=$('#ep');if(ep){ep.oninput=function(e){e.target.value=dig(e.target.value).slice(0,11)};$('#en').focus()}
 window.scrollTo(0,0);
}
function custAct(d){
 if(d.cu){ccur=d.cu;ced=false;custDetail();return true}
 if(d.ed){ced=true;custDetail();return true}
 if(d.ce){ced=false;custDetail();return true}
 if(d.sv){var nn=$('#en').value.trim(),np=dig($('#ep').value),h=$('#eh');
  if(nn.length<2){h.textContent='نام را وارد کنید';return true}
  if(np.length!=11||np.slice(0,2)!='09'){h.textContent='شماره باید ۱۱ رقم و با ۰۹ شروع شود';return true}
  if(np!=ccur&&D.cust[np]){h.textContent='این شماره برای مشتری دیگری ثبت شده است';return true}
  var c=D.cust[ccur];c.name=nn;c.ph=np;if(np!=ccur){delete D.cust[ccur];D.cust[np]=c}
  D.orders.forEach(function(o){if(o.ph==ccur){o.ph=np;o.name=nn}});D.sms.forEach(function(m){if(m.ph==ccur)m.ph=np});
  ccur=np;ced=false;save();custDetail();return true}
 return false;
}
