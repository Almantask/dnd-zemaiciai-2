import { MagicShopItem } from '../types';

export const MAGIC_SHOP_JEWELRY_ITEMS: MagicShopItem[] = [
  // =========================================================================
  // 10. PAPUOŠALAI IR AKSESUARAI — ŽIEDAI (5 prekės)
  // =========================================================================
  {
    id: 'signet-ring',
    category: 'jewelry',
    subGroup: 'Žiedai',
    name: 'Bajoro arba gildijos antspaudinis žiedas',
    dndTerm: 'Signet ring',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Žiedas',
    description:
      'Masyvus žalvarinis arba sidabrinis žiedas su išgraviruotu giminės herbu, pirklių gildijos ženklu arba baltiškais Gediminaičių stulpų motyvais, skirtas laiškams vaške antspauduoti.',
    mechanicalRule:
      'PHB įranga (5 GP). Leidžia palikti unikalų atspaudą antspaudų vaške, patvirtinantį tapatybę, bajoro kilmę arba narystę gildijoje (dažnai padeda socialiniuose Persuasion patikrinimuose).',
    visualDescription:
      'Tvarkingai aksomo dėkle ant kairiosios prekystalio pusės sudėti masyvūs graviruoti žiedai ir antspaudai.',
    shopkeeperComment:
      '„Žodžiais ne kiekvienas patikės, o kai ant laiško spaudą uždedi — ir seniūnas, ir Hanzos pirklys pagarbiau klauso.“',
    whenToUse:
      'Bajorams (Noble), diplomatams, pirkliams ir šnipams dokumentams tvirtinti bei statusui pabrėžti.',
    sceneHotspot: {
      x: 30,
      y: 65,
      width: 11,
      height: 7.5,
      label: 'Žiedų dėklas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'brass-serpent-ring',
    category: 'jewelry',
    subGroup: 'Žiedai',
    name: 'Įvijinis žalvarinis žalčio žiedas',
    dndTerm: 'Brass ring / Trinket',
    price: '5 grašiai (5 SP)',
    metaBadge: 'Žiedas',
    description:
      'Tradicinis baltų įvijinis žalvario žiedas, primenantis aplink pirštą susirangiusį namų globėją žaltį — nešiojamas sėkmei, sveikatai ir kaip atminimo dovana.',
    mechanicalRule:
      'Nemagiškas papuošalas / talismanas (Trinket). Tinka kaip asmeninis simbolis, dovana vietiniams gyventojams arba mainų prekė kaimuose.',
    visualDescription:
      'Kelis kartus susukta šiltai geltono žalvario juostelė su smulkiai įrėžtais žvyneliais ir žalčio galvute.',
    shopkeeperComment:
      '„Žaltys namuose — laimė ir skalsa. Už penkis grašius gražus baltiškas ženklas ant piršto.“',
    whenToUse:
      'Kaip kultūriškai autentiškas aksesuaras, draugystės ženklas arba nedidelė dovana Žemaitijos žmonėms.',
  },
  {
    id: 'silver-amber-ring',
    category: 'jewelry',
    subGroup: 'Žiedai',
    name: 'Sidabrinis žiedas su Baltijos gintaru',
    dndTerm: 'Silver ring / Arcane focus',
    price: '15 auksinų (15 GP)',
    metaBadge: 'Žiedas · Arcane Focus',
    description:
      'Kaltas sidabro žiedas su stambia, skaidria medaus spalvos Baltijos gintaro akute, kurią burtininkai naudoja kaip patogų ir nekrintantį į akis magijos laidininką.',
    mechanicalRule:
      'Gali veikti kaip Arcane Focus (Crystal atitikmuo) — leidžia atlikti materialinius burtų komponentus be kainos, laikant ranką laisvą ar subtiliai slepiant magišką kilmę (DM sutikimu).',
    visualDescription:
      'Tamsinto sidabro lankelis su saulės šviesoje žėrinčia ovalia gintaro akute.',
    shopkeeperComment:
      '„Lazdą ne visur įsineši, o gintaro žiedas ant piršto atrodo kaip bajoro puošmena — kol nepradedi kerėti!“',
    whenToUse:
      'Burtininkams, kerėtojams ir bardams, norintiems elegantiško ir mažiau pastebimo maginio fokuso dvaruose ar miestuose.',
  },
  {
    id: 'poison-ring',
    category: 'jewelry',
    subGroup: 'Žiedai',
    name: 'Nuodytojo žiedas su slėptuve',
    dndTerm: 'Poison ring',
    price: '25 auksinai (25 GP)',
    metaBadge: 'Žiedas · Slėptuvė',
    description:
      'Iš pažiūros prabangus sidabrinis žiedas su tamsiu akmeniu, kurio viršus nepastebimai atsiveria paspaudus slaptą vyrelį — viduje telpa viena nuodų, migdomųjų ar priešnuodžio dozė.',
    mechanicalRule:
      'Talpina 1 dozę skysto arba miltelinio nuodo (Ingested) arba priešnuodžio. Slėptuvei pastebėti reikia sėkmingo DC 15 Investigation patikrinimo; tyliai išberti į taurę padeda Sleight of Hand metimas.',
    visualDescription:
      'Sunkokas tamsaus sidabro žiedas su paslėptu vyreliu po tamsaus onikso akute.',
    shopkeeperComment:
      '„Aš neklausiu, ar viduje laikysi priešnuodį, ar maudos lašą... Tik vyrelio netyčia ant savo sriubos neatvožk.“',
    whenToUse:
      'Šnipams, žudikams (Rogue), diplomatams arba atsargiems veikėjams, norintiems visada po ranka turėti paslėptą dozę.',
  },
  {
    id: 'gold-hanseatic-ring',
    category: 'jewelry',
    subGroup: 'Žiedai',
    name: 'Auksinis Hanzos pirklių žiedas su granatu',
    dndTerm: 'Gold ring with gemstone',
    price: '75 auksinai (75 GP)',
    metaBadge: 'Žiedas · Prabanga',
    description:
      'Iš Rygos ar Dancigo auksakalių atkeliavęs gryno aukso žiedas su briaunuotu tamsiai raudonu granatu — turto, kreditingumo ir aukšto luomo ženklas.',
    mechanicalRule:
      'Vertingas prabangos daiktas (75 GP). Gali būti naudojamas kaip užstatas, kyšis, prabangus priedas prie Fine Clothes dvaro puotose arba brangus komponentas tam tikriems burtams.',
    visualDescription:
      'Blizgus aukso žiedas su ryškiai raudonu šlifuotu granatu, tviskančiu žibintų šviesoje.',
    shopkeeperComment:
      '„Hanzos meistrai auksą lieja gražiai — toks žiedas bet kurioje smuklėje ar pilyje atveria uždaras duris.“',
    whenToUse:
      'Kaip nešiojama turto atsarga (lengviau neštis nei 75 monetas), dovana kilmingiesiems ar įvaizdis derybose.',
  },

  // =========================================================================
  // 10. PAPUOŠALAI IR AKSESUARAI — APYRANKĖS (5 prekės)
  // =========================================================================
  {
    id: 'brass-baltic-bracelet',
    category: 'jewelry',
    subGroup: 'Apyrankės',
    name: 'Juostinė žalvarinė apyrankė su baltiškais raštais',
    dndTerm: 'Brass bracelet',
    price: '2 auksinai (2 GP)',
    metaBadge: 'Apyrankė',
    description:
      'Plati, šiek tiek išgaubta žalvario juostos apyrankė, iškalta tradiciniais Žemaitijos eglutės, saulutės ir žalčiukų raštais — mėgstama tiek vyrų, tiek moterų.',
    mechanicalRule:
      'Nemagiškas tradicinis baltų papuošalas (2 GP). Puikiai tinka dovanai, vietiniams mainams arba veikėjo baltiškam stiliui pabrėžti.',
    visualDescription:
      'Šiltai geltona žalvarinė apyrankė su kruopščiai įkaltais geometriniais raštais ant prekystalio stovo.',
    shopkeeperComment:
      '„Tikras žemaičių kalvio darbas — raštas saugo riešą, o žalvaris gražiai dera prie vilnos ir odos.“',
    whenToUse:
      'Kasdieniam dėvėjimui, vaidybai, dovanoms kaimų seniūnams ar šventėms.',
  },
  {
    id: 'silver-warrior-armlet',
    category: 'jewelry',
    subGroup: 'Apyrankės',
    name: 'Storagalė sidabrinė kario apyrankė',
    dndTerm: 'Silver armlet',
    price: '15 auksinų (15 GP)',
    metaBadge: 'Apyrankė · Sidabras',
    description:
      'Sunki, baltų kariams būdinga atvira sidabrinė apyrankė su sustorintais briaunuotais galais — senovėje tokias kunigaikščiai dovanodavo už narsą mūšyje.',
    mechanicalRule:
      'Vertingas sidabro papuošalas (15 GP). Suteikia kario statuso įspūdį, gali būti panaudota kaip užstatas ar atsarginis sidabro šaltinis.',
    visualDescription:
      'Masyvi, sunkiai lenkta šviesaus sidabro apyrankė su ornamentuotais storais galais.',
    shopkeeperComment:
      '„Tokias ant riešo nešioja vyrai, kurie nebijo nei kryžiuočio ieties, nei lokio nagų. Sunkus, grynas sidabras.“',
    whenToUse:
      'Kariams, barbarams ir bajorams statusui pabrėžti arba kaip vertinga atsarginė valiuta ant rankos.',
    sceneHotspot: {
      x: 76.5,
      y: 45.5,
      width: 14.5,
      height: 8.5,
      label: 'Sidabrinės apyrankės',
      labelAlign: 'center',
    },
  },
  {
    id: 'leather-tooth-bracelet',
    category: 'jewelry',
    subGroup: 'Apyrankės',
    name: 'Pinta odinė apyrankė su žvėries dantimis',
    dndTerm: 'Leather bracelet / Totem',
    price: '1 auksinas (1 GP)',
    metaBadge: 'Apyrankė · Druidic Focus',
    description:
      'Iš trijų juostelių nupinta tamsi odinė riešo apyrankė su įvertais vilko arba šerno dantimis ir kaulo karoliuku — girių medžiotojų ir žynių sėkmės ženklas.',
    mechanicalRule:
      'Gali tarnauti kaip Druidic Focus (Totem atitikmuo) druidams ir girių sekėjams (Ranger/Druid).',
    visualDescription:
      'Stora pinta rudos odos apyrankė su baltais poliruotais žvėries dantimis ir žalvarine sagtele.',
    shopkeeperComment:
      '„Girių žvalgai sako, kad vilko dantis ant riešo ranką padaro tvirtesnę, o žvėris greičiau užuodi.“',
    whenToUse:
      'Druidams kaip patogus riešo fokusas arba medžiotojams (Ranger) ir barbarams kaip totemas.',
  },
  {
    id: 'amber-beaded-bracelet',
    category: 'jewelry',
    subGroup: 'Apyrankės',
    name: 'Gintaro karoliukų riešo apyrankė',
    dndTerm: 'Amber beaded bracelet',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Apyrankė',
    description:
      'Ant tvirtos vaškuotos lininės virvelės suverti šlifuoti auksinio ir konjakinio Baltijos gintaro karoliukai — baltų tikima, kad gintaras traukia šilumą ir gydo sąnarius.',
    mechanicalRule:
      'Vertingas papuošalas (10 GP). Gali būti naudojamas kaip Arcane Focus (Crystal atitikmuo, DM sutikimu) arba prestižinė dovana užsienio pirkliams.',
    visualDescription:
      'Šviesą sugeriantys ir šiltai švytintys įvairių atspalvių gintaro karoliukai ant tvirtos gijos.',
    shopkeeperComment:
      '„Pajūrio auksas! Net Hanzos ponai už gerą Baltijos gintarą kailių ir sidabro negaili.“',
    whenToUse:
      'Kaip elegantiškas papuošalas, dovana derybose su pirkliais arba nedidelis gintaro fokusas.',
  },
  {
    id: 'copper-coil-bracelet',
    category: 'jewelry',
    subGroup: 'Apyrankės',
    name: 'Vijinė vario vielos apyrankė',
    dndTerm: 'Copper coil bracelet',
    price: '5 grašiai (5 SP)',
    metaBadge: 'Apyrankė',
    description:
      'Lengva, keliais žiedais susukta rausvo vario vielos apyrankė — paprasta, patogi ir populiari tarp kaimo žolininkų bei amatininkų.',
    mechanicalRule:
      'Nemagiškas papuošalas (5 SP). Prireikus vario viela gali praversti net kaip paprastas materialinis komponentas (pvz., burtui Message!).',
    visualDescription:
      'Kelių vijų šviesiai rausvo vario spiralė, gražiai apglėbianti riešą.',
    shopkeeperComment:
      '„Už penkis grašius graži puošmena, o jei kerėtojas esi — vario vielutė net žinutės burtui pravers!“',
    whenToUse:
      'Kaip nebrangus papuošalas arba išradingas materialinis komponentas burtui Message (trumpa vario viela).',
  },

  // =========================================================================
  // 10. PAPUOŠALAI IR AKSESUARAI — AUSKARAI (5 prekės)
  // =========================================================================
  {
    id: 'silver-crescent-earrings',
    category: 'jewelry',
    subGroup: 'Auskarai',
    name: 'Sidabriniai mėnulio formos auskarai (Lunulės)',
    dndTerm: 'Silver crescent earrings',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Auskarai · Sidabras',
    description:
      'Tradicinės baltiškos sidabrinės lunulės — jauno mėnulio ragų formos auskarai, išpuošti smulkiais grūdeliais (granuliacija), simbolizuojantys Laimos ir nakties globą.',
    mechanicalRule:
      'Vertingas sidabro papuošalas (10 GP). Mėgstami kilmingųjų, žynių ir keliautojų, vertinančių baltų tradicijas.',
    visualDescription:
      'Ant tamsaus medžio lentelės dešiniojoje spintoje tvarkingai išdėlioti sidabriniai pusmėnulio auskarai ir pakabukai.',
    shopkeeperComment:
      '„Lunulės — seniausias mūsų kraštų grožis. Mėnulio šviesoje sidabras tiesiog atgyja!“',
    whenToUse:
      'Puošmenai dvaro priėmimuose, dovanai arba kaip kultūrinė veikėjo detalė.',
    sceneHotspot: {
      x: 85.5,
      y: 56.5,
      width: 5.5,
      height: 13,
      label: 'Lunulės (Auskarai)',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'amber-drop-earrings',
    category: 'jewelry',
    subGroup: 'Auskarai',
    name: 'Gintaro lašo auskarai',
    dndTerm: 'Amber drop earrings',
    price: '15 auksinų (15 GP)',
    metaBadge: 'Auskarai',
    description:
      'Du idealiai derantys lašo formos skaidraus Baltijos gintaro gabaliukai, įtvirtinti plonuose sidabro arba žalvario kabliukuose.',
    mechanicalRule:
      'Prabangus papuošalas (15 GP). Suteikia išskirtinės išvaizdos derybose ar šventėse.',
    visualDescription:
      'Skaidrūs medaus spalvos gintaro lašai, švelniai linguojantys ant sidabrinių ąselių.',
    shopkeeperComment:
      '„Kaip Jūratės ašaros! Kiekvienas lašas lygiai nušlifuotas, kad saulė kiaurai šviestų.“',
    whenToUse:
      'Prabangiai dovanai, puotoms arba turtingiems personažams.',
    sceneHotspot: {
      x: 35,
      y: 58,
      width: 6.5,
      height: 7.5,
      label: 'Gintaro auskarai',
      labelAlign: 'top',
    },
  },
  {
    id: 'brass-chime-earrings',
    category: 'jewelry',
    subGroup: 'Auskarai',
    name: 'Žalvariniai auskarai su skambučiais',
    dndTerm: 'Brass chime earrings',
    price: '2 auksinai (2 GP)',
    metaBadge: 'Auskarai',
    description:
      'Smulkūs baltiški žalvario auskarai su miniatiūriniais žvangučiais — senovės tikėjimu, jų tylus skambesys atbaido piktąsias dvasias ir piktą akį.',
    mechanicalRule:
      'Nemagiškas papuošalas (2 GP). Pastaba: tyliai skamba judant — prieš sėlinant (Stealth) geriau nusiimti!',
    visualDescription:
      'Žalvarinės ąselės su po tris mažyčius apvalius žvangučius apačioje.',
    shopkeeperComment:
      '„Piktą dvasią skambučiu nuvysi, bet jei nakčia per pilies kiemą sėlinsi — geriau į kišenę įsidėk!“',
    whenToUse:
      'Bardams, šokėjams, šventėms ir kasdieniam baltiškam įvaizdžiui.',
  },
  {
    id: 'river-pearl-earrings',
    category: 'jewelry',
    subGroup: 'Auskarai',
    name: 'Upinių perlų auskarai',
    dndTerm: 'River pearl earrings',
    price: '35 auksinai (35 GP)',
    metaBadge: 'Auskarai · Prabanga',
    description:
      'Reti šiaurinių upių perluočių perlai sidabro apvaduose — kukliai, bet nepaprastai prabangiai atrodantis kunigaikštienių ir turtingų pirklių dukterų papuošalas.',
    mechanicalRule:
      'Aukštos vertės papuošalas (35 GP). Tinka kaip išskirtinė dovana aukštiems asmenims arba mainų vertybė.',
    visualDescription:
      'Švelniai balkšvi, šiek tiek netaisyklingos formos upiniai perlai su sidabro karūnėlėmis.',
    shopkeeperComment:
      '„Šimtus kriauklių reikia peržiūrėti, kol rasi du vienodus perlus. Tikra retenybė.“',
    whenToUse:
      'Diplomatijoje, dovanoms bajorams ir kaip vertinga, lengva turto forma.',
  },
  {
    id: 'bone-feather-earrings',
    category: 'jewelry',
    subGroup: 'Auskarai',
    name: 'Kaulo ir kranklio plunksnos auskarai',
    dndTerm: 'Bone & feather earrings',
    price: '5 grašiai (5 SP)',
    metaBadge: 'Auskarai',
    description:
      'Iš paukščio kaulo išdrožti smulkūs karoliukai, surišti su juodomis kranklio plunksnomis ir plona vario vielute — miško raganių ir žvalgų mėgstamas ženklas.',
    mechanicalRule:
      'Nemagiškas aksesuaras (5 SP). Suteikia išraiškingą gamtos, raganiaus ar girios klajoklio įvaizdį.',
    visualDescription:
      'Juodos melsvo atspalvio kranklio plunksnos su smulkiais baltos kaulo drožiniais.',
    shopkeeperComment:
      '„Kranklys viską girioje mato — kas jo plunksną prie ausies nešioja, tas ir miško šnabždesį lengviau išgirsta.“',
    whenToUse:
      'Druidams, žvalgams (Ranger), raganiams (Warlock) ir visiems gamtos klajūnams.',
  },

  // =========================================================================
  // 10. PAPUOŠALAI IR AKSESUARAI — PAKABUKAI (6 prekės)
  // =========================================================================
  {
    id: 'holy-symbol-amulet',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Šventasis Perkūno arba Saulės medalionas',
    dndTerm: 'Holy symbol: Amulet',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Pakabukas · Holy Symbol',
    description:
      'Žalvarinis arba sidabruotas apvalus medalionas su aštuonių stipinų Saulės ratu arba Perkūno ugnies kryžiumi — šventasis tikėjimo ženklas, kabinamas ant kaklo.',
    mechanicalRule:
      'PHB Holy Symbol (Amulet, 5 GP, 1 lb.). Būtinas Cleric ir Paladin klasėms kaip burtų laidininkas (Spellcasting Focus) bei naudojant Channel Divinity. Galima nešioti matomai ant kaklo arba laikyti rankoje.',
    visualDescription:
      'Dešiniajame spintos šone kabantis didelis drožtas saulės ratas ir po juo suverti žalvariniai Perkūno bei Saulės medalionai.',
    shopkeeperComment:
      '„Šventas ženklas ant krūtinės — ir maldai, ir burtui, ir kad vėlės bei tamsos padarai žinotų, kieno globoje žengi.“',
    whenToUse:
      'Būtinas kiekvienam Cleric ir Paladin veikėjui kaip patikimas šventasis burtų fokusas.',
    sceneHotspot: {
      x: 91.5,
      y: 31,
      width: 8,
      height: 26,
      label: 'Saulės medalionas',
      labelAlign: 'center',
      labelHAlign: 'right',
    },
  },
  {
    id: 'baltic-torc',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Vijinė sidabrinė arba žalvarinė antkaklė',
    dndTerm: 'Torc / Necklace',
    price: '5 GP (žalvarinė) / 25 GP (sidabrinė)',
    metaBadge: 'Pakabukas · Antkaklė',
    description:
      'Klasikinė baltų diduomenės ir karių antkaklė, susukta iš kelių tvirtų žalvario arba gryno sidabro vijų su užkabinamais kilpiniais galais — garbingas kilmės ir galios ženklas.',
    mechanicalRule:
      'Vertingas statuso papuošalas (5 GP žalvarinė, 25 GP sidabrinė). Žemaitijoje ir LDK bajorų sluoksniuose tokia antkaklė iš karto parodo aukštą padėtį.',
    visualDescription:
      'Stora, spindinti susukto metalo antkaklė, tvarkingai gulinti ant medinio stovo.',
    shopkeeperComment:
      '„Žalvarinė — geram kariui, o sidabrinė — tikram bajorui ar kunigaikščio dvariškiui! Sunkiai guli ant pečių, bet pagarba dar sunkesnė.“',
    whenToUse:
      'Statusui pabrėžti derybose su bajorais, iškilmėms arba kaip prestižinis apdovanojimas.',
    sceneHotspot: {
      x: 63.5,
      y: 51,
      width: 5.5,
      height: 6.2,
      label: 'Antkaklė',
      labelAlign: 'top',
    },
  },
  {
    id: 'wolf-fang-talisman',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Vilko ilties arba meškos nago talismanas',
    dndTerm: 'Druidic focus: Totem amulet',
    price: '1 auksinas (1 GP)',
    metaBadge: 'Pakabukas · Druidic Focus',
    description:
      'Ant odinio dirželio pakabinta tikra girios vilko iltis arba lokio nagas, apjuostas žalvario vielute ir įrėžtu apsaugos ženklu.',
    mechanicalRule:
      'PHB Druidic Focus (Totem, 1 GP). Druidai gali jį naudoti kaip burtų laidininką vietoj paprastų materialinių komponentų be kainos.',
    visualDescription:
      'Lenkta balta vilko iltis ir tamsus lokio nagas su žalvariniu apkaustu ant tvirtos odinės virvelės.',
    shopkeeperComment:
      '„Vieno auksinio kaina, o girios dvasios iš karto atpažįsta savą žmogų.“',
    whenToUse:
      'Druidams kaip pigus ir patogus kaklo fokusas, taip pat kariams bei žvalgams kaip narsos talismanas.',
  },
  {
    id: 'raw-amber-pendant',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Neapdirbto gintaro pakabukas ant virvelės',
    dndTerm: 'Arcane focus: Amber pendant',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Pakabukas · Arcane Focus',
    description:
      'Natūralus, jūros bangų apgludintas stambus Baltijos gintaro luitas, pervertas odine virvele — išlaikęs visą gamtinę elektrinę ir maginę galią.',
    mechanicalRule:
      'Veikia kaip Arcane Focus (Crystal atitikmuo, 10 GP). Burtininkams (Wizard, Sorcerer, Warlock) leidžia atlikti burtus be įprastų materialinių komponentų, laikant pakabuką delne.',
    visualDescription:
      'Netaisyklingos formos, šiltai švytintis neapdirbto gintaro gabalas ant pintos odos virvelės.',
    shopkeeperComment:
      '„Nešlifuotas gintaras stipriausiai laiko magiją — kai priglaudi prie širdies, net žaibo kibirkštį gali pajusti.“',
    whenToUse:
      'Sorcerer, Warlock ir Wizard veikėjams kaip patogus kaklo burtų laidininkas, kurio nepamesi mūšyje.',
    sceneHotspot: {
      x: 80.8,
      y: 56,
      width: 4.6,
      height: 12,
      label: 'Gintaro pakabukas',
      labelAlign: 'center',
    },
  },
  {
    id: 'silver-locket',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Sidabrinis atverčiamas medalionas',
    dndTerm: 'Silver locket',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Pakabukas · Slėptuvė',
    description:
      'Smulkus, plokščias sidabrinis atverčiamas medalionas su gėlių arba baltiškos žvaigždės raižiniu — viduje galima laikyti plaukų sruogą, miniatiūrinį piešinį arba slaptą raštelį.',
    mechanicalRule:
      'Vertingas papuošalas (10 GP). Patogus asmeniniams prisiminimams, mažam slaptam rašteliui arba kaip brangus asmeninis daiktas (pvz., burtui Scrying ar vaidybai).',
    visualDescription:
      'Ovalus sidabro medalionas su mažu vyreliu ir subtiliu rankų darbo graviravimu ant grandinėlės.',
    shopkeeperComment:
      '„Kas viduje mylimosios garbaną nešioja, o kas — užšifruotą žinutę. Mano reikalas tik parduoti.“',
    whenToUse:
      'Vaidybai, slaptoms žinutėms perduoti, dovanai arba asmeninei veikėjo istorijai.',
  },
  {
    id: 'fine-amber-necklace',
    category: 'jewelry',
    subGroup: 'Pakabukai',
    name: 'Didysis gintaro karolių vėrinys',
    dndTerm: 'Fine amber necklace',
    price: '50 auksinų (50 GP)',
    metaBadge: 'Pakabukas · Prabanga',
    description:
      'Įspūdingas dviejų eilių vėrinys iš kruopščiai atrinktų, stambių medaus ir raudonojo gintaro karolių — vertingiausias Baltijos pakrantės papuošalas.',
    mechanicalRule:
      'Prabangos vertybė (50 GP). Galima dėvėti iškilmėse, naudoti kaip didelės vertės dovaną kunigaikščio dvare arba kaip kapitalo atsargą kelionėse.',
    visualDescription:
      'Ant galinės dešiniosios lentynos biustų išdėlioti puošnūs vėriniai iš stambių aukso ir gintaro karolių.',
    shopkeeperComment:
      '„Penkiasdešimt auksinų — bet kiekvienas karolis kaip maža saulė! Net Krokuvos ar Vilniaus pilyje tokio pavydėtų.“',
    whenToUse:
      'Dvaro puotoms, deryboms su aukštais didžiūnais ir kaip kompaktiškas 50 GP turto vienetas.',
    sceneHotspot: {
      x: 59,
      y: 41.5,
      width: 15.5,
      height: 11,
      label: 'Gintaro vėriniai',
      labelAlign: 'top',
    },
  },

  // =========================================================================
  // 11. MAGIŠKI PAPUOŠALAI IR TALISMANAI (Common & Uncommon – 11 prekių)
  // =========================================================================
  {
    id: 'earrings-of-message',
    category: 'magic_jewelry',
    name: 'Vėjo šnabždesio auskarai',
    dndTerm: 'Earrings of Message',
    price: '100 auksinų (100 GP)',
    metaBadge: 'Common Magic · 5 krūviai',
    description:
      'Lengvi sidabriniai auskarai su plonyčiais vėjo sparnelių raižiniais — leidžiantys vėjo gūsiu nusiųsti tylų šnabždesį kitam asmeniui ir išgirsti jo atsakymą.',
    mechanicalRule:
      'Common Magic Item (nereikalauja Attunement). Turi 5 krūvius (atgauna 1d4+1 kiekvieną aušrą). Išnaudojus 1 krūvį, galima išleisti burtą Message (120 pėdų nuotolis, pereina net per plonas sienas; girdi tik taikinys ir gali tyliai atsakyti).',
    visualDescription:
      'Ploni sidabriniai sparnelio formos auskarai, kuriuose net ramioje patalpoje tarsi girdisi vos juntamas šlamėjimas.',
    shopkeeperComment:
      '„Šnabžtelėsi per visą menę — o sargybinis šalia nieko negirdės! Puikus daiktas slaptoms deryboms.“',
    whenToUse:
      'Slaptam bendravimui per sienas ar per minią, kai negalima garsiai kalbėti arba grupėje nėra burtininko su Message.',
  },
  {
    id: 'clockwork-amulet',
    category: 'magic_jewelry',
    name: 'Žiniuonio tikslumo pakabukas',
    dndTerm: 'Clockwork Amulet',
    price: '100 auksinų (100 GP)',
    metaBadge: 'Common Magic · 1×/dieną',
    description:
      'Iš Hanzos meistrų parvežtas ir žynio užkerėtas žalvarinis medalionas su smulkiais dantratukais bei žvaigždžių ženklais viduje — lemiamą akimirką užtikrinantis ramų, tikslų smūgį.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 137, nereikalauja Attunement). Kartą per dieną (atsinaujina auštant), kai darai atakos metimą (Attack Roll), vietoj d20 metimo gali pasirinkti automatinį rezultatą 10 (plius visi tavo puolimo priedai).',
    visualDescription:
      'Apvalus vario ir žalvario pakabukas, kurio viduje tyliai tiksi smulkūs magiški dantračiai.',
    shopkeeperComment:
      '„Kai negali sau leisti prašauti — pasikliauk ne aklu likimu, o žiniuonio tikslumu!“',
    whenToUse:
      'Kai priešo AC nesunkiai pasiekiamas su 10 + bonusas, o lemiamo smūgio ar burto atakos prašauti tikrai negalima.',
  },
  {
    id: 'ring-of-jumping',
    category: 'magic_jewelry',
    name: 'Miško žvėries šuolio žiedas',
    dndTerm: 'Ring of Jumping',
    price: '250 auksinų (250 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Žalvarinis ir sidabrinis žiedas su išraižytos lūšies arba elnio ženklu, pripildantis kojas laukinio žvėries stangrumo ir šuolio galios.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 191, reikalauja Attunement). Dėvėdamas gali Bonus Action panaudoti burtą Jump tik sau pačiam (3× šuolio nuotolis 1 minutei), bet šuolio ilgis negali viršyti tavo likusio judėjimo greičio.',
    visualDescription:
      'Tamsinto sidabro žiedas su smulkiai iškaltais bėgančio elnio ir lūšies siluetais.',
    shopkeeperComment:
      '„Peršoksi per griovį, ant žemos stogo atbrailos ar per priešų galvas lyg girios lūšis!“',
    whenToUse:
      'Kariams, vienuoliams (Monk) ir žvalgams kliūtims įveikti, pilies sienoms pasiekti ar staigiems taktiniams šuoliams mūšyje.',
  },
  {
    id: 'amulet-of-the-drunkard',
    category: 'magic_jewelry',
    name: 'Gero midaus pakabukas',
    dndTerm: 'Amulet of the Drunkard',
    price: '250 auksinų (250 GP)',
    metaBadge: 'Uncommon · 1×/dieną',
    description:
      'Žalvarinis pakabukas su bičių korio ir midaus rago ženklu, kvepiantis medumi ir apyniais — paverčiantis gerą gurkšnį midaus ar alaus tikru gyvybės eliksyru.',
    mechanicalRule:
      'Uncommon Magic Item (nereikalauja Attunement). Kartą per dieną (atsinaujina auštant), išgėrus 1 pintą alaus, midaus ar vyno, akimirksniu atstato 4d4 + 4 HP! (Be to, apsaugo nuo paprasto girtumo pagirių).',
    visualDescription:
      'Šiltai geltono žalvario pakabukas su apynių spurgais ir gintaro lašeliu viduryje.',
    shopkeeperComment:
      '„Smuklininkas tave mylės, o draugai pavydės — vienas bokalas gero midaus per dieną užgydys žaizdas kaip didysis teriakas!“',
    whenToUse:
      'Puikus kasdienis, neišsenkantis gydymo šaltinis (4d4+4 HP per dieną be jokių eliksyrų pirkimo) bet kuriam veikėjui.',
  },
  {
    id: 'ring-of-swimming',
    category: 'magic_jewelry',
    name: 'Undinės / Vandenio žiedas',
    dndTerm: 'Ring of Swimming',
    price: '300 auksinų (300 GP)',
    metaBadge: 'Uncommon · Be Attunement',
    description:
      'Melsvo stiklo ir sidabro žiedas su banguotais upės raštais, suteikiantis plaukikui vandenio lengvumą net srauniose upėse ar vilkint sunkią įrangą.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 193, nereikalauja Attunement). Dėvėdamas šį žiedą įgyji 40 pėdų plaukimo greitį (Swimming Speed 40 ft.).',
    visualDescription:
      'Sidabrinis žiedas su permatomu upės vandens spalvos akmeniu, kuriame tarsi raibuliuoja bangos.',
    shopkeeperComment:
      '„Su šituo žiedu ir Nemuną skersai perplauksi, ir pelkės ežere nenuskęsi — net jei prie diržo kalavijas kabo!“',
    whenToUse:
      'Vandens nuotykiams, upių persikėlimams, nuskendusiems lobių laivams tyrinėti ir kovoms po vandeniu.',
  },
  {
    id: 'periapt-of-health',
    category: 'magic_jewelry',
    name: 'Žalčio apsaugos nuo ligų talismanas',
    dndTerm: 'Periapt of Health',
    price: '350 auksinų (350 GP)',
    metaBadge: 'Uncommon · Be Attunement',
    description:
      'Sidabrinis pakabukas su dviem susipynusiais šventaisiais žalčiais ir smaragdo žalumos akmenėliu — senųjų žynių apsauga nuo maro, pelkių drugio ir užkratų.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 184, nereikalauja Attunement). Dėvėdamas tampi visiškai atsparus (Immune) bet kokioms ligoms. Jei jau sergi, liga nuslopinama visam laikui, kol dėvi talismaną.',
    visualDescription:
      'Sidabro medalionas su susivijusiais žalčiais ir šviesiai žaliu poliruotu akmeniu centre.',
    shopkeeperComment:
      '„Pelkių karštinė, nemirėlių užkratas ar miesto maras — kol žaltys ant krūtinės, jokia liga tavęs neįveiks.“',
    whenToUse:
      'Žygiams į užkrėstas pelkes, kovoms prieš nemirėlius (pvz., mumijas, maro padarus) arba gydytojams.',
    sceneHotspot: {
      x: 76.5,
      y: 55.5,
      width: 4.3,
      height: 11.5,
      label: 'Žalčio talismanas',
      labelAlign: 'top',
    },
  },
  {
    id: 'ring-of-warmth',
    category: 'magic_jewelry',
    name: 'Gabijos židinio šilumos žiedas',
    dndTerm: 'Ring of Warmth',
    price: '400 auksinų (400 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Auksuotas žalvario žiedas su ryškiai raudonu granatu, nuolat skleidžiantis jaukią, švelnią namų židinio šilumą net per didžiausią Žemaitijos speigą.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 193, reikalauja Attunement). Suteikia atsparumą šalčio žalai (Resistance to Cold damage). Taip pat tu ir viskas, ką dėvi ar neši, esate apsaugoti nuo ekstremalaus šalčio iki -50 °F (-45 °C).',
    visualDescription:
      'Šiltas liesti aukso ir žalvario žiedas su liepsnos spalvos granatu, kuris niekada neapšąla.',
    shopkeeperComment:
      '„Pūga, ledinis vanduo ar šalčio pabaisos kvėpavimas — Gabijos šiluma pusę šalčio žalos tiesiog ištirpdo.“',
    whenToUse:
      'Žiemos žygiams, kalnų ekspedicijoms ir kovoms prieš šalčio magiją ar ledo pabaisas.',
    sceneHotspot: {
      x: 63.5,
      y: 64,
      width: 6.5,
      height: 8.5,
      label: 'Šilumos žiedas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'brooch-of-shielding',
    category: 'magic_jewelry',
    name: 'Laimos globos segė / pakabukas',
    dndTerm: 'Brooch of Shielding',
    price: '400 auksinų (400 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Senoji baltų pasaginė sidabro segė, išpuošta Laimos pynės ir žvaigždžių ženklais — akimirksniu išsklaidanti priešo kerų strėles ir slopinanti grynosios jėgos smūgius.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 156, reikalauja Attunement). Suteikia atsparumą jėgos žalai (Resistance to Force damage) ir visišką imunitetą (Immunity) burto Magic Missile žalai!',
    visualDescription:
      'Puošni pasaginė sidabro segė su gintaro inkrustacijomis ir smulkiai išraižytu apsauginiu ratu.',
    shopkeeperComment:
      '„Priešo raganius paleis į tave magiškas strėles — o jos tik kibirkštimis subyrės į Laimos segę!“',
    whenToUse:
      'Kovose prieš burtininkus (Magic Missile visiškai nebedaro žalos!) ir pabaisas, darančias Force žalą.',
  },
  {
    id: 'periapt-of-wound-closure',
    category: 'magic_jewelry',
    name: 'Gyvybės lašo pakabukas',
    dndTerm: 'Periapt of Wound Closure',
    price: '400 auksinų (400 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Sidabrinis rėmelis su viduje sustingusiu tamsiai raudonu kraujo gintaro lašu — stebuklingai užtraukiantis kraujuojančias žaizdas ir padvigubinantis poilsio gydomąją jėgą.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 184, reikalauja Attunement). Automatiškai stabilizuoja tave (Stabilize) kiekvieną kartą, kai pradedi ėjimą mirdamas prie 0 HP. Be to, per Short Rest leidžiant Hit Dice, kiekvieno kauliuko atstatomi HP padvigubinami!',
    visualDescription:
      'Ašaros formos tamsiai raudonas gintaro lašas, apjuostas sidabrinėmis ąžuolo lapų šakelėmis.',
    shopkeeperComment:
      '„Vienas patikimiausių gyvybės saugiklių! Net jei krisi be sąmonės, žaizdos pačios sustos kraujuoti, o per atokvėpį atsigausi dvigubai greičiau.“',
    whenToUse:
      'Priešakinių linijų kariams, barbarams ir paladinams — dramatiškai padidina išgyvenamumą ir Short Rest efektyvumą.',
  },
  {
    id: 'ring-of-mind-shielding',
    category: 'magic_jewelry',
    name: 'Tylos ir paslapčių žiedas',
    dndTerm: 'Ring of Mind Shielding',
    price: '450 auksinų (450 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Tamsus sidabro žiedas su pilkuoju mėnulio akmeniu, užveriantis tavo mintis nuo bet kokių burtininkų, tardytojų ar dvasių žvilgsnio.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 191, reikalauja Attunement). Tampi atsparus minčių skaitymui, melo aptikimui (tiesos burtams), būdo (alignment) ar būtybės tipo nustatymui magija; telepatija veikia tik tau leidus. Veiksmu gali padaryti patį žiedą nematomą. Mirties atveju gali pasirinkti perkelti savo sielą į žiedą.',
    visualDescription:
      'Glotnus, tamsintas sidabro žiedas su miglotai švytinčiu pilku akmeniu, kuris gali tapti visiškai nematomas ant piršto.',
    shopkeeperComment:
      '„Kai saugai kunigaikščio paslaptis ar eini į priešo pilį — joks burtininkas tavo minčių neišskaitys.“',
    whenToUse:
      'Šnipams, diplomatams, burtininkams ir visiems, kas turi paslapčių, kurias būtina apsaugoti nuo telepatijos ir Zone of Truth.',
  },
  {
    id: 'bracers-of-archery',
    category: 'magic_jewelry',
    name: 'Žalvarinės medžiotojo apyrankės',
    dndTerm: 'Bracers of Archery',
    price: '450 auksinų (450 GP)',
    metaBadge: 'Uncommon · Attunement',
    description:
      'Tvirtos odinės ir žalvariu kaustytos baltų lankininko riešo apsaugos, išraižytos sakalo sparnais — sulaikančios templės smūgį ir nukreipiančios strėlę su mirtina jėga.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 156, reikalauja Attunement). Suteikia įgūdį (Proficiency) naudoti Longbow ir Shortbow, o kiekvienas pataikymas su šiais lankais padaro +2 papildomos žalos (damage)!',
    visualDescription:
      'Ant dešiniosios prekystalio pusės stovo sukabintos tvirtos odos ir puošnaus žalvario apyrankės su baltiškais raštais.',
    shopkeeperComment:
      '„Šaudyklos meistras tik galvą palinguotų — su šitomis apyrankėmis kiekviena tavo lanko strėlė sminga giliau ir tiksliau!“',
    whenToUse:
      'Geriausia investicija bet kuriam lankininkui (Ranger, Fighter, Rogue): pastovus +2 žalos priedas kiekvienai strėlei!',
    sceneHotspot: {
      x: 58,
      y: 56.5,
      width: 8,
      height: 9,
      label: 'Apyrankės',
      labelAlign: 'top',
    },
  },
];
