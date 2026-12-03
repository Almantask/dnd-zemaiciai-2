import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

export function getGeneralShopAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  switch (classId) {
    case 'Rogue': {
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Spąstai, laužtuvas ir bėgimo triukai',
          npcQuote:
            '„Šnipui mano Svirnas — tikra aukso kasykla! Už porą auksinų čia gausi Geležinių „ežių“, šratų bėgimui pridengti, laužtuvą ir kreidos žymėti labirintams.“',
          strategySummary:
            'Vagis (ypač Thief su Fast Hands per Bonus Action!) gali paversti 1 GP daiktus galingais kovos ginklais: Geležiniai šratai (Ball Bearings) pargriauna persekiotojus, Geležiniai „ežiai“ (Caltrops) sustabdo jų judėjimą, o Laužtuvas (Crowbar) suteikia Advantage jėgos metimams laužant skrynias ir duris.',
          watchOutNote:
            'Visada nešiokis Kreidos (1 CP) požemių koridoriams žymėti ir 3 m Uosinę kartį (5 CP) spąstams iš toli tikrinti — pigiausi daiktai parduotuvėje dažnai išgelbsti gyvybę!',
          recommendedItems: [
            {
              itemId: 'ball-bearings',
              roleTag: 'Taktika',
              reason: '1 GP — 10×10 pėd. plotas, kuriame priešai krenta Prone (DEX DC 10)!',
            },
            {
              itemId: 'caltrops',
              roleTag: 'Taktika',
              reason: '1 GP — stabdo persekiotojus siaurame koridoriuje ir lėtina greitį 10 pėdų.',
            },
            {
              itemId: 'crowbar',
              roleTag: 'Įrankiai',
              reason: '2 GP — suteikia Advantage STR metimams laužant užrakintas duris ar skrynias.',
            },
            {
              itemId: 'grappling-hook',
              roleTag: 'Įranga',
              reason: '2 GP — kartu su 15 m virve leidžia užlipti ant pilies sienos ar stogo.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Šnipo aukšto lygio Hanzos įranga',
        npcQuote:
          '„Patyrusiam žvalgui metas Hanzos prabangos: Kalnų krištolo lęšis spąstams ir klastotėms tikrinti, Drevininko geinys lipimui, o jei kišenė pilna — Jūrininkų žiūronas!“',
        strategySummary:
          '5+ lygyje investuok į profesionalius žvalgybos įrankius: Drevininko (kopimo) įrankius (25 GP — saugus lipimas uolomis ir sienomis), Kalnų krištolo lęšį (100 GP — Advantage Investigation metimams tikrinant smulkius spąstus ir dokumentus!) bei Kalvio spyną + Geležinius pančius belaisviams.',
        watchOutNote:
          'Jūrininkų žiūronas kainuoja net 1 000 GP (100 kapų!), bet leidžia stebėti Ordino pilies sargybas iš saugaus atstumo dar dieną prieš šturmą.',
        recommendedItems: [
          {
            itemId: 'magnifying-glass',
            roleTag: 'Įrankiai',
            reason: '100 GP — Advantage tiriant smulkius užraktus, nuodų pėdsakus ir dokumentus.',
          },
          {
            itemId: 'climbers-kit',
            roleTag: 'Įranga',
            reason: '25 GP — leidžia prisisegti lipant, kad nukritus nenusiristum žemyn.',
          },
          {
            itemId: 'manacles',
            roleTag: 'Taktika',
            reason: '2 GP — DC 20 išsilaisvinti; patikima, kai reikia paimti šnipą gyvą.',
          },
          {
            itemId: 'spyglass',
            roleTag: 'Alternatyva',
            reason: '1 000 GP (aukštam lygiui) — padidina matomumą dvigubai tolimai žvalgybai.',
          },
        ],
      };
    }

    case 'Ranger':
    case 'Druid': {
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Girių žygio ir pasalos rinkinys'
            : 'Pilnas ekspedicijos vedlio komplektas',
        npcQuote:
          '„Girių vedliui Svirne svarbiausia — geri spąstai žvėrims, kaulinis švilpukas, kanapinė virvė ir palapinė, kad visa kuopa nesušlaptų naktį pelkėje!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Pėdsekiui ir žyniui 1–4 lygyje būtina patikima stovyklos ir pasalos įranga: Geležiniai spąstai (5 GP — 1d4 žalos ir sustabdo judėjimą!), Kanapinė virvė (1 GP), Kaulinis švilpukas (5 CP — signalas komandai girioje) ir Dvivietė palapinė.'
            : '5+ lygyje pasirūpink Drevininko (kopimo) įrankiais (25 GP) aukštoms stebėjimo vietoms medžiuose, Žalvariniu skambučiu su virve (paprasta stovyklos signalizacija naktį!), Žvejybos reikmenimis ir (11+ l.) Jūrininkų žiūronu.',
        watchOutNote:
          'Jei grupėje yra žmonių BE Darkvision, būtinai paimk Lajaus lempą (5 SP) ir Deguto/Aliejaus (1 SP) — šviečia ilgiau ir ryškiau nei deglai!',
        recommendedItems: [
          {
            itemId: 'hunting-trap',
            roleTag: 'Taktika',
            reason: '5 GP — puiki pasala naktį aplink stovyklą arba siaurame miško take (DC 13 STR).',
          },
          {
            itemId: 'signal-whistle',
            roleTag: 'Įranga',
            reason: '5 denarai — greitas ir aiškus signalas komandai rūke ar tankmėje.',
          },
          {
            itemId: tier === 'early' ? 'tent-two-person' : 'climbers-kit',
            roleTag: 'Įranga',
            reason:
              tier === 'early'
                ? '2 GP — apsaugo du keliautojus nuo lietaus ir šalčio naktį.'
                : '25 GP — saugus lipimas į šimtamečius ąžuolus ar uolų skardžius.',
          },
          {
            itemId: tier === 'high' ? 'spyglass' : 'rope-hempen',
            roleTag: tier === 'high' ? 'Alternatyva' : 'Būtina',
            reason:
              tier === 'high'
                ? '1 000 GP — matai priešo būrius dvigubai toliau nei kiti.'
                : '1 GP — 15 metrų tvirtos virvės; būtina kiekviename žygyje!',
          },
        ],
      };
    }

    case 'Fighter':
    case 'Paladin':
    case 'Barbarian': {
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Kario būtiniausi daiktai: 10–15 GP'
            : 'Šturmo ir žygio vado įranga',
        npcQuote:
          '„Kary, vien kardu užrakintų pilies durų neatidarysi! Pasiimk mano Nešiojamą ąžuolinį taraną, galąstuvą, žygio skiltuvę ir geležinę grandinę belaisviams.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje pasirūpink baziniu žygio komplektu: Kuprine, Gertuve, Skiltuve, Deglais (jei neturi Darkvision), Galąstuvu (1 CP — ginklo priežiūrai) ir Ąžuoliniu taranu (4 GP — prideda +4 prie STR metimų išlaužiant duris, o su padėjėju dar ir Advantage!).'
            : '5+ lygyje tu jau jėgos centras: Nešiojamas taranas, Geležinė grandinė + Kalvio spyna (užrakinti pabaisas ar duris!), Sunkus kūjis / Kastuvas kliūtims griauti ir Kaustyta skrynia (5 GP) savo augančiam turtui bei atsarginiams ginklams vežime ar stovykloje laikyti.',
        watchOutNote:
          'Nešiojamas taranas sveria 35 svarus, o skrynia — 25 svarus! Jei nenori tempti ant nugaros, Arklidėse išsinuomok arba nusipirk Darbinį arklį su nešuliniu balnu.',
        recommendedItems: [
          {
            itemId: 'portable-ram',
            roleTag: 'Taktika',
            reason: '4 GP — +4 prie STR metimų laužant duris (ir Advantage su pagalbininku!).',
          },
          {
            itemId: 'tinderbox',
            roleTag: 'Būtina',
            reason: '5 grašiai — greita ugnis laužui, deglams ir dervos puodynėms.',
          },
          {
            itemId: tier === 'early' ? 'whetstone' : 'chain-10ft',
            roleTag: tier === 'early' ? 'Įranga' : 'Taktika',
            reason:
              tier === 'early'
                ? '1 denaras — ginklo priežiūrai ir tikrai kario dvasiai prie laužo.'
                : '5 GP — 3 metrai tvirtos grandinės (10 HP, DC 20 nutraukti) durims ar belaisviams.',
          },
          {
            itemId: tier === 'early' ? 'oil-flask' : 'chest',
            roleTag: tier === 'early' ? 'Taktika' : 'Įranga',
            reason:
              tier === 'early'
                ? '1 grašis — padega žemę (5 ugnies žalos) arba apšviečia lempą 6 valandas.'
                : '5 GP — kaustyta skrynia (su Kalvio spyna) brangiam grobiui saugoti.',
          },
        ],
      };
    }

    case 'Wizard':
    case 'Artificer': {
      return {
        tierTitle,
        budgetBadge: 'Mokslinčiaus ir išradėjo Svirno atsargos',
        npcQuote:
          '„Raštingam žmogui ir išradėjui turiu geriausio ąžuolo gumbų rašalo, pergamento, stiklo buteliukų, skriemulių ir Hanzos kalnų krištolo lęšį!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje Svirne apsirūpink rašymo priemonėmis (Pergamentas, Žąsies plunksna, Rašalas — žemėlapiams ir užrašams), Kreida (ritualams ir požemiams), Hanzos stiklo buteliukais alchemijai ir Sėmenų aliejumi (kombas su Fire Bolt prideda +5 ugnies žalos!).'
            : '5+ lygyje investuok į Hanzos importą: Kalnų krištolo lęšį (100 GP — Advantage tiriant senovinius įrašus ir mechanizmus), Smėlio laikrodį (25 GP — tiksliam burtų trukmės sekimui), Rankraštinę knygą (25 GP) ir Antspaudų vašką diplomatiniams laiškams.',
        watchOutNote:
          'Paprastas ąžuolo gumbų rašalas (10 GP) tinka laiškams ir užrašams, bet burtams įrašyti į Spellbook reikės specialaus Magiško rašalo iš Žiniuonio Gedvydo!',
        recommendedItems: [
          {
            itemId: 'parchment',
            roleTag: 'Įranga',
            reason: '1 grašis — žemėlapiams, laiškams, sutartims ir runų eskizams.',
          },
          {
            itemId: 'oil-flask',
            roleTag: 'Taktika',
            reason: '1 grašis — apipiltas priešas gauna +5 papildomos žalos nuo ugnies burtų!',
          },
          {
            itemId: tier === 'early' ? 'glass-bottle' : 'magnifying-glass',
            roleTag: tier === 'early' ? 'Įranga' : 'Įrankiai',
            reason:
              tier === 'early'
                ? '2 GP — sandarus Hanzos stiklo butelis mėginiams ir eliksyrams.'
                : '100 GP — Advantage tiriant užrašus, spąstus ir magiškus mechanizmus.',
          },
          {
            itemId: tier === 'early' ? 'chalk' : 'hourglass',
            roleTag: 'Įranga',
            reason:
              tier === 'early'
                ? '1 denaras — būtina požemių kryžkelėms žymėti ir ratams brėžti.'
                : '25 GP — tikslus laiko matavimas ritualams ir sudėtingoms operacijoms.',
          },
        ],
      };
    }

    case 'Bard':
    case 'Cleric':
    case 'Sorcerer':
    case 'Warlock':
    case 'Monk':
    default: {
      return {
        tierTitle,
        budgetBadge: 'Patikimas keliautojo ir derybininko rinkinys',
        npcQuote:
          '„Kiekvienas protingas keliautojas žino: laužas, sausa gertuvė, virvė ir žalvarinis skambutis prie palapinės išgelbsti dažniau nei brangiausias kardas!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje pasirūpink šviesa ir poilsiu: Lajaus lempa (5 SP) arba Žvakėmis (1 CP), Skiltuve (5 SP), Odinė gertuvė (2 SP), Kanapinė virvė (1 GP) ir 3 m Uosinė kartis (5 CP — saugiausias būdas patikrinti įtartinas grindis ar pelkės gylį).'
            : '5+ lygyje pasirūpink patogiu žygiu ir derybų priemonėmis: Antspaudų vaškas + Pergamentas oficialiems raštams, Pirklio svarstyklės (5 GP — patikrinti aukso svorį ir brangakmenius!), Žalvarinis skambutis stovyklos sargybai ir Smėlio laikrodis.',
        watchOutNote:
          'Net jei tavo veikėjas turi Light cantrip ar Darkvision, Darkvision vis tiek suteikia Disadvantage Perception metimams visiškoje tamsoje — lempa ar žvakė išsprendžia šį trūkumą!',
        recommendedItems: [
          {
            itemId: 'lamp',
            roleTag: 'Būtina',
            reason: '5 grašiai — 15 pėdų ryškios + 30 pėdų prieblandos šviesos net 6 valandas!',
          },
          {
            itemId: 'pole-10ft',
            roleTag: 'Taktika',
            reason: '5 denarai — klasikinė D&D priemonė spąstams ir kūlgrindos gyliui tikrinti.',
          },
          {
            itemId: tier === 'early' ? 'bedroll' : 'bell',
            roleTag: 'Įranga',
            reason:
              tier === 'early'
                ? '1 GP — šiltas guolis geram Long Rest bet kokiame ore.'
                : '1 GP — pririštas prie virvės aplink stovyklą pažadins visus prisiartinus priešui!',
          },
          {
            itemId: tier === 'early' ? 'waterskin' : 'merchants-scale',
            roleTag: 'Įranga',
            reason:
              tier === 'early'
                ? '2 grašiai — be vandens per vieną dieną prasideda Exhaustion (išsekimas).'
                : '5 GP — tiksliai pasverk auksą, deimantus ir trofėjus, kad niekas neapgautų.',
          },
        ],
      };
    }
  }
}
