// El cuaderno de C1 Advanced en PDF: 20 fichas con ejercicios propios, adaptados de los temas y los tipos de ejercicio del libro que usa Luiza
// (no copian su texto: la web es pública y el libro es de una editorial). Cada ficha dice de qué página del libro sale.
// Tras cambiar algo aquí: node cuaderno-c1.mjs   (con Chrome, hace web/c1-advanced.pdf, su versión en español y la miniatura).
// Marcas en los textos: *cursiva*, _subrayado_, {} hueco, {3} hueco con su número, | otra línea. Lo que se traduce va en pares [inglés, español];
// los ejercicios se quedan en inglés, porque son para practicarlo.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const limpio = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
  .replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’');
const hueco = '<span class="hueco" role="img" aria-label="gap" data-es-label="hueco"></span>';
const m = (s) => limpio(s).replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/_(.+?)_/g, '<u>$1</u>')
  .replace(/\{(\d+)\}/g, `<span class="hueco-n"><b>($1)</b> ${hueco}</span>`).replace(/\{\}/g, hueco).replace(/ \| /g, '<br>');
const par = (etiqueta, [en, es], clase = '') =>
  `<${etiqueta}${clase && ` class="${clase}"`} data-es="${limpio(es)}">${limpio(en)}</${etiqueta}>`;

// Piezas de una ficha
const cortas = (frases, max) => frases.length > 3 && frases.every((f) => f.replace(/\*/g, '').replace('{}', '_'.repeat(12)).length <= max) ? ' cortas' : ''; // en dos columnas
const lista = (...frases) => `<ol class="lista${cortas(frases, 44)}" lang="en">${frases.map((f) => `<li>${m(f)}</li>`).join('')}</ol>`;
const letras = (...frases) => `<ol class="letras" lang="en">${frases.map((f) => `<li>${m(f)}</li>`).join('')}</ol>`;
const caja = (palabras) => `<ul class="caja" lang="en">${palabras.split(', ').map((p) => `<li>${m(p)}</li>`).join('')}</ul>`;
const dos = (...columnas) => `<div class="dos">${columnas.join('')}</div>`;
const tarea = (titulo, pregunta, ...frases) => `<div class="tarea">${par('p', titulo, 'titulo')}${par('p', pregunta)}${letras(...frases)}<p class="hablan">${[1, 2, 3, 4, 5].map((n) => `<span>${n}</span>`).join('')}</p></div>`;
const texto = (titulo, ...parrafos) => `<div class="texto" lang="en"><p class="titulo">${m(titulo)}</p>${parrafos.map((p) => `<p>${m(p)}</p>`).join('')}</div>`;
// Opciones A-D de los textos con huecos: una fila por hueco
const abcd = (desde, ...filas) => `<ol class="abcd" start="${desde}" lang="en">${filas.map((f) =>
  `<li><span>${f.split(', ').map((o, i) => `<span><b>${'ABCD'[i]}</b> ${m(o)}</span>`).join('')}</span></li>`).join('')}</ol>`;
// Preguntas con cuatro respuestas
const preguntas = (...ps) => `<ol lang="en">${ps.map(([p, ...r]) => `<li>${m(p)}<ol class="letras${cortas(r, 38)}">${r.map((x) => `<li>${m(x)}</li>`).join('')}</ol></li>`).join('')}</ol>`;
const consejo = (en, es) => ({ consejo: [en, es] });
const ej = (en, es, ...cuerpo) => ({ enunciado: [en, es], cuerpo });
const guion = (...ps) => ({ guion: ps });

const CASA = ['Homes and cities', 'Casas y ciudades'];
const MENTE = ['Mind and memory', 'Mente y memoria'];
const TEST = ['Final test', 'Test final'];
const HABLAR = ['Speaking', 'Expresión oral'];
const USO = ['Use of English', 'Uso del inglés'];
const GRAMATICA = ['Grammar', 'Gramática'];
const ESCUCHAR = ['Listening', 'Comprensión oral'];
const LEER = ['Reading', 'Comprensión lectora'];
const VOCABULARIO = ['Vocabulary', 'Vocabulario'];
const ESCRIBIR = ['Writing', 'Expresión escrita'];
const REPASO = ['Review', 'Repaso'];

const fichas = [
  {
    tema: CASA, tipo: HABLAR, titulo: ['Say a little more', 'Cuenta un poco más'],
    partes: [
      ej('Talk about these questions with a partner.', 'Habla de estas preguntas con tu pareja.', lista(
        'Which room at home do you spend the most time in, and why?',
        'What would you miss most if you moved to another city tomorrow?',
        'Would you rather rent a flat in the centre or own a house far from it?')),
      ej('Two students answer question 2. Which answer is better? Why?', 'Dos alumnos contestan a la pregunta 2. ¿Qué respuesta es mejor? ¿Por qué?',
        texto('Nico', "'My friends.'"),
        texto('Sara', "'To be honest, the noise! I grew up above a bakery, so I'm used to waking up to voices and the smell of bread. I think silence would feel strange at first.'")),
      consejo("Two or three sentences are enough: answer, give a reason and add an example. Openers like 'To be honest', 'I suppose' or 'It depends' give you time to think.",
        "Con dos o tres frases basta: contesta, da una razón y pon un ejemplo. Empezar con «To be honest», «I suppose» o «It depends» te da tiempo para pensar."),
      ej('Make these answers longer. Add a reason and an example.', 'Alarga estas respuestas. Añade una razón y un ejemplo.', lista(
        "'In a flat.'", "'Yes, I like it.'", "'Near the sea.'", "'With my family.'")),
      ej('Role play. One of you is the examiner and asks three questions. Then swap.', 'Representadlo. Uno hace de examinador y hace tres preguntas. Luego cambiad.'),
      ej('Tell your partner one thing that worked and one thing to improve: length, vocabulary or fluency.', 'Dile a tu pareja una cosa que ha salido bien y otra que puede mejorar: duración, vocabulario o fluidez.'),
    ],
    soluciones: ["*2* Sara's. She gives a reason and an example; Nico stops after two words."],
  },
  {
    tema: CASA, tipo: USO, titulo: ['Thirty square metres', 'Treinta metros cuadrados'],
    partes: [
      ej('Before you read: what would you get rid of if you had half the space?', 'Antes de leer: ¿de qué te desharías si tuvieras la mitad de espacio?'),
      ej('Read the first sentence and look at the example (0). Why are the other three options wrong?', 'Lee la primera frase y mira el ejemplo (0). ¿Por qué no valen las otras tres opciones?'),
      ej('Read the whole text and choose the best answer (A, B, C or D) for each gap.', 'Lee el texto entero y elige la mejor opción (A, B, C o D) para cada hueco.',
        texto('Thirty square metres',
          'When Olga and Dani sold their four-bedroom house, most of their friends assumed they had run (0) *out* of money. In fact, they had simply come to the {1} that they were working to pay for rooms they never used. They {2} for a flat of thirty square metres, gave {3} most of their furniture and kept only what they needed on a daily {4}.',
          'The first month was far from easy. With nowhere to hide, every small argument seemed to {5} twice as long. Little by little, however, they got used to living on {6} of each other and even began to enjoy it.',
          "They now spend less time cleaning, {7} more attention to what they buy and can {8} to travel twice a year. 'We lost space,' says Olga, 'but we gained time.'"),
        abcd(0, 'out, off, down, away', 'result, conclusion, decision, opinion', 'chose, selected, opted, preferred', 'away, off, in, over', 'routine, basis, frequency, rate',
          'last, spend, stay, keep', 'top, edge, side, front', 'take, put, make, pay', 'allow, afford, achieve, permit')),
      consejo('Look at the words on both sides of the gap. A small preposition often decides the answer.', 'Mira las palabras que hay a los dos lados del hueco. Muchas veces decide una preposición pequeña.'),
      ej('Could you live in thirty square metres? What would you keep?', '¿Podrías vivir en treinta metros cuadrados? ¿Con qué te quedarías?'),
    ],
    soluciones: ["*2* Only 'run out of' means 'have none left'.", '*3* 1B, 2C, 3A, 4B, 5A, 6A, 7D, 8B'],
  },
  {
    tema: CASA, tipo: GRAMATICA, titulo: ['Perfect, continuous and stative verbs', 'Verbos perfectos, continuos y de estado'],
    partes: [
      ej('What is the difference in meaning between A and B?', '¿Qué diferencia de significado hay entre A y B?', preguntas(
        ['Painting', "I've painted the kitchen.", "I've been painting the kitchen."],
        ['Packing', "By Friday she'll have packed forty boxes.", "By Friday she'll have been packing for a week."],
        ['Reading', "When you rang, I'd read the contract.", "When you rang, I'd been reading the contract."])),
      ej('Choose the correct form. In two sentences both are possible.', 'Elige la forma correcta. En dos frases valen las dos.', lista(
        'They *have viewed / have been viewing* six flats so far this week.',
        'My back hurts because I *have carried / have been carrying* boxes all morning.',
        'How long *have you known / have you been knowing* your landlord?',
        'We *had lived / had been living* there for a year when the roof fell in.',
        'By the end of the month I *will have saved / will have been saving* enough for the deposit.',
        'By next spring they *will have worked / will have been working* on the house for three years.')),
      consejo("Some verbs change meaning in the continuous. 'I think it's expensive' is an opinion; 'I'm thinking of moving' is a plan I'm considering.",
        "Algunos verbos cambian de significado en continuo. «I think it's expensive» es una opinión; «I'm thinking of moving» es un plan que me estoy planteando."),
      ej('Put these stative verbs into five groups: feelings, knowledge, possession, communication and senses.', 'Reparte estos verbos de estado en cinco grupos: sentimientos, conocimiento, posesión, comunicación y sentidos.',
        caja('admit, adore, agree, belong, doubt, hate, own, possess, prefer, promise, realise, recognise, see, smell, sound')),
      ej('Complete the sentences with the present simple or continuous.', 'Completa las frases con el presente simple o continuo.', lista(
        'I {} (*have*) lunch with the estate agent at two today.', 'This flat {} (*have*) a lovely balcony.', 'What {} (*you / look*) at?',
        "It {} (*look*) as if they've moved out.", "He {} (*be*) very difficult today; he's usually so easy-going.", 'The bedroom {} (*smell*) of fresh paint.')),
      ej('You moved to your ideal home a year ago. Tell your partner what has changed and what you have been doing.', 'Hace un año te mudaste a tu casa ideal. Cuéntale a tu pareja qué ha cambiado y qué has estado haciendo.'),
    ],
    soluciones: [
      "*1* Painting: A it's finished, B the activity, perhaps unfinished. Packing: A how many boxes, B how long. Reading: A I had finished it, B I was still busy with it.",
      '*2* 1 have viewed, 2 have been carrying, 3 have you known, 4 both, 5 will have saved, 6 both',
      '*3* feelings: adore, hate, prefer; knowledge: doubt, realise, recognise; possession: belong, own, possess; communication: admit, agree, promise; senses: see, smell, sound',
      "*4* 1 am having, 2 has, 3 are you looking, 4 looks, 5 is being, 6 smells"],
  },
  {
    tema: CASA, tipo: ESCUCHAR, titulo: ['Why I moved', 'Por qué me mudé'],
    partes: [
      ej('Look at the two lists. Which reason would make you move? What matters most to you in a home?', 'Mira las dos listas. ¿Qué motivo te haría mudarte? ¿Qué es lo que más te importa de una casa?'),
      ej('Listen to five people talking about their homes. Do both tasks. Your teacher reads the script twice.', 'Escucha a cinco personas que hablan de su casa. Haz las dos tareas. El profesor lee el texto dos veces.',
        dos(
          tarea(['Task 1', 'Tarea 1'], ['Why did each speaker move? Speakers 1 to 5.', '¿Por qué se mudó cada persona? Personas 1 a 5.'],
            'to be closer to work', 'to look after a relative', 'the rent went up', 'to start a family', 'a problem with the building', 'to get away from noise', 'to live alone for the first time', 'to find a better climate'),
          tarea(['Task 2', 'Tarea 2'], ['What does each speaker like most now? Speakers 1 to 5.', '¿Qué es lo que más le gusta ahora a cada una? Personas 1 a 5.'],
            'the natural light', 'the neighbours', 'having a garden', 'the public transport', 'the silence at night', 'the low bills', 'the views', 'the shops nearby')),
        guion(
          "The owner wanted two hundred euros more a month and I just couldn't pay it. The new place is further out and, honestly, nothing special, but there's a metro station on the corner. I'm in the centre in fifteen minutes.",
          "My mother broke her hip last winter, so I moved to her village to give her a hand. I expected to be bored. Instead, people leave tomatoes at my door and ask how she is. I've never felt so looked after.",
          "Water was coming through the ceiling and nobody would fix it. In the end we'd had enough. Here the living room faces south, and in January you can still read without a lamp at five in the afternoon. That's what won us over.",
          "I'd shared flats for ten years and I wanted my own front door and my own mess. It's tiny, but I'm on the twelfth floor and I can see the mountains from my bed.",
          "There were three bars under our bedroom. Three! We tried earplugs, we tried everything. Now we live in a street where nothing happens after nine, and I sleep like a baby.")),
      consejo('The speakers hardly ever use the words in the list. Listen for the idea, not for the word.', 'Casi nunca dicen las palabras de la lista. Escucha la idea, no la palabra.'),
      ej("Write 'space', 'room' or both.", 'Escribe «space», «room» o las dos.', lista(
        'Is there {} for one more in the car?', 'Could you move up and make {} for Ana?', "We couldn't find a parking {} anywhere.",
        "There's always {} for improvement.", "She stared into {} and didn't hear a word.", 'This sofa takes up far too much {}.')),
      ej('Which of the five speakers would you like as a neighbour? Why?', '¿A cuál de las cinco personas querrías de vecina? ¿Por qué?'),
    ],
    soluciones: ['*2* Task 1: 1C, 2B, 3E, 4G, 5F. Task 2: 1D, 2B, 3A, 4G, 5E', '*3* 1 both, 2 both, 3 space, 4 room, 5 space, 6 both'],
  },
  {
    tema: CASA, tipo: LEER, titulo: ['Lost on purpose', 'Perderse a propósito'],
    partes: [
      ej('When did you last get lost? How did you find your way?', '¿Cuándo te perdiste por última vez? ¿Cómo encontraste el camino?'),
      ej('Read the article. Was the experiment a success for the writer?', 'Lee el artículo. ¿Le salió bien el experimento a quien lo escribe?',
        texto('Lost on purpose',
          'Last spring I did something that my phone would never have recommended: I left it at home and tried to cross my own city from memory. I have lived here for nineteen years. I gave myself an hour. It took me almost three.',
          'The first surprise was how little I knew. I could name the streets around my flat and the ones around my office, but between the two there was a _void_. For years I had followed a blue dot through that gap without once looking up. The dot had never been wrong, and that was precisely the trouble. It had _spared_ me every mistake, and with the mistakes had gone the memories.',
          'Without it, I had to use the tools people have always used. I looked for towers, bridges, the slope of a hill. I asked a man selling keys, who drew me a map on the back of a receipt and got two streets wrong. I followed the smell of coffee into a square that I would swear had been built overnight, although the date above the fountain said 1911.',
          "I don't want to sound _nostalgic_. Digital maps are a remarkable _achievement_, and I wouldn't give them up. A friend who uses a wheelchair tells me they have opened up parts of the city that used to be guesswork. An ambulance driver has no time for charming detours. My complaint is not about the map but about me: I had stopped being a resident and become a parcel, collected at one door and delivered to another.",
          'Perhaps every city is really two. One is made of stone and timetables, and it is the same for everybody. The other is _patched together_ from first kisses, bad haircuts and the bench where somebody rang with good news. No satellite can draw that one, and it only grows when we _wander_.',
          "I reached the other side with sore feet and a receipt in my pocket. Since then I have kept a small rule: the first time I go somewhere, I use the map; the second time, I don't. I am late more often than I was. I am also, for the first time in years, _on speaking terms_ with my own city, and I would _urge_ anyone to try it.")),
      consejo("The answer is always in the text. If an option is true in real life but the writer doesn't say it, it's wrong.", 'La respuesta está siempre en el texto. Si una opción es verdad en la vida real pero el texto no lo dice, está mal.'),
      ej('Read again and choose the best answer.', 'Vuelve a leerlo y elige la mejor respuesta.', preguntas(
        ['What surprised the writer first?', 'how much the city had changed', 'how little they knew about the area between home and work', 'how few people could help them', 'how tired they were'],
        ["Why was it 'the trouble' that the dot was never wrong?", 'The map was out of date.', 'The writer always took the same route.', 'The writer no longer trusted their phone.', 'Making no mistakes left the writer with nothing to remember.'],
        ['What do we learn about the man selling keys?', 'He refused to help.', 'He knew the city perfectly.', 'He was helpful but not accurate.', 'He charged for the map.'],
        ['Why does the writer mention a friend and an ambulance driver?', 'to show that some people really need digital maps', 'to prove that maps are often wrong', 'to criticise technology', 'to explain why they left their phone at home'],
        ["What does the writer mean by 'a parcel'?", 'They worked as a delivery driver.', 'They moved through the city without taking part in it.', 'They were too tired to walk.', 'They depended on other people.'],
        ["What does 'that one' refer to in the fifth paragraph?", 'the satellite', 'the bench', 'the city of personal memories', 'the city of stone and timetables'])),
      ej('Match the underlined words to their meanings.', 'Une las palabras subrayadas con su significado.', lista(
        'an empty space', 'walk without a plan', 'saved someone from something unpleasant', 'made from many small pieces',
        'something difficult that was done successfully', 'strongly advise', 'too fond of the past', 'friendly enough to talk')),
      ej('Choose four of those words and write a sentence with each one.', 'Elige cuatro de esas palabras y escribe una frase con cada una.'),
    ],
    soluciones: ['*3* 1B, 2D, 3C, 4A, 5B, 6C', '*4* 1 void, 2 wander, 3 spared, 4 patched together, 5 achievement, 6 urge, 7 nostalgic, 8 on speaking terms'],
  },
  {
    tema: CASA, tipo: VOCABULARIO, titulo: ['Compound words', 'Palabras compuestas'],
    partes: [
      ej('A friend is visiting your town for one afternoon. What do you show them first?', 'Un amigo visita tu ciudad una sola tarde. ¿Qué le enseñas primero?'),
      ej('Read the text. What makes a good slogan, according to the writer?', 'Lee el texto. Según quien lo escribe, ¿cómo es un buen eslogan?',
        texto('How to sell a town',
          'Every town wants to be on the map. The _well-known_ ones have it easy: a _skyline_ that fits on a mug does half the work. The others need an idea. Some turn an _old-fashioned_ market into a _must-see_; others invent a festival, hire a designer and print ten thousand _fridge magnets_.',
          "The results are mixed. A _family-friendly_ resort with no playground will be found out by its first visitors, and a '_car-free_ centre' full of delivery vans fools nobody. The best slogans are modest. They promise one thing, and it is true when you get off at the _railway station_.")),
      ej('Which of the underlined words are nouns and which are adjectives?', '¿Cuáles de las palabras subrayadas son sustantivos y cuáles adjetivos?'),
      consejo("Compound adjectives take a hyphen before a noun: 'a well-known actor'. After the verb many lose it: 'she is well known'. With words ending in -ly there is no hyphen: 'a newly built house'.",
        "Los adjetivos compuestos llevan guion delante del sustantivo: «a well-known actor». Detrás del verbo muchos lo pierden: «she is well known». Con palabras acabadas en -ly no hay guion: «a newly built house»."),
      ej('Match the adjectives to the nouns.', 'Une los adjetivos con los sustantivos.', dos(
        lista('hard-working', 'last-minute', 'second-hand', 'open-air', 'short-sighted', 'home-made'),
        letras('concert', 'jam', 'student', 'clothes', 'booking', 'policy'))),
      ej('Complete the sentences with the words in the box.', 'Completa las frases con las palabras del recuadro.',
        caja('densely, heart, never, record, sugar, time, user, world'), lista(
          'The new app is so {}-friendly that my grandfather uses it.', 'It was a {}-breaking summer: forty-five degrees in the shade.', 'Cooking for twelve people is very {}-consuming.',
          'They live in a {} populated area near the port.', 'He only drinks {}-free lemonade.', 'The roadworks outside my window seem {}-ending.',
          'Everybody cried at her {}-breaking story.', "It's a {}-famous museum, but I've never been inside.")),
      ej('Describe your street in three sentences. Use a compound adjective in each one.', 'Describe tu calle en tres frases. Usa un adjetivo compuesto en cada una.'),
    ],
    soluciones: ['*2* It is modest: it promises one thing, and it is true.', '*3* nouns: skyline, must-see, fridge magnets, railway station; adjectives: well-known, old-fashioned, family-friendly, car-free',
      '*4* 1C, 2E, 3D, 4A, 5F, 6B', '*5* 1 user, 2 record, 3 time, 4 densely, 5 sugar, 6 never, 7 heart, 8 world'],
  },
  {
    tema: CASA, tipo: GRAMATICA, titulo: ['Joining ideas', 'Unir ideas'],
    partes: [
      ej('Would you like to see your childhood home again? Why?', '¿Te gustaría volver a ver la casa de tu infancia? ¿Por qué?'),
      ej('Read the blog post. What had changed and what had not?', 'Lee la entrada del blog. ¿Qué había cambiado y qué no?',
        texto('Back to number nine',
          "I had dreamt about my grandparents' house for years. It had a green door, a fig tree and a cellar where we were not allowed to play. Last August it appeared on a holiday website, so I booked two nights, (1) _even though_ it cost a fortune.",
          "The fig tree had gone. The cellar was a spa now, (2) _whereas_ the kitchen, the heart of the house, had turned into a reception desk. I didn't recognise the smell, (3) _nor_ did I recognise the light.",
          "'You can change anything, (4) _provided that_ you keep the door,' my grandfather used to say. At least they had kept the door. But I won't be going back (5) _unless_ they plant another fig tree.")),
      ej('What does each underlined word do?', '¿Para qué sirve cada palabra subrayada?', lista('It shows a contrast.', 'It gives a condition.', 'It adds another negative idea.')),
      consejo("After 'nor', the verb goes before the subject, as in a question: 'I don't drive, nor do I want to.' 'As' can work like that too: 'She speaks Polish, as does her brother.'",
        "Después de «nor», el verbo va delante del sujeto, como en una pregunta: «I don't drive, nor do I want to». Con «as» también puede pasar: «She speaks Polish, as does her brother»."),
      ej('Choose the correct option.', 'Elige la opción correcta.', lista(
        "You can keep a dog here *as long as / nor* it doesn't bark at night.", 'The centre is lively, *whereas / unless* the suburbs are empty by eight.', "The lift doesn't work, *nor / whether* does the heating.",
        "I don't know *whether / provided* we should buy or rent.", 'The council has promised a park but, *as yet / as long as*, nothing has been built.', "*Provided / Whereas* the bank agrees, we'll sign on Monday.")),
      ej("Match the phrases with 'as' to their meanings.", 'Une las expresiones con «as» con su significado.',
        caja('about, because, in its present state, starting on, until now, while'), lista(
          '_As_ we got closer, the music grew louder.', '_As_ the shop was shut, we had crisps for dinner.', "_As for_ the garage, we still haven't decided.",
          '_As from_ 1 March, parking here will be free.', 'Nobody has replied _as yet_.', 'We bought the flat _as it was_, with no repairs.')),
    ],
    soluciones: ['*2* The tree, the cellar, the kitchen, the smell and the light had changed; the door had not.', '*3* 1 even though, whereas; 2 provided that, unless; 3 nor',
      '*4* 1 as long as, 2 whereas, 3 nor, 4 whether, 5 as yet, 6 Provided', '*5* 1 while, 2 because, 3 about, 4 starting on, 5 until now, 6 in its present state'],
  },
  {
    tema: CASA, tipo: ESCRIBIR, titulo: ['Planning an essay', 'Planificar una redacción'],
    partes: [
      ej('What can you hear from your bedroom at night? Does it bother you?', '¿Qué se oye desde tu habitación por la noche? ¿Te molesta?'),
      ej('Two students are planning an essay on how to bring life back to small villages. Which plan is better? Why?', 'Dos alumnos preparan una redacción sobre cómo devolver la vida a los pueblos pequeños. ¿Qué plan es mejor? ¿Por qué?', dos(
        texto('Plan A', '*Introduction:* why villages are losing people.', '*Idea 1:* fast internet. For: people can work from home. Against: a cable does not create jobs.', '*Idea 2:* a free school bus. For: families can stay. Against: it is expensive for so few children.', '*Conclusion:* which idea would help more, and why.'),
        texto('Plan B', '*Introduction:* villages are nice.', '*Paragraph 1:* I love my village.', '*Paragraph 2:* the government should do something.', '*Conclusion:* I hope people come back.'))),
      ej('Read the exam task.', 'Lee el enunciado del examen.',
        texto('Quiet nights',
          'Your class has listened to a debate about how towns can reduce noise at night. You have made these notes.',
          '*Ways to reduce noise:* fines, education, street design.',
          "*Opinions from the debate:* 'If a fine hurts, people turn the music down.' 'Children who learn about noise go home and teach their parents.' 'Plant trees and move the café tables: the street will do the rest.'",
          'Write an essay for your teacher about *two* of the ways in your notes. Say which one would work better and give your reasons. You can use the opinions, but in your own words. Write *220 to 260 words*.')),
      ej('Make your plan. Write one argument for and one against each of your two ideas.', 'Haz tu plan. Escribe un argumento a favor y otro en contra de cada una de tus dos ideas.'),
      consejo("Don't copy the opinions: change the words and the structure. 'If a fine hurts' could be 'Penalties only work when they are high enough'.",
        "No copies las opiniones: cambia las palabras y la estructura. «If a fine hurts» puede ser «Penalties only work when they are high enough»."),
      ej('Write your essay. Then swap with a partner and check it.', 'Escribe la redacción. Luego intercámbiala con tu pareja y revisadla.', lista(
        'Does it discuss two ideas?', 'Does it say which one is better, with reasons?', 'Does it use its own words?', 'Is it between 220 and 260 words?')),
    ],
    soluciones: ['*2* Plan A. Each idea has an argument for and one against, and the conclusion makes a choice. Plan B only gives feelings.'],
  },
  {
    tema: CASA, tipo: REPASO, titulo: ['What you have learnt so far', 'Lo que has aprendido hasta ahora'],
    partes: [
      ej('Complete the sentences with the present simple or continuous.', 'Completa las frases con el presente simple o continuo.', lista(
        'Why {} (*you / smell*) the milk? Is it off?', 'This blanket {} (*feel*) really soft.', 'We {} (*see*) the architect on Tuesday.',
        'I {} (*not / see*) why it costs so much.', 'They {} (*think*) about selling the van.', 'The tank {} (*hold*) fifty litres.')),
      ej('Complete the second sentence so that it means the same. Use the word in brackets.', 'Completa la segunda frase para que signifique lo mismo. Usa la palabra entre paréntesis.', lista(
        "There isn't enough space here for a piano. (*room*) | There {} a piano here.", "We'll go by bike unless it snows. (*provided*) | We'll go by bike {} snow.",
        'She began to learn Greek in May and she still goes to class. (*been*) | She {} Greek since May.', "In July it'll be ten years since they opened their café. (*had*) | By July they {} their café for ten years.",
        'You can borrow it if you give it back. (*long*) | You can borrow it {} it back.', "I don't eat meat and my sister doesn't either. (*nor*) | I don't eat meat, {} my sister.")),
      ej('Read the text and choose the best answer (A, B, C or D) for each gap.', 'Lee el texto y elige la mejor opción (A, B, C o D) para cada hueco.',
        texto('The map that told a small lie',
          'In 1931 Harry Beck, a draughtsman who had worked for the London Underground, {1} up with a strange idea. Passengers, he thought, did not {2} about distances; they only wanted to know where to change trains. So in his spare time he drew a map that looked more {3} an electrical circuit than a city, with straight lines and evenly spaced stations.',
          'The company {4} it down at first because it seemed too revolutionary. The following year it agreed to {5} a few hundred copies as a trial, and in 1933 the map reached the public, who loved it. Since then the idea has {6} to cities all over the world, and most of us {7} it for granted. It proves that leaving things out is sometimes the best {8} to explain them.'),
        abcd(1, 'came, got, went, made', 'mind, care, matter, interest', 'as, alike, similar, like', 'let, put, turned, brought', 'write, paint, print, draw', 'grown, covered, spent, spread', 'have, take, get, make', 'form, way, manner, path')),
    ],
    soluciones: ["*1* 1 are you smelling, 2 feels, 3 are seeing, 4 don't see, 5 are thinking, 6 holds",
      "*2* 1 isn't (enough) room for, 2 provided (that) it doesn't, 3 has been learning, 4 will have had, 5 as long as you give, 6 nor does", '*3* 1A, 2B, 3D, 4C, 5C, 6D, 7B, 8B'],
  },
  {
    tema: MENTE, tipo: USO, titulo: ['Born to listen', 'Nacidos para escuchar'],
    partes: [
      ej('Discuss these questions.', 'Hablad de estas preguntas.', lista('Are some people born with a gift for languages?', 'Can an adult learn a perfect accent?')),
      ej("Read the text quickly. Why are babies 'citizens of the world'?", 'Lee el texto deprisa. ¿Por qué los bebés son «ciudadanos del mundo»?'),
      ej('Read it again and write one word in each gap.', 'Vuelve a leerlo y escribe una palabra en cada hueco.',
        texto('Born to listen',
          "Newborn babies cannot speak, (0) *but* they are already good listeners. In the last weeks before birth they can hear their mother's voice, and a few days after it they prefer her language {1} others with a different rhythm.",
          'At six months, babies are citizens of the world: they can hear the difference between sounds {2} do not exist in the language spoken at home. A Japanese baby, for example, can tell an English *r* {3} an *l*. Adults who grew up speaking only Japanese often find this extremely hard.',
          'The gift does not last. By {4} time they are one year old, babies have begun to specialise. They get better and better {5} recognising the sounds they hear every day and pay {6} attention to the rest. Is this a loss? Not really. {7} of wasting its energy, the brain is saving it for {8} matters most.')),
      consejo('Read the whole text before you write anything. The missing words are usually small ones: prepositions, articles, pronouns and linkers.', 'Lee el texto entero antes de escribir nada. Las palabras que faltan suelen ser pequeñas: preposiciones, artículos, pronombres y conectores.'),
      ej('Which sounds of English are hardest for you? What do you do to practise them?', '¿Qué sonidos del inglés te cuestan más? ¿Qué haces para practicarlos?'),
    ],
    soluciones: ['*2* Because they can hear the differences between the sounds of any language.', '*3* 1 to, 2 that / which, 3 from, 4 the, 5 at, 6 less / little, 7 Instead, 8 what'],
  },
  {
    tema: MENTE, tipo: VOCABULARIO, titulo: ["Expressions with 'brain' and 'mind'", 'Expresiones con «brain» y «mind»'],
    partes: [
      ej('What do you do when you are stuck and need an idea?', '¿Qué haces cuando te atascas y necesitas una idea?'),
      ej('Match the words in the box to their meanings.', 'Une las palabras del recuadro con su significado.',
        caja('brainchild, brain drain, brainstorm, brainteaser, brainwash, brainwave, mind-blowing, mind reader'), lista(
          'a sudden good idea', 'a puzzle that makes you think', 'an idea or invention that belongs to one person', 'make someone believe something by repeating it',
          'the loss of qualified people to other countries', 'think of as many ideas as possible in a group', 'someone who seems to know what you are thinking', 'amazing')),
      ej('Complete the sentences with words from exercise 2. Change the form if you need to.', 'Completa las frases con palabras del ejercicio 2. Cambia la forma si hace falta.', lista(
        'How did you know I wanted soup? You must be a {}!', 'The night bus was the {} of a nineteen-year-old student.', 'We spent an hour {} names for the band.', 'Better salaries would help to stop the {}.',
        'I was in the shower when I had a {}.', 'The special effects were {}.', "There's a new {} in the paper every Sunday.", 'She thinks that adverts {} children.')),
      consejo("Learn words in company. Write down 'make up your mind', not just 'mind'.", 'Aprende las palabras acompañadas. Apunta «make up your mind», no solo «mind».'),
      ej('What do these people mean? Say it in other words.', '¿Qué quieren decir estas personas? Dilo con otras palabras.', lista(
        "'I've changed my mind.'", "'Sorry, it slipped my mind.'", "'Try to keep an open mind.'", "'I'm in two minds about it.'", "'Make up your mind!'", "'Do you mind if I sit here?'")),
      ej('Tell your partner about something you were in two minds about. What did you decide?', 'Cuéntale a tu pareja algo que te hizo dudar. ¿Qué decidiste?'),
    ],
    soluciones: ['*2* 1 brainwave, 2 brainteaser, 3 brainchild, 4 brainwash, 5 brain drain, 6 brainstorm, 7 mind reader, 8 mind-blowing',
      '*3* 1 mind reader, 2 brainchild, 3 brainstorming, 4 brain drain, 5 brainwave, 6 mind-blowing, 7 brainteaser, 8 brainwash',
      "*4* 1 I've decided something different. 2 I forgot. 3 Don't judge too soon. 4 I can't decide. 5 Decide now! 6 May I sit here?"],
  },
  {
    tema: MENTE, tipo: GRAMATICA, titulo: ['The future in the past', 'El futuro en el pasado'],
    partes: [
      ej('Read the article. What did the researchers expect, and what really happened?', 'Lee el artículo. ¿Qué esperaban los investigadores y qué pasó de verdad?',
        texto('The five-year promise',
          'In January 1954 a computer in New York translated more than sixty Russian sentences into English. Those who saw it were amazed. The researchers said that machine translation (1) _would be_ a solved problem within five years, and it seemed that translators (2) _were going to lose_ their jobs. Everyone thought that the next step (3) _would be_ easy.',
          'It was not. The machine knew 250 words and six grammar rules, and real language (4) _was about to show_ how little that was. Twelve years later an official report found the results disappointing, and most of the money disappeared. Nobody in that room imagined that useful translation (5) _was to take_ half a century.',
          'Today we carry it in our pockets. There is still work for translators, though: somebody has to notice when the machine is wrong.')),
      ej('Look at the underlined verbs. Which ones say what people predicted then (P)? Which ones say what we know now, looking back (N)?', 'Mira los verbos subrayados. ¿Cuáles dicen lo que la gente predecía entonces (P)? ¿Cuáles, lo que sabemos ahora al mirar atrás (N)?'),
      consejo("Use 'was going to' for plans that didn't happen: 'I was going to call you, but I fell asleep.' Use 'would' for predictions and promises: 'I knew you would like it.'",
        "Usa «was going to» para planes que no se cumplieron: «I was going to call you, but I fell asleep». Usa «would» para predicciones y promesas: «I knew you would like it»."),
      ej('Choose the correct option.', 'Elige la opción correcta.', lista(
        'I *was going to / would* write to you, but I lost your address.', 'She promised that she *would / was about to* help us.', 'We *were about to / would* leave when it started to pour.',
        'He had no idea that he *would meet / was meeting* his future wife that evening.', 'They *were planning / would plan* to get married in May, but the restaurant closed down.', 'I always knew you *would pass / would have passed*.')),
      ej("Your partner asks 'Did you...?' You always have an excuse: 'I was going to..., but...'", 'Tu pareja te pregunta «Did you...?». Tú siempre tienes una excusa: «I was going to..., but...».',
        caja('do the washing-up, book the tickets, ring your grandmother, water the plants')),
    ],
    soluciones: ['*1* They expected to solve it within five years; it took about half a century.', '*2* 1P, 2P, 3P, 4N, 5N', '*3* 1 was going to, 2 would, 3 were about to, 4 would meet, 5 were planning, 6 would pass'],
  },
  {
    tema: MENTE, tipo: HABLAR, titulo: ['Comparing two scenes', 'Comparar dos escenas'],
    partes: [
      ej('Are you good at waiting? What do you do to pass the time?', '¿Se te da bien esperar? ¿Qué haces para pasar el rato?'),
      ej('Read the three scenes and imagine them as photos.', 'Lee las tres escenas e imagínalas como si fueran fotos.',
        `<div class="tres">${texto('Scene A', 'A family with two small children at an airport, at three in the morning. The screen says *delayed*.')}${texto('Scene B', "A young man in a dentist's waiting room, with a magazine upside down in his hands.")}${texto('Scene C', 'A violinist behind a theatre curtain, a minute before the concert.')}</div>`),
      ej("Read a student's answer. Find three expressions that mean 'waiting'.", 'Lee la respuesta de una alumna. Busca tres expresiones que significan «esperar».',
        texto('Compare two scenes. How might the people be feeling?',
          "'Both scenes show people with time on their hands, but the mood is very different. The family are killing time at an airport. They look worn out, and I imagine they've been hanging around for hours without any news. The violinist, on the other hand, is standing by to go on stage. She must be nervous, but she might be excited too.'")),
      consejo("Don't describe everything you see. Compare from the first sentence, and guess: 'they must be', 'she might be', 'it looks as if'.", 'No describas todo lo que ves. Compara desde la primera frase e imagina: «they must be», «she might be», «it looks as if».'),
      ej('Complete the sentences with the words in the box.', 'Completa las frases con las palabras del recuadro.', caja('as if, likely, must, seem, whereas'), lista(
        "They've been there for ten hours, so they {} be exhausted.", 'He looks {} he has just seen a ghost.', "She's very {} to be nervous before a concert.",
        'The children {} to be enjoying it more than their parents.', 'The first scene is calm, {} the second is tense.')),
      ej('Your turn. Compare two scenes for one minute. Then your partner answers in thirty seconds: whose wait is the hardest?', 'Te toca. Compara dos escenas durante un minuto. Luego tu pareja contesta en treinta segundos: ¿quién lo tiene más difícil para esperar?'),
    ],
    soluciones: ['*3* killing time, hanging around, standing by', '*4* 1 must, 2 as if, 3 likely, 4 seem, 5 whereas'],
  },
  {
    tema: MENTE, tipo: LEER, titulo: ['The first page', 'La primera página'],
    partes: [
      ej('What do you remember about learning to read?', '¿Qué recuerdas de cuando aprendiste a leer?'),
      ej('Read the story quickly, without the missing paragraphs. What was Rosa hiding?', 'Lee el relato deprisa, sin los párrafos que faltan. ¿Qué escondía Rosa?',
        texto('The first page',
          "For half a century, Rosa told people that she had left her glasses at home. It worked in banks, at the doctor's and at her daughter's school. Nobody asked twice.", '{1}',
          'Far from being helpless, Rosa had built a life around the problem. She ran a flower stall, did the accounts in her head and knew every bus by its colour.', '{2}',
          'She sat on a bench there for an hour, _mortified_. Then she did something she had avoided all her life: she asked a stranger to read her a sign, and said why.', '{3}',
          "Rosa did sit at the back, for exactly two evenings. On the third she moved to the front row because, she says, she couldn't see the board. This time it was true.", '{4}',
          'What _kept her going_ was a small notebook. Every day she copied one word from the street and took it to class: *push*, *bakery*, *closed*.', '{5}',
          'Her daughter rang the moment it arrived. Neither of them managed to say very much.', '{6}',
          'When somebody there says that they have left their glasses at home, she just smiles and pulls up a chair.')),
      ej('Choose the paragraph (A to G) that fits each gap. There is one you do not need.', 'Elige el párrafo (de la A a la G) que va en cada hueco. Sobra uno.', letras(
        "The stranger turned out to be a teacher, on her way to an evening class for adults. 'Come and sit at the back,' she said. 'You don't have to say a word.'",
        'By Christmas it was full. The words had become sentences, and the sentences had become a letter, the first she had ever written. She posted it to her daughter, who lived ten minutes away.',
        'The truth was simpler and heavier: she could not read. She had left school at seven to look after two younger brothers, and nobody had ever sent her back.',
        'Her brothers, on the other hand, had both become teachers. They offered to pay for a private school, but the fees were far too high.',
        'These days Rosa helps out at the same evening class. She always _keeps an eye on_ the back row, where the new students sit.',
        'That system collapsed one Monday in March. The bus company painted all its buses white, and Rosa _ended up_ at the last stop of a line she had never heard of.',
        'Progress was slow all the same. Letters that looked alike _drove her up the wall_, and her hand ached after ten minutes of writing. More than once she was _on the verge of_ giving up.')),
      consejo("Look for words that point back: 'this', 'there', 'she', 'the stranger'. They tell you what came just before.", 'Busca palabras que señalan hacia atrás: «this», «there», «she», «the stranger». Te dicen qué había justo antes.'),
      ej('Complete the sentences with words from the underlined expressions. Change the form if you need to.', 'Completa las frases con palabras de las expresiones subrayadas. Cambia la forma si hace falta.', lista(
        'That noise is {} me up the wall.', 'Could you {} an eye on my bag for a minute?', 'We took the wrong exit and {} up in Portugal.',
        'He was on the {} of tears.', "I was {} when I called my teacher 'Mum'.", 'Coffee and good friends {} me going that winter.')),
      ej('Tell your partner about something that was hard for you to learn. What helped?', 'Cuéntale a tu pareja algo que te costó aprender. ¿Qué te ayudó?'),
    ],
    soluciones: ['*2* That she could not read.', '*3* 1C, 2F, 3A, 4G, 5B, 6E (D is not needed)', '*4* 1 driving, 2 keep, 3 ended, 4 verge, 5 mortified, 6 kept'],
  },
  {
    tema: MENTE, tipo: ESCUCHAR, titulo: ['It was on the tip of my tongue', 'Lo tenía en la punta de la lengua'],
    partes: [
      ej('Which of these people is most like you?', '¿Cuál de estas personas se parece más a ti?', lista(
        "'I write lists and then I lose the list.'", "'I remember songs from twenty years ago, but not what I had for lunch.'", "'I'm fine with faces and hopeless with dates.'")),
      ej('Listen to five people talking about something they forgot. Do both tasks. Your teacher reads the script twice.', 'Escucha a cinco personas que hablan de algo que se les olvidó. Haz las dos tareas. El profesor lee el texto dos veces.',
        dos(
          tarea(['Task 1', 'Tarea 1'], ['What did each speaker forget? Speakers 1 to 5.', '¿Qué se le olvidó a cada persona? Personas 1 a 5.'],
            'a birthday', 'a password', 'where the car was', 'a pan on the cooker', "someone's name", 'an appointment', 'the words of a play', 'a document'),
          tarea(['Task 2', 'Tarea 2'], ['What does each speaker do now? Speakers 1 to 5.', '¿Qué hace ahora cada una? Personas 1 a 5.'],
            'write on their hand', 'set an alarm', 'repeat things aloud', 'take a photo', 'ask someone else', 'keep things in one place', 'invent something funny', 'arrive early')),
        guion(
          'I walked round that car park for an hour and a half. Every floor looked the same. Now, as soon as I park, I take a picture of the number on the wall. My phone is full of them.',
          'There I was, in front of two hundred people, and my mind went blank. Not one line came out. Since then I say everything out loud in the kitchen, ten times a day. My dog could do the whole second act.',
          "She'd been my boss for two years! I was introducing her to my husband and... nothing. These days I make up something silly for each person. Olive with the green eyes, that sort of thing. It works.",
          "The neighbours smelt the smoke before I did. The soup was black. I can't be trusted, so now a little bell rings every ten minutes while I'm cooking.",
          'I got to the airport with my suitcase, my sun cream and my swimming costume. My passport was at home, in a drawer. Now all my papers live in a red box by the door, and nobody is allowed to touch it.')),
      consejo('Do Task 1 the first time you listen and Task 2 the second time. Leave a minute at the end to check.', 'Haz la tarea 1 la primera vez que escuches y la tarea 2 la segunda. Deja un minuto al final para revisar.'),
      ej('Which of their tricks would work for you? Which would you never use?', '¿Cuál de sus trucos te serviría? ¿Cuál no usarías nunca?'),
      ej('Tell your partner about something you forgot and what happened next.', 'Cuéntale a tu pareja algo que se te olvidó y qué pasó después.'),
    ],
    soluciones: ['*2* Task 1: 1C, 2G, 3E, 4D, 5H. Task 2: 1D, 2C, 3G, 4B, 5F'],
  },
  {
    tema: MENTE, tipo: GRAMATICA, titulo: ['The future in the past: going further', 'El futuro en el pasado: un paso más'],
    partes: [
      ej('Read what each expression means.', 'Lee qué significa cada expresión.',
        `<dl class="usos">${[
          ['was about to', 'a moment before it happened', 'un momento antes de que pasara'],
          ['was due to', 'on a timetable', 'según un horario'],
          ['was supposed to', 'people expected it', 'era lo que se esperaba'],
          ['was to', 'formal; what came later', 'formal; lo que vino después'],
          ['was to have + participle', 'it was planned, but it did not happen', 'estaba previsto, pero no pasó'],
        ].map(([a, en, es]) => `<div><dt lang="en">${a}</dt>${par('dd', [en, es])}</div>`).join('')}</dl>`),
      ej('Say it in another way. Use the word in brackets.', 'Dilo de otra manera. Usa la palabra entre paréntesis.', lista(
        "The train's arrival time was 9.15. (*due*)", 'I was on the point of locking the door. (*about*)', 'They expected me to bring the cake. (*supposed*)', 'Years later she became president. (*to*)')),
      ej("Did it happen? Write 'yes', 'no' or 'we don't know'.", '¿Llegó a pasar? Escribe «yes», «no» o «we don\'t know».', lista(
        'He was to have sung on the opening night.', 'She was to become the first woman to win the prize.', 'The shop was due to open at ten.', 'The bridge was to have been finished by 2020.')),
      ej("Complete the sentences with 'was/were to' and the verb in brackets. Two of these things never happened.", 'Completa las frases con «was/were to» y el verbo entre paréntesis. Dos de estas cosas no llegaron a pasar.', lista(
        'They {} (*move*) in last week, but the paint was still wet.', 'That short letter {} (*change*) her life for ever.', 'The match {} (*start*) at six, but the referee was stuck in traffic.', 'Nobody guessed that the quiet boy {} (*become*) a famous comedian.')),
      ej('Complete the second sentence so that it means the same. Use the word in capitals and between three and six words.', 'Completa la segunda frase para que signifique lo mismo. Usa la palabra en mayúsculas y entre tres y seis palabras.', lista(
        'I planned to text you, but my battery died. *GOING* | I {} you, but my battery died.', 'The results should have come out yesterday. *SUPPOSED* | The results {} out yesterday.',
        'The plane was scheduled to land at noon. *DUE* | The plane {} at noon.', 'She almost said yes, but then the phone rang. *ABOUT* | She {} yes when the phone rang.',
        "He thought: 'I'll never finish this.' *WOULD* | He thought that he {} it.", 'We had arranged to meet on Sunday, but Leo was ill. *HAVE* | We {} on Sunday, but Leo was ill.')),
      consejo("'Was to' is formal: you will find it in biographies and in the news. When you are talking, say 'was going to'.", "«Was to» es formal: lo verás en biografías y noticias. Al hablar, di «was going to»."),
    ],
    soluciones: ['*2* 1 The train was due to arrive at 9.15. 2 I was about to lock the door. 3 I was supposed to bring the cake. 4 Years later she was to become president.',
      "*3* 1 no, 2 yes, 3 we don't know, 4 no", '*4* 1 were to have moved, 2 was to change, 3 was to have started, 4 was to become',
      '*5* 1 was going to text, 2 were supposed to come, 3 was due to land, 4 was about to say, 5 would never finish, 6 were to have met'],
  },
  {
    tema: MENTE, tipo: ESCRIBIR, titulo: ['An email to a friend', 'Un correo a un amigo'],
    partes: [
      ej("Read the blog post. Which of the writer's ideas would you try?", 'Lee la entrada del blog. ¿Cuál de sus ideas probarías?',
        texto('Learning Portuguese in my kitchen',
          "I started with the radio. I didn't get a word, but I left it on while I cooked, and after a few weeks the noise turned into words. Then I stuck labels on everything: the fridge, the salt, even the cat, who was not impressed. My best decision was changing the language of my phone. My worst was translating jokes.",
          'I also made friends with the woman at the fruit shop. She corrects me every morning and never charges me for it. I still mix up my verbs. But last week I dreamt in Portuguese, and in the dream everybody understood me.')),
      ej('Is the style formal or informal? Find three clues.', '¿El estilo es formal o informal? Busca tres pistas.'),
      ej('Formal (F) or informal (I)?', '¿Formal (F) o informal (I)?', lista(
        'It is advisable to practise on a daily basis.', "Why don't you stick notes on the fridge?", 'I would recommend keeping a vocabulary notebook.', "Just go for it, and don't worry about mistakes!",
        'Should you require further advice, please do not hesitate to contact me.', 'You could always find someone to chat with.')),
      ej('Rewrite the formal sentences as if you were talking to a friend.', 'Reescribe las frases formales como si hablaras con un amigo.'),
      ej('Read the exam task and put the plan in order.', 'Lee el enunciado del examen y ordena el plan.',
        texto('An email from Tom',
          "'Guess what? I've got a job in your town and I start in September! The only problem is the language. You've learnt English really well. How did you do it? Any tips for someone with very little time?'",
          'Write your reply to Tom and give him some advice. Write *220 to 260 words* in a suitable style.'),
        letras('Say goodbye and ask him to write soon.', 'Give two or three tips, with examples.', 'Say how happy you are about his news.', 'Tell him how you learnt English.', 'Offer to help when he arrives.')),
      consejo("Keep the same tone from hello to goodbye. 'Hi Tom!' does not go with 'Yours faithfully'.", 'Mantén el mismo tono del saludo a la despedida. «Hi Tom!» no pega con «Yours faithfully».'),
      ej('Write your email. Then read a partner’s: does it sound like a friend?', 'Escribe el correo. Luego lee el de tu pareja: ¿suena a un amigo?'),
    ],
    soluciones: ["*2* Informal: contractions (didn't), everyday phrases (I didn't get a word, mix up), jokes (the cat).", '*3* 1F, 2I, 3F, 4I, 5F, 6I',
      "*4* For example: 1 Try to practise every day. 3 Keep a notebook for new words. 5 If you need anything else, just ask!", '*5* C, D, B, E, A'],
  },
  {
    tema: MENTE, tipo: REPASO, titulo: ['Do you remember?', '¿Te acuerdas?'],
    partes: [
      ej('Read the conversation and choose the correct options.', 'Lee la conversación y elige las opciones correctas.',
        texto('Two tickets', '*Ana:* Did you get the tickets?', '*Ben:* I (1) *was going to / would* buy them last night, but the website crashed.', '*Ana:* Oh no. They said there (2) *would be / were being* only a hundred!',
          '*Ben:* I know. I (3) *was about to / was due* pay when the screen went white.', "*Ana:* And Eva? (4) *Wasn't she supposed to / Wouldn't she* help you?", '*Ben:* She was, but it slipped her (5) *brain / mind*.',
          "*Ana:* Never mind. The box office (6) *was due to / was about* open at nine today. Let's go!", '*Ben:* See? I knew you (7) *would think / were thinking* of something.')),
      ej('Cross out the word that is wrong.', 'Tacha la palabra que está mal.', lista(
        'My aunt loves sudoku and other *brainteasers / brainwaves*.', 'The project is the *brainchild / brain drain* of two nurses.', "Young doctors are leaving the country: it's a real *brain drain / brainstorm*.",
        "I'm in two *minds / brains* about the job.", 'The view from the top is *mind-blowing / brainwashing*.', "Let's *brainstorm / brainwash* a few titles.")),
      ej('Use the word in capitals to make a new word for each gap.', 'Con la palabra en mayúsculas, forma una nueva para cada hueco.',
        texto('The memory club',
          'Every Thursday a group of {1} (RETIRE) people meet in the library to train their memories. The {2} (FOUND) of the club, who used to be a postman, still knows four hundred addresses by heart. His method is {3} (SURPRISE) simple: he turns each name into a picture.',
          'At first there was some {4} (AGREE) about the rules, but the {5} (FRIEND) between the members has grown, and so has their {6} (CONFIDENT). They insist that forgetting is {7} (HARM) and that laughing about it helps. Their only {8} (WEAK) is remembering where they have left their glasses.')),
    ],
    soluciones: ["*1* 1 was going to, 2 would be, 3 was about to, 4 Wasn't she supposed to, 5 mind, 6 was due to, 7 would think",
      '*2* Cross out: 1 brainwaves, 2 brain drain, 3 brainstorm, 4 brains, 5 brainwashing, 6 brainwash', '*3* 1 retired, 2 founder, 3 surprisingly, 4 disagreement, 5 friendship, 6 confidence, 7 harmless, 8 weakness'],
  },
  {
    tema: TEST, tipo: ['Parts 1 and 2', 'Partes 1 y 2'], titulo: ['Fill the gaps', 'Rellena los huecos'],
    partes: [
      ej('Read the text and choose the best answer (A, B, C or D) for each gap. There is an example (0).', 'Lee el texto y elige la mejor opción (A, B, C o D) para cada hueco. Hay un ejemplo (0).',
        texto('Emmy Noether',
          'Emmy Noether was (0) *born* in Germany in 1882. When she began her studies, women were not {1} to enrol at her local university, so she had to ask each teacher for permission to attend his classes. She obtained her doctorate in 1907 and then worked there for seven years without earning a {2} penny. When she was invited to Göttingen, some professors objected, and for a time her lectures had to be announced {3} a colleague’s name.',
          'None of this {4} her off. In 1918 she published a theorem that {5} light on the link between symmetry and the laws of physics, and it still {6} a key role in science today. In 1933, when the Nazis {7} to power, she lost her post and moved to the United States. After her death, Einstein {8} tribute to her genius.'),
        abcd(0, 'born, native, birth, raised', 'let, allowed, accepted, admitted', 'lonely, lone, single, unique', 'with, below, by, under', 'put, set, took, gave', 'gave, shed, made, let', 'plays, makes, does, takes', 'went, reached, came, arrived', 'gave, made, said, paid')),
      ej('Read the text and write one word in each gap. There is an example (0).', 'Lee el texto y escribe una palabra en cada hueco. Hay un ejemplo (0).',
        texto('Two letters that went round the world',
          "It may be the best-known word (0) *in* the world, and it started as a joke. In 1839, newspaper writers in Boston thought it was funny {1} misspell common phrases and then shorten them. 'All correct' became 'oll korrect', and 'oll korrect' became OK. Most of these jokes were forgotten {2} a few months.",
          "OK was luckier. The following year Martin Van Buren, {3} nickname was Old Kinderhook, was running {4} president, and his supporters formed the OK Club. He lost, but the word won. The telegraph did the {5}: OK was short, clear and hard to confuse with anything {6}. Since then it {7} travelled to almost every language, and people use it {8} though it had always been theirs.")),
    ],
    soluciones: ['*1* 1B, 2C, 3D, 4A, 5B, 6A, 7C, 8D', '*2* 1 to, 2 within / in / after, 3 whose, 4 for, 5 rest, 6 else, 7 has, 8 as'],
  },
  {
    tema: TEST, tipo: ['Parts 3 and 4', 'Partes 3 y 4'], titulo: ['Change the words', 'Cambia las palabras'],
    partes: [
      ej('Use the word in capitals to make a new word for each gap. There is an example (0).', 'Con la palabra en mayúsculas, forma una nueva para cada hueco. Hay un ejemplo (0).',
        texto('Learning on a screen',
          'Not long ago, learning a language on a screen was an (0) *unusual* (USUAL) choice. Today it is the {1} (PREFER) option for many adults. Online classes offer great {2} (FLEXIBLE): you can study at midnight in your pyjamas.',
          'But freedom has its price. Without a timetable, many students lose their {3} (MOTIVATE) and never finish the course. Others complain of {4} (LONELY), because they never have a coffee with their classmates.',
          "For this reason, the most {5} (SUCCESS) schools mix both worlds. Meeting face to face, even if it is only {6} (OCCASION), helps people to carry on, and a good teacher's {7} (ENCOURAGE) does more than any app. After all, a language is not a list of words: it is a {8} (RELATION) with other people.")),
      ej('Complete the second sentence so that it means the same. Use the word in capitals and between three and six words.', 'Completa la segunda frase para que signifique lo mismo. Usa la palabra en mayúsculas y entre tres y seis palabras.', lista(
        "I haven't been to the theatre for ages. *LAST* | It's ages {} to the theatre.", "'Don't touch the oven,' she told me. *WARNED* | She {} the oven.",
        "It's possible that nobody told them. *MAY* | They {} told.", "It's a pity I ignored your advice. *WISH* | I {} your advice.",
        'The play was so dull that we left early. *SUCH* | It {} that we left early.', 'Somebody stole her bike last night. *HAD* | She {} last night.')),
    ],
    soluciones: ['*1* 1 preferred, 2 flexibility, 3 motivation, 4 loneliness, 5 successful, 6 occasionally, 7 encouragement, 8 relationship',
      "*2* 1 since I last went, 2 warned me not to touch, 3 may not have been, 4 wish I hadn't ignored / wish I had taken, 5 was such a dull play, 6 had her bike stolen"],
  },
];

// Página de cada ficha en el libro: Gold C1 Advanced New Edition Coursebook (unidad 1, unidad 9 y Progress Test 3)
const PAGINAS = ['6', '7', '8', '9', '10-11', '12', '13', '14', '15', '90', '91', '92', '93', '94-95', '96', '97', '98', '99', '100', '101'];
const COLOR = new Map([[CASA, '--naranja'], [MENTE, '--azul'], [TEST, '--verde']]);
const color = (f) => `style="--c: var(${COLOR.get(f.tema)})"`;
const guiones = (f) => f.partes.flatMap((p) => p.cuerpo ?? []).filter((c) => c.guion);

const pintarFicha = (f, i) => {
  let n = 0;
  const cuerpo = (p) => p.cuerpo.map((c) => c.guion
    ? `<p class="aviso">${par('span', ['Script to read aloud: page', 'Texto para leer en voz alta: página'])} <a class="pagina" href="#guion-${i + 1}"></a></p>` : c).join('');
  return `<article class="ficha" id="ficha-${i + 1}" ${color(f)}>
<header class="carpeta"><p class="lengueta">${par('span', ['Sheet', 'Ficha'])} ${i + 1}</p>
<p>${par('span', f.tema)} · ${par('span', f.tipo)}</p>${par('h2', f.titulo)}
<p class="origen">${par('span', ['Adapted from', 'Adaptado de'])} <i>Gold C1 Advanced</i>, p. ${PAGINAS[i].replace('-', '–')}</p></header>
${f.partes.map((p) => p.consejo
    ? `<div class="consejo">${par('b', ['Tip', 'Consejo'])}${par('p', p.consejo)}</div>`
    : `<section class="ejercicio"><span class="num">${++n}</span>${par('p', p.enunciado, 'enunciado')}${p.cuerpo.length ? `<div class="cuerpo">${cuerpo(p)}</div>` : ''}</section>`).join('\n')}
</article>`;
};

const indice = [CASA, MENTE, TEST].map((tema) => `<section class="carpeta" style="--c: var(${COLOR.get(tema)})">${par('p', tema, 'lengueta')}<ol>${
  fichas.map((f, i) => f.tema !== tema ? '' : `<li><b>${i + 1}</b><a href="#ficha-${i + 1}">${par('span', f.titulo)}</a>${par('span', f.tipo)}<a class="pagina" href="#ficha-${i + 1}"></a></li>`).join('')}</ol></section>`).join('');

const WEB = new URL('./web/', import.meta.url).href;
const documento = (idioma, paginas = {}) => `<!DOCTYPE html>
<html lang="${idioma}"><head><meta charset="utf-8"><title>C1 Advanced</title>
<style>
@font-face { font-family: "Lexend"; src: url("${WEB}fuentes/lexend.woff2"); font-weight: 100 900; }
@font-face { font-family: "Kalam"; src: url("${WEB}fuentes/kalam-400.woff2"); font-weight: 400; }
@font-face { font-family: "Kalam"; src: url("${WEB}fuentes/kalam-700.woff2"); font-weight: 700; }
@page {
  size: A4; margin: 13mm 17mm 16mm;
  @bottom-left { content: "C1 Advanced"; font: 600 8.5pt "Lexend"; color: #5E5175; }
  @bottom-right { content: counter(page); font: 600 10pt "Lexend"; color: #36264D; }
}
@page portada { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
:root { --lila: #E6DAF4; --tinta: #36264D; --suave: #5E5175; --raya: #D5CBE5; --naranja: #FDBB86; --verde: #B9E4C2; --amarillo: #FBE38C; --azul: #8DB6E6; --c: var(--lila); }
*, *::before { box-sizing: border-box; }
html { print-color-adjust: exact; }
body { margin: 0; color: var(--tinta); font: 400 10pt/1.45 "Lexend", sans-serif; }
h1, h2, p, ol, ul, dl, dd { margin: 0; }
h1, h2 { font-weight: 700; line-height: 1.1; letter-spacing: -.02em; text-wrap: balance; }
p, li { text-wrap: pretty; orphans: 2; widows: 2; }
a { color: inherit; text-decoration: none; }

.portada { position: relative; page: portada; width: 210mm; height: 297mm; overflow: hidden; text-align: center; background: linear-gradient(#FFFFFF, var(--lila) 55%, #D3BDEC); }
.portada h1 { padding-top: 40mm; font-weight: 800; letter-spacing: -.045em; }
.portada h1 span { display: block; font-size: 62pt; line-height: 1.05; }
.portada h1 span:first-child { font-size: 190pt; line-height: .84; letter-spacing: -.06em; }
.rotulo { display: inline-block; margin-top: 15mm; padding: 5mm 14mm 5.5mm; background: #D3BDEC; border-radius: 12mm; font-size: 13pt; line-height: 1.4; }
.rotulo b { display: block; font-size: 21pt; line-height: 1.25; }
.portada img { position: absolute; bottom: 13mm; }
.portada .rama { bottom: 5mm; left: 1.5mm; width: 70mm; }
.portada .rama + .rama { left: auto; right: 1.5mm; transform: scaleX(-1); }
.portada .aula { left: 32mm; width: 146mm; }

/* Carpeta con su pestaña, como en la web */
.carpeta { position: relative; margin-top: 7mm; background: var(--c); border-radius: 0 4mm 4mm 4mm; }
.lengueta { position: absolute; bottom: calc(100% - .3mm); left: 0; padding: 1.4mm 7mm .6mm 5mm; background: var(--c); border-radius: 2.5mm 2.5mm 0 0; font-weight: 600; line-height: 1.3; white-space: nowrap; }

.indice, .ficha, .final { break-before: page; }
.indice h2, .final h2 { margin-bottom: 7mm; font-size: 26pt; }
.indice h2 { margin-bottom: 0; }
.indice .carpeta { margin: 12mm 0 0; padding: 2mm 5mm; break-inside: avoid; }
.indice ol { padding: 0; list-style: none; }
.indice li { display: grid; grid-template-columns: 8mm 1fr 45mm 8mm; gap: 2mm; padding: 1.35mm 0; }
.indice li + li { border-top: 1px solid rgb(54 38 77 / .18); }
.indice .pagina { text-align: right; font-weight: 600; }
.cortas { columns: 2; column-gap: 6mm; }
.dos .cortas { columns: 1; }

.ficha > header { margin-bottom: 6mm; padding: 3.5mm 6mm 4mm; }
.ficha > header h2 { margin: .5mm 0 1.5mm; font-size: 22pt; }
.origen { font-size: 9pt; }
.ficha > * + *:not(header) { margin-top: 5mm; }
.ejercicio { display: grid; grid-template-columns: 7.5mm minmax(0, 1fr); gap: 2.5mm 3.5mm; break-inside: avoid; }
.num { display: grid; place-items: center; width: 7.5mm; height: 7.5mm; border-radius: 50%; background: var(--c); font-weight: 700; line-height: 1; }
.enunciado { padding-top: .9mm; font-weight: 600; break-after: avoid; }
.cuerpo { grid-column: 2; }
.cuerpo > * + * { margin-top: 3mm; }
.cuerpo ol { padding-left: 6mm; }
.cuerpo li + li { margin-top: 1.1mm; }
.cuerpo li { break-inside: avoid; }
.cuerpo li::marker { font-weight: 600; }
.letras { list-style-type: upper-alpha; }
li > .letras { margin: 1mm 0 2.5mm; }
.letras li + li { margin-top: .6mm; }
u { text-decoration-color: var(--c); text-decoration-thickness: .7mm; text-underline-offset: 1mm; }
.hueco-n { white-space: nowrap; }
.hueco { display: inline-block; width: 20mm; border-bottom: .35mm dotted var(--suave); }
.titulo { font-weight: 600; }
.texto { padding: 3.5mm 5mm; background: #F5F0FA; border-radius: 3mm; }
.texto .titulo { margin-bottom: 1.5mm; font-size: 12.5pt; }
.texto p + p:not(.titulo + p) { margin-top: 2.2mm; }
.caja { display: flex; flex-wrap: wrap; gap: 1mm 6mm; padding: 3mm 5mm; list-style: none; border: .5mm solid var(--c); border-radius: 3mm; font-weight: 500; break-inside: avoid; }
.caja li { margin: 0 !important; }
.abcd > li > span { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.dos, .tres { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
.tres { grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.tres .texto { padding: 4mm; }
.tarea { display: flex; flex-direction: column; }
.tarea .letras { margin-bottom: 3mm; }
.tarea { break-inside: avoid; }
.tarea p + p { margin-bottom: 1.5mm; }
.hablan { display: flex; gap: 2mm; margin: auto 0 0 !important; }
.hablan span { flex: 1; padding: .7mm 1.5mm; height: 9mm; border: .35mm solid var(--suave); border-radius: 1.5mm; font-size: 8.5pt; line-height: 1.2; }
.usos div { display: grid; grid-template-columns: 48mm 1fr; gap: 4mm; padding: 1.8mm 0; border-bottom: 1px solid var(--raya); break-inside: avoid; }
.usos dt { font-weight: 600; }
.consejo { padding: 2mm 5mm; background: var(--amarillo); border-radius: 3mm; font: 400 12pt/1.3 "Kalam"; break-inside: avoid; }
.consejo b { display: block; }
.aviso { font-size: 9.5pt; color: var(--suave); }
.aviso .pagina { font-weight: 600; }

.final h3 { display: flex; align-items: center; gap: 2.5mm; margin: 0 0 1.5mm; font-size: 11pt; font-weight: 600; line-height: 1.25; }
.soluciones { columns: 2; column-gap: 9mm; font-size: 9.5pt; line-height: 1.45; }
.soluciones > div { margin-bottom: 5.5mm; break-inside: avoid; }
.soluciones p { margin-bottom: 1mm; }
.soluciones i { padding: 0 1.6mm; background: var(--c); border-radius: 1mm; font-style: normal; font-weight: 700; }
.guion + .guion { margin-top: 8mm; }
.guion p { margin-bottom: 2mm; break-inside: avoid; }
.fuentes { break-before: auto; break-inside: avoid; margin-top: 14mm; max-width: 150mm; }
.fuentes h2 { margin-bottom: 4mm; font-size: 18pt; }
.fuentes p + p { margin-top: 4mm; }
</style></head><body>
<section class="portada">
<h1><span>C1</span><span>Advanced</span></h1>
<p class="rotulo">${par('b', ['Workbook', 'Cuaderno'])}${par('span', [`${fichas.length} sheets of exercises, with answers`, `${fichas.length} fichas de ejercicios, con soluciones`])}</p>
<img class="rama" src="${WEB}imagenes/laurel.svg" alt=""><img class="rama" src="${WEB}imagenes/laurel.svg" alt=""><img class="aula" src="${WEB}imagenes/aula.svg" alt="">
</section>
<section class="indice">${par('h2', ['Contents', 'Índice'])}${indice}
<section class="carpeta">${par('p', ['At the end', 'Al final'], 'lengueta')}<ol>${[
    ['guiones', ['Scripts to read aloud', 'Textos para leer en voz alta']], ['soluciones', ['Answers', 'Soluciones']], ['fuentes', ['Original source', 'Fuente original']],
  ].map(([id, t]) => `<li><b></b><a href="#${id}">${par('span', t)}</a><span></span><a class="pagina" href="#${id}"></a></li>`).join('')}</ol></section></section>
${fichas.map(pintarFicha).join('\n')}
<section class="final" id="guiones">${par('h2', ['Scripts to read aloud', 'Textos para leer en voz alta'])}
${fichas.map((f, i) => guiones(f).map((g) => `<div class="guion" id="guion-${i + 1}" ${color(f)}><h3><span class="num">${i + 1}</span>${par('span', f.titulo)}</h3><div lang="en">${
    g.guion.map((p, n) => `<p><b>Speaker ${n + 1}.</b> ${m(p)}</p>`).join('')}</div></div>`).join('')).join('')}</section>
<section class="final" id="soluciones">${par('h2', ['Answers', 'Soluciones'])}<div class="soluciones">
${fichas.map((f, i) => `<div ${color(f)}><h3><span class="num">${i + 1}</span>${par('span', f.titulo)}</h3><div lang="en">${f.soluciones.map((s) => `<p>${m(s)}</p>`).join('')}</div></div>`).join('\n')}</div></section>
<section class="final fuentes" id="fuentes">${par('h2', ['Original source', 'Fuente original'])}
<p>Burgess, S. &amp; Thomas, A. (2018). <i>Gold C1 Advanced: New Edition Coursebook</i>. Pearson Education. ISBN 978-1-292-20219-8.</p>
${par('p', ['Pages 6 to 15 (Unit 1), 90 to 99 (Unit 9) and 100 to 101 (Progress Test 3). The page is at the top of each sheet.', 'Páginas 6 a 15 (unidad 1), 90 a 99 (unidad 9) y 100 y 101 (Progress Test 3). La página está arriba en cada ficha.'])}
${par('p', ['The exercises in this workbook are adapted: they practise the same topics, grammar and exam tasks as those pages, with new texts and sentences.', 'Los ejercicios de este cuaderno están adaptados: practican los mismos temas, la misma gramática y las mismas tareas de examen que esas páginas, con textos y frases nuevos.'])}
</section>
<script>
for (const a of document.querySelectorAll('.pagina')) a.textContent = ${JSON.stringify(paginas)}[a.hash.slice(1)] ?? '';
${idioma === 'es' ? `for (const el of document.querySelectorAll('[data-es]')) el.textContent = el.dataset.es;` : ''}
// Si a una ficha le sobran unas líneas para la página siguiente, se encoge un poco hasta que entra
addEventListener('load', () => {
  const alto = 259 / 25.4 * 96; // 268 mm de hoja menos la pestaña y un poco de margen
  document.body.style.width = '176mm'; // el ancho útil de la hoja, para medir como en el papel
  for (const ficha of document.querySelectorAll('.ficha')) {
    const hojas = Math.floor(ficha.offsetHeight / alto);
    for (let z = 0.99; hojas && ficha.getBoundingClientRect().height > hojas * alto && z >= 0.86; z -= 0.01) ficha.style.zoom = z;
    if (ficha.getBoundingClientRect().height > hojas * alto) ficha.style.zoom = '';
  }
  document.body.style.width = '';
});
</script>
</body></html>`;

// En qué página del PDF cae cada enlace interno (Chrome escribe las páginas en orden y los destinos como «/ficha-1 [101 0 R /XYZ»)
function destinos(pdf) {
  const crudo = readFileSync(pdf, 'latin1');
  const hojas = [...crudo.matchAll(/\n(\d+) 0 obj\s*<<((?:(?!endobj)[^])*)/g)].filter((o) => /\/Type \/Page\b/.test(o[2])).map((o) => o[1]);
  return Object.fromEntries([...crudo.matchAll(/\/([a-z]+(?:-\d+)?) \[(\d+) 0 R \/XYZ/g)].map(([, id, hoja]) => [id, hojas.indexOf(hoja) + 1]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const web = fileURLToPath(new URL('./web/', import.meta.url));
  const tmp = mkdtempSync(join(tmpdir(), 'cuaderno-'));
  const pintar = (html, ...opciones) => execFileSync(chrome, ['--headless', `--user-data-dir=${join(tmp, 'perfil')}`, ...opciones, pathToFileURL(html).href], { stdio: 'ignore' });
  try {
    for (const [idioma, pdf] of [['en', 'c1-advanced.pdf'], ['es', 'c1-advanced.es.pdf']]) {
      const html = join(tmp, `${idioma}.html`);
      // Dos vueltas: la primera dice en qué página cae cada ficha y la segunda lo escribe en el índice
      for (let vuelta = 0, paginas; vuelta < 2; vuelta++, paginas = destinos(join(web, pdf))) {
        writeFileSync(html, documento(idioma, paginas));
        pintar(html, '--no-pdf-header-footer', '--generate-pdf-document-outline', `--print-to-pdf=${join(web, pdf)}`);
      }
    }
    // Miniatura de la tarjeta: la portada en pequeño (A4 a 96 puntos por pulgada)
    pintar(join(tmp, 'en.html'), '--hide-scrollbars', '--window-size=794,1123', '--force-device-scale-factor=0.3', `--screenshot=${join(web, 'imagenes', 'c1-advanced.png')}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
