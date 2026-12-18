import { AppendixSection, BookData } from './types';

export const APPENDIX_SECTIONS: AppendixSection[] = [
  {
    id: 'appendix-intro',
    numeral: 'Intro',
    title: 'Grammatical Appendix',
    part: 'Grammatical Appendix',
    blocks: [
      {
        type: 'paragraph',
        text: 'We shall summarize here the notions <i>strictly indispensable</i> for the correct practice of the Latin language.',
      },
      {
        type: 'paragraph',
        text: 'The plan followed is that of all grammars. It comprises two parts:',
      },
      {
        type: 'list',
        items: [
          'A <b>morphology</b>, or study of forms, summarizing in tables the <i>declensions</i> and <i>conjugations</i> of the main types of <i>variable</i> words, and giving some practical information on common <i>invariable</i> words.',
          'A <b>syntax</b>, illustrating by examples a few principles of construction that it is indispensable to know.',
        ],
      },
      {
        type: 'paragraph',
        text: 'In this simplifying spirit certain rules and <i>many exceptions</i> have been passed over in silence. Let the reader therefore not be surprised if in practice he meets a few surprises. It is with Latin as with other living languages: usage is law.',
      },
    ],
  },

  // =========================================================================
  // FIRST PART — MORPHOLOGY
  // A. NOUNS
  // =========================================================================
  {
    id: 'sec-1',
    numeral: '§ 1',
    title: 'First Declension (genitive singular in ae)',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', 'Singular', 'Plural'],
          rows: [
            ['nominative:', 'ROS <b>a</b>, f., <i>the rose</i>', 'ROS <b>ae</b>'],
            ['accusative:', 'ROS <b>am</b>', 'ROS <b>as</b>'],
            ['genitive:', 'ROS <b>ae</b>', 'ROS <b>ārum</b>'],
            ['dative:', 'ROS <b>ae</b>', 'ROS <b>is</b>'],
            ['ablative:', 'ROS <b>ā</b>', 'ROS <b>is</b>'],
          ],
          colWidths: [1.1, 1.6, 1.3],
        },
      },
      {
        type: 'note',
        text: 'Note the long <b><i>ā</i></b> of the ablative singular, which distinguishes it from the nominative, and that of the genitive plural, which has an influence on the tonic accent: ROSĀRUM (and not ROSARUM).',
      },
      {
        type: 'paragraph',
        text: 'We do not indicate the tonic accent in the declension and conjugation tables, because its position may vary from one word to another. Only useful quantity signs, common to all words declined on the given model, will appear (cf. Preface, pp. XIII to XV).',
      },
      {
        type: 'note',
        text: '<i><b>Important.</b></i> — To understand clearly the meaning of the terms <i>nominative</i>, <i>vocative</i>, etc., you may usefully review Lesson 21 (Revision and Notes).',
      },
    ],
  },
  {
    id: 'sec-2',
    numeral: '§ 2',
    title: 'Second Declension (gen. sg. in i)',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'subheading',
        text: '<i>a) Nouns in</i> US <i>and in</i> UM',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. (m.)', 'Sg. (n.)', 'Pl. (m.)', 'Pl. (n.)'],
          rows: [
            ['nom.:', 'DOMIN <b>us</b>, m., <i>the master</i>', 'TEMPL <b>um</b>, n., <i>the temple</i>', 'DOMIN <b>i</b>', 'TEMPL <b>a</b>'],
            ['acc.:', 'DOMIN <b>um</b>', 'TEMPL <b>um</b>', 'DOMIN <b>os</b>', 'TEMPL <b>a</b>'],
            ['gen.:', 'DOMIN <b>i</b>', 'TEMPL <b>i</b>', 'DOMIN <b>ōrum</b>', 'TEMPL <b>ōrum</b>'],
            ['dat.:', 'DOMIN <b>ō</b>', 'TEMPL <b>ō</b>', 'DOMIN <b>is</b>', 'TEMPL <b>is</b>'],
            ['abl.:', 'DOMIN <b>ō</b>', 'TEMPL <b>ō</b>', 'DOMIN <b>is</b>', 'TEMPL <b>is</b>'],
          ],
          colWidths: [0.8, 1.3, 1.3, 1.0, 1.0],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>b) Nouns in</i> ER',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. (<i>puer</i>)', 'Sg. (<i>magister</i>)', 'Pl. (<i>puer</i>)', 'Pl. (<i>magister</i>)'],
          rows: [
            ['nom.:', 'PU ER, m., <i>the boy</i>', 'MAGIST ER, m., <i>the master</i>', 'PU ER<b>i</b>', 'MAGIST R<b>i</b>'],
            ['acc.:', 'PU ER<b>um</b>', 'MAGIST R<b>um</b>', 'PU ER<b>os</b>', 'MAGIST R<b>os</b>'],
            ['gen.:', 'PU ER<b>i</b>', 'MAGIST R<b>i</b>', 'PU ER<b>ōrum</b>', 'MAGIST R<b>ōrum</b>'],
            ['dat.:', 'PU ER<b>o</b>', 'MAGIST R<b>o</b>', 'PU ER<b>is</b>', 'MAGIST R<b>is</b>'],
            ['abl.:', 'PU ER<b>o</b>', 'MAGIST R<b>o</b>', 'PU ER<b>is</b>', 'MAGIST R<b>is</b>'],
          ],
          colWidths: [0.8, 1.25, 1.35, 1.0, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-3',
    numeral: '§ 3',
    title: 'Third Declension (gen. sg. in is)',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'subheading',
        text: '<i>a) Parisyllabic nouns (gen. pl. in</i> ium<i>)</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m. & f.', 'Sg. n.', 'Pl. m. & f.', 'Pl. n.'],
          rows: [
            ['nom.:', 'OV <b>is</b>, f., <i>the sheep</i>', 'MAR <b>e</b>, <i>the sea</i>', 'OV <b>es</b>', 'MAR <b>ia</b>'],
            ['acc.:', 'OV <b>em</b>', 'MAR <b>e</b>', 'OV <b>es</b>', 'MAR <b>ia</b>'],
            ['gen.:', 'OV <b>is</b>', 'MAR <b>is</b>', 'OV <b>ium</b>', 'MAR <b>ium</b>'],
            ['dat.:', 'OV <b>i</b>', 'MAR <b>i</b>', 'OV <b>ibus</b>', 'MAR <b>ibus</b>'],
            ['abl.:', 'OV <b>ĕ</b>', 'MAR <b>i</b>', 'OV <b>ibus</b>', 'MAR <b>ibus</b>'],
          ],
          colWidths: [0.8, 1.3, 1.15, 1.05, 1.05],
          compact: true,
        },
      },
      {
        type: 'note',
        text: 'N.B. — We have not marked the short <b>ĭ</b> sign (short by definition) in the endings <b>ĭa</b> and <b>ĭum</b>. In both of our examples, the tonic accent therefore always remains on the first syllable (cf. p. XIV).',
      },
      {
        type: 'subheading',
        text: '<i>b) Imparisyllabic nouns (gen. pl. in</i> um<i>)</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m. & f.', 'Sg. n.', 'Pl. m. & f.', 'Pl. n.'],
          rows: [
            ['nom.:', 'LABOR, m., <i>work</i>', 'CORP US, <i>the body</i>', 'LABOR <b>es</b>', 'CORP OR<b>a</b>'],
            ['acc.:', 'LABOR <b>em</b>', 'CORP US', 'LABOR <b>es</b>', 'CORP OR<b>a</b>'],
            ['gen.:', 'LABOR <b>is</b>', 'CORP OR<b>is</b>', 'LABOR <b>um</b>', 'CORP OR<b>um</b>'],
            ['dat.:', 'LABOR <b>i</b>', 'CORP OR<b>i</b>', 'LABOR <b>ĭbus</b>', 'CORP OR<b>ĭbus</b>'],
            ['abl.:', 'LABOR <b>ĕ</b>', 'CORP OR<b>ĕ</b>', 'LABOR <b>ĭbus</b>', 'CORP OR<b>ĭbus</b>'],
          ],
          colWidths: [0.8, 1.3, 1.25, 1.1, 1.1],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-4',
    numeral: '§ 4',
    title: 'Fourth Declension (gen. sg. in ūs)',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m. & f.', 'Sg. n.', 'Pl. m. & f.', 'Pl. n.'],
          rows: [
            ['nom.:', 'MAN <b>us</b>, <i>the hand</i>', 'CORN <b>u</b>, <i>the horn</i>', 'MAN <b>ūs</b>', 'CORN <b>ua</b>'],
            ['acc.:', 'MAN <b>um</b>', 'CORN <b>u</b>', 'MAN <b>ūs</b>', 'CORN <b>ua</b>'],
            ['gen.:', 'MAN <b>ūs</b>', 'CORN <b>ūs</b>', 'MAN <b>uum</b>', 'CORN <b>uum</b>'],
            ['dat.:', 'MAN <b>ui</b>', 'CORN <b>ui</b>', 'MAN <b>ĭbus</b>', 'CORN <b>ĭbus</b>'],
            ['abl.:', 'MAN <b>u</b>', 'CORN <b>u</b>', 'MAN <b>ĭbus</b>', 'CORN <b>ĭbus</b>'],
          ],
          colWidths: [0.8, 1.3, 1.2, 1.05, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-5',
    numeral: '§ 5',
    title: 'Fifth Declension (gen. sg. in ei)',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', 'Singular', 'Plural'],
          rows: [
            ['nom.:', 'DI <b>ēs</b>, <i>the day</i>', 'DI <b>ēs</b>'],
            ['acc.:', 'DI <b>em</b>', 'DI <b>ēs</b>'],
            ['gen.:', 'DI <b>ēi</b>', 'DI <b>ērum</b>'],
            ['dat.:', 'DI <b>ēi</b>', 'DI <b>ēbus</b>'],
            ['abl.:', 'DI <b>ē</b>', 'DI <b>ēbus</b>'],
          ],
          colWidths: [1.0, 1.5, 1.2],
        },
      },
    ],
  },
  {
    id: 'sec-6',
    numeral: '§ 6',
    title: 'Vocative and Locative',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'subheading',
        text: '<b>1° The vocative.</b>',
      },
      {
        type: 'paragraph',
        text: 'The vocative has a form identical to that of the nominative, except for words in <b>us</b> of the 2nd declension and for some nouns of Greek origin. E.g.:',
      },
      {
        type: 'paragraph',
        text: 'M<b>arc</b>us, voc. M<b>arc</b><i>e</i>!, <i>Mark!</i> — M<b>ari</b>us, voc. M<b>ar</b><i>i</i>!, <i>Marius!</i> — L<b>uc</b>as (gen. L<b>uc</b>ae), voc. L<b>uc</b><i>a</i>!, <i>Luke!</i>',
      },
      {
        type: 'subheading',
        text: '<b>2° The locative.</b>',
      },
      {
        type: 'paragraph',
        text: 'Names of towns and small islands of the 1st declension model their locative on the form of the genitive singular. Ex.:',
      },
      {
        type: 'paragraph',
        text: 'R<b>om</b>ae, <i>in Rome</i>; L<b>ugd</b>uni, <i>in Lyon</i>.',
      },
      {
        type: 'paragraph',
        text: 'If these same names are plural nouns or nouns of the 3rd declension, the ablative form is used in the same way:',
      },
      {
        type: 'paragraph',
        text: 'A<b>then</b>is, <i>in Athens</i> (A<b>then</b>ae, arum, f. pl.);<br/>C<b>arthag</b>ine, <i>in Carthage</i> (C<b>arthag</b>o, inis).',
      },
      {
        type: 'paragraph',
        text: 'Finally <b>dom</b>us, <b>us</b>, f.; <b>rus</b>, <b>rur</b>is, n.; <b>hum</b>us, <b>i</b>, f. (<i>printed here as</i> m. <i>in source</i>) have as locatives: <b>dom</b>i, <i>at home</i>; <b>rur</b>i, <i>in the country</i>; <b>hum</b>i, <i>on the ground</i>.',
      },
    ],
  },
  {
    id: 'sec-7',
    numeral: '§ 7',
    title: 'Peculiarities',
    part: 'First Part — Morphology',
    subpart: 'A. Nouns',
    blocks: [
      {
        type: 'subheading',
        text: '<b><i>A) 1st declension.</i></b>',
      },
      {
        type: 'paragraph',
        text: 'Feminine dative and ablative plural in <b>ābus</b> to avoid confusion with the masculine: FILIIS ET FILI<b>ābus</b>, <i>to the sons and daughters</i>.',
      },
      {
        type: 'subheading',
        text: '<b><i>B) 2nd declension.</i></b>',
      },
      {
        type: 'paragraph',
        text: 'V<b>ir</b>, gen. V<b>ir</b>i, m., <i>man</i>, is declined like PUER. VULGUS, <i>the common people</i>; PEL<b>ăg</b>US, <i>the sea</i>; VIRUS, <i>poison</i>, are neuter; they form their accusative singular in <b>us</b> and are not used in the plural.',
      },
      {
        type: 'subheading',
        text: '<b><i>C) 3rd declension.</i></b>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> Form the genitive plural in <b>ium</b>:<br/>— nouns ending in two consonants or in <b>x</b>: URBS, f., <i>the city</i>, gen. pl. URB<b>ium</b>;<br/>— neuters in <b>al</b> and in <b>ar</b>: AN<b>ĭm</b>AL, <i>animal</i>, gen. pl. ANIM<b>ālium</b>.',
      },
      {
        type: 'paragraph',
        text: '<i>b)</i> Form the genitive plural in <b>um</b>:<br/>PATER, <b>tr</b>is; gen. pl. PATR<b>um</b>; likewise MATER and FRATER. — CANIS, <b>is</b>, m. and f., <i>dog</i> (gen. pl. CAN<b>um</b>). — JUV<b>ĕn</b>IS, <b>is</b>, m., <i>young man</i> (JUV<b>ĕn</b>um). — PARENTES, m., <i>parents</i> (PARENT<b>um</b>). — SENEX, <b>sen</b>is, m., <i>old man</i> (SEN<b>um</b>). — VATES, <b>is</b>, m., <i>poet</i> (VAT<b>um</b>).',
      },
      {
        type: 'paragraph',
        text: '<i>c)</i> Form the accusative singular in <b>im</b> and the ablative singular in <b>i</b>:<br/>BASIS, f., <i>pedestal</i>. — FEBRIS, f., <i>fever</i>. — PUPPIS, f., <i>stern</i>. — SEC<b>ū</b>RIS, f., <i>axe</i>. — SITIS, f., <i>thirst</i>. — TIB<b>ĕ</b>RIS, m., <i>the Tiber</i>. — TURRIS, f., <i>tower</i>. — TUSSIS, f., <i>cough</i>. — VIS, f., <i>force</i> (e.g.: <i>vim, vi</i>).',
      },
      {
        type: 'subheading',
        text: '<b><i>D) 4th declension.</i></b>',
      },
      {
        type: 'paragraph',
        text: 'Form the dative and ablative plural in <b>ŭbus</b>:<br/>ACUS, f., <i>needle</i>. — ARCUS, m., <i>bow / arch</i>. — LACUS, m., <i>lake</i>. — QUERCUS, f., <i>oak</i>. — SPECUS, m., <i>cave</i>. — TRIBUS, f., <i>tribe</i> (e.g.: TRIB<b>ŭbus</b>).',
      },
      {
        type: 'subheading',
        text: '<b><i>E) Very irregular nouns.</i></b>',
      },
      {
        type: 'paragraph',
        text: 'There also exist:<br/>— defective nouns not used in all cases; e.g.: DIVITIAE, <b>ārum</b>, <i>riches</i>, used only in the plural; VIS (see <i>C, c</i> above) used only in the nom., acc., and abl. sg., but its plural VIRES, VIR<b>ium</b> is regular (and never has the sense of <i>violence</i> which the sg. often has);<br/>— indeclinable nouns; e.g.: FAS, n., <i>what is permitted (by divine law)</i>;<br/>— nouns borrowing their forms from two declensions; e.g.: DOMUS, f., <i>house</i>: sg., acc. DOM<b>um</b>, gen. DOM<b>ūs</b>, dat. DOM<b>ui</b>, abl. DOM<b>o</b>; pl., nom. and acc. DOM<b>ūs</b> or DOM<b>os</b>, gen. DOM<b>uum</b> or DOM<b>orum</b>, dat. and abl. DOM<b>ibus</b>;<br/>— and finally nouns whose declension is peculiar, e.g.: BOS, m., <i>ox</i>: sg., acc. BOV<b>em</b>, gen. BOV<b>is</b>, dat. BOV<b>i</b>, abl. BOV<b>e</b>; pl., nom. and acc. BOV<b>es</b>, gen. BO<b>um</b>, dat. and abl. B<b>ōbus</b> or B<b>ūbus</b>.',
      },
      {
        type: 'paragraph',
        text: 'These peculiarities generally appear in dictionaries and have been mentioned in our notes whenever we thought we ought to point them out to you: it is enough not to be unaware of their existence and to learn through usage to know them better.',
      },
    ],
  },

  // =========================================================================
  // B. ADJECTIVES
  // =========================================================================
  {
    id: 'sec-8',
    numeral: '§ 8',
    title: 'Declension of Adjectives',
    part: 'First Part — Morphology',
    subpart: 'B. Adjectives',
    blocks: [
      {
        type: 'subheading',
        text: '<b>1st Class.</b>',
      },
      {
        type: 'paragraph',
        text: 'Follow the 1st declension in the feminine and the 2nd in the masculine and neuter:',
      },
      {
        type: 'list',
        items: [
          'Masculine in <b>us</b>, like DOMIN<b>us</b>.',
          'Feminine in <b>a</b>, like ROS<b>a</b>.',
          'Neuter in <b>um</b>, like TEMPL<b>um</b>.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Example: m. BON<b>us</b>, f. BON<b>a</b>, n. BON<b>um</b>, <i>good</i>.',
      },
      {
        type: 'subheading',
        text: '<b><i>Variants:</i></b>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> Masculine in <b>er</b> declined like PUER, f. in <b>ĕra</b>, n. in <b>ĕrum</b>. E.g.: m. MISER, f. MIS<b>ĕ</b>RA, n. MIS<b>ĕ</b>RUM, <i>unhappy / wretched</i>.<br/><i>b)</i> Masculine in <b>er</b> declined like MAGISTER, f. in <b>tra</b>, n. in <b>trum</b>. E.g.: m. NIGER, f. NIGR<b>a</b>, n. NIGR<b>um</b>, <i>black</i>.',
      },
      {
        type: 'subheading',
        text: '<b>2nd Class.</b>',
      },
      {
        type: 'paragraph',
        text: 'Follow the 3rd declension for all three genders, but form the ablative singular in <b>i</b> and the genitive plural in <b>ium</b>.',
      },
      {
        type: 'subheading',
        text: '<i>a) Parisyllabic.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m. & f.', 'Sg. n.', 'Pl. m. & f.', 'Pl. n.'],
          rows: [
            ['nom.:', 'FORT <b>is</b>, <i>brave</i>', 'FORT <b>e</b>', 'FORT <b>es</b>', 'FORT <b>ia</b>'],
            ['acc.:', 'FORT <b>em</b>', 'FORT <b>e</b>', 'FORT <b>es</b>', 'FORT <b>ia</b>'],
            ['gen.:', 'FORT <b>is</b>', 'FORT <b>is</b>', 'FORT <b>ium</b>', 'FORT <b>ium</b>'],
            ['dat. & abl.:', 'FORT <b>i</b>', 'FORT <b>i</b>', 'FORT <b>ibus</b>', 'FORT <b>ĭbus</b>'],
          ],
          colWidths: [1.0, 1.3, 1.0, 1.1, 1.05],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>b) Imparisyllabic.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m. & f.', 'Sg. n.', 'Pl. m. & f.', 'Pl. n.'],
          rows: [
            ['nom.:', 'PRUDENS, <i>prudent</i>', 'PRUDENS', 'PRUDENT <b>es</b>', 'PRUDENT <b>ia</b>'],
            ['acc.:', 'PRUDENT <b>em</b>', 'PRUDENS', 'PRUDENT <b>es</b>', 'PRUDENT <b>ia</b>'],
            ['gen.:', 'PRUDENT <b>is</b>', 'PRUDENT <b>is</b>', 'PRUDENT <b>ium</b>', 'PRUDENT <b>ium</b>'],
            ['dat. & abl.:', 'PRUDENT <b>i</b>', 'PRUDENT <b>i</b>', 'PRUDENT <b>ibus</b>', 'PRUDENT <b>ĭbus</b>'],
          ],
          colWidths: [1.0, 1.35, 1.05, 1.2, 1.15],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: '<b><i>Exceptions.</i></b> — Form the ablative singular in <b>e</b> instead of <b>i</b>:<br/>— comparatives (see § 9 below);<br/>— the adjectives below, which moreover form their nom. pl. in <b>a</b> and their gen. pl. in <b>um</b>:',
      },
      {
        type: 'table',
        table: {
          headers: ['Nom. sg.', 'Gen. sg.', 'Abl. sg.', 'Nom./acc. pl. m.&f.', 'Nom./acc. pl. n.', 'Gen. pl.'],
          rows: [
            ['VETUS, <i>old</i>', 'VETER <b>is</b>', 'VETER <b>e</b>', 'VETER <b>es</b>', 'VETER <b>a</b>', 'VETER <b>um</b>'],
            ['DIVES, <i>rich</i>', 'DIVIT <b>is</b>', 'DIVIT <b>e</b>', 'DIVIT <b>es</b>', '<i>lacking</i>', 'DIVIT <b>um</b>'],
            ['PAUPER, <i>poor</i>', 'PAUPER <b>is</b>', 'PAUPER <b>e</b>', 'PAUPER <b>es</b>', '<i>lacking</i>', 'PAUPER <b>um</b>'],
          ],
          colWidths: [1.1, 1.0, 1.0, 1.1, 0.9, 1.0],
          compact: true,
        },
      },
      {
        type: 'note',
        text: 'N.B. — A few adjectives (in <b>er</b>) of the 2nd class have a distinct form for each of the three genders. E.g.: ACER, f. Acris, n. Acre, <i>keen / sharp</i>. Except for the masculine nominative singular, they are declined like FORTIS.',
      },
    ],
  },
  {
    id: 'sec-9',
    numeral: '§ 9',
    title: 'Comparative and Superlative',
    part: 'First Part — Morphology',
    subpart: 'B. Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'These constructions serve to indicate the <b>degree</b> in which an adjective is used. The main possibilities are the following:',
      },
      {
        type: 'subheading',
        text: '<b>1° Use of an adverb.</b>',
      },
      {
        type: 'paragraph',
        text: 'This construction is obligatory with adjectives in <b>ius, ia, ium; eus, ea, eum; uus, ua, uum</b>. E.g.:<br/>IDONEUS, <b>a, um</b>, <i>suitable</i> (called the positive degree);<br/>comparative: MAGIS IDONEUS, <i>more suitable</i>;<br/>superlative: MAX<b>ĭ</b>ME IDONEUS, <i>very suitable, the most suitable</i>.',
      },
      {
        type: 'subheading',
        text: '<b>2° Formation by adding suffixes to the stem of the adjective.</b>',
      },
      {
        type: 'paragraph',
        text: '<i>a) Regular formation:</i> comparative in <b>ior, ius</b> (gen. <b>iōris</b>); superlative in <b>issimus, a, um</b>. E.g.:<br/>PRUDENS, gen. PRUDENT<b>is</b>, <i>prudent</i>, (stem PRUDENT);<br/>comparative, <i>more prudent</i>: m. and f. PRUDENT<b>ior</b>, n. PRUDENT<b>ius</b>, gen. PRUDENT<b>iōris</b>, for all three genders;<br/>superlative, <i>very, most prudent</i>: m. PRUDENT<b>issimus</b>, f. PRUDENT<b>issima</b>, n. PRUDENT<b>issimum</b>.',
      },
      {
        type: 'paragraph',
        text: '<i>b) Special formations:</i><br/>— adjectives in <b>er</b>: regular comparative, superlative in <b>errimus, a, um</b>. E.g.:<br/>MISER, MISER<b>ior</b>, MISER<b>rimus</b>; NIGER, NIGR<b>ior</b>, NIGER<b>rimus</b>.<br/>— adjectives in <b>ilis</b>: regular comparative, superlative in <b>illĭmus</b>. E.g.:<br/>FAC<b>ĭ</b>lis, <i>easy</i>; FACIL<b>ior</b>, <i>easier</i>; FACIL<b>lĭmus</b>, <i>very easy, easiest</i>.<br/>— adjectives in <b>dicus, ficus, vŏlus</b>: comparative in <b>entior</b>, superlative in <b>entissimus</b>. E.g.:<br/>BENEVOLUS, <i>benevolent</i>, BENEVOL<b>entior</b>, BENEVOL<b>entissimus</b>.',
      },
      {
        type: 'subheading',
        text: '<b>3° Irregular formation.</b>',
      },
      {
        type: 'paragraph',
        text: 'You must at least know:<br/>MALUS, <b>a, um</b>, <i>bad</i>; PEJOR; n. PEJUS, <b>ōris</b>, <i>worse</i>; PESS<b>ĭ</b>MUS, <b>a, um</b>, <i>very bad, the worst</i>;<br/>BONUS, <b>a, um</b>, <i>good</i>; MELIOR, MELIUS, <b>iōris</b>, <i>better</i>; OPT<b>ĭ</b>MUS, <b>a, um</b>, <i>very good, the best</i>;<br/>MAGNUS, <b>a, um</b>, <i>great, large</i>; MAJOR, MAJus, <b>jōris</b>, <i>greater</i>; MAX<b>ĭ</b>MUS, <b>a, um</b>, <i>very great, the greatest</i>;<br/>PARVUS, <b>a, um</b>, <i>small</i>; MINOR, MIN<b>us</b>, <b>ōris</b>, <i>smaller / less</i>; MIN<b>ĭ</b>MUS, <b>a, um</b>, <i>very small, the least</i>.',
      },
      {
        type: 'paragraph',
        text: 'Other irregular comparatives and superlatives can be learned through usage.',
      },
    ],
  },
  {
    id: 'sec-10',
    numeral: '§ 10',
    title: 'Numeral Adjectives (Declension and usage)',
    part: 'First Part — Morphology',
    subpart: 'B. Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'The declension of UNUS, f. UNA, n. UNUM, <i>one (alone)</i>, differs from that of 1st-class adjectives in its genitive in <b>ius</b> and its dative in <b>i</b>: UN<b>ius</b> and UN<b>i</b> for all three genders.',
      },
      {
        type: 'paragraph',
        text: 'DUO, DUAE, DUO, <i>two</i>, and TRES, TRES, TRIA, <i>three</i>, are declined as follows:',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'm. (2)', 'f. (2)', 'n. (2)', 'm. (3)', 'f. (3)', 'n. (3)'],
          rows: [
            ['nom.:', 'DU<b>o</b>', 'DU<b>ae</b>', 'DU<b>o</b>', 'TR<b>es</b>', 'TR<b>es</b>', 'TR<b>ia</b>'],
            ['acc.:', 'DU<b>os</b>', 'DU<b>as</b>', 'DU<b>o</b>', 'TR<b>es</b>', 'TR<b>es</b>', 'TR<b>ia</b>'],
            ['gen.:', 'DU<b>ōrum</b>', 'DU<b>ārum</b>', 'DU<b>ōrum</b>', 'TR<b>ium</b>', 'TR<b>ium</b>', 'TR<b>ium</b>'],
            ['dat. & abl.:', 'DU<b>ōbus</b>', 'DU<b>ābus</b>', 'DU<b>ōbus</b>', 'TR<b>ĭbus</b>', 'TR<b>ĭbus</b>', 'TR<b>ĭbus</b>'],
          ],
          colWidths: [1.0, 0.85, 0.85, 0.8, 0.8, 0.8, 0.8],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'The cardinal numeral adjectives are indeclinable when corresponding:<br/>— to the numbers 4, 5, etc., up to 20 inclusive;<br/>— to the tens: 10, 20, 30, up to 100 inclusive.',
      },
      {
        type: 'paragraph',
        text: 'Adjectives indicating hundreds are declined like the 1st class (plural).<br/>MILLE (1 000) is invariable in the singular and declined on the 3rd class in the plural (neuter): MILIA, MILIUM, MILIBUS.',
      },
      {
        type: 'subheading',
        text: '<b><i>Some examples of usage:</i></b>',
      },
      {
        type: 'paragraph',
        text: '1: <i>homo</i> <b>unus</b>, <i>femina</i> <b>una</b>, <i>vehiculum</i> <b>unum</b>: <i>one (single) man, woman, vehicle</i>; <i>video hominem</i> <b>unum</b>, <i>feminam</i> <b>unam</b>, <i>vehiculum</i> <b>unum</b>: <i>I see...</i>, etc.;<br/>2, 3: <i>homines</i> <b>duo, tres</b>, <i>feminae</i> <b>duae, tres</b>; <i>vehicula</i> <b>duo, tria</b>;<br/>4, 5, 6, 7, etc.: <i>homines quattuor, feminae sex; vehicula septem</i>;<br/>21, 22, 23: <i>homines viginti</i> <b>unus</b>, <i>feminae viginti</i> <b>duae</b>, <i>vehicula viginti</i> <b>tria</b>; <i>video homines viginti</i> <b>unum</b>, <i>feminas viginti</i> <b>duas</b>, <i>vehicula viginti</i> <b>tria</b>;<br/>24, 25, ...34, etc.: <i>homines viginti quattuor; video feminas triginta quattuor</i>, etc.;<br/>100, 101, ...etc.: <i>homines centum; video feminas centum</i> <b>unam</b>, etc.;<br/>368: <i>homines trecen</i><b>ti</b> <i>sexaginta octo; video feminas trecen</i><b>tas</b> <i>sexaginta octo</i>;<br/>1 200: <i>homines mille et ducen</i><b>ti</b>; <i>video vehicula mille et ducen</i><b>ta</b>;<br/>3 432: <i>homin</i><b>um tria milia</b> <i>quadringenti triginta duo; video feminar</i><b>um tria milia</b> <i>quadringentas triginta duas; dat panem (he gives bread to) homin</i><b>ibus tribus milibus</b> <i>quadringentis triginta duobus</i>;<br/><i>of 12 865 paces: pass</i><b>uum</b> <i>duodecim</i> <b>milium</b> <i>octingent</i><b>orum</b> <i>sexaginta quinque</i>;<br/>292 863: <i>homin</i><b>um</b> <i>ducenta nonaginta duo</i> <b>milia</b> <i>octingenti sexaginta tres</i>;<br/>1 000 000: <i>decies centen</i><b>a milia</b>;<br/>50 000 000: <i>quingenties centen</i><b>a milia</b> <i>homin</i><b>um</b>; <i>oblita est (she has forgotten</i> + gen.) <i>quingenties centen</i><b>orum milium</b> <i>homin</i><b>um</b>.',
      },
      {
        type: 'paragraph',
        text: 'The table below gives you an overall view of numeral words:<br/>— cardinal numeral adjectives: 1, 2, 3, 4, etc.;<br/>— ordinal numeral adjectives: 1st, 2nd, 3rd, etc.;<br/>— distributive adjectives: one by one, two by two (in pairs), etc.;<br/>— numeral adverbs: once, twice, etc.',
      },
      {
        type: 'paragraph',
        text: '<b><i>Do not forget that Latin makes very great use of the last three categories of numeral words.</i></b> Examples:<br/>In the year 1985: ANNO MILLESIMO NONGENTESIMO OCTOGESIMO QUINTO.<br/>7 × 8 = 56: SEPTIES OCTONA SUNT QUINQUAGINTA SEX.',
      },
      {
        type: 'note',
        text: 'N.B. — The numbers corresponding to 1,000,000 and above are simply given for guidance, until usage establishes precise rules for expressing them. Thus 1,000,000 may be said: DECIES CENTENA MILIA or MILLIES MILLE... but one could also launch the word MILLIO, <i>onis</i>, m., which would not disfigure the Latin language.',
      },
    ],
  },
  {
    id: 'sec-11',
    numeral: '§ 11',
    title: 'Table of Numeral Adjectives and Adverbs',
    part: 'First Part — Morphology',
    subpart: 'B. Adjectives',
    blocks: [
      {
        type: 'table',
        table: {
          headers: [
            'Figures',
            'Cardinal Adjectives (1, 2, 3, etc.)',
            'Ordinal Adjectives (1st, 2nd, 3rd, etc.)',
            'Distributive Adjectives (1 by 1, 2 by 2, etc.)',
            'Adverbs (once, twice, etc.)',
          ],
          rows: [
            ['1', 'UN<b>us, a, um</b>', 'PRIM<b>us, a, um</b>', 'SINGŬL<b>i, ae, a</b>', 'SEMEL'],
            ['2', 'DUO, <b>ae, o</b>', 'SECŪND<b>us, a, um</b> (ALTER, <b>a, um</b>)', 'BIN<b>i, ae, a</b>', 'BIS'],
            ['3', 'TRES, <b>ia</b>', 'TERTĬ<b>us, a, um</b>', 'TERN<b>i, ae, a</b> (TRIN<b>i, ae, a</b>)', 'TER'],
            ['4', 'QUATTŬOR', 'QUART<b>us, a, um</b>', 'QUATERN<b>i, ae, a</b>', 'QUATER'],
            ['5', 'QUINQUE', 'QUINT<b>us, a, um</b>', 'QUIN<b>i, ae, a</b>', 'QUINQUĬES'],
            ['6', 'SEX', 'SEXT<b>us, a, um</b>', 'SEN<b>i, ae, a</b>', 'SEXĬES'],
            ['7', 'SEPTEM', 'SEPTĬM<b>us, a, um</b>', 'SEPTĒN<b>i, ae, a</b>', 'SEPTĬES'],
            ['8', 'OCTO', 'OCTĀV<b>us, a, um</b>', 'OCTŌN<b>i, ae, a</b>', 'OCTĬES'],
            ['9', 'NOVEM', 'NON<b>us, a, um</b>', 'NOVĒN<b>i, ae, a</b>', 'NOVĬES'],
            ['10', 'DECEM', 'DECĬM<b>us, a, um</b>', 'DEN<b>i, ae, a</b>', 'DECĬES'],
            ['11', 'UNDĔCIM', 'UNDECĬM<b>us, a, um</b>', 'UNDĒN<b>i, ae, a</b>', 'UNDECĬES (-ĬENS, etc.)'],
            ['12', 'DUODĔCIM', 'DUODECĬM<b>us, a, um</b>', 'DUODĒN<b>i, ae, a</b>', 'DUODECĬES'],
            ['13', 'TREDĔCIM', 'TERTĬ<b>us (a, um)</b> DECĬM<b>us, a, um</b>', 'TERN<b>i (ae, a)</b> DEN<b>i, ae, a</b>', 'TREDECĬES'],
            ['14', 'QUATTUORDĔCIM', 'QUART<b>us (a, um)</b> DECĬM<b>us, a, um</b>', 'QUATERN<b>i (ae, a)</b> DEN<b>i, ae, a</b>', 'QUATTUORDECĬES'],
            ['15', 'QUINDĔCIM', 'QUINT<b>us (a, um)</b> DECĬM<b>us, a, um</b>', 'QUIN<b>i (ae, a)</b> DEN<b>i, ae, a</b>', 'QUINDECĬES'],
            ['16', 'SEDĔCIM', 'SEXT<b>us (a, um)</b> DECĬM<b>us, a, um</b>', 'SEN<b>i (ae, a)</b> DEN<b>i, ae, a</b>', 'SEDECĬES'],
            ['17', 'SEPTEMDĔCIM', 'SEPTĬM<b>us (a, um)</b> DECĬM<b>us, a, um</b>', 'SEPTĒN<b>i (ae, a)</b> DEN<b>i, ae, a</b>', 'SEPTĬES DECĬES'],
            ['18', 'DUODEVIGĪNTI', 'DUODEVICESĬM<b>us, a, um</b>', 'DUODEVICĒN<b>i, ae, a</b>', 'DUODEVICĬES'],
            ['19', 'UNDEVIGĪNTI', 'UNDEVICESĬM<b>us, a, um</b>', 'UNDEVICĒN<b>i, ae, a</b>', 'UNDEVICĬES'],
            ['20', 'VIGĪNTI', 'VICESĬM<b>us, a, um</b>', 'VICĒN<b>i, ae, a</b>', 'VICĬES'],
            ['21', 'VIGĪNTI UN<b>us, a, um</b>', 'VICESĬM<b>us, a, um</b> PRIM<b>us, a, um</b>', 'VICĒN<b>i, ae, a</b> SINGŬL<b>i, ae, a</b>', 'SEMEL ET VICĬES'],
            ['30', 'TRIGĪNTA', 'TRICESĬM<b>us, a, um</b>', 'TRICĒN<b>i, ae, a</b>', 'TRICĬES'],
            ['40', 'QUADRAGĪNTA', 'QUADRAGESĬM<b>us, a, um</b>', 'QUADRAGĒN<b>i, ae, a</b>', 'QUADRAGĬES'],
            ['50', 'QUINQUAGĪNTA', 'QUINQUAGESĬM<b>us, a, um</b>', 'QUINQUAGĒN<b>i, ae, a</b>', 'QUINQUAGĬES'],
            ['60', 'SEXAGĪNTA', 'SEXAGESĬM<b>us, a, um</b>', 'SEXAGĒN<b>i, ae, a</b>', 'SEXAGĬES'],
            ['70', 'SEPTUAGĪNTA', 'SEPTUAGESĬM<b>us, a, um</b>', 'SEPTUAGĒN<b>i, ae, a</b>', 'SEPTUAGĬES'],
            ['80', 'OCTOGĪNTA', 'OCTOGESĬM<b>us, a, um</b>', 'OCTOGĒN<b>i, ae, a</b>', 'OCTOGĬES'],
            ['90', 'NONAGĪNTA', 'NONAGESĬM<b>us, a, um</b>', 'NONAGĒN<b>i, ae, a</b>', 'NONAGĬES'],
            ['100', 'CENTUM', 'CENTESĬM<b>us, a, um</b>', 'CENTĒN<b>i, ae, a</b>', 'CENTĬES'],
            ['200', 'DUCĒNT<b>i, ae, a</b>', 'DUCENTESĬM<b>us, a, um</b>', 'DUCĒN<b>i, ae, a</b>', 'DUCENTĬES'],
            ['300', 'TRECĒNT<b>i, ae, a</b>', 'TRECENTESĬM<b>us, a, um</b>', 'TRECĒN<b>i, ae, a</b>', 'TRECENTĬES'],
            ['400', 'QUADRINGĒNT<b>i, ae, a</b>', 'QUADRINGENTESĬM<b>us, a, um</b>', 'QUADRINGĒN<b>i, ae, a</b>', 'QUADRINGENTĬES'],
            ['500', 'QUINGĒNT<b>i, ae, a</b>', 'QUINGENTESĬM<b>us, a, um</b>', 'QUINGĒN<b>i, ae, a</b>', 'QUINGENTĬES'],
            ['600', 'SESCĒNT<b>i, ae, a</b>', 'SESCENTESĬM<b>us, a, um</b>', 'SESCĒN<b>i, ae, a</b>', 'SESCENTĬES'],
            ['700', 'SEPTINGĒNT<b>i, ae, a</b>', 'SEPTINGENTESĬM<b>us, a, um</b>', 'SEPTINGĒN<b>i, ae, a</b>', 'SEPTINGENTĬES'],
            ['800', 'OCTINGĒNT<b>i, ae, a</b>', 'OCTINGENTESĬM<b>us, a, um</b>', 'OCTINGĒN<b>i, ae, a</b>', 'OCTINGENTĬES'],
            ['900', 'NONGĒNT<b>i, ae, a</b>', 'NONGENTESĬM<b>us, a, um</b>', 'NONGĒN<b>i, ae, a</b>', 'NONGENTĬES'],
            ['1 000', 'MILLE', 'MILLESĬM<b>us, a, um</b>', 'SINGŬL<b>a</b> MIL<b>ĭa</b>', 'MILĬES'],
            ['2 000', 'DUO MIL<b>ĭa</b>', 'BIS MILLESĬM<b>us, a, um</b>', 'BIN<b>a</b> MIL<b>ĭa</b>', 'BIS MILĬES'],
            ['10 000', 'DECEM MIL<b>ĭa</b>', 'DECĬES MILLESĬM<b>us, a, um</b>', 'DEN<b>a</b> MIL<b>ĭa</b>', 'DECĬES MILĬES'],
            ['20 000', 'VIGĪNTI MIL<b>ĭa</b>', 'VICĬES MILLESĬM<b>us, a, um</b>', 'VICĒN<b>a</b> MIL<b>ĭa</b>', 'VICĬES MILĬES'],
            ['100 000', 'CENTUM MIL<b>ĭa</b>', 'CENTĬES MILLESĬM<b>us, a, um</b>', 'CENTĒN<b>a</b> MIL<b>ĭa</b>', 'CENTĬES MILĬES'],
            ['200 000', 'DUCĒNT<b>a</b> MIL<b>ĭa</b>', 'DUCENTĬES MILLESĬM<b>us, a, um</b>', 'DUCĒN<b>a</b> MIL<b>ĭa</b>', 'DUCENTĬES MILĬES'],
            ['1 000 000', 'DECĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'MILLĬES MILLESĬM<b>us, a, um</b>', 'DECĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'DECĬES CENTĬES MILĬES'],
            ['2 000 000', 'VICĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'BIS MILLĬES MILLESĬM<b>us, a, um</b>', 'VICĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'VICĬES CENTĬES MILĬES'],
            ['10 000 000', 'CENTĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'DECĬES MILLĬES MILLESĬM<b>us, a, um</b>', 'CENTĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'CENTĬES CENTĬES MILĬES'],
            ['100 000 000', 'MILLĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'CENTĬES MILLĬES MILLESĬM<b>us, a, um</b>', 'MILLĬES CENTĒN<b>a</b> MIL<b>ĭa</b>', 'MILLĬES CENTĬES MILĬES'],
          ],
          colWidths: [0.85, 1.4, 1.85, 1.55, 1.35],
          compact: true,
        },
      },
    ],
  },

  // =========================================================================
  // C. PRONOUNS AND PRONOMINAL ADJECTIVES
  // =========================================================================
  {
    id: 'sec-12',
    numeral: '§ 12',
    title: 'Personal Pronouns',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. 1st p.', 'Sg. 2nd p.', 'Sg. Refl.', 'Pl. 1st p.', 'Pl. 2nd p.', 'Pl. Refl.'],
          rows: [
            ['nom.', 'EGO', 'TU', '—', 'NOS', 'VOS', '—'],
            ['acc.', 'ME', 'TE', 'SE', 'NOS', 'VOS', 'SE'],
            ['gen.', 'MEI', 'TUI', 'SUI', 'NOSTRI (<i>nostrum</i>)', 'VESTRI (<i>vestrum</i>)', 'SUI'],
            ['dat.', 'MIHI', 'TIBI', 'SIBI', 'NOBIS', 'VOBIS', 'SIBI'],
            ['abl.', 'ME', 'TE', 'SE', 'NOBIS', 'VOBIS', 'SE'],
          ],
          colWidths: [0.7, 0.85, 0.85, 0.75, 1.15, 1.15, 0.75],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-13',
    numeral: '§ 13',
    title: 'Demonstrative Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'subheading',
        text: '<i>a) Demonstrative pronoun-adjective of the 1st person.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m.', 'Sg. f.', 'Sg. n.', 'Pl. m.', 'Pl. f.', 'Pl. n.'],
          rows: [
            ['nom.', 'HIC', 'HAEC', 'HOC', 'HI', 'HAE', 'HAEC'],
            ['acc.', 'HUNC', 'HANC', 'HOC', 'HOS', 'HAS', 'HAEC'],
            ['gen.', 'HUJUS', 'HUJUS', 'HUJUS', 'HORUM', 'HARUM', 'HORUM'],
            ['dat.', 'HUIC', 'HUIC', 'HUIC', 'HIS', 'HIS', 'HIS'],
            ['abl.', 'HOC', 'HAC', 'HOC', 'HIS', 'HIS', 'HIS'],
          ],
          colWidths: [0.7, 0.85, 0.85, 0.8, 0.9, 0.9, 0.9],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>b) Demonstrative pronoun-adjective of the 2nd person.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m.', 'Sg. f.', 'Sg. n.', 'Pl. m.', 'Pl. f.', 'Pl. n.'],
          rows: [
            ['nom.', 'ISTE', 'ISTA', 'ISTUD', 'ISTI', 'ISTAE', 'ISTA'],
            ['acc.', 'ISTUM', 'ISTAM', 'ISTUD', 'ISTOS', 'ISTAS', 'ISTA'],
            ['gen.', 'ISTĪUS', 'ISTĪUS', 'ISTĪUS', 'ISTŌRUM', 'ISTĀRUM', 'ISTŌRUM'],
            ['dat.', 'ISTI', 'ISTI', 'ISTI', 'ISTIS', 'ISTIS', 'ISTIS'],
            ['abl.', 'ISTO', 'ISTA', 'ISTO', 'ISTIS', 'ISTIS', 'ISTIS'],
          ],
          colWidths: [0.7, 0.85, 0.85, 0.85, 0.95, 0.95, 0.95],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>c) Demonstrative pronoun-adjective of the 3rd person.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m.', 'Sg. f.', 'Sg. n.', 'Pl. m.', 'Pl. f.', 'Pl. n.'],
          rows: [
            ['nom.', 'ILLE', 'ILLA', 'ILLUD', 'ILLI', 'ILLAE', 'ILLA'],
            ['acc.', 'ILLUM', 'ILLAM', 'ILLUD', 'ILLOS', 'ILLAS', 'ILLA'],
            ['gen.', 'ILLĪUS', 'ILLĪUS', 'ILLĪUS', 'ILLŌRUM', 'ILLĀRUM', 'ILLŌRUM'],
            ['dat.', 'ILLI', 'ILLI', 'ILLI', 'ILLIS', 'ILLIS', 'ILLIS'],
            ['abl.', 'ILLO', 'ILLA', 'ILLO', 'ILLIS', 'ILLIS', 'ILLIS'],
          ],
          colWidths: [0.7, 0.85, 0.85, 0.85, 0.95, 0.95, 0.95],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>d) Anaphoric (reference) demonstrative pronoun-adjective.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m.', 'Sg. f.', 'Sg. n.', 'Pl. m.', 'Pl. f.', 'Pl. n.'],
          rows: [
            ['nom.', 'IS', 'EA', 'ID', 'II (EI)', 'EAE', 'EA'],
            ['acc.', 'EUM', 'EAM', 'ID', 'EOS', 'EAS', 'EA'],
            ['gen.', 'EJUS', 'EJUS', 'EJUS', 'EŌRUM', 'EĀRUM', 'EŌRUM'],
            ['dat.', 'EI', 'EI', 'EI', 'IIS (EIS)', 'IIS (EIS)', 'IIS (EIS)'],
            ['abl.', 'EO', 'EA', 'EO', 'IIS (EIS)', 'IIS (EIS)', 'IIS (EIS)'],
          ],
          colWidths: [0.7, 0.8, 0.8, 0.8, 0.95, 0.95, 0.95],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>e) Other demonstrative pronouns-adjectives.</i>',
      },
      {
        type: 'paragraph',
        text: 'IPSE, f. IPSA, n. IPSUM, <i>the very one, the same (himself, herself, itself, in person)</i> is declined like ILLE, <b>a, ud</b> (with the form <b>ud</b> replaced by <b>um</b>).',
      },
      {
        type: 'paragraph',
        text: 'IDEM, f. EADEM, n. IDEM, <i>the same (as in the preceding sentence)</i> is declined like IS, <b>ea, id</b>, with the particle <b>dem</b> remaining invariable. Only the masculine and neuter nominative singular lose one letter (<b>s</b> and <b>d</b>).',
      },
    ],
  },
  {
    id: 'sec-14',
    numeral: '§ 14',
    title: 'Relative Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'subheading',
        text: '<i>a) Declension of the relative pronoun-adjective.</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Sg. m.', 'Sg. f.', 'Sg. n.', 'Pl. m.', 'Pl. f.', 'Pl. n.'],
          rows: [
            ['nom.', 'QUI', 'QUAE', 'QUOD', 'QUI', 'QUAE', 'QUAE'],
            ['acc.', 'QUEM', 'QUAM', 'QUOD', 'QUOS', 'QUAS', 'QUAE'],
            ['gen.', 'CUJUS', 'CUJUS', 'CUJUS', 'QUŌRUM', 'QUĀRUM', 'QUŌRUM'],
            ['dat.', 'CUI', 'CUI', 'CUI', 'QUIBUS', 'QUIBUS', 'QUIBUS'],
            ['abl.', 'QUO', 'QUĀ', 'QUO', 'QUIBUS', 'QUIBUS', 'QUIBUS'],
          ],
          colWidths: [0.7, 0.85, 0.85, 0.85, 0.95, 0.95, 0.95],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>b) Other relatives (indefinite).</i>',
      },
      {
        type: 'paragraph',
        text: 'QUISQUIS, (n. QUIDQUID, unused in other cases) and QUICUMQUE, QUAECUMQUE, QUODCUMQUE (CUMQUE remains invariable): <i>whoever, whatever</i>...',
      },
    ],
  },
  {
    id: 'sec-15',
    numeral: '§ 15',
    title: 'Interrogative Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'QUIS?, f. QUAE?, n. QUID?, <i>who?, what?</i>, differs from the relative only in the nominative singular (m. and n.) and accusative singular neuter. (N.B. — Used as an adjective, it takes the forms QUI and QUOD of the relative.)',
      },
      {
        type: 'paragraph',
        text: 'UTER, f. UTRA, n. UTRUM, <i>which of the two</i>, is declined as indicated in § 17.',
      },
    ],
  },
  {
    id: 'sec-16',
    numeral: '§ 16',
    title: 'Indefinite Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'ALIQUIS, ALIQUA, ALIQUID, <i>someone, something</i>, is declined like QUIS, QUAE, QUID, except in the feminine nominative singular and neuter nominative and accusative plural (ALIQUA).',
      },
      {
        type: 'paragraph',
        text: 'QUIDAM, QUAEDAM, QUIDDAM (QUODDAM for the adjective), <i>a certain (person/thing)</i>, is declined like QUI, QUAE, QUOD (QUID).',
      },
      {
        type: 'paragraph',
        text: 'ALTER, ALT<b>ĕ</b>RA, ALT<b>ĕ</b>RUM, <i>one, the other (of a group of two)</i>. E.g.: ALTER, ADEST, ALTER ABEST, <i>one is here, the other is absent</i>.',
      },
      {
        type: 'paragraph',
        text: 'UTERQUE, UTRAQUE, UTRUMQUE, <i>both (each of the two)</i>.',
      },
      {
        type: 'paragraph',
        text: 'NEUTER, NEUTRA, NEUTRUM, <i>neither the one nor the other</i> (NE UTER).',
      },
      {
        type: 'paragraph',
        text: 'NULLUS, NULLA, NULLUM, <i>no, none, no one</i> (NE ULLUS).',
      },
      {
        type: 'paragraph',
        text: 'ULLUS, ULLA, ULLUM, <i>anyone, any</i> (+ negation = NULLUS).',
      },
      {
        type: 'paragraph',
        text: 'ALIUS, ALIA, ALIUD, <i>another (in a group of more than two)</i>.',
      },
      {
        type: 'paragraph',
        text: 'SOLUS, SOLA, SOLUM, <i>alone, only</i>.',
      },
      {
        type: 'paragraph',
        text: 'TOTUS, TOTA, TOTUM, <i>whole, entire</i>.',
      },
      {
        type: 'paragraph',
        text: 'These eight pronouns-adjectives are declined as indicated in § 17.',
      },
    ],
  },
  {
    id: 'sec-17',
    numeral: '§ 17',
    title: 'Declension of Certain Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case (Sg.)', 'ALTER, -A, -UM', 'NEUTER, -A, -UM', 'TOTUS, -A, -UM', 'ALIUS, -A, -UD'],
          rows: [
            ['nom.', 'ALT <b>er, era, erum</b>', 'NEUT <b>er, tra, trum</b>', 'TOT <b>us, a, um</b>', 'AL <b>ius, a, ud</b>'],
            ['acc.', 'ALT <b>erum, eram, erum</b>', 'NEUT <b>rum, tram, trum</b>', 'TOT <b>um, am, um</b>', 'AL <b>ium, am, ud</b>'],
            ['gen.', 'ALT <b>erīus</b>', 'NEUT <b>rius</b>', 'TOT <b>ius</b>', 'AL <b>ius</b>'],
            ['dat.', 'ALT <b>eri</b>', 'NEUT <b>ri</b>', 'TOT <b>i</b>', 'AL <b>ii</b>'],
            ['abl.', 'ALT <b>ero</b>', 'NEUT <b>ro</b>', 'TOT <b>o</b>', 'AL <b>io</b>'],
          ],
          colWidths: [0.8, 1.45, 1.45, 1.25, 1.25],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'In the plural these pronouns-adjectives are declined like adjectives of the 1st class.',
      },
    ],
  },
  {
    id: 'sec-18',
    numeral: '§ 18',
    title: 'Other Indefinite Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'OMNIS, OMNIS, OMNE, <i>all, every</i>, is declined like FORTIS.',
      },
      {
        type: 'paragraph',
        text: 'CET<b>ĕ</b>RI, CET<b>ĕ</b>RAE, CET<b>ĕ</b>RA, <i>the others, the rest</i>, is declined like a plural adjective of the 1st class.',
      },
      {
        type: 'paragraph',
        text: 'PLER<b>ī</b>QUE, PLER<b>āe</b>QUE, PLER<b>ă</b>QUE, <i>most</i> (1st class + indecl.).',
      },
      {
        type: 'paragraph',
        text: 'NEMO, acc. NEM<b>ĭ</b>NEM, dat. NEM<b>ĭ</b>NI, m. and f., <i>no one</i> (<i>not... anyone</i>).',
      },
      {
        type: 'paragraph',
        text: 'NIHIL, dat. NIHILI, abl. NIHILO, <i>nothing</i> (<i>not... anything</i>).',
      },
      {
        type: 'note',
        text: 'N.B. — These last two are used only in the cases indicated: in the other cases they are replaced by NULLUS, <i>no one</i>, or NULLA RES, <i>nothing</i>.',
      },
    ],
  },
  {
    id: 'sec-19',
    numeral: '§ 19',
    title: 'Correlative Pronouns-Adjectives',
    part: 'First Part — Morphology',
    subpart: 'C. Pronouns and Pronominal Adjectives',
    blocks: [
      {
        type: 'paragraph',
        text: 'In Latin a certain number of pronouns-adjectives often go in pairs: this symmetry strengthens the structure of the sentence and facilitates comprehension. Examples:',
      },
      {
        type: 'paragraph',
        text: 'IS, <b>ea, id</b> (HIC, ISTE, ILLE)... QUI, <b>quae, quod</b>, <i>the one who / that which</i>.<br/>TALIS, <b>talis, tale</b>... QUALIS, <b>qualis, quale</b>, <i>such... as</i>.<br/>TANTUS, <b>a, um</b>... QUANTUS, <b>a, um</b>, <i>as great... as</i>.<br/>TOT... QUOT (indeclinable), <i>as many... as</i>. E.g.: QUOT HOMINES TOT SENTENTIAE, <i>as many men, so many opinions</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — The order of the two terms may be inverted: TOT HOMINES QUOT SENTENTIAE.',
      },
    ],
  },

  // =========================================================================
  // D. THE VERB AND CONJUGATION
  // =========================================================================
  {
    id: 'sec-20',
    numeral: '§ 20',
    title: 'Table of Personal Endings',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation',
    blocks: [
      {
        type: 'table',
        table: {
          headers: [
            'Person',
            'A. Perfect Indic. Active',
            'B. Other Tenses Active',
            'C. Present Series Passive & Deponent',
          ],
          rows: [
            ['Sg. 1st person', '— I', '— M (or O)', '— R'],
            ['Sg. 2nd person', '— ISTI', '— S', '— RIS (or RE)'],
            ['Sg. 3rd person', '— IT', '— T', '— TUR'],
            ['Pl. 1st person', '— ĬMUS', '— MUS', '— MUR'],
            ['Pl. 2nd person', '— ISTIS', '— TIS', '— MĬNI'],
            ['Pl. 3rd person', '— ĒRUNT (or ĒRE)', '— NT', '— NTUR'],
          ],
          colWidths: [1.2, 1.35, 1.25, 1.5],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-21',
    numeral: '§ 21',
    title: 'Characteristic Forms of the Five Regular Conjugations',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation',
    blocks: [
      {
        type: 'table',
        table: {
          headers: [
            'Conjugation',
            'Voice',
            'Pres. Ind. 1st p.',
            'Pres. Ind. 2nd p.',
            'Present Inf.',
            'Perfect Ind.',
            'Supine',
          ],
          rows: [
            ['1st (inf. in <b>āre</b>)', 'active', 'AMO, <i>I love</i>', 'AM<b>as</b>, <i>you love</i>', 'AM<b>ā</b>re, <i>to love</i>', 'AM<b>ā</b>vi, <i>I have loved</i>', 'AM<b>ā</b>tum, <i>[to love]</i>'],
            ['1st (inf. in <b>āre</b>)', 'passive', 'AM<b>or</b>, <i>I am loved</i>', 'AM<b>ā</b>ris, <i>you are loved</i>', 'AM<b>ā</b>ri, <i>to be loved</i>', 'AM<b>ā</b>tus sum, <i>I have been loved</i>', '—'],
            ['2nd (inf. in <b>ēre</b>)', 'active', 'DELE<b>o</b>, <i>I destroy</i>', 'DEL<b>es</b>, <i>you destroy</i>', 'DEL<b>ē</b>re, <i>to destroy</i>', 'DEL<b>ē</b>vi, <i>I have destroyed</i>', 'DEL<b>ē</b>tum, <i>[to destroy]</i>'],
            ['2nd (inf. in <b>ēre</b>)', 'passive', 'DELE<b>or</b>, <i>I am destroyed</i>', 'DEL<b>ē</b>ris, <i>you are destroyed</i>', 'DEL<b>ē</b>ri, <i>to be destroyed</i>', 'DEL<b>ē</b>tus sum, <i>I have been destroyed</i>', '—'],
            ['3rd (inf. in <b>ĕre</b>)', 'active', 'LEG<b>o</b>, <i>I read</i>', 'LEG<b>is</b>, <i>you read</i>', 'LEG<b>ĕ</b>re, <i>to read</i>', 'LEG<b>i</b>, <i>I have read</i>', 'LEC<b>tum</b>, <i>[to read]</i>'],
            ['3rd (inf. in <b>ĕre</b>)', 'passive', 'LEG<b>or</b>, <i>I am read</i>', 'LEG<b>ĕ</b>ris, <i>you are read</i>', 'LEG<b>i</b>, <i>to be read</i>', 'LEC<b>tus</b> sum, <i>I have been read</i>', '—'],
            ['3rd mixed (inf. in <b>ĕre</b>)', 'active', 'CAP<b>ĭo</b>, <i>I take</i>', 'CAP<b>is</b>, <i>you take</i>', 'CAP<b>ĕ</b>re, <i>to take</i>', 'CEP<b>i</b>, <i>I have taken</i>', 'CAP<b>tum</b>, <i>[to take]</i>'],
            ['3rd mixed (inf. in <b>ĕre</b>)', 'passive', 'CAP<b>ĭor</b>, <i>I am taken</i>', 'CAP<b>ĕ</b>ris, <i>you are taken</i>', 'CAP<b>i</b>, <i>to be taken</i>', 'CAP<b>tus</b> sum, <i>I have been taken</i>', '—'],
            ['4th (inf. in <b>īre</b>)', 'active', 'AUD<b>io</b>, <i>I hear</i>', 'AUD<b>is</b>, <i>you hear</i>', 'AUD<b>ī</b>re, <i>to hear</i>', 'AUD<b>ī</b>vi, <i>I have heard</i>', 'AUD<b>ī</b>tum, <i>[to hear]</i>'],
            ['4th (inf. in <b>īre</b>)', 'passive', 'AUD<b>ior</b>, <i>I am heard</i>', 'AUD<b>ī</b>ris, <i>you are heard</i>', 'AUD<b>ī</b>ri, <i>to be heard</i>', 'AUD<b>ī</b>tus sum, <i>I have been heard</i>', '—'],
          ],
          colWidths: [1.1, 0.75, 1.15, 1.15, 1.1, 1.25, 1.0],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'The <b>present</b>, the <b>perfect</b>, and the <b>supine</b> are called <i>principal parts</i>, because from their forms one can derive those of all the other tenses.',
      },
    ],
  },
  // 1° Active Voice (§§ 22-28)
  {
    id: 'sec-22',
    numeral: '§ 22',
    title: 'Active Voice — Indicative',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'subheading',
        text: '<i>a) Present series (Infectum).</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense / Person', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Pres. sg. 1', 'AM<b>o</b>', 'DELE<b>o</b>', 'LEG<b>o</b>', 'CAP<b>ĭo</b>', 'AUD<b>ĭo</b>'],
            ['Pres. sg. 2', 'AM<b>as</b>', 'DEL<b>es</b>', 'LEG<b>is</b>', 'CAP<b>is</b>', 'AUD<b>is</b>'],
            ['Pres. sg. 3', 'AM<b>at</b>', 'DEL<b>et</b>', 'LEG<b>it</b>', 'CAP<b>it</b>', 'AUD<b>it</b>'],
            ['Pres. pl. 1', 'AM<b>āmus</b>', 'DEL<b>ēmus</b>', 'LEG<b>ĭmus</b>', 'CAP<b>ĭmus</b>', 'AUD<b>īmus</b>'],
            ['Pres. pl. 2', 'AM<b>ātis</b>', 'DEL<b>ētis</b>', 'LEG<b>ĭtis</b>', 'CAP<b>ĭtis</b>', 'AUD<b>ītis</b>'],
            ['Pres. pl. 3', 'AM<b>ant</b>', 'DEL<b>ent</b>', 'LEG<b>unt</b>', 'CAP<b>ĭunt</b>', 'AUD<b>ĭunt</b>'],
            ['Impf. sg. 1', 'AM<b>ābam</b>', 'DEL<b>ēbam</b>', 'LEG<b>ēbam</b>', 'CAP<b>ĭēbam</b>', 'AUD<b>ĭēbam</b>'],
            ['Impf. sg. 2', 'AM<b>ābas</b>', 'DEL<b>ēbas</b>', 'LEG<b>ēbas</b>', 'CAP<b>ĭēbas</b>', 'AUD<b>ĭēbas</b>'],
            ['Impf. 3–pl.', 'AM<b>ābat</b>, etc., acc. to table 20 B (AM<b>ābāmus</b>,... AM<b>ābant</b>)', '—', '—', '—', '—'],
            ['Fut. sg. 1', 'AM<b>ābo</b>', 'DEL<b>ēbo</b>', 'LEG<b>am</b>', 'CAP<b>ĭam</b>', 'AUD<b>ĭam</b>'],
            ['Fut. sg. 2', 'AM<b>ābis</b>', 'DEL<b>ēbis</b>', 'LEG<b>es</b>', 'CAP<b>ĭes</b>', 'AUD<b>ĭes</b>'],
            ['Fut. sg. 3', 'AM<b>ābit</b>', 'DEL<b>ēbit</b>', 'LEG<b>et</b>', 'CAP<b>ĭet</b>', 'AUD<b>ĭet</b>'],
            ['Fut. pl. 1', 'AM<b>ābĭmus</b>', 'DEL<b>ēbĭmus</b>', 'LEG<b>ēmus</b>', 'CAP<b>ĭēmus</b>', 'AUD<b>ĭēmus</b>'],
            ['Fut. pl. 2', 'AM<b>ābĭtis</b>', 'DEL<b>ēbĭtis</b>', 'LEG<b>ētis</b>', 'CAP<b>ĭētis</b>', 'AUD<b>ĭētis</b>'],
            ['Fut. pl. 3', 'AM<b>ābunt</b>', 'DEL<b>ēbunt</b>', 'LEG<b>ent</b>', 'CAP<b>ĭent</b>', 'AUD<b>ĭent</b>'],
          ],
          colWidths: [1.05, 1.0, 1.0, 1.0, 1.05, 1.05],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>b) Perfect series (Perfectum).</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense / Person', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Perf. sg. 1', 'AM<b>āvi</b>', 'DEL<b>ēvi</b>', 'LEG<b>i</b>', 'CEP<b>i</b>', 'AUD<b>īvi</b>'],
            ['Perf. sg. 2', 'AM<b>āvistī</b>', 'DEL<b>ēvistī</b>', 'LEG<b>istī</b>', 'CEP<b>istī</b>', 'AUD<b>īvistī</b>'],
            ['Perf. sg. 3', 'AM<b>āvit</b>', 'DEL<b>ēvit</b>', 'LEG<b>it</b>', 'CEP<b>it</b>', 'AUD<b>īvit</b>'],
            ['Perf. pl. 1', 'AM<b>āvĭmus</b>', 'DEL<b>ēvĭmus</b>', 'LEG<b>ĭmus</b>', 'CEP<b>ĭmus</b>', 'AUD<b>īvĭmus</b>'],
            ['Perf. pl. 2', 'AM<b>āvistis</b>', 'DEL<b>ēvistis</b>', 'LEG<b>istis</b>', 'CEP<b>istis</b>', 'AUD<b>īvistis</b>'],
            ['Perf. pl. 3', 'AM<b>āvērunt</b> (— <b>ēre</b>)', 'DEL<b>ēvērunt</b> (— <b>ēre</b>)', 'LEG<b>ērunt</b> (— <b>ēre</b>)', 'CEP<b>ērunt</b> (— <b>ēre</b>)', 'AUD<b>īvērunt</b> (— <b>ēre</b>)'],
            ['Plupf. sg. 1', 'AM<b>āvĕram</b>', 'DEL<b>ēvĕram</b>', 'LEG<b>ĕram</b>', 'CEP<b>ĕram</b>', 'AUD<b>īvĕram</b>'],
            ['Plupf. sg. 2', 'AM<b>āvĕras</b>', 'DEL<b>ēvĕras</b>', 'LEG<b>ĕras</b>', 'CEP<b>ĕras</b>', 'AUD<b>īvĕras</b>'],
            ['Plupf. 3–pl.', 'AM<b>āvĕrat</b>, etc., acc. to table 20 B (AM<b>āvĕrāmus</b>,... AM<b>āvĕrant</b>)', '—', '—', '—', '—'],
            ['Fut. pf. sg. 1', 'AM<b>āvĕro</b>', 'DEL<b>ēvĕro</b>', 'LEG<b>ĕro</b>', 'CEP<b>ĕro</b>', 'AUD<b>īvĕro</b>'],
            ['Fut. pf. sg. 2', 'AM<b>āvĕris</b>', 'DEL<b>ēvĕris</b>', 'LEG<b>ĕris</b>', 'CEP<b>ĕris</b>', 'AUD<b>īvĕris</b>'],
            ['Fut. pf. 3–pl.', 'AM<b>āvĕrit</b>, etc., acc. to table 20 B (AM<b>āvĕrĭmus</b>,... AM<b>āvĕrint</b>)', '—', '—', '—', '—'],
          ],
          colWidths: [1.05, 1.0, 1.0, 1.0, 1.0, 1.05],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'This table and those that follow are very simple: you see that the five conjugations differ from one another only by one or more connecting letters, <i>except in the future</i>, where there is a great difference between 1 and 2 on the one hand, and 3, 3M, and 4 on the other.',
      },
      {
        type: 'paragraph',
        text: 'Note also that the connecting letters of the <i>perfect</i> may vary considerably, even among verbs of the same conjugation: cf. Rev. & Notes 63, 2.',
      },
      {
        type: 'paragraph',
        text: '<b><i>For the meaning and use of the tenses, refer to paragraphs 68 and 69.</i></b>',
      },
    ],
  },
  {
    id: 'sec-23',
    numeral: '§ 23',
    title: 'Active Voice — Subjunctive',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Present (1)', 'AM<b>em</b>', 'DEL<b>ĕam</b>', 'LEG<b>am</b>', 'CAP<b>ĭam</b>', 'AUD<b>ĭam</b>'],
            ['Present (2)', 'AM<b>es</b>', 'DEL<b>ĕas</b>', 'LEG<b>as</b>', 'CAP<b>ĭas</b>', 'AUD<b>ĭas</b>'],
            ['Pres. 3–pl.', 'etc., according to table 20 B (...AM<b>ēmus</b>,... DEL<b>ĕāmus</b>, etc.)', '—', '—', '—', '—'],
            ['Impf.', 'AM<b>ārem</b> etc.', 'DEL<b>ērem</b>', 'LEG<b>ĕrem</b>', 'CAP<b>ĕrem</b>', 'AUD<b>īrem</b>'],
            ['Perfect', 'AM<b>āvĕrim</b> etc.', 'DEL<b>ēvĕrim</b>', 'LEG<b>ĕrim</b>', 'CEP<b>ĕrim</b>', 'AUD<b>īvĕrim</b>'],
            ['Pluperfect', 'AM<b>āvissem</b> etc.', 'DEL<b>ēvissem</b>', 'LEG<b>issem</b>', 'CEP<b>issem</b>', 'AUD<b>īvissem</b>'],
          ],
          colWidths: [1.0, 1.0, 1.0, 1.0, 1.0, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-24',
    numeral: '§ 24',
    title: 'Active Voice — Imperative',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense / Person', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Pres. 2nd sg.', 'AM<b>a</b>', 'DEL<b>e</b>', 'LEG<b>e</b>', 'CAP<b>e</b>', 'AUD<b>i</b>'],
            ['Pres. 2nd pl.', 'AM<b>āte</b>', 'DEL<b>ēte</b>', 'LEG<b>ĭte</b>', 'CAP<b>ĭte</b>', 'AUD<b>īte</b>'],
            ['Fut. 2nd sg.', 'AM<b>āto</b>', 'DEL<b>ēto</b>', 'LEG<b>ĭto</b>', 'CAP<b>ĭto</b>', 'AUD<b>īto</b>'],
            ['Fut. 2nd pl.', 'AM<b>ātōte</b>', 'DEL<b>ētōte</b>', 'LEG<b>ĭtōte</b>', 'CAP<b>ĭtōte</b>', 'AUD<b>ītōte</b>'],
            ['Fut. 3rd pl.', 'AM<b>anto</b>', 'DEL<b>ento</b>', 'LEG<b>unto</b>', 'CAP<b>ĭunto</b>', 'AUD<b>ĭunto</b>'],
          ],
          colWidths: [1.05, 0.95, 0.95, 0.95, 1.0, 1.0],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-25',
    numeral: '§ 25',
    title: 'Active Voice — Infinitive',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Present', 'AM<b>āre</b>', 'DEL<b>ēre</b>', 'LEG<b>ĕre</b>', 'CAP<b>ĕre</b>', 'AUD<b>īre</b>'],
            ['Perfect', 'AM<b>āvisse</b>', 'DEL<b>ēvisse</b>', 'LEG<b>isse</b>', 'CEP<b>isse</b>', 'AUD<b>īvisse</b>'],
            ['Future', 'AM<b>ātūrum esse</b>', 'DEL<b>ētūrum esse</b>', 'LEC<b>tūrum esse</b>', 'CAP<b>tūrum esse</b>', 'AUD<b>ītūrum esse</b>'],
          ],
          colWidths: [0.9, 1.05, 1.05, 1.05, 1.05, 1.05],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: '(AM<b>āturam</b> if the subject is feminine..., DEL<b>ēturam</b>, etc.)',
      },
    ],
  },
  {
    id: 'sec-26',
    numeral: '§ 26',
    title: 'Active Voice — Participle',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Present', 'AM<b>ans, antis</b>', 'DEL<b>ens, entis</b>', 'LEG<b>ens, entis</b>', 'CAP<b>ĭens, entis</b>', 'AUD<b>ĭens, entis</b>'],
            ['Future', 'AM<b>ātūrus, a, um</b>', 'DEL<b>ētūrus, a, um</b>', 'LEC<b>tūrus, a, um</b>', 'CAP<b>tūrus, a, um</b>', 'AUD<b>ītūrus, a, um</b>'],
          ],
          colWidths: [0.9, 1.05, 1.05, 1.05, 1.05, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-27',
    numeral: '§ 27',
    title: 'Active Voice — Supine',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Acc.', 'AM<b>ātum</b>', 'DEL<b>ētum</b>', 'LEC<b>tum</b>', 'CAP<b>tum</b>', 'AUD<b>ītum</b>'],
            ['Abl.', 'AM<b>ātu</b>', 'DEL<b>ētu</b>', 'LEC<b>tu</b>', 'CAP<b>tu</b>', 'AUD<b>ītu</b>'],
          ],
          colWidths: [0.75, 1.0, 1.0, 1.0, 1.0, 1.0],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-28',
    numeral: '§ 28',
    title: 'Active Voice — Gerund',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 1° Active Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Case', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Acc.', 'AM<b>andum</b>', 'DEL<b>endum</b>', 'LEG<b>endum</b>', 'CAP<b>ĭendum</b>', 'AUD<b>ĭendum</b>'],
            ['Gen.', 'AM<b>andi</b>', 'DEL<b>endi</b>', 'LEG<b>endi</b>', 'CAP<b>ĭendi</b>', 'AUD<b>ĭendi</b>'],
            ['Dat., abl.', 'AM<b>ando</b>', 'DEL<b>endo</b>', 'LEG<b>endo</b>', 'CAP<b>ĭendo</b>', 'AUD<b>ĭendo</b>'],
          ],
          colWidths: [0.85, 1.0, 1.0, 1.05, 1.1, 1.1],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: '<b><i>For the meaning and use of the tenses, refer to paragraphs 68 and 69.</i></b>',
      },
    ],
  },

  // 2° Passive Voice (§§ 29-34)
  {
    id: 'sec-29',
    numeral: '§ 29',
    title: 'Passive Voice — Indicative',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense / Person', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Pres. sg. 1', 'AM<b>or</b>', 'DEL<b>ĕor</b>', 'LEG<b>or</b>', 'CAP<b>ĭor</b>', 'AUD<b>ĭor</b>'],
            ['Pres. sg. 2', 'AM<b>āris</b>', 'DEL<b>ēris</b>', 'LEG<b>ĕris</b>', 'CAP<b>ĕris</b>', 'AUD<b>īris</b>'],
            ['Pres. sg. 3', 'AM<b>ātur</b>', 'DEL<b>ētur</b>', 'LEG<b>ĭtur</b>', 'CAP<b>ĭtur</b>', 'AUD<b>ītur</b>'],
            ['Pres. pl. 1', 'AM<b>āmur</b>', 'DEL<b>ēmur</b>', 'LEG<b>ĭmur</b>', 'CAP<b>ĭmur</b>', 'AUD<b>īmur</b>'],
            ['Pres. pl. 2', 'AM<b>āmĭni</b>', 'DEL<b>ēmĭni</b>', 'LEG<b>imĭni</b>', 'CAP<b>imĭni</b>', 'AUD<b>īmĭni</b>'],
            ['Pres. pl. 3', 'AM<b>antur</b>', 'DEL<b>entur</b>', 'LEG<b>untur</b>', 'CAP<b>ĭuntur</b>', 'AUD<b>ĭuntur</b>'],
            ['Impf. sg. 1', 'AM<b>ābar</b>', 'DEL<b>ēbar</b>', 'LEG<b>ēbar</b>', 'CAP<b>ĭēbar</b>', 'AUD<b>ĭēbar</b>'],
            ['Impf. sg. 2', 'AM<b>ābāris</b>', 'DEL<b>ēbāris</b>', 'LEG<b>ēbāris</b>', 'CAP<b>ĭēbāris</b>', 'AUD<b>ĭēbāris</b>'],
            ['Impf. 3–pl.', 'AM<b>ābātur</b>, etc., acc. to table 20 C (AM<b>ābāmur</b>... AM<b>ābantur</b>)', '—', '—', '—', '—'],
            ['Fut. sg. 1', 'AM<b>ābor</b>', 'DEL<b>ēbor</b>', 'LEG<b>ar</b>', 'CAP<b>ĭar</b>', 'AUD<b>ĭar</b>'],
            ['Fut. sg. 2', 'AM<b>ābĕris</b>', 'DEL<b>ēbĕris</b>', 'LEG<b>ēris</b>', 'CAP<b>ĭēris</b>', 'AUD<b>ĭēris</b>'],
            ['Fut. sg. 3', 'AM<b>ābĭtur</b>', 'DEL<b>ēbĭtur</b>', 'LEG<b>ētur</b>', 'CAP<b>ĭētur</b>', 'AUD<b>ĭētur</b>'],
            ['Fut. pl. 1', 'AM<b>ābĭmur</b>', 'DEL<b>ēbĭmur</b>', 'LEG<b>ēmur</b>', 'CAP<b>ĭēmur</b>', 'AUD<b>ĭēmur</b>'],
            ['Fut. pl. 2', 'AM<b>ābimĭni</b>', 'DEL<b>ēbimĭni</b>', 'LEG<b>emĭni</b>', 'CAP<b>ĭemĭni</b>', 'AUD<b>ĭemĭni</b>'],
            ['Fut. pl. 3', 'AM<b>ābuntur</b>', 'DEL<b>ēbuntur</b>', 'LEG<b>entur</b>', 'CAP<b>ĭentur</b>', 'AUD<b>ĭentur</b>'],
            ['Perfect', 'AM<b>ātus sum</b>', 'DEL<b>ētus sum</b>', 'LEC<b>tus sum</b>', 'CAP<b>tus sum</b>', 'AUD<b>ītus sum</b>'],
            ['Pluperfect', 'AM<b>ātus eram</b>', 'DEL<b>ētus eram</b>', 'LEC<b>tus eram</b>', 'CAP<b>tus eram</b>', 'AUD<b>ītus eram</b>'],
            ['Future perf.', 'AM<b>ātus ero</b>', 'DEL<b>ētus ero</b>', 'LEC<b>tus ero</b>', 'CAP<b>tus ero</b>', 'AUD<b>ītus ero</b>'],
          ],
          colWidths: [1.05, 1.0, 1.0, 1.0, 1.05, 1.05],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'Perfect: AM<b>ātus es</b>, etc., referring to paragraph 36 where you will find the conjugation of the verb <b>esse</b>, of which <b>sum</b> is the present. Do not forget that AM<b>ātus, a, um</b>, DEL<b>ētus, a, um</b>, etc., agree in <i>gender</i> and <i>number</i> with the subject.<br/>Pluperfect: continues as above; <b>eram</b>, imperfect indicative of <b>esse</b> (cf. § 36).<br/>Future perfect: etc., <b>ero</b>, future indicative of <b>esse</b> (cf. § 36).',
      },
    ],
  },
  {
    id: 'sec-30',
    numeral: '§ 30',
    title: 'Passive Voice — Subjunctive',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Pres. sg. 1', 'AM<b>er</b>', 'DEL<b>ĕar</b>', 'LEG<b>ar</b>', 'CAP<b>ĭar</b>', 'AUD<b>ĭar</b>'],
            ['Pres. sg. 2', 'AM<b>ēris</b>', 'DEL<b>ĕāris</b>', 'LEG<b>āris</b>', 'CAP<b>ĭāris</b>', 'AUD<b>ĭāris</b>'],
            ['Pres. 3–pl.', 'AM<b>ētur</b>, etc., according to table 20 C.', '—', '—', '—', '—'],
            ['Impf.', 'AM<b>ārer</b>', 'DEL<b>ērer</b>', 'LEG<b>ĕrer</b>', 'CAP<b>ĕrer</b>', 'AUD<b>īrer</b>'],
            ['Perfect', 'AM<b>ātus sim</b>', 'DEL<b>ētus sim</b>', 'LEC<b>tus sim</b>', 'CAP<b>tus sim</b>', 'AUD<b>ītus sim</b>'],
            ['Pluperfect', 'AM<b>ātus essem</b>', 'DEL<b>ētus essem</b>', 'LEC<b>tus essem</b>', 'CAP<b>tus essem</b>', 'AUD<b>ītus essem</b>'],
          ],
          colWidths: [1.0, 1.0, 1.0, 1.0, 1.05, 1.05],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'Imperfect: etc., according to table 20 C. — Perfect: etc., <b>sim</b>, present subjunctive of <b>esse</b> (cf. § 36). — Pluperfect: etc., <b>essem</b>, imperfect subjunctive of <b>esse</b> (cf. § 36).',
      },
    ],
  },
  {
    id: 'sec-31',
    numeral: '§ 31',
    title: 'Passive Voice — Imperative',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Pres. 2nd p.', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['sg.', 'AM<b>āre</b>', 'DEL<b>ēre</b>', 'LEG<b>ĕre</b>', 'CAP<b>ĕre</b>', 'AUD<b>īre</b>'],
            ['pl.', 'AM<b>āmĭni</b>', 'DEL<b>ēmĭni</b>', 'LEG<b>ĭmĭni</b>', 'CAP<b>ĭmĭni</b>', 'AUD<b>īmĭni</b>'],
          ],
          colWidths: [0.95, 1.0, 1.0, 1.0, 1.0, 1.0],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-32',
    numeral: '§ 32',
    title: 'Passive Voice — Infinitive',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Present', 'AM<b>āri</b>', 'DEL<b>ēri</b>', 'LEG<b>i</b>', 'CAP<b>i</b>', 'AUD<b>īri</b>'],
            ['Perfect', 'AM<b>ātus esse</b>', 'DEL<b>ētus esse</b>', 'LEC<b>tus esse</b>', 'CAP<b>tus esse</b>', 'AUD<b>ītus esse</b>'],
            ['Future', 'AM<b>ātum iri</b>', 'DEL<b>ētum iri</b>', 'LEC<b>tum iri</b>', 'CAP<b>tum iri</b>', 'AUD<b>ītum iri</b>'],
          ],
          colWidths: [0.9, 1.05, 1.05, 1.0, 1.0, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-33',
    numeral: '§ 33',
    title: 'Passive Voice — Participle',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Tense', '1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['Perfect', 'AM<b>ātus, a, um</b>', 'DĒL<b>ētus, a, um</b>', 'LEC<b>tus, a, um</b>', 'CAP<b>tus, a, um</b>', 'AUD<b>ītus, a, um</b>'],
          ],
          colWidths: [0.9, 1.05, 1.05, 1.0, 1.0, 1.05],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-34',
    numeral: '§ 34',
    title: 'Passive Voice — Verbal Adjective (Gerundive)',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 2° Passive Voice',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['1st conj.', '2nd conj.', '3rd conj.', '3rd mixed', '4th conj.'],
          rows: [
            ['AM<b>andus, a, um</b>', 'DEL<b>endus, a, um</b>', 'LEG<b>endus, a, um</b>', 'CAP<b>ĭendus, a, um</b>', 'AUD<b>ĭendus, a, um</b>'],
          ],
          colWidths: [1.0, 1.0, 1.0, 1.05, 1.05],
          compact: true,
        },
      },
    ],
  },

  // 3° Deponent Voice (§ 35)
  {
    id: 'sec-35',
    numeral: '§ 35',
    title: 'Deponent Voice',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 3° Deponent Voice',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>Deponent</b> verbs are conjugated according to the forms of the passive voice, but have an <i>active</i>, generally <i>intransitive</i> meaning.<br/>One finds the same five types of conjugations as above. Examples:',
      },
      {
        type: 'table',
        table: {
          headers: [
            'Conj.',
            'Pres. Ind. 1st p.',
            'Pres. Ind. 2nd p.',
            'Pres. Inf.',
            'Perf. Ind.',
            'Conjugated like',
          ],
          rows: [
            ['1st', 'IM<b>ĭ</b>Tor, <i>I imitate</i>', 'IMIT<b>ā</b>ris', 'IMIT<b>ā</b>ri', 'IMIT<b>ātus sum</b>', 'AM<b>ā</b>ri'],
            ['2nd', 'VER<b>ĕ</b>or, <i>I fear</i>', 'VER<b>ē</b>ris', 'VER<b>ē</b>ri', 'VER<b>ĭtus sum</b>', 'DĒL<b>ē</b>ri'],
            ['3rd', 'LOQU<b>or</b>, <i>I speak</i>', 'LOQU<b>ĕ</b>ris', 'LOQU<b>i</b>', 'LOC<b>ūtus sum</b>', 'LEG<b>i</b>'],
            ['3rd mixed', 'PAT<b>ĭ</b>or, <i>I suffer</i>', 'PAT<b>ĕ</b>ris', 'PAT<b>i</b>', 'PAS<b>sus sum</b>', 'CAP<b>i</b>'],
            ['4th', 'PART<b>ĭ</b>or, <i>I share</i>', 'PART<b>ī</b>ris', 'PART<b>ī</b>ri', 'PART<b>ītus sum</b>', 'AUD<b>ī</b>ri'],
          ],
          colWidths: [0.85, 1.25, 1.0, 0.95, 1.15, 1.0],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'Deponent verbs possess not only all the moods and tenses of the passive voice, but also:<br/>— <i>the present participle:</i> IM<b>ĭ</b>T<b>ans</b>, VER<b>ens</b>, LOQU<b>ens</b>, PAT<b>ĭens</b>, PART<b>ĭens</b>;<br/>— <i>the future participle:</i> IMIT<b>ātūrus</b>, VER<b>ĭtūrus</b>, LOC<b>ūtūrus</b>, PAS<b>sūrus</b>, PART<b>ītūrus</b>;<br/>— <i>the gerund</i> (same form as the verbal adjective: IMIT<b>ā</b>ndum, IMIT<b>ā</b>ndo,... etc.);<br/>— <i>the supine</i> (form derived from that of the participle: IMIT<b>ā</b>tum, IMIT<b>ā</b>tu,... etc.).',
      },
      {
        type: 'note',
        text: 'N.B. — The future infinitive (as well as the present and future participles) has a form similar to that of the active conjugation: <b>imitaturum esse</b>, etc.',
      },
      {
        type: 'paragraph',
        text: 'All these forms, except the verbal adjective, have an active sense:<br/>— IM<b>ĭ</b>T<b>ans, antis</b>, <i>imitating</i>; IMIT<b>Ā</b>T<b>us</b>, <i>having imitated</i>;<br/>— IMIT<b>Ā</b>T<b>ūrus, a, um</b>, <i>about to imitate</i>;<br/>— IMIT<b>ANDUM, IMITANDI, IMITANDO</b>, <i>for imitating, of imitating, by imitating</i>;<br/>— IMIT<b>Ā</b>T<b>um</b>, <i>[to] imitate</i>;<br/>— but IMIT<b>ANDUS, a, um</b>, <i>to be imitated (which must be imitated)</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — The ablative of the supine may be considered passive: DIFFICILIS IMITĀTU, <i>difficult to imitate</i> = <i>difficult to be imitated</i>.',
      },
    ],
  },

  // 4° Irregular Verbs (§§ 36-41)
  {
    id: 'sec-36',
    numeral: '§ 36',
    title: 'Irregular Verb ESSE, to be',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'subheading',
        text: '<i>Indicative:</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense', 'Forms'],
          rows: [
            ['Present, <i>I am</i>.....', 'SUM, ES, EST, SUMUS, ESTIS, SUNT.'],
            ['Imperfect, <i>I was</i>.....', 'ERAM, ERAS, ER<b>at</b>, ER<b>āmus</b>, ER<b>ātis</b>, ERANT.'],
            ['Future, <i>I shall be</i>.....', 'ERO, ERIS, ERIT, ER<b>ĭmus</b>, ER<b>ĭtis</b>, ERUNT.'],
            ['Perfect, <i>I have been</i>.....', 'FUI FU<b>isti</b>, etc., acc. to table 20 A.'],
            ['Pluperfect, <i>I had been</i>.....', 'FU<b>ĕ</b>RAM, etc., acc. to table 20 B.'],
            ['Future perf., <i>I shall have been</i>.', 'FU<b>ĕ</b>RO, FU<b>ĕ</b>RIS, FU<b>ĕrĭt</b>, FUER<b>ĭmus</b>, FUER<b>ĭtis</b>, FU<b>ĕrĭnt</b>.'],
          ],
          colWidths: [1.5, 2.8],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>Subjunctive:</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense', 'Forms'],
          rows: [
            ['Present, <i>that I be</i>.....', 'SIM, <b>sis</b>, etc., acc. to 20 B.'],
            ['Imperfect, <i>that I were</i>.....', 'ES<b>sem</b>, etc., acc. to 20 B.'],
            ['Perfect, <i>that I have been</i>.....', 'FU<b>ĕrĭm</b>, etc., acc. to 20 B.'],
            ['Pluperfect, <i>that I had been</i>...', 'FUISSEM, etc., acc. to 20 B.'],
          ],
          colWidths: [1.5, 2.8],
          compact: true,
        },
      },
      {
        type: 'subheading',
        text: '<i>Imperative, Participle & Infinitive:</i>',
      },
      {
        type: 'table',
        table: {
          headers: ['Mood / Form', 'Forms'],
          rows: [
            ['Imp. Present.....', 'ES, <i>be! (sg.)</i>; ESTE, <i>be! (pl.)</i>.'],
            ['Imp. Future.....', 'ESTO, <i>be!</i>; ESTŌTE, <i>be! (pl.)</i>; SUNTO, <i>let them be (in the future)</i>.'],
            ['Participle Present.....', '(lacking).'],
            ['Participle Future.....', 'FUT<b>ūr</b>us, <b>a, um</b>, <i>about/destined to be</i>.'],
            ['Infinitive Present.....', 'ESSE.'],
            ['Infinitive Future.....', 'FORE or FUT<b>ū</b>rum (ram) <b>esse</b>.'],
          ],
          colWidths: [1.5, 2.8],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'Like <b>esse</b> are conjugated:<br/>ADESSE, <i>to be present</i>; ABESSE, <i>to be absent</i>; DEESSE, <i>to lack</i>; OBESSE, <i>to harm</i>; SUPERESSE, <i>to remain, survive</i>; POSSE, <i>to be able</i> and PRODESSE, <i>to be useful</i>; these last two present a few irregularities:',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense', 'POSSE / PRODESSE'],
          rows: [
            ['Present indicative.....', 'POSSUM, POTES, POTEST, POSS<b>ŭ</b>MUS, POTESTIS, POSSUNT.<br/>PROSUM, PRODES, PRODEST, PROS<b>ŭ</b>MUS, PRODESTIS, PROSUNT.'],
            ['Imperfect indicative.....', 'POT<b>ĕ</b>RAM, etc. — PROD<b>ĕ</b>RAM, etc.'],
            ['Future indicative.....', 'POT<b>ĕ</b>RO, etc. — PROD<b>ĕ</b>RO, etc.'],
            ['Perfect series.....', 'POTUI, POTU<b>ĕ</b>RAM, etc. — PROFUI, PROFU<b>ĕ</b>RAM, etc.'],
          ],
          colWidths: [1.4, 3.0],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-37',
    numeral: '§ 37',
    title: 'Verb FERRE, to carry',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Mood / Tense', 'ACTIVE VOICE', 'PASSIVE VOICE'],
          rows: [
            ['Indicative pres. sg.', 'FERO, FERS, FERt', 'FEROR, FER<b>r</b>is, FERtur'],
            ['Indicative pres. pl.', 'FER<b>ĭ</b>mus, FERt<b>is</b>, FERunt', 'FER<b>ĭ</b>mur, FER<b>i</b>mini, FERuntur'],
            ['Indicative impf.', 'FERĒBam, FERĒBas, etc.', 'FERĒBar, FERĒBāris, etc.'],
            ['Indicative fut.', 'FERam, FERes, etc.', 'FERar, FERēris, etc.'],
            ['Subjunctive pres.', 'FERam, FERas, etc.', 'FERar, FERāris'],
            ['Subjunctive impf.', 'FERrem, FERres', 'FERrer, FERrēris'],
            ['Imperative pres.', 'FER, FERte', 'FERre, FERimini'],
            ['Imperative fut.', 'FERTO, FERTōte', '(lacking)'],
            ['Infinitive pres.', 'FERre', 'FERri'],
            ['Participle pres.', 'FER<b>ens, entis</b>', '—'],
            ['Gerund', 'FER<b>endum</b>, etc.', '—'],
            ['Verbal adjective', '—', 'FER<b>endus, a, um</b>'],
          ],
          colWidths: [1.25, 1.6, 1.6],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'The supine <b>latum</b> gives the future participle <b>latūrus</b>.<br/>The perfect indicative <b>tuli</b>, <b>tulisti</b>, etc., serves as model for the perfect series, which is regular: TUL<b>ĕ</b>RA<i>m</i>,... TUL<b>ĕ</b>RO, subj. TUL<b>ĕrĭ</b><i>m</i>,... TULISSEM...<br/>The supine series (passive) is regular: Ind. pf. <b>latus sum</b>; Plupf. <b>latus eram</b>; Subj. <b>latus sim</b>, <b>latus essem</b>.',
      },
      {
        type: 'note',
        text: 'N.B. — <i>Ferre</i> has many compounds that follow the same conjugation.',
      },
    ],
  },
  {
    id: 'sec-38',
    numeral: '§ 38',
    title: 'Verbs VELLE, to wish; NOLLE, not to wish; MALLE, to prefer',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Mood / Tense', 'VELLE', 'NOLLE', 'MALLE'],
          rows: [
            ['Indicative pres. sg.', 'VOLO, VIS, VULT', 'NOLO, NON VIS, NON VULT', 'MALO, MAVIS, MAVULT'],
            ['Indicative pres. pl.', 'VOL<b>ŭ</b>MUS, VULTIS, VOLUNT', 'NOL<b>ŭ</b>MUS, NON VULTIS, NOLUNT', 'MAL<b>ŭ</b>MUS, MAV<b>ū</b>LTIS, MALUNT'],
            ['Indicative impf.', 'VOLĒBAM', 'NOLĒBAM', 'MALĒBa<i>m</i>'],
            ['Indicative fut.', 'VOLa<i>m</i>, VOLes', 'NOLam, NOLes', 'MALam, MALes'],
            ['Subjunctive pres.', 'VELi<i>m</i>', 'NOLi<i>m</i>', 'MALi<i>m</i>'],
            ['Subjunctive impf.', 'VELle<i>m</i>', 'NOLle<i>m</i>', 'MALle<i>m</i>'],
            ['Imperative pres.', '(lacking)', 'NOLI, NOLĪTE', '(lacking)'],
            ['Imperative fut.', '(lacking)', 'NOLĪTO, NOLĪTŌTE, NOLUNTO', '(lacking)'],
            ['Participle pres.', 'VOLENS', 'NOLENS', '(lacking)'],
            ['Indicative perf.', 'VOLUI', 'NOLUI', 'MALUI'],
          ],
          colWidths: [1.15, 1.3, 1.55, 1.3],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: 'The perfect series is regular (VOLU<b>ĕ</b>RAM, VOLU<b>ĕ</b>RO, etc.).<br/>These verbs have neither gerund, nor supine, nor verbal adjective. Only VELLE and NOLLE have a (present) participle.',
      },
    ],
  },
  {
    id: 'sec-39',
    numeral: '§ 39',
    title: 'Verb IRE, to go',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Mood / Tense', 'Forms'],
          rows: [
            ['Indicative pres.', 'EO, IS, IT, IMUS, ITIS, EUNT'],
            ['Indicative impf.', 'IBAm, etc.'],
            ['Indicative fut.', 'IBO, IBIS..., IBunt'],
            ['Indicative perf.', '<b>ii (ivi)</b>, i<b>isti (isti)</b>, etc.'],
            ['Indicative plupf.', 'I<b>ĕ</b>RAM'],
            ['Indicative fut. pf.', 'I<b>ĕ</b>RO'],
            ['Subjunctive pres.', 'EAm'],
            ['Subjunctive impf.', 'IREm'],
            ['Subjunctive perf.', 'I<b>ĕ</b>RIm'],
            ['Subjunctive plupf.', '<b>īissem (issem)</b>'],
            ['Imperative pres.', 'I, ITE'],
            ['Imperative fut.', 'ITO, ITŌTE, EŪNTO'],
            ['Participle pres.', '<b>iens, euntis</b>'],
            ['Participle fut.', 'IT<b>ū</b>RUS, <b>a, um</b>'],
            ['Gerund', 'EUNDum, etc.'],
            ['Supine', '<b>itum / itu</b>'],
          ],
          colWidths: [1.4, 2.9],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: '<b>Ire</b> has many compounds that follow the same conjugation. Note those whose meaning is not obvious:<br/>INT<b>ĕ</b>R<b>ī</b>RE, <i>to die</i>; PER<b>ī</b>RE, <i>to perish</i>; VĒN<b>ī</b>RE, <i>to be for sale</i> (serves as passive of VEND<b>ĕ</b>RE, <i>to sell</i>, and must not be confused with V<b>ĕ</b>NĪRE, <i>to come</i>).',
      },
    ],
  },
  {
    id: 'sec-40',
    numeral: '§ 40',
    title: 'Other Irregular Verbs',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'paragraph',
        text: 'In addition to the very irregular verbs we have just seen, there also exist:',
      },
      {
        type: 'list',
        items: [
          '<b>defective</b> verbs, such as MEMINISSE, <i>to have kept in memory (remember)</i>; ODISSE, <i>to have taken a hatred to (hate)</i>, which possess only the perfect series; AIO, AIT, AIUNT (present), AIĒBAM, etc. (imperfect) and AIT, <i>he says/said</i> (perfect); likewise INQUAM, INQUIS, INQUIT, INQUIUNT (same meaning), future INQUIES, INQUIET, perfect INQUIT;',
          '<b>impersonal</b> verbs: NING<b>ĕ</b>RE, <i>to snow</i>; PLU<b>ĕ</b>RE, <i>to rain</i>; OPORTĒRE, <i>to be necessary</i>;',
          '<b>semi-passive</b> verbs, such as the compounds of FI<b>ĕ</b>RI, <i>to be made, become</i>, which serves as passive to FAC<b>ĕ</b>RE, <i>to make/do</i> (pres. ind.: FIO, FIS, FIT, FIMUS, FITIS, FIUNT; impf.: FIĒBAM; fut.: FIAM, FIES, etc.; pres. subj.: FIAM; impf. subj.: FI<b>ĕ</b>REM); whose perfect series has the passive form (perf. ind.: FACTUS SUM; plupf.: FACTUS ERAM, etc.).',
          '<b>semi-deponent</b> verbs, such as GAUDĒRE, <i>to rejoice</i>, whose perfect is GAVĪSUS SUM, ERAM, etc.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Note also the verb ED<b>ĕ</b>RE, <i>to eat</i>, which is conjugated regularly like LEG<b>ĕ</b>RE, but possesses in addition forms similar to those of ESSE, <i>to be</i> (the infinitive ESSE; the forms ES, EST, ESTIS in the pres. ind.; the impf. subj. ESSEM; and the forms ES, ESTE, fut. ESTO, ESTŌTE in the imperative).',
      },
    ],
  },
  {
    id: 'sec-41',
    numeral: '§ 41',
    title: 'Principal Parts of Important Irregular Verbs',
    part: 'First Part — Morphology',
    subpart: 'D. The Verb and Conjugation — 4° Irregular Verbs',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Pres. 1st & 2nd p.', 'Infinitive', 'Perfect Ind.', 'Supine', 'Notes (1)', 'Meaning'],
          rows: [
            ['ABEO, ABIS', 'ABĪRE', 'AB<b>ĭ</b>I (or IVI)', 'AB<b>ĭ</b>TUM', 'IR - 39', 'to go away'],
            ['ABSUM, ABES', 'ABESSE', 'AFUI', '—', 'IR - 36', 'to be absent'],
            ['ADEO, ADIS', 'ADĪRE', 'AD<b>ĭ</b>I (or IVI)', 'AD<b>ĭ</b>TUM', 'IR - 39', 'to go to (approach)'],
            ['ADSUM, ADES', 'ADESSE', 'ADFUI (AFFUI)', '—', 'IR - 36', 'to be present'],
            ['AFF<b>ĕ</b>RO, AFFERS', 'AFFERRE', 'ATT<b>ŭ</b>LI', 'ALL<b>ā</b>TUM', 'IR - 37', 'to bring'],
            ['AIO, AIS', '—', '—', '—', 'D - 40', 'I say'],
            ['ASSUEF<b>ĭ</b>O, ASSUEFIS', 'ASSUEFI<b>ĕ</b>RI', 'ASSUEFACTUS SUM', '—', 'SP - 40', 'to grow accustomed'],
            ['AUDEO, ES', 'AUD<b>ē</b>RE', 'AUSUS SUM', '—', 'SD - 40', 'to dare'],
            ['AUF<b>ĕ</b>RO, AUFERS', 'AUFERRE', 'ABST<b>ŭ</b>LI', 'ABL<b>ā</b>TUM', 'IR - 37', 'to carry off'],
            ['CALEF<b>ĭ</b>O, CALEFIS', 'CALEFI<b>ĕ</b>RI', 'CALEFACTUS SUM', '—', 'SP - 40', 'to be heated'],
            ['COEPI, COEPISTI', 'COEPISSE', 'COEPI', 'COEPTUM', 'D - 40', 'to begin'],
            ['CONF<b>ĕ</b>RO, CONFERS', 'CONFERRE', 'CONT<b>ŭ</b>LI', 'COLL<b>ā</b>TUM', 'IR - 37', 'to bring together'],
            ['CONFĪDO, CONFĪDIS', 'CONFĪD<b>ĕ</b>RE', 'CONFĪSUS SUM', '—', 'SD - 40', 'to trust in'],
            ['DECET (3rd pers.)', 'DEC<b>ē</b>RE', 'DECUIT (3rd pers.)', '—', 'IP - 40', 'to be fitting'],
            ['DEF<b>ĕ</b>RO, DEFERS', 'DEFERRE', 'DET<b>ŭ</b>LI', 'DEL<b>ā</b>TUM', 'IR - 37', 'to carry down / report'],
            ['DIFFĪDO, DIFFĪDIS', 'DIFFĪD<b>ĕ</b>RE', 'DIFFĪSUS SUM', '—', 'SD - 40', 'to distrust'],
            ['EDO, 1° EDIS / 2° ES', 'ED<b>ĕ</b>RE / ESSE', 'EDI', 'ESUM', '3rd conj. / IR - 40', 'to eat'],
            ['EFF<b>ĕ</b>RO, EFFERS', 'EFFERRE', 'EXT<b>ŭ</b>LI', 'EL<b>ā</b>TUM', 'IR - 37', 'to carry out'],
            ['EO, IS', 'ĪRE', 'IVI (or II)', 'ITUM', 'IR - 39', 'to go'],
            ['EXEO, EXIS', 'EXĪRE', 'EX<b>ĭ</b>I (IVI)', 'EX<b>ĭ</b>TUM', 'IR - 39', 'to go out'],
            ['FERO, FERS', 'FERRE', 'TULI', 'LATUM', 'IR - 37', 'to carry / bear'],
            ['FĪDO, FĪDIS', 'FĪD<b>ĕ</b>RE', 'FISUS SUM', '—', 'SD - 40', 'to trust'],
            ['FĪO, FIS', 'FI<b>ĕ</b>RI', 'FACTUS SUM', '—', 'SP - 40', 'to be made, become'],
            ['GAUDEO, GAUDES', 'GAUD<b>ē</b>RE', 'GAVĪSUS SUM', '—', 'SD - 40', 'to rejoice'],
            ['INEO, INIS', 'INĪRE', 'IN<b>ĭ</b>I (INĪVI)', 'IN<b>ĭ</b>TUM', 'IR - 39', 'to enter into...'],
            ['INF<b>ĕ</b>RO, INFERS', 'INFERRE', 'INT<b>ŭ</b>LI', 'ILL<b>ā</b>TUM', 'IR - 37', 'to carry into'],
            ['INQUAM, INQUIS', '—', 'INQUIT', '—', 'D - 40', 'I say'],
            ['INSUM, INES', 'INESSE', 'INFUI', '—', 'IR - 36', 'to be in'],
            ['INTEREO, INTERIS', 'INTERĪRE', 'INTER<b>ĭ</b>I', 'INTER<b>ĭ</b>TUM', 'IR - 39', 'to die'],
            ['LIBET', 'LIB<b>ē</b>RE', 'LIBUIT / LIBITUM EST', '—', 'IP - 40', 'it pleases'],
            ['LICET', 'LIC<b>ē</b>RE', 'LICUIT / LICITUM EST', '—', 'IP - 40', 'it is permitted'],
            ['LIQUEF<b>ĭ</b>O, LIQUEFIS', 'LIQUEFI<b>ĕ</b>RI', 'LIQUEFACTUS SUM', '—', 'SP - 40', 'to become liquid'],
            ['MALO, MAVIS', 'MALLE', 'MALUI', '—', 'IR - 38', 'to prefer'],
            ['MEM<b>ĭ</b>NI, MEMINISTI', 'MEMINISSE', '—', '—', 'D - 40', 'to remember'],
            ['NOLO, NON VIS', 'NOLLE', 'NOLUI', '—', 'IR - 38', 'not to wish'],
            ['NEQUEO, NEQUIS', 'NEQUĪRE', 'NEQUIVI (or II)', 'NEQU<b>ĭ</b>TUM', 'IR - 39', 'not to be able'],
            ['NOVI, NOVISTI', 'NOVISSE', '—', '—', 'D - 40', 'to know'],
            ['OBEO, OBIS', 'OBĪRE', 'OB<b>ĭ</b>I (OBĪVI)', 'OB<b>ĭ</b>TUM', 'IR - 39', 'to go to meet, die'],
            ['OBSOLEF<b>ĭ</b>O, OBSOLEFIS', 'OBSOLEFI<b>ĕ</b>RI', 'OBSOLETUS SUM', '—', 'SP - 40', 'to become obsolete'],
            ['OBSUM, OBES', 'OBESSE', 'OBFUI', '—', 'IR - 36', 'to harm'],
            ['ODI, ODISTI', 'ODISSE', '—', '—', 'D - 40', 'to hate'],
            ['OFF<b>ĕ</b>RO, OFFERS', 'OFFERRE', 'OBT<b>ŭ</b>LI', 'OBL<b>ā</b>TUM', 'IR - 37', 'to offer'],
            ['OPORTET', 'OPORT<b>ē</b>RE', 'OPORTUIT', '—', 'IP - 40', 'it is necessary'],
            ['PAENITET', 'PAENIT<b>ē</b>RE', 'PAENITUIT', '—', 'IP - 40', 'to repent'],
            ['PATEF<b>ĭ</b>O, PATEFIS', 'PATEFI<b>ĕ</b>RI', 'PATEFACTUS SUM', '—', 'SP - 40', 'to be opened'],
            ['PEREO, PERIS', 'PERĪRE', 'PER<b>ĭ</b>I', '—', 'IR - 39', 'to pass away, perish'],
            ['PIGET', 'PIG<b>ē</b>RE', 'PIGUIT / PIGITUM EST', '—', 'IP - 40', 'to irk / disgust'],
            ['POSSUM, POTES', 'POSSE', 'POTUI', '—', 'IR - 36', 'to be able'],
            ['PRAEEO, PRAEIS', 'PRAEĪRE', 'PRAEIVI (or II)', 'PRAE<b>ĭ</b>TUM', 'IR - 39', 'to go before'],
            ['PRAEF<b>ĕ</b>RO, PRAEFERS', 'PRAEFERRE', 'PRAET<b>ŭ</b>LI', 'PRAEL<b>ā</b>TUM', 'IR - 37', 'to carry before / prefer'],
            ['PRAESUM, PRAEES', 'PRAEESSE', 'PRAEFUI', '—', 'IR - 36', 'to be at the head of'],
            ['PRAETEREO, PRAETERIS', 'PRAETERĪRE', 'PRAETER<b>ĭ</b>I (IVI)', 'PRAETER<b>ĭ</b>TUM', 'IR - 39', 'to pass by'],
            ['PRODEO, PRODIS', 'PRODĪRE', 'PROD<b>ĭ</b>I', 'PROD<b>ĭ</b>TUM', 'IR - 39', 'to come forth'],
            ['PROF<b>ĕ</b>RO, PROFERS', 'PROFERRE', 'PROT<b>ŭ</b>LI', 'PROL<b>ā</b>TUM', 'IR - 37', 'to bring forward'],
            ['PROSUM, PRODES', 'PRODESSE', 'PROFUI', '—', 'IR - 36', 'to be useful'],
            ['PUDET', 'PUD<b>ē</b>RE', 'PUDUIT / PUDITUM EST', '—', 'IP - 40', 'to be ashamed'],
            ['QUEO, QUIS', 'QUĪRE', 'QUIVI (or II)', 'QU<b>ĭ</b>TUM', 'IR - 39', 'to be able'],
            ['REDEO, REDIS', 'REDĪRE', 'RED<b>ĭ</b>I (IVI)', 'RED<b>ĭ</b>TUM', 'IR - 39', 'to return'],
            ['REF<b>ĕ</b>RO, REFERS', 'REFERRE', 'RETT<b>ŭ</b>LI', 'REL<b>ā</b>TUM', 'IR - 37', 'to bring back / report'],
            ['STUPEF<b>ĭ</b>O, STUPEFIS', 'STUPEFI<b>ĕ</b>RI', 'STUPEFACTUS SUM', '—', 'SP - 40', 'to be struck with amazement'],
            ['SUBEO, SUBIS', 'SUBĪRE', 'SUB<b>ĭ</b>I', 'SUB<b>ĭ</b>TUM', 'IR - 39', 'to go under, undergo'],
            ['SUBSUM, SUBES', 'SUBESSE', 'SUBFUI', '—', 'IR - 36', 'to be under'],
            ['SUFF<b>ĕ</b>RO, SUFFERS', 'SUFFERRE', 'SUST<b>ŭ</b>LI', 'SUBL<b>ā</b>TUM', 'IR - 37', 'to endure'],
            ['SUM, ES', 'ESSE', 'FUI', '—', 'IR - 36', 'to be'],
            ['SUPERSUM, SUPERES', 'SUPERESSE', 'SUPERFUI', '—', 'IR - 36', 'to remain'],
            ['TEPEF<b>ĭ</b>O, TEPEFIS', 'TEPEFI<b>ĕ</b>RI', 'TEPEFACTUS SUM', '—', 'SP - 40', 'to grow lukewarm'],
            ['TRANSEO, TRANSIS', 'TRANSĪRE', 'TRANS<b>ĭ</b>I (IVI)', 'TRANS<b>ĭ</b>TUM', 'IR - 39', 'to cross'],
            ['TRANSF<b>ĕ</b>RO, TRANSFERS', 'TRANSFERRE', 'TRANST<b>ŭ</b>LI', 'TRANSL<b>ā</b>TUM', 'IR - 37', 'to transfer'],
            ['VĒN<b>ĕ</b>O, VĒNIS', 'VENĪRE', 'VEN<b>ĭ</b>I', 'VEN<b>ĭ</b>TUM', 'IR - 39', 'to be for sale'],
          ],
          colWidths: [1.3, 1.0, 1.3, 0.95, 0.75, 1.3],
          compact: true,
        },
      },
      {
        type: 'note',
        text: '(1) The letters found in the <i>Notes</i> column indicate: IR, irregular — D, defective — IP, impersonal — SP, semi-passive — SD, semi-deponent. The number in this same column refers you to the paragraph of the Grammatical Appendix where you will find the corresponding model.<br/>These verbs correspond to those marked with an asterisk (*) in the body of the book.',
      },
    ],
  },

  // =========================================================================
  // E. ADVERBS, PREPOSITIONS AND CONJUNCTIONS
  // =========================================================================
  {
    id: 'sec-42',
    numeral: '§ 42',
    title: 'Adverbs of Place',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Interrogative', 'Demonstrative', 'Relative', 'Indefinite'],
          rows: [
            [
              'UBI? <i>where?</i>',
              'IBI, <i>there</i><br/>HIC, ISTIC, ILLIC, <i>where I am, where you are, where he is</i>',
              'UBI, <i>where</i><br/>UBICUMQUE, <i>wherever</i>',
              'AL<b>ĭ</b>BI, <i>elsewhere</i><br/>UBĪQUE, <i>everywhere</i><br/>UBIVIS, <i>anywhere</i>',
            ],
            [
              'QUO? <i>where (to)?</i> (where is one going)',
              'EO, <i>thither</i><br/>HUC, ISTUC, ILLUC, <i>to where I am</i>, etc.',
              'QUO, <i>whither</i><br/>QUOCUMQUE, <i>whithersoever</i>',
              'ALIO, <i>elsewhither</i><br/>AL<b>ĭ</b>QUO, <i>to some place</i><br/>QUOL<b>ĭ</b>BET, <i>anywhere (to)</i>',
            ],
            [
              'UNDE? <i>from where?</i>',
              'INDE, <i>thence</i><br/>HINC, ISTINC, ILLINC, <i>from where I am</i>, etc.',
              'UNDE, <i>whence</i><br/>UNDECUMQUE, <i>from whatever place</i>',
              'ALIUNDE, <i>from elsewhere</i><br/>ALICUNDE, <i>from some place</i><br/>UND<b>ĭ</b>QUE, <i>from all sides</i>',
            ],
            [
              'QUĀ? <i>by what way?</i>',
              'EĀ, <i>that way</i><br/>HĀC, ISTĀC, ILLĀC, <i>by where I am</i>, etc.',
              'QUĀ, <i>by where</i><br/>QUĀCUMQUE, <i>by whatever place</i>',
              'ALIĀ, <i>by another way</i><br/>AL<b>ĭ</b>QUĀ, <i>by some way</i><br/>QUĀL<b>ĭ</b>BET, <i>by any way</i>',
            ],
          ],
          colWidths: [1.1, 1.5, 1.2, 1.3],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-43',
    numeral: '§ 43',
    title: 'Adverbs of Time',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Interrogative', 'Demonstrative', 'Relative', 'Indefinite'],
          rows: [
            [
              'QUANDO? <i>when?</i>',
              'TUM, <i>then</i><br/>TUNC, <i>at that moment</i>',
              'CUM*, <i>when</i><br/>QUANDO*, <i>when</i>',
              'ALIAS, <i>another time</i><br/>ALIQUANDO, <i>sometimes</i>',
            ],
            [
              'QUAMDUDUM? <i>how long since?</i>',
              'PRIDEM, <i>long ago</i>',
              'EX QUO*, <i>since</i>',
              '—',
            ],
            [
              'QUOUSQUE? <i>until when?</i>',
              'ADHUC, <i>up to now</i>',
              'DUM*, DONEC*, QUOAD*, <i>until</i>',
              '—',
            ],
            [
              'QUAMD<b>ĭ</b>U? <i>for how long?</i>',
              'TAMD<b>ĭ</b>U, <i>as long</i><br/>(DIU, <i>a long time</i>)',
              'QUAMD<b>ĭ</b>U, <i>as long as</i>',
              'ALIQUAMD<b>ĭ</b>U, <i>for some time</i>',
            ],
            [
              'QUOT<b>ĭ</b>ES? <i>how many times?</i>',
              'TOT<b>ĭ</b>ES, <i>as many times</i>',
              'QUOT<b>ĭ</b>ES, <i>every time that</i>',
              'ALIQUOT<b>ĭ</b>ES, <i>several times</i>',
            ],
          ],
          colWidths: [1.15, 1.25, 1.25, 1.25],
          compact: true,
        },
      },
      {
        type: 'quote',
        text: '[Illustration caption]: <i>Quantum bibit?</i>',
      },
      {
        type: 'note',
        text: '<i><b>Nota.</b></i> — Normally go in pairs (cf. § 19):<br/>— IBI... UBI, <i>there where</i> (EO... QUO, INDE... UNDE, EĀ... QUĀ);<br/>— TUM... CUM, <i>then when (both... and)</i>; TUM... TUM, <i>now... now</i>;<br/>— TAMD<b>ĭ</b>U... QUAMD<b>ĭ</b>U, <i>as long as</i>;<br/>— TOT<b>ĭ</b>ES... QUOT<b>ĭ</b>ES, <i>as many times as</i>.<br/><br/>* Words marked with an * are also conjunctions.',
      },
    ],
  },
  {
    id: 'sec-44',
    numeral: '§ 44',
    title: 'Adverbs of Quantity',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'table',
        table: {
          headers: [
            'Meaning',
            'A. Ordinary Noun or Verb',
            'B. Adjective or Adverb',
            'C. Comparative (adj. or adv.)',
            'D. Verb of Value/Esteem',
            'E. Verb of Price',
            'F. Number',
            'G. Dimension (names of larger/smaller things)',
          ],
          rows: [
            ['1. How much', 'QUANTUM', 'QUAM', 'QUANTO', 'QUANTI', 'QUANTI', 'QUOT', 'QUANTUS*, <b>a, um</b>'],
            ['2. As much, so much', 'TANTUM', 'TAM', 'TANTO', 'TANTI', 'TANTI', 'TOT', 'TANTUS*, <b>a, um</b>'],
            ['3. Much / many', 'MULTUM', 'MAX<b>ĭ</b>ME', 'MULTO', 'MAGNI', 'MAGNO', 'MULTI*, <b>ae, a</b>', 'MAGNUS*, <b>a, um</b>'],
            ['4. Little / few', 'PAULUM', 'PARUM', 'PAULO', 'PARVI', 'PARVO', 'PAUCI*, <b>ae, a</b>', 'PARVUS*, <b>a, um</b>'],
            ['5. More', 'PLUS (noun)<br/>MAGIS (verb)', 'MAGIS', '<i>N/A</i>', 'PLURIS', 'PLURIS', 'PLURES*, <b>ium</b>', 'MAJOR*, <b>ōris</b>'],
            ['6. Less', 'MINUS', 'MINUS', '<i>N/A</i>', 'MIN<b>ō</b>RIS', 'MIN<b>ō</b>RIS', 'PAUC<b>ĭō</b>RES*, <b>um</b>', 'MINOR*, <b>ōris</b>'],
            ['7. Enough', 'SATIS', 'SATIS', '<i>N/A</i>', 'SATIS MAGNI', 'SATIS MAGNO', 'SATIS MULTI*, <b>ae, a</b>', 'SATIS MAGNUS*, <b>a, um</b>'],
            ['8. Too much', 'NIMIS', 'NIMIS', 'NIMIO', 'NIMIO PLURIS', 'NIMIO', 'NIMIS MULTI*', 'NIMIUS*, <b>a, um</b>'],
          ],
          colWidths: [1.0, 1.0, 0.9, 0.9, 0.95, 0.95, 1.05, 1.15],
          compact: true,
        },
      },
      {
        type: 'note',
        text: 'N.B. — Words marked with an * are <b>adjectives</b> and not adverbs.',
      },
      {
        type: 'paragraph',
        text: 'The adverb (or adjective) to be used varies according to the nature of the word it modifies. Thus, if one wishes to say <i>how much</i> (row 1), before an ordinary noun or verb (column A) one takes the adverb QUANTUM; before an adjective or an adverb one takes QUAM, and so on...',
      },
      {
        type: 'paragraph',
        text: '<b><i>Examples:</i></b> Row 1, column A. QUANTUM VINI? <i>how much wine?</i> or QUANTUM BIBIT? <i>how much does he drink?</i> - 1 B. QUAM HORRIBILE, <i>how horrible</i> or QUAM VELOCITER, <i>how quickly</i> - 1 C. QUANTO MELIOR, <i>how much better</i> - 1 D. QUANTI AESTIMAT, <i>at how much does he value [it]</i> - 1 E. QUANTI CONSTAT, <i>how much does it cost</i> - 1 F. QUOT LAGONAE, <i>how many bottles</i> - 1 G. QUANTA EST MONTIS ALTITUDO? <i>what (how great) is the height of the mountain?</i>',
      },
      {
        type: 'paragraph',
        text: 'You will likewise have with the following rows: <b>2 A.</b> TANTUM VINI, <i>as much wine</i> - <b>2 B.</b> TAM HORRIBILE, <i>as (so) horrible</i>, etc. - <b>5 A.</b> PLUS VINI, <i>more wine</i> or MAGIS BIBIT, <i>he drinks more</i>, etc. - <b>6 E.</b> MINORIS CONSTAT, <i>it costs less</i>, etc.',
      },
    ],
  },
  {
    id: 'sec-45',
    numeral: '§ 45',
    title: 'Adverbs of Interrogation, Affirmation, and Negation',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'list',
        items: [
          'NE, at the end of the first word of an interrogative sentence, <i>[marks a yes/no question]</i>?',
          'NONNE, <i>is it not true that...?</i> (expects yes)',
          'NUM, <i>surely... not?</i> (expects no)',
          'UTRUM... AN, <i>whether... or...?</i>',
          'CUR, QUARE, QUID, <i>why?</i>',
          'ETIAM, ITA, <i>yes</i>.',
          'NON, <i>no, not...</i>',
          'MINIME, <i>not at all</i>.',
          'HAUD, before a word, makes the negation bear only on that word: HAUD ITA, <i>not so, not quite</i>.',
        ],
      },
    ],
  },
  {
    id: 'sec-46',
    numeral: '§ 46',
    title: 'Adverbs of Manner',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'paragraph',
        text: 'There are very many ways of forming them. The most frequent are the following:',
      },
      {
        type: 'list',
        items: [
          'change of ending (to <b>ē</b>) of adjectives of the first class; e.g.: DOCTĒ, <i>learnedly</i>; from DOCTUS, <i>learned</i>;',
          'change of ending (to <b>ter</b>) of adjectives of the second class; e.g.: FORTIS, <i>brave</i>, gives FORTITER, <i>bravely</i>;',
          'use of the neuter of certain adjectives; e.g.: FAC<b>ĭ</b>LE, <i>easily</i>.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The comparative and superlative of the adverb are formed quite simply by taking the neuter form of the comparative and superlative of the adjective, whether regular or not; e.g.:<br/>PEJUS, PESS<b>ĭ</b>ME, <i>worse, worst</i>; FORTIUS, FORTISS<b>ĭ</b>ME, <i>more bravely, most bravely</i>.',
      },
    ],
  },
  {
    id: 'sec-47',
    numeral: '§ 47',
    title: 'Prepositions',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'quote',
        text: '[Illustration caption]: <i>Gallus et gallina sunt avidi!</i>',
      },
      {
        type: 'table',
        table: {
          headers: [
            'Always govern the ACCUSATIVE',
            'Govern sometimes ACCUSATIVE, sometimes ABLATIVE',
            'Always govern the ABLATIVE',
          ],
          rows: [
            ['AD, <i>toward, to</i>', 'IN + acc., <i>into (entering), against</i>', 'A (AB before a vowel), <i>away from, by</i>'],
            ['APUD, <i>at the house of, near</i>', 'IN + abl., <i>in (being/staying in)</i>', 'E (EX before a vowel), <i>out of</i>'],
            ['ANTE, <i>before (time/place)</i>', 'SUB + acc., <i>under (going under)</i>', 'CUM, <i>with</i>'],
            ['PONE, <i>behind</i>', 'SUB + abl., <i>under (being/staying under)</i>', 'DE, <i>down from, concerning</i>'],
            ['POST, <i>after, behind</i>', 'SUPER + acc., <i>above, over</i>', 'PRO, <i>in front of, instead of, for</i>'],
            ['TRANS, <i>across, beyond</i>', 'SUPER + abl., <i>upon, concerning</i>', 'SINE, <i>without</i>'],
            ['INTER, <i>among, between</i>', '—', 'CORAM, <i>in the presence of</i>'],
            ['PER, <i>through, by</i>', '—', 'CLAM, <i>without the knowledge of</i>'],
            ['PRAETER, <i>along, past, except</i>', '—', 'PALAM, <i>openly before</i>'],
            ['PROPTER, <i>alongside, on account of</i>', '—', 'PRAE, <i>before, because of</i>'],
            ['OB, <i>before, on account of</i>', '—', 'TENUS, <i>up to, as far as</i> (placed after its noun)'],
            ['CIRCUM, <i>around</i>', '—', '—'],
            ['ADVERSUS, <i>against, facing</i>', '—', '—'],
            ['INFRA, <i>below</i>', '—', '—'],
            ['SUPRA, <i>above</i>', '—', '—'],
            ['CONTRA, <i>opposite, against</i>', '—', '—'],
            ['CITRA, <i>on this side of</i>', '—', '—'],
            ['SECUNDUM, <i>along, according to</i>', '—', '—'],
          ],
          colWidths: [1.5, 1.5, 1.5],
          compact: true,
        },
      },
      {
        type: 'paragraph',
        text: '...and, in general, prepositions indicating movement toward something, proximity, and cause [govern the accusative].',
      },
    ],
  },
  {
    id: 'sec-48',
    numeral: '§ 48',
    title: 'Coordinating Conjunctions',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'subheading',
        text: '<i>Simple connection:</i>',
      },
      {
        type: 'paragraph',
        text: 'ET, AC, ATQUE, —QUE (attached to the last word to be joined to the preceding ones), <i>and</i>;<br/>NEC, <i>nor</i>; NEQUE, <i>and... not...</i>',
      },
      {
        type: 'subheading',
        text: '<i>Alternative connection:</i>',
      },
      {
        type: 'paragraph',
        text: 'AUT, <i>or</i> (exclusive): AUT PETRUS AUT PAULUS, <i>either Peter (and not Paul) or Paul (and not Peter)</i>;<br/>VEL, <i>or</i> (non-exclusive): VEL PETRUS, VEL PAULUS, <i>either Peter, or Paul (or both Peter and Paul)</i>;<br/>—VE, after a word: PETRUS PAULUSVE = PETRUS VEL PAULUS;<br/>SIVE... SIVE, <i>whether... or</i>.',
      },
      {
        type: 'quote',
        text: '[Illustration caption]: <i>Scribebam primo die mensis aprilis...</i>',
      },
      {
        type: 'subheading',
        text: '<i>Causal connection:</i>',
      },
      {
        type: 'paragraph',
        text: 'NAM, <i>for</i>;<br/>ENIM, <i>indeed, in fact</i>;<br/>ATQUI, <i>now, yet</i>;<br/>ERGO, IG<b>ĭ</b>TUR, <i>therefore</i>;<br/>IT<b>ă</b>QUE, <i>and so, therefore</i>.',
      },
      {
        type: 'subheading',
        text: '<i>Adversative connection:</i>',
      },
      {
        type: 'paragraph',
        text: 'SED, AT, VERO, AUTEM, <i>but</i>;<br/>TAMEN, <i>however, nevertheless</i>.',
      },
    ],
  },
  {
    id: 'sec-49',
    numeral: '§ 49',
    title: 'Subordinating Conjunctions',
    part: 'First Part — Morphology',
    subpart: 'E. Adverbs, Prepositions, and Conjunctions',
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Nature of Connection', 'Mood Governed: Indicative', 'Mood Governed: Subjunctive'],
          rows: [
            [
              '<b>Time</b>',
              'CUM, <i>when</i><br/>DUM, <i>while</i><br/>ANTEQUAM, <i>before</i><br/>UT, UBI, <i>when</i><br/>POSTQUAM, <i>after</i><br/>DONEC, QUOAD, <i>until</i><br/>S<b>ĭ</b>MUL AC, <i>as soon as</i>',
              'CUM, <i>when, since</i><br/>DUM, <i>until, provided that</i><br/>ANTEQUAM, <i>before (with intent / without waiting for)</i>',
            ],
            [
              '<b>Purpose</b>',
              '—',
              'UT, <i>in order that</i><br/>NE, <i>in order that... not, lest</i><br/>QUIN, QUOM<b>ĭ</b>NUS, <i>that... not</i> (after a verb of hindering)',
            ],
            [
              '<b>Cause</b>',
              'QUOD, QUIA, <i>because</i> (real cause)<br/>QUONIAM, QUANDO, <i>since</i>',
              'QUOD, QUIA, <i>because</i> (alleged cause)<br/>CUM, <i>since</i>',
            ],
            [
              '<b>Result</b>',
              '—',
              'UT, <i>so that</i><br/>UT NON, <i>so that... not</i>',
            ],
            [
              '<b>Condition</b>',
              'SI, <i>if</i> — NISI, <i>if... not</i> (when dealing with actual or realizable facts)',
              'SI, NISI, <i>same meaning</i> (when dealing with unrealized or hypothetical possibilities)',
            ],
            [
              '<b>Comparison</b>',
              'UT, SICUT, QUEMADMODUM, <i>just as</i>',
              'QUASI, TANQUAM, VELUT SI, <i>as if</i>',
            ],
            [
              '<b>Concession</b>',
              'QUANQUAM, ETSI, TAMETSI, <i>although</i>',
              'QUAMVIS, CUM, LICET, <i>although, even though</i>',
            ],
          ],
          colWidths: [1.0, 1.85, 2.05],
          compact: true,
        },
      },
    ],
  },

  // =========================================================================
  // SECOND PART — SYNTAX
  // A. SYNTAX OF AGREEMENT
  // =========================================================================
  {
    id: 'sec-50',
    numeral: '§ 50',
    title: 'The Subject',
    part: 'Second Part — Syntax',
    subpart: 'A. Syntax of Agreement',
    blocks: [
      {
        type: 'paragraph',
        text: 'The subject, if declinable, is put in the nominative, except in the special case of the infinitive object clause (cf. § 71):',
      },
      {
        type: 'paragraph',
        text: 'Q<i>uis</i> VENIT?, <i>who is coming?</i><br/>J<i>ulius</i> VENIT, <i>Julius is coming.</i><br/>JUCUNDUM EST <i>natare</i>, <i>it is pleasant to swim.</i>',
      },
    ],
  },
  {
    id: 'sec-51',
    numeral: '§ 51',
    title: 'The Verb',
    part: 'Second Part — Syntax',
    subpart: 'A. Syntax of Agreement',
    blocks: [
      {
        type: 'paragraph',
        text: 'The verb agrees in number and person with the subject: J<i>ulius</i> v<b>ĕ</b>nit, <i>Julius comes</i>; N<i>os</i> ven<b>ĭmus</b>, <i>we come</i>.',
      },
      {
        type: 'paragraph',
        text: 'If there are several subjects, the verb may:<br/>— either follow the logical rule:<br/>IMPERATOR, UXOR REGULUSQUE DOMUM MEAM <i>venerunt</i>, <i>the emperor, his wife, and the little prince came to my house</i>;<br/>— or agree with the nearest subject:<br/><i>vēnit</i> IMPERATOR UXOR REGULUSQUE..., <i>there came the emperor, etc...</i>',
      },
      {
        type: 'paragraph',
        text: 'If the subject is a collective noun, the verb is in the singular when one considers the group as a single unit, and in the plural if one is thinking of the individuals who compose it:<br/>TURBA RUIT, <i>the crowd rushes (as one man)</i>;<br/>TURBA RUUNT, <i>the crowd rushes (in disorder)</i>.',
      },
    ],
  },
  {
    id: 'sec-52',
    numeral: '§ 52',
    title: 'Predicate, Attributive Adjective, and Apposition',
    part: 'Second Part — Syntax',
    subpart: 'A. Syntax of Agreement',
    blocks: [
      {
        type: 'subheading',
        text: '<b>1° The predicate noun/adjective.</b>',
      },
      {
        type: 'paragraph',
        text: 'Agrees in gender, number, and case with the noun to which it refers:<br/>RAED<b>a</b> EST NIGR<b>a</b>, <i>the carriage is black</i> (agreement: feminine singular, nominative);<br/>ARBITROR RAED<b>am</b> NIGR<b>am</b> ESSE, <i>I think that the carriage is black</i> (accusative);<br/>AVI<b>ae</b> LICET ESSE QUIET<b>ae</b>, <i>grandmother is allowed to be quiet</i> (dative).',
      },
      {
        type: 'paragraph',
        text: 'If there are several subjects, the masculine prevails over the feminine, and the neuter over the other genders (inanimate objects only). Of course a verb or a clause is neuter:<br/>GALLUS ET GALLINA SUNT AVIDI, <i>the rooster and the hen are greedy</i> (masculine plural);<br/>PIGRITIA ET MENDACIUM SUNT NOXIA, <i>laziness and lying are harmful</i> (neuter plural);<br/>OPTIMUM EST LATINE LOQUI, <i>it is best to speak Latin</i> (neuter singular).',
      },
      {
        type: 'subheading',
        text: '<b>2° The attributive adjective.</b>',
      },
      {
        type: 'paragraph',
        text: 'This is an adjective closely linked to the noun and intended to add complementary information to it. Thus in RAEDA NIGRA, <i>the black carriage</i>, the black paint, which is part of the carriage, serves to distinguish it from carriages of a different color. This is the <b>determinative</b> attribute, which is normally placed after the noun. On the contrary, NIGRA RAEDA corresponds to the <b>qualifying</b> attribute: the carriage being spoken of happens to be black, but it was not painted so in order to distinguish it from others.',
      },
      {
        type: 'paragraph',
        text: 'The attributive adjective agrees in gender, number, and case with its antecedent. It may be:<br/>— an adjective, as above;<br/>— a verbal adjective (gerundive): URBS QUAE <i>delenda</i> EST, <i>the city which must be destroyed</i>;<br/>— a participle: AQUA <i>saliens</i>, <i>running water</i> (lit. <i>spouting</i>);<br/>— a demonstrative adjective: <i>iste</i> HOMO, <i>that man (whom you see)</i>;<br/>— a possessive adjective: AVUNCULA <i>mea</i>, <i>my aunt</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — One uses SUUS, SUA, SUUM, the 3rd-person possessive adjective, when the possessor is the <b>subject</b>; in other cases one uses the genitive of the anaphoric demonstrative pronoun:<br/>PATER LIBEROS <i>suos</i> AMAT, SED <i>eorum</i> VITIA ODIT, <i>the father loves his [own] children, but he hates their faults</i>.<br/><b><i>Exception.</i></b> — One nevertheless uses SUUS when it means <i>his/her own</i>, in particular if it is followed by QUISQUE or preceded by a preposition:<br/>EOS EXPULIT CUM <i>suis</i> QUEMQUE UXORIBUS, <i>he expelled each of them with his own wife</i>.',
      },
      {
        type: 'subheading',
        text: '<b>3° Apposition.</b>',
      },
      {
        type: 'paragraph',
        text: 'The preceding function can also be fulfilled by a noun:<br/>URBS <i>Lugdunum</i>, <i>the city of Lyon</i>;<br/>URBEM <i>Athenas</i> PETIIT, <i>he made for the city of Athens</i>.',
      },
      {
        type: 'paragraph',
        text: 'It will be noted that in the two examples above, agreement in gender and number is not possible: only agreement in case then subsists.',
      },
    ],
  },

  // =========================================================================
  // B. SYNTAX OF COMPLEMENTS
  // =========================================================================
  {
    id: 'sec-53',
    numeral: '§ 53',
    title: 'Noun Complements',
    part: 'Second Part — Syntax',
    subpart: 'B. Syntax of Complements',
    blocks: [
      {
        type: 'paragraph',
        text: 'Complementary information may be added to a noun by means of a complement:',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> in the <b>genitive</b>, to indicate possession or importance:<br/>DOMUS PATR<b>is</b>, <i>the father’s house</i>;<br/>RES MAGNI MOMENT<b>i</b>, <i>a matter of great importance</i>;',
      },
      {
        type: 'paragraph',
        text: '<i>b)</i> in the <b>ablative</b>, to indicate quality:<br/>PUER EGREGI<b>ā</b> INDOL<b>e</b>, <i>a boy of extraordinary character</i>;<br/>CANIS BREV<b>ĭbus</b> CRUR<b>ĭbus</b>, <i>a dog with short legs</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — One may also use the genitive: PUER EGREG<b>iae</b> INDOL<b>is</b>.',
      },
    ],
  },
  {
    id: 'sec-54',
    numeral: '§ 54',
    title: 'Adjective Complements',
    part: 'Second Part — Syntax',
    subpart: 'B. Syntax of Complements',
    blocks: [
      {
        type: 'paragraph',
        text: 'From one language to another, constructions differ, as does the mode of thought: the following examples give a very general idea of Latin thought. In practice it happens that several paths of thought are possible: <b>usage alone will teach the most appropriate construction in each case</b>.',
      },
      {
        type: 'paragraph',
        text: '<b>1° Accusative with ad:</b> indicates tendency:<br/>PRONUS AD POTION<b>em</b>, <i>inclined to drink</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° The genitive</b> indicates belonging (see above) and consequently <i>desire, knowledge, sharing</i>, and of course their opposites:<br/>CUPIDUS LEGEND<b>i</b>, <i>eager to read (of reading)</i>;<br/>RERUM NAUTIC<b>arum</b> PERITUS, <i>skilled in navigation</i>;<br/>CONSIL<b>ĭi</b> EXPERS, <i>devoid of judgment</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>3° The dative</b>, the case of the person to whom something is given, indicates <i>favor, friendship, equality</i>, and their opposites:<br/>UTILIS CIVITAT<b>i</b>, <i>useful to the state</i>; or INUTILIS, <i>useless to...</i>;<br/>AMICA LATRON<b>ĭbus</b>, <i>friendly to robbers</i>; or INIMICA, <i>hostile to...</i>;<br/>PAR CAROLO MAGN<b>o</b>, <i>equal to Charlemagne</i>; or IMPAR, <i>unequal to...</i>',
      },
      {
        type: 'paragraph',
        text: '<b>4° The ablative</b>, as its name indicates (taking away), expresses <i>deprivation</i> or the opposite idea, namely <i>abundance</i>:<br/>DIVES AGR<b>is</b>, <i>rich in lands</i>;<br/>ORBUS MATR<b>e</b>, <i>bereft of [one’s] mother</i>;<br/>and, by extension:<br/>DIGNUS VERB<b>ĕre</b>, <i>worthy of the whip</i>;<br/>CONTENTUS SORT<b>e</b> SU<b>ā</b>, <i>content with his lot</i>.',
      },
    ],
  },
  {
    id: 'sec-55',
    numeral: '§ 55',
    title: 'Special Constructions',
    part: 'Second Part — Syntax',
    subpart: 'B. Syntax of Complements',
    blocks: [
      {
        type: 'subheading',
        text: '<b>1° Complement of the active participle.</b>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> The <b>accusative</b> simply indicates the present action:<br/>PATIENS UXOR<b>em</b>, <i>enduring his wife (at the time indicated in the sentence)</i>;<br/><i>b)</i> The <b>genitive</b> indicates a relation going beyond the frame of the present action:<br/>PATIENS UXOR<b>is</b>, <i>patient toward his wife (habitually)</i>.',
      },
      {
        type: 'subheading',
        text: '<b>2° Gerund, verbal adjective (gerundive), and supine.</b>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> If the verb stands alone, one uses the gerund and sometimes the ablative of the supine:<br/>APTUS AD PUGNANDUM, <i>fit for fighting</i>;<br/>CUPIDUS PUGNANDI, <i>eager to fight</i>;<br/>IMPAR PUGNANDO (dat.), <i>incapable of (unequal to) fighting</i>;<br/>HORRIBILE VIS<b>u</b> (abl. of supine), <i>horrible to see</i>.<br/><i>b)</i> If the verb has an object, Latin prefers to use the <b>verbal adjective</b> (gerundive):<br/>AVIDUS LIBR<b>orum</b> LEGEND<b>orum</b>, <i>eager to read books</i>;<br/>IMPAR ONER<b>i</b> FEREND<b>o</b>, <i>incapable of bearing a burden</i>.',
      },
      {
        type: 'subheading',
        text: '<b>3° Complement of the comparative.</b>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> <b>Quam</b> with agreement in case:<br/>ARBITROR VINUM ESSE MELIUS <i>quam</i> CEREVISIAM, <i>I think wine is better than beer</i> (CEREVISIAM is here in the accusative like VINUM, which is the element of comparison);<br/><i>b)</i> Complement in the ablative:<br/>VINUM MELIUS EST CEREVISI<b>ā</b>, <i>wine is better than beer</i>.',
      },
      {
        type: 'subheading',
        text: '<b>4° Complement of the superlative.</b>',
      },
      {
        type: 'paragraph',
        text: 'Three possible constructions:<br/><b>genitive</b>: STUPIDISSIMUS HOMIN<b>um</b>, <i>the most foolish of men</i>;<br/><b>inter</b> + acc.: STUPIDISSIMUS <b>inter</b> HOMIN<b>es</b>, <i>same meaning (little used)</i>;<br/><b>ex</b> + abl.: STUPIDISSIMUS <b>ex</b> OMN<b>ĭbus</b> HOMIN<b>ĭbus</b>, <i>the most... of all men</i>...',
      },
    ],
  },

  // B1. Verb Complements
  {
    id: 'sec-56',
    numeral: '§ 56',
    title: 'Direct Complements (Accusative)',
    part: 'Second Part — Syntax',
    subpart: 'B₁. Verb Complements',
    blocks: [
      {
        type: 'paragraph',
        text: 'These are the objects of transitive verbs or verbs considered as such:<br/>JENTACUL<b>um</b> SUMO, <i>I take my breakfast</i>.',
      },
      {
        type: 'paragraph',
        text: 'Beware of certain special constructions:<br/>PECUNIA JULI<b>um</b> DEFICIT, <i>money fails Julius</i>.',
      },
      {
        type: 'paragraph',
        text: 'Note also the double accusative:<br/>DOCET MACHIN<b>ā</b>TOR<b>es</b> ELECTRONIC<b>am</b>, <i>he teaches electronics to engineers</i>.',
      },
    ],
  },
  {
    id: 'sec-57',
    numeral: '§ 57',
    title: 'Indirect Complements',
    part: 'Second Part — Syntax',
    subpart: 'B₁. Verb Complements',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° The accusative with ad:</b> indicates tendency:<br/>VOS HORTOR <b>ad</b> VIRTUT<b>em</b>, <i>I exhort you to virtue</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° The genitive</b> indicates belonging, cause, memory:<br/>EST VIRI PROB<b>i</b> VERUM DICERE, <i>it is [characteristic] of an honest man to tell the truth</i>;<br/>ME PAENITET CULP<b>ae</b> ME<b>ae</b>, <i>I repent of my fault</i>;<br/>MEMENTO BENEFICI<b>orum</b>, <i>remember the kindnesses</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>3° The dative</b> indicates destination, advantage, disadvantage:<br/>DATE PANEM PETENT<b>ibus</b>, <i>give bread to those who ask</i>;<br/>FAVERE BON<b>is</b>, <i>to favor good people</i>;<br/>MINARI MORTEM ALIC<b>ui</b>, <i>to threaten someone with death</i>.<br/>Verbs <b>compounded</b> with a preposition normally govern the <b>dative</b>:<br/>PRAEERAT EQUIT<b>ĭbus</b>, <i>he commanded the cavalry</i>.<br/>Note finally the double dative:<br/>VENIRE ALIC<b>ui</b> AUXILI<b>o</b>, <i>to come to someone’s aid</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>4° The ablative</b> indicates separation, origin, abundance, lack, the complement of agent:<br/>EXPELLERE ALIQUEM PATRI<b>ā</b>, <i>to expel someone from his homeland</i>;<br/>ABUNDAT DIVITI<b>is</b>, <i>he abounds in riches</i>;<br/>AMOR A PATR<b>e</b>, <i>I am loved by my father</i> (abl. preceded by <b>a</b> if it is a living being);<br/>MAEROR<b>e</b> CONFICIOR, <i>I am overwhelmed with grief</i> (abl. alone for a thing).',
      },
    ],
  },

  // B2. Adverbial Complements
  {
    id: 'sec-58',
    numeral: '§ 58',
    title: 'Adverbial Complements of Place',
    part: 'Second Part — Syntax',
    subpart: 'B₂. Adverbial Complements',
    blocks: [
      {
        type: 'paragraph',
        text: '(Cf. L. 77, Revision and Notes.)',
      },
      {
        type: 'table',
        table: {
          caption: 'Adverbial Complements of Place (p. 532)',
          headers: ['Question', 'Common Nouns or Countries', 'Towns and Small Islands', 'Apposition', 'Special Cases'],
          rows: [
            [
              '<b>UBI?</b> <i>where?</i>',
              '<b>in silvā</b>, <i>in the forest</i>',
              '<b>Romae, Athenis, Lugduni, Avennione</b> (see § 6)',
              '<b>in urbe Romā</b>, <i>in the city of Rome</i>',
              '<b>domi</b>, <i>at home</i><br/><b>ruri</b>, <i>in the country</i><br/><b>humi</b>, <i>on the ground</i>',
            ],
            [
              '<b>QUO?</b> <i>where [to]?</i>',
              '<b>in silvam</b>, <b>in Italiam</b>',
              '<b>Romam, Athenas, Lugdunum, Avennionem</b>',
              '<b>in urbem Romam</b>',
              '<b>domum, rus, humum</b>',
            ],
            [
              '<b>UNDE?</b> <i>from where?</i>',
              '<b>e silvā</b>, <b>ex Italiā</b>',
              '<b>Romā, Athenis, Lugduno, Avennione</b>',
              '<b>ex urbe Romā</b>',
              '<b>domo, rure, humi</b>',
            ],
            [
              '<b>QUĀ?</b> <i>by where?</i>',
              '<b>per silvam</b>, <b>per Italiam</b>',
              '<b>per Romam, per Athenas, per Lugdunum, per Avennionem</b>',
              '<b>per urbem Romam</b>',
              '<b>viā Aureliā</b><br/><b>portā Capenā</b>',
            ],
          ],
          colWidths: [0.95, 1.25, 1.45, 1.25, 1.3],
          compact: true,
        },
      },
      {
        type: 'note',
        text: 'Context verbs across columns 2–4: UBI? → <i>HABITAT, he lives</i>; QUO? → <i>EAMUS! Let us go! [to, into]</i>; UNDE? → <i>REDITIS, you are returning [from]</i>; QUĀ? → <i>ITER FECERUNT, they traveled [through/by]</i>.',
      },
    ],
  },
  {
    id: 'sec-59',
    numeral: '§ 59',
    title: 'Adverbial Complements of Time',
    part: 'Second Part — Syntax',
    subpart: 'B₂. Adverbial Complements',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° The accusative</b> expresses duration:<br/>TRES ANNOS REGNAVIT, <i>he reigned for three years</i>;<br/>TERTIUM ANNUM REGNAT, <i>he has been reigning for two years (reigns his 3rd year)</i>;<br/>DECEM ANNOS NATUS, <i>ten years old (born ten years)</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° The ablative</b> expresses the exact point in time or time interval:<br/>MERIDIE ABIIT, <i>he left at noon</i>;<br/>DECEM TEMPORIS SECUNDIS ET QUADRANTE CENTUM METRA CUCURRIT, <i>he ran the hundred meters in 10 1/4 sec.</i>',
      },
    ],
  },
  {
    id: 'sec-60',
    numeral: '§ 60',
    title: 'Other Adverbial Complements',
    part: 'Second Part — Syntax',
    subpart: 'B₂. Adverbial Complements',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>Measure.</b> — Accusative:<br/>DUCENTAS LIBRAS PENDIT, <i>it weighs 200 pounds</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>Distance.</b> — If the idea of measure predominates, it is again the accusative; if it is that of distance/separation, the ablative:<br/>TRAMEN QUINGENTA METRA LONGUM, <i>a train 500 m long</i>;<br/>TRAMEN ABEST QUINGENTIS METRIS A STATIONE, <i>the train is 500 m away from the station</i>.',
      },
      {
        type: 'paragraph',
        text: 'But most other adverbial complements are in the ablative:<br/><b>Origin:</b> CONFOEDERATIS STATIBUS ORTUS, <i>hailing from the U.S.A.</i><br/><b>Instrument:</b> PUGNIS CERTABANT, <i>they were fighting with their fists</i>.<br/><b>Cause:</b> NAVARCHUS SITI INTERIIT, <i>the ship’s captain died of thirst</i>.<br/><b>Manner:</b> SUMMĀ CURĀ CALCEOS POLIUNT, <i>they polish their shoes with the greatest care</i>.<br/><b>Price:</b> CALCEI CONSTANT 20 FRANCIS, <i>the shoes cost 20 francs</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — Yet one says QUANTI CONSTAT? (cf. § 44).',
      },
    ],
  },
  {
    id: 'sec-61',
    numeral: '§ 61',
    title: 'Ablative Absolute',
    part: 'Second Part — Syntax',
    subpart: 'B₂. Adverbial Complements',
    blocks: [
      {
        type: 'paragraph',
        text: 'A unit formed of a noun and a modifier (adjective, participle, or another noun in apposition), both in the ablative. The unit does not need to be constructed with a preposition: it is self-sufficient in playing its role as an adverbial complement and, without needing a verb in a finite mood, can take the place of an adverbial clause:<br/>CAROLO MAGNO REGNANTE, <i>under the reign of Charlemagne (Charlemagne reigning)</i>;<br/>NAPOLEONE IMPERATORE, <i>when Napoleon was emperor</i>.',
      },
    ],
  },

  // =========================================================================
  // C. SYNTAX OF THE SENTENCE
  // I. USE OF THE VERB
  // =========================================================================
  {
    id: 'sec-62',
    numeral: '§ 62',
    title: 'The Indicative',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'In the most general case, a sentence consists of:<br/>— a <i>principal verb</i>;<br/>— a <i>subject</i>, which may be either a word or a clause;<br/>— <i>complements</i> (words or clauses).',
      },
      {
        type: 'paragraph',
        text: 'Clauses that are subjects or direct objects are called <b>completive clauses</b>. To other complements correspond <b>adverbial (circumstantial) clauses</b>. Finally, <b>relative clauses</b> may be considered kinds of adjectives providing complementary information about a key word of the sentence.<br/>Completive, adverbial, and relative clauses are called <i>subordinate clauses</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>§ 62. The Indicative</b> expresses a simple fact, as its name indicates:<br/>— either affirmative: V<b>ĕ</b>NIT, <i>he comes</i>;<br/>— or negative: NON V<b>ĕ</b>NIT, <i>he does not come</i>;<br/>— or interrogative: QUIS V<b>ĕ</b>NIT? <i>who is coming?</i>',
      },
      {
        type: 'paragraph',
        text: 'The use of tenses is roughly the same as in modern languages, as a first approximation, except that the <b>perfect</b> by itself covers the simple past, compound past, and past anterior.<br/>Note:<br/>— the historical present, having a past sense:<br/>CAESAR RHENUM <i>transit</i>, <i>Caesar crosses the Rhine</i>;<br/>— the perfect with present sense:<br/>NOVI, <i>I have learned</i>, in other words: <i>I know</i>;<br/>— the epistolary imperfect:<br/><i>scribebam</i> DIE OCTAVO MENSIS JULII, <i>I was writing (in English: I am writing) on July 8th</i>: imperfect because the act will be past when the letter arrives.',
      },
    ],
  },
  {
    id: 'sec-63',
    numeral: '§ 63',
    title: 'The Imperative',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'Expresses a positive command, a prohibition (negative command) being expressed by the subjunctive (cf. § 64).<br/>Note that the active voice has a future imperative:<br/><i>Este</i> FIDELES, <i>be faithful (now)</i>; <i>estote</i> FIDELES, <i>be faithful (in the future)</i>.',
      },
    ],
  },
  {
    id: 'sec-64',
    numeral: '§ 64',
    title: 'The Subjunctive',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'In a principal or independent clause, it serves to express:<br/>— a wish: UTINAM <i>rideat</i>! <i>if only he would laugh!</i><br/>— a possibility: <i>rideas</i>, <i>you could laugh</i>, QUID <i>faciam</i>? <i>what could I do?</i> It corresponds then to our <i>conditional</i> (cf. L. 56);<br/>— a doubt: CUR <i>rideam</i>?, <i>why would I laugh?</i>;<br/>— a prohibition: NE <i>rideant</i>! <i>let them not laugh!</i> Note that for the second person (sg. and pl.) one uses the perfect subjunctive: NE AVIAM IN URTICAS <i>impuleritis</i>! <i>do not push grandmother into the nettles!</i>',
      },
      {
        type: 'paragraph',
        text: 'But, as its name indicates, the subjunctive serves above all to show that the subordinate clause of which it is part is linked to the main clause by a relation that is not simply indicative, but one of more marked <i>subordination</i>, of doubt, etc. E.g.:<br/>EST IGNARUS QUI ID <i>nescit</i>, <i>he who does not know that is ignorant</i> (simple statement);<br/>EST IGNARUS QUI ID <i>nesciat</i>, <i>he who goes so far as not to know that is ignorant</i>.',
      },
      {
        type: 'paragraph',
        text: 'Moreover, usage will show that it is required by certain constructions and forbidden by others!',
      },
    ],
  },
  {
    id: 'sec-65',
    numeral: '§ 65',
    title: 'The Infinitive',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'It represents the action of the verb in its pure state. But as Latin dislikes imprecision, it is used only in specific cases, such as the formation of infinitive clauses (cf. § 71), the historical infinitive, etc.<br/>Do not forget that it has three tenses: <i>present</i>, <i>perfect</i>, and <i>future</i>.',
      },
    ],
  },
  {
    id: 'sec-66',
    numeral: '§ 66',
    title: 'Gerund and Supine',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'They also represent the action of the verb, but this time under a form allowing agreement in case. Because of this possibility of additional precision, these <i>declinable forms</i> are widely used:',
      },
      {
        type: 'table',
        table: {
          headers: ['Case', 'Gerund', 'Supine'],
          rows: [
            ['acc.:', 'PRONUS AD RID<b>endum</b>, <i>inclined to laugh</i>', 'EO VIS<b>um</b>, <i>I am going to see</i>'],
            ['gen.:', 'VOLUPTAS RIDEND<b>i</b>, <i>the pleasure of laughing</i>', '(lacking)'],
            ['dat.:', 'IMPAR RIDENDO, <i>incapable of (unequal to) laughing</i>', '(lacking)'],
            ['abl.:', 'CASTIGAT RIDENDO MORES, <i>it corrects morals by laughing</i>', 'HORRIBILE VIS<b>u</b>, <i>horrible to see</i>'],
          ],
          colWidths: [0.7, 2.2, 1.8],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-67',
    numeral: '§ 67',
    title: 'Participle and Verbal Adjective (Gerundive)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — I. Use of the Verb (1° Moods)',
    blocks: [
      {
        type: 'paragraph',
        text: 'It is the verb agreeing in gender, number, and case with its subject.',
      },
      {
        type: 'table',
        table: {
          headers: ['Tense', 'Active Participle', 'Passive Participle', 'Verbal Adjective (passive)'],
          rows: [
            ['pres.:', 'LEGENS, <i>reading</i>', '(lacking)', 'LEGENDUS, <i>to be read</i>'],
            ['perf.:', '(lacking) (1)', 'LECTUS, <i>having been read</i> (1)', '(lacking)'],
            ['fut.:', 'LECTURUS, <i>about to read / who will read</i>', '(lacking)', '(lacking)'],
          ],
          colWidths: [0.65, 1.45, 1.55, 1.35],
          compact: true,
        },
      },
      {
        type: 'note',
        text: 'N.B. — The <b>conditional</b> mood does not exist in Latin. It is generally replaced by the subjunctive, as we told you in Lesson 56 (Revision and Notes § 4).<br/>(1) Note that deponent verbs possess all three active participles and the verbal adjective:<br/>LOQUENS, <i>speaking</i>; LOCUTUS, <i>having spoken</i>; LOCUTURUS, <i>who will speak</i>; LOQUENDUS, <i>to be spoken</i> (passive sense).',
      },
    ],
  },
  {
    id: 'sec-68',
    numeral: '§ 68',
    title: 'Fundamental Scheme of the Latin Verb',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — 2° Use of Tenses',
    blocks: [
      {
        type: 'paragraph',
        text: 'The real division of tenses of the Latin verb is not quite the same as the one we use in modern languages. The tenses of the Latin verb are grouped into two categories, the <b>infectum</b>, or “uncompleted”, and the <b>perfectum</b>, or “completed”, each divided into three tenses properly so called: the <b>praesens</b> (present), the <b>praeteritum</b> (past), and the <b>futurum</b> (future). E.g.:',
      },
      {
        type: 'table',
        table: {
          headers: ['Time', 'Infectum', 'Perfectum'],
          rows: [
            ['Praesens (present):', 'CANO, <i>I am singing</i>', 'CEC<b>ĭ</b>NI, <i>I have finished singing</i>'],
            ['Praeteritum (past):', 'CANĒBAM, <i>I was singing</i>', 'CECIN<b>ĕ</b>RAM, <i>I had finished singing</i>'],
            ['Futurum (future):', 'CANAM, <i>I shall be singing</i>', 'CECIN<b>ĕ</b>RO, <i>I shall have finished singing</i>'],
          ],
          colWidths: [1.3, 1.6, 1.75],
          compact: true,
        },
      },
    ],
  },
  {
    id: 'sec-69',
    numeral: '§ 69',
    title: 'Use of Tenses (Application)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — 2° Use of Tenses',
    blocks: [
      {
        type: 'subheading',
        text: '<b><i>INFECTUM (present series)</i></b>',
      },
      {
        type: 'paragraph',
        text: '<i>a) Praesens</i> (present):<br/>— action in progress at the moment of speaking:<br/>NUNC GRAMMATICAE STUDES, <i>now you are studying grammar</i>;<br/>— habitual action, action true at all times:<br/>GRAMMATICAE NON QUOTIDIE STUDES, <i>you do not study grammar every day</i>;<br/>SOL IN ORIENTE ORITUR, <i>the sun rises in the east</i>;<br/>— historical present, equivalent to a past:<br/>CAESAR GALLIAM PETIT SUMMĀ DILIGENTIĀ, <i>Caesar makes for Gaul with all haste</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>b) Praeteritum</i> (imperfect):<br/>— action in progress at a given moment in the past:<br/>MILITES BELLUM ATROX AGEBANT, <i>the soldiers were waging an atrocious war</i>;<br/>— habitual action in the past:<br/>DELECTABATUR FABULIS CRIMINALIBUS, <i>he used to enjoy detective stories</i>;<br/>— epistolary imperfect:<br/>SCRIBEBAM PRIMO DIE MENSIS APRILIS, <i>I am writing (was writing) on April 1st</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>c) Futurum</i> (future):<br/>— action that will be in progress at such a time in the future:<br/>CRAS, HORĀ NONĀ, AB UXORE INCREPABITUR, <i>tomorrow at nine o’clock he will be getting scolded by his wife</i>;<br/>— action that will last or be repeated:<br/>SEMPER AB UXORE INCREPABITUR, <i>he will always be scolded by his wife</i>.',
      },
      {
        type: 'subheading',
        text: '<b><i>PERFECTUM (perfect series)</i></b>',
      },
      {
        type: 'paragraph',
        text: '<i>a) Praesens</i> (perfect):<br/>— action completed at the moment of speaking:<br/>SEXTARIOS QUATTUOR CEREVISIAE BIBERUNT, <i>they have drunk four pints of beer</i> (1 sextarius = 0.54 l);<br/>— present result of a past action:<br/>PERDITUS SUM, <i>I am lost</i> (i.e., <i>I am done for!</i>); NON INTELLEXISTI, <i>you have not understood (you don’t understand)</i>;<br/>— past action:<br/>CAESAR GALLIAM PETIIT, <i>Caesar went to Gaul</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>b) Praeteritum</i> (pluperfect):<br/>— action completed at a given moment in the past:<br/>ANNO PRAETERITO OPUS JAM PERFECERAT, <i>last year he had already finished his work</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>c) Futurum</i> (future perfect):<br/>— action that will be completed at a given moment in the future:<br/>ANNO PROXIMO OPUS PERFECERIT, <i>next year he will have finished his work</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — In certain special cases the choice of tense of the subordinate clause depends on that of the main clause: the essentials of what you need to know on this question are found in Lesson 98 (Indirect Speech), Lesson 56 (the Conditional), and in the examples of subordinate clauses that follow.',
      },
    ],
  },

  // II. Completive Clauses (§§ 70-71)
  {
    id: 'sec-70',
    numeral: '§ 70',
    title: 'Completive Clauses with a Finite Mood',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — II. Completive Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'These are clauses that play the role of subject or object of a main verb in a complex sentence.',
      },
      {
        type: 'quote',
        text: '[Illustration caption]: <i>Caesar Galliam petiit</i>',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> Completive clauses are in the <b>subjunctive</b>:<br/>1° After verbs expressing <i>will, purpose, fear</i>: they are then introduced by the conjunctions UT, NE, QUIN, QUOM<b>ĭ</b>NUS (cf. § 49). E.g.:<br/>TIMEO <b>ne</b> <i>cadas</i>, <i>I fear that you may fall</i>;<br/>LORICA NON IMPEDIEBAT <b>quin</b> SPECTATORES <i>caderent</i>, <i>the parapet did not prevent the spectators from falling</i>.<br/>2° After <i>impersonal</i> verbs, they are also introduced by UT:<br/>ACCIDIT <b>ut</b> NAVIS <i>mergeretur</i>, <i>it happened that the ship sank</i>.<br/>N.B. — UT is omitted after certain verbs: OPORTET EXEAS, <i>it is necessary that you go out</i>.<br/>3° In indirect questions, they are introduced by an interrogative adverb or pronoun:<br/>QUAEREBAM <b>cur</b> HOC <i>ageret</i>, <i>I was asking why he was doing that</i>;<br/>QUAEREBAT <b>quid</b> ACTURUS <i>essem</i>, <i>he was asking what I was going to do</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>b)</i> Only completive clauses introduced by QUOD are in the <b>indicative</b>:<br/>OMITTO <b>quod</b> PESSIME TE <i>habuisti</i>, <i>I leave aside the fact that you behaved very badly</i>.',
      },
    ],
  },
  {
    id: 'sec-71',
    numeral: '§ 71',
    title: 'Infinitive Completive Clauses',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — II. Completive Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'One uses the present, perfect, or future infinitive according as the action expressed by this infinitive takes place at the same time as, before, or after the action expressed by the main verb (cf. L. 98).',
      },
      {
        type: 'paragraph',
        text: '<i>a)</i> In the <b>object infinitive clause</b>, the subject, always expressed, is in the accusative. It is found:<br/>1° <i>After declarative verbs:</i><br/>DICIT <b>se</b> PERENDIE <b>aegrotavisse</b>, <i>he says that he was sick the day before yesterday</i>.<br/>2° <i>After certain verbs expressing will, purpose, etc., which usage will teach, e.g.:</i><br/>CUPIO <b>te venire</b>, <i>I want you to come</i>;<br/>JUBEO <b>te abire</b>, <i>I order you to go away</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>b)</i> If the subject of the infinitive, understood or not, is also the <b>formal subject</b> (and not only when it represents the real subject, as <b>se</b> in the first of the preceding examples) of the main verb, it is put in the <b>nominative</b>; likewise its predicate noun/adjective if it has one:<br/>DICITUR ISTE HOMO AEGROTUS ESSE, <i>that man is said to be sick</i>;<br/>VOLO ESSE AËRONAUTA, <i>I want to be an aviator</i>.',
      },
      {
        type: 'paragraph',
        text: '<i>c)</i> If the subject of the infinitive is not specified (impersonal verbs), the <b>predicate adjective</b> is in the accusative:<br/>OPORTET ESSE EFFICIENTEM, <i>one must be efficient</i>.',
      },
    ],
  },

  // III. Adverbial Clauses (§§ 72-78)
  {
    id: 'sec-72',
    numeral: '§ 72',
    title: 'Time (Temporal Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'They are introduced by subordinating conjunctions (§ 49).',
      },
      {
        type: 'paragraph',
        text: '<b>1° The indicative</b> expresses a simple relation of time:<br/><b>cum</b> <i>venit</i>, INTRAT, <i>when he comes, he enters</i>;<br/>DUM ADEST, SEDET, <i>while he is here, he sits</i>;<br/><b>antequam</b> <i>intrat</i>, CAMPANAM PULSAT, <i>before entering, he rings the bell</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° The subjunctive</b> expresses in addition an idea of cause, intention, etc.:<br/><b>cum</b> <i>venisset</i>, INTRAVIT, <i>as he had come, he entered</i>;<br/>IBI MOROR <b>dum</b> <i>venias</i>, <i>I stay here until you come</i>;<br/>ANTEQUAM CAMPANAM <i>pulsaret</i>, INTRAVIT, <i>without taking time to ring, he entered</i>.',
      },
    ],
  },
  {
    id: 'sec-73',
    numeral: '§ 73',
    title: 'Purpose (Final Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° Ut or ne with the subjunctive:</b><br/>LABORARE OPORTET <b>ut</b> <i>vivas</i>, <i>one must work in order to live</i>.<br/>LORICAM INSTRUXIT <b>ne</b> SPECTATORES <i>caderent</i>, <i>he set up a parapet lest the spectators fall</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° Various constructions with the gerund and the verbal adjective:</b><br/>POCULA IMPLEVIT <i>bibendi causā</i>, <i>he filled the glasses in order to drink</i>;<br/>POCULA IMPLEVIT <i>ad bibendum</i>, <i>he filled the glasses to drink</i>;<br/>POCULA IMPLEVIT <i>ad potiones bibendas</i>, <i>he filled the glasses to drink the beverages</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>3° Future participle:</b><br/>POCULUM IMPLEVIT VINUM <i>bibiturus</i>, <i>he filled his glass in order to drink wine</i>; the future participle being here in the nominative, we deduce that it is the subject who will drink!',
      },
    ],
  },
  {
    id: 'sec-74',
    numeral: '§ 74',
    title: 'Cause (Causal Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'The <b>indicative</b> is used when it is a real cause; and the <b>subjunctive</b> when it is a supposed or alleged cause:<br/>DICO SOCRATEM ACCUSATUM ESSE <b>quod</b> JUVENES <i>corrumpebat</i>, <i>I say that Socrates had been accused because he was corrupting the youth</i> (understood: and I think these are facts beyond dispute);<br/>DICO SOCRATEM ACCUSATUM ESSE <b>quod</b> JUVENES <i>corrumperet</i>, <i>I say that Socrates was accused of corrupting the youth</i> (but I point out clearly that this is only the opinion of his accusers).',
      },
      {
        type: 'note',
        text: 'N.B. — Causal CUM is always constructed with the subjunctive:<br/><b>cum</b> ID <i>cupias</i>, ABI!, <i>since you desire it, go away!</i>',
      },
    ],
  },
  {
    id: 'sec-75',
    numeral: '§ 75',
    title: 'Result (Consecutive Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'They are introduced by <b>ut</b> and the <b>subjunctive</b>.<br/>UT is normally introduced in the main clause by an adverb (ITA, ADEO, <i>so, in such a way</i>) or an adjective (TALIS, <i>such</i>; TANTUS, <i>so great / large enough to...</i>), or a comparative followed by QUAM (<i>too... to</i>) or by QUAM UT:<br/>NARTATOR <b>ita</b> DECIDIT <b>ut</b> CRUS <i>frangeret</i>, <i>the skier fell in such a way that he broke his leg</i>;<br/>MAJORES HABENT CLYPEOS <b>quam ut</b> QUIDQUAM VIDERE <i>possint</i>, <i>they have shields too large to see anything at all</i>.',
      },
    ],
  },
  {
    id: 'sec-76',
    numeral: '§ 76',
    title: 'Concession (Concessive Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° After quanquam and tametsi the indicative is used:</b><br/><b>Quanquam</b> <i>pauper sum</i>, BEATAM VITAM AGO, <i>although poor, I lead a happy life</i>.',
      },
      {
        type: 'paragraph',
        text: '<b>2° After licet, quamvis, ut, the subjunctive is used:</b><br/><b>Quamvis</b> <i>pauper sim</i>, BEATAM VITAM AGO, <i>however poor I may be, etc.</i>',
      },
      {
        type: 'paragraph',
        text: '<b>Etsi, etiamsi</b>, <i>even if</i>, can be considered as introducing conditional clauses: they follow the rule of § 78 which you will find below.',
      },
    ],
  },
  {
    id: 'sec-77',
    numeral: '§ 77',
    title: 'Comparison (Comparative Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'With the <b>indicative</b>:<br/><b>Ut</b> SOL NUBES <b>sic</b> SAPO LUNAE LUX SORDES DEPELLIT, <i>just as the sun drives away clouds, so “Moonlight” soap drives away dirt</i>.',
      },
    ],
  },
  {
    id: 'sec-78',
    numeral: '§ 78',
    title: 'Condition (Conditional Adverbial Clauses)',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — III. Adverbial Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° The indicative is used</b> if it is a question of two facts linked together in an indisputable way, in other words if one places oneself on the plane of reality:<br/>SI CRUSTULA <i>furatus eris, vapulabis</i>, <i>if you steal (will have stolen) cakes, you will be whipped</i> (note the logical construction with the two future indicatives, the first in the <i>perfectum</i>, and the second in the <i>infectum</i>).',
      },
      {
        type: 'paragraph',
        text: '<b>2° The subjunctive is used</b> if one places oneself on the plane of pure hypothesis. If this hypothesis bears:<br/>— on the <b>future</b>, one uses the <i>present subjunctive</i> (potential):<br/>SI <i>caveam</i>, NON <i>cadam</i>, <i>if I were careful, I would not fall</i> (it is still possible for me to be careful);<br/>— on the <b>present</b>, one uses the <i>imperfect subjunctive</i> (unreal present / contrary to fact):<br/>SI <i>caverem</i> NON <i>caderem</i>, <i>if I were careful [now], I would not fall</i> (implying that it is excluded that I can still be careful: the supposition can no longer bear on reality);<br/>— on the <b>past</b>, one uses the <i>pluperfect subjunctive</i> (unreal past):<br/>SI <i>cavissem</i> NON <i>cecidissem</i>, <i>if I had been careful, I would not have fallen</i>.',
      },
    ],
  },

  // IV. Other Kinds of Clauses (§§ 79-80)
  {
    id: 'sec-79',
    numeral: '§ 79',
    title: 'Relative Clauses',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — IV. Other Kinds of Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: 'They are introduced by relative <b>pronouns</b>, <b>adjectives</b>, or <b>adverbs</b>.',
      },
      {
        type: 'paragraph',
        text: '<b>1°</b> If it is a simple statement of facts, the <b>indicative</b> is used:<br/>PORCELLUS, <b>qui</b> NUNQUAM <i>fuit</i> AMATOR BALNEORUM, HORRUIT, <i>Piglet, who was never a lover of baths, shuddered</i> (the author does not wish to insist on the causal relation that might be established between the subject’s tastes and the horror inspired in him by the sight of a bathtub).',
      },
      {
        type: 'paragraph',
        text: '<b>2°</b> If, on the contrary, one wishes to show more than the simple statement of facts, the <b>subjunctive</b> is used:<br/>PORCELLUS, <b>qui</b> NUNQUAM <i>fuisset</i> AMATOR BALNEORUM, HORRUIT, <i>Piglet, since (or because...) he had never been..., etc.</i> (Piglet has solid reasons to be horrified by the sight of the bathtub!).',
      },
      {
        type: 'paragraph',
        text: 'Moreover, the subjunctive is always used in certain expressions:<br/><i>Dignus</i> EST <b>qui</b> <i>imperet</i>, <i>he is worthy to command</i>.<br/>The consecutive link results from the adjective DIGNUS: he is worthy, and consequently he must command.',
      },
      {
        type: 'note',
        text: 'N.B. — Do not forget that relative words often go in pairs with demonstratives: IS... QUI, IBI... UBI, etc.<br/><b>Ubicumque</b> ERIS, <b>ibi</b> ERO, <i>wherever you are (will be), there I shall be</i>.',
      },
    ],
  },
  {
    id: 'sec-80',
    numeral: '§ 80',
    title: 'The Participle Serving as an Adverbial Clause',
    part: 'Second Part — Syntax',
    subpart: 'C. Syntax of the Sentence — IV. Other Kinds of Clauses',
    blocks: [
      {
        type: 'paragraph',
        text: '<b>1° Ablative absolute</b> (cf. § 61):<br/><b>Mercede promissa</b>, PUERUM ALENDUM DEDIT, <i>a reward having been promised</i> (that is: <i>after having promised a reward</i>) <i>she put the child out to nurse</i>.<br/>Here the ablative absolute is equivalent to a temporal adverbial clause.',
      },
      {
        type: 'paragraph',
        text: '<b>2° Other uses of the participle.</b><br/><i>a) Apposition to the subject:</i><br/>ITA LOCUTUS, RADOLPHUS, SEDIT, <i>having spoken thus, Ralph sat down</i> (<i>when he had spoken thus</i>).<br/><i>b) Apposition to the object:</i><br/>EUM DOMO EXEUNTEM VIDIMUS, <i>we saw him coming out of the house</i>.',
      },
      {
        type: 'note',
        text: 'N.B. — The subject or the object may be understood:<br/><i>a)</i> ITA LOCUTUS SEDIT;<br/><i>b)</i> DOMO EXEUNTEM VIDIMUS.',
      },
    ],
  },
];

export const BIBLIOGRAPHY: BookData['bibliography'] = {
  title: 'Bibliographical Index',
  intro:
    'The list that follows has only a strictly indicative value. Latin literature is so rich, works relating to Latin (grammars, dictionaries, etc.) are so numerous, and readers’ tastes can be so varied, that it is strictly impossible for us to recommend one work rather than another. We simply wished to give you here a general view of the main documents that inspired, closely or from afar, the writing of our method.\n\nThe numbers following certain of our references are the numbers of the lessons or exercises where you will encounter extracts from the cited work.',
  categories: [
    {
      heading: '1° Manuals and Various Aids',
      entries: [
        'PETITMANGIN. — <i>Grammaire latine</i>. Ed. J. de Gigord, Paris.',
        'MAROUZEAU. — <i>Introduction au latin</i>. Les Belles Lettres, Paris.',
        'MAROUZEAU. — <i>La prononciation du latin</i>. Les Belles Lettres, Paris.',
        'MAROUZEAU. — <i>L’ordre des mots dans la phrase latine</i>. Les Belles Lettres, Paris.',
        'BACCI. — <i>Lexicon eorum vocabulorum quae difficilius latine redduntur</i>. Ed. Studium, Vatican City.',
        'GAFFIOT. — <i>Dictionnaire illustré latin-français</i>. Hachette, Paris.',
        'BADELLINO. — <i>Dizionario italiano-latino</i>. Rosenberg et Sellier, Turin.',
        'BALSAN. — <i>Etude méthodique du vocabulaire latin-français</i>. Ed. Fernand Lanore (Hatier), Paris.',
      ],
    },
    {
      heading: '2° Exercises, Various Collections',
      entries: [
        'A. BOURGEOIS and J. LUPIN. — <i>Exercices latins</i> (4e/3e). Hachette (61, 73).',
        'O. BADELLINO. — <i>Latini loci selecti / Letture latine scelte</i>. Ed. Petrini, Turin.',
        'U. E. PAOLI. — <i>Apis Matina</i>. Sansoni, Florence.',
        'J. DELANNOY. — <i>Textes latins du moyen âge</i>. Ed. O.C.D.L., Paris (59, 60).',
        'J. DELANNOY. — <i>Textes latins modernes</i>. Ed. O.C.D.L., Paris (66, 67).',
        'M. LAVARENNE. — <i>Douze chansons latines</i>. Magnard, Paris (27, 41, 48, 56, 62).',
        'S. MORRIS. — <i>Carmina latina</i>. Centaur Books, Slough (G.B.) (13, 27, 48, 56, 62, 69, 76).',
        'S. MORRIS. — <i>Carmina Didymi</i>: 33⅓ rpm record comprising six of these songs. Same publisher, same address (69, 76).',
        'ARTHABER. — <i>Dizionario comparato di proverbi e modi proverbiali in sette lingue</i>. Hoepli, Milan.',
      ],
    },
    {
      heading: '3° Easy Modern Books, for Cursive Reading',
      entries: [
        'U. E. PAOLI. — <i>Ciceronis filius</i>. Ed. O.C.D.L., Paris.',
        '<i>Regulus vel pueri soli sapiunt</i> (“The Little Prince”, by SAINT-EXUPÉRY, translated into Latin by A. HAURY). Fernand Hazan, Paris (72, 73, 74, 75).',
        '<i>Winnie ille pu</i> (“Winnie the Pooh”, translated into Latin by A. LENARD). Methuen, London (79, 80).',
        'SUSANNA BAILS. — <i>Psyches et Cupidinis fabula, ex Apulei madaurensis libro</i>. Aubanel, Avignon (Bibliotheca Vitae Latinae).',
        'A. MICHEL. — <i>Selecta Carmina Medii Aevi - IX-XIII Saec.</i> (Same publisher and same collection as the preceding.)',
      ],
    },
    {
      heading: '4° Classical Works',
      note: '(Where we do not mention the name of the publisher, it is because we have used the text of the Collection des Universités de France, Ed. Les Belles Lettres, Paris. We point out to the reader that this excellent edition includes the Latin text and a French translation facing each page.)',
      entries: [
        'PLAUTUS. — <i>Aulularia</i> (81, 82, 83).',
        'CICERO. — <i>Catilinarians</i> (86). <i>Letters</i> (87). <i>Divisions of Oratory</i> (88).',
        'CAESAR. — <i>Gallic War</i> (89, 90).',
        'VIRGIL. — <i>The Aeneid</i>.',
        'PLINY THE YOUNGER. — <i>Letters</i> (95, 96).',
        'SAINT AUGUSTINE. — <i>Confessions</i> (51, 52).',
        'EINHARD. — <i>Life of Charlemagne</i> (54).',
      ],
    },
    {
      heading: '5° Technical Books',
      entries: [
        'VITRUVIUS. — <i>Architecture</i>. Panckoucke, Paris.',
        'FRONTINUS. — <i>On the Aqueducts of the City of Rome</i> (97, 99).',
        'NEWTON. — <i>Philosophiae naturalis principia mathematica</i>. S. Pepys, London (Henderson and Spalding).',
        'SOCCORSI. — <i>De physica quantica</i>. Pontificia Universitas Gregoriana, Rome.',
      ],
    },
    {
      heading: '6° Periodicals',
      entries: [
        '<i>Vita Latina</i>. Ed. Maison Aubanel Père, 7, place Saint-Pierre, Avignon (12, 43, 44, 53, 62, 68, 82).',
        '<i>Palaestra Latina</i>. San Antonio M. A. Claret, 37, Zaragoza (Spain) (6, 29, 69, 83).',
        '<i>Acta Diurna</i>. Centaur Books Ltd, 284 High Street, Slough, Bucks (England) (29, 99).',
        '<i>Latinitas</i>. Vatican City.',
      ],
    },
  ],
  colophon: [
    'PRINTED IN SEPTEMBER 1966',
    'BY ÉTABLISSEMENTS BUSSON',
    '117, RUE DES POISSONNIERS (18e)',
    'PARIS',
    'Legal deposit: 1966/3rd quarter; no. 4 336',
    'Publisher’s no.: 333',
  ],
};
