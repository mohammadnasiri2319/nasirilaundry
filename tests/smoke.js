// تست دودی (smoke test): بدون مرورگر، با DOM ساختگی، فایل‌های js را به ترتیب بارگذاری می‌کند
// اجرا:  node tests/smoke.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const els = {}, store = {};
function el() { return { value: '', innerHTML: '', textContent: '', style: {}, dataset: {}, checked: false, classList: { add() {}, remove() {}, toggle() {} }, focus() {}, blur() {}, setSelectionRange() {} }; }
const ctx = vm.createContext({
  document: { querySelector: q => els[q] || (els[q] = el()), querySelectorAll: () => [] },
  window: { scrollTo() {} },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v } },
  setTimeout, clearTimeout, console
});
// اجرا:  node tests/smoke.js        (فایل‌های js جدا)
//        node tests/smoke.js dist   (نسخه‌ی تک‌فایلی dist/index.html)
if (process.argv[2] === 'dist') {
  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(m => vm.runInContext(m[1], ctx, { filename: 'dist' }));
} else {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
}

const Q = s => document_q(s), document_q = s => ctx.document.querySelector(s);
const D = () => vm.runInContext('D', ctx);
const click = d => ctx.document.querySelector('#app').onclick({ target: { closest: () => ({ dataset: d }) } });
const app = () => Q('#app').innerHTML;
let fail = 0;
function ok(c, msg) { console.log((c ? 'OK   ' : 'FAIL ') + msg); if (!c) fail++; }

// 1) راه‌اندازی
ok(D().seq === 1001 && D().orders.length === 0, 'شروع از صفر، شماره‌ی سفارش از ۱۰۰۱');
ok(app().includes('سفارش جدید'), 'داشبورد نمایش داده می‌شود');

// 2) تنظیمات
click({ go: 'set' }); click({ gc: '1' });
ok(D().set.ok === true, 'تایید تنظیمات');

// 3) ثبت سفارش برای مشتری جدید
function newOrder(phone, name, item, svc, qty) {
  click({ go: 'new' });
  Q('#ph').value = phone; Q('#ph').oninput({ target: Q('#ph') });
  if (name) { Q('#nm').value = name; Q('#nm').oninput({ target: Q('#nm') }); }
  click({ i: item }); click({ s: svc });
  for (let k = 1; k < qty; k++) click({ q: '1' });
  click({ add: '1' }); click({ ok: '1' });
  return D().orders[D().orders.length - 1];
}
const o1 = newOrder('09121234567', 'علی رضایی', 'لباس', 'شستشو و اتو', 3);
ok(o1.id === 1001 && o1.lines[0].q === 3 && D().cust['09121234567'].name === 'علی رضایی', 'ثبت سفارش ۱۰۰۱ و مشتری جدید');
ok(D().sms.length === 1 && D().sms[0].text.includes('۱۰۰۱'), 'پیامک ثبت سفارش ساخته شد');

// 4) پیشبرد وضعیت و تحویل بدون کش‌بک
function advance(id, price) {
  click({ go: 'orders' });
  click({ of: '0' }); click({ adv: String(id) });
  click({ of: '1' }); click({ rdy: String(id) }); Q('#pr').value = String(price); click({ pay: String(id) });
  click({ of: '2' }); click({ dl: String(id) });
}
advance(1001, 500000); click({ dv: '1001' });
const d1 = D().orders[0];
ok(d1.st === 3 && d1.pay === 500000 && d1.earn === 50000, 'تحویل: دریافتی ۵۰۰٬۰۰۰ و کش‌بک ۱۰٪ = ۵۰٬۰۰۰');
ok(D().lots.length === 1 && D().lots[0].left === 50000, 'کش‌بک به حساب مشتری اضافه شد');
ok(D().sms[D().sms.length - 1].text.includes('مهلت اعتبار'), 'پیامک کش‌بک ساخته شد');

// 5) سفارش دوم با استفاده از کش‌بک
const o2 = newOrder('09121234567', '', 'پتو', 'شستشو', 1);
advance(o2.id, 200000);
Q('#cbu').checked = true; Q('#cbu').onchange();
click({ dv: String(o2.id) });
const d2 = D().orders[1];
ok(d2.used === 50000 && d2.pay === 150000 && d2.earn === 15000, 'کش‌بک ۵۰٬۰۰۰ کسر شد، دریافتی ۱۵۰٬۰۰۰، کش‌بک جدید ۱۵٬۰۰۰');
ok(D().lots[0].left === 0 && D().lots[1].left === 15000, 'اول کش‌بک قدیمی مصرف شد');

// 6) برگشت تحویل سفارش اول باید مسدود شود (کش‌بکش خرج شده)
click({ go: 'orders' }); click({ of: '3' }); click({ bk: '1001' });
ok(D().orders[0].st === 3, 'برگشت سفارشی که کش‌بکش خرج شده مسدود است');

// 7) فروش فقط بر اساس تحویل
const o3 = newOrder('09350000000', 'سارا', 'کفش', 'لکه‌برداری', 1);
advance(o3.id, 99000);
click({ go: 'rep' }); click({ rt: 'm' });
const txt = app().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
ok(txt.includes('۷۰۰٬۰۰۰ تومان'), 'فروش ماه فقط تحویل‌شده‌ها (۵۰۰٬۰۰۰ + ۲۰۰٬۰۰۰)، نه سفارش آماده');

// 8) جستجو با شماره‌ی سفارش
click({ go: 'orders' }); click({ of: '3' });
Q('#oq').value = '1002'; Q('#oq').oninput({ target: Q('#oq') });
ok(Q('#ol').innerHTML.includes('سفارش ۱۰۰۲'), 'جستجوی شماره‌ی سفارش');

// 9) پاک کردن اطلاعات آزمایشی
click({ go: 'set' }); click({ rz: '1' }); click({ rz2: '1' });
ok(D().orders.length === 0 && D().seq === 1001 && D().set.shop, 'پاک کردن اطلاعات آزمایشی و حفظ تنظیمات');

console.log(fail ? '\n' + fail + ' تست ناموفق' : '\nهمه‌ی تست‌ها موفق بودند');
process.exit(fail ? 1 : 0);
