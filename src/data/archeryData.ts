import { ArcheryItem, ArcheryTopic } from '../types';

export const ARCHERY_MERCHANT = {
  name: 'Lankininkas',
  role: 'Lankų, arbaletų ir strėlių meistras',
  greeting:
    'Sveikas užsukęs į šaudyklos dirbtuvę! Čia susitinka dvi tradicijos — mūsų miškų kukmedis, rytietiški raginiai lankai ir atšiaurioms žiemoms pritaikytos kušos. Pažvelk į stalus arba sakyk, ko ieškai — parinksiu ginklą ir tiesiausių strėlių!',
  weaponsIntro:
    'XV a. pradžioje LDK ir Prūsijos pasienyje susitinka dvi tradicijos: vietiniai mediniai miško lankai, rytietiški sudėtiniai (raginiai) lankai bei vokiško/čekiško tipo arbaletai (kušos), kurių lankai dėl atšiaurių žiemų dažnai daromi ne iš plieno (kuris per speigą trūksta), o iš klijuotų ragų ir sausgyslių.',
  ammoIntro:
    'Strėlininkas (fletcher) parenka tiesias beržo, pušies ar uosio šakas, uždeda kalvio nukaltus antgalius ir žuvų klijais bei sausgyslėmis priklijuoja erelio, žąsies ar tetervino plunksnas.',
  hotspot: {
    x: 84,
    y: 34,
    width: 11,
    height: 23,
  },
};

export const ARCHERY_INSTRUCTOR = {
  name: 'Šaulys mokytojas',
  role: 'Šaudyklos vadas ir taiklumo mokytojas',
  greeting:
    'Stok prie linijos, nuleisk pečius ir neiškvėpk per anksti! Gerą šaulį daro ne vien brangus lankas, o žinojimas, kur stovėti, kaip išnaudoti priedangą ir kokį ginklą rinktis pagal savo patirtį. Ką šiandien mokysimės?',
  hotspot: {
    x: 28,
    y: 56,
    width: 10,
    height: 27,
  },
};

export const ARCHERY_ITEMS: ArcheryItem[] = [
  // =========================================================================
  // 1. LANKAI, ARBALETAI IR NUOTOLINIAI GINKLAI (8 prekės)
  // =========================================================================
  {
    id: 'tatar-bow',
    category: 'weapon',
    name: 'Totoriškas lankas',
    dndTerm: 'Shortbow',
    price: '25 auksinai (25 GP)',
    priceCp: 2500,
    damageAndProperties: '1d6 piercing (Ammunition 80/320, two-handed)',
    description:
      'Trumpas, lenktas raitelio lankas, klijuotas iš rago, medžio bei sausgyslių ir apsuktas beržo tošimi (kad apsaugotų nuo drėgmės).',
    visualDescription:
      'Elegantiškai dvilinkai išlenktas sudėtinis lankas su šviesia beržo tošies apvija ir kauliniais galų sutvirtinimais.',
    shopkeeperComment:
      '„Iš balno ar tankioje girioje geresnio nerasi! Trumpas, veržlus, bet saugok nuo lietaus — nepamiršk prigriebti vaškuoto Lubje dėklo.“',
    whenToUse:
      'Universalus paprastasis (Simple) lankas: tinka raiteliams, šnipams (Rogue), dainiams, mažųjų rasių šauliams ir kovai tankiame miške ar patalpose.',
  },
  {
    id: 'yew-longbow',
    category: 'weapon',
    name: 'Kukmedžio didysis lankas',
    dndTerm: 'Longbow',
    price: '50 auksinų (50 GP)',
    priceCp: 5000,
    damageAndProperties: '1d8 piercing (Ammunition 150/600, heavy, two-handed)',
    description:
      'Žmogaus ūgio lankas iš Prūsijos ar Karpatų kukmedžio (cisos), reikalaujantis didžiulės rankų jėgos.',
    visualDescription:
      'Aukštas, rausvai rusvos šerdies ir šviesios balanos kukmedžio lankas su raginiais antgaliais templių kilpoms.',
    shopkeeperComment:
      '„Tikra cisos mediena, trejus metus pavėsyje džiovinta! Šešis šimtus pėdų strėlė skrieja — tik rankos turi būti tvirtos ir ūgio užtekti.“',
    whenToUse:
      'Geriausias pasirinkimas vidutinio ūgio (Medium) kariams ir pėdsekiams (Fighter, Ranger), ypač nuo 5 lygio su Extra Attack — jokio Loading ribojimo ir milžiniškas nuotolis.',
    counterHotspot: {
      x: 83,
      y: 58,
      width: 10,
      height: 25,
      label: 'Lankų stovas',
    },
  },
  {
    id: 'light-horn-crossbow',
    category: 'weapon',
    name: 'Lengvasis raginis arbaletas',
    dndTerm: 'Crossbow, light',
    price: '25 auksinai (25 GP)',
    priceCp: 2500,
    damageAndProperties: '1d8 piercing (Ammunition 80/320, loading, two-handed)',
    description:
      'Medžio, briedžio rago ir sausgyslių arbaletas (kusza), atsparus dideliems žiemos šalčiams. Užtaisomas įremiant koją į kilpą.',
    visualDescription:
      'Tvarkingas medinis apsodas su geležine kojos kilpa priekyje ir tamsiu, sausgyslėmis apvyniotu briedžio rago lanku.',
    shopkeeperComment:
      '„Vokiečių plieniniai arbaletai per Žemaitijos speigą pokši kaip stiklas, o šita raginė kuša tarnaus ir per didžiausius šalčius!“',
    whenToUse:
      'Puikus paprastasis (Simple) ginklas 1–4 lygyje bei klasėms be Extra Attack (pvz., Rogue, Bard, Wizard, Cleric) — daro pilną 1d8 žalą be Martial ginklų įgūdžio.',
    counterHotspot: {
      x: 66,
      y: 64,
      width: 11,
      height: 11,
      label: 'Raginis arbaletas',
    },
  },
  {
    id: 'heavy-siege-crossbow',
    category: 'weapon',
    name: 'Sunkusis apgulties arbaletas',
    dndTerm: 'Crossbow, heavy',
    price: '50 auksinų (50 GP)',
    priceCp: 5000,
    damageAndProperties: '1d10 piercing (Ammunition 100/400, heavy, loading, two-handed)',
    description:
      'Masyvus arbaletas su ąžuoliniu apsodumi ir suktuvu (ožio koja arba vinda), skirtas pramušti riterių šarvams.',
    visualDescription:
      'Sunkus, geležimi kaustytas ąžuolinis arbaletas ant stovo su krumpliaratiniu užtaisymo suktuvu ir masyviu kompozitiniu lanku.',
    shopkeeperComment:
      '„Kai kryžiuotis žengia plienu apsikarsčius, vienas toks boltas jam greitai išmuša pasitikėjimą! Tik užtaisyti užtrunka, tad taikyk ramiai.“',
    whenToUse:
      'Didžiausia vieno nuotolinio šūvio žala (1d10). Geriausias pilies gynybai, pirmajam pasalų šūviui arba su Crossbow Expert feat’u (panaikinančiu Loading).',
    counterHotspot: {
      x: 71,
      y: 54,
      width: 11,
      height: 9,
      label: 'Apgulties arbaletas',
      labelAbove: true,
    },
  },
  {
    id: 'hand-crossbow',
    category: 'weapon',
    name: 'Vienarankis arbaletas',
    dndTerm: 'Crossbow, hand',
    price: '75 auksinai (75 GP)',
    priceCp: 7500,
    damageAndProperties: '1d6 piercing (Ammunition 30/120, light, loading)',
    description:
      'Pagal užsakymą gaminamas mažas, po apsiaustu paslepiamas arbaletas.',
    visualDescription:
      'Kompaktiškas, dailiai išdrožtas riešutmedžio arbaletas su lengvu gaiduku, telpantis po plačiu kelioniniu apsiaustu.',
    shopkeeperComment:
      '„Brangus žaisliukas, bet vertas kiekvieno auksinio — derybose po apsiaustu niekas nepastebės, o kai prireiks, šausi pirmas.“',
    whenToUse:
      'Slaptam nešiojimui (Rogue, Bard) ir legendiniam Crossbow Expert deriniui (leidžia atlikti papildomą Bonus Action šūvį kiekvieną ėjimą).',
  },
  {
    id: 'leather-sling',
    category: 'weapon',
    name: 'Odinė svaidyklė',
    dndTerm: 'Sling',
    price: '1 grašis (1 SP)',
    priceCp: 10,
    damageAndProperties: '1d4 bludgeoning (Ammunition 30/120)',
    description:
      'Iš minkštos elnio odos išpjauta kilpa su dviem dirželiais akmenims ar švino rutuliukams svaidyti.',
    visualDescription:
      'Minkštos šviesios elnio odos kišenėlė su dviem ilgais pintais dirželiais, suvyniojama ir lengvai telpanti prie diržo.',
    shopkeeperComment:
      '„Kainuoja vos grašį, nieko nesveria, o akmenų palei kiekvieną upelį pilna. Kiekvienas protingas keliautojas tokią už diržo laiko.“',
    whenToUse:
      'Pigiausias atsarginis nuotolinis ginklas visiems (tinka net Druid, Wizard, Sorcerer), daro bludgeoning žalą (puiku prieš skeletus!) ir gali būti naudojama su skydu kitoje rankoje.',
    counterHotspot: {
      x: 62,
      y: 76,
      width: 11,
      height: 8,
      label: 'Odinės svaidyklės',
    },
  },
  {
    id: 'plumbata-dart',
    category: 'weapon',
    name: 'Svaidomasis smiginys (Pliumbata)',
    dndTerm: 'Dart',
    price: '5 denarai (5 CP)',
    priceCp: 5,
    damageAndProperties: '1d4 piercing (Finesse, thrown 20/60)',
    description:
      'Trumpa strėlytė su švino svareliu ir plunksnomis, mėtoma ranka.',
    visualDescription:
      'Sprindžio ilgio medinis kotelis su aštriu geležiniu antgaliu, sunkiu švino apvadu viduryje ir trumpomis žąsies plunksnomis.',
    shopkeeperComment:
      '„Penki denarai už vienetą! Pasiimk kelias už juostos — kai rankoje skydas arba priešas per arti lankui, sviedi staigiai ir taikliai.“',
    whenToUse:
      'Vienintelis paprastasis nuotolinis ginklas su Finesse savybe: gali naudoti tiek Strength (puiku Barbarian/Paladin!), tiek Dexterity, be to veikia su Archery kovos stiliumi ir Sharpshooter.',
  },
  {
    id: 'blowgun',
    category: 'weapon',
    name: 'Pučiamasis vamzdelis',
    dndTerm: 'Blowgun',
    price: '10 auksinų (10 GP)',
    priceCp: 1000,
    damageAndProperties: '1 piercing (Ammunition 25/100, loading)',
    description:
      'Išskobtas ir vaškuotas šeivamedžio ar nendrės vamzdelis tyliam šaudymui užnuodytais spygliais.',
    visualDescription:
      'Tiesus, tamsiu vašku įtrintas šeivamedžio vamzdelis su lygiai išdegintu vidumi ir odine kilpele pakabinimui.',
    shopkeeperComment:
      '„Pati adata vos įdurs, bet tyliau už šitą vamzdelį nieko nėra — o jei ant smaigalio užtepsi pelkių nuodų ar migdomųjų, sargybinis net nespės šūktelėti.“',
    whenToUse:
      'Tyliai žvalgybai, nuodų ar migdomųjų tepalų pristatymui bei situacijoms, kai negalima kelti jokio garso (reikia Martial weapons įgūdžio).',
  },

  // =========================================================================
  // 2. STRĖLĖS, ŠAUDMENYS IR DĖKLAI (6 prekės)
  // =========================================================================
  {
    id: 'bow-arrows',
    category: 'ammo',
    name: 'Lanko strėlės',
    dndTerm: 'Arrows (20)',
    price: '1 auksinas (1 GP)',
    priceCp: 100,
    damageAndProperties: '20 vnt. ryšulys · Šarvamušės / Medžioklinės / Bukos (bludgeoning)',
    description:
      '20 vnt. ryšulys. Galima rinktis šarvamušes (siaurais keturkampiais antgaliais), medžioklines (plačiais dvišakiais antgaliais) arba bukas (kailiniams žvėreliams mušti, nepažeidžiant kailio – daro bludgeoning žalą).',
    visualDescription:
      'Dvidešimt tiesių beržinių ir uosinių strėlių, surištų linine virvele, su švariai klijuotomis žąsies bei tetervino plunksnomis.',
    shopkeeperComment:
      '„Pasakyk, kokio antgalio nori — šarvamušių prieš ordininkus, dvišakių šernui ar bukų kiaunei! Kaina ta pati — vienas auksinas už ryšulį.“',
    whenToUse:
      'Būtina kiekvienam lankininkui. Verta turėti bent 20–40 strėlių žygiui, nes po mūšio paprastai pavyksta surinkti tik pusę sveikų.',
    counterHotspot: {
      x: 75,
      y: 74,
      width: 8,
      height: 12,
      label: 'Lanko strėlės',
    },
  },
  {
    id: 'crossbow-bolts',
    category: 'ammo',
    name: 'Arbaleto strėlės (Boltai)',
    dndTerm: 'Crossbow bolts (20)',
    price: '1 auksinas (1 GP)',
    priceCp: 100,
    damageAndProperties: '20 vnt. · Skirta visiems arbaletams',
    description:
      '20 vnt. Trumpos, storos uosinės strėlės su sunkiais plieniniais antgaliais ir odinėmis arba medinėmis „plunksnomis“.',
    visualDescription:
      'Dėžutė trumpų, tvirtų uosinių boltų su keturbriauniais plieniniais antgaliais ir kietos odos stabilizatoriais.',
    shopkeeperComment:
      '„Uosis sunkus ir tvirtas — toks boltas nesulūžta net atsitrenkęs į ąžuolinį skydą. Tinka ir lengvajai kušai, ir apgulties arbaletui.“',
    whenToUse:
      'Privalomi šaudmenys visiems arbaletams (Lengvajam, Sunkiajam ir Vienarankiam). Po kovos galima atgauti iki pusės iššautų boltų.',
    counterHotspot: {
      x: 70,
      y: 83,
      width: 14,
      height: 8,
      label: 'Arbaleto boltai',
    },
  },
  {
    id: 'blowgun-needles',
    category: 'ammo',
    name: 'Pučiamojo vamzdelio adatos',
    dndTerm: 'Blowgun needles (50)',
    price: '1 auksinas (1 GP)',
    priceCp: 100,
    damageAndProperties: '50 vnt. · Skirta pučiamajam vamzdeliui',
    description:
      '50 vnt. Iš kaulo, dygliuotų krūmų spyglių ar geležies vielos pagamintos adatėlės su vilnos kuokšteliu gale.',
    visualDescription:
      'Maža beržo tošies dėžutė su penkiasdešimčia plonų kaulinių bei vielinių adatėlių minkštais vilnos gniužulėliais.',
    shopkeeperComment:
      '„Penkiasdešimt adatų už vieną auksiną — užteks visam sezonui. Tik saugok pirštus, jei ką nors ant galiukų užtepsi.“',
    whenToUse:
      'Šaudmenys pučiamajam vamzdeliui; ypač efektyvios suderinus su žolininkų nuodais ar užmigdančiais tepalais.',
  },
  {
    id: 'sling-bullets',
    category: 'ammo',
    name: 'Svaidyklės švinukai',
    dndTerm: 'Sling bullets (20)',
    price: '4 denarai (4 CP)',
    priceCp: 4,
    damageAndProperties: '20 vnt. · Skirta odinei svaidyklei',
    description:
      '20 vnt. Odiniame maišelyje parduodami lieti švino rutuliukai arba glotnūs upės akmenukai.',
    visualDescription:
      'Sunkus, minkštos odos kapšelis su dvidešimčia vienodo dydžio pilkų lietų švino rutuliukų.',
    shopkeeperComment:
      '„Upės akmenukų rasi ir pats, bet lietas švinukas skrieja tiesiau ir kerta skaudžiau — o kainuoja vos keturis denarus.“',
    whenToUse:
      'Itin pigūs, patikimi šaudmenys odinei svaidyklei (be to, pravartūs norint tyliai nukreipti sargybinio dėmesį ar patikrinti spąstus).',
    counterHotspot: {
      x: 50,
      y: 71,
      width: 7,
      height: 6,
      label: 'Švinukai',
      labelAbove: true,
    },
  },
  {
    id: 'quiver-saidakas',
    category: 'ammo',
    name: 'Odinė strėlinė (Saidakas)',
    dndTerm: 'Quiver',
    price: '1 auksinas (1 GP)',
    priceCp: 100,
    damageAndProperties: 'Talpa: 20 strėlių arba boltų',
    description:
      'Iš kietos odos ir beržo tošies pasiūta strėlinė, kabinama prie juostos arba ant nugaros (telpa 20 strėlių).',
    visualDescription:
      'Tvirta, ruda vaškuotos odos strėlinė su įspaustomis baltiškomis virvutėmis ir dirželiais tvirtinimui prie juostos ar pečių.',
    shopkeeperComment:
      '„Jei nešiesi strėles glėbyje — plunksnos susiglamžys dar iki girios krašto. Saidakas laiko jas sausas ir po ranka.“',
    whenToUse:
      'Būtinas kiekvienam lankininkui ar arbaletininkui, kad strėlės būtų greitai ištraukiamos kovoje ir nesugadintų plunksnų.',
    counterHotspot: {
      x: 49,
      y: 79,
      width: 10,
      height: 8,
      label: 'Saidakas (Strėlinė)',
    },
  },
  {
    id: 'bow-case-lubje',
    category: 'ammo',
    name: 'Odinis dėklas lankui (Lubje)',
    dndTerm: 'Bow case (Quiver eq.)',
    price: '1 auksinas (1 GP)',
    priceCp: 100,
    damageAndProperties: 'Apsaugo įtemptą lanką nuo drėgmės ir šalčio',
    description:
      'Vaškuotos odos dėklas, saugantis įtemptą raginį lanką nuo lietaus ir pelkių rūko.',
    visualDescription:
      'Lenktos formos, bičių vašku ir degutu įtrintas storos odos dėklas su diržu kabinti prie balno ar juostos.',
    shopkeeperComment:
      '„Žemaitijos pelkėse rūkas rytais tirštas kaip pienas — be Lubje tavo brangaus totoriško lanko klijai per savaitę atšoks!“',
    whenToUse:
      'Ypač rekomenduojamas perkant Totorišką (raginį) lanką: leidžia žygiuoti per lietų su jau įtemptu lanku, pasiruošusiam staigiai pasalai.',
  },
];

// =========================================================================
// ŠAULIO MOKYTOJO TAISYKLĖS IR PATARIMAI (D&D 5e 2014)
// =========================================================================
export const ARCHERY_RULES_TOPICS: ArcheryTopic[] = [
  {
    id: 'rule-attack-damage',
    title: 'Atakos metimas ir žala',
    category: 'Pagrindai',
    summary: 'Kaip apskaičiuoti pataikymą ir padaromą žalą šaudant D&D 5e sistemoje.',
    points: [
      'Atakos metimas (Attack Roll): meti 1d20 + Dexterity (DEX) modifikatorius + Proficiency Bonus (jei tavo klasė moka valdyti tą ginklą — Simple ar Martial).',
      'Žala (Damage Roll): meti ginklo kauliuką (pvz., 1d8 kukmedžio lankui) + DEX modifikatorius. Proficiency Bonus prie žalos NEPRIDEDAMAS.',
      'Svaidomi ginklai su Finesse (pvz., Pliumbata / Dart): atakai ir žalai gali pasirinkti arba Strength (STR), arba Dexterity (DEX) modifikatorių.',
      'Kritinis pataikymas (natūralus 20 ant d20): dvigubini visus žalos kauliukus (įskaitant Sneak Attack ar Hunter’s Mark), o modifikatorių pridedi vieną kartą.',
    ],
  },
  {
    id: 'rule-range',
    title: 'Atstumas (Normal / Long Range)',
    category: 'Nuotolis',
    summary: 'Ką reiškia du skaičiai prie kiekvieno šaunamojo ginklo, pvz., 80/320.',
    points: [
      'Pirmasis skaičius (Normal Range, pvz., 80 pėdų): šauni be jokių baudų.',
      'Tarp pirmojo ir antrojo skaičiaus (Long Range, pvz., 81–320 pėdų): atakos metimas atliekamas su Disadvantage (meti du d20 ir imi mažesnį).',
      'Toliau nei antrasis skaičius: strėlė taikinio paprasčiausiai nepasiekia.',
      'Talentas Sharpshooter panaikina Disadvantage šaudant į Long Range — tada net Kukmedžio lankas šaudo be baudų iki 600 pėdų!',
    ],
  },
  {
    id: 'rule-close-prone',
    title: 'Priešas per arti (5 pėdos) ir gulintis taikinys',
    category: 'Situacijos',
    summary: 'Dvi dažniausiai pamirštamos nuotolinės kovos taisyklės.',
    points: [
      'Priešas per 5 pėdas: jei šalia tavęs stovi priešiškas, veiksnus (ne Incapacitated) priešas, kuris tave mato, VISOS tavo nuotolinės atakos (net jei šauni į kitą, tolimą priešą!) turi Disadvantage.',
      'Išeitis: atsitrauk su Disengage, naudok Bonus Action pasitraukimą (pvz., Rogue Cunning Action), persijunk į artimos kovos ginklą arba turėk Crossbow Expert feat’ą.',
      'Gulintis taikinys (Prone): jei taikinys guli ant žemės toliau nei per 5 pėdas nuo tavęs, šūviai į jį gauna Disadvantage (mažesnis siluetas!). Jei tavo karys pargriovė priešą — šauk į kitą!',
    ],
  },
  {
    id: 'rule-cover',
    title: 'Priedangos (Cover)',
    category: 'Aplinka',
    summary: 'Kaip medžiai, tvoros, saviškiai kariai ir šaudymo angos keičia pataikymą.',
    points: [
      'Pusinė priedanga (Half Cover): prideda +2 prie taikinio AC ir DEX gelbėjimosi metimų. Dėmesio: jei tarp tavęs ir priešo stovi KITAS žmogus (net tavo sąjungininkas!), taikinys dažniausiai gauna Half Cover!',
      'Trijų ketvirčių priedanga (Three-Quarters Cover): prideda +5 prie AC ir DEX metimų (pvz., šaudymas pro pilies šaudymo angą ar iš už storo ąžuolo).',
      'Pilna priedanga (Total Cover): taikinio negalima tiesiogiai atakuoti — pirmiausia pasikeisk šaudymo kampą judėjimu.',
      'Talentas Sharpshooter leidžia visiškai ignoruoti Half ir Three-Quarters priedangas.',
    ],
  },
  {
    id: 'rule-properties',
    title: 'Ginklų savybės (Loading, Heavy, Ammunition)',
    category: 'Mechanika',
    summary: 'Kuo skiriasi lankas nuo arbaleto pagal D&D 5e taisykles.',
    points: [
      'Ammunition: kiekvienas šūvis sunaudoja 1 šaudmenį. Užtaisymas iš strėlinės įskaičiuotas į pačią ataką (reikia laisvos rankos!). Po mūšio per 1 min. paieškų galima atgauti PUSĘ iššautų strėlių ar boltų.',
      'Loading (arbaletai, vamzdelis): vienu Action, Bonus Action ar Reaction gali iššauti tik VIENĄ kartą — net jei turi Extra Attack (nuo 5 lygio)! Norint šauti kelis kartus arbaletu, būtinas Crossbow Expert feat’as arba Artificer Repeating Shot.',
      'Heavy (Kukmedžio lankas, Sunkusis arbaletas): mažos rasės (Small — pvz., Barzdukas / Halfling / Gnome) su Heavy ginklais visada atakuoja su Disadvantage. Jiems idealus Totoriškas lankas arba Lengvasis arbaletas!',
      'Two-Handed: reikia abiejų rankų šūviui, bet gali laikyti ginklą vienoje rankoje, kai nešauni (pvz., norėdamas sukalbėti burtą ar išsitraukti eliksyrą).',
    ],
  },
];

export const ARCHERY_TIPS_TOPICS: ArcheryTopic[] = [
  {
    id: 'tip-peak-shoot',
    title: 'Šūvis ir pasislėpimas („Išlįsk – šauk – slėpkis“)',
    category: 'Pozicionavimas',
    summary: 'Judėjimą D&D 5e gali skaidyti prieš ataką ir po jos!',
    points: [
      'Niekada nebaik savo ėjimo atviroje pievoje: ženk 5–10 pėdų iš už medžio ar sienos, atlik šūvį ir likusiu judėjimu grįžk į Total Cover.',
      'Jei esi Rogue — po šūvio panaudok Cunning Action (Hide) už priedangos, kad kitą ėjimą vėl šautum su Advantage ir garantuotu Sneak Attack.',
      'Užimk aukštumą arba šoninį kampą, kad tavo priekinės linijos karys nesuteiktų priešui Half Cover (+2 AC).',
    ],
  },
  {
    id: 'tip-bow-vs-crossbow',
    title: 'Lankas ar arbaletas — kada kas laimi?',
    category: 'Ginklo pasirinkimas',
    summary: 'Pagrindinė klaida, kurią daro naujokai pasiekę 5 lygį.',
    points: [
      '1–4 lygyje (kai visi turi tik 1 ataką per ėjimą) Lengvasis arbaletas (1d8) dažnai pranoksta Totorišką lanką (1d6), o Sunkusis arbaletas (1d10) — Kukmedžio lanką (1d8).',
      'Nuo 5 lygio kovotojams su Extra Attack (Fighter, Ranger, Paladin, Barbarian) arbaleto Loading savybė tampa kliūtimi — pereik prie Kukmedžio ar Totoriško lanko, nebent 4 lygyje pasiėmei Crossbow Expert.',
      'Klasėms BE Extra Attack (Rogue, Cleric, Wizard, Sorcerer, Bard be Valor/Swords) Loading savybė beveik netrukdo — arbaletas išlieka puikus visą žaidimą!',
    ],
  },
  {
    id: 'tip-samogitia-weather',
    title: 'Žemaitijos orai ir strėlių atsarga',
    category: 'Išgyvenimas',
    summary: 'Praktiniai XV a. pasienio šaulio įpročiai.',
    points: [
      'Raginiai (Totoriški) lankai klijuojami gyvuliniais klijais — pelkių rūkas ar lietus gali juos susilpninti. Visada laikyk tokį lanką vaškuotame Lubje dėkle.',
      'Nusipirk bent du ryšulius strėlių (40 vnt.) prieš ilgesnį žygį į girią: vieną su šarvamušiais antgaliais, kitą su medžiokliniais arba bukais (kai reikia nesugadinti kailio ar paimti gyvą).',
      'Visada turėk pigią Odinę svaidyklę (1 grašis) arba kelis Pliumbata smiginius (5 denarai) — jei nutrūktų templė arba baigtųsi strėlės, neliksi bejėgis.',
    ],
  },
  {
    id: 'tip-feats-synergy',
    title: 'Geriausi talentai (Feats) ir kovos stiliai',
    category: 'Progresija',
    summary: 'Kaip iš paprasto lankininko tapti tikru mūšio lauko siaubu.',
    points: [
      'Archery Fighting Style (Fighter 1 l., Ranger 2 l.): +2 prie VISŲ nuotolinių ginklų atakos metimų — matematiškai stipriausias kovos stilius visame D&D 5e!',
      'Sharpshooter (4 l. ar 8 l.): ignoruoji priedangas ir ilgą nuotolį, be to gali pasirinkti -5 pataikymui dėl +10 žalos (nuostabu prieš žemo AC priešus arba turint Advantage).',
      'Crossbow Expert (4 l.): panaikina Loading, panaikina 5 pėdų Disadvantage (net burtams!) ir leidžia su Vienarankiu arbaletu šauti papildomai per Bonus Action!',
    ],
  },
];

// =========================================================================
// INTERAKTYVUS PATARĖJAS PAGAL KLASĘ IR LYGĮ
// =========================================================================
export type AdvisorClassId =
  | 'Fighter'
  | 'Ranger'
  | 'Rogue'
  | 'Barbarian'
  | 'Paladin'
  | 'Monk'
  | 'Bard'
  | 'Cleric'
  | 'Druid'
  | 'Wizard'
  | 'Sorcerer'
  | 'Warlock'
  | 'Artificer';

export interface AdvisorClassOption {
  id: AdvisorClassId;
  ltLabel: string;
  balticRole: string;
  proficiencyLabel: string;
  hasExtraAttackAt5: boolean;
}

export const ADVISOR_CLASSES: AdvisorClassOption[] = [
  {
    id: 'Ranger',
    ltLabel: 'Ranger',
    balticRole: 'Medžiotojas, pėdsekys, kūlgrindų vedlys',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Fighter',
    ltLabel: 'Fighter',
    balticRole: 'Bajoras raitelis, samdinys, šaulys',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Rogue',
    ltLabel: 'Rogue',
    balticRole: 'Šnipas, kontrabandininkas, pervedėjas',
    proficiencyLabel: 'Paprastieji ginklai + Vienarankis arbaletas',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Bard',
    ltLabel: 'Bard',
    balticRole: 'Dainius, kanklininkas, vaidila',
    proficiencyLabel: 'Paprastieji ginklai + Vienarankis arbaletas (Valor — visi Martial)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Barbarian',
    ltLabel: 'Barbarian',
    balticRole: 'Girių karys, žvėries dvasios vedamas',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Paladin',
    ltLabel: 'Paladin',
    balticRole: 'Priesaikos karys, riteris',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Monk',
    ltLabel: 'Monk',
    balticRole: 'Kūlgrindų bėgikas, rytų kovotojas',
    proficiencyLabel: 'Paprastieji ginklai (Kensei — gali pasirinkti Kukmedžio lanką)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Cleric',
    ltLabel: 'Cleric',
    balticRole: 'Vaidila, žynys, dvasininkas',
    proficiencyLabel: 'Paprastieji ginklai (Tempest / War — visi Martial)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Druid',
    ltLabel: 'Druid',
    balticRole: 'Žynys, žolininkė, girių sargas',
    proficiencyLabel: 'Svaidomieji smiginiai (Dart), Odinė svaidyklė (Sling)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Artificer',
    ltLabel: 'Artificer',
    balticRole: 'Meistras išradėjas',
    proficiencyLabel: 'Paprastieji ginklai (Battle Smith — visi Martial; Repeating Shot!)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Warlock',
    ltLabel: 'Warlock',
    balticRole: 'Sandėrio burtininkas',
    proficiencyLabel: 'Paprastieji ginklai (Hexblade / Pact of the Blade — Martial)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Wizard',
    ltLabel: 'Wizard',
    balticRole: 'Raštingas mokslinčius, burtininkas',
    proficiencyLabel: 'Tik Smiginiai (Dart), Svaidyklė (Sling), Lengvasis arbaletas',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Sorcerer',
    ltLabel: 'Sorcerer',
    balticRole: 'Žaibo trenktas, laumės palikuonis',
    proficiencyLabel: 'Tik Smiginiai (Dart), Svaidyklė (Sling), Lengvasis arbaletas',
    hasExtraAttackAt5: false,
  },
];

export interface GearRecommendationItem {
  itemId: string;
  roleTag: 'Pagrindinis' | 'Alternatyva' | 'Šaudmenys' | 'Įranga' | 'Atsarginis';
  reason: string;
}

export interface GearRecommendation {
  tierTitle: string;
  instructorQuote: string;
  strategySummary: string;
  watchOutNote: string;
  items: GearRecommendationItem[];
}

export function formatCopperPrice(totalCp: number): string {
  const gp = Math.floor(totalCp / 100);
  const remAfterGp = totalCp % 100;
  const sp = Math.floor(remAfterGp / 10);
  const cp = remAfterGp % 10;

  const parts: string[] = [];
  if (gp > 0) {
    parts.push(`${gp} ${gp === 1 ? 'auksinas' : gp % 10 >= 2 && gp % 10 <= 9 && (gp % 100 < 10 || gp % 100 >= 20) ? 'auksinai' : 'auksinų'}`);
  }
  if (sp > 0) {
    parts.push(`${sp} ${sp === 1 ? 'grašis' : 'grašiai'}`);
  }
  if (cp > 0) {
    parts.push(`${cp} ${cp === 1 ? 'denaras' : 'denarai'}`);
  }
  return parts.length > 0 ? parts.join(', ') : '0 denarų';
}

export function getArcheryRecommendation(
  classId: AdvisorClassId,
  rawLevel: number
): GearRecommendation {
  const level = Math.max(1, Math.min(20, Math.floor(rawLevel) || 1));
  const tier: 'early' | 'midLow' | 'midHigh' | 'high' =
    level <= 2 ? 'early' : level <= 4 ? 'midLow' : level <= 10 ? 'midHigh' : 'high';

  const tierTitle =
    tier === 'early'
      ? `${level} lygis · Pradžios rinkinys (taupus ir patikimas)`
      : tier === 'midLow'
      ? `${level} lygis · Subklasės ir pirmojo talento (4 l.) etapas`
      : tier === 'midHigh'
      ? `${level} lygis · Patyrusio kario etapas (Extra Attack ir taktiniai deriniai)`
      : `${level} lygis · Veterano arsenalas (pilnas pasiruošimas visiems pavojams)`;

  switch (classId) {
    case 'Ranger':
    case 'Fighter': {
      const isRanger = classId === 'Ranger';
      if (tier === 'early') {
        return {
          tierTitle,
          instructorQuote: isRanger
            ? '„Pėdsekiui girioje reikia lanko, kuris neišduotų nei tankmėje, nei atviroje pievoje. Pradėk tvirtai, bet neišleisk paskutinio grašio.“'
            : '„Bajorui ar samdiniui svarbiausia — pradėti mušti priešą dar jam nepasiekus ieties nuotolio. Pasirink pagal savo kišenę ir ūgį.“',
          strategySummary:
            '1–2 lygyje turi tik vieną ataką per ėjimą, todėl tiek Kukmedžio didysis lankas (jei turi 50 GP), tiek Totoriškas lankas ar Lengvasis raginis arbaletas (25 GP) puikiai tarnaus. Pasirink Archery kovos stilių (+2 atakai)!',
          watchOutNote:
            'Jei žaidi mažąja rase (Small — Barzduku), Kukmedžio lankas ir Sunkusis arbaletas turi Heavy savybę (Disadvantage) — tada rinkis Totorišką lanką arba Lengvąjį arbaletą.',
          items: [
            {
              itemId: 'yew-longbow',
              roleTag: 'Pagrindinis',
              reason: '1d8 žala ir milžiniškas 150/600 pėd. nuotolis — tarnaus visą kampaniją.',
            },
            {
              itemId: 'tatar-bow',
              roleTag: 'Alternatyva',
              reason: 'Perpus pigesnis (25 GP), idealus raiteliui ar mažojo ūgio šauliui.',
            },
            {
              itemId: 'bow-arrows',
              roleTag: 'Šaudmenys',
              reason: 'Bent vienas 20 strėlių ryšulys (vertėtų iškart turėti šarvamušių ir medžioklinių).',
            },
            {
              itemId: 'quiver-saidakas',
              roleTag: 'Įranga',
              reason: 'Patogiai telpa 20 strėlių — greitas ištraukimas ir apsauga plunksnoms.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          instructorQuote:
            '„3–4 lygyje jau žinai savo kovos kelią! Dabar metas nuspręsti: ar šaudysi iš toli su kukmedžiu ir Sharpshooter, ar pulsi greitai su vienarankiu arbaletu ir Crossbow Expert.“',
          strategySummary:
            '4 lygyje gauni pirmąjį Feat’ą. Kukmedžio didysis lankas + Sharpshooter suteikia neįtikėtiną taiklumą pro priedangas, o Vienarankis arbaletas (75 GP) + Crossbow Expert atveria papildomą Bonus Action šūvį kiekvieną ėjimą.',
          watchOutNote:
            'Artėjant 5 lygiui (Extra Attack), nepirk brangaus Sunkiojo arbaleto, nebent tikrai planuoji imti Crossbow Expert feat’ą.',
          items: [
            {
              itemId: 'yew-longbow',
              roleTag: 'Pagrindinis',
              reason: 'Geriausias pasirinkimas ruošiantis 5 lygio Extra Attack ir Sharpshooter talentui.',
            },
            {
              itemId: 'hand-crossbow',
              roleTag: 'Alternatyva',
              reason: 'Jei 4 lygyje imi Crossbow Expert — tampa galingiausiu nuotoliniu ginklu.',
            },
            {
              itemId: 'bow-arrows',
              roleTag: 'Šaudmenys',
              reason: 'Pasiimk 2 ryšulius (šarvamušes ir bukas) skirtingoms užduotims.',
            },
            {
              itemId: 'quiver-saidakas',
              roleTag: 'Įranga',
              reason: 'Tvarkingam strėlių laikymui žygyje.',
            },
            {
              itemId: 'bow-case-lubje',
              roleTag: 'Įranga',
              reason: 'Apsaugo įtemptą lanką nuo Žemaitijos lietaus ir pelkių rūko.',
            },
          ],
        };
      }
      return {
        tierTitle,
        instructorQuote:
          '„Su Extra Attack šūviai liejasi kaip kruša! Čia arbaleto užtaisymas stabdo, nebent turi Crossbow Expert — todėl kukmedžio lankas arba vienarankė kuša yra tavo geriausi sąjungininkai.“',
        strategySummary:
          tier === 'high'
            ? 'Aukštame lygyje (11+) tavo šūvių kiekis milžiniškas — turėk pagrindinį Kukmedžio lanką (arba Vienarankį arbaletą su Crossbow Expert + Sharpshooter), atsarginį Totorišką lanką raitam mūšiui ir didelę įvairių strėlių atsargą (pasirūpink ir sidabriniais ar magiškais antgaliais pas kalvį!).'
            : '5–10 lygyje atlieki po 2 (o Fighter 11 l. — 3) atakas per ėjimą. Kukmedžio didysis lankas neturi Loading ribojimo, o su Sharpshooter ignoruoja priedangas. Jei naudoji Crossbow Expert, Vienarankis arbaletas duoda net 3 šūvius per ėjimą!',
        watchOutNote:
          'Be Crossbow Expert feat’o NENAUDOTINAS joks arbaletas kaip pagrindinis ginklas nuo 5 lygio — Loading savybė privers prarasti papildomas Extra Attack atakas!',
        items: [
          {
            itemId: 'yew-longbow',
            roleTag: 'Pagrindinis',
            reason: 'Jokio Loading apribojimo — išnaudoja visas Extra Attack ir Action Surge atakas.',
          },
          {
            itemId: 'hand-crossbow',
            roleTag: 'Alternatyva',
            reason: 'Tik su Crossbow Expert: panaikina Loading ir prideda Bonus Action šūvį.',
          },
          {
            itemId: 'bow-arrows',
            roleTag: 'Šaudmenys',
            reason: 'Su 2–3 šūviais per raundą strėlės tirpsta greitai — nešiokis bent 40 vnt.',
          },
          {
            itemId: 'quiver-saidakas',
            roleTag: 'Įranga',
            reason: 'Papildomas saidakas leidžia atskirti šarvamušes ir specialias strėles.',
          },
          {
            itemId: 'bow-case-lubje',
            roleTag: 'Įranga',
            reason: 'Būtinas profesionalaus šaulio apsauginis dėklas ilgiems žygiams.',
          },
        ],
      };
    }

    case 'Rogue': {
      if (tier === 'early') {
        return {
          tierTitle,
          instructorQuote:
            '„Šnipui nereikia dešimties šūvių — užtenka vieno, bet tikslaus į neapsaugotą šoną! Tau svarbiausia Sneak Attack, o Loading taisyklė tavęs beveik nestabdo.“',
          strategySummary:
            'Rogue neturi Extra Attack, tad vienas šūvis per ėjimą su Lengvuoju raginiu arbaletu (1d8) arba Totorišku lanku (1d6) idealiai paleidžia Sneak Attack. Jei nori taupyti arba šaudyti iš balno — Totoriškas lankas yra lengvesnis ir greitesnis.',
          watchOutNote:
            'Rogue neturi Martial weapons įgūdžio (išskyrus Vienarankį arbaletą), todėl Kukmedžio didysis lankas ir Sunkusis arbaletas tau NEPROFICIENT (prarastum Proficiency Bonus)!',
          items: [
            {
              itemId: 'light-horn-crossbow',
              roleTag: 'Pagrindinis',
              reason: 'Didžiausia galima bazinė žala (1d8) tavo klasei — Loading netrukdo, nes darai 1 šūvį.',
            },
            {
              itemId: 'tatar-bow',
              roleTag: 'Alternatyva',
              reason: 'Tylesnis, lengvesnis ir greičiau paruošiamas miškingoje vietovėje (1d6).',
            },
            {
              itemId: 'crossbow-bolts',
              roleTag: 'Šaudmenys',
              reason: '20 uosinių boltų lengvajam arbaletui.',
            },
            {
              itemId: 'quiver-saidakas',
              roleTag: 'Įranga',
              reason: 'Kabinamas prie juostos — netrukdo sėlinti.',
            },
          ],
        };
      }
      return {
        tierTitle,
        instructorQuote:
          '„Kai kaina nebegąsdina, pasiimk Vienarankį arbaletą po apsiaustu! O jei mėgsti tylą ir nuodus — pažiūrėk ir į pučiamąjį vamzdelį (jei turi jam įgūdį) arba laikykis raginės kušos.“',
        strategySummary:
          tier === 'midLow'
            ? '3–4 lygyje (ypač su Steady Aim taisykle iš Tasha’s arba Cunning Action: Hide) Lengvasis arbaletas ir Totoriškas lankas garantuoja stabilų Sneak Attack. Vienarankis arbaletas (75 GP) lengvai paslepiamas ir puikus su Crossbow Expert.'
            : 'Aukštesniame lygyje tavo žala kyla iš Sneak Attack kauliukų, todėl svarbiausia — pataikyti! Vienarankis arbaletas su Crossbow Expert duoda antrą šansą pataikyti (per Bonus Action), jei pirmas šūvis praskriejo pro šalį.',
        watchOutNote:
          'Jei perki Vienarankį arbaletą be Crossbow Expert, atmink jo trumpesnį nuotolį (30/120) — tolimam šaudymui vis tiek verta turėti Totorišką lanką arba Lengvąjį arbaletą.',
        items: [
          {
            itemId: 'hand-crossbow',
            roleTag: 'Pagrindinis',
            reason: 'Paslepiamas po apsiaustu; su Crossbow Expert suteikia antrą šansą Sneak Attack.',
          },
          {
            itemId: 'light-horn-crossbow',
            roleTag: 'Alternatyva',
            reason: 'Didesnis nuotolis (80/320) ir 1d8 žala snaiperio pozicijoms (ypač su Steady Aim).',
          },
          {
            itemId: 'crossbow-bolts',
            roleTag: 'Šaudmenys',
            reason: 'Tinka tiek Vienarankiam, tiek Lengvajam arbaletui!',
          },
          {
            itemId: 'quiver-saidakas',
            roleTag: 'Įranga',
            reason: 'Laiko boltus po ranka nebarškėdamas.',
          },
          {
            itemId: 'plumbata-dart',
            roleTag: 'Atsarginis',
            reason: 'Finesse ginklas — suveikia Sneak Attack net praradus arbaletą!',
          },
        ],
      };
    }

    case 'Barbarian':
    case 'Paladin': {
      const isBarb = classId === 'Barbarian';
      return {
        tierTitle,
        instructorQuote: isBarb
          ? '„Žinau, girių kary, kad labiau mėgsti kirvį! Bet kai paukštis skrenda aukštai ar kryžiuotis šaudo iš bokšto — be nuotolinio ginklo stovėsi tuščiomis rankomis.“'
          : '„Riteri, tavo Divine Smite veikia tik artimoje kovoje, bet kol pasieksi bėgantį priešą ar skraidančią pabaisą, geras lankas ar smiginys išgelbės garbę.“',
        strategySummary:
          tier === 'early'
            ? 'Tavo pagrindinė savybė dažniausiai yra Strength, o ne Dexterity. Svaidomieji smiginiai (Pliumbata / Dart) turi Finesse — juos gali mėtyti naudodamas savo aukštą STR! O tolimam atstumui (150/600) pravers Kukmedžio arba Totoriškas lankas.'
            : 'Nuo 5 lygio turi Extra Attack, todėl rimtesniam nuotoliniam šaudymui geriausiai tinka Kukmedžio didysis lankas (be Loading ribojimo), o vidutiniam atstumui su STR — sauja Pliumbata smiginių (tinka net laikant skydą!).',
        watchOutNote: isBarb
          ? 'Dėmesio: Barbarian Rage papildoma žala ir Reckless Attack veikia tik artimos kovos STR atakoms — tačiau pataikyti iš toli vis tiek padeda išlaikyti Rage aktyvų!'
          : 'Dėmesio: Paladin Divine Smite neveikia nuotolinėms atakoms, todėl šaudymą naudok kaip taktinę priemonę, kol priartėsi prie priešo.',
        items: [
          {
            itemId: 'plumbata-dart',
            roleTag: 'Pagrindinis',
            reason: 'Turi Finesse — mėtai naudodamas savo aukštą Strength, gali laikyti skydą kitoje rankoje!',
          },
          {
            itemId: tier === 'early' ? 'tatar-bow' : 'yew-longbow',
            roleTag: 'Alternatyva',
            reason:
              tier === 'early'
                ? 'Patikimas ir nebrangus atsarginis lankas skraidantiems ar tolimiems priešams.'
                : 'Ilgiausias 150/600 nuotolis ir veikia su Extra Attack, kai priešas nepasiekiamas pėsčiomis.',
          },
          {
            itemId: 'bow-arrows',
            roleTag: 'Šaudmenys',
            reason: 'Vieno ryšulio (20 vnt.) atsarginiam lankui užteks ilgam.',
          },
          {
            itemId: 'quiver-saidakas',
            roleTag: 'Įranga',
            reason: 'Tvarkingai prisisega prie kuprinės ar balno.',
          },
        ],
      };
    }

    case 'Monk': {
      return {
        tierTitle,
        instructorQuote:
          '„Kūlgrindų bėgikas greitas kaip vėjas! Tau tinka lengvas lankas ir smiginiai — o jei eini Kensei keliu, net kukmedžio lankas tavo rankose taps šventu įrankiu.“',
        strategySummary:
          tier === 'early'
            ? 'Monkas turi aukštą Dexterity ir Simple Weapons įgūdį. Totoriškas lankas (Shortbow) yra pagrindinis tavo nuotolinis ginklas, o Pliumbata smiginiai (Dart) veikia kaip Monk ginklai (jų žalos kauliukas kyla kartu su Martial Arts!).'
            : 'Nuo 5 lygio turi Extra Attack (o su Tasha’s Dedicated Weapon taisykle Totoriškas lankas gali naudoti tavo Martial Arts žalos kauliuką!). Jei esi Kensei Monk — būtinai imk Kukmedžio didįjį lanką.',
        watchOutNote:
          'Nepirk arbaleto: nuo 5 lygio Loading taisyklė sugadins tavo Extra Attack ir Ki-Fueled Attack pranašumus.',
        items: [
          {
            itemId: 'tatar-bow',
            roleTag: 'Pagrindinis',
            reason: 'Lengvas Simple lankas — veikia su aukštu DEX ir Extra Attack nuo 5 lygio.',
          },
          {
            itemId: 'plumbata-dart',
            roleTag: 'Atsarginis',
            reason: 'Skaitosi kaip nuotolinis ginklas su Finesse; idealu Kensei ar staigiam metimui bėgant.',
          },
          {
            itemId: 'bow-arrows',
            roleTag: 'Šaudmenys',
            reason: '20 strėlių ryšulys.',
          },
          {
            itemId: 'quiver-saidakas',
            roleTag: 'Įranga',
            reason: 'Lengvas saidakas netrukdo akrobatikai.',
          },
          ...(tier !== 'early'
            ? [
                {
                  itemId: 'bow-case-lubje',
                  roleTag: 'Įranga' as const,
                  reason: 'Saugos totorišką lanką bėgant per Žemaitijos pelkes.',
                },
              ]
            : []),
        ],
      };
    }

    case 'Bard': {
      return {
        tierTitle,
        instructorQuote:
          '„Dainius kovoje dažniau keri žodžiu nei geležimi, bet kai burtų lizdus reikia pataupyti — geras arbaletas ar lankas neleis likti be naudos!“',
        strategySummary:
          tier === 'early'
            ? '1–2 lygyje Bardų Vicious Mockery daro mažą žalą (1d4), todėl Lengvasis raginis arbaletas (1d8 + DEX) dažnai yra daug pavojingesnis! O jei turi 75 GP ir aukštą DEX, turi įgūdį net Vienarankiam arbaletui.'
            : 'Jei pasirinkai College of Valor (Extra Attack 6 l. + Martial weapons) — imk Kukmedžio didįjį lanką. Kitoms subklasėms (Lore, Eloquence, Glamour) Lengvasis ar Vienarankis arbaletas išlieka puiki alternatyva taupant burtus.',
        watchOutNote:
          'Atmink: dviejų rankų lanką ar arbaletą gali laikyti vienoje rankoje, kai kitoje rankoje groji instrumentu ar leidi burtą — abiejų rankų reikia tik pačiam šūviui!',
        items: [
          {
            itemId: tier === 'early' ? 'light-horn-crossbow' : 'hand-crossbow',
            roleTag: 'Pagrindinis',
            reason:
              tier === 'early'
                ? '1d8 + DEX žala pradžioje gerokai pranoksta smulkius burtus (Cantrips).'
                : 'Stilingas, po apsiaustu slepiamas ginklas, paliekantis kitą ranką laisvą dainiaus gestams.',
          },
          {
            itemId: 'tatar-bow',
            roleTag: 'Alternatyva',
            reason: 'Puikus lankas, jei dažnai jodinėji ar žaidi Swords/Valor dainių.',
          },
          {
            itemId: 'crossbow-bolts',
            roleTag: 'Šaudmenys',
            reason: '20 boltų arbaletui.',
          },
          {
            itemId: 'quiver-saidakas',
            roleTag: 'Įranga',
            reason: 'Tvarkingam šaudmenų nešiojimui.',
          },
        ],
      };
    }

    case 'Artificer': {
      return {
        tierTitle,
        instructorQuote:
          '„Oho, meistras išradėjas! Jei moki užkerėti ginklą Repeating Shot infuzija, tavo arbaletas šaudys be užtaisymo ir net be boltų — tam verta investuoti į geriausią kušą!“',
        strategySummary:
          tier === 'early'
            ? '1 lygyje Lengvasis raginis arbaletas (1d8) yra puikus paprastasis ginklas. Nuo 2 lygio atsiranda Repeating Shot infuzija (+1 atakai/žalai, panaikina Loading ir pati kuria šaudmenis!).'
            : 'Nuo 3–5 lygio (ypač Battle Smith su Extra Attack ir Martial weapons) Repeating Shot infuzija leidžia naudoti Sunkųjį apgulties arbaletą (1d10) arba Vienarankį arbaletą (su skydu kitoje rankoje!) be jokio Loading stabdžio!',
        watchOutNote:
          'Jei naudoji Repeating Shot ant Vienarankio arbaleto — gali kitoje rankoje laikyti skydą ir vis tiek šaudyti kiekvieną raundą be laisvos rankos užtaisymui!',
        items: [
          {
            itemId: tier === 'early' ? 'light-horn-crossbow' : 'heavy-siege-crossbow',
            roleTag: 'Pagrindinis',
            reason:
              tier === 'early'
                ? 'Tvirtas 1d8 arbaletas, kurį 2 lygyje iškart sustiprinsi Repeating Shot infuzija.'
                : 'Battle Smith su Repeating Shot gauna 1d10+1 žalą be Loading ribojimo!',
          },
          {
            itemId: 'hand-crossbow',
            roleTag: 'Alternatyva',
            reason: 'Su Repeating Shot leidžia vienoje rankoje šaudyti, o kitoje laikyti skydą!',
          },
          {
            itemId: 'crossbow-bolts',
            roleTag: 'Šaudmenys',
            reason: 'Atsarginiai boltai, jei infuziją laikinai perkeltum kitam daiktui.',
          },
        ],
      };
    }

    case 'Cleric':
    case 'Warlock': {
      const isWarlock = classId === 'Warlock';
      return {
        tierTitle,
        instructorQuote: isWarlock
          ? '„Tavo Eldritch Blast dažniausiai pranoks paprastą strėlę — nebent sudarei Pact of the Blade sandėrį su Improved Pact Weapon. Tuomet geras lankas pravers!“'
          : '„Vaidila, šventoji ugnis galinga, bet 1–4 lygyje raginis arbaletas dažnai taiklesnis už burtą — o jei tarnauji Perkūnui (Tempest) ar Karui (War), valdai ir didįjį kukmedžio lanką.“',
        strategySummary:
          tier === 'early'
            ? '1–4 lygyje (kol Cantrips dar nepadvigubėjo ties 5 lygiu) Lengvasis raginis arbaletas (1d8 + DEX) yra labai patikimas, o jei nenori leisti 25 auksinų — pigi Odinė svaidyklė (1 grašis) leidžia nepadėti skydo.'
            : isWarlock
            ? 'Nuo 5 lygio Eldritch Blast šauna 2+ spinduliais ir tampa pagrindine nuotoline ataka. Šaudyklos ginklo reikia tik Hexblade / Pact of the Blade kovotojui (tada Kukmedžio lankas su Eldritch Smite!).'
            : 'Nuo 5 lygio tavo Cantrips (Sacred Flame, Toll the Dead) daro po 2 kauliukus žalos ir dažnai lenkia paprastą arbaletą. Nebent esi War/Tempest Cleric su aukštu DEX — tada verta turėti atsarginį Kukmedžio lanką ar Odinę svaidyklę.',
        watchOutNote:
          'Jei rankoje laikai skydą su šventu simboliu, dviejų rankų arbaleto negalėsi iššauti nenusiėmęs skydo — tada geriau rinkis Odinę svaidyklę arba Pliumbatas!',
        items: [
          {
            itemId: tier === 'early' ? 'light-horn-crossbow' : 'leather-sling',
            roleTag: 'Pagrindinis',
            reason:
              tier === 'early'
                ? '1d8 + DEX žala pradžioje itin naudinga, kai burtų lizdai dar brangūs.'
                : 'Kainuoja tik 1 grašį, užima mažai vietos — puiki atsarga zonose be magijos (Antimagic) ar taupant burtus.',
          },
          {
            itemId: tier === 'early' ? 'crossbow-bolts' : 'sling-bullets',
            roleTag: 'Šaudmenys',
            reason:
              tier === 'early'
                ? '20 boltų lengvajam arbaletui.'
                : '20 lietų švinukų vos už 4 denarus — daro bludgeoning žalą (efektyvu prieš skeletus!).',
          },
          ...(tier !== 'early'
            ? [
                {
                  itemId: 'yew-longbow',
                  roleTag: 'Alternatyva' as const,
                  reason: isWarlock
                    ? 'Tik Pact of the Blade + Improved Pact Weapon (ar Hexblade) šauliams.'
                    : 'Tik Tempest / War domeno vaidiloms, turintiems Martial weapons įgūdį.',
                },
              ]
            : []),
        ],
      };
    }

    case 'Druid': {
      return {
        tierTitle,
        instructorQuote:
          '„Girių žyniai retai ima geležinius arbaletus, bet odinė svaidyklė su užkerėtu akmeniu (Magic Stone) — senas ir išmintingas mūsų protėvių triukas!“',
        strategySummary:
          'Druidai turi įgūdį tik Odinei svaidyklei (Sling) ir Svaidomiesiems smiginiams (Dart). Didžiausias slaptas ginklas: jei moki Magic Stone cantrip’ą, užkerėtus akmenukus gali svaidyti iš Odinės svaidyklės naudodamas savo Wisdom (WIS) modifikatorių ir padidindamas nuotolį iki 120 pėdų!',
        watchOutNote:
          'Druidai neturi įgūdžio nei lankams, nei arbaletams — nešvaistyk auksinų ginklams, su kuriais negali pridėti Proficiency Bonus.',
        items: [
          {
            itemId: 'leather-sling',
            roleTag: 'Pagrindinis',
            reason: '1 grašis; idealiai veikia su Magic Stone burtu (WIS ataka + 1d6 + WIS žala iš toli!) ir tinka laikant skydą.',
          },
          {
            itemId: 'sling-bullets',
            roleTag: 'Šaudmenys',
            reason: '20 švinukų ar glotnių akmenukų už 4 denarus.',
          },
          {
            itemId: 'plumbata-dart',
            roleTag: 'Atsarginis',
            reason: 'Pigi atsarga (5 CP) tyliam metimui, kai nenori naudoti magijos.',
          },
        ],
      };
    }

    case 'Wizard':
    case 'Sorcerer': {
      return {
        tierTitle,
        instructorQuote:
          '„Burtininke, tavo tikrasis lankas — ugnies žaibai ir kerai! Bet kol esi jaunas arba kai priešo burtai gesina magiją, raginis arbaletas ar paprasta svaidyklė gali išgelbėti kailį.“',
        strategySummary:
          tier === 'early'
            ? '1–4 lygyje (jei turi bent +2 DEX) Lengvasis raginis arbaletas (1d8 + DEX) dažnai vidutiniškai padaro daugiau žalos nei Fire Bolt (1d10 be modifikatoriaus)! Jei taupai auksinius burtų rašalui — paimk Odinę svaidyklę (1 SP) arba kelis Pliumbata smiginius.'
            : 'Nuo 5 lygio tavo Cantrips (Fire Bolt 2d10, Ray of Frost 2d8) užtikrintai pranoksta bet kokį paprastą ginklą. Brangių lankų nepirk — užtenka pigios Odinės svaidyklės (1 SP) atsargai nuo magijai atsparių priešų ar tylos burto (Silence).',
        watchOutNote:
          'Wizard ir Sorcerer moka valdyti tik Smiginius (Dart), Svaidyklę (Sling) ir Lengvąjį arbaletą (Light Crossbow). Lankams įgūdžio neturi!',
        items:
          tier === 'early'
            ? [
                {
                  itemId: 'light-horn-crossbow',
                  roleTag: 'Pagrindinis',
                  reason: 'Jei turi gerą DEX (+2/+3), 1–4 lygyje 1d8+DEX yra stabilesnis už Cantrips.',
                },
                {
                  itemId: 'crossbow-bolts',
                  roleTag: 'Šaudmenys',
                  reason: '20 boltų lengvajam arbaletui.',
                },
                {
                  itemId: 'leather-sling',
                  roleTag: 'Alternatyva',
                  reason: 'Jei taupai pinigus burtų užrašymui — kainuoja tik 1 grašį!',
                },
              ]
            : [
                {
                  itemId: 'leather-sling',
                  roleTag: 'Atsarginis',
                  reason: 'Vos 1 grašis — pravers Antimagic lauke, tyloje arba norint numušti degantį žibintą be burtų.',
                },
                {
                  itemId: 'sling-bullets',
                  roleTag: 'Šaudmenys',
                  reason: '4 denarai už 20 rutuliukų — beveik nieko nesveria.',
                },
                {
                  itemId: 'plumbata-dart',
                  roleTag: 'Alternatyva',
                  reason: '5 denarai už vienetą — patogu išmesti viena ranka nepaleidžiant burtų lazdos.',
                },
              ],
      };
    }
  }
}
