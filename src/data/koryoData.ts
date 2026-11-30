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
      'In the late 1800s, poor harvests and heavy taxes pushed many Korean farmers to move north across the Tumen River into the Russian Far East.',
    keyDetail:
      'Near Vladivostok and Posyet, families cleared wild land, built Korean schools, and planted rice in cold northern soil.',
  },
  {
    id: 'soviet-far-east',
    period: '1920s–1936',
    title: 'Growing Communities in Primorye',
    location: 'Primorsky Krai (Russian Far East)',
    summary:
      'Under early Soviet rule, Koreans in the Far East created hundreds of villages, Korean-language newspapers, a theater, and farming cooperatives.',
    keyDetail:
      'By the mid-1930s, nearly 170,000 ethnic Koreans lived in the Russian Far East and called themselves Koryo-saram.',
  },
  {
    id: 'deportation-1937',
    period: 'Autumn 1937',
    title: 'The Forced Train Journey',
    location: 'Trans-Siberian Railway to Central Asia',
    summary:
      'In 1937, the Soviet government forced the entire Korean population of the Far East onto cargo trains and sent them thousands of kilometers west to Central Asia.',
    keyDetail:
      'Families had only days to pack. The long train trip across Siberia lasted weeks in crowded freight cars with little food.',
  },
  {
    id: 'central-asia',
    period: '1938–1960s',
    title: 'Rebuilding in Kazakhstan & Uzbekistan',
    location: 'Central Asia',
    summary:
      'Arriving in empty steppes and marshlands, Koryo-saram survived harsh winters by digging mud shelters and working together to build irrigation canals.',
    keyDetail:
      'Within ten years, Korean collective farms in Uzbekistan and Kazakhstan became famous across the USSR for record rice and cotton harvests.',
  },
  {
    id: 'cultural-legacy',
    period: '1970s–Present',
    title: 'Artists, Athletes, and Global Voices',
    location: 'Leningrad, Moscow & Central Asia',
    summary:
      'Later generations moved to major Soviet cities. They became celebrated rock musicians, Olympic champions, doctors, engineers, and writers.',
    keyDetail:
      'Today, about 500,000 Koryo-saram live across former Soviet countries, keeping family traditions alive while bridging Korean and Eurasian cultures.',
  },
];

export const MAP_STOPS: MapStop[] = [
  {
    id: 'korea',
    stepNumber: 1,
    name: 'Northern Korea',
    region: 'Starting Homeland',
    years: '1860s–1910s',
    xPercent: 58.5,
    yPercent: 68.5,
    summary:
      'Families left northern Korean provinces during years of famine and political trouble, walking north across the border in search of farmland.',
    connection: 'Ancestral homeland of Kim Pen Hwa and the grandparents of Viktor Tsoi, Nellie Kim, and Anatoly Kim.',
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
      'For over seventy years, this coastal region was the center of Korean life in Russia, with Korean schools, newspapers, and rice farms.',
    connection: 'Kim Pen Hwa was born near Vladivostok in 1905 and grew up in this Korean-Russian community.',
  },
  {
    id: 'siberia-rail',
    stepNumber: 3,
    name: 'Trans-Siberian Route',
    region: 'Siberia Transit Corridor',
    years: 'September–November 1937',
    xPercent: 44.0,
    yPercent: 42.5,
    summary:
      'Over 171,000 Korean men, women, and children were moved more than 6,000 kilometers west on freight trains across Siberia.',
    connection: 'This forced relocation scattered families but created deep solidarity across generations.',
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
      'Koryo-saram turned dry steppes and swampy river valleys into green farmland and thriving towns near Tashkent, Kyzylorda, and Almaty.',
    connection: 'Kim Pen Hwa led Uzbekistan’s Polar Star farm; Anatoly Kim was born in southern Kazakhstan; Viktor Tsoi’s father grew up in Kyzylorda.',
  },
];

export const BIOGRAPHIES: BiographyPerson[] = [
  {
    id: 'viktor-tsoi',
    name: 'Viktor Tsoi',
    years: '1962–1990',
    birthplace: 'Leningrad (St. Petersburg)',
    field: 'Rock Music & Cinema',
    shortRole: 'Voice of a generation and lead singer of the band Kino',
    imagePath: '/src/assets/images/portrait_viktor_tsoi_1796020732774.jpg',
    imageCaption: 'Archival plate: Young singer with acoustic guitar on a Leningrad rooftop, 1980s.',
    archiveNumber: 'ARC-KS-1962',
    quote: 'Our hearts demand change. Our eyes demand change.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'From Kazakhstan to Leningrad',
        text: 'Viktor Tsoi was born in Leningrad in 1962. His father, Robert Tsoi, was a Koryo-saram engineer from Kyzylorda, Kazakhstan, and his mother, Valentina, was a Russian teacher. Growing up, Viktor loved drawing, wood carving, and playing the guitar. While working a night job shoveling coal in a boiler room, he wrote simple, honest songs about everyday youth life.',
        highlightFact: 'Father Robert Tsoi’s family had been relocated from the Russian Far East to Kazakhstan in 1937.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Leader of the Band Kino',
        text: 'In 1982, Viktor founded the rock group Kino. Their clear guitar melodies and poetic lyrics spoke directly to young people across the Soviet Union during a time of huge social change. His hit songs like “Blood Type” and “We Wait for Change” filled huge stadiums. He also starred in the famous 1988 film “The Needle,” filmed in Kazakhstan.',
        highlightFact: 'Kino’s 1990 concert at Moscow’s Luzhniki Stadium drew over 62,000 fans.',
      },
      {
        id: 'legacy',
        label: 'Cultural Legacy',
        heading: '“Tsoi Lives” Across Generations',
        text: 'Viktor Tsoi died tragically in a car accident in August 1990 at age 28. Fans immediately wrote “Tsoi is alive!” on brick walls in Moscow, St. Petersburg, and Almaty. More than thirty years later, university students in Russia, Central Asia, and South Korea still sing his songs and visit the famous Tsoi Wall in Moscow.',
        highlightFact: 'A memorial statue of Viktor Tsoi stands in Almaty, Kazakhstan, and a Seoul street tribute honors his Korean heritage.',
      },
    ],
    milestones: [
      { year: '1962', event: 'Born in Leningrad to a Koryo-saram father and Russian mother.' },
      { year: '1982', event: 'Formed rock band Kino and recorded debut album “45.”' },
      { year: '1988', event: 'Released “Gruppa Krovi” (Blood Type) and starred in “The Needle.”' },
      { year: '1990', event: 'Final stadium concert in Moscow before passing at age 28.' },
    ],
  },
  {
    id: 'nellie-kim',
    name: 'Nellie Kim',
    years: 'Born 1957',
    birthplace: 'Shurab, Tajikistan',
    field: 'Olympic Gymnastics',
    shortRole: 'Five-time Olympic gold medalist and gymnastics pioneer',
    imagePath: '/src/assets/images/portrait_nellie_kim_1796020732973.jpg',
    imageCaption: 'Archival plate: Soviet artistic gymnast in arena training stance, mid-1970s.',
    archiveNumber: 'ARC-KS-1957',
    quote: 'Gymnastics taught me that strength and grace always belong together.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'Growing Up in Central Asia',
        text: 'Nellie Kim was born in 1957 in Tajikistan to a Sakhalin Korean father, Vladimir Kim, and a Tatar mother, Alfiya. Soon after, her family moved to Shymkent in southern Kazakhstan. She started gymnastics at age nine and trained every day after school in a small local gym.',
        highlightFact: 'She trained in Shymkent, Kazakhstan, far from Moscow’s big sports academies.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Making Olympic History in 1976',
        text: 'At the 1976 Montreal Olympics, 19-year-old Nellie Kim amazed the world with her speed, power, and joyful smile. She won three gold medals and became the second gymnast in history—after Nadia Comăneci—to score a perfect 10.0, earning perfect tens on both the vault and floor exercise.',
        highlightFact: 'She won 5 Olympic gold medals across the 1976 Montreal and 1980 Moscow Games.',
      },
      {
        id: 'legacy',
        label: 'Cultural Legacy',
        heading: 'Shaping Modern Gymnastics',
        text: 'Several official gymnastics skills are still named after Nellie Kim today. After retiring as an athlete, she became an international judge, coach, and leader in the International Gymnastics Federation (FIG), helping guide the sport worldwide and inspiring young Korean-descended athletes everywhere.',
        highlightFact: 'Inducted into the International Gymnastics Hall of Fame in 1999.',
      },
    ],
    milestones: [
      { year: '1957', event: 'Born in Shurab, Tajikistan; raised in Shymkent, Kazakhstan.' },
      { year: '1976', event: 'Won 3 gold medals and scored two perfect 10s in Montreal.' },
      { year: '1980', event: 'Won 2 more gold medals at the Moscow Olympic Games.' },
      { year: '1999', event: 'Honored in the International Gymnastics Hall of Fame.' },
    ],
  },
  {
    id: 'kim-pen-hwa',
    name: 'Kim Pen Hwa',
    years: '1905–1974',
    birthplace: 'Near Vladivostok, Russian Far East',
    field: 'Agriculture & Community Leadership',
    shortRole: 'Leader who built Uzbekistan’s famous Polar Star farm',
    imagePath: '/src/assets/images/portrait_kim_pen_hwa_1796020732711.jpg',
    imageCaption: 'Archival plate: Collective farm chairman inspecting Central Asian rice stalks, 1950s.',
    archiveNumber: 'ARC-KS-1905',
    quote: 'When people work side by side, even empty marshland can feed thousands.',
    mapStopId: 'primorye',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'From Far East Villages to Central Asia',
        text: 'Kim Pen Hwa was born in 1905 in a Korean farming village near Vladivostok. When the 1937 forced relocation happened, he traveled with his community by train to Uzbekistan. They arrived at a swampy, mosquito-filled area near Tashkent with almost no houses or tools.',
        highlightFact: 'His parents had originally migrated from northern Korea to Russia in search of farmland.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'Building the Polar Star Collective Farm',
        text: 'In 1940, Kim Pen Hwa became chairman of the “Polyarnaya Zvezda” (Polar Star) collective farm and led it for 34 years. Using Korean rice-growing wisdom and teamwork, his farmers drained the swamps, built canals, and turned the land into one of the richest farms in the Soviet Union, producing record harvests of rice and cotton.',
        highlightFact: 'He was awarded the Soviet Union’s highest civilian honor, Hero of Socialist Labor, twice (1948 and 1951).',
      },
      {
        id: 'legacy',
        label: 'Cultural Legacy',
        heading: 'Schools, Hospitals, and Lasting Pride',
        text: 'Kim Pen Hwa used the farm’s success to build clean housing, schools, a hospital, a library, and a cultural center for both Korean and Uzbek neighbors. Today, a museum in Uzbekistan preserves his story as a symbol of hard work, generosity, and friendship between peoples.',
        highlightFact: 'A street and historical museum near Tashkent remain dedicated to Kim Pen Hwa.',
      },
    ],
    milestones: [
      { year: '1905', event: 'Born in Chapigou Korean settlement in Primorsky Krai.' },
      { year: '1937', event: 'Relocated to Uzbekistan during the mass Soviet deportation.' },
      { year: '1940', event: 'Became chairman of the Polar Star collective farm near Tashkent.' },
      { year: '1951', event: 'Received his second Hero of Socialist Labor medal for record harvests.' },
    ],
  },
  {
    id: 'anatoly-kim',
    name: 'Anatoly Kim',
    years: 'Born 1939',
    birthplace: 'Sergievka, Southern Kazakhstan',
    field: 'Literature & Translation',
    shortRole: 'Acclaimed novelist blending Korean heritage and Russian prose',
    imagePath: '/src/assets/images/portrait_anatoly_kim_1796020732837.jpg',
    imageCaption: 'Archival plate: Writer at wooden study desk with manuscripts and books, 1980s.',
    archiveNumber: 'ARC-KS-1939',
    quote: 'Through stories, distant ancestors and modern readers meet at the same table.',
    mapStopId: 'central-asia',
    chapters: [
      {
        id: 'roots',
        label: 'Early Roots',
        heading: 'Childhood Between Kazakhstan and Sakhalin',
        text: 'Anatoly Kim was born in Kazakhstan in 1939, just two years after his parents were deported from the Russian Far East. Later, his family moved to Sakhalin Island, where his father taught Korean children. Anatoly first studied painting in Moscow before discovering that his true talent was writing.',
        highlightFact: 'He graduated from the Maxim Gorky Literature Institute in Moscow in 1971.',
      },
      {
        id: 'achievement',
        label: 'Breakthrough',
        heading: 'A Unique Voice in Soviet Literature',
        text: 'In the 1970s and 1980s, Anatoly Kim became one of the most admired writers in the Soviet Union. His novels—including “Lotus,” “The Squirrel,” and “Father-Forest”—mix gentle humor, philosophy, nature, and Korean ideas about family memory. His books have been translated into more than twenty languages.',
        highlightFact: 'His novels blend Korean folk memory with classic Russian storytelling traditions.',
      },
      {
        id: 'legacy',
        label: 'Cultural Legacy',
        heading: 'Connecting Korea and Russia Through Books',
        text: 'Anatoly Kim also translated famous Kazakh and Russian works and taught young writers for decades. In the 1990s and 2000s, he visited South Korea and saw his books published in Korean—completing a cultural circle his grandparents started over a century earlier.',
        highlightFact: 'Winner of major literary honors including Russia’s Yasnaya Polyana Award.',
      },
    ],
    milestones: [
      { year: '1939', event: 'Born in southern Kazakhstan shortly after his family’s relocation.' },
      { year: '1971', event: 'Graduated from Moscow’s Gorky Literature Institute.' },
      { year: '1984', event: 'Published the widely celebrated novel “Belka” (The Squirrel).' },
      { year: '2000s', event: 'Works widely translated into Korean, English, French, and Japanese.' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    relatedTopic: 'History · 1937 Relocation',
    question: 'In 1937, where did the Soviet government force almost all Koryo-saram families to move?',
    options: [
      'From the Korean Peninsula to Tokyo',
      'From the Russian Far East to Central Asia (Kazakhstan and Uzbekistan)',
      'From Moscow to Western Europe',
      'From Central Asia to Siberia',
    ],
    correctIndex: 1,
    explanation:
      'In autumn 1937, over 171,000 Koreans living in the Russian Far East were put on trains and sent thousands of kilometers west to Kazakhstan and Uzbekistan.',
  },
  {
    id: 2,
    relatedTopic: 'Biography · Viktor Tsoi',
    question: 'Why did Viktor Tsoi’s band Kino become so meaningful to young people in the 1980s?',
    options: [
      'They only played traditional classical orchestra music',
      'They sang honest, poetic rock songs calling for personal and social change',
      'They were a sports team from Tashkent',
      'They performed exclusively in English for foreign tourists',
    ],
    correctIndex: 1,
    explanation:
      'Viktor Tsoi wrote direct, poetic lyrics about freedom and daily life, making songs like “We Wait for Change” anthems for an entire generation.',
  },
  {
    id: 3,
    relatedTopic: 'Biography · Nellie Kim',
    question: 'What historic achievement did Nellie Kim accomplish at the 1976 Montreal Olympics?',
    options: [
      'She became the first Korean-descended Olympic figure skater',
      'She won three gold medals and scored two perfect 10.0 marks in gymnastics',
      'She coached the Uzbek national soccer team',
      'She won a gold medal in marathon running',
    ],
    correctIndex: 1,
    explanation:
      'At age 19, Nellie Kim won three gold medals in Montreal and became the second gymnast in Olympic history to achieve a perfect 10.0.',
  },
  {
    id: 4,
    relatedTopic: 'Biography · Kim Pen Hwa',
    question: 'How did Kim Pen Hwa help his community survive and thrive in Uzbekistan?',
    options: [
      'He opened a famous rock music club in Moscow',
      'He turned swampy land into the Polar Star collective farm, producing record rice harvests',
      'He translated Korean fairy tales into Russian',
      'He built railways across Europe',
    ],
    correctIndex: 1,
    explanation:
      'Kim Pen Hwa led the Polar Star farm for 34 years, transforming empty marshland into fertile fields and building schools and hospitals for everyone.',
  },
  {
    id: 5,
    relatedTopic: 'Biography · Anatoly Kim',
    question: 'What makes Anatoly Kim’s novels special in Soviet and world literature?',
    options: [
      'They combine Russian literary storytelling with Korean family memory and philosophy',
      'They are technical textbooks about rice farming',
      'They are collections of Olympic gymnastics rules',
      'They were written entirely as silent comic books',
    ],
    correctIndex: 0,
    explanation:
      'Anatoly Kim’s novels, such as “The Squirrel” and “Father-Forest,” weave together Korean heritage, nature, and Russian prose.',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 'put-down-roots',
    phrase: 'Put down roots',
    pronunciation: '/pʊt daʊn ruːts/',
    meaning: 'To settle in a new place, build a home, and become part of the local community.',
    historicalExample:
      'After arriving in Central Asia in 1937, Koryo-saram families worked hard to put down roots in Kazakhstan and Uzbekistan.',
    everydayExample:
      'After studying in Seoul for two years, Maria decided to put down roots and look for a job there.',
    practicePrompt: 'Choose the sentence that uses “put down roots” correctly:',
    practiceChoices: [
      'Even in a strange new city, my grandparents planted gardens and put down roots.',
      'Please put down roots on the table before the train leaves in five minutes.',
    ],
    correctChoiceIndex: 0,
    practiceFeedback: 'Correct! Just like a tree growing deep roots, “put down roots” means settling and building a life in a new place.',
  },
  {
    id: 'rise-to-the-occasion',
    phrase: 'Rise to the occasion',
    pronunciation: '/raɪz tuː ði əˈkeɪʒən/',
    meaning: 'To show courage, skill, and strong effort when facing a difficult test or big moment.',
    historicalExample:
      'In the 1976 Olympic arena, Nellie Kim rose to the occasion and earned two perfect 10s.',
    everydayExample:
      'Our team was nervous before the final presentation, but everyone rose to the occasion.',
    practicePrompt: 'What does it mean if a student “rises to the occasion” during a tough exam?',
    practiceChoices: [
      'They leave the classroom early because it is too hard.',
      'They stay calm and perform at their very best under pressure.',
    ],
    correctChoiceIndex: 1,
    practiceFeedback: 'Well done! “Rise to the occasion” describes stepping up and doing great work when it matters most.',
  },
  {
    id: 'leave-a-lasting-mark',
    phrase: 'Leave a lasting mark',
    pronunciation: '/liːv ə ˈlæstɪŋ mɑːrk/',
    meaning: 'To make an important contribution that people remember and admire for many years.',
    historicalExample:
      'Viktor Tsoi’s songs and Anatoly Kim’s novels left a lasting mark on culture across Eurasia.',
    everydayExample:
      'A kind teacher can leave a lasting mark on their students’ lives.',
    practicePrompt: 'Complete the sentence: Kim Pen Hwa’s schools and farms _____ on Uzbekistan.',
    practiceChoices: [
      'left a lasting mark',
      'forgot a lasting mark',
    ],
    correctChoiceIndex: 0,
    practiceFeedback: 'Exactly right! “Left a lasting mark” is the past tense used when someone’s positive impact continues today.',
  },
];
