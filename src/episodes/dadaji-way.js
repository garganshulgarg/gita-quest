import { t, aarav, dada, sakha, ground, home, beat, wise, feeling, AFTER_FEELING } from './kit.js';

export default {
  id: 'dadaji-way',
  theme: 'family',
  emoji: '🪁',
  title: t('Dadaji’s Way', 'दादाजी का तरीका'),
  summary: t('Aarav and his grandfather want to do it differently.', 'आरव और दादाजी के तरीके अलग-अलग हैं।'),
  power: { emoji: '🙏', name: t('Respect', 'आदर') },
  cover: home([aarav(150, 'calm', 'sit'), dada(310, 'happy', 'offer', true)], 'kite'),

  setup: [
    beat('Aarav is tying the string on his new kite, the way he saw in a video.',
      'आरव अपनी नई पतंग में डोर बाँध रहा है, वैसे ही जैसे उसने एक वीडियो में देखा था।',
      home([aarav(150, 'happy', 'sit')], 'kite')),
    beat('Dadaji says, “Wait, beta. Let me show you a stronger knot.”',
      'दादाजी बोले, “रुको बेटा। मैं तुम्हें एक मज़बूत गाँठ दिखाता हूँ।”',
      home([aarav(150, 'surprised', 'sit'), dada(320, 'happy', 'offer', true)], 'kite'), 'dada'),
    beat('Aarav thinks, “Dadaji’s ways are so old. I already know this.”',
      'आरव ने सोचा, “दादाजी के तरीके तो पुराने हैं। मुझे यह पहले से आता है।”',
      home([aarav(150, 'shy', 'sit'), dada(320, 'calm', 'stand', true)], 'kite'), 'aarav'),
  ],

  feel: {
    question: t('What do you think Aarav is feeling?', 'तुम्हें क्या लगता है, आरव को कैसा महसूस हो रहा है?'),
    options: [
      feeling('angry', '😠', t('Annoyed', 'झुंझलाहट'),
        t('Yes. Being stopped in the middle can feel annoying.',
          'हाँ। काम के बीच में रोका जाए तो झुंझलाहट हो सकती है।')),
      feeling('worried', '😟', t('Worried', 'चिंता'),
        t('Yes. He may fear that his own idea will be ignored.',
          'हाँ। शायद उसे डर है कि उसकी बात कोई नहीं सुनेगा।')),
      feeling('unsure', '😕', t('Unsure', 'उलझन'),
        t('Yes. He may not be sure whose way is better.', 'हाँ। शायद उसे पक्का नहीं कि किसका तरीका बेहतर है।')),
    ],
    after: AFTER_FEELING,
  },

  question: t('What should Aarav do now?', 'अब आरव को क्या करना चाहिए?'),
  choices: [
    {
      id: 'rude', emoji: '🙄',
      label: t('Say “You don’t know anything about this!”', 'कहे “आपको इसके बारे में कुछ नहीं पता!”'),
      effects: { calm: 1, friends: 1, grow: 1 },
      beats: [
        beat('Aarav says loudly, “You don’t know anything about this!”',
          'आरव ज़ोर से बोला, “आपको इसके बारे में कुछ नहीं पता!”',
          home([aarav(160, 'angry', 'point'), dada(310, 'surprised', 'stand', true)], null), 'aarav'),
        beat('Dadaji becomes quiet and goes back to his seat.',
          'दादाजी चुप हो गए और अपनी जगह पर लौट गए।',
          home([aarav(150, 'calm', 'sit'), dada(350, 'sad', 'slump')], 'kite')),
        beat('The knot slips, and the kite will not fly. Now Aarav feels shy about asking.',
          'गाँठ खुल गई और पतंग उड़ी ही नहीं। अब मदद माँगने में आरव को झिझक हो रही है।',
          ground([aarav(150, 'sad', 'slump')], 'kite', 'evening')),
      ],
      reflect: t('How might Dadaji have felt?', 'दादाजी को कैसा लगा होगा?'),
    },
    {
      id: 'pretend', emoji: '😶',
      label: t('Nod without really listening', 'बिना सुने बस सिर हिला दे'),
      effects: { calm: 2, friends: 1, grow: 1 },
      beats: [
        beat('Aarav says, “Yes, yes,” and carries on his own way.',
          'आरव ने कहा, “हाँ, हाँ,” और अपने ही तरीके से करता रहा।',
          home([aarav(150, 'calm', 'sit'), dada(310, 'happy', 'offer', true)], 'kite'), 'aarav'),
        beat('Dadaji notices that nobody is listening, and stops explaining.',
          'दादाजी समझ गए कि कोई सुन नहीं रहा, और उन्होंने समझाना बंद कर दिया।',
          home([aarav(150, 'calm', 'sit'), dada(330, 'sad', 'stand', true)], 'kite')),
        beat('Aarav never finds out what Dadaji knew.',
          'आरव को पता ही नहीं चला कि दादाजी क्या जानते थे।',
          ground([aarav(180, 'sad')], 'kite', 'evening')),
      ],
      reflect: t('Is nodding the same as listening?', 'क्या सिर हिलाना और सुनना एक ही बात है?'),
    },
    {
      id: 'ask', emoji: '🙋',
      label: t('Say “Please show me. May I show you my way too?”',
        'कहे “दिखाइए न। क्या मैं भी अपना तरीका दिखाऊँ?”'),
      effects: { calm: 3, friends: 3, grow: 3 },
      beats: [
        beat('Aarav says, “Please show me, Dadaji. May I show you my way too?”',
          'आरव बोला, “दिखाइए न दादाजी। क्या मैं भी आपको अपना तरीका दिखाऊँ?”',
          home([aarav(150, 'happy', 'sit'), dada(300, 'surprised', 'stand', true)], 'kite'), 'aarav'),
        beat('Dadaji smiles. “Of course. Let us test both knots.”',
          'दादाजी मुस्कुराए। “ज़रूर। चलो, दोनों गाँठें आज़माते हैं।”',
          home([aarav(150, 'happy', 'sit'), dada(290, 'happy', 'offer', true)], 'kite'), 'dada'),
        beat('They fly the kite together, and each learns something from the other.',
          'दोनों ने साथ पतंग उड़ाई और एक-दूसरे से कुछ नया सीखा।',
          ground([aarav(110, 'happy', 'reach'), dada(310, 'happy', 'cheer', true)], 'kite-flying')),
      ],
      reflect: t('Can you respect someone and still share your own idea?',
        'क्या किसी का आदर करते हुए अपनी बात भी रखी जा सकती है?'),
    },
  ],

  wisdom: [
    wise('Elders have seen many things that we have not seen yet.',
      'बड़ों ने बहुत कुछ ऐसा देखा है जो हमने अभी नहीं देखा।', [sakha(200)]),
    wise('Krishna says we learn from the wise by being humble, asking questions and helping them.',
      'कृष्ण कहते हैं कि ज्ञानी लोगों से विनम्रता, प्रश्न और सेवा से सीखा जाता है।',
      [sakha(130), dada(285, 'calm', 'stand', true)]),
    wise('Respect never means staying silent if someone makes you feel unsafe. Say no, and tell a parent.',
      'आदर का मतलब यह नहीं कि कोई तुम्हें असुरक्षित महसूस कराए और तुम चुप रहो। मना करो और माता-पिता को बताओ।',
      [sakha(130), aarav(280, 'calm', 'offer', true)]),
  ],

  verse: {
    ref: '4.34',
    sanskrit: 'तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया।\nउपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः॥',
    meaning: t(
      'Learn this by approaching the wise with humility, asking them sincere questions and serving them. Those who have seen the truth will teach you.',
      'उस ज्ञान को विनम्र होकर, सच्चे मन से प्रश्न पूछकर और सेवा करके जानो। सत्य को जानने वाले ज्ञानी तुम्हें उपदेश देंगे।'),
  },

  talk: t('Ask an elder how they did something when they were eight years old.',
    'किसी बड़े से पूछो कि आठ साल की उम्र में वे कोई काम कैसे करते थे।'),
  mission: t('Ask an elder to teach you one thing, and help them with one small job.',
    'किसी बड़े से एक नई बात सीखो, और किसी छोटे काम में उनकी मदद करो।'),
};
