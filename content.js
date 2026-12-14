/* La Strada del Futuro · content. Italiano 3 · Unità 3 (il futuro).
   Song, lyrics and activities (c) 2026 Assunta Scotto. All rights reserved. */
var SCENES = {
  s01: 'A coast road by the sea at sunset, on the Amalfi Coast.',
  s02: 'Two friends talk and sing at a café table.',
  s03: 'A group of friends sing together on the steps.',
  s04: 'Steps painted like the keys of a piano.',
  s05: 'A girl rides a scooter along the coast road.',
  s06: 'Two friends with suitcases wait at the train station.',
  s07: 'A ferry full of people sails across the sea.',
  s08: 'A train full of happy travelers runs along the coast.',
  s09: 'Friends paint a big sun and the sea on a wall.',
  s10: 'Friends dance at a town party with balloons.',
  s11: 'Balloons and fireworks over the coast road.',
  s12: 'A scooter parked by the sea at sunset.'
};
/* Song lines used as clips: [Italian, English, scene] */
var LINES = {
  L02: ['Domani io parlerò,', 'Tomorrow I will speak,', 's02'],
  L03: ['tu parlerai, lo canterò.', 'you will speak, I will sing it.', 's02'],
  L04: ['Lui, lei, parlerà,', 'He, she, will speak,', 's02'],
  L05: ['noi parleremo, insieme qua.', 'we will speak, together here.', 's03'],
  L06: ['Voi parlerete, tutti in coro,', 'You all will speak, everyone together in chorus,', 's03'],
  L07: ['loro parleranno, ancora, ancora.', 'they will speak, again and again.', 's03'],
  L14: ['Domani io partirò,', 'Tomorrow I will leave,', 's06'],
  L16: ['Lui, lei, partirà,', 'He, she, will leave,', 's06'],
  L17: ['noi partiremo, la giornata va.', 'we will leave, the day goes on.', 's07'],
  L18: ['Voi partirete, verso il mare,', 'You all will leave, toward the sea,', 's07'],
  L19: ['loro partiranno, pronti a viaggiare.', 'they will leave, ready to travel.', 's08'],
  L27: ['lui farà, e poi vedrai.', 'he will do it, and then you will see.', 's09'],
  L28: ['Noi faremo, voi farete,', 'We will do it, you all will do it,', 's09'],
  L29: ['loro faranno, lo sapete!', 'they will do it, you all know it!', 's10'],
  C1: ['-ò, -ai, -à, -emo, -ete, -anno, eccoli qua! Parlerò, parlerai, parlerà, parleremo, parlerete, parleranno!', '-ò, -ai, -à, -emo, -ete, -anno, here they are! I will speak, you will speak, he / she will speak, we will speak, you all will speak, they will speak!', 's04'],
  C3: ['-ò, -ai, -à, -emo, -ete, -anno, eccoli qua! Farò, farai, farà, faremo, farete, faranno!', '-ò, -ai, -à, -emo, -ete, -anno, here they are! I will do, you will do, he / she will do, we will do, you all will do, they will do!', 's10']
};
/* Tap a word: its English */
var GLOSS = {
  'domani':'tomorrow','io':'I','tu':'you','lui':'he','lei':'she','noi':'we','voi':'you all','loro':'they',
  'parlerò':'I will speak','parlerai':'you will speak','parlerà':'he / she will speak','parleremo':'we will speak','parlerete':'you all will speak','parleranno':'they will speak',
  'partirò':'I will leave','partirai':'you will leave','partirà':'he / she will leave','partiremo':'we will leave','partirete':'you all will leave','partiranno':'they will leave',
  'farò':'I will do / make','farai':'you will do / make','farà':'he / she will do / make','faremo':'we will do / make','farete':'you all will do / make','faranno':'they will do / make',
  'canterò':'I will sing','canterà':'he / she will sing','canteranno':'they will sing','canteremo':'we will sing',
  'lo':'it','insieme':'together','qua':'here','tutti':'everyone','in':'in / by','coro':'chorus, choir','ancora':'again',
  'la':'the','giornata':'day','va':'goes','verso':'toward','il':'the','mare':'sea','pronti':'ready','a':'to / at','viaggiare':'to travel',
  'e':'and','poi':'then','vedrai':'you will see','sapete':'you all know','eccoli':'here they are','piano':'softly, slowly','canta':'sing / sings','con':'with','me':'me',
  'oggi':'today','parlo':'I speak','partiamo':'we leave','fai':'you do / make','una':'a','un':'a','foto':'photo','al':'at the / to the','prof':'teacher',
  'luca':'Luca (a name)','marco':'Marco (a name)','parlate':'you all speak','partono':'they leave','per':'for','roma':'Rome','napoli':'Naples',
  'faccio':'I do / make','i':'the','compiti':'homework','facciamo':'we do / make','festa':'party','sabato':'on Saturday','stasera':'tonight',
  'traghetto':'ferry','motorino':'scooter','le':'the','mie':'my','amiche':'friends (girls)','fra':'in (time from now)','dieci':'ten','anni':'years',
  'italiano':'Italian','l\'estate':'the summer','estate':'summer','prossima':'next','prossimo':'next','viaggerò':'I will travel','treno':'train','suonerai':'you will play (music)',
  'pianoforte':'piano','disegno':'drawing','sul':'on the','muro':'wall','alle':'at (time)','otto':'eight','nove':'nine','l\'anno':'the year','anno':'year',
  'quest\'estate':'this summer','studierò':'I will study','molto':'a lot','visiterò':'I will visit','viaggeremo':'we will travel','lingue':'languages','tre':'three',
  'lavoro':'job','interessante':'interesting','vivrò':'I will live','avrò':'I will have','cane':'dog','sarò':'I will be','felice':'happy','l\'italia':'Italy','italia':'Italy',
  'viaggio':'trip','canto':'I sing','cantano':'they sing','canterai':'you will sing','fa':'he / she does','parti':'you leave','partite':'you all leave','facciamo':'we do / make',
  'parlano':'they speak','suoni':'you play (music)','suonerò':'I will play (music)','viaggerà':'he / she will travel','farete':'you all will do / make','visiteremo':'we will visit',
  'questa':'this','è':'is','strada':'road','del':'of the','futuro':'future','olè':'olé!','sai':'you know','anche':'too, also','te':'you',
  'ti':'you','seguirò':'I will follow','with':'with','chi':'who','mangerò':'I will eat'
};
var SUBJ = {
  io:   { en: 'I', end: 'ò' },
  tu:   { en: 'you', end: 'ai' },
  luilei: { it: 'lui / lei', en: 'he / she', end: 'à' },
  noi:  { en: 'we', end: 'emo' },
  voi:  { en: 'you all', end: 'ete' },
  loro: { en: 'they', end: 'anno' }
};
var ENDS = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'];
var END_WHO = { 'ò': 'io', 'ai': 'tu', 'à': 'lui / lei', 'emo': 'noi', 'ete': 'voi', 'anno': 'loro' };

/* Activity 1 · catch the ending (line, verb in the line, ending) */
var A1 = [
  ['L02', 'parlerò', 'ò'], ['L04', 'parlerà', 'à'], ['L05', 'parleremo', 'emo'], ['L06', 'parlerete', 'ete'], ['L07', 'parleranno', 'anno'],
  ['L14', 'partirò', 'ò'], ['L16', 'partirà', 'à'], ['L17', 'partiremo', 'emo'], ['L18', 'partirete', 'ete'], ['L19', 'partiranno', 'anno'], ['L29', 'faranno', 'anno']
];
/* Activity 2 · who is it? (line, subject key, verb, line with the subject hidden for no-sound mode) */
var A2 = [
  ['L02', 'io', 'parlerò', 'Domani ___ parlerò,'], ['L03', 'tu', 'parlerai', '___ parlerai, ...'], ['L04', 'luilei', 'parlerà', '___ parlerà,'],
  ['L05', 'noi', 'parleremo', '___ parleremo, insieme qua.'], ['L06', 'voi', 'parlerete', '___ parlerete, tutti in coro,'], ['L07', 'loro', 'parleranno', '___ parleranno, ancora, ancora.'],
  ['L14', 'io', 'partirò', 'Domani ___ partirò,'], ['L16', 'luilei', 'partirà', '___ partirà,'], ['L17', 'noi', 'partiremo', '___ partiremo, la giornata va.'],
  ['L18', 'voi', 'partirete', '___ partirete, verso il mare,'], ['L19', 'loro', 'partiranno', '___ partiranno, pronti a viaggiare.'], ['L29', 'loro', 'faranno', '___ faranno, lo sapete!']
];
/* Activity 3 · which verb? (line, the line as heard, two close lines, the verb to type) */
var A3 = [
  ['L02', 'Domani io parlerò', ['Domani io partirò', 'Domani tu parlerai'], 'parlerò'],
  ['L03', 'tu parlerai, lo canterò', ['tu partirai, lo canterò', 'lui parlerà, lo canterò'], 'parlerai'],
  ['L05', 'noi parleremo, insieme qua', ['noi partiremo, insieme qua', 'voi parlerete, insieme qua'], 'parleremo'],
  ['L06', 'Voi parlerete, tutti in coro', ['Voi partirete, tutti in coro', 'Loro parleranno, tutti in coro'], 'parlerete'],
  ['L07', 'loro parleranno, ancora, ancora', ['loro partiranno, ancora, ancora', 'noi parleremo, ancora, ancora'], 'parleranno'],
  ['L14', 'Domani io partirò', ['Domani io parlerò', 'Domani io farò'], 'partirò'],
  ['L17', 'noi partiremo, la giornata va', ['noi faremo, la giornata va', 'voi partirete, la giornata va'], 'partiremo'],
  ['L18', 'Voi partirete, verso il mare', ['Voi parlerete, verso il mare', 'Noi partiremo, verso il mare'], 'partirete'],
  ['L19', 'loro partiranno, pronti a viaggiare', ['loro faranno, pronti a viaggiare', 'voi partirete, pronti a viaggiare'], 'partiranno'],
  ['L27', 'lui farà, e poi vedrai', ['lui partirà, e poi vedrai', 'tu farai, e poi vedrai'], 'farà'],
  ['L28', 'Noi faremo, voi farete', ['Noi faremo, loro faranno', 'Noi partiremo, voi partirete'], 'faremo'],
  ['L29', 'loro faranno, lo sapete', ['loro parleranno, lo sapete', 'noi faremo, lo sapete'], 'faranno']
];
/* Activity 4 · the endings (verb, stem, scene, English) */
var A4V = [
  ['parlare', 'parler', 's02', 'to speak', 'speak'],
  ['partire', 'partir', 's06', 'to leave', 'leave'],
  ['fare', 'far', 's09', 'to do / to make', 'do']
];
/* Activity 5 · fill in the song (line, text with ___, answer) */
var A5 = [
  ['L02', 'Domani io ___,', 'parlerò'], ['L03', 'tu ___, lo canterò.', 'parlerai'], ['L05', 'noi ___, insieme qua.', 'parleremo'],
  ['L06', 'Voi ___, tutti in coro,', 'parlerete'], ['L07', 'loro ___, ancora, ancora.', 'parleranno'], ['L14', 'Domani io ___,', 'partirò'],
  ['L17', 'noi ___, la giornata va.', 'partiremo'], ['L18', 'Voi ___, verso il mare,', 'partirete'], ['L19', 'loro ___, pronti a viaggiare.', 'partiranno'],
  ['L27', 'lui ___, e poi vedrai.', 'farà'], ['L28', 'Noi faremo, voi ___,', 'farete'], ['L29', 'loro ___, lo sapete!', 'faranno']
];
/* Activity 5 · from memory: the whole line */
var A5M = [
  ['L02', 'Domani io parlerò'], ['L14', 'Domani io partirò'], ['L28', 'Noi faremo, voi farete'], ['L05', 'noi parleremo, insieme qua']
];
/* Activity 6 · build it (English, tiles in order, traps, why, scene) */
var A6 = [
  ['Tomorrow I will speak Italian with Marco.', ['Domani', 'parlerò', 'italiano', 'con', 'Marco.'], ['parlo', 'parlerà'], 'io → -ò: parlerò.', 's02'],
  ['On Saturday we will leave for Naples.', ['Sabato', 'partiremo', 'per', 'Napoli.'], ['partiamo', 'partirete'], 'noi → -emo: partiremo.', 's06'],
  ['You all will leave by ferry.', ['Voi', 'partirete', 'in', 'traghetto.'], ['partite', 'partiranno'], 'voi → -ete: partirete.', 's07'],
  ['My friends will sing with me.', ['Le', 'mie', 'amiche', 'canteranno', 'con', 'me.'], ['cantano', 'canterai'], 'loro → -anno. cantare → canter-: canteranno.', 's03'],
  ['Tonight she will throw a party.', ['Stasera', 'lei', 'farà', 'una', 'festa.'], ['fa', 'farò'], 'lei → -à: farà.', 's10'],
  ['We will make a drawing on the wall.', ['Noi', 'faremo', 'un', 'disegno', 'sul', 'muro.'], ['facciamo', 'farete'], 'noi → -emo: faremo.', 's09'],
  ['You will leave on a scooter.', ['Tu', 'partirai', 'in', 'motorino.'], ['parti', 'partirà'], 'tu → -ai: partirai.', 's05'],
  ['In ten years they will speak Italian.', ['Fra', 'dieci', 'anni', 'parleranno', 'italiano.'], ['parlano', 'parlerete'], 'loro → -anno: parleranno.', 's11'],
  ['Next summer I will travel by train.', ['L\'estate', 'prossima', 'viaggerò', 'in', 'treno.'], ['viaggio', 'viaggerà'], 'io → -ò. viaggiare drops the i: viaggerò.', 's08'],
  ['Tomorrow you will play the piano.', ['Domani', 'suonerai', 'il', 'pianoforte.'], ['suoni', 'suonerò'], 'tu → -ai: suonerai.', 's04']
];
/* Activity 7 · today → tomorrow (today, tomorrow with ___, answer, why, scene, English) */
var A7 = [
  ['Oggi parlo con la prof.', 'Domani ___ con la prof.', 'parlerò', 'io → -ò. -are becomes -er-: parlerò.', 's02', 'Tomorrow I will speak with the teacher.'],
  ['Oggi partiamo alle otto.', 'Domani ___ alle otto.', 'partiremo', 'noi → -emo: partiremo.', 's06', 'Tomorrow we will leave at eight.'],
  ['Oggi fai una foto al mare.', 'Domani ___ una foto al mare.', 'farai', 'tu → -ai. fare → far-: farai.', 's07', 'Tomorrow you will take a photo at the beach.'],
  ['Oggi Luca canta con il coro.', 'Domani Luca ___ con il coro.', 'canterà', 'lui → -à. -are becomes -er-: canterà.', 's03', 'Tomorrow Luca will sing with the choir.'],
  ['Oggi voi parlate in italiano.', 'Domani voi ___ in italiano.', 'parlerete', 'voi → -ete: parlerete.', 's11', 'Tomorrow you all will speak in Italian.'],
  ['Oggi loro partono per Roma.', 'Domani loro ___ per Roma.', 'partiranno', 'loro → -anno: partiranno.', 's08', 'Tomorrow they will leave for Rome.'],
  ['Oggi faccio i compiti.', 'Domani ___ i compiti.', 'farò', 'io → -ò. fare → far-: farò.', 's09', 'Tomorrow I will do my homework.'],
  ['Oggi facciamo una festa.', 'Domani ___ una festa.', 'faremo', 'noi → -emo. fare → far-: faremo.', 's10', 'Tomorrow we will throw a party.']
];
/* Activity 7 · fix Boh (words, index Boh mixed up, fix, why, what Boh says after, scene, English) */
var A7F = [
  [['Domani', 'io', 'parlarò', 'italiano.'], 2, 'parlerò', '-are verbs change a to e in the futuro: parlerò.', 'Ops! Parlerò, con la e.', 's02', 'Tomorrow I will speak Italian.'],
  [['Sabato', 'noi', 'partiramo', 'per', 'Napoli.'], 2, 'partiremo', 'noi → -emo: partiremo.', 'Grazie! Noi partiremo.', 's06', 'On Saturday we will leave for Naples.'],
  [['Stasera', 'loro', 'farano', 'una', 'festa.'], 2, 'faranno', 'loro → -anno, with two n: faranno.', 'Due n! Faranno.', 's10', 'Tonight they will throw a party.'],
  [['Domani', 'tu', 'partirà', 'alle', 'nove.'], 2, 'partirai', 'tu → -ai: partirai. partirà is for lui / lei.', 'Giusto: tu partirai.', 's05', 'Tomorrow you will leave at nine.'],
  [['Voi', 'parlerate', 'con', 'la', 'prof.'], 1, 'parlerete', 'voi → -ete: parlerete.', 'Ah sì: parlerete!', 's11', 'You all will speak with the teacher.'],
  [['Domani', 'io', 'farà', 'i', 'compiti.'], 2, 'farò', 'io → -ò: farò. farà is for lui / lei.', 'Io farò i compiti. Forse.', 's09', 'Tomorrow I will do my homework.']
];
/* Activity 8 · speak and write (frame, person ending, scene, English, chips) */
var A8 = [
  ['L\'anno prossimo io', 'ò', 's06', 'Next year I will ...', ['parlerò italiano', 'partirò per l\'Italia', 'farò un viaggio', 'canterò in un coro', 'studierò molto', 'visiterò Napoli']],
  ['Quest\'estate noi', 'emo', 's07', 'This summer we will ...', ['partiremo per il mare', 'faremo una festa', 'parleremo italiano', 'canteremo insieme', 'viaggeremo in treno']],
  ['Fra dieci anni io', 'ò', 's11', 'In ten years I will ...', ['parlerò tre lingue', 'farò un lavoro interessante', 'vivrò in Italia', 'avrò un cane', 'sarò felice']]
];
var ACTS = [
  null,
  { n: 1, it: 'Ascolta e canta', en: 'Listen and sing', scene: 's01', photos: ['s01', 's04'],
    steps: ['Listen to a line of the song. There are no words on the screen yet.', 'Tap the ending you hear: -ò, -ai, -à, -emo, -ete or -anno.', 'Then the words appear. Sing the line with the song.'] },
  { n: 2, it: 'Chi parla?', en: 'Who is it?', scene: 's02', photos: ['s02'],
    steps: ['Listen to a line of the song.', 'Tap the person the verb is about: io, tu, lui / lei, noi, voi or loro.', 'Then repeat the line out loud. You can record yourself and listen back. The recording stays on this device.'] },
  { n: 3, it: 'Quale verbo?', en: 'Which verb?', scene: 's03', photos: ['s03'],
    steps: ['Listen. Tap the line you heard.', 'Then type the verb you heard.', 'Use the accent buttons for ò and à.'] },
  { n: 4, it: 'Le desinenze', en: 'The endings', scene: 's05', photos: ['s05', 's06'],
    steps: ['Look at the person and the verb.', 'Type only the ending: ò, ai, à, emo, ete or anno.', 'First parlare, then partire, then fare.'] },
  { n: 5, it: 'Completa la canzone', en: 'Fill in the song', scene: 's07', photos: ['s07'],
    steps: ['Listen to the line and type the missing verb.', 'At the end, the words hide. Listen, then type the whole line from memory.'] },
  { n: 6, it: 'Costruisci', en: 'Build it', scene: 's08', photos: ['s08'],
    steps: ['Read the English.', 'Tap the tiles to build the sentence in Italian. Tap a tile again to take it back.', 'Two tiles are traps. Leave them in the bank.'] },
  { n: 7, it: 'Trasforma', en: 'Change it', scene: 's09', photos: ['s09', 's10'],
    steps: ['Change today into tomorrow: type the futuro.', 'Then Boh writes some sentences. Tap the word Boh mixed up and type it the right way.'] },
  { n: 8, it: 'Parla e scrivi', en: 'Speak and write', scene: 's11', photos: ['s11', 's12'],
    steps: ['Finish three sentences about your own future. Tap a chip or type your own.', 'Then say your sentences out loud. Record yourself and listen back. Nothing is uploaded.'] }
];
