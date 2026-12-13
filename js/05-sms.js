// پیامک‌ها (تستی): ساخت متن و صفحه‌ی نمایش
/* پیامک */
function smsText(o){
 var it=o.lines.map(function(l){return lt(l)+' × '+N(l.q)}).join('، ');
 return o.name+' عزیز، سفارش شما به شماره '+PN(o.id)+' شامل '+it+' ثبت شد.\nبه محض آماده شدن به شما اطلاع می‌دهیم.\n'+D.set.shop+(D.set.tel?'\nتلفن: '+D.set.tel:'');
}
function smsPage(){remCheck();
 var fm=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'});
 var L=D.sms.slice().reverse();
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>پیامک‌ها</h1></div>'+
 '<div class="mut" style="margin:4px 2px 10px">به‌دلیل نبود سرویس پیامک، پیامک‌ها واقعاً ارسال نمی‌شوند و فقط اینجا نمایش داده می‌شوند.</div>'+
 (L.length?L.map(function(m){return '<div class="sm"><div class="h"><span>به: '+PN(m.ph)+'</span><span>'+fm.format(m.ts)+'</span></div><div class="bub">'+esc(m.text)+'</div><span class="tag">تستی، ارسال نشده · سفارش '+PN(m.id)+'</span></div>'}).join(''):'<div class="card mut" style="text-align:center;padding:30px 14px">هنوز پیامکی نیست. با ثبت اولین سفارش، پیامک آن اینجا می‌آید.</div>');
}
