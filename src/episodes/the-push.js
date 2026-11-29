import { t, aarav, kabir, meera, maa, sakha, ground, beat, wise, feeling, AFTER_FEELING } from './kit.js';

export default {
  id: 'the-push',
  theme: 'conflict',
  emoji: '✋',
  title: t('The Push', 'धक्का'),
  summary: t('A push in the playground, and a quick temper.', 'खेल के मैदान में धक्का, और तेज़ी से चढ़ता गुस्सा।'),
  power: { emoji: '🕊️', name: t('Peace', 'अहिंसा') },
  cover: ground([aarav(150, 'surprised', 'sit'), kabir(250, 'angry', 'point', true)], 'bat'),

  setup: [
    beat('Aarav and Kabir both want to use the same bat.',
      'आरव और कबीर, दोनों को वही बल्ला चाहिए।',
      ground([aarav(130, 'surprised', 'offer'), kabir(280, 'surprised', 'offer', true)], 'bat')),
    beat('Kabir pushes Aarav and grabs it. Aarav falls down.',
      'कबीर ने आरव को धक्का दिया और बल्ला छीन लिया। आरव गिर पड़ा।',
      ground([aarav(120, 'surprised', 'sit'), kabir(230, 'angry', 'point', true)], 'bat')),
    beat('His knee stings. He badly wants to push back.',
      'उसका घुटना दुख रहा है। उसका बहुत मन है कि वह भी धक्का दे।',
      ground([aarav(130, 'angry', 'sit'), kabir(270, 'calm', 'stand', true)], 'bat')),
  ],

  feel: {
    question: t('What do you think Aarav is feeling?', 'तुम्हें क्या लगता है, आरव को कैसा महसूस हो रहा है?'),
    options: [
      feeling('angry', '😠', t('Angry', 'गुस्सा'),
        t('Yes. Being pushed can make the body hot and ready to fight.',
          'हाँ। धक्का लगने पर शरीर गरम हो जाता है और लड़ने का मन करता है।')),
      feeling('sad', '😢', t('Hurt', 'दर्द'),
        t('Yes. His knee hurts, and so does being treated that way.',
          'हाँ। घुटने में भी चोट है, और ऐसे बर्ताव से मन में भी।')),
      feeling('worried', '😨', t('Scared', 'डर'),
        t('Yes. He may be afraid of getting pushed again.', 'हाँ। शायद उसे दोबारा धक्का लगने का डर है।')),
    ],
    after: AFTER_FEELING,
  },

  question: t('What should Aarav do now?', 'अब आरव को क्या करना चाहिए?'),
  choices: [
    {
      id: 'push-back', emoji: '🤜',
      label: t('Push Kabir back even harder', 'कबीर को और ज़ोर से धक्का दे'),
      effects: { calm: 1, friends: 1, grow: 1 },
      beats: [
        beat('Aarav jumps up and pushes Kabir hard.',
          'आरव उछलकर उठा और कबीर को ज़ोर से धक्का दे दिया।',
          ground([aarav(170, 'angry', 'point'), kabir(260, 'surprised', 'reach', true)], 'bat')),
        beat('Kabir falls and starts to cry. Now two children are hurt.',
          'कबीर गिरकर रोने लगा। अब चोट दो बच्चों को लगी है।',
          ground([aarav(150, 'surprised'), kabir(280, 'sad', 'sit', true)], 'bat')),
        beat('Both boys are in trouble, and the fight has only grown.',
          'दोनों को डाँट पड़ी, और झगड़ा और बढ़ गया।',
          ground([aarav(100, 'sad', 'slump'), maa(210, 'sad'), kabir(310, 'sad', 'slump', true)], null, 'evening')),
      ],
      reflect: t('Did pushing back make the hurt smaller or bigger?', 'पलटकर धक्का देने से दर्द कम हुआ या ज़्यादा?'),
    },
    {
      id: 'blame', emoji: '🗯️',
      label: t('Tell everyone Kabir is bad', 'सबसे कहे कि कबीर बहुत बुरा है'),
      effects: { calm: 1, friends: 1, grow: 1 },
      beats: [
        beat('Aarav tells the others, “Never play with Kabir. He is bad.”',
          'आरव ने सबसे कहा, “कबीर के साथ कभी मत खेलना। वह बुरा है।”',
          ground([aarav(120, 'angry', 'point'), meera(250, 'surprised', 'stand', true)]), 'aarav'),
        beat('Kabir hears it. Now he looks hurt and angry too.',
          'कबीर ने सुन लिया। अब वह भी दुखी और गुस्से में है।',
          ground([aarav(110, 'angry'), meera(205, 'sad'), kabir(310, 'angry', 'stand', true)])),
        beat('The quarrel spreads to the whole group, and nobody feels like playing.',
          'झगड़ा पूरी टोली में फैल गया, और किसी का खेलने का मन नहीं रहा।',
          ground([aarav(80, 'sad'), meera(200, 'sad', 'slump'), kabir(330, 'sad', 'stand', true)], null, 'evening')),
      ],
      reflect: t('Can words push someone too?', 'क्या शब्द भी किसी को धक्का दे सकते हैं?'),
    },
    {
      id: 'say-stop', emoji: '✋',
      label: t('Say “Stop. Pushing hurts.” and get help if needed',
        'कहे “रुको। धक्के से चोट लगती है।” और ज़रूरत हो तो मदद ले'),
      effects: { calm: 3, friends: 3, grow: 3 },
      beats: [
        beat('Aarav stands up, breathes, and says firmly, “Stop. Pushing hurts.”',
          'आरव उठा, साँस ली और मज़बूती से कहा, “रुको। धक्के से चोट लगती है।”',
          ground([aarav(130, 'calm', 'offer'), kabir(280, 'surprised', 'stand', true)], 'bat'), 'aarav'),
        beat('Kabir will not give the bat back, so Aarav asks Maa for help. Asking for help is not weakness.',
          'कबीर ने बल्ला नहीं लौटाया, तो आरव ने माँ से मदद माँगी। मदद माँगना कमज़ोरी नहीं है।',
          ground([aarav(100, 'calm'), maa(195, 'calm', 'offer'), kabir(310, 'shy', 'stand', true)])),
        beat('Kabir says, “Sorry.” They decide to take turns with the bat.',
          'कबीर बोला, “माफ़ करना।” दोनों ने बारी-बारी से बल्ला लेने का तय किया।',
          ground([aarav(130, 'happy', 'offer'), kabir(280, 'calm', 'offer', true)], 'bat'), 'kabir'),
      ],
      reflect: t('How was Aarav strong without hurting anyone?', 'बिना किसी को चोट पहुँचाए आरव मज़बूत कैसे रहा?'),
    },
  ],

  wisdom: [
    wise('Feeling angry is natural. Hitting is a choice.',
      'गुस्सा आना स्वाभाविक है। पर मारना एक चुनाव है।', [sakha(200)]),
    wise('Krishna names the qualities of a noble heart: harming no one, truth, freedom from anger, peace and kindness.',
      'कृष्ण अच्छे हृदय के गुण बताते हैं: किसी को न सताना, सच, क्रोध न करना, शांति और दया।',
      [sakha(130), aarav(280, 'calm', 'stand', true)]),
    wise('Being peaceful does not mean putting up with harm. Say stop, move away, and tell a grown-up you trust.',
      'शांत रहने का मतलब चोट सहते रहना नहीं है। रुकने को कहो, दूर हटो और किसी भरोसेमंद बड़े को बताओ।',
      [sakha(90), aarav(210, 'calm', 'offer'), maa(320, 'happy', 'stand', true)]),
  ],

  verse: {
    ref: '16.2',
    sanskrit: 'अहिंसा सत्यमक्रोधस्त्यागः शान्तिरपैशुनम्।\nदया भूतेष्वलोलुप्त्वं मार्दवं ह्रीरचापलम्॥',
    meaning: t(
      'Harming no one, truthfulness, freedom from anger, letting go, peace, not speaking ill of others, kindness to all beings, freedom from greed, gentleness, modesty and steadiness: these are some of the divine qualities.',
      'अहिंसा, सत्य, क्रोध न करना, त्याग, शांति, किसी की निंदा न करना, सब प्राणियों पर दया, लालच न करना, कोमलता, लज्जा और चंचल न होना — ये कुछ दैवी गुण हैं।'),
  },

  talk: t('Who can you go to when someone hurts you? What would you tell them?',
    'कोई तुम्हें चोट पहुँचाए तो तुम किसके पास जाओगे? उनसे क्या कहोगे?'),
  mission: t('Practise saying “Stop, I do not like that” in a calm, strong voice.',
    'शांत पर मज़बूत आवाज़ में “रुको, मुझे यह पसंद नहीं” कहने का अभ्यास करो।'),
};
