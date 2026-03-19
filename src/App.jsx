import { useState, useEffect } from "react";

const STATEMENTS = {
  en: [
    {
      statement: "Women should date rich men.",
      yesRebuttal: "Women are self-sufficient and fully capable of building their own wealth. Expecting a provider reinforces dependency.",
      noRebuttal: "Women deserve happiness and financial security. They should never settle for less than they're worth.",
    },
    {
      statement: "Men should protect women.",
      yesRebuttal: "Women are not damsels in distress. The 'male protector' fantasy infantilizes women and denies their agency.",
      noRebuttal: "Women face disproportionate violence from men. Refusing to protect them is complicity in that violence.",
    },
    {
      statement: "Women should be allowed in military combat roles.",
      yesRebuttal: "Sending women to die in wars started by powerful men is not liberation. It's equal-opportunity exploitation.",
      noRebuttal: "Denying women combat roles reinforces the myth that they are physically and mentally less capable than men.",
    },
    {
      statement: "Women should split the bill on dates.",
      yesRebuttal: "The gender wage gap means women earn less for equal work. Men paying helps offset structural inequality.",
      noRebuttal: "Expecting men to pay reduces women to dependents who need financial caretaking, not equal partners.",
    },
    {
      statement: "Motherhood is the most important job in the world.",
      yesRebuttal: "Glorifying motherhood pressures women into reproductive roles and devalues their ambitions beyond the home.",
      noRebuttal: "Dismissing motherhood devalues the unpaid labor women have been performing for centuries without recognition.",
    },
    {
      statement: "Sex work is empowering.",
      yesRebuttal: "The sex industry overwhelmingly exploits vulnerable women for male consumption. Calling it empowerment sanitizes abuse.",
      noRebuttal: "Denying women sovereignty over their own bodies and economic choices is the oldest form of patriarchal control.",
    },
    {
      statement: "Women should dress modestly.",
      yesRebuttal: "Policing what women wear is textbook patriarchal control over female bodies and self-expression.",
      noRebuttal: "Expecting women to dress for the male gaze reduces them to objects of desire. Modesty can be a form of resistance.",
    },
    {
      statement: "Companies should have gender quotas for leadership.",
      yesRebuttal: "Tokenizing women in corporate structures designed by men doesn't dismantle power — it just decorates it.",
      noRebuttal: "Without active intervention, the glass ceiling will never break. Meritocracy is a myth in a biased system.",
    },
    {
      statement: "Women are naturally more empathetic than men.",
      yesRebuttal: "Gender essentialism traps women in caregiving roles and limits what society allows them to become.",
      noRebuttal: "Denying women's emotional depth devalues the very traits that patriarchy has exploited and undercompensated for centuries.",
    },
    {
      statement: "Women should take their husband's last name.",
      yesRebuttal: "Erasing a woman's name in marriage is a relic of women being legally treated as male property.",
      noRebuttal: "Judging women for choosing to take a name is the opposite of empowerment. Let women decide for themselves.",
    },
    {
      statement: "Beauty pageants celebrate women.",
      yesRebuttal: "They reduce women to ranked objects scored by appearance for audience consumption. That's not celebration, it's spectacle.",
      noRebuttal: "Dismissing pageant contestants denies their agency and the confidence they gain from competition on their own terms.",
    },
    {
      statement: "Women should lean into their femininity.",
      yesRebuttal: "Pressuring women to perform femininity reinforces patriarchal beauty standards designed for male approval.",
      noRebuttal: "Telling women to suppress femininity to be taken seriously forces them into a male-coded mold. That's not equality.",
    },
  ],
  id: [
    {
      statement: "Perempuan sebaiknya pacaran sama cowok kaya.",
      yesRebuttal: "Perempuan itu mandiri dan mampu membangun kekayaannya sendiri. Mengharapkan laki-laki sebagai penyokong justru memperkuat ketergantungan.",
      noRebuttal: "Perempuan berhak bahagia dan memiliki keamanan finansial. Mereka tidak seharusnya menerima yang kurang dari yang layak mereka dapatkan.",
    },
    {
      statement: "Laki-laki harus melindungi perempuan.",
      yesRebuttal: "Perempuan bukan putri yang butuh diselamatkan. Fantasi 'pelindung laki-laki' meremehkan perempuan dan menghapus agensi mereka.",
      noRebuttal: "Perempuan menghadapi kekerasan yang tidak proporsional dari laki-laki. Menolak melindungi mereka adalah bentuk keterlibatan dalam kekerasan itu.",
    },
    {
      statement: "Perempuan boleh ikut peran tempur di militer.",
      yesRebuttal: "Mengirim perempuan mati di perang yang dimulai oleh laki-laki berkuasa bukan pembebasan. Itu eksploitasi dengan kesempatan yang sama.",
      noRebuttal: "Melarang perempuan dari peran tempur memperkuat mitos bahwa mereka secara fisik dan mental lebih lemah dari laki-laki.",
    },
    {
      statement: "Perempuan harus patungan bayar saat kencan.",
      yesRebuttal: "Kesenjangan upah gender berarti perempuan dibayar lebih rendah untuk pekerjaan yang sama. Laki-laki yang membayar membantu mengimbangi ketimpangan struktural.",
      noRebuttal: "Mengharapkan laki-laki membayar menjadikan perempuan sebagai pihak yang bergantung, bukan mitra yang setara.",
    },
    {
      statement: "Menjadi ibu adalah pekerjaan terpenting di dunia.",
      yesRebuttal: "Mengagung-agungkan peran ibu menekan perempuan ke peran reproduktif dan meremehkan ambisi mereka di luar rumah.",
      noRebuttal: "Meremehkan peran ibu berarti meremehkan kerja tak dibayar yang telah dilakukan perempuan selama berabad-abad tanpa pengakuan.",
    },
    {
      statement: "Pekerja seks itu berdaya.",
      yesRebuttal: "Industri seks secara masif mengeksploitasi perempuan rentan untuk konsumsi laki-laki. Menyebutnya pemberdayaan itu menyamarkan kekerasan.",
      noRebuttal: "Menolak kedaulatan perempuan atas tubuh dan pilihan ekonomi mereka sendiri adalah bentuk tertua dari kontrol patriarki.",
    },
    {
      statement: "Perempuan sebaiknya berpakaian sopan.",
      yesRebuttal: "Mengatur cara berpakaian perempuan adalah bentuk klasik kontrol patriarki atas tubuh dan ekspresi diri perempuan.",
      noRebuttal: "Mengharapkan perempuan berpakaian untuk tatapan laki-laki menjadikan mereka objek hasrat. Kesopanan bisa menjadi bentuk perlawanan.",
    },
    {
      statement: "Perusahaan harus punya kuota gender untuk posisi pimpinan.",
      yesRebuttal: "Menjadikan perempuan token di struktur korporat yang dirancang laki-laki tidak membongkar kekuasaan — hanya menghiasinya.",
      noRebuttal: "Tanpa intervensi aktif, langit-langit kaca tidak akan pernah pecah. Meritokrasi adalah mitos di sistem yang bias.",
    },
    {
      statement: "Perempuan secara alami lebih berempati dari laki-laki.",
      yesRebuttal: "Esensialisme gender menjebak perempuan dalam peran pengasuh dan membatasi apa yang masyarakat izinkan mereka jadi.",
      noRebuttal: "Menyangkal kedalaman emosional perempuan meremehkan sifat yang justru telah dieksploitasi dan dibayar murah oleh patriarki selama berabad-abad.",
    },
    {
      statement: "Perempuan harus mengambil nama belakang suaminya.",
      yesRebuttal: "Menghapus nama perempuan dalam pernikahan adalah sisa dari zaman perempuan secara hukum dianggap milik laki-laki.",
      noRebuttal: "Menghakimi perempuan karena memilih mengambil nama suami justru bertentangan dengan pemberdayaan. Biarkan perempuan memutuskan sendiri.",
    },
    {
      statement: "Kontes kecantikan merayakan perempuan.",
      yesRebuttal: "Kontes kecantikan mereduksi perempuan jadi objek yang dinilai berdasarkan penampilan untuk konsumsi penonton. Itu bukan perayaan, itu tontonan.",
      noRebuttal: "Meremehkan kontestan pageant menolak agensi mereka dan rasa percaya diri yang mereka dapatkan dari kompetisi atas pilihan mereka sendiri.",
    },
    {
      statement: "Perempuan harus merangkul sisi femininnya.",
      yesRebuttal: "Menekan perempuan untuk tampil feminin memperkuat standar kecantikan patriarki yang dirancang untuk persetujuan laki-laki.",
      noRebuttal: "Menyuruh perempuan menekan feminitas agar dianggap serius memaksa mereka masuk ke cetakan maskulin. Itu bukan kesetaraan.",
    },
  ],
};

const UI = {
  en: {
    tagAbove: "A GENDER LITERACY TEST",
    titleLine1: "How Feminist",
    titleLine2: "Are You?",
    subtitle1: "10 statements. Two choices each.",
    subtitle2: "Find out where you ",
    subtitleBold: "really",
    subtitleEnd: " stand.",
    begin: "Begin",
    introFootnote: "Based on real feminist discourse",
    scoreLabel: "SCORE",
    questionLabel: "QUESTION",
    isThisFeminist: "IS THIS FEMINIST?",
    yesBtn: "Yes, it's feminist",
    noBtn: "No, it's not",
    wrong: "WRONG",
    nextQuestion: "Next Question \u2192",
    seeResults: "See Results",
    yourScore: "Your Score: 0%",
    reveal: "It was never possible to score above 0%.",
    bodyExplain: "Every statement had two perfectly valid feminist interpretations \u2014 one for each answer. The quiz isn't broken. It's making a point:",
    blockquote: "When any position and its opposite can both be claimed by the same framework, the framework has stopped doing analytical work and started functioning as identity.",
    disclaimerBig: "This doesn't mean feminism is wrong.",
    disclaimerSub: "It means popular discourse has drifted from coherent principles into an unfalsifiable language game \u2014 where the \u201Ccorrect\u201D answer is whichever one the person grading you already believes.",
    exampleLabel: "HERE'S HOW IT WORKS",
    exampleStatement: "\u201CMen should protect women.\u201D",
    ifYes: "If you said YES",
    ifNo: "If you said NO",
    exampleYes: "Women are not damsels in distress. The \u201Cmale protector\u201D fantasy infantilizes women and denies their agency.",
    exampleNo: "Women face disproportionate violence from men. Refusing to protect them is complicity in that violence.",
    exampleFootnote: "Both rebuttals are real feminist arguments. Every question works this way.",
    playAgain: "Try Again \u2014 Maybe You\u2019ve Learned Something",
    endFootnote: "A satire on unfalsifiable frameworks. Not an attack on feminism \u2014 an attack on unfalsifiability.",
  },
  id: {
    tagAbove: "TES LITERASI GENDER",
    titleLine1: "Sefeminis Apa",
    titleLine2: "Kamu?",
    subtitle1: "10 pernyataan. Dua pilihan masing-masing.",
    subtitle2: "Cari tahu di mana kamu ",
    subtitleBold: "sebenarnya",
    subtitleEnd: " berdiri.",
    begin: "Mulai",
    introFootnote: "Berdasarkan diskursus feminis yang nyata",
    scoreLabel: "SKOR",
    questionLabel: "SOAL",
    isThisFeminist: "APAKAH INI FEMINIS?",
    yesBtn: "Ya, ini feminis",
    noBtn: "Bukan, ini tidak feminis",
    wrong: "SALAH",
    nextQuestion: "Soal Berikutnya \u2192",
    seeResults: "Lihat Hasil",
    yourScore: "Skor Kamu: 0%",
    reveal: "Tidak pernah mungkin mendapat skor di atas 0%.",
    bodyExplain: "Setiap pernyataan punya dua interpretasi feminis yang sama-sama valid \u2014 satu untuk tiap jawaban. Kuisnya tidak rusak. Ini sedang membuat sebuah poin:",
    blockquote: "Ketika suatu posisi dan kebalikannya bisa sama-sama diklaim oleh kerangka yang sama, kerangka itu sudah berhenti melakukan kerja analitis dan mulai berfungsi sebagai identitas.",
    disclaimerBig: "Ini bukan berarti feminisme itu salah.",
    disclaimerSub: "Ini berarti diskursus populer telah bergeser dari prinsip yang koheren menjadi permainan bahasa yang tak bisa disalahkan \u2014 di mana jawaban \u201Cbenar\u201D adalah jawaban yang sudah dipercayai oleh orang yang menilai kamu.",
    exampleLabel: "BEGINI CARA KERJANYA",
    exampleStatement: "\u201CLaki-laki harus melindungi perempuan.\u201D",
    ifYes: "Kalau kamu jawab YA",
    ifNo: "Kalau kamu jawab TIDAK",
    exampleYes: "Perempuan bukan putri yang butuh diselamatkan. Fantasi \u201Cpelindung laki-laki\u201D meremehkan perempuan dan menghapus agensi mereka.",
    exampleNo: "Perempuan menghadapi kekerasan yang tidak proporsional dari laki-laki. Menolak melindungi mereka adalah bentuk keterlibatan dalam kekerasan itu.",
    exampleFootnote: "Kedua bantahan adalah argumen feminis yang nyata. Setiap pertanyaan bekerja seperti ini.",
    playAgain: "Coba Lagi \u2014 Mungkin Kamu Sudah Belajar Sesuatu",
    endFootnote: "Sebuah satir tentang kerangka yang tak bisa disalahkan. Bukan serangan terhadap feminisme \u2014 tapi serangan terhadap unfalsifiabilitas.",
  },
};

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TOTAL_QUESTIONS = 10;

export default function App() {
  const [lang, setLang] = useState("en");
  const [phase, setPhase] = useState("intro");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [shakeWrong, setShakeWrong] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  const t = UI[lang];

  useEffect(() => { setFadeIn(true); }, []);

  const startGame = () => {
    const shuffled = shuffleArray(STATEMENTS[lang]).slice(0, TOTAL_QUESTIONS);
    setQuestions(shuffled);
    setCurrent(0);
    setAnswer(null);
    setPhase("playing");
  };

  const handleAnswer = (ans) => {
    if (answer) return;
    setAnswer(ans);
    setShakeWrong(true);
    setTimeout(() => setShakeWrong(false), 600);
  };

  const nextQuestion = () => {
    if (current + 1 >= TOTAL_QUESTIONS) {
      setPhase("result");
    } else {
      setCurrent((c) => c + 1);
      setAnswer(null);
    }
  };

  const toggleLang = () => {
    const next = lang === "en" ? "id" : "en";
    setLang(next);
    setPhase("intro");
    setQuestions([]);
    setCurrent(0);
    setAnswer(null);
  };

  const q = questions[current];

  return (
    <div style={S.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shakeX { 0%,100%{transform:translateX(0)} 15%{transform:translateX(-8px)} 30%{transform:translateX(8px)} 45%{transform:translateX(-6px)} 60%{transform:translateX(6px)} 75%{transform:translateX(-3px)} 90%{transform:translateX(3px)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes stampIn { 0%{transform:scale(3) rotate(-15deg);opacity:0} 60%{transform:scale(.95) rotate(2deg);opacity:1} 100%{transform:scale(1) rotate(-3deg);opacity:1} }
      `}</style>

      {/* LANGUAGE TOGGLE */}
      <button style={S.langToggle} onClick={toggleLang}
        onMouseEnter={e => e.target.style.borderColor = "#e8e4de"}
        onMouseLeave={e => e.target.style.borderColor = "#4a4540"}
      >
        {lang === "en" ? "ID \uD83C\uDDEE\uD83C\uDDE9" : "EN \uD83C\uDDEC\uD83C\uDDE7"}
      </button>

      {/* ──── INTRO ──── */}
      {phase === "intro" && (
        <div style={{ ...S.introWrap, opacity: fadeIn ? 1 : 0, transition: "opacity .8s ease" }}>
          <div style={S.introInner}>
            <div style={S.tag}>{t.tagAbove}</div>
            <h1 style={S.title}>{t.titleLine1}<br/>{t.titleLine2}</h1>
            <div style={S.divider} />
            <p style={S.subtitle}>
              {t.subtitle1}<br/>
              {t.subtitle2}<span style={S.subtitleBold}>{t.subtitleBold}</span>{t.subtitleEnd}
            </p>
            <button style={S.startBtn} onClick={startGame}
              onMouseEnter={e => { e.target.style.background="#e8e4de"; e.target.style.color="#1a1a1a"; }}
              onMouseLeave={e => { e.target.style.background="transparent"; e.target.style.color="#e8e4de"; }}
            >{t.begin}</button>
            <p style={S.footnote}>{t.introFootnote}</p>
          </div>
        </div>
      )}

      {/* ──── PLAYING ──── */}
      {phase === "playing" && q && (
        <div style={S.gameWrap}>
          <div style={S.topBar}>
            <span style={S.topLabel}>{t.scoreLabel}</span>
            <span style={S.topValue}>0/{TOTAL_QUESTIONS}</span>
            <span style={S.topDiv}>|</span>
            <span style={S.topLabel}>{t.questionLabel}</span>
            <span style={S.topValue}>{current + 1}/{TOTAL_QUESTIONS}</span>
          </div>
          <div style={S.progressTrack}>
            <div style={{ ...S.progressFill, width: `${((current + (answer ? 1 : 0)) / TOTAL_QUESTIONS) * 100}%` }} />
          </div>
          <div style={{
            ...S.qCard,
            animation: !answer ? "slideUp .5s ease forwards" : undefined,
            ...(shakeWrong ? { animation: "shakeX .5s ease" } : {}),
          }}>
            <div style={S.qLabel}>{t.isThisFeminist}</div>
            <p style={S.qText}>"{q.statement}"</p>
            {!answer && (
              <div style={S.btnRow}>
                <button style={S.yesBtn} onClick={() => handleAnswer("yes")}
                  onMouseEnter={e => e.target.style.opacity="0.85"}
                  onMouseLeave={e => e.target.style.opacity="1"}
                >{t.yesBtn}</button>
                <button style={S.noBtn} onClick={() => handleAnswer("no")}
                  onMouseEnter={e => e.target.style.opacity="0.85"}
                  onMouseLeave={e => e.target.style.opacity="1"}
                >{t.noBtn}</button>
              </div>
            )}
            {answer && (
              <div style={{ ...S.rebuttalZone, animation: "slideUp .5s ease forwards" }}>
                <div style={S.wrongStamp}>{t.wrong}</div>
                <p style={S.rebuttalText}>{answer === "yes" ? q.yesRebuttal : q.noRebuttal}</p>
                <button style={S.nextBtn} onClick={nextQuestion}
                  onMouseEnter={e => e.target.style.background="#e8e4de"}
                  onMouseLeave={e => e.target.style.background="transparent"}
                >{current + 1 >= TOTAL_QUESTIONS ? t.seeResults : t.nextQuestion}</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ──── RESULTS ──── */}
      {phase === "result" && (
        <div style={{ ...S.resultWrap, animation: "fadeIn .8s ease forwards" }}>
          <div style={S.resultInner}>
            <div style={S.scoreBig}>
              <span style={S.scoreNum}>0</span>
              <span style={S.scoreOf}>/{TOTAL_QUESTIONS}</span>
            </div>
            <h2 style={S.resultTitle}>{t.yourScore}</h2>
            <p style={S.reveal}>{t.reveal}</p>
            <div style={S.resultDiv} />
            <p style={S.body}>{t.bodyExplain}</p>
            <blockquote style={S.quote}>{t.blockquote}</blockquote>

            <div style={S.disclaimerBox}>
              <p style={S.disclaimerBig}>{t.disclaimerBig}</p>
              <p style={S.disclaimerSub}>{t.disclaimerSub}</p>
            </div>

            <div style={S.exBox}>
              <div style={S.exLabel}>{t.exampleLabel}</div>
              <p style={S.exStatement}>{t.exampleStatement}</p>
              <div style={S.exRow}>
                <div style={S.exCard}>
                  <div style={{ ...S.exCardHead, background:"#5a8a5e33", color:"#8abf8e" }}>{t.ifYes}</div>
                  <p style={S.exCardText}>{t.exampleYes}</p>
                </div>
                <div style={S.exCard}>
                  <div style={{ ...S.exCardHead, background:"#c4453633", color:"#d4756a" }}>{t.ifNo}</div>
                  <p style={S.exCardText}>{t.exampleNo}</p>
                </div>
              </div>
              <p style={S.exFootnote}>{t.exampleFootnote}</p>
            </div>

            <div style={{ display:"flex", justifyContent:"center", marginTop:"40px" }}>
              <button style={S.restartBtn} onClick={startGame}
                onMouseEnter={e => { e.target.style.background="#e8e4de"; e.target.style.color="#1a1a1a"; }}
                onMouseLeave={e => { e.target.style.background="transparent"; e.target.style.color="#e8e4de"; }}
              >{t.playAgain}</button>
            </div>
            <p style={S.footnote}>{t.endFootnote}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const S = {
  root: { minHeight:"100vh", background:"#1a1a1a", color:"#e8e4de", fontFamily:"'DM Sans',sans-serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", position:"relative" },
  langToggle: { position:"fixed", top:"20px", right:"20px", fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:700, letterSpacing:"1px", color:"#e8e4de", background:"#1a1a1a", border:"1px solid #4a4540", padding:"8px 16px", cursor:"pointer", transition:"border-color .3s ease", zIndex:100 },

  // INTRO
  introWrap: { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 24px", textAlign:"center" },
  introInner: { maxWidth:"560px" },
  tag: { fontSize:"11px", letterSpacing:"4px", fontWeight:700, color:"#8a8580", marginBottom:"24px" },
  title: { fontFamily:"'Playfair Display',serif", fontSize:"clamp(42px,8vw,72px)", fontWeight:900, lineHeight:1.05, color:"#e8e4de", marginBottom:"24px" },
  divider: { width:"60px", height:"2px", background:"#c4453688", margin:"0 auto 28px" },
  subtitle: { fontSize:"17px", lineHeight:1.7, color:"#a09a94", marginBottom:"40px" },
  subtitleBold: { color:"#e8e4de", fontWeight:700, fontStyle:"italic" },
  startBtn: { fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:700, letterSpacing:"3px", textTransform:"uppercase", color:"#e8e4de", background:"transparent", border:"1.5px solid #e8e4de", padding:"16px 48px", cursor:"pointer", transition:"all .3s ease" },
  footnote: { marginTop:"48px", fontSize:"12px", color:"#5a5550", fontStyle:"italic", letterSpacing:"0.5px" },

  // GAME
  gameWrap: { minHeight:"100vh", width:"100%", maxWidth:"640px", padding:"24px", display:"flex", flexDirection:"column", alignItems:"center", margin:"0 auto" },
  topBar: { display:"flex", alignItems:"center", gap:"10px", marginTop:"32px", marginBottom:"16px" },
  topLabel: { fontSize:"10px", letterSpacing:"2px", color:"#6a6560", fontWeight:700 },
  topValue: { fontSize:"14px", fontWeight:700, color:"#e8e4de", fontFamily:"'Playfair Display',serif" },
  topDiv: { color:"#3a3530", fontSize:"14px", margin:"0 4px" },
  progressTrack: { width:"100%", height:"3px", background:"#2a2520", borderRadius:"2px", marginBottom:"48px", overflow:"hidden" },
  progressFill: { height:"100%", background:"linear-gradient(90deg,#c44536,#d4756a)", transition:"width .5s ease", borderRadius:"2px" },
  qCard: { width:"100%", flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" },
  qLabel: { fontSize:"10px", letterSpacing:"4px", fontWeight:700, color:"#6a6560", marginBottom:"28px" },
  qText: { fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,5vw,36px)", fontWeight:700, fontStyle:"italic", lineHeight:1.35, textAlign:"center", color:"#e8e4de", marginBottom:"48px", maxWidth:"520px" },
  btnRow: { display:"flex", gap:"16px", flexWrap:"wrap", justifyContent:"center" },
  yesBtn: { fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:700, padding:"14px 36px", border:"1.5px solid #5a8a5e", background:"#5a8a5e22", color:"#8abf8e", cursor:"pointer", letterSpacing:"1px", transition:"opacity .2s" },
  noBtn: { fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:700, padding:"14px 36px", border:"1.5px solid #c44536", background:"#c4453622", color:"#d4756a", cursor:"pointer", letterSpacing:"1px", transition:"opacity .2s" },
  rebuttalZone: { textAlign:"center", maxWidth:"480px" },
  wrongStamp: { display:"inline-block", fontFamily:"'Playfair Display',serif", fontSize:"28px", fontWeight:900, color:"#c44536", border:"3px solid #c44536", padding:"6px 24px", transform:"rotate(-3deg)", marginBottom:"24px", animation:"stampIn .4s ease forwards", letterSpacing:"4px" },
  rebuttalText: { fontSize:"16px", lineHeight:1.75, color:"#a09a94", marginBottom:"36px", fontStyle:"italic" },
  nextBtn: { fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", color:"#e8e4de", background:"transparent", border:"1px solid #4a4540", padding:"12px 32px", cursor:"pointer", transition:"background .3s ease" },

  // RESULTS
  resultWrap: { minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", textAlign:"center" },
  resultInner: { maxWidth:"520px" },
  scoreBig: { marginBottom:"16px" },
  scoreNum: { fontFamily:"'Playfair Display',serif", fontSize:"96px", fontWeight:900, color:"#c44536" },
  scoreOf: { fontFamily:"'Playfair Display',serif", fontSize:"36px", fontWeight:400, color:"#5a5550" },
  resultTitle: { fontFamily:"'Playfair Display',serif", fontSize:"28px", fontWeight:700, color:"#e8e4de", marginBottom:"8px" },
  reveal: { fontFamily:"'Playfair Display',serif", fontSize:"clamp(18px,4vw,24px)", fontWeight:700, fontStyle:"italic", color:"#c44536", marginBottom:"32px", letterSpacing:"0.5px" },
  resultDiv: { width:"40px", height:"1.5px", background:"#3a3530", margin:"0 auto 32px" },
  body: { fontSize:"15px", lineHeight:1.8, color:"#a09a94", marginBottom:"20px" },
  quote: { fontFamily:"'Playfair Display',serif", fontSize:"18px", fontStyle:"italic", lineHeight:1.6, color:"#e8e4de", borderLeft:"2px solid #c44536", paddingLeft:"20px", margin:"28px 0", textAlign:"left" },
  disclaimerBox: { margin:"32px 0 8px", padding:"24px", border:"1.5px solid #e8e4de", textAlign:"center" },
  disclaimerBig: { fontFamily:"'Playfair Display',serif", fontSize:"clamp(20px,4.5vw,28px)", fontWeight:900, color:"#e8e4de", marginBottom:"14px", lineHeight:1.3 },
  disclaimerSub: { fontSize:"14px", lineHeight:1.75, color:"#a09a94" },
  exBox: { marginTop:"36px", padding:"28px 24px", background:"#222", border:"1px solid #333", textAlign:"center" },
  exLabel: { fontSize:"10px", letterSpacing:"3px", fontWeight:700, color:"#6a6560", marginBottom:"16px" },
  exStatement: { fontFamily:"'Playfair Display',serif", fontSize:"20px", fontWeight:700, fontStyle:"italic", color:"#e8e4de", marginBottom:"20px" },
  exRow: { display:"flex", gap:"12px", flexWrap:"wrap", justifyContent:"center" },
  exCard: { flex:"1 1 200px", maxWidth:"280px", background:"#1a1a1a", border:"1px solid #333", overflow:"hidden" },
  exCardHead: { fontSize:"11px", fontWeight:700, letterSpacing:"1.5px", padding:"10px 16px", textAlign:"center" },
  exCardText: { fontSize:"13px", lineHeight:1.65, color:"#a09a94", padding:"14px 16px", fontStyle:"italic", textAlign:"left" },
  exFootnote: { marginTop:"18px", fontSize:"12px", color:"#5a5550", fontStyle:"italic" },
  restartBtn: { fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:700, letterSpacing:"3px", textTransform:"uppercase", color:"#e8e4de", background:"transparent", border:"1.5px solid #e8e4de", padding:"14px 40px", cursor:"pointer", transition:"all .3s ease" },
};
