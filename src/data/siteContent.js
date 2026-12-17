const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

export const schoolInfo = {
  name: 'Mount Carmel School',
  subtitle: 'Kadaganchi, Kalaburagi',
  location: 'Carmel Giri, Kadaganchi, Kalaburagi, Karnataka',
  website: 'https://mountcarmelkalaburagi.com/',
  tagline: 'Christmas Greetings 2026',
  year: 2026,
  newYear: 2027,
  logoPath: asset('images/school-logo.png'),
  logoFallback: asset('images/school-logo.svg'),
};

export const heroContent = {
  eyebrow: 'Mount Carmel School · Kalaburagi · Christmas 2026',
  headingPrefix: 'A Christmas Filled With',
  headingAccent: 'Love & Togetherness',
  heading: 'A Christmas Filled With Love & Togetherness',
  message:
    'From the serene campus of Carmel Giri to every Mount Carmel home — may this sacred season surround our beloved parents, teachers, and students with warmth, grace, and quiet peace.',
  ctaLabel: 'Explore Christmas Wishes',
  ctaHref: '#christmas-message',
  scrollCueLabel: 'Scroll to Read Our Christmas Letter',
  image: {
    src: asset('images/hero/school-family-hero.jpg'),
    expectedPath: 'public/images/hero/school-family-hero.jpg',
    label: 'Mount Carmel School Campus',
    alt: 'Mount Carmel School campus in Kadaganchi, Kalaburagi',
    aspectRatio: '16 / 9',
  },
};

export const messageContent = {
  eyebrow: 'A Letter From Carmel Giri',
  heading: 'Dear Parents & Beloved Families',
  salutation: 'Warmest Christmas Greetings,',
  paragraphs: [
    'As winter light settles gently over Carmel Giri and another blessed year draws to a close, we pause with profound gratitude to celebrate the finest gift entrusted to Mount Carmel School: your children, and the cherished partnership we share with every family.',
    'Throughout 2026, our classrooms and campus grounds have been alive with wonder, kindness, discipline, and joyful milestones. Every bright achievement blooms because parents, teachers, and students walk hand in hand in faith, patience, and mutual trust.',
    'This Christmas, we pray your home is filled with unhurried laughter around the family table, songs that linger in the heart, and the timeless peace of being surrounded by the ones you hold dearest.',
  ],
  signOff: 'With prayers, gratitude, and festive blessings,',
  signature: 'Management, Principal, Teachers & Staff — Mount Carmel School',
};

export const schoolMemories = {
  eyebrow: 'Chapter I · Campus Chronicles',
  heading: 'Cherished School Memories',
  subtitle:
    'Moments of wonder, friendship, and celebration captured across our Mount Carmel campus in Kadaganchi, Kalaburagi.',
  photos: [
    {
      id: 'memory-1',
      index: '01',
      title: 'Home on Carmel Giri',
      src: asset('images/school/memory-1.jpg'),
      expectedPath: 'public/images/school/memory-1.jpg',
      label: 'Mount Carmel Campus Kadaganchi',
      alt: 'Mount Carmel School campus at Kadaganchi, Kalaburagi',
      caption: 'Our serene campus where values, friendship, and curiosity grow each day.',
      aspectRatio: '16 / 10',
    },
    {
      id: 'memory-2',
      index: '02',
      title: 'Joyful Gatherings',
      src: asset('images/school/memory-2.jpg'),
      expectedPath: 'public/images/school/memory-2.jpg',
      label: 'School Celebration Moment',
      alt: 'Students and teachers celebrating together on the Mount Carmel campus',
      caption: 'Voices lifted in carols, laughter, and shared spirit across campus.',
      aspectRatio: '4 / 5',
    },
    {
      id: 'memory-3',
      index: '03',
      title: 'Festive Fellowship',
      src: asset('images/school/memory-3.jpg'),
      expectedPath: 'public/images/school/memory-3.jpg',
      label: 'Campus Festive Event',
      alt: 'Mount Carmel School students gathered during festive celebrations',
      caption: 'Warm traditions that weave each school year into lifelong memories.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'memory-4',
      index: '04',
      title: 'Bright Young Hearts',
      src: asset('images/school/memory-4.jpg'),
      expectedPath: 'public/images/school/memory-4.jpg',
      label: 'Student Life & Celebrations',
      alt: 'Students smiling during school Christmas activities',
      caption: 'Every child bringing enthusiasm, warmth, and wonder to our halls.',
      aspectRatio: '1 / 1',
    },
    {
      id: 'memory-5',
      index: '05',
      title: 'Guided With Care',
      src: asset('images/school/memory-5.jpg'),
      expectedPath: 'public/images/school/memory-5.jpg',
      label: 'Campus Harmony & Learning',
      alt: 'Mount Carmel students and staff sharing festive cheer',
      caption: 'Mentors and students united in kindness, grace, and encouragement.',
      aspectRatio: '3 / 2',
    },
    {
      id: 'memory-6',
      index: '06',
      title: 'Spirit of Excellence',
      src: asset('images/school/memory-6.jpg'),
      expectedPath: 'public/images/school/memory-6.jpg',
      label: 'Mount Carmel Community',
      alt: 'Mount Carmel School institution highlight photograph',
      caption: 'Nurturing character, wisdom, and joyful confidence for tomorrow.',
      aspectRatio: '4 / 5',
    },
  ],
};

export const parentGallery = {
  eyebrow: 'Chapter II · Home & School Bond',
  heading: 'Our Parents & Families',
  subtitle:
    'Behind every confident Mount Carmel student stands a loving family whose encouragement lights the path ahead.',
  tributeQuote:
    '“When home and school stand together in trust and love, every child discovers the courage to shine.”',
  tributeAuthor: 'Mount Carmel Family Bond · Kadaganchi, Kalaburagi',
  photos: [
    {
      id: 'parent-1',
      src: asset('images/parents/parent-1.jpg'),
      expectedPath: 'public/images/parents/parent-1.jpg',
      label: 'Mount Carmel Families & Gathering',
      alt: 'Parents, students, and families at Mount Carmel School gathering',
      caption: 'Parents and children sharing the warmth of community and celebration.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'parent-2',
      src: asset('images/parents/parent-2.jpg'),
      expectedPath: 'public/images/parents/parent-2.jpg',
      label: 'Shared Milestones Together',
      alt: 'Families and students smiling together during Mount Carmel celebrations',
      caption: 'Every milestone shines brighter when celebrated side by side.',
      aspectRatio: '4 / 5',
    },
    {
      id: 'parent-3',
      src: asset('images/parents/parent-3.jpg'),
      expectedPath: 'public/images/parents/parent-3.jpg',
      label: 'Encouragement From Home',
      alt: 'Mount Carmel community celebrating student joy and family support',
      caption: 'Faith and encouragement from parents give every student wings to grow.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'parent-4',
      src: asset('images/parents/parent-4.jpg'),
      expectedPath: 'public/images/parents/parent-4.jpg',
      label: 'One Carmel Family',
      alt: 'Mount Carmel School families united in festive fellowship',
      caption: 'One Mount Carmel family — bound by care, respect, and enduring hope.',
      aspectRatio: '3 / 2',
    },
  ],
};

export const celebrationContent = {
  eyebrow: 'Chapter III · Sacred Season',
  heading: 'The Spirit of Christmas Celebration',
  intro:
    'May the stillness of Christmas Eve and the radiance of Christmas morning renew every Mount Carmel household with hope, gratitude, and quiet strength.',
  blessings: [
    {
      id: 'love',
      number: '01',
      title: 'Love at Home',
      description:
        'May your family table overflow with laughter, tenderness, and memories your children will treasure all their lives.',
      accent: 'red',
    },
    {
      id: 'joy',
      number: '02',
      title: 'Joy in Learning',
      description:
        'May every student enter the new term with curiosity alight, cheered on equally at home and at Mount Carmel School.',
      accent: 'green',
    },
    {
      id: 'peace',
      number: '03',
      title: 'Peace in 2027',
      description:
        'May the coming year bless parents, grandparents, teachers, and staff with good health, serenity, and abundant grace.',
      accent: 'white',
    },
  ],
};

export const finalGreetingContent = {
  eyebrow: 'With Deepest Gratitude',
  thankYou:
    'Thank you, dear Mount Carmel parents and families, for walking beside us with trust, generosity, and warmth throughout 2026. It is our privilege to nurture bright minds and kind hearts together.',
  wishHeading: 'Merry Christmas & Happy New Year 2027',
  closingNote: 'Tap below to share this Christmas greeting on WhatsApp with family and friends.',
  shareButtonLabel: 'Share Greeting',
  copiedLabel: 'Link Copied to Share',
  backToTopLabel: 'Back to Top',
  visitWebsiteLabel: 'Visit School Website',
};

export const musicContent = {
  src: asset('audio/christmas-instrumental.mp3'),
  title: 'Christmas Carol Medley',
};
