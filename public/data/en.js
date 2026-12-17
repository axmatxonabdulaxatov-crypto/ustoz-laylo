window.CURRICULUM = window.CURRICULUM || {};
window.CURRICULUM.en = {
  name: `Ingliz tili`, flag: `🇬🇧`, dir: `ltr`, speechLang: `en-US`, level: `A1`,
  lessons: [
    {
      id: `en1`, title: `Alifbo va tovushlar`, level: `A1`,
      intro: `Ingliz alifbosida 26 ta harf bor. Harfning nomi va u beradigan tovush har doim ham bir xil emas — shuning uchun har bir harfni so'z bilan birga eshiting va takrorlang.`,
      items: [
        { t: `A a`, uz: `apple — olma`, say: `A. apple` },
        { t: `B b`, uz: `book — kitob`, say: `B. book` },
        { t: `C c`, uz: `cat — mushuk`, say: `C. cat` },
        { t: `D d`, uz: `dog — it`, say: `D. dog` },
        { t: `E e`, uz: `egg — tuxum`, say: `E. egg` },
        { t: `F f`, uz: `fish — baliq`, say: `F. fish` },
        { t: `G g`, uz: `girl — qiz`, say: `G. girl` },
        { t: `H h`, uz: `house — uy`, say: `H. house` },
        { t: `I i`, uz: `ice — muz`, say: `I. ice` },
        { t: `J j`, uz: `juice — sharbat`, say: `J. juice` },
        { t: `K k`, uz: `key — kalit`, say: `K. key` },
        { t: `L l`, uz: `lamp — chiroq`, say: `L. lamp` },
        { t: `M m`, uz: `milk — sut`, say: `M. milk` },
        { t: `N n`, uz: `nose — burun`, say: `N. nose` },
        { t: `O o`, uz: `orange — apelsin`, say: `O. orange` },
        { t: `P p`, uz: `pen — ruchka`, say: `P. pen` },
        { t: `Q q`, uz: `queen — malika`, say: `Q. queen` },
        { t: `R r`, uz: `red — qizil`, say: `R. red` },
        { t: `S s`, uz: `sun — quyosh`, say: `S. sun` },
        { t: `T t`, uz: `table — stol`, say: `T. table` },
        { t: `U u`, uz: `umbrella — soyabon`, say: `U. umbrella` },
        { t: `V v`, uz: `van — furgon`, say: `V. van` },
        { t: `W w`, uz: `water — suv`, say: `W. water` },
        { t: `X x`, uz: `box — quti (x oxirida)`, say: `X. box` },
        { t: `Y y`, uz: `yes — ha`, say: `Y. yes` },
        { t: `Z z`, uz: `zoo — hayvonot bog'i`, say: `Z. zoo` }
      ],
      exercises: [
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `apple`, answer: `apple` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `fish`, answer: `fish` },
        { type: `translate`, prompt: `«Kitob» inglizcha qanday?`, answer: `book` },
        { type: `translate`, prompt: `«Suv» inglizcha qanday?`, answer: `water` },
        { type: `choice`, prompt: `«milk» so'zi qaysi harf bilan boshlanadi?`, options: [`N`, `M`, `W`], answer: `M`, why: `milk — sut. So'z M harfi bilan boshlanadi.` }
      ],
      test: [
        { q: `«dog» nima degani?`, options: [`mushuk`, `it`, `baliq`], a: 1 },
        { q: `«egg» so'zi qaysi harf bilan boshlanadi?`, options: [`E`, `A`, `I`], a: 0 },
        { q: `«uy» inglizcha qaysi?`, options: [`lamp`, `house`, `key`], a: 1 },
        { q: `Alifboda nechta harf bor?`, options: [`24`, `26`, `28`], a: 1 },
        { q: `«sun» nima degani?`, options: [`quyosh`, `sut`, `stol`], a: 0 }
      ]
    },
    {
      id: `en2`, title: `Salomlashish va «to be»`, level: `A1`,
      intro: `«To be» (bo'lmoq) — ingliz tilidagi eng muhim fe'l. Hozirgi zamonda: I am, you are, he/she/it is, we/they are. Ingliz tilida gap egasiz bo'lmaydi: «Men talabaman» — «I am a student».`,
      items: [
        { t: `Hello!`, uz: `Salom!`, say: `Hello!` },
        { t: `Good morning.`, uz: `Xayrli tong.`, say: `Good morning.` },
        { t: `Good evening.`, uz: `Xayrli kech.`, say: `Good evening.` },
        { t: `Goodbye.`, uz: `Xayr.`, say: `Goodbye.` },
        { t: `Thank you.`, uz: `Rahmat.`, say: `Thank you.` },
        { t: `Please.`, uz: `Iltimos / Marhamat.`, say: `Please.` },
        { t: `My name is Aziza.`, uz: `Mening ismim Aziza.`, say: `My name is Aziza.` },
        { t: `I am a student.`, uz: `Men talabaman.`, say: `I am a student.` },
        { t: `You are my friend.`, uz: `Sen mening do'stimsan.`, say: `You are my friend.` },
        { t: `She is a teacher.`, uz: `U (ayol) o'qituvchi.`, say: `She is a teacher.` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Salom!» ni inglizchaga o'giring`, answer: `Hello` },
        { type: `translate`, prompt: `«Mening ismim Aziza.» ni inglizchaga o'giring`, answer: `My name is Aziza` },
        { type: `build`, prompt: `«Men talabaman.» gapini tuzing`, tiles: [`I`, `am`, `a`, `student`], answer: `I am a student`, join: ` ` },
        { type: `fill`, prompt: `She ____ a teacher.`, answer: `is`, hint: `she bilan qaysi shakl?` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `Good morning`, answer: `Good morning` }
      ],
      test: [
        { q: `«I ___ a student.» bo'sh joyga nima kerak?`, options: [`is`, `am`, `are`], a: 1 },
        { q: `«Thank you» nima degani?`, options: [`Rahmat`, `Xayr`, `Salom`], a: 0 },
        { q: `«She ___ a teacher.»`, options: [`am`, `are`, `is`], a: 2 },
        { q: `«You ___ my friend.»`, options: [`are`, `is`, `am`], a: 0 },
        { q: `«Good evening» qachon aytiladi?`, options: [`ertalab`, `kechqurun`, `xayrlashganda`], a: 1 }
      ]
    },
    {
      id: `en3`, title: `Sonlar (1–10) va a / an`, level: `A1`,
      intro: `Sonlar 1 dan 10 gacha: one, two, three... Sanaladigan birlik otlar oldidan «a» yoki «an» (bitta) qo'yiladi. Undosh tovush bilan boshlansa — a (a book), unli tovush bilan boshlansa — an (an apple).`,
      items: [
        { t: `one`, uz: `bir (1)`, say: `one` },
        { t: `two`, uz: `ikki (2)`, say: `two` },
        { t: `three`, uz: `uch (3)`, say: `three` },
        { t: `four`, uz: `to'rt (4)`, say: `four` },
        { t: `five`, uz: `besh (5)`, say: `five` },
        { t: `six`, uz: `olti (6)`, say: `six` },
        { t: `seven`, uz: `yetti (7)`, say: `seven` },
        { t: `eight`, uz: `sakkiz (8)`, say: `eight` },
        { t: `nine`, uz: `to'qqiz (9)`, say: `nine` },
        { t: `ten`, uz: `o'n (10)`, say: `ten` },
        { t: `a book`, uz: `bitta kitob`, say: `a book` },
        { t: `an apple`, uz: `bitta olma`, say: `an apple` }
      ],
      exercises: [
        { type: `translate`, prompt: `«uch» inglizcha qanday?`, answer: `three` },
        { type: `fill`, prompt: `I have ____ apple.`, answer: `an`, hint: `apple unli tovush bilan boshlanadi` },
        { type: `translate`, prompt: `«Menda beshta kitob bor.» ni inglizchaga o'giring`, answer: `I have five books` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `seven`, answer: `seven` },
        { type: `build`, prompt: `«Men ikkita olmaga egaman» — gapni tuzing`, tiles: [`I`, `have`, `two`, `apples`], answer: `I have two apples`, join: ` ` }
      ],
      test: [
        { q: `«eight» nechchi?`, options: [`6`, `8`, `9`], a: 1 },
        { q: `___ egg`, options: [`a`, `an`, `the`], a: 1 },
        { q: `___ book`, options: [`an`, `a`, `two`], a: 1 },
        { q: `«ten» nima degani?`, options: [`o'n`, `to'qqiz`, `uch`], a: 0 },
        { q: `«to'rt» inglizcha:`, options: [`five`, `four`, `six`], a: 1 }
      ]
    },
    {
      id: `en4`, title: `Oila va egalik olmoshlari`, level: `A1`,
      intro: `Egalik olmoshlari: my (mening), your (sening), his (uning — erkak), her (uning — ayol). Ular otdan oldin keladi: my mother, his father.`,
      items: [
        { t: `mother`, uz: `ona`, say: `mother` },
        { t: `father`, uz: `ota`, say: `father` },
        { t: `brother`, uz: `aka / uka`, say: `brother` },
        { t: `sister`, uz: `opa / singil`, say: `sister` },
        { t: `grandmother`, uz: `buvi`, say: `grandmother` },
        { t: `grandfather`, uz: `bobo`, say: `grandfather` },
        { t: `This is my mother.`, uz: `Bu mening onam.`, say: `This is my mother.` },
        { t: `This is your father.`, uz: `Bu sening otang.`, say: `This is your father.` },
        { t: `His sister is here.`, uz: `Uning (o'g'il bola) opasi shu yerda.`, say: `His sister is here.` },
        { t: `Her brother is a doctor.`, uz: `Uning (qiz) akasi shifokor.`, say: `Her brother is a doctor.` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Bu mening otam.» ni inglizchaga o'giring`, answer: `This is my father` },
        { type: `build`, prompt: `«Bu uning (qiz) akasi.» gapini tuzing`, tiles: [`This`, `is`, `her`, `brother`], answer: `This is her brother`, join: ` ` },
        { type: `fill`, prompt: `This is ____ mother. (mening)`, answer: `my` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `my grandmother`, answer: `my grandmother` }
      ],
      test: [
        { q: `«grandfather» nima degani?`, options: [`buvi`, `bobo`, `ota`], a: 1 },
        { q: `«sening» inglizcha:`, options: [`my`, `your`, `her`], a: 1 },
        { q: `Tom — o'g'il bola. «___ sister» (uning opasi):`, options: [`her`, `his`, `my`], a: 1 },
        { q: `«sister» nima degani?`, options: [`opa / singil`, `ona`, `aka`], a: 0 }
      ]
    },
    {
      id: `en5`, title: `Present Simple (oddiy hozirgi zamon)`, level: `A1`,
      intro: `Present Simple — odat va doimiy ishlar uchun: «I work every day». He/she/it bilan fe'lga -s qo'shiladi: he works. Savol: Do you ...? / Does she ...? Inkor: I don't ... / She doesn't ...`,
      items: [
        { t: `I work every day.`, uz: `Men har kuni ishlayman.`, say: `I work every day.` },
        { t: `He works in a bank.`, uz: `U (erkak) bankda ishlaydi.`, say: `He works in a bank.` },
        { t: `She likes tea.`, uz: `U (ayol) choyni yoqtiradi.`, say: `She likes tea.` },
        { t: `Do you like coffee?`, uz: `Siz qahvani yoqtirasizmi?`, say: `Do you like coffee?` },
        { t: `Does she work here?`, uz: `U (ayol) shu yerda ishlaydimi?`, say: `Does she work here?` },
        { t: `I don't like coffee.`, uz: `Men qahvani yoqtirmayman.`, say: `I don't like coffee.` },
        { t: `He doesn't speak English.`, uz: `U inglizcha gapirmaydi.`, say: `He doesn't speak English.` }
      ],
      exercises: [
        { type: `translate`, prompt: `«U (ayol) ishlaydi.» ni inglizchaga o'giring`, answer: `She works` },
        { type: `fill`, prompt: `He ____ tea. (like)`, answer: `likes`, hint: `he bilan fe'lga -s qo'shiladi` },
        { type: `build`, prompt: `«Siz choyni yoqtirasizmi?» — savol tuzing`, tiles: [`Do`, `you`, `like`, `tea`], answer: `Do you like tea`, join: ` ` },
        { type: `translate`, prompt: `«Men qahvani yoqtirmayman.» ni inglizchaga o'giring`, answer: `I don't like coffee` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `Does she work`, answer: `Does she work` }
      ],
      test: [
        { q: `«He ___ in a bank.»`, options: [`work`, `works`, `working`], a: 1 },
        { q: `«___ you like coffee?»`, options: [`Does`, `Do`, `Is`], a: 1 },
        { q: `«She ___ like tea.» (inkor)`, options: [`don't`, `doesn't`, `isn't`], a: 1 },
        { q: `«I don't like coffee.» tarjimasi:`, options: [`Men qahvani yoqtiraman`, `Men qahvani yoqtirmayman`, `U qahvani yoqtirmaydi`], a: 1 },
        { q: `«Does she work here?» qanday gap?`, options: [`darak`, `inkor`, `savol`], a: 2 }
      ]
    }
  ]
};
