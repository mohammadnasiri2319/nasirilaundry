// تنظیمات اصلی: اطلاعات خشکشویی، ساعت کاری، قلم‌ها و خدمات
/* تنظیمات اصلی */
var G=null,gedit=false,hx=-1,DAYS=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
function gCopy(){return{shop:D.set.shop,tel:D.set.tel,addr:D.set.addr,hrs:D.set.hrs.map(function(h){return{on:h.on,s:h.s.map(function(x){return x.slice()})}}),items:cp(D.items),svs:cp(D.svs)}}
function cp(a){return a.map(function(x){return{n:x.n,on:x.on,c:x.c}})}
function hm(m){return PN(tv(m))}
function tv(m){return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2)}
function hs(h){return h.on?h.s.map(function(x){return hm(x[0])+' – '+hm(x[1])}).join('، '):'تعطیل'}
function seg(on,a,b,la,lb){return '<div class="seg"><button class="'+(on?'a1':'')+'" '+a+'>'+la+'</button><button class="'+(on?'':'a0')+'" '+b+'>'+lb+'</button></div>'}
function stgPage(){G=gCopy();gedit=!D.set.ok;hx=-1;gDraw()}
function gDraw(){gedit?gEdit():gSum()}
var rzc=false;
function resetCard(){
 return '<div class="card" style="margin-top:22px;border-color:var(--bad)"><div style="font-weight:800;font-size:19px">پاک کردن اطلاعات آزمایشی</div><div class="mut" style="margin:4px 0 10px">همه‌ی مشتریان، سفارش‌ها، پیامک‌ها و کش‌بک‌ها پاک می‌شود. تنظیمات (نام، ساعت کاری، خدمات و کش‌بک) می‌ماند.</div>'+
 (rzc?'<div style="font-weight:800;color:var(--bad);margin-bottom:8px">مطمئن هستید؟ این کار قابل برگشت نیست.</div><button class="act" data-rz2="1" style="background:var(--bad);color:#fff;margin-top:0">بله، پاک شود</button><button class="bk" data-rz0="1">انصراف</button>':'<button class="bk" data-rz="1" style="border:2px solid var(--bad);color:var(--bad);border-radius:14px">پاک کردن اطلاعات</button>')+'</div>';
}
function gSum(){
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>تنظیمات</h1></div>'+
 '<div class="card"><div style="font-weight:800;font-size:19px;margin-bottom:4px">اطلاعات خشکشویی</div>'+sr('نام',esc(D.set.shop))+sr('شماره تماس',D.set.tel?PN(D.set.tel):'ثبت نشده')+'<div style="padding:12px 0 2px"><div class="mut" style="font-size:16px">آدرس</div><div style="font-weight:600;font-size:17px">'+(D.set.addr?esc(D.set.addr):'ثبت نشده')+'</div></div></div>'+
 '<div class="card"><div style="font-weight:800;font-size:19px;margin-bottom:4px">ساعت کاری</div>'+sr('شنبه تا پنجشنبه',hs(D.set.hrs[0]))+sr('جمعه',hs(D.set.hrs[6]))+'</div>'+
 sg('انواع قلم',D.items)+sg('انواع خدمت',D.svs)+
 '<button class="act" data-ge="1">تغییر تنظیمات</button>'+resetCard();
}
function sg(t,L){var on=L.filter(function(x){return x.on}),off=L.filter(function(x){return !x.on});return '<div class="card"><div style="font-weight:800;font-size:19px;margin-bottom:6px">'+t+' ('+N(on.length)+' فعال)</div>'+on.map(function(x){return '<div style="padding:4px 0;font-size:16px">• '+esc(x.n)+'</div>'}).join('')+(off.length?'<div class="mut" style="margin-top:8px">غیرفعال: '+off.map(function(x){return esc(x.n)}).join('، ')+'</div>':'')+'</div>'}
function gEdit(){
 $('#app').innerHTML='<div class="bar"><button class="back" data-go="home">بازگشت</button><h1>تنظیمات</h1></div>'+
 '<div class="mut" style="margin:-4px 2px 10px">سه بخش زیر را کامل کنید و در آخر «تایید تنظیمات» را بزنید.</div>'+
 '<div class="card"><div style="font-weight:800;font-size:19px;margin-bottom:8px">۱. اطلاعات خشکشویی</div><label class="t" for="gn">نام خشکشویی</label><input class="f" id="gn" value="'+esc(G.shop)+'" style="margin-bottom:10px;height:54px;font-size:18px"><label class="t" for="gt">شماره تماس</label><input class="f num" id="gt" inputmode="numeric" maxlength="11" value="'+esc(G.tel)+'" placeholder="مثلاً 02112345678" style="margin-bottom:10px;height:54px;font-size:18px"><label class="t" for="ga">آدرس</label><textarea class="f" id="ga" rows="2" placeholder="آدرس خشکشویی">'+esc(G.addr)+'</textarea></div>'+
 '<div class="card"><div style="font-weight:800;font-size:19px">۲. ساعت کاری</div><div class="mut" style="margin-bottom:8px">ساعت شنبه تا پنجشنبه را یک‌جا تعیین کنید و جمعه را جدا.</div>'+'<div id="hrs"></div></div>'+
 '<div class="card"><div style="font-weight:800;font-size:19px">۳. قلم‌ها و خدمات</div><div class="mut" style="margin-bottom:4px">برای هر مورد مشخص کنید ارائه می‌دهید یا نه. فقط موارد «فعال» در سفارش جدید نمایش داده می‌شوند.</div>'+
 '<div style="font-weight:800;margin-top:10px">انواع قلم</div><div id="itl"></div>'+addRow('ni','items','افزودن قلم جدید، مثلاً مبل')+
 '<div style="font-weight:800;margin-top:18px">انواع خدمت</div><div id="svl"></div>'+addRow('ns','svs','افزودن خدمت جدید')+'</div>'+
 (D.set.ok?'<button class="bk" data-gx="1">انصراف</button>':'')+
 '<div class="sub"><button data-gc="1">تایید تنظیمات</button></div>';
 $('#gn').oninput=function(e){G.shop=e.target.value};
 $('#gt').oninput=function(e){var v=dig(e.target.value).slice(0,11);e.target.value=v;G.tel=v};
 $('#ga').oninput=function(e){G.addr=e.target.value};
 G.hrs[0].on=true;syncW();drawHrs();drawSv();
}
function addRow(id,key,ph){return '<div class="row2" style="gap:10px;margin-top:10px"><input class="f" id="'+id+'" placeholder="'+ph+'" style="flex:1;height:54px;font-size:17px"><button data-sa="'+key+'" style="background:var(--ink);color:var(--bg);height:54px;padding:0 18px;border-radius:14px;font-weight:800">افزودن</button></div>'}
function syncW(){for(var i=1;i<6;i++)G.hrs[i]={on:true,s:G.hrs[0].s.map(function(x){return x.slice()})}}
function shEd(h,i){
 var o=h.s.map(function(x,k){return '<div style="margin-top:10px"><div class="row2"><span class="mut">'+(h.s.length>1?'شیفت '+(k?'دوم':'اول'):'از ساعت تا ساعت')+'</span>'+(k?'<button data-hrm="'+i+':'+k+'" style="background:none;color:var(--bad);padding:2px 8px;font-size:14px">حذف</button>':'')+'</div><div class="tr"><span>از</span><input class="ti" type="time" data-ti="'+i+':'+k+':0" value="'+tv(x[0])+'"><span>تا</span><input class="ti" type="time" data-ti="'+i+':'+k+':1" value="'+tv(x[1])+'"></div></div>'}).join('');
 if(h.s.length<2)o+='<button class="bk" data-hadd="'+i+'" style="border:2px dashed var(--line);border-radius:12px;color:var(--ink);margin-top:10px;padding:10px">+ افزودن شیفت دوم (مثلاً عصر)</button>';
 return o;
}
function drawHrs(){
 var w=G.hrs[0],f=G.hrs[6];
 $('#hrs').innerHTML='<div class="hp"><b style="font-size:17px">شنبه تا پنجشنبه</b>'+shEd(w,0)+'</div><div class="hp"><div class="row2"><b style="font-size:17px">جمعه</b>'+seg(f.on,'data-dopen="6:1"','data-dopen="6:0"','باز','تعطیل')+'</div>'+(f.on?shEd(f,6):'')+'</div>';
}
function drawSv(){
 [['itl','items'],['svl','svs']].forEach(function(p){
  $('#'+p[0]).innerHTML=G[p[1]].map(function(x,i){return '<div class="sv"><div class="sn">'+esc(x.n)+(x.c?'<br><button data-srm="'+p[1]+':'+i+'" style="background:none;color:var(--bad);padding:2px 0;font-size:13px">حذف</button>':'')+'</div>'+seg(x.on,'data-sset="'+p[1]+':'+i+':1"','data-sset="'+p[1]+':'+i+':0"','فعال','غیرفعال')+'</div>'}).join('')});
}
function tiChange(t){
 var p=t.dataset.ti.split(':'),h=G.hrs[+p[0]],k=+p[1],j=+p[2],m=String(t.value).split(':');
 if(m.length<2){drawHrs();return}
 var v=+m[0]*60+ +m[1],s=h.s,old=s[k][j];s[k][j]=v;
 if(s[k][0]>=s[k][1]||(s.length>1&&s[0][1]>s[1][0])){s[k][j]=old;toast('ساعت پایان باید بعد از شروع باشد و شیفت دوم بعد از شیفت اول شروع شود')}
 syncW();drawHrs();
}
function gAct(d){
 if(d.rz){rzc=true;gDraw();return true}
 if(d.rz0){rzc=false;gDraw();return true}
 if(d.rz2){D.cust={};D.orders=[];D.sms=[];D.lots=[];D.seq=1001;D.cbSeq=1;save();rzc=false;gDraw();toast('اطلاعات آزمایشی پاک شد');return true}
 if(d.ge){G=gCopy();gedit=true;hx=-1;gDraw();window.scrollTo(0,0);return true}
 if(d.gx){G=gCopy();gedit=false;gDraw();return true}
 if(d.dopen){var p=d.dopen.split(':');G.hrs[+p[0]].on=p[1]=='1';drawHrs();return true}
 if(d.hadd){var h=G.hrs[+d.hadd];if(h.s.length<2){var e=h.s[0][1];h.s.push([Math.min(1380,e+240),Math.min(1410,e+480)])}syncW();drawHrs();return true}
 if(d.hrm){var q=d.hrm.split(':');G.hrs[+q[0]].s.splice(+q[1],1);syncW();drawHrs();return true}
 if(d.sset){var r=d.sset.split(':');G[r[0]][+r[1]].on=r[2]=='1';drawSv();return true}
 if(d.srm){var q2=d.srm.split(':');G[q2[0]].splice(+q2[1],1);drawSv();return true}
 if(d.sa){var key=d.sa,inp=$(key=='items'?'#ni':'#ns'),n=inp.value.trim();
  if(!n){toast('نام را بنویسید');return true}
  if(G[key].some(function(x){return x.n==n})){toast('این مورد از قبل هست');return true}
  G[key].push({n:n,on:true,c:1});inp.value='';drawSv();return true}
 if(d.gc){
  if(G.shop.trim().length<2){toast('نام خشکشویی را وارد کنید');return true}
  if(!G.items.some(function(x){return x.on})){toast('حداقل یک قلم باید فعال باشد');return true}
  if(!G.svs.some(function(x){return x.on})){toast('حداقل یک خدمت باید فعال باشد');return true}
  for(var i=0;i<7;i++){var hh=G.hrs[i];if(!hh.on)continue;
   for(var k=0;k<hh.s.length;k++)if(hh.s[k][0]>=hh.s[k][1]){toast(DAYS[i]+': ساعت پایان باید بعد از شروع باشد');return true}
   if(hh.s.length>1&&hh.s[0][1]>hh.s[1][0]){toast(DAYS[i]+': شیفت دوم باید بعد از شیفت اول شروع شود');return true}}
  D.set.shop=G.shop.trim();D.set.tel=G.tel;D.set.addr=G.addr.trim();
  D.set.hrs=G.hrs.map(function(h){return{on:h.on,s:h.s.map(function(x){return x.slice()})}});D.items=cp(G.items);D.svs=cp(G.svs);
  D.set.ok=true;save();gedit=false;gDraw();window.scrollTo(0,0);return true}
 return false;
}
