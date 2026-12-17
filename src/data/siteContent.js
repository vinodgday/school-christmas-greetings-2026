const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

export const schoolInfo = {
  name: 'Your School Name',
  tagline: 'Christmas Greetings 2026',
  year: 2026,
  newYear: 2027,
  logoPath: asset('images/school-logo.png'),
  logoFallback: asset('images/school-logo.svg'),
};

export const heroContent = {
  eyebrow: 'Season’s Greetings · 2026',
  heading: 'A Christmas Filled With Love & Togetherness',
  message:
    'To every parent, student, teacher, and family who makes our school community feel like home — may this sacred season wrap your household in warmth, laughter, and quiet peace.',
  ctaLabel: 'Explore Christmas Wishes',
  ctaHref: '#christmas-message',
  image: {
    src: asset('images/hero/school-family-hero.jpg'),
    expectedPath: 'public/images/hero/school-family-hero.jpg',
    label: 'Hero School & Family Photograph',
    alt: 'School and family Christmas celebration photograph',
    aspectRatio: '4 / 3',
  },
};

export const messageContent = {
  eyebrow: 'A Letter From Our School',
  heading: 'Dear Parents & Beloved Families',
  salutation: 'Warmest Christmas Greetings,',
  paragraphs: [
    'As the year draws gently to a close and winter light gathers around our classrooms, we pause with deep gratitude to celebrate the gift that matters most to our school: the children you entrust to us each morning, and the loving partnership we share with every family.',
    'Throughout 2026, our halls have echoed with curiosity, kindness, courage, and shared milestones. None of those bright moments happen alone — they flourish because parents, teachers, and students walk forward together in trust, patience, and care.',
    'This Christmas, we wish your home unhurried hours around the table, songs that linger in memory, and the quiet joy of being surrounded by the people you love most.',
  ],
  signOff: 'With warmth, gratitude, and festive blessings,',
  signature: 'The Principal, Teachers & Staff',
};

export const schoolMemories = {
  eyebrow: 'Chapter I · Campus Moments',
  heading: 'Cherished School Memories',
  subtitle:
    'Moments of wonder, friendship, and celebration shared across our classrooms and campus throughout the year.',
  photos: [
    {
      id: 'memory-1',
      src: asset('images/school/memory-1.jpg'),
      expectedPath: 'public/images/school/memory-1.jpg',
      label: 'School Memory Photo 1',
      alt: 'Students celebrating together during school Christmas festivities',
      caption: 'Voices lifted in carols and shared joy across campus.',
      aspectRatio: '16 / 10',
    },
    {
      id: 'memory-2',
      src: asset('images/school/memory-2.jpg'),
      expectedPath: 'public/images/school/memory-2.jpg',
      label: 'School Memory Photo 2',
      alt: 'Classroom Christmas crafts and festive learning',
      caption: 'Creative hands crafting gifts of kindness and cheer.',
      aspectRatio: '4 / 5',
    },
    {
      id: 'memory-3',
      src: asset('images/school/memory-3.jpg'),
      expectedPath: 'public/images/school/memory-3.jpg',
      label: 'School Memory Photo 3',
      alt: 'Teachers and students smiling together at the Christmas gathering',
      caption: 'Guided by mentors who teach with heart and patience.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'memory-4',
      src: asset('images/school/memory-4.jpg'),
      expectedPath: 'public/images/school/memory-4.jpg',
      label: 'School Memory Photo 4',
      alt: 'Students performing on stage for the winter celebration',
      caption: 'Bright smiles shining beneath the winter stage lights.',
      aspectRatio: '1 / 1',
    },
    {
      id: 'memory-5',
      src: asset('images/school/memory-5.jpg'),
      expectedPath: 'public/images/school/memory-5.jpg',
      label: 'School Memory Photo 5',
      alt: 'Campus decorated with evergreen wreaths and Christmas cheer',
      caption: 'Warm traditions that turn a school year into lifelong memories.',
      aspectRatio: '3 / 2',
    },
    {
      id: 'memory-6',
      src: asset('images/school/memory-6.jpg'),
      expectedPath: 'public/images/school/memory-6.jpg',
      label: 'School Memory Photo 6',
      alt: 'Friends sharing festive joy at school',
      caption: 'Friendships nurtured in laughter, curiosity, and grace.',
      aspectRatio: '4 / 5',
    },
  ],
};

export const parentGallery = {
  eyebrow: 'Chapter II · Home & School Bond',
  heading: 'Our Parents & Families',
  subtitle:
    'Behind every confident child stands a family whose encouragement lights the way. We honour the bond connecting home, child, and school.',
  photos: [
    {
      id: 'parent-1',
      src: asset('images/parents/parent-1.jpg'),
      expectedPath: 'public/images/parents/parent-1.jpg',
      label: 'Family & Parents Photo 1',
      alt: 'Parents and children together at the school Christmas gathering',
      caption: 'Parents and children sharing in the warmth of the season.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'parent-2',
      src: asset('images/parents/parent-2.jpg'),
      expectedPath: 'public/images/parents/parent-2.jpg',
      label: 'Family & Parents Photo 2',
      alt: 'Families smiling together during school celebrations',
      caption: 'Every milestone feels brighter when celebrated side by side.',
      aspectRatio: '4 / 5',
    },
    {
      id: 'parent-3',
      src: asset('images/parents/parent-3.jpg'),
      expectedPath: 'public/images/parents/parent-3.jpg',
      label: 'Family & Parents Photo 3',
      alt: 'Parents cheering on students during festive events',
      caption: 'Encouragement from home gives every student wings to grow.',
      aspectRatio: '4 / 3',
    },
    {
      id: 'parent-4',
      src: asset('images/parents/parent-4.jpg'),
      expectedPath: 'public/images/parents/parent-4.jpg',
      label: 'Family & Parents Photo 4',
      alt: 'School families united in Christmas fellowship',
      caption: 'One school family, bound by care, respect, and hope.',
      aspectRatio: '3 / 2',
    },
  ],
};

export const celebrationContent = {
  eyebrow: 'Chapter III · Festive Blessing',
  heading: 'The Spirit of Christmas Celebration',
  intro:
    'May the stillness of Christmas Eve and the gladness of Christmas morning renew every heart with wonder, kindness, and quiet strength for the year ahead.',
  blessings: [
    {
      id: 'love',
      number: '01',
      title: 'Love at Home',
      description:
        'May your family table be rich with conversation, forgiveness, and tender memories that your children will carry for a lifetime.',
      accent: 'red',
    },
    {
      id: 'joy',
      number: '02',
      title: 'Joy in Learning',
      description:
        'May every child step into the new year with curiosity alight, knowing they are deeply cheered on at home and at school.',
      accent: 'green',
    },
    {
      id: 'peace',
      number: '03',
      title: 'Peace in the New Year',
      description:
        'May 2027 bring steady health, renewed purpose, and serene days to every parent, grandparent, teacher, and student.',
      accent: 'white',
    },
  ],
};

export const finalGreetingContent = {
  eyebrow: 'With Heartfelt Gratitude',
  thankYou:
    'Thank you, dear parents and families, for walking beside us with trust, generosity, and warmth throughout 2026. It is an honour to partner with you in shaping bright futures.',
  wishHeading: 'Merry Christmas & Happy New Year 2027',
  closingNote: 'Share this keepsake greeting with grandparents, relatives, and friends.',
  shareButtonLabel: 'Share With Family',
  copiedLabel: 'Link Copied to Share',
  backToTopLabel: 'Back to Top',
};

export const musicContent = {
  src: asset('audio/christmas-instrumental.mp3'),
  title: 'Christmas Instrumental Melody',
};
