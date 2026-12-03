import {
  MagicShopCategory,
  MagicShopCraftingRule,
  MagicShopItem,
  MagicShopService,
} from '../types';
import { MAGIC_SHOP_ARCANA_ITEMS } from './magicShopArcanaData';
import { MAGIC_SHOP_JEWELRY_ITEMS } from './magicShopJewelryData';

export const MAGIC_SHOP_MERCHANT = {
  name: 'Žiniuonis Gedvydas',
  role: 'Žolininkas, alchemikas ir burtų krautuvininkas',
  shopName: 'Magijos ir žolelių parduotuvė',
  shopSubtitle: 'Žolelės, eliksyrai, nuodai, fokusai, ritiniai ir talismanai',
  greeting:
    'Tebūnie šviesi tavo diena, keliautojau! Palauk akimirką, tik pasversiu gintaro dulkes... Mano krautuvėje rasi viską nuo gyvybės midaus, miško žolelių ir parako iki burtininko fokusų, ritinių, baltiškų papuošalų bei retų talismanų. O jei atsinešei nepažįstamą radinį ar senovinį raštą — galiu jį išsiaiškinti vietoje!',
  hotspot: {
    x: 45.5,
    y: 45,
    width: 12,
    height: 21,
  },
};

export const MAGIC_SHOP_CATEGORIES: MagicShopCategory[] = [
  {
    id: 'healing',
    numberLabel: '1',
    title: 'Gydomieji gėrimai, tepalai ir tvarstliava',
    shortTitle: 'Gydymas',
    intro:
      'Gyvybės midus, didysis teriakas, žolininko tvarsčiai, priešnuodžiai, šventintas alkos vanduo ir kvapnūs sakų aliejai (PHB).',
  },
  {
    id: 'alchemy',
    numberLabel: '2',
    title: 'Alcheminiai mišiniai ir ugnis',
    shortTitle: 'Alchemija',
    intro:
      'XV a. pradžioje LDK ir Ordino pilyse jau dirba parako meistrai (puškoriai) ir alchemikai — čia rasi ugnies puodynes, vitriolį, degutą ir juodąjį paraką (PHB ir DMG).',
  },
  {
    id: 'poisons',
    numberLabel: '3',
    title: 'Nuodai ir migdomosios žolės',
    shortTitle: 'Nuodai',
    intro:
      'Nuo paprasto angies tepalo strėlėms iki retų pelkių nuokanos, drignės ar Aitvaro nuodų (PHB p. 153 ir DMG p. 257–258).',
    dmNote:
      'Oficialiose D&D 5e taisyklėse nuodai skirstomi į 4 tipus: Sužeidimo (Injury) – tepami ant ginklų ar strėlių; Prarijimo (Ingested) – pilami į alų ar maistą; Įkvėpimo (Inhaled) – pūtimo milteliai; Kontaktiniai (Contact) – tepami ant daiktų. Paprastą nuodą rasi pas bet kurį miško raganių, o brangesnius – tik per slaptus ryšius.',
  },
  {
    id: 'tools',
    numberLabel: '4',
    title: 'Žiniuonio įrankiai, indai ir reikmenys',
    shortTitle: 'Įrankiai ir indai',
    intro:
      'Žolininko, alchemiko ir nuodytojo rinkiniai, raganavimo kapšas, vaidilos ir burtininko ženklai, stiklo buteliai bei tikslios svarstyklėlės (PHB).',
  },
  {
    id: 'focuses',
    numberLabel: '5',
    title: 'Maginiai laidininkai (Fokusai)',
    shortTitle: 'Fokusai',
    intro:
      'Burtininkams (Wizard, Sorcerer, Warlock, Bard, Druid) nereikia paprastų materialinių burtų komponentų, jei jie rankoje laiko savo maginį fokusą (PHB p. 150).',
  },
  {
    id: 'books',
    numberLabel: '6',
    title: 'Knygos ir raštvedybos reikmenys',
    shortTitle: 'Knygos ir raštas',
    intro:
      'Kaustytos burtų knygos, kronikos, ąžuolo gumbų ir magiškas aukso rašalas, pergamentas, Hanzos popierius bei kaligrafo ir kartografo įrankiai (PHB p. 150, 114).',
  },
  {
    id: 'components',
    numberLabel: '7',
    title: 'Brangūs burtų komponentai',
    shortTitle: 'Komponentai',
    intro:
      'Konkretūs brangūs komponentai, kurių paprastas fokusas nepakeičia (Find Familiar, Identify, Revivify, Raise Dead ir kiti).',
  },
  {
    id: 'scrolls',
    numberLabel: '8',
    title: 'Burtų ritiniai',
    shortTitle: 'Ritiniai',
    intro:
      'Vienkartiniai burtų ritiniai ant pergamento ar beržo tošies (DMG ir XGtE p. 133, 174). Cantrip–2 lygio ritinių yra vietoje, o 3+ lygio tenka užsakyti iš anksto.',
  },
  {
    id: 'common_magic',
    numberLabel: '9',
    title: 'Smulkūs magiški daiktai (Common Magic Items)',
    shortTitle: 'Magiški daiktai',
    intro:
      'XGtE p. 136 smulkūs stebuklingi daiktai — nesuteikia didelio kovinio pranašumo, bet yra neįkainojami vaidybai ir kelionėms.',
  },
  {
    id: 'jewelry',
    numberLabel: '10',
    title: 'Papuošalai ir aksesuarai',
    shortTitle: 'Papuošalai',
    intro:
      'Baltiški ir Hanzos žiedai, apyrankės, mėnulio auskarai (lunulės), antkaklės, šventieji medalionai bei gintaro vėriniai.',
  },
  {
    id: 'magic_jewelry',
    numberLabel: '11',
    title: 'Magiški papuošalai ir talismanai',
    shortTitle: 'Talismanai',
    intro:
      'Common ir Uncommon retumo užkerėti žiedai, auskarai, pakabukai ir apyrankės, saugantys nuo šalčio, ligų, kerų ar stiprinantys lankininką.',
  },
];

export const MAGIC_SHOP_SERVICES: MagicShopService[] = [
  {
    id: 'service-identify',
    title: 'Daikto ar ginklo prigimties atpažinimas',
    dndTerm: 'Identify',
    price: '20–50 auksinų (20–50 GP)',
    description:
      'Žynys apsmilko rastą kalaviją ar žiedą kadagiais, panyra į transą (arba miesto astrologas patikrina jį per perlo tirpalą ir žvaigždžių lenteles) ir tiksliai pasako visas magiškas daikto savybes bei kaip jį aktyvuoti.',
  },
  {
    id: 'service-comprehend-languages',
    title: 'Svetimų raštų išvertimas',
    dndTerm: 'Comprehend Languages',
    price: '10–25 auksinai (10–25 GP)',
    description:
      'Raštininkas arba žynys išverčia bet kokį raštą: kryžiuočių slaptą laišką, senovės runas ant akmens, lotynišką pergamentą ar totorių jarlyką.',
  },
  {
    id: 'service-animal-messenger',
    title: 'Žinios siuntimas per kranklį ar sakalą',
    dndTerm: 'Animal Messenger',
    price: '15 auksinų (15 GP)',
    description:
      'Išmokytas paukštis arba miško gyvūnas nuneša žodinę žinutę per maždaug 50 mylių per parą nurodytam asmeniui.',
  },
  {
    id: 'service-sending',
    title: 'Žinios siuntimas mintimis per vėlių pasaulį',
    dndTerm: 'Sending',
    price: '90 auksinų (90 GP)',
    description:
      'Momentinis 25 žodžių minčių pranešimas bet kuriam pažįstamam žmogui bet kokiu atstumu — ir jo trumpas atsakymas atgal.',
  },
  {
    id: 'service-spell-copying',
    title: 'Burtų perrašymas iš žynio rinkinio',
    dndTerm: 'Copying Spells (Wizard)',
    price: '25–50 auksinų (25–50 GP) / už burto lygį',
    description:
      'Jei grupės Wizard nori nusirašyti naują burtą iš krautuvės šeimininko knygos ar tošies lentelių, meistras prašo 25–50 GP už kiekvieną burto lygį vien už leidimą pasinaudoti jo užrašais (plius paties žaidėjo išlaidos magiškam rašalui — 50 GP ir 2 val. už lygį).',
  },
];

export const MAGIC_SHOP_CRAFTING_RULES: MagicShopCraftingRule[] = [
  {
    id: 'rule-brewing-healing',
    title: 'Gydymo eliksyrų virimas stovykloje',
    dndReference: 'Brewing Potions of Healing · XGtE p. 130',
    summary: '1 darbo diena (8 val.) + 25 GP žolelių + Herbalism Kit įgūdis',
    details:
      'Žaidėjas, turintis įgūdį naudotis žolininko rinkiniu (Herbalism kit proficiency), gali pats išvirti Gyvybės midų (Potion of Healing). Tam reikia 1 darbo dienos (8 val.) ir 25 auksinų (25 GP) vertės žolelių, kurias galima nusipirkti šioje krautuvėje arba surinkti girioje.',
  },
  {
    id: 'rule-alchemist-rest',
    title: 'Alcheminių mišinių gamyba per poilsį',
    dndReference: "Alchemist's Supplies · XGtE p. 79",
    summary: 'Per Long Rest · 1 dozė už 50 % oficialios kainos žaliavų',
    details:
      'Turint alchemiko įrankius (ir įgūdį), per ilgąjį poilsį (Long Rest) galima pagaminti 1 dozę rūgšties (Acid), alcheminės ugnies (Alchemist’s Fire), priešnuodžio (Antitoxin), aliejaus ar kvepalų, sunaudojant žaliavų už pusę (50 %) to daikto oficialios kainos.',
  },
  {
    id: 'rule-harvesting-poison',
    title: 'Nuodų išgavimas iš nukautų pabaisų',
    dndReference: 'Harvesting Poison · DMG p. 258',
    summary: '1d6 min. · DC 20 Intelligence (Nature) arba Poisoner’s Kit',
    details:
      'Jei žaidėjai nukauna nuodingą padarą (pvz., milžinišką pelkių vorą, angį ar baziliską), jie gali atnešti jo nuodų liauką žolininkui arba bandyti išgauti nuodus patys. Tai trunka 1d6 minučių ir reikalauja DC 20 Intelligence (Nature) metimo (galima pridėti Proficiency Bonus, jei naudojamas Poisoner’s kit). Jei metimas nepavyksta 5 ar daugiau taškų, veikėjas pats apsinuodija tais nuodais.',
  },
  {
    id: 'rule-poison-types',
    title: '4 oficialūs nuodų tipai D&D 5e',
    dndReference: 'Poisons · DMG p. 257–258',
    summary: 'Injury · Ingested · Inhaled · Contact',
    details:
      'Sužeidimo (Injury) nuodai tepami ant ginklų ar strėlių ir suveikia padarius žalos; Prarijimo (Ingested) pilami į midų, alų ar maistą; Įkvėpimo (Inhaled) yra pūtimo milteliai ar garai; Kontaktiniai (Contact) tepami ant daiktų ir suveikia palietus pliką odą.',
  },
];

const CORE_MAGIC_SHOP_ITEMS: MagicShopItem[] = [
  // =========================================================================
  // 1. GYDOMIEJI GĖRIMAI, TEPALAI IR TVARSTLIAVA (7 prekės)
  // =========================================================================
  {
    id: 'potion-of-healing',
    category: 'healing',
    name: 'Gyvybės midus / Vaidilos antpilas',
    dndTerm: 'Potion of healing',
    price: '50 auksinų (50 GP)',
    metaBadge: 'Common · 2d4 + 2 HP',
    description:
      'Sušildytas tamsus bičių pikio (propolio), kraujažolių, jonažolių ir šventojo alkos šaltinio vandens eliksyras, akimirksniu užtraukiantis žaizdas.',
    mechanicalRule:
      'Atstato 2d4 + 2 HP išgėrus (1 Action; galima sugirdyti ir be sąmonės esančiam draugui). Svoris: ½ lb. Su Herbalism kit galima pačiam išsivirti per 1 dieną už 25 GP žolelių.',
    visualDescription:
      'Rubino spalvos švytintys stikliniai ir moliniai flakonai, tvarkingai surikiuoti kairiojoje lentynoje už žiniuonio nugaros.',
    shopkeeperComment:
      '„Šiltas pikio ir jonažolių midus — nė vienas karys į girią be bent poros buteliukų už diržo neišeina!“',
    whenToUse:
      'Būtina skubi pagalba kovoje, kai gydytojas toli arba kai reikia akimirksniu prikelti suklupusį bendražygį prie 0 HP.',
    sceneHotspot: {
      x: 28.5,
      y: 41,
      width: 6.8,
      height: 10.5,
      label: 'Gyvybės midus',
      labelAlign: 'top',
    },
  },
  {
    id: 'potion-of-greater-healing',
    category: 'healing',
    name: 'Didysis kunigaikščių teriakas',
    dndTerm: 'Potion of greater healing',
    price: '200 auksinų (200 GP)',
    metaBadge: 'Uncommon · 4d4 + 4 HP',
    description:
      'Tik didmiesčių vaistinėse ar pas vyriausiuosius žynius randamas gėrimas iš dešimčių retų žolių, bebro sruoglių, gintaro miltelių ir gyvačių nuodų mikrodozių.',
    mechanicalRule:
      'Atstato 4d4 + 4 HP išgėrus (1 Action). Retumas: Uncommon (įprasta rinkos kaina 150–200 GP).',
    visualDescription:
      'Tamsiai raudonas, tirštas, aukso dalelėmis mirguliuojantis eliksyras storasieniame stiklo buteliuke su vaškuotu kamščiu.',
    shopkeeperComment:
      '„Kunigaikščių receptas! Net giliausią kalavijo kirtį užtraukia per vieną atodūsį — laikau tik ypatingiems atvejams.“',
    whenToUse:
      'Pavojingose kovose su bosais ir aukštesnio lygio nuotykiuose, kai paprasto 2d4+2 eliksyro nebepakanka.',
    sceneHotspot: {
      x: 35.3,
      y: 41,
      width: 4.8,
      height: 10.5,
      label: 'Didysis teriakas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'healers-kit',
    category: 'healing',
    name: 'Žolininko tvarstliavos krepšys',
    dndTerm: "Healer's kit",
    price: '5 auksinai (5 GP)',
    metaBadge: '10 panaudojimų · 3 lb.',
    description:
      'Odinis krepšelis, kuriame yra švarūs lininiai tvarsčiai, lydytų barsuko taukų ir pušų sakų tepalas, džiovintos kiminų samanos ir kaulinė adata.',
    mechanicalRule:
      '10 panaudojimų. Veiksmu (Action) stabilizuoja prie 0 HP esančią būtybę be jokio Wisdom (Medicine) metimo! Su Healer feat leidžia dar ir atstatyti gyvybės taškus.',
    visualDescription:
      'Kairėje po laiptais esančioje lentynoje sudėti moliniai tepalų indeliai, lininiai ryšulėliai ir džiovintų žolelių maišeliai.',
    shopkeeperComment:
      '„Penki auksinai gali išgelbėti dešimt gyvybių! Kam rizikuoti drebančiomis rankomis, kai krepšyje viskas paruošta?“',
    whenToUse:
      'Privaloma nebrangi įranga kiekvienai grupei — garantuotai sustabdo mirties metimus (Death Saves) net neturint gydymo burtų.',
    sceneHotspot: {
      x: 17,
      y: 58,
      width: 9.5,
      height: 15,
      label: 'Žolininko krepšys',
      labelAlign: 'center',
    },
  },
  {
    id: 'antitoxin',
    category: 'healing',
    name: 'Žalčio tulžies ir debesylo priešnuodis',
    dndTerm: 'Antitoxin (vial)',
    price: '50 auksinų (50 GP)',
    metaBadge: 'Advantage · 1 val.',
    description:
      'Itin kartus gėrimas iš debesylo šaknų, pelyno, česnako ir džiovintos gyvatės tulžies, užgrūdinantis kraują prieš bet kokį nuodą.',
    mechanicalRule:
      'Išgėrus (1 Action) suteikia pranašumą (Advantage) visiems gelbėjimosi metimams (Saving Throws) prieš nuodus 1 valandai. Neveikia nemirėlių ir konstruktų.',
    visualDescription:
      'Nedidelis žalsvo stiklo buteliukas su drumstu, aitraus kvapo žolelių nuoviru.',
    shopkeeperComment:
      '„Kartus kaip pelynas — net akyse ašaros pasirodys, bet jei pelkėje įgels milžiniškas voras ar angis, padėkosi man!“',
    whenToUse:
      'Prieš leidžiantis į vorų urvus, pelkes, gyvačių lizdus arba įtariant, kad puotoje maistas gali būti užnuodytas.',
    sceneHotspot: {
      x: 40.2,
      y: 41.5,
      width: 5,
      height: 10,
      label: 'Priešnuodis',
      labelAlign: 'top',
    },
  },
  {
    id: 'holy-water',
    category: 'healing',
    name: 'Alkos šaltinio / Šventintas vanduo',
    dndTerm: 'Holy water (flask)',
    price: '25 auksinai (25 GP)',
    metaBadge: '2d6 Radiant · 20 ft.',
    description:
      'Vanduo iš po akmeniu tekančio šventojo šaltinio (pelenais ir gintaru palaimintas vaidilos) arba bažnyčioje kunigo šventintas vanduo.',
    mechanicalRule:
      'Veiksmu (Action) galima šliūkštelėti iki 5 ft. arba mesti iki 20 ft. (Ranged attack, improvizuotas ginklas). Pataikius į nemirėlį (Undead) arba kipšą/velnią (Fiend), padaro 2d6 radiant žalos.',
    visualDescription:
      'Skaidrus stiklinis flakonėlis su sidabro dulkelėmis žėrinčiu tyru šaltinio vandeniu ir šventojo ženklo antspaudu.',
    shopkeeperComment:
      '„Naktį ties senais pilkapiais šitas vanduo vertesnis už sidabrą — nemirėliai dega lyg saulės nutvieksti.“',
    whenToUse:
      'Kovose prieš vėles, zombius, vampyrus ir kipšus, ypač kai grupėje trūksta šviesos (Radiant) magijos.',
    sceneHotspot: {
      x: 33,
      y: 75.5,
      width: 5,
      height: 10.5,
      label: 'Šventintas vanduo',
      labelAlign: 'center',
    },
  },
  {
    id: 'perfume',
    category: 'healing',
    name: 'Gintaro ir sakų aliejus',
    dndTerm: 'Perfume (vial)',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Kvepalai / Apeigos',
    description:
      'Kvapnus aliejus iš pušų sakų, ajerų ir trinto gintaro – naudojamas kūnui tepti, blogam kvapui (arba tvaikui pelkėse) numušti bei apeigoms.',
    mechanicalRule:
      'PHB prekė (5 GP). Malonus, prabangus aromatas — padeda dvaro priėmimuose, numuša puvėsių tvaiką požemiuose arba gali suklaidinti pėdsekių žvėrių uoslę.',
    visualDescription:
      'Plonas glazūruoto molio indelis su tirštu, saulės geltonumo kvapniu sakų aliejumi.',
    shopkeeperComment:
      '„Po savaitės žygio pelkėmis pas bajorą neišdrįsi užeiti — keli lašai gintaro aliejaus ir kvepėsi kaip pušynas po lietaus.“',
    whenToUse:
      'Socialiniams susitikimams dvaruose, apeigoms arba kvapui paslėpti.',
  },
  {
    id: 'soap',
    category: 'healing',
    name: 'Beržo šarmo ir vaistažolių muilas',
    dndTerm: 'Soap',
    price: '2 denarai (2 CP)',
    metaBadge: '2 CP · Higiena',
    description:
      'Juodas, aštraus kvapo muilas, virtas iš pelenų šarmo, beržo deguto ir taukų — nuplauna nešvarumus, suodžius, kraują ir kontaktinius nuodus.',
    mechanicalRule:
      'PHB prekė (2 CP). Padeda saugiai nuplauti kontaktinius nuodus, rūgšties likučius, pelkių purvą ir palaikyti švarą ilguose žygiuose.',
    visualDescription:
      'Kietas tamsiai rudas gabalas rankų darbo deguto ir vaistažolių muilo, įvyniotas į sausą liną.',
    shopkeeperComment:
      '„Tik du denarai, o deguto muilas ir kraują, ir kontaktinį nuodą nuo rankų švariai nuplauna!“',
    whenToUse:
      'Kiekvieno tvarkingo keliautojo krepšyje — po kovų, purvinų žygių ar susidūrus su nuodingais tepalais.',
  },

  // =========================================================================
  // 2. ALCHEMINIAI MIŠINIAI IR UGNIS (5 prekės)
  // =========================================================================
  {
    id: 'alchemists-fire',
    category: 'alchemy',
    name: 'Dervos ir sieros ugnies puodynė',
    dndTerm: "Alchemist's fire (flask)",
    price: '50 auksinų (50 GP)',
    metaBadge: '1d4 Fire / ėjimą · 20 ft.',
    description:
      'Vašku užlydyta plona molinė puodynė su akmens aliejumi (nafta), siera, pušų derva ir negesintomis kalkėmis – sudužusi ore akimirksniu užsiliepsnoja.',
    mechanicalRule:
      'Veiksmu (Action) metama iki 20 ft. (Ranged attack, improvizuotas ginklas). Pataikius taikinys užsidega ir kiekvieno savo ėjimo pradžioje patiria 1d4 fire žalos, kol nepanaudoja Action liepsnai užgesinti (DC 10 Dexterity patikrinimas).',
    visualDescription:
      'Raštuotu vašku sandariai užlydyta plonasienė molinė puodynė, iš kurios lengvai dvelkia siera ir derva.',
    shopkeeperComment:
      '„Tik nemesk prie pat kojų! Suduš — ir net trolio žaizdos nustos gyti, o priešas turės degdamas šokinėti.“',
    whenToUse:
      'Prieš priešus su regeneracija (pvz., trolius), medines kliūtis arba priversti priešo burtininką prarasti koncentraciją ir veiksmą.',
  },
  {
    id: 'acid',
    category: 'alchemy',
    name: 'Alchemiko vitriolis / Rūgštis',
    dndTerm: 'Acid (vial)',
    price: '25 auksinai (25 GP)',
    metaBadge: '2d6 Acid · 20 ft.',
    description:
      'Stikliniame ar glazūruotame moliniame indelyje laikoma koncentruota sieros arba azoto rūgštis (aqua fortis), ėdanti geležines spynas, grotas ir šarvus.',
    mechanicalRule:
      'Veiksmu (Action) šliūkštelima iki 5 ft. arba metama iki 20 ft. (Ranged attack, improvizuotas ginklas). Pataikius padaro 2d6 acid žalos. Taip pat veiksmingai ardo geležines spynas ir grandines.',
    visualDescription:
      'Vidurinėje kairiojoje lentynoje už prekystalio stovintys stori stikliniai alchemiko flakonai ir geltonas sandarus molinis indas.',
    shopkeeperComment:
      '„Stiklo negraužia, bet geležinę spyną suėda kaip sviestą! Laikyk kamštį tvirtai užspaustą.“',
    whenToUse:
      'Kovai prieš nemagiškiems ginklams atsparius priešus arba tyliai ištirpinti užrūdintą spyną, grandinę ar vyrius.',
    sceneHotspot: {
      x: 32.5,
      y: 51.5,
      width: 10,
      height: 6.5,
      label: 'Vitriolis ir eliksyrai',
      labelAlign: 'top',
    },
  },
  {
    id: 'oil-alchemy',
    category: 'alchemy',
    name: 'Beržo degutas / Sėmenų aliejus',
    dndTerm: 'Oil (flask)',
    price: '1 grašis (1 SP)',
    metaBadge: '+5 Fire žalos · 2 raundai',
    description:
      'Tirštas juodas beržo degutas arba spaudžiamas linų sėmenų aliejus — pigus, bet kovoje ir stovykloje neįkainojamas degusis skystis.',
    mechanicalRule:
      'Aplietas taikinys (Ranged attack 20 ft.) 1 minutę nuo kiekvienos ugnies žalos patiria papildomus +5 fire žalos. Išpiltas 5×5 ft. plote ir uždegtas dega 2 raundus (po 5 fire žalos). Lempose dega 6 val.',
    visualDescription:
      'Tamsus molinis butelis su dervos kvapu ir tvirtai įspaustu mediniu kamščiu.',
    shopkeeperComment:
      '„Vienas grašis — o su deglu ar ugnies burtu kartu veikia kaip tikras puškoriaus užtaisas!“',
    whenToUse:
      'Pigi taktinė ugnies kombinacija, žibintų kuras arba degus užtvaras siaurame koridoriuje.',
  },
  {
    id: 'gunpowder-horn',
    category: 'alchemy',
    name: 'Bombardų juodasis parakas (Ragelis)',
    dndTerm: 'Gunpowder, horn',
    price: '35 auksinai (35 GP)',
    metaBadge: '3d6 Fire · DC 12 Dex',
    description:
      'Jautinio rago dėklas su drėgmės bijančiu juoduoju paraku (salietros, sieros ir alksnio anglies mišinys). Naudojamas ankstyvosioms pėstininkų šaudyklėms (piščaloms) arba sprogdinimui.',
    mechanicalRule:
      'DMG p. 267 (2 lb.). Uždegus ragelį, jis sprogsta: visos būtybės 10 pėdų spinduliu turi atlikti DC 12 Dexterity gelbėjimosi metimą, patirdamos 3d6 fire žalos (arba pusę pavykus). Sušlapęs parakas nebeužsidega!',
    visualDescription:
      'Glotniai nušlifuotas tamsus jaučio ragas su žalvariniu dozatoriumi ir odiniu dirželiu.',
    shopkeeperComment:
      '„Laikyk sausai ir toli nuo židinio! Šitas juodasis dūmas — pats naujausias Ordino ir LDK pilių išradimas.“',
    whenToUse:
      'Sprogdinimo spąstams, užtvarams griauti arba ankstyvųjų XV a. parakinių šaudyklių užtaisams.',
  },
  {
    id: 'gunpowder-keg',
    category: 'alchemy',
    name: 'Juodojo parako statinaitė',
    dndTerm: 'Gunpowder, keg',
    price: '250 auksinų (250 GP)',
    metaBadge: '7d6 Fire · DC 12 Dex',
    description:
      'Pilies arsenaluose ar pas Hanzos pirklius saugoma ąžuolinė parako statinaitė (20 lb.), skirta tvirtovių sienoms, vartams ar tiltams griauti.',
    mechanicalRule:
      'DMG p. 267 (20 lb.). Uždegus statinaitę, ji galingai sprogsta: visos būtybės 10 pėdų spinduliu atlieka DC 12 Dexterity metimą — 7d6 fire žalos (pusė pavykus). Būtina saugoti nuo vandens ir ugnies kibirkščių!',
    visualDescription:
      'Geležiniais lankais suveržta tvirta ąžuolinė statinaitė, pastatyta ant grindų dešinėje šalia prekystalio.',
    shopkeeperComment:
      '„Prie šitos statinaitės su deglu nesiartink! Viena tokia gali išnešti visą medinės pilies vartų bokštą.“',
    whenToUse:
      'Apgulčių operacijoms, tiltų, vartų ar uolų griovimui bei didelėms pasaloms.',
    sceneHotspot: {
      x: 69,
      y: 82.5,
      width: 6,
      height: 14.5,
      label: 'Parako statinaitė',
      labelAlign: 'center',
    },
  },

  // =========================================================================
  // 3. NUODAI IR MIGDOMOSIOS ŽOLĖS (8 prekės)
  // =========================================================================
  {
    id: 'poison-basic',
    category: 'poisons',
    name: 'Angies ir kurpelės tepalas',
    dndTerm: 'Poison, basic (vial)',
    price: '100 auksinų (100 GP)',
    metaBadge: 'Injury · DC 10 Con',
    description:
      'Tirštas juodas tepalas iš paprastosios angies nuodų ir mėlynosios kurpelės (Aconitum) šaknų, tepamas ant kalavijo ašmenų arba iki 3 strėlių.',
    mechanicalRule:
      'Injury nuodas (PHB p. 153). Užtepama per 1 Action (1 duriamasis/kertamasis ginklas arba 3 strėlės), išlieka veiksmingas 1 minutę. Pataikius taikinys atlieka DC 10 Constitution save arba patiria papildomus +1d4 poison žalos.',
    visualDescription:
      'Dešiniojoje galinėje lentynoje už apyrankių stovo sustatyta eilė tamsių stiklinių ir raginių indelių su nuodingais tepalais bei antpilais.',
    shopkeeperComment:
      '„Paprasčiausias miško raganiaus tepalas — užtepei ant strėlių prieš pasalą ir kiekvienas įbrėžimas degins kaip angies įkandimas.“',
    whenToUse:
      'Prieš pasalas lankininkams ir žvalgams, norintiems greito papildomo nuodų pažeidimo.',
    sceneHotspot: {
      x: 66.5,
      y: 57.5,
      width: 8.5,
      height: 9.5,
      label: 'Nuodų indeliai',
      labelAlign: 'top',
    },
  },
  {
    id: 'assassins-blood',
    category: 'poisons',
    name: 'Nuodingoji nuokana / Mauda',
    dndTerm: "Assassin's Blood",
    price: '150 auksinų (150 GP)',
    metaBadge: 'Ingested · DC 10 Con',
    description:
      'Pelkėse augančios nuodingosios nuokanos (Cicuta virosa) sultys – salstelėjusio skonio, todėl lengvai paslepiamos miduje ar karštame vyne.',
    mechanicalRule:
      'Ingested nuodas (DMG p. 257). Prarijus reikia DC 10 Constitution save: nepavykus patiria 1d12 poison žalos ir tampa Poisoned 24 valandoms; pavykus — pusė žalos ir neapsinuodija.',
    visualDescription:
      'Mažas tamsaus stiklo buteliukas su skaidriu, salstelėjusiu pelkių augalų ekstraktu.',
    shopkeeperComment:
      '„Pelkių nuokana klastinga — kvepia kaip saldus pastarnokas, tad miduje retas kuris atskirs...“',
    whenToUse:
      'Slaptoms intrigoms, priešo sargybiniui ar vadui susilpninti (Poisoned suteikia Disadvantage atakoms ir patikrinimams net 24 val.).',
  },
  {
    id: 'truth-serum',
    category: 'poisons',
    name: 'Drignės ir durnaropės nuoviras',
    dndTerm: 'Truth Serum',
    price: '150 auksinų (150 GP)',
    metaBadge: 'Ingested · DC 11 Con',
    description:
      'Baltų žynių ir tardytojų naudojamas juodosios drignės (Hyoscyamus) ir durnaropės antpilas, atimantis valią ir priverčiantis iškloti visas paslaptis.',
    mechanicalRule:
      'Ingested nuodas (DMG p. 258). Prarijus DC 11 Constitution save: nepavykus taikinys tampa Poisoned 1 valandai ir per tą laiką negali sąmoningai meluoti (veikia kaip Zone of Truth).',
    visualDescription:
      'Blyškiai gelsvas tirpalas su durnaropės sėklų nuosėdomis raginiame flakonėlyje.',
    shopkeeperComment:
      '„Sugirdysi šnipui su šiltu alumi — ir pats viską apie kryžiuočių planus išklos, nė kankinti nereikės.“',
    whenToUse:
      'Belaisvių apklausoms ir paslaptims išgauti, kai grupėje nėra burto Zone of Truth.',
  },
  {
    id: 'pale-tincture',
    category: 'poisons',
    name: 'Baltosios musmirės lašai',
    dndTerm: 'Pale Tincture',
    price: '250 auksinų (250 GP)',
    metaBadge: 'Ingested · DC 16 Con',
    description:
      'Beskonė, lėtai žudanti mirtinosios baltosios musmirės ištrauka, kurios neįmanoma išgydyti paprastais vaistais, kol nepanaikinamas pats nuodas.',
    mechanicalRule:
      'Ingested nuodas (DMG p. 258). DC 16 Constitution save arba 1d6 poison žalos ir Poisoned. Taikinys turi kartoti metimą kas 24 val. (po 1d6 žalos nesėkmės atveju), kol nepasiekia 7 sėkmingų metimų; šios žalos negalima išgydyti, kol nuodas nepanaikintas.',
    visualDescription:
      'Visiškai skaidrus, bekvapis skystis ploname stikliniame flakonėlyje su dvigubu vaško kamščiu.',
    shopkeeperComment:
      '„Tylus ir baisus miško kerštas. Kas paragaus — diena po dienos nyks, kol žynys burtu nuodo neištrauks.“',
    whenToUse:
      'Ilgalaikėms politinėms intrigoms arba kaip pavojinga nuodų paslaptis kampanijoje.',
  },
  {
    id: 'malice',
    category: 'poisons',
    name: 'Pelkių gailio ir pūkuotės dulkės',
    dndTerm: 'Malice',
    price: '250 auksinų (250 GP)',
    metaBadge: 'Inhaled · DC 15 Con',
    description:
      'Į veidą pučiamas smulkus džiovintų grybų sporų, pelkinio gailio (Ledum) ir aitriųjų pelenų mišinys, akimirksniu apakinantis ir svaiginantis priešą.',
    mechanicalRule:
      'Inhaled nuodas (DMG p. 258). Išpurkštas 5 pėdų kube sukelia DC 15 Constitution save: nepavykus taikinys tampa Poisoned 1 valandai, ir tol, kol yra apsinuodijęs, yra visiškai apakintas (Blinded)!',
    visualDescription:
      'Smulkūs pilkšvai rudi milteliai, saugomi sandarioje kaulinėje pūtimo tūtelėje.',
    shopkeeperComment:
      '„Pūsteli priešui į akis — ir nors pats stipriausias riteris būtų, visą valandą nieko nematys!“',
    whenToUse:
      'Pabėgimui iš spąstų arba itin stipriam burtininkui bei kariui akimirksniu neutralizuoti (Blinded neleidžia naudoti daugumos burtų).',
  },
  {
    id: 'oil-of-taggit',
    category: 'poisons',
    name: 'Aguonų ir vilkauogės tepalas',
    dndTerm: 'Oil of Taggit',
    price: '400 auksinų (400 GP)',
    metaBadge: 'Contact · DC 13 Con',
    description:
      'Ant odos, durų rankenos ar taurės krašto tepamas laukinės aguonos pieno ir vilkauogės ekstraktas, sukeliantis gilų, sunkų miegą be žudymo.',
    mechanicalRule:
      'Contact nuodas (DMG p. 258). Palietus pliką odą: DC 13 Constitution save arba taikinys tampa Poisoned 24 valandoms ir užmiega (Unconscious). Taikinys pabunda, jei patiria žalos.',
    visualDescription:
      'Tirštas, tamsiai violetinis aliejinis tepalas mažame juodo stiklo indelyje.',
    shopkeeperComment:
      '„Jei reikia ką nors paimti gyvą be triukšmo ir kraujo — patepk taurės kraštą arba raktą, ir miegos kaip kūdikis.“',
    whenToUse:
      'Slaptoms operacijoms, sargybiniams užmigdyti ir taikiniams paimti gyviems be žudymo.',
  },
  {
    id: 'torpor',
    category: 'poisons',
    name: 'Kaukų šaknies / Mandragoros syvai',
    dndTerm: 'Torpor',
    price: '600 auksinų (600 GP)',
    metaBadge: 'Ingested · DC 15 Con',
    description:
      'Retas, iš tolimų kraštų atvežtas arba po kartuvėmis iškastos šaknies gėrimas, visiškai paralyžiuojantis kūną, bet paliekantis budrią sąmonę.',
    mechanicalRule:
      'Ingested nuodas (DMG p. 258). DC 15 Constitution save arba taikinys tampa Poisoned 4d6 valandų ir tuo metu yra neveiksnus (Incapacitated).',
    visualDescription:
      'Tiršti, drumsti gintaro spalvos syvai storame moliniame buteliuke su raudona virvele.',
    shopkeeperComment:
      '„Kaukų šaknis rėkia, kai ją rauni... Jos syvai sustingdo kūną kaip akmenį, nors akys viską mato.“',
    whenToUse:
      'Aukšto lygio slaptoms užduotims, kai pavojingą priešą reikia ilgam visiškai neutralizuoti.',
  },
  {
    id: 'wyvern-poison',
    category: 'poisons',
    name: 'Tulžinio Aitvaro / Bazilisko nuodai',
    dndTerm: 'Wyvern Poison',
    price: '1 200 auksinų (1200 GP)',
    metaBadge: 'Injury · DC 15 Con · 7d6',
    description:
      'Mirtini mitinio sparnuotojo žalčio (Aitvaro) arba pelkių pabaisos geluonies nuodai, per kelias akimirkas sustabdantys net milžino širdį.',
    mechanicalRule:
      'Injury nuodas (DMG p. 258). Tepamas ant ginklo arba strėlės. Pataikius taikinys atlieka DC 15 Constitution save: nepavykus patiria 7d6 poison žalos, pavykus — pusę šios žalos.',
    visualDescription:
      'Tamsiai smaragdiniai, šiek tiek garuojantys nuodai storame stikliniame ampulės indelyje po specialiu užraktu.',
    shopkeeperComment:
      '„Šitą laikau už septynių užraktų — vienas lašas ant strėlės gali pakirsti net didžiausią pabaisą!“',
    whenToUse:
      'Lemiamam smūgiui prieš baisiausią kampanijos priešą ar pabaisą.',
  },

  // =========================================================================
  // 4. ŽINIUONIO ĮRANKIAI, INDAI IR REIKMENYS (9 prekės)
  // =========================================================================
  {
    id: 'herbalism-kit',
    category: 'tools',
    name: 'Žolininko įrankių rinkinys',
    dndTerm: 'Herbalism kit',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Įrankiai · 3 lb.',
    description:
      'Žalvarinis arba geležinis pjautuvėlis žolėms pjauti, akmeninė grūstuvė su grūstuvu, tošinės dėžutės ir lininiai maišeliai džiovintoms vaistažolėms.',
    mechanicalRule:
      'PHB / XGtE: Būtinas (su įgūdžiu) norint pačiam virti Gyvybės midų (Potion of Healing — 1 d., 25 GP) ir Priešnuodį (Antitoxin). Padeda atpažinti vaistinius ir nuodingus augalus gamtoje.',
    visualDescription:
      'Palubėje sukabinti kvapnių džiovintų vaistažolių ryšuliai, o ant prekystalio — akmeninė grūstuvė su grūstuvu.',
    shopkeeperComment:
      '„Jei pažįsti girios žoles, šitas rinkinys greitai atsipirks — pats išsivirsi gyvybės midaus už pusę kainos!“',
    whenToUse:
      'Privalomas druidams, žolininkams (Hermit) ir visiems, turintiems Herbalism Kit įgūdį.',
    sceneHotspot: {
      x: 55,
      y: 2,
      width: 17,
      height: 16,
      label: 'Žolininko žolės',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'alchemists-supplies',
    category: 'tools',
    name: 'Alchemiko indai ir įrankiai',
    dndTerm: "Alchemist's supplies",
    price: '50 auksinų (50 GP)',
    metaBadge: 'Įrankiai · 8 lb.',
    description:
      'Varinis distiliavimo indas (alembikas), moliniai tigliai, stiklinės kolbos, svarstyklėlės, druskos, sieros ir alcheminės žaliavos.',
    mechanicalRule:
      'PHB / XGtE p. 79: Turint įgūdį leidžia per ilgąjį poilsį (Long Rest) pasigaminti 1 dozę Acid, Alchemist’s Fire, Antitoxin, Oil ar Perfume už 50 % kainos. Padeda nustatyti nežinomus skysčius ir medžiagas.',
    visualDescription:
      'Varinis alembikas, stiklinės kolbos, moliniai tigliai ir smulkių miltelių dėžutės tvirtoje kelioninėje dėžėje.',
    shopkeeperComment:
      '„Su alembiku ir gera galva net pelkės rūką paversti į ugnį ar rūgštį — tik saugok stiklą žygyje!“',
    whenToUse:
      'Alchemikams, burtininkams ir išradėjams gaminti kovinius mišinius per poilsį bei tirti nepažįstamus eliksyrus.',
    sceneHotspot: {
      x: 42,
      y: 63.5,
      width: 4.8,
      height: 8,
      label: 'Alchemiko indai',
      labelAlign: 'top',
    },
  },
  {
    id: 'poisoners-kit',
    category: 'tools',
    name: 'Nuodytojo rinkinys',
    dndTerm: "Poisoner's kit",
    price: '50 auksinų (50 GP)',
    metaBadge: 'Įrankiai · 2 lb.',
    description:
      'Juodo stiklo ir rago buteliukai, storos odinės pirštinės, tuščiavidurės kaulinės adatos ir vaškas saugiam nuodų rinkimui bei maišymui.',
    mechanicalRule:
      'PHB / DMG p. 258: Leidžia pridėti Proficiency Bonus renkant nuodus iš nukautų pabaisų (DC 20 Nature / Poisoner’s Kit), saugiai tvarkytis su nuodais ir atpažinti užnuodytą maistą ar gėrimus.',
    visualDescription:
      'Juodos odos įdėklas su storomis apsauginėmis pirštinėmis, tamsiais flakonėliais ir smulkiais kauliniais vamzdeliais.',
    shopkeeperComment:
      '„Plikomis rankomis prie gyvatės liaukos nelįsk — storos pirštinės ir kaulinės adatos skiria meistrą nuo lavono.“',
    whenToUse:
      'Žudikams (Assassin Rogue) ir žvalgams, norintiems išgauti vertingus nuodus iš nukautų vorų, gyvačių ar pabaisų.',
  },
  {
    id: 'component-pouch',
    category: 'tools',
    name: 'Burtų (raganavimo) kapšas',
    dndTerm: 'Component pouch',
    price: '25 auksinai (25 GP)',
    metaBadge: 'Visiems burtininkams · 2 lb.',
    description:
      'Prie diržo segamas vandeniui nepralaidus vaškuotos odos kapšas su daugybe skyrelių burtų komponentams: šikšnosparnio kailiui, sierai, plunksnoms, voratinkliams, pelenams ir žalčio liežuvėliams.',
    mechanicalRule:
      'PHB p. 151 (2 lb.). Pakeičia visus materialinius burtų komponentus, kurie neturi nurodytos kainos ir nėra sunaudojami. Veikia visoms burtininkaujančioms klasėms (įskaitant multiclass ir Ranger)!',
    visualDescription:
      'Tvirtas vaškuotos odos diržo krepšelis su daugybe mažų kišenėlių, užrišamas žalvarine sagtele.',
    shopkeeperComment:
      '„Vienas kapšas prie diržo — ir daugiau nereikės ieškoti nei šikšnosparnio sparnelio, nei gintaro dulkės!“',
    whenToUse:
      'Universalus sprendimas kiekvienam burtininkui (ypač Ranger arba kelių klasių veikėjams), paliekantis rankas laisvas iki pat burto akimirkos.',
    sceneHotspot: {
      x: 28.2,
      y: 51.5,
      width: 4.5,
      height: 9.5,
      label: 'Burtų kapšas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'druidic-focus-general',
    category: 'tools',
    name: 'Vaidilos / Krivio ženklas',
    dndTerm: 'Druidic focus',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Druidic Focus (1–10 GP)',
    description:
      'Kadagio arba šventojo ąžuolo krivūlė (5 GP), ant ąžuolo augančio šventojo amalo šakelė (1 GP) arba gyvūno kaukolės ir nagų totemas (1 GP).',
    mechanicalRule:
      'PHB Druidic Focus. Druidai gali laikyti šį ženklą rankoje vietoj paprastų materialinių burtų komponentų be nurodytos kainos (įprasta kaina 1–10 GP priklausomai nuo formos).',
    visualDescription:
      'Iš lenktos kadagio šakos išdrožta tradicinė baltų krivūlė su įrėžtais gamtos ženklais ir gintaro gabalėliu.',
    shopkeeperComment:
      '„Krivūlė — senasis žynio valdžios ir gamtos ryšio ženklas. Su ja girios dvasios tavo balsą išgirs toli.“',
    whenToUse:
      'Druidams kaip pagrindinis gamtos magijos laidininkas.',
    sceneHotspot: {
      x: 7.3,
      y: 37,
      width: 4.2,
      height: 48,
      label: 'Krivūlė',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'arcane-focus-amber',
    category: 'tools',
    name: 'Burtininko gintaro ženklas',
    dndTerm: 'Arcane focus',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Arcane Focus (5–20 GP)',
    description:
      'Stambus, skaidrus Baltijos gintaro luitas su viduje sustingusiu pirmykščiu vabzdžiu (10 GP – Crystal/Orb) arba runomis išraižyta uosio lazdelė.',
    mechanicalRule:
      'PHB Arcane Focus. Skirta Sorcerer, Warlock ir Wizard klasėms — pakeičia paprastus materialinius burtų komponentus be kainos (įprasta kaina 5–20 GP).',
    visualDescription:
      'Delno dydžio auksinis Baltijos gintaras, kuriame šviesoje aiškiai matyti prieš tūkstančius metų sustingęs vabzdys.',
    shopkeeperComment:
      '„Gintaras pats savyje laiko Saulės ir Perkūno kibirkštį — geresnio laidininko baltų žemėje nerasi.“',
    whenToUse:
      'Wizard, Sorcerer ir Warlock veikėjams kaip kompaktiškas, baltiškos dvasios magijos fokusas.',
  },
  {
    id: 'vial-magic',
    category: 'tools',
    name: 'Mažas raginis ar molinis indelis',
    dndTerm: 'Vial',
    price: '1 auksinas (1 GP)',
    metaBadge: '4 unc. (~120 ml)',
    description:
      'Vašku sandariai užkemšamas raginis arba glazūruoto molio indelis vienai eliksyro, nuodų ar rūgšties dozei laikyti.',
    mechanicalRule:
      'PHB talpa: 4 uncijos (~120 ml) skysčio, nereikšmingas svoris. Būtinas norint susipilti išvirtą eliksyrą ar surinktus pabaisos nuodus.',
    visualDescription:
      'Delne telpantis tvirtas raginis flakonėlis su kamščiu ir virvele pakabinimui.',
    shopkeeperComment:
      '„Pasiimk kelis tuščius indelius — jei girioje rasi stebuklingą šaltinį ar nugalėsi gyvatę, turėsi kur susipilti.“',
    whenToUse:
      'Žolininkams, alchemikams ir nuodų rinkėjams naujoms dozėms laikyti.',
  },
  {
    id: 'forest-glass-bottle',
    category: 'tools',
    name: 'Žalsvo „miško stiklo“ butelis',
    dndTerm: 'Bottle, glass',
    price: '2 auksinai (2 GP)',
    metaBadge: '1½ pintos (~0,7 l) · 2 lb.',
    description:
      'Iš Hanzos pirklių įsigytas storasienis pūstas žalsvo „miško stiklo“ (Waldglas) butelis — chemiškai neutralus ir nesugeriantis kvapų.',
    mechanicalRule:
      'PHB talpa: 1½ pintos (~0,7 litro), svoris 2 lb. Tinka didesniam kiekiui eliksyrų, alchemijos tirpalų ar rūgšties laikyti.',
    visualDescription:
      'Skaidraus žalsvo stiklo storasienis butelis su burbuliukais stikle ir sandariu kamščiu.',
    shopkeeperComment:
      '„Hanzos stiklas nebijo nei vitriolio, nei stipriausių žolelių užpilų. Tik į vilną įsuk prieš dėdamas į krepšį!“',
    whenToUse:
      'Alchemijos darbams, skysčiams stebėti arba didesnėms eliksyrų atsargoms.',
  },
  {
    id: 'apothecary-scale',
    category: 'tools',
    name: 'Vaistininko svarstyklėlės',
    dndTerm: "Scale, merchant's",
    price: '5 auksinai (5 GP)',
    metaBadge: '3 lb. · Tikslus svėrimas',
    description:
      'Tikslios mažos žalvarinės svarstyklės su smulkiais svareliais (skrupulais ir grūdeliais) nuodams, gintaro dulkėms, milteliams bei aukso monetoms dozuoti.',
    mechanicalRule:
      'PHB (3 lb.). Leidžia tiksliai pasverti iki 2 lb. smulkius daiktus, brangakmenius, monetas, nuodų dozes ir alchemijos miltelius (apsaugo nuo apgaulės mainuose).',
    visualDescription:
      'Tokios pat subtilios žalvarinės svarstyklėlės su dviem lėkštelėmis, kokias rankose laiko pats žiniuonis Gedvydas.',
    shopkeeperComment:
      '„Vienu grūdeliu per daug drignės — ir vietoj tiesos nuoviro turėsi karstą! Be svarstyklėlių alchemija — tik spėlionė.“',
    whenToUse:
      'Tiksliam eliksyrų ir nuodų dozavimui, brangakmenių bei monetų svoriui tikrinti.',
  },

  // =========================================================================
  // 5. MAGINIAI LAIDININKAI (FOKUSAI) (8 prekės)
  // =========================================================================
  {
    id: 'arcane-focus-crystal',
    category: 'focuses',
    name: 'Baltijos gintaro arba kalnų krištolo akmuo',
    dndTerm: 'Arcane focus: Crystal',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Arcane Focus · 1 lb.',
    description:
      'Skaidrus, jūros išmestas Baltijos gintaro luitas (su viduje sustingusiu pirmykščiu vabzdžiu) arba šlifuotas kalnų krištolas, pulsuojantis vidine šviesa.',
    mechanicalRule:
      'PHB p. 150 (1 lb.). Arcane Focus (Wizard, Sorcerer, Warlock) — pakeičia paprastus materialinius burtų komponentus be nurodytos kainos.',
    visualDescription:
      'Viršutinėje dešiniosios spintos lentynoje ryškia žydra, mėlyna ir violetine šviesa švytintys kalnų krištolai.',
    shopkeeperComment:
      '„Pažvelk į tuos krištolus — kiekvienas jų tarsi gyvas, laukia tik burtininko rankos, kad atskleistų savo galią!“',
    whenToUse:
      'Lengvas ir kompaktiškas magijos laidininkas bet kuriam Arcane burtininkui.',
    sceneHotspot: {
      x: 76.5,
      y: 31.5,
      width: 15,
      height: 13,
      label: 'Krištolo fokusai',
      labelAlign: 'center',
    },
  },
  {
    id: 'arcane-focus-orb',
    category: 'focuses',
    name: 'Perkūnkulkė / Žalvarinė dangaus sfera',
    dndTerm: 'Arcane focus: Orb',
    price: '20 auksinų (20 GP)',
    metaBadge: 'Arcane Focus · 3 lb.',
    description:
      'Apvalus meteoritinės geležies akmuo (perkūno kulka) arba tuščiaviduris žalvarinis rutulys, išgraviruotas baltiškais dangaus šviesulių ženklais.',
    mechanicalRule:
      'PHB p. 150 (3 lb.). Arcane Focus (Wizard, Sorcerer, Warlock) — pakeičia paprastus materialinius burtų komponentus be kainos.',
    visualDescription:
      'Kairiajame pintuose krepšyje stovinti runomis išraižyta lazda su žalvarine dangaus sfera viršuje ir žvaigždžių ženklais.',
    shopkeeperComment:
      '„Dangaus geležis iš paties Perkūno debesies! Astrologai ir žvaigždžių žyniai nieko kito į rankas neima.“',
    whenToUse:
      'Išraiškingas fokusas pranašavimo (Divination), astrologijos ar perkūno/audros burtininkams.',
    sceneHotspot: {
      x: 10.5,
      y: 42,
      width: 7.5,
      height: 22,
      label: 'Dangaus sfera',
      labelAlign: 'top',
    },
  },
  {
    id: 'arcane-focus-rod',
    category: 'focuses',
    name: 'Krivio skeptrinis krivūlės kotas',
    dndTerm: 'Arcane focus: Rod',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Arcane Focus · 2 lb.',
    description:
      'Sunkus, juodinto ąžuolo arba geležies ir žalvario strypas su lieto žalvario žirgo ar žalčio galva viršuje.',
    mechanicalRule:
      'PHB p. 150 (2 lb.). Arcane Focus (Wizard, Sorcerer, Warlock) — tvirtas, viena ranka valdomas magijos laidininkas.',
    visualDescription:
      'Sprindžio ir plaštakos ilgio juodinto ąžuolo skeptras su sunkiu žalvariniu žalčio galvos antgaliu.',
    shopkeeperComment:
      '„Tvirtas kaip kalavijo rankena — nei sulūš, nei iš rankos išslys, kai kovos įkarštyje šauksi kerus.“',
    whenToUse:
      'Warlock ir koviniams burtininkams, vertinantiems tvirtą, solidų vienos rankos laidininką.',
  },
  {
    id: 'arcane-focus-staff',
    category: 'focuses',
    name: 'Žynio ąžuolinė lazda',
    dndTerm: 'Arcane focus: Staff',
    price: '5 auksinai (5 GP)',
    metaBadge: 'Arcane Focus · 4 lb. · 1d6/1d8',
    description:
      'Žaibo perskelto ąžuolo arba šermukšnio lazda, apsukta vario viela ir odiniais dirželiais — patikima atrama kelyje ir ginklas prireikus.',
    mechanicalRule:
      'PHB p. 150 (4 lb.). Veikia ir kaip Arcane Focus, ir kaip visavertis kovos ginklas Quarterstaff (1d6 bludgeoning viena ranka / 1d8 dviem rankomis, Versatile).',
    visualDescription:
      'Kairiajame priekiniame pintuose krepšyje sustatytos galingos raižytos žynių lazdos: su švytinčiu Baltijos gintaro luitu ir lenkta krivūlės viršūne.',
    shopkeeperComment:
      '„Ir žygyje pasiramsčiuoti, ir burtui paleisti, ir plėšikui per kaktą uždrožti — penki auksinai už tris paskirtis!“',
    whenToUse:
      'Praktiškiausias fokusas kiekvienam burtininkui: tarnauja ir kaip fokusas, ir kaip artimos kovos ginklas.',
    sceneHotspot: {
      x: 1.5,
      y: 37,
      width: 5.8,
      height: 50,
      label: 'Žynio lazdos',
      labelAlign: 'center',
      labelHAlign: 'left',
    },
  },
  {
    id: 'arcane-focus-wand',
    category: 'focuses',
    name: 'Šermukšnio arba obels burtų lazdelė',
    dndTerm: 'Arcane focus: Wand',
    price: '10 auksinų (10 GP)',
    metaBadge: 'Arcane Focus · 1 lb.',
    description:
      'Baltų tautosakoje šermukšnis valdo piktąsias dvasias – tai glotniai išdrožta lazdelė su gintaro gabalėliu gale, greita ir lengva rankoje.',
    mechanicalRule:
      'PHB p. 150 (1 lb.). Arcane Focus (Wizard, Sorcerer, Warlock) — lengviausias kryptinis burtų laidininkas.',
    visualDescription:
      'Priešais prekystalį ant medinio stovo išdėliotos trys išdrožtos burtų lazdelės: su švytinčia gintaro akute, sukta tamsia mediena ir liepsnos raižiniu.',
    shopkeeperComment:
      '„Šermukšnio šakos bijo net laumės ir raganos! Greita, lengva — idealiai tinka taikliems ugnies ar žaibo kerams.“',
    whenToUse:
      'Klasikinis, lengvas burtininko laidininkas, lengvai paslepiamas už diržo ar rankovėje.',
    sceneHotspot: {
      x: 38,
      y: 75,
      width: 26,
      height: 21,
      label: 'Burtų lazdelės',
      labelAlign: 'center',
    },
  },
  {
    id: 'druidic-focus-mistletoe',
    category: 'focuses',
    name: 'Šventojo amalo šakelė',
    dndTerm: 'Druidic focus: Sprig of mistletoe',
    price: '1 auksinas (1 GP)',
    metaBadge: 'Druidic Focus',
    description:
      'Žiemos saulėgrįžos metu žalvariniu pjautuvu nuo seno ąžuolo nupjauta amalo („laumės šluotos“) šakelė, pilna gyvybinės girios galios.',
    mechanicalRule:
      'PHB p. 150 (nereikšmingas svoris). Druidic Focus — leidžia druidui leisti burtus be paprastų materialinių komponentų.',
    visualDescription:
      'Žalsva amalo šakelė su balsvomis uogomis, perrišta raudonu lininiu siūlu.',
    shopkeeperComment:
      '„Pjaustyta tik žalvariu, kad geležis galios neatimtų. Vienas auksinas — ir šventoji giria visada su tavimi.“',
    whenToUse:
      'Lengviausias ir pigiausias druido fokusas.',
    sceneHotspot: {
      x: 36,
      y: 30.5,
      width: 11,
      height: 10,
      label: 'Amalo šakelė',
      labelAlign: 'top',
    },
  },
  {
    id: 'druidic-focus-totem',
    category: 'focuses',
    name: 'Žvėries kaukolės ir nagų totemas',
    dndTerm: 'Druidic focus: Totem',
    price: '1 auksinas (1 GP)',
    metaBadge: 'Druidic Focus',
    description:
      'Iš lokio nagų, vilko ilčių, kranklio plunksnų ir elnio rago ar kaukolės surištas senovinis girios žynio amuletas.',
    mechanicalRule:
      'PHB p. 150 (nereikšmingas svoris). Druidic Focus — gamtos dvasios totemas druidų burtams.',
    visualDescription:
      'Ant dešiniosios spintos viršaus padėta raguota žvėries kaukolė ir po ja kabantys kauliniai totemai.',
    shopkeeperComment:
      '„Žvėrių dvasios gerbia tuos, kurie su pagarba nešioja jų ženklą. Puikus totemas žvėrių pavidalo druidui!“',
    whenToUse:
      'Druidams (ypač Circle of the Moon), kurių magija glaudžiai susijusi su gyvūnų dvasiomis.',
    sceneHotspot: {
      x: 76,
      y: 20,
      width: 11.5,
      height: 11,
      label: 'Žvėries totemas',
      labelAlign: 'top',
    },
  },
  {
    id: 'druidic-focus-yew',
    category: 'focuses',
    name: 'Kukmedžio lazdelė / lazda',
    dndTerm: 'Druidic focus: Wooden staff / Yew wand',
    price: '5 GP (lazda) / 10 GP (lazdelė)',
    metaBadge: 'Druidic Focus · 4 / 1 lb.',
    description:
      'Iš Prūsijos ir Žemaitijos girių šventojo kukmedžio (cisos) išdrožta tvirta lazda (5 GP, 4 lb.) arba grakšti burtų lazdelė (10 GP, 1 lb.).',
    mechanicalRule:
      'PHB p. 150. Druidic Focus. Medinė lazda (5 GP) taip pat veikia kaip Quarterstaff (1d6/1d8 bludgeoning), o su druido burtu Shillelagh tampa 1d8 magišku Wisdom ginklu!',
    visualDescription:
      'Dešiniajame priekiniame kampe atremtos ilgos, vingiuotos šventojo kukmedžio lazdos ir šalia statinėje sukrauti ritiniai.',
    shopkeeperComment:
      '„Šventasis kukmedis — ilgaamžis ir tvirtas kaip ragas! Su Shillelagh keru geresnio ginklo druidui nė nereikia.“',
    whenToUse:
      'Druidams, norintiems derinti burtų laidininką su Shillelagh kovine lazda arba lengva lazdele.',
    sceneHotspot: {
      x: 92,
      y: 65,
      width: 7.5,
      height: 31,
      label: 'Kukmedžio lazda',
      labelAlign: 'bottom',
      labelHAlign: 'right',
    },
  },

  // =========================================================================
  // 6. KNYGOS IR RAŠTVEDYBSM REIKMENYS (11 prekių)
  // =========================================================================
  {
    id: 'spellbook',
    category: 'books',
    name: 'Kaustyta burtų knyga / Tošies sąvadas',
    dndTerm: 'Spellbook',
    price: '50 auksinų (50 GP)',
    metaBadge: '100 lapų · 3 lb.',
    description:
      'Būtina Wizard klasei: 100 veršio odos (pergamento) lapų knyga ąžuoliniais, oda trauktais viršeliais ARBA baltiškas variantas – vaškuotų liepos lentelių ir išdirbtos beržo tošies ritinių rinkinys odiniame dėkle.',
    mechanicalRule:
      'PHB p. 150, 114 (3 lb.). Būtina Wizard burtams saugoti ir ruošti. Perrašant savo jau žinomus burtus į atsarginę knygą užtenka 1 val. ir 10 GP už burto lygį (vietoj 2 val. ir 50 GP naujiems burtams).',
    visualDescription:
      'Atversta stora, oda įrišta burtų knyga su auksiniais ženklais, gulinti pačiame prekystalio viduryje priešais žiniuonį.',
    shopkeeperComment:
      '„Išmintingas burtininkas visada turi atsarginį sąvadą! Jei ugnis ar vanduo sunaikins pirmąją knygą — nebūsi bejėgis.“',
    whenToUse:
      'Būtina Wizard veikėjams kaip pagrindinė arba atsarginė burtų knyga (taip pat ritualų knyga Ritual Caster / Tomelock).',
    sceneHotspot: {
      x: 52.5,
      y: 65.5,
      width: 10.5,
      height: 7.5,
      label: 'Burtų knyga',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'book-treatise',
    category: 'books',
    name: 'Mokslinė kronika / Traktatas',
    dndTerm: 'Book',
    price: '25 auksinai (25 GP)',
    metaBadge: '5 lb. · Žinios',
    description:
      'Rankraštinė knyga apie žvaigždžių judėjimą, senovės prūsų ir lietuvių žygius, bestiariumas apie girių pabaisas arba alchemijos traktatas.',
    mechanicalRule:
      'PHB p. 150 (5 lb.). Pasitarus su konkrečios temos traktatu (DM sutikimu), galima gauti pranašumą (Advantage) arba papildomų žinių Arcana, History, Nature ar Religion patikrinimams.',
    visualDescription:
      'Stori odiniai tomai, sukrauti balkono lentynose ir apatinėje dešiniosios spintos dalyje.',
    shopkeeperComment:
      '„Kiekviena rankraštinė knyga — pusės metų darbas. Bet vienas sakinys iš bestiariumo gali išgelbėti būrį nuo pabaisos!“',
    whenToUse:
      'Tyrimams apie pabaisas, istoriją, senąsias runas arba alchemiją prieš pavojingas ekspedicijas.',
    sceneHotspot: {
      x: 76.5,
      y: 79,
      width: 10.5,
      height: 13.5,
      label: 'Traktatai',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'oak-gall-ink',
    category: 'books',
    name: 'Juodasis ąžuolo gumbų rašalas',
    dndTerm: 'Ink (1 ounce bottle)',
    price: '10 auksinų (10 GP)',
    metaBadge: '1 uncija (~30 ml)',
    description:
      'Molinis buteliukas sodraus, neišblunkančio rašalo, virto iš ąžuolo lapų gumbų, geležies vitriolio ir vyšnios sakų.',
    mechanicalRule:
      'PHB p. 150. 1 uncijos buteliuko pakanka maždaug 50 puslapių rankraščio, laiškų ar žemėlapių surašyti.',
    visualDescription:
      'Mažas sunkus glazūruoto molio buteliukas su juodu, šiek tiek metalinio blizgesio rašalu.',
    shopkeeperComment:
      '„Ąžuolo gumbų rašalas įsigeria į pergamentą amžiams — nei vanduo, nei šimtmečiai jo nenuplaus.“',
    whenToUse:
      'Žemėlapiams braižyti, dienoraščiams, sutartims ir laiškams rašyti.',
  },
  {
    id: 'rare-magic-inks',
    category: 'books',
    name: 'Magiškas (aukso ir cinoberio) rašalas',
    dndTerm: 'Rare inks (for copying spells)',
    price: '50 auksinų (50 GP / už 1 burto lygį)',
    metaBadge: 'PHB p. 114 · Burtų perrašymui',
    description:
      'Specialus rašalas, maišytas su aukso dulkėmis, trintu gintaru ir ryškiai raudonu cinoberiu — tik toks rašalas išlaiko maginių formulių galią popieriuje.',
    mechanicalRule:
      'PHB p. 114 taisyklė: Norint perrašyti naują burtą į savo Spellbook (iš rasto ritinio ar kitos knygos), už kiekvieną burto lygį reikia 2 valandų darbo ir 50 GP vertės šio specialaus rašalo (1 lygio burtui — 50 GP, 2 lygio — 100 GP ir t. t.; savo mokyklos burtams Wizard moka pusę kainos ir laiko).',
    visualDescription:
      'Nedidelė dėžutė su cinoberio raudonumo ir žėrinčio aukso rašalo flakonėliais bei smulkiu trintuvu.',
    shopkeeperComment:
      '„Paprastu rašalu burto neužrašysi — raidės tiesiog išgaruos! Čia tikros aukso dulkės ir cinoberis.“',
    whenToUse:
      'Kiekvieną kartą, kai Wizard ar Ritual Caster nori perrašyti naują rastą burtą į savo knygą.',
  },
  {
    id: 'ink-pen',
    category: 'books',
    name: 'Žąsies arba kranklio plunksna',
    dndTerm: 'Ink pen',
    price: '2 denarai (2 CP)',
    metaBadge: '2 CP',
    description:
      'Kieto sparno žąsies arba juodo kranklio plunksna pergamentui arba bronzinis stilius rašymui ant vaškuotų lentelių.',
    mechanicalRule:
      'PHB p. 150 (2 CP). Būtinas įrankis rašyti su rašalu.',
    visualDescription:
      'Smailiai nuskusta žąsies plunksna ir blizgi juoda kranklio plunksna šalia rašalinės ant prekystalio.',
    shopkeeperComment:
      '„Dviem denarais nepasigailėsi — kranklio plunksna ypač gražiai rėžia smulkias burtų raides.“',
    whenToUse:
      'Kartu su rašalu bet kokiems užrašams, žemėlapiams ir laiškams.',
  },
  {
    id: 'parchment',
    category: 'books',
    name: 'Pergamento lapas (Veršio oda)',
    dndTerm: 'Parchment (one sheet)',
    price: '1 grašis (1 SP)',
    metaBadge: '1 lapas',
    description:
      'Glotniai išdirbtos ir pemza nušlifuotos veršio arba avies odos lapas — ilgaamžis, tvirtas ir tinkamas burtų ritiniams.',
    mechanicalRule:
      'PHB p. 150 (1 SP už lapą). Atsparesnis drėgmei ir plyšimui nei paprastas popierius; tinka ritiniams ir svarbioms sutartims.',
    visualDescription:
      'Gelsvai balta, švelni ir elastinga veršio odos skiautė, tvarkingai išlyginta po presu.',
    shopkeeperComment:
      '„Jei nori, kad tavo raštas ar burto ritinys atlaikytų žygį per lietų — imk tikrą veršio pergamentą.“',
    whenToUse:
      'Burtų ritiniams, žemėlapiams, sutartims ir svarbiems dokumentams.',
    sceneHotspot: {
      x: 47.2,
      y: 68.5,
      width: 5.2,
      height: 5.5,
      label: 'Pergamentas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'hanseatic-paper',
    category: 'books',
    name: 'Hanzos popieriaus lapas',
    dndTerm: 'Paper (one sheet)',
    price: '2 grašiai (2 SP)',
    metaBadge: '1 lapas · Hanzos importas',
    description:
      'Iš Vakarų Europos pirklių įvežtas prabangus skudurinis popierius su vandens ženklais — plonas, baltas ir lengvas.',
    mechanicalRule:
      'PHB p. 150 (2 SP už lapą). Idealus oficialiems laiškams, diplomatijai ir lengviems užrašams.',
    visualDescription:
      'Baltas, švelnus skudurinio popieriaus lapas su vos matomu Hanzos malūno vandens ženklu.',
    shopkeeperComment:
      '„Retas daiktas Žemaitijoje — toks baltas ir plonas, kad net kunigaikščio raštinėje juo didžiuojasi.“',
    whenToUse:
      'Laiškams bajorams, tiksliems brėžiniams arba slaptoms žinutėms.',
  },
  {
    id: 'scroll-case',
    category: 'books',
    name: 'Tošinis ritinių dėklas',
    dndTerm: 'Case, map or scroll',
    price: '1 auksinas (1 GP)',
    metaBadge: '1 lb. · Apsauga nuo vandens',
    description:
      'Dervuotas ir vaškuotas beržo tošies bei odos tūtelės formos dėklas su sandariu dangteliu, saugantis burtų ritinius ir žemėlapius nuo vandens bei ugnies kibirkščių.',
    mechanicalRule:
      'PHB p. 151 (1 lb.). Talpina iki 10 susuktų popieriaus arba 5 pergamento lapų (ritinių). Saugiai izoliuoja nuo lietaus ir upės vandens.',
    visualDescription:
      'Cilindrinė beržo tošies tūtelė su odiniais apkaustais ir dirželiu per petį.',
    shopkeeperComment:
      '„Nusipirksi ritinį už du šimtus auksinų, o įkritęs į upelį sušlapinsi? Vienas auksinas už dėklą — ir galva rami!“',
    whenToUse:
      'Būtina apsauga kiekvienam, nešiojančiam burtų ritinius, sutartis ar vertingus žemėlapius.',
    sceneHotspot: {
      x: 27.8,
      y: 79,
      width: 4.8,
      height: 17,
      label: 'Ritinių dėklas',
      labelAlign: 'center',
    },
  },
  {
    id: 'sealing-wax',
    category: 'books',
    name: 'Antspaudų vaškas',
    dndTerm: 'Sealing wax',
    price: '5 grašiai (5 SP)',
    metaBadge: 'Raštams ir ritiniams',
    description:
      'Cinoberiu (raudonai) arba vario žaliu dažytas kietas bičių vaškas slaptiems raštams, ritiniams ir vaistų buteliukams užantspauduoti.',
    mechanicalRule:
      'PHB p. 150 (5 SP). Kartu su Signet Ring leidžia užplombuoti laiškus ir skrynias, kad iš karto matytųsi, jei kas nors bandė juos atplėšti.',
    visualDescription:
      'Tamsiai raudonos ir žalios kieto vaško lazdelės, surištos į ryšulėlį.',
    shopkeeperComment:
      '„Pašildai virš žvakės, lašini ant pergamento ir spaudžiam žiedu — joks pasiuntinys slaptai nepaskaitys.“',
    whenToUse:
      'Slaptiems laiškams, diplomatijai ir eliksyrų kamščiams užsandarinti.',
  },
  {
    id: 'calligraphers-supplies',
    category: 'books',
    name: 'Raštininko (Kaligrafo) įrankiai',
    dndTerm: "Calligrapher's supplies",
    price: '10 auksinų (10 GP)',
    metaBadge: 'Įrankiai · 5 lb.',
    description:
      'Plunksnų peiliukas, medinės liniuotės, skriestuvas, raginės rašalinės, pemza pergamentui lyginti ir smulkus smėlis rašalui sausinti.',
    mechanicalRule:
      'PHB / XGtE p. 79 (5 lb.). Su įgūdžiu padeda atpažinti padirbtus dokumentus, šifrus, senovės rašyseną ir kurti nepriekaištingus žemėlapius ar ritinius (XGtE: taip pat padeda ruošiant Spell Scrolls).',
    visualDescription:
      'Tvarkinga medinė dėžutė su plunksnų peiliuku, keliomis rašalinėmis, liniuotėmis ir smėlio barstykle.',
    shopkeeperComment:
      '„Daili rašysena atveria dvarų vartus, o gera akis iš karto atskiria tikrą kunigaikščio raštą nuo klastotės.“',
    whenToUse:
      'Raštininkams, burtininkams (ritiniams kurti), šnipams ir tyrėjams senovės rankraščiams analizuoti.',
  },
  {
    id: 'cartographers-tools',
    category: 'books',
    name: 'Žemėlapių braižytojo įrankiai',
    dndTerm: "Cartographer's tools",
    price: '15 auksinų (15 GP)',
    metaBadge: 'Įrankiai · 6 lb.',
    description:
      'Žalvarinis kompasas, skriestuvai, plunksnos, rašalas, pergamento lapai ir matavimo virvelės kraštovaizdžiui bei keliams žymėti.',
    mechanicalRule:
      'PHB / XGtE p. 80 (6 lb.). Su įgūdžiu neleidžia pasiklysti kelionėse, padeda tiksliai sudaryti girių ir požemių žemėlapius bei pastebėti paslėptas patalpas analizuojant pastatų planus.',
    visualDescription:
      'Odinis aplankas su žalvariniu skriestuvu, kampamačiu, kompasu ir susuktais pergamento lakštais.',
    shopkeeperComment:
      '„Žemaitijos girios ir kūlgrindos klastingos — kas braižo gerus žemėlapius, tas visada randa kelią namo.“',
    whenToUse:
      'Žvalgams ir tyrinėtojams kelionėse per nepažįstamas girias, pelkes ir didelius požemius.',
  },
];

export const MAGIC_SHOP_ITEMS: MagicShopItem[] = [
  ...CORE_MAGIC_SHOP_ITEMS,
  ...MAGIC_SHOP_ARCANA_ITEMS,
  ...MAGIC_SHOP_JEWELRY_ITEMS,
];
