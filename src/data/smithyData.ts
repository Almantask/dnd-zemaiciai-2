import {
  SmithyCategory,
  SmithyItem,
  SmithyRule,
  SmithyService,
} from '../types';
import { SMITHY_ARMOR_PARTS_ITEMS } from './smithyArmorPartsData';
import { SMITHY_MARTIAL_AND_RANGED_ITEMS } from './smithyWeaponsData';

export const SMITHY_MERCHANT = {
  name: 'Kalvis Tautvilas',
  role: 'Ginklakalys, šarvadirbys ir runų kalvis',
  shopName: 'Baltų Kalvė',
  shopSubtitle: 'Šarvai, atskiros dalys, skydai, kovos ginklai ir užkerėtos relikvijos',
  greeting:
    'Sveikas užsukęs, kary! Žaizdras dar rusena, o mano lentynose rasi tiek pilnus riterio šarvų komplektus, tiek atskiras dalis — gali atskirai įsigyti šalmą, krūtinės šarvą, šarvuotas pirštines ar kelnes! O jei akis krypsta į tą švytinčią vitriną už mano nugaros — ten guli runomis grūdinti magiški ginklai. Apžiūrėk prekes arba sakyk, ko ieškai.',
  hotspot: {
    x: 45,
    y: 37,
    width: 15,
    height: 28,
  },
};

export const SMITHY_CATEGORIES: SmithyCategory[] = [
  {
    id: 'armor',
    numberLabel: '1',
    title: 'Šarvų komplektai ir skydai (Armor and Shields)',
    shortTitle: 'Šarvų komplektai',
    intro:
      'Pilni lengvieji, vidutiniai ir sunkieji XV a. LDK bei baltų šarvų komplektai (PHB) — nuo lininio pošarvio ir briedžio kailio iki bajoro pusinių bei pilnų riterio plokštinių šarvų ir garsiosios lietuviškosios pavėzos.',
  },
  {
    id: 'armor_parts',
    numberLabel: '2',
    title: 'Atskiros šarvų dalys: šalmai, krūtinė, pirštinės, kelnės',
    shortTitle: 'Šarvų dalys',
    intro:
      'Nenori ar dar neišgali pirkti viso šarvų komplekto iš karto? Čia gali atskirai įsigyti šalmą, krūtinės antkrūtinį, šarvuotas pirštines arba šarvuotas kelnes — arba susirinkti individualų rinkinį pagal savo kišenę ir stilių.',
    dmNote:
      'Atskirų šarvų dalių pirkimas: bazinį AC suteikia krūtinės šarvas (arba pilnas komplektas), o šalmas, pirštinės ir kelnės suteikia praktišką taktinę naudą (1d4 kumščio žala, apsauga nuo spąstų, kritinių smūgių ar nuginklavimo) neišbalansuojant D&D 5e AC ribų. Surinkus visas 4 derančias dalis, kalvis gali jas pritaikyti kaip pilną komplektą.',
  },
  {
    id: 'simple_melee',
    numberLabel: '3',
    title: 'Paprastieji artimos kovos ginklai (Simple Melee Weapons)',
    shortTitle: 'Paprastieji ginklai',
    intro:
      'Kiekvieno žemaičio ir keliautojo įvaldomi ginklai (Simple Weapons): vėzdai, durklai, diržo kirveliai, svaidomosios sulicos, šestoperai ir medžioklinės ragotinės.',
  },
  {
    id: 'martial_melee',
    numberLabel: '4',
    title: 'Kariškieji artimos kovos ginklai (Martial Melee Weapons)',
    shortTitle: 'Kariškieji ginklai',
    intro:
      'Kovai treniruotų karių, bajorų ir samdinių ginklai (Martial Weapons): barzdotieji karo kirviai, pusantriniai ir dvirankiai kalavijai, sovnios, alebardos, totoriški kardai, končiarai ir karo kūjai.',
  },
  {
    id: 'ranged',
    numberLabel: '5',
    title: 'Tolimosios kovos ginklai (Ranged Weapons)',
    shortTitle: 'Tolimieji ginklai',
    intro:
      'Lankai, arbaletai (kuszos), svaidomieji smiginiai (pliumbatos), odinės svaidyklės ir medžiokliniai tinklai kovai per atstumą.',
  },
  {
    id: 'magic_weapons',
    numberLabel: '6',
    title: 'Magiški ginklai, runų relikvijos ir kalvės užsakymai',
    shortTitle: 'Magiški ginklai',
    intro:
      'Keturi švytintys runų ginklai vitrinoje už kalvio Tautvilo nugaros bei oficialus D&D 5e magiškų ginklų, pasidabravimo ir adamantino šarvų kainoraštis (DMG / XGtE).',
    dmNote:
      'Magiškų ginklų kainos suderintos su D&D 5e DMG ir Xanathar’s Guide to Everything (Common: ~100 GP, Uncommon: 450–650 GP, Rare: 1 500–4 500 GP). DM gali keisti jų prieinamumą arba reikalauti reto ingrediento (pvz., meteorito geležies ar pabaisos dalies).',
  },
];

export const SMITHY_SERVICES: SmithyService[] = [
  {
    id: 'smithy-silvering',
    title: 'Ginklo ar strėlių pasidabravimas',
    dndTerm: 'Silvering a Weapon (PHB p. 148)',
    price: '100 auksinų (100 GP)',
    description:
      'Vieno ginklo arba 10 strėlių / arbaleto boltų padengimas sidabru. Trunka 1 dieną. Leidžia įveikti vilkolakių, velnių ir tam tikrų šmėklų atsparumą nemagiškiems ginklams.',
  },
  {
    id: 'smithy-repair',
    title: 'Šarvų taisymas ir pritaikymas',
    dndTerm: 'Armor Fitting & Repair',
    price: '5–25 auksinai (10% šarvų kainos)',
    description:
      'Rastų ar trofėjinių šarvų (pvz., Kryžiuočių ordino riterio) pritaikymas veikėjo sudėjimui, diržų pakeitimas ir įlenkimų ištiesinimas.',
  },
  {
    id: 'smithy-honing',
    title: 'Ginklo galandinimas, rūdžių valymas ir kriaunos keitimas',
    dndTerm: 'Weapon Maintenance',
    price: '5 grašiai (5 SP)',
    description:
      'Sutvarko surūdijusius ar atšipusius ginklus, pakeičia įskilusį uosinį kotą arba suteikia naują odinę kriauną. Atliekama per kelias valandas.',
  },
  {
    id: 'smithy-custom-order',
    title: 'Individualus kalinys su giminės ženklu ar runomis',
    dndTerm: 'Masterwork Engraving',
    price: '+10–50 auksinų (+10–50 GP)',
    description:
      'Žalvario ar sidabro inkrustacijos, Gediminaičių stulpai, bajoro herbas ar asmeninės baltiškos runos ant kalavijo, skydo ar kirasos.',
  },
];

export const SMITHY_RULES: SmithyRule[] = [
  {
    id: 'rule-don-doff',
    title: 'Šarvų užsidėjimo ir nusiėmimo laikas',
    dndReference: 'PHB p. 146 — Getting Into and Out of Armor',
    summary:
      'Light: 1 min / 1 min · Medium: 5 min / 1 min · Heavy: 10 min / 5 min · Shield: 1 Action',
    details:
      'Miegant su Medium arba Heavy šarvais (XGtE p. 77) Long Rest atstato tik 1/4 Hit Dice ir nepašalina Exhaustion! Todėl nakties pasaloje dažnai tenka kovoti be sunkiųjų šarvų arba pasikliauti skydais bei sargyba.',
  },
  {
    id: 'rule-magic-crafting',
    title: 'Magiškų ginklų ir šarvų gaminimas (XGtE)',
    dndReference: 'XGtE p. 128–129 — Crafting Magic Items',
    summary:
      'Common: 1 sav. (50 GP) · Uncommon: 2 sav. (200 GP) · Rare: 10 sav. (2 000 GP) · Very Rare: 25 sav. (20 000 GP)',
    details:
      'Norint nukalti magišką ginklą, reikia brėžinio (formula), kalvio įrankių (Smith’s Tools) arba Arcana įgūdžio ir egzotinio ingrediento iš pabaisos (Common: CR 1–3, Uncommon: CR 4–8, Rare: CR 9–12, Very Rare: CR 13–18).',
  },
  {
    id: 'rule-attunement',
    title: 'Susiderinimas su magiškais ginklais (Attunement)',
    dndReference: 'DMG p. 136–138 — Attunement',
    summary: 'Maks. 3 susiderinti daiktai · 1 Short Rest (1 val.) susiderinimui',
    details:
      'Veikėjas vienu metu gali būti susiderinęs daugiausia su 3 magiškais daiktais, kuriems to reikia. Paprasti +1/+2 ginklai, skydai +1, adamantino šarvai ir pasidabruoti ginklai Attunement NEREIKALAUJA!',
  },
  {
    id: 'rule-armor-proficiency',
    title: 'Šarvų ir Jėgos (Strength) reikalavimai',
    dndReference: 'PHB p. 144 — Armor Proficiency & Strength',
    summary: 'Be įgūdžio: Disadvantage Str/Dex ir negalima leisti burtų · Maža Str: −10 ft greičio',
    details:
      'Dėvint šarvus be atitinkamo įgūdžio patiriate Disadvantage visiems Strength/Dexterity metimams ir negalite leisti burtų. Jei sunkieji šarvai reikalauja Str 13 arba Str 15, o jos trūksta, jūsų greitis sumažėja 10 pėdų (išskyrus nykštukus).',
  },
  {
    id: 'rule-piecemeal-armor',
    title: 'Atskirų šarvų dalių pirkimas (Piecemeal Armor)',
    dndReference: 'Pasirinktinė Kalvės taisyklė — Šalmas, Krūtinė, Pirštinės, Kelnės',
    summary: 'Krūtinė duoda bazinį AC · Šalmas, pirštinės ir kelnės — taktinė nauda arba komplekto rinkimas',
    details:
      'Kalvėje galima atskirai pirkti šalmą, krūtinės šarvą, pirštines ar kelnes. Bazinę Šarvų klasę (AC) lemia krūtinės šarvas (arba pilnas komplektas), kad nebūtų išbalansuota D&D 5e matematika, o kitos dalys prideda praktines savybes (pvz., 1d4 kumštis su pirštinėmis, kritinio smūgio sugėrimas šalmu ar apsauga nuo spąstų). Surinkus visas 4 vienos klasės dalis, jos sudaro pilną šarvų komplektą.',
  },
];

const SMITHY_ARMOR_AND_SIMPLE_ITEMS: SmithyItem[] = [
  // =========================================================================
  // 1. ŠARVAI IR SKYDAI (Armor and Shields — 13 prek.)
  // =========================================================================
  // --- Lengvieji šarvai (Light Armor) ---
  {
    id: 'padded-armor',
    category: 'armor',
    subGroup: 'Lengvieji šarvai (Light Armor)',
    name: 'Siūtinė / Pakulinis pošarvis',
    dndTerm: 'Padded',
    price: '5 auksinai (5 GP)',
    statsSummary: 'AC 11 + Dex mod (Disadv. Stealth)',
    description:
      'Iš keliolikos sluoksnių storos lininės drobės susiūta striukė (gambesonas), kimšta pakulomis, vilna arba ašutais.',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė: 11 + Dex modifikatorius. Dėl storų dygsniuotų sluoksnių suteikia Disadvantage Stealth (Slapstymosi) patikrinimams. Užsidėjimas: 1 min., nusiėmimas: 1 min. Svoris: 8 lb.',
    visualDescription:
      'Kairėje ant kablių kabantys stori dygsniuoti šviesios drobės pošarviai ir dygsniuotos antkelės.',
    shopkeeperComment:
      '„Pigiausia apsauga, o po grandininiu ar plokštiniu šarvu ją dėvi kiekvienas karys, kad geležis kaulų nenutrintų.“',
    whenToUse:
      'Pradinio lygio veikėjams su ribotu biudžetu arba kaip šiltas apatinis sluoksnis žiemą.',
  },
  {
    id: 'leather-armor',
    category: 'armor',
    subGroup: 'Lengvieji šarvai (Light Armor)',
    name: 'Virintos odos šarvai',
    dndTerm: 'Leather',
    price: '10 auksinų (10 GP)',
    statsSummary: 'AC 11 + Dex mod',
    description:
      'Karštame vaške grūdintos storos jaučio ar stumbro odos antkrūtinis ir antpečiai.',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė: 11 + Dex modifikatorius. Jokios Stealth nuobaudos. Užsidėjimas: 1 min., nusiėmimas: 1 min. Svoris: 10 lb.',
    visualDescription:
      'Viršutinėje šarvų lentynoje kairėje (antra iš kairės) stovinti tamsiai rudos virintos odos liemenė su užsegimais.',
    shopkeeperComment:
      '„Lengvi, tylūs ir atsparūs lietui — miško žvalgui pats pirmasis pasirinkimas.“',
    whenToUse:
      'Vagims, žvalgams, bardams ir burtininkams su lengvųjų šarvų įgūdžiu, norintiems judėti tyliai.',
  },
  {
    id: 'studded-leather-armor',
    category: 'armor',
    subGroup: 'Lengvieji šarvai (Light Armor)',
    name: 'Kniedyta odinė brigantina',
    dndTerm: 'Studded Leather',
    price: '45 auksinai (45 GP)',
    statsSummary: 'AC 12 + Dex mod',
    description:
      'Istorinis atitikmuo – odinė arba aksominė liemenė, kurios vidinėje pusėje tankiai prikniedytos geležinės plokštelės (išorėje matomos tik kniedžių galvutės).',
    mechanicalRule:
      'Lengvieji šarvai (Light Armor). Šarvų klasė: 12 + Dex modifikatorius (geriausi nemagiški lengvieji šarvai žaidime!). Jokios Stealth nuobaudos. Užsidėjimas: 1 min. Svoris: 13 lb.',
    visualDescription:
      'Tamsi odinė brigantina, tankiai išpuošta žalvarinėmis ir plieninėmis kniedžių galvutėmis.',
    shopkeeperComment:
      '„Iš pažiūros – paprasta bajoro liemenė, o viduje šimtas kalvio prikniedytų plieno plokštelių. Sulaiko durklą ir netrukdo sėlinti!“',
    whenToUse:
      'Geriausi ilgalaikiai šarvai aukšto Dexterity veikėjams (Rogue, Bard, Warlock, Dex Ranger/Fighter).',
  },

  // --- Vidutiniai šarvai (Medium Armor) ---
  {
    id: 'hide-armor',
    category: 'armor',
    subGroup: 'Vidutiniai šarvai (Medium Armor)',
    name: 'Stumbro / Briedžio kailio šarvai',
    dndTerm: 'Hide',
    price: '10 auksinų (10 GP)',
    statsSummary: 'AC 12 + Dex (max 2)',
    description:
      'Sunkūs, neišdirbtos storos briedžio, stumbro ar lokio odos šarvai, dėvimi žemaičių ir miškų karių.',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė: 12 + Dex modifikatorius (maksimaliai +2). Jokios Stealth nuobaudos. Užsidėjimas: 5 min., nusiėmimas: 1 min. Tinka druidams (be metalo!). Svoris: 12 lb.',
    visualDescription:
      'Stori, gauruoti tamsaus stumbro ir briedžio kailio sluoksniai, susiūti sausgyslėmis.',
    shopkeeperComment:
      '„Ne metalas, tad net girių žyniai druidai juos dėvi! Nuo šerno ilčių ir šalčio apsaugo puikiai.“',
    whenToUse:
      'Druidams, barbarams ar girių kariams, kuriems reikia pigių nemetalinių vidutinių šarvų.',
  },
  {
    id: 'chain-shirt',
    category: 'armor',
    subGroup: 'Vidutiniai šarvai (Medium Armor)',
    name: 'Grandininiai marškiniai (Kolčuga)',
    dndTerm: 'Chain Shirt',
    price: '50 auksinų (50 GP)',
    statsSummary: 'AC 13 + Dex (max 2)',
    description:
      'Iki klubų siekiantys kniedytų geležies žiedų marškiniai, ginantys liemenį ir pečius.',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė: 13 + Dex modifikatorius (maks. +2). Jokios Stealth nuobaudos — galima dėvėti net po sermėga ar apsiaustu! Svoris: 20 lb.',
    visualDescription:
      'Kairėje ant pakabos kabantys smulkių kniedytų geležinių žiedų grandininiai šarvai ir antšlauniai.',
    shopkeeperComment:
      '„Kolčuga žiedas prie žiedo — per keturis mėnesius surinkau. Užsimeti sermėgą ant viršaus ir eini per miestą ramia širdimi.“',
    whenToUse:
      'Žvalgams, dvasininkams ir kariams, norintiems geros metalinės apsaugos neprarandant tylaus judėjimo (Stealth).',
  },
  {
    id: 'scale-mail',
    category: 'armor',
    subGroup: 'Vidutiniai šarvai (Medium Armor)',
    name: 'Žvyniniai šarvai',
    dndTerm: 'Scale Mail',
    price: '50 auksinų (50 GP)',
    statsSummary: 'AC 14 + Dex (max 2) (Disadv. Stealth)',
    description:
      'Ant odinio ar lininio pagrindo lyg žuvies žvynai prisiūtos plieninės plokštelės.',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė: 14 + Dex modifikatorius (maks. +2). Suteikia Disadvantage Stealth patikrinimams (žvynai žvanga judant). Svoris: 45 lb.',
    visualDescription:
      'Viršutinėje kairės sienos lentynoje (trečias iš kairės) stovintis žvilgantis žvyninių šarvų antkrūtinis.',
    shopkeeperComment:
      '„Už penkiasdešimt auksinių gauni keturiolika šarvų klasės! Tiesa, žvynai skamba einant, tad paslaptimi nepavadinsi.“',
    whenToUse:
      'Puikus kainos ir apsaugos santykis 1–4 lygio vidutinių šarvų kovotojams (Ranger, Cleric, Fighter, Barbarian).',
  },
  {
    id: 'breastplate',
    category: 'armor',
    subGroup: 'Vidutiniai šarvai (Medium Armor)',
    name: 'Kaltinis antkrūtinis (Kirasa)',
    dndTerm: 'Breastplate',
    price: '400 auksinų (400 GP)',
    statsSummary: 'AC 14 + Dex (max 2)',
    description:
      'Iš vientiso plieno lakšto išgaubtas antkrūtinis su nugaros plokšte, sujungtas odiniais diržais.',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė: 14 + Dex modifikatorius (maks. +2). JOKIOS Stealth nuobaudos! Geriausi tylūs vidutiniai šarvai D&D 5e. Svoris: 20 lb.',
    visualDescription:
      'Kairėje viršutinėje lentynoje blizgantis vientiso kaltinio plieno antkrūtinis (kirasa) su antpečių kraštais.',
    shopkeeperComment:
      '„Brangus plienas — keturi šimtai auksinių, bet lankstus, lengvas ir nė garso neskleidžia. Net strėlės nuo išgaubtos krūtinės nuslysta.“',
    whenToUse:
      'Geriausias pasirinkimas vidutinių šarvų veikėjams (Ranger, Cleric, Artificer, Bard), nenorintiems Stealth nuobaudos.',
  },
  {
    id: 'half-plate',
    category: 'armor',
    subGroup: 'Vidutiniai šarvai (Medium Armor)',
    name: 'Bajoro pusiniai plokštiniai šarvai',
    dndTerm: 'Half Plate',
    price: '750 auksinų (750 GP)',
    statsSummary: 'AC 15 + Dex (max 2) (Disadv. Stealth)',
    description:
      'XV a. pradžios LDK bajoro ar kunigaikščio palydovo šarvai: plieninis antkrūtinis, antpečiai, antalkūniai, grandininis sijonas ir atviri šalmai (šlapai arba kalpakai).',
    mechanicalRule:
      'Vidutiniai šarvai (Medium Armor). Šarvų klasė: 15 + Dex modifikatorius (maks. +2, iki 17 AC be skydo!). Suteikia Disadvantage Stealth patikrinimams. Svoris: 40 lb.',
    visualDescription:
      'Dešinėje kairiosios šarvų lentynos pusėje (ketvirtas) stovintis plieninis bajoro antkrūtinis su pilnais antpečiais ir rankų apsaugomis.',
    shopkeeperComment:
      '„Tikra LDK bajoro puošmena ir skydas viename! Beveik kaip pilni riterio šarvai, bet balne dar gali lengvai pasisukti.“',
    whenToUse:
      'Geriausi (didžiausio AC) vidutiniai šarvai žaidime 5+ lygio kariams, dvasininkams ir žvalgams.',
    sceneHotspot: {
      x: 28.5,
      y: 25,
      width: 7.2,
      height: 15.5,
      label: 'Bajoro šarvai',
      labelAlign: 'bottom',
    },
  },

  // --- Sunkieji šarvai (Heavy Armor) ir Skydai ---
  {
    id: 'ring-mail',
    category: 'armor',
    subGroup: 'Sunkieji šarvai (Heavy Armor) ir Skydai',
    name: 'Žiediniai šarvai',
    dndTerm: 'Ring Mail',
    price: '30 auksinų (30 GP)',
    statsSummary: 'AC 14 (Disadv. Stealth)',
    description:
      'Senoviški šarvai: ant storos odos tiesiai prisiūti stambūs plokšti geležiniai žiedai.',
    mechanicalRule:
      'Sunkieji šarvai (Heavy Armor). Fiksuota Šarvų klasė: 14 (Dex modifikatorius nepridedamas). Nereikalauja minimalios Strength! Suteikia Disadvantage Stealth. Užsidėjimas: 10 min., nusiėmimas: 5 min. Svoris: 40 lb.',
    visualDescription:
      'Storos rudos odos šarvas su eilėmis prisiūtų stambių plokščių geležies žiedų.',
    shopkeeperComment:
      '„Senelių laikų darbas, bet tvirtas ir nereikalauja didžiulės jėgos kaip pilna kolčuga.“',
    whenToUse:
      'Pradedantiesiems sunkiųjų šarvų veikėjams su mažesne nei 13 Jėga (Strength) arba mažu biudžetu.',
  },
  {
    id: 'chain-mail',
    category: 'armor',
    subGroup: 'Sunkieji šarvai (Heavy Armor) ir Skydai',
    name: 'Pilnas grandininis šarvas',
    dndTerm: 'Chain Mail',
    price: '75 auksinai (75 GP)',
    statsSummary: 'AC 16 (Str 13, Disadv. Stealth)',
    description:
      'Ilgi grandininiai marškiniai su grandininiu gobtuvu (koifu), grandininėmis pirštinėmis, antblauzdžiais ir smailiu rytietišku (šolom) ar vakarų (bacinetu) šalmu.',
    mechanicalRule:
      'Sunkieji šarvai (Heavy Armor). Fiksuota Šarvų klasė: 16. Reikalauja Strength 13 (kitaip −10 ft greičio). Suteikia Disadvantage Stealth. Užsidėjimas: 10 min. Svoris: 55 lb.',
    visualDescription:
      'Ant lentynos viršuje išrikiuoti smailūs šalmai su grandininėmis barmicomis (šolomai ir bacinetai) bei storos kolčugos klostės.',
    shopkeeperComment:
      '„Septyniasdešimt penki auksinai — ir esi apšarvuotas nuo galvos iki kojų. Kiekvienas rimtas pėstininkas pradeda nuo pilnos kolčugos.“',
    whenToUse:
      'Standartiniai pradiniai šarvai kariams, paladinams ir sunkiųjų šarvų dvasininkams.',
  },
  {
    id: 'splint-armor',
    category: 'armor',
    subGroup: 'Sunkieji šarvai (Heavy Armor) ir Skydai',
    name: 'Plokšteliniai / Juostiniai šarvai',
    dndTerm: 'Splint',
    price: '200 auksinų (200 GP)',
    statsSummary: 'AC 17 (Str 15, Disadv. Stealth)',
    description:
      'Baltų ir rusėnų žemėse populiarūs lameliniai šarvai arba geležinėmis juostomis kaustyti antblauzdžiai bei rankų apsaugos.',
    mechanicalRule:
      'Sunkieji šarvai (Heavy Armor). Fiksuota Šarvų klasė: 17. Reikalauja Strength 15 (kitaip −10 ft greičio). Suteikia Disadvantage Stealth. Svoris: 60 lb.',
    visualDescription:
      'Ant prekystalio priešais kalvį išdėliotos šarvuotos plokštelinės pirštinės ir geležinėmis juostomis kaustytos apsaugos.',
    shopkeeperComment:
      '„Kol taupai pilniems riterio šarvams, juostinis šarvas už du šimtus auksinių atlaikys beveik tiek pat, kiek kryžiuočio kirasa!“',
    whenToUse:
      'Puikus vidurinis žingsnis (3–6 lygyje) sunkiųjų šarvų kariams ir paladinams (17 AC, su skydu jau 19 AC!).',
  },
  {
    id: 'plate-armor',
    category: 'armor',
    subGroup: 'Sunkieji šarvai (Heavy Armor) ir Skydai',
    name: 'Pilni riterio plokštiniai šarvai',
    dndTerm: 'Plate',
    price: '1 500 auksinų (1 500 GP)',
    statsSummary: 'AC 18 (Str 15, Disadv. Stealth)',
    description:
      'Iš Prūsijos (Kryžiuočių ordino), Bohemijos ar Italijos ginklakalių atvežti pilni plieniniai šarvai su snapuotu šalmu (Hundsgugel tipo bacinetu).',
    mechanicalRule:
      'Sunkieji šarvai (Heavy Armor). Fiksuota Šarvų klasė: 18 (aukščiausias nemagiškas AC žaidime!). Reikalauja Strength 15 (kitaip −10 ft greičio). Suteikia Disadvantage Stealth. Užsidėjimas: 10 min., nusiėmimas: 5 min. Svoris: 65 lb.',
    visualDescription:
      'Šalia kalvio kairėje ant medinio stovo stovintys pilni, žvilgantys plieniniai riterio plokštiniai šarvai su uždaru šalmu.',
    shopkeeperComment:
      '„Pusantro tūkstančio auksinių — tiek kainuoja nedidelis dvaras. Bet kai užsidedi šituos plokštinius, tampi gyva tvirtove!“',
    whenToUse:
      'Galutinis nemagiškų šarvų tikslas sunkiųjų šarvų kariams, paladinams ir dvasininkams (AC 18, o su pavėza net AC 20!).',
    sceneHotspot: {
      x: 35.5,
      y: 36.5,
      width: 9.2,
      height: 25,
      label: 'Riterio plokštiniai',
      labelAlign: 'top',
    },
  },
  {
    id: 'shield',
    category: 'armor',
    subGroup: 'Sunkieji šarvai (Heavy Armor) ir Skydai',
    name: 'Baltiška pavėza / Skydas',
    dndTerm: 'Shield',
    price: '10 auksinų (10 GP)',
    statsSummary: '+2 AC',
    description:
      'Visoje Europoje garsi „lietuviškoji pavėza“ – stačiakampis medinis skydas, aptrauktas oda ir gyslomis, su išilginiu grioveliu per vidurį.',
    mechanicalRule:
      'Skydas (Shield). Suteikia +2 prie Šarvų klasės (AC). Vienu metu galite naudotis tik vieno skydo nauda. Užsidėjimas arba nusiėmimas kovoje kainuoja 1 Action. Svoris: 6 lb.',
    visualDescription:
      'Kairėje ant sienos kabanti balinta, baltiškomis runomis ir geležiniu umbonu puošta lietuviškoji pavėza.',
    shopkeeperComment:
      '„Lietuvišką pavėzą žino nuo Karaliaučiaus iki Krokuvos! Lengva, tvirta, o per vidurio briauną kryžiuočio ietis slysta šalin.“',
    whenToUse:
      'Privalomas +2 AC priedas visiems vienarankių ginklų kariams, paladinams, dvasininkams ir druidams.',
    sceneHotspot: {
      x: 1.5,
      y: 3,
      width: 7.5,
      height: 31,
      label: 'Pavėza / Skydas',
      labelAlign: 'center',
      labelHAlign: 'left',
    },
  },

  // =========================================================================
  // 2. PAPRASTIEJI ARTIMOS KOVOS GINKLAI (Simple Melee Weapons — 10 prek.)
  // =========================================================================
  {
    id: 'club',
    category: 'simple_melee',
    name: 'Medinė buožė / Vėzdas',
    dndTerm: 'Club',
    price: '1 grašis (1 SP)',
    statsSummary: '1d4 bludgeoning (Light)',
    description:
      'Sunkus ąžuolinis ar uosinis vėzdas su gumbuotu galu.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d4 traiškomoji (bludgeoning). Savybės: Light (tinka dviem rankomis). Druidai gali paversti 1d8 magišku ginklu su Shillelagh burtu! Svoris: 2 lb.',
    visualDescription:
      'Gumbuotas, rankai patogiai nutašytas seno ąžuolo vėzdas su odine kilpa riešui.',
    shopkeeperComment:
      '„Vienas grašis — pigu ir patikima. O jei pasikviesi girios žynį, jis ąžuolo vėzdą ir burtais prakalbins.“',
    whenToUse:
      'Pradinis pigiausias ginklas arba druidams kartu su Shillelagh cantrip.',
  },
  {
    id: 'dagger',
    category: 'simple_melee',
    name: 'Peilis / Durklas (Mizerekordija)',
    dndTerm: 'Dagger',
    price: '2 auksinai (2 GP)',
    statsSummary: '1d4 piercing (Finesse, light, thrown 20/60)',
    description:
      'Prie diržo nešiojamas kasdienis baltų peilis ragine kriauna arba siauras šarvų pradūrimo durklas.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d4 duriamoji (piercing). Savybės: Finesse (Str arba Dex), Light (kova dviem ginklais), Thrown (20/60 ft). Svoris: 1 lb.',
    visualDescription:
      'Ant prekystalio šalia žvakės padėtas smailus, puikiai išgaląstas plieninis peilis-durklas.',
    shopkeeperComment:
      '„Be peilio prie diržo nė į mišką, nė prie stalo! Ir duoną atsirėši, ir reikalui esant per dvidešimt pėdų sviesi.“',
    whenToUse:
      'Būtinas atsarginis ir kasdienis ginklas absoliučiai kiekvienam veikėjui — lengvai paslepiamas ir metamas.',
    sceneHotspot: {
      x: 53.5,
      y: 65,
      width: 6,
      height: 7.5,
      label: 'Durklas',
      labelAlign: 'top',
    },
  },
  {
    id: 'greatclub',
    category: 'simple_melee',
    name: 'Kaustyta kuoka (Kuga)',
    dndTerm: 'Greatclub',
    price: '2 grašiai (2 SP)',
    statsSummary: '1d8 bludgeoning (Two-handed)',
    description:
      'Dvirankė ąžuolo kuoka, apkalta geležiniais žiedais ir vinimis.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d8 traiškomoji (bludgeoning). Savybės: Two-Handed (dvirankis, bet NĖRA Heavy — gali naudoti ir mažos rasės!). Svoris: 10 lb.',
    visualDescription:
      'Sunki dvirankė ąžuolinė kuoka, suveržta kalto plieno lankeliais ir stambiomis kniedėmis.',
    shopkeeperComment:
      '„Kai sukyla Žemaitijos valstiečiai, tokia geležimi kaustyta kuga ne vieną raitelį iš balno išverčia.“',
    whenToUse:
      'Pigiausias 1d8 paprastasis ginklas tiems, kas neturi Martial Weapons įgūdžio.',
  },
  {
    id: 'handaxe',
    category: 'simple_melee',
    name: 'Baltiškas diržo kirvelis',
    dndTerm: 'Handaxe',
    price: '5 auksinai (5 GP)',
    statsSummary: '1d6 slashing (Light, thrown 20/60)',
    description:
      'Lengvas siauraašmenis arba barzdotas kirvelis, tinkamas ir malkoms, ir mėtymui kovoje.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d6 kertamoji (slashing). Savybės: Light (tinka dviem rankomis), Thrown (20/60 ft, naudoja Strength!). Svoris: 2 lb.',
    visualDescription:
      'Kompaktiškas baltiškas kirvelis uosiniu kotu, patogus užkišti už odinio diržo.',
    shopkeeperComment:
      '„Barbarui ar pėstininkui prie diržo du kirveliai — praverčia ir laužui malkų pasiskaldyti, ir bėgančiam priešui pavymui sviesti.“',
    whenToUse:
      'Jėgos (Strength) kovotojams kaip tolimojo metimo ginklas arba kovai dviem rankomis.',
    sceneHotspot: {
      x: 69.5,
      y: 73,
      width: 3.4,
      height: 10,
      label: 'Kirvelis',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'javelin',
    category: 'simple_melee',
    name: 'Sulica (Svaidomoji akstis)',
    dndTerm: 'Javelin',
    price: '5 grašiai (5 SP)',
    statsSummary: '1d6 piercing (Thrown 30/120)',
    description:
      'Pagrindinis lietuvių ir prūsų raitelių bei pėstininkų ginklas – trumpa svaidomoji ietis dantytu geležiniu antgaliu.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d6 duriamoji (piercing). Savybės: Thrown (30/120 ft — ilgiausias metimo nuotolis tarp visų melee ginklų, naudoja Strength!). Svoris: 2 lb.',
    visualDescription:
      'Plonos, lengvos uosinės akstys su siaurais dantytais antgaliais, sukištos į statinę dešinėje.',
    shopkeeperComment:
      '„Tik penki grašiai už sulicą! Lietuvių raiteliai po keturias ant balno nešiojasi — paleidi iš trisdešimties pėdų ir kryžiuočių rikiuotė subyra.“',
    whenToUse:
      'Geriausias tolimojo metimo ginklas Strength pagrindo kariams, paladinams ir barbarams.',
    sceneHotspot: {
      x: 68.5,
      y: 48,
      width: 3.5,
      height: 25,
      label: 'Sulicos',
      labelAlign: 'top',
    },
  },
  {
    id: 'light-hammer',
    category: 'simple_melee',
    name: 'Kalvio plaktukas / Čekanėlis',
    dndTerm: 'Light hammer',
    price: '2 auksinai (2 GP)',
    statsSummary: '1d4 bludgeoning (Light, thrown 20/60)',
    description:
      'Lengvas kovos plaktukas.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d4 traiškomoji (bludgeoning). Savybės: Light, Thrown (20/60 ft). Svoris: 2 lb.',
    visualDescription:
      'Trumpakotis plieninis plaktukas, tvirtai įkaltas į uosinę rankeną.',
    shopkeeperComment:
      '„Ir palapinės kuolą įkalsi, ir skeletui kaulus sutrupinsi — tikras amatininko draugas.“',
    whenToUse:
      'Kaip lengvas atsarginis traiškomosios žalos ir metimo ginklas.',
  },
  {
    id: 'mace',
    category: 'simple_melee',
    name: 'Plunksninė buožė (Šestoperas)',
    dndTerm: 'Mace',
    price: '5 auksinai (5 GP)',
    statsSummary: '1d6 bludgeoning',
    description:
      'Geležinė ar žalvarinė buožė su briaunomis („plunksnomis“), skirta šarvams lankstyti (ir kunigaikščio valdžios ženklas).',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d6 traiškomoji (bludgeoning), vienarankis. Svoris: 4 lb.',
    visualDescription:
      'Tvirta geležinė buožė su šešiomis aštriomis briaunomis (šestoperas), puošta žalvario žiedais.',
    shopkeeperComment:
      '„Šestoperas — ne tik ginklas, bet ir vado ženklas. Plunksnos įsirėžia į plokštinį šarvą ir nenuslysta kaip paprastas vėzdas.“',
    whenToUse:
      'Dvasininkams (Cleric) ir kitiems Simple Weapons kovotojams su skydu.',
    sceneHotspot: {
      x: 85.5,
      y: 50.5,
      width: 2.5,
      height: 22,
      label: 'Šestoperas',
      labelAlign: 'center',
    },
  },
  {
    id: 'quarterstaff',
    category: 'simple_melee',
    name: 'Kaustyta kelioninė lazda',
    dndTerm: 'Quarterstaff',
    price: '2 grašiai (2 SP)',
    statsSummary: '1d6 bludgeoning (Versatile 1d8)',
    description:
      'Uosinė lazda, abiejuose galuose apkaustyta geležimi.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d6 traiškomoji (bludgeoning) viena ranka arba 1d8 abiem (Versatile). Veikia su Polearm Master feat, Monk weapons ir druidų Shillelagh! Svoris: 4 lb.',
    visualDescription:
      'Tiesi, ranka nugludinta uosinė lazda su geležiniais antgaliais abiejuose galuose.',
    shopkeeperComment:
      '„Du grašiai už uosinę lazdą — kelyje pasiremsi, o jei plėšikai užpuls, dviem rankom ir kietą galvą praskelsi.“',
    whenToUse:
      'Vienuoliams (Monk), druidams (su Shillelagh), burtininkams ir kariams su Polearm Master + skydas deriniu.',
    sceneHotspot: {
      x: 63.2,
      y: 66.5,
      width: 5.2,
      height: 20,
      label: 'Kelioninė lazda',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'sickle',
    category: 'simple_melee',
    name: 'Pjautuvas',
    dndTerm: 'Sickle',
    price: '1 auksinas (1 GP)',
    statsSummary: '1d4 slashing (Light)',
    description:
      'Lenktas dantytas geležinis pjautuvas javams arba vaistažolėms pjauti.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d4 kertamoji (slashing). Savybės: Light (tinka dviem rankomis). Svoris: 2 lb.',
    visualDescription:
      'Pusmėnulio formos smulkiai dantytas plieninis pjautuvas su beržine rankena.',
    shopkeeperComment:
      '„Žiniuonis Gedvydas kasmet po kelis nusiperka žolėms per Rasas pjauti, bet ir kovoje iš arti ašmenys kanda skaudžiai.“',
    whenToUse:
      'Druidams, žolininkams ir veikėjams, norintiems nekrintančio į akis įrankio-ginklo.',
  },
  {
    id: 'spear',
    category: 'simple_melee',
    name: 'Ietis / Ragotinė',
    dndTerm: 'Spear',
    price: '1 auksinas (1 GP)',
    statsSummary: '1d6 piercing (Thrown 20/60, versatile 1d8)',
    description:
      'Pėstininko ietis arba sunkioji medžioklės ietis su skersiniu (ragotinė), kad pasmeigtas šernas ar raitelis nepraslystų iki koto.',
    mechanicalRule:
      'Paprastasis artimos kovos ginklas (Simple Melee). Žala: 1d6 duriamoji (piercing) viena ranka arba 1d8 abiem (Versatile). Galima mesti 20/60 ft (Thrown). Dera su Polearm Master feat (net su skydu!). Svoris: 3 lb.',
    visualDescription:
      'Medinėje statinėje dešinėje nuo prekystalio sustatytos ilgos uosinės ietys ir ragotinės su lapo formos plieniniais antgaliais.',
    shopkeeperComment:
      '„Už vieną auksiną — seniausias ir patikimiausias baltų ginklas. Su ragotine ir į lokio guolį, ir į mūšį gali eiti.“',
    whenToUse:
      'Universalus, pigus ir galingas ginklas pėstininkams, medžiotojams, vienuoliams ir Polearm Master kovotojams su skydu.',
    sceneHotspot: {
      x: 72,
      y: 35,
      width: 3.8,
      height: 46,
      label: 'Ietys',
      labelAlign: 'center',
    },
  },
];

export const SMITHY_ITEMS: SmithyItem[] = [
  ...SMITHY_ARMOR_AND_SIMPLE_ITEMS,
  ...SMITHY_ARMOR_PARTS_ITEMS,
  ...SMITHY_MARTIAL_AND_RANGED_ITEMS,
];
