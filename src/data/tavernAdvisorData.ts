import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

// =========================================================================
// 1. SMUKLININKAS BUTIGEIDIS — PATARIMAI PAGAL LYGĮ IR KLASĘ
// =========================================================================
export function getTavernKeeperAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  const isMartialFrontliner =
    classId === 'Fighter' ||
    classId === 'Paladin' ||
    classId === 'Barbarian' ||
    classId === 'Monk';
  const isScout = classId === 'Ranger' || classId === 'Rogue' || classId === 'Druid';
  const isSocialFace = classId === 'Bard' || classId === 'Warlock' || classId === 'Sorcerer';
  const isScholar = classId === 'Wizard' || classId === 'Artificer' || classId === 'Cleric';

  if (tier === 'early') {
    if (isMartialFrontliner) {
      return {
        tierTitle,
        budgetBadge: 'Pradžios išlaidos: ~1–2 auksinai',
        npcQuote:
          '„Kary, 1–2 lygyje neišmesk paskutinių auksinų prabangai — imk sotų užeigos maistą, šiltą pirtį po mūšio, lovą bendrame kambaryje ir būtinai rūkytos mėsos į kuprinę!“',
        strategySummary:
          'Priekinės linijos kariui pradžioje svarbiausia pilnas Long Rest (kad atgautum visas gyvybes ir Hit Dice) bei bent 3–5 dienų kelionės davinys (Rūkyta mėsa ir duona). Pirtis (1 grašis) puikiai nuima žygio purvą prieš kalbantis su seniūnu ar bajoru.',
        watchOutNote:
          'Jei žygyje nevalgysi ir negersi bent 1 dienos davinio, greitai gausi Exhaustion (išsekimą) — visada laikyk bent 3 dienų Rūkytos mėsos/sūrio atsargą!',
        recommendedItems: [
          {
            itemId: 'meal-modest',
            roleTag: 'Maistas',
            reason: '5 grašiai — sotus karštas maistas, atkuriantis jėgas po kovos.',
          },
          {
            itemId: 'lodging-modest',
            roleTag: 'Nakvynė',
            reason: '5 grašiai — saugi lova su čiužiniu pilnam Long Rest be baimės dėl vagių.',
          },
          {
            itemId: 'travel-rations',
            roleTag: 'Atsargos',
            reason: '5 grašiai/dienai — negendanti rūkyta mėsa ir sūris kelių dienų žygiui.',
          },
          {
            itemId: 'lodging-bath',
            roleTag: 'Paslauga',
            reason: '1 grašis — karšta žemaitiška pirtis po purvino žygio.',
          },
        ],
      };
    }
    if (isScout) {
      return {
        tierTitle,
        budgetBadge: 'Žvalgo taupus rinkinys: ~1 auksinas',
        npcQuote:
          '„Pėdsekiui ar šnipui smuklėje svarbiausia — neišsiskirti, bet klausytis gandų! Imk bokalą miežinio alaus, paprastą vakarienę ir tylų kampą prie durų.“',
        strategySummary:
          '1–2 lygyje neišleisk daug nakvynei — Valstiečių vakarienė (6 denarai) ir bokalas alaus (4 denarai) leidžia lengvai susidraugauti su kaimiečiais ir išpešti gandus apie pasalas, o į žygį pasiimk Duonos kepalų ir Rūkytos mėsos.',
        watchOutNote:
          'Šiaudinis gultas tvartelyje (7 denarai) pigus, bet nesaugus tavo mantai — jei nešiesi vertingų įrankių, geriau mokėk 5 grašius už bendrą kambarį.',
        recommendedItems: [
          {
            itemId: 'drink-ale-pint',
            roleTag: 'Gėrimas',
            reason: '4 denarai — geriausias būdas atrakinti vietinių liežuvius prie stalo!',
          },
          {
            itemId: 'meal-poor',
            roleTag: 'Maistas',
            reason: '6 denarai — nebrangi, soti kopūstienė ir duona, nekelianti jokio įtarimo.',
          },
          {
            itemId: 'travel-rations',
            roleTag: 'Atsargos',
            reason: '5 grašiai — tylus, sausas davinys ilgai pasalai girioje.',
          },
          {
            itemId: 'travel-bread',
            roleTag: 'Atsargos',
            reason: '2 denarai — pigi atsarga porai dienų arba žvėrims/šunims pamaloninti.',
          },
        ],
      };
    }
    return {
      tierTitle,
      budgetBadge: 'Saugus kambarys + šviesa užrašams',
      npcQuote: isSocialFace
        ? '„Dainiui ir gražbyliui smuklės salė — tikroji scena! Pastatyk ąsotį medaus giros kaimyniniam stalui, ir netrukus žinosi visas apylinkės paslaptis.“'
        : '„Burtininke ar vaidila, tavo knygos ir ritiniai bijo drėgmės bei ilgapirščių! Imk atskirą kambarį su langu arba bent tvarkingą lovą — ramiai pasiruoši rytojaus burtams.“',
      strategySummary:
        'Burtininkams, dainiams ir dvasininkams 1–2 lygyje svarbiausia ramus, netrukdomas 8 val. Long Rest (kad atgautum visus burtų lizdus!) ir švarus stalas burtams ar maldoms pasiruošti. Atskiras kambarys (8 grašiai) arba Bendras kambarys (5 grašiai) užtikrina ramybę.',
      watchOutNote:
        'Jei nakvynė bus nutraukta (pvz., girtų lankytojų peštynės ant aslos grindų!), gali prarasti Long Rest ir ryte likti BE burtų lizdų!',
      recommendedItems: [
        {
          itemId: 'lodging-comfortable',
          roleTag: 'Nakvynė',
          reason: '8 grašiai — rakinamas atskiras kambarys: saugu burtų knygai ir ramu poilsiui.',
        },
        {
          itemId: 'drink-ale-gallon',
          roleTag: 'Gėrimas',
          reason: '2 grašiai — visas ąsotis midaus/giros: puiki dovana pokalbiui su vietiniais pradėti.',
        },
        {
          itemId: 'meal-modest',
          roleTag: 'Maistas',
          reason: '5 grašiai — karštas, švarus užeigos maistas be baimės apsinuodyti.',
        },
        {
          itemId: 'travel-rations',
          roleTag: 'Atsargos',
          reason: '5 grašiai — pasiruošk bent kelioms dienoms kelyje.',
        },
      ],
    };
  }

  if (tier === 'midLow') {
    return {
      tierTitle,
      budgetBadge: '3–4 l.: Svečių komfortas ir žirgo atsargos',
      npcQuote:
        '„Jau užsidirbote vardą Žemaitijoje! Dabar pats metas imti atskirą kambarį su raktu, pirtį po žygio, o jei jau turite žirgų — nepamirškite pas mane pasiimti maišo pašaro!“',
      strategySummary:
        isSocialFace
          ? '3–4 lygyje Svečių ir pirklių puota (8 grašiai) bei Smuklės midus (2 grašiai) pritraukia pas tave Hanzos pirklius ir pasiuntinius — čia rasi pelningiausių užduočių ir informacijos.'
          : '3–4 lygyje jau nešiojiesi vertingesnį turtą (50–200 GP įrangą), tad Atskiras kambarys su raktu (8 grašiai) saugo tavo mantą. Pasiimk Žirgo pašaro (5 denarai/d.) jei nuomojiesi ar pirkai žirgą Arklidėse!',
      watchOutNote:
        'Keliaujant su žirgu be pašaro (Feed), žirgas negali pilnai atsigauti — 5 denarai už dienos davinį pas Butigeidį yra pati pigiausia draudimo kaina.',
      recommendedItems: [
        {
          itemId: 'lodging-comfortable',
          roleTag: 'Nakvynė',
          reason: '8 grašiai — rakinamos durys, tyla ir saugumas augančiam turtui.',
        },
        {
          itemId: 'meal-comfortable',
          roleTag: 'Maistas',
          reason: '8 grašiai — pirklių ir bajorų lygio puota, kelianti tavo reputaciją smuklėje.',
        },
        {
          itemId: 'travel-feed',
          roleTag: 'Atsargos',
          reason: '5 denarai/d. — avižos ir šienas tavo Žemaitukui ar darbiniam arkliui.',
        },
        {
          itemId: 'lodging-bath',
          roleTag: 'Paslauga',
          reason: '1 grašis — pirtis po sunkios kelionės, kad pirklių derybose atrodytum nepriekaištingai.',
        },
      ],
    };
  }

  return {
    tierTitle,
    budgetBadge:
      tier === 'midHigh'
        ? '5–10 l.: Saugi skrynios menė + diplomatija'
        : '11–20 l.: Kunigaikščių lygio vaišės ir saugumas',
    npcQuote:
      '„Tokius garsius didvyrius mano smuklėje pažįsta kiekvienas — o kartu ir kiekvienas šnipas! Imkite Bajorų ložę su saugia skrynia, o rimtoms deryboms atkimšiu Kunigaikščių brandinto midaus!“',
    strategySummary:
      '5–20 lygyje tavo kuopa nešiojasi šimtus ar tūkstančius auksinų vertės magiškų daiktų, deimantų ir slaptų raštų. Bajorų ložė / Saugi skrynios menė (2 GP) užtikrina visišką privatumą slaptiems pasitarimams, o Kunigaikščių brandintas midus (10 GP) bei Bajoriška puota (2 GP) daro stebuklus derantis su bajorų taryba ar Ordino pasiuntiniais!',
    watchOutNote:
      isScholar && level >= 5
        ? 'Wizard ir Bard nuo 5 lygio turi Leomund’s Tiny Hut stovyklai girioje, bet miestelyje Bajorų ložė suteikia tikrą socialinį statusą ir apsaugą be magiško įtarumo!'
        : 'Garsūs herojai pritraukia ne tik gerbėjus, bet ir samdytus žudikus — visada užrakink Bajorų ložės duris ir pasistatyk sargybą arba Alarm burtą.',
    recommendedItems: [
      {
        itemId: 'lodging-wealthy',
        roleTag: 'Nakvynė',
        reason: '2 GP — privati bajorų menė su tvirta skrynia magiškiems daiktams ir pasitarimams.',
      },
      {
        itemId: 'drink-wine-fine',
        roleTag: 'Gėrimas',
        reason: '10 GP — Kunigaikščių brandintas midus: aukščiausios klasės dovana derybose (Advantage Persuasion!).',
      },
      {
        itemId: 'meal-wealthy',
        roleTag: 'Maistas',
        reason: '2 GP — bajoriška puota didvyrių pergalei atšvęsti ar garbingam svečiui priimti.',
      },
      {
        itemId: 'travel-rations',
        roleTag: 'Atsargos',
        reason: '5 grašiai — nepamiršk pasirūpinti kelionės atsargomis ir žirgo pašaru prieš naują žygį.',
      },
    ],
  };
}

// =========================================================================
// 2. KETURI SMUKLĖS HEROJAI PRIE STALO — TAKTINIAI PATARIMAI PAGAL KLASĘ IR LYGĮ
// =========================================================================
export function getTavernHeroAdvice(
  heroId: string,
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  // ---- A. ŠAULYS (Ranger veteran at the table) ----
  if (heroId === 'ranger') {
    const isFellowRanged = classId === 'Ranger' || classId === 'Rogue';
    const isHeavyFrontliner =
      classId === 'Fighter' || classId === 'Paladin' || classId === 'Barbarian';
    const isCaster =
      classId === 'Wizard' ||
      classId === 'Sorcerer' ||
      classId === 'Warlock' ||
      classId === 'Bard' ||
      classId === 'Cleric' ||
      classId === 'Druid' ||
      classId === 'Artificer';

    if (isFellowRanged) {
      return {
        tierTitle,
        budgetBadge: 'Šaulys → Broliui pėdsekiui / žvalgui',
        npcQuote:
          classId === 'Ranger'
            ? '„Aha, savas žmogus! Girioje ir mūšyje mes laimime dar prieš prasidedant pirmam ėjimui — per žvalgybą, aukštumą ir teisingą taikinį.“'
            : '„Žvalgas žvalgą iš žingsnio pažįsta. Tau svarbiausia — kiekvieną ėjimą išlikti šešėlyje ir niekada nešvaistyti savo lemtingo smūgio!“',
        strategySummary:
          tier === 'early'
            ? '1–2 lygyje nesižvalgyk į priekinę liniją — tavo HP dar mažas. Išlįsk iš už priedangos, atlik šūvį ir grįžk į Total Cover. Sutelk ugnį į priešo lankininkus ar burtininkus.'
            : tier === 'midLow'
            ? '3–4 lygyje gauni savo subklasę ir pirmąjį ASI/Feat! Šauliui (Ranger) 4 lygyje verta apsvarstyti Sharpshooter arba +2 DEX; Vagiui (Rogue) — +2 DEX arba Elven Accuracy / Skulker, o Cunning Action (Hide) turi tapti tavo automatiniu įpročiu.'
            : tier === 'midHigh'
            ? '5–10 lygyje tavo žvalgyba (Pass without Trace burtas Rangeriui — +10 Stealth visai grupei!) leidžia pradėti beveik kiekvieną mūšį su Surprise (netikėtumo) raundu! Naudok aukštumą ir neužstok kario linijos.'
            : '11–20 lygyje vienas geras pasalos raundas gali nukauti priešo vadą dar jam nejudėjus. Koordinuok taikinius su grupės burtininku (pvz., Fairy Fire ar Greater Invisibility + tavo šūviai) ir visada turėk atsarginį atsitraukimo kelią.',
        tips: [
          classId === 'Ranger'
            ? level >= 5
              ? 'Nuo 5 lygio Pass without Trace (+10 Stealth visai kuopai) yra stipriausias žvalgybos burtas žaidime — net šarvuotas karys tyliai prisėlins!'
              : 'Naudok Hunter’s Mark tik prieš tvirtą taikinį, kuris gyvens bent 2–3 ėjimus — kitaip geriau taupyk Bonus Action ir burtų lizdą.'
            : 'Visada pasitikrink, ar šalia taikinio stovi tavo priekinės linijos karys — tada gauni Sneak Attack net BE Advantage!',
          'Jei tarp tavęs ir priešo stovi sąjungininkas, taikinys gauna Half Cover (+2 AC) — ženk kelis žingsnius į šoną, kad atsivertų švari šūvio linija.',
          'Kelionėje klausk DM apie pėdsakus, vėjo kryptį ir paukščių tylą — taip išvengsi pasalų dar 100 pėdų iki jų.',
        ],
        watchOutNote:
          'Niekada neik į žvalgybą per toli vienas (maks. 60–90 pėdų nuo komandos)! Jei tave sučiups pasalą surengę priešai, saviškiai nespės atbėgti per 2–3 ėjimus.',
      };
    }

    if (isHeavyFrontliner) {
      return {
        tierTitle,
        budgetBadge: 'Šaulys → Priekinės linijos kariui',
        npcQuote:
          '„Kary, aš mėgstu, kai tu stovi priekyje — tik vienas prašymas: nestok tiesiai mano strėlei ant kelio ir nepargriauk priešo, į kurį aš taikausi!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje kovoje visada palik šoninę šūvio liniją savo šauliams ir burtininkams. Jei priešai yra toli ar ant bokšto, turėk svaidomųjų sulicų ar lanką — nebėk aklai per atvirą lauką į pasalą.'
            : '5+ lygyje tu jau laikai visą mūšio frontą. Jei sustabdai priešus siaurame tarpduryje ar ant tilto (chokepoint), stovėk vienu langeliu į šoną nuo centro — tada tavo šauliai šaudys be Half Cover (+2 AC) baudos priešui!',
        tips: [
          'Prone (pargriautas) priešas suteikia Advantage tau (artimoje kovoje), bet Disadvantage visiems šauliams iš tolo — pargriauk tik tą priešą, kurį pribaigsite kartu su kitais kariais!',
          'Naudok Dodge siaurame praėjime, jei esi sužeistas: priešai nepataikys į tave, o aš juos sušaudysiu iš už nugaros.',
          level >= 5
            ? 'Saugokis skraidančių ir greitų priešo šaulių — turėk žirgą arba šuolio/skrydžio planą, kad neliktum be darbo.'
            : 'Visada nešiokis 3–4 svaidomąsias sulicas (Javelin), kad neprarastum ėjimo bėgdamas link priešo.',
        ],
        watchOutNote:
          'Bėgdamas toli į priekį nuo komandos, atriboji save nuo dvasininko gydymo ir atiduodi savo šaulius priešo flankavimui!',
      };
    }

    return {
      tierTitle,
      budgetBadge: isCaster ? 'Šaulys → Burtininkui / Vaidilai' : 'Šaulys → Kūlgrindų bėgikui',
      npcQuote:
        '„Atviras laukas — tavo didžiausias priešas. Išmok žiūrėti į medžius, rąstus ir akmenis taip, kaip karys žiūri į savo skydą!“',
      strategySummary:
        tier === 'early' || tier === 'midLow'
          ? '1–4 lygyje kiekviena priešo strėlė tau gali būti mirtina. Baigęs savo ėjimą visada pasislėpk už bent Half Cover (+2 AC ir +2 DEX save) arba Three-Quarters Cover (+5 AC!).'
          : '5+ lygyje priešų lankininkai ir šnipai tyčia taikysis į tave, kad nutrauktų tavo koncentraciją. Išlaikyk 40–60 pėdų atstumą, naudok priedangas, o jei prie tavęs kažkas pribėga — turėk Misty Step, Disengage arba Step of the Wind planą.',
      tips: [
        'Net jei tavo burtas nereikalauja šūvio metimo, priedanga (+2/+5 prie AC) saugo tave nuo priešo šaulių atsakomosios ugnies.',
        'Atmink: gali pasilenkti ant žemės (Prone) už žemos tvoros ar kalvos! Priešo nuotoliniai šūviai į gulintį taikinį gauna Disadvantage (tik nedaryk to, jei šalia yra artimos kovos priešų!).',
        level >= 5
          ? 'Derink lauko kontrolę (Web, Fog Cloud, Sleet Storm) su savo šauliais — neuždenk jiems matymo, nebent pats planuoji spąstus.'
          : 'Kelionės rikiuotėje niekada neik pats pirmas ir pats paskutinis — vidurys yra saugiausia vieta.',
      ],
      watchOutNote:
        'Tamsoje uždegęs ryškų deglą ar Light burtą pats tampi puikiu taikiniu 150 pėdų spinduliu — jei reikia šviesos, mėtyk apšviestą akmenį į priekį link priešų, o pats lik prieblandoje!',
    };
  }

  // ---- B. KARYS (Armored Warrior veteran at the table) ----
  if (heroId === 'warrior') {
    const isFellowFrontliner =
      classId === 'Fighter' ||
      classId === 'Paladin' ||
      classId === 'Barbarian' ||
      classId === 'Monk';

    if (isFellowFrontliner) {
      return {
        tierTitle,
        budgetBadge: 'Karys → Priekinės linijos bendražygiui',
        npcQuote:
          '„Stipri ranka ir kieta širdis — štai ko reikia priekinėje linijoje! Sėskis, papasakosiu, kaip tavo lygyje laikyti frontą taip, kad priešas nė nepažvelgtų į mūsų burtininką.“',
        strategySummary:
          tier === 'early'
            ? '1–2 lygyje dar neturi kalno HP, todėl nešok į 5 priešų apsuptį vienas! Laikyk siaurą praėjimą, naudok Action Surge / Rage / Lay on Hands išmintingai ir visada saugok Proginę ataką (Opportunity Attack).'
            : tier === 'midLow'
            ? '3–4 lygyje gauni subklasę ir 4 lygio talentą (Great Weapon Master, Polearm Master, Sentinel arba +2 pagrindinei savybei). Sentinel + Polearm Master paverčia tave tikra gyva siena!'
            : tier === 'midHigh'
            ? '5–10 lygyje Extra Attack keičia viską! Dabar vieną ataką gali skirti priešo pargriovimui (Shove → Prone) arba sugriebimui (Grapple), o likusią ataką (ir visų sąjungininkų smūgius!) atlikti su Advantage! Paladinui 6 lygio Aura of Protection (+CHA visiems gelbėjimosi metimams) yra galingiausia gynyba visame žaidime.'
            : '11–20 lygyje priešai smogia po 40–80 žalos ir naudoja baimės, kerų bei paralyžiaus efektus. Saugok savo Wisdom ir Dexterity gelbėjimosi metimus (Resilient WIS feat!), spausk priešo burtininkus ir koordinuok su komandos gydytoju.',
        tips: [
          classId === 'Barbarian'
            ? 'Reckless Attack naudok tada, kai kovoji su 1–2 priešais arba turi daug HP; jei tave apsupo 6 priešai, Advantage prieš tave gali brangiai kainuoti!'
            : classId === 'Paladin'
            ? 'Saugok aukščiausius burtų lizdus Divine Smite kritiniams pataikymams (natūralus 20 dvigubina VISUS Smite kauliukus!) — ir nepamiršk laikytis per 10 pėdų nuo draugų dėl 6 l. Auros!'
            : classId === 'Monk'
            ? 'Tu nesi sunkusis tankas — įbėk, pritaikyk Stunning Strike pavojingiausiam priešui (nuo 5 l.) ir išbėk su Mobile arba Step of the Wind!'
            : 'Nepamiršk Second Wind (Short Rest!) ir Action Surge — geriau panaudoti Action Surge 1-ąjį kovos ėjimą ir iškart pašalinti vieną priešą, nei taupyti iki pabaigos!',
          'Grapple (sugriebimas) + Shove (pargriovimas) atima iš priešo visą judėjimą (Speed = 0), todėl jis NEBEGALI atsistoti ir puola su Disadvantage!',
          'Apibūdink savo skydo smūgius, ašmenų blokavimą ir žemaitiškus kovos šūkius — artima kova bus dvigubai smagesnė.',
        ],
        watchOutNote:
          'Priešas neprivalo mušti tavęs vien dėl to, kad esi šarvuotas! Stovėk tarpduryje, griebk jį (Grapple) arba grasink skaudžia Opportunity Attack, kad jis negalėtų prabėgti pro tave pas burtininką.',
      };
    }

    return {
      tierTitle,
      budgetBadge: 'Karys → Užnugario sąjungininkui',
      npcQuote:
        '„Kol mano skydas sveikas, nė vienas kirvis tavęs nepasieks — tik padėk ir man: nepalik manęs vieno prieš būrį, o jei matai šalia manęs priešą, mušk jį pirmą!“',
      strategySummary:
        tier === 'early' || tier === 'midLow'
          ? '1–4 lygyje jei priešas prasiveržia prie tavęs, nebėk tiesiog pro jį (gausi Opportunity Attack!) — naudok Disengage, Misty Step arba pasikviesk priekinės linijos karį, kad jį atitrauktų.'
          : '5+ lygyje mūsų bendradarbiavimas laimi mūšius: jei tu pritaikai kontrolės burtą (Web, Hold Person, Faerie Fire, Slow) arba sutelki ugnį į mano laikomą priešą, aš ilgiau išgyvensiu ir neleisiu niekam prieiti prie tavęs!',
      tips: [
        'Suderink plotinius burtus (Burning Hands, Fireball, Thunderwave) taip, kad neįskaudintum saviškio kario — dažnai pakanka perkelti burto centrą per 10–15 pėdų už priešo nugaros!',
        'Jei tavo klasė (Rogue, Ranger, Cleric) kovoja vidurinėje linijoje, visada stebėk flangus — ar kas nors neapeina mano skydo iš už nugaros.',
        level >= 5
          ? 'Priešui esant Hold Person (Paralyzed) būsenoje, KIEKVIENAS mano artimos kovos smūgis per 5 pėdas tampa automatiniu KRITINIU pataikymu!'
          : 'Vienas gerai panaudotas Help veiksmas arba Bless (+1d4) kartais duoda daugiau naudos nei silpnas smūgis.',
      ],
      watchOutNote:
        'Jei karys nukrenta ant žemės (0 HP), visos gynybos linijos griūva per 1 ėjimą — turėk būdą greitai jį pakelti (Healing Word, Gyvybės midus) arba sustabdyti priešus!',
    };
  }

  // ---- C. BURTININKAS (Mage veteran at the table) ----
  if (heroId === 'mage') {
    const isFullCaster =
      classId === 'Wizard' ||
      classId === 'Sorcerer' ||
      classId === 'Warlock' ||
      classId === 'Bard' ||
      classId === 'Druid' ||
      classId === 'Cleric';
    const isHalfCaster =
      classId === 'Artificer' || classId === 'Paladin' || classId === 'Ranger';

    if (isFullCaster) {
      return {
        tierTitle,
        budgetBadge: 'Burtininkas → Kolegai burtų žinovui',
        npcQuote:
          '„Tikras meistras žino: geriausias burtas ne tas, kuris padaro daugiausiai ugnies, o tas, kuris atima iš trijų priešų visus jų ėjimus! Pasižiūrėkime, kas svarbiausia tavo lygyje.“',
        strategySummary:
          tier === 'early'
            ? '1–2 lygyje burtų lizdai — aukso vertės. Nenaudok 1 lygio lizdų paprastai žalai, kai turi Cantrips! Geriau paleisk Sleep (1–2 l. užbaigia visą mūšį be gelbėjimosi metimo!), Bless, Entangle arba Faerie Fire, o vieną lizdą laikyk Shield / Healing Word.'
            : tier === 'midLow'
            ? '3–4 lygyje atsiveria 2 lygio burtai — Web, Hold Person, Misty Step, Pass without Trace, Spiritual Weapon, Spike Growth! Pradėk galvoti apie Concentration apsaugą: 4 lygyje War Caster arba Resilient (CON) yra aukso vertės investicija.'
            : tier === 'midHigh'
            ? '5–10 lygyje 3–5 lygio burtai (Hypnotic Pattern, Slow, Spirit Guardians, Counterspell, Fireball, Polymorph, Wall of Force) visiškai keičia mūšio taisykles. Tavo taisyklė: 1-ąjį ėjimą paleisk stiprų Concentration kontrolės burtą, o kitus ėjimus palaikyk jį Cantrips ar ne-koncentracijos burtais!'
            : '11–20 lygyje priešai turi Legendary Resistance (3 automatiniai sėkmingi gelbėjimosi metimai!) ir Magic Resistance. Naudok burtus, kurie veikia BE gelbėjimosi metimo (Wall of Force, Maze, Forcecage, buffs saviškiams, Summons), ir visada laikyk Counterspell paruoštą!',
        tips: [
          'Kiekvieną kartą gaudamas žalą turi mesti Constitution save (DC 10 arba pusė žalos) — saugok savo Concentration kaip akies vyzdį!',
          'Išnaudok Ritual burtus (Detect Magic, Identify, Find Familiar, Leomund’s Tiny Hut) — jie nekainuoja NĖ VIENO burtų lizdo!',
          classId === 'Sorcerer'
            ? 'Twinned Spell ant Haste, Polymorph arba Healing Word (Divine Soul) yra vienas stipriausių derinių žaidime!'
            : classId === 'Warlock'
            ? 'Primink grupei daryti Short Rest po 1–2 kovų — tavo pakto lizdai atsistato per 1 valandą!'
            : 'Kūrybiškai naudok Minor Illusion, Prestidigitation ar Thaumaturgy pokalbiuose — magija ne kovos metu dažnai išsprendžia problemą be kraujo.',
        ],
        watchOutNote:
          'D&D 5e taisyklė: jei tą patį ėjimą leidi burtą per Bonus Action (pvz., Misty Step ar Healing Word), savo Action gali naudoti TIK Cantrip (ne kito lygio burtui)!',
      };
    }

    return {
      tierTitle,
      budgetBadge: isHalfCaster
        ? 'Burtininkas → Pusiniam burtininkui'
        : 'Burtininkas → Kariui / Žvalgui prieš magiją',
      npcQuote: isHalfCaster
        ? '„Tavo burtų lizdų nedaug, tad kiekvienas jų turi veikti kaip gerai įkalta vinis — taupyk juos tam, ko negali padaryti kardas ar lankas!“'
        : '„Net jei pats nebūri, Žemaitijos giriose sutiksi laumių, raganų ir Ordino kunigų. Žinok, kaip sulaužyti priešo burtininko koncentraciją!“',
      strategySummary:
        tier === 'early' || tier === 'midLow'
          ? isHalfCaster
            ? '1–4 lygyje pusiniai burtininkai (Paladin, Ranger, Artificer) gauna didžiausią naudą iš ilgai veikiančių arba kritinių burtų: Bless, Faerie Fire, Goodberry, Hunter’s Mark, Absorb Elements, Shield of Faith.'
            : '1–4 lygyje prieš priešo burtininką svarbiausia — nutraukti jo Concentration! Kiekvienas pataikymas priverčia jį mesti CON metimą (DC 10+). Greiti keli smūgiai arba Magic Missile greitai sugriauna priešo kerus.'
          : isHalfCaster
          ? '5+ lygyje atsiranda tikri perlai: Find Steed ir Aid (Paladin), Pass without Trace ir Conjure Animals (Ranger), Web ir Pipes of Haunting (Artificer). Neleisk savo burtų lizdams dulkėti iki Long Rest!'
          : '5+ lygyje pavojingiausi priešai yra ne didžiausi milžinai, o už jų stovintys kerėtojai! Spausk juos artimoje kovoje (jokių priedangų!), užstok jiems matymo liniją (daugybė burtų reikalauja „a target you can see“!) ir stiprink savo Wisdom gelbėjimosi metimus.',
      tips: [
        'Dauguma kontrolės burtų (Hold Person, Charm, Dominate) reikalauja, kad burtininkas MATYTŲ taikinį — rūkas, tamsa ar siena visiškai blokuoja tokius burtus!',
        'Jei matai, kad priešo burtininkas palaiko pavojingą burtą (pvz., Hold Person ant tavo draugo), visos atakos į tą burtininką priverčia jį mesti Concentration metimus!',
        level >= 5
          ? 'Aukštesniame lygyje įsigyk magišką ginklą arba pasidabruotą atsargą — daug magiškų pabaisų gauna tik pusę žalos nuo paprasto plieno!'
          : 'Jei grupės burtininkas paleido Web arba Sleep, nežadink miegančių priešų po vieną — apsupkite juos ir pribaikite po vieną su Advantage!',
      ],
      watchOutNote:
        'Niekada nesistokite visa kuopa vienoje 20 pėdų krūvelėje — vienas priešo Fireball, Shatter ar Lightning Bolt gali pakirsti visus vienu metu!',
    };
  }

  // ---- D. DVASININKAS (Cleric veteran at the table) ----
  const isHealer = classId === 'Cleric' || classId === 'Druid' || classId === 'Bard' || classId === 'Paladin';
  if (isHealer) {
    return {
      tierTitle,
      budgetBadge: 'Dvasininkas → Gydymo ir paramos bendražygiui',
      npcQuote:
        '„Džiaugiuosi matydamas dar vieną sielą, kuri rūpinasi kuopos gyvybe! Atmink auksinę taisyklę: geriausias gydymas — tai laiku sustabdytas priešas.“',
      strategySummary:
        tier === 'early'
          ? '1–2 lygyje nešvaistyk burtų lizdų gydydamas 3–4 trūkstamus HP! Laikyk Healing Word (Bonus Action, 60 pėd.) tik tam atvejui, kai draugas nukrenta iki 0 HP, o mūšio pradžioje geriau uždėk Bless (+1d4 atakoms ir saves!).'
          : tier === 'midLow'
          ? '3–4 lygyje Aid (2 lygis, +5 max HP trims draugams 8 val. be koncentracijos!) ir Lesser Restoration yra milžiniška prevencija. Po kovų pirmiausia skatink komandą naudoti Short Rest ir Hit Dice!'
          : tier === 'midHigh'
          ? '5–10 lygyje būtinai turėk 300 GP deimantą burtui Revivify (ir pasiruošk Aura of Vitality / Mass Healing Word / Aura of Protection Paladinui). Spirit Guardians (Cleric) ar Conjure Animals (Druid) padaro tiek žalos, kad priešai nebespėja sužeisti tavo komandos!'
          : '11–20 lygyje vienas Heal (70 HP iškart + panaikina apakimą ir ligas!) arba Mass Heal gali apversti visą lemiamą mūšį. Saugok save nuo Counterspell (laikykis >60 pėdų atstumu arba už priedangos, kai keltinėji draugą!).',
      tips: [
        'Healing Word (Bonus Action) pakelia parkritusį draugą iš 60 pėdų nuotolio, o tavo Action vis tiek lieka Cantrip arba Dodge veiksmui!',
        'Jei turi 10 min. ramaus laiko po mūšio, geriau leisk draugams išnaudoti Short Rest Hit Dice arba Prayer of Healing / Goodberry nei deginti kovos burtų lizdus.',
        'Kiekvieną palaiminimą ar gydymą palydėk trumpa malda Perkūnui, Žemynai ar Laimai — tai suteikia gyvybės visai scenai.',
      ],
      watchOutNote:
        'Jei tu pats parkrisi iki 0 HP — kas pakels tave? Įsitikink, kad bent du kiti kuopos nariai turi Gyvybės midaus (Potion of Healing) ant diržo!',
    };
  }

  return {
    tierTitle,
    budgetBadge: 'Dvasininkas → Kuopos nariui apie išgyvenimą',
    npcQuote:
      '„Žinau, kad tau norisi pulti pirmyn, bet klausyk senio: aš negaliu tavęs išgydyti, jei nubėgsi už sienos per 100 pėdų nuo manęs!“',
    strategySummary:
      tier === 'early'
        ? '1–2 lygyje vienas priešo kritinis pataikymas gali tave paguldyti iškart! Visada laikykis per 60 pėdų matymo zonoje nuo dvasininko (Healing Word nuotolis), turėk bent vieną Gyvybės midų ir nesigėdyk naudoti Dodge, kai lieka mažai HP.'
        : tier === 'midLow'
        ? '3–4 lygyje išmok naudoti Short Rest! Per 1 valandos poilsį gali išleisti savo Hit Dice ir atgauti gyvybes be jokių dvasininko burtų lizdų — o kartu atsistato Second Wind, Action Surge, Ki ir Warlock lizdai!'
        : tier === 'midHigh'
        ? '5–10 lygyje didžiausia grėsmė jau nebe vien HP, o būsenos (Paralyzed, Frightened, Poisoned, Charmed) ir mirties metimai (Death Saves). Prisidėk prie bendro 300 GP Revivify deimanto fondo ir įsigyk Gyvybės lašo pakabuką (Periapt of Wound Closure)!'
        : '11–20 lygyje priešų žala milžiniška, o kai kurios pabaisos gali neleisti gydytis arba išsiurbti Max HP. Visada laikykis netoli Paladino auros ar Dvasininko, turėk Didįjį teriaką ir atsarginį pabėgimo planą.',
    tips: [
      'Laikykis matymo linijoje (Line of Sight) ir per 60 pėdų nuo komandos gydytojo — Healing Word neveikia per sienas!',
      'Jei esi arti 0 HP, geriau panaudok Dodge arba atsitrauk už priedangos, nei pasikliauk sėkme — gyvas karys kitą ėjimą padarys daugiau žalos nei gulintis be sąmonės.',
      'Pasakyk dvasininkui, jei ruošiesi daryti rizikingą manevrą — gal jis spės uždėti Bless, Shield of Faith ar Warding Bond prieš tau šokant į ugnį!',
    ],
    watchOutNote:
      'Kai nukrenti iki 0 HP ir priešas tave dar kartą smogia per 5 pėdas, tai automatinis kritinis pataikymas = iškart 2 nesėkmingi Death Saves! Neleisk priešams tavęs apsupti, kai turi mažai HP.',
  };
}

// =========================================================================
// 3. MIESTELIO BURTININKAS (VEIKĖJO KŪRIMO GAIRĖS) — KLASĖS IR LYGIO PATARĖJAS
// =========================================================================
export function getTownWizardAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  const classGuides: Record<
    AdvisorClassId,
    {
      stats: string;
      balticHook: string;
      earlyTip: string;
      midLowTip: string;
      midHighTip: string;
      highTip: string;
      watchOut: string;
    }
  > = {
    Fighter: {
      stats: 'STR (arba DEX lankui/končiarui) → CON → WIS',
      balticHook: 'Žemaičių bajoras raitelis, pilies įgulos veteranas arba Ordino samdinys perbėgėlis.',
      earlyTip: '1 lygyje pasirink kovos stilių (Defense +1 AC, Archery +2 atakai, arba Dueling +2 žalai) ir nepamiršk Second Wind per Short Rest.',
      midLowTip: '3 lygyje Battle Master (manevrai!), Samurai ar Cavalier nuostabiai tinka LDK riteriui. 4 ir 6 lygyje gauni papildomus ASI/Feats!',
      midHighTip: '5 lygyje gauni Extra Attack (2 atakos), o 6 ir 8 lygyje dar du ASI/Feats — greičiau nei bet kuri kita klasė pasieksi 20 STR/DEX ir Great Weapon Master / Sharpshooter / Sentinel!',
      highTip: '11 lygyje gauni 3 atakas per ėjimą (su Action Surge — net 6!). Būtinai stiprink Wisdom gelbėjimosi metimus (Resilient WIS), kad kerai nesustabdytų tavo plieno.',
      watchOut: 'Karys turi daugiausia ASI/Feats visame D&D 5e (4, 6, 8, 12, 14, 16, 19 l.) — išnaudok juos ne tik žalai, bet ir apsaugai nuo magijos!',
    },
    Ranger: {
      stats: 'DEX → WIS → CON',
      balticHook: 'Girių medžiotojas, kūlgrindų vedlys, sienos žvalgas.',
      earlyTip: 'Naudok Tasha’s Cauldron pasirinktines taisykles (Deft Explorer ir Favored Foe) — jos stipresnės ir patogesnės už senąsias 2014 PHB savybes!',
      midLowTip: '3 lygyje Gloom Stalker (nakties pasalos!), Hunter ar Beast Master (su Tasha Primal Companion!) daro tave tikru girių šeimininku.',
      midHighTip: '5 lygyje gauni Extra Attack IR 2 lygio burtus (Pass without Trace = +10 Stealth visai kuopai!). Lankui ieškok Bracers of Archery pas Gedvydą ir +1 lanko pas Tautvilą.',
      highTip: '11+ lygyje derink 3–4 lygio gamtos burtus (Conjure Animals, Guardian of Nature) su Sharpshooter šūviais ir puikia žvalgyba.',
      watchOut: 'Neskubėk kelti WIS aukščiau 14–16 prieš pasiekdamas 20 DEX — dauguma geriausių Ranger burtų (Goodberry, Pass without Trace, Absorb Elements) visai nepriklauso nuo WIS!',
    },
    Rogue: {
      stats: 'DEX → CON → INT / CHA / WIS (pagal subklasę)',
      balticHook: 'Kontrabandininkas pelkių takais, Vytauto ar Ordino šnipas, pervedėjas.',
      earlyTip: '1–2 lygyje Expertise (dvigubas Proficiency!) ant Stealth ir Perception (ar Thieves’ Tools), o 2 lygyje Cunning Action (Hide / Dash / Disengage per Bonus Action) keičia visą žaidimą.',
      midLowTip: '3 lygyje pasirink subklasę: Arcane Trickster (magija!), Swashbuckler (dvikovos!), Scout (girių žvalgas!) arba Assassin. Tasha Steady Aim suteikia garantuotą Advantage šūviui!',
      midHighTip: '5 lygyje Uncanny Dodge (pusė žalos per Reaction!) ir 7 lygyje Evasion daro tave stebėtinai sunkiai nužudomą. Būtinai įsigyk magišką Finesse ginklą!',
      highTip: '11 lygyje Reliable Talent (joks įvaldytas įgūdis negali iškristi mažiau nei 10 ant kauliuko!) paverčia tave neprilygstamu meistru už mūšio lauko ribų.',
      watchOut: 'Sneak Attack gali suveikti IR per Reaction (pvz., Opportunity Attack priešo ėjime!) — ne tik savo ėjime!',
    },
    Barbarian: {
      stats: 'STR → CON → DEX (14 vidutiniams šarvams)',
      balticHook: 'Girių karys, lokio ar vilko dvasios vedamas Žemaitijos gynėjas.',
      earlyTip: '1–2 lygyje Rage duoda atsparumą fizinei žalai, o Reckless Attack (2 l.) — garantuotą Advantage kiekvienam smūgiui.',
      midLowTip: '3 lygyje Totem Warrior (Lokys — atsparumas beveik VISAI žalai!), Zealot (Perkūno karys!) ar Ancestral Guardian (saugo komandą!). 4 lygyje Great Weapon Master nuostabiai dera su Reckless Attack.',
      midHighTip: '5 lygyje Extra Attack + Fast Movement (+10 pėdų!). Pas Kalvį Tautvilą paimk Pusinius plokštinius šarvus (AC 17 su 14 DEX) ir magišką ginklą.',
      highTip: '11+ lygyje Relentless Rage neleidžia tau kristi net prie 0 HP, bet saugokis Wisdom gelbėjimosi metimų (Charm/Fear) — čia praverčia Resilient (WIS) arba Paladino aura.',
      watchOut: 'Rage nutrūksta, jei per visą ėjimą nei puolei priešo, nei gavai žalos — visada turėk svaidomųjų sulicų (Javelin)!',
    },
    Paladin: {
      stats: 'STR (arba DEX) → CHA → CON',
      balticHook: 'Senųjų dievų priesaikos karys (Ancients) arba Ordino perbėgėlis riteris (Redemption/Vengeance).',
      earlyTip: '1–2 lygyje Lay on Hands gydo po 1 HP (pakelti parkritusį draugą už 1 tašką!), o 2 lygyje gauni burtus (Bless!) ir Divine Smite.',
      midLowTip: '3 lygyje pasirink priesaiką (Vengeance, Ancients, Devotion, Conquest). Taupyk Smite lizdus kritiniams smūgiams ir pavojingiems bosams!',
      midHighTip: '5 lygyje Extra Attack + Find Steed, o 6 lygyje AURA OF PROTECTION (+CHA visiems tavo ir gretimų draugų gelbėjimosi metimams!) — tai vienas stipriausių sugebėjimų visame D&D 5e!',
      highTip: '11 lygyje Improved Divine Smite (+1d8 Radiant KIEKVIENAM smūgiui nemokamai!), o 13 lygyje Find Greater Steed. Kelk CHA iki 20 dėl auros!',
      watchOut: 'Nebūk tik „Smite mašina“ — dažnai 1 lygio Bless ar 2 lygio Aid visai komandai atneša daugiau naudos nei vienas papildomas 2d8 Smite!',
    },
    Monk: {
      stats: 'DEX → WIS → CON',
      balticHook: 'Kūlgrindų bėgikas, totorių ar Bizantijos keliaujantis kovotojas.',
      earlyTip: '1–2 lygyje laikyk lazdą ar ietį abiem rankomis (1d8 + DEX), o Bonus Action skirk Martial Arts ar Flurry of Blows. Taupyk Ki!',
      midLowTip: '3 lygyje Way of Mercy (gydymas + žala!), Open Hand, Shadow (nakties šnipas!) ar Kensei. 4 lygyje Mobile feat leidžia mušti ir bėgti be Opportunity Attacks!',
      midHighTip: '5 lygyje Extra Attack + STUNNING STRIKE (apsvaigina priešą už 1 Ki!) + 6 lygyje magiški kumščiai. Taikykis į priešo burtininkus ir šaulius!',
      highTip: '14 lygyje Diamond Soul suteikia Proficiency VISIEMS gelbėjimosi metimams (net Death Saves!) — aukštame lygyje Vienuolis tampa neįtikėtinai atsparus magijai.',
      watchOut: 'Ki taškai atsistato per Short Rest — primink komandai ilsėtis po 1–2 kovų, ir niekada nedėvėk jokių šarvų ar skydo!',
    },
    Bard: {
      stats: 'CHA → DEX → CON',
      balticHook: 'Žemaičių dainius, kanklininkas, raudotojas, vaidila.',
      earlyTip: '1–2 lygyje Bardic Inspiration gelbsti draugų metimus, o Healing Word + Faerie Fire / Sleep / Dissonant Whispers duoda didžiulę vertę kovoje ir smuklėje.',
      midLowTip: '3 lygyje Lore (daugiau burtų ir Cutting Words!), Eloquence (neprilygstama diplomatija!), Valor ar Swords (šarvai ir kova!).',
      midHighTip: '5 lygyje Font of Inspiration (Bardic Inspiration atsistato per Short Rest!), o 3 lygio Hypnotic Pattern + 6/10 lygio Magical Secrets (Counterspell, Find Greater Steed, Wall of Force) daro tave žvaigžde!',
      highTip: '11–20 lygyje tavo Magical Secrets leidžia pasiimti geriausius bet kurios klasės burtus, o Expertise socialiniuose įgūdžiuose atveria bet kokio kunigaikščio duris.',
      watchOut: 'Dainius nėra tiesioginės žalos klasė — tavo tikroji galia yra kontrolė, sąjungininkų stiprinimas ir socialinė įtaka!',
    },
    Cleric: {
      stats: 'WIS → CON → STR (Heavy armor) arba DEX 14 (Medium armor)',
      balticHook: 'Perkūno (Tempest), Žemynos (Life/Nature), Giltinės (Grave) vaidila arba krikščionis kunigas.',
      earlyTip: '1 lygyje iškart gauni subklasę (Domeną)! Uždėk Bless mūšio pradžioje, laikyk Healing Word parkritusiems ir nešiokis skydą su šventuoju ženklu.',
      midLowTip: '3–4 lygyje Spiritual Weapon (Bonus Action be koncentracijos!) + Aid. 4 lygyje War Caster arba Resilient (CON) labai padės išlaikyti 5 lygio burtus!',
      midHighTip: '5 lygyje SPIRIT GUARDIANS + Dodge veiksmas paverčia tave vaikščiojančia šventa audra! Taip pat nepamiršk 300 GP deimanto burtui Revivify pas Gedvydą.',
      highTip: '11–20 lygyje Heal (70 HP!), Heroes’ Feast (1000 GP puota, imunitetas nuodams ir baimei!) ir Divine Intervention daro tave komandos stuburu.',
      watchOut: 'Dvasininkas gali kiekvieną rytą pasiruošti naujus burtus iš viso Cleric sąrašo — pritaikyk juos pagal tai, į kokį žygį (pelkė, pilis, numirėliai) šiandien einate!',
    },
    Druid: {
      stats: 'WIS → CON → DEX 14',
      balticHook: 'Šventosios giraitės žynys, žolininkė, senųjų miškų sargas.',
      earlyTip: '1–2 lygyje Entangle, Faerie Fire ir Goodberry + Shillelagh lazda yra auksinis pradžios rinkinys. 2 lygyje gauni Wild Shape ir subklasę (Circle)!',
      midLowTip: 'Circle of the Moon (kovinės žvėrių formos — Rudasis lokys 2 lygyje!), Shepherd (gamtos dvasios!), Stars (šviesos lankas ir puiki koncentracija!) arba Land.',
      midHighTip: '5–10 lygyje Conjure Animals, Call Lightning, Polymorph ir Wall of Fire daro tave lauko kontrolės karaliumi. 4/8 lygyje būtinai imk War Caster arba Resilient (CON)!',
      highTip: '11–20 lygyje Heal, Sunbeam, Shapechange ir (18 l.) burtai pačioje žvėries formoje daro Druidą beveik nenugalimą.',
      watchOut: 'Visada primink DM ir sau: Druidai nedėvi metalinių šarvų (naudok stumbro kailį ir medinę pavėzą iš Odadirbio Rimanto!) ir privalo saugoti Concentration!',
    },
    Artificer: {
      stats: 'INT → CON → DEX 14',
      balticHook: 'Iš kryžiuočių išradimus pasisavinęs meistras, LDK Brolis Bombardierius.',
      earlyTip: '1–2 lygyje Infuzijos (Enhanced Defense +1 AC, Repeating Shot arbaletui, Bag of Holding!) iškart sustiprina tave arba tavo komandos draugus!',
      midLowTip: '3 lygyje pasirink specializaciją: Battle Smith (puola su INT + plieninis gynėjas!), Artillerist (patrankėlė!), Armorer (sunkieji magiški šarvai!) arba Alchemist.',
      midHighTip: '5–10 lygyje Web, Pipes of Haunting, Flash of Genius (7 l. — +INT prie bet kurio draugo metimo per Reaction!) ir Tool Expertise daro tave nepakeičiamu taktikos genijumi.',
      highTip: '11 lygyje Spell-Storing Item (10 nemokamų 1–2 l. burtų per dieną!), o 14 lygyje gali naudoti BET KOKĮ magišką daiktą nepaisydamas klasės ar rasės ribojimų!',
      watchOut: 'Infuzijas galima dėti tik ant NEMAGIŠKŲ daiktų — jei gavai magišką šarvą, perkelk Enhanced Defense ant kito komandos nario skydo!',
    },
    Warlock: {
      stats: 'CHA → CON → DEX 14',
      balticHook: 'Sandėris su Velniu, Pinčiuku, Giltine, laume arba sena girios dvasia.',
      earlyTip: '1–2 lygyje Eldritch Blast + Agonizing Blast (+CHA prie kiekvieno spindulio!) yra tavo nuolatinis pagrindinis ginklas. Taupyk 2 pakto lizdus stipriems burtams (Hex, Armor of Agathys).',
      midLowTip: '3 lygyje pasirink paktą: Tome (ritualai!), Chain (nematomas pagalbininkas!) arba Blade (tik su Hexblade!). 2 lygio Darkness/Devil’s Sight arba Suggestion — puikūs triukai.',
      midHighTip: '5–10 lygyje tavo 2 pakto lizdai tampa 3–5 lygio (Hunger of Hadar, Hypnotic Pattern, Synaptic Static!) ir atsistato kas Short Rest! Įsigyk 1 lygio ritinių smulkiems burtams.',
      highTip: '11 lygyje gauni 3-iąjį pakto lizdą ir 6–9 lygio Mystic Arcanum burtus. Repelling Blast (stumia priešą 10 pėdų BE gelbėjimosi metimo!) išlieka genialus iki pat 20 lygio!',
      watchOut: 'Jei tavo grupė retai daro Short Rest, pasikalbėk su draugais ir DM — Warlock balansas remiasi 1–2 Short Rest per žygio dieną!',
    },
    Wizard: {
      stats: 'INT → CON → DEX',
      balticHook: 'Vienuolyne mokęsis raštingas žmogus, LDK kanceliarijos pabėgėlis, burtų knygų ieškotojas.',
      earlyTip: '1–2 lygyje paimk Mage Armor, Shield, Find Familiar (pelėda!), Sleep ir Detect Magic (ritualas!). 2 lygyje gauni mokyklą (Divination, Abjuration, Chronurgy, Bladesinging, Evocation).',
      midLowTip: '3–4 lygyje Web ir Misty Step yra būtini! Pas Gedvydą nusipirk 100 GP perlą (Identify) ir kopijuok rastus ritinius į savo knygą.',
      midHighTip: '5–10 lygyje tu — mūšio lauko architektas: Counterspell, Fireball, Hypnotic Pattern, Leomund’s Tiny Hut, Polymorph, Wall of Force. Saugok Concentration (Resilient CON / War Caster)!',
      highTip: '11–20 lygyje 6–9 lygio burtai (Mass Suggestion, Forcecage, Simulacrum, Maze, Wish) daro Burtininką galingiausia vėlyvojo žaidimo klase.',
      watchOut: 'Tavo HP mažiausias (d6) — niekada nešykštėk 1 lygio burtų lizdų Shield (+5 AC!) ir Absorb Elements burtams!',
    },
    Sorcerer: {
      stats: 'CHA → CON → DEX',
      balticHook: 'Žaibo trenktas Perkūno vaikas, milžinų kraujas, laumės palikuonis.',
      earlyTip: '1–2 lygyje jau turi Constitution gelbėjimosi metimų įgūdį (puiku koncentracijai!). Rinkis kiekvieną burtą apgalvotai — jų žinosi nedaug, bet 3 lygyje juos sustiprinsi Metamagic!',
      midLowTip: '3 lygyje Metamagic: Twinned Spell (du taikiniai vienam burtui!), Quickened Spell, Careful Spell arba Subtle Spell (burtai be žodžių ir judesių — neįmanoma Counterspell!). Tasha Aberrant Mind / Clockwork Soul duoda daug papildomų burtų!',
      midHighTip: '5–10 lygyje Twinned Haste (ant dviejų karių!) arba Twinned Polymorph (du milžiniški žvėrys!) apverčia bet kokį mūšį. Pirk situacinius ritinius pas Gedvydą!',
      highTip: '11–20 lygyje Subtle Spell derybose ir prieš priešo burtininkus (Counterspell nebeveikia prieš tavo burtus!) paverčia tave neprilygstamu dvikovų kerėtoju.',
      watchOut: 'Kadangi Sorcerer žino labai mažai burtų, neimk 3 panašių žalos burtų — turėk po 1–2 gynybos (Shield, Absorb Elements), 1 judėjimo (Misty Step) ir likusius stipriai kontrolei!',
    },
  };

  const g = classGuides[classId];
  const stageText =
    tier === 'early'
      ? g.earlyTip
      : tier === 'midLow'
      ? g.midLowTip
      : tier === 'midHigh'
      ? g.midHighTip
      : g.highTip;

  return {
    tierTitle,
    budgetBadge: `Pagr. savybės: ${g.stats}`,
    npcQuote: `„Atsiverčiu tavo žvaigždžių ritinį, ${level} lygio keliautojau. Žemaitijoje 1398 m. tavo kelias — ${g.balticHook}“`,
    strategySummary: stageText,
    tips: [
      `Pagrindinių savybių (Ability Scores) prioritetas: ${g.stats}.`,
      `Pradžios ir 3–4 l. gairė: ${tier === 'early' ? g.midLowTip : g.earlyTip}`,
      `Tolesnis augimas: ${tier === 'high' ? g.midHighTip : tier === 'midHigh' ? g.highTip : g.midHighTip}`,
      'Nepamiršk pasikalbėti su visais miestelio meistrais (Kalvėje, Magijos krautuvėje, Šaudykloje, Arklidėse, Odadirbio dirbtuvėje ir Smuklėje) — tavo pasirinktas lygis ir klasė jau įsiminti visame miestelyje!',
    ],
    watchOutNote: g.watchOut,
  };
}
