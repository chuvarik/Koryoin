export interface TimelineEra {
  id: string;
  period: string;
  title: string;
  location: string;
  summary: string;
  keyDetail: string;
}

export interface MapStop {
  id: string;
  stepNumber: number;
  name: string;
  region: string;
  years: string;
  xPercent: number;
  yPercent: number;
  summary: string;
  connection: string;
}

export interface BiographyChapter {
  id: 'roots' | 'achievement' | 'legacy';
  label: string;
  heading: string;
  text: string;
  highlightFact: string;
}

export interface BiographyPerson {
  id: string;
  name: string;
  years: string;
  birthplace: string;
  field: string;
  shortRole: string;
  imagePath: string;
  imageCaption: string;
  archiveNumber: string;
  quote: string;
  chapters: BiographyChapter[];
  milestones: { year: string; event: string }[];
  mapStopId: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedTopic: string;
}

export interface EnglishExpression {
  id: string;
  phrase: string;
  pronunciation: string;
  meaning: string;
  historicalExample: string;
  everydayExample: string;
  practicePrompt: string;
  practiceChoices: string[];
  correctChoiceIndex: number;
  practiceFeedback: string;
}

export const HERO_BANNER_IMAGE = '/src/assets/images/archival_migration_banner_1796020731874.jpg';
export const HISTORICAL_MAP_IMAGE = '/src/assets/images/historical_migration_map_1796020734104.jpg';

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'early-migration',
    period: '1863–1910s',
    title: 'Crossing the Border',
    location: 'Korean Peninsula to Russian Far East',
    summary:
      'Hunger and heavy taxes pushed Korean farmers north across the Tumen River into the Russian Far East.',
    keyDetail: 'Families built villages and planted rice near Vladivostok.',
  },
  {
    id: 'soviet-far-east',
    period: '1920s–1936',
    title: 'Life in Primorye',
    location: 'Primorsky Krai',
    summary:
      'Nearly 170,000 ethnic Koreans lived in the Russian Far East with their own schools, theater, and newspapers.',
    keyDetail: 'They called themselves Koryo-saram, meaning “people of Korea.”',
  },
  {
    id: 'deportation-1937',
    period: 'Autumn 1937',
    title: 'The Forced Train Journey',
    location: 'Trans-Siberian Railway',
    summary:
      'The Soviet government forced the entire Korean population onto cargo trains and sent them west to Central Asia.',
    keyDetail: 'The trip lasted weeks across Siberia with little food or warmth.',
  },
  {
    id: 'central-asia',
    period: '1938–1960s',
    title: 'Rebuilding in Central Asia',
    location: 'Kazakhstan & Uzbekistan',
    summary:
      'Arriving in empty steppes and marshes, Koryo-saram dug shelters and built irrigation canals to grow rice and cotton.',
    keyDetail: 'Korean collective farms soon set harvest records across the USSR.',
  },
  {
    id: 'cultural-legacy',
    period: '1970s–Present',
    title: 'Artists, Athletes & Writers',
    location: 'USSR & Post-Soviet States',
    summary:
      'New generations moved to major cities and became celebrated rock musicians, Olympic champions, and authors.',
    keyDetail: 'Today, about 500,000 Koryo-saram live across former Soviet states.',
  },
];

export const MAP_STOPS: MapStop[] = [
  {
    id: 'korea',
    stepNumber: 1,
    name: 'Northern Korea',
    region: 'Ancestral Homeland',
    years: '1860s–1910s',
    xPercent: 58.5,
    yPercent: 68.5,
    summary:
      'Farmers left northern Korean provinces during years of famine to find new land across the northern border.',
    connection: 'Ancestral home of Kim Pen Hwa and the grandparents of Viktor Tsoi, Nellie Kim, and Anatoly Kim.',
  },
  {
    id: 'primorye',
    stepNumber: 2,
    name: 'Vladivostok & Primorye',
    region: 'Russian Far East',
    years: '1863–1937',
    xPercent: 63.5,
    yPercent: 61.5,
    summary:
      'For seventy years, this coastal region hosted Korean farming villages, schools, and newspapers.',
    connection: 'Kim Pen Hwa was born near Vladivostok in 1905.',
  },
  {
    id: 'siberia-rail',
    stepNumber: 3,
    name: 'Trans-Siberian Route',
    region: 'Siberia Transit',
    years: 'Autumn 1937',
    xPercent: 44.0,
    yPercent: 42.5,
    summary:
      'Over 171,000 Koreans were transported 6,000 kilometers west on freight trains.',
    connection: 'This mass deportation reshaped every Koryo-saram family story.',
  },
  {
    id: 'central-asia',
    stepNumber: 4,
    name: 'Uzbekistan & Kazakhstan',
    region: 'Central Asian Steppes',
    years: '1937–Present',
    xPercent: 16.5,
    yPercent: 52.0,
    summary:
      'Settlers turned dry steppes and swamps into productive farms and lasting communities.',
    connection: 'Home to Kim Pen Hwa’s farm, Anatoly Kim’s birthplace, and Nellie Kim’s childhood.',
  },
];

export const BIOGRAPHIES: BiographyPerson[] = [
  {
    id: 'viktor-tsoi',
    name: 'Viktor Tsoi',
    years: '1962–1990',
    birthplace: 'Leningrad',
    field: 'Rock Music & Cinema',
    shortRole: 'Lead singer of the Soviet rock band Kino',
    imagePath: '/src/assets/images/portrait_viktor_tsoi_1796020732774.jpg',
    imageCaption: 'Plate I · Leningrad rooftop portrait, 1980s.',
    archiveNumber: 'ARC-1962',
    quote: 'Our hearts demand change. Our eyes demand change.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'From Kazakhstan to Leningrad',
        text: 'Viktor Tsoi was born in Leningrad in 1962. His father, Robert Tsoi, was a Koryo-saram engineer from Kazakhstan, and his mother was a Russian teacher. While working night shifts in a boiler room, Viktor wrote honest songs about everyday youth life.',
        highlightFact: 'His father’s family had been relocated from the Far East to Kyzylorda in 1937.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Voice of the Band Kino',
        text: 'In 1982, Viktor founded the rock band Kino. Songs like “Blood Type” and “We Wait for Change” captured the hopes of millions of young Soviet listeners. He also starred in the acclaimed 1988 film “The Needle.”',
        highlightFact: 'Kino’s 1990 Moscow concert drew over 62,000 people.',
      },
      {
        id: 'legacy',
        label: 'Legacy',
        heading: 'Remembered Across Eurasia',
        text: 'Viktor died in a car crash in 1990 at age 28. Fans wrote “Tsoi is alive!” on walls across the USSR. Today, students in Russia, Central Asia, and South Korea still sing his songs.',
        highlightFact: 'Memorial monuments stand in Almaty, Moscow, and St. Petersburg.',
      },
    ],
    milestones: [
      { year: '1962', event: 'Born in Leningrad to a Koryo-saram father and Russian mother.' },
      { year: '1982', event: 'Formed Kino and recorded debut album “45.”' },
      { year: '1988', event: 'Released “Blood Type” and starred in “The Needle.”' },
      { year: '1990', event: 'Final stadium concert in Moscow before passing at age 28.' },
    ],
  },
  {
    id: 'nellie-kim',
    name: 'Nellie Kim',
    years: 'Born 1957',
    birthplace: 'Shurab, Tajikistan',
    field: 'Olympic Gymnastics',
    shortRole: 'Five-time Olympic gold medalist',
    imagePath: '/src/assets/images/portrait_nellie_kim_1796020732973.jpg',
    imageCaption: 'Plate II · Olympic gymnasium training study, mid-1970s.',
    archiveNumber: 'ARC-1957',
    quote: 'Gymnastics taught me that strength and grace always belong together.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'Training in Southern Kazakhstan',
        text: 'Nellie Kim was born in 1957 to a Korean father and a Tatar mother. She grew up in Shymkent, Kazakhstan, where she began training at age nine in a modest local gymnasium.',
        highlightFact: 'She rose to world level far from Moscow’s elite sports centers.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Perfect Tens in Montreal',
        text: 'At the 1976 Montreal Olympics, 19-year-old Nellie won three gold medals. She became the second gymnast in Olympic history to earn a perfect 10.0, scoring tens on both vault and floor.',
        highlightFact: 'She won five Olympic gold medals across 1976 and 1980.',
      },
      {
        id: 'legacy',
        label: 'Legacy',
        heading: 'Shaping the Sport',
        text: 'Several official gymnastics elements still carry her name. After retiring, she served as an international judge and vice president of the International Gymnastics Federation.',
        highlightFact: 'Inducted into the International Gymnastics Hall of Fame in 1999.',
      },
    ],
    milestones: [
      { year: '1957', event: 'Born in Tajikistan; raised in Shymkent, Kazakhstan.' },
      { year: '1976', event: 'Won 3 gold medals and scored two perfect 10s in Montreal.' },
      { year: '1980', event: 'Won 2 more gold medals at the Moscow Olympics.' },
      { year: '1999', event: 'Entered the International Gymnastics Hall of Fame.' },
    ],
  },
  {
    id: 'kim-pen-hwa',
    name: 'Kim Pen Hwa',
    years: '1905–1974',
    birthplace: 'Near Vladivostok',
    field: 'Agriculture & Leadership',
    shortRole: 'Chairman of Uzbekistan’s Polar Star farm',
    imagePath: '/src/assets/images/portrait_kim_pen_hwa_1796020732711.jpg',
    imageCaption: 'Plate III · Inspecting rice harvest in Uzbekistan, 1950s.',
    archiveNumber: 'ARC-1905',
    quote: 'When people work side by side, even empty marshland can feed thousands.',
    mapStopId: 'primorye',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'From Primorye to Uzbekistan',
        text: 'Born near Vladivostok in 1905, Kim Pen Hwa grew up in a Korean farming village. During the 1937 deportation, he traveled by freight train with his community to swampy land near Tashkent.',
        highlightFact: 'His parents had migrated from northern Korea in search of farmland.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Building the Polar Star Farm',
        text: 'In 1940, Kim became chairman of the Polar Star collective farm and led it for 34 years. Using Korean rice-farming skill, his team drained marshes and set Soviet harvest records.',
        highlightFact: 'Awarded Hero of Socialist Labor twice, in 1948 and 1951.',
      },
      {
        id: 'legacy',
        label: 'Legacy',
        heading: 'Schools, Hospitals & Pride',
        text: 'Kim reinvested farm income into brick homes, schools, a hospital, and a cultural center for Korean and Uzbek neighbors alike. A museum near Tashkent preserves his story today.',
        highlightFact: 'A street and museum in Uzbekistan remain named in his honor.',
      },
    ],
    milestones: [
      { year: '1905', event: 'Born in a Korean settlement near Vladivostok.' },
      { year: '1937', event: 'Relocated to Uzbekistan during the mass deportation.' },
      { year: '1940', event: 'Became chairman of the Polar Star collective farm.' },
      { year: '1951', event: 'Awarded a second Hero of Socialist Labor medal.' },
    ],
  },
  {
    id: 'anatoly-kim',
    name: 'Anatoly Kim',
    years: 'Born 1939',
    birthplace: 'Sergievka, Kazakhstan',
    field: 'Literature & Translation',
    shortRole: 'Novelist blending Korean memory and Russian prose',
    imagePath: '/src/assets/images/portrait_anatoly_kim_1796020732837.jpg',
    imageCaption: 'Plate IV · Author at his study desk, 1980s.',
    archiveNumber: 'ARC-1939',
    quote: 'Through stories, distant ancestors and modern readers meet at the same table.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'Between Kazakhstan and Sakhalin',
        text: 'Anatoly Kim was born in southern Kazakhstan in 1939, two years after his parents’ deportation. He later moved to Sakhalin Island and studied art and literature in Moscow.',
        highlightFact: 'Graduated from the Maxim Gorky Literature Institute in 1971.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'A Distinct Literary Voice',
        text: 'In the 1970s and 1980s, his novels—including “Lotus,” “The Squirrel,” and “Father-Forest”—gained wide acclaim. His writing joins Korean family memory with classic Russian storytelling.',
        highlightFact: 'His books have been translated into more than twenty languages.',
      },
      {
        id: 'legacy',
        label: 'Legacy',
        heading: 'Bridging Korea and Russia',
        text: 'Anatoly Kim mentored younger authors for decades and translated Kazakh and Russian works. When his novels appeared in Seoul, his family’s century-long journey came full circle.',
        highlightFact: 'Recipient of Russia’s Yasnaya Polyana Literary Award.',
      },
    ],
    milestones: [
      { year: '1939', event: 'Born in southern Kazakhstan after the 1937 relocation.' },
      { year: '1971', event: 'Graduated from Moscow’s Gorky Literature Institute.' },
      { year: '1984', event: 'Published the celebrated novel “The Squirrel.”' },
      { year: '2000s', event: 'Novels translated into Korean, English, and Japanese.' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    relatedTopic: 'History · 1937 Relocation',
    question: 'In 1937, where did the Soviet government force Koryo-saram families to move?',
    options: [
      'From Korea to Japan',
      'From the Russian Far East to Central Asia (Kazakhstan and Uzbekistan)',
      'From Moscow to Western Europe',
      'From Central Asia to Siberia',
    ],
    correctIndex: 1,
    explanation:
      'In autumn 1937, over 171,000 Koreans were sent by freight train from the Russian Far East to Kazakhstan and Uzbekistan.',
  },
  {
    id: 2,
    relatedTopic: 'Viktor Tsoi',
    question: 'Why did Viktor Tsoi’s band Kino matter so much to young Soviet listeners?',
    options: [
      'They played only classical orchestral music',
      'They sang honest rock songs calling for social and personal change',
      'They were a famous sports team from Tashkent',
      'They sang exclusively in English',
    ],
    correctIndex: 1,
    explanation:
      'Tsoi’s direct, poetic lyrics—especially “We Wait for Change”—spoke for an entire generation in the late 1980s.',
  },
  {
    id: 3,
    relatedTopic: 'Nellie Kim',
    question: 'What did Nellie Kim achieve at the 1976 Montreal Olympic Games?',
    options: [
      'She won gold in figure skating',
      'She won three gold medals and scored two perfect 10.0 marks in gymnastics',
      'She coached the Uzbek soccer team',
      'She won the Olympic marathon',
    ],
    correctIndex: 1,
    explanation:
      'At age 19, Nellie Kim won three gold medals and became the second gymnast in history to score a perfect 10.0.',
  },
  {
    id: 4,
    relatedTopic: 'Kim Pen Hwa',
    question: 'How did Kim Pen Hwa support his community in Uzbekistan?',
    options: [
      'He opened a rock music club in Moscow',
      'He turned marshland into the Polar Star farm and built schools and hospitals',
      'He translated Korean novels into Russian',
      'He built railways across Europe',
    ],
    correctIndex: 1,
    explanation:
      'Kim Pen Hwa led the Polar Star collective farm for 34 years, turning swamps into record-producing rice fields.',
  },
  {
    id: 5,
    relatedTopic: 'Anatoly Kim',
    question: 'What makes Anatoly Kim’s novels distinctive?',
    options: [
      'They blend Korean heritage and family memory with Russian prose',
      'They are technical manuals on rice farming',
      'They list official Olympic gymnastics rules',
      'They were published as silent picture books',
    ],
    correctIndex: 0,
    explanation:
      'Anatoly Kim combines Korean philosophy, nature, and family history with Russian literary tradition.',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 'rite-of-passage',
    phrase: 'a rite of passage',
    pronunciation: '/ə raɪt əv ˈpæsɪdʒ/',
    meaning: 'An important event or experience that marks a new stage in life.',
    historicalExample:
      'For many Soviet young people in the 1980s, going to a Kino concert was a rite of passage.',
    everydayExample:
      'Giving your first presentation in English is a rite of passage at university.',
    practicePrompt: 'Choose the sentence that uses “a rite of passage” correctly:',
    practiceChoices: [
      'Moving into a university dormitory is a rite of passage for many new students.',
      'Please buy a rite of passage at the grocery store before dinner.',
    ],
    correctChoiceIndex: 0,
    practiceFeedback: 'Correct. It refers to a meaningful step into a new stage of life.',
  },
  {
    id: 'keep-at-arms-length',
    phrase: 'keep someone at arm’s length',
    pronunciation: '/kiːp ˈsʌmwʌn æt ɑːrmz leŋθ/',
    meaning: 'To stay polite while keeping a safe distance, without getting too close.',
    historicalExample:
      'During tense political years, strict officials kept border communities at arm’s length.',
    everydayExample:
      'When you meet someone unreliable, it is wise to keep them at arm’s length.',
    practicePrompt: 'What does it mean if you “keep someone at arm’s length”?',
    practiceChoices: [
      'You invite them to live in your home right away.',
      'You avoid becoming too close or trusting them too quickly.',
    ],
    correctChoiceIndex: 1,
    practiceFeedback: 'Correct. Keeping someone at arm’s length means maintaining a careful distance.',
  },
  {
    id: 'take-with-grain-of-salt',
    phrase: 'take it with a grain of salt',
    pronunciation: '/teɪk ɪt wɪð ə ɡreɪn əv sɔːlt/',
    meaning: 'To listen carefully and not believe everything completely without checking.',
    historicalExample:
      'Historians take old 1930s newspaper reports with a grain of salt and check real letters too.',
    everydayExample:
      'If a rumor has no proof, you should take it with a grain of salt.',
    practicePrompt: 'Complete the sentence: When reading a post without sources, _____.',
    practiceChoices: [
      'take it with a grain of salt',
      'put it on the train',
    ],
    correctChoiceIndex: 0,
    practiceFeedback: 'Correct. Taking something with a grain of salt means thinking critically before believing it.',
  },
];
