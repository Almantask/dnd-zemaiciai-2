import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

export function getMagicShopAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  switch (classId) {
    case 'Wizard': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Fokusas + Find Familiar',
          npcQuote:
            '„Raštingam žmogui mano krautuvė — tikras lobynas! Pirmiausia pasirūpink gintaro fokusu, šventaisiais smilkalais savo pelėdai (Find Familiar) ir bent vienu 1 lygio ritiniu į knygą.“',
          strategySummary:
            '1–2 lygyje didžiausias Burtininko pranašumas — ritualai. Įsigyk 10 GP smilkalų rinkinį Find Familiar burtui (pelėda suteikia Help veiksmą ir žvalgybą!), gintaro/lazdos fokusą ir 1 lygio ritinių (pvz., Shield, Detect Magic, Comprehend Languages), kuriuos galėsi perrašyti į savo burtų knygą.',
          watchOutNote:
            'Burtų perrašymas į knygą kainuoja 50 GP (Maginio rašalo) už kiekvieną burto lygį ir 2 valandas darbo. Niekada nepamesk savo burtų knygos — laikyk atsarginę kopiją aukštesniame lygyje!',
          recommendedItems: [
            {
              itemId: 'comp-find-familiar',
              roleTag: 'Komponentas',
              reason: '10 GP — būtinas ritualui Find Familiar (pelėda, varnas ar žaltys pagalbininkas).',
            },
            {
              itemId: 'arcane-focus-crystal',
              roleTag: 'Fokusas',
              reason: 'Baltijos gintaro akmuo (10 GP) — pakeičia visus nemokamus burtų komponentus.',
            },
            {
              itemId: 'scroll-1st-level',
              roleTag: 'Ritinys',
              reason: '50 GP — gali arba panaudoti kritinę akimirką, arba perrašyti į burtų knygą.',
            },
            {
              itemId: 'potion-of-healing',
              roleTag: 'Eliksyras',
              reason: 'Tavo HP mažiausias grupėje — vienas Gyvybės midaus buteliukas gali išgelbėti.',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Identify perlas + rašalas',
          npcQuote:
            '„3–4 lygyje jau atrasi senųjų baltų ir Ordino relikvijų — be upinio perlo (Identify) ir gero magiško rašalo naujiems 2 lygio burtams toli nenueisi.“',
          strategySummary:
            '100 GP perlas burtui Identify NĖRA sunaudojamas — nusiperki vieną kartą ir visą kampaniją atpažįsti magiškus daiktus kaip ritualą be burtų lizdų! Taip pat pirk Magiško rašalo (50 GP/lygį) naujiems burtams kopijuoti ir Žiniuonio tikslumo pakabuką arba Vėjo šnabždesio auskarus.',
          watchOutNote:
            'Identify perlas nėra sunaudojamas, bet Continual Flame rubino dulkės (50 GP) ir Find Familiar smilkalai (10 GP) sunaudojami kiekvieną kartą.',
          recommendedItems: [
            {
              itemId: 'comp-identify',
              roleTag: 'Komponentas',
              reason: '100 GP vienkartinė investicija — amžinas ritualinis magiškų daiktų atpažinimas!',
            },
            {
              itemId: 'rare-magic-inks',
              roleTag: 'Būtina',
              reason: '50 GP/lygis — reikalingas kiekvienam naujam burtui įrašyti į knygą.',
            },
            {
              itemId: 'scroll-2nd-level',
              roleTag: 'Ritinys',
              reason: '200 GP — Web, Misty Step, Invisibility ar Hold Person atsargai arba knygai.',
            },
            {
              itemId: 'earrings-of-message',
              roleTag: 'Talismanas',
              reason: '100 GP — tylus ryšys su žvalgu be jokių burtų lizdų!',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: 3 l. ritiniai + apsauginiai talismanai',
          npcQuote:
            '„5–10 lygyje tavo žodžiai jau griauna mūrus. Laikas apsisaugoti nuo priešo strėlių ir magijos: Laimos globos segė, Tylos žiedas ir atsarginė burtų knyga!“',
          strategySummary:
            '5+ lygyje įsigyk 3 lygio ritinių (Counterspell, Dispel Magic, Fireball, Leomund’s Tiny Hut), atsarginę Burtų knygą (50 GP, jei pagrindinė sušlaptų ar sudegtų!) ir gynybinę magišką juvelyriką: Laimos globos segę (atsparumas Force žalai ir imunitetas Magic Missile!) arba Tylos ir paslapčių žiedą.',
          watchOutNote:
            'Magic Missile gali priversti mesti 3–5 atskirus Concentration metimus per vieną ėjimą — Laimos globos segė (Brooch of Shielding) visiškai panaikina šią grėsmę!',
          recommendedItems: [
            {
              itemId: 'scroll-3rd-level',
              roleTag: 'Ritinys',
              reason: '350 GP — auksiniai 3 lygio burtai (Counterspell, Tiny Hut, Fly) tavo knygai.',
            },
            {
              itemId: 'brooch-of-shielding',
              roleTag: 'Talismanas',
              reason: '400 GP — atsparumas Force žalai ir visiškas imunitetas Magic Missile!',
            },
            {
              itemId: 'spellbook',
              roleTag: 'Atsarginis',
              reason: '50 GP — pasidaryk svarbiausių burtų kopiją ir laikyk saugioje skrynioje.',
            },
            {
              itemId: 'potion-of-greater-healing',
              roleTag: 'Eliksyras',
              reason: '200 GP (4d4+4 HP) — rimtas greitas atsigavimas 5–10 lygyje.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Archimago atsargos',
        npcQuote:
          '„Tokiam išminčiui retai ką naujo parodysiu, bet mano slaptosios lentynos turi ir sidabro dulkių Magic Circle, ir Tylos žiedą, kad nė vienas šnipas tavo minčių neišskaitytų.“',
        strategySummary:
          '11–20 lygyje pasirūpink brangiais ritualiniais komponentais (Magic Circle sidabro milteliai, 3 lygio atsarginiai Counterspell/Dispel Magic ritiniai) ir aukščiausios klasės apsauginiais žiedais: Tylos ir paslapčių žiedu (saugo mintis ir sielą!) bei Gyvybės lašo pakabuku.',
        watchOutNote:
          'Aukštame lygyje priešų burtininkai dažnai taikosi būtent į tave — visada turėk bent vieną Didįjį teriaką ir saugok savo Attunement lizdus.',
        recommendedItems: [
          {
            itemId: 'ring-of-mind-shielding',
            roleTag: 'Talismanas',
            reason: '450 GP — niekas negali skaityti tavo minčių, melo ar prigimties; saugo net sielą.',
          },
          {
            itemId: 'comp-magic-circle',
            roleTag: 'Komponentas',
            reason: '100 GP — būtinas Magic Circle ir planariniams apsaugos ritualams.',
          },
          {
            itemId: 'brooch-of-shielding',
            roleTag: 'Talismanas',
            reason: '400 GP — apsauga nuo Force žalos ir koncentracijos nutraukimo.',
          },
          {
            itemId: 'potion-of-greater-healing',
            roleTag: 'Eliksyras',
            reason: '200 GP — patikima gyvybės atsarga pavojinguose žygiuose.',
          },
        ],
      };
    }

    case 'Cleric': {
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Šventasis ženklas + tvarstliava',
          npcQuote:
            '„Vaidilai pirmiausia reikia šventojo Perkūno ar Saulės medaliono ir Žolininko tvarstliavos — kad draugą stabilizuotum neišleisdamas paskutinio burtų lizdo!“',
          strategySummary:
            '1–2 lygyje burtų lizdų vos 2–3 per dieną! Žolininko tvarstliavos krepšys (5 GP, 10 panaudojimų) stabilizuoja parkritusį draugą be jokio metimo ir be burtų lizdo. Šventasis medalionas (5 GP) tarnauja kaip tavo burtų fokusas, o Alkos šventintas vanduo praverčia prieš numirėlius.',
          watchOutNote:
            'Laikyk bent vieną 1 lygio burtų lizdą skubiam Healing Word (Bonus Action), o tvarstliava naudokis po kovos arba kai draugas saugioje vietoje.',
          recommendedItems: [
            {
              itemId: 'holy-symbol-amulet',
              roleTag: 'Fokusas',
              reason: '5 GP — šventasis fokusas maldoms ir burtams be brangių komponentų.',
            },
            {
              itemId: 'healers-kit',
              roleTag: 'Būtina',
              reason: '5 GP (10 kartų) — stabilizuoja mirštantį sąjungininką be Medicine metimo!',
            },
            {
              itemId: 'holy-water',
              roleTag: 'Taktika',
              reason: '25 GP — 2d6 Radiant žalos prieš vėles, numirėlius ir velnius.',
            },
            {
              itemId: 'potion-of-healing',
              roleTag: 'Eliksyras',
              reason: '50 GP — atiduok kariui, kad galėtų pakelti TAVE, jei pats parkristum!',
            },
          ],
        };
      }
      if (tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Augury lazdelės + taupyk deimantui',
          npcQuote:
            '„3–4 lygyje jau gali klausti dievų patarimo su Augury lazdelėmis — ir pats metas pradėti krauti auksinus 300 GP deimantui, nes 5 lygyje išmoksi Revivify!“',
          strategySummary:
            'Kaulinės burtų lazdelės (25 GP, nesunaudojamos!) leidžia kasdien ritualu naudoti Augury ir sužinoti, ar žygis atneš sėkmę ar nelaimę. Pasiimk Žalčio tulžies priešnuodį (Antitoxin) ir pradėk kaupti 300 GP Revivify deimantui.',
          watchOutNote:
            'Revivify (5 lygio burtas) neveiks, jei neturėsi 300 GP vertės deimanto kišenėje — geriau nusipirkti jį dar 4 lygyje nei per vėlai!',
          recommendedItems: [
            {
              itemId: 'comp-augury',
              roleTag: 'Komponentas',
              reason: '25 GP vienkartinė kaina — leidžia ritualu burti ateitį su Augury.',
            },
            {
              itemId: 'antitoxin',
              roleTag: 'Eliksyras',
              reason: '50 GP — Advantage visiems gelbėjimosi metimams nuo nuodų 1 valandą.',
            },
            {
              itemId: 'scroll-2nd-level',
              roleTag: 'Ritinys',
              reason: '200 GP — Lesser Restoration ar Spiritual Weapon atsargai.',
            },
            {
              itemId: 'herbalism-kit',
              roleTag: 'Įrankiai',
              reason: '5 GP — jei turi įgūdį, gali pats virti Gyvybės midų perpus pigiau!',
            },
          ],
        };
      }
      if (tier === 'midHigh') {
        return {
          tierTitle,
          budgetBadge: 'BŪTINA: 300 GP deimantas (Revivify)!',
          npcQuote:
            '„Penktasis lygis — metas, kai vaidila gali išplėšti draugą iš Giltinės nagų. Be švaraus 300 auksinų deimanto Revivify malda liks tik tušti žodžiai!“',
          strategySummary:
            '5–10 lygyje svarbiausias pirkinys visai komandai — Švarus deimantas (300 GP, Revivify), o nuo 9 lygio — Karališkas deimantas (500 GP, Raise Dead). Asmeninei apsaugai idealiai tinka Gyvybės lašo pakabukas (Periapt of Wound Closure) ir 3 lygio ritiniai (Dispel Magic / Revivify atsarga).',
          watchOutNote:
            'Revivify deimantas (300 GP) SUNAUDOJAMAS kiekvieną kartą prikeliant draugą! Visa grupė turėtų susimesti bent 1–2 deimantams į bendrą iždą.',
          recommendedItems: [
            {
              itemId: 'comp-revivify',
              roleTag: 'Būtina',
              reason: '300 GP — prikelia žuvusį draugą per 1 minutę nuo mirties!',
            },
            {
              itemId: 'comp-raise-dead',
              roleTag: 'Komponentas',
              reason: '500 GP (nuo 9 lygio) — prikelia net iki 10 dienų mirusį sąjungininką.',
            },
            {
              itemId: 'periapt-of-wound-closure',
              roleTag: 'Talismanas',
              reason: '400 GP — automatiškai stabilizuoja mirštant ir dvigubina Hit Dice gydymą!',
            },
            {
              itemId: 'potion-of-greater-healing',
              roleTag: 'Eliksyras',
              reason: '200 GP — skubus gydymas neišleidžiant 3 lygio burtų lizdo.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Vyriausiojo vaidilos relikvijos',
        npcQuote:
          '„Kai vaikštai šalia dievų, privalai būti pasiruošęs viskam — laikyk porą deimantų prikėlimui, Žalčio talismaną nuo maro ir Laimos globos segę.“',
        strategySummary:
          '11–20 lygyje tavo pareiga — užtikrinti, kad niekas grupėje nemirtų negrįžtamai (Revivify + Raise Dead deimantai), o tu pats negalėtum būti lengvai išjungtas iš kovos (Periapt of Health nuo ligų, Brooch of Shielding nuo Magic Missile, Magic Circle milteliai).',
        watchOutNote:
          'Jei grupėje esi vienintelis gydytojas, būtinai duok bent 2 Didžiuosius teriakus saviškiams — jei parkrisi tu, kas pakels tave?',
        recommendedItems: [
          {
            itemId: 'comp-raise-dead',
            roleTag: 'Komponentas',
            reason: '500 GP — būtina atsarga pavojingiausiuose žygiuose.',
          },
          {
            itemId: 'comp-revivify',
            roleTag: 'Būtina',
            reason: '300 GP — greičiausias prikėlimas pačiame mūšio įkarštyje.',
          },
          {
            itemId: 'brooch-of-shielding',
            roleTag: 'Talismanas',
            reason: '400 GP — saugo koncentraciją nuo Magic Missile ir Force žalos.',
          },
          {
            itemId: 'periapt-of-health',
            roleTag: 'Talismanas',
            reason: '350 GP — visiškas imunitetas ligoms ir prakeiktoms šmėklų negalioms.',
          },
        ],
      };
    }

    case 'Druid':
    case 'Ranger': {
      const isDruid = classId === 'Druid';
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: isDruid ? 'Tikslas: Gamtos fokusas + žolelės' : 'Tikslas: Žolelės + priešnuodžiai',
          npcQuote: isDruid
            ? '„Girių žyniui duodu šventojo amalo šakelę arba kukmedžio lazdą ir Žolininko rinkinį — su jais pats gaminsi gyvybės antpilus perpus pigiau!“'
            : '„Pėdsekiui girioje nuodai ir gyvatės — kasdienybė. Paimk Gyvybės midaus, Žolininko tvarstliavą ir kelias nesulūžtančias strėles.“',
          strategySummary: isDruid
            ? 'Druidui būtinas Druidic Focus (Amalo šakelė 1 GP arba Kukmedžio lazda 5 GP — kuri dar veikia su Shillelagh!) ir Žolininko įrankiai (Herbalism Kit — Druidai jau turi šį įgūdį, tad gali patys virti Potion of Healing už 25 GP!).'
            : 'Šauliui (Ranger) 1–4 lygyje pravartu turėti Žolininko tvarstliavą (5 GP), Gyvybės midaus, Žalčio tulžies priešnuodį ir (nuo 3–4 l.) Nesulūžtančių strėlių arba Angies tepalo ant galiukų!',
          watchOutNote: isDruid
            ? 'Su Herbalism Kit proficiency (kurią visi Druidai gauna 1 lygyje!) per 1 darbo dieną ir 25 GP medžiagų gali išvirti pilną 50 GP Gyvybės midų!'
            : 'Nuo 2 lygio Ranger gali pasirinkti Goodberry burtą — su juo išgydysi grupę po kovos, o eliksyrus taupyk tik kritiniams atvejams mūšyje.',
          recommendedItems: isDruid
            ? [
                {
                  itemId: 'druidic-focus-yew',
                  roleTag: 'Fokusas',
                  reason: '5 GP — kukmedžio lazda tarnauja ir kaip fokusas, ir kaip Shillelagh ginklas!',
                },
                {
                  itemId: 'herbalism-kit',
                  roleTag: 'Būtina',
                  reason: '5 GP — su tavo įgūdžiu leidžia pačiam gaminti gydymo eliksyrus už pusę kainos!',
                },
                {
                  itemId: 'potion-of-healing',
                  roleTag: 'Eliksyras',
                  reason: '50 GP — skubi pagalba, jei baigėsi burtų lizdai.',
                },
                {
                  itemId: 'cloak-of-billowing',
                  roleTag: 'Įranga',
                  reason: '80 GP — savaime džiūstantis ir nesušlampantis apsiaustas pelkių žygiams.',
                },
              ]
            : [
                {
                  itemId: 'potion-of-healing',
                  roleTag: 'Eliksyras',
                  reason: '50 GP — gyvybiškai svarbus, jei žvalgyboje pakliūvi į pasalą vienas.',
                },
                {
                  itemId: 'antitoxin',
                  roleTag: 'Eliksyras',
                  reason: '50 GP — Advantage prieš pelkių gyvačių, vorų ir žolių nuodus.',
                },
                {
                  itemId: 'unbreakable-arrow',
                  roleTag: 'Šaudmenys',
                  reason: '10 GP/vnt. — niekada nesulūžta ir puikiai tinka magiškiems ar virvės šūviams.',
                },
                {
                  itemId: 'healers-kit',
                  roleTag: 'Atsarginis',
                  reason: '5 GP — stabilizuoja draugą be burtų lizdų.',
                },
              ],
        };
      }
      return {
        tierTitle,
        budgetBadge: isDruid ? 'Žynio talismanai ir ritualai' : 'Medžiotojo apyrankės + žvalgyba',
        npcQuote: isDruid
          ? '„Patyrusiam girių sargui — Žalčio apsaugos talismanas, Gabijos šilumos žiedas, o aukštame lygyje net Poliruotas agatas Awaken ritualui!“'
          : '„Tau turiu tikrą brangenybę — Žalvarines medžiotojo apyrankes (Bracers of Archery)! +2 prie KIEKVIENOS strėlės žalos — joks kitas papuošalas lankininkui neprilygsta!“',
        strategySummary: isDruid
          ? '5+ lygyje Druidui nuostabiai tinka Vėlių balso ragas (perspėti saviškius apie pavojų be garso), Gabijos židinio žiedas (atsparumas šalčiui), Revivify deimantas (jei naudoji Tasha papildomus burtus) arba 1000 GP agatas Awaken burtui 9+ lygyje!'
          : '5+ lygyje Šauliui #1 pirkinys visoje parduotuvėje — Žalvarinės medžiotojo apyrankės (450 GP, +2 žalos KIEKVIENAI lanko strėlei!). Taip pat Vėjo šnabždesio auskarai tyliai žvalgybai ir Angies ar Maudos nuodai strėlių galiukams.',
        watchOutNote: isDruid
          ? 'Kai virsti žvėrimi (Wild Shape), gali pasirinkti, ar tavo talismanai ir žiedai susilieja su kūnu (tada neveikia), ar lieka ant naujos formos — tarkis su DM!'
          : 'Žalvarinės medžiotojo apyrankės veikia su LANKAIS (Shortbow / Longbow), bet NEVEIKIA su arbaletais!',
        recommendedItems: isDruid
          ? [
              {
                itemId: 'ring-of-warmth',
                roleTag: 'Talismanas',
                reason: '400 GP — atsparumas šalčio žalai ir apsauga nuo žiemiško speigo.',
              },
              {
                itemId: 'horn-of-silent-alarm',
                roleTag: 'Taktika',
                reason: '90 GP — tylus pavojaus signalas komandai per 600 pėdų.',
              },
              {
                itemId: 'comp-revivify',
                roleTag: 'Komponentas',
                reason: '300 GP — Tasha taisyklėmis Druidai taip pat turi Revivify nuo 5 lygio!',
              },
              {
                itemId: 'comp-awaken',
                roleTag: 'Komponentas',
                reason: '1 000 GP (9+ l.) — suteikia protą ir kalbą šventam ąžuolui ar miško lokiui!',
              },
            ]
          : [
              {
                itemId: 'bracers-of-archery',
                roleTag: 'Talismanas',
                reason: '450 GP — +2 žalos KIEKVIENAM lanko šūviui (su Extra Attack tai +4 žalos per ėjimą)!',
              },
              {
                itemId: 'earrings-of-message',
                roleTag: 'Taktika',
                reason: '100 GP — pranešk grupei apie pasalą iš žvalgybos visiškoje tyloje.',
              },
              {
                itemId: 'poison-basic',
                roleTag: 'Nuodai',
                reason: '100 GP — padengia iki 3 strėlių papildoma 1d4 nuodų žala.',
              },
              {
                itemId: 'potion-of-greater-healing',
                roleTag: 'Eliksyras',
                reason: '200 GP — greitas atsigavimas sunkiame žygyje.',
              },
            ],
      };
    }

    case 'Rogue': {
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Nuodai + tylus ryšys',
          npcQuote:
            '„Šnipui mano krautuvėje akys raibsta: Nuodytojo rinkinys, žiedas su slėptuve, Vėjo šnabždesio auskarai ir lašelis angies tepalo — tik nesakyk bajorui, kur gavai!“',
          strategySummary:
            '1–4 lygyje Vagis (ypač Assassin ar Thief!) išnaudoja daiktus kaip niekas kitas. Thief subklasė su Fast Hands gali naudoti Alchemiko ugnį, Rūgštį ar Žolininko tvarstliavą per Bonus Action! Visiems Vagims aukso vertės yra Vėjo šnabždesio auskarai (100 GP) žvalgybai.',
          watchOutNote:
            'Nuodai brangūs (100+ GP), bet Thief/Assassin arba Nuodytojo rinkinys (Poisoner’s Kit, 50 GP) leidžia pačiam rinkti gyvačių ir pelkių augalų nuodus kelionėje!',
          recommendedItems: [
            {
              itemId: 'earrings-of-message',
              roleTag: 'Talismanas',
              reason: '100 GP — tyliai pranešk saviškiams, ką matai už durų ar sargybos bokšte!',
            },
            {
              itemId: 'poisoners-kit',
              roleTag: 'Įrankiai',
              reason: '50 GP — leidžia saugiai tepti ir pačiam virti nuodus be rizikos apsinuodyti.',
            },
            {
              itemId: 'poison-ring',
              roleTag: 'Taktika',
              reason: '25 GP — slaptas skyrelis nuodams ar drignės nuovirui puotoje.',
            },
            {
              itemId: 'alchemists-fire',
              roleTag: 'Alchemija',
              reason: '50 GP — ypač stipru Thief subklasei (mesti per Bonus Action su Fast Hands)!',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Šešėlių meistro įranga',
        npcQuote:
          '„Patyrusiam šnipui svarbiausia — kad niekas neperskaitytų jo minčių ir neužtiktų spąstuose. Tylos žiedas ir Aguonų tepalas atvers bet kokias pilies duris.“',
        strategySummary:
          '5+ lygyje investuok į Tylos ir paslapčių žiedą (apsauga nuo minčių skaitymo ir melo aptikimo!), Pelkių gailio dulkes (apakina priešą — garantuotas Sneak Attack!), Aguonų tepalą (užmigdo sargybinį be kraujo) arba Drignės tiesos nuovirą tardymams.',
        watchOutNote:
          'Atmink, kad nuodai dažnai reikalauja priešo Constitution gelbėjimosi metimo — geriausiai veikia prieš žmones, magus ir šnipus, o ne prieš numirėlius (kurie dažniausiai imunūs nuodams!).',
        recommendedItems: [
          {
            itemId: 'ring-of-mind-shielding',
            roleTag: 'Talismanas',
            reason: '450 GP — šnipų svajonė: niekas negali patikrinti, ar sakai tiesą!',
          },
          {
            itemId: 'malice',
            roleTag: 'Nuodai',
            reason: '250 GP — įkvėpus apakina (Blinded), tad visi tavo smūgiai gauna Advantage ir Sneak Attack!',
          },
          {
            itemId: 'oil-of-taggit',
            roleTag: 'Nuodai',
            reason: '400 GP — tyliai užmigdo sargybinį ar bajorą be jokio mūšio.',
          },
          {
            itemId: 'truth-serum',
            roleTag: 'Alternatyva',
            reason: '150 GP — priverčia pagautą šnipą iškloti visas paslaptis.',
          },
        ],
      };
    }

    case 'Artificer': {
      return {
        tierTitle,
        budgetBadge:
          tier === 'early' || tier === 'midLow'
            ? 'Alchemija, parakas ir įrankiai'
            : 'Aukšto lygio išradėjo dirbtuvė',
        npcQuote:
          '„Pagaliau žmogus, kuris supranta mano retortas ir Bombardų paraką! Paimk Alchemiko įrankius, juodojo parako ragelį ir Žiniuonio tikslumo pakabuką.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Išradėjui (Artificer) Alchemiko indai (50 GP) tarnauja ir kaip burtų fokusas, ir kaip įrankis ugniai bei rūgščiai gaminti. Bombardų juodasis parakas (35 GP) ir Sėmenų aliejus + ugnies burtai leidžia kurti tikrus XV a. Bombardierių stebuklus!'
            : '5+ lygyje Artificer gali naudoti daugumą magiškų daiktų ir net pasidaryti kopijas infuzijomis. Pirk tai, ko infuzijos neduoda: Juodojo parako statinaitę (7d6 ugnies sprogimas!), 2–3 lygio ritinius, Identify perlą ir Gyvybės lašo pakabuką.',
        watchOutNote:
          'Juodasis parakas sprogsta nuo menkiausios kibirkšties (3d6 ugnies už ragelį, 7d6 už statinaitę!) — nelaikyk jo šalia atviros ugnies ar priešo Fireball.',
        recommendedItems:
          tier === 'early' || tier === 'midLow'
            ? [
                {
                  itemId: 'alchemists-supplies',
                  roleTag: 'Įrankiai',
                  reason: '50 GP — tavo burtų fokusas ir alchemijos dirbtuvė kelyje.',
                },
                {
                  itemId: 'gunpowder-horn',
                  roleTag: 'Alchemija',
                  reason: '35 GP — 3d6 ugnies žalos sprogimas uždegus; tikras LDK puškoriaus ginklas!',
                },
                {
                  itemId: 'acid',
                  roleTag: 'Alchemija',
                  reason: '25 GP — 2d6 rūgšties žalos arba greitas būdas ištirpdyti spynas ir grandines.',
                },
                {
                  itemId: 'clockwork-amulet',
                  roleTag: 'Talismanas',
                  reason: '100 GP — kartą per dieną pakeisk d20 metimą į garantuotą 10 (be Attunement!).',
                },
              ]
            : [
                {
                  itemId: 'gunpowder-keg',
                  roleTag: 'Alchemija',
                  reason: '250 GP — 7d6 ugnies žalos per 10 pėdų spindulį: vartams ir pasaloms sprogdinti!',
                },
                {
                  itemId: 'comp-identify',
                  roleTag: 'Komponentas',
                  reason: '100 GP — atpažink visus radinius su Identify ritualu.',
                },
                {
                  itemId: 'periapt-of-wound-closure',
                  roleTag: 'Talismanas',
                  reason: '400 GP — stiprus išgyvenamumas priekinės linijos Armorer/Battle Smith.',
                },
                {
                  itemId: 'scroll-2nd-level',
                  roleTag: 'Ritinys',
                  reason: '200 GP — praplečia tavo ribotą pusinio burtininko lizdų kiekį.',
                },
              ],
      };
    }

    case 'Sorcerer':
    case 'Warlock':
    case 'Bard': {
      const roleName =
        classId === 'Sorcerer'
          ? 'kerėtojui'
          : classId === 'Warlock'
          ? 'sandėrio žyniui'
          : 'dainiui';
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Fokusas + papildomi burtai iš ritinių',
          npcQuote: `„Charizmos vedamam ${roleName} svarbiausia — niekada nelikti tuščiomis rankomis, kai pasibaigia burtų lizdai. Paimk gintaro fokusą, porą 1 lygio ritinių ir Gyvybės midaus.“`,
          strategySummary:
            classId === 'Warlock'
              ? 'Sandėrio žynys (Warlock) turi tik 2 burtų lizdus iki Short Rest — todėl 1 lygio ritiniai (pvz., Hex, Armor of Agathys, Hellish Rebuke) yra milžiniška pagalba! Pasirūpink burtų fokusu (lazdele ar gintaru) ir Gero midaus pakabuku arba Vėjo šnabždesio auskarais.'
              : 'Sorcerer ir Bard žino ribotą skaičių burtų — todėl situaciniai ritiniai (pvz., Feather Fall, Comprehend Languages, Disguise Self) leidžia nešvaistyti savo „Known Spells“ vietų retai reikalingiems burtams!',
          watchOutNote:
            'Burtų ritinį gali perskaityti be jokio metimo TIK jei tas burtas yra tavo klasės burtų sąraše ir tu jau pasiekei reikiamą lygį.',
          recommendedItems: [
            {
              itemId: 'arcane-focus-wand',
              roleTag: 'Fokusas',
              reason: '10 GP — šermukšnio lazdelė (Warlock/Sorcerer); Bardui taip pat pravers Component Pouch.',
            },
            {
              itemId: 'scroll-1st-level',
              roleTag: 'Ritinys',
              reason: '50 GP — išsaugo brangius burtų lizdus situaciniams burtams (Shield, Feather Fall, Healing Word).',
            },
            {
              itemId: 'earrings-of-message',
              roleTag: 'Talismanas',
              reason: '100 GP — idealu deryboms, šnipinėjimui ir tyliai taktikai su komanda.',
            },
            {
              itemId: 'potion-of-healing',
              roleTag: 'Eliksyras',
              reason: '50 GP — gyvybės atsarga pavojingam mūšiui.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Tikslas: Koncentracijos ir derybų apsauga',
        npcQuote:
          '„5+ lygyje tavo burtai keičia mūšio eigą — saugok save su Laimos globos sege ir Tylos žiedu, o kišenėje visada turėk 2–3 lygio atsarginį ritinį.“',
        strategySummary:
          'Aukštesniame lygyje tavo silpniausia vieta — trapus kūnas ir koncentracijos praradimas. Laimos globos segė (imunitetas Magic Missile!) ir Tylos žiedas (neįmanoma skaityti tavo minčių derybose!) yra aukščiausio lygio pirkiniai. Taip pat laikyk 2–3 lygio ritinių (Dispel Magic, Counterspell, Dimension Door).',
        watchOutNote:
          'Warlock: kadangi tavo burtų lizdai visada maksimalaus lygio, žemo lygio ritiniai (pvz., 1 lygio Hex ar Shield) neleidžia švaistyti 3–5 lygio lizdų smulkiems burtams!',
        recommendedItems: [
          {
            itemId: 'brooch-of-shielding',
            roleTag: 'Talismanas',
            reason: '400 GP — atsparumas Force žalai ir apsauga nuo Magic Missile.',
          },
          {
            itemId: 'ring-of-mind-shielding',
            roleTag: 'Talismanas',
            reason: '450 GP — tobulas charizmatiškam derybininkui ir diplomatui.',
          },
          {
            itemId: 'scroll-3rd-level',
            roleTag: 'Ritinys',
            reason: '350 GP — papildomas Counterspell, Dispel Magic arba Hypnotic Pattern.',
          },
          {
            itemId: 'potion-of-greater-healing',
            roleTag: 'Eliksyras',
            reason: '200 GP — 4d4+4 HP akimirksniu.',
          },
        ],
      };
    }

    case 'Fighter':
    case 'Barbarian':
    case 'Paladin':
    case 'Monk':
    default: {
      const isPaladin = classId === 'Paladin';
      const isFighter = classId === 'Fighter';
      if (tier === 'early' || tier === 'midLow') {
        return {
          tierTitle,
          budgetBadge: 'Kario išgyvenimo rinkinys',
          npcQuote:
            '„Net kiečiausią karį kartais pakerta nuodai ar prakeikta strėlė. Pasiimk porą Gyvybės midaus buteliukų, Žolininko tvarstliavą, o jei tiki dievais — Alkos šventinto vandens!“',
          strategySummary: isPaladin
            ? 'Paladinui būtinas Šventasis medalionas (5 GP, fokusas nuo 2 lygio) ir bent vienas Gyvybės midus, kad nesunaudotum viso Lay on Hands vienam mūšiui. Žiniuonio tikslumo pakabukas (100 GP) garantuoja 10 ant d20 kartą per dieną — puiku kritiniam smūgiui užtvirtinti!'
            : 'Priekinės linijos kariams (Fighter, Barbarian, Monk) 1–4 lygyje svarbiausia — Gyvybės midus (50 GP), kad galėtum pakelti parkritusį dvasininką (!), Žalčio priešnuodis (Antitoxin) ir Beržo degutas / Alchemiko ugnis prieš trolius ar regeneruojančias pabaisas.',
          watchOutNote:
            'Geriant Gyvybės midų pagal bazines 5e taisykles reikia Action — todėl laikyk jį ant diržo lengvai pasiekiamą ir gerk tada, kai dvasininkas pats parkritęs arba užimtas!',
          recommendedItems: [
            {
              itemId: 'potion-of-healing',
              roleTag: 'Būtina',
              reason: '50 GP (2d4+2 HP) — kiekvienas karys turėtų turėti bent 1–2 ant diržo.',
            },
            ...(isPaladin
              ? [
                  {
                    itemId: 'holy-symbol-amulet',
                    roleTag: 'Fokusas',
                    reason: '5 GP — šventasis fokusas Paladino maldoms ir burtams.',
                  },
                ]
              : [
                  {
                    itemId: 'antitoxin',
                    roleTag: 'Eliksyras',
                    reason: '50 GP — Advantage prieš nuodus 1 val. — idealu pelkėse ir požemiuose.',
                  },
                ]),
            {
              itemId: 'clockwork-amulet',
              roleTag: 'Talismanas',
              reason: '100 GP (be Attunement!) — kartą per dieną garantuotas 10 ant atakos kauliuko!',
            },
            {
              itemId: 'holy-water',
              roleTag: 'Taktika',
              reason: '25 GP — 2d6 Radiant žalos prieš numirėlius, vėles ir velnius.',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: 'Veterano talismanai ir didieji eliksyrai',
        npcQuote:
          '„Penktame ir aukštesniame lygyje tau reikia mano tikrųjų talismanų: Gyvybės lašo pakabukas padvigubins tavo gydymą per poilsį, o Gero midaus pakabukas atgaus jėgas vienu gurkšniu!“',
        strategySummary: isFighter
          ? 'Kariui (Fighter) priklausomai nuo stiliaus: lankininkui — Žalvarinės medžiotojo apyrankės (+2 žalos kiekvienai strėlei!), artimos kovos kariui — Gyvybės lašo pakabukas (dvigubina d10 Hit Dice per Short Rest!) ir Didysis teriakas.'
          : 'Priekinės linijos didvyriui (Barbarian d12, Paladin d10, Monk d8) Gyvybės lašo pakabukas (Periapt of Wound Closure, 400 GP) yra tikras stebuklas — automatiškai stabilizuoja prie 0 HP ir PADVIGUBINA kiekvieną Hit Die per Short Rest! O Miško žvėries šuolio žiedas leidžia akimirksniu pasiekti tolimus priešo šaulius.',
        watchOutNote: isPaladin
          ? 'Nuo 9 lygio Paladinas išmoksta Revivify — būtinai laikyk bent vieną 300 GP deimantą kišenėje!'
          : 'Gyvybės lašo pakabukas reikalauja Attunement, bet Gero midaus pakabukas (Amulet of the Drunkard, 250 GP — 4d4+4 HP per dieną išgėrus midaus!) NEREIKALAUJA Attunement!',
        recommendedItems: [
          {
            itemId: 'periapt-of-wound-closure',
            roleTag: 'Talismanas',
            reason: '400 GP — automatinis stabilizavimas ir 2× didesnis gydymas iš Hit Dice per Short Rest!',
          },
          {
            itemId: 'amulet-of-the-drunkard',
            roleTag: 'Talismanas',
            reason: '250 GP (be Attunement!) — 4d4+4 HP kartą per dieną gurkštelėjus alaus ar midaus.',
          },
          ...(isFighter
            ? [
                {
                  itemId: 'bracers-of-archery',
                  roleTag: 'Alternatyva',
                  reason: '450 GP — jei kovoji lanku: +2 žalos kiekvienai strėlei!',
                },
              ]
            : isPaladin
            ? [
                {
                  itemId: 'comp-revivify',
                  roleTag: 'Komponentas',
                  reason: '300 GP — nuo 9 lygio Paladinas pats gali prikelti draugą su Revivify!',
                },
              ]
            : [
                {
                  itemId: 'ring-of-jumping',
                  roleTag: 'Taktika',
                  reason: '250 GP — trigubas šuolio nuotolis per pelkes, griovius ir priešo gretas!',
                },
              ]),
          {
            itemId: 'potion-of-greater-healing',
            roleTag: 'Eliksyras',
            reason: '200 GP (4d4+4 HP) — rimta gyvybės atsarga aukšto lygio kovoms.',
          },
        ],
      };
    }
  }
}
