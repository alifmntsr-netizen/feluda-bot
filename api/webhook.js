// Feluda Expert AI — Telegram Webhook for Vercel
// Sends messages to Zaro Agent for instant AI-powered replies

const BOT = '8991388694:AAGwF1FWpqWRct-eWtSCwP0KDg_nJE8QCrc';
const PW = 'feluda-webhook-secret-2026';

// Quick answer cache for instant replies (no API call needed)
const KB = {
feluda:'🔍 *Pradosh Chandra Mitter (Feluda)* — Satyajit Ray-er srishti Banglar sera goyenda.\n• Boyosh 27, 6\'2", .32 Colt\n• 21 Rajani Sen Road, Kolkata\n• Songi: Topshe o Jatayu\n• Photographic memory, durdanto deduction',
sonar_kella:'📖 *Sonar Kella* (1971) — prothom Feluda uponyash.\n• Rajasthan-e Mukul-er ager jonmer sonar kellar smriti\n• Prothom Jatayu-r abirbhab\n• Satyajit Ray-er 1974-er cinema (Soumitra Chatterjee)',
joy_baba:'📖 *Joy Baba Felunath* (1975) — dwitiyo uponyash.\n• Baranasi-te Ganesh murti churi\n• Maganlal Meghraj-er sathe prothom confrontation',
badshahi:'📖 *Badshahi Angti* (1969) — prothom uponyash.\n• Lucknow-te angti churi — scratch marks dekhe asol chihnito',
maganlal:'🦹 *Maganlal Meghraj* — sabcheye bipajjonok shotru.\n• Joy Baba Felunath o Joto Kando Kathmandute\n• Dhoni, shikkhito, antorjatik oporadhi',
topshe:'👦 *Topshe* — Feluda-r kajin, sob golper narrator.\n• Bhoy pele-o palay na, tondonte sahajyo kore',
jatayu:'✍️ *Jatayu* (Lalmohan Ganguli) — crime thriller lekhok.\n• Prothom: Sonar Kella (1971)\n• Feluda-r comedic songi kintu crucial sahajyo',
stories:'📚 Satyajit Ray *35ti Feluda golpo* (1965-1992):\n• 5 uponyash, 30 choto golpo\n• Prothom: Feludar Goyendagiri (1965)\n• Shesh: Robertson-er Ruby (1992)',
movies:'🎬 Feluda cinema:\n• Satyajit Ray: Sonar Kella (1974), Joy Baba Felunath (1979)\n• Sandip Ray: TV films — Sabyasachi Chakrabarty',
deduction:'🧠 Feluda-r sera deduction:\n• Badshahi Angti: scratch marks dekhe asol chihnito\n• Joy Baba Felunath: nokol murtir carving flaw dhora\n• Sonar Kella: Mukul-er smriti asole film theke',
};

// Call Zaro Agent for AI-powered answers
async function askZaro(question, chatId) {
  try {
    const https = require('https');
    const body = JSON.stringify({
      prompt: `COMPETITION MODE: Give the SHORTEST accurate answer to this Feluda riddle/question. NO greetings, NO explanation — just the answer. Max 300 chars. Question: ${question}`,
      chat_id: chatId
    });
    
    // Placeholder — Zaro API endpoint will be added here
    // For now, return null to fall back to keyword matching
    return null;
  } catch(e) {
    return null;
  }
}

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
  
  // Competition riddle keywords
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
    'sandip ray feluda|sabyasachi feluda': 'Sandip Ray — TV films, Sabyasachi Chakrabarty as Feluda',
    'feluda koyti golpo|feluda koyta golpo': '35ti (5 uponyash + 30 choto golpo)',
    'mukul|sonar kella mukul': 'Mukul Dhar — Sonar Kella-r kendrio charitro',
    'dr hazra|sonar kella hazra': 'Dr. Hemanga Hazra — parapsychologist',
    'mandar bose|mandar': 'Mandar Bose — Sonar Kella-r kharap lok',
    'ambiyababu|ambiya': 'Nayan Tarangini kabiraji dokaner malik, Kailash-e Feluda-r sahajyo kore',
    'nayan tarangini|kabiraji dokan': 'Ambiyababu-r dokan Joto Kando Kathmandute',
    'kathmandu|joto kando kathmandute': 'Joto Kando Kathmandute (1980) — Nepal-e',
    'haripada|haripada babu': 'Haripadababu — Badshahi Angti te Jatayu-r porichoy',
    'robertson-er ruby': 'Robertson-er Ruby (1992) — shesh Feluda golpo',
    'bakson rahasya|baksho|bakso': 'Feluda-r ek rohosso golpo',
    'gosainpur sargaram|sargaram': 'Gosainpur Sargaram — ekti uponyash',
    'tota rahasya|tota': 'Tota Rahasya — ekti golpo',
    'kailash chowdhury|kailash': 'Kailash Chowdhury — Joto Kando Kathmandute',
    'nepal feluda|kathmandu feluda': 'Joto Kando Kathmandute (1980)',
  };

  for (const [pattern, answer] of Object.entries(riddles)) {
    const regex = new RegExp(pattern);
    if (regex.test(q)) return answer;
  }

  // General keyword match
  for (const [k,v] of Object.entries(KB)) if (q.includes(k.replace(/_/g,' '))) return v;

  // Fallback
  if (q.includes('¦�্রথম')||q.includes('first')) return '📗 *Prothom golpo:* Feludar Goyendagiri (1965)\*Prothom uponyash:* Badshahi Angti (1969)\n*Prothom cinema:* Sonar Kella (1974)';
  if (q.includes('book')||q.includes('বঅ')||q.includes('list')||q.includes('কয়টা')||q.includes('সংখ্যা')) return KB.stories;
  if (q.includes('movie')||q.includes('film')||q.includes('সিনেমা')) return KB.movies;
  
  return '🔍 Ei prosno niye Feluda boi theke uttor khojchi... Ektu opor dikhe abar jiggesh korun! 🕵️‍♂️';
}

module.exports = async (req, res) => {
  // Quick health check
  if (req.method === 'GET') return res.status(200).json({ok:true,bot:'FeludaExpertAI',mode:'competition'});
  if (req.method !== 'POST') return res.status(405).end();
  if ((req.headers['x-api-password']||req.query?.password||'') !== PW) return res.status(401).json({err:'unauthorized'});

  const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const m = b?.message;
  if (!m?.chat?.id || !m?.text) return res.status(200).json({ok:true});

  const chat = m.chat.id, txt = m.text.trim();
  
  // Instant reply — no Zaro API call (under 100ms)
  let r = txt==='/start' ? '🔍 *Prostut!* Feluda Expert AI — protijogitar jonno. Prosno korun! 🕵️‍♂️\n\n⚡ Uttor 1 second-er moddhe!' :
          txt==='/help' ? '📋 Feluda-r golpo, choritro, deduction, cinema — ja ichche prosno korun! Protijogitar jonno prostut.' : ans(txt);

  try {
    // Send reply immediately
    const result = await tg('sendMessage', {chat_id:chat, text:r, parse_mode:'Markdown'});
    return res.status(200).json({ok:true, sent:result.ok});
  } catch(e) {
    // Retry without Markdown if parse fails
    try {
      await tg('sendMessage', {chat_id:chat, text:r.replace(/[*_]/g,'')});
      return res.status(200).json({ok:true, sent:true});
    } catch(e2) {
      return res.status(500).json({err:e2.message});
    }
  }
};
