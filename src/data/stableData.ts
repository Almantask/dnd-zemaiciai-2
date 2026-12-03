import { RidingRuleTopic, SaddlerItem, StableHorse } from '../types';

export const STABLE_SADDLER = {
  name: 'Balninkas Rimgaudas',
  shortName: 'Balninkas',
  role: 'Arklidžių šeimininkas ir balnų meistras',
  culturalContext:
    'Baltų kraštuose žirgas (ypač ištvermingasis vietinis žemaitukas arba sunkusis bajoro karo žirgas) yra didžiausias turtas, todėl balninkai (saddlers) yra vieni gerbiamiausių amatininkų.',
  greeting:
    'Sveiki užsukę į arklides! Užuodžiate šviežią šieną ir degutuotą odą? Čia ne šiaip tvartas — čia paruošiame žirgus tiek žygiui per pelkes, tiek bajoriškam antpuoliui. Nori išsinuomoti ar įsigyti vieną iš trijų mano žirgų, išsirinkti balną bei šarvus, o gal dar nežinai, kaip D&D kovoje tvirtai laikytis balne?',
  hotspot: {
    x: 58.5,
    y: 39.5,
    width: 13.5,
    height: 45,
  },
};

export const STABLE_RENTAL_TERMS = {
  summary:
    'Žirgą galima tiek nusipirkti visam laikui, tiek išsinuomoti dienai ar žygiui. Į nuomos kainą įeina paprastos kamanos ir jojamasis balnas (darbiniam — nešulinis balnas).',
  details: [
    'Pašaras (Feed) kelionėje kainuoja 5 denarus (5 CP) už dieną, nakvynė svetimose arklidėse (Stabling) — 5 grašius (5 SP) už dieną.',
    'Nuomojantis paliekamas užstatas, kuris visiškai grąžinamas parvedus sveiką žirgą. Jei žirgas žūva kovoje, nuomininkas padengia likusią žirgo vertę.',
    'Sugrįžus į miestelį ir nutarus žirgą pasilikti, sumokėta nuoma (iki 3 dienų) gali būti įskaityta į pilną pirkimo kainą.',
  ],
};

export const STABLE_HORSES: StableHorse[] = [
  {
    id: 'horse-draft',
    name: 'Darbinis ir nešulinis arklys',
    subtitle: 'Tvirtas ūkio ir pirklių vorų žirgas',
    dndTerm: 'Draft Horse',
    buyPrice: '50 auksinų (50 GP)',
    rentPricePerDay: '5 grašiai / dienai (5 SP)',
    rentDeposit: '10 auksinų užstatas (grąžinamas)',
    size: 'Didelis (Large)',
    ac: 10,
    hp: '19 (3d10 + 3)',
    speed: '40 pėdų (40 ft.)',
    carryingCapacity: '540 lb. (svarų)',
    abilities: {
      str: '18 (+4)',
      dex: '10 (+0)',
      con: '12 (+1)',
      int: '2 (-4)',
      wis: '11 (+0)',
      cha: '7 (-2)',
    },
    attack: 'Kanopos (Hooves): +6 pataikyti, 5 pėdos, 2d4 + 4 (9) bukojo smūgio (Bludgeoning) žalos.',
    description:
      'Stambus, raumeningas ir itin ramaus būdo arklys plačia krūtine. Nors bėga lėčiau už žemaituką, jis lengvai neša sunkų šarvuotą karį su visa manta arba tempia vežimą, prikrautą grobio ir statinių.',
    visualDescription:
      'Pirmajame garde kairėje stovi kresnas, plačiapetis bėras žirgas tankiais karčiais, ramiai prunkščiantis prie pintos tvoros.',
    saddlerComment:
      '„Šitas milžinas — tikras ramybės įsikūnijimas. Nebijo nei sunkių šarvų, nei pilnų balnakrepšių. Jei ketinate iš girios parsivežti pilną skrynią trofėjų — geresnio pagalbininko nerasite.“',
    bestFor:
      'Sunkiai šarvuotiems kariams, pirklių kroviniams, vežimui traukti arba grupei, kuriai reikia didelės nešamosios galios (540 lb.) už prieinamą kainą.',
    hotspot: {
      x: 3,
      y: 34,
      width: 27,
      height: 50,
      label: 'Darbinis arklys (50 GP)',
    },
  },
  {
    id: 'horse-zemaitukas',
    name: 'Ištvermingasis žemaitukas',
    subtitle: 'Greitas ir ištvermingas vietinis jojamasis žirgas',
    dndTerm: 'Riding Horse',
    buyPrice: '75 auksinai (75 GP)',
    rentPricePerDay: '1 auksinas / dienai (1 GP)',
    rentDeposit: '15 auksinų užstatas (grąžinamas)',
    size: 'Didelis (Large)',
    ac: 10,
    hp: '13 (2d10 + 2)',
    speed: '60 pėdų (60 ft.)',
    carryingCapacity: '480 lb. (svarų)',
    abilities: {
      str: '16 (+3)',
      dex: '10 (+0)',
      con: '12 (+1)',
      int: '2 (-4)',
      wis: '11 (+0)',
      cha: '7 (-2)',
    },
    attack: 'Kanopos (Hooves): +5 pataikyti, 5 pėdos, 2d4 + 3 (8) bukojo smūgio (Bludgeoning) žalos.',
    description:
      'Žemaitijos pasididžiavimas — vikrus, nereiklus ir neįtikėtinai ištvermingas vietinis žirgas. Jis lekia 60 pėdų per ėjimą (su Dash — net 120 pėdų!), puikiai jaučiasi miško takuose ir lengvai neša raitelį ilgose žvalgybos kelionėse.',
    visualDescription:
      'Viduriniame garde, prie medinių ėdžių, šieną ramiai rupšnoja lieknas, tvirtakojis bėras žemaitukas žvilgančiu kailiu.',
    saddlerComment:
      '„Tikras mūsų krašto žemaitukas! Kryžiuočių sunkieji žirgai pelkėje įklimpsta, o šitas per šaknis ir kemsynus kaip vėjas pralekia. Pasiimk jį kelionei — dvigubai greičiau tikslą pasieksi.“',
    bestFor:
      'Žvalgams, šauliams, keliautojams ir greitam manevravimui kovoje (60 ft. greitis + žirgo Dash / Disengage veiksmai).',
    hotspot: {
      x: 31.5,
      y: 44,
      width: 17,
      height: 29,
      label: 'Žemaitukas (75 GP)',
    },
  },
  {
    id: 'horse-warhorse',
    name: 'Sunkusis bajoro karo žirgas',
    subtitle: 'Kovai dresuotas riterių ir bajorų žirgas',
    dndTerm: 'Warhorse',
    buyPrice: '400 auksinų (400 GP)',
    rentPricePerDay: '5 auksinai / dienai (5 GP)',
    rentDeposit: '50 auksinų užstatas (grąžinamas)',
    size: 'Didelis (Large)',
    ac: 11,
    hp: '19 (3d10 + 3)',
    speed: '60 pėdų (60 ft.)',
    carryingCapacity: '540 lb. (svarų)',
    abilities: {
      str: '18 (+4)',
      dex: '12 (+1)',
      con: '13 (+1)',
      int: '2 (-4)',
      wis: '12 (+1)',
      cha: '7 (-2)',
    },
    attack: 'Kanopos (Hooves): +6 pataikyti, 5 pėdos, 2d6 + 4 (11) bukojo smūgio (Bludgeoning) žalos.',
    specialTrait:
      'Trampling Charge (Taraninis puolimas): Jei žirgas pajuda bent 20 pėdų tiesiai link taikinio ir tą patį ėjimą pataiko kanopomis, taikinys privalo išmesti DC 14 Strength gelbėjimosi metimą arba pargriūva (Prone). Jei taikinys pargriūva, žirgas gali Bonus Action veiksmu dar kartą jam spirti kanopomis!',
    description:
      'Prabangus, aukštas bajorų karo žirgas, nuo mažens pratintas prie kalavijų žvangesio, kovos šūksnių ir ugnies. Su šarvais (Barding) ir Bajoro karo balnu jis tampa baisiausia smogiamąja jėga atvirame mūšio lauke.',
    visualDescription:
      'Tolimesniame garde prie degančio deglo aukštai iškelta galva žvelgia šviesiai širmas, išdidus karo žirgas.',
    saddlerComment:
      '„Šis širmis — tikras kunigaikščio kariaunos vertas žirgas. Jam ugnis ir ietys nė motais. Tik nepamiršk: kad kovos metu išnaudotum jo Trampling Charge, paleisk jį veikti savarankiškai (Independent Mount), o pats laikykis bajoro karo balne!“',
    bestFor:
      'Riteriams, paladinams ir kariams, kovojantiems atvirame lauke su ietimi (Lance), žirgo šarvais ir Bajoro karo balnu.',
    hotspot: {
      x: 51,
      y: 42,
      width: 10.5,
      height: 18,
      label: 'Bajoro karo žirgas (400 GP)',
    },
  },
];

export const SADDLER_ITEMS: SaddlerItem[] = [
  // 1. Balnai ir pakinktai (Tack & Harness)
  {
    id: 'item-bit-and-bridle',
    category: 'tack',
    name: 'Kamanos ir žąslai',
    dndTerm: 'Bit and bridle',
    price: '2 auksinai (2 GP)',
    weightOrProps: '1 lb.',
    description: 'Odiniai diržai su žalvarinėmis sagtimis ir geležiniais žąslais.',
    mechanicalRule:
      'Pagrindinė įranga žirgui suvaldyti. Be kamanų ir žąslų žirgo valdymas sudėtingoje situacijoje ar mūšyje gali reikalauti Wisdom (Animal Handling) patikrinimo.',
    saddlerComment:
      '„Be gerų kamanų ir žirgas tik pusiau tavo. Žalvarinės sagtys nerūdija net per žemaitišką darganą, o geležiniai žąslai leidžia akimirksniu pasukti žirgą ten, kur reikia.“',
    whenToUse:
      'Būtinas bazinis pirkinys kiekvienam, kuris nusiperka savo žirgą (nuomojantis žirgą paprastos kamanos jau pridedamos).',
    sceneHotspot: {
      x: 1,
      y: 22,
      width: 11.5,
      height: 19,
      label: 'Kamanos ir diržai',
    },
  },
  {
    id: 'item-saddle-pack',
    category: 'tack',
    name: 'Nešulinis balnas',
    dndTerm: 'Saddle, Pack',
    price: '5 auksinai (5 GP)',
    weightOrProps: '15 lb.',
    description:
      'Medinis ir odinis rėmas ant arklio ar mulo nugaros sunkiems pirklių ryšuliams ir statinėms tvirtinti.',
    mechanicalRule:
      'Skirtas kroviniams, o ne patogiam jojimui. Leidžia saugiai pritvirtinti didelius ryšulius, ginklus, skrynias ar atsargas iki pilnos gyvulio nešamosios galios (pvz., 540 lb. darbiniam arkliui).',
    saddlerComment:
      '„Jei vedatės atsarginį arklį vien mantai ir grobiui vežti — šitas ąžuolinis rėmas nenutrins gyvuliui nugaros net per šimtą mylių.“',
    whenToUse:
      'Kai grupė turi nešulinį arklį ar mulą ekspedicijos atsargoms, palapinėms ir sunkiems lobių kroviniams gabenti.',
  },
  {
    id: 'item-saddle-riding',
    category: 'tack',
    name: 'Jojamasis balnas',
    dndTerm: 'Saddle, Riding',
    price: '10 auksinų (10 GP)',
    weightOrProps: '25 lb.',
    description: 'Įprastas minkštos odos balnas su balnakilpėmis kelionėms ir medžioklei.',
    mechanicalRule:
      'Standartinis balnas kasdieniam jojimui ir ilgoms kelionėms. Jojant be balno ilgesnį laiką arba kovoje, DM gali skirti Disadvantage išsilaikymo balne metimams.',
    saddlerComment:
      '„Minkšta, vašku įtrinta oda ir tvirtos balnakilpės. Po visos dienos balne dar galėsi pats ant kojų nulipęs paeiti!“',
    whenToUse:
      'Standartinis ir praktiškiausias pasirinkimas žvalgams, keliautojams ir visiems nuotykių ieškotojams, perkantiems savo žirgą.',
  },
  {
    id: 'item-saddle-military',
    category: 'tack',
    name: 'Bajoro karo balnas',
    dndTerm: 'Saddle, Military',
    price: '20 auksinų (20 GP)',
    weightOrProps: '30 lb. (Adv. likti balne)',
    description:
      'Balnas su aukšta priekine ir galine atrama (lukomis), tvirtai laikantis raitelį taraninio ieties smūgio metu. Taisyklė: Suteikia Advantage visiems metimams, kad raitelis nebūtų išmestas iš balno.',
    mechanicalRule:
      'Oficiali D&D 5e taisyklė: suteikia Advantage visiems patikrinimams ir gelbėjimosi metimams (pvz., DC 10 Dexterity Saving Throw), skirtiems išlikti balne, kai priešas bando jus parversti ar priverstinai pastumti žirgą.',
    saddlerComment:
      '„Aukštos lukos priekyje ir už nugaros tave tarsi į rėmą įstato. Net jei priešas smogs buože ar žirgas staigiai šoks į šalį — iš tokio balno taip lengvai neišlėksi!“',
    whenToUse:
      'Privalomas pirkinys kiekvienam, kuris planuoja kautis nuo žirgo nugaros — tik 10 GP brangiau už įprastą balną, o Advantage likti balne dažnai išgelbsti gyvybę.',
  },
  {
    id: 'item-saddlebags',
    category: 'tack',
    name: 'Odiniai balnakrepšiai',
    dndTerm: 'Saddlebags',
    price: '4 auksinai (4 GP)',
    weightOrProps: '8 lb.',
    description: 'Pora didelių degutuotos odos krepšių, permestų per žirgo strėnas.',
    mechanicalRule:
      'Patogi, lietui atspari vieta laikyti maisto daviniams, virvėms, deglams, žirgo pašarui ir smulkiam grobiui, neapkraunant paties veikėjo kuprinės.',
    saddlerComment:
      '„Oda gerai degutuota — net jei per liūtį ar brastą josi, duona, žemėlapiai ir parakas liks sausi!“',
    whenToUse:
      'Puikus priedas prie bet kurio balno, leidžiantis atlaisvinti savo veikėjo kuprinę ir neštis daugiau kelionės atsargų.',
    sceneHotspot: {
      x: 84,
      y: 65.5,
      width: 7.5,
      height: 9,
      label: 'Balnakrepšiai',
      labelAlign: 'top',
    },
  },

  // 2. Žirgo šarvai ir gūnios (Barding)
  {
    id: 'item-barding-padded',
    category: 'barding',
    name: 'Žirgo pakulinis pošarvis',
    dndTerm: 'Barding: Padded',
    price: '20 auksinų (20 GP)',
    weightOrProps: 'AC 11 + Dex',
    description: 'Stora dygsniuota žirgo gūnia, sauganti nuo strėlių ir šalčio.',
    mechanicalRule:
      'Žirgo AC tampa 11 + žirgo Dexterity modifikatorius (pvz., Warhorse DEX +1 → AC 12). Svoris: 16 lb. (2× žmonių šarvų svorio). Pastaba pagal 5e: Padded šarvai suteikia Disadvantage žirgo Stealth patikrinimams.',
    saddlerComment:
      '„Pats pigiausias būdas apsaugoti žirgą nuo atsitiktinių banditų strėlių ir žvarbaus rudens vėjo. Lengva uždėti, o širdžiai ramiau.“',
    whenToUse:
      'Pirmieji prieinami žirgo šarvai, kai biudžetas ribotas, bet nenorite prarasti žirgo nuo pirmos priešo strėlės.',
    sceneHotspot: {
      x: 72.5,
      y: 55.5,
      width: 11,
      height: 17,
      label: 'Žirgo gūnios ir šarvai',
    },
  },
  {
    id: 'item-barding-leather',
    category: 'barding',
    name: 'Žirgo virintos odos šarvai',
    dndTerm: 'Barding: Leather',
    price: '40 auksinų (40 GP)',
    weightOrProps: 'AC 11 + Dex',
    description: 'Grūdintos odos plokštės, saugančios žirgo krūtinę, kaklą ir šonus.',
    mechanicalRule:
      'Žirgo AC tampa 11 + žirgo Dexterity modifikatorius (Warhorse → AC 12). Svoris: 20 lb. Nesukelia jokio Disadvantage sėlinimui (Stealth)!',
    saddlerComment:
      '„Oda virinta vaške ir aliejuje — kieta kaip medis, bet negirgžda ir nebarška. Žvalgams ir miško takams pats tas!“',
    whenToUse:
      'Geriausias lengvasis šarvas žvalgų žemaitukui ar karo žirgui, kai nenorite prarasti tylos (Stealth).',
  },
  {
    id: 'item-barding-hide',
    category: 'barding',
    name: 'Žirgo stumbro odos šarvai',
    dndTerm: 'Barding: Hide',
    price: '40 auksinų (40 GP)',
    weightOrProps: 'AC 12 + Dex (max 2)',
    description: 'Stori neapdirbtos žvėries odos ir kailio žirgo šarvai.',
    mechanicalRule:
      'Žirgo AC tampa 12 + žirgo Dexterity modifikatorius (maks. +2). Darbiniam ir žemaitukui (DEX +0) → AC 12; Karo žirgui (DEX +1) → AC 13! Svoris: 24 lb. Nesukelia Stealth Disadvantage.',
    saddlerComment:
      '„Stumbro sprando oda tokia stora, kad net vilko iltys ar lengvas kalavijas atšoka! Už tuos pačius 40 auksinų gauni didesnę apsaugą nei paprasta oda — tik žirgui kiek sunkiau nešti.“',
    whenToUse:
      'Puikus kainos ir apsaugos santykis (AC 12–13 už 40 GP!) — ypač tinkamas stipriam darbiniam ar karo žirgui.',
  },
  {
    id: 'item-barding-studded',
    category: 'barding',
    name: 'Žirgo kniedytos odos brigantina',
    dndTerm: 'Barding: Studded Leather',
    price: '180 auksinų (180 GP)',
    weightOrProps: 'AC 12 + Dex',
    description:
      'Prabangūs odiniai žirgo šarvai, iš vidaus sutvirtinti geležinėmis plokštelėmis.',
    mechanicalRule:
      'Žirgo AC tampa 12 + pilnas žirgo Dexterity modifikatorius (Karo žirgui → AC 13). Svoris: 26 lb. Aukščiausios kokybės lengvieji žirgo šarvai be Stealth baudų.',
    saddlerComment:
      '„Čia mano pasididžiavimas! Iš išorės — lanksti rinktinė oda ir žalvario kniedės, iš vidaus — grūdinto plieno plokštelės. Tokia brigantina puošia tik turtingiausių bajorų žirgus.“',
    whenToUse:
      'Kai turite aukšto lygio veikėją arba vertingą karo žirgą (400 GP), kurį būtina patikimai apsaugoti nesumažinant jo vikrumo.',
  },
];

export const RIDING_RULE_TOPICS: RidingRuleTopic[] = [
  {
    id: 'rule-mounting',
    title: '1. Užsėdimas, nulipimas ir dydis',
    dndReference: 'PHB p. 198 • Mounting and Dismounting',
    summary: 'Kokiu žirgu galite joti ir kiek judėjimo kainuoja įšokti į balną.',
    saddlerIntro:
      '„Pirmiausia — išmok tvarkingai į balną lipti. Mūšyje nėra kada aplink arklį vaikščioti!“',
    rules: [
      {
        heading: 'Kas gali būti tavo žirgas?',
        detail:
          'Gyvūnas turi būti draugiškas (willing), bent vienu dydžiu didesnis už tave ir tinkamos sandaros. Vidutinio dydžio (Medium) herojams — žmonėms, elfams, nykštukams — tinka Dideli (Large) žirgai, kaip visi 3 šiose arklidėse. Mažiems (Small) veikėjams tinka ir Medium dydžio gyvūnai.',
      },
      {
        heading: 'Užsėsti arba nulipti = pusė tavo greičio',
        detail:
          'Kartą per savo ėjimą gali užsėsti ant šalia (5 pėdų atstumu) stovinčio žirgo arba nulipti nuo jo. Tai kainuoja pusę tavo maksimalaus judėjimo greičio (pvz., jei tavo greitis 30 ft., užsėdimas kainuoja 15 ft.).',
      },
      {
        heading: 'Kai judėjimo nebeužtenka',
        detail:
          'Jei per ėjimą jau išnaudojai daugiau nei pusę savo judėjimo arba tavo greitis sumažintas iki 0, užsėsti ar nulipti tą ėjimą nebegali.',
      },
    ],
    proTip:
      'Jei esi 5 pėdų atstumu nuo žirgo, užsėsk už 15 ft. savo judėjimo, o tada iškart judėk pilnu žirgo greičiu (pvz., 60 ft. arba 120 ft. su žirgo Dash)!',
  },
  {
    id: 'rule-control',
    title: '2. Valdomas ar savarankiškas žirgas?',
    dndReference: 'PHB p. 198 • Controlling a Mount',
    summary: 'Svarbiausia D&D 5e jojimo taisyklė: kokius veiksmus gali atlikti žirgas kovoje.',
    saddlerIntro:
      '„Čia dažniausiai klysta jauni kariai! Turi nuspręsti: ar pats vedi žirgą pavadžiais, ar leidi jam kautis savarankiškai.“',
    rules: [
      {
        heading: 'Valdomas žirgas (Controlled Mount)',
        detail:
          'Dresuotas žirgas (visi 3 čia esantys žirgai) gali būti valdomas raitelio. Jo iniciatyva sutampa su tavo iniciatyva, jis juda tavo ėjimo metu ten, kur nukreipi, bet gali atlikti TIK 3 veiksmus: Dash (dvigubas greitis), Disengage (saugi atsitrauka be proginių atakų) arba Dodge (priešai turi Disadvantage atakoms prieš žirgą). Valdomas žirgas negali atakuoti!',
      },
      {
        heading: 'Savarankiškas žirgas (Independent Mount)',
        detail:
          'Protingas gyvūnas arba karo žirgas, kuriam leidi veikti pačiam, išlaiko savo atskirą iniciatyvą ir elgiasi pats. Jis gali atakuoti (pvz., Bajoro karo žirgas gali naudoti Hooves ir Trampling Charge!), tačiau juda savo, o ne tavo ėjimu.',
      },
      {
        heading: 'Ką pasirinkti praktiškai?',
        detail:
          '90 % situacijų geriausia rinktis Valdomą žirgą: tu šaudai lanku ar kerti kalaviju, o tavo žirgas tuo pat metu naudoja Disengage (kad nei tu, nei jis negautumėte Opportunity Attack) arba Dash (120 pėdų per ėjimą!).',
      },
    ],
    proTip:
      'Klasikinis „smūgiuok ir atsitrauk“ (Hit & Run) derinys: prijok 30 ft., kirsk priešu, liepk valdomam žirgui atlikti Disengage ir saugiai nujok atgal 30 ft. be jokios proginės atakos!',
  },
  {
    id: 'rule-falling',
    title: '3. Išlikimas balne ir proginės atakos',
    dndReference: 'PHB p. 198 • Falling Off & Opportunity Attacks',
    summary: 'Kas nutinka, kai priešas bando tave išversti iš balno arba pargriauti žirgą.',
    saddlerIntro:
      '„Kovoje priešai dažnai taikosi ne į tave, o į tavo žirgą. Žinok, kaip nenulėkti žemėn!“',
    rules: [
      {
        heading: 'Priverstinis pastūmimas arba pargriovimas (DC 10 DEX)',
        detail:
          'Jei efektas priverstinai pastumia tavo žirgą prieš jo valią arba jei tu esi pargriaunamas (Prone) sėdėdamas balne, privalai išmesti DC 10 Dexterity gelbėjimosi metimą. Nepavykus — iškrenti iš balno ir nukrenti pargriautas (Prone) 5 pėdų atstumu nuo žirgo.',
      },
      {
        heading: 'Jei pargriaunamas pats žirgas',
        detail:
          'Jei tavo žirgas pargriūva (Prone), gali panaudoti savo Reakciją (Reaction), kad nušoktum ir nusileistum ant kojų. Jei nenaudoji reakcijos — nukrenti pargriautas (Prone) per 5 pėdas nuo žirgo.',
      },
      {
        heading: 'Bajoro karo balnas (Military Saddle)',
        detail:
          'Šis 20 auksinų vertės balnas suteikia Advantage visiems metimams, kad neiškristum iš balno! Tai viena pigiausių ir stipriausių apsaugų visame D&D 5e.',
      },
      {
        heading: 'Proginės atakos (Opportunity Attacks)',
        detail:
          'Jei tavo žirgas pajudėdamas išprovokuoja priešo proginę ataką, priešas gali pasirinkti, kam smogs — žirgui ARBA tau! Tačiau jei žirgas panaudoja Disengage veiksmą, jis neprovokuoja proginių atakų nė vienam iš jūsų.',
      },
    ],
    proTip:
      'Jei nori rimtai specializuotis kovai nuo žirgo, 4-ame lygyje apsvarstyk „Mounted Combatant“ (Raitelio kovotojo) talentą — jis leidžia nukreipti priešų smūgius nuo žirgo į save ir suteikia Advantage prieš mažesnius už žirgą pėsčius priešus!',
  },
  {
    id: 'rule-barding-travel',
    title: '4. Šarvai (Barding), svoris ir kelionė',
    dndReference: 'PHB p. 155, 157, 181–182 • Barding & Travel Pace',
    summary: 'Kaip veikia žirgų šarvai, kiek žirgas gali panešti ir kaip greitai keliaujama.',
    saddlerIntro:
      '„Žirgas — ne akmeninė siena. Jei jį perkrausi arba neapšarvuosi, ilgoje kelionėje greitai liksi pėsčias.“',
    rules: [
      {
        heading: 'Žirgo šarvų (Barding) taisyklė',
        detail:
          'Bet kokie šarvai gali būti pritaikyti žirgui: jie kainuoja 4 kartus brangiau ir sveria 2 kartus daugiau nei žmonių šarvai. AC skaičiuojamas su žirgo Dexterity modifikatoriumi (Karo žirgas turi DEX 12 → +1, o Žemaitukas ir Darbinis arklys turi DEX 10 → +0).',
      },
      {
        heading: 'Nešamoji galia (Carrying Capacity)',
        detail:
          'Skaičiuodamas žirgo apkrovą sudėk: raitelio svorį + visą raitelio įrangą + balną (15–30 lb.) + balnakrepšius (8 lb. + turinys) + žirgo šarvus (16–26 lb.). Žemaitukas paneša 480 lb., o Darbinis ir Karo žirgai — net 540 lb.',
      },
      {
        heading: 'Kelionės greitis ir šuolis (Gallop)',
        detail:
          'Ilgoje kelionėje per dieną (8 val.) raiteliai paprastai juda įprastu tempu (24 mylios/d., arba 30 mylių sparčiu žingsniu), tačiau ant žirgų grupė gali 1 valandą joti šuoliais (Gallop) — dvigubai greičiau nei greitas pėsčiųjų tempas (8 mylios per valandą!), o po to žirgams reikia poilsio.',
      },
      {
        heading: 'Priežiūra: pašaras ir arklidės',
        detail:
          'Nepamiršk žirgo pašaro (5 denarai / dienai, galima pirkti ir smuklėje) bei nakvynės arklidėse miestuose (5 grašiai / dienai). Giriose žemaitukas dažnai gali ir pasiganyti.',
      },
    ],
    proTip:
      'Darbinis arba Karo žirgas gali tempti vežimą (Cart / Wagon), kurio svoris su kroviniu siekia iki 5 kartų jo bazinę nešamąją galią (iki 2700 lb.!).',
  },
  {
    id: 'rule-lance-tactics',
    title: '5. Ietis (Lance) ir raitelio taktika',
    dndReference: 'PHB p. 148–149 • Lance & Mounted Tactics',
    summary: 'Kuo ypatinga raitelio ietis ir kaip išnaudoti judėjimo pranašumą.',
    saddlerIntro:
      '„Žemaičių ir LDK raiteliai visada garsėjo vikrumu — vienas taiklus smūgis iš tolo, ir tu jau už priešo pasiekiamumo!“',
    rules: [
      {
        heading: 'Raitelio ietis (Lance — 1d12, Reach)',
        detail:
          'Pėsčiomis ietį privalai laikyti dviem rankomis, bet sėdėdamas balne gali ją valdyti VIENA ranka (kita ranka laikydamas skydą +2 AC!). Ji turi Reach (10 pėdų pasiekiamumą), tačiau atakoms iš 5 pėdų atstumo taikomas Disadvantage.',
      },
      {
        heading: 'Lankininkas ant žemaituko',
        detail:
          'Šaulys ar lankininkas ant 60 ft. greičio žemaituko gali kiekvieną ėjimą išlaikyti saugų atstumą nuo pėsčių priešų: iššauni, o žirgas nuneša tave tolyn (arba su Dash — net 120 pėdų atgal!).',
      },
      {
        heading: 'Burtininkas ar dvasininkas balne',
        detail:
          'Net jei nesikauni ietimi, žirgas leidžia akimirksniu pasiekti sužeistą draugą (gydymo burtui) arba greitai pakeisti poziciją mūšio lauke, neišnaudojant savo veiksmo (Action) bėgimui.',
      },
    ],
    proTip:
      'Naudodamas Lance (10 ft. Reach), gali prajoti iki 10 pėdų nuo priešo, smogti 1d12 žalos ir nujoti atgal net nenaudodamas Disengage, nes neįėjai į priešo 5 pėdų pasiekiamumo zoną!',
  },
];
