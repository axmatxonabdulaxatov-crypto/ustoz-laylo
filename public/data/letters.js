// "1 harf = 1 dars": alifbo darslari har bir harf uchun alohida dars sifatida yaratiladi.
(function () {
  const C = window.CURRICULUM;
  // [harf, nom, tovush, maslahat, ulanmaydimi, [[so'z, tekis(arab), talaffuz, tarjima]...]]
  const AR = [
    ['ا','Alif','cho\'ziq «aa»','Tik chiziq. So\'z boshida hamza (أ) bilan keladi va qisqa «a» eshitiladi.',1,[['أَسَد','اسد','asad','sher'],['أَنْف','انف','anf','burun'],['أُمّ','ام','umm','ona']]],
    ['ب','Ba','«b»','Tagida bitta nuqta bor.',0,[['بَاب','باب','bab','eshik'],['بَيْت','بيت','bayt','uy'],['بَقَرَة','بقرة','baqara','sigir']]],
    ['ت','Ta','«t»','Tepasida ikkita nuqta bor.',0,[['تَمْر','تمر','tamr','xurmo'],['تُفَّاح','تفاح','tuffah','olma'],['تِلْمِيذ','تلميذ','tilmiz','o\'quvchi']]],
    ['ث','Sa','ingliz «think» dagi «th» (tishlar orasida)','Tepasida uchta nuqta bor. Til uchini tishlar orasiga qo\'yib puflang.',0,[['ثَوْب','ثوب','sawb','kiyim'],['ثَلْج','ثلج','salj','qor'],['ثَعْلَب','ثعلب','sa\'lab','tulki']]],
    ['ج','Jim','«j»','Tagida bitta nuqta, belining ichida.',0,[['جَمَل','جمل','jamal','tuya'],['جَبَل','جبل','jabal','tog\''],['جَزَر','جزر','jazar','sabzi']]],
    ['ح','Ha','bo\'g\'izdan chiqadigan qattiq «h»','Nuqtasiz. Oynani bug\'lantirgandek, halqumni toraytirib «h» deng.',0,[['حَلِيب','حليب','halib','sut'],['حِصَان','حصان','hisan','ot'],['حَدِيقَة','حديقة','hadiqa','bog\'']]],
    ['خ','Xa','«x» (o\'zbekcha «xat» dagi)','ح ning tepasiga nuqta qo\'yilgan.',0,[['خُبْز','خبز','xubz','non'],['خَرُوف','خروف','xaruf','qo\'y'],['خَيْمَة','خيمة','xayma','chodir']]],
    ['د','Dal','«d»','Keyingi harfga ulanmaydi.',1,[['دَار','دار','dar','uy'],['دَجَاج','دجاج','dajaj','tovuq'],['دُب','دب','dubb','ayiq']]],
    ['ذ','Zal','ingliz «this» dagi «th»','د ning tepasiga nuqta. Keyingi harfga ulanmaydi.',1,[['ذَهَب','ذهب','zahab','oltin'],['ذُرَة','ذرة','zura','makkajo\'xori'],['ذِئْب','ذئب','zi\'b','bo\'ri']]],
    ['ر','Ra','«r» (til uchi titraydi)','Keyingi harfga ulanmaydi.',1,[['رَجُل','رجل','rajul','erkak'],['رَأْس','رأس','ra\'s','bosh'],['رُمَّان','رمان','rummon','anor']]],
    ['ز','Zay','«z»','ر ning tepasiga nuqta. Ulanmaydi.',1,[['زَهْرَة','زهرة','zahra','gul'],['زَيْت','زيت','zayt','moy'],['زَرَافَة','زرافة','zarafa','jirafa']]],
    ['س','Sin','«s»','Uchta tish (tishchalar) bor.',0,[['سَمَك','سمك','samak','baliq'],['سَاعَة','ساعة','sa\'a','soat'],['سَيَّارَة','سيارة','sayyara','mashina']]],
    ['ش','Shin','«sh»','س ning tepasiga uchta nuqta.',0,[['شَمْس','شمس','shams','quyosh'],['شَجَرَة','شجرة','shajara','daraxt'],['شَاي','شاي','shay','choy']]],
    ['ص','Sod','qalin «s»','Tilning orqasini ko\'tarib, «qalin» aytiladi.',0,[['صَبَاح','صباح','sabah','ertalab'],['صَقْر','صقر','saqr','lochin'],['صَابُون','صابون','sabun','sovun']]],
    ['ض','Dod','qalin «d»','ص ning tepasiga nuqta. Tilning yon tomoni tanglayga tegadi.',0,[['ضَوْء','ضوء','daw\'','yorug\'lik'],['ضِفْدَع','ضفدع','difda\'','baqa'],['ضَيْف','ضيف','dayf','mehmon']]],
    ['ط','To','qalin «t»','Tilning orqasini ko\'taring.',0,[['طَاوِلَة','طاولة','tavila','stol'],['طَائِر','طائر','ta\'ir','qush'],['طَبِيب','طبيب','tabib','shifokor']]],
    ['ظ','Zo','qalin «z»','ط ning tepasiga nuqta.',0,[['ظَرْف','ظرف','zarf','konvert'],['ظِل','ظل','zill','soya'],['ظَهْر','ظهر','zahr','orqa']]],
    ['ع','Ayn','halqumni toraytirib chiqariladigan maxsus tovush','O\'zbek tilida yo\'q. «Aa» deb, bo\'g\'izni siqib ayting. Bu eng qiyin harflardan.',0,[['عَيْن','عين','ayn','ko\'z'],['عَسَل','عسل','asal','asal'],['عِنَب','عنب','inab','uzum']]],
    ['غ','G\'ayn','«g\'» (o\'zbekcha «g\'isht» dagi)','ع ning tepasiga nuqta.',0,[['غَيْم','غيم','g\'aym','bulut'],['غُرْفَة','غرفة','g\'urfa','xona'],['غَزَال','غزال','g\'azal','kiyik']]],
    ['ف','Fa','«f»','Tepasida bitta nuqta.',0,[['فِيل','فيل','fil','fil'],['فَرَاشَة','فراشة','farasha','kapalak'],['فَم','فم','fam','og\'iz']]],
    ['ق','Qof','tomoqdan chiqadigan chuqur «q»','Tepasida ikkita nuqta. Tilning orqasi tomoqqa tegadi.',0,[['قَلَم','قلم','qalam','qalam'],['قَمَر','قمر','qamar','oy'],['قِطَّة','قطة','qitta','mushuk']]],
    ['ك','Kof','«k»','Ichida kichik belgi (hamza shaklida) bor.',0,[['كِتَاب','كتاب','kitab','kitob'],['كَلْب','كلب','kalb','it'],['كُرَة','كرة','kura','to\'p']]],
    ['ل','Lam','«l»','Tik chiziq, pastda ilmoq.',0,[['لَيْمُون','ليمون','laymun','limon'],['لَبَن','لبن','laban','qatiq'],['لِسَان','لسان','lisan','til']]],
    ['م','Mim','«m»','Dumaloq bosh va dum.',0,[['مَاء','ماء','ma\'','suv'],['مَدْرَسَة','مدرسة','madrasa','maktab'],['مِفْتَاح','مفتاح','miftah','kalit']]],
    ['ن','Nun','«n»','Tepasida bitta nuqta.',0,[['نُور','نور','nur','nur'],['نَجْمَة','نجمة','najma','yulduz'],['نَهْر','نهر','nahr','daryo']]],
    ['ه','Ha','yengil «h»','ح dan farqi: yengil, bo\'g\'izni siqmasdan aytiladi.',0,[['هِلَال','هلال','hilal','yarim oy'],['هَاتِف','هاتف','hatif','telefon'],['هَرَم','هرم','haram','piramida']]],
    ['و','Vov','«w» yoki cho\'ziq «uu»','Ulanmaydi.',1,[['وَرْدَة','وردة','warda','atirgul'],['وَلَد','ولد','walad','bola'],['وَجْه','وجه','wajh','yuz']]],
    ['ي','Ya','«y» yoki cho\'ziq «ii»','Tagida ikkita nuqta.',0,[['يَد','يد','yad','qo\'l'],['يَوْم','يوم','yawm','kun'],['يَمَام','يمام','yamam','kaptar']]]
  ];
  // [harf, nom, tovush, maslahat, [[so'z, talaffuz, tarjima]...]]
  const RU = [
    ['А а','А','[a]','O\'zbekcha «a» ga o\'xshash, ochiq.',[['автобус','avtobus','avtobus'],['арбуз','arbuz','tarvuz'],['апельсин','apelsin','apelsin']]],
    ['Б б','Бэ','[b]','O\'zbekcha «b».',[['банан','banan','banan'],['брат','brat','aka/uka'],['бабушка','babushka','buvi']]],
    ['В в','Вэ','[v]','«v» (o\'zbekcha «w» emas, lab tishga tegadi).',[['вода','vada','suv'],['весна','vesna','bahor'],['врач','vrach','shifokor']]],
    ['Г г','Гэ','[g]','«g» (qattiq).',[['город','gorat','shahar'],['гора','gara','tog\''],['груша','grusha','nok']]],
    ['Д д','Дэ','[d]','«d».',[['дом','dom','uy'],['дерево','dyeryeva','daraxt'],['друг','druk','do\'st']]],
    ['Е е','Е','[ye]','So\'z boshida «ye». Oldingi undoshni yumshatadi.',[['ель','yel','archa'],['еда','yeda','ovqat'],['ещё','yishyo','yana']]],
    ['Ё ё','Ё','[yo]','Doim urg\'u oladi. Odatda nuqtalari yozilmaydi.',[['ёж','yosh','tipratikan'],['ёлка','yolka','archa (yangi yil)'],['ёрш','yorsh','ersh (baliq)']]],
    ['Ж ж','Жэ','[zh]','Qalin «j» (ingliz «measure»). Hech qachon yumshamaydi.',[['жук','zhuk','qo\'ng\'iz'],['жизнь','zhizn','hayot'],['жена','zhena','xotin']]],
    ['З з','Зэ','[z]','«z».',[['зима','zima','qish'],['замок','zamok','qasr'],['зуб','zup','tish']]],
    ['И и','И','[i]','Cho\'ziq «i», oldingi undoshni yumshatadi.',[['игра','igra','o\'yin'],['имя','imya','ism'],['игла','igla','igna']]],
    ['Й й','И краткое','[y]','Qisqa «y». Odatda unlidan keyin keladi.',[['чай','chay','choy'],['музей','muzey','muzey'],['трамвай','tramvay','tramvay']]],
    ['К к','Ка','[k]','«k».',[['книга','kniga','kitob'],['кошка','koshka','mushuk'],['комната','komnata','xona']]],
    ['Л л','Эль','[l]','«l» — til uchi tishlarga tegadi, qalinroq.',[['лампа','lampa','chiroq'],['лето','lyeta','yoz'],['лиса','lisa','tulki']]],
    ['М м','Эм','[m]','«m».',[['мама','mama','ona'],['молоко','malako','sut'],['машина','mashina','mashina']]],
    ['Н н','Эн','[n]','«n».',[['нос','nos','burun'],['ночь','noch','tun'],['нет','nyet','yo\'q']]],
    ['О о','О','[o]','Urg\'usiz «a» ga o\'xshab eshitiladi.',[['окно','akno','deraza'],['облако','oblaka','bulut'],['огонь','agon','olov']]],
    ['П п','Пэ','[p]','«p», havo puflanmaydi.',[['папа','papa','ota'],['привет','privyet','salom'],['письмо','pismo','xat']]],
    ['Р р','Эр','[r]','Til uchi titraydi, o\'zbekcha «r» ga yaqin.',[['рука','ruka','qo\'l'],['рыба','ryba','baliq'],['река','ryeka','daryo']]],
    ['С с','Эс','[s]','«s».',[['солнце','sontse','quyosh'],['стол','stol','stol'],['сыр','syr','pishloq']]],
    ['Т т','Тэ','[t]','«t».',[['торт','tort','tort'],['тетрадь','tyetrat','daftar'],['телефон','tilifon','telefon']]],
    ['У у','У','[u]','«u».',[['утро','utra','ertalab'],['улица','ulitsa','ko\'cha'],['ухо','ukha','quloq']]],
    ['Ф ф','Эф','[f]','«f».',[['фрукт','frukt','meva'],['фото','foto','surat'],['флаг','flak','bayroq']]],
    ['Х х','Ха','[x]','O\'zbekcha «x».',[['хлеб','khlyep','non'],['хорошо','kharasho','yaxshi'],['художник','khudozhnik','rassom']]],
    ['Ц ц','Цэ','[ts]','Bir tovush: «t» va «s» qo\'shilmasi.',[['цветок','tsvityok','gul'],['цирк','tsirk','sirk'],['цена','tsena','narx']]],
    ['Ч ч','Че','[ch]','Yumshoq «ch».',[['чай','chay','choy'],['час','chas','soat'],['человек','chilavyek','odam']]],
    ['Ш ш','Ша','[sh]','Qalin «sh», til orqaga tortiladi.',[['школа','shkola','maktab'],['шапка','shapka','bosh kiyim'],['шоколад','shakalat','shokolad']]],
    ['Щ щ','Ща','[sh\']','Uzun yumshoq «sh».',[['щётка','shyotka','cho\'tka'],['щука','shchuka','cho\'rtanbaliq'],['щенок','shchinok','kuchukcha']]],
    ['Ъ ъ','Твёрдый знак','ovozsiz','Tovushi yo\'q: oldingi undosh bilan keyingi unli orasida ajratish belgisi.',[['объект','abyekt','ob\'ekt'],['подъезд','padyest','kirish yo\'lagi'],['объявление','abyavlyeniye','e\'lon']]],
    ['Ы ы','Ы','[ы]','O\'zbek tilida yo\'q: «i» va «u» oralig\'i, til orqaga tortiladi.',[['мы','my','biz'],['ты','ty','sen'],['сын','syn','o\'g\'il']]],
    ['Ь ь','Мягкий знак','ovozsiz','Tovushi yo\'q: oldingi undoshni yumshatadi.',[['день','dyen','kun'],['мать','mat','ona'],['соль','sol','tuz']]],
    ['Э э','Э','[e]','Ochiq «e».',[['эхо','ekha','aks-sado'],['этаж','etash','qavat'],['это','eta','bu']]],
    ['Ю ю','Ю','[yu]','«yu».',[['юг','yuk','janub'],['юбка','yupka','yubka'],['юноша','yunasha','yigit']]],
    ['Я я','Я','[ya]','«ya».',[['яблоко','yablaka','olma'],['язык','yizyk','til'],['яйцо','yitso','tuxum']]]
  ];
  const EN = [
    ['A a','ey','[æ] / [ei]','Ochiq «a»; «apple» da [æ].',[['apple','apple','olma'],['ant','ant','chumoli'],['arm','arm','qo\'l']]],
    ['B b','bi','[b]','«b».',[['book','book','kitob'],['bag','bag','sumka'],['bird','bird','qush']]],
    ['C c','si','[k] / [s]','«cat» da [k], «city» da [s].',[['cat','cat','mushuk'],['cup','cup','piyola'],['car','car','mashina']]],
    ['D d','di','[d]','«d».',[['dog','dog','it'],['door','door','eshik'],['desk','desk','parta']]],
    ['E e','i','[e]','Qisqa «e».',[['egg','egg','tuxum'],['ear','ear','quloq'],['elephant','elephant','fil']]],
    ['F f','ef','[f]','«f».',[['fish','fish','baliq'],['flower','flower','gul'],['friend','friend','do\'st']]],
    ['G g','ji','[g] / [dʒ]','«girl» da [g].',[['girl','girl','qiz'],['green','green','yashil'],['garden','garden','bog\'']]],
    ['H h','eych','[h]','Yengil nafas bilan «h».',[['house','house','uy'],['hand','hand','qo\'l'],['horse','horse','ot']]],
    ['I i','ay','[ai] / [i]','«ice» da [ai], «ink» da qisqa [i].',[['ice','ice','muz'],['ink','ink','siyoh'],['idea','idea','g\'oya']]],
    ['J j','jey','[dʒ]','«j».',[['juice','juice','sharbat'],['jacket','jacket','kurtka'],['jam','jam','murabbo']]],
    ['K k','key','[k]','«k».',[['key','key','kalit'],['king','king','shoh'],['kitchen','kitchen','oshxona']]],
    ['L l','el','[l]','«l».',[['lamp','lamp','chiroq'],['lemon','lemon','limon'],['lion','lion','sher']]],
    ['M m','em','[m]','«m».',[['milk','milk','sut'],['moon','moon','oy'],['mother','mother','ona']]],
    ['N n','en','[n]','«n».',[['nose','nose','burun'],['name','name','ism'],['night','night','tun']]],
    ['O o','ou','[ɒ] / [ou]','«orange» da qisqa, «open» da [ou].',[['orange','orange','apelsin'],['open','open','ochiq'],['owl','owl','boyo\'g\'li']]],
    ['P p','pi','[p]','«p», oldidan havo puflanadi.',[['pen','pen','ruchka'],['pencil','pencil','qalam'],['pizza','pizza','pitsa']]],
    ['Q q','kyu','[kw]','Doim «u» bilan: «qu» = [kw].',[['queen','queen','malika'],['question','question','savol'],['quiet','quiet','tinch']]],
    ['R r','ar','[r]','Til tanglayga tegmaydi, lab biroz yumaloq.',[['red','red','qizil'],['rain','rain','yomg\'ir'],['rabbit','rabbit','quyon']]],
    ['S s','es','[s]','«s».',[['sun','sun','quyosh'],['star','star','yulduz'],['snow','snow','qor']]],
    ['T t','ti','[t]','«t», oldidan havo puflanadi.',[['table','table','stol'],['tea','tea','choy'],['tree','tree','daraxt']]],
    ['U u','yu','[ʌ] / [ju:]','«umbrella» da [ʌ].',[['umbrella','umbrella','soyabon'],['uncle','uncle','amaki'],['up','up','tepaga']]],
    ['V v','vi','[v]','Pastki lab yuqori tishlarga tegadi.',[['van','van','furgon'],['violin','violin','skripka'],['voice','voice','ovoz']]],
    ['W w','dablyu','[w]','Lablar yumaloq, «u» kabi boshlanadi.',[['water','water','suv'],['window','window','deraza'],['week','week','hafta']]],
    ['X x','eks','[ks]','So\'z oxirida [ks].',[['box','box','quti'],['fox','fox','tulki'],['xylophone','xylophone','ksilofon']]],
    ['Y y','vay','[j]','«y» (yes).',[['yes','yes','ha'],['yellow','yellow','sariq'],['year','year','yil']]],
    ['Z z','zed','[z]','«z».',[['zoo','zoo','hayvonot bog\'i'],['zero','zero','nol'],['zebra','zebra','zebra']]]
  ];

  const sh = (a) => a.slice().sort(() => Math.random() - 0.5);
  const pick = (arr, not, n) => { const out = []; for (const v of sh(arr)) { if (v !== not && !out.includes(v)) out.push(v); if (out.length === n) break; } return out; };

  // umumiy: [{key,t,sound,say,ex,exUz,words:[{w,plain,tr,uz}]}]
  function build(lang, L, prefix) {
    const sounds = L.map(x => x.sound), meanings = L.flatMap(x => x.words.map(w => w.uz)), heads = L.flatMap(x => x.words.map(w => w.w));
    return L.map((x, n) => {
      const w = x.words, others = L.filter(y => y !== x);
      const low = lang === 'ar' ? x.t : x.t.slice(-1);
      const noLetter = others.flatMap(y => y.words).filter(z => !z.plain.toLowerCase().includes(low)).map(z => z.w);
      const startOpts = (k) => sh([w[k].w, ...pick(noLetter, null, 2)]);
      const ex = [
        { type: 'choice', prompt: `«${x.t}» — qaysi tovush?`, options: sh([x.sound, ...pick(sounds.filter(s => s !== x.sound), null, 2)]), answer: x.sound, why: `${x.t} — ${x.name}: ${x.sound}.` },
        { type: 'listen', prompt: 'Eshiting: qaysi harf?', say: x.say, options: sh([x.t, ...pick(others.map(y => y.t), null, 2)]), answer: x.t, why: `Eshitilgan tovush: ${x.t}.` },
        { type: 'choice', prompt: `«${w[0].w}» nima degani?`, options: sh([w[0].uz, ...pick(meanings.filter(m => m !== w[0].uz), null, 2)]), answer: w[0].uz, why: `${w[0].w} (${w[0].tr}) — ${w[0].uz}.` },
        lang === 'ar'
          ? { type: 'build', prompt: `«${w[1].uz}» (${w[1].tr}) so'zini harflardan yig'ing`, tiles: w[1].plain.split(''), answer: w[1].plain, join: '' }
          : { type: 'dictation', prompt: 'Eshiting va yozing', say: w[1].w, answer: w[1].w },
        { type: 'choice', prompt: `Qaysi so'zda «${x.t}» harfi bor?`, options: startOpts(2), answer: w[2].w, why: `${w[2].w} (${w[2].uz}) so'zida ${x.t} harfi bor.` }
      ];
      const test = [
        { q: `«${x.t}» qaysi tovush?`, opts: [x.sound, ...pick(sounds.filter(s => s !== x.sound), null, 2)], a: x.sound },
        { q: `«${w[0].w}» nima degani?`, opts: [w[0].uz, ...pick(meanings.filter(m => m !== w[0].uz), null, 2)], a: w[0].uz },
        { q: `«${w[1].w}» nima degani?`, opts: [w[1].uz, ...pick(meanings.filter(m => m !== w[1].uz), null, 2)], a: w[1].uz },
        { q: `Qaysi so'zda «${x.t}» harfi bor?`, opts: [w[2].w, ...pick(noLetter, null, 2)], a: w[2].w }
      ].map(q => { const o = sh(q.opts); return { q: q.q, options: o, a: o.indexOf(q.a) }; });
      return { x, ex, test };
    });
  }

  const steps = '📖 1) harfni tinglang va ko\'ring → 🎬 2) og\'iz animatsiyasi (bor bo\'lsa) → 🎤 3) o\'zingiz takrorlang → ✍️ 4) mashqlar → 🏁 5) test.';

  function arLessons() {
    const L = AR.map(a => ({ t: a[0], name: a[1], sound: a[2], tip: a[3], nj: a[4],
      say: a[0] === 'ا' ? 'آ' : a[0] + 'َ', words: a[5].map(w => ({ w: w[0], plain: w[1], tr: w[2], uz: w[3] })) }));
    return build('ar', L).map(({ x, ex, test }, n) => {
      const sylls = x.t === 'ا' ? ['آ', 'إِ', 'أُ'] : [x.t + 'َ', x.t + 'ِ', x.t + 'ُ'];
      return {
        id: `ar-l${n + 1}`, title: `${n + 1}-harf: ${x.t} (${x.name})`, level: 'A1',
        intro: `Bugungi harf: ${x.t} — «${x.name}», tovushi: ${x.sound}. ${x.tip} ${x.nj ? 'Bu harf keyingi harfga ULANMAYDI: faqat yakka va oxirgi shakli bor.' : 'Bu harf so\'z ichida 4 xil shaklda bo\'ladi: yakka, boshida, o\'rtada, oxirida (pastda ko\'rasiz).'} Qadamlar: ${steps}`,
        items: [
          { t: x.t, letter: true, uz: `${x.name} — ${x.sound}`, say: x.say, ex: x.words[0].w, exUz: `${x.words[0].tr} — ${x.words[0].uz}` },
          { t: `${sylls[0]}  ${sylls[1]}  ${sylls[2]}`, noVocab: true, uz: `Harf + harakat: fatha (a), kasra (i), damma (u)`, say: `${sylls[0]} ${sylls[1]} ${sylls[2]}` },
          ...x.words.map(w => ({ t: w.w, uz: `${w.tr} — ${w.uz}`, say: w.w }))
        ],
        exercises: ex, test
      };
    });
  }
  function simpleLessons(lang, DATA, label) {
    const L = DATA.map(a => ({ t: a[0], name: a[1], sound: a[2], tip: a[3], say: a[0] + '. ' + a[4][0][0],
      words: a[4].map(w => ({ w: w[0], plain: w[0], tr: w[1], uz: w[2] })) }));
    return build(lang, L).map(({ x, ex, test }, n) => ({
      id: `${lang}-l${n + 1}`, title: `${n + 1}-harf: ${x.t}`, level: 'A1',
      intro: `Bugungi harf: ${x.t} — nomi «${x.name}», tovushi ${x.sound}. ${x.tip} Qadamlar: ${steps}`,
      items: [
        { t: x.t, uz: `${x.name} — ${x.sound}`, say: x.say },
        ...x.words.map(w => ({ t: w.w, uz: lang === 'en' ? w.uz : `${w.tr} — ${w.uz}`, say: w.w }))
      ],
      exercises: ex, test
    }));
  }

  const replace = (lang, ids, fresh) => {
    const ls = C[lang].lessons; const first = ls.findIndex(l => ids.includes(l.id));
    const rest = ls.filter(l => !ids.includes(l.id));
    rest.splice(first < 0 ? 0 : first, 0, ...fresh); C[lang].lessons = rest;
  };
  replace('ar', ['ar1', 'ar2', 'ar3', 'ar4'], arLessons());
  replace('ru', ['ru1', 'ru2', 'ru3'], simpleLessons('ru', RU));
  replace('en', ['en1'], simpleLessons('en', EN));
})();
