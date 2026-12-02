export interface CharacterRequirement {
  number: number;
  title: string;
  description: string;
}

export interface RaceMapping {
  race5e: string;
  inCampaign: string;
  note: string;
  isDefault?: boolean;
}

export interface ClassMapping {
  class5e: string;
  balticEquivalent: string;
}

export interface BackgroundMapping {
  background5e: string;
  inSamogitia: string;
  storyHook: string;
}

export interface LanguageEntry {
  name: string;
  note?: string;
}

export const CHARACTER_CREATION_GUIDE = {
  title: 'Veikėjų kūrimo gairės',
  settingLabel: 'Žemaitija 1398',
  wizardLead:
    'Burtininkas išvynioja švariai surašytą žemėlapio ritinį: „Čia sudėjau visas taisykles, baltų atitikmenis ir anketą — viską, ko reikia tavo veikėjui sukurti.“',
  rules: {
    highlights: [
      'D&D 5e (2014)',
      'Pradedame nuo 1 lygio',
      'PHB ir visi oficialūs priedai',
      'Be 2024 m. revizijos',
    ],
    paragraphs: [
      'Žaidžiame D&D 5e (2014) ir pradedame nuo 1 lygio. Galima naudoti PHB ir visus oficialius priedus (Xanathar’s, Tasha’s, Volo’s, Mordenkainen’s ir kt.), įskaitant jų pasirinktines taisykles. Leidžiamos visos oficialios rasės, klasės ir subklasės. 2024 m. revizijos (naujojo PHB) nenaudojame.',
      'Lentelės žemiau – ne apribojimai, o idėjos, kaip veikėją įvilkti į baltų pasaulį. Rasei ar klasei be atitikmens lentelėje vietą sugalvosime kartu.',
    ],
  },
  requirementsLead:
    'Šie septyni dalykai būtini prieš pirmą sesiją – iš jų pinsiu jūsų istorijas.',
  requirements: [
    {
      number: 1,
      title: 'Ryšys su Žemaitija',
      description:
        'Gimęs čia, motina žemaitė, tarnauja bajorui, pabėgo iš Aukštaitijos po 1387-ųjų krikšto…',
    },
    {
      number: 2,
      title: 'Kas prarasta',
      description:
        'Sudegintas kaimas, iškirsta giraitė, brolis kryžiuočių nelaisvėje, tėvas žuvo Vilniaus apgultyje.',
    },
    {
      number: 3,
      title: 'Klausimas apie dievus',
      description:
        '„Kodėl Perkūnas neapgynė Šventaragio?“, „Ar krikščionių Dievas tikras?“',
    },
    {
      number: 4,
      title: 'Ryšys su kitu žaidėjo veikėju',
      description: 'Giminė, skola, bendra praeitis, sena nesantaika.',
    },
    {
      number: 5,
      title: 'Asmeninis žmogus',
      description:
        'Giminaitis, mokytojas, mylimasis ar priešas, kuris šiame pasaulyje gyvena ir be jūsų.',
    },
    {
      number: 6,
      title: 'Dvi keistenybės (quirks)',
      description:
        'Įpročiai, iš kurių veikėją atpažįsta: kalbasi su žalčiu po slenksčiu, niekada nevalgo prieš saulėlydį, visur nešiojasi senelio kirvuką, bijo varnų.',
    },
    {
      number: 7,
      title: 'Dvi stiprybės',
      description:
        'Kuo veikėjas tikrai stiprus, ne tik kovoje: moka susitarti su bet kuo, niekada nepaklysta girioje, prisimena kiekvieną girdėtą dainą, nebijo mirusiųjų.',
    },
  ] as CharacterRequirement[],
  racesLead:
    'Žmogus – numatytasis pasirinkimas; kitos rasės šiame pasaulyje retos ir apipintos legendomis.',
  races: [
    {
      race5e: 'Žmogus',
      inCampaign: 'Žemaitis, aukštaitis, prūsas, rusėnas, totorius, vokietis',
      note: 'Numatytasis pasirinkimas',
      isDefault: true,
    },
    {
      race5e: 'Goliath / Firbolg',
      inCampaign: 'Milžinų palikuonis',
      note: 'Reta; legendos apie pajūrio milžinus',
    },
    {
      race5e: 'Elf / Half-elf',
      inCampaign: 'Laumės vaikas',
      note: 'Žmonės šnabžda, kad motina buvo laumė',
    },
    {
      race5e: 'Halfling / Gnome',
      inCampaign: 'Barzdukas, kaukų giminė',
      note: 'Mažas, gyvena po žeme ar medžių šaknyse',
    },
    {
      race5e: 'Dwarf',
      inCampaign: 'Kalvių giminė, Teliavelio palaiminta',
      note: 'Arba kaukas-kalvis',
    },
    {
      race5e: 'Tiefling',
      inCampaign: 'Velnio ženklas',
      note: 'Ragiukai, ožio kanopa — Pinčiuko „dovana“ giminei',
    },
    {
      race5e: 'Half-orc',
      inCampaign: 'Vilkatis (vilkolakio kraujas)',
      note: 'Senoje kampanijoje buvo pusorkis — tinka kaip svetimšalis',
    },
  ] as RaceMapping[],
  classesLead:
    'Kiekviena klasė turi vietą šiame pasaulyje; lentelėje – pasiūlymai, ne taisyklės.',
  classes: [
    { class5e: 'Barbarian', balticEquivalent: 'Girių karys, žvėries dvasios vedamas' },
    { class5e: 'Bard', balticEquivalent: 'Dainius, raudotojas, kanklininkas, vaidila' },
    {
      class5e: 'Cleric',
      balticEquivalent:
        'Vaidila / kunigas (Perkūno — Tempest, Žemynos — Life/Nature, Giltinės — Grave); arba krikščionis kunigas!',
    },
    { class5e: 'Druid', balticEquivalent: 'Žynys, žolininkė, girių sargas' },
    { class5e: 'Fighter', balticEquivalent: 'Bajoras raitelis, samdinys, Ordino perbėgėlis' },
    {
      class5e: 'Monk',
      balticEquivalent: 'Retas — totorių ar Bizantijos kovotojas; arba „kūlgrindų bėgikas“',
    },
    {
      class5e: 'Paladin',
      balticEquivalent:
        'Priesaika dievui ar žemei (Oath of the Ancients, Vengeance); arba Ordino perbėgėlis riteris',
    },
    { class5e: 'Ranger', balticEquivalent: 'Medžiotojas, pėdsekys, kūlgrindų vedlys' },
    {
      class5e: 'Rogue',
      balticEquivalent: 'Šnipas, kontrabandininkas, pervedėjas (ar dvigubas agentas)',
    },
    {
      class5e: 'Sorcerer',
      balticEquivalent: 'Žaibo trenktas, milžinų kraujas, laumės palikuonis',
    },
    {
      class5e: 'Warlock',
      balticEquivalent: 'Sandėris su Velniu, Pinčiuku, Giltine ar laume',
    },
    {
      class5e: 'Wizard',
      balticEquivalent: 'Retas raštingas žmogus — vienuolyne mokęsis, burtų knygų vagis',
    },
    {
      class5e: 'Artificer',
      balticEquivalent:
        'Iš kryžiuočių išradimus pasisavinęs meistras (Broliai Bombardieriai!)',
    },
  ] as ClassMapping[],
  backgroundsLead:
    'Tinka visos oficialios 5e (2014) kilmės; lentelėje – kaip jos atrodo Žemaitijoje 1398 m.',
  customBackgroundNote:
    'Galite sukurti ir savo kilmę. Pagal PHB taisykles ji duoda du įgūdžius, iš viso dvi įrankių ar kalbų žinias ir vieną savybę (feature) iš bet kurios esamos kilmės. Papasakokite idėją – suderinsime kartu.',
  backgrounds: [
    {
      background5e: 'Acolyte',
      inSamogitia: 'Vaidila ar vaidilutė prie amžinosios ugnies; arba krikščionių kunigo mokinys',
      storyHook: 'Kas bus, jei tavo saugomą ugnį kas nors užgesins?',
    },
    {
      background5e: 'Charlatan',
      inSamogitia: 'Klajojantis „žynys“, netikrų amuletų ir relikvijų pardavėjas',
      storyHook: 'Prekiauji ir Perkūno kirvukais, ir kryžiukais – kas tavo tikrieji pirkėjai?',
    },
    {
      background5e: 'Criminal',
      inSamogitia:
        'Kontrabandininkas pelkių takais (gintaras, druska, geležis), arklių vagis, kelių plėšikas',
      storyHook: 'Kas tau skolingas – ir kam skolingas tu?',
    },
    {
      background5e: 'Entertainer',
      inSamogitia: 'Dainius, raudotoja, kanklininkas',
      storyHook: 'Žinai dainą apie Durbę, kurios niekas kitas nebedainuoja',
    },
    {
      background5e: 'Folk Hero',
      inSamogitia:
        'Kaimo didvyris: atrėmė reidą, išvedė žmones per kūlgrindą, nudobė vilkatį',
      storyHook: 'Ką kaimas iš tavęs laukia dabar?',
    },
    {
      background5e: 'Guild Artisan',
      inSamogitia: 'Kalvis, gintaro meistras, laivadirbys; gildijos – tik Hanzos miestuose',
      storyHook: 'Ką tavo rankos pagamino tokio, ko negalima parduoti?',
    },
    {
      background5e: 'Hermit',
      inSamogitia: 'Atsiskyrėlis žynys giraitėje, pasitraukęs po Vilniaus krikšto',
      storyHook: 'Ką sužinojai vienatvėje, ko negali pasakyti kitiems?',
    },
    {
      background5e: 'Noble',
      inSamogitia: 'Žemaičių bajoras ar bajoraitė, kurio giminė sėdi krašto taryboje',
      storyHook: 'Kokią priesaiką tavo giminė yra davusi – ir kam?',
    },
    {
      background5e: 'Knight (Noble variantas)',
      inSamogitia: 'Bajoras raitelis su savo kariauna; arba Ordino riteris perbėgėlis',
      storyHook: 'Kas tave seka nuo tada, kai pakeitei pusę?',
    },
    {
      background5e: 'Outlander',
      inSamogitia: 'Girių žmogus: medžiotojas, drevių bitininkas, pelkių gyventojas',
      storyHook: 'Kuri giraitė tau šventa ir kodėl?',
    },
    {
      background5e: 'Sage',
      inSamogitia:
        'Raštingas žmogus: vienuolyne mokęsis, LDK kanceliarijos raštininkas, senųjų istorijų rinkėjas',
      storyHook: 'Kokio rašto ar žinios tu ieškai?',
    },
    {
      background5e: 'Sailor',
      inSamogitia: 'Nemuno sielininkas, Kuršių marių žvejys, pajūrio jūreivis',
      storyHook: 'Ką matei upėje, ko niekas nepatikėjo?',
    },
    {
      background5e: 'Pirate (Sailor variantas)',
      inSamogitia:
        'Buvęs Viktualijų brolis – Baltijos piratas, kurį Ordinas šį pavasarį išvijo iš Gotlando',
      storyHook: 'Kodėl atsidūrei Žemaitijoje – ir kas tavęs ieško?',
    },
    {
      background5e: 'Soldier',
      inSamogitia: 'Kęstučio ar Vytauto žygių dalyvis; pilies įgulos karys',
      storyHook: 'Kurio mūšio niekada nepamirši?',
    },
    {
      background5e: 'Mercenary Veteran (SCAG)',
      inSamogitia: 'Samdinys, kovojęs ir už Ordiną, ir prieš jį',
      storyHook: 'Kieno pinigus paėmei paskutinį kartą?',
    },
    {
      background5e: 'Faction Agent (SCAG)',
      inSamogitia: 'Šnipas ar pasiuntinys – Vytauto, Jogailos, Ordino ar bajorų tarybos',
      storyHook: 'Kam iš tikrųjų tarnauji?',
    },
    {
      background5e: 'Far Traveler (SCAG)',
      inSamogitia:
        'Atvykėlis iš toli: Didžiojo Naugardo pirklys, Bizantijos piligrimas, Hanzos prekeivis',
      storyHook: 'Kas tave atvedė į paskutinę pagonišką žemę?',
    },
    {
      background5e: 'Inheritor (SCAG)',
      inSamogitia: 'Paveldėtojas: senelio kirvis, laumės dovana, užkeiktas žiedas',
      storyHook: 'Kas dar nori to, ką paveldėjai?',
    },
    {
      background5e: 'Haunted One (Curse of Strahd)',
      inSamogitia: 'Žmogus, kurį persekioja vėlė, Giltinė ar vilkatis',
      storyHook: 'Ką tau šnabžda naktį?',
    },
    {
      background5e: 'Urchin',
      inSamogitia: 'Našlaitis iš sudeginto kaimo arba Kauno ar Karaliaučiaus gatvių vaikas',
      storyHook: 'Kas tave išgelbėjo – ir kodėl?',
    },
  ] as BackgroundMapping[],
  languagesNative: 'žemaičių / lietuvių',
  languagesLead: 'Kitos, kurias veikėjas gali mokėti pagal savo kilmę:',
  languages: [
    { name: 'Vokiečių', note: 'Ordino kalba' },
    { name: 'Lotynų', note: 'Bažnyčios ir rašto kalba' },
    { name: 'Rusėnų', note: 'LDK kanceliarijos kalba' },
    { name: 'Lenkų' },
    { name: 'Prūsų', note: 'Nykstanti kalba' },
  ] as LanguageEntry[],
  questionnaire: {
    lead: 'Nukopijuokite šią anketą, užpildykite ir atsiųskite man asmeniškai. Veikėjo paslapčių čia nerašykite – jas papasakokite man atskirai.',
    basicFields: [
      { label: 'Vardas', defaultValue: '' },
      { label: 'Rasė', defaultValue: '' },
      { label: 'Klasė (subklasė)', defaultValue: '' },
      { label: 'Lygis', defaultValue: '1' },
      { label: 'Kilmė (background)', defaultValue: '' },
      { label: 'Iš kur (žemė, kaimas)', defaultValue: '' },
      { label: 'Amžius (1398 m.)', defaultValue: '' },
      { label: 'Tikėjimas', defaultValue: '' },
    ],
    essentialsFields: [
      '1. Ryšys su Žemaitija:',
      '2. Ką prarado:',
      '3. Klausimas apie dievus:',
      '4. Ryšys su kitu žaidėju:',
      '5. Asmeninis žmogus (giminaitis, mokytojas, mylimasis, priešas):',
      '6. Dvi keistenybės (quirks):',
      '7. Dvi stiprybės:',
    ],
    appearanceFields: [
      'Išvaizda:',
      'Būdas, įpročiai:',
      'Ko nori:',
      'Ko bijo:',
    ],
  },
};

export const QUESTIONNAIRE_PLAIN_TEXT = `VEIKĖJO ANKETA · Žemaitija 1398

VEIKĖJAS
- Vardas: 
- Rasė: 
- Klasė (subklasė): 
- Lygis: 1
- Kilmė (background): 
- Iš kur (žemė, kaimas): 
- Amžius (1398 m.): 
- Tikėjimas: 

BŪTINA PRIEŠ PIRMĄ SESIJĄ
1. Ryšys su Žemaitija: 
2. Ką prarado: 
3. Klausimas apie dievus: 
4. Ryšys su kitu žaidėju: 
5. Asmeninis žmogus (giminaitis, mokytojas, mylimasis, priešas): 
6. Dvi keistenybės (quirks): 
7. Dvi stiprybės: 

IŠVAIZDA IR BŪDAS
- Išvaizda: 
- Būdas, įpročiai: 
- Ko nori: 
- Ko bijo: 
`;
