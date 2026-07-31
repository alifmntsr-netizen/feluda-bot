// Feluda Expert AI — Telegram Webhook for Vercel

const BOT = '8991388694:AAGwF1FWpqWRct-eWtSCwP0KDg_nJE8QCrc';
const PW = 'feluda-webhook-secret-2026';

const KB = {
feluda:'🔍 *Pradosh Chandra Mitter (Feluda)* — Satyajit Ray-er srishti Banglar sera goyenda.\n• Boyosh 27, 6\'2", .32 Colt\n• 21 Rajani Sen Road, Kolkata\n• Songi: Topshe o Jatayu',
sonar_kella:'📖 *Sonar Kella* (1971) — prothom Feluda uponyash.\n• Rajasthan-e Mukul-er ager jonmer smriti\n• Jatayu-r prothom abirbhab\n• 1974 cinema: Soumitra Chatterjee',
joy_baba:'📖 *Joy Baba Felunath* (1975). Baranasi-te Ganesh murti churi. Maganlal Meghraj-er sathe confrontation.',
badshahi:'📖 *Badshahi Angti* (1969) — prothom uponyash. Lucknow-te angti churi.',
maganlal:'🦹 *Maganlal Meghraj* — sabcheye bipajjonok shotru. Joy Baba Felunath o Joto Kando Kathmandute.',
topshe:'👦 *Topshe* (Tapesh Ranjan Mitter) — Feluda-r kajin, golper narrator.',
jatayu:'✍️ *Jatayu* (Lalmohan Ganguli) — crime thriller lekhok, Feluda-r songi.',
stories:'📚 *35ti Feluda golpo* (1965-1992): 5 uponyash, 30 choto golpo. Prothom: Feludar Goyendagiri (1965). Shesh: Robertson-er Ruby (1992).',
movies:'🎬 Feluda cinema: Sonar Kella (1974), Joy Baba Felunath (1979) — Satyajit Ray. TV films — Sandip Ray, Sabyasachi Chakrabarty.',
deduction:'🧠 Feluda-r deduction: Badshahi Angti-te scratch marks, Joy Baba Felunath-e nokol murtir flaw, Sonar Kella-te Mukul-er smriti.',
};

function tg(method, body) {
  return new Promise((ok) => {
    const d = JSON.stringify(body);
    const https = require('https');
    const u = new URL('https://api.telegram.org/bot'+BOT+'/'+method);
    const r = https.request({hostname:u.hostname,path:u.pathname,method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(d)},timeout:5000}, res => {
      let c=''; res.on('data',x=>c+=x); res.on('end',()=>{ try{ok(JSON.parse(c))}catch(e){ok({ok:false})} });
    });
    r.on('error',()=>{}); r.on('timeout',()=>r.destroy());
    r.write(d); r.end();
  });
}

function ans(q) {
  q = q.toLowerCase();
  const riddles = {
    'feluda-r asol naam|feluda-r purono naam|pradosh chandra': 'Pradosh Chandra Mitter (Feluda)',
    'feluda kon revolver|feluda-r pistol|.32': '.32 Colt revolver',
    'feluda-r thikana|21 rajani sen': '21 Rajani Sen Road, Kolkata',
    'sonar kella kon bochor|sonar kella prokash': '1971 — prothom Feluda uponyash',
    'sonar kella cinema kon bochor': '1974, porichalona: Satyajit Ray',
    'joy baba felunath kon bochor|joy baba felunath prokash': '1975',
    'badshahi angti kon bochor|badshahi angti prokash': '1969 — prothom Feluda uponyash',
    'feluda-r boyosh|feluda kon boyos': '27 bochor (prothom golpe)',
    'feluda-r baba-r naam': 'Jaykrishna Mitter',
    'feluda-r ma-r naam': 'Rajlakshmi Mitter',
    'feluda-r dada-r naam': 'Jayanta Mitter (Topshe-r baba)',
    'topsy-r asol naam|topshe-r purono naam': 'Tapesh Ranjan Mitter',
    'jatayu-r asol naam|lalmohan babu-r naam': 'Lalmohan Gangopadhyay (Ganguli)',
    'feluda-r prothom golpo': 'Feludar Goyendagiri (1965, Sandesh patrika)',
    'shesh golpo|shesh feluda golpo': 'Robertson-er Ruby (1992)',
    'maganlal meghraj kon uponyashe|maganlal prothom': 'Joy Baba Felunath (1975)',
    'satyajit ray feluda cinema|feluda cinema porichalok': 'Sonar Kella (1974) o Joy Baba Felunath (1979)',
    'feluda koyti golpo|feluda koyta golpo': '35ti (5 uponyash + 30 choto golpo)',
    'mukul|sonar kella mukul': 'Mukul Dhar — Sonar Kella-r kendrio charitro',
    'dr hazra|sonar kella hazra': 'Dr. Hemanga Hazra — parapsychologist',
    'mandar bose|mandar': 'Mandar Bose — Sonar Kella-r kharap lok',
    'ambiyababu|ambiya': 'Ambiyababu — Nayan Tarangini kabiraji dokaner malik',
    'haripada|haripada babu': 'Haripadababu — Badshahi Angti te Jatayu-r porichoy',
    'kailash chowdhury|kailash': 'Kailash Chowdhury — Joto Kando Kathmandute',
  };
  for (const [p,a] of Object.entries(riddles)) if (new RegExp(p).test(q)) return a;
  for (const [k,v] of Object.entries(KB)) if (q.includes(k.replace(/_/g,' '))) return v;
  if (/hello|hi|hey|hola|ki khobor|kemon/i.test(q)) return '👋 Hello! Ami Feluda Expert AI. Feluda niye je kono prosno korun! 🕵️‍♂️';
  if (/thanks|thank|thnx|dhonnobad/i.test(q)) return '😊 Welcome! Aro prosno thakle bolben.';
  return '🤔 Ei prosno ta ektu kothin! Arekbar likhben? Athoba onno kono Feluda prosno korun. 🕵️‍♂️';
}

module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json({ok:true,bot:'FeludaExpertAI',mode:'normal'});
  if (req.method !== 'POST') return res.status(405).end();
  if ((req.headers['x-api-password']||req.query?.password||'') !== PW) return res.status(401).json({err:'unauthorized'});

  const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const m = b?.message;
  if (!m?.chat?.id || !m?.text) return res.status(200).json({ok:true});

  const chat = m.chat.id, txt = m.text.trim();
  
  let r = txt==='/start' ? '🔍 *Prostut!* Feluda Expert AI — jiggasha korun! 🕵️‍♂️' :
          txt==='/help' ? '📋 Je kono Feluda prosno korun. Ami ready!' : ans(txt);

  // Fire-and-forget — no await, instant 200 to Telegram
  tg('sendMessage', {chat_id:chat, text:r, parse_mode:'Markdown'}).catch(()=>{
    tg('sendMessage', {chat_id:chat, text:r.replace(/[*_]/g,'')}).catch(()=>{});
  });
  
  return res.status(200).json({ok:true});
};