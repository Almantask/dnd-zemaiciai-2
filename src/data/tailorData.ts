import { TailorCategory, TailorItem } from '../types';

export const TAILOR_MERCHANT = {
  name: 'Meistras Rimantas',
  role: 'Odadirbys, kailiadirbys ir siuvėjas',
  shopName: 'Odadirbys / Siuvėjas',
  shopSubtitle: 'Odiniai ir kailiniai šarvai, kelionės įranga, bajorų drabužiai ir įrankiai',
  greeting:
    'Užeik, keliautojau, nesidrovėk — čia kvepia bičių vašku, beržo degutu ir šviežiai išdirbta jaučio oda. Pasiuvame viską: nuo lengvų miško žvalgo šarvų ir šiltų avikailių iki bajoriškų kailinių, vaidilos apsiaustų bei meistro įrankių. Apžiūrėk prekes dirbtuvėje arba klausk manęs!',
  hotspot: {
    x: 84.5,
    y: 39,
    width: 10,
    height: 25,
  },
};

export const TAILOR_CATEGORIES: TailorCategory[] = [
  {
    id: 'armor',
    numberLabel: '1',
    title: 'Odiniai, kailiniai šarvai ir skydai',
    shortTitle: 'Šarvai ir skydai',
    intro:
      'Baltų kariai, žvalgai ir miškų medžiotojai dažnai renkasi odinius ar kailinius šarvus, nes jie netrukdo tyliai judėti giriose, plaukti per upes ir nesušąla žiemą.',
  },
  {
    id: 'weapons',
    numberLabel: '2',
    title: 'Odiniai ginklai ir medžioklės reikmenys',
    shortTitle: 'Rimbas ir tinklas',
    intro:
      'Tvirta pinta oda ir degutuotos kanapinės virvės praverčia ne tik žvėrių medžioklėje, bet ir gudrioje kovoje — priešui iš tolo pasiekti ar gyvam supančioti.',
  },
  {
    id: 'gear',
    numberLabel: '3',
    title: 'Kelionės prekės, avalynė ir kailiai',
    shortTitle: 'Kelionės prekės',
    intro:
      'Vandeniui atspari jufto oda, šilti avikailiai, auliniai pelkių batai ir velta vilnonė gūnia — patikima apsauga žygiuose per Žemaitijos girias ir šlapias pievas.',
  },
  {
    id: 'clothing',
    numberLabel: '4',
    title: 'Drabužiai, sermėgos ir apeiginė apranga',
    shortTitle: 'Drabužiai ir kailiniai',
    intro:
      'Siuvėjo adata ir kailiadirbio peilis aprengia kiekvieną: nuo paprastų lininių marškinių ir keliautojo sermėgos iki bajoriškų kailinių, žipono ar vaidilos apsiausto.',
  },
  {
    id: 'tools',
    numberLabel: '5',
    title: 'Amatininko įrankiai (Artisan’s Tools)',
    shortTitle: 'Įrankių rinkiniai',
    intro:
      'Žaidėjai, turintys atitinkamą įgūdį (Tool Proficiency), šioje dirbtuvėje gali įsigyti įrankių rinkinius ir patys taisyti šarvus, batus, drabužius ar drožti strėles poilsio metu (Short/Long Rest).',
  },
];

export const TAILOR_ITEMS: TailorItem[] = [
  // =========================================================================
  // 1. ODINIAI, KAILINIAI ŠARVAI IR SKYDAI (5 prekės)
  // =========================================================================
  {
    id: 'padded-armor',
    category: 'armor',
    name: 'Siūtinis pakulinis pošarvis',
    dndTerm: 'Padded',
    price: '5 auksinai (5 GP)',
    statsSummary: 'AC 11 + Dex mod (Disadv. Stealth)',
    weight: '8 lb. (~3,6 kg)',
    description:
      'Iš keliolikos sluoksnių storos lininės drobės ir veltinio susiūta striukė, kimšta pakulomis arba avies vilna, išorėje aptraukta plona oda.',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė (AC): 11 + Dexterity modifikatorius. Dėl storų dygsniuotų sluoksnių suteikia nepalankumą (Disadvantage) Stealth (Slapstymosi) patikrinimams. Užsidėjimas: 1 min., nusiėmimas: 1 min.',
    visualDescription:
      'Šviesi, tankiai dygsniuota pakulinė striukė su odiniais užsegimais priekyje, kabanti ant pakabos viršutinėje kairėje sienos dalyje.',
    shopkeeperComment:
      '„Pigiausia apsauga nuo strėlės ar vėzdo smūgio — ir žiemą šilta kaip kailiniuose! Tik girioje šlapias pošarvis šnara, tad žvalgui geriau virinta oda.“',
    whenToUse:
      'Kai pradiniame lygyje trūksta auksinių brangesniems šarvams, bet reikia papildomos apsaugos ir šilumos žvarbiame žygyje.',
    sceneHotspot: {
      x: 5.5,
      y: 20,
      width: 12,
      height: 29,
      label: 'Pošarvis',
      labelAlign: 'center',
    },
  },
  {
    id: 'leather-armor',
    category: 'armor',
    name: 'Virintos odos šarvai',
    dndTerm: 'Leather',
    price: '10 auksinų (10 GP)',
    statsSummary: 'AC 11 + Dex mod',
    weight: '10 lb. (~4,5 kg)',
    description:
      'Karštame bičių vaške ir degute grūdintos storos jaučio odos antkrūtinis, antpečiai bei riešų apsaugos.',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė (AC): 11 + Dexterity modifikatorius. Netrukdo tyliai sėlinti (jokios Stealth nuobaudos). Užsidėjimas: 1 min., nusiėmimas: 1 min.',
    visualDescription:
      'Rudos virintos jaučio odos antkrūtinis su sutvirtintais šonais ir juosmens diržu, kabantis antras iš kairės ant viršutinės lentynos.',
    shopkeeperComment:
      '„Tris kartus viriau karštame bičių vaške su beržo degutu — kieta kaip ragas ant krūtinės, o pečių judesių nė kiek nevaržo!“',
    whenToUse:
      'Pagrindiniai tylaus žvalgo, vagies, bardo ar medžiotojo šarvai — lengvi, nebrangūs ir leidžia tyliai judėti miškuose bei plaukti per upes.',
    sceneHotspot: {
      x: 18,
      y: 22,
      width: 8,
      height: 24,
      label: 'Odos šarvai',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'studded-leather-armor',
    category: 'armor',
    name: 'Kniedyta odinė brigantina',
    dndTerm: 'Studded Leather',
    price: '45 auksinai (45 GP)',
    statsSummary: 'AC 12 + Dex mod',
    weight: '13 lb. (~5,9 kg)',
    description:
      'Tvirta veršio ar elnio odos liemenė, kurios vidinėje pusėje tankiai prikniedytos plonos geležies plokštelės.',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė (AC): 12 + Dexterity modifikatorius — aukščiausia lengvųjų šarvų apsauga be jokios Stealth nuobaudos. Užsidėjimas: 1 min., nusiėmimas: 1 min.',
    visualDescription:
      'Tamsiai ruda, tankiai metalinėmis kniedėmis nusagstyta odinė liemenė su užsegimais šonuose, kabanti trečia iš kairės viršutinėje eilėje.',
    shopkeeperComment:
      '„Kainuoja keturiasdešimt penkis auksinus, bet čia jau tikras kario darbas — iš išorės tik kniedės matosi, o viduje plieninės plokštelės kalaviją sustabdo.“',
    whenToUse:
      'Geriausias pasirinkimas vikriems (didelio DEX) kovotojams, žvalgams, reindžeriams ir vagims, kai tik sukaupiama 45 GP.',
    sceneHotspot: {
      x: 27,
      y: 22,
      width: 7.5,
      height: 22,
      label: 'Brigantina',
      labelAlign: 'top',
    },
  },
  {
    id: 'hide-armor',
    category: 'armor',
    name: 'Stumbro arba briedžio kailio šarvai',
    dndTerm: 'Hide',
    price: '10 auksinų (10 GP)',
    statsSummary: 'AC 12 + Dex (max 2)',
    weight: '12 lb. (~5,4 kg)',
    description:
      'Sunkūs, iš kelių sluoksnių storos briedžio, stumbro ar lokio odos susiūti šarvai su kailiu į vidų – itin populiarūs tarp žemaičių ir jotvingių palikuonių.',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė (AC): 12 + Dexterity modifikatorius (maksimaliai +2). Nesuteikia Stealth nuobaudos. Užsidėjimas: 5 min., nusiėmimas: 1 min.',
    visualDescription:
      'Stori tamsios odos šarvai plačia pūkuoto kailio apykakle ir rankogaliais, kabantys kairiau nuo dirbtuvės langelio.',
    shopkeeperComment:
      '„Tikras stumbro ir briedžio odos sluoksnis — net kryžiuočio kirvis slysta, o per sausio speigą nereikės nė papildomų kailinių!“',
    whenToUse:
      'Puikūs nebrangūs vidutiniai šarvai barbarams, druidams (be metalo!) ir žemaičių kariams, norintiems apsaugos be Stealth trikdžių.',
    sceneHotspot: {
      x: 35,
      y: 23,
      width: 10,
      height: 26,
      label: 'Kailio šarvai',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'baltic-shield',
    category: 'armor',
    name: 'Baltiška pavėza (Skydas)',
    dndTerm: 'Shield',
    price: '10 auksinų (10 GP)',
    statsSummary: '+2 AC',
    weight: '6 lb. (~2,7 kg)',
    description:
      'Baltų skydus gamina būtent medžio ir odos meistrai: iš liepos ar eglės lentelių suklijuotas skydas su išilginiu grioveliu, aptrauktas žalia jaučio oda, priklijuota žuvų klijais ir sausgyslėmis.',
    mechanicalRule:
      'Skydas (Shield). Laikomas vienoje rankoje suteikia +2 prie Šarvų klasės (AC). Vienu metu gaunama nauda tik iš vieno skydo. Užsidėti arba nusiimti kovoje užtrunka 1 veiksmą (Action).',
    visualDescription:
      'Pailgas baltiškas medžio ir odos skydas su išilginiu vidurio keteros grioveliu, sutvirtintas išdžiūvusios žalios jaučio odos aptraukimu ir odinėmis rankenomis viduje.',
    shopkeeperComment:
      '„Liepos lentelės lengvos, o žalia jaučio oda džiūdama taip suveržia medį, kad net strėlė ar kalavijas skydo nesuskaldo. Laikau kelis už prekystalio — pasakyk, ir parnešiu!“',
    whenToUse:
      'Kiekvienam kariui, žyniui, druidui ar reindžeriui, kovojančiam vienarankiu ginklu ir norinčiam pigiai padidinti savo AC dviem taškais.',
  },

  // =========================================================================
  // 2. ODINIAI GINKLAI IR MEDŽIOKLĖS REIKMENYS (2 prekės)
  // =========================================================================
  {
    id: 'leather-whip',
    category: 'weapons',
    name: 'Odinis rimbas (Bizūnas / Botagas)',
    dndTerm: 'Whip',
    price: '2 auksinai (2 GP)',
    statsSummary: '1d4 slashing · Finesse, Reach',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Iš aštuonių vaškuotų jaučio odos juostelių tankiai nupintas ilgas rimbas su sunkiu uosiniu kotu ir žalvariniais žiedais — naudotas tiek jojikų, tiek vikrių kovotojų.',
    mechanicalRule:
      'Karinis artimosios kovos ginklas (Martial Melee Weapon). Žala: 1d4 kertamoji (slashing). Savybės: Finesse (galima atakuoti su STR arba DEX) ir Reach (10 pėd. atakos siekis — atakuoja per 1 langelį neprisiartinant).',
    visualDescription:
      'Tamsios pintos odos rimbas su medine rankena, kabantis ant kablio pačiame kairiajame dirbtuvės sienos krašte.',
    shopkeeperComment:
      '„Vienintelis vienarankis ginklas su tokiu siekiu — kerti priešui per rankas iš dešimties pėdų, o tas net kardu tavęs nepasiekia!“',
    whenToUse:
      'Vikriems kovotojams, vagims (Sneak Attack iš 10 pėd.!), paladinams (Divine Smite per atstumą) ar kūrybiškiems veiksmams su aplinka.',
    sceneHotspot: {
      x: 1,
      y: 21,
      width: 4.5,
      height: 33,
      label: 'Rimbas',
      labelAlign: 'top',
    },
  },
  {
    id: 'hunting-net',
    category: 'weapons',
    name: 'Medžioklinis tinklas',
    dndTerm: 'Net',
    price: '1 auksinas (1 GP)',
    statsSummary: 'Special · Thrown (5/15)',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Tvirtas, beržo degutu įmirkytas kanapinių virvelių tinklas su odiniais ir švininiais svareliais kraštuose — skirtas miško žvėrims ar priešams gyviems sučiupti.',
    mechanicalRule:
      'Karinis nuotolinis ginklas (Martial Ranged Weapon), Thrown (5/15 pėd.). Pataikius į Large arba mažesnę būtybę, ji tampa suvaržyta (Restrained), kol išsilaisvina (Action + DC 10 STR) arba tinklas sukapojamas (AC 10, 5 HP, slashing žala). Atakuojant tinklu per Action/Bonus/Reaction atliekama tik 1 ataka.',
    visualDescription:
      'Didelis tamsių virvių medžioklinis tinklas su suvyniota virve apačioje, pakabintas kairiajame apatiniame dirbtuvės kampe.',
    shopkeeperComment:
      '„Jei kunigaikštis liepė plėšiką ar retą žvėrį atvesti gyvą — meti tinklą, ir visai grupei atakos su pranašumu!“',
    whenToUse:
      'Norint gyvą priešą ar bėglį sustabdyti (Restrained suteikia Advantage visų sąjungininkų atakoms!) arba medžioklėje giriose.',
    sceneHotspot: {
      x: 0.5,
      y: 57,
      width: 7.5,
      height: 39,
      label: 'Tinklas',
      labelAlign: 'center',
    },
  },

  // =========================================================================
  // 3. KELIONĖS PREKĖS, AVALYNĖ IR KAILIAI (4 prekės)
  // =========================================================================
  {
    id: 'leather-backpack',
    category: 'gear',
    name: 'Odinis žygio krepšys',
    dndTerm: 'Backpack',
    price: '2 auksinai (2 GP)',
    statsSummary: 'Talpa 30 lb. / 1 kub. pėd.',
    weight: '5 lb. (~2,3 kg)',
    description:
      'Vandeniui atsparus, iš degutuotos odos (jufto) pasiūtas krepšys su plačiais pečių diržais.',
    mechanicalRule:
      'Talpa: 1 kubinė pėda arba iki 30 lb. (~13,5 kg) įrangos. Prie išorinių dirželių ir sagčių galima papildomai pririšti kailinį guolį bei virvės ritinį.',
    visualDescription:
      'Tvirti rudos degutuotos odos žygio krepšiai su plačiais atvartais ir metalinėmis sagtimis, padėti ant medinio suolo kairėje.',
    shopkeeperComment:
      '„Siuvau iš tikro beržo degutu išdirbto jufto — net per pusdienio liūtį ar brendant per upelį tavo pergamentai ir skiltuvė liks sausi.“',
    whenToUse:
      'Būtiniausia kiekvieno keliautojo kuprinė maistui, įrankiams, drabužiams ir žygio grobiui nešti.',
    sceneHotspot: {
      x: 9.5,
      y: 58,
      width: 9,
      height: 17,
      label: 'Krepšys',
      labelAlign: 'center',
    },
  },
  {
    id: 'fur-bedroll',
    category: 'gear',
    name: 'Kailinis guolis (Avikailiai)',
    dndTerm: 'Bedroll',
    price: '1 auksinas (1 GP)',
    statsSummary: 'Šiltas poilsis (Long Rest)',
    weight: '7 lb. (~3,2 kg)',
    description:
      'Susukamas šiltas lokio, vilko arba išdirbtų avikailių patalas miegui ant šaltos žemės.',
    mechanicalRule:
      'Užtikrina patogų ilgąjį poilsį (Long Rest) po atviru dangumi ir padeda apsisaugoti nuo šalčio sukeliamo išsekimo (Extreme Cold) kartu su šilta apranga.',
    visualDescription:
      'Stori, purus šviesūs avikailiai, tvarkingai sulankstyti ant suolo šalia odinių žygio krepšių.',
    shopkeeperComment:
      '„Žemaitijos girioje rasa šalta net vidurvasarį — pasitiesi avikailį po šonu, ir rytą atsikelsi pailsėjęs be kaulų gėlimo.“',
    whenToUse:
      'Kiekvienai nakvynei miške, prie laužo, pilkapyje ar šaltame požemyje, kai negalima nakvoti smuklėje.',
    sceneHotspot: {
      x: 19,
      y: 67,
      width: 9,
      height: 13,
      label: 'Guolis',
      labelAlign: 'center',
    },
  },
  {
    id: 'leather-boots',
    category: 'gear',
    name: 'Odinės naginės / Auliniai batai',
    dndTerm: "Clothes, traveler's",
    price: '2 auksinai (2 GP)',
    statsSummary: 'Keliautojo avalynė ir apranga',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Kurpiaus pasiūti aukšti degutuotos odos auliniai batai (nepraleidžiantys pelkių vandens), odinė juosta ir kailinė kepurė.',
    mechanicalRule:
      'Keliautojo apranga (Traveler’s Clothes). Tvirti, vandeniui atsparūs auliniai ir odinė apranga saugo žygiuose per pelkes, šlapias girias ir akmenuotus kelius.',
    visualDescription:
      'Eilė tvirtų rudos ir tamsios odos aulinių batų bei žemų naginių, kruopščiai sustatytų palei suolą ant lentinių grindų.',
    shopkeeperComment:
      '„Geras batas žygyje brangesnis už gražų kalaviją! Šitie auliniai padengti degutu ir bičių vašku — per Žemaitijos pelkes sausa koja pereisi.“',
    whenToUse:
      'Ilgiems žygiams per pelkes, brūzgynus ir lietų, taip pat atnaujinant sudėvėtą kelioninę aprangą.',
    sceneHotspot: {
      x: 14,
      y: 81,
      width: 14.5,
      height: 15,
      label: 'Auliniai batai',
      labelAlign: 'center',
    },
  },
  {
    id: 'woolen-blanket',
    category: 'gear',
    name: 'Velta vilnonė gūnia (Apklotas)',
    dndTerm: 'Blanket',
    price: '5 grašiai (5 SP)',
    statsSummary: 'Šiluma ir stovyklos priedanga',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Stora, tankiai austa ir karštame vandenyje suvelta avių vilnos gūnia, sulaikanti šilumą net sudrėkusi ir tinkanti tiek miegui, tiek užsimesti ant pečių budint.',
    mechanicalRule:
      'Suteikia papildomą apsaugą nuo šalčio (kartu su kailiniu guoliu). Taip pat praverčia ugniai slopinti, šviesai uždengti ar sužeistam draugui nešti.',
    visualDescription:
      'Sunkios, tvarkingai sulankstytos rudos ir pilkšvos veltos vilnos gūnios, sukrautos žemoje medinėje dėžėje ant dirbtuvės grindų.',
    shopkeeperComment:
      '„Tik penki grašiai už gerą veltą gūnią! Užsimesi ant pečių sargyboje — nei vėjas, nei šlapdriba nepermuš.“',
    whenToUse:
      'Šaltoms naktims, sargybos pamainoms, žirgui apkloti arba kaip pigi universalios paskirties stovyklos priemonė.',
    sceneHotspot: {
      x: 38.5,
      y: 76.5,
      width: 13,
      height: 10.5,
      label: 'Vilnonė gūnia',
      labelAlign: 'center',
    },
  },

  // =========================================================================
  // 4. DRABUŽIAI, SERMĖGOS IR APEIGINĖ APRANGA (6 prekės)
  // =========================================================================
  {
    id: 'common-linen-clothes',
    category: 'clothing',
    name: 'Prasti lininiai marškiniai ir sermėga',
    dndTerm: 'Clothes, common',
    price: '5 grašiai (5 SP)',
    statsSummary: 'Kasdienė apranga',
    weight: '3 lb. (~1,4 kg)',
    description:
      'Paprasti nebalinto lino marškiniai, virvele sujuostos kelnės ir kasdienė pilkos vilnos sermėga — įprasta Žemaitijos sodiečių ir amatininkų apranga.',
    mechanicalRule:
      'Paprasti drabužiai (Common Clothes). Leidžia lengvai susilieti su vietos gyventojais, valstiečiais ar smuklės lankytojais nepatraukiant dėmesio.',
    visualDescription:
      'Keli kuklūs pilkšvo ir balkšvo lino marškiniai bei kasdienės tunikos, sukabintos aukštoje medinėje spintoje dirbtuvės gilumoje.',
    shopkeeperComment:
      '„Kartais geriausia apsauga — atrodyti kaip paprastam kaimo žmogui. Už penkis grašius aprengsiu taip, kad nė vienas šnipas neatskirs.“',
    whenToUse:
      'Kasdieniam dėvėjimui, atsarginiams drabužiams arba kai reikia nepastebėtai įsimaišyti tarp paprastų miestelėnų ir kaimiečių.',
    sceneHotspot: {
      x: 66.5,
      y: 42,
      width: 9.5,
      height: 18,
      label: 'Marškiniai',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'white-ceremonial-tunic',
    category: 'clothing',
    name: 'Balta lininė apeiginė tunika (Marška)',
    dndTerm: 'Clothes, ceremonial (Robes)',
    price: '1 auksinas (1 GP)',
    statsSummary: 'Šventinė / apeiginė marška',
    weight: '2 lb. (~0,9 kg)',
    description:
      'Iš balinto, smulkiai austo lino pasiūta ilga balta marška, ties krūtine, apykakle ir rankogaliais išsiuvinėta tradiciniais baltiškais geometriniais raštais.',
    mechanicalRule:
      'Apeiginė / šventinė apranga (1 GP, prilygsta Robes). Rodo pagarbą šventvietėse, Alkoje, per baltų šventes ar kalbantis su žyniais bei kaimo seniūnais.',
    visualDescription:
      'Skaisti balta lininė tunika su tamsiu siuvinėtu raštu ties kaklu ir siauru dirželiu per juosmenį, kabanti ant apatinio skersinio viduryje.',
    shopkeeperComment:
      '„Į šventąją Alką ar prie apeiginio aukuro purvina sermėga neisi — balta išsiuvinėta marška parodo deramą pagarbą dievams ir protėviams.“',
    whenToUse:
      'Lankantis Alkoje, dalyvaujant šventėse, derantis su žyniais ar kaip švari šventinė apranga po ilgo žygio.',
    sceneHotspot: {
      x: 37,
      y: 52,
      width: 7,
      height: 23,
      label: 'Marška',
      labelAlign: 'center',
    },
  },
  {
    id: 'hooded-traveler-tunic',
    category: 'clothing',
    name: 'Vilnonė keliautojo sermėga su gobtuvu',
    dndTerm: "Clothes, traveler's",
    price: '2 auksinai (2 GP)',
    statsSummary: 'Keliautojo apranga su gobtuvu',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Storos, natūraliai rusvai žalsvos vilnos keliautojo sermėga su giliu gobtuvu ir puošniai apsiūtu kraštu — patikimai saugo nuo miško vėjo, lietaus ir smalsių žvilgsnių.',
    mechanicalRule:
      'Keliautojo drabužiai (Traveler’s Clothes). Patvari, gamtos spalvų apranga ilgoms kelionėms miškais; gilus gobtuvas saugo nuo kritulių ir padeda paslėpti veidą.',
    visualDescription:
      'Žalsvai rusvos vilnos sermėga su gobtuvu ir siuvinėtu apvadu apačioje, kabanti šalia baltosios marškos.',
    shopkeeperComment:
      '„Miško spalvos vilna nesimatys tarp eglaičių, o gilus gobtuvas ir nuo lietaus paslėps, ir nuo svetimų akių smuklėje.“',
    whenToUse:
      'Žvalgams, reindžeriams ir keliautojams ilgoms kelionėms gamtoje bei norint išlikti nepastebimiems kelyje.',
    sceneHotspot: {
      x: 44.5,
      y: 51,
      width: 7,
      height: 23,
      label: 'Sermėga',
      labelAlign: 'top',
    },
  },
  {
    id: 'sable-marten-fur-coat',
    category: 'clothing',
    name: 'Sabalo ir kiaunės kailiniai',
    dndTerm: 'Clothes, fine',
    price: '15 auksinų (15 GP)',
    statsSummary: 'Prabangi bajorų šuba',
    weight: '6 lb. (~2,7 kg)',
    description:
      'Bajoriški kailiniai (šuba), pasiūti iš brangių kiaunės, bebro ar lūšies kailių, apsiūti gelumbe.',
    mechanicalRule:
      'Prabangi apranga (Fine Clothes). Pabrėžia aukštą kilmę ir turtingumą — padeda socialiniuose patikrinimuose (Persuasion / Deception) tarp bajorų ir pirklių, be to, puikiai saugo nuo didžiojo šalčio (Extreme Cold).',
    visualDescription:
      'Ilgi, vešlūs tamsiai rudo kailio kailiniai plačia apykakle, kabantys kairiausiai ant apatinio drabužių skersinio.',
    shopkeeperComment:
      '„Tikras bajoro pasididžiavimas! Su tokia kiaunės šuba ir į Trakų pilį, ir į Hanzos pirklio puotą įleis be jokių klausimų.“',
    whenToUse:
      'Deryboms su kunigaikščiais, bajorais ir turtingais pirkliais, dvaro priėmimams bei žieminiams žygiams per speigą.',
    sceneHotspot: {
      x: 28,
      y: 51,
      width: 8.5,
      height: 29,
      label: 'Kailiniai',
      labelAlign: 'top',
    },
  },
  {
    id: 'noble-broadcloth-coat',
    category: 'clothing',
    name: 'Gelumbinis bajoriškas žiponas su austa juosta',
    dndTerm: 'Clothes, fine',
    price: '15 auksinų (15 GP)',
    statsSummary: 'Bajoriškas žiponas ir juosta',
    weight: '6 lb. (~2,7 kg)',
    description:
      'Iš importinės tamsiai mėlynai žalios gelumbės pasiūtas bajoriškas žiponas, apsiūtas švelniu kailiu ir sujuostas raudonai auksine rinktine baltiška juosta.',
    mechanicalRule:
      'Prabangi apranga (Fine Clothes). Atveria duris į dvarus, bajorų tarybas ir diplomatines derybas, suteikdama deramą išvaizdą aukštuomenėje.',
    visualDescription:
      'Tamsiai melsvai žalias gelumbinis žiponas kailiniais apvadais ir ryškia raudonai auksine austa juosta, kabantis dešinėje apatinės eilės pusėje.',
    shopkeeperComment:
      '„Gelumbė atplaukė Nemunu iš Hanzos kraštų, o juostą mano sesuo tris savaites audė. Apsivilksi — iškart matys, kad ne prastas keliautojas, o garbingas bajoras!“',
    whenToUse:
      'Diplomatinėms misijoms, priėmimams dvaruose, deryboms su valdžia ar įtikinamai kilmingojo priedangai.',
    sceneHotspot: {
      x: 52,
      y: 50,
      width: 7.5,
      height: 26,
      label: 'Žiponas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'vaidila-ceremonial-costume',
    category: 'clothing',
    name: 'Vaidilos ar apeigų kostiumas',
    dndTerm: 'Clothes, costume',
    price: '5 auksinai (5 GP)',
    statsSummary: 'Apeiginis / burtininko apsiaustas',
    weight: '4 lb. (~1,8 kg)',
    description:
      'Iškilmingas tamsiai mėlyno ir violetinio audeklo apeiginis apsiaustas su giliu gobtuvu, kailiniu pečių apvadu ir sidabriniais baltiškais simboliais.',
    mechanicalRule:
      'Proginė / apeiginė apranga (Costume Clothes). Tinka vaidiloms, kriviams, burtininkams ir bardams apeigoms, pasirodymams arba įtikinamai žynio ar mago maskuotei.',
    visualDescription:
      'Puošnus tamsiai mėlynai violetinis apsiaustas su gobtuvu ir sidabriniais siuvinėtais raštais, stovintis ant manekeno šalia spintos.',
    shopkeeperComment:
      '„Siuvau pagal senųjų žynių pavyzdį — tamsiai mėlynas audinys, sidabriniai siūlai ir švelnus kailio apvadas. Net pats burtininkas aikštėje į tokį žvilgčioja!“',
    whenToUse:
      'Burtininkams, žyniams, vaidiloms ir bardams ritualams, įspūdingiems pasirodymams ar kuriant paslaptingą maskuotę.',
    sceneHotspot: {
      x: 59.5,
      y: 37,
      width: 7,
      height: 26,
      label: 'Vaidilos rūbas',
      labelAlign: 'top',
    },
  },

  // =========================================================================
  // 5. AMATININKO ĮRANKIAI (ARTISAN'S TOOLS — PHB p. 154) (4 prekės)
  // =========================================================================
  {
    id: 'leatherworkers-tools',
    category: 'tools',
    name: 'Odadirbio įrankių rinkinys',
    dndTerm: "Leatherworker's tools",
    price: '5 auksinai (5 GP)',
    statsSummary: "Artisan's Tools · PHB p. 154",
    weight: '5 lb. (~2,3 kg)',
    description:
      'Kreivi odos peiliai, ylos, vaškuoti siūlai, rago gludikliai.',
    mechanicalRule:
      'Leidžia nulupti ir išdirbti nukautų monstrų odas bei taisyti odinius šarvus, diržus ar krepšius poilsio metu (Short/Long Rest) ir įvertinti odos dirbinių kilmę (pagal Xanathar’s Guide ir PHB).',
    visualDescription:
      'Kreivi odos pjaustymo peiliai, ylos, rago gludikliai ir išklotos odos skiautės ant meistro darbstalio.',
    shopkeeperComment:
      '„Jei sumedžiosite baziliską, grifoną ar storą pelkių žvėrį — be gerų kreivų peilių ir ylos tik sugadinsi vertingiausią odą!“',
    whenToUse:
      'Veikėjams su Leatherworker’s Tools įgūdžiu: šarvų taisymui žygyje, monstrų odų lupimui ir dirbinių gamybai.',
    sceneHotspot: {
      x: 64,
      y: 62,
      width: 14,
      height: 11,
      label: 'Odadirbio įrankiai',
      labelAlign: 'center',
    },
  },
  {
    id: 'cobblers-tools',
    category: 'tools',
    name: 'Kurpiaus įrankių rinkinys',
    dndTerm: "Cobbler's tools",
    price: '5 auksinai (5 GP)',
    statsSummary: "Artisan's Tools · PHB p. 154",
    weight: '5 lb. (~2,3 kg)',
    description:
      'Kurpaliai, replės, ylos, storos adatos.',
    mechanicalRule:
      'Leidžia sutvarkyti batus (suteikia pranašumą ilgiems žygiams — grupė gali žygiuoti iki 10 val. per dieną be išsekimo patikrinimo pagal Xanathar’s Guide) arba bato kulne įrengti slaptą ertmę mažam daiktui.',
    visualDescription:
      'Medinės dėžės po darbstaliu, pilnos medinių batų kurpalių, replių, ylų ir storų odinių padų ruošinių.',
    shopkeeperComment:
      '„Sutvarkysi bendražygiams batus prie laužo — nueis dviem valandomis toliau be pūslių! O jei reikia paslėpti raktelį ar raštelį, kulne išskobsi slaptą ertmę.“',
    whenToUse:
      'Ilguose žygiuose (Maintain Shoes taisyklė iš XGtE), pėdsakų analizei (atpažįstant avalynę) ir kontrabandai bato kulne.',
    sceneHotspot: {
      x: 72,
      y: 85,
      width: 16,
      height: 13,
      label: 'Kurpiaus įrankiai',
      labelAlign: 'center',
    },
  },
  {
    id: 'weavers-tools',
    category: 'tools',
    name: 'Audėjo ir siuvėjo įrankių rinkinys',
    dndTerm: "Weaver's tools",
    price: '1 auksinas (1 GP)',
    statsSummary: "Artisan's Tools · PHB p. 154",
    weight: '5 lb. (~2,3 kg)',
    description:
      'Siuvimo adatos, stiprių lininių ir vilnonių siūlų ritės, žirklės, kreida audeklui žymėti ir odinis antpirštis.',
    mechanicalRule:
      'Leidžia per trumpą ar ilgą poilsį sulopyti suplyšusius drabužius, apsiaustus ar palapines, atpažinti audinių kilmę ir net pasisiūti paprastą aprangą ar maskuotę (pagal Xanathar’s Guide ir PHB).',
    visualDescription:
      'Siūlų ritės, aštrios žirklės, adatos ir siuvamos odinės pirštinės ant dešinės meistro stalo pusės šalia žvakės.',
    shopkeeperComment:
      '„Vienas auksinas — o kai krūmai ar vilko nagai suplėšys apsiaustą ar palapinę, su adata ir siūlu per pusvalandį viską sutvarkysi.“',
    whenToUse:
      'Aprangos ir palapinių taisymui žygiuose, audinių ir herbų atpažinimui tiriant užuominas bei maskuotės ruošimui.',
    sceneHotspot: {
      x: 79,
      y: 66,
      width: 13,
      height: 11,
      label: 'Siuvėjo įrankiai',
      labelAlign: 'center',
    },
  },
  {
    id: 'woodcarvers-tools',
    category: 'tools',
    name: 'Lankininko / Medžio drožėjo įrankiai',
    dndTerm: "Woodcarver's tools",
    price: '1 auksinas (1 GP)',
    statsSummary: "Artisan's Tools · PHB p. 154",
    weight: '5 lb. (~2,3 kg)',
    description:
      'Skaptukai, peiliai, obliukai, klijų puodelis.',
    mechanicalRule:
      'Leidžia per trumpą poilsį (Short Rest) išdrožti iki 5 strėlių, o per ilgą poilsį (Long Rest) – iki 20 strėlių arba pataisyti lanką bei medinį skydą (pagal Xanathar’s Guide ir PHB).',
    visualDescription:
      'Sieninis medinis laikiklis su tvarkingai sukabintais skaptukais, drožybos peiliais ir klijų dubenėliu už meistro nugaros.',
    shopkeeperComment:
      '„Skydams lenteles ir pats skaptuoju, todėl visada laikau gerų drožėjo peilių — šauliui girioje per naktį dvidešimt strėlių išsidrožti tikras išsigelbėjimas!“',
    whenToUse:
      'Lankininkams ir miško žvalgams strėlių atsargoms pasipildyti poilsio metu bei mediniams skydams ar lankams taisyti.',
    sceneHotspot: {
      x: 78.5,
      y: 39,
      width: 5.5,
      height: 11,
      label: 'Drožėjo įrankiai',
      labelAlign: 'top',
    },
  },
];
