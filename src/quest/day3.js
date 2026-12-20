// Day 3: out and about.
import { t } from '../episodes/kit.js';
import { hurdle } from './hurdle.js';

export default {
  title: t('Outing Day', 'घूमने का दिन'),
  mission: t('Tonight, put your screen away and go to bed on time without being asked twice.',
    'आज रात स्क्रीन रखकर, दोबारा कहे बिना, समय पर सो जाओ।'),
  hurdles: [
    hurdle({
      id: 'mango', spot: 'mango', who: 'kabir', power: '🥭', ref: '18.30',
      concept: ['Right and wrong', 'सही और गलत'],
      problem: ['Friends say, “Take those mangoes. We dare you!” The tree is not yours.', 'दोस्त कहते हैं, “आम तोड़ लाओ, हिम्मत है तो!” पेड़ तुम्हारा नहीं है।'],
      right: ['🛑', ['Say “No, let us ask the owner”', 'कहो “नहीं, पहले मालिक से पूछते हैं”'],
        ['The owner gives each of you a mango!', 'मालिक ने सबको एक-एक आम दिया!']],
      wrong: [
        ['🧗', ['Climb and take them', 'चढ़कर तोड़ लो'], ['Taking without asking is not brave.', 'बिना पूछे लेना बहादुरी नहीं है।']],
        ['👉', ['Send your friend to do it', 'दोस्त से तुड़वाओ'], ['It is still wrong, and your friend is in trouble.', 'यह अब भी गलत है, और दोस्त फँस गया।']],
      ],
      lesson: ['A wise mind knows what to do and what not to do.', 'समझदार मन जानता है कि क्या करना है और क्या नहीं।'],
    }),
    hurdle({
      id: 'push', spot: 'pitch', who: 'kabir', power: '☮️', ref: '16.2',
      concept: ['Peace', 'शांति'],
      problem: ['Kabir grabs the bat and pushes you.', 'कबीर ने बल्ला छीना और तुम्हें धक्का दिया।'],
      right: ['🙋', ['Say “Stop!”, step away and tell a grown-up', 'कहो “रुको!”, दूर हटो और किसी बड़े को बताओ'],
        ['A grown-up helps. You both get a turn.', 'बड़े ने मदद की। दोनों को बारी मिली।']],
      wrong: [
        ['👊', ['Push him back harder', 'उसे ज़ोर से धक्का दो'], ['Now someone can get hurt.', 'अब किसी को चोट लग सकती है।']],
        ['😶', ['Stay quiet and keep feeling scared', 'चुप रहो और डरते रहो'], ['Telling is brave. Silence keeps the trouble.', 'बताना बहादुरी है। चुप रहने से परेशानी बनी रहती है।']],
      ],
      lesson: ['Choose peace, not anger. Asking for help is strong.', 'गुस्सा नहीं, शांति चुनो। मदद माँगना ताकत है।'],
    }),
    hurdle({
      id: 'race', spot: 'track', who: 'meera', power: '🏅', ref: '2.47',
      concept: ['Trying your best', 'पूरी कोशिश'],
      problem: ['You practised hard, but Meera wins the race.', 'तुमने खूब अभ्यास किया, पर दौड़ मीरा जीत गई।'],
      right: ['👏', ['Clap for her and be proud you tried', 'उसके लिए ताली बजाओ और अपनी कोशिश पर खुश हो'],
        ['Meera says, “Let us practise together!”', 'मीरा बोली, “चलो साथ अभ्यास करें!”']],
      wrong: [
        ['😤', ['Say “She cheated!”', 'कहो “उसने बेईमानी की!”'], ['Saying what is not true hurts a friend.', 'झूठा आरोप दोस्त को दुख देता है।']],
        ['🛌', ['Never run again', 'फिर कभी मत दौड़ो'], ['Then you can never get faster.', 'फिर तुम कभी तेज़ नहीं हो पाओगे।']],
      ],
      lesson: ['Your effort is in your hands. The result is not always.', 'कोशिश तुम्हारे हाथ में है, नतीजा हमेशा नहीं।'],
    }),
    hurdle({
      id: 'money', spot: 'shop', who: 'dada', power: '💎', ref: '16.2',
      concept: ['No greed', 'लालच नहीं'],
      problem: ['You find a money note on the ground near the shop.', 'दुकान के पास तुम्हें ज़मीन पर एक नोट पड़ा मिला।'],
      right: ['🤲', ['Give it to Dadaji to find the owner', 'दादाजी को दो ताकि मालिक को ढूँढा जा सके'],
        ['A worried aunty gets her money back.', 'एक परेशान आंटी को उनके पैसे मिल गए।']],
      wrong: [
        ['🍬', ['Buy sweets quickly', 'जल्दी से टॉफ़ी खरीद लो'], ['Someone is still searching for it.', 'कोई अब भी उसे ढूँढ रहा है।']],
        ['🙊', ['Hide it in your pocket', 'जेब में छिपा लो'], ['It is not yours, and it feels heavy.', 'वह तुम्हारा नहीं है, और मन भारी लगता है।']],
      ],
      lesson: ['A good heart does not grab what is not its own.', 'अच्छा मन पराई चीज़ पर लालच नहीं करता।'],
    }),
    hurdle({
      id: 'bedtime', spot: 'porch', who: 'maa', power: '🌙', ref: '6.17',
      concept: ['Balance', 'संतुलन'],
      problem: ['It is bedtime, but you want to keep playing.', 'सोने का समय है, पर तुम खेलते रहना चाहते हो।'],
      right: ['🛏️', ['Put the toys away and go to bed', 'खिलौने रखो और सो जाओ'],
        ['You wake up fresh and happy.', 'सुबह तुम ताज़ा और खुश उठे।']],
      wrong: [
        ['🔦', ['Play under the blanket', 'चादर के अंदर खेलो'], ['Tomorrow you will feel sleepy and cross.', 'कल नींद आएगी और चिड़चिड़ापन होगा।']],
        ['😫', ['Argue for one more game', 'एक और खेल के लिए बहस करो'], ['The evening ends in a quarrel.', 'शाम झगड़े में खत्म हुई।']],
      ],
      lesson: ['Play, work and sleep each need their turn.', 'खेल, काम और नींद, सबकी अपनी बारी है।'],
    }),
  ],
};
