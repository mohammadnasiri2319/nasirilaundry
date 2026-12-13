// ثبت سفارش جدید
/* سفارش جدید */
var ph='',nm='',cu=null,item=null,svc=null,qty=1,lines=[];
function itemChips(){var L=D.items.filter(function(x){return x.on});return L.length?L.map(function(x){return '<button class="chip" data-i="'+esc(x.n)+'">'+esc(x.n)+'</button>'}).join(''):'<div class="mut">هیچ قلمی فعال نیست. از تنظیمات فعال کنید.</div>'}
function svcChips(){var L=D.svs.filter(function(x){return x.on});return L.length?L.map(function(x){return '<button class="chip" data-s="'+esc(x.n)+'">'+esc(x.n)+'</button>'}).join(''):'<div class="mut">هیچ خدمتی فعال نیست. از تنظیمات فعال کنید.</div>'}
function newOrder(){
 ph='';nm='';cu=null;item=null;svc=null;qty=1;lines=[];
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>سفارش جدید</h1></div>'+
 '<div class="card"><label class="t" for="ph">شماره موبایل مشتری</label><input class="f num" id="ph" inputmode="numeric" autocomplete="off" placeholder="09123456789" maxlength="11"><div class="who" id="who"></div>'+
 '<div id="nmbox" class="hide"><label class="t" for="nm" style="margin-top:8px">نام و نام خانوادگی</label><input class="f" id="nm" autocomplete="off" placeholder="مثلاً رضا احمدی"></div></div>'+
 '<div id="pick" class="hide"><div class="card"><label class="t">نوع قلم</label><div class="chips c3" id="items">'+itemChips()+'</div>'+
 '<label class="t" style="margin-top:16px">نوع خدمت</label><div class="chips c2" id="svcs">'+svcChips()+'</div>'+
 '<label class="t" style="margin-top:16px;text-align:center">تعداد</label><div class="qty"><button data-q="1" aria-label="بیشتر">+</button><span id="qv">۱</span><button data-q="-1" aria-label="کمتر">−</button></div>'+
 '<button class="add" data-add="1">افزودن به سفارش</button><div class="hint" id="hint"></div></div>'+
 '<div class="card hide" id="lcard"><label class="t">اقلام این سفارش</label><div id="lines"></div></div></div>'+
 '<div class="sub hide" id="sub"><button id="ok" data-ok="1" disabled>ثبت سفارش</button></div>';
 $('#ph').oninput=function(e){ph=dig(e.target.value).slice(0,11);e.target.value=ph;chkPhone()};
 $('#nm').oninput=function(e){nm=e.target.value;gate()};
 $('#ph').focus();
}
function chkPhone(){
 var w=$('#who');cu=null;
 if(ph.length<11){w.className='who';w.textContent=ph.length?'شماره باید ۱۱ رقم باشد':'';$('#nmbox').classList.add('hide')}
 else if(ph.slice(0,2)!='09'){w.className='who err';w.textContent='شماره موبایل باید با ۰۹ شروع شود';$('#nmbox').classList.add('hide')}
 else if(D.cust[ph]){cu=D.cust[ph];w.className='who ok';w.textContent='مشتری: '+cu.name;$('#nmbox').classList.add('hide');$('#ph').blur()}
 else{w.className='who new';w.textContent='مشتری جدید، نام را وارد کنید';$('#nmbox').classList.remove('hide');$('#nm').focus()}
 gate();
}
function ready(){return ph.length==11&&ph.slice(0,2)=='09'&&(cu||nm.trim().length>1)}
function gate(){var r=ready();$('#pick').classList.toggle('hide',!r);$('#sub').classList.toggle('hide',!r);btn()}
function btn(){$('#ok').disabled=!lines.length;$('#lcard').classList.toggle('hide',!lines.length)}
function drawLines(){
 $('#lines').innerHTML=lines.map(function(l,i){return '<div class="ln"><div><div class="b" style="font-weight:800">'+esc(lt(l))+'</div></div><div style="display:flex;align-items:center;gap:6px"><span class="n">'+N(l.q)+'</span><button data-del="'+i+'">حذف</button></div></div>'}).join('');
 btn();
}
function sel(sel,attr,v){document.querySelectorAll(sel+' .chip').forEach(function(b){b.classList.toggle('on',b.dataset[attr]==v)})}
function addLine(){
 var h=$('#hint');
 if(!item||!svc){h.textContent=!item?'اول نوع قلم را انتخاب کنید':'نوع خدمت را انتخاب کنید';return}
 h.textContent='';
 var ex=lines.filter(function(l){return l.item==item&&l.svc==svc})[0];
 if(ex)ex.q+=qty;else lines.push({item:item,svc:svc,q:qty});
 item=null;svc=null;qty=1;sel('#items','i',null);sel('#svcs','s',null);$('#qv').textContent=N(1);drawLines();
}
function submit(){
 var name=cu?cu.name:nm.trim();
 if(!D.cust[ph])D.cust[ph]={name:name,ph:ph,since:Date.now()};
 var id=D.seq++;
 var od={id:id,ts:Date.now(),ph:ph,name:name,lines:lines,st:0};D.orders.push(od);
 var sm={ts:od.ts,ph:ph,id:id,text:smsText(od)};D.sms.push(sm);save();
 var tot=lines.reduce(function(s,l){return s+l.q},0);
 $('#app').innerHTML='<div class="done"><div class="mut">با موفقیت ثبت شد</div><div class="big">سفارش '+PN(id)+'</div><div style="font-size:20px;font-weight:600">'+esc(name)+'</div><div class="mut">'+N(tot)+' قلم · '+PN(ph)+'</div>'+
 ''+
 '<button class="cta" data-go="new"><b>+</b>سفارش جدید</button><button class="back" data-go="home" style="width:100%;padding:16px;font-size:18px">بازگشت به داشبورد</button></div>';
}

