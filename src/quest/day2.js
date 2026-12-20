// Day 2: at school.
import { t } from '../episodes/kit.js';
import { hurdle } from './hurdle.js';

export default {
  title: t('School Day', 'स्कूल का दिन'),
  mission: t('At school, say something kind to someone who is alone.',
    'स्कूल में किसी अकेले बच्चे से कोई प्यारी बात कहो।'),
  hurdles: [
    hurdle({
      id: 'alone', spot: 'gate', who: 'meera', power: '🎒', ref: '12.13',
      concept: ['Kindness', 'दयालुता'],
      problem: ['A new girl stands alone at the school gate.', 'स्कूल के दरवाज़े पर एक नई लड़की अकेली खड़ी है।'],
      right: ['👋', ['Say hello and walk in with her', 'नमस्ते कहो और उसके साथ अंदर जाओ'],
        ['She smiles. You both have a new friend.', 'वह मुस्कुराई। दोनों को नया दोस्त मिल गया।']],
      wrong: [
        ['🚶', ['Walk past her', 'उसके पास से निकल जाओ'], ['She still feels alone.', 'वह अब भी अकेली है।']],
        ['😆', ['Laugh at her bag', 'उसके बस्ते पर हँसो'], ['Her eyes fill with tears.', 'उसकी आँखें भर आईं।']],
      ],
      lesson: ['Be a friend to all, and be kind.', 'सबके मित्र बनो और दया रखो।'],
    }),
    hurdle({
      id: 'truth', spot: 'classroom', who: 'kabir', power: '🗣️', ref: '17.15',
      concept: ['Honesty', 'ईमानदारी'],
      problem: ['You forgot your homework. Kabir says, “Quick, copy mine!”', 'तुम होमवर्क भूल गए। कबीर कहता है, “जल्दी, मेरा उतार लो!”'],
      right: ['🙋', ['Tell the teacher the truth', 'टीचर को सच बताओ'],
        ['The teacher says, “Thank you for being honest.”', 'टीचर बोलीं, “सच बताने के लिए शाबाश।”']],
      wrong: [
        ['📝', ['Copy it quickly', 'जल्दी से उतार लो'], ['You do not learn it, and your tummy feels tight.', 'तुम सीख नहीं पाए, और मन घबराता रहा।']],
        ['🤥', ['Say “The dog ate it”', 'कहो “कुत्ता खा गया”'], ['One lie needs another lie.', 'एक झूठ को दूसरा झूठ चाहिए।']],
      ],
      lesson: ['Speak words that are true, kind and helpful.', 'ऐसे बोल बोलो जो सच्चे, मीठे और भले हों।'],
    }),
    hurdle({
      id: 'catch', spot: 'field', who: 'kabir', power: '🏏', ref: '2.48',
      concept: ['Staying steady', 'मन को स्थिर रखना'],
      problem: ['You drop an easy catch. Kabir laughs, “Butterfingers!”', 'आसान कैच छूट गया। कबीर हँसा, “अरे, कच्चे हाथ!”'],
      right: ['💪', ['Say “I will practise” and keep playing', 'कहो “मैं अभ्यास करूँगा” और खेलते रहो'],
        ['The next catch sticks. Kabir claps!', 'अगला कैच पकड़ लिया। कबीर ने ताली बजाई!']],
      wrong: [
        ['🚪', ['Quit and go home', 'खेल छोड़कर घर चले जाओ'], ['No more tries, so no more catches.', 'कोशिश बंद, तो कैच भी बंद।']],
        ['😠', ['Shout at Kabir', 'कबीर पर चिल्लाओ'], ['The game turns into a fight.', 'खेल झगड़े में बदल गया।']],
      ],
      lesson: ['Stay steady when you win and when you miss.', 'जीत हो या चूक, मन को स्थिर रखो।'],
    }),
    hurdle({
      id: 'tiffin', spot: 'bench', who: 'meera', power: '🥪', ref: '17.20',
      concept: ['Sharing', 'बाँटना'],
      problem: ['Meera forgot her lunch. You have your favourite food.', 'मीरा खाना लाना भूल गई। तुम्हारे पास तुम्हारी पसंद का खाना है।'],
      right: ['🤝', ['Share your lunch with her', 'अपना खाना उसके साथ बाँटो'],
        ['Food tastes even better together.', 'साथ खाने से स्वाद और बढ़ गया।']],
      wrong: [
        ['🙊', ['Eat fast so she cannot ask', 'जल्दी खा लो ताकि वह न माँगे'], ['Meera stays hungry.', 'मीरा भूखी रह गई।']],
        ['💰', ['Share only if she gives you a toy', 'खिलौने के बदले ही दो'], ['That is a trade, not sharing.', 'यह तो सौदा हुआ, बाँटना नहीं।']],
      ],
      lesson: ['The best giving expects nothing back.', 'सबसे अच्छा देना वह है जिसमें बदले की चाह न हो।'],
    }),
    hurdle({
      id: 'focus', spot: 'library', who: 'kabir', power: '🎯', ref: '6.26',
      concept: ['Focus', 'ध्यान लगाना'],
      problem: ['You are reading, but Kabir keeps making funny faces.', 'तुम पढ़ रहे हो, पर कबीर मज़ेदार मुँह बनाए जा रहा है।'],
      right: ['📖', ['Say “After this page” and read on', 'कहो “इस पन्ने के बाद” और पढ़ते रहो'],
        ['You finish the page, then laugh together.', 'पन्ना पूरा हुआ, फिर दोनों साथ हँसे।']],
      wrong: [
        ['🤪', ['Make faces back all period', 'पूरे समय तुम भी मुँह बनाओ'], ['The bell rings and nothing is read.', 'घंटी बज गई और कुछ नहीं पढ़ा।']],
        ['😠', ['Throw your book at him', 'उस पर किताब फेंको'], ['Someone could get hurt.', 'किसी को चोट लग सकती है।']],
      ],
      lesson: ['When the mind runs away, gently bring it back.', 'मन भटके तो उसे प्यार से वापस लाओ।'],
    }),
  ],
};
