// داشبورد و منوی اصلی
var I={plus:'<path d="M12 5v14M5 12h14"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5a3 3 0 0 1 0 6M18 14.8c1.8.7 3 2.4 3 5.2"/>',gift:'<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M12 9v11M3 13h18M12 9c-2-4-6-3-5 0 .4 1 2.5 1 5 0zm0 0c2-4 6-3 5 0-.4 1-2.5 1-5 0z"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',sms:'<path d="M4 5h16v11H9l-5 4z"/>'};
var MENU=[['orders','سفارش‌ها','پیگیری وضعیت لباس‌ها','list'],['new','سفارش جدید','ثبت سفارش مشتری','plus'],['cust','مشتریان','لیست و تماس سریع','users'],['cash','کش‌بک','موجودی، انقضا و تنظیمات کش‌بک','gift'],['rep','گزارش‌ها','فروش و آمار','chart'],['set','تنظیمات','اطلاعات، ساعت کاری و خدمات','gear'],['sms','پیامک‌ها','پیامک‌های تستی ارسال‌شده','sms']];
/* داشبورد */
function home(){
 var d=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(Date.now());
 var PD=new Intl.DateTimeFormat('fa-IR-u-ca-persian'),tk=PD.format(Date.now()),sal=D.orders.reduce(function(s,o){return s+(o.st==3&&o.price&&o.delTs&&PD.format(o.delTs)==tk?o.price:0)},0),act=D.orders.filter(function(o){return o.st==1}).length,wt=D.orders.filter(function(o){return o.st==0}).length,rdy=D.orders.filter(function(o){return o.st==2}).length;
 $('#app').innerHTML='<h1>'+esc(D.set.shop)+'</h1><div class="mut">'+d+'</div>'+
 '<button class="cta" data-go="new"><b>+</b>سفارش جدید</button>'+
 '<div class="stats">'+[['در انتظار',N(wt),'0'],['در حال انجام',N(act),'1'],['آماده تحویل',N(rdy),'2']].map(function(s){var c='<div class="v">'+s[1]+'</div><div class="l">'+s[0]+'</div>';return s[2]?'<button class="stat" data-go="orders" data-tab="'+s[2]+'">'+c+'</button>':'<div class="stat">'+c+'</div>'}).join('')+'</div>'+
 '<div class="card" style="margin-top:10px;text-align:center"><div class="mut">فروش امروز</div><div style="font-size:28px;font-weight:800">'+N(sal)+' تومان</div></div><h2>منو</h2><div class="menu">'+MENU.map(function(m){return '<button class="mi" data-go="'+m[0]+'">'+ico(m[3])+'<span>'+m[1]+'</span><small>'+m[2]+'</small></button>'}).join('')+'</div>';
}
function stub(k){var m=MENU.filter(function(x){return x[0]==k})[0];
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button></div><h1>'+m[1]+'</h1><div class="card mut" style="margin-top:16px;text-align:center;padding:34px 16px">این بخش را بعداً می‌سازیم.</div>'}

