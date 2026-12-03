import { MagicShopItem } from '../types';

export const MAGIC_SHOP_ARCANA_ITEMS: MagicShopItem[] = [
  // =========================================================================
  // 7. BRANGŪS BURTŲ KOMPONENTAI (9 prekės)
  // =========================================================================
  {
    id: 'comp-find-familiar',
    category: 'components',
    name: 'Šventieji smilkalai, sakai ir žolelės',
    dndTerm: 'Find Familiar (1 lygis)',
    price: '10 auksinų (10 GP)',
    metaBadge: '1 lygis · Sunaudojama',
    description:
      'Pušų ir kadagių sakai, gintaro dulkės, džiovintos mėtos ir medžio anglis, deginami žalvariniame dubenyje, kad atšauktų dvasią (pvz., žalčio, pelėdos, kranklio ar juodo katino pavidalu).',
    mechanicalRule:
      'Skirta burtui Find Familiar (1 lygis, ritualas). Kaina: 10 GP vertės anglių, smilkalų ir žolelių — burtas šį komponentą sunaudoja (Consumed) kiekvieną kartą iškviečiant ar atkuriant palydovą.',
    visualDescription:
      'Vaškuoto lino ryšulėlis su aukso spalvos pušų sakais, smulkintais kadagiais, gintaro dulkėmis ir beržo anglimi, paruoštas smilkymui.',
    shopkeeperComment:
      '„Dvasios mėgsta gerą kadagio ir gintaro dūmą. Uždegsi žalvariniame dubenyje — ir pelėda ar žaltys pats nutūps ant peties.“',
    whenToUse:
      'Būtina kiekvienam burtininkui (Wizard), norinčiam išsikviesti arba po žūties atkurti savo magišką gyvūną palydovą (Familiar).',
  },
  {
    id: 'comp-identify',
    category: 'components',
    name: 'Didelis upinis perlas ir pelėdos plunksna',
    dndTerm: 'Identify (1 lygis)',
    price: '100 auksinų (100 GP)',
    metaBadge: '1 lygis · Nesunaudojama',
    description:
      'Šiaurės upių (Dvynos ar Nemuno baseino) dvigeldės kriauklės perlas (100 GP vertės), mirkomas miduje kartu su pelėdos plunksna, atskleidžiantis magiškų daiktų savybes.',
    mechanicalRule:
      'Skirta burtui Identify (1 lygis, ritualas). Kaina: 100 GP vertės perlas + pelėdos plunksna. Komponentas NESUNAUDOJAMAS — nusipirkus vieną kartą, jis tarnaus visą kampaniją.',
    visualDescription:
      'Aksomo skiautėje įvyniotas stambus, sidabriškai žvilgantis upinis perlas šalia margos naktinės pelėdos plunksnos.',
    shopkeeperComment:
      '„Vieną kartą paklosi šimtą auksinų, bet paskui kiekvieną rastą kalaviją ar žiedą pats perprasi be mano pagalbos.“',
    whenToUse:
      'Viena geriausių investicijų Wizard arba Bard veikėjui: leidžia ritualu (be burto vietos) nemokamai atpažinti visus grupės rastus magiškus daiktus.',
  },
  {
    id: 'comp-arcane-lock',
    category: 'components',
    name: 'Švino plokštelė ir kalvio kūjelis',
    dndTerm: 'Arcane Lock (2 lygis)',
    price: '25 auksinai (25 GP)',
    metaBadge: '2 lygis · Sunaudojama',
    description:
      'Aukso dulkėmis apibarstyti švino bei geležies apkaustai su mažu simboliniu kūjeliu, kuriais burtininkas užrakina duris, vartus ar lobio skrynias.',
    mechanicalRule:
      'Skirta burtui Arcane Lock (2 lygis). Reikalauja 25 GP vertės aukso dulkių (sunaudojama). Užrakintų durų ar skrynios atidarymo/sulaužymo DC padidėja +10.',
    visualDescription:
      'Sunki įraižyta švino plokštelė, žiupsnis aukso dulkių popierinėje tūtelėje ir mažas žalvarinis kūjelis.',
    shopkeeperComment:
      '„Užrakinsi tokiu burtu duris nakčiai — nei vagis, nei paprastas karys be kalvio kūjo ir galingų kerų nepraeis.“',
    whenToUse:
      'Kai reikia patikimai uždaryti duris požemyje, apsaugoti stovyklos prieglobstį arba užrakinti vertingą skrynią.',
  },
  {
    id: 'comp-continual-flame',
    category: 'components',
    name: 'Amžinosios ugnies rubino dulkės',
    dndTerm: 'Continual Flame (2 lygis)',
    price: '50 auksinų (50 GP)',
    metaBadge: '2 lygis · Sunaudojama',
    description:
      'Sutrintas rytietiškas rubinas arba raudonasis granatas, sukuriantis negęstančią, karščio neskleidžiančią šventąją ugnį ant deglo, lazdos ar šalmo.',
    mechanicalRule:
      'Skirta burtui Continual Flame (2 lygis). Reikalauja 50 GP vertės rubino dulkių (sunaudojama). Sukuria amžiną deglo ryškumo šviesą (20/20 ft.), kuri nedegina, nesunaudoja deguonies ir negęsta vandenyje.',
    visualDescription:
      'Mažas sandarus stiklinis flakonėlis su sodriai raudonomis, kibirkščiuojančiomis trinto rubino dulkėmis.',
    shopkeeperComment:
      '„Vieną kartą užbursi lazdos galą — ir turėsi šviesą amžiams! Nė lietus, nė pelkės vėjas neužpūs.“',
    whenToUse:
      'Norint susikurti nuolatinį, rankų neužimantį ir po vandeniu šviečiantį šviesos šaltinį (pvz., ant akmenuko ar lazdos).',
  },
  {
    id: 'comp-magic-circle',
    category: 'components',
    name: 'Sidabro ir geležies milteliai',
    dndTerm: 'Magic Circle (3 lygis)',
    price: '100 auksinų (100 GP)',
    metaBadge: '3 lygis · Sunaudojama',
    description:
      'Gryno sidabro drožlės, sumaišytos su šventojo šaltinio vandeniu ir geležies milteliais, apsauginiam ratui prieš kipšus, laumes ir vėles nubrėžti.',
    mechanicalRule:
      'Skirta burtui Magic Circle (3 lygis). Reikalauja 100 GP vertės šventinto vandens arba sidabro ir geležies miltelių (sunaudojama). Sukuria 10 pėdų spindulio apsauginį arba įkalinantį ratą 1 valandai.',
    visualDescription:
      'Dvi tarpusavyje surištos tošinės dėžutės su žėrinčiomis sidabro ir tamsios geležies dulkėmis bei švento vandens buteliuku.',
    shopkeeperComment:
      '„Kai šaukiesi vėlių ar gini kaimą nuo kipšo — be sidabro rato net nepradėk apeigos!“',
    whenToUse:
      'Prieš pavojingas derybas su dvasiomis, nemirėliais, laumėmis (Fey) ar demonais — jų sulaikymui arba grupės apsaugai.',
  },
  {
    id: 'comp-augury',
    category: 'components',
    name: 'Kauliniame dėkle drožtos burtų lazdelės',
    dndTerm: 'Augury / Divination (2/4 lygis)',
    price: '25 auksinai (25 GP)',
    metaBadge: '2/4 lygis · Nesunaudojama',
    description:
      'Baltų burtininkų (žynių) naudojamos ženklais išraižytos uosio ar kaulo lazdelės (arba baltas ir juodas akmenėliai) ateičiai spėti ir dievų valiai išskaityti.',
    mechanicalRule:
      'Skirta burtui Augury (2 lygis, ritualas). Kaina: bent 25 GP vertės pažymėtos lazdelės, kaulai ar panašūs būrimo ženklai. Komponentas NESUNAUDOJAMAS (tačiau Divination papildomai sunaudoja 25 GP vertės smilkalų ir auką).',
    visualDescription:
      'Iš elnio rago išskobta tūtelė su devyniomis glotniomis uosio bei kaulo lazdelėmis, išraižytomis senaisiais baltų ženklais.',
    shopkeeperComment:
      '„Prieš žengdamas per tamsios pilies slenkstį mesk lazdeles — dievai dažnai perspėja, kur laukia gėris, o kur bėda.“',
    whenToUse:
      'Dvasininkams (Cleric) ir kitiems pranašautojams prieš svarbius sprendimus, kryžkeles ar pavojingas derybas.',
  },
  {
    id: 'comp-revivify',
    category: 'components',
    name: 'Švarus deimantas / Gintaro širdis',
    dndTerm: 'Revivify (3 lygis)',
    price: '300 auksinų (300 GP)',
    metaBadge: '3 lygis · Sunaudojama',
    description:
      'Iš Hanzos ar Rytų pirklių įsigytas 300 GP vertės švarus deimantas (arba legendinis „Saulės ašaros“ baltasis gintaras), grąžinantis vėlę į ką tik žuvusio kario kūną.',
    mechanicalRule:
      'Skirta burtui Revivify (3 lygis). Reikalauja 300 GP vertės deimantų, kuriuos burtas sunaudoja (Consumed). Sugrąžina į gyvenimą (su 1 HP) per pastarąją 1 minutę žuvusį bendražygį.',
    visualDescription:
      'Skaidrus, šviesą laužantis brangakmenis arba retas pieno baltumo Baltijos gintaro luitas, saugomas aksomu išklotoje dėžutėje.',
    shopkeeperComment:
      '„Brangus akmuo, bet draugo gyvybė dar brangesnė. Kiekvienas rimtas būrys privalo turėti bent vieną tokią atsargą.“',
    whenToUse:
      'Privalomas saugiklis kiekvienai 5+ lygio grupei su Cleric, Paladin ar Druid — gelbsti mirtinoje kovoje per 1 minutę po žūties.',
  },
  {
    id: 'comp-awaken',
    category: 'components',
    name: 'Poliruotas agatas arba žemės brangakmenis',
    dndTerm: 'Awaken (5 lygis)',
    price: '1 000 auksinų (1000 GP)',
    metaBadge: '5 lygis · Sunaudojama',
    description:
      'Senovinis raižytas agatas, kuriame slypi žemės dvasios gyvybė — suteikiantis protą ir kalbos dovaną senam girios ąžuolui arba laukiniam vilkui.',
    mechanicalRule:
      'Skirta burtui Awaken (5 lygis, 8 val. apeiga). Reikalauja bent 1000 GP vertės agato (sunaudojama). Paliečiamas žvėris ar augalas įgyja Intelligence 10, kalbą ir tampa žavėtas (charmed) 30 dienų.',
    visualDescription:
      'Kumščio dydžio juostuotas poliruotas agatas su išraižytu pasaulio medžio simboliu, šiltas lyg gyvas kūnas.',
    shopkeeperComment:
      '„Tokių akmenų krautuvėje būna kartą per dešimtmetį. Su juo net šimtametis ąžuolas prabils ir gins tavo alko šventvietę.“',
    whenToUse:
      'Aukšto lygio druidams ir bardams, norintiems įgyti ištikimą kalbantį gyvūną ar gyvą medį sargą.',
  },
  {
    id: 'comp-raise-dead',
    category: 'components',
    name: 'Karališkas deimantas prikėlimui',
    dndTerm: 'Raise Dead (5 lygis)',
    price: '500 auksinų (500 GP)',
    metaBadge: '5 lygis · Sunaudojama',
    description:
      'Tik kunigaikščių ižde ar pas turtingiausius pirklius randamas 500 GP vertės brangakmenis mirusiajam iš Dausų (Anapilio) sugrąžinti.',
    mechanicalRule:
      'Skirta burtui Raise Dead (5 lygis, 1 val. apeiga). Reikalauja bent 500 GP vertės deimanto (sunaudojama). Prikelia būtybę, mirusią ne seniau nei prieš 10 dienų (be mirtinų organų trūkumo).',
    visualDescription:
      'Nepriekaištingo švarumo briaunuotas karališkasis deimantas, laikomas po užraktu šilko skiautėje.',
    shopkeeperComment:
      '„Vėlę iš Anapilio pašaukti — didelis ir pavojingas darbas. Šis deimantas yra kaina, kurią priima pati lemtis.“',
    whenToUse:
      'Kai bendražygis žuvo anksčiau nei prieš minutę (per vėlu Revivify), bet dar nepraėjo 10 dienų.',
  },

  // =========================================================================
  // 8. BURTŲ RITINIAI (4 prekės)
  // =========================================================================
  {
    id: 'scroll-cantrip',
    category: 'scrolls',
    name: 'Paprasto kerėjimo ritinys',
    dndTerm: 'Cantrip spell scroll',
    price: '30 auksinų (30 GP)',
    metaBadge: 'Common · +5 / DC 13',
    description:
      'Vienkartinis paprasto kerėjimo ritinys, surašytas ant pergamento arba išraižytas ant beržo tošies juostos. Baltiški pavyzdžiai: Light (Žaltvykslės šviesa), Mending (Daikto sujungimas), Guidance (Dievų patarimas).',
    mechanicalRule:
      'Retumas: Common (XGtE orientacinė kaina 15–25 GP, krautuvės kaina 30 GP). Puolimo bonusas +5, Save DC 13. Panaudojus ritinį, kerai išnyksta. Jei burtas yra tavo klasės burtų sąraše, skaitomas be metimo.',
    visualDescription:
      'Plona, vaškuotu siūlu perrišta beržo tošies juostelė su šviežiu ąžuolo gumbų rašalu ir smulkiu runų ženklu.',
    shopkeeperComment:
      '„Paprastas, bet patikimas kerėjimas — net kai tavo paties jėgos išsekusios, ritinys visada sušvies ar sulopytą diržą sujungs.“',
    whenToUse:
      'Naudinga atsarginė priemonė šviesai, taisymui ar pagalbai žygiuose, taip pat pradedantiesiems burtininkams.',
  },
  {
    id: 'scroll-1st-level',
    category: 'scrolls',
    name: '1 lygio burto ritinys',
    dndTerm: '1st Level spell scroll',
    price: '50 auksinų (50 GP)',
    metaBadge: 'Common · +5 / DC 13',
    description:
      'Paruoštas 1 lygio vienkartinis burto ritinys. Baltiški pavyzdžiai: Comprehend Languages, Identify, Protection from Evil and Good, Cure Wounds, Thunderwave (Perkūno trenksmas).',
    mechanicalRule:
      'Retumas: Common (XGtE 25–75 GP, krautuvėje 50 GP). Puolimo bonusas +5, Save DC 13. Wizard gali šį burtą perrašyti į savo Spellbook (sėkmingas DC 11 Arcana patikrinimas + 50 GP magiško rašalo ir 2 val.).',
    visualDescription:
      'Tvarkingai susukti pergamento ir beržo tošies ritiniai, sudėti apatinėje dešiniosios spintos lentynoje šalia storų tomų.',
    shopkeeperComment:
      '„Šitus visada laikau paruoštus! Ar kalbų supratimo, ar Perkūno trenksmo prireiks — išvyniojai, perskaitei ir veikia.“',
    whenToUse:
      'Puikus būdas praplėsti Wizard burtų knygą arba turėti papildomą Cure Wounds / Identify atsargą nenaudojant burtų vietų.',
    sceneHotspot: {
      x: 76.5,
      y: 69.5,
      width: 7,
      height: 8.5,
      label: 'Burtų ritiniai',
      labelAlign: 'top',
    },
  },
  {
    id: 'scroll-2nd-level',
    category: 'scrolls',
    name: '2 lygio burto ritinys',
    dndTerm: '2nd Level spell scroll',
    price: '200 auksinų (200 GP)',
    metaBadge: 'Uncommon · +5 / DC 13',
    description:
      'Sudėtingesnis 2 lygio burto ritinys, surašytas cinoberio ir aukso dulkių rašalu. Baltiški pavyzdžiai: Lesser Restoration, Invisibility (Stebuklinga migla), Darkvision, Knock (Spynų atvėrimas).',
    mechanicalRule:
      'Retumas: Uncommon (XGtE 100–250 GP, krautuvėje 200 GP). Puolimo bonusas +5, Save DC 13. Jei burtas aukštesnio lygio nei gali leisti veikėjas, reikalingas DC 12 burtininkavimo savybės patikrinimas. Perrašymui į Spellbook: DC 12 Arcana.',
    visualDescription:
      'Raudonu antspaudų vašku užplombuotas veršio odos pergamento ritinys su žėrinčiais kraštais.',
    shopkeeperComment:
      '„Stebuklinga migla ar spynų atvėrimas dažną žygį išgelbėjo nuo kraujo praliejimo. Tokius laikau sausoje skrynelėje.“',
    whenToUse:
      'Specifiniams, bet lemiamiems burtams (pvz., Invisibility, Knock, Lesser Restoration), kurių nenorima kasdien ruošti atmintyje.',
    sceneHotspot: {
      x: 83.5,
      y: 71,
      width: 7,
      height: 10,
      label: '2 lygio ritiniai',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'scroll-3rd-level',
    category: 'scrolls',
    name: '3 lygio burto ritinys',
    dndTerm: '3rd Level spell scroll',
    price: '350 auksinų (350 GP)',
    metaBadge: 'Uncommon · +7 / DC 15',
    description:
      'Galingas 3 lygio burto ritinys, paprastai užsakomas iš anksto. Baltiški pavyzdžiai: Remove Curse (Prakeiksmo nuėmimas), Dispel Magic, Call Lightning (Perkūno šauksmas), Speak with Dead (Vėlių kalbinimas).',
    mechanicalRule:
      'Retumas: Uncommon (XGtE 250–500 GP, krautuvėje 350 GP). Puolimo bonusas +7, Save DC 15. Aukštesnio lygio burtui skaityti reikia DC 13 burtininkavimo savybės patikrinimo. Perrašymui į Spellbook: DC 13 Arcana.',
    visualDescription:
      'Tošinėje tūtelėje saugomas ilgas pergamento ritinys, išmargintas smulkiomis aukso rašalo eilutėmis ir trigubu vaško antspaudu.',
    shopkeeperComment:
      '„Trečiojo rato kerų ant prekystalio nemėtau — juos surašau tik patikimiems keliautojams arba pagal išankstinį susitarimą.“',
    whenToUse:
      'Skubioms situacijoms: prakeiksmams nuimti (Remove Curse), priešo magijai panaikinti (Dispel Magic) arba vėlėms prakalbinti.',
  },

  // =========================================================================
  // 9. SMULKŪS MAGIŠKI DAIKTAI (Common Magic Items – 6 prekės)
  // =========================================================================
  {
    id: 'everbright-lantern',
    category: 'common_magic',
    name: 'Negęstantis Gabijos žarijos indelis',
    dndTerm: 'Everbright Lantern / Candle of the Deep',
    price: '75 auksinai (75 GP)',
    metaBadge: 'Common Magic Item',
    description:
      'Žalvarinis žibintas arba šventosios ugnies vaško žvakė su Gabijos globos ženklu — jos liepsnos neužpučia joks vėjas ir neužgesina net panardinimas į upės vandenį.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 136). Liepsna negęsta nei vėjyje, nei po vandeniu, neskleidžia dūmų ir neišdega (arba veikia kaip amžinas žibintas be aliejaus). Nereikalauja Attunement.',
    visualDescription:
      'Virš kairiųjų laiptų kabantis kaltas žalvarinis žibintas, kuriame ramiai ir skaisčiai rusena auksinė, niekada neblėstanti liepsnelė.',
    shopkeeperComment:
      '„Gabijos kibirkštėlė viduje! Nors į Nemuno dugną nerk, liepsna švies taip pat ramiai kaip namų židinyje.“',
    whenToUse:
      'Nepakeičiamas tyrinėjant užlietus požemius, pelkes, audringas naktis ar vėjuotas piliakalnių viršūnes.',
    sceneHotspot: {
      x: 5.5,
      y: 14,
      width: 6.5,
      height: 13,
      label: 'Gabijos žibintas',
      labelAlign: 'center',
    },
  },
  {
    id: 'cloak-of-billowing',
    category: 'common_magic',
    name: 'Savaime džiūstantis ir nesušlampantis apsiaustas',
    dndTerm: 'Cloak of Billowing / Waterproof cloak',
    price: '80 auksinų (80 GP)',
    metaBadge: 'Common Magic Item',
    description:
      'Tankus vilnonis keliautojo apsiaustas, susegtas žalvarine baltiška sage: vanduo nuo jo nurieda lyg nuo žąsies plunksnų, o pagal savininko valią jis didingai plevėsuoja net visiškame štilyje.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 136). Naudodamas Bonus Action, veikėjas gali priversti apsiaustą dramatiškai plevėsuoti be vėjo. Be to, apsiaustas atstumia lietų ir akimirksniu išdžiūsta. Nereikalauja Attunement.',
    visualDescription:
      'Tamsiai žalias, švelniai žvilgantis vilnos apsiaustas su žalvarine pasagine sage ir austine juosta palei kraštą.',
    shopkeeperComment:
      '„Po liūties visi šlapi ir dreba, o tu — sausas kaip iš pirties išėjęs, dar ir apsiaustas vėjyje plevėsuoja lyg didžiojo kunigaikščio!“',
    whenToUse:
      'Kelionėms per liūtis ir pelkes bei įspūdingiems socialiniams pasirodymams bajorų dvaruose ar derybose.',
  },
  {
    id: 'pot-of-awakening',
    category: 'common_magic',
    name: 'Kaukų (arba Aitvaro) puodynė',
    dndTerm: 'Pot of Awakening',
    price: '75 auksinai (75 GP)',
    metaBadge: 'Common Magic Item',
    description:
      'Molinė puodynė, išmarginta senoviniais kaukų ir paparčio raštais: jei joje 30 dienų auginamas krūmas ar papartis, jis atgyja kaip draugiškas gamtos pagalbininkas.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 138). Pasodinus paprastą krūmą ir auginus 30 dienų, puodynė suskyla ir augalas tampa draugišku Awakened Shrub (MM p. 317), suprantančiu tavo kalbą ir vykdančiu paprastus paliepimus.',
    visualDescription:
      'Apvali degto molio puodynė su įspaustomis banguotomis linijomis ir viduje jau paruošta juodžemio žiupsniu.',
    shopkeeperComment:
      '„Pasodink paparčio ar šermukšnio daigelį, palauk mėnulio pilnaties ratą — ir turėsi gyvą sargą, kuris niekada neprašo algos.“',
    whenToUse:
      'Smagus, ilgametis stovyklos ar būsto pagalbininkas, žvalgas ir puikus vaidybos (roleplay) palydovas.',
    sceneHotspot: {
      x: 28.2,
      y: 62,
      width: 5,
      height: 9,
      label: 'Kaukų puodynė',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'orb-of-direction',
    category: 'common_magic',
    name: 'Taisymo kaltelis / Šukė',
    dndTerm: 'Orb of Direction / Time',
    price: '100 auksinų (100 GP)',
    metaBadge: 'Common Magic Item',
    description:
      'Mažas gintaro ar magnetito akmenėlis (šukė), kurį palaikius delne visada tiksliai žinai, kur yra Šiaurė (Orb of Direction) arba kiek liko valandų iki saulėtekio ar saulėlydžio (Orb of Time).',
    mechanicalRule:
      'Common Magic Item (XGtE p. 138). Veiksmu (Action) paspaudus delne akmenėlis parodo tikslią Šiaurės kryptį arba dienos/nakties metą (veikia net po žeme, rūke ar visiškoje tamsoje). Nereikalauja Attunement.',
    visualDescription:
      'Glotniai nušlifuotas tamsaus magnetito ir gintaro akmenėlis su įrėžta aštuoniakampe žvaigžde.',
    shopkeeperComment:
      '„Gilioje girioje ar požemio labirinte akys apgauna, o šita šukė niekada nemeluoja — nei dėl Šiaurės, nei dėl aušros.“',
    whenToUse:
      'Žvalgams, keliautojams ir požemių tyrinėtojams, kad grupė nepasiklystų rūke, girioje ar po žeme ir tiksliai žinotų laiką.',
  },
  {
    id: 'horn-of-silent-alarm',
    category: 'common_magic',
    name: 'Vėlių balso ragas',
    dndTerm: 'Horn of Silent Alarm',
    price: '90 auksinų (90 GP)',
    metaBadge: 'Common Magic Item',
    description:
      'Iš stumbro rago išskobtas medžioklės ragas, apkaustytas sidabru: jį papūtus, garso negirdi niekas aplinkui, išskyrus vieną pasirinktą bendražygį tolimu atstumu.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 137). Turi 4 krūvius (atgauna 1d4 kiekvieną aušrą). Veiksmu (Action) papūtus, tik 1 pasirinkta būtybė iki 600 pėdų (180 m) atstumu aiškiai išgirsta rago garsą; niekas kitas negirdi nieko.',
    visualDescription:
      'Tamsus lenktas stumbro ragas su sidabrine apyranke ir odine kilpa, kabantis ant kairiosios sienos stulpo po žibintu.',
    shopkeeperComment:
      '„Žvalgas už šimto aštuoniasdešimties metrų papučia — priešai net ausies nekrusteli, o tavo būrys jau žino, kad metas pulti.“',
    whenToUse:
      'Slaptoms žvalgyboms, naktinei sargybai, pasalų koordinavimui ir tyliai pagalbai išsikviesti.',
    sceneHotspot: {
      x: 0.8,
      y: 28,
      width: 5,
      height: 11,
      label: 'Vėlių ragas',
      labelAlign: 'center',
      labelHAlign: 'left',
    },
  },
  {
    id: 'unbreakable-arrow',
    category: 'common_magic',
    name: 'Nesulūžtančios strėlės',
    dndTerm: 'Unbreakable Arrow',
    price: '10 auksinų / vnt. (50 GP už 5 vnt.)',
    metaBadge: 'Common Magic Item',
    description:
      'Tiesi uosinė strėlė, aprašyta senovės apsaugos ženklais, kurios neįmanoma sulaužyti jokia nemagiška jėga — net pataikius į akmeninę pilies sieną ar šarvus.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 139). Strėlės neįmanoma sulaužyti (išskyrus antimagiškame lauke). Po mūšio ją visada galima surinkti ir naudoti iš naujo arba panaudoti kaip nesulūžtantį kaištį spąstams ir durims užremti.',
    visualDescription:
      'Tamsaus uosio strėlė su plieniniu antgaliu, smulkiais įrėžtais runų ženklais ir baltomis žąsies plunksnomis.',
    shopkeeperComment:
      '„Dešimt auksinų už vieną arba penkiasdešimt už penkias — lankininkui tarnaus visą gyvenimą, o ir akmeninių durų spąstus užrems!“',
    whenToUse:
      'Lankininkams, norintiems niekada nelūžtančių strėlių, bei kūrybiškiems žaidėjams spąstams blokuoti ar svirtims užfiksuoti.',
  },
];
