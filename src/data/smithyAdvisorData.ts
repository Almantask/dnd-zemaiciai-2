import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

export function getSmithyAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  switch (classId) {
    case 'Fighter':
    case 'Paladin': {
      const isPaladin = classId === 'Paladin';
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 16–18',
          npcQuote: isPaladin
            ? '„Priesaikos riteriui pirmiausia reikia tvirto geležinio skydo ir grandinių — kad galėtum stoti tarp priešo kirvio ir saviškių.“'
            : '„Bajoro ar samdinio gyvybė prasideda nuo gero plieno. 1–2 lygyje neišleisk visko puošmenoms — paimk patikimą geležį ir kelias svaidomąsias sulicas.“',
          strategySummary:
            'Pradžioje svarbiausia pasiekti AC 16–18 su Pilnu grandininiu šarvu (Chain Mail) ir Baltiška pavėza (arba rinktis dvirankį kalaviją / bardišių, jei pasirinkai Great Weapon Fighting). Turėk bent kelias Sulicas (Javelin), kad neliktum bejėgis prieš tolimus ar skraidančius priešus.',
          watchOutNote:
            'Pilnas grandininis šarvas (Chain Mail) reikalauja bent 13 STR ir suteikia Disadvantage Stealth metimams. Jei kovoji su DEX (končiaru ar lanku), rinkis Kniedytą odinę brigantiną arba Grandininius marškinius.',
          recommendedItems: [
            {
              itemId: 'chain-mail',
              roleTag: 'Šarvai',
              reason: 'Patikimas AC 16 be DEX priklausomybės — klasikinis sunkiojo kario pamatas.',
            },
            {
              itemId: 'shield',
              roleTag: 'Skydas',
              reason: '+2 prie AC (iš viso AC 18), idealiai tinka laikant priekinę liniją.',
            },
            {
              itemId: 'longsword',
              roleTag: 'Ginklas',
              reason: 'Universalus (1d8 su skydu arba 1d10 abiem rankomis) — patikimiausias pasirinkimas.',
            },
            {
              itemId: 'javelin',
              roleTag: 'Atsarginis',
              reason: 'Vos 5 grašiai už svaidomąją akstį — leidžia pulti su STR per 30/120 pėd. nuotolį.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 17–19 + sidabras',
          npcQuote:
            '„3–4 lygyje jau nebe naujokas — metas keisti seną kolčugą į Plokštelinius šarvus (Splint) ir pagalvoti apie pasidabruotą ašmenį prieš vilkatus bei nakties pabaisas.“',
          strategySummary:
            'Plokšteliniai šarvai (200 GP) pakelia AC iki 17 (19 su skydu) už prieinamą kainą. 4 lygyje jei imi Polearm Master ar Great Weapon Master — pats laikas pereiti prie Alebardos, Gleivijos ar Dvirankio kalavijo. Taip pat verta pasidabruoti ginklą arba įsigyti Mėnulio paliestą kalaviją.',
          watchOutNote:
            'Plokšteliniai šarvai (Splint) reikalauja 15 STR — be to tavo judėjimo greitis sumažės 10 pėdų.',
          recommendedItems: [
            {
              itemId: 'splint-armor',
              roleTag: 'Šarvai',
              reason: 'AC 17 už 200 GP — geriausias kainos ir šarvų santykis iki pilnų plokštinių.',
            },
            {
              itemId: 'halberd',
              roleTag: 'Ginklas',
              reason: '1d10 + 10 pėdų siekis (Reach) — mirtinas derinys su Polearm Master ar Sentinel.',
            },
            {
              itemId: 'magic-silvered-weapon',
              roleTag: 'Taktika',
              reason: 'Įveikia vilkatių, velnių ir daugelio nakties pabaisų atsparumą paprastam plienui.',
            },
            {
              itemId: 'magic-moon-touched',
              roleTag: 'Magiškas',
              reason: 'Pats pigiausias magiškas ginklas (100 GP + bazė) — pramuša nemagiškos žalos atsparumą ir šviečia tamsoje.',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 18–21 + magiškas plienas',
          npcQuote: isPaladin
            ? '„Nuo 5 lygio tavo smūgiai šviečia šventa galia, o riteriui jau dera tikri Pilni plokštiniai šarvai ir runomis užkalbėtas kalavijas!“'
            : '„Dabar jau kerti du kartus per ėjimą — kiekvienas +1 prie ginklo atsiperka dvigubai. Metas rimtiems šarvams ir užkerėtam plienui.“',
          strategySummary:
            '5–10 lygyje didžiausias šuolis yra Pilni riterio plokštiniai šarvai (AC 18, 20 su skydu) arba Adamantino šarvai (visiškai panaikina kritinių smūgių papildomą žalą!). Priešai šiame lygyje dažnai atsparūs paprastiems ginklams, todėl ginklas +1 arba Žiemgalio šerkšno kalavijas tampa būtinybe.',
          watchOutNote:
            'Pilni plokštiniai šarvai (1 500 GP) — didžiausia investicija; jei dar neturi tiek auksinų, pirmiau pirk Užkerėtą ginklą +1 (500 GP) arba Skydą +1 (600 GP).',
          recommendedItems: [
            {
              itemId: 'plate-armor',
              roleTag: 'Šarvai',
              reason: 'AC 18 (su skydu — AC 20). Auksinis sunkiojo riterio standartas.',
            },
            {
              itemId: 'magic-weapon-plus-1',
              roleTag: 'Magiškas',
              reason: '+1 atakai ir žalai su kiekvienu Extra Attack smūgiu — įveikia nemagiškų ginklų atsparumą.',
            },
            {
              itemId: 'magic-adamantine-armor',
              roleTag: 'Šarvai',
              reason: 'Bet koks priešo kritinis pataikymas tampa paprastu smūgiu — išgelbsti gyvybę priekinėje linijoje.',
            },
            {
              itemId: 'magic-shield-armor-plus-1',
              roleTag: 'Skydas',
              reason: 'Skydas +1 (600 GP) duoda +3 AC be jokio Attunement lizdo!',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano arsenalas: 2 000–4 500+ GP',
        npcQuote:
          '„Tokiam didvyriui paprasto plieno neužteks. Pažvelk į mano švytinčią vitriną — Gabijos liepsna, Perkūno kūjis ir Kunigaikščio kalimo +2 ašmenys laukia vertos rankos!“',
        strategySummary:
          '11–20 lygyje su 2–3 (o Karys ir 4) atakomis per ėjimą ginklai su papildoma stichine žala kiekvienam smūgiui (Gabijos liepsnos kalavijas +2d6 ugnies arba Žiemgalio šerkšno kalavijas +1d6 šalčio) drastiškai padidina bendrą žalą. Derink su Užkerėtu skydu/šarvais +1 ir Sargo ginklu iniciatyvai.',
        watchOutNote:
          'Dauguma legendinių ginklų reikalauja Attunement (maks. 3 magiški daiktai vienu metu). Ginklas +2 ir Skydas +1 nereikalauja Attunement — jie puikiai taupo lizdus!',
        recommendedItems: [
          {
            itemId: 'magic-flame-tongue',
            roleTag: 'Magiškas',
            reason: '+2d6 ugnies žalos KIEKVIENAM pataikymui — su Fighter 3 atakomis tai +6d6 žalos per ėjimą!',
          },
          {
            itemId: 'magic-perkuno-kujis',
            roleTag: 'Alternatyva',
            reason: 'Ginklas +2 su griaustinio galia — galingas ir tematiškai tobulas baltų kariui.',
          },
          {
            itemId: 'magic-weapon-plus-2',
            roleTag: 'Ginklas',
            reason: '+2 pataikymui ir žalai be Attunement — patikima prieš aukšto AC priešus.',
          },
          {
            itemId: 'magic-shield-armor-plus-1',
            roleTag: 'Šarvai',
            reason: 'Plokštiniai šarvai +1 arba Skydas +1 — pakelia AC iki 21–22.',
          },
        ],
      };
    }

    case 'Barbarian': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: didelis ašmuo + 2 kirveliai',
          npcQuote:
            '„Girių kariui sunkūs geležiniai šarvai tik maišo įniršiui! Paimk mano dvirankį bardišių arba sunkųjį karo kūjį — tegul priešai bijo tavo šauksmo.“',
          strategySummary:
            'Pradžioje tavo Unarmored Defense (10 + DEX + CON) dažnai prilygsta pradiniams šarvams. Pagrindinis pirkinys — Dvirankis bardišius (1d12, puikiai tinka vėlesniam Brutal Critical!) arba Sunkusis karo kūjis (2d6, stabilesnė žala). Pasiimk Sulicų ar Diržo kirvelių, kad galėtum išlaikyti Rage puldamas iš toli.',
          watchOutNote:
            'Niekada nedėvėk Sunkiųjų šarvų (Heavy Armor) — su jais prarandi visas Rage (Įniršio) galias!',
          recommendedItems: [
            {
              itemId: 'greataxe',
              roleTag: 'Ginklas',
              reason: '1d12 kirtimo žala — klasikinis barbaro pasirinkimas, vėliau stiprėjantis su Brutal Critical.',
            },
            {
              itemId: 'maul',
              roleTag: 'Alternatyva',
              reason: '2d6 bukos žalos už vos 10 GP — didžiausia vidutinė žala 1–4 lygyje.',
            },
            {
              itemId: 'javelin',
              roleTag: 'Atsarginis',
              reason: 'Metimas su STR palaiko tavo Rage, jei priešas per toli priartėti.',
            },
            {
              itemId: 'handaxe',
              roleTag: 'Taktika',
              reason: 'Lengvas ir svaidomas baltiškas diržo kirvelis — patikimas atsarginis ginklas.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 16–17 + sidabras',
          npcQuote:
            '„Jei tavo oda dar nesustorėjo kaip meškos, užsimesk Žvyninius arba Kaltinio antkrūtinio šarvus — vidutiniai šarvai įniršio netrukdo!“',
          strategySummary:
            '3–4 lygyje jei tavo DEX + CON mažesnis nei +5, vidutiniai šarvai (Žvyniniai 50 GP arba vėliau Pusiniai plokštiniai) duos daugiau AC nei Unarmored Defense ir vis tiek leis naudoti Rage bei Fast Movement! 4 lygyje Great Weapon Master nuostabiai dera su Reckless Attack.',
          watchOutNote:
            'Reckless Attack suteikia priešams Advantage prieš tave — todėl kiekvienas papildomas AC taškas (iš vidutinių šarvų) labai praverčia.',
          recommendedItems: [
            {
              itemId: 'scale-mail',
              roleTag: 'Šarvai',
              reason: 'AC 14 + DEX (iki +2) = AC 16 už 50 GP; visiškai suderinami su Rage!',
            },
            {
              itemId: 'glaive',
              roleTag: 'Ginklas',
              reason: '10 pėdų siekis (Reach) leidžia kirsti priešui dar nepriartėjus.',
            },
            {
              itemId: 'magic-silvered-weapon',
              roleTag: 'Taktika',
              reason: 'Pasidabruotas bardišius ar kūjis pramuša vilkatių atsparumą.',
            },
            {
              itemId: 'magic-moon-touched',
              roleTag: 'Magiškas',
              reason: 'Nebrangus magiškas ginklas, užtikrinantis pilną žalą prieš dvasias ir pabaisas.',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Half Plate + magiškas ginklas',
          npcQuote:
            '„Dabar jau kerti du sykius ir bėgi greičiau už žirgą! Bajoro pusiniai plokštiniai šarvai (AC 17) ir užkerėtas ginklas +1 pavers tave nesustabdoma siena.“',
          strategySummary:
            '5–10 lygyje Bajoro pusiniai plokštiniai šarvai (Half Plate, 750 GP) su +2 DEX duoda AC 17 be jokio konflikto su Rage ar Fast Movement. Taip pat privalai turėti magišką ginklą (+1 arba Sargo ginklą, kad visada pirmas įjungtum Rage prieš priešams smogiant!).',
          watchOutNote:
            'Jei nespėji įjungti Rage prieš priešo pirmąjį ėjimą, prarandi atsparumą žalai — Sargo (Weapon of Warning) ginklas išsprendžia šią problemą suteikdamas Advantage iniciatyvai ir apsaugą nuo pasalos!',
          recommendedItems: [
            {
              itemId: 'half-plate',
              roleTag: 'Šarvai',
              reason: 'AC 15 + DEX (iki +2) = AC 17 — aukščiausias AC vidutinių šarvų klasėje.',
            },
            {
              itemId: 'magic-weapon-of-warning',
              roleTag: 'Magiškas',
              reason: 'Advantage iniciatyvai ir negali būti užkluptas netikėtai — Rage visada įjungsi pirmas!',
            },
            {
              itemId: 'magic-weapon-plus-1',
              roleTag: 'Ginklas',
              reason: '+1 pataikymui ir žalai — puikiai kompensuoja Great Weapon Master -5 baudą.',
            },
            {
              itemId: 'magic-adamantine-armor',
              roleTag: 'Alternatyva',
              reason: 'Panaikina kritinius pataikymus, kurie dažnai nutinka naudojant Reckless Attack!',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano arsenalas: Perkūno galia',
        npcQuote:
          '„Tikram girių galiūnui — tik Perkūno kūjis „Griaustinis“ arba Gabijos liepsnos kalavijas. Kai tokį pakelsi įniršęs, net Ordino pilies vartai drebės!“',
        strategySummary:
          '11–20 lygyje tavo Brutal Critical ir Reckless Attack daro siaubingą žalą su galingais magiškais ginklais. Perkūno kūjis „Griaustinis“ arba Ginklas +2 garantuoja, kad pataikysi net su Great Weapon Master (-5/+10).',
        watchOutNote:
          'Šiame lygyje pasitikrink, ar tavo Unarmored Defense (kai CON pasiekia 18–20) jau nebeprilygsta Pusiniams plokštiniams šarvams — jei taip, gali kovoti be šarvų arba su Šarvais +1.',
        recommendedItems: [
          {
            itemId: 'magic-perkuno-kujis',
            roleTag: 'Magiškas',
            reason: 'Masyvus +2 karo kūjis su griaustinio galia — svajonių ginklas aukšto lygio barbarui.',
          },
          {
            itemId: 'magic-flame-tongue',
            roleTag: 'Alternatyva',
            reason: 'Papildomi +2d6 ugnies žalos kiekvienam kirtimui (ir padvigubėja per kritinį smūgį!).',
          },
          {
            itemId: 'magic-weapon-plus-2',
            roleTag: 'Ginklas',
            reason: '+2 pataikymui prie Dvirankio bardišiaus be Attunement.',
          },
          {
            itemId: 'magic-shield-armor-plus-1',
            roleTag: 'Šarvai',
            reason: 'Pusiniai plokštiniai šarvai +1 (AC 18 su +2 DEX) dar didesniam atsparumui.',
          },
        ],
      };
    }

    case 'Ranger': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: tylus judėjimas + 2 kovos stiliai',
          npcQuote:
            '„Pėdsekiui girioje negalima žvangėti kaip puodų vežimui! Paimk odinius arba grandininius marškinius, o prie šono — porą trumpųjų kalavijų ar končiarą.“',
          strategySummary:
            'Nors pagrindinis tavo ginklas dažniausiai yra lankas (iš Šaudyklos), Kalvėje pasirūpink artimos kovos atsarga (Trumpieji kalavijai arba Končiaras su Finesse) ir šarvais, kurie netrukdo sėlinti (Stealth).',
          watchOutNote:
            'Žvyniniai šarvai (Scale Mail) duoda Disadvantage Stealth metimams! Žvalgui kur kas geriau Grandininiai marškiniai (Chain Shirt) arba Kniedyta odinė brigantina.',
          recommendedItems: [
            {
              itemId: 'leather-armor',
              roleTag: 'Šarvai',
              reason: 'Nebrangūs (10 GP), lengvi ir visiškai tylūs sėlinant girioje.',
            },
            {
              itemId: 'shortsword',
              roleTag: 'Ginklas',
              reason: 'Light + Finesse (1d6) — idealu kovai dviem ginklais arba kai priešas pribėga prie lankininko.',
            },
            {
              itemId: 'rapier',
              roleTag: 'Alternatyva',
              reason: '1d8 Finesse — stipriausias vienarankis DEX ginklas, jei kovoji su skydu.',
            },
            {
              itemId: 'longbow',
              roleTag: 'Ginklas',
              reason: '1d8 ir 150/600 pėd. nuotolis — jei dar neužsukai į Šaudyklą.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 15–16 be Stealth baudos',
          npcQuote:
            '„Kai pasieksi 3–4 lygį, tavo Kniedyta odinė brigantina arba Grandininiai marškiniai apsaugos nuo vilkų ilčių ir nesukels nė menkiausio garso.“',
          strategySummary:
            'Su +3 DEX Kniedyta odinė brigantina (45 GP, AC 15) prilygsta Grandininiams marškiniams (50 GP, AC 15), bet sveria mažiau ir vėliau toliau augs kartu su tavo DEX! Jei nori kovoti artimoje kovoje su skydu, paimk Pavėzą ir Končiarą.',
          watchOutNote:
            'Jei planuoji kelti DEX iki 18–20, Kniedyta odinė brigantina (12 + DEX) galiausiai pralenks Grandininius marškinius ir nepraras tylumo.',
          recommendedItems: [
            {
              itemId: 'studded-leather-armor',
              roleTag: 'Šarvai',
              reason: '12 + visas DEX modifikatorius, jokios Stealth baudos — tarnaus ilgai.',
            },
            {
              itemId: 'chain-shirt',
              roleTag: 'Alternatyva',
              reason: 'AC 13 + DEX (iki +2) be Stealth baudos — geriau, jei DEX kol kas +2.',
            },
            {
              itemId: 'magic-silvered-weapon',
              roleTag: 'Taktika',
              reason: 'Pasidabruok 10 strėlių arba trumpąjį kalaviją prieš miško vilkatus ir šmėklas.',
            },
            {
              itemId: 'shield',
              roleTag: 'Skydas',
              reason: '+2 AC, jei žaidi artimos kovos pėdsekį su končiaru ar totorišku kardu.',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Kaltinis antkrūtinis / +1 ginklas',
          npcQuote:
            '„Patyrusiam medžiotojui reikia ašmens, kuris neužstringa net ties dvasia, ir šarvo, kuris tylus kaip pelėdos skrydis. Žiūrėk į Kaltinį antkrūtinį arba Bangošio kardą.“',
          strategySummary:
            '5–10 lygyje Kaltinis antkrūtinis (Breastplate, 400 GP) suteikia AC 16 (su +2 DEX) BE Stealth baudos — geriausias vidutinis šarvas žvalgui. Magiškas ginklas +1 (lankui arba kardui) arba Bangošio mėnesienos kardas užtikrina pilną Extra Attack žalą.',
          watchOutNote:
            'Nepamiršk, kad Pusiniai plokštiniai šarvai (Half Plate) duoda +1 AC daugiau nei Antkrūtinis, bet gadina Stealth (Disadvantage)!',
          recommendedItems: [
            {
              itemId: 'breastplate',
              roleTag: 'Šarvai',
              reason: 'AC 14 + DEX (iki +2) = AC 16 ir JOKIOS baudos sėlinimui (Stealth)!',
            },
            {
              itemId: 'magic-weapon-plus-1',
              roleTag: 'Magiškas',
              reason: 'Užkerėtas Kukmedžio lankas +1 arba Končiaras +1 — būtinas 5+ lygyje.',
            },
            {
              itemId: 'magic-bangosis-scimitar',
              roleTag: 'Alternatyva',
              reason: 'Magiškas Finesse kardas artimos kovos šauliui (600 GP) su mėnesienos magija.',
            },
            {
              itemId: 'magic-pelkiu-geluonis',
              roleTag: 'Taktika',
              reason: 'Magiškas durklas „Pelkių geluonis“ — lengvas, nuodingas ir idealus žvalgui.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano arsenalas: tyli mirtis',
        npcQuote:
          '„Vienuoliktame lygyje girioje tu pats tampi legenda. Paimk Kunigaikščio kalimo ginklą +2 ir Sargo durklą prie diržo — niekas tavęs neužklups netikėtai.“',
        strategySummary:
          '11–20 lygyje prioritetas — Ginklas +2 (lankas ar artimos kovos ginklas be Attunement), Sargo ginklas (Weapon of Warning, net nebūtina juo kirsti — užtenka turėti prie savęs, kad visa grupė nebūtų užklupta!) ir Užkerėti lengvieji/vidutiniai šarvai +1.',
        watchOutNote:
          'Jei naudoji Sargo ginklą (Weapon of Warning) tik dėl iniciatyvos Advantage ir apsaugos nuo pasalos, nepamiršk, kad jis užima 1 Attunement lizdą.',
        recommendedItems: [
          {
            itemId: 'magic-weapon-plus-2',
            roleTag: 'Magiškas',
            reason: '+2 pataikymui ir žalai tavo pagrindiniam lankui ar kardui be Attunement.',
          },
          {
            itemId: 'magic-weapon-of-warning',
            roleTag: 'Taktika',
            reason: 'Advantage iniciatyvai ir visa kuopa per 30 pėdų negali būti užklupta netikėtai!',
          },
          {
            itemId: 'magic-ziemgalio-frost-sword',
            roleTag: 'Alternatyva',
            reason: 'Artima kova: +1d6 šalčio žalos ir atsparumas šalčiui žiemą Žemaitijoje.',
          },
          {
            itemId: 'magic-shield-armor-plus-1',
            roleTag: 'Šarvai',
            reason: 'Kniedyta brigantina +1 arba Antkrūtinis +1 — aukščiausia tyla ir apsauga.',
          },
        ],
      };
    }

    case 'Rogue': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Finesse + tyla',
          npcQuote:
            '„Šnipui nereikia sunkaus kirvio — jam reikia aštraus končiaro, poros paslėptų durklų ir minkštos odos, kad žingsnio negirdėtų nei šuo.“',
          strategySummary:
            'Sneak Attack veikia TIK su Finesse arba nuotoliniais ginklais! Paimk Končiarą (1d8) maksimaliai vieno smūgio žalai arba du Trumpuosius kalavijus / Durklus (du šansai pataikyti Sneak Attack per ėjimą naudojant Two-Weapon Fighting).',
          watchOutNote:
            'Vagis moka dėvėti TIK lengvuosius šarvus (Light Armor) ir nemoka naudoti skydų — jokių kolčugų ar pavėzų!',
          recommendedItems: [
            {
              itemId: 'rapier',
              roleTag: 'Ginklas',
              reason: '1d8 Finesse — didžiausias kauliukas tarp vienarankių Vagies ginklų.',
            },
            {
              itemId: 'dagger',
              roleTag: 'Atsarginis',
              reason: 'Vos 2 GP: lengvas, Finesse, svaidomas ir lengvai paslepiamas aule.',
            },
            {
              itemId: 'leather-armor',
              roleTag: 'Šarvai',
              reason: 'AC 11 + DEX, lengvi ir visiškai tylūs (10 GP).',
            },
            {
              itemId: 'shortsword',
              roleTag: 'Alternatyva',
              reason: '1d6 Light + Finesse — pirk du, jei nori antrojo smūgio per Bonus Action.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Kniedyta brigantina (45 GP)',
          npcQuote:
            '„Pirmoji rimta investicija šešėlių žmogui — Kniedyta odinė brigantina. Ji nebrangesnė už gerą žirgą, o tarnaus iki pat senatvės.“',
          strategySummary:
            '3–4 lygyje būtinai atsinaujink į Kniedytą odinę brigantiną (AC 12 + visas DEX). Jei renkiesi nuotolinę ar dvikovos taktiką, verta turėti Vienarankį arbaletą arba pasidabruotą končiarą/durklą.',
          watchOutNote:
            'Jei kovoji dviem ginklais (pvz., dviem trumpaisiais kalavijais), antroji ataka kainuoja Bonus Action — tą ėjimą negalėsi naudoti Cunning Action (Hide / Disengage)!',
          recommendedItems: [
            {
              itemId: 'studded-leather-armor',
              roleTag: 'Šarvai',
              reason: 'Geriausi nemagiški lengvieji šarvai visame D&D 5e (AC 12 + DEX).',
            },
            {
              itemId: 'crossbow-hand',
              roleTag: 'Ginklas',
              reason: 'Vienarankis arbaletas — mirtinas pasaloje ir dera su Crossbow Expert.',
            },
            {
              itemId: 'magic-silvered-weapon',
              roleTag: 'Taktika',
              reason: 'Pasidabruotas končiaras ar durklas — kad Sneak Attack neveiktų puse jėgos prieš vilkatus.',
            },
            {
              itemId: 'magic-moon-touched',
              roleTag: 'Magiškas',
              reason: 'Pigus magiškas ašmuo — pramuša nemagišką atsparumą (tik nepamiršk išjungti šviesos sėlindamas!).',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Pelkių geluonis arba +1 ginklas',
          npcQuote:
            '„Turiu tau kai ką ypatingo už vitrinos stiklo — „Pelkių geluonį“. Lengvas durklas su nuodų magija, lyg tyčia sukurtas tavo rankai!“',
          strategySummary:
            '5–10 lygyje tavo Sneak Attack jau siekia 3d6–5d6 — svarbiausia KIEKVIENĄ ėjimą pataikyti. Todėl +1 pataikymo bonusas (iš „Pelkių geluonies“ arba Užkerėto končiaro +1) yra aukso vertės.',
          watchOutNote:
            'Atmink: jei priešas turi atsparumą nemagiškai žalai, visas tavo Sneak Attack sumažėja perpus! Magiškas ginklas 5+ lygyje tau gyvybiškai būtinas.',
          recommendedItems: [
            {
              itemId: 'magic-pelkiu-geluonis',
              roleTag: 'Magiškas',
              reason: '450 GP — magiškas nuodų durklas, sukurtas būtent šnipams ir pasalos meistrams!',
            },
            {
              itemId: 'magic-weapon-plus-1',
              roleTag: 'Ginklas',
              reason: 'Končiaras +1 arba Trumpasis kalavijas +1 — garantuoja, kad Sneak Attack neprapuls.',
            },
            {
              itemId: 'magic-weapon-of-warning',
              roleTag: 'Taktika',
              reason: 'Iniciatyvos Advantage — ypač mirtina Assassin subklasei pirmąjį kovos ėjimą!',
            },
            {
              itemId: 'studded-leather-armor',
              roleTag: 'Šarvai',
              reason: 'Su 18–20 DEX tai jau AC 16–17 visiškoje tyloje.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano arsenalas: 100% tikslumas',
        npcQuote:
          '„Meistrui šešėlių medžiotojui kiekvienas smūgis turi būti lemtingas. Kunigaikščio +2 končiaras ir užkerėta brigantina +1 padarys tave nepagaunamą.“',
        strategySummary:
          '11–20 lygyje tavo Sneak Attack (6d6–10d6) yra pagrindinis žalos šaltinis, tad +2 pataikymui (Ginklas +2) arba Gabijos liepsnos končiaras (+2d6 ugnies, nors šviesa gali išduoti poziciją!) užbaigs kovas akimirksniu. Užkerėta Kniedyta brigantina +1 pakels AC iki 18.',
        watchOutNote:
          'Gabijos liepsnos ginklas liepsnodamas šviečia 40/80 pėdų spinduliu — uždek jį tik jau iššokęs iš šešėlių!',
        recommendedItems: [
          {
            itemId: 'magic-weapon-plus-2',
            roleTag: 'Magiškas',
            reason: 'Končiaras +2 arba Lankas +2 — didžiausias tikslumas be šviesos ir be Attunement.',
          },
          {
            itemId: 'magic-shield-armor-plus-1',
            roleTag: 'Šarvai',
            reason: 'Kniedyta brigantina +1 — AC 18 su 20 DEX be jokių trikdžių sėlinimui.',
          },
          {
            itemId: 'magic-weapon-of-warning',
            roleTag: 'Taktika',
            reason: 'Pirmas ėjimas kovoje ir jokių netikėtų pasalų prieš tavo grupę.',
          },
          {
            itemId: 'magic-pelkiu-geluonis',
            roleTag: 'Alternatyva',
            reason: 'Puikus antrinis / svaidomas magiškas durklas ypatingiems atvejams.',
          },
        ],
      };
    }

    case 'Cleric':
    case 'Artificer': {
      const isCleric = classId === 'Cleric';
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 16–18 su skydu',
          npcQuote: isCleric
            ? '„Vaidilai reikia tvirtos pavėzos — juk kai laikai koncentracijos maldą, kiekvienas atremtas smūgis išsaugo tavo burtą!“'
            : '„Išradėjui plienas — kaip drobė tapytojui. Paimk gerą skydą ir šarvus, ant kurių vėliau uždėsi savo infuzijas!“',
          strategySummary:
            'Ir Dvasininkas, ir Išradėjas pradeda su vidutiniais šarvais ir skydais (o kai kurie Dvasininkų domenai — Life, Tempest, War, Forge — net su sunkiaisiais!). Tavo tikslas — kuo didesnis AC (16–18), kad išlaikytum Concentration burtus. Į ranką paimk Plunksninę buožę arba Ietį.',
          watchOutNote:
            'Kastinant burtus su Somatic (S) komponentu ir laikant skydą bei ginklą, Dvasininkas gali išraižyti šventąjį ženklą ant skydo, o Išradėjas burtus leidžia per savo infuzuotą daiktą!',
          recommendedItems: [
            {
              itemId: 'scale-mail',
              roleTag: 'Šarvai',
              reason: 'AC 14 + DEX (iki +2) = AC 16 už 50 GP — puikus startas vidutiniams šarvams.',
            },
            {
              itemId: 'shield',
              roleTag: 'Skydas',
              reason: '+2 AC (iš viso AC 18) — svarbiausia apsauga tavo koncentracijai!',
            },
            {
              itemId: 'mace',
              roleTag: 'Ginklas',
              reason: 'Klasikinis paprastasis ginklas (1d6), 5 GP — patikimas, kai priešas priartėja.',
            },
            {
              itemId: 'chain-mail',
              roleTag: 'Alternatyva',
              reason: 'Life / Tempest / War / Forge Dvasininkams su 13+ STR — AC 16 be DEX poreikio.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 18–19',
          npcQuote: isCleric
            ? '„Jei tavo domenas leidžia sunkiuosius šarvus — imk Plokštelinius (Splint). Jei ne — pradėk taupyti Kaltiniam antkrūtiniui arba Pusiniams plokštiniams.“'
            : '„3–4 lygyje tavo infuzija Enhanced Defense jau gali sustiprinti skydą ar šarvus — kuo geresnė bazė, tuo kietesnis tavo AC!“',
          strategySummary:
            '3–4 lygyje tobulink šarvus. Sunkiųjų šarvų Dvasininkams (ir Armorer Artificer) Plokšteliniai šarvai (200 GP) duoda AC 19 su skydu. Vidutinių šarvų veikėjams taupyk Kaltiniam antkrūtiniui (400 GP). Battle Smith / Tempest / War kariai gali rinktis Riterišką karo plaktuką arba Pusantrinį kalaviją.',
          watchOutNote:
            'Išradėjai (Artificer) negali dėti infuzijos ant jau magiško daikto — tad jei naudoji Enhanced Defense, pirk kuo geresnius NEMAGIŠKUS bazinius šarvus!',
          recommendedItems: [
            {
              itemId: 'splint-armor',
              roleTag: 'Šarvai',
              reason: 'AC 17 (19 su skydu) sunkiųjų šarvų Dvasininkams ar Armorer Išradėjams.',
            },
            {
              itemId: 'breastplate',
              roleTag: 'Alternatyva',
              reason: 'AC 16 su +2 DEX (18 su skydu) ir be jokios Stealth baudos.',
            },
            {
              itemId: 'warhammer',
              roleTag: 'Ginklas',
              reason: '1d8/1d10 — puikus ginklas Tempest/War Cleric ir Battle Smith Artificer.',
            },
            {
              itemId: 'magic-silvered-weapon',
              roleTag: 'Taktika',
              reason: 'Atsarginė priemonė prieš vilkatus, jei taupai burtų lizdus.',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: AC 19–21 (Spirit Guardians / Infusions)',
          npcQuote:
            '„5–10 lygyje stovi pačiame mūšio sūkuryje — Adamantino šarvai arba Užkerėtas skydas +1 neleis atsitiktiniam kritiniam smūgiui nutraukti tavo svarbiausio burto.“',
          strategySummary:
            'Dvasininkui su Spirit Guardians ar Išradėjui priekinėje linijoje aukštas AC yra viskas. Pusiniai plokštiniai šarvai (750 GP) arba Pilni plokštiniai (1 500 GP) kartu su Adamantino patobulinimu (+500 GP) arba Skydu +1 (600 GP) paverčia tave neįveikiama tvirtove.',
          watchOutNote:
            'Atmink: kritinis priešo pataikymas padaro dvigubą žalą, o tai reiškia labai aukštą Concentration DC! Adamantino šarvai visiškai pašalina šią grėsmę.',
          recommendedItems: [
            {
              itemId: 'half-plate',
              roleTag: 'Šarvai',
              reason: 'AC 17 su +2 DEX (19 su skydu) — geriausi vidutiniai šarvai.',
            },
            {
              itemId: 'plate-armor',
              roleTag: 'Alternatyva',
              reason: 'AC 18 (20 su skydu) Heavy Armor domenams ir Armorer.',
            },
            {
              itemId: 'magic-adamantine-armor',
              roleTag: 'Magiškas',
              reason: 'Kritiniai smūgiai virsta paprastais — nepakeičiama apsauga koncentracijai!',
            },
            {
              itemId: 'magic-shield-armor-plus-1',
              roleTag: 'Skydas',
              reason: 'Skydas +1 (600 GP) prideda +3 AC ir neužima Attunement lizdo.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano tvirtovė: AC 21–23',
        npcQuote:
          '„Aukšto lygio vaidilai ar meistrui išradėjui — mano geriausias užkerėtas plienas ir Perkūno kūjis. Su tokiais šarvais atlaikysi net drakono nagus.“',
        strategySummary:
          '11–20 lygyje sujunk Pilnus arba Pusinius plokštinius šarvus +1 su Skydu +1, kad pasiektum AC 21–22 (Išradėjai gali dar pridėti Shield burtą ar Repulsion Shield). Jei dažnai kerti ginklu (Tempest/War/Battle Smith), Perkūno kūjis „Griaustinis“ ar Ginklas +2 taps tavo vizitine kortele.',
        watchOutNote:
          'Dvasininkams (ne Battle Smith) šiame lygyje burtai beveik visada stipresni už paprastus ginklo smūgius — pirmiausia investuok į šarvus, skydą ir Sargo ginklą iniciatyvai.',
        recommendedItems: [
          {
            itemId: 'magic-shield-armor-plus-1',
            roleTag: 'Šarvai',
            reason: 'Užkerėti šarvai +1 ir Skydas +1 — neprilygstama gynyba be Attunement.',
          },
          {
            itemId: 'magic-weapon-of-warning',
            roleTag: 'Taktika',
            reason: 'Pradėk mūšį pirmas, kad spėtum paleisti Bless, Spirit Guardians ar Web!',
          },
          {
            itemId: 'magic-perkuno-kujis',
            roleTag: 'Magiškas',
            reason: 'Tempest / War Dvasininkui ar Battle Smith — +2 griaustinio kūjis.',
          },
          {
            itemId: 'magic-weapon-plus-2',
            roleTag: 'Alternatyva',
            reason: 'Patikimas +2 ginklas kovojantiems subklasės meistrams.',
          },
        ],
      };
    }

    case 'Druid': {
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Svarbu: jokio metalo šarvuose!'
            : 'Žynio ginkluotė ir gamtos apsauga',
        npcQuote:
          '„Žinau senųjų žynių priesaką — metalinių šarvų neužsivilksi. Bet turiu stumbro kailio šarvų, medinę pavėzą, gerą lazdą ir totorišką kardą!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Druidai nedėvi metalinių šarvų, tačiau Medinė baltiška pavėza (+2 AC) ir Stumbro/briedžio kailio šarvai (AC 12 + DEX iki +2) arba Virintos odos šarvai yra visiškai gamtiški! Kartu su Shillelagh burtu paprasta Kaustyta kelioninė lazda kerta 1d8 + WIS magišką žalą jau 1 lygyje.'
            : '5+ lygyje tavo pagrindinė jėga — burtai ir Wild Shape, todėl Kalvėje ieškok medinės pavėzos +1 (paprašyk Tautvilo užkerėti ąžuolinį skydą!), Sargo lazdos/durklo iniciatyvai ir Bangošio mėnesienos kardo (Scimitar — vienintelis Martial ginklas, kurį moka visi Druidai!).',
        watchOutNote:
          'D&D 5e taisyklė: Druidai atsisako dėvėti metalinius šarvus ar skydus (grandininius, plokštinius). Kalvėje rinkis kailį, odą, medinį skydą arba klausk Meistro Rimanto Odadirbio dirbtuvėje!',
        recommendedItems:
          tier === 'early' || tier === 'midLow'
            ? [
                {
                  itemId: 'hide-armor',
                  roleTag: 'Šarvai',
                  reason: '10 GP, 100 % natūralus stumbro kailis — AC 12 + DEX (iki +2).',
                },
                {
                  itemId: 'shield',
                  roleTag: 'Skydas',
                  reason: 'Medinė baltiška pavėza (+2 AC) — puikiai tinka gamtos žyniui.',
                },
                {
                  itemId: 'quarterstaff',
                  roleTag: 'Ginklas',
                  reason: 'Vos 2 grašiai — su Shillelagh burtu tampa 1d8 + WIS magišku ginklu!',
                },
                {
                  itemId: 'scimitar',
                  roleTag: 'Alternatyva',
                  reason: '1d6 Finesse — jei turi aukštą DEX ir nori greito ašmens.',
                },
              ]
            : [
                {
                  itemId: 'studded-leather-armor',
                  roleTag: 'Šarvai',
                  reason: 'Odiniai šarvai (paprašyk kaulinių ar bronzinių kniedžių!) — AC 12 + DEX.',
                },
                {
                  itemId: 'magic-bangosis-scimitar',
                  roleTag: 'Magiškas',
                  reason: 'Magiškas totoriškas kardas — Druidai turi Scimitar įgūdį!',
                },
                {
                  itemId: 'magic-shield-armor-plus-1',
                  roleTag: 'Skydas',
                  reason: 'Užkerėta medinė pavėza +1 (+3 AC be Attunement).',
                },
                {
                  itemId: 'magic-weapon-of-warning',
                  roleTag: 'Taktika',
                  reason: 'Pirmas ėjimas leidžia uždėti Entangle, Conjure Animals ar Wall of Fire!',
                },
              ],
      };
    }

    case 'Monk': {
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Be šarvų! Tik lazda ar ietis'
            : 'Magiškas ginklas + greitis',
        npcQuote:
          '„Kūlgrindų bėgikui mano sunkūs šarvai tik kojas pririštų prie žemės! Tau reikia lengvos uosinės lazdos, ieties arba trumpojo kalavijo — kad rankos liktų laisvos smūgiams.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? '1–4 lygyje tavo Martial Arts kauliukas dar tik 1d4, todėl laikyk Kaustytą kelioninę lazdą arba Ietį ABIEJOMIS rankomis (1d8 su DEX!) — o Bonus Action smūgį vis tiek gali atlikti kumščiu ar spyrį koja! Turėk kelis Pliumbata smiginius (Dart) nuotoliui.'
            : 'Nuo 6 lygio tavo neginkluoti smūgiai jau skaitosi magiški, bet Užkerėtas trumpasis kalavijas +1/+2 arba Kensei parinktas ginklas suteikia +1/+2 pataikymo bonusą, kuris stipriai padidina šansą pritaikyti Stunning Strike!',
        watchOutNote:
          'NIEKADA nedėvėk jokių šarvų ir nelaikyk skydo — prarasi Martial Arts, Unarmored Defense (10 + DEX + WIS) ir papildomą greitį!',
        recommendedItems:
          tier === 'early' || tier === 'midLow'
            ? [
                {
                  itemId: 'quarterstaff',
                  roleTag: 'Ginklas',
                  reason: '2 grašiai — abiem rankomis daro 1d8 žalos su DEX jau nuo 1 lygio!',
                },
                {
                  itemId: 'spear',
                  roleTag: 'Alternatyva',
                  reason: '1 GP — taip pat 1d8 abiem rankomis, bet dar ir svaidoma per 20/60 pėd.!',
                },
                {
                  itemId: 'shortsword',
                  roleTag: 'Ginklas',
                  reason: '1d6 Light + Finesse — jei mėgsti ašmenį ar žaidi Kensei.',
                },
                {
                  itemId: 'dart',
                  roleTag: 'Atsarginis',
                  reason: '5 denarai už vnt. — skaitosi Monk weapon (su Tasha) arba puiki nuotolinė atsarga.',
                },
              ]
            : [
                {
                  itemId: 'magic-weapon-plus-1',
                  roleTag: 'Magiškas',
                  reason: 'Trumpasis kalavijas +1 arba Ietis +1 — didesnis tikslumas Stunning Strike metimams.',
                },
                {
                  itemId: 'magic-weapon-of-warning',
                  roleTag: 'Taktika',
                  reason: 'Einant pirmam kovoje gali iškart apsvaiginti (Stun) pavojingiausią priešo burtininką.',
                },
                {
                  itemId: 'magic-pelkiu-geluonis',
                  roleTag: 'Alternatyva',
                  reason: 'Magiškas durklas — puikiai veikia kaip Monk ginklas su papildomu nuodu!',
                },
                {
                  itemId: 'magic-weapon-plus-2',
                  roleTag: 'Magiškas',
                  reason: '11+ lygyje: +2 prie atakos ir žalos be Attunement.',
                },
              ],
      };
    }

    case 'Bard':
    case 'Warlock': {
      const isBard = classId === 'Bard';
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Tikslas: lengvi šarvai + končiaras'
            : 'Subklasės apsauga + Sargo ginklas',
        npcQuote: isBard
          ? '„Dainiui reikia, kad rankos būtų laisvos kanklėms, bet geras končiaras prie šono ir kniedyta odinė brigantina ne vieną dainių išgelbėjo nuo plėšikų.“'
          : '„Sandėrio žynys dažnai pasikliauja savo kerais, bet jei sudarei paktą su ašmeniu (Hexblade) — mano kalvėje rasi ir antkrūtinį, ir užkerėtą kardą.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Pradžioje tau užtenka Virintos odos šarvų, o sukaupus 45 GP — Kniedytos odinės brigantinos (AC 12 + DEX). Jei pasirinkai kovinę subklasę (Valor / Swords Bard arba Hexblade Warlock), iškart gauni vidutinius šarvus ir skydą — rinkis Grandininius marškinius (50 GP) ir Pavėzą (+2 AC)!'
            : '5+ lygyje burtininkaujančiam Dainiui ar Sandėrio žyniui svarbiausia iniciatyva ir gynyba: Sargo durklas (Weapon of Warning) užtikrina, kad Hypnotic Pattern ar Hunger of Hadar paleisi pirmas. Kovinėms subklasėms (Hexblade / Swords / Valor) rinkis Kaltinį antkrūtinį arba Pusinius plokštinius ir Užkerėtą ginklą +1/+2.',
        watchOutNote:
          'Paprasti Bard ir Warlock neturi Medium Armor ar Shield įgūdžio (išskyrus Valor/Swords Bard ir Hexblade Warlock) — su neįvaldytais šarvais NEGALĖSI leisti jokių burtų!',
        recommendedItems:
          tier === 'early' || tier === 'midLow'
            ? [
                {
                  itemId: 'studded-leather-armor',
                  roleTag: 'Šarvai',
                  reason: '45 GP — geriausi lengvieji šarvai, netrukdantys judėti nei burti.',
                },
                {
                  itemId: 'rapier',
                  roleTag: 'Ginklas',
                  reason: '1d8 Finesse — elegantiškas ir mirtinas tiek Bard, tiek Hexblade Warlock.',
                },
                {
                  itemId: 'chain-shirt',
                  roleTag: 'Alternatyva',
                  reason: 'Valor/Swords Bard ir Hexblade Warlock: AC 13 + DEX (iki +2) be Stealth baudos.',
                },
                {
                  itemId: 'shield',
                  roleTag: 'Skydas',
                  reason: '+2 AC tik jei tavo subklasė suteikia skydo įgūdį (Valor / Hexblade).',
                },
              ]
            : [
                {
                  itemId: 'magic-weapon-of-warning',
                  roleTag: 'Taktika',
                  reason: 'Advantage iniciatyvai — paleisk lauko kontrolės burtą kol priešai dar neišsisklaidė!',
                },
                {
                  itemId: 'breastplate',
                  roleTag: 'Šarvai',
                  reason: 'Valor/Swords Bard ir Hexblade: AC 16 (su +2 DEX) be jokios Stealth baudos.',
                },
                {
                  itemId: 'magic-weapon-plus-1',
                  roleTag: 'Magiškas',
                  reason: 'Hexblade / Swords Bard kovotojams — +1 končiarui ar kalavijui (11+ l. imk +2).',
                },
                {
                  itemId: 'magic-shield-armor-plus-1',
                  roleTag: 'Alternatyva',
                  reason: 'Kniedyta brigantina +1 arba Skydas +1 (jei turi įgūdį) aukštesniam AC.',
                },
              ],
      };
    }

    case 'Wizard':
    case 'Sorcerer':
    default: {
      const isWizard = classId === 'Wizard';
      return {
        tierTitle,
        budgetBadge: 'Kalvėje pirk minimaliai — taupyk Magijos krautuvei',
        npcQuote: isWizard
          ? '„Burtininke, mano šarvai tau tik surištų rankas — užsivilkęs geležį nė vieno burto nebeištarsi! Paimk lengvą durklą, lazdą arba Sargo ginklą, o didžiuosius auksinus nešk Žiniuoniui Gedvydui.“'
          : '„Žaibo paliestam kerėtojui plienas — tik atsarginė apsauga. Geriausia dovana iš mano kalvės — Sargo durklas, kad žaibą paleistum pirmas!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Wizard ir Sorcerer neturi šarvų įgūdžio (išskyrus Bladesinger Wizard — jie gali imti Kniedytą odinę brigantiną ir Končiarą!). 1–4 lygyje Kalvėje tau pakaks Lengvojo arbaleto (dažnai stipresnis už Cantrips 1–4 lygyje!), poros Durklų ir Kaustytos lazdos.'
            : '5+ lygyje Cantrips jau pralenkia paprastus ginklus, todėl Kalvėje tave domina tik vienas tikras lobis — Sargo durklas (Weapon of Warning, 650 GP), kuris suteikia Advantage iniciatyvai ir saugo visą kuopą nuo pasalos (Bladesinger taip pat vertina Končiarą +1/+2 ir Kniedytą brigantiną +1).',
        watchOutNote:
          'Jei apsivilksi šarvus ar paimsi skydą, kurių nemoki valdyti (be multiclass ar feat), D&D 5e taisyklės DRAUDŽIA leisti bet kokius burtus!',
        recommendedItems:
          tier === 'early' || tier === 'midLow'
            ? [
                {
                  itemId: 'crossbow-light',
                  roleTag: 'Ginklas',
                  reason: '1d8 + DEX — 1–4 lygyje dažnai patikimesnė žala nei Fire Bolt ar Ray of Frost!',
                },
                {
                  itemId: 'dagger',
                  roleTag: 'Atsarginis',
                  reason: '2 GP — lengvas, paslepiamas ir praverčia ne tik kovoje, bet ir ritualams.',
                },
                {
                  itemId: 'quarterstaff',
                  roleTag: 'Įranga',
                  reason: '2 grašiai — kelionės lazda ir atsarginis ginklas.',
                },
                {
                  itemId: 'studded-leather-armor',
                  roleTag: 'Alternatyva',
                  reason: 'Tik Bladesinger Wizard (arba jei turi Light Armor įgūdį per rasę/feat)!',
                },
              ]
            : [
                {
                  itemId: 'magic-weapon-of-warning',
                  roleTag: 'Magiškas',
                  reason: 'Sargo durklas (650 GP): Advantage iniciatyvai — Fireball ar Hypnotic Pattern 1-as!',
                },
                {
                  itemId: 'magic-pelkiu-geluonis',
                  roleTag: 'Alternatyva',
                  reason: 'Bladesinger ar artimos kovos kerėtojams — lengvas magiškas durklas.',
                },
                {
                  itemId: 'magic-weapon-plus-1',
                  roleTag: 'Ginklas',
                  reason: 'Bladesinger Wizard: Končiaras +1 arba Trumpasis kalavijas +1.',
                },
                {
                  itemId: 'magic-shield-armor-plus-1',
                  roleTag: 'Šarvai',
                  reason: 'Tik jei turi Light/Medium Armor įgūdį (pvz., Bladesinger ar multiclass).',
                },
              ],
      };
    }
  }
}
