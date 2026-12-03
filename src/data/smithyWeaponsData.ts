import { SmithyItem } from '../types';

export const SMITHY_MARTIAL_AND_RANGED_ITEMS: SmithyItem[] = [
  // =========================================================================
  // 3. KARIŠKIEJI ARTIMOS KOVOS GINKLAI (Martial Melee Weapons — 18 prek.)
  // =========================================================================
  {
    id: 'battleaxe',
    category: 'martial_melee',
    name: 'Baltiškas karo kirvis',
    dndTerm: 'Battleaxe',
    price: '10 auksinų (10 GP)',
    statsSummary: '1d8 slashing (Versatile 1d10)',
    description:
      'Platus barzdotasis karo kirvis ilgesniu kotu, puoštas žalvario inkrustacijomis.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 kertamoji (slashing) viena ranka arba 1d10 abiem rankomis (Versatile). Svoris: 4 lb.',
    visualDescription:
      'Tamsinto plieno barzdotasis kirvis su žalvario saulutėmis ant penties ir uosiniu kotu, apvyniotu oda.',
    shopkeeperComment:
      '„Žemaičio rankoje toks kirvis prilygsta riterio kalavijui — viena ranka kerti už pavėzos, o abiem gali ir kryžiuočio šalmą skelti.“',
    whenToUse:
      'Kariams, barbarams ir bajorams, norintiems patikimo vienarankio ginklo su galimybe smogti stipriau abiem rankomis.',
  },
  {
    id: 'flail',
    category: 'martial_melee',
    name: 'Kovos spragilas',
    dndTerm: 'Flail',
    price: '10 auksinų (10 GP)',
    statsSummary: '1d8 bludgeoning',
    description:
      'Prie koto grandine pritvirtintas dygliuotas geležinis svarmuo (išplitęs per husitų ir lenkų samdinius).',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 traiškomoji (bludgeoning), vienarankis. Svoris: 2 lb.',
    visualDescription:
      'Prie prekystalio priekio atremtas uosinis kotas su kalta grandine ir dygliuotu geležiniu kamuoliu apačioje.',
    shopkeeperComment:
      '„Kovos spragilas — baisus ginklas prieš skydininkus. Grandinė užsilenkia už skydo krašto ten, kur tiesi geležtė nė neprieitų!“',
    whenToUse:
      'Kariams su skydu, norintiems stiprios vienarankės traiškomosios žalos prieš šarvuotus priešus ar skeletus.',
    sceneHotspot: {
      x: 45.4,
      y: 74,
      width: 2.8,
      height: 17,
      label: 'Spragilas',
      labelAlign: 'top',
    },
  },
  {
    id: 'glaive',
    category: 'martial_melee',
    name: 'Sovnia / Gleivija',
    dndTerm: 'Glaive',
    price: '20 auksinų (20 GP)',
    statsSummary: '1d10 slashing (Heavy, reach, two-handed)',
    description:
      'Ant ilgo koto užmautas sunkus, lenktas vienašmenis geležtės antgalis.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d10 kertamoji (slashing). Savybės: Heavy (sunkus), Reach (+5 ft pasiekiamumas, iš viso 10 ft), Two-Handed (dvirankis). Puikiai dera su Polearm Master feat. Svoris: 6 lb.',
    visualDescription:
      'Stovelyje dešinėje stovintis ilgas kotinis ginklas su grakščiai išlenkta plačia kertamąja geležte ir raižytu kakleliu.',
    shopkeeperComment:
      '„Sovnia kerta plačiai kaip dalgis per rugius — raitelio žirgui nė nespėjus priartėti, jau gali jam kojas pakirsti.“',
    whenToUse:
      'Kariams, paladinams ir barbarams, kontroliuojantiems mūšio lauką per 10 pėdų atstumą (ypač su Polearm Master / Sentinel).',
    sceneHotspot: {
      x: 84,
      y: 31,
      width: 4,
      height: 55,
      label: 'Sovnia',
      labelAlign: 'top',
    },
  },
  {
    id: 'greataxe',
    category: 'martial_melee',
    name: 'Dvirankis bardišius',
    dndTerm: 'Greataxe',
    price: '30 auksinų (30 GP)',
    statsSummary: '1d12 slashing (Heavy, two-handed)',
    description:
      'Sunkus dvirankis kirvis ilga pusmėnulio formos geležte.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d12 kertamoji (slashing). Savybės: Heavy (sunkus — mažo dydžio rasėms Disadvantage), Two-Handed (dvirankis). Svoris: 7 lb.',
    visualDescription:
      'Dešiniajame ginklų stovelyje stovintis masyvus raižytas dvirankis kovos kirvis plačiais ašmenimis.',
    shopkeeperComment:
      '„Čia ne malkoms skaldyti! Bardišius skirtas tiems, kas turi lokio jėgą — kai toks nusileidžia, nelieka nei skydo, nei antpečio.“',
    whenToUse:
      'Barbarams (ypač dėl Brutal Critical su d12 kauliuku) ir stipriems kariams, siekiantiems maksimalios vieno smūgio galios.',
    sceneHotspot: {
      x: 91,
      y: 38,
      width: 7.5,
      height: 17,
      label: 'Bardišius',
      labelAlign: 'top',
    },
  },
  {
    id: 'greatsword',
    category: 'martial_melee',
    name: 'Dvirankis kalavijas',
    dndTerm: 'Greatsword',
    price: '50 auksinų (50 GP)',
    statsSummary: '2d6 slashing (Heavy, two-handed)',
    description:
      'Didelis vokiško tipo dvirankis kalavijas (Zweihänder pirmtakas), naudojamas rikiuotėms pralaužti.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 2d6 kertamoji (slashing) — didžiausia vidutinė žala tarp visų artimos kovos ginklų. Savybės: Heavy, Two-Handed. Svoris: 6 lb.',
    visualDescription:
      'Aukštas plieninis dvirankis kalavijas su plačia kryžmine garda ir graviruotu grioveliu, stovintis ginklų stovelyje dešinėje.',
    shopkeeperComment:
      '„Penkiasdešimt auksinių, bet plienas prūsiško lygio, lankstus ir neišskyla net atsitrenkęs į pikininkų ietis. Tikras milžinų kalavijas.“',
    whenToUse:
      'Kariams ir paladinams (ypač su Great Weapon Fighting stiliumi), norintiems stabilios ir milžiniškos dvirankio žalos.',
    sceneHotspot: {
      x: 79.8,
      y: 33,
      width: 4.4,
      height: 50,
      label: 'Dvirankis kalavijas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'halberd',
    category: 'martial_melee',
    name: 'Alebarda',
    dndTerm: 'Halberd',
    price: '20 auksinų (20 GP)',
    statsSummary: '1d10 slashing (Heavy, reach, two-handed)',
    description:
      'Pilies sargybinių ir sunkiųjų pėstininkų ginklas, jungiantis kirvį, ietį ir kablį raiteliui nuo žirgo nutraukti.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d10 kertamoji (slashing). Savybės: Heavy, Reach (10 ft pasiekiamumas), Two-Handed. Dera su Polearm Master. Svoris: 6 lb.',
    visualDescription:
      'Kairiajame ginklų stovelio krašte stovinti puošni alebarda su kirvio ašmenimis, ieties smaigaliu ir kabliu priešingoje pusėje.',
    shopkeeperComment:
      '„Pilies vartų sargas be alebardos — kaip žiemą be kailinių. Nori – duri, nori – kerti, o jei raitelis prajoja – kabliu žemėn nutrauki.“',
    whenToUse:
      'Priekinės linijos gynėjams, saugantiems siaurus koridorius, vartus ar burtininkus iš 10 pėdų atstumo.',
    sceneHotspot: {
      x: 75.8,
      y: 34,
      width: 4.2,
      height: 52,
      label: 'Alebarda',
      labelAlign: 'top',
    },
  },
  {
    id: 'lance',
    category: 'martial_melee',
    name: 'Raitelio ietis (Kopija)',
    dndTerm: 'Lance',
    price: '10 auksinų (10 GP)',
    statsSummary: '1d12 piercing (Reach, special)',
    description:
      'Ilga sunkioji kavalerijos ietis taraniniam smūgiui iš šuolio.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d12 duriamoji (piercing). Savybės: Reach (10 ft), Special: puoliant taikinį 5 ft atstumu patiriate Disadvantage; pėsčiomis reikia abiejų rankų, tačiau jojant ant žirgo kopija valdoma viena ranka (kita ranka galima laikyti skydą!). Svoris: 6 lb.',
    visualDescription:
      'Ilga kūginė uosinė raitelio kopija su rankos apsauga ir siauru plieniniu smaigaliu, laikoma prie sienos.',
    shopkeeperComment:
      '„Jei balne sėdi tvirtai ir turi žirgą iš arklidžių — kopija viena ranka, pavėza kita, ir joks priešas prieš tokį šuolį neišstovės.“',
    whenToUse:
      'Raiteliams (Cavalier, Paladin su Find Steed) kovojant ant žirgo atvirame lauke.',
  },
  {
    id: 'longsword',
    category: 'martial_melee',
    name: 'Pusantrinis kalavijas',
    dndTerm: 'Longsword',
    price: '15 auksinų (15 GP)',
    statsSummary: '1d8 slashing (Versatile 1d10)',
    description:
      'Pagrindinis XV a. bajoro ir riterio kalavijas kryžmine garda, valdomas viena arba abiem rankomis.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 kertamoji (slashing) viena ranka arba 1d10 abiem rankomis (Versatile). Svoris: 3 lb.',
    visualDescription:
      'Kairėje po prekystaliu atremtas tiesus dviašmenis kalavijas su kryžmine garda ir oda apvyniota rankena.',
    shopkeeperComment:
      '„Pusantrinis kalavijas — kiekvieno bajoro pasididžiavimas. Puikiai subalansuotas prie gardos, tad ranka nepavargsta net po ilgo mūšio.“',
    whenToUse:
      'Universalus pagrindinis ginklas kariams, paladinams ir kitiems kovotojams — tinka tiek su skydu, tiek dvirankiam smūgiui.',
    sceneHotspot: {
      x: 38.8,
      y: 74,
      width: 4.5,
      height: 24,
      label: 'Kalavijas',
      labelAlign: 'top',
    },
  },
  {
    id: 'maul',
    category: 'martial_melee',
    name: 'Sunkusis karo kūjis',
    dndTerm: 'Maul',
    price: '10 auksinų (10 GP)',
    statsSummary: '2d6 bludgeoning (Heavy, two-handed)',
    description:
      'Milžiniškas švininis arba geležinis dvirankis kūjis kuolams kalti ir šarvuotiems priešams triuškinti.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 2d6 traiškomoji (bludgeoning). Savybės: Heavy, Two-Handed. Itin efektyvus prieš šarvuotus priešus ir skeletus. Svoris: 10 lb.',
    visualDescription:
      'Aukštai dešinėje ant sienos pakabintas masyvus baltiškais raštais išraižytas geležinis dvirankis kūjis.',
    shopkeeperComment:
      '„Už dešimt auksinių gauni tikrą kalvio galią. Plokštinių šarvų kalavijas gali neįveikti, o šitas kūjis sulanksto ir geležį, ir kaulus po ja.“',
    whenToUse:
      'Stipriems kariams ir barbarams, norintiems pigaus, bet galingo 2d6 dvirankio traiškomojo ginklo.',
    sceneHotspot: {
      x: 79.5,
      y: 6,
      width: 8,
      height: 28,
      label: 'Karo kūjis',
      labelAlign: 'center',
    },
  },
  {
    id: 'morningstar',
    category: 'martial_melee',
    name: 'Morgenšternas (Dygliuota buožė)',
    dndTerm: 'Morningstar',
    price: '15 auksinų (15 GP)',
    statsSummary: '1d8 piercing',
    description:
      'Sunki buožė su geležiniais spygliais, permušanti ir grandininius šarvus, ir šalmus.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 duriamoji (piercing), vienarankis. Svoris: 4 lb.',
    visualDescription:
      'Tvirto uosio kotas su masyvia geležine galva, iš kurios į visas puses styro kalti plieniniai spygliai.',
    shopkeeperComment:
      '„Vokiečiai ją vadina ryto žvaigžde — tik tas, kas ją pamato iš arti, ryto dažnai nebepasitinka.“',
    whenToUse:
      'Vienarankis ginklas su duriamąja žala kariams su skydu, mėgstantiems sunkius, brutalaus stiliaus ginklus.',
    sceneHotspot: {
      x: 42.5,
      y: 74,
      width: 3.2,
      height: 24,
      label: 'Morgenšternas',
      labelAlign: 'center',
    },
  },
  {
    id: 'pike',
    category: 'martial_melee',
    name: 'Ilgoji pėstininko ietis (Pika)',
    dndTerm: 'Pike',
    price: '5 auksinai (5 GP)',
    statsSummary: '1d10 piercing (Heavy, reach, two-handed)',
    description:
      '4–5 metrų ilgio uosinė ietis gynybinei sienai prieš kavaleriją sudaryti.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d10 duriamoji (piercing). Savybės: Heavy, Reach (10 ft pasiekiamumas), Two-Handed. Pigiausias 1d10 Reach ginklas. Svoris: 18 lb.',
    visualDescription:
      'Itin ilgas uosinis kotas su siauru, kietu plieniniu keturbriauniu ietigaliu, skirtu sustabdyti raitelius.',
    shopkeeperComment:
      '„Tik penki auksinai, o raitelį laiko per keturis metrus nuo tavęs. Tik miško tankmėje su tokia neapsisuksi — ji atviro lauko ginklas.“',
    whenToUse:
      'Kai reikia pigaus dvirankio 1d10 Reach ginklo mūšiui atviroje vietovėje ar pilies gynyboje.',
  },
  {
    id: 'rapier',
    category: 'martial_melee',
    name: 'Končiaras (Estokas)',
    dndTerm: 'Rapier',
    price: '25 auksinai (25 GP)',
    statsSummary: '1d8 piercing (Finesse)',
    description:
      'XV a. rapyros dar nebuvo, tačiau LDK ir Lenkijoje naudotas končiaras (estoc) – ilgas, standus, trikampio ar keturkampio pjūvio duriamasis kalavijas be ašmenų, skirtas grandininiams šarvams ir plokščių tarpams pradurti.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 duriamoji (piercing). Savybės: Finesse (galima naudoti Dexterity vietoj Strength atakai ir žalai). Didžiausia vienarankio Finesse ginklo žala. Svoris: 2 lb.',
    visualDescription:
      'Siaura, itin kieta briaunota geležtė be pjovimo ašmenų su ilga rankena ir apsauginiais lankeliais.',
    shopkeeperComment:
      '„Lietuvos bajorai končiarą riša prie balno — kai kalavijas lūžta į šarvus, šita plieninė adata lengvai randa tarpą po pažastimi.“',
    whenToUse:
      'Vikriems kovotojams (Rogue, Bard, Dex Fighter, Swashbuckler), siekiantiems didžiausios 1d8 Finesse žalos.',
    sceneHotspot: {
      x: 90.2,
      y: 54.5,
      width: 2.3,
      height: 39,
      label: 'Končiaras',
      labelAlign: 'top',
    },
  },
  {
    id: 'scimitar',
    category: 'martial_melee',
    name: 'Totoriškas kardas / Kordas',
    dndTerm: 'Scimitar',
    price: '25 auksinai (25 GP)',
    statsSummary: '1d6 slashing (Finesse, light)',
    description:
      'Lenktas Vytauto totorių raitelių kardas (šablia) arba vienašmenis lenktas pėstininko kordas (falčionas).',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d6 kertamoji (slashing). Savybės: Finesse (galima naudoti Dexterity), Light (tinka kovai dviem ginklais — Two-Weapon Fighting). Svoris: 3 lb.',
    visualDescription:
      'Dešinėje po prekystaliu atremtas grakščiai išlenktas vienašmenis kardas su lenkta rankena.',
    shopkeeperComment:
      '„Totoriai nuo Vytauto laikų parodė, ką gali lenkta geležtė — pjauna kaip skustuvas ir skrieja lengviau už bet kokį tiesų kalaviją.“',
    whenToUse:
      'Vikriems kariams, druidams ir kovotojams dviem ginklais (Ranger, Rogue, Dex Fighter).',
    sceneHotspot: {
      x: 52.5,
      y: 74,
      width: 5.5,
      height: 24,
      label: 'Kardas',
      labelAlign: 'top',
    },
  },
  {
    id: 'shortsword',
    category: 'martial_melee',
    name: 'Trumpasis kalavijas / Kordas',
    dndTerm: 'Shortsword',
    price: '10 auksinų (10 GP)',
    statsSummary: '1d6 piercing (Finesse, light)',
    description:
      'Trumpas dviašmenis kalavijas arba ilgas kovinis peilis (Hauswehr / Kordas), populiarus tarp lankininkų ir miestiečių.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d6 duriamoji (piercing). Savybės: Finesse, Light (puikiai tinka kovai dviem rankomis ir vienuoliams — Monk weapon). Svoris: 2 lb.',
    visualDescription:
      'Kompaktiškas, vikrus dviašmenis kalavijas su paprasta plienine garda ir odinėmis makštimis.',
    shopkeeperComment:
      '„Pigiau už kardą, patogu nešioti prie diržo net mieste, o ankštame koridoriuje ar kovoje dviem ginklais — pats tas.“',
    whenToUse:
      'Vagims (Rogue), vienuoliams (Monk), lankininkams kaip atsarginis artimos kovos ginklas bei kovotojams dviem ginklais.',
    sceneHotspot: {
      x: 92.5,
      y: 54.5,
      width: 2.4,
      height: 39,
      label: 'Trumpasis kalavijas',
      labelAlign: 'center',
    },
  },
  {
    id: 'trident',
    category: 'martial_melee',
    name: 'Žeberklas (Trišakis)',
    dndTerm: 'Trident',
    price: '5 auksinai (5 GP)',
    statsSummary: '1d6 piercing (Thrown 20/60, versatile 1d8)',
    description:
      'Sunkus trišakis kovinis žeberklas, naudojamas pamario ir upių žvejų bei kovoje iš valčių.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d6 duriamoji (piercing) viena ranka arba 1d8 abiem (Versatile). Galima mesti 20/60 ft atstumu (Thrown). Be Disadvantage kovojant po vandeniu! Svoris: 4 lb.',
    visualDescription:
      'Dešiniajame stovelyje stovintis kietas trišakis ieties antgalis su dantytais šoniniais sparnais.',
    shopkeeperComment:
      '„Kuršių marių ir Nemuno žvejai žino — su žeberklu nei šamas nepabėgs, nei upės plėšikas prie valties nepriplauks.“',
    whenToUse:
      'Kovoms prie vandens, upių keltuose, valtyse ar po vandeniu (jokios povandeninės kovos nuobaudos).',
    sceneHotspot: {
      x: 87.5,
      y: 33,
      width: 3.5,
      height: 55,
      label: 'Žeberklas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'war-pick',
    category: 'martial_melee',
    name: 'Klevcas / Čekanas (Karo kirtiklis)',
    dndTerm: 'War pick',
    price: '5 auksinai (5 GP)',
    statsSummary: '1d8 piercing',
    description:
      'Lenkto paukščio snapo formos plieninis kirtiklis, skirtas pramušti riterių šalmams ir kirasoms.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 duriamoji (piercing), vienarankis. Pigiausias 1d8 vienarankis ginklas. Svoris: 2 lb.',
    visualDescription:
      'Dešinėje viršuje šalia karo kūjo ant sienos kabantis plieninis čekanas su aštriu lenktu snapu ir plaktuko galvute.',
    shopkeeperComment:
      '„Čekanas kainuoja tik penkis auksinius, bet pramuša net geriausią Ordino šalmą kaip kiaušinio lukštą.“',
    whenToUse:
      'Nebrangus, bet galingas 1d8 vienarankis ginklas su skydu, ypač tematiškai tinkantis prieš sunkiai šarvuotus priešus.',
    sceneHotspot: {
      x: 87.8,
      y: 6,
      width: 5.2,
      height: 29,
      label: 'Čekanas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'warhammer',
    category: 'martial_melee',
    name: 'Riteriškas karo plaktukas',
    dndTerm: 'Warhammer',
    price: '15 auksinų (15 GP)',
    statsSummary: '1d8 bludgeoning (Versatile 1d10)',
    description:
      'Plaktukas su dantyta galvute vienoje pusėje ir buku smaigaliu kitoje.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d8 traiškomoji (bludgeoning) viena ranka arba 1d10 abiem (Versatile). Svoris: 2 lb.',
    visualDescription:
      'Subalansuotas kovinis plaktukas geležimi kaustytu uosiniu kotu ir keturbriaune smūgine galvute.',
    shopkeeperComment:
      '„Jei nenori nešiotis milžiniško dvirankio kūjo, imk riterišką plaktuką — lengvas, patikimas ir vienodai gerai dirba tiek su skydu, tiek dviem rankom.“',
    whenToUse:
      'Kariams, paladinams ir dvasininkams, ieškantiems universalaus traiškomojo ginklo.',
    sceneHotspot: {
      x: 47.8,
      y: 75,
      width: 4.6,
      height: 24,
      label: 'Karo plaktukas',
      labelAlign: 'bottom',
    },
  },
  {
    id: 'whip',
    category: 'martial_melee',
    name: 'Odinis rimbas (Bizūnas)',
    dndTerm: 'Whip',
    price: '2 auksinai (2 GP)',
    statsSummary: '1d4 slashing (Finesse, reach)',
    description:
      'Iš kelių odos juostų supintas ilgas rimbas su įpintais švino gabalėliais gale.',
    mechanicalRule:
      'Kariškasis artimos kovos ginklas (Martial Melee). Žala: 1d4 kertamoji (slashing). Savybės: Finesse, Reach (10 ft pasiekiamumas) — vienintelis vienarankis Finesse + Reach ginklas D&D 5e! Svoris: 3 lb.',
    visualDescription:
      'Tamsios virintos odos pintas bizūnas su medine rankena ir metaliniais galiukais.',
    shopkeeperComment:
      '„Žala nedidelė, bet pasieki per dešimt pėdų viena ranka — vagis su Sneak Attack ar paladinas su Smite moka iš bizūno stebuklus padaryti.“',
    whenToUse:
      'Vikriems kovotojams (Rogue, Paladin, Kensei Monk), norintiems pasiekti priešus per 10 pėdų viena ranka.',
  },

  // =========================================================================
  // 4. TOLIMOSIOS KOVOS GINKLAI (Ranged Weapons — 9 prek.)
  // =========================================================================
  {
    id: 'crossbow-light',
    category: 'ranged',
    name: 'Lengvasis arbaletas (kusza)',
    dndTerm: 'Crossbow, light',
    price: '25 auksinai (25 GP)',
    statsSummary: '1d8 piercing (Ammo 80/320, loading, two-handed)',
    description:
      'Arbaletas su raginiu ar klijuoto medžio lanku, užtaisomas įremiant koją į kilpą ir traukiant diržo kabliu.',
    mechanicalRule:
      'Paprastasis tolimosios kovos ginklas (Simple Ranged). Žala: 1d8 duriamoji (piercing). Nuotolis: 80/320 ft. Savybės: Ammunition (reikia boltų), Loading (1 šūvis per veiksmą be Crossbow Expert), Two-Handed. Svoris: 5 lb.',
    visualDescription:
      'Uosinis arbaleto apsodas su plienine kojos kilpa priekyje ir suklijuotu raginiu lanku.',
    shopkeeperComment:
      '„Kusza gera tuo, kad net ir menkesnio sudėjimo keliautojas ar burtininkas išmoksta taikliai šauti per vieną popietę.“',
    whenToUse:
      'Burtininkams, vagims ir keliautojams (kuriems pakanka Simple Weapons įgūdžio), norintiems galingo tolimojo šūvio.',
  },
  {
    id: 'dart',
    category: 'ranged',
    name: 'Svaidomasis smiginys (Pliumbata)',
    dndTerm: 'Dart',
    price: '5 denarai (5 CP)',
    statsSummary: '1d4 piercing (Finesse, thrown 20/60)',
    description:
      'Sunki trumpa strėlytė su švino svareliu, mėtoma ranka.',
    mechanicalRule:
      'Paprastasis tolimosios kovos ginklas (Simple Ranged). Žala: 1d4 duriamoji (piercing). Savybės: Finesse (Str arba Dex), Thrown (20/60 ft). Skaitosi Ranged weapon — veikia su Sharpshooter ir Archery stiliumi! Svoris: 1/4 lb.',
    visualDescription:
      'Keli trumpi geležiniai smiginiai su švino svareliu viduryje ir žąsies plunksnomis gale.',
    shopkeeperComment:
      '„Penki denarai už vienetą — už vieną grašį susikrausi pilną diržą, o skrenda tyliai ir klastingai.“',
    whenToUse:
      'Vienuoliams, vagims ir žvalgams kaip itin pigus, lengvas ir greitai mėtomas tolimosios kovos ginklas.',
  },
  {
    id: 'shortbow',
    category: 'ranged',
    name: 'Medžioklinis / Sudėtinis lankas',
    dndTerm: 'Shortbow',
    price: '25 auksinai (25 GP)',
    statsSummary: '1d6 piercing (Ammo 80/320, two-handed)',
    description:
      'Iš uosio ar guobos išdrožtas vietinis lankas arba trumpas totoriškas raginis raitelio lankas.',
    mechanicalRule:
      'Paprastasis tolimosios kovos ginklas (Simple Ranged). Žala: 1d6 duriamoji (piercing). Nuotolis: 80/320 ft. Savybės: Ammunition, Two-Handed (neturi Heavy — tinka mažoms rasėms ir jojant!). Svoris: 2 lb.',
    visualDescription:
      'Kompaktiškas lenktas uosio lankas su kanapine timpa, atremtas dešinėje esančioje statinėje.',
    shopkeeperComment:
      '„Girių tankmėje ir nuo žemaituko nugaros trumpas lankas daug patogesnis už milžinišką kukmedžio lanką.“',
    whenToUse:
      'Vagims, žvalgams, mažo ūgio veikėjams ir raiteliams greitam šaudymui be Loading apribojimo.',
  },
  {
    id: 'sling',
    category: 'ranged',
    name: 'Odinė svaidyklė',
    dndTerm: 'Sling',
    price: '1 grašis (1 SP)',
    statsSummary: '1d4 bludgeoning (Ammo 30/120)',
    description:
      'Piemenų ir lengvųjų pėstininkų odinė kilpa akmenims svaidyti.',
    mechanicalRule:
      'Paprastasis tolimosios kovos ginklas (Simple Ranged). Žala: 1d4 traiškomoji (bludgeoning). Nuotolis: 30/120 ft. Savybės: Ammunition (švinukai arba paprasti upės akmenukai). Galima naudoti viena ranka! Dera su Magic Stone cantrip.',
    visualDescription:
      'Tvirta minkštos jaučio odos kilpa su dviem pintomis virvelėmis.',
    shopkeeperComment:
      '„Vienas grašis, telpa bet kurioje kišenėje, o amunicijos pilna palei kiekvieną kelią.“',
    whenToUse:
      'Kaip nesveriantis atsarginis tolimojo nuotolio ginklas arba druidams kartu su Magic Stone burtu.',
  },
  {
    id: 'blowgun',
    category: 'ranged',
    name: 'Pučiamasis vamzdelis',
    dndTerm: 'Blowgun',
    price: '10 auksinų (10 GP)',
    statsSummary: '1 piercing (Ammo 25/100, loading)',
    description:
      'Tuščiaviduris nendrės ar šeivamedžio vamzdelis užnuodytiems spygliams pūsti.',
    mechanicalRule:
      'Kariškasis tolimosios kovos ginklas (Martial Ranged). Žala: 1 (+ Dex mod) duriamoji (piercing). Nuotolis: 25/100 ft. Savybės: Ammunition (adatos), Loading. Idealiai tinka nuodams pristatyti tyliai iš pasalos. Svoris: 1 lb.',
    visualDescription:
      'Šlifuotas tamsinto šeivamedžio vamzdelis su žalvario žiedeliais galuose.',
    shopkeeperComment:
      '„Pats spyglys vos įdurs, bet jei pas žiniuonį Gedvydą gausi angies tepalo — priešas parkris nė nesupratęs, iš kur atskriejo.“',
    whenToUse:
      'Tylioms pasaloms su nuodais arba vagims, atliekantiems Sneak Attack iš slėptuvės.',
  },
  {
    id: 'crossbow-hand',
    category: 'ranged',
    name: 'Vienarankis arbaletas',
    dndTerm: 'Crossbow, hand',
    price: '75 auksinai (75 GP)',
    statsSummary: '1d6 piercing (Ammo 30/120, light, loading)',
    description:
      'Retas, sudėtingos mechanikos mažas metalinis arbaletas, kurį galima paslėpti po apsiaustu.',
    mechanicalRule:
      'Kariškasis tolimosios kovos ginklas (Martial Ranged). Žala: 1d6 duriamoji (piercing). Nuotolis: 30/120 ft. Savybės: Ammunition, Light, Loading. Su Crossbow Expert feat leidžia šauti papildomą kartą kaip Bonus Action! Svoris: 3 lb.',
    visualDescription:
      'Smulkaus kalvio darbo plieninis arbaletėlis su riešuto spynelės mechanizmu, laikomas po prekystaliu.',
    shopkeeperComment:
      '„Brangus žaisliukas — septyniasdešimt penki auksinai, nes spyruokles ir dantračius tenka dildyti savaitę. Bet po apsiaustu niekas jo nepastebės.“',
    whenToUse:
      'Šnipams, bardams ir kariams su Crossbow Expert feat greitam kovos stiliui iš arti.',
  },
  {
    id: 'crossbow-heavy',
    category: 'ranged',
    name: 'Sunkusis pilies arbaletas',
    dndTerm: 'Crossbow, heavy',
    price: '50 auksinų (50 GP)',
    statsSummary: '1d10 piercing (Ammo 100/400, heavy, loading, two-handed)',
    description:
      'Galingas arbaletas su storu plieniniu lanku, kuriam įtempti naudojamas krumpliaratinis suktuvas (vinda arba ožio koja).',
    mechanicalRule:
      'Kariškasis tolimosios kovos ginklas (Martial Ranged). Žala: 1d10 duriamoji (piercing) — didžiausia bazinė tolimųjų ginklų žala. Nuotolis: 100/400 ft. Savybės: Ammunition, Heavy, Loading, Two-Handed. Svoris: 18 lb.',
    visualDescription:
      'Masyvus ąžuolinis apsodas su storu kaltu plieno lanku ir geležine vinda užtaisymui.',
    shopkeeperComment:
      '„Šito bolto nesulaiko nė plokštinė kirasa per šimtą žingsnių. Užtaisyti užtrunka, bet kai šauni — taikinys pajunta.“',
    whenToUse:
      'Pilies gynybai, pasalai iš didelio atstumo arba kovotojams su Crossbow Expert feat.',
  },
  {
    id: 'longbow',
    category: 'ranged',
    name: 'Kukmedžio didysis lankas',
    dndTerm: 'Longbow',
    price: '50 auksinų (50 GP)',
    statsSummary: '1d8 piercing (Ammo 150/600, heavy, two-handed)',
    description:
      'Žmogaus ūgio lankas iš kukmedžio (cisos), kurio miškai augo Prūsijoje ir Karpatuose.',
    mechanicalRule:
      'Kariškasis tolimosios kovos ginklas (Martial Ranged). Žala: 1d8 duriamoji (piercing). Nuotolis: 150/600 ft (didžiausias nuotolis žaidime!). Savybės: Ammunition, Heavy, Two-Handed (jokio Loading — galima šauti kelis kartus per ėjimą su Extra Attack). Svoris: 2 lb.',
    visualDescription:
      'Dešiniajame kampe statinėje stovintys aukšti, šviesiai rausvo kukmedžio lankai su raginiais antgaliais.',
    shopkeeperComment:
      '„Tikras Prūsijos kukmedis — iš šešių šimtų pėdų pasiekia priešo stovyklą, o gera ranka paleidžia dvi ar tris strėles kol kryžiuotis spėja žingsnį žengti.“',
    whenToUse:
      'Pagrindinis ginklas lankininkams (Ranger, Fighter) kovai iš didelio atstumo atvirose vietovėse.',
    sceneHotspot: {
      x: 95,
      y: 52,
      width: 5,
      height: 44,
      label: 'Didysis lankas',
      labelAlign: 'bottom',
      labelHAlign: 'right',
    },
  },
  {
    id: 'net',
    category: 'ranged',
    name: 'Kovinis / Medžioklinis tinklas',
    dndTerm: 'Net',
    price: '1 auksinas (1 GP)',
    statsSummary: 'Special (Thrown 5/15)',
    description:
      'Kanapinis tinklas su švino svareliais kraštuose, skirtas žvėrims ar priešams supančioti.',
    mechanicalRule:
      'Kariškasis tolimosios kovos ginklas (Martial Ranged). Nuotolis: 5/15 ft. Pataikius į Large arba mažesnį padarą, jis tampa Restrained (sukaustytas: greitis 0, atakos prieš jį turi Advantage, jo atakos — Disadvantage). Išsilaisvinimas: Action + DC 10 Strength arba 5 slashing žalos tinklui (AC 10). Svoris: 3 lb.',
    visualDescription:
      'Dešiniajame viršutiniame kampe ant kablio pakabintas storas kanapinis tinklas su švininiais svareliais.',
    shopkeeperComment:
      '„Už vieną auksiną gali gyvą belaisvį paimti arba bėgantį plėšiką ant žemės parblokšti. O tavo draugams liks tik lengvas darbas!“',
    whenToUse:
      'Kai norite sučiupti priešą gyvą, sustabdyti greitą žvėrį arba suteikti visai komandai Advantage prieš pavojingą taikinį.',
    sceneHotspot: {
      x: 93.2,
      y: 6,
      width: 6.8,
      height: 31,
      label: 'Tinklas',
      labelAlign: 'center',
      labelHAlign: 'right',
    },
  },

  // =========================================================================
  // 5. MAGIŠKI GINKLAI IR RELIKVIJOS (Magic Weapons — 12 prek.)
  // =========================================================================
  // --- 4 švytintys ginklai vitrinoje už kalvio nugaros ---
  {
    id: 'magic-bangosis-scimitar',
    category: 'magic_weapons',
    subGroup: 'Švytinčios kalvės relikvijos (vitrinoje už kalvio)',
    name: 'Bangošio mėnesienos kardas',
    dndTerm: 'Scimitar +1 (Moonlit Wave)',
    price: '600 auksinų (600 GP)',
    statsSummary: '1d6+1 slashing · +1 ataka/žala · Švyti 15/15 ft · 1×/SR +1d6 cold',
    rarity: 'Uncommon (Retokas)',
    attunement: true,
    isMagic: true,
    description:
      'Viršutinėje švytinčioje lentynoje gulintis lenktas kuršių pajūrio kardas, kurio pliene įkaltos žydrai rusenančios bangų ir mėnulio runos.',
    mechanicalRule:
      'Magiškas ginklas (Scimitar, Finesse, Light). Retumas: Uncommon (Reikia Attunement). Suteikia +1 prie atakos ir žalos metimų bei skaitosi magiškas. Ištrauktas tamsoje skleidžia melsvą mėnesienos šviesą (15 ft Bright Light + 15 ft Dim Light). Kartą per Trumpą poilsį (1×/Short Rest) kaip Bonus Action gali sužadinti jūros vėją: kitas pataikytas smūgis šį ėjimą padaro papildomus +1d6 šalčio (cold) žalos ir nustumia taikinį 5 ft atgal. Kardas niekada nenuskęsta vandenyje.',
    visualDescription:
      'Viršutinėje vitrinos lentynoje už kalvio Tautvilo mėlyna runų šviesa tviskantis lenktas kardas su puošniu gardos lankeliu.',
    shopkeeperComment:
      '„Atplukdė jį vienas kuršių jūrininkas po audros ties Palanga. Kai ištrauki naktį — šviečia lyg pilnatis ant marių, o kerta lengvai kaip jūros vėjas.“',
    whenToUse:
      'Vikriems kovotojams (Rogue, Ranger, Bard, Dex Fighter) 3–6 lygyje, kovojantiems tamsoje ir prieš antgamtinius priešus.',
    sceneHotspot: {
      x: 59,
      y: 23,
      width: 12,
      height: 5.8,
      label: 'Bangošio kardas (+1)',
      labelAlign: 'top',
      glowColor: 'cyan',
    },
  },
  {
    id: 'magic-ziemgalio-frost-sword',
    category: 'magic_weapons',
    subGroup: 'Švytinčios kalvės relikvijos (vitrinoje už kalvio)',
    name: 'Žiemgalio šerkšno kalavijas',
    dndTerm: 'Frost-Runed Longsword +1',
    price: '2 000 auksinų (2 000 GP)',
    statsSummary: '1d8+1 slashing + 1d6 cold · Resistance: Cold',
    rarity: 'Rare (Retas)',
    attunement: true,
    isMagic: true,
    description:
      'Antroje lentynoje žėrintis šiaurietiškas pusantrinis kalavijas, grūdintas žiemos saulėgrįžos lede ir išraižytas sidabrinėmis šerkšno runomis.',
    mechanicalRule:
      'Magiškas ginklas (Longsword, Versatile 1d10). Retumas: Rare (Reikia Attunement). Suteikia +1 prie atakos ir žalos metimų bei papildomą +1d6 šalčio (cold) žalą kiekvienu pataikytu smūgiu. Kol laikote kalaviją, turite atsparumą šalčio žalai (Resistance to Cold damage) ir esate apsaugoti nuo ekstremalaus gamtinio šalčio. Kartą per Trumpą poilsį (1×/Short Rest) ištraukdami ar mostelėdami galite užgesinti visas nemagiškas liepsnas 30 ft spinduliu. Šaltą naktį geležtė skleidžia blausią 10 ft melsvą šviesą.',
    visualDescription:
      'Antroje vitrinos lentynoje už kalvio nugaros gulintis tiesus dviašmenis kalavijas su žėrinčiomis šviesiai mėlynomis runomis per visą geležtę.',
    shopkeeperComment:
      '„Šitas geležtės vėsą pajunti per delną net karščiausią vasaros dieną. Žemaičių žiemą ar prieš ugnies pabaisas — geresnio kalavijo visoje LDK nerasi.“',
    whenToUse:
      'Kariams ir paladinams 5–10 lygyje — didžiulė nuolatinė +1d6 šalčio žala ir gynyba nuo šalčio.',
    sceneHotspot: {
      x: 59,
      y: 29,
      width: 12,
      height: 5.8,
      label: 'Šerkšno kalavijas',
      labelAlign: 'bottom',
      glowColor: 'cyan',
    },
  },
  {
    id: 'magic-perkuno-kujis',
    category: 'magic_weapons',
    subGroup: 'Švytinčios kalvės relikvijos (vitrinoje už kalvio)',
    name: 'Perkūno kūjis „Griaustinis“',
    dndTerm: 'Flame-Forged Thunder Warhammer +2',
    price: '4 500 auksinų (4 500 GP)',
    statsSummary: '1d8+2 bludgeoning + 1d6 fire · 3 įkr. (+2d6 thunder, Prone)',
    rarity: 'Rare / Very Rare (Labai retas)',
    attunement: true,
    isMagic: true,
    description:
      'Kalvės pasididžiavimas — ugninėmis runomis liepsnojantis masyvus karo kūjis, nukaltas iš dangaus geležies (meteorito) ir pašventintas žaibo paliestame ąžuole.',
    mechanicalRule:
      'Magiškas ginklas (Warhammer, Versatile 1d10). Retumas: Rare–Very Rare (Reikia Attunement). Suteikia +2 prie atakos ir žalos metimų ir kiekvienu smūgiu prideda +1d6 ugnies (fire) žalos (žėruojantys žaizdro runų grioveliai šviečia 15 ft Dim Light). Kūjis turi 3 įkrovimus (atsistato 1d3 auštant): pataikę galite išleisti 1 įkrovimą, kad sukeltumėte Perkūno trenksmą — papildomi +2d6 griaustinio (thunder) žalos, garsas girdimas už 300 ft, o taikinys privalo išmesti DC 15 Strength gelbėjimosi metimą arba yra nustumiamas 10 ft ir parverčiamas (Prone).',
    visualDescription:
      'Trečioje vitrinos lentynoje ryškia ugnine oranžine šviesa degantis sunkus runomis išraižytas kūjis — būtent į jį ranka rodo kalvis Tautvilas.',
    shopkeeperComment:
      '„Štai mano gyvenimo darbas! Geležis rasta po perkūnijos sudegusio ąžuolo šaknyse. Kai trenki visu smarkumu — žemė sudreba, o kibirkštys krinta lyg iš paties Perkūno vežimo.“',
    whenToUse:
      'Aukštesnio lygio (7+ lygio) kariams, paladinams, barbarams ar Audros dvasininkams (Tempest Cleric), siekiantiems legendinės galios ginklo.',
    sceneHotspot: {
      x: 60,
      y: 37.5,
      width: 10.5,
      height: 11.5,
      label: 'Perkūno kūjis (+2)',
      labelAlign: 'top',
      glowColor: 'orange',
    },
  },
  {
    id: 'magic-pelkiu-geluonis',
    category: 'magic_weapons',
    subGroup: 'Švytinčios kalvės relikvijos (vitrinoje už kalvio)',
    name: 'Pelkių geluonis',
    dndTerm: 'Venom-Runed Dagger +1',
    price: '450 auksinų (450 GP)',
    statsSummary: '1d4+1 piercing · 1×/LR +2d6 poison (DC 13 Con, Poisoned)',
    rarity: 'Uncommon (Retokas)',
    attunement: true,
    isMagic: true,
    description:
      'Apatinėje lentynoje smaragdine žalia šviesa tviskantis baltiškas durklas su žaliu gintaro akmeniu gardos viduryje, užgrūdintas pelkių žalčių ir nuodingų šaknų nuovire.',
    mechanicalRule:
      'Magiškas ginklas (Dagger, Finesse, Light, Thrown 20/60). Retumas: Uncommon (Reikia Attunement). Suteikia +1 prie atakos ir žalos metimų. Kartą per Ilgą poilsį (1×/Long Rest) kaip Bonus Action galite sukaupti žalius nuodus ant ašmenų (laikosi 1 min. arba iki pirmo pataikymo): pataikytas taikinys patiria papildomus +2d6 nuodų (poison) žalos ir turi išmesti DC 13 Constitution gelbėjimosi metimą arba tampa apnuodytas (Poisoned) 1 minutei. Be to, durklo akis ima ryškiau žaliai švytėti, jei 30 ft spinduliu yra nuodų arba nuodingų padarų.',
    visualDescription:
      'Apatinėje vitrinos lentynoje ryškiai žaliai švytintis durklas su žaliu brangakmeniu rankenos kryžmoje.',
    shopkeeperComment:
      '„Žaltys nepuola pirmas, bet jei jau įkanda — blogai tam, kas jį supykdė. Ir dar pravers prie stalo: jei taurėje nuodai, šitas durklas prie diržo sušvis kaip jonvabalis.“',
    whenToUse:
      'Vagims (Rogue), žvalgams ir šnipams tiek kovai iš pasalos, tiek nuodų aptikimui pavojingose puotose ar pelkėse.',
    sceneHotspot: {
      x: 60,
      y: 53.5,
      width: 11,
      height: 8.2,
      label: 'Pelkių geluonis (+1)',
      labelAlign: 'top',
      labelHAlign: 'left',
      glowColor: 'emerald',
    },
  },

  // --- Standartiniai 5e magiški ginklai ir kalvės užsakymai (DMG / XGtE) ---
  {
    id: 'magic-silvered-weapon',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Pasidabruotas ginklas (arba 10 strėlių)',
    dndTerm: 'Silvered Weapon (PHB p. 148)',
    price: '+100 auksinų (+100 GP prie ginklo)',
    statsSummary: 'Įveikia atsparumą nemagiškiems/nepasidabruotiems ginklams',
    rarity: 'Specialus apdirbimas (Be Attunement)',
    attunement: false,
    isMagic: true,
    description:
      'Bet kuris jūsų pasirinktas ginklas arba 10 strėlių/boltų, kurį kalvis Tautvilas padengia plonu, karščiu įkalto gryno sidabro sluoksniu.',
    mechanicalRule:
      'Oficiali PHB p. 148 taisyklė: kaina = bazinė ginklo kaina + 100 GP (darbas trunka 1 dieną). Neskaitomas magišku, bet visiškai įveikia vilkolakių (lycanthropes), velnių (devils), kai kurių numirėlių ir Žemaitijos nakties pabaisų atsparumą ar imunitetą nemagiškiems, nepasidabruotiems ginklams.',
    visualDescription:
      'Blyškia sidabrine juostele palei pjovimo briauną tviskantis plienas, neprarandantis aštrumo.',
    shopkeeperComment:
      '„Kai giriose pasigirsta vilkų staugimas pilnatyje, paprasta geležis tik kailį pakutena. Šimtas auksinių už sidabrą gali išgelbėti gyvybę.“',
    whenToUse:
      'Būtina 2–5 lygio grupei, kol dar neturite tikrų +1 magiškų ginklų, ypač prieš vilkolakius ir šmėklas.',
  },
  {
    id: 'magic-moon-touched',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Mėnulio paliestas ginklas (bet koks kalavijas ar kirvis)',
    dndTerm: 'Moon-Touched Weapon (XGtE p. 138)',
    price: '100 auksinų (100 GP) + bazinio ginklo kaina',
    statsSummary: 'Magiška žala · Švyti 15 ft bright / 15 ft dim',
    rarity: 'Common (Įprastas magiškas)',
    attunement: false,
    isMagic: true,
    description:
      'Per pilnatį šventintu vandeniu užgrūdintas ginklas, tamsoje švelniai šviečiantis sidabrine mėnesiena.',
    mechanicalRule:
      'Common Magic Item (XGtE p. 138), nereikia Attunement. Nors nesuteikia +1 premijos, ginklas SKAITOSI MAGIŠKAS (įveikia bet kokį atsparumą nemagiškiems ginklams!). Tamsoje ištrauktas skleidžia 15 ft ryškią (Bright) ir dar 15 ft blausią (Dim) šviesą — nereikia fakelo.',
    visualDescription:
      'Tarsi rasos lašais apšerkšnijęs plienas su sidabriniu pusmėnulio ženklu prie rankenos.',
    shopkeeperComment:
      '„Pigiausias tikrai magiškas ginklas! Rankos laisvos — nereikia nė deglų, o šmėklos ir kaukai tokios geležtės bijo kaip ugnies.“',
    whenToUse:
      'Puikus pirmasis magiškas ginklas 2–4 lygio veikėjams be tamsregystės (Darkvision) arba kovojantiems su dvasiomis.',
  },
  {
    id: 'magic-weapon-plus-1',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Meistro užkerėtas ginklas +1 (pasirinktinis)',
    dndTerm: 'Weapon, +1 (DMG p. 213)',
    price: '500 auksinų (500 GP) + bazinio ginklo kaina',
    statsSummary: '+1 ataka ir žala · Magiškas ginklas',
    rarity: 'Uncommon (Retokas)',
    attunement: false,
    isMagic: true,
    description:
      'Užsakomasis bet kurio tipo ginklas (kalavijas, kirvis, lankas, ietis ar kūjis), kalvio ir žiniuonio bendru darbu sužymėtas baltiškomis tvirtumo runomis.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 213), nereikia Attunement! Suteikia nuolatinį +1 bonusą prie visų atakos ir žalos metimų, padaro ginklą magišku (įveikia nemagiškos žalos atsparumą) ir atspariu rūdims bei lūžimui. Užsakymo trukmė: 1–2 savaitės.',
    visualDescription:
      'Nepriekaištingo balanso, tamsinto Damasko rašto plienas su subtiliomis aukso ar žalvario runomis.',
    shopkeeperComment:
      '„Jokių įmantrybių, jokio burtų derinimo — tik grynas meistro plienas ir tvirtos runos, kurios niekada nepaves.“',
    whenToUse:
      'Klasikinis, patikimas 4–7 lygio pagerinimas bet kuriai klasei — neužima Attunement vietos!',
  },
  {
    id: 'magic-weapon-of-warning',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Sargo / Įspėjantis ginklas',
    dndTerm: 'Weapon of Warning (DMG p. 213)',
    price: '650 auksinų (650 GP) + bazinio ginklo kaina',
    statsSummary: 'Advantage Initiative · Negalite būti Surprised (30 ft)',
    rarity: 'Uncommon (Retokas)',
    attunement: true,
    isMagic: true,
    description:
      'Žvalgų ir kunigaikščio asmens sargybinių vertinamas ginklas, kuris tyliai suvibruoja ir pašnabžda, kai miško tamsoje tyko pasala.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 213), reikia Attunement. Kol ginklas su jumis: turite pranašumą (Advantage) Iniciatyvos metimams; nei jūs, nei jūsų bendražygiai 30 ft spinduliu negalite būti užklupti netikėtai (Surprised), kol nesate be sąmonės; kilus kovai ginklas akimirksniu pažadina jus ir draugus iš nemagiško miego. Skaitosi magiškas.',
    visualDescription:
      'Ant rankenos išraižyta pelėdos akis, kuri pajutus pavojų vos juntamai sušyla delne.',
    shopkeeperComment:
      '„Žemaitijos giriose pasala tyko už kiekvieno kelmo. Su šituo ginklu prie šono niekas tavęs miegantį neužklups.“',
    whenToUse:
      'Vienas geriausių Uncommon ginklų visai grupei — apsaugo visą komandą nuo mirtinų pasalų nakties stovyklose.',
  },
  {
    id: 'magic-weapon-plus-2',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Kunigaikščio kalimo ginklas +2 (pasirinktinis)',
    dndTerm: 'Weapon, +2 (DMG p. 213)',
    price: '2 500 auksinų (2 500 GP) + bazinio ginklo kaina',
    statsSummary: '+2 ataka ir žala · Magiškas ginklas',
    rarity: 'Rare (Retas)',
    attunement: false,
    isMagic: true,
    description:
      'Reto meistro darbo ginklas, kaldinamas iš keliasdešimt kartų perlenkto plieno su sidabro bei gintaro intarpais.',
    mechanicalRule:
      'Rare Magic Item (DMG p. 213), nereikia Attunement! Suteikia +2 prie visų atakos ir žalos metimų. Idealu aukštesnio lygio kariams, kurių Attunement vietos jau užimtos kitais artefaktais. Gaminamas tik pagal individualų užsakymą.',
    visualDescription:
      'Veidrodinio blizgesio plienas su smulkiais baltiškais žalčių ir žvaigždžių ornamentais.',
    shopkeeperComment:
      '„Tokius ginklus nešioja tik didieji bajorai ir kunigaikščio pulkininkai. Kalsiu tik tada, jei atsivesi ir žiniuonį runoms įkalbėti.“',
    whenToUse:
      '7–12 lygio pagrindinis ginklas, ženkliai padidinantis pataikymo tikimybę prieš stipriai šarvuotus priešus.',
  },
  {
    id: 'magic-flame-tongue',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Gabijos liepsnos kalavijas',
    dndTerm: 'Flame Tongue (DMG p. 170)',
    price: '4 000 auksinų (4 000 GP)',
    statsSummary: 'Bonus Action: +2d6 fire · Šviesa 40/40 ft',
    rarity: 'Rare (Retas)',
    attunement: true,
    isMagic: true,
    description:
      'Ugnies deivės Gabijos ženklais paženklintas kalavijas (Longsword, Greatsword arba Shortsword), kurio ašmenys ištariant slaptą žodį apsipila gyva liepsna.',
    mechanicalRule:
      'Rare Magic Item (DMG p. 170), reikia Attunement. Galite naudoti Bonus Action, kad ištartumėte komandos žodį ir uždegtumėte geležtę: ji skleidžia 40 ft Bright Light + 40 ft Dim Light ir prideda milžiniškus +2d6 ugnies (fire) žalos KIEKVIENAM pataikytam smūgiui! Liepsna dega kol vėl naudojate Bonus Action, paleidžiate arba įkišate kalaviją į makštis.',
    visualDescription:
      'Tamsinto plieno kalavijas su varine ugnies žiedų garda — ramybės būsenoje tik šiltas, o pažadintas liepsnoja auksu.',
    shopkeeperComment:
      '„Gabijos ugnis šildo namus, bet priešui ji negailestinga. Jei smogi du ar tris kartus per akimirką — joks trolis ar pelkių pabaisa neišgyvens.“',
    whenToUse:
      'Kariams su daug atakų (Fighter su Extra Attack / Action Surge) — vienas didžiausią žalą darančių Rare ginklų D&D 5e!',
  },
  {
    id: 'magic-shield-armor-plus-1',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Užkerėtas skydas +1 arba šarvai +1',
    dndTerm: 'Shield +1 (Uncommon) / Armor +1 (Rare)',
    price: 'Skydas +1: 600 GP · Šarvai +1: 1 500 GP + šarvų kaina',
    statsSummary: 'Skydas: +3 AC · Šarvai: +1 papildomas AC (Be Attunement)',
    rarity: 'Uncommon (Skydas) / Rare (Šarvai)',
    attunement: false,
    isMagic: true,
    description:
      'Runomis sustiprinta baltiška pavėza arba bet kokie kalvės šarvai, nuo kurių strėlės ir ašmenys atšoka lyg nuo granito.',
    mechanicalRule:
      'DMG p. 152, 200 — NEREIKIA Attunement! Skydas +1 suteikia +3 AC vietoj įprasto +2 AC (Uncommon, 600 GP). Šarvai +1 suteikia +1 papildomą AC prie pasirinktų šarvų bazės (Rare, 1 500 GP + bazinių šarvų kaina). Abiejuose negenda metalas ir jie atsparūs korozijai (pvz., Rust Monster).',
    visualDescription:
      'Pavėza su sidabru inkrustuotu umbonu arba plieniniai šarvai, kurių kraštai puošti subtiliomis apsaugos runomis.',
    shopkeeperComment:
      '„Geras kalavijas laimi kovą, o geras šarvas leidžia sulaukti rytojaus. Užkerėta pavėza — geriausia dovana, kokią karys gali sau pasidaryti.“',
    whenToUse:
      'Priekinės linijos gynėjams (Tank), norintiems pakelti AC neužimant Attunement vietos.',
    sceneHotspot: {
      x: 1.5,
      y: 62,
      width: 9.8,
      height: 36,
      label: 'Užkerėtas skydas +1',
      labelAlign: 'center',
      labelHAlign: 'left',
      glowColor: 'amber',
    },
  },
  {
    id: 'magic-adamantine-armor',
    category: 'magic_weapons',
    subGroup: 'Kalvės užsakymai ir 5e magiškų ginklų kainoraštis (DMG / XGtE)',
    name: 'Adamantino (dangaus geležies) šarvai',
    dndTerm: 'Adamantine Armor (DMG p. 150)',
    price: '+500 auksinų (+500 GP prie vidutinių ar sunkiųjų šarvų)',
    statsSummary: 'Kritiniai smūgiai (Critical Hits) virsta paprastais smūgiais!',
    rarity: 'Uncommon (Retokas)',
    attunement: false,
    isMagic: true,
    description:
      'Vidutiniai arba sunkieji metaliniai šarvai (išskyrus Hide), sustiprinti neįtikėtinai kietu tamsiu dangaus geležies (adamantino) lydiniu.',
    mechanicalRule:
      'Uncommon Magic Item (DMG p. 150), nereikia Attunement! Kaina = bazinių šarvų kaina + 500 GP. Kol dėvite šiuos šarvus, bet koks kritinis smūgis (Critical Hit, pvz., priešo Natural 20), nukreiptas į jus, virsta paprastu smūgiu (jokių dvigubų žalos kauliukų!).',
    visualDescription:
      'Tamsiai melsvo, beveik juodo atspalvio plieno plokštės, kuriose nė žymės nepalieka net sunkiausias kirvis.',
    shopkeeperComment:
      '„Net geriausią riterį gali pražudyti vienas nelaimingas smūgis į šarvo sujungimą. Su dangaus geležimi to nebus — priešo sėkmė atšoks kaip žirnis nuo sienos.“',
    whenToUse:
      'Vienas vertingiausių pirkinių žaidime bet kuriam vidutinius ar sunkiuosius šarvus dėvinčiam kariui, paladinui ar dvasininkui.',
  },
];
