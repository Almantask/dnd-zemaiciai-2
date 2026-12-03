import { ArmorPartSlot, SmithyItem } from '../types';

export interface ArmorPartSlotMeta {
  id: ArmorPartSlot;
  label: string;
  pluralLabel: string;
  shortLabel: string;
  subGroupTitle: string;
  hint: string;
}

export const ARMOR_PART_SLOTS: ArmorPartSlotMeta[] = [
  {
    id: 'helmet',
    label: 'Šalmas',
    pluralLabel: 'Šalmai',
    shortLabel: 'Šalmai',
    subGroupTitle: 'Šalmai (Helmets)',
    hint: 'Galvos ir kaklo apsauga nuo nuolaužų, apsvaiginimo ir kritinių smūgių',
  },
  {
    id: 'chest',
    label: 'Krūtinės šarvas',
    pluralLabel: 'Krūtinės šarvai',
    shortLabel: 'Krūtinė',
    subGroupTitle: 'Krūtinės šarvai (Chest Armor)',
    hint: 'Pagrindinė liemens apsauga (AC bazė) be perteklinių kojų ar rankų dalių',
  },
  {
    id: 'gloves',
    label: 'Pirštinės',
    pluralLabel: 'Šarvuotos pirštinės',
    shortLabel: 'Pirštinės',
    subGroupTitle: 'Šarvuotos pirštinės (Gauntlets & Gloves)',
    hint: 'Plaštakų apsauga, tvirtesnis suėmimas ir stipresnis smūgis kumščiu',
  },
  {
    id: 'pants',
    label: 'Kelnės',
    pluralLabel: 'Šarvuotos kelnės',
    shortLabel: 'Kelnės',
    subGroupTitle: 'Šarvuotos kelnės ir antblauzdžiai (Leg Armor)',
    hint: 'Šlaunų, kelių ir blauzdų apsauga raiteliams, žygiams bei spąstams',
  },
];

function formatLithuanianGold(gp: number): string {
  const mod10 = gp % 10;
  const mod100 = gp % 100;
  const formatted = gp.toLocaleString('lt-LT').replace(/\u00a0/g, ' ');
  if (mod10 === 1 && mod100 !== 11) return `${formatted} auksinas`;
  if (mod10 >= 2 && mod10 <= 9 && (mod100 < 12 || mod100 > 19)) {
    return `${formatted} auksinai`;
  }
  return `${formatted} auksinų`;
}

function formatLithuanianSilver(sp: number): string {
  const mod10 = sp % 10;
  const mod100 = sp % 100;
  if (mod10 === 1 && mod100 !== 11) return `${sp} grašis`;
  if (mod10 >= 2 && mod10 <= 9 && (mod100 < 12 || mod100 > 19)) {
    return `${sp} grašiai`;
  }
  return `${sp} grašių`;
}

export function formatSmithyCopperPrice(totalCp: number): string {
  if (totalCp <= 0) return '0 denarų (0 CP)';
  const gp = Math.floor(totalCp / 100);
  const sp = Math.floor((totalCp % 100) / 10);
  const cp = totalCp % 10;

  const ltParts: string[] = [];
  const dndParts: string[] = [];

  if (gp > 0) {
    ltParts.push(formatLithuanianGold(gp));
    dndParts.push(`${gp.toLocaleString('lt-LT').replace(/\u00a0/g, ' ')} GP`);
  }
  if (sp > 0) {
    ltParts.push(formatLithuanianSilver(sp));
    dndParts.push(`${sp} SP`);
  }
  if (cp > 0) {
    ltParts.push(`${cp} den.`);
    dndParts.push(`${cp} CP`);
  }

  return `${ltParts.join(' ')} (${dndParts.join(' ')})`;
}

export const SMITHY_ARMOR_PARTS_ITEMS: SmithyItem[] = [
  // =========================================================================
  // ŠALMAI (Helmets — 5 prek.)
  // =========================================================================
  {
    id: 'part-helmet-padded-coif',
    category: 'armor_parts',
    subGroup: 'Šalmai (Helmets)',
    armorSlot: 'helmet',
    priceCp: 100,
    weightLb: 1,
    name: 'Dygsniuotas pošalmis / Odinė kepurė',
    dndTerm: 'Padded Coif / Leather Cap',
    price: '1 auksinas (1 GP)',
    statsSummary: 'Šalmas (Light) · Be Stealth/Perception baudos · 1 lb.',
    description:
      'Minkštas, keliais lino sluoksniais ir vilna kimštas pošalmis arba virintos odos kario kepurė, surišama po smakru.',
    mechanicalRule:
      'Atskira lengvųjų šarvų galvos dalis (1 lb.). Jokios Stealth ar Perception nuobaudos. Dėvima viena saugo nuo šalčio, nutrynimo ir smulkių krentančių akmenų (DM gali sumažinti smulkią nuolaužų žalą 1–2 taškais), o po metaliniu šalmu tarnauja kaip būtinas amortizacinis pamušalas.',
    visualDescription:
      'Paprasta, tvirtai dygsniuota drobinė ir odinė kario kepurė, laikoma po šalmų lentyna.',
    shopkeeperComment:
      '„Plikas geležinis šalmas ant galvos — blogiau už vėzdo smūgį. Pirmiausia dėk pošalmį, o jei piniginė plona — ir vienas pošalmis kaktą nuo gumbų išgelbės.“',
    whenToUse:
      'Pradinio lygio žvalgams, vagims ir keliautojams arba kaip patogus pamušalas po sunkesniu plieniniu šalmu.',
  },
  {
    id: 'part-helmet-kettle',
    category: 'armor_parts',
    subGroup: 'Šalmai (Helmets)',
    armorSlot: 'helmet',
    priceCp: 1000,
    weightLb: 3,
    name: 'Geležinis šlapas (Kapelinas)',
    dndTerm: 'Kettle Hat / Open Helm',
    price: '10 auksinų (10 GP)',
    statsSummary: 'Šalmas (Medium) · Puikus matomumas · 1× sušvelnina Crit (DM)',
    description:
      'XV a. LDK pėstininkų, pilies sargybinių ir lankininkų itin mėgtas atviras geležinis šalmas su plačiu nusvirusiu bryliu, nukreipiančiu kirtį iš viršaus ir strėles.',
    mechanicalRule:
      'Atskira vidutinių šarvų galvos dalis (3 lb.). Jokios Perception ar Stealth nuobaudos — visiškai netrukdo taikytis lanku ar arbaletu! Pasirinktinė atskirų šarvų dalių taisyklė (DM): patyrus kritinį smūgį (Critical Hit), reakcija (Reaction) galite leisti šlapui sugerti papildomą kritinę žalą (smūgis tampa paprastu), tačiau šalmas įlinksta ir šios savybės nebeteikia, kol kalvis jo neištiesina (2 GP).',
    visualDescription:
      'Viršutinėje šarvų lentynoje (penktas iš kairės) stovintis atviras plieninis šalmas plačiu bryliu.',
    shopkeeperComment:
      '„Lankininkui ar pėstininkui šlapas — aukso vertės! Nuo sienų pilama derva ar krentančios strėlės slysta nuo brylio, o akys ir ausys lieka visiškai laisvos.“',
    whenToUse:
      'Lankininkams, arbaletininkams, žvalgams ir sargybiniams, kuriems reikia patikimos galvos apsaugos neprarandant matomumo.',
    sceneHotspot: {
      x: 26.8,
      y: 14,
      width: 4.3,
      height: 9,
      label: 'Šlapas',
      labelAlign: 'top',
    },
  },
  {
    id: 'part-helmet-nasal',
    category: 'armor_parts',
    subGroup: 'Šalmai (Helmets)',
    armorSlot: 'helmet',
    priceCp: 1500,
    weightLb: 4,
    name: 'Smailus baltiškas šalmas su antveidžiu',
    dndTerm: 'Pointed Nasal Helm / Spangenhelm',
    price: '15 auksinų (15 GP)',
    statsSummary: 'Šalmas (Medium) · +1 prieš Stunned / 1× sušvelnina Crit (DM)',
    description:
      'Tradicinis baltų ir LDK karių aukštas smailus plieninis šalmas su plienine nosies apsauga (antveidžiu) bei šoninėmis skruostų plokštelėmis.',
    mechanicalRule:
      'Atskira vidutinių šarvų galvos dalis (4 lb.). Jokios Stealth nuobaudos. Pasirinktinė atskirų šarvų dalių taisyklė (DM): suteikia +1 bonusą gelbėjimosi metimams prieš apsvaiginimą (Stunned) nuo fizinių smūgių į galvą arba leidžia kartą reakcija sušvelninti priešo kritinį smūgį iki paprasto (įlinkusį šalmą kalvis ištiesina už 3 GP).',
    visualDescription:
      'Viršutinės kairiosios lentynos kairėje išrikiuoti trys smailūs plieniniai šalmai su skruostų ir nosies apsaugomis.',
    shopkeeperComment:
      '„Smailus viršus kirtį nukreipia į šalį, o plieninis antveidis išsaugo nosį net per aršiausias rietenas. Klasikinis žemaičio kario šalmas!“',
    whenToUse:
      'Artimos kovos kariams, pėstininkams ir raiteliams, perkantiems šarvus dalimis 1–4 lygyje.',
    sceneHotspot: {
      x: 8.5,
      y: 6.5,
      width: 13.5,
      height: 14.5,
      label: 'Smailūs šalmai',
      labelAlign: 'center',
    },
  },
  {
    id: 'part-helmet-aventail',
    category: 'armor_parts',
    subGroup: 'Šalmai (Helmets)',
    armorSlot: 'helmet',
    priceCp: 3500,
    weightLb: 5,
    name: 'Šolomas su grandinine barmica',
    dndTerm: 'Helm with Mail Aventail',
    price: '35 auksinai (35 GP)',
    statsSummary: 'Šalmas (Medium/Heavy) · Kaklo apsauga · 1× sušvelnina Crit (DM)',
    description:
      'Kūginis baltų ir rusėnų tipo plieninis šalmas (šolomas) su aplink kraštą prikniedyta tankia geležinių žiedų užuolaida (barmica), dengiančia kaklą, gerklę ir pečius.',
    mechanicalRule:
      'Atskira vidutinių/sunkiųjų šarvų galvos dalis (5 lb.). Įeina į Pilno grandininio (Chain Mail) ir Bajoro pusinių (Half Plate) šarvų sudėtį. Pasirinktinė atskirų dalių taisyklė (DM): saugo kaklą ir gerklę nuo taikytų pjūvių bei vampyrų ar vilkų įkandimų; kartą iki pataisymo (5 GP) reakcija paverčia kritinį smūgį į paprastą.',
    visualDescription:
      'Ketvirtas iš kairės viršutinėje lentynoje stovintis šalmas su tankiu grandininiu kaklo tinkleliu (barmica).',
    shopkeeperComment:
      '„Kiekvienas karys žino: tarp šalmo ir antkrūtinio — pati pavojingiausia vieta. Grandininė barmica tą tarpą uždaro sandariai!“',
    whenToUse:
      'Kariams, raiteliams ir dvasininkams, kuriems reikia rimtos galvos ir kaklo apsaugos be uždaro antveidžio suvaržymų.',
    sceneHotspot: {
      x: 22,
      y: 11,
      width: 4.8,
      height: 12.5,
      label: 'Šolomas su barmica',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'part-helmet-bascinet',
    category: 'armor_parts',
    subGroup: 'Šalmai (Helmets)',
    armorSlot: 'helmet',
    priceCp: 15000,
    weightLb: 7,
    name: 'Riterio uždaras bacinetas su antveidžiu',
    dndTerm: 'Visored Bascinet / Great Helm',
    price: '150 auksinų (150 GP)',
    statsSummary: 'Šalmas (Heavy) · Uždaras antveidis · Adv. prieš Stunned (DM)',
    description:
      'Grūdinto plieno XV a. bajoro ir riterio šalmas su pakeliamu smailiu antveidžiu, kvėpavimo angomis ir puošniu žalvario apvadu.',
    mechanicalRule:
      'Atskira sunkiųjų šarvų galvos dalis (7 lb.). Užvertus antveidį kovoje patiriate Disadvantage regos Perception metimams, tačiau veidas pilnai apsaugotas (pakelti/nuleisti antveidį — nemokama objektų sąveika). Būtina Pilnų riterio plokštinių šarvų dalis. Pasirinktinė DM taisyklė: Advantage gelbėjimosi metimams prieš apsvaiginimą (Stunned) nuo smūgių į galvą ir kartą iki taisymo (15 GP) visiškai panaikina kritinio smūgio papildomą žalą.',
    visualDescription:
      'Dešiniausias puošnus šalmas viršutinėje lentynoje bei uždaras riterio šalmas ant pilnų plokštinių šarvų stovo.',
    shopkeeperComment:
      '„Brangus plienas — šimtas penkiasdešimt auksinių, bet net kryžiuočio ieties smaigalys nuo tokio antveidžio nuslysta lyg lietaus lašas.“',
    whenToUse:
      'Sunkiesiems kariams, paladinams ir bajorams, renkantiems pilną plokštinį komplektą arba ruošiantiems šalmą magiškam užkerėjimui.',
    sceneHotspot: {
      x: 31.2,
      y: 12,
      width: 4.6,
      height: 12.5,
      label: 'Bacinetas',
      labelAlign: 'bottom',
    },
  },

  // =========================================================================
  // KRŪTINĖS ŠARVAI (Chest Armor — 6 prek.)
  // =========================================================================
  {
    id: 'part-chest-gambeson',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 300,
    weightLb: 5,
    name: 'Dygsniuota pošarvio liemenė (Gambesonas)',
    dndTerm: 'Padded Jerkin (Chest Only)',
    price: '3 auksinai (3 GP)',
    statsSummary: 'AC 11 + Dex (Light) · Be Stealth baudos · 5 lb.',
    description:
      'Trumpa, berankovė keliolikos sluoksnių lininės drobės ir vilnos liemenė, sauganti krūtinę bei nugarą, bet paliekanti rankas ir kojas laisvas.',
    mechanicalRule:
      'Atskiras lengvasis krūtinės šarvas (Light Armor, 5 lb.). Dėvima viena suteikia AC 11 + Dex modifikatorius ir, skirtingai nei pilna storai kimšta siūtinė, NETURI Stealth nuobaudos! Užsidėjimas: 30 sek. Galima derinti su kelnėmis, pirštinėmis ir šalmu.',
    visualDescription:
      'Ant vidurinės lentynos sulankstyti stori dygsniuotos drobės pošarviai.',
    shopkeeperComment:
      '„Trys auksinai — ir širdis bei šonkauliai jau apsaugoti, o rankos laisvos ir neišduoda nė garso!“',
    whenToUse:
      'Pačioje pradžioje su minimaliu biudžetu arba kaip tylus apatinis sluoksnis po metaliniu antkrūtiniu.',
    sceneHotspot: {
      x: 28.2,
      y: 47.5,
      width: 7.2,
      height: 7.2,
      label: 'Pošarvio liemenė',
      labelAlign: 'top',
    },
  },
  {
    id: 'part-chest-leather',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 700,
    weightLb: 6,
    name: 'Virintos odos antkrūtinis (Liemenė)',
    dndTerm: 'Boiled Leather Cuirass (Chest Only)',
    price: '7 auksinai (7 GP)',
    statsSummary: 'AC 11 + Dex (Light) · Tyli · 6 lb.',
    description:
      'Karštame vaške sukietinta storos jaučio odos krūtinės ir nugaros liemenė su priekiniais raišteliais ir sutvirtintais šonais — be kojų ir rankų apsaugų.',
    mechanicalRule:
      'Atskiras lengvasis krūtinės šarvas (Light Armor, 6 lb.). Suteikia AC 11 + Dex modifikatorius, jokios Stealth nuobaudos. Užsidėjimas: 30 sek. Pigiau ir lengviau nei pilnas odinių šarvų komplektas, o vėliau galima pridėti odines kelnes bei pirštines.',
    visualDescription:
      'Ant antrosios lentynos (antra iš kairės) stovinti tamsiai ruda virintos odos krūtinės liemenė su sagtimis.',
    shopkeeperComment:
      '„Jei nenori viso komplekto — imk vieną virintos odos antkrūtinį už septynis auksinius. Lengvas, tylus ir lietaus nebijo.“',
    whenToUse:
      'Žvalgams, vagims, bardams ir lankininkams, norintiems atskiro, lengvo ir tylaus krūtinės šarvo.',
    sceneHotspot: {
      x: 15.8,
      y: 23,
      width: 6.5,
      height: 16.5,
      label: 'Odos antkrūtinis',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'part-chest-brigandine',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 3000,
    weightLb: 9,
    name: 'Kniedyta bajoro brigantina (Liemenė)',
    dndTerm: 'Brigandine / Studded Vest (Chest Only)',
    price: '30 auksinų (30 GP)',
    statsSummary: 'AC 12 + Dex (Light) · Paslėptas plienas · 9 lb.',
    description:
      'Tvirtos odos arba tamsios gelumbės krūtinės liemenė, kurios viduje tankiai prikniedytos smulkios grūdinto plieno plokštelės.',
    mechanicalRule:
      'Atskiras lengvasis krūtinės šarvas (Light Armor, 9 lb.). Suteikia AC 12 + Dex modifikatorius be jokios Stealth nuobaudos! Galima nepastebimai dėvėti po plačia sermėga ar bajoro žiponu. Pridėjus kniedytas kelnes ir pirštines turėsite pilną brigantinos komplektą.',
    visualDescription:
      'Tamsi prigludusi liemenė, kurios išorėje matomos tvarkingai išrikiuotos žalvarinės kniedžių galvutės.',
    shopkeeperComment:
      '„Už trisdešimt auksinių gauni tikrą slaptą šarvą ant krūtinės — po sermėga net bajorų puotoje niekas neįtars, kad esi šarvuotas!“',
    whenToUse:
      'Aukšto Dexterity veikėjams (Rogue, Bard, Warlock, Ranger), norintiems stipriausio lengvojo krūtinės šarvo, kurį lengva paslėpti.',
  },
  {
    id: 'part-chest-chain-vest',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 3500,
    weightLb: 14,
    name: 'Grandininė liemenė (Trumpa kolčuga)',
    dndTerm: 'Chainmail Vest / Haubergeon (Chest Only)',
    price: '35 auksinai (35 GP)',
    statsSummary: 'AC 13 + Dex (max 2) · Medium · Be Stealth baudos · 14 lb.',
    description:
      'Berankovė, iki juosmens siekianti kniedytų geležies žiedų liemenė, sauganti krūtinę ir nugarą be ilgų grandininių skvernų.',
    mechanicalRule:
      'Atskiras vidutinis krūtinės šarvas (Medium Armor, 14 lb.). Suteikia AC 13 + Dex modifikatorius (maks. +2) ir JOKIOS Stealth nuobaudos! Pridėjus grandinines kelnes, grandinines pirštines ir šolomą su barmica galima surinkti pilną grandininį komplektą (AC 16, Heavy).',
    visualDescription:
      'Ant apatinės dešinės lentynos sulankstyti blizgantys kniedytų geležies žiedų marškiniai ir liemenės.',
    shopkeeperComment:
      '„Daug lengvesnė už pilną kolčugą, o žiedai tie patys, rankomis kniedyti! Užsimeti apsiaustą ir net mieste nekrenti į akis.“',
    whenToUse:
      'Vidutinių šarvų veikėjams su ribotu biudžetu, norintiems tylios metalinės krūtinės apsaugos, arba pamažu renkantiems pilną kolčugą.',
    sceneHotspot: {
      x: 29.5,
      y: 55,
      width: 6.2,
      height: 14.5,
      label: 'Grandininė liemenė',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'part-chest-scale',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 3500,
    weightLb: 25,
    name: 'Žvyninis antkrūtinis (Liemenė)',
    dndTerm: 'Scale Cuirass (Chest Only)',
    price: '35 auksinai (35 GP)',
    statsSummary: 'AC 14 + Dex (max 2) · Medium · Disadv. Stealth · 25 lb.',
    description:
      'Ant storos odos pagrindo viena ant kitos užleidžiant prisiūtos plieninės žvynų plokštelės, dengiančios krūtinę ir nugarą.',
    mechanicalRule:
      'Atskiras vidutinis krūtinės šarvas (Medium Armor, 25 lb.). Suteikia AC 14 + Dex modifikatorius (maks. +2). Dėl tarpusavyje besiliečiančių metalinių žvynų suteikia Disadvantage Stealth patikrinimams. Svariai pigesnis būdas pasiekti AC 14+Dex nei pilna kirasa!',
    visualDescription:
      'Ant antrosios lentynos (trečias iš kairės) stovintis žvilgantis žvyninis plieno antkrūtinis.',
    shopkeeperComment:
      '„Trisdešimt penki auksinai už keturiolikos klasės krūtinės šarvą! Tiesa, tyliai su žvynais neprasmuksi, bet atvirame mūšyje atlaiko viską.“',
    whenToUse:
      'Pigesnė atskira krūtinės apsauga 1–4 lygio kariams, barbarams ir dvasininkams, kuriems Stealth nėra svarbus.',
    sceneHotspot: {
      x: 22.4,
      y: 24.5,
      width: 6,
      height: 15.5,
      label: 'Žvyninis antkrūtinis',
      labelAlign: 'top',
    },
  },
  {
    id: 'part-chest-steel-cuirass',
    category: 'armor_parts',
    subGroup: 'Krūtinės šarvai (Chest Armor)',
    armorSlot: 'chest',
    priceCp: 35000,
    weightLb: 18,
    name: 'Plieninė kaltinė kirasa (Atskiras antkrūtinis)',
    dndTerm: 'Steel Breastplate / Cuirass (Chest Only)',
    price: '350 auksinų (350 GP)',
    statsSummary: 'AC 14 + Dex (max 2) · Medium · Be Stealth baudos · 18 lb.',
    description:
      'Iš vientiso grūdinto plieno lakšto išgaubta krūtinės ir nugaros plokštė su juosmens diržais ir trumpa apatine juosta — pritaikyta dėvėti tiek vieną, tiek derinant su atskirais antšlauniais, pirštinėmis ir šalmu.',
    mechanicalRule:
      'Atskiras vidutinis krūtinės šarvas (Medium Armor, 18 lb.). Dėvima atskirai suteikia AC 14 + Dex modifikatorius (maks. +2) ir JOKIOS Stealth nuobaudos! Sujungus su plieninėmis kelnėmis, riterio pirštinėmis ir uždaru bacinetu sudaro pilną Bajoro pusinių (AC 15+Dex) arba riterio plokštinių šarvų (AC 18, pritaikius kalvėje) pagrindą.',
    visualDescription:
      'Kairiausiai ant antrosios lentynos blizganti vientiso kaltinio plieno kirasa su išgaubta krūtinės briauna.',
    shopkeeperComment:
      '„Štai kur tikras kalvio pasididžiavimas! Dėvėk vieną kirasą kaip lengvas bajoras, o kai sukaupęs aukso sugrįši — priderinsiu ir plienines kelnes, ir pirštines, ir bacinetą.“',
    whenToUse:
      'Geriausias atskiras krūtinės šarvas tiek tyliems vidutinių šarvų kovotojams, tiek pamažu renkantiems pilnus riterio šarvus.',
    sceneHotspot: {
      x: 7.5,
      y: 21.5,
      width: 8.2,
      height: 18,
      label: 'Kirasa (krūtinė)',
      labelAlign: 'top',
    },
  },

  // =========================================================================
  // ŠARVUOTOS PIRŠTINĖS (Gauntlets & Gloves — 4 prek.)
  // =========================================================================
  {
    id: 'part-gloves-leather',
    category: 'armor_parts',
    subGroup: 'Šarvuotos pirštinės (Gauntlets & Gloves)',
    armorSlot: 'gloves',
    priceCp: 200,
    weightLb: 1,
    name: 'Sutvirtintos odinės kovos pirštinės',
    dndTerm: 'Reinforced Leather Gloves',
    price: '2 auksinai (2 GP)',
    statsSummary: 'Pirštinės (Light) · Tvirtas suėmimas · Be Stealth baudos · 1 lb.',
    description:
      'Iš storos vaškuotos jaučio odos pasiūtos pirštinės su papildomu odos sluoksniu ant delno, krumplių ir riešo — skirtos ginklui, lanko timpos traukimui ar žirgo vadelėms.',
    mechanicalRule:
      'Atskira lengvųjų šarvų rankų dalis (1 lb.). Visiškai netrukdo Sleight of Hand, lanko šaudymui ar burtų gestams (Somatic). Saugo rankas nuo virvių nudegimų, erškėčių, įkaitusių daiktų ir smulkių įpjovimų (DM sutikimu: +1 arba Advantage laikantis slidžių ginklų/virvių).',
    visualDescription:
      'Storos rudos vaškuotos odos kovos pirštinės su pailgintais riešų atvartais.',
    shopkeeperComment:
      '„Du auksinai, o delnai liks sveiki ir šaudant iš lanko, ir lipant virve ant pilies sienos, ir laikant šlapią kalavijo rankeną.“',
    whenToUse:
      'Kiekvienam lankininkui, vagiui, žvalgui ar raiteliui kaip pigi ir praktiška plaštakų apsauga.',
  },
  {
    id: 'part-gloves-chain',
    category: 'armor_parts',
    subGroup: 'Šarvuotos pirštinės (Gauntlets & Gloves)',
    armorSlot: 'gloves',
    priceCp: 1000,
    weightLb: 2,
    name: 'Grandininės kario pirštinės',
    dndTerm: 'Chainmail Gauntlets',
    price: '10 auksinų (10 GP)',
    statsSummary: 'Pirštinės (Medium) · Kumštis 1d4 bludgeoning (DM) · 2 lb.',
    description:
      'Minkštos elnio odos pirštinės, kurių viršutinė plaštakos pusė, pirštai ir riešai padengti smulkiu kniedytų geležies žiedų tinkleliu.',
    mechanicalRule:
      'Atskira vidutinių šarvų rankų dalis (2 lb.). Lankstūs grandininiai žiedai leidžia patogiai laikyti ginklą ir skydą. Pasirinktinė atskirų šarvų dalių taisyklė (DM): neginkluotas smūgis kumščiu (Unarmed Strike) daro 1d4 + STR traiškomosios žalos vietoj 1 + STR; apsaugo plaštakas nuo ašmenų slydimo griebiant ginklą ar braunantis per spyglius.',
    visualDescription:
      'Ant prekystalio viduryje priešais kalvį padėtos tamsios grandininio pynimo šarvuotos pirštinės.',
    shopkeeperComment:
      '„Kovoje pirštai nukenčia pirmieji! Šitos grandininės pirštinės lanksčios kaip oda, o priešo kalavijo ašmenis sustabdo.“',
    whenToUse:
      'Kariams, žvalgams ir dvasininkams, norintiems lanksčios metalinės plaštakų apsaugos už prieinamą kainą.',
    sceneHotspot: {
      x: 42.5,
      y: 62.5,
      width: 6.2,
      height: 9,
      label: 'Grandininės pirštinės',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'part-gloves-splint',
    category: 'armor_parts',
    subGroup: 'Šarvuotos pirštinės (Gauntlets & Gloves)',
    armorSlot: 'gloves',
    priceCp: 2500,
    weightLb: 3,
    name: 'Juostinės / Plokštelinės pirštinės',
    dndTerm: 'Splint / Segmented Gauntlets',
    price: '25 auksinai (25 GP)',
    statsSummary: 'Pirštinės (Heavy) · Kumštis 1d4 · +2 prieš Disarm (DM) · 3 lb.',
    description:
      'Kietomis kniedytomis plieno juostelėmis ir atskiromis pirštų plokštelėmis kaustytos kovos pirštinės su sustiprintais krumpliais.',
    mechanicalRule:
      'Atskira sunkiųjų šarvų rankų dalis (3 lb.). Pasirinktinė atskirų šarvų dalių taisyklė (DM): neginkluotas smūgis kumščiu (Unarmed Strike) daro 1d4 + STR traiškomosios žalos; suteikia +2 bonusą metimams prieš nuginklavimą (Disarm) ir patikimai saugo riešus dvirankių ginklų dvikovose.',
    visualDescription:
      'Ant prekystalio dešinėje (šalia durklo) gulinti lanksti plokštelėmis ir juostomis kaustyta šarvuota pirštinė.',
    shopkeeperComment:
      '„Jei mojuoji dvirankiu kalaviju ar alebarda be skydo — be plokštelinių pirštinių į mūšį nė neik. Pirmas kirtis per krumplius baigtų kovą.“',
    whenToUse:
      'Dvirankių ginklų kariams, barbarams ir paladinams 3–6 lygyje.',
    sceneHotspot: {
      x: 48.5,
      y: 62.5,
      width: 5.5,
      height: 9.5,
      label: 'Plokštelinės pirštinės',
      labelAlign: 'top',
    },
  },
  {
    id: 'part-gloves-plate',
    category: 'armor_parts',
    subGroup: 'Šarvuotos pirštinės (Gauntlets & Gloves)',
    armorSlot: 'gloves',
    priceCp: 7500,
    weightLb: 4,
    name: 'Plieninės riterio pirštinės (Smėlio laikrodžio tipo)',
    dndTerm: 'Plate Hourglass Gauntlets',
    price: '75 auksinai (75 GP)',
    statsSummary: 'Pirštinės (Heavy) · Kumštis 1d4 · Adv. prieš Disarm (DM) · 4 lb.',
    description:
      'Meistriško darbo XV a. riterio plokštinės pirštinės su vientisa riešo apsauga, sustiprinta krumplių briauna ir šarnyrinėmis pirštų plokštelėmis.',
    mechanicalRule:
      'Atskira sunkiųjų šarvų rankų dalis (4 lb.). Būtina Pilnų riterio plokštinių šarvų dalis. Pasirinktinė atskirų dalių taisyklė (DM): neginkluotas smūgis kumščiu daro 1d4 + STR traiškomosios žalos; suteikia Advantage patikrinimams prieš nuginklavimą (Disarm) ir saugo rankas nuo trumpalaikio karščio, aštrių nuolaužų ar priešo ašmenų.',
    visualDescription:
      'Ant prekystalio kairėje (priešais riterio šarvų stovą) gulinti blizganti grūdinto plieno smėlio laikrodžio tipo riterio pirštinė.',
    shopkeeperComment:
      '„Septyniasdešimt penki auksinai — nes kiekvienam pirštui tenka iškalinėti po keturias šarnyrines plokšteles. Bet su tokiomis net plikomis rankomis riterio kalaviją suimsi!“',
    whenToUse:
      'Sunkiesiems kariams ir paladinams, renkantiems pilną plokštinių šarvų komplektą arba norintiems geriausios plaštakų apsaugos.',
    sceneHotspot: {
      x: 36.2,
      y: 61,
      width: 6.5,
      height: 10,
      label: 'Plieninės pirštinės',
      labelAlign: 'top',
    },
  },

  // =========================================================================
  // ŠARVUOTOS KELNĖS IR ANTBLAUZDŽIAI (Leg Armor — 4 prek.)
  // =========================================================================
  {
    id: 'part-pants-padded',
    category: 'armor_parts',
    subGroup: 'Šarvuotos kelnės ir antblauzdžiai (Leg Armor)',
    armorSlot: 'pants',
    priceCp: 200,
    weightLb: 3,
    name: 'Dygsniuotos pakulinės kelnės (Pošarvio kelnės)',
    dndTerm: 'Quilted Padded Chausses',
    price: '2 auksinai (2 GP)',
    statsSummary: 'Kelnės (Light) · Šiluma ir pamušalas · Be Stealth baudos · 3 lb.',
    description:
      'Iš storos dygsniuotos lininės drobės, kimštos pakulomis ir vilna, pasiūtos kario kelnės — dėvimos vienos arba kaip minkštas pamušalas po grandininėmis bei plokštinėmis kojų apsaugomis.',
    mechanicalRule:
      'Atskira lengvųjų šarvų kojų dalis (3 lb.). Dėvimos atskirai NETURI Stealth nuobaudos. Saugo kojas nuo šalčio, šakų ir nutrynimo balne, o dėvint po sunkiomis metalinėmis kelnėmis sugeria bukų smūgių jėgą.',
    visualDescription:
      'Kairėje po lentyna ant medinės pakabos kabančios šviesios dygsniuotos pakulinės kelnės.',
    shopkeeperComment:
      '„Du auksinai — ir keliai neperšals, ir balnas nenutrins, o jei vėliau pirksi geležinius antšlaunius, šitos kelnės bus pats geriausias pamušalas.“',
    whenToUse:
      'Pradinio lygio žygiams žiemą, raiteliams arba kaip pamušalas prieš įsigyjant metalines šarvuotas kelnes.',
    sceneHotspot: {
      x: 8,
      y: 42,
      width: 7.5,
      height: 27,
      label: 'Pakulinės kelnės',
      labelAlign: 'center',
    },
  },
  {
    id: 'part-pants-studded',
    category: 'armor_parts',
    subGroup: 'Šarvuotos kelnės ir antblauzdžiai (Leg Armor)',
    armorSlot: 'pants',
    priceCp: 1500,
    weightLb: 5,
    name: 'Kniedytos odinės šarvuotos kelnės',
    dndTerm: 'Studded Leather Chausses & Greaves',
    price: '15 auksinų (15 GP)',
    statsSummary: 'Kelnės (Light/Medium) · Be Stealth baudos · Apsauga nuo spąstų (DM) · 5 lb.',
    description:
      'Storos virintos odos kelnės, kurių šlaunys ir blauzdos sutvirtintos prikniedytomis geležinėmis juostelėmis bei odiniais antkeliais.',
    mechanicalRule:
      'Atskira lengvųjų/vidutinių šarvų kojų dalis (5 lb.). Jokios Stealth nuobaudos! Pasirinktinė atskirų šarvų dalių taisyklė (DM): suteikia Advantage gelbėjimosi metimams prieš žemus spąstus, dygliuotus krūmus, geležinius spygliukus (caltrops) ir žemų žvėrių ar gyvačių įkandimus į kojas.',
    visualDescription:
      'Dešinėje po vidurine lentyna ant pakabos kabančios tamsios rudos kniedytos odos šarvuotos kelnės.',
    shopkeeperComment:
      '„Miško žvalgui — aukso vertės kelnės! Per brūzgynus, angis ar plėšikų spyglius praeisi nesusižeidęs ir tyliai kaip vilkas.“',
    whenToUse:
      'Žvalgams (Ranger), vagims (Rogue) ir keliautojams, norintiems tylios, bet patikimos kojų apsaugos.',
    sceneHotspot: {
      x: 23.8,
      y: 58,
      width: 5.8,
      height: 19,
      label: 'Odinės kelnės',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'part-pants-chain-knee',
    category: 'armor_parts',
    subGroup: 'Šarvuotos kelnės ir antblauzdžiai (Leg Armor)',
    armorSlot: 'pants',
    priceCp: 4500,
    weightLb: 14,
    name: 'Grandininės kelnės su plieniniais antkeliais',
    dndTerm: 'Mail Chausses with Steel Poleyns & Greaves',
    price: '45 auksinai (45 GP)',
    statsSummary: 'Kelnės (Medium/Heavy) · Kolčuga + plieno antkeliai · 14 lb.',
    description:
      'Kniedytų geležies žiedų šarvuotos kelnės (šosai), ties keliais ir blauzdomis sutvirtintos kieto kaltinio plieno antkeliais ir antblauzdžiais — mėgstamos XV a. LDK raitelių.',
    mechanicalRule:
      'Atskira vidutinių/sunkiųjų šarvų kojų dalis (14 lb.). Įeina į Pilno grandininio arba Bajoro pusinių šarvų komplektą. Pasirinktinė atskirų dalių taisyklė (DM): ypač naudingos jojant ant žirgo, kur pėstininkai kerta į raitelio kojas (DM gali suteikti +1 AC prieš Opportunity Attacks arba pėstininkų smūgius balne).',
    visualDescription:
      'Viduryje kairėje ant pakabos kabančios grandininės kelnės su žvilgančiais plieniniais kelių ir blauzdų skydeliais.',
    shopkeeperComment:
      '„Kai joji ant žemaituko, pėstininkas pirmiausia taikosi į kelius! Šitie šosai su plieniniais antkeliais išsaugojo ne vieno bajoro kojas.“',
    whenToUse:
      'Raiteliams, bajorams ir kariams, pamažu renkantiems pilną grandininį ar pusinių plokštinių šarvų komplektą.',
    sceneHotspot: {
      x: 16,
      y: 43,
      width: 7.5,
      height: 34,
      label: 'Grandininės kelnės',
      labelAlign: 'center',
    },
  },
  {
    id: 'part-pants-plate',
    category: 'armor_parts',
    subGroup: 'Šarvuotos kelnės ir antblauzdžiai (Leg Armor)',
    armorSlot: 'pants',
    priceCp: 30000,
    weightLb: 20,
    name: 'Plieniniai riterio antšlauniai ir antblauzdžiai',
    dndTerm: 'Plate Cuisses, Poleyns & Greaves',
    price: '300 auksinų (300 GP)',
    statsSummary: 'Kelnės (Heavy) · Pilna plieno kojų apsauga · Adv. prieš Trip (DM) · 20 lb.',
    description:
      'Pilnos šarnyrinės grūdinto plieno kojų apsaugos nuo klubų iki kulkšnių su šoniniais kelių sparneliais ir tvirtais diržais — aukščiausios klasės riterio kojų šarvai.',
    mechanicalRule:
      'Atskira sunkiųjų šarvų kojų dalis (20 lb.). Skleidžia metalinį skambesį (Disadvantage Stealth). Būtina Pilnų riterio plokštinių šarvų dalis. Pasirinktinė atskirų dalių taisyklė (DM): suteikia Advantage gelbėjimosi metimams prieš parvertimą ant žemės (Trip / Shove į kojas) ir visiškai apsaugo blauzdas nuo spąstų bei žemų smūgių.',
    visualDescription:
      'Sunkios, anatomiškai išlenktos plieninės kojų plokštės ant pilnų riterio šarvų stovo ir šalia prekystalio.',
    shopkeeperComment:
      '„Trys šimtai auksinių, bet kai tokie plieniniai antšlauniai užsegti — nei ietis, nei vilko nasrai, nei kryžiuočio kalavijas tavo kojų nepasieks.“',
    whenToUse:
      'Sunkiesiems kariams ir paladinams, perkantiems pilnus riterio šarvus dalimis (kartu su plienine kirasa, pirštinėmis ir bacinetu).',
    sceneHotspot: {
      x: 11,
      y: 71.5,
      width: 7.5,
      height: 14,
      label: 'Plieniniai antblauzdžiai',
      labelAlign: 'top',
    },
  },
];
