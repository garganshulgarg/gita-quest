// Day 1: at home.
import { t } from '../episodes/kit.js';
import { hurdle } from './hurdle.js';

export default {
  title: t('Home Day', 'घर का दिन'),
  mission: t('Today, take one slow breath before you answer when you feel cross.',
    'आज गुस्सा आए तो जवाब देने से पहले एक गहरी साँस लो।'),
  hurdles: [
    hurdle({
      id: 'wake', spot: 'porch', who: 'maa', power: '🌤️', ref: '2.14',
      concept: ['Patience', 'धीरज'],
      problem: ['You just woke up from a nap. You feel grumpy, and Maa says it will soon be study time.',
        'तुम अभी नींद से उठे हो। मन चिड़चिड़ा है, और माँ कहती हैं कि थोड़ी देर में पढ़ना है।'],
      right: ['💧', ['Say “Give me a few minutes” and drink water', '“थोड़ी देर दीजिए” कहो और पानी पियो'],
        ['The grumpy feeling floats away, and Maa smiles.', 'चिड़चिड़ापन उड़ गया, और माँ मुस्कुराईं।']],
      wrong: [
        ['😤', ['Shout “Leave me alone!”', '“मुझे छोड़ दो!” चिल्लाओ'], ['Now you and Maa both feel bad.', 'अब तुम और माँ दोनों दुखी हो।']],
        ['🙈', ['Hide under the blanket', 'चादर में छिप जाओ'], ['You feel heavier, and play time slips away.', 'मन और भारी हो गया, और खेलने का समय निकल गया।']],
      ],
      lesson: ['Feelings come and go like heat and cold. Wait a little and they pass.', 'भावनाएँ सर्दी-गर्मी की तरह आती-जाती हैं। थोड़ा रुको, वे गुज़र जाती हैं।'],
    }),
    hurdle({
      id: 'screen', spot: 'lounge', who: 'maa', power: '🧘', ref: '2.62–63',
      concept: ['Self-control', 'खुद पर काबू'],
      problem: ['Your game is very exciting. Maa says screen time is over.',
        'खेल बहुत मज़ेदार चल रहा है। माँ कहती हैं कि स्क्रीन का समय पूरा हुआ।'],
      right: ['💾', ['Save, switch off and say “Done!”', 'सेव करो, बंद करो और कहो “हो गया!”'],
        ['Maa thanks you. She trusts you more now.', 'माँ ने धन्यवाद कहा। अब उन्हें तुम पर ज़्यादा भरोसा है।']],
      wrong: [
        ['😭', ['Cry for “five more minutes”', '“पाँच मिनट और” के लिए रोओ'], ['Anger grows, and the fun is gone.', 'गुस्सा बढ़ गया, और मज़ा चला गया।']],
        ['🤫', ['Play secretly later', 'बाद में छुपकर खेलो'], ['Secrets feel heavy, and trust breaks.', 'छुपाना भारी लगता है, और भरोसा टूटता है।']],
      ],
      lesson: ['When we want something too much, anger can follow. Stopping in time keeps the mind clear.', 'किसी चीज़ की ज़िद से गुस्सा आता है। समय पर रुकने से मन साफ़ रहता है।'],
    }),
    hurdle({
      id: 'tower', spot: 'playroom', who: 'pihu', power: '🧸', ref: '3.21',
      concept: ['Good example', 'अच्छी मिसाल'],
      problem: ['Your little sister knocks down the tower you built.', 'तुम्हारी छोटी बहन ने तुम्हारा बनाया टावर गिरा दिया।'],
      right: ['🤗', ['Breathe, then build it together', 'साँस लो, फिर साथ मिलकर बनाओ'],
        ['She learns to build from you. Two builders!', 'उसने तुमसे बनाना सीखा। अब दो कारीगर हैं!']],
      wrong: [
        ['✋', ['Push her away', 'उसे धक्का दो'], ['She cries. Pushing hurts.', 'वह रो पड़ी। धक्का देने से चोट लगती है।']],
        ['💥', ['Break her toy too', 'उसका खिलौना भी तोड़ दो'], ['Now two things are broken.', 'अब दो चीज़ें टूट गईं।']],
      ],
      lesson: ['Younger ones copy what we do. Show them the good way.', 'छोटे वही करते हैं जो हम करते हैं। उन्हें अच्छा रास्ता दिखाओ।'],
    }),
    hurdle({
      id: 'homework', spot: 'desk', who: 'maa', power: '🚀', ref: '18.37',
      concept: ['A brave start', 'हिम्मत से शुरुआत'],
      problem: ['It is study time, and the homework looks very big.', 'पढ़ने का समय है, और होमवर्क बहुत बड़ा लग रहा है।'],
      right: ['🐢', ['Start with just two sums', 'बस दो सवालों से शुरू करो'],
        ['Two are done! The rest does not look scary now.', 'दो हो गए! बाकी अब डरावना नहीं लगता।']],
      wrong: [
        ['😭', ['Say “I will not study!”', 'कहो “मैं नहीं पढ़ूँगा!”'], ['The work waits, and it gets late.', 'काम वहीं रहा, और देर हो गई।']],
        ['✏️', ['Only pretend to study', 'बस पढ़ने का नाटक करो'], ['The page stays empty.', 'पन्ना खाली ही रहा।']],
      ],
      lesson: ['Some good things feel hard at first and sweet at the end.', 'कुछ अच्छी चीज़ें शुरू में कठिन और अंत में मीठी लगती हैं।'],
    }),
    hurdle({
      id: 'dada', spot: 'dada', who: 'dada', power: '🪁', ref: '4.34',
      concept: ['Listening', 'ध्यान से सुनना'],
      problem: ['Your kite will not fly. Dadaji says, “May I show you another way?”', 'तुम्हारी पतंग नहीं उड़ रही। दादाजी कहते हैं, “क्या मैं दूसरा तरीका दिखाऊँ?”'],
      right: ['👂', ['Listen and ask “Why does that work?”', 'सुनो और पूछो “इससे कैसे होता है?”'],
        ['The kite flies high, and you learned a secret.', 'पतंग ऊँची उड़ी, और तुमने एक राज़ सीखा।']],
      wrong: [
        ['🙄', ['Say “I know everything”', 'कहो “मुझे सब पता है”'], ['The kite stays on the ground.', 'पतंग ज़मीन पर ही रही।']],
        ['🏃', ['Run away without listening', 'बिना सुने भाग जाओ'], ['Dadaji feels sad, and the kite still will not fly.', 'दादाजी उदास हुए, और पतंग अब भी नहीं उड़ी।']],
      ],
      lesson: ['We learn by listening politely and asking honest questions.', 'आदर से सुनने और सच्चे सवाल पूछने से हम सीखते हैं।'],
    }),
  ],
};
