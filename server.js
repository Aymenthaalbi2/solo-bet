const http = require('http');

const html = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SOLO BET</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#101114;color:white;font-family:Arial}
header{background:#191a1f;padding:22px;text-align:center;border-bottom:2px solid #c9a449}
.logo{font-size:32px;font-weight:bold;color:#d8b45b;letter-spacing:2px}
nav{display:flex;justify-content:center;gap:22px;padding:17px;background:#191a1f}
nav a{color:white;text-decoration:none;font-weight:bold}
.hero{text-align:center;padding:55px 15px;background:linear-gradient(135deg,#242019,#101114)}
h1{color:#e0bd65;font-size:30px}
.gold{color:#e0bd65}
.container{max-width:850px;margin:auto;padding:20px}
.card{background:#1c1d22;border:1px solid #39332a;border-radius:12px;padding:20px;margin:15px 0}
button{background:#c9a449;color:#111;border:0;border-radius:7px;padding:12px 20px;font-weight:bold}
footer{text-align:center;padding:25px;color:#aaa}
</style>
</head>
<body>
<header>
<div class="logo">SOLO BET</div>
<div class="gold">SPORTS • CASINO • ENTERTAINMENT</div>
</header>
<nav>
<a href="#">الرئيسية</a>
<a href="#sports">الرياضة</a>
<a href="#casino">الكازينو</a>
<a href="#about">من نحن</a>
</nav>
<section class="hero">
<h1>مرحباً بك في SOLO BET</h1>
<p>عالم الترفيه الرياضي والألعاب الافتراضية</p>
<button onclick="alert('مرحباً بك في SOLO BET')">اكتشف المنصة</button>
</section>
<div class="container">
<section id="sports" class="card">
<h2 class="gold">⚽ القسم الرياضي</h2>
<p>مباريات ونتائج رياضية تجريبية</p>
<button>استكشف المباريات</button>
</section>
<section id="casino" class="card">
<h2 class="gold">🎰 الكازينو الافتراضي</h2>
<p>ألعاب ترفيهية افتراضية بدون أموال حقيقية</p>
<button>استكشف الألعاب</button>
</section>
<section id="about" class="card">
<h2 class="gold">عن SOLO BET</h2>
<p>منصتك للترفيه الرياضي والألعاب الافتراضية.</p>
</section>
</div>
<footer>© 2026 SOLO BET - جميع الحقوق محفوظة</footer>
</body>
</html>
`;

const server = http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(html);
});

server.listen(process.env.PORT || 3000,'0.0.0.0',()=>{
console.log('SOLO BET is running at http://127.0.0.1:3000');
});
