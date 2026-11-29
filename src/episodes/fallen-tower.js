import { t, aarav, pihu, maa, sakha, home, beat, wise, feeling, AFTER_FEELING } from './kit.js';

export default {
  id: 'fallen-tower',
  theme: 'family',
  emoji: '🧸',
  title: t('The Fallen Tower', 'गिरी हुई मीनार'),
  summary: t('A little sister knocks down something precious.', 'छोटी बहन से मेहनत से बनी चीज़ गिर गई।'),
  power: { emoji: '🐢', name: t('Patience', 'धैर्य') },
  cover: home([aarav(130, 'surprised', 'sit'), pihu(335, 'sad', 'stand', true)], 'tower-fallen'),

  setup: [
    beat('Aarav has spent an hour building a tall block tower.',
      'आरव एक घंटे से ब्लॉकों की ऊँची मीनार बना रहा है।',
      home([aarav(150, 'happy', 'sit')], 'tower')),
    beat('His little sister Pihu wants to help. Crash! The tower falls.',
      'उसकी छोटी बहन पीहू मदद करना चाहती है। धड़ाम! मीनार गिर गई।',
      home([aarav(130, 'surprised', 'sit'), pihu(335, 'surprised', 'reach', true)], 'tower-fallen')),
    beat('Pihu’s lip trembles. She says, “I only wanted to play with you.”',
      'पीहू के होंठ काँपने लगे। वह बोली, “मैं तो बस आपके साथ खेलना चाहती थी।”',
      home([aarav(130, 'angry', 'sit'), pihu(335, 'sad', 'stand', true)], 'tower-fallen'), 'pihu'),
  ],

  feel: {
    question: t('What do you think Aarav is feeling?', 'तुम्हें क्या लगता है, आरव को कैसा महसूस हो रहा है?'),
    options: [
      feeling('angry', '😠', t('Angry', 'गुस्सा'),
        t('Yes. His hard work fell in one moment.', 'हाँ। उसकी सारी मेहनत एक पल में गिर गई।')),
      feeling('sad', '😢', t('Sad', 'उदासी'),
        t('Yes. He was proud of that tower, and now it is gone.',
          'हाँ। उसे उस मीनार पर गर्व था, और अब वह नहीं रही।')),
      feeling('surprised', '😲', t('Shocked', 'हैरानी'),
        t('Yes. It happened so fast that he needs a moment.',
          'हाँ। सब इतनी जल्दी हुआ कि उसे एक पल चाहिए।')),
    ],
    after: AFTER_FEELING,
  },

  question: t('What should Aarav do now?', 'अब आरव को क्या करना चाहिए?'),
  choices: [
    {
      id: 'yell', emoji: '📢',
      label: t('Yell “Go away! You spoil everything!”', 'चिल्लाए “भागो यहाँ से! सब बिगाड़ देती हो!”'),
      effects: { calm: 1, friends: 1, grow: 1 },
      beats: [
        beat('Aarav yells, “Go away! You spoil everything!”',
          'आरव चिल्लाया, “भागो यहाँ से! सब बिगाड़ देती हो!”',
          home([aarav(150, 'angry', 'point'), pihu(335, 'surprised', 'stand', true)], null), 'aarav'),
        beat('Pihu cries and runs to Maa.',
          'पीहू रोती हुई माँ के पास भाग गई।',
          home([aarav(100, 'angry', 'slump'), pihu(270, 'sad'), maa(330, 'sad', 'offer', true)], 'tower-fallen')),
        beat('Later Aarav hears Pihu shouting at her doll, “Go away!” She learnt it from him.',
          'बाद में आरव ने सुना, पीहू अपनी गुड़िया पर चिल्ला रही थी, “भागो यहाँ से!” यह उसने आरव से सीखा था।',
          home([aarav(120, 'surprised'), pihu(290, 'angry', 'point', true)], null, 'evening'), 'pihu'),
      ],
      reflect: t('What did Pihu learn from Aarav that day?', 'उस दिन पीहू ने आरव से क्या सीखा?'),
    },
    {
      id: 'keep-away', emoji: '🚪',
      label: t('Take all the blocks and never let her play', 'सारे ब्लॉक समेट ले और उसे कभी न खेलने दे'),
      effects: { calm: 2, friends: 1, grow: 1 },
      beats: [
        beat('Aarav carries every block into a corner of his own.',
          'आरव सारे ब्लॉक उठाकर अपने कोने में ले गया।',
          home([aarav(80, 'angry', 'sit'), pihu(330, 'surprised', 'stand', true)], null)),
        beat('Pihu sits alone, watching from far away.',
          'पीहू अकेली बैठकर दूर से देखती रही।',
          home([aarav(130, 'calm', 'sit'), pihu(345, 'sad', 'sit', true)], 'tower')),
        beat('The tower is safe, but building alone feels very quiet.',
          'मीनार सुरक्षित है, पर अकेले बनाने में सूना-सूना लग रहा है।',
          home([aarav(150, 'sad', 'sit')], 'tower', 'evening')),
      ],
      reflect: t('The blocks were safe. How did Pihu feel?', 'ब्लॉक तो बच गए। पीहू को कैसा लगा?'),
    },
    {
      id: 'build-together', emoji: '🤲',
      label: t('Take a breath and say “Let’s build it together.”', 'साँस ले और कहे “चलो, साथ बनाते हैं।”'),
      effects: { calm: 3, friends: 3, grow: 2 },
      beats: [
        beat('Aarav takes a breath. “I felt upset. Come, let’s build it together.”',
          'आरव ने साँस ली। “मुझे बुरा लगा था। आओ, इसे साथ बनाते हैं।”',
          home([aarav(130, 'calm', 'offer'), pihu(335, 'surprised', 'stand', true)], 'tower-fallen'), 'aarav'),
        beat('He shows Pihu how to place a block gently.',
          'उसने पीहू को ब्लॉक धीरे से रखना सिखाया।',
          home([aarav(140, 'happy', 'sit'), pihu(325, 'happy', 'offer', true)], 'tower-fallen')),
        beat('The new tower is a little wobbly, and both of them are proud of it.',
          'नई मीनार थोड़ी टेढ़ी है, पर दोनों को उस पर गर्व है।',
          home([aarav(150, 'happy', 'cheer'), pihu(330, 'happy', 'cheer', true)], 'tower')),
      ],
      reflect: t('What did Pihu learn this time?', 'इस बार पीहू ने क्या सीखा?'),
    },
  ],

  wisdom: [
    wise('Little ones are still learning how to be careful.',
      'छोटे बच्चे अभी सीख रहे होते हैं कि संभलकर कैसे खेलें।', [sakha(200)]),
    wise('Krishna says that what a respected person does, others follow.',
      'कृष्ण कहते हैं कि श्रेष्ठ व्यक्ति जैसा करता है, दूसरे लोग भी वैसा ही करते हैं।',
      [sakha(130), aarav(280, 'calm', 'stand', true)]),
    wise('To someone younger, you are that person. Show them what patience looks like.',
      'तुमसे छोटों के लिए तुम वही हो। उन्हें दिखाओ कि धैर्य कैसा होता है।',
      [sakha(90), aarav(215, 'happy', 'offer'), pihu(320, 'happy', 'cheer', true)]),
  ],

  verse: {
    ref: '3.21',
    sanskrit: 'यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते॥',
    meaning: t(
      'Whatever a great person does, other people do the same. The world follows the example that person sets.',
      'श्रेष्ठ मनुष्य जो-जो आचरण करता है, दूसरे लोग भी वैसा ही करते हैं। वह जो उदाहरण रखता है, लोग उसी पर चलते हैं।'),
  },

  talk: t('What has a younger child copied from you? What would you like them to copy?',
    'किसी छोटे ने तुमसे क्या सीखा है? तुम क्या चाहोगे कि वह सीखे?'),
  mission: t('Teach someone younger one small thing, slowly and kindly.',
    'किसी छोटे को एक छोटी-सी बात धीरे और प्यार से सिखाओ।'),
};
