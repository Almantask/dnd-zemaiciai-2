import { GeneralShopCategory, GeneralShopItem } from '../types';

export const GENERAL_SHOP_MERCHANT = {
  name: 'Pirklys Vykintas',
  role: 'Svirno šeimininkas ir Hanzos krautuvininkas',
  shopName: 'Svirnas',
  shopSubtitle: 'Pirklio klėtis · Kelionės įranga, įrankiai ir Hanzos importas',
  greeting:
    'Sveikas pravėręs Svirno duris! Čia rasi viską, ko reikia žygiui per Žemaitijos girias, pelkes ir požemius — nuo paprastos beržo tošies kuprinės ir dervuoto deglo iki Hanzos pirklių atplukdytų stiklinių butelių, svarstyklių ir žiūronų. Sakyk, ko ieškai, arba apsižvalgyk po klėtį!',
  hotspot: {
    x: 68,
    y: 39,
    width: 10,
    height: 24,
  },
};

export const GENERAL_SHOP_CATEGORIES: GeneralShopCategory[] = [
  {
    id: 'containers',
    numberLabel: '1',
    title: 'Kuprinės, talpos ir indai',
    shortTitle: 'Talpos ir indai',
    intro:
      'Kiekvienas žygis prasideda nuo to, kur susidėsi atsargas ir vandenį. Nuo vietinių tošinių krepšių bei kaustytų skrynių iki retų Hanzos stiklo butelių.',
  },
  {
    id: 'lighting',
    numberLabel: '2',
    title: 'Apšvietimas ir ugnis',
    shortTitle: 'Apšvietimas',
    intro:
      'Tamsioje girioje ar po piliakalnio rūsiais be ugnies toli nenueisi. Čia sudėti dervuoti deglai, vaško žvakės, skiltuvės, lajaus lempos ir degus sėmenų aliejus.',
  },
  {
    id: 'camping',
    numberLabel: '3',
    title: 'Stovyklavimas, virvės ir žygio įranga',
    shortTitle: 'Stovyklavimas',
    intro:
      'Viskas nakvynei po atviru dangumi, kopimui į medžius ar uolas, upių žvejybai ir žvėrių medžioklei Žemaitijos pasienyje.',
  },
  {
    id: 'tools',
    numberLabel: '4',
    title: 'Darbo įrankiai, geležies dirbiniai ir užraktai',
    shortTitle: 'Įrankiai ir geležis',
    intro:
      'Tvirta vietinių kalvių geležis ir uosio mediena: laužtuvai, kastuvai, spynos, grandinės, spąstai persekiotojams ir patikima 3 metrų kartis kūlgrindoms tikrinti.',
  },
  {
    id: 'hanseatic',
    numberLabel: '5',
    title: 'Raštvedyba, pirklių ir prabangos prekės (Hanzos importas)',
    shortTitle: 'Hanzos importas',
    intro:
      'Retos ir brangios prekės, atkeliaujančios per Nemuną iš Dancigo, Rygos ir Liubeko Hanzos pirklių sandėlių: pergamentas, ąžuolo gumbų rašalas, svarstyklės ir optikos stebuklai.',
  },
];

export const GENERAL_SHOP_ITEMS: GeneralShopItem[] = [
  // =========================================================================
  // 1. KUPRINĖS, TALPOS IR INDAI (9 prekės)
  // =========================================================================
  {
    id: 'backpack',
    category: 'containers',
    name: 'Tošinis krepšys / Kašikas',
    dndTerm: 'Backpack',
    price: '2 auksinai (2 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Tvirtas kelioninis krepšys, nupintas iš dvigubos beržo tošies ir apsiūtas vaškuota oda su plačiais pečių diržais. Atsparus drėgmei ir lengvai taisomas žygyje.',
    mechanicalRule:
      'Talpa: 1 kubinė pėda arba iki 30 lb. (~13,5 kg) įrangos. Prie išorinių dirželių galima papildomai pririšti kailinį guolį ir virvės ritinį.',
    visualDescription:
      'Rudas odos ir pintos tošies krepšys su žalvarinėmis sagtimis ir šoninėmis kišenėlėmis, stovintis ant lentinių svirno grindų šalia skrynių.',
    shopkeeperComment:
      '„Be gero kašiko toli nenueisi — šitas beržo tošimi sutvirtintas, tad net pelkės rūkas duonos nesudrėkins!“',
    whenToUse:
      'Būtiniausia kiekvieno nuotykių ieškotojo kuprinė daiktams, daviniams, virvėms ir rastiems lobiams nešti.',
    sceneHotspot: {
      x: 25,
      y: 67,
      width: 8.5,
      height: 16,
      label: 'Tošinis krepšys',
    },
  },
  {
    id: 'chest',
    category: 'containers',
    name: 'Kaustyta skrynia',
    dndTerm: 'Chest',
    price: '5 auksinai (5 GP)',
    weight: '25 lb. (~11,3 kg)',
    description:
      'Ąžuolinė kelioninė ar namų skrynia, perrišta kaltomis geležies juostomis, su ąsomis šonuose ir kilpa kalvio spynai užkabinti.',
    mechanicalRule:
      'Talpa: 12 kubinių pėdų arba iki 300 lb. (~136 kg) įrangos. Turi užrakto kilpą (kalvio spyna perkama atskirai).',
    visualDescription:
      'Masyvi, tamsaus medžio skrynia su lenktu dangčiu, kniedytais geležies apkaustais ir storomis šoninėmis rankenomis.',
    shopkeeperComment:
      '„Jei vežiesi sidabro kapas ar retus rankraščius vežime — dėk į kaustytą skrynią ir užsek gera spyna. Tokios kirviu lengvai nesukaposi.“',
    whenToUse:
      'Skirta stovyklai, vežimui, laivui ar namų saugyklai, kai reikia saugiai laikyti sunkų grobį ar atsargas.',
    sceneHotspot: {
      x: 34,
      y: 67,
      width: 9,
      height: 14,
      label: 'Kaustyta skrynia',
    },
  },
  {
    id: 'waterskin',
    category: 'containers',
    name: 'Odinė gertuvė (Pūslė)',
    dndTerm: 'Waterskin',
    price: '2 grašiai (2 SP)',
    weight: '5 lb. pilna (~2,3 kg)',
    description:
      'Iš išdirbtos ožkos odos ar jaučio pūslės pasiūta ir bičių vašku iš vidaus išlieta gertuvė su mediniu kamščiu ir dirželiu per petį.',
    mechanicalRule:
      'Talpa: 4 pintos (~1,9 litro / pusė galono) vandens ar kito skysčio. Vidutiniam veikėjui per dieną reikia 1 galono (2 pilnų gertuvių) vandens, karštyje — dvigubai.',
    visualDescription:
      'Lašo formos tamsiai ruda odinė gertuvė, kabanti ant sienos kablio prie pat atvirų svirno durų.',
    shopkeeperComment:
      '„Vidus švariu vašku išlietas, tad vanduo neatsiduoda oda. Pasiimk dvi, jei trauki toli nuo šaltinių!“',
    whenToUse:
      'Būtina kiekvienam keliautojui išvengti išsekimo (Exhaustion) dėl troškulio ilguose žygiuose.',
    sceneHotspot: {
      x: 2,
      y: 30,
      width: 7.5,
      height: 22,
      label: 'Odinė gertuvė',
    },
  },
  {
    id: 'jug-or-pitcher',
    category: 'containers',
    name: 'Molinis ąsotis',
    dndTerm: 'Jug or pitcher',
    price: '2 denarai (2 CP)',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Vietinio puodžiaus žiestas ir krosnyje išdegtas molinis ąsotis su ąsa ir siauresniu kakleliu vandeniui, girai, midui ar aliejui laikyti.',
    mechanicalRule:
      'Talpa: 1 galonas (~3,8 litro) skysčio. Sunkus ir trapus, bet itin pigus būdas laikyti skysčių atsargas stovykloje ar vežime.',
    visualDescription:
      'Rausvai rusvo degto molio ąsotis su plačiu pilvu ir sukamu šiaudiniu arba mediniu kamščiu ant lentynos.',
    shopkeeperComment:
      '„Du denarai — pigiau nei duonos kepalas! Tik nemėtyk ant akmenų, nes molis kalavijui ne draugas.“',
    whenToUse:
      'Patogu stovyklavietėje, vežime ar smuklėje didesniam kiekiui vandens, alaus ar sėmenų aliejaus gabenti.',
    sceneHotspot: {
      x: 59,
      y: 27.5,
      width: 4.5,
      height: 8.5,
      label: 'Molinis ąsotis',
      labelAlign: 'top',
    },
  },
  {
    id: 'flask-or-tankard',
    category: 'containers',
    name: 'Bokalas / Plokščia gertuvė',
    dndTerm: 'Flask or tankard',
    price: '2 denarai (2 CP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Medinis liepos šulelių bokalas arba maža plokščia kelioninė gertuvė iš alavo ar kietos odos, telpanti prie diržo arba užantyje.',
    mechanicalRule:
      'Talpa: 1 pinta (~0,47 litro) skysčio. Tinka gėrimams, aliejui, degutui arba šventintam vandeniui laikyti.',
    visualDescription:
      'Šviesaus medžio bokalas su žievės lankeliais arba nedidelė plokščia gertuvė su kamštiniu uždoriu.',
    shopkeeperComment:
      '„Geras bokalas praverčia ir prie laužo, ir užeigoje — o plokščią gertuvę patogu už diržo užsikišti stipresniam lašui.“',
    whenToUse:
      'Kasdieniams gėrimams, nedidelėms skysčių porcijoms arba kaip paprasta talpa aliejui ir nuovirams.',
    sceneHotspot: {
      x: 6.5,
      y: 78,
      width: 4.5,
      height: 8,
      label: 'Bokalas',
      labelAlign: 'top',
    },
  },
  {
    id: 'vial',
    category: 'containers',
    name: 'Molinis ar raginis buteliukas',
    dndTerm: 'Vial',
    price: '1 auksinas (1 GP)',
    weight: '— (nereikšmingas)',
    description:
      'Mažas, sandariai užkemšamas glazūruoto molio, išskobto rago arba storo stiklo flakonėlis su vaškuotu kamščiu brangiems skysčiams.',
    mechanicalRule:
      'Talpa: 4 uncijos (~120 ml) skysčio. Standartinė talpa eliksyrams, nuodams, rūgščiai, žolelių antpilams ar šventam vandeniui.',
    visualDescription:
      'Delno dydžio tvirtas raginis arba glazūruotas buteliukas su sandariu kamščiu ir virvele pakabinimui ant kaklo ar diržo.',
    shopkeeperComment:
      '„Jei susidursi su pelkių gyvate ar rasi žynės viralą — be sandaraus buteliuko nė lašo neparsineši.“',
    whenToUse:
      'Nepakeičiamas alchemikams, žolininkams, šnipams (nuodams) ir visiems, renkantiems retus skysčius ar eliksyrus.',
    sceneHotspot: {
      x: 63.5,
      y: 27.5,
      width: 6,
      height: 8,
      label: 'Raginis buteliukas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'glass-bottle',
    category: 'containers',
    name: 'Hanzos stiklo butelis',
    dndTerm: 'Bottle, glass',
    price: '2 auksinai (2 GP)',
    weight: '2 lb. (~0,9 kg)',
    description:
      'Žalsvo miško stiklo (Waldglas) pūstas butelis, atplukdytas Hanzos pirklių laivais. Permatomas, nesugeria kvapų ir tinka net aštrioms medžiagoms.',
    mechanicalRule:
      'Talpa: 1½ pintos (~0,7 litro) skysčio. Sandarus ir chemiškai neutralus; duždamas gali sukelti triukšmą ar išlieti turinį.',
    visualDescription:
      'Skaidraus žalsvo stiklo buteliai ilgu kakleliu, rikiuojami ant svirno prekystalio ir lentynų šalia žvakių.',
    shopkeeperComment:
      '„Tikras Hanzos stiklas iš Liubeko! Nei kvapo nepalieka, nei rūgštis jo graužia — tik įvyniok į vilną, kad krepšyje nesudužtų.“',
    whenToUse:
      'Kai reikia matyti skysčio spalvą, laikyti vyną, eliksyrus, alchemijos tirpalus arba siųsti žinutę upe.',
    sceneHotspot: {
      x: 78.2,
      y: 52.5,
      width: 6.5,
      height: 14.5,
      label: 'Hanzos stiklo buteliai',
      labelAlign: 'center',
    },
  },
  {
    id: 'iron-pot',
    category: 'containers',
    name: 'Geležinis katilas',
    dndTerm: 'Pot, iron',
    price: '2 auksinai (2 GP)',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Storasienis kalvio nukaltas arba lietas geležinis katilas su lanku pakabinimui virš stovyklos laužo ir trimis trumpomis kojelėmis.',
    mechanicalRule:
      'Talpa: 1 galonas (~3,8 litro). Leidžia virti sriubas, košes, virinti pelkių vandenį ir ruošti žolelių nuovirus (kartais praverčia ir kaip skydas nuo krintančių akmenų).',
    visualDescription:
      'Juodas, aprūkęs apvalus geležinis katilas su storomis ąsomis, stovintis ant medinės dėžės svirno gilumoje.',
    shopkeeperComment:
      '„Šiltas viralas po žygio per lietų atstoja pusę gydytojo! Šitas katilas tarnaus ir tavo anūkams.“',
    whenToUse:
      'Grupės stovyklavietei, šiltam maistui ruošti, užterštam vandeniui virinti bei alchemijos ar žolelių nuovirams virti.',
    sceneHotspot: {
      x: 36,
      y: 52,
      width: 6.5,
      height: 10,
      label: 'Geležinis katilas',
      labelAlign: 'top',
    },
  },
  {
    id: 'mess-kit',
    category: 'containers',
    name: 'Kelioninis dubuo ir šaukštas',
    dndTerm: 'Mess kit',
    price: '2 grašiai (2 SP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Kompaktiškas keliautojo valgymo rinkinys: dvi susispaudžiančios skardinės ar medinės lėkštės-dubenėliai, puodelis ir drožtas šaukštas su peiliuku.',
    mechanicalRule:
      'Susideda į vieną kompaktišką dėžutę (1 lb.): viena pusė tinka kaip nedidelė keptuvė virš žarijų, kita — kaip dubuo ar lėkštė.',
    visualDescription:
      'Nedidelis medinis dubuo su drožtu šaukštu ir suveržiama skardine dėžute ant pirklio prekystalio.',
    shopkeeperComment:
      '„Vos du grašiai, o nereikės košės iš saujos srėbti. Susideda gražiai ir beveik nieko nesveria.“',
    whenToUse:
      'Asmeniniam valgymui ir maisto pašildymui žygiuose, kai grupė nesineša sunkaus geležinio katilo.',
    sceneHotspot: {
      x: 71.2,
      y: 61.5,
      width: 5,
      height: 6.5,
      label: 'Dubuo ir šaukštas',
      labelAlign: 'bottom',
    },
  },

  // =========================================================================
  // 2. APŠVIETIMAS IR UGNIS (5 prekės)
  // =========================================================================
  {
    id: 'torch',
    category: 'lighting',
    name: 'Dervuotas deglas / Balana',
    dndTerm: 'Torch',
    price: '1 denaras (1 CP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Pušies sakais ir degutu įmirkyta pakulų gniūžtė ant kieto medinio koto arba ryšulėlis dervingų balanų. Dega ryškiai net vėjuotą naktį.',
    mechanicalRule:
      'Dega 1 valandą. Skleidžia ryškią šviesą (Bright Light) 20 pėdų spinduliu ir prieblandą (Dim Light) dar 20 pėdų. Artimoje kovoje (melee attack) degančiu deglu padaro 1 ugnies (fire) žalos.',
    visualDescription:
      'Geležiniuose laikikliuose ant rąstinės sienos spragsintys dervuoti deglai, skleidžiantys šiltą oranžinę liepsną.',
    shopkeeperComment:
      '„Vienas denaras už deglą — imk bent penkis! Ir tamsą išsklaido, ir vilką ar voratinklį greitai atbaido.“',
    whenToUse:
      'Pigiausias ir patikimiausias šviesos šaltinis požemiuose, naktiniuose žygiuose ir norint greitai uždegti alyvą ar voratinklius.',
    sceneHotspot: {
      x: 44.5,
      y: 35,
      width: 4.5,
      height: 14,
      label: 'Dervuotas deglas',
      labelAbove: true,
    },
  },
  {
    id: 'candle',
    category: 'lighting',
    name: 'Vaško arba lajaus žvakė',
    dndTerm: 'Candle',
    price: '1 denaras (1 CP)',
    weight: '— (nereikšmingas)',
    description:
      'Nulietos bičių vaško arba gyvulinio lajaus žvakės su lininiu dagčiu. Bičių vaško žvakės kvepia medumi ir mažiau rūksta.',
    mechanicalRule:
      'Dega 1 valandą. Skleidžia ryškią šviesą (Bright Light) 5 pėdų spinduliu ir prieblandą (Dim Light) dar 5 pėdų spinduliu.',
    visualDescription:
      'Šviesios vaško žvakės su nuvarvėjusiu vašku, degančios ant pirklio prekystalio ir lentynos krašto.',
    shopkeeperComment:
      '„Skaitymui prie palapinės ar slaptam ženklui lange — geriau nei deglas, nes neišduoda iš pusės mylios.“',
    whenToUse:
      'Slaptam apšvietimui, ritualams, laiko matavimui (1 valanda), antspaudų vaškui lydyti ir skersvėjams požemiuose tikrinti.',
    sceneHotspot: {
      x: 79,
      y: 25.5,
      width: 6,
      height: 8,
      label: 'Vaško žvakės',
      labelAlign: 'top',
    },
  },
  {
    id: 'tinderbox',
    category: 'lighting',
    name: 'Skiltuvė',
    dndTerm: 'Tinderbox',
    price: '5 grašiai (5 SP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Nedidelė medinė ar odinė dėžutė su titnago akmeniu, kalvio skiltuvu ir sausos pinties (kempinės) gabalėliais ugniai įskelti.',
    mechanicalRule:
      'Deglui ar kitam atviram kurui uždegti reikia 1 veiksmo (Action). Bet kokiai kitai ugniai (pvz., stovyklos laužui) įkurti užtrunka 1 minutę.',
    visualDescription:
      'Plokščia odinė dėžutė su lenktu plieniniu skiltuvu, aštriu titnagu ir sausu kempinės ryšulėliu viduje.',
    shopkeeperComment:
      '„Kokia nauda iš dešimties deglų, jei neturi kuo jų uždegti? Laikyk skiltuvę sausai užantyje — tai pirmoji keliautojo taisyklė.“',
    whenToUse:
      'Privalomas įrankis ugniai įkurti, jei grupėje nėra burtininko su ugnies burtais (arba nenorima atskleisti magijos).',
    sceneHotspot: {
      x: 50.5,
      y: 92,
      width: 5.5,
      height: 7.5,
      label: 'Skiltuvė',
      labelAlign: 'center',
    },
  },
  {
    id: 'lamp',
    category: 'lighting',
    name: 'Molinė lajaus lempa',
    dndTerm: 'Lamp',
    price: '5 grašiai (5 SP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Glazūruoto molio arba žalvarinė spingsulė su snapeliu lininiam dagčiui ir rankenėle. Dega daug ilgiau už deglą ir mažiau dūmija.',
    mechanicalRule:
      'Skleidžia ryškią šviesą (Bright Light) 15 pėdų spinduliu ir prieblandą (Dim Light) dar 30 pėdų. Vienas indelis aliejaus (1 pinta) dega net 6 valandas.',
    visualDescription:
      'Stiklu pridengta aliejinė lempa su šilta liepsna, stovinti ant dešiniosios lentynos prie pat lango.',
    shopkeeperComment:
      '„Viena pilna pinta aliejaus — ir visa naktis šviesi! Puikiai tinka stovyklos sargybai ar ilgam landžiojimui po rūsius.“',
    whenToUse:
      'Ilgiems naktiniams budėjimams ir požemių tyrinėjimui, kai reikia 6 valandų pastovios šviesos ir 45 pėdų bendro matomumo.',
    sceneHotspot: {
      x: 82,
      y: 35,
      width: 5,
      height: 12,
      label: 'Lajaus lempa',
      labelAlign: 'top',
    },
  },
  {
    id: 'oil-flask',
    category: 'lighting',
    name: 'Sėmenų aliejus / Degutas (indelis)',
    dndTerm: 'Oil (flask)',
    price: '1 grašis (1 SP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Pintos talpos molinis ar stiklinis indelis spaudžiamo linų sėmenų aliejaus arba skysto beržo deguto — tinka ir lempoms, ir kovinei ugniai.',
    mechanicalRule:
      'Veiksmu (Action) gali apliesti būtybę per 5 pėdas arba mesti iki 20 pėdų (improvizuota ataka, dūžta atsitrenkus). Pataikius taikinys apliestas 1 min.: gavęs ugnies žalos, papildomai patiria +5 fire žalos. Išpylus ant 5×5 pėd. ploto ir uždegus, dega 2 raundus (5 fire žalos įžengus ar baigus ėjimą). Taip pat degina lempą 6 val.',
    visualDescription:
      'Tamsus, kamščiu ir vašku užsandarintas indelis su tirštu auksiniu sėmenų aliejumi ir deguto kvapu.',
    shopkeeperComment:
      '„Ir lempai, ir girgždančioms durims sutepti, o jei į akis puola trolis — aptaškai aliejumi ir brūkšteli deglu!“',
    whenToUse:
      'Kuras lempoms, durų vyriams nutildyti, taip pat itin efektyvus taktinis kovos derinys su ugnies burtais ar deglu.',
    sceneHotspot: {
      x: 74.8,
      y: 37.5,
      width: 6.2,
      height: 8.5,
      label: 'Sėmenų aliejus',
      labelAlign: 'bottom',
    },
  },

  // =========================================================================
  // 3. STOVYKLAVIMAS, VIRVĖS IR ŽYGIO ĮRANGA (10 prekės)
  // =========================================================================
  {
    id: 'bedroll',
    category: 'camping',
    name: 'Kailinis guolis',
    dndTerm: 'Bedroll',
    price: '1 auksinas (1 GP)',
    weight: '7 lb. (~3,2 kg)',
    description:
      'Suvyniojamas avikailio ir tankaus lininio audeklo guolis, surišamas odiniais diržais. Sulaiko žemės šaltį ir rytinę rasą.',
    mechanicalRule:
      'Užtikrina patogų ir šiltą ilgąjį poilsį (Long Rest) lauke. Padeda išvengti šalčio sukeliamo išsekimo (Extreme Cold) kartu su šiltais drabužiais.',
    visualDescription:
      'Stori, diržais suveržti šviesaus kailio ir vilnos ritiniai, sukrauti ant medinių dėžių abiejose svirno pusėse.',
    shopkeeperComment:
      '„Žemaitijos naktys net vasarą žvarbios — kas miega ant plikos žemės, tas ryte kaulus kaip senis trina.“',
    whenToUse:
      'Būtinas kiekvienam veikėjui žygiuose, kai nakvojama miške, pakelėje ar požemio stovykloje.',
    sceneHotspot: {
      x: 81.5,
      y: 69,
      width: 12,
      height: 12,
      label: 'Kailinis guolis',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'blanket',
    category: 'camping',
    name: 'Stora vilnonė gūnia',
    dndTerm: 'Blanket',
    price: '5 grašiai (5 SP)',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Tankiai austa, vėliniu suvelta šiurkščios avių vilnos gūnia. Šildo net šiek tiek sudrėkusi ir tinka tiek miegui, tiek kaip apsiaustas ar uždangalas.',
    mechanicalRule:
      'Suteikia papildomą apsaugą nuo šalčio (kartu su guoliu). Kūrybiškai tinka sužeistajam nešti, liepsnai užgesinti ar šviesai uždengti.',
    visualDescription:
      'Sunkus, šiltas pilkšvai rudos vilnos audeklo ritinys, tvarkingai sulankstytas ant kairiosios dėžės.',
    shopkeeperComment:
      '„Tikra kaimo vilna — vėjas nepraėina, o prireikus ir laužo kibirkštį uždengsi, ir sužeistą draugą ant karties parneši.“',
    whenToUse:
      'Šaltoms naktims, sargybai, stovyklos užmaskavimui ar greitam ugnies gesinimui.',
    sceneHotspot: {
      x: 28,
      y: 54.5,
      width: 8.5,
      height: 9.5,
      label: 'Vilnonė gūnia',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'tent-two-person',
    category: 'camping',
    name: 'Lininė palapinė (dviem)',
    dndTerm: 'Tent, two-person',
    price: '2 auksinai (2 GP)',
    weight: '20 lb. (~9 kg)',
    description:
      'Paprasta, tvirta dvivietė stovyklos palapinė iš vaškuotos lininės drobės su atotampomis ir mediniais kuoliukais.',
    mechanicalRule:
      'Paprastas nešiojamas prieglobstis, kuriame patogiai išsimiega du vidutinio dydžio (Medium) veikėjai. Apsaugo nuo lietaus, vėjo ir rasos.',
    visualDescription:
      'Sunkus šviesios drobės ryšulys su mediniais kuoliukais ir lininėmis virvėmis stovyklos įrangos kampe.',
    shopkeeperComment:
      '„Dviem vyrams po stogu — sausai ir šiltai! Jei keliaujate keturiese, imkite dvi, arba kraukite ant žemaituko balno.“',
    whenToUse:
      'Daugiadieniams žygiams lietingu ar vėjuotu oru, kad grupė galėtų pilnai pailsėti (Long Rest) be nuostolių.',
  },
  {
    id: 'rope-hempen',
    category: 'camping',
    name: 'Kanapinė arba karnos virvė (15 m)',
    dndTerm: 'Rope, hempen (50 ft)',
    price: '1 auksinas (1 GP)',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Penkiasdešimties pėdų (~15 metrų) ilgio stora, iš kanapių pluošto arba liepos karnos susukta virvė, atlaikanti sunkaus kario svorį.',
    mechanicalRule:
      'Ilgis: 50 pėdų (~15 m). Turi 2 HP ir gali būti nutraukta sėkmingu DC 17 Strength (Jėgos) patikrinimu.',
    visualDescription:
      'Dideli, tvirtai suvyti šiurkščios kanapinės virvės ritiniai, kabantys ant sijų palubėje ir sienos kairėje.',
    shopkeeperComment:
      '„Keliautojas be virvės — kaip kalvis be replių! Kas kartą kas nors įkrenta į duobę ar reikia belaisvį surišti.“',
    whenToUse:
      'Universalus nuotykių įrankis: kopimui, leidimuisi į šulinius, belaisviams surišti, kroviniams kelti ir persikėlimui per sraunias upes.',
    sceneHotspot: {
      x: 31,
      y: 9,
      width: 11,
      height: 17,
      label: 'Kanapinė virvė',
    },
  },
  {
    id: 'climbers-kit',
    category: 'camping',
    name: 'Drevininko (kopimo) įrankiai – Geinys',
    dndTerm: "Climber's kit",
    price: '25 auksinai (25 GP)',
    weight: '12 lb. (~5,4 kg)',
    description:
      'Žemaitijos drevininkų ir bokštų statytojų kopimo įranga: geinys (specialūs diržai ir apraišai), geležiniai kopimo nagai batams, pirštinės ir tvirtinimo pleištai.',
    mechanicalRule:
      'Veiksmu (Action) gali prisitvirtinti (anchor) prie uolos, sienos ar medžio. Prisitvirtinęs negali nukristi toliau nei 25 pėdas nuo tvirtinimo taško ir negali lipti toliau nei 25 pėdas jo neatsegęs.',
    visualDescription:
      'Odinis kopimo diržas (geinys) su geležiniais kabliais, dygliuotais batų apkaustais ir storomis odinėmis pirštinėmis.',
    shopkeeperComment:
      '„Mūsų drevininkai su tokiu geiniu į aukščiausias pušis medaus kopinėti lipa — o tau padės ant pilies sienos ar skardžio nesusitrenkti!“',
    whenToUse:
      'Kopiant į stačius šlaitus, piliakalnius, bokštų sienas ar leidžiantis į gilius požemių tarpeklius, kad kritimas nebūtų mirtinas.',
    sceneHotspot: {
      x: 32,
      y: 37,
      width: 6.5,
      height: 15,
      label: 'Kopimo įrankiai',
      labelAlign: 'top',
    },
  },
  {
    id: 'grappling-hook',
    category: 'camping',
    name: 'Geležinis kablys („Katė“)',
    dndTerm: 'Grappling hook',
    price: '2 auksinai (2 GP)',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Trijų arba keturių lenktų kaltos geležies nagų kablys su žiedu virvei pririšti — vadinamas „kate“ dėl gebėjimo įsikibti į medį ar mūrą.',
    mechanicalRule:
      'Pririštas prie virvės leidžia užmesti ir užkabinti už sienos krašto, šakos, laivo borto ar tolimo daikto (DM gali prašyti Athletics arba atakos metimo).',
    visualDescription:
      'Tvirta trišaka geležinė „katė“, kabanti palubėje dešinėje šalia sunkių geležinių grandinių.',
    shopkeeperComment:
      '„Užmetei ant palisado, truktelėjai — laikosi kaip įaugęs! Tik saugok, kad barškėdamas sargybinio nepažadintum.“',
    whenToUse:
      'Sienoms šturmuoti, per upes ar griovius persikelti, daiktams iš toli ar iš vandens dugno ištraukti.',
    sceneHotspot: {
      x: 63.5,
      y: 10,
      width: 5.5,
      height: 17,
      label: 'Kablys „Katė“',
      labelAlign: 'top',
    },
  },
  {
    id: 'block-and-tackle',
    category: 'camping',
    name: 'Skriemulys su virve',
    dndTerm: 'Block and tackle',
    price: '1 auksinas (1 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Medinių ir geležinių skriemulių sistema su perverta virve bei stipriu kabliu sunkiems kroviniams, rąstams ar skrynioms kelti.',
    mechanicalRule:
      'Leidžia pakelti iki 4 kartų didesnį svorį, nei veikėjas paprastai gali pakelti (pvz., 15 STR veikėjas vietoj 450 lb. gali kelti net 1800 lb.).',
    visualDescription:
      'Dvigubas ąžuolinis skriemulys su geležine ašimi, stipriu kabliu ir perverta kanapine virve.',
    shopkeeperComment:
      '„Vienas auksinas, o jėgos prideda kaip keturiems vyrams! Pakelsi ir sunkias geležines grotas, ir skrynią iš duobės.“',
    whenToUse:
      'Sunkiems lobių kroviniams iš požemių iškelti, vartams ar grotoms pakelti, užklimpusiam vežimui ištraukti.',
  },
  {
    id: 'fishing-tackle',
    category: 'camping',
    name: 'Žvejybos reikmenys',
    dndTerm: 'Fishing tackle',
    price: '1 auksinas (1 GP)',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Pilnas žvejo rinkinys: lanksti lazdyno meškerė, plonas lininis valas, kamštinės plūdės, kaltiniai kabliukai, švino svareliai, masalai ir siauras tinklelis.',
    mechanicalRule:
      'Padeda apsirūpinti maistu (Survival / Forage) prie upių ir ežerų. Plonas valas ir kabliukai praverčia ir slaptoms signalinėms virvelėms (tripwires).',
    visualDescription:
      'Tvarkingai surištas lazdyno kotas su suvyniotu valu, tinkleliu ir maža dėžute kabliukų bei švino svarelių.',
    shopkeeperComment:
      '„Žemaitija pilna upių ir ežerų — su meškere niekada neliksi alkanas, o ir dvarininko stalui lydeką pagausi.“',
    whenToUse:
      'Maisto paieškoms ilguose žygiuose (taupo davinius) ir kūrybiškam naudojimui stovyklos spąstuose.',
  },
  {
    id: 'hunting-trap',
    category: 'camping',
    name: 'Geležiniai spąstai žvėrims',
    dndTerm: 'Hunting trap',
    price: '5 auksinai (5 GP)',
    weight: '25 lb. (~11,3 kg)',
    description:
      'Sunkūs kalvio nukalti dantyti geležiniai spąstai vilkams ar lokiams, sujungti stora 3 pėdų grandine su kuolu įkalti į žemę.',
    mechanicalRule:
      'Pastatyti reikia 1 veiksmo (Action). Užlipusi būtybė turi atlikti DC 13 DEX gelbėjimosi metimą arba patiria 1d4 piercing žalos ir sustoja. Lieka prirakinta 3 pėdų spinduliu, kol veiksmu neišsilaisvina DC 13 STR metimu (nesėkmė — dar 1 piercing žalos).',
    visualDescription:
      'Masyvus dantytas geležinis lankas su stipria spyruokle, spaudimo plokštele ir trumpa grandine su geležiniu kuolu.',
    shopkeeperComment:
      '„Tik pirštų neįkišk statydamas! Stovyklos takelyje nakčiai padėsi — joks plėšikas ar žvėris tyliai nepraslinks.“',
    whenToUse:
      'Stovyklavietės gynybai naktį, pasaloms siauruose koridoriuose ir stambių žvėrių medžioklei.',
  },
  {
    id: 'signal-whistle',
    category: 'camping',
    name: 'Kaulinis švilpukas',
    dndTerm: 'Signal whistle',
    price: '5 denarai (5 CP)',
    weight: '— (nereikšmingas)',
    description:
      'Iš paukščio ar stirnos kaulo išdrožtas skardus žvalgų švilpukas su odine virvele ant kaklo — girdimas per girios ūžesį ir mūšio triukšmą.',
    mechanicalRule:
      'Skleidžia aiškų, toli girdimą (kelis šimtus pėdų atviroje vietovėje) garsinį signalą. Patogu iš anksto susitarti dėl skirtingų signalų (pavojus, susirinkimas, pasala).',
    visualDescription:
      'Nedidelis šlifuoto šviesaus kaulo švilpukas su įrėžtais ornamentais ir plona odine virvele.',
    shopkeeperComment:
      '„Penki denarai gali išgelbėti gyvybę, kai žvalgas girioje pasiklysta arba reikia staigiai sušaukti visą būrį.“',
    whenToUse:
      'Grupės koordinacijai žvalgyboje, sargybos aliarmui ir signalams rūke ar tamsoje.',
  },

  // =========================================================================
  // 4. DARBO ĮRANKIAI, GELEŽIES DIRBINIAI IR UŽRAKTAI (17 prekių)
  // =========================================================================
  {
    id: 'crowbar',
    category: 'tools',
    name: 'Geležinis laužtuvas (Dalba)',
    dndTerm: 'Crowbar',
    price: '2 auksinai (2 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Sunkus, viename gale suplotas ir įskeltas kaltinės geležies strypas — dalba. Paverčia raumenų jėgą nenugalimu svertu.',
    mechanicalRule:
      'Suteikia pranašumą (Advantage) Strength (Jėgos) patikrinimams visur, kur galima pritaikyti sverto jėgą (laužiant užkaltas duris, skrynias, akmens plokštes ar grotas).',
    visualDescription:
      'Tamsios kaltos geležies laužtuvas su lenktu dvišaku galu, atremtas prie svirno įrankių statinės.',
    shopkeeperComment:
      '„Jei užrakto atrakinti nepavyksta, dalba randa savo raktą — tik tylu tikrai nebus!“',
    whenToUse:
      'Užstrigusioms ar užrakintoms durims, skrynioms, grotoms ir sunkioms akmeninėms plokštėms atplėšti.',
    sceneHotspot: {
      x: 41.2,
      y: 46.5,
      width: 5.5,
      height: 11,
      label: 'Laužtuvas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'hammer',
    category: 'tools',
    name: 'Plaktukas',
    dndTerm: 'Hammer',
    price: '1 auksinas (1 GP)',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Tvirtas kasdienis dailidės ir stovyklos plaktukas su kaltine geležine galva ir uosiniu kotu.',
    mechanicalRule:
      'Būtinas geležiniams pleištams (pitons), didelėms vinims (iron spikes) ir palapinės kuoliukams įkalti.',
    visualDescription:
      'Kompaktiškas geležinis plaktukas glotniai nušlifuotu uosio kotu, gulintis įrankių dėžėje.',
    shopkeeperComment:
      '„Pleištų ranka į uolą neįstumsi — prie jų visada imk ir gerą plaktuką.“',
    whenToUse:
      'Įkalant kopimo pleištus, užkalant duris vinimis, taisant vežimą ar statant stovyklą.',
  },
  {
    id: 'sledge-hammer',
    category: 'tools',
    name: 'Sunkus kūjis',
    dndTerm: 'Hammer, sledge',
    price: '2 auksinai (2 GP)',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Dvirankis kalvio ar mūrininko kūjis sunkia geležine galva, skirtas akmenims skaldyti, durims ir sienoms griauti.',
    mechanicalRule:
      'Dvirankis griovimo įrankis. Puikiai tinka naikinti spynas, grandines, trapias sienas, akmeninius užtvarus ar įkalti masyvius polius.',
    visualDescription:
      'Ilgakotis sunkus geležinis kūjis plačia plokščia galva, pastatytas šalia kastuvų ir kirtiklių.',
    shopkeeperComment:
      '„Sveria dešimt svarų, tad nešioti ne kiekvienam — bet kai reikia išmušti užmūrytą nišą ar sutrupinti spyną, geresnio nėra.“',
    whenToUse:
      'Griovimo darbams, užmūrytoms sienoms, akmeninėms statuloms ar geležinėms grandinėms daužyti.',
  },
  {
    id: 'miners-pick',
    category: 'tools',
    name: 'Kirtiklis',
    dndTerm: "Pick, miner's",
    price: '2 auksinai (2 GP)',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Sunkus geležinis kirtiklis smailiu ir plokščiu galais ant tvirto uosinio koto, skirtas kietam gruntui, įšalusiai žemei ir uolienai kapoti.',
    mechanicalRule:
      'Skirtas prasilaužti pro uolieną, akmeninius užgriuvimus, įšalusią žemę ir požemių sienas.',
    visualDescription:
      'Išlenktas kaltinis geležinis kirtiklis ilgu mediniu kotu, atremtas prie statinės kairiajame svirno kampe.',
    shopkeeperComment:
      '„Jei požemyje kelias užgriuvęs akmenimis — kastuvu tik rankas nusitrynsi, čia reikia tikro kirtiklio.“',
    whenToUse:
      'Užgriuvusiems tuneliams pravalyti, rūdai ar kristalui iškirsti, įšalusiai žemei kasti.',
    sceneHotspot: {
      x: 0.5,
      y: 63,
      width: 7.5,
      height: 18,
      label: 'Kirtiklis',
    },
  },
  {
    id: 'shovel',
    category: 'tools',
    name: 'Kaustytas kastuvas',
    dndTerm: 'Shovel',
    price: '2 auksinai (2 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Ąžuolinis kastuvas su kalvio užkalta aštria geležine briauna — lengvesnis už visiškai geležinį, bet tvirtas kasimui net šaknytoje miško žemėje.',
    mechanicalRule:
      'Būtinas kasant žemę, tranšėjas, laužavietes, kapus, paslėptus lobius ar sniego pusnis.',
    visualDescription:
      'Kastuvas geležimi apkaustytais kraštais ir ilgu kotu, stovintis statinėje šalia centrinių kopėčių.',
    shopkeeperComment:
      '„Lobių ieškotojai visada juokiasi iš kastuvo, kol neprieina užkasto pilkapio ar neįklimpsta vežimas.“',
    whenToUse:
      'Kasimui, stovyklos grioviams nuo lietaus, žemės pylimams ir užkastiems daiktams atkasti.',
    sceneHotspot: {
      x: 55.5,
      y: 53,
      width: 3.8,
      height: 20.5,
      label: 'Kastuvas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'piton',
    category: 'tools',
    name: 'Geležiniai pleištai / kabliai (1 vnt.)',
    dndTerm: 'Piton',
    price: '5 denarai (5 CP)',
    weight: '¼ lb. (~0,1 kg)',
    description:
      'Kaltas geležinis pleištas su kilpa virvei pririšti. Įkalamas plaktuku į uolų plyšius ar medinius rąstus.',
    mechanicalRule:
      'Naudojamas virvėms įtvirtinti kopiant (kartu su plaktuku). Taip pat gali būti įkaltas po durimis kaip patikimas kablys ar kamštis, kad durys neatsidarytų.',
    visualDescription:
      'Trumpas, storas kaltos geležies smaigas su apvalia kilpa gale.',
    shopkeeperComment:
      '„Penki denarai už gabalą — pasiimk dešimt! Ir virvę uoloje įtvirtinsi, ir duris nakčiai užkalsi, kad pabaisa neįsiveržtų.“',
    whenToUse:
      'Kopimo trasoms įrengti, virvei pritvirtinti ir durims užblokuoti ilsintis pavojinguose požemiuose.',
  },
  {
    id: 'iron-spikes',
    category: 'tools',
    name: 'Didelės kaltinės vinys (10 vnt.)',
    dndTerm: 'Spikes, iron (10)',
    price: '1 auksinas (1 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Dešimties didelių, storų keturbriaunių kalvio nukaltų vinių ryšulys, surištas odiniu dirželiu.',
    mechanicalRule:
      '10 vnt. ryšulys. Naudojamos durims užkalti ar užremti (kad neužsitrenktų spąstai), virvėms įtvirtinti ir improvizuotiems užtvarams įrengti.',
    visualDescription:
      'Sprindžio ilgio storos juodos kalvio vinys plokščiomis galvutėmis, surištos į sunkų ryšulį.',
    shopkeeperComment:
      '„Dešimt tokių vinių — ir jokia sklendė nebaisi. Įkalei po akmeninėmis durimis, ir spąstai tavęs viduje neuždarys.“',
    whenToUse:
      'Durims užfiksuoti (atidarytoms arba uždarytoms), laikinoms barikadoms ir tvirtinimams požemiuose.',
    sceneHotspot: {
      x: 13,
      y: 90,
      width: 8,
      height: 9.5,
      label: 'Kaltinės vinys',
      labelAlign: 'top',
    },
  },
  {
    id: 'chain-10ft',
    category: 'tools',
    name: 'Geležinė grandinė (3 m)',
    dndTerm: 'Chain (10 feet)',
    price: '5 auksinai (5 GP)',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Dešimties pėdų (~3 metrų) ilgio sunki kalvio suvirinta geležinė grandinė — nebijo ugnies ir lengvai nenupjaunama.',
    mechanicalRule:
      'Ilgis: 10 pėdų (~3 m). Turi 10 HP ir gali būti nutraukta tik sėkmingu DC 20 Strength (Jėgos) patikrinimu.',
    visualDescription:
      'Storos tamsios geležies grandinės, kabančios nuo svirno balkių dešinėje ir prie durų staktos.',
    shopkeeperComment:
      '„Virvę galima perpjauti ar sudeginti, o šitą grandinę tik milžinas su DC 20 jėga benutrauks.“',
    whenToUse:
      'Vartams ir skrynioms surakinti (kartu su spyna), stipriems belaisviams laikyti, ugniai atspariam kėlimui.',
    sceneHotspot: {
      x: 69.5,
      y: 6.5,
      width: 4.5,
      height: 21,
      label: 'Grandinė',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'lock',
    category: 'tools',
    name: 'Kalvio spyna',
    dndTerm: 'Lock',
    price: '10 auksinų / 1 kapa (10 GP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Sudėtingos mechanikos pakabinama geležinė spyna su unikaliu kalvio nukaltu raktu — patikima apsauga skrynioms ir durims.',
    mechanicalRule:
      'Parduodama su raktu. Neturint rakto, veikėjas su Thieves’ Tools įgūdžiu gali ją atrakinti sėkmingu DC 15 Dexterity (Vikrumo) patikrinimu.',
    visualDescription:
      'Sunki, kaltos geležies pakabinama spyna su storais lankais ir raktu ant odinės kilpelės.',
    shopkeeperComment:
      '„Kainuoja visą sidabro kapą, bet meistras darė sąžiningai — bet kuris gatvės vagišius prie tokios tik nagus nusilauš.“',
    whenToUse:
      'Skrynioms, sandėliams, grandinėms ar kambario durims užrakinti saugant grobį ar uždarant kelią persekiotojams.',
  },
  {
    id: 'manacles',
    category: 'tools',
    name: 'Geležiniai pančiai',
    dndTerm: 'Manacles',
    price: '2 auksinai (2 GP)',
    weight: '6 lb. (~2,7 kg)',
    description:
      'Tvirti geležiniai antrankiai su trumpa grandine ir vienu raktu, pritaikyti mažo arba vidutinio ūgio belaisviui surakinti.',
    mechanicalRule:
      'Skirti Small arba Medium būtybei. Išsinerti: DC 20 DEX patikrinimas; sulaužyti: DC 20 STR patikrinimas; atrakinti be rakto (Thieves’ Tools): DC 15 DEX. Turi 15 HP. Parduodami su 1 raktu.',
    visualDescription:
      'Dvi storos geležinės apyrankės su vyriais, užraktu ir keliomis grandinės grandimis per vidurį.',
    shopkeeperComment:
      '„Jei reikia gyvą plėšiką ar šnipą kunigaikščio teismui pristatyti — pančiai daug patikimesni už virvę.“',
    whenToUse:
      'Belaisviams suimti ir saugiai nugabenti (be to, surakintos rankos apsunkina burtininkų somatinius burtus).',
  },
  {
    id: 'caltrops',
    category: 'tools',
    name: 'Geležiniai „ežiai“ (20 vnt. maišelis)',
    dndTerm: 'Caltrops (bag of 20)',
    price: '1 auksinas (1 GP)',
    weight: '2 lb. (~0,9 kg)',
    description:
      'Odinis maišelis su dvidešimčia keturspyglių kalvio geležinių „ežių“ — kaip bemestum, vienas aštrus spyglys visada styro į viršų.',
    mechanicalRule:
      'Veiksmu (Action) išberiami 5×5 pėd. plote. Įžengusi būtybė turi atlikti DC 15 DEX gelbėjimosi metimą arba sustoja ir patiria 1 piercing žalos; jos ėjimo greitis sumažėja 10 pėd., kol neatgauna bent 1 HP. Judant pusiniu greičiu metimo nereikia.',
    visualDescription:
      'Nedidelis tvirtos odos maišelis, prikimštas aštrių keturspyglių tamsios geležies „ežių“.',
    shopkeeperComment:
      '„Bėgi nuo persekiotojų siauru taku — šliūkšteli „ežius“ už nugaros, ir jau girdi keiksmus!“',
    whenToUse:
      'Atsitraukiant nuo persekiotojų, ginant siaurus praėjimus ar duris ir lėtinant greitus priešus.',
  },
  {
    id: 'ball-bearings',
    category: 'tools',
    name: 'Geležiniai šratai (1000 vnt.)',
    dndTerm: 'Ball bearings',
    price: '1 auksinas (1 GP)',
    weight: '2 lb. (~0,9 kg)',
    description:
      'Odinis kapšas su tūkstančiu mažų, glotnių geležinių rutuliukų. Išberti ant kietų grindų jie akimirksniu paverčia jas slidžia spąstų zona.',
    mechanicalRule:
      'Veiksmu (Action) išberiami 10×10 pėd. plote. Judanti būtybė turi atlikti DC 10 DEX gelbėjimosi metimą arba pargriūva (Prone). Judant pusiniu greičiu metimo nereikia.',
    visualDescription:
      'Sunkus odinis kapšelis, pilnas smulkių blizgių metalinių šratų.',
    shopkeeperComment:
      '„Pilies koridoriuje ar ant akmeninių laiptų šitie šratai net šarvuotą riterį aukštielninką parverčia!“',
    whenToUse:
      'Kovai kietame koridoriuje (pargriuvęs priešas suteikia Advantage artimos kovos atakoms!), taip pat grindų nuolydžiui ar tamsių šulinių gyliui tikrinti.',
  },
  {
    id: 'portable-ram',
    category: 'tools',
    name: 'Nešiojamas ąžuolinis taranas',
    dndTerm: 'Ram, portable',
    price: '4 auksinai (4 GP)',
    weight: '35 lb. (~15,8 kg)',
    description:
      'Geležimi apkaustytas sunkaus ąžuolo rąstas su šoninėmis rankenomis, skirtas dviem kariams išlaužti tvirtas duris ar vartelius.',
    mechanicalRule:
      'Suteikia +4 priedą prie Strength (Jėgos) patikrinimų laužant duris. Jei padeda dar vienas veikėjas, metimas atliekamas su pranašumu (Advantage).',
    visualDescription:
      'Storas, trumpas ąžuolinis rąstas su kaltu geležiniu antgaliu priekyje ir tvirtomis nešimo kilpomis.',
    shopkeeperComment:
      '„Sunkus daiktas, bet jei žinai, kad laukia užsklęsti bokšto vartai — su draugu užsimoję išnešite su visais vyriais!“',
    whenToUse:
      'Šturmuojant įtvirtintas duris, bokštus ar požemių užtvarus, kai svarbu prasiveržti pirmu smūgiu.',
  },
  {
    id: 'pole-10ft',
    category: 'tools',
    name: 'Uosinė kartis (3 m)',
    dndTerm: 'Pole (10-foot)',
    price: '5 denarai (5 CP)',
    weight: '7 lb. (~3,2 kg)',
    description:
      'Tiesi, tvirta ir lengva 10 pėdų (~3 metrų) uosinė kartis — seniausias pelkių vedlių ir požemių tyrinėtojų draugas.',
    mechanicalRule:
      'Ilgis: 10 pėdų (~3 m). Leidžia saugiu atstumu tikrinti spąstus, spaudimo plokštes, kūlgrindų ir pelkių gylį, įtartinas skrynias ar pasiekti aukštas svirtis.',
    visualDescription:
      'Ilga, glotniai nudrožta uosinė kartis, atremta prie svirno statinės dešiniajame krašte.',
    shopkeeperComment:
      '„Penki denarai — o kiek pirštų ir galvų išsaugojo! Pelkėje be karties nė žingsnio, o požemyje ja baksnok kiekvieną plytelę.“',
    whenToUse:
      'Privalomas įrankis pavojinguose požemiuose spąstams tikrinti ir Žemaitijos pelkių takams (kūlgrindoms) apčiuopti.',
    sceneHotspot: {
      x: 93.5,
      y: 62,
      width: 5.5,
      height: 24,
      label: 'Uosinė kartis',
      labelAlign: 'top',
      labelHAlign: 'right',
    },
  },
  {
    id: 'ladder-10ft',
    category: 'tools',
    name: 'Medinės kopėčios (3 m)',
    dndTerm: 'Ladder (10-foot)',
    price: '1 grašis (1 SP)',
    weight: '25 lb. (~11,3 kg)',
    description:
      'Tvirtos 10 pėdų (~3 metrų) ilgio eglinės ar uosinės kopėčios įkaltomis pakopomis — tinka ir užlipti ant stogo, ir permesti per siaurą griovį.',
    mechanicalRule:
      'Ilgis: 10 pėdų (~3 m). Leidžia lipti be Athletics patikrinimo, perlipti sienas arba panaudoti kaip laikiną tiltą per siaurus tarpeklius.',
    visualDescription:
      'Aukštos medinės kopėčios, atremtos tiesiai į svirno pastogę pačiame patalpos centre.',
    shopkeeperComment:
      '„Vienas grašis! Nepasikabinsi prie diržo, bet jei turi vežimą ar planuoji šturmą — patikimiau už bet kokį šuolį.“',
    whenToUse:
      'Sienoms, stogams ir pastogėms pasiekti, gilioms duobėms įveikti ir kaip tiltas per spąstų duobes.',
    sceneHotspot: {
      x: 48.5,
      y: 23,
      width: 8,
      height: 47,
      label: 'Medinės kopėčios',
    },
  },
  {
    id: 'whetstone',
    category: 'tools',
    name: 'Galąstuvas (Pustyklė)',
    dndTerm: 'Whetstone',
    price: '1 denaras (1 CP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Smulkiagrūdžio smiltainio galąstuvas (pustyklė), skirtas kalavijams, kirviams, durklams ir ietigaliams galąsti prie stovyklos laužo.',
    mechanicalRule:
      'Palaiko aštriuosius ginklus ir darbo įrankius puikios būklės po mūšių ir žygių per drėgmę.',
    visualDescription:
      'Pailgas, pirštais nugludintas pilkšvas galąstuvo akmuo mažame odiniame dėkle.',
    shopkeeperComment:
      '„Atšipęs kalavijas kovoje kaip lazda. Vienas denaras už pustyklę — ir tavo ašmenys visada bus kaip skustuvas.“',
    whenToUse:
      'Kiekvieno kario ir medžiotojo ginklų priežiūrai ilguose žygiuose bei poilsio valandėlėms prie laužo.',
  },
  {
    id: 'bell',
    category: 'tools',
    name: 'Žalvarinis skambutis',
    dndTerm: 'Bell',
    price: '1 auksinas (1 GP)',
    weight: '— (nereikšmingas)',
    description:
      'Skardus lietas žalvarinis skambutis su geležine šerdele — menkiausias judesys priverčia jį aiškiai suskambėti.',
    mechanicalRule:
      'Beveik nieko nesveria. Pririštas prie virvelės aplink stovyklą ar durų rankeną veikia kaip paprastas, bet patikimas įspėjamasis aliarmas (be jokios magijos!).',
    visualDescription:
      'Blizgus aukso atspalvio žalvarinis skambutis, pastatytas ant priekinio pirklio stalo šalia žiūrono.',
    shopkeeperComment:
      '„Prijunk prie žvejybos valo aplink palapinę — ir koks nors sėlinantis vagis pats sau paskambins!“',
    whenToUse:
      'Stovyklos aliarmui su virvele, dėmesiui nukreipti arba signalams perduoti.',
    sceneHotspot: {
      x: 44.5,
      y: 91.5,
      width: 4.2,
      height: 8,
      label: 'Skambutis',
      labelAlign: 'center',
    },
  },

  // =========================================================================
  // 5. RAŠTVEDYBA, PIRKLIŲ IR PRABANGOS PREKĖS (HANZOS IMPORTAS) (10 prekių)
  // =========================================================================
  {
    id: 'parchment',
    category: 'hanseatic',
    name: 'Pergamento lapas',
    dndTerm: 'Parchment (1 sheet)',
    price: '1 grašis (1 SP)',
    weight: '— (nereikšmingas)',
    description:
      'Kruopščiai išdirbta, ištempta ir kreida išbalinta veršio ar avies odos skiautė — daug patvaresnė už popierių, atlaiko keliones ir šimtmečius.',
    mechanicalRule:
      '1 lapas. Skirtas laiškams, žemėlapiams, sutartims, burtininkų užrašams ar burtų ritiniams (Spell Scrolls) ruošti.',
    visualDescription:
      'Gelsvi, švelniai susukti pergamento lapai, gulintys ant priekinio raštvedybos stalo.',
    shopkeeperComment:
      '„Kainuoja grašį už lapą, bet net sušlapęs nesubyra — kunigaikščio raštininkai tik ant tokio rašo!“',
    whenToUse:
      'Žemėlapiams braižyti, svarbiems laiškams, sutartims ir kelionės dienoraščiui rašyti.',
    sceneHotspot: {
      x: 25,
      y: 87,
      width: 10.5,
      height: 12,
      label: 'Pergamentas',
      labelAlign: 'center',
    },
  },
  {
    id: 'ink-pen',
    category: 'hanseatic',
    name: 'Žąsies plunksna',
    dndTerm: 'Ink pen',
    price: '2 denarai (2 CP)',
    weight: '— (nereikšmingas)',
    description:
      'Tvirtas, karštame smėlyje sukietintas ir įstrižai nudrožtas žąsies sparno plunksnos kotas rašymui ant pergamento.',
    mechanicalRule:
      'Naudojama kartu su rašalu rašyti laiškams, braižyti žemėlapiams ar perrašinėti burtams į burtų knygą.',
    visualDescription:
      'Ilga balta žąsies plunksna, įmerkta į tamsaus stiklo rašalinę ant priekinio stalo dešinėje.',
    shopkeeperComment:
      '„Pasiimk porą atsarginių — jei smailas galiukas nulūš viduryje žemėlapio, užteks aštraus peiliuko jį vėl padrožti.“',
    whenToUse:
      'Kiekvienam raštingam veikėjui, burtininkui (Wizard), dainiui ar pirkliui kartu su rašalu ir pergamentu.',
    sceneHotspot: {
      x: 68.5,
      y: 76.5,
      width: 6,
      height: 12.5,
      label: 'Žąsies plunksna',
      labelAlign: 'top',
      labelAbove: true,
    },
  },
  {
    id: 'ink-bottle',
    category: 'hanseatic',
    name: 'Ąžuolo gumbų rašalas',
    dndTerm: 'Ink (1 ounce bottle)',
    price: '10 auksinų / 1 kapa (10 GP)',
    weight: '— (nereikšmingas)',
    description:
      'Vienos uncijos (~30 ml) stiklinis buteliukas sodraus juodo geležies-galo rašalo, virto iš ąžuolo gumbų, žaliojo kuporoso ir sakų. Neištirpsta net nuo vandens.',
    mechanicalRule:
      '1 uncijos talpos buteliukas. Pakanka dešimtims puslapių užrašyti; pagrindinė kasdienė raštvedybos priemonė (specialūs magiški rašalai burtams kopijuoti yra dar brangesni).',
    visualDescription:
      'Maža tamsaus stiklo rašalinė su sodriai juodu rašalu ant priekinio stalo šalia pergamento.',
    shopkeeperComment:
      '„Brangu, žinau — visa kapa už buteliuką! Bet šitas rašalas įsigeria į pergamentą amžinai, jo nei lietus, nei klastotojas nenuplaus.“',
    whenToUse:
      'Oficialiems dokumentams, žemėlapiams, sutartims ir kronikoms rašyti.',
    sceneHotspot: {
      x: 66.8,
      y: 89.5,
      width: 5,
      height: 9.5,
      label: 'Rašalas',
      labelAlign: 'center',
    },
  },
  {
    id: 'sealing-wax',
    category: 'hanseatic',
    name: 'Antspaudų vaškas',
    dndTerm: 'Sealing wax',
    price: '5 grašiai (5 SP)',
    weight: '— (nereikšmingas)',
    description:
      'Raudonai dažyto bičių vaško ir sakų lazdelė laiškams, siuntoms bei sutarčių ritiniams užantspauduoti bajoro ar pirklio žiedu.',
    mechanicalRule:
      'Išlydytas žvake užsandarina pergamentą taip, kad niekas negalėtų jo slapta perskaityti nesulaužęs antspaudo. Taip pat tinka smulkioms skylutėms užkamšyti ar rakto atspaudui nuimti!',
    visualDescription:
      'Tamsiai raudona vaško lazdelė su virvelės ryšulėliu ant priekinio pirklio stalo.',
    shopkeeperComment:
      '„Siunti žinią seniūnui ar draugams — uždėk vaško antspaudą. Tada iškart matysi, ar pasiuntinys kišo nosį kur nereikia.“',
    whenToUse:
      'Diplomatijai, slaptiems laiškams, klastotėms arba (gudriems šnipams!) raktų formai atspausti.',
  },
  {
    id: 'chalk',
    category: 'hanseatic',
    name: 'Kreidos gabalėlis',
    dndTerm: 'Chalk (1 piece)',
    price: '1 denaras (1 CP)',
    weight: '— (nereikšmingas)',
    description:
      'Paprastas baltos kreidos gabalėlis, paliekantis ryškias žymes ant akmens, medžio ir tamsių požemių sienų.',
    mechanicalRule:
      'Kainuoja vos 1 denarą, nesveria nieko. Leidžia žymėtis labirintų posūkius, palikti slaptus sutartinius ženklus sąjungininkams arba sutrupinti į miltelius ir papūsti prieš nematomus priešus!',
    visualDescription:
      'Baltas, šiek tiek aptrupėjęs kreidos gabalėlis raštvedybos dėžutėje.',
    shopkeeperComment:
      '„Vienas denaras — o požemio labirinte vertingesnis už auksą! Tik pažymėk kiekvieną sankryžą, kad neišeitum ratais.“',
    whenToUse:
      'Navigacijai požemiuose ir urvuose, slaptiems ženklams miestelyje bei nematomų (Invisible) priešų pėdsakams išryškinti.',
  },
  {
    id: 'merchants-scale',
    category: 'hanseatic',
    name: 'Pirklio svarstyklės',
    dndTerm: "Scale, merchant's",
    price: '5 auksinai (5 GP)',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Tikslios Hanzos meistrų žalvarinės pusiausvyros svarstyklės su dviem lėkštelėmis ir dėžute tikslių svarelių (iki 2 svarų) monetoms, sidabro lydiniams ir prieskoniams sverti.',
    mechanicalRule:
      'Leidžia tiksliai nustatyti nedidelių daiktų svorį (iki 2 lb.), patikrinti auksinių dukatų, sidabro kapų, brangakmenių ir vaistažolių tikrumą bei svorį.',
    visualDescription:
      'Elegantiškos žalvarinės dvilėkštės svarstyklės, stovinčios pačiame priekinio stalo centre.',
    shopkeeperComment:
      '„Šiais laikais netikri dukatai ir apkarpyti grašiai plinta kaip piktžolės. Su svarstyklėmis tavęs joks sukčius neapgaus!“',
    whenToUse:
      'Derybose su pirkliais, vertinant brangakmenius ir sidabro lydinius, tikrinant klastotes bei sveriant alchemijos ingredientus.',
    sceneHotspot: {
      x: 48.5,
      y: 76,
      width: 10,
      height: 11,
      label: 'Pirklio svarstyklės',
      labelAbove: true,
    },
  },
  {
    id: 'book',
    category: 'hanseatic',
    name: 'Rankraštinė knyga / Kronika',
    dndTerm: 'Book',
    price: '25 auksinai (25 GP)',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Oda aptraukta, žalvarinėmis sąsagomis susegta pergamento knyga. Gali būti pilna kronikų, poezijos, žolelių žinių arba švari kelionės užrašams.',
    mechanicalRule:
      'Gali saugoti istorines, geografines, religines ar gamtos žinias (DM nuožiūra suteikiant informaciją ar pranašumą tyrimams). Pastaba: tuščia burtininko burtų knyga (Spellbook) kainuoja 50 GP.',
    visualDescription:
      'Stora, tamsia oda įrišta rankraštinė knyga su metaliniais kampučiais, saugoma sausoje svirno lentynoje.',
    shopkeeperComment:
      '„Kiekvienas puslapis ranka perrašytas ir oda įrištas — todėl ir kainuoja dvidešimt penkis auksinius. Tikra vertybė išmintingam žmogui.“',
    whenToUse:
      'Žinių paieškoms, kelionės kronikai vesti, burtų tyrinėjimams arba kaip vertinga dovana bajorui ar vienuoliui.',
  },
  {
    id: 'hourglass',
    category: 'hanseatic',
    name: 'Smėlio laikrodis',
    dndTerm: 'Hourglass',
    price: '25 auksinai (25 GP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Iš pūsto Hanzos stiklo ir tekintų medžio stulpelių pagamintas smėlio laikrodis su smulkiu pajūrio kvarco smėliu, tiksliai matuojantis valandą.',
    mechanicalRule:
      'Tiksliai matuoja 1 valandos (arba trumpesnio nustatyto intervalo) laiką po žeme, tamsoje ar per ritualus, kai nesimato saulės.',
    visualDescription:
      'Skaidraus stiklo smėlio laikrodis mediniame rėme, stovintis ant priekinio stalo kairėje pusėje.',
    shopkeeperComment:
      '„Giliai po žeme nei saulės, nei gaidžio giedojimo — o šitas stiklo stebuklas tiksliai pasakys, kada baigiasi valanda ar burto galia.“',
    whenToUse:
      'Požemiuose laikui sekti, sargybos pamainoms tiksliai dalinti, alchemijos virimui ir burtų trukmei skaičiuoti.',
    sceneHotspot: {
      x: 36,
      y: 82,
      width: 4.8,
      height: 14,
      label: 'Smėlio laikrodis',
      labelAlign: 'top',
      labelAbove: true,
    },
  },
  {
    id: 'magnifying-glass',
    category: 'hanseatic',
    name: 'Kalnų krištolo lęšis',
    dndTerm: 'Magnifying glass',
    price: '100 auksinų / 10 kapų (100 GP)',
    weight: '— (nereikšmingas)',
    description:
      'Nušlifuotas kalnų krištolo arba skaidriausio Venecijos stiklo didinamasis lęšis žalvariniame rėmelyje su rankena — retas mokslininkų ir juvelyrų įrankis.',
    mechanicalRule:
      'Suteikia pranašumą (Advantage) bet kokiam savybių patikrinimui (Investigation, Appraisal ir pan.) vertinant ar apžiūrint mažus arba smulkiai detalizuotus daiktus. Saulėtą dieną taip pat gali įžiebti sausą pintį (užtrunka apie 5 minutes).',
    visualDescription:
      'Skaidrus išgaubtas krištolo stiklas žalvario aptaise, laikomas paminkštintoje dėžutėje po prekystaliu.',
    shopkeeperComment:
      '„Dešimt sidabro kapų — tikras Hanzos auksakalių turtas! Su juo pamatysi kiekvieną paslėptą runą, nuodo adatą ar padirbtą antspaudą.“',
    whenToUse:
      'Tiriant smulkius įkalčius, užslėptus spąstų mechanizmus, brangakmenius, senovinius įrašus ir klastotes.',
  },
  {
    id: 'spyglass',
    category: 'hanseatic',
    name: 'Jūrininkų žiūronas',
    dndTerm: 'Spyglass',
    price: '1000 auksinų / 100 kapų (1000 GP)',
    weight: '1 lb. (~0,45 kg)',
    description:
      'Retenybė iš tolimųjų jūrų pirklių ir karališkųjų laivynų: sustumiamas žalvarinis vamzdis su dviem tiksliai suderintais stiklo lęšiais.',
    mechanicalRule:
      'Daiktai, stebimi pro žiūroną, padidinami du kartus (2×). Leidžia toli iš anksto pastebėti priešo būrius, laivus, vėliavas ar pasalas.',
    visualDescription:
      'Blizgus sustumiamas žalvarinis žiūronas, padėtas ant priekinio pirklio stalo šalia smėlio laikrodžio ir skambučio.',
    shopkeeperComment:
      '„Šimtas sidabro kapų! Tokį daiktą tik kunigaikščiai ir didžiųjų laivų kapitonai įperka — užlipęs į pušies viršūnę pamatysi kryžiuočių vėliavas dar už mylios!“',
    whenToUse:
      'Tolimai žvalgybai nuo piliakalnių, bokštų ar medžių, stebint priešo stovyklas ir laivus saugiu atstumu.',
    sceneHotspot: {
      x: 40.5,
      y: 88,
      width: 8.2,
      height: 6,
      label: 'Žiūronas',
      labelAlign: 'top',
      labelAbove: true,
    },
  },
];
