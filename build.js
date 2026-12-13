// ساخت نسخه‌ی تک‌فایلی: node build.js  ->  dist/index.html
// فایل css و همه‌ی فایل‌های js را داخل یک index.html قرار می‌دهد (برای آپلود دستی یا انتشار ساده)
const fs = require('fs'), path = require('path');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/<link rel="stylesheet" href="css\/style.css">\n?/, () => '<style>\n' + fs.readFileSync('css/style.css', 'utf8') + '</style>\n');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>\n?/g)].map(m => m[1]);
html = html.replace(/<script src="[^"]+"><\/script>\n?/g, '');
const js = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
html = html.replace('</body>', '<script>\n' + js + '</script>\n</body>');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync(path.join('dist', 'index.html'), html);
console.log('dist/index.html ساخته شد (' + html.length + ' نویسه)');
