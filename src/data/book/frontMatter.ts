import { FrontMatterPage } from './types';

export const FRONT_MATTER: FrontMatterPage[] = [
  {
    id: 'title-page',
    title: 'Title Page & Series Catalogue',
    romanPage: 'I–IV',
    blocks: [
      { type: 'subheading', text: '“ASSIMIL” DAILY METHOD' },
      { type: 'heading', text: 'LATIN WITHOUT TOIL' },
      { type: 'paragraph', text: 'BY <b>C. DESESSARD</b>' },
      { type: 'paragraph', text: '<i>Illustrations by Pierre Soymier and Robert Gring</i>' },
      { type: 'paragraph', text: '<b>“ASSIMIL”</b> · 5, rue Saint-Augustin (Bourse), PARIS (2<sup>e</sup>)' },
      {
        type: 'paragraph',
        text: 'BRUSSELS · AMSTERDAM · DÜSSELDORF · LAUSANNE · LONDON · MADRID · MONTRÉAL · NEW YORK · TORINO',
      },
      { type: 'divider' },
      { type: 'subheading', text: '“ASSIMIL” METHODS' },
      { type: 'paragraph', text: '<i>Bound volumes, profusely illustrated and recorded on discs:</i>' },
      {
        type: 'list',
        items: [
          'German Without Toil (<i>L’Allemand sans peine</i>)',
          'English Without Toil (<i>L’Anglais sans peine</i>)',
          'Spanish Without Toil (<i>L’Espagnol sans peine</i>)',
          'Italian Without Toil (<i>L’Italien sans peine</i>)',
          'Greek Without Toil (<i>Le Grec sans peine</i>)',
          'Latin Without Toil (<i>Le Latin sans peine</i>)',
          'Dutch Without Toil (<i>Le Néerlandais sans peine</i>)',
          'Portuguese Without Toil (<i>Le Portugais sans peine</i>)',
          'Russian Without Toil (<i>Le Russe sans peine</i>)',
          'Practical German (<i>La Pratique de l’Allemand</i>)',
          'Practical English (<i>La Pratique de l’Anglais</i>)',
          'Practical Spanish (<i>La Pratique de l’Espagnol</i>)',
        ],
      },
      { type: 'paragraph', text: '<i>A sample booklet is available for each of these works.</i>' },
      { type: 'subheading', text: 'ENGLISH AND AMERICAN STORIES' },
      { type: 'paragraph', text: '<i>(Parallel texts, English–French, with notes, recorded on discs)</i>' },
      {
        type: 'list',
        items: [
          '<b>Tell us another</b> (<i>Dites-nous-en une autre</i>).',
          '<b>A little of everything</b> (<i>Un peu de tout</i>).',
          'One booklet, 128 pages.',
        ],
      },
      { type: 'divider' },
      { type: 'subheading', text: 'RECORDS FOR “LATIN WITHOUT TOIL”' },
      {
        type: 'paragraph',
        text: 'The records are not indispensable for studying <i>Latin Without Toil</i>, since pronunciation is indicated throughout the manual.',
      },
      {
        type: 'paragraph',
        text: 'However, once you have heard them even once, you will no longer want to do without them; they are study companions as pleasant as they are valuable.',
      },
      { type: 'paragraph', text: '© Assimil, 1966.' },
    ],
  },
  {
    id: 'introduction',
    title: 'Introduction',
    romanPage: 'V–IX',
    blocks: [
      { type: 'heading', text: 'INTRODUCTION' },
      { type: 'subheading', text: 'WHY LEARN LATIN WITHOUT TOIL?' },
      {
        type: 'paragraph',
        text: 'Latin has a reputation for being a particularly difficult language. Yet millions of people <i>of every walk of life</i> spoke it from their earliest childhood years, just as naturally as we speak our native tongue.',
      },
      {
        type: 'paragraph',
        text: 'Nothing prevents you from doing as they did and learning Latin without toil: if you are willing to follow the <i>natural method</i>, a little <i>perseverance</i> will be enough to overcome quickly all those difficulties people tell you are frightening, and to discover possibilities in Latin that you could scarcely have suspected.',
      },
      {
        type: 'paragraph',
        text: 'But, you may ask, even if it is without toil, why learn Latin?',
      },
      {
        type: 'paragraph',
        text: '<i>It is precisely by studying this book to the very end that you will be able to discover for yourself the value Latin holds in your own particular case; however, in the meantime, it is useful for you to know at least the following:</i>',
      },
      {
        type: 'paragraph',
        text: 'Not only is Latin the <i>common source of the Romance languages</i> (French, Italian, Spanish, Portuguese, Romanian), but it has also contributed to the formation of a great number of words in all <i>modern languages</i>. Did you know, for instance, that half of all English words are of Latin origin, directly or indirectly? Thus Latin is in a sense the <i>greatest common denominator</i> of all these languages, and that is why it is not surprising that it provides considerable help in studying them.',
      },
      {
        type: 'paragraph',
        text: 'Thanks to the <i>logical solidity of its structure</i>, it offers an irreplaceable means of <i>education</i>. But we need not dwell on this argument, since most classical works do not fail to develop it.',
      },
      {
        type: 'paragraph',
        text: 'Finally, Latin is a <i>universal language</i>, and of all universal languages, it is at once the best known and the one possessing the richest <i>literature</i>, both in <i>quantity</i> and in <i>quality</i>.',
      },
      {
        type: 'paragraph',
        text: 'Therefore, whatever your educational background may be, it is good for you to learn Latin, both for practical purposes and for cultural purposes, for it can be useful to you in every field: <i>letters, sciences, industry</i>, etc.',
      },
      {
        type: 'paragraph',
        text: 'That is why we have sought to present this book in such a way that each reader may find in it the means to begin the particular studies he has in mind, without getting lost in subjects scarcely accessible to the non-specialist.',
      },
      {
        type: 'paragraph',
        text: 'We have emphasized everyday conversation, practice in which is necessary for everyone. We have also given a few examples of the use of Latin in a modern context. Finally, we have tried to sketch a very brief overview of the evolution of a literature (1) which, spanning more than two thousand years, forms the most solid foundation of our civilization.',
      },
      {
        type: 'note',
        text: '(1) We have quoted only about a dozen ancient and modern authors, although thousands exist. Thus, so as not to over-specialize a work intended for <i>general use</i>, we have had, with regret, to leave aside poets such as V<b>i</b>rgil and H<b>o</b>race, historians such as T<b>a</b>citus and L<b>i</b>vy, scientists such as Desc<b>a</b>rtes, Pasc<b>a</b>l, L<b>e</b>ibniz, N<b>e</b>wton and many others, religious writers such as Saint Jer<b>o</b>me (author of the <i>Vulgate</i>, that is, the Bible in Latin) and Saint Thomas Aqu<b>i</b>nas, and still others too numerous to cite here.',
      },
      {
        type: 'paragraph',
        text: 'Do not be alarmed, then, if this Assimil volume is a little thicker than the others: it is not because Latin is harder than other languages, but simply because we have sought to offer you <i>the greatest possibilities for improvement across an exceptionally wide field</i>, and also because we have not hesitated to repeat things often in order to simplify your work.',
      },
      {
        type: 'paragraph',
        text: 'Finally, it is right that the reader should know how much this work owes to those who were far more than proofreaders for us: without their collaboration, as active as it was selfless, this modest achievement could never have seen the light of day. That is why we wish to assure our devoted advisers, Prof. Oreste Badellino of the Liceo Massimo d’Azeglio in Turin and the Rev. Fr. Basile Hypeau, O.S.B., of all our gratitude, as well as all those friends of Latin whose work and example made possible, encouraged, and stimulated our undertaking.',
      },
      { type: 'divider' },
      { type: 'subheading', text: 'HOW TO LEARN LATIN WITHOUT TOIL?' },
      {
        type: 'paragraph',
        text: 'At the start we ask no personal homework of you!',
      },
      {
        type: 'paragraph',
        text: 'You have <i>nothing to learn by heart</i>. In each lesson, first read the Latin text, sentence by sentence; compare it, word by word, with the pronunciation, then with the English text. Then reread the Latin text <b>aloud</b>.',
      },
      {
        type: 'paragraph',
        text: 'When you reach the end of the lesson, reread the Latin text once more, still aloud, referring back to the pronunciation and the English only for the words of which you are unsure. If you have had to stop too often, do not hesitate to start the whole reading over again, as many times as necessary to become completely familiar with the text.',
      },
      {
        type: 'paragraph',
        text: 'The numbers you will find in parentheses in the Latin text refer you to the notes section: read them carefully when you come across them while tackling the Latin text, for they will help you better understand what you are doing and draw your attention to interesting points. If they happen to be long enough to make you lose the thread of the Latin sentence, reread that sentence once more to put yourself back “into the swim” of living Latin.',
      },
      {
        type: 'paragraph',
        text: 'At the end of the second lesson and those following, you will find a short exercise that will help you handle better the words and constructions you have just met. Do not forget to study it aloud, just like the lesson.',
      },
      {
        type: 'paragraph',
        text: 'But, whatever way you conduct your study, <b>the essential thing is to learn a little every day</b>.',
      },
      {
        type: 'paragraph',
        text: 'A <i>half-hour daily</i> is necessary in most cases. Two short sessions of twenty minutes are even better. But it would do you no good to spend several uninterrupted hours on your book, only to abandon it afterwards for several days.',
      },
      {
        type: 'paragraph',
        text: 'If you are willing to follow this advice, you will find that <i>daily repetition in small doses</i> is surprisingly effective. Above all, advance by only one lesson at a time, and never fail to review, still aloud, the preceding lesson.',
      },
      {
        type: 'paragraph',
        text: 'If you have a little more leisure, you can read three lessons per sitting: the one you have to review, the one you are studying as we explained above, and the one you clear the ground on so as to study it better at the next sitting.',
      },
      {
        type: 'paragraph',
        text: 'Finally, if at a given moment you experience too much difficulty, do not despair, and instead retrace your steps so as to start off again on the right foot with a thoroughly understood lesson. However, before making such a decision, <i>make sure it is not a temporary difficulty that you can simply pass over</i>. Indeed, some lessons are harder than others, and you will have time to appreciate them better when you reach the “second wave.” Tell yourself that these little “sprints,” which are part of the training, will be followed by a <i>cool-down</i> at an easy jog.',
      },
      {
        type: 'paragraph',
        text: 'In fact, this book has not been written so that the lessons are mastered thoroughly upon first encounter. It will be good afterwards to renew your acquaintance with each of them, after letting it rest for a few weeks or months at the back of your memory, to be sure of drawing all the profit you can from it. But do not worry yet about this “second wave,” for we will not begin it until the fiftieth lesson. Just know that with it will begin the <b>active phase</b>, the one where you will try to recover the Latin sentences yourself. That is the phase that will lead you to the final goal: <b>thinking in Latin</b>.',
      },
      {
        type: 'paragraph',
        text: 'Once you reach that point, all that will remain is to perfect yourself in this language, just as you perfected yourself in your mother tongue, through <b>reading</b>, <b>conversation</b>, <b>correspondence</b>, or any other means you will then know how to discover. To help you, we will give you a few essential pointers, especially in the final lessons. But first you must begin with the <i>passive phase</i>, which will be far from boring, as you will soon see.',
      },
      {
        type: 'paragraph',
        text: '<b>If you have the records</b>, it will suffice to listen to them so that <i>the greater part of the work</i> we propose to you is done not merely <i>without toil</i>, but even <i>without effort</i>.',
      },
    ],
  },
  {
    id: 'alphabet-pronunciation',
    title: 'The Latin Alphabet & Pronunciation',
    romanPage: 'X–XIII',
    blocks: [
      { type: 'heading', text: 'PRONUNCIATION' },
      {
        type: 'paragraph',
        text: 'So as not to turn Latin into a boring dead language, <i>one must above all pronounce it correctly</i>.',
      },
      {
        type: 'paragraph',
        text: 'You will see immediately that the study of <i>Latin pronunciation</i> is both <b>easy</b> and <b>instructive</b>. It is therefore <b>indispensable</b> that you know it.',
      },
      { type: 'paragraph', text: 'Below is the alphabet.' },
      { type: 'subheading', text: 'THE LATIN ALPHABET' },
      {
        type: 'table',
        table: {
          headers: ['Letters', 'Latin Name', 'Pronunciation (Fr. guide)', 'Remarks & English Sound'],
          colWidths: [16, 20, 22, 42],
          compact: true,
          rows: [
            ['A  a', 'a', 'a', 'Always open <i>ah</i> as in <i>father</i>.'],
            ['B  b', 'be', 'bé', 'As in English <i>bed</i>.'],
            ['C  c', 'ce', 'ké', 'Always pronounced <b>k</b> as in <i>kepi</i> / <i>cat</i> (never <i>s</i> or <i>ch</i>).'],
            ['D  d', 'de', 'dé', 'As in English <i>day</i>.'],
            ['E  e', 'e', 'é', 'Always clear <b>é</b> as in French <i>Désiré</i> (like <i>e</i> in <i>pet</i> or <i>é</i> in <i>café</i>, without diphthong glide).'],
            ['F  f', 'ef', 'éff', 'As in English <i>fat</i>.'],
            ['G  g', 'ge', 'gué', 'Always hard <b>g</b> as in <i>go</i> (never soft <i>j</i>).'],
            ['H  h', 'ha', '’ha', 'Lightly aspirated as in English <i>hat</i> (never changes the sound of other letters, unlike <i>ch/ph/th</i> in English or French <i>char</i>).'],
            ['I  i', 'i (vocalis)', 'i', 'Vowel <i>ee</i> as in <i>machine</i> (short like <i>pin</i> when brief).'],
            ['J  j *', 'i (consonans)', '—', 'Pronounced like English <b>y</b> in <i>yes</i> (French <i>hier</i>), <b>never</b> <i>j</i> as in <i>jam</i>.'],
            ['K  k', 'kappa', 'kappa', 'Little-used Greek letter; duplicates <b>c</b>.'],
            ['L  l', 'el', 'éll', 'Clear <i>l</i> as in <i>lip</i>.'],
            ['M  m', 'em', 'émm', 'As in <i>man</i>; always sounded, never nasalizes the preceding vowel.'],
            ['N  n', 'en', 'énn', 'As in <i>no</i>; always sounded, never nasalizes the preceding vowel.'],
            ['O  o', 'o', 'o', 'Clear <i>o</i> as in <i>more / pot</i>.'],
            ['P  p', 'pe', 'pé', 'As in <i>pen</i>.'],
            ['Q  q', 'qu', 'cou', 'Always followed by <b>u</b>; <b>qu</b> is pronounced <b>kw</b>, as in <i>quadruped</i> / <i>queen</i>.'],
            ['R  r', 'er', 'érr', 'Rolled / trilled <i>r</i>.'],
            ['S  s', 'es', 'éss', 'Always sharp <b>s</b> as in <i>hiss / sit</i> (never <b>z</b> as in <i>rose</i>).'],
            ['T  t', 'te', 'té', 'Always hard <b>t</b> as in <i>top</i> (never <b>s</b> or <b>sh</b> as in <i>ration</i>).'],
            ['U  u', 'u (vocalis)', 'ou', 'Always <b>oo</b> as in <i>too / put</i> (French <i>coucou</i>).'],
            ['V  v *', 'u (consonans)', '—', 'Pronounced like English <b>w</b> in <i>waterproof</i>.'],
            ['X  x', 'ix', 'ix', 'Double consonant (<b>= cs / ks</b>), as in <i>six</i>.'],
            ['Y  y', 'ypsilon', 'upsilónn', '(Greek letter) French <b>u</b> (German <i>ü</i>, rounded <i>ee</i>).'],
            ['Z  z', 'zeta', 'dzéta', 'Double consonant (<b>= ds / dz</b>) found in a few Greek loanwords.'],
          ],
        },
      },
      {
        type: 'note',
        text: '* REMARK. — The letters <b>J</b> and <b>V</b> are recent inventions: before the 15<sup>th</sup> century people wrote, for example, <i>iuuenis</i>, the young man (in capitals: <b>IVVENIS</b>), whereas most modern handbooks write <i>juvenis</i>. We have devoted a lesson at the end of the book (No. 86) to showing you how easy it is to pass from one spelling system to the other. Similarly, in Lessons 95 and 96, we have given an example of the spelling customary in Italy.',
      },
      {
        type: 'paragraph',
        text: 'You see that the Latin alphabet is almost the same as ours, and that only a few letters are used a bit differently. Note also the three diphthongs:',
      },
      {
        type: 'list',
        items: [
          '<b>ae</b>, which is a more closely blended sound than those two letters produce in the French word <i>aérien</i>, and very lightly palatalized, though less so than <i>ai</i> in French <i>ail</i> (close to <i>ai</i> in <i>aisle</i> / <i>eye</i>). We shall represent this sound in our phonetic guide by <b>a<sup>e</sup></b>.',
          '<b>œ</b> is likewise an intermediate sound between <i>oï</i>, <i>oé</i> and <i>é</i> (close to <i>oi</i> in <i>boil</i>); we shall represent it by <b>o<sup>e</sup></b>.',
          '<b>au</b>, which is pronounced <b>aw</b> or, if you prefer, a closely blended <i>aou</i> (like <i>ow</i> in English <i>cow</i>, as in Provençal).',
        ],
      },
      { type: 'paragraph', text: 'Finally, you only need to remember:' },
      {
        type: 'list',
        items: [
          '<b>that every letter is pronounced</b>;',
          '<b>that to each letter corresponds one sound and one only</b>, exceptions outside the diphthongs above being practically negligible;',
          '<b>that written orthographic accents (à, é, è, ê) do not exist in Latin.</b>',
        ],
      },
      {
        type: 'paragraph',
        text: 'The pronunciation we have just given you is called the <i>restored pronunciation</i> (<i>prononciation restituée</i>). It is the one that was current around the beginning of our era. Although we do not possess phonograph recordings dating from that period, a series of cross-checks allows us to consider this reconstruction very probable (2). Accordingly, nearly all Latinists worldwide agree in recommending it.',
      },
      {
        type: 'paragraph',
        text: 'Once you know this basic pronunciation, you will have no great difficulty adapting if necessary to the peculiarities you may encounter in certain particular pronunciations (3). It is the same as when, in France or abroad, you have to adapt to the pronunciation proper to this or that province.',
      },
      {
        type: 'note',
        text: '(2) You may later consult a useful reference on this question, which we have listed in the Bibliographical Index at the end of the book.',
      },
      {
        type: 'note',
        text: '(3) Thus the current official pronunciation of the Catholic Church, whose model was adopted at a relatively recent date, presents a few peculiarities, the most striking of which is <b>C</b> pronounced <i>ch</i> before <b>E</b> or <b>I</b>.',
      },
    ],
  },
  {
    id: 'stress-and-quantity',
    title: 'Stress and Quantity',
    romanPage: 'XIII–XV',
    blocks: [
      { type: 'heading', text: 'STRESS AND QUANTITY' },
      {
        type: 'paragraph',
        text: 'When you speak Latin, just as when you speak Italian or Spanish, you must <b>make sure to mark the tonic stress</b>. If you fail to do so, you risk not being understood.',
      },
      {
        type: 'paragraph',
        text: 'Since we have simplified the work for you, <b>it will suffice simply to pronounce the vowels marked in bold more strongly</b> in the Latin text of the lessons.',
      },
      {
        type: 'paragraph',
        text: 'For now we ask nothing more of you, but even though the matter is not urgent, we prefer to set out here the very simple rules of stress. They will be useful to you later when you read everyday texts, since those generally contain no markings for this purpose.',
      },
      {
        type: 'note',
        text: 'N.B. — The lines that follow should be read twice to be thoroughly understood; you will soon see why.',
      },
      {
        type: 'paragraph',
        text: '<b>1° Most words have the tonic stress on the second-to-last (penultimate) syllable, and the rest on the syllable preceding it.</b>',
      },
      {
        type: 'paragraph',
        text: '<b>2° Two-syllable words always have the stress on the first syllable.</b>',
      },
      {
        type: 'paragraph',
        text: '<b>3° Words of more than two syllables</b> have the stress on the <b>second-to-last syllable</b> when that syllable is <b>long</b>, and on the preceding syllable—the <b>antepenultimate</b>, or third-to-last—if the second-to-last is <b>short</b>.',
      },
      {
        type: 'paragraph',
        text: 'Thus, in Latin, each syllable can be either <b>long</b> or <b>short</b>. In the first case it lasts <i>twice as long</i> as in the second, exactly as in musical notation a half note equals two quarter notes. This length is called <b>quantity</b>. How do we recognize it? The answer is simple enough:',
      },
      { type: 'paragraph', text: 'The following are always long:' },
      {
        type: 'list',
        items: [
          'the diphthongs <b>ae, oe, au</b>; Example: qu<b>ae</b>so (<i>I_ask / please</i>).',
          'syllables in which the vowel is followed by two consonants (1), by a double consonant (<b>x</b> or <b>z</b>), or by a <b>j</b> (consonantal <b>i</b>); Examples: l<b>i</b>ngua (<i>tongue / language</i>), m<b>ā</b>ximus (<i>very_great</i>), m<b>ā</b>jor (<i>greater</i>).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Vowels followed by another vowel (2) or by an <b>h</b> are always short; Examples: tabell<b>a</b>rius (<i>the letter-carrier</i>), m<b>i</b>hi (<i>to_me</i>).',
      },
      {
        type: 'paragraph',
        text: 'In other cases, usage decides. Therefore, in dictionaries and grammars, long vowels are marked with the sign (¯), Example: <b>sōl</b> (<i>the sun</i>), and short vowels with the sign (˘), Example: <b>bĕne</b> (<i>well</i>).',
      },
      {
        type: 'paragraph',
        text: 'But in general, these markings appear only <i>when the quantity does not follow with complete obviousness from one of the rules stated above</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — This notion of <b>quantity</b> has a double usefulness: on the one hand, it enables us to find the placement of the tonic stress, which it is indispensable to know in order to speak correctly; on the other hand, it has a proper role to play in poetry, a role that is very precisely the same as that of note duration in music.',
      },
      {
        type: 'paragraph',
        text: 'And now that you have understood what quantity is, you can reread the preceding lines with greater profit.',
      },
      {
        type: 'note',
        text: '(1) One will nevertheless encounter a few apparent exceptions to this rule, such as <b>venditrix</b>, <i>the saleswoman</i>; <b>cedrinus</b>, <i>made of cedar wood</i>.',
      },
      {
        type: 'note',
        text: '(2) This rule likewise admits a few exceptions, not only for certain words of foreign origin, such as: Mar<b>ī</b>a, <i>Mary</i>; Od<b>ē</b>um, <i>the Odeon</i>; but also for thoroughly Latin words: ill<b>ī</b>us, <i>of that_one</i>; f<b>ī</b>o, <i>I am made / become</i>; di<b>ē</b>i, <i>of the day</i>.',
      },
    ],
  },
  {
    id: 'signs-and-abbreviations',
    title: 'Index of Signs and Abbreviations',
    romanPage: 'XVI',
    blocks: [
      { type: 'heading', text: 'INDEX OF SIGNS AND ABBREVIATIONS' },
      {
        type: 'list',
        items: [
          '<b>_</b>   sign joining <i>several English words</i> translating <i>a single Latin word</i>.',
          '<b>[words in brackets]</b>   words not present in the Latin text, which we have added in the translation to make comprehension easier.',
          '<i>(words in parentheses)</i>   literal translation of Latin words that do not appear in the natural English translation.',
          '<b>*</b>   irregular or defective verbs; cf. Rev. & Notes 63, § 1.',
        ],
      },
      {
        type: 'table',
        table: {
          headers: ['Abbrev.', 'Meaning', 'Abbrev.', 'Meaning'],
          colWidths: [18, 32, 18, 32],
          compact: true,
          rows: [
            ['abl.', 'ablative', 'loc.', 'locative'],
            ['abl. abs.', 'ablative absolute', 'm.', 'masculine'],
            ['acc.', 'accusative', 'lit.', 'literally / word-for-word'],
            ['acc. + inf.', 'accusative and infinitive clause', 'N.', 'note no. ...'],
            ['adj.', 'adjective', 'N.B.', '<i>nota bene</i> (note well)'],
            ['adv.', 'adverb', 'n.', 'neuter'],
            ['adv. compl.', 'adverbial complement', 'nom.', 'nominative'],
            ['cf.', 'compare / refer to (<i>confer!</i>)', 'obj.', 'object'],
            ['conj.', 'conjunction', 'op. cit.', 'work cited (<i>opus citatum</i>)'],
            ['conjug.', 'conjugation', 'p.', 'page'],
            ['compl.', 'complement', 'P.', 'sentence no. ...'],
            ['dat.', 'dative', 'pass.', 'passive'],
            ['decl.', 'declension', 'pers.', 'person, personal'],
            ['D.S.', 'direct speech', 'pft.', 'perfect'],
            ['I.S.', 'indirect speech', 'pl.', 'plural'],
            ['dep.', 'deponent', 'p.p.', 'perfect participle'],
            ['dir. obj.', 'direct object', 'p.p.p.', 'passive perfect participle'],
            ['E.', 'exercise no. ...', 'plupft.', 'pluperfect'],
            ['Ed.', 'publisher / editor', 'pr.', 'pronoun'],
            ['e.g.', 'for example (<i>exempli gratia</i>)', 'pres.', 'present'],
            ['f.', 'feminine', 'cl.', 'clause / proposition'],
            ['Fr.', 'French', 'smth.', 'something'],
            ['fut.', 'future', 'smn.', 'someone'],
            ['gen.', 'genitive / noun complement', 'Rev. & Notes', 'Revision and Notes no. ...'],
            ['i.', 'intransitive', 'sg.', 'singular'],
            ['i.e.', 'that is (<i>id est</i>)', 'subj.', 'subjunctive'],
            ['imp.', 'imperative', 't.', 'transitive'],
            ['impf.', 'imperfect', 'v.', 'verb'],
            ['ind.', 'indicative', 'vid. inf.', 'see below (<i>vide infra!</i>)'],
            ['ind. obj.', 'indirect object', 'vid. sup.', 'see above (<i>vide supra!</i>)'],
            ['inf.', 'infinitive', 'voc.', 'vocative'],
            ['L.', 'lesson no. ...', '', ''],
          ],
        },
      },
    ],
  },
];
