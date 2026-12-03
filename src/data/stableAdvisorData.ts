import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

export function getStableAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  switch (classId) {
    case 'Paladin': {
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: '1–4 l.: Nuomokis! 5 l.: Find Steed!',
          npcQuote:
            '„Priesaikos riteri, neskubėk 1–4 lygyje pirkti 400 auksinų karo žirgo! Išsinuomok Žemaituką žygiui, o Bajoro karo balną jau gali nusipirkti — jis tiks ir tavo šventajam žirgui 5 lygyje!“',
          strategySummary:
            'Paladinui svarbiausia žinoti 5 lygio lūžį: tada išmoksti burtą Find Steed (nemokamas protingas karo žirgas, kurį gali išsikviesti iš naujo!). Todėl 1–4 lygyje geriau Žemaituką ar Karo žirgą NUOMOTIS dienai, o pirkti ilgalaikę įrangą: Bajoro karo balną (20 GP, Advantage prieš nukritimą!), Kamanas ir Balnakrepšius.',
          watchOutNote:
            'Net išsikvietęs Find Steed 5 lygyje, žirgas ateina BE balno ir BE šarvų (Barding) — todėl Bajoro karo balnas ir žirgo šarvai iš Rimgaudo tau bus būtini visą žaidimą!',
          recommendedItems: [
            {
              itemId: 'horse-zemaitukas',
              kind: 'horse',
              roleTag: 'Žirgas',
              reason: 'Nuoma vos 1 auksinas/d. — greitas (60 pėd.) ir ištvermingas 1–4 lygiui.',
            },
            {
              itemId: 'item-saddle-military',
              kind: 'item',
              roleTag: 'Balnas',
              reason: '20 GP — Advantage metimams neiškristi iš balno; vėliau uždėsi ant Find Steed!',
            },
            {
              itemId: 'item-bit-and-bridle',
              kind: 'item',
              roleTag: 'Įranga',
              reason: '2 GP — būtinos žirgui valdyti kovoje.',
            },
            {
              itemId: 'item-saddlebags',
              kind: 'item',
              roleTag: 'Įranga',
              reason: '4 GP — 30 svarų papildomai įrangai ir atsarginėms ietims.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: '5+ l.: Šarvai tavo Find Steed žirgui!',
        npcQuote:
          '„Tau jau paklūsta šventasis karo žirgas (Find Steed)! Mano darbas — aprengti jį Kniedytos odos brigantina (AC 12+DEX) ir Bajoro karo balnu, kad abiejų nepajudintų jokia ietis.“',
        strategySummary:
          '5–20 lygyje tavo Find Steed (ar 13 l. Find Greater Steed) yra nuostabus kovos partneris, nes savęs stiprinimo burtai (pvz., Shield of Faith, Aid, Cure Wounds) veikia ir žirgą! Aprenk jį Žirgo virintos odos arba Kniedytos odos šarvais (Barding) ir Bajoro karo balnu — o jei reikia antrojo nešulinio arklio stovyklai, pirk Darbinį arklį.',
        watchOutNote:
          'Jei tavo Find Steed žūva, jo šarvai ir balnas lieka ant žemės — nepamiršk jų surinkti po mūšio!',
        recommendedItems: [
          {
            itemId: 'item-saddle-military',
            kind: 'item',
            roleTag: 'Balnas',
            reason: '20 GP — Advantage neiškristi iš balno net nuo stipriausių smūgių.',
          },
          {
            itemId: 'item-barding-studded',
            kind: 'item',
            roleTag: 'Žirgo šarvai',
            reason: '180 GP — stipriausi odiniai žirgo šarvai (AC 12 + žirgo DEX) be Stealth baudos.',
          },
          {
            itemId: 'item-barding-leather',
            kind: 'item',
            roleTag: 'Alternatyva',
            reason: '40 GP — taupesnis variantas (AC 11 + DEX), kol taupai brigantinai.',
          },
          {
            itemId: 'horse-warhorse',
            kind: 'horse',
            roleTag: 'Žirgas',
            reason: '400 GP (arba per Find Steed!) — Trampling Charge ataka ir 60 pėdų greitis.',
          },
        ],
      };
    }

    case 'Fighter':
    case 'Barbarian': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: '1–2 l.: Taupyk — nuomokis Žemaituką',
          npcQuote:
            '„Pradedančiam kariui siūlau išsinuomoti mano Žemaituką už 1 auksiną dienai — pelkėse ir žygyje pamatysi, ką reiškia 60 pėdų greitis per ėjimą!“',
          strategySummary:
            '1–2 lygyje dar neturi 75–400 GP žirgo pirkimui, todėl drąsiai naudokis Rimgaudo NUOMA (į kainą įeina balnas ir kamanos!). Žemaitukas (1 GP/d.) dvigubai pagreitina tavo judėjimą ir leidžia žaibiškai pasiekti priešo šaulius.',
          watchOutNote:
            'Jei žirgas žūva kovoje, nuomininkas turi padengti jo kainą — 1–2 lygyje naudok žirgą kelionei ir priartėjimui, o prieš pavojingą pasalą nulipk (kainuoja tik pusę tavo judėjimo)!',
          recommendedItems: [
            {
              itemId: 'horse-zemaitukas',
              kind: 'horse',
              roleTag: 'Žirgas',
              reason: 'Nuoma 1 GP/d. (pirkimas 75 GP) — 60 pėd. greitis, puikus žemaitiškas žirgas.',
            },
            {
              itemId: 'horse-draft',
              kind: 'horse',
              roleTag: 'Alternatyva',
              reason: 'Nuoma 5 SP/d. — jei grupei reikia arklio sunkiems šarvams ir grobiui vežti (540 lb.).',
            },
            {
              itemId: 'item-saddlebags',
              kind: 'item',
              roleTag: 'Įranga',
              reason: '4 GP — sulicoms, atsarginiam maistui ir taranui sukrauti.',
            },
            {
              itemId: 'item-bit-and-bridle',
              kind: 'item',
              roleTag: 'Įranga',
              reason: '2 GP — kai nuspręsi įsigyti nuosavą žirgą.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: '3–4 l.: Nuosavas Žemaitukas + Karo balnas',
          npcQuote:
            '„3–4 lygyje jau verta turėti savo Žemaituką (75 GP) su Bajoro karo balnu — ypač jei 4 lygyje pasirinksi Mounted Combatant talentą!“',
          strategySummary:
            '75 GP Žemaitukas su Bajoro karo balnu (20 GP) ir Virintos odos žirgo šarvais (40 GP) paverčia tave tikru LDK bajoru raiteliu. Su Controlled Mount taisykle žirgas gali naudoti Dash arba Disengage kas ėjimą, o tu atliksi pilnas atakas (net su Raitelio ietimi — 1d12 viena ranka su skydu!).',
          watchOutNote:
            'Kovoje su 13 HP Žemaituku vienas priešo AoE burtas gali jį pakirsti — jei kovoji raitas nuolat, 4 lygyje imk Mounted Combatant feat arba taupyk Karo žirgui!',
          recommendedItems: [
            {
              itemId: 'horse-zemaitukas',
              kind: 'horse',
              roleTag: 'Žirgas',
              reason: '75 GP — geriausias kainos, greičio (60 pėd.) ir ištvermės derinys.',
            },
            {
              itemId: 'item-saddle-military',
              kind: 'item',
              roleTag: 'Balnas',
              reason: '20 GP — Advantage prieš nukritimą iš balno mūšyje.',
            },
            {
              itemId: 'item-barding-leather',
              kind: 'item',
              roleTag: 'Žirgo šarvai',
              reason: '40 GP — padidina žirgo AC, kad nepramuštų kiekviena strėlė.',
            },
            {
              itemId: 'item-saddlebags',
              kind: 'item',
              roleTag: 'Įranga',
              reason: '4 GP — vieta ietims, virvei ir trofėjams.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: '5+ l.: Sunkusis bajoro karo žirgas + brigantina',
        npcQuote:
          '„Tikram bajorui ir 5+ lygio kariui — mano Sunkusis karo žirgas (400 GP) su Kniedytos odos brigantina! Kai toks įsibėgėja su Trampling Charge, kryžiuočių pėstininkai skrenda į šalis!“',
        strategySummary:
          '5–20 lygyje Sunkusis bajoro karo žirgas (19 HP, 60 pėd. greitis, Trampling Charge) kartu su Bajoro karo balnu ir Žirgo kniedytos odos brigantina (180 GP) suteikia neprilygstamą mobilumą atvirame mūšyje. Su Cavalier Fighter subklase arba Mounted Combatant talentu tampi beveik nenugalimu raiteliu!',
        watchOutNote:
          'Nepamiršk kasdienio pašaro (5 CP/d.) ir kad į siaurus požemius žirgo neįsivesi — palik jį saugiai prižiūrimą arba su sąjungininku prie įėjimo.',
        recommendedItems: [
          {
            itemId: 'horse-warhorse',
            kind: 'horse',
            roleTag: 'Žirgas',
            reason: '400 GP — 19 HP, 60 pėd. greitis ir galingas Trampling Charge antpuolis!',
          },
          {
            itemId: 'item-barding-studded',
            kind: 'item',
            roleTag: 'Žirgo šarvai',
            reason: '180 GP — geriausi lengvieji žirgo šarvai (AC 12 + žirgo DEX).',
          },
          {
            itemId: 'item-saddle-military',
            kind: 'item',
            roleTag: 'Balnas',
            reason: '20 GP — laikys tave balne per bet kokią ataką.',
          },
          {
            itemId: 'item-saddlebags',
            kind: 'item',
            roleTag: 'Įranga',
            reason: '4 GP — būtina ilgesniems kariniams žygiams.',
          },
        ],
      };
    }

    case 'Ranger':
    case 'Rogue': {
      return {
        tierTitle,
        budgetBadge: 'Tikslas: Greitas Žemaitukas žvalgybai ir šaudymui',
        npcQuote:
          '„Žvalgui ir raitam lankininkui nėra geresnio žirgo visoje LDK už mūsų Žemaituką! Jis nesibaido pelkių, šauna kaip vėjas (60 pėdų), o su lengvu balnu lengvai atsitrauksi po kiekvieno šūvio!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Raitas šaulys (Ranger ar Rogue su lanku/arbaletu) ant Žemaituko gali naudoti žirgo 60 pėdų judėjimą + Dash (120 pėdų!) arba Disengage, laikydamas priešus nuolat už 100+ pėdų! 1–2 lygyje nuomokis (1 GP/d.), o 3–4 lygyje pirk nuosavą Žemaituką.'
            : '5+ lygyje nuosavas Žemaitukas su Bajoro karo balnu ir Virintos odos (arba Kniedytos odos) šarvais leidžia be vargo išvengti priešo artimos kovos karių. Jei žaidi Beast Master Ranger (mažoji rasė — Barzdukas), savo Medium žvėrį net gali naudoti kaip nuosavą žirgą su balnu iš Rimgaudo!',
        watchOutNote:
          'Venk Žirgo pakulinio pošarvio (Padded Barding) — jis duoda Disadvantage žirgo Stealth metimams! Žvalgo žirgui rinkis Virintos arba Kniedytos odos šarvus.',
        recommendedItems: [
          {
            itemId: 'horse-zemaitukas',
            kind: 'horse',
            roleTag: 'Žirgas',
            reason: '75 GP (nuoma 1 GP/d.) — 60 pėd. greitis tobulas „šauk ir atsitrauk“ taktikai!',
          },
          {
            itemId: tier === 'early' ? 'item-saddle-riding' : 'item-saddle-military',
            kind: 'item',
            roleTag: 'Balnas',
            reason:
              tier === 'early'
                ? '10 GP — lengvas ir patogus kasdienis jojamasis balnas.'
                : '20 GP — leidžia šaudyti raitam ir neiškristi net per staigų posūkį.',
          },
          {
            itemId: tier === 'early' || tier === 'midLow' ? 'item-barding-leather' : 'item-barding-studded',
            kind: 'item',
            roleTag: 'Žirgo šarvai',
            reason:
              tier === 'early' || tier === 'midLow'
                ? '40 GP — tyli odinė apsauga tavo Žemaitukui.'
                : '180 GP — maksimali apsauga be jokios Stealth baudos.',
          },
          {
            itemId: 'item-saddlebags',
            kind: 'item',
            roleTag: 'Įranga',
            reason: '4 GP — atsarginiams strėlių ryšuliams ir žvalgybos atsargoms.',
          },
        ],
      };
    }

    case 'Wizard':
    case 'Sorcerer':
    case 'Warlock':
    case 'Bard':
    case 'Cleric':
    case 'Druid':
    case 'Artificer':
    case 'Monk':
    default: {
      const isCaster = classId !== 'Monk';
      const isWizardOrRitual = classId === 'Wizard' || classId === 'Bard';
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Taupus kelionės žirgas arba bendras nešulinis'
            : 'Mobilus burtininkas ir saugi distancija',
        npcQuote: isCaster
          ? '„Burtininke, kam tau pėsčiomis klampti per purvą su sunkia knyga ir kuprine? Paimk ramų Darbinį arklį komandos mantai arba Žemaituką — galėsi leisti burtus iš saugaus atstumo!“'
          : '„Kūlgrindų bėgikas pats greitas kaip vėjas, bet ilgoje kelionėje tarp miestelių Žemaitukas ar nešulinis arklys sutaupys tavo kojas mūšiui!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje visai grupei ypač apsimoka vienas bendras Darbinis arklys (50 GP arba 5 SP/d. nuoma, neša net 540 svarų!) su Nešuliniu balnu (5 GP) — jis perveš palapines, maistą, šarvus ir grobį. O jei nori asmeninio mobilumo kovoje, Žemaitukas (60 pėd. greitis + Disengage!) leis burtininkui niekada nepakliūti į priešo kirvio nuotolį!'
            : isWizardOrRitual
            ? '5+ lygyje Wizard ir Bard gali išmokti Phantom Steed (3 lygio ritualas — nemokamas 100 pėd. greičio žirgas valandai!), bet tikras Žemaitukas su Balnakrepšiais ir Jojamuoju balnu vis tiek nepakeičiamas daiktams vežti ir kai nėra laiko 11 min. ritualui.'
            : '5+ lygyje nuosavas Žemaitukas su Jojamuoju ar Karo balnu ir odiniais šarvais suteikia burtininkui neįtikėtiną kontrolę mūšio lauke — su žirgo Disengage gali pabėgti iš apsupties nesunaudojęs savo Action ar Misty Step!',
        watchOutNote:
          'Jei žirgas valdomas kaip Controlled Mount, jis veikia TUO PAČIU iniciatyvos ėjimu kaip tu ir gali naudoti Dash, Disengage arba Dodge, kol tu paleidi savo burtus!',
        recommendedItems: [
          {
            itemId: tier === 'early' ? 'horse-draft' : 'horse-zemaitukas',
            kind: 'horse',
            roleTag: 'Žirgas',
            reason:
              tier === 'early'
                ? '50 GP (nuoma 5 SP/d.) — neša 540 lb. grupės mantos ir grobio.'
                : '75 GP — 60 pėd. greitis leidžia burtininkui visada išlaikyti saugų atstumą!',
          },
          {
            itemId: tier === 'early' ? 'item-saddle-pack' : 'item-saddle-riding',
            kind: 'item',
            roleTag: 'Balnas',
            reason:
              tier === 'early'
                ? '5 GP — pritaikytas kroviniams, skrynioms ir palapinėms.'
                : '10 GP — lengvas, patogus jojamasis balnas kelionėms ir manevrams.',
          },
          {
            itemId: 'item-saddlebags',
            kind: 'item',
            roleTag: 'Įranga',
            reason: '4 GP — saugi vieta ritiniams, knygoms, maistui ir vaistažolėms.',
          },
          {
            itemId: tier === 'early' ? 'item-bit-and-bridle' : 'item-barding-leather',
            kind: 'item',
            roleTag: tier === 'early' ? 'Įranga' : 'Žirgo šarvai',
            reason:
              tier === 'early'
                ? '2 GP — patikimas žirgo valdymas kelyje.'
                : '40 GP — apsaugo žirgą nuo atsitiktinių priešo strėlių.',
          },
        ],
      };
    }
  }
}
