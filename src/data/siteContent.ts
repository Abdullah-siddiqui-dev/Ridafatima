export const ASSETS = {
  coverUrdu: '/src/assets/images/cover_urdu.jpg',
  coverRomanUrdu: '/src/assets/images/cover_roman_urdu.jpg',
};

export const ORDER_LINKS = {
  orderYourCopy: 'https://forms.gle/XSCthdVqG7JkbFrCA',
  placeYourOrder: 'https://forms.gle/8LBzriJSK7XdvptFA',
  googleFormBase:
    'https://docs.google.com/forms/d/e/1FAIpQLSfZACfB3Kc3wI2ehxtThD0p6kOaDknWpb60UFp2ltziQ4NUCg/viewform',
};

export interface OrderFormValues {
  fullName: string;
  whatsapp: string;
  city: string;
  address: string;
  edition: 'urdu' | 'roman-urdu' | 'pdf';
  copies: number;
  personalNote: string;
}

export function buildPrefilledGoogleFormUrl(values: OrderFormValues): string {
  const params = new URLSearchParams();
  params.set('usp', 'pp_url');
  if (values.fullName.trim()) {
    params.set('entry.97649192', values.fullName.trim());
  }
  if (values.whatsapp.trim()) {
    params.set('entry.1564415107', values.whatsapp.trim());
  }
  if (values.city.trim()) {
    params.set('entry.221372614', values.city.trim());
  }
  if (values.address.trim()) {
    params.set('entry.1120366375', values.address.trim());
  }
  if (values.edition === 'urdu') {
    params.set('entry.1373349345', 'Urdu');
  } else if (values.edition === 'roman-urdu') {
    params.set('entry.1373349345', 'Roman urdu');
  }
  if (values.copies >= 1 && values.copies <= 5) {
    params.set('entry.1993105786', String(values.copies));
  }
  return `${ORDER_LINKS.googleFormBase}?${params.toString()}`;
}

export const SITE_CONTACT = {
  author: 'Rida Fatima',
  instagramHandle: '@Ridafatima_author',
  instagramUrl: 'https://www.instagram.com/Ridafatima_author/',
  email: 'ridahijabian7172@gmail.com',
  bookTitle: 'Humsafar-e-La Taqdeer',
  websiteName: 'Rida Fatima | Official Author',
};

export const HERO_COPY = {
  name: 'RIDA FATIMA',
  role: 'AUTHOR | NOVELIST',
  tagline: 'A World of Stories & Emotions & Destiny',
  heading: 'WELCOME TO MY LITERARY WORLD',
  subheading: 'Where Every Story Holds an Emotion, and Every Word Leaves a Mark.',
  paragraphs: [
    'I am Rida Fatima, an independent author and storyteller, weaving emotions into words and turning untold feelings into stories.',
    'My writing explores the depths of love, the pain of distance, the beauty of relationships, the strength of patience, and the unpredictable ways of destiny.',
    'Through my stories, I invite you to experience emotions, discover unforgettable characters, and find pieces of yourself between the pages.',
    'Step into my world, explore my stories, and let every page take you somewhere unforgettable.',
  ],
  closingLine: 'Because some stories are not just read; they are felt, remembered, and carried forever.',
};

export const NOVEL_COPY = {
  sectionLabel: 'About My Novel',
  title: 'Humsafar-e-La Taqdeer',
  subtitle: 'A story of love, distance, sacrifice, emotions, and the silence left behind by separation.',
  paragraphs: [
    'Humsafar-e-La Taqdeer is an emotional journey woven with unexpected twists, suspense, and the unpredictable turns of destiny.',
    "It explores a love tested by distance, sacrifices made in silence, and the painful loneliness that follows separation. Beyond romance, the story also highlights women's rights, dignity, respect, and the importance of understanding their voices.",
    'It is a story of emotions that remain unspoken, sacrifices that often go unnoticed, and memories that refuse to fade.',
  ],
  pullQuote:
    'Because sometimes, the hardest part of separation is not losing someone, but learning to live with the emptiness they leave behind.',
  themes: [
    { index: '01', title: 'Love & Distance', description: 'A love tested by time, separation, and unspoken feelings.' },
    { index: '02', title: 'Sacrifice & Silence', description: 'Quiet sacrifices that often go unnoticed and leave lasting echoes.' },
    { index: '03', title: 'Twists & Destiny', description: 'An emotional journey shaped by suspense and unpredictable turns.' },
    { index: '04', title: "Women's Dignity", description: "Highlighting women's rights, respect, and the importance of understanding their voices." },
  ],
};

export const AUTHOR_COPY = {
  sectionLabel: 'About The Author',
  name: 'Rida Fatima',
  subtitle: 'Author · Storyteller · Dreamer',
  lead: 'Behind every story is a heart that feels, a mind that imagines, and a soul that finds meaning in words.',
  paragraphs: [
    "Rida Fatima is an independent author and storyteller who transforms emotions, unspoken feelings, and life's delicate moments into stories that leave a lasting impression.",
    'Her writing takes readers through the beautiful yet complicated dimensions of love, relationships, patience, separation, and destiny. Where every character has a story, every silence holds a meaning, and every emotion finds its place between the pages.',
    'Her debut novel, Humsafar-e-La Taqdeer, marks the beginning of her literary journey. A journey built on passion, imagination, and the desire to make readers feel every word.',
    'She believes that stories are more than just words on a page; they are emotions that stay with us long after the final chapter.',
  ],
  closing: 'Welcome to the world of Rida Fatima. Where stories are written with emotions and remembered by the heart.',
};

export interface BookEdition {
  id: 'urdu' | 'roman-urdu' | 'pdf';
  name: string;
  scriptNote: string;
  price: number;
  priceLabel: string;
  originalPrice?: number;
  originalPriceLabel?: string;
  format: string;
  coverImage: string;
  coverAlt: string;
  inclusions: string[];
  buttonLabel: string;
  orderUrl: string;
  summary: string;
}

export const BOOK_EDITIONS: BookEdition[] = [
  {
    id: 'urdu',
    name: 'Urdu Edition',
    scriptNote: 'Classic Urdu Script · Print Edition',
    price: 3000,
    priceLabel: 'Rs. 3,000',
    originalPrice: 5500,
    originalPriceLabel: 'Original price = 5,500',
    format: 'Paperback Print',
    coverImage: ASSETS.coverUrdu,
    coverAlt: 'Humsafar-e-La Taqdeer Urdu Edition Book Cover by Rida Fatima',
    inclusions: [
      '2 premium bookmarks',
      '1 Premium book card',
      "Author's signatures + cute little note",
      'Free home delivery',
    ],
    buttonLabel: 'PLACE YOUR ORDER',
    orderUrl: ORDER_LINKS.placeYourOrder,
    summary: 'The complete debut novel printed in classic Urdu script with signed keepsakes included.',
  },
  {
    id: 'roman-urdu',
    name: 'Roman Urdu Edition',
    scriptNote: 'Roman Urdu Script · Print Edition',
    price: 3000,
    priceLabel: 'Rs. 3,000',
    originalPrice: 5500,
    originalPriceLabel: 'Original price = 5,500',
    format: 'Paperback Print',
    coverImage: ASSETS.coverRomanUrdu,
    coverAlt: 'Humsafar-e-La Taqdeer Roman Urdu Edition Book Cover by Rida Fatima',
    inclusions: [
      '2 premium bookmarks',
      '1 Premium book card',
      "Author's signatures + cute little note",
      'Free home delivery',
    ],
    buttonLabel: 'PLACE YOUR ORDER',
    orderUrl: ORDER_LINKS.placeYourOrder,
    summary: 'The full emotional story written in accessible Roman Urdu script with every keepsake gift.',
  },
  {
    id: 'pdf',
    name: 'PDF Edition',
    scriptNote: 'Digital Edition · Instant Reading',
    price: 1199,
    priceLabel: 'Rs. 1,199',
    format: 'Digital PDF',
    coverImage: ASSETS.coverRomanUrdu,
    coverAlt: 'Humsafar-e-La Taqdeer Digital PDF Edition Cover by Rida Fatima',
    inclusions: [
      'Digital PDF copy of Humsafar-e-La Taqdeer',
      'Read comfortably on phone, tablet, or laptop',
      'Order confirmation via WhatsApp',
    ],
    buttonLabel: 'ORDER YOUR COPY',
    orderUrl: ORDER_LINKS.orderYourCopy,
    summary: 'A convenient digital edition for readers anywhere who wish to experience the story on their device.',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Step 1 – Choose Your Edition',
    detail: 'Select your preferred edition:\nUrdu Edition – Rs. 3,000\nRoman Urdu Edition – Rs. 3,000',
    note: 'PDF Edition is also available at Rs. 1,199.',
  },
  {
    step: '02',
    title: 'Step 2 – Fill Out the Order Form',
    detail:
      'Fill Out the Order Form OR Direct make payment, transfer the required amount using the details provided. Provide your name, WhatsApp number, city, complete delivery address, preferred edition, and number of copies.',
    note: 'Double-check your WhatsApp number so confirmation reaches you smoothly.',
  },
  {
    step: '03',
    title: 'Step 3 – Send Payment Proof',
    detail:
      'For Order Confirmation Send payment proof. After receiving your order + payment, we will contact you through WhatsApp to confirm your order details.',
    note: 'Keep a clear screenshot of your transfer receipt handy.',
  },
  {
    step: '04',
    title: 'Step 4 – Advance Payment',
    detail: 'Orders are processed after full advance payment has been received and verified.',
    note: 'Verification ensures your copy and signed keepsakes are reserved for you.',
  },
  {
    step: '05',
    title: 'Step 5 – Order Processing & Dispatch',
    detail: 'Once payment is confirmed, your book will be prepared for dispatch. Delivery details will be shared with you.',
    note: 'Each print copy is packed with bookmarks, card, and a signed note.',
  },
  {
    step: '06',
    title: 'Step 6 – Receive Your Book',
    detail: 'Your copy of Humsafar-e-La Taqdeer will be delivered to your provided address.',
    note: 'Free home delivery is included with print editions.',
  },
];

export const IMPORTANT_ORDER_INFO = [
  'Full advance payment is required.',
  'Please provide an accurate WhatsApp number and delivery address.',
  'Orders are confirmed after payment verification.',
  'Delivery timelines may vary depending on the destination and courier service.',
  'Please contact us if you need assistance with your order.',
];

export const ORDER_CONFIRMATION_COPY = {
  heading: 'ORDER CONFIRMATION MESSAGE',
  body: 'Once your order has been received and payment has been verified, you will receive a confirmation message.',
  thanks: 'Thank you for supporting an independent author and becoming a part of this literary journey.',
  signoff: 'With gratitude,',
  author: 'Rida Fatima',
  role: 'Author of Humsafar-e-La Taqdeer',
};

export const REVIEWS_COPY = {
  heading: "READERS' REVIEWS",
  subheading: 'Every reader has a different connection with a story.',
  lines: [
    'Here are some words and thoughts shared by readers of Humsafar-e-La Taqdeer.',
    'Thank you for being a part of my writing journey.',
    'Your honest feedback means a lot.',
  ],
};

export interface FaqItem {
  id: string;
  category: 'Editions' | 'Orders & Payment' | 'Delivery';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Editions',
    question: 'What editions of Humsafar-e-La Taqdeer are available?',
    answer:
      'Humsafar-e-La Taqdeer is available in three options: the Urdu Edition (Rs. 3,000, original price 5,500), the Roman Urdu Edition (Rs. 3,000, original price 5,500), and the Digital PDF Edition (Rs. 1,199). Both print editions feature the complete novel in their respective scripts.',
  },
  {
    id: 'faq-2',
    category: 'Editions',
    question: 'What comes included with the print editions?',
    answer:
      "Every print order (Urdu Edition or Roman Urdu Edition) comes with 2 premium bookmarks, 1 premium book card, the author's signature plus a cute little note, and free home delivery.",
  },
  {
    id: 'faq-3',
    category: 'Editions',
    question: 'What is the difference between the Urdu and Roman Urdu editions?',
    answer:
      'Both tell the exact same complete story of Humsafar-e-La Taqdeer. The Urdu Edition is written in traditional Nastaliq/Urdu script, while the Roman Urdu Edition is written in the Latin alphabet for readers who prefer reading Urdu in English letters.',
  },
  {
    id: 'faq-4',
    category: 'Orders & Payment',
    question: 'How do I place my order?',
    answer:
      'Choose your preferred edition, click "Place Your Order" or "Order Your Copy" to open the official order form, fill in your full name, WhatsApp number, city, complete delivery address, edition, and number of copies, then share your payment proof for verification.',
  },
  {
    id: 'faq-5',
    category: 'Orders & Payment',
    question: 'Is advance payment required or is Cash on Delivery available?',
    answer:
      'Full advance payment is required for all orders. Once payment has been received and verified, we contact you through WhatsApp with your confirmation message and prepare your parcel for dispatch.',
  },
  {
    id: 'faq-6',
    category: 'Orders & Payment',
    question: 'How will I know my order is confirmed?',
    answer:
      'After you submit the order form and share your payment proof, our team verifies the transfer and reaches out directly on the WhatsApp number you provided to confirm your order details.',
  },
  {
    id: 'faq-7',
    category: 'Delivery',
    question: 'Are there extra delivery charges for the print book?',
    answer:
      'No extra shipping fee is charged for print copies—free home delivery is included with both the Urdu Edition and the Roman Urdu Edition.',
  },
  {
    id: 'faq-8',
    category: 'Delivery',
    question: 'How long does delivery take?',
    answer:
      'Once your payment is verified, your signed copy and keepsakes are prepared for dispatch and delivery details are shared with you on WhatsApp. Delivery timelines may vary depending on your destination and courier service.',
  },
  {
    id: 'faq-9',
    category: 'Orders & Payment',
    question: 'Can I reach out directly for order help or collaborations?',
    answer:
      'Yes! For book orders, collaborations, reader feedback, or general inquiries, contact Rida Fatima on Instagram at @Ridafatima_author or by email at ridahijabian7172@gmail.com.',
  },
];

export const PRIVACY_POLICY = {
  title: 'PRIVACY POLICY',
  lastUpdated: 'Last Updated: December 2, 2026',
  intro:
    'Welcome to the official website of Rida Fatima. Your privacy is important to us. This Privacy Policy explains how information may be collected, used, and protected when you visit this website or place a book order.',
  sections: [
    {
      heading: '1. Information We Collect',
      body: 'When you contact us or submit a book order form, we may collect:',
      list: [
        'Full name',
        'WhatsApp or contact number',
        'City and delivery address',
        'Book edition and number of copies',
        'Information you voluntarily share with us',
      ],
    },
    {
      heading: '2. How We Use Your Information',
      body: 'The information you provide may be used to:',
      list: [
        'Process and confirm book orders',
        'Contact you regarding your order',
        'Arrange book delivery',
        'Respond to questions and inquiries',
        'Provide updates related to your purchase',
      ],
    },
    {
      heading: '3. Information Protection',
      body: 'We respect your privacy and take reasonable steps to keep your personal information secure. We do not sell or rent your personal information to third parties.',
    },
    {
      heading: '4. Third-Party Services',
      body: "This website may use third-party services such as Google Sites and Google Forms. These services may collect or process information according to their own privacy policies and terms. We encourage visitors to review Google's Privacy Policy for further information.",
    },
    {
      heading: '5. Information Sharing',
      body: 'Your information will only be shared when necessary to complete your order, such as providing delivery details to a courier service, or when required by applicable law.',
    },
    {
      heading: '6. Your Privacy Choices',
      body: 'If you wish to ask about, correct, or request deletion of information you have submitted to us, you may contact us through the contact details provided on this website.',
    },
    {
      heading: '7. Changes to This Policy',
      body: 'We may update this Privacy Policy when necessary. Any changes will be published on this page.',
    },
    {
      heading: '8. Contact Us',
      body: 'For privacy-related questions, please contact:',
      list: [
        'Author: Rida Fatima',
        'Instagram: @Ridafatima_author',
        'Website: Rida Fatima | Official Author',
        'Email: ridahijabian7172@gmail.com',
      ],
    },
  ],
  footer: 'Thank you for trusting us and supporting our literary journey.',
};
