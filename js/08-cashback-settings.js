// تنظیمات کش‌بک (تب تنظیمات داخل صفحه‌ی کش‌بک)
/* تنظیمات */
var SD=null,sedit=false;
function cbCopy(){var c=D.set.cb;return{pct:c.pct,days:c.days,rem:c.rem.slice()}}
function setPage(){SD=cbCopy();sedit=!D.set.cbOk;setDraw()}
function setDraw(){sedit?setEdit():setSum()}
function sr(l,v){return '<div class="row2" style="padding:14px 0;border-bottom:1px solid var(--line)"><span class="mut" style="font-size:16px">'+l+'</span><b style="font-size:20px;text-align:left">'+v+'</b></div>'}
function setSum(){
 var c=D.set.cb,R=c.rem.slice().sort(function(a,b){return b-a});
 $('#cbl').innerHTML=
 '<div class="card"><div style="font-weight:800;font-size:20px;margin-bottom:4px">کش‌بک</div>'+
 sr('درصد کش‌بک',N(c.pct)+' درصد')+sr('مدت اعتبار',N(c.days)+' روز (حدود '+N(Math.max(1,Math.round(c.days/30)))+' ماه)')+
 sr('یادآوری‌ها',R.length?R.map(function(r){return N(r)}).join(' و ')+' روز مانده':'ندارد')+
 '<div class="mut" style="margin-top:12px">کش‌بکی که امروز اضافه شود تا '+CPF.format(Date.now()+c.days*864e5)+' معتبر است.</div></div>'+
 '<button class="act" data-se="1">تغییر تنظیمات</button>';
}
function setEdit(){
 $('#cbl').innerHTML=
 '<div class="card"><div style="font-weight:800;font-size:20px">کش‌بک</div><div class="mut">با دکمه‌های + و − تغییر بدهید و در آخر «تایید تنظیمات» را بزنید.</div></div>'+
 '<div class="card"><label class="t" style="text-align:center">درصد کش‌بک</label><div class="qty"><button data-sp="5" aria-label="بیشتر">+</button><span id="pv" style="min-width:130px;font-size:30px"></span><button data-sp="-5" aria-label="کمتر">−</button></div><div id="pn"></div></div>'+
 '<div class="card"><label class="t" style="text-align:center">مدت اعتبار کش‌بک</label><div class="qty"><button data-sd="5" aria-label="بیشتر">+</button><span id="dv" style="min-width:150px;font-size:30px;white-space:nowrap"></span><button data-sd="-5" aria-label="کمتر">−</button></div><div id="dn"></div></div>'+
 '<div class="card"><label class="t">پیامک‌های یادآوری</label><div id="rl"></div>'+
 '<div class="row2" style="gap:10px"><input class="f num" id="rin" inputmode="numeric" maxlength="3" placeholder="مثلاً 14" style="width:110px;text-align:center"><span style="flex:1">روز مانده به پایان مهلت</span><button data-ra="1" style="background:var(--ink);color:var(--bg);height:60px;padding:0 20px;border-radius:14px;font-weight:800">افزودن</button></div><div class="hint" id="rh"></div><div id="rn"></div><div id="rp"></div></div>'+
 '<button class="bk" data-rs="1" style="border:2px solid var(--line);border-radius:14px;color:var(--ink)">بازگشت به مقدارهای پیشنهادی (۱۰ درصد، ۶۰ روز، ۳۰ و ۵ روز مانده)</button>'+
 (D.set.cbOk?'<button class="bk" data-sx="1" style="margin-top:8px">انصراف</button>':'')+
 '<div class="sub"><button data-sc="1">تایید تنظیمات</button></div>';
 $('#rin').oninput=function(e){e.target.value=dig(e.target.value).slice(0,3)};
 $('#pv').textContent=N(SD.pct)+'٪';$('#dv').textContent=N(SD.days)+' روز';
 pnote();dnote();drawRem();
}
function pnote(){
 var p=SD.pct,ex=Math.round(500000*p/100);
 $('#pn').innerHTML='<div class="gd'+(p<10?' warn':'')+'"><b>چرا ۱۰ درصد؟</b> زیر ۱۰ درصد، مبلغ کش‌بک آنقدر کوچک است که برای مشتری انگیزه نمی‌سازد و دلیلی برای برگشتن نمی‌بیند. ۱۰ درصد یعنی از هر ۱۰ سفارش، یکی تقریباً رایگان است؛ این برای مشتری محسوس و جذاب است.<br><b>مثال:</b> مشتری برای سفارش '+N(500000)+' تومانی، '+N(ex)+' تومان کش‌بک می‌گیرد.<br><b>'+(p<10?'با '+N(p)+' درصد انگیزه‌ی کافی ایجاد نمی‌شود. پیشنهاد ما ۱۰ درصد است.':p==10?'مقدار پیشنهادی ما همین است.':'بالاتر از ۱۰ درصد جذاب‌تر است ولی از سود شما کم می‌کند.')+'</b></div>';
}
function dnote(){
 var d=SD.days,dt=CPF.format(Date.now()+d*864e5);
 $('#dn').innerHTML='<div class="gd"><b>چرا ۶۰ روز (۲ ماه)؟</b> این بهترین زمان است: آنقدر کوتاه که مشتری فوریت حس کند و کش‌بکش را فراموش نکند، و آنقدر بلند که فرصت کافی برای برگشتن داشته باشد. مهلت خیلی بلند باعث می‌شود مشتری عجله نکند و مهلت خیلی کوتاه مشتری را ناراضی می‌کند.<br><b>مهلت فعلی:</b> '+N(d)+' روز (حدود '+N(Math.max(1,Math.round(d/30)))+' ماه). کش‌بکی که امروز اضافه شود تا '+dt+' معتبر است.'+(d!=60?'<br><b>پیشنهاد ما: ۶۰ روز.</b>':'')+'</div>';
}
function drawRem(){
 var R=SD.rem.slice().sort(function(a,b){return b-a}),ok=[];
 $('#rl').innerHTML=R.length?R.map(function(r){var bad=r>=SD.days;if(!bad)ok.push(r);return '<span class="rc'+(bad?' bad':'')+'"><button data-rr="'+r+'" aria-label="حذف">×</button>'+N(r)+' روز مانده'+(bad?' (ارسال نمی‌شود)':'')+'</span>'}).join(''):'<div class="mut" style="margin-bottom:8px">یادآوری‌ای تعریف نشده.</div>';
 $('#rn').innerHTML='<div class="gd"><b>چرا ۳۰ و ۵ روز مانده؟</b> یادآوری اول (۳۰ روز مانده) مشتری را به یاد کش‌بکش می‌اندازد و فرصت برنامه‌ریزی می‌دهد. یادآوری آخر (۵ روز مانده) حس فوریت و آخرین فرصت می‌سازد. بیشتر از دو یا سه پیامک مزاحم می‌شود.</div>';
 $('#rp').innerHTML='<div class="gd"><b>اگر امروز کش‌بک اضافه شود:</b>'+ok.map(function(r){return '<br>یادآوری '+N(r)+' روز مانده: '+CPF.format(Date.now()+(SD.days-r)*864e5)}).join('')+'<br>انقضا: '+CPF.format(Date.now()+SD.days*864e5)+'</div>';
}
function setAct(d){
 if(d.ct!==undefined){cbt=d.ct;if(cbt=='set'){SD=cbCopy();sedit=!D.set.cbOk}drawCb();return true}
 if(d.se){SD=cbCopy();sedit=true;setDraw();window.scrollTo(0,0);return true}
 if(d.sx){SD=cbCopy();sedit=false;setDraw();return true}
 if(d.sp){SD.pct=Math.max(5,Math.min(50,SD.pct+ +d.sp));$('#pv').textContent=N(SD.pct)+'٪';pnote();return true}
 if(d.sd){SD.days=Math.max(5,Math.min(365,SD.days+ +d.sd));$('#dv').textContent=N(SD.days)+' روز';dnote();drawRem();return true}
 if(d.rr){SD.rem=SD.rem.filter(function(x){return x!=+d.rr});drawRem();return true}
 if(d.ra){var v=+dig($('#rin').value),h=$('#rh');
  if(!v){h.textContent='عدد روز را بنویسید';return true}
  if(v>=SD.days){h.textContent='باید کمتر از مدت اعتبار ('+N(SD.days)+' روز) باشد';return true}
  if(SD.rem.indexOf(v)>-1){h.textContent='این یادآوری از قبل هست';return true}
  SD.rem.push(v);$('#rin').value='';h.textContent='';drawRem();return true}
 if(d.rs){SD={pct:10,days:60,rem:[30,5]};setEdit();return true}
 if(d.sc){D.set.cb={pct:SD.pct,days:SD.days,rem:SD.rem.filter(function(r){return r<SD.days}).sort(function(a,b){return b-a})};D.set.cbOk=true;save();sedit=false;setDraw();window.scrollTo(0,0);return true}
 return false;
}
