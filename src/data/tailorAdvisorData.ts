import {
  AdvisorClassId,
  NpcAdviceResult,
  clampCharacterLevel,
  getDefaultTierTitle,
  getLevelTier,
} from './advisorTypes';

export function getTailorAdvice(
  classId: AdvisorClassId,
  rawLevel: number
): NpcAdviceResult {
  const level = clampCharacterLevel(rawLevel);
  const tier = getLevelTier(level);
  const tierTitle = getDefaultTierTitle(level);

  switch (classId) {
    case 'Rogue':
    case 'Ranger': {
      const isRogue = classId === 'Rogue';
      if (tier === 'early') {
        return {
          tierTitle,
          budgetBadge: 'Tikslas: Tyla + pelkių apranga',
          npcQuote: isRogue
            ? '„Šnipui svarbiausia — kad batai negirgždėtų, o gobtuvas paslėptų veidą nuo bajoro sargų. Paimk virintos odos šarvus ir vilnonę keliautojo sermėgą.“'
            : '„Girių pėdsekiui be gerų aulinių batų ir kailinio guolio pelkėje greitai kojos sušals. Pradėk nuo odinių šarvų ir gobtuvinės sermėgos.“',
          strategySummary:
            '1–2 lygyje svarbiausia tylūs šarvai (Virintos odos, 10 GP), kelionės sermėga su gobtuvu (padeda susilieti su minia ir saugo nuo lietaus) bei geri auliniai batai ilgoms žvalgyboms. Pėdsekys gali pridėti ir Medžioklinį tinklą (1 GP) gyvam priešui sučiupti.',
          watchOutNote:
            'Nors Siūtinis pakulinis pošarvis kainuoja vos 5 GP, jis suteikia Disadvantage Stealth metimams! Žvalgui ir Vagiui jis visiškai netinka — visada rinkis Virintą arba Kniedytą odą.',
          recommendedItems: [
            {
              itemId: 'leather-armor',
              roleTag: 'Šarvai',
              reason: '10 GP — AC 11 + DEX, tylūs ir lengvi pradžios šarvai.',
            },
            {
              itemId: 'hooded-traveler-tunic',
              roleTag: 'Apranga',
              reason: '2 GP — slepia veidą lietuje, smuklėje ir sargybos postuose.',
            },
            {
              itemId: 'leather-boots',
              roleTag: 'Įranga',
              reason: '2 GP — tvirti auliniai pelkėms ir ilgiems žygiams be nutrynimų.',
            },
            {
              itemId: isRogue ? 'leather-backpack' : 'hunting-net',
              roleTag: isRogue ? 'Įranga' : 'Taktika',
              reason: isRogue
                ? '2 GP — vaškuotos odos krepšys, neperšlampantis nei per pelkę.'
                : '1 GP — leidžia supančioti (Restrained) priešą ar žvėrį gyvą!',
            },
          ],
        };
      }
      return {
        tierTitle,
        budgetBadge: tier === 'midLow' ? 'Tikslas: Kniedyta brigantina (45 GP)' : 'Pilna žvalgo ir šnipo apranga',
        npcQuote:
          '„Dabar jau užsidirbai geriausiai mano odai! Kniedyta odinė brigantina tarnaus iki pat kampanijos pabaigos, o bajoriškas žiponas leis įeiti pro rūmų vartus be klausimų.“',
        strategySummary:
          tier === 'midLow'
            ? '3–4 lygyje pirmoji tavo rimta investicija pas Rimantą — Kniedyta odinė brigantina (45 GP, AC 12 + visas DEX be jokios Stealth baudos). Lankininkui labai praverčia Medžio drožėjo įrankiai (1 GP) — per poilsį pats pasigaminsi po 5–20 strėlių!'
            : '5+ lygyje prie Kniedytos brigantinos pridėk socialinę maskuotę: Gelumbinį bajorišką žiponą arba Sabalo kailinius (pateksi į bajorų tarybą ar Hanzos pirklių pokylį be įtarimų!), o Rangeriams — Lankininko įrankius strėlių gamybai miške.',
        watchOutNote:
          'Socialiniuose susitikimuose (bajorų dvare, Hanzos pirklių namuose) įėjimas su paprasta purvina sermėga gali sukelti Disadvantage Persuasion metimams — laikyk švarią bajorišką aprangą balnakrepšyje!',
        recommendedItems: [
          {
            itemId: 'studded-leather-armor',
            roleTag: 'Šarvai',
            reason: '45 GP — aukščiausios kokybės lengvieji šarvai (AC 12 + visas DEX, jokių Stealth baudų).',
          },
          {
            itemId: 'noble-broadcloth-coat',
            roleTag: 'Apranga',
            reason: '15 GP — atveria bajorų ir pirklių duris šnipinėjant ar derantis.',
          },
          {
            itemId: isRogue ? 'leather-whip' : 'woodcarvers-tools',
            roleTag: isRogue ? 'Taktika' : 'Įrankiai',
            reason: isRogue
              ? '2 GP — 10 pėdų Finesse ginklas (jei turi įgūdį arba nori taktinio pasiekimo).'
              : '1 GP — gaminkis naujas strėles per poilsį neišleisdamas auksinų (XGtE)!',
          },
          {
            itemId: 'fur-bedroll',
            roleTag: 'Įranga',
            reason: '1 GP — šiltas avikailių guolis ilgoms naktims Žemaitijos girioje.',
          },
        ],
      };
    }

    case 'Druid': {
      return {
        tierTitle,
        budgetBadge: '100 % natūralūs šarvai — jokio metalo!',
        npcQuote:
          '„Girių žynys į kalvę nesižvalgo, o pas mane ateina! Stumbro kailio šarvai, medinė baltiška pavėza, šilti avikailiai ir Vaidilos apeiginis kostiumas — viskas iš gamtos.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Odadirbio dirbtuvė — pagrindinė Druido šarvų vieta! Stumbro/briedžio kailio šarvai (10 GP, AC 12 + DEX iki +2) ir Medinė baltiška pavėza (10 GP, +2 AC) suteikia solidų AC 16 (su +2 DEX) be jokio metalo. Pridėk Vaidilos apeiginį kostiumą bendraujant su kaimų žmonėmis.'
            : '5+ lygyje paprašyk Rimanto pritaikyti odinius šarvus su kaulinėmis kniedėmis (Kniedyta brigantina be geležies, jei DM leidžia) arba laikykis Stumbro kailio + Pavėzos derinio. Sabalo kailiniai ar Baltos lininės marškos suteiks autoritetą šventose apeigose.',
        watchOutNote:
          'Medinė pavėza su kaustytu rėmu — pasakyk meistrui Rimantui, kad aptrauktų tik virinta jaučio oda be geležinių juostų, kad išlaikytum senąją žynių priesaiką!',
        recommendedItems: [
          {
            itemId: 'hide-armor',
            roleTag: 'Šarvai',
            reason: '10 GP — AC 12 + DEX (iki +2), visiškai gamtiški kailiniai šarvai be metalo.',
          },
          {
            itemId: 'baltic-shield',
            roleTag: 'Skydas',
            reason: '10 GP — +2 AC; medinis ir oda aptrauktas baltiškas skydas.',
          },
          {
            itemId: 'vaidila-ceremonial-costume',
            roleTag: 'Apranga',
            reason: '5 GP — pagarba ir pasitikėjimas kaimuose bei šventose giraitėse.',
          },
          {
            itemId: tier === 'early' ? 'fur-bedroll' : 'leatherworkers-tools',
            roleTag: tier === 'early' ? 'Įranga' : 'Įrankiai',
            reason:
              tier === 'early'
                ? '1 GP — šilta nakvynė gamtoje be palapinės.'
                : '5 GP — pats susilopyk kailius ir pasidaryk trofėjinius šarvus iš nugalėtų žvėrių!',
          },
        ],
      };
    }

    case 'Bard':
    case 'Warlock':
    case 'Sorcerer':
    case 'Wizard': {
      const hasLightArmor = classId === 'Bard' || classId === 'Warlock';
      const isFace = classId === 'Bard' || classId === 'Sorcerer' || classId === 'Warlock';
      return {
        tierTitle,
        budgetBadge: isFace ? 'Tikslas: Įspūdis + apsauga' : 'Tikslas: Kelionės patogumas ir autoritetas',
        npcQuote: isFace
          ? '„Dainius ar didikas pirmiausia pasitinkamas pagal rūbą! Paimk Gelumbinį bajorišką žiponą arba Sabalo kailinius — ir derybose jau turėsi pusę pergalės.“'
          : '„Burtininke, šarvų tau nereikia, bet vilnonė gobtuvinė sermėga apsaugos tavo burtų knygą nuo lietaus, o Sabalo kailiniai parodys, kad esi kunigaikščio dvaro žmogus.“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? hasLightArmor
              ? 'Dainiui ir Sandėrio žyniui pradžioje tinka Virintos odos šarvai (10 GP), o 3–4 lygyje — Kniedyta odinė brigantina (45 GP). Kartu įsigyk kelionės sermėgą ir švarią apeiginę arba bajorišką aprangą socialinėms scenoms.'
              : 'Wizard ir Sorcerer nedėvi šarvų (tavo AC saugo Mage Armor), todėl pas Rimantą pirk neperšlampamą odinį krepšį burtų knygai/ritiniams, vilnonę sermėgą su gobtuvu ir batus ilgiems žygiams.'
            : '5+ lygyje pas Rimantą verta investuoti į aukšto statuso aprangą (Sabalo ir kiaunės kailiniai 15 GP, Gelumbinis bajoriškas žiponas 15 GP) diplomatijai kunigaikščių dvaruose, o Bard/Warlock — į Kniedytą brigantiną.',
        watchOutNote: hasLightArmor
          ? 'Paprastas Bard ar Warlock nemoka naudotis skydu (išskyrus Valor Bard ir Hexblade Warlock) — nepirk Baltiškos pavėzos be subklasės įgūdžio!'
          : 'Wizard ir Sorcerer neturi šarvų įgūdžio — apsivilkę net paprasčiausius odinius šarvus negalėsite leisti burtų!',
        recommendedItems: [
          ...(hasLightArmor
            ? [
                {
                  itemId: tier === 'early' ? 'leather-armor' : 'studded-leather-armor',
                  roleTag: 'Šarvai',
                  reason:
                    tier === 'early'
                      ? '10 GP — lengvi šarvai, netrukdantys nei dainai, nei burtams.'
                      : '45 GP — AC 12 + DEX, geriausi lengvieji šarvai visame žaidime.',
                },
              ]
            : [
                {
                  itemId: 'leather-backpack',
                  roleTag: 'Įranga',
                  reason: '2 GP — vaškuota oda saugo burtų knygą ir ritinius nuo Žemaitijos lietaus.',
                },
              ]),
          {
            itemId: tier === 'early' ? 'hooded-traveler-tunic' : 'noble-broadcloth-coat',
            roleTag: 'Apranga',
            reason:
              tier === 'early'
                ? '2 GP — šilta kelionės sermėga, sauganti nuo vėjo ir smalsių akių.'
                : '15 GP — puošnus bajoriškas žiponas, atveriantis duris derybose.',
          },
          {
            itemId: tier === 'early' ? 'white-ceremonial-tunic' : 'sable-marten-fur-coat',
            roleTag: 'Apranga',
            reason:
              tier === 'early'
                ? '1 GP — švari balta lininė tunika šventėms ir garbingiems svečiams.'
                : '15 GP — prabangūs šiaurės kailiniai, šildantys speige ir rodantys aukštą statusą.',
          },
          {
            itemId: 'leather-boots',
            roleTag: 'Įranga',
            reason: '2 GP — patogūs auliniai batai, kad kojos atlaikytų ilgas dienas kelyje.',
          },
        ],
      };
    }

    case 'Cleric': {
      return {
        tierTitle,
        budgetBadge: 'Vaidilos apranga + tvirta pavėza',
        npcQuote:
          '„Vaidilai pridera baltas lininis apdaras arba apeiginis kostiumas — žmonės iškart atpažins dievų tarną. O kovoje tikrai pravers mano lengva baltiška pavėza!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? 'Dvasininkui pas Rimantą verta įsigyti Vaidilos apeiginį kostiumą (5 GP) arba Baltą lininę tuniką (1 GP) bendravimui su Žemaitijos žmonėmis ir kunigaikščiais, Baltišką pavėzą (+2 AC) ir šiltą žygio įrangą (avikailiai, auliniai batai).'
            : '5+ lygyje pasirūpink reprezentacine apranga (Vaidilos kostiumas + Sabalo kailiniai žiemai) ir Kurpiaus / Siuvėjo įrankiais (jei kelionėje reikia tvarkyti komandos avalynę ir palapines).',
        watchOutNote:
          'Rimantas prekiauja lengvaisiais ir kailiniais šarvais — jei ieškai vidutinių metalinių (Scale Mail, Half Plate) ar sunkiųjų šarvų (Chain Mail, Plate), užsuk pas Kalvį Tautvilą!',
        recommendedItems: [
          {
            itemId: 'vaidila-ceremonial-costume',
            roleTag: 'Apranga',
            reason: '5 GP — suteikia autoritetą tarp žemaičių, kaimo seniūnų ir šventykloje.',
          },
          {
            itemId: 'baltic-shield',
            roleTag: 'Skydas',
            reason: '10 GP — +2 AC; ant priekio gali išpiešti savo dievybės ženklą (fokusas!).',
          },
          {
            itemId: tier === 'early' ? 'white-ceremonial-tunic' : 'sable-marten-fur-coat',
            roleTag: 'Apranga',
            reason:
              tier === 'early'
                ? '1 GP — tradicinis baltų šventinis lininis rūbas.'
                : '15 GP — šiltas ir iškilmingas apdaras šaltam sezonui ir bajorų taryboms.',
          },
          {
            itemId: 'fur-bedroll',
            roleTag: 'Įranga',
            reason: '1 GP — užtikrina gerą Long Rest žygiuose po atviru dangumi.',
          },
        ],
      };
    }

    case 'Monk': {
      return {
        tierTitle,
        budgetBadge: 'Be šarvų! Tik batai, apranga ir tinklas',
        npcQuote:
          '„Kūlgrindų bėgikui šarvai tik stabdys žingsnį! Paimk mano lengvus minkštos odos aulinius batus, vilnonę gūnią nakčiai ir — jei nori gudraus triuko — medžioklinį tinklą.“',
        strategySummary:
          'Vienuolis niekada nedėvi šarvų ir skydų, todėl pas Rimantą rinkis patogią, judesių nevaržančią kelionės aprangą (Vilnonę sermėgą arba Baltą tuniką), tvirtus batus (arba Kurpiaus įrankius — XGtE leidžia patobulinti batus žygiams!), odinį krepšį ir avikailių guolį.',
        watchOutNote:
          'Net lengviausi odiniai šarvai ar Baltiška pavėza išjungia Monk Unarmored Defense ir Unarmored Movement!',
        recommendedItems: [
          {
            itemId: 'leather-boots',
            roleTag: 'Būtina',
            reason: '2 GP — patikima avalynė greitiems šuoliams per pelkes, rąstus ir akmenis.',
          },
          {
            itemId: 'hooded-traveler-tunic',
            roleTag: 'Apranga',
            reason: '2 GP — lengva, nevaržanti judesių ir sauganti nuo lietaus.',
          },
          {
            itemId: 'cobblers-tools',
            roleTag: 'Įrankiai',
            reason: '5 GP — XGtE taisyklėmis leidžia palaikyti batus ir atrasti paslėptus kulnus!',
          },
          {
            itemId: 'fur-bedroll',
            roleTag: 'Įranga',
            reason: '1 GP — lengvas ir šiltas guolis poilsiui po žygio.',
          },
        ],
      };
    }

    case 'Fighter':
    case 'Paladin':
    case 'Barbarian':
    case 'Artificer':
    default: {
      const isArtificer = classId === 'Artificer';
      const isBarbarian = classId === 'Barbarian';
      return {
        tierTitle,
        budgetBadge: isArtificer ? 'Amatininko įrankiai + oda' : 'Žygio apranga, skydas ir bajoro rūbas',
        npcQuote: isArtificer
          ? '„Meistras meistrą pažįsta! Paimk Odadirbio ar Medžio drožėjo įrankius savo infuzijoms, tvirtą odinį krepšį ir baltišką pavėzą.“'
          : '„Metalinius šarvus kaldinėja Tautvilas, bet be šilto avikailių guolio, neperšlampamų aulinių, pavėzos ir padoraus žipono bajoro kieme toli nenujosi!“',
        strategySummary:
          tier === 'early' || tier === 'midLow'
            ? isArtificer
              ? 'Išradėjui pas Rimantą vertingiausi amatininko įrankiai (Odadirbio 5 GP, Kurpiaus 5 GP, Medžio drožėjo 1 GP), nes jie veikia su tavo Tool Expertise (nuo 6 l.) ir burtais! Pridėk Baltišką pavėzą ir odinį krepšį.'
              : 'Kariui, Paladinui ir Barbarui 1–4 lygyje čia verta nusipirkti Baltišką pavėzą (10 GP, jei dar neturi skydo), Aulinius batus (2 GP), Kailinį guolį (1 GP) ir Medžioklinį tinklą (1 GP — puikus taktinis įrankis kovoje!).'
            : '5+ lygyje bajoro raitelio ar kario reputacija auga — Gelumbinis bajoriškas žiponas (15 GP) arba Sabalo ir kiaunės kailiniai (15 GP) parodys tavo rangą LDK dvaruose ir apsaugos nuo Žemaitijos žiemos. Barbarui puikiai tinka ir Odadirbio įrankiai trofėjams apdirbti.',
        watchOutNote: isBarbarian
          ? 'Jei tavo DEX + CON aukštas, kailinių šarvų tau nereikia — užteks šiltų kailinių (Sable Coat) tik dėl šalčio ir įspūdžio!'
          : 'Kovai skirtus vidutinius ir sunkiuosius plieninius šarvus (Chain Mail, Splint, Plate) rasi Kalvėje pas Kalvį Tautvilą.',
        recommendedItems: [
          {
            itemId: isArtificer ? 'leatherworkers-tools' : 'baltic-shield',
            roleTag: isArtificer ? 'Įrankiai' : 'Skydas',
            reason: isArtificer
              ? '5 GP — puikūs amatų įrankiai odiniams dirbiniams ir Artificer savybėms.'
              : '10 GP — +2 AC; tvirta, lengva lietuviška pavėza.',
          },
          {
            itemId: tier === 'early' ? 'leather-boots' : 'noble-broadcloth-coat',
            roleTag: tier === 'early' ? 'Įranga' : 'Apranga',
            reason:
              tier === 'early'
                ? '2 GP — patikima žygio avalynė žemaitiškam purvui.'
                : '15 GP — bajoro žiponas su austa juosta dvarams ir deryboms.',
          },
          {
            itemId: tier === 'early' ? 'fur-bedroll' : 'sable-marten-fur-coat',
            roleTag: tier === 'early' ? 'Įranga' : 'Apranga',
            reason:
              tier === 'early'
                ? '1 GP — šilti avikailiai poilsiui po sunkios dienos.'
                : '15 GP — šildo speige ir kelia pagarbą kiekvienoje pilyje.',
          },
          {
            itemId: isArtificer ? 'woodcarvers-tools' : 'hunting-net',
            roleTag: isArtificer ? 'Įrankiai' : 'Taktika',
            reason: isArtificer
              ? '1 GP — drožk strėles, dėklus ir mechanines detales kelyje.'
              : '1 GP — supančiok (Restrained) pavojingą priešą ar bėglį!',
          },
        ],
      };
    }
  }
}
