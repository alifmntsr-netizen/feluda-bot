// Feluda Expert AI — Telegram Webhook for Vercel
// Instant (< 1 sec) replies — no dependencies, pure Node.js https

const BOT = '8991388694:AAGwF1FWpqWRct-eWtSCwP0KDg_nJE8QCrc';
const PW = 'feluda-webhook-secret-2026';

const KB = {
feluda:'🔍 *Pradosh Chandra Mitter (Feluda)* — Satyajit Ray-এর সৃষ্ট বাংলার সেরা গোয়েন্দা。\n• বয়স ২৭, ৬\'২", .৩২ কোল্ট\n• ২১ রাজানী সেন রোড, কলকাতা\n• সঙ্গী: তোপসে ও জটায়ু\n• ফটোগ্রাফিক মেমোরি, দুর্দান্ত ডিডাকশন',
sonar_kella:'📖 *সোনার কেল্লা* (১৯৭১) — প্রথম Feluda উপন্যাস।\n• রাজস্থানে মুকুলের আগের জন্মের সোনার কেল্লার স্মৃতি\n• প্রথম Jatayu-র আবির্ভাব\n• Satyajit Ray-এর ১৯৭৪-এর সিনেমা (Soumitra Chatterjee)',
joy_baba:'📖 *জয় বাবা ফেলুনাথ* (১৯৭৫) — দ্বিতীয় উপন্যাস।\n• বারাণসীতে গণেশ মূর্তি চুরি\n• Maganlal Meghraj-এর সাথে প্রথম confrontation',
badshahi:'📖 *বাদশাহী আংটি* (১৯৬৯) — প্রথম উপন্যাস।\n• লখনউ-তে আংটি চুরি — scratch marks দেখে আসল চিহ্নিত',
maganlal:'🦹 *মগনলাল মেঘরাজ* — সবচেয়ে বিপজ্জনক শত্রু।\n• জয় বাবা ফেলুনাথ ও যত কাণ্ড কাঠমাণ্ডুতে\n• ধনী, শিক্ষিত, আন্তর্জাতিক অপরাধী',
topshe:'👦 *তোপসে* — Feluda-র কাজিন, সব গল্পের narrator。\n• ভয় পেলেও পালায় না, তদন্তে সাহায্য করে',
jatayu:'✍️ *জটায়ু* (লালমোহন গাঙ্গুলি) — ক্রাইম থ্রিলার লেখক。\n• প্রথম: সোনার কেল্লা (১৯৭১)\n• Feluda-র comedic সঙ্গী কিন্তু crucial সাহায্য',
stories:'📚 Satyajit Ray *৩৫টি Feluda গল্প* (১৯৬৫-১৯৯২):\n• ৫ উপন্যাস, ৩০ ছোট গল্প\n• প্রথম: Feludar Goyendagiri (১৯৬৫)\n• শেষ: Robertson-er Ruby (১৯৯২)',
movies:'🎬 Feluda সিনেমা:\n• Satyajit Ray: সোনার কেল্লা (১৯৭৪), জয় বাবা ফেলুনাথ (১৯৭৯)\n• সন্দীপ রায়: TV films — Sabyasachi Chakrabarty',
deduction:'🧠 Feluda-র সেরা deduction:\n• বাদশাহী আংটি: scratch marks দেখে আসল চিহ্নিত\n• জয় বাবা ফেলুনাথ: নকল মূর্তির carving flaw ধরা\n• সোনার কেল্লা: মুকুলের স্মৃতি আসলে film থেকে',
};

function tg(method, body) {
  return new Promise((ok, fail) => {
    const d = JSON.stringify(body);
    const https = require('https');
    const u = new URL('https://api.telegram.org/bot'+BOT+'/'+method);
    const r = https.request({hostname:u.hostname,path:u.pathname,method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(d)},timeout:8000}, res => {
      let c=''; res.on('data',x=>c+=x); res.on('end',()=>{ try{ok(JSON.parse(c))}catch(e){ok({ok:false})} });
    });
    r.on('error',fail); r.on('timeout',()=>{r.destroy();fail(new Error('timeout'))});
    r.write(d); r.end();
  });
}

function ans(q) {
  q = q.toLowerCase();
  for (const [k,v] of Object.entries(KB)) if (q.includes(k.replace(/_/g,' '))) return v;
  if (q.includes('প্রথম')||q.includes('first')) return '📗 *প্রথম গল্প:* Feludar Goyendagiri (১৯৬৫)\n*প্রথম উপন্যাস:* বাদশাহী আংটি (১৯৬৯)\n*প্রথম সিনেমা:* সোনার কেল্লা (১৯৭৪)';
  if (q.includes('book')||q.includes('বই')||q.includes('list')||q.includes('কয়টা')) return KB.stories;
  if (q.includes('movie')||q.includes('film')||q.includes('সিনেমা')) return KB.movies;
  if (q.includes('compare')||q.includes('তুলনা')||q.includes('holmes')||q.includes('byomkesh')) return '🔄 Feluda vs Holmes: দুজনেই deduction মাস্টার\nFeluda vs Byomkesh: Byomkesh "সত্যান্বেষী", Feluda একশন-প্রিয়';
  return '🔍 Feluda নিয়ে প্রশ্ন করো! গল্প, চরিত্র, deduction, সিনেমা — সব জানি। কী জানতে চাও? 🕵️‍♂️';
}

module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json({ok:true,bot:'FeludaExpertAI'});
  if (req.method !== 'POST') return res.status(405).end();
  if ((req.headers['x-api-password']||req.query?.password||'') !== PW) return res.status(401).json({err:'unauthorized'});

  const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const m = b?.message;
  if (!m?.chat?.id || !m?.text) return res.status(200).json({ok:true});

  const chat = m.chat.id, txt = m.text.trim(), rid = m.message_id;
  let r = txt==='/start' ? '🔍 *নমস্কার!* Feluda এক্সপার্ট AI — ১ সেকেন্ডে উত্তর! 🕵️‍♂️' :
          txt==='/help' ? '📋 Feluda-র গল্প, চরিত্র, deduction, সিনেমা — প্রশ্ন করো!' : ans(txt);

  try {
    const result = await tg('sendMessage', {chat_id:chat, text:r, parse_mode:'Markdown'});
    return res.status(200).json({ok:true, sent:result.ok});
  } catch(e) {
    return res.status(500).json({err:e.message});
  }
};
