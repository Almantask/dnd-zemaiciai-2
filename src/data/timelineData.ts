import { TimelineEra } from '../types';

/**
 * Istorijos laiko juostos knygos („Laiko juosta“) įrašai Senolių Archyve.
 * Tekste palaikomas `**paryškintas**` formatavimas.
 */
export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'seniai',
    title: 'Seniai',
    periodRange: 'XIII a. • 1236–1260',
    romanPlate: 'L·I',
    subtitle: 'Senosios pergalės prie Šiaulių ir Durbės bei Prūsijos žūties pamoka',
    illustrationTitle: 'Saulės ir Durbės Pergalių Atminimas',
    illustrationCaption:
      'Žemaičių skydai, ietys ir šventieji ąžuolai — laikai, apie kuriuos dainuojama prie laužų.',
    illustrationScene: 'battles',
    entries: [
      {
        id: '1236-saules-musis',
        date: '1236',
        text: '**Saulės mūšis.** Žemaičiai, vadovaujami kunigaikščio Vykinto, prie Šiaulių sutriuškino Kalavijuočių ordiną. Apie tai dainuojama prie laužų.',
        isKeyEvent: true,
      },
      {
        id: '1253-1259-mindaugas',
        date: '1253, 1259',
        text: 'karalius Mindaugas užrašė Žemaitiją Livonijos riteriams. Pirmoji „išdavystė“ — žemaičiai jos nepriėmė.',
      },
      {
        id: '1260-durbes-musis',
        date: '1260 07 13',
        text: '**Durbės mūšis.** Didžiausia žemaičių pergalė prieš kryžiuočius; po jo sukilo prūsai, kuršiai, žiemgaliai.',
        isKeyEvent: true,
      },
      {
        id: 'prusijos-uzkariavimas',
        date: 'Prieš ~150 metų',
        omitDash: true,
        text: 'kryžiuočiai užkariavo **Prūsiją**. Prūsų šventvietės sugriautos, jų dievai nutilo. Žemaičiai žino, kas laukia pakrikštytųjų jėga.',
      },
    ],
  },
  {
    id: 'tevu-laikais',
    title: 'Tėvų laikais',
    periodRange: 'XIV a. • 1316–1392',
    romanPlate: 'L·II',
    subtitle: 'Kunigaikščių kovos, Vilniaus krikštas ir Žemaitijos likimas tarp Ordino ir LDK',
    illustrationTitle: 'Gediminaičių Laikai ir Šventoji Ugnis',
    illustrationCaption:
      'Nuo Gedimino ir Kęstučio valdžios iki Vilniaus krikšto bei Astravos sutarties.',
    illustrationScene: 'dynasty',
    entries: [
      {
        id: '1316-1341-gediminas',
        date: '1316–1341',
        text: 'didysis kunigaikštis **Gediminas** valdė iš Vilniaus. Jo sūnūs Algirdas ir Kęstutis pasidalijo valdžią: **Kęstutis** — Trakai ir Žemaitija.',
      },
      {
        id: '1362-kauno-pilis',
        date: '1362',
        text: 'kryžiuočiai sugriovė Kauno pilį.',
      },
      {
        id: '1377-jogaila',
        date: '1377',
        text: 'miršta Algirdas. Didysis kunigaikštis — jo sūnus **Jogaila**.',
      },
      {
        id: '1380-slaptas-susitarimas',
        date: '1380',
        text: 'Jogaila slapta susitarė su kryžiuočiais prieš savo dėdę Kęstutį (tai paaiškėjo vėliau).',
      },
      {
        id: '1381-kestutis',
        date: '1381',
        text: 'Kęstutis nuvertė Jogailą.',
      },
      {
        id: '1382-kreva',
        date: '1382',
        text: 'Jogaila suėmė Kęstutį ir Vytautą per derybas. **Kęstutis rastas pasmaugtas Krėvos pilyje.** Vytauto motina **Birutė**, Palangos vaidilutė, — paskandinta. Vytautas pabėgo iš Krėvos persirengęs tarnaite. Jogaila pažadėjo Ordinui Žemaitiją iki Dubysos.',
        isKeyEvent: true,
      },
      {
        id: '1383-1384-vygandas',
        date: '1383–1384',
        text: 'Vytautas pas kryžiuočius. Pakrikštytas vardu **Vygandas**. Užrašė Ordinui Žemaitiją. Žemaičiai su juo kartu puolė Trakus ir Vilnių. Paskui Vytautas susitaikė su Jogaila ir **sudegino kryžiuočių pilis Panemunėje**.',
      },
      {
        id: '1385-1386-krevos-sutartis',
        date: '1385–1386',
        text: 'Krėvos sutartis. Jogaila pakrikštytas, vedė Lenkijos karalienę **Jadvygą** ir tapo **Lenkijos karaliumi**.',
      },
      {
        id: '1387-krikstas',
        date: '1387',
        text: '**Aukštaitijos ir Vilniaus krikštas.** Šventaragio slėnyje užgesinta amžinoji ugnis, iškirsti šventieji ąžuolai, užmušti žalčiai; ant Perkūno šventyklos pamatų — katedra. Sakoma, kad visos šventos baltų dvasios perbėgo į Žemaitiją.',
        isKeyEvent: true,
      },
      {
        id: '1389-medininkai',
        date: '1389',
        text: 'kryžiuočiai užpuolė Medininkų žemę. Žemaičiai (sako, vadovaujami didiko **Rakučio**) juos sumušė, o paimtą **Klaipėdos komtūrą paaukojo dievams**.',
        isKeyEvent: true,
      },
      {
        id: '1389-1392-vytautas',
        date: '1389–1392',
        text: 'Vytautas vėl kariavo su Jogaila, vėl buvo pas kryžiuočius, vėl užrašė jiems Žemaitiją. Žemaičiai tada jį vadino savo **karaliumi**. 1390 m. Vilnių apgulė kryžiuočiai su svečiais iš Anglijos.',
      },
      {
        id: '1392-astrava',
        date: '1392',
        text: 'Astravos sutartis. Vytautas susitaikė su Jogaila ir tapo **Lietuvos valdovu**. Žemaičiai liko be savo vado.',
      },
    ],
  },
  {
    id: 'pastaraisiais-metais',
    title: 'Pastaraisiais metais',
    periodRange: '1393–1398 ruduo',
    romanPlate: 'L·III',
    subtitle: 'Salyno sutartis ir Ordino įsitvirtinimas palei Nemuną bei Dubysą',
    illustrationTitle: 'Ordino Laivai Nemune, 1398 m. Ruduo',
    illustrationCaption:
      'Kalkių ir akmenų laivai plaukia prie Dubysos, kol kirviai artėja prie šventųjų giraičių.',
    illustrationScene: 'salynas',
    entries: [
      {
        id: '1393-jungingenas',
        date: '1393',
        text: 'Vokiečių ordino didysis magistras — **Konradas fon Jungingenas**.',
      },
      {
        id: '1394-vilnius',
        date: '1394',
        text: 'didelis kryžiuočių žygis į Vilnių — nesėkmingas.',
      },
      {
        id: '1395-smolenskas',
        date: '1395',
        text: 'Vytautas užėmė Smolenską.',
      },
      {
        id: '1397-totoriai',
        date: '1397',
        text: 'mirė Jogailos brolis Skirgaila. Vytautas kariavo su totoriais; Trakuose apgyvendino totorius ir karaimus.',
      },
      {
        id: 'tochtamysas',
        date: 'Prieš kelerius metus',
        text: 'į Lietuvą atbėgo Aukso Ordos nuverstas chanas **Tochtamyšas** su tūkstančiais raitelių. Jis žada Vytautui visą Rusią ir Maskvą, jei šis padės jam atgauti sostą.',
      },
      {
        id: '1398-salynas',
        date: '1398 10 12',
        text: '**Salyno sutartis.** Vytautas ir magistras Konradas fon Jungingenas pasirašė „amžinąją taiką“. **Žemaitija iki Nevėžio atiduota Ordinui.** Vytautas pažadėjo padėti kryžiuočiams tramdyti žemaičius. Žemaičiams niekas nepranešė.',
        isKeyEvent: true,
      },
      {
        id: '1398-ruduo',
        date: '1398 ruduo',
        text: 'Nemunu atplaukia Ordino laivai su kalkėmis, akmenimis ir kirtėjais. Prie Dubysos ir Nemuno pradedamos statyti pilys **Dubysenburgas** ir **Friedeburgas**. Bajorai verčiami atiduoti savo vaikus **įkaitais** į Prūsijos pilis. Ordino kapelionai ir vienuoliai pradeda kirsti šventąsias giraites.',
        isKeyEvent: true,
      },
    ],
  },
];
