// All the questions. To add one: "@" + the traits of the four answers ("chat" = a text you reply to), then one line per language:
// question | answer 1 | answer 2 | answer 3 | answer 4.   "*" at the start of an answer means "no reply".
// Add new ones at the END of the list: saved results point at a question by its position.
const PACK=`
@gomc
You like someone. They finally text first.|I leave it there until I'm in the right mood|I send it to two friends to decode it|I had a feeling they would|I reply with a day, a time and a place
Ton crush t'écrit enfin en premier.|Je laisse le message là, j'attends d'avoir l'énergie|Je l'envoie à deux potes pour analyse|Je savais que ça viendrait|Je réponds avec un jour, une heure et un lieu
شخص يعجبك يراسلك أولا، أخيرا.|أترك الرسالة حتى يتحسن مزاجي|أرسلها إلى صديقين لتحليلها|كنت أعرف أن هذا سيحدث|أرد باليوم والساعة والمكان
@gomc
Your best friend says "you've changed".|I go quiet for a few weeks|I scroll up our old chats to find when|Yes. People keep telling me|I ask for three examples
Ta personne préférée te dit « tu as changé ».|Je disparais un peu pendant quelques semaines|Je remonte nos messages pour trouver quand|Oui, on me le dit souvent|Je demande trois exemples
أقرب صديق لك يقول: «لقد تغيرت».|أبتعد بهدوء لبضعة أسابيع|أعود إلى رسائلنا القديمة لأعرف متى|نعم، الجميع يقول لي ذلك|أطلب منه ثلاثة أمثلة
@gomc
You cry in front of someone for the first time.|I avoid them for a while after that|I say sorry, then regret saying sorry|Part of me wonders how I look right now|I give myself two minutes, then it's over
Tu pleures devant quelqu'un pour la première fois.|J'évite cette personne pendant un moment|Je dis pardon, puis je regrette d'avoir dit pardon|Je me demande un peu à quoi je ressemble|Je m'accorde deux minutes, et c'est fini
تبكي أمام شخص لأول مرة.|أتجنبه لفترة بعد ذلك|أعتذر، ثم أندم لأنني اعتذرت|أتساءل قليلا كيف يبدو شكلي الآن|أعطي نفسي دقيقتين ثم أتوقف
@gomc
A relationship starts to get serious.|Suddenly I need a lot of space|I look for the first sign of the end|I imagine how we'll tell our story|I ask where this is going, and by when
Une relation devient sérieuse.|D'un coup, j'ai besoin de beaucoup d'espace|Je cherche le premier signe de la fin|J'imagine comment on racontera notre histoire|Je demande où on va, et pour quand
علاقتك بشخص ما أصبحت جدية.|فجأة أحتاج إلى مساحة كبيرة|أبحث عن أول علامة على النهاية|أتخيل كيف سنروي قصتنا|أسأل إلى أين نتجه، ومتى نصل
@gomc
You're having a really bad week.|Nobody knows. I just reply less|I tell one person, then feel I said too much|I post a sad song and see who asks|I clean everything at midnight
Tu passes une très mauvaise semaine.|Personne ne le sait. Je réponds juste moins|J'en parle une fois, puis je trouve que c'était trop|Je poste une chanson triste et j'attends|Je fais le grand ménage à minuit
تمر بأسبوع سيئ جدا.|لا أحد يعرف، فقط يقل ردي|أخبر شخصا واحدا ثم أشعر أنني بالغت|أنشر أغنية حزينة وأرى من سيسأل|أنظف البيت كله عند منتصف الليل
@gomc
Your friends are out together. Nobody told you.|Honestly? A bit relieved|I try to remember what I did wrong|It can't have been the same without me|I'd have picked a better place
Tes potes sont de sortie. On ne t'a rien dit.|Franchement ? Un petit soulagement|J'essaie de me rappeler ce que j'ai fait de mal|Sans moi, ça ne devait pas être pareil|J'aurais choisi un meilleur endroit
أصدقاؤك خرجوا معا ولم يخبرك أحد.|بصراحة؟ ارتحت قليلا|أحاول أن أتذكر ماذا فعلت|لا بد أن السهرة ناقصة بدوني|كنت سأختار مكانا أفضل
@gomc
Your mum asks "so, is there someone?"|I suddenly need a glass of water|Who told her? What does she know?|I tell it in episodes. She's hooked|I give her the approved version
Ta mère demande « alors, il y a quelqu'un ? »|D'un coup, j'ai besoin d'un verre d'eau|Qui lui a dit ? Elle sait quoi ?|Je raconte par épisodes. Elle adore|Je lui donne la version autorisée
أمك تسأل: «هل هناك شخص في حياتك؟»|فجأة أحتاج إلى كأس ماء|من أخبرها؟ وماذا تعرف؟|أحكيها على حلقات، وهي متشوقة|أعطيها النسخة المسموح بها
@gomc
Someone says "I love you" before you do.|I say "aw" and change the subject|I ask if they're sure|I'll always remember how I looked that day|It's a bit early. But fine
On te dit « je t'aime » en premier.|Je dis « oh » et je change de sujet|Je demande si c'est sûr|Je me souviendrai de ma tenue ce jour-là|C'est un peu tôt. Mais d'accord
شخص يقول لك «أحبك» قبل أن تقولها أنت.|أبتسم وأغير الموضوع|أسأل إن كان متأكدا|سأتذكر دائما كيف كان شكلي يومها|الوقت مبكر قليلا، لكن لا بأس
@pral
Your ex wants to "stay friends".|I say yes. It hurts every time|Sure. I haven't forgotten a single thing|I explain why it really ended|I answer once they've moved on
Ton ex veut qu'on « reste amis ».|Je dis oui. Ça fait mal à chaque fois|D'accord. Je n'ai rien oublié|J'explique pourquoi ça s'est vraiment fini|Je réponds quand la page est déjà tournée
الإكس يريد أن «نبقى أصدقاء».|أوافق، ويؤلمني ذلك كل مرة|حسنا، لكنني لم أنس شيئا|أشرح السبب الحقيقي للانفصال|أرد بعد أن تجاوز الأمر
@pral
A friend cancels an hour before.|"No worries!" I was dressed and ready|That makes three times this year|I said this would happen. This morning|Perfect. I hadn't started getting ready
On annule une heure avant.|« Aucun souci ! » J'étais déjà devant la porte|Ça fait trois fois cette année|Je l'avais dit. Ce matin même|Parfait. Je n'avais pas commencé à me préparer
صديق يلغي الموعد قبل ساعة.|«لا مشكلة!» وكنت جاهزا عند الباب|هذه المرة الثالثة هذا العام|قلت هذا الصباح إن ذلك سيحدث|ممتاز، لم أبدأ في التجهيز بعد
@pral
Someone you love says something that hurts.|I laugh, so it isn't awkward|I say nothing. I'll bring it up in a year|I explain why it isn't true|It only hits me two days later
Quelqu'un que tu aimes dit un truc blessant.|Je ris, pour éviter le malaise|Je ne dis rien. J'en reparlerai dans un an|J'explique pourquoi c'est faux|Je m'en rends compte deux jours après
شخص تحبه يقول لك كلاما جارحا.|أضحك حتى لا يصبح الجو محرجا|لا أقول شيئا، وسأذكره بعد سنة|أشرح لماذا هذا غير صحيح|لا أشعر بالألم إلا بعد يومين
@pral
A friend owes you money.|I say "forget it", then check my balance|I know the amount and the exact day|I send the proof before they can argue|I'd forgotten. I owe someone too
On te doit de l'argent.|Je dis « laisse », puis je regarde mon compte|Je connais la somme et le jour exact|J'envoie la preuve avant toute discussion|J'avais oublié. J'en dois aussi
صديق عليه دين لك.|أقول «انس الأمر» ثم أتفقد حسابي|أعرف المبلغ واليوم بالضبط|أرسل الدليل قبل أن يبدأ النقاش|نسيت. وأنا أيضا علي دين
@pral
Your friend goes back to the ex everyone hates.|"If you're happy, I'm happy." I'm not|They may forgive. I don't|I give it three weeks|Wait, they'd broken up?
Retour de l'ex que tout le monde déteste.|« L'essentiel, c'est que ça te plaise. » Non|On peut pardonner. Moi, non|Je leur donne trois semaines|Attends, c'était fini ?
صديقك يعود إلى الإكس الذي يكرهه الجميع.|«المهم سعادتك.» لا أعنيها|قد يسامح هو، أما أنا فلا|أعطيهما ثلاثة أسابيع|لحظة، هل كانا منفصلين؟
@pral
You learn that a friend talked about you.|I stay nice. Maybe even nicer|I act normal. It will never be normal again|I want the exact words, to correct them|Everyone knew. I'm the last to hear
Quelqu'un a parlé dans ton dos.|Je reste sympa. Peut-être encore plus|Je fais comme si. Ça ne sera plus jamais pareil|Je veux les mots exacts, pour les corriger|Tout le monde savait. Je l'apprends en dernier
تكتشف أن صديقا تكلم عنك في غيابك.|أبقى لطيفا، وربما أكثر من قبل|أتصرف بشكل عادي، ولن يعود شيء كما كان|أريد الكلمات بالحرف لأصححها|الجميع كان يعرف، وأنا آخر من علم
@pral
Your family compares you to a cousin.|I agree, then try twice as hard|I remember the first time they did it|I know things about that cousin|The cousin shows up on time. That's all
Ta famille te compare à un cousin.|J'approuve, puis je fais deux fois plus d'efforts|Je me souviens de la toute première fois|Je sais des choses sur ce cousin|Il arrive à l'heure, lui. C'est tout
عائلتك تقارنك بابن خالتك.|أوافقهم ثم أجتهد ضعف ما كنت|أتذكر أول مرة فعلوا ذلك|أعرف عنه أشياء لا يعرفونها|هو يصل في الموعد، هذا كل ما في الأمر
@pral
Someone finally says sorry to you.|I say "it's fine" before they finish|I accept. I don't delete anything|I point out the part they left out|I still hadn't opened their last message
On s'excuse enfin auprès de toi.|Je dis « c'est rien » avant la fin de la phrase|J'accepte. Je n'efface rien|Je signale ce qui manque dans les excuses|Je n'avais pas encore ouvert le message d'avant
شخص يعتذر لك أخيرا.|أقول «لا بأس» قبل أن يكمل|أقبل الاعتذار ولا أمسح شيئا|أنبهه إلى ما نسي أن يذكره|لم أفتح رسالته السابقة بعد
@gpma
A first date is going badly.|I've found the exit before the drinks arrive|I stay three hours and agree to a second|I talk more, to save the evening|We disagree about a film. I can't let it go
Un premier rendez-vous se passe mal.|J'ai repéré la sortie avant les boissons|Je reste trois heures et j'accepte un deuxième|Je parle plus, pour sauver la soirée|On débat d'un film. Je ne lâche pas
الموعد الأول يسير بشكل سيئ.|عرفت مكان المخرج قبل وصول المشروبات|أبقى ثلاث ساعات وأوافق على موعد ثان|أتكلم أكثر لإنقاذ السهرة|نختلف حول فيلم ولا أستطيع أن أسكت
@gpma
Your crush is now with someone else.|I mute them both the same evening|I help choose the anniversary present|They'll compare everyone to me anyway|I give it two months
Ton crush est en couple. Pas avec toi.|Je masque les deux le soir même|J'aide à choisir le cadeau|De toute façon, on me comparera toujours|Je leur donne deux mois
الشخص الذي يعجبك ارتبط بغيرك.|أكتم الاثنين في الليلة نفسها|أساعد في اختيار الهدية|سيقارن الجميع بي على كل حال|أعطيهما شهرين
@gpma
Someone you love asks "what's wrong?"|"Nothing." And I go silent until Thursday|"Nothing!" And I make them dinner|I was hoping they'd ask an hour ago|"If you don't know, think about it"
On te demande « qu'est-ce qui ne va pas ? »|« Rien. » Et silence jusqu'à jeudi|« Rien ! » Et je prépare à manger|J'attendais la question depuis une heure|« Si tu ne sais pas, réfléchis »
شخص تحبه يسألك: «ما بك؟»|«لا شيء.» ثم صمت حتى الخميس|«لا شيء!» ثم أحضر له العشاء|كنت أنتظر هذا السؤال منذ ساعة|«إن كنت لا تعرف، ففكر قليلا»
@gpma
Someone you're dating asks to see your phone.|I'd rather be single|I hand it over and smile. My hands shake|They'd mostly find photos of me|I ask what they think they'll find
On veut regarder dans ton téléphone.|Je préfère encore le célibat|Je le donne en souriant. Mes mains tremblent|Il y a surtout des photos de moi|Je demande ce qu'on espère y trouver
شريكك يطلب أن يرى هاتفك.|أفضل أن أبقى وحدي|أعطيه الهاتف مبتسما ويداي ترتجفان|سيجد صوري أنا في الغالب|أسأله عما يتوقع أن يجد
@gpma
A friend needs you at 2 a.m.|I see it. Tomorrow I'll say I was asleep|I go. I have to be up at 7|I get it, and I tell them about my own 2 a.m.|I tell them what I'd have done
On a besoin de toi à 2 h du matin.|Je vois le message. Demain, je dirai que je dormais|J'y vais. Je me lève à 7 h|Je comprends, et je raconte mes nuits à moi|Je dis ce que j'aurais fait à sa place
صديق يحتاجك الساعة 2 صباحا.|أرى الرسالة، وغدا أقول إنني كنت نائما|أذهب إليه رغم أنني أستيقظ الساعة 7|أفهمه، وأحكي له عن ليالي أنا|أقول له ماذا كنت سأفعل مكانه
@gpma
You hurt someone you care about.|I keep away, so I don't make it worse|I say sorry until they're comforting me|I explain how hard it was for me too|I'm sorry. But they started it
Tu as blessé quelqu'un à qui tu tiens.|Je prends mes distances pour ne pas aggraver|Je m'excuse jusqu'à ce qu'on me console|J'explique que c'était dur pour moi aussi|Pardon. Mais ce n'est pas moi qui ai commencé
جرحت شخصا يهمك.|أبتعد حتى لا أزيد الأمر سوءا|أعتذر حتى يبدأ هو بمواساتي|أشرح أن الأمر كان صعبا علي أيضا|آسف، لكنه هو من بدأ
@gpma
You overhear friends describing you.|"Hard to reach." That's fair|"So nice!" I've never felt so tired|I stay to hear more|They got two things wrong
Tu entends tes potes parler de toi.|« Difficile à joindre. » C'est juste|« Toujours là pour tout le monde. » Ça me fatigue|Je reste pour entendre la suite|Il y a deux erreurs dans leur description
تسمع أصدقاءك يتكلمون عنك.|«يصعب الوصول إليه.» معهم حق|«طيب مع الجميع.» لم أشعر بتعب كهذا|أبقى لأسمع المزيد|أخطؤوا في نقطتين
@gpma
You want to end a relationship.|I reply less and less until they understand|I've wanted to for months. They look happy|I've already imagined the last scene|I have my reasons ready, in order
Tu veux mettre fin à une relation.|Je réponds de moins en moins, jusqu'à ce que ça se voie|J'y pense depuis des mois. Mais je n'ose pas|J'ai déjà imaginé la dernière scène|J'ai mes raisons, et dans l'ordre
تريد إنهاء علاقة.|أرد أقل فأقل حتى يفهم|أفكر في ذلك منذ شهور، لكنه يبدو سعيدا|تخيلت المشهد الأخير بالفعل|أسبابي جاهزة ومرتبة
@orcl
"Typing..." And then nothing.|I watch the screen for ten minutes|They didn't dare. I'll remember that|I write "just say it"|I see it the next day
« En train d'écrire... » Et puis rien.|Je fixe l'écran pendant dix minutes|Pas le courage. Je m'en souviendrai|J'écris « vas-y, dis-le »|Je le vois le lendemain
«يكتب الآن...» ثم لا شيء.|أحدق في الشاشة عشر دقائق|لم يجرؤ على قولها. لن أنسى ذلك|أكتب له: «قلها وانتهى الأمر»|أرى ذلك في اليوم التالي
@orcl
Someone you're dating liked their ex's photo.|I look at the date, the hour, the caption|I say nothing. I keep it for later|We need to agree on a few rules|My friends tell me. A week later
Un like sur la photo d'un ex. Pas le tien.|Je vérifie la date, l'heure, la légende|Je ne dis rien. Je le garde pour plus tard|Il va falloir fixer quelques règles|Mes potes me le disent. Une semaine après
شريكك وضع إعجابا على صورة الإكس.|أتفقد التاريخ والساعة والتعليق|لا أقول شيئا، وأحتفظ بها لوقتها|يجب أن نتفق على بعض القواعد|يخبرني أصدقائي بعد أسبوع
@orcl
It's 3 a.m. What's keeping you awake?|Something I said when I was 14|Something someone said to me when I was 14|Everything that could go wrong tomorrow|"One last episode", four episodes ago
Il est 3 h du matin. Qu'est-ce qui t'empêche de dormir ?|Un truc que j'ai dit à 14 ans|Un truc qu'on m'a dit à 14 ans|Tout ce que je dois gérer demain|« Un dernier épisode », il y a quatre épisodes
الساعة 3 صباحا. ما الذي يمنعك من النوم؟|شيء قلته وعمري 14 سنة|شيء قيل لي وعمري 14 سنة|كل ما علي ترتيبه غدا|«حلقة أخيرة»، قبل أربع حلقات
@orcl
Someone you love isn't answering.|Something's wrong. I can feel it|Fine. I'll take just as long next time|I call. Then I call someone near them|They answered yesterday. I hadn't looked
Quelqu'un que tu aimes ne répond pas.|Il y a un problème. Je le sens|D'accord. La prochaine fois, je mettrai autant de temps|J'appelle. Puis j'appelle son entourage|J'ai eu une réponse hier. Je n'avais pas regardé
شخص تحبه لا يرد عليك.|هناك مشكلة، أشعر بذلك|حسنا، سأتأخر مثله في المرة القادمة|أتصل به، ثم أتصل بمن حوله|رد علي أمس ولم أنتبه
@orcl
Your friends are planning your birthday.|What if they feel obliged to come?|I notice who offers to help. And who doesn't|I "help" until it's my plan|I'll be the last one there. Again
Tes potes organisent ton anniversaire.|Et si tout le monde se sentait obligé de venir ?|Je vois qui propose d'aider. Et qui se tait|J'« aide » jusqu'à ce que ce soit mon plan|J'arriverai en dernier. Encore
أصدقاؤك يخططون لعيد ميلادك.|ماذا لو شعروا أنهم مجبرون على الحضور؟|ألاحظ من عرض المساعدة ومن سكت|«أساعدهم» حتى تصبح الخطة خطتي|سأكون آخر من يصل، كالعادة
@orcl
You meet your partner's family.|I replay one handshake all night|An aunt made one comment. I've kept it|I asked for names and topics in advance|I walk in with wet hair
Tu rencontres ta belle-famille.|Je repense toute la nuit à une seule bise|Une tante a fait une remarque. Je l'ai gardée|J'ai demandé les prénoms et les sujets à l'avance|J'arrive les cheveux mouillés
تقابل عائلة شريكك لأول مرة.|أفكر في مصافحة واحدة طوال الليل|قالت الخالة ملاحظة واحدة، وحفظتها|طلبت الأسماء والمواضيع مسبقا|أدخل وشعري مبلل
@orcl
You have to say sorry first.|I rewrite it eleven times|They still owe me one from before|I say it, with a plan for next time|I was going to. They were faster
C'est à toi de t'excuser en premier.|Je réécris le message onze fois|On m'en doit encore une d'avant|Je le fais, avec un plan pour la suite|J'allais le faire. On m'a devancé
عليك أن تعتذر أولا.|أعيد كتابة الرسالة إحدى عشرة مرة|ما زلت أنتظر اعتذارا سابقا منه|أعتذر، مع خطة للمرة القادمة|كنت سأفعل، لكنه سبقني
@orcl
You're looking at old photos.|I can see who was already tired of me|There are people I'd cut out|They're sorted by year, and by person|I still have to send them to everyone
Tu regardes de vieilles photos.|Je vois qui en avait déjà marre de moi|Il y a des gens que je couperais|Elles sont triées par année et par personne|Je dois encore les envoyer à tout le monde
تتصفح صورا قديمة.|أرى من كان قد مل مني بالفعل|هناك أشخاص أود قصهم من الصورة|هي مرتبة حسب السنة والأشخاص|ما زال علي إرسالها للجميع
@grml
Your ex writes "I was thinking about you".|I read it without opening it|I reread what they wrote on the last day|I knew it would come|I reply when they've stopped thinking
Ton ex t'écrit « je pensais à toi ».|Je lis sans ouvrir le message|Je relis ce qu'on m'a écrit le dernier jour|Je savais que ça arriverait|Je réponds quand ce n'est plus d'actualité
الإكس يكتب لك: «كنت أفكر فيك».|أقرأ الرسالة دون أن أفتحها|أعيد قراءة ما كتبه لي في آخر يوم|كنت أعرف أن هذا سيأتي|أرد بعد أن يتوقف عن التفكير
@grml
Your best friend has a new best friend.|I step back. I don't say why|I know which week it started|They're like me, but quieter|I find out at the birthday
Ta personne préférée a une nouvelle personne préférée.|Je m'éloigne. Sans dire pourquoi|Je sais quelle semaine ça a commencé|C'est comme moi, en moins drôle|Je l'apprends à l'anniversaire
أقرب صديق لك صار له صديق أقرب.|أبتعد دون أن أقول السبب|أعرف في أي أسبوع بدأ ذلك|يشبهني، لكنه أقل مرحا|أكتشف ذلك في عيد الميلاد
@grml
Think of someone you no longer talk to. Why?|I stopped replying. I don't know why|They know what they did|I think I was too much for them|We said "see you soon" two years ago
Pense à quelqu'un à qui tu ne parles plus. Pourquoi ?|J'ai arrêté de répondre. Je ne sais pas pourquoi|La personne sait ce qu'elle a fait|Je prenais trop de lumière, je crois|On s'est dit « à bientôt » il y a deux ans
فكر في شخص لم تعد تكلمه. لماذا؟|توقفت عن الرد، ولا أعرف السبب|هو يعرف ماذا فعل|أظن أن حضوري كان أكبر من احتماله|قلنا «نلتقي قريبا» قبل سنتين
@grml
It's your birthday.|My phone is off until tomorrow|I notice who hasn't written|I've been dropping hints since Monday|I'll thank everyone next week
C'est ton anniversaire.|Téléphone éteint jusqu'à demain|Je remarque qui n'a pas écrit|Je glisse des indices depuis lundi|Je remercierai tout le monde la semaine prochaine
اليوم عيد ميلادك.|هاتفي مغلق حتى الغد|ألاحظ من لم يكتب لي|ألمح للجميع منذ يوم الاثنين|سأشكر الجميع الأسبوع القادم
@grml
You see your ex with someone new.|I cross the street. They never saw me|I could describe that jacket in ten years|I suddenly laugh a bit too loudly|So it really was over
Tu croises ton ex avec quelqu'un.|Je change de trottoir. Ni vu ni connu|Dans dix ans, je pourrai décrire cette veste|D'un coup, je ris un peu trop fort|Donc c'était vraiment fini
ترى الإكس مع شخص جديد.|أعبر إلى الرصيف الآخر ولا يراني أحد|سأستطيع وصف تلك السترة بعد عشر سنوات|فجأة أضحك بصوت أعلى من اللازم|إذن، لقد انتهى الأمر فعلا
@grml
Someone tells you "you never open up".|I nod and ask about their day|I did once. It was used against me|Me? I talk about myself all the time|I will. Just not tonight
On te dit « tu ne te confies jamais ».|J'acquiesce et je demande comment s'est passée sa journée|Je l'ai fait une fois. Ça s'est retourné contre moi|Moi ? Je parle de moi tout le temps|Je vais le faire. Mais pas ce soir
يقال لك: «أنت لا تفتح قلبك أبدا».|أهز رأسي وأسأله عن يومه|فعلتها مرة واستُعملت ضدي|أنا؟ أتكلم عن نفسي طوال الوقت|سأفعل، لكن ليس الليلة
@grml
Big family dinner.|I eat fast and disappear into a bedroom|There's one person I don't sit next to|I save my news for when everyone's there|They started without me. They know me
Grand repas de famille.|Je mange vite et je m'isole dans une chambre|Il y a une personne à côté de qui je ne m'assois pas|Je garde ma nouvelle pour quand tout le monde est là|Ils ont commencé sans moi. Ils me connaissent
عشاء عائلي كبير.|آكل بسرعة وأختفي في إحدى الغرف|هناك شخص واحد لا أجلس بجانبه|أحتفظ بأخباري حتى يجتمع الجميع|بدؤوا من دوني، فهم يعرفونني
@grml
Someone close hasn't spoken to you all week.|I hadn't spoken to them either|They'll get the same week back|I post something, so they remember me|A whole week? Already?
Quelqu'un de proche ne t'a pas parlé de la semaine.|Je n'ai pas écrit non plus|Je lui rendrai la même semaine|Je poste un truc, pour qu'on pense à moi|Une semaine ? Déjà ?
شخص قريب منك لم يكلمك طوال الأسبوع.|وأنا أيضا لم أكلمه|سأرد له الأسبوع نفسه|أنشر شيئا حتى يتذكرني|أسبوع كامل؟ بهذه السرعة؟
@opca
Someone tells you "do what you want".|That means I shouldn't|I do what they want|Good. I was going to anyway|I ask them to say it again, clearly
On te dit « fais ce que tu veux ».|Ça veut dire qu'il ne faut pas|Je fais ce que l'autre veut|Tant mieux. J'allais le faire de toute façon|Je demande de le répéter, clairement
يقال لك: «افعل ما تريد».|هذا يعني أن علي ألا أفعل|أفعل ما يريده هو|جيد، كنت سأفعل ذلك على كل حال|أطلب منه أن يعيدها بوضوح
@opca
Someone you live with is in a bad mood.|It's me. What did I do?|Tea, jokes, food. I try everything|I ask what we can do to fix it|I tell them where it comes from
Mauvaise humeur à la maison. Pas la tienne.|C'est moi. J'ai fait quoi ?|Thé, blagues, repas. J'essaie tout|Je demande comment on peut régler ça|J'explique d'où ça vient
شخص يعيش معك مزاجه سيئ.|أنا السبب. ماذا فعلت؟|شاي ونكت وطعام. أجرب كل شيء|أسأله كيف نحل المشكلة|أشرح له سبب مزاجه
@opca
Someone gives you a real compliment.|I look for what they really mean|I give three back straight away|I show them what still isn't finished|I nod. It's accurate
On te fait un vrai compliment.|Je cherche ce que ça cache|J'en rends trois tout de suite|Je montre ce qui n'est pas encore fini|Je hoche la tête. C'est exact
شخص يمدحك بصدق.|أبحث عما يقصده فعلا|أرد بثلاث مجاملات فورا|أريه ما لم يكتمل بعد|أهز رأسي، فهذا صحيح
@opca
"Do you like the person I'm seeing?"|Why are they asking? What did I show?|"I love them!" I've lost sleep over it|With a few changes, yes|I tell the truth. Nobody thanks me
« Tu l'aimes bien, la personne que je vois ? »|Pourquoi cette question ? Ça se voit ?|« J'adore ! » J'en perds le sommeil|Avec quelques réglages, oui|Je dis la vérité. On ne me remercie pas
«هل يعجبك الشخص الذي ارتبطت به؟»|لماذا هذا السؤال؟ هل ظهر علي شيء؟|«أحببته جدا!» وأنا لا أنام بسببه|مع بعض التعديلات، نعم|أقول الحقيقة ولا يشكرني أحد
@opca
Someone you helped doesn't need you any more.|Did they ever?|I find something else to do for them|I check how they're doing it now|They'll be back
Quelqu'un que tu aidais n'a plus besoin de toi.|Est-ce que je servais à quelque chose ?|Je trouve autre chose à faire pour cette personne|Je regarde comment ça se passe sans moi|On reviendra me voir
شخص كنت تساعده لم يعد يحتاج إليك.|هل كان يحتاجني أصلا؟|أجد شيئا آخر أفعله من أجله|أتفقد كيف يفعلها الآن|سيعود إلي
@opca
You feel jealous.|In one hour I've imagined the whole story|"Have fun!" And I stare at the ceiling|I ask who, where and until when|I'm not jealous. I just notice things
Tu ressens de la jalousie.|En une heure, j'ai imaginé toute l'histoire|« Amuse-toi bien ! » Et je fixe le plafond|Je demande qui, où et jusqu'à quelle heure|Ce n'est pas de la jalousie. J'observe
تشعر بالغيرة.|في ساعة واحدة تخيلت القصة كلها|«استمتع بوقتك!» ثم أحدق في السقف|أسأل: مع من وأين وإلى متى؟|ليست غيرة، أنا فقط ألاحظ
@opca
You let someone down.|I still think about it on the bus|I say yes to everything they ask for a month|I make sure it can't happen again|I had warned them, though
Tu as déçu quelqu'un.|J'y pense encore dans le bus|Pendant un mois, je dis oui à tout|Je m'arrange pour que ça ne se reproduise plus|J'avais pourtant prévenu
خيبت ظن شخص ما.|ما زلت أفكر في ذلك في الحافلة|أوافق على كل ما يطلبه لمدة شهر|أتأكد من ألا يتكرر ذلك|مع أنني حذرته مسبقا
@opca
Someone hugs you and says "you can let go now".|Of what? What can they see?|"I'm fine!" My voice is a bit high|I can't. Who'd take care of it?|I will, when they admit it
On te serre fort : « tu peux lâcher, maintenant ».|Lâcher quoi ? Ça se voit tant que ça ?|« Tout va bien ! » Ma voix monte un peu|Impossible. Qui s'en occuperait ?|D'accord, quand on reconnaîtra que j'ai raison
يحضنك شخص ويقول: «يمكنك أن ترتاح الآن».|أرتاح من ماذا؟ هل الأمر واضح علي؟|«أنا بخير!» بصوت مرتفع قليلا|لا أستطيع. من سيهتم بكل شيء؟|سأرتاح عندما يعترف بذلك
@gaol
"Where do you see us in a year?"|I check my phone. Nobody's calling|First, let's talk about what you said earlier|There's an "us"? Since when?|I'm still on last week's question
« Tu nous vois où dans un an ? »|Je regarde mon téléphone. Personne n'appelle|D'abord, revenons sur ce que tu as dit tout à l'heure|Il y a un « nous » ? Depuis quand ?|J'en suis encore à la question de la semaine dernière
«أين ترانا بعد سنة؟»|أنظر إلى هاتفي، ولا أحد يتصل|أولا، لنعد إلى ما قلته قبل قليل|هل هناك «نحن»؟ منذ متى؟|ما زلت أفكر في سؤال الأسبوع الماضي
@gaol
Someone is really angry with you.|I wait for it to pass. It can take months|I let them finish, then I fix the details|I say sorry before I know why|They've calmed down by the time I see it
Quelqu'un t'en veut vraiment.|J'attends que ça passe. Ça peut durer des mois|Je laisse finir, puis je corrige les détails|Je m'excuse avant de savoir pourquoi|Quand je vois le message, c'est déjà retombé
شخص غاضب منك فعلا.|أنتظر حتى يهدأ، وقد يستغرق ذلك شهورا|أتركه ينهي كلامه ثم أصحح التفاصيل|أعتذر قبل أن أعرف السبب|عندما أرى رسالته يكون قد هدأ
@gaol
Your dad calls. For no reason.|I let it ring, then text "what's up?"|We end up debating something from the news|No reason? Who's in hospital?|I was meant to call him on Sunday
Ton père appelle. Sans raison.|Je laisse sonner, puis j'écris « oui ? »|On finit par débattre de l'actualité|Sans raison ? Qui est à l'hôpital ?|C'était à moi de l'appeler dimanche
والدك يتصل بلا سبب.|أتركه يرن ثم أكتب «نعم؟»|ينتهي بنا الأمر إلى نقاش حول الأخبار|بلا سبب؟ من في المستشفى؟|كان علي أن أتصل به يوم الأحد
@gaol
You realise, mid-argument, that you're wrong.|I suddenly have to go|I go back to the part where I was right|I'll think about this for ten years|I admit it. Three weeks later
En pleine dispute, tu réalises que tu as tort.|D'un coup, je dois partir|Je reviens au moment où j'avais raison|J'y penserai encore dans dix ans|Je le reconnais. Trois semaines après
في وسط الخلاف تدرك أنك مخطئ.|فجأة يجب أن أذهب|أعود إلى النقطة التي كنت فيها على حق|سأفكر في هذا لعشر سنوات|أعترف بذلك بعد ثلاثة أسابيع
@gaol
You really like someone. How does it show?|It doesn't. They think I hate them|I tease them about everything they say|I know when they were last online|I tell them just before they move away
Quelqu'un te plaît vraiment. Ça se voit comment ?|Ça ne se voit pas. On croit que je déteste cette personne|Je contredis tout ce qu'elle dit, gentiment|Je sais quand elle était en ligne|Je le dis juste avant son déménagement
شخص يعجبك فعلا. كيف يظهر ذلك عليك؟|لا يظهر، ويظن أنني أكرهه|أخالفه في كل ما يقول، بلطف|أعرف متى كان آخر ظهور له|أخبره قبل أن ينتقل إلى مدينة أخرى
@gaol
"Are we OK, you and me?"|"Yeah, of course." I don't write again|Yes, if we agree on what happened|We were. Until that question|Were we not OK?
« Ça va, toi et moi ? »|« Oui, bien sûr. » Et je n'écris plus|Oui, si on est d'accord sur ce qui s'est passé|Ça allait. Jusqu'à cette question|Ça n'allait pas ?
«هل نحن بخير، أنا وأنت؟»|«أكيد.» ثم لا أكتب له بعدها|نعم، إذا اتفقنا على ما حدث|كنا بخير حتى هذا السؤال|هل كان هناك شيء؟
@gaol
A close friend stops writing to you.|It suits me. I owed them a reply|They'll see that I had a point|I wonder which sentence did it|I notice when summer comes
Quelqu'un de proche arrête de t'écrire.|Ça m'arrange. Je lui devais une réponse|Un jour, on verra que je n'avais pas tort|Je cherche quelle phrase a tout cassé|Je m'en aperçois en été
صديق قريب توقف عن مراسلتك.|هذا يريحني، كنت مدينا له برد|سيفهم يوما أن كلامي كان صحيحا|أبحث عن الجملة التي أفسدت كل شيء|ألاحظ ذلك عندما يأتي الصيف
@gaol
You find a love message you once wrote.|I delete the whole conversation|I still agree with most of it|I'm so embarrassed my teeth hurt|Oh. I never sent it
Tu retrouves un message d'amour que tu as écrit.|J'efface toute la conversation|Je suis toujours d'accord avec l'essentiel|J'ai tellement honte que j'en ai mal aux dents|Ah. Je ne l'ai jamais envoyé
تجد رسالة حب كتبتها في الماضي.|أمسح المحادثة كلها|ما زلت أتفق مع معظم ما فيها|أشعر بإحراج يؤلم أسناني|آه، لم أرسلها أبدا
@mpcr
Your friend gets the thing you always wanted.|I'm happy for them. It makes me think about me|I organise the party. I cry in the toilet|I tell them how to make the most of it|I notice who they told before me
On obtient ce dont tu as toujours rêvé. Pas toi.|Bravo. Ça me fait réfléchir à ma vie à moi|J'organise la fête. Je pleure aux toilettes|J'explique comment bien en profiter|Je remarque qui l'a su avant moi
صديقك حصل على ما حلمت به دائما.|أفرح له، ثم أفكر في حياتي أنا|أنظم الحفلة وأبكي في الحمام|أشرح له كيف يستفيد من ذلك|ألاحظ من عرف قبلي
@mpcr
Someone you love forgets an important date.|I make sure everyone sees I'm "fine"|I say I'd forgotten too|I had reminded them. Twice|I say "it's nothing". It isn't nothing
Quelqu'un que tu aimes oublie une date importante.|Je montre bien à tout le monde que « ça va »|Je dis que j'avais oublié aussi|Je l'avais rappelé. Deux fois|Je dis « c'est rien ». Ce n'est pas rien
شخص تحبه ينسى تاريخا مهما.|أحرص على أن يرى الجميع أنني «بخير»|أقول إنني نسيت أيضا|ذكرته بذلك مرتين|أقول «لا شيء»، وهو ليس لا شيء
@mpcr
Your partner goes out without you.|I post a better evening than theirs|"Have fun!" I don't sleep until they're back|Just the address, the names and the time|They had a great time without me in May too
Ta moitié sort sans toi.|Je poste une soirée encore mieux|« Amuse-toi ! » Je ne dors pas avant son retour|Juste l'adresse, les prénoms et l'heure|En mai aussi, c'était super sans moi
شريكك يخرج من دونك.|أنشر سهرة أجمل من سهرته|«استمتع!» ولا أنام حتى يعود|فقط العنوان والأسماء وساعة العودة|في مايو أيضا كان الأمر رائعا بدوني
@mpcr
You're ill in bed.|I tell people it might be the end|"I'm fine!" I go in anyway|I run everything from under the blanket|I notice who asks how I am
Tu es au lit avec de la fièvre.|J'annonce que c'est peut-être la fin|« Ça va ! » J'y vais quand même|Je dirige tout depuis la couette|Je remarque qui prend des nouvelles
أنت مريض في السرير.|أخبر الجميع أنها ربما النهاية|«أنا بخير!» وأذهب رغم ذلك|أدير كل شيء من تحت البطانية|ألاحظ من سأل عني
@mpcr
Your family tells stories about you as a child.|I add the details. It deserves it|I laugh at the one that still hurts|I was already looking after everyone|They always leave out the same part
Ta famille raconte ton enfance.|J'ajoute des détails. Ça le mérite|Je ris de l'histoire qui fait encore mal|Je m'occupais déjà de tout le monde|On oublie toujours le même passage
عائلتك تحكي قصصا عن طفولتك.|أضيف التفاصيل، فالقصة تستحق|أضحك على القصة التي ما زالت تؤلمني|كنت أهتم بالجميع منذ ذلك الوقت|ينسون دائما الجزء نفسه
@mpcr
Someone new wants to get close to you.|I show them my best side. For months|I like everything they like|There's a trial period. They don't know it|I tell them what the last one did
Quelqu'un veut entrer dans ta vie.|Je montre mon meilleur côté. Pendant des mois|J'aime tout ce que cette personne aime|Il y a une période d'essai. Secrète|Je raconte ce que l'ex a fait
شخص جديد يريد أن يقترب منك.|أريه أجمل ما عندي لعدة شهور|أحب كل ما يحبه هو|هناك فترة تجربة لا يعلم بها|أحكي له ماذا فعل من قبله
@mpcr
You had a fight with your best friend.|I tell everyone. My version|I say sorry. I'm not sure what for|I decide when it's over|We make up. I keep the messages
Dispute avec ta personne préférée.|Je raconte tout à tout le monde. Ma version|Je m'excuse. Je ne sais pas trop de quoi|Je décide quand c'est terminé|On se réconcilie. Je garde les messages
تشاجرت مع أقرب صديق لك.|أحكي للجميع، بروايتي أنا|أعتذر ولا أعرف عن ماذا بالضبط|أنا أقرر متى ينتهي الخلاف|نتصالح وأحتفظ بالرسائل
@mpcr
What do you look at first in the morning?|Who watched my story|Who needs something from me|What has to get done today|Whether they've said sorry yet
Tu regardes quoi en premier le matin ?|Qui a vu ma story|Qui a besoin de moi|Ce qu'il y a à faire aujourd'hui|Si on s'est enfin excusé
ما أول شيء تنظر إليه في الصباح؟|من شاهد قصتي|من يحتاج مني شيئا|ما يجب إنجازه اليوم|هل وصلني الاعتذار أم لا
@gomc chat
hey, can we talk?|*Seen at 14:02|omg what did I do. is it about tuesday. I'm sorry|Wait. Are you in love with me?|Thursday, 18:15 to 18:30
coucou, on peut parler ?|*Vu à 14 h 02|oh non j'ai fait quoi. c'est mardi ? pardon|Attends. C'est une déclaration d'amour ?|Jeudi, de 18 h 15 à 18 h 30
مرحبا، ممكن نتكلم؟|*قُرئت الساعة 14:02|يا إلهي ماذا فعلت؟ بسبب يوم الثلاثاء؟ سامحني|لحظة، هل هذا اعتراف بالحب؟|الخميس من 18:15 إلى 18:30
@gomc chat
do you miss me?|*Seen. Going for a walk|Yes! Is that too much? That was too much|You must miss me terribly|Yes. Mostly on Tuesdays
je te manque ?|*Vu. En promenade|Oui ! C'est trop ? C'était trop|Je dois te manquer énormément|Oui. Surtout le mardi
هل اشتقت إلي؟|*قُرئت. خرجت أتمشى|نعم! هل هذا كثير؟ كان كثيرا|لا بد أنك اشتقت إلي كثيرا|نعم. خصوصا أيام الثلاثاء
@gomc chat
who was that in your story?|*Story deleted|Nobody!! Why? What did you hear?|Finally. I posted it for you|A cousin. Any other questions?
c'était qui dans ta story ?|*Story supprimée|Personne !! Pourquoi ? On t'a dit quoi ?|Enfin. Je l'ai postée pour toi|Ma famille. D'autres questions ?
من كان معك في القصة؟|*حُذفت القصة|لا أحد!! لماذا؟ ماذا سمعت؟|أخيرا. نشرتها من أجلك|من العائلة. هل من أسئلة أخرى؟
@gomc chat
you were online at 3 am|*Last seen: hidden|I was rereading our chat from 2022. Normal|You check when I'm online? Cute|I was planning our summer
tu étais en ligne à 3 h du matin|*Dernière connexion : masquée|Je relisais nos messages de 2022. Normal|Tu regardes quand je suis en ligne ? Mignon|Je planifiais notre été
كنت متصلا الساعة 3 صباحا|*آخر ظهور: مخفي|كنت أعيد قراءة رسائلنا من 2022. عادي|تراقب متى أكون متصلا؟ لطيف|كنت أخطط لصيفنا
@pral chat
do you like my new haircut?|I LOVE IT!!! (I don't)|You said nothing about mine in March|It'll look better in a month|Just saw this! Has it grown back?
tu aimes ma nouvelle coupe ?|J'ADORE !!! (non)|Tu n'as rien dit sur la mienne en mars|Ça ira mieux dans un mois|Je vois ça maintenant ! Ça a repoussé ?
ما رأيك في قصة شعري الجديدة؟|رائعة جدا!!! (ليست كذلك)|لم أسمع منك كلمة عن قصتي في مارس|ستصبح أجمل بعد شهر|رأيت الرسالة الآن! هل طال من جديد؟
@pral chat
sorry about yesterday|No, I'M sorry!!! For everything!|Yesterday? Let's start with 2021|Thank you. I was right|What happened? I got there at the end
pardon pour hier|Non, pardon à toi !!! Pour tout !|Hier ? Commençons par 2021|Merci. J'avais raison|Il s'est passé quoi ? J'ai raté le début
أعتذر عما حدث أمس|لا، السماح منك!!! على كل شيء!|أمس؟ لنبدأ من 2021|شكرا. كنت على حق|ماذا حدث؟ وصلت في النهاية
@pral chat
i'm getting back with my ex|I'm so happy for you!!! (I'm not)|The one who made you cry on your birthday?|I said you would. In June|Wait. You'd broken up?
je me remets avec mon ex|Trop bien pour vous !!! (non)|L'ex qui t'a fait pleurer à ton anniversaire ?|Je l'avais dit. En juin|Attends. C'était fini ?
سأعود إلى الإكس|فرحت لك جدا!!! (لم أفرح)|الذي أبكاك يوم عيد ميلادك؟|قلت لك ذلك في يونيو|لحظة، هل انفصلتما؟
@pral chat
can i have my hoodie back?|Of course!!! (I sleep in it)|When I get my charger back|You said "keep it". I have the message|I was about to bring it! Last winter
tu peux me rendre mon sweat ?|Bien sûr !!! (je dors avec)|Quand tu me rendras mon chargeur|Tu avais dit « garde-le ». J'ai le message|J'allais te le ramener ! L'hiver dernier
ممكن ترجع لي كنزتي؟|طبعا!!! (أنام بها)|عندما يرجع لي الشاحن|قلت لي «احتفظ بها»، والرسالة عندي|كنت سأعيدها! في الشتاء الماضي
@gpma chat
are you mad at me?|*Seen. Silent since Monday|Never!!! (a little)|No, I'm just in my own film today|No. But you were wrong
tu m'en veux ?|*Vu. Silence depuis lundi|Jamais !!! (un peu)|Non, je suis dans mon film aujourd'hui|Non. Mais tu avais tort
هل أنت غاضب مني؟|*قُرئت. صمت منذ الاثنين|أبدا!!! (قليلا)|لا، أنا اليوم أعيش في فيلمي|لا. لكنك كنت على خطأ
@gpma chat
can i call you?|*3 missed calls|Any time!!! (it's 3 a.m.)|Yes! I have so much to tell you about me|That could have been a text
je peux t'appeler ?|*3 appels manqués|Quand tu veux !!! (il est 3 h du matin)|Oui ! J'ai tant à te raconter sur moi|Un message aurait suffi
ممكن أتصل بك؟|*3 مكالمات فائتة|في أي وقت!!! (الساعة 3 صباحا)|نعم! عندي الكثير لأحكيه عن نفسي|كانت رسالة تكفي
@gpma chat
i think i like you|*Seen. Phone in a drawer|Me too!!! (I panicked)|It took you long enough|I know. Since October
je crois que tu me plais|*Vu. Téléphone dans un tiroir|Toi aussi !!! (j'ai paniqué)|Tu en as mis, du temps|Je sais. Depuis octobre
أظن أنني معجب بك|*قُرئت. الهاتف في الدرج|وأنا أيضا!!! (ارتبكت)|أخيرا. تأخرت كثيرا|أعرف ذلك منذ أكتوبر
@gpma chat
i'm at your door. i've been crying|*Lights off|Come in!!! Soup? Blanket? My bed?|Me too! OK, you first|It's your ex, isn't it. I did say
je suis devant chez toi. j'ai pleuré|*Lumière éteinte|Entre !!! Une soupe ? Un plaid ? Mon lit ?|Moi aussi ! Bon, toi d'abord|C'est ton ex, hein. J'avais prévenu
أنا أمام بيتك. كنت أبكي|*أُطفئ الضوء|ادخل!!! حساء؟ بطانية؟ سريري؟|وأنا أيضا! حسنا، ابدأ أنت|الإكس، أليس كذلك؟ حذرتك منه
@orcl chat
running 10 min late, sorry!|Are you ok?? Which hospital?|That's the 4th time since June|I told you to take the earlier bus|No stress, I haven't left either
j'ai 10 min de retard, pardon !|Ça va ?? Quel hôpital ?|C'est la 4e fois depuis juin|Je t'avais dit de prendre le bus d'avant|Tranquille, je ne suis pas en route non plus
سأتأخر 10 دقائق، عذرا!|هل كل شيء بخير؟؟ أي مستشفى؟|هذه المرة الرابعة منذ يونيو|قلت لك أن تأخذ الحافلة السابقة|لا مشكلة، أنا أيضا لم أخرج بعد
@orcl chat
we need to talk about us|I knew it. I've known since Sunday|Good. Let's start with August|Tomorrow, 18:00. I'll go first|About us? Sorry, I just woke up
il faut qu'on parle de nous|Je le savais. Je le sens depuis dimanche|Parfait. Commençons par août|Demain, 18 h. Je commence|De nous ? Pardon, je me réveille
يجب أن نتكلم عن علاقتنا|كنت أعرف. أشعر بذلك منذ الأحد|جيد. لنبدأ من أغسطس|غدا الساعة 18:00. وأنا أبدأ|علاقتنا؟ عذرا، استيقظت للتو
@orcl chat
i told my mum about you|what did you tell her?? everything??|Even what you did to me in June?|Good. When do I meet her? What does she eat?|Nice! Warn her that I'm never on time
j'ai parlé de toi à ma mère|tu lui as dit quoi ?? tout ??|Même ce que tu m'as fait en juin ?|Bien. Je la vois quand ? Elle mange quoi ?|Super ! Préviens-la pour mes retards
أخبرت أمي عنك|ماذا قلت لها؟؟ كل شيء؟؟|حتى ما فعلته بي في يونيو؟|جيد. متى أقابلها؟ وماذا تأكل؟|جميل! أخبرها أنني أتأخر دائما
@orcl chat
i had a dream about you|Was I dead?|I hope I was still angry with you|Send me the summary|Me too! I'm still in bed
j'ai rêvé de toi|Je mourais à la fin ?|J'espère que je t'en voulais encore|Envoie le résumé|Moi aussi ! Je suis encore au lit
حلمت بك|هل كنت ميتا؟|أتمنى أنني كنت ما زلت غاضبا منك|أرسل لي الملخص|وأنا أيضا! ما زلت في السرير
@gaol chat
did you get my message?|*Seen at 14:02|Yes. I disagree with it|Yes! Sorry! Are you angry? You sound angry|Which one? March or April?
tu as eu mon message ?|*Vu à 14 h 02|Oui. Je ne suis pas d'accord|Oui ! Pardon ! Tu m'en veux ? On dirait que oui|Lequel ? Mars ou avril ?
هل وصلتك رسالتي؟|*قُرئت الساعة 14:02|نعم. ولا أتفق معها|نعم! عذرا! هل أنت بخير؟ أحس بغضب في كلامك|أي واحدة؟ مارس أم أبريل؟
@gaol chat
are you asleep?|*Seen at 3:14|If I were, I couldn't answer|No. Do you think people like me?|Good morning! Yes, I was
tu dors ?|*Vu à 3 h 14|Si je dormais, je ne répondrais pas|Non. Tu crois que les gens m'aiment bien ?|Bonjour ! Oui, je dormais
هل نمت؟|*قُرئت الساعة 3:14|لو نمت لما أجبتك|لا. هل تظن أن الناس يحبونني؟|صباح الخير! نعم، نمت
@gaol chat
you never tell me anything|*Seen at 14:02|Not true. I told you on Tuesday|What do you already know?|I was going to. After the summer
tu ne me dis jamais rien|*Vu à 14 h 02|Faux. Je te l'ai dit mardi|Tu sais quoi, déjà ?|J'allais le faire. Après l'été
أنت لا تخبرني بأي شيء|*قُرئت الساعة 14:02|غير صحيح. أخبرتك يوم الثلاثاء|ماذا تعرف حتى الآن؟|كنت سأخبرك بعد الصيف
@gaol chat
do you still talk to your ex?|*Seen. Going offline|Define "talk"|No! Once. It was a like. By accident. Sorry|I still haven't answered their last text
tu parles encore à ton ex ?|*Vu. Hors ligne|Définis « parler »|Non ! Une fois. Un like. Par erreur. Pardon|Je n'ai pas encore répondu à son dernier message
هل ما زلت تكلم الإكس؟|*قُرئت. غير متصل|ماذا تقصد بكلمة «تكلم»؟|لا! مرة واحدة. إعجاب. بالخطأ. سامحني|لم أرد على رسالته الأخيرة بعد
@grml chat
happy birthday!!|*Seen. Will say thanks in spring|At 23:40. Interesting|Thank you! It lasts all month|Thanks! Oh, and happy birthday to you. For May
joyeux anniversaire !!|*Vu. Merci prévu au printemps|À 23 h 40. Intéressant|Merci ! Ça dure tout le mois|Merci ! Ah, et bon anniversaire à toi. Pour mai
عيد ميلاد سعيد!!|*قُرئت. الشكر في الربيع|الساعة 23:40. مثير للاهتمام|شكرا! الاحتفال طوال الشهر|شكرا! وعيد ميلاد سعيد لك أيضا. عن شهر مايو
@grml chat
long time no see!|*Seen. That was the plan|214 days. I counted|You must have so many questions for me|I was just about to write! In 2023
ça fait longtemps !|*Vu. C'était le but|214 jours. J'ai compté|Tu dois avoir plein de questions sur moi|J'allais t'écrire ! En 2023
من زمان لم نلتق!|*قُرئت. هذه كانت الخطة|214 يوما. حسبتها|عندك بالتأكيد أسئلة كثيرة عني|كنت سأراسلك! في 2023
@grml chat
did you see my story?|*Story seen. Message ignored|Yes. I saw who was there. Without me|Did you see MINE?|It's gone. Can you post it again?
tu as vu ma story ?|*Story vue. Message ignoré|Oui. J'ai vu qui était là. Sans moi|Et toi, tu as vu LA MIENNE ?|Elle a disparu. Tu peux la remettre ?
هل رأيت قصتي؟|*شوهدت القصة، وتم تجاهل الرسالة|نعم. رأيت من كان هناك. بدوني|وهل رأيت قصتي أنا؟|اختفت. ممكن تنشرها من جديد؟
@grml chat
i miss us|*Seen. Airplane mode|Which part? The lie or my birthday?|I'd miss me too|Us? Did something happen?
nous deux, ça me manque|*Vu. Mode avion|Quelle partie ? Le mensonge ou mon anniversaire ?|Je me manquerais aussi, à ta place|Nous ? Il s'est passé quelque chose ?
اشتقت إلى أيامنا|*قُرئت. وضع الطيران|أي جزء؟ الكذبة أم عيد ميلادي؟|لو كنت مكانك لاشتقت إلي أيضا|أيامنا؟ هل حدث شيء؟
@opca chat
can you keep a secret?|Is it about me?|Yes!!! (I already carry 14)|Who else knows? Let's keep it that way|I already know. I guessed
tu sais garder un secret ?|Ça parle de moi ?|Oui !!! (j'en porte déjà 14)|Qui d'autre est au courant ? On en reste là|Je sais déjà. J'ai deviné
هل تحفظ السر؟|هل هو عني؟|نعم!!! (عندي 14 سرا بالفعل)|من يعرف غيري؟ لنكتف بهذا العدد|أعرفه بالفعل. خمنته
@opca chat
what do you think of my outfit? be honest|First, how are you feeling today?|10/10!!! WOW!!!|Change the shoes. And the top|You asked for honest. Sit down
tu penses quoi de ma tenue ? sois honnête|D'abord, comment tu te sens aujourd'hui ?|10/10 !!! WAOUH !!!|Change les chaussures. Et le haut|Tu as dit honnête. Assieds-toi
ما رأيك في ملابسي؟ بصراحة|أولا، كيف مزاجك اليوم؟|10/10!!! رائع!!!|غير الحذاء. والقميص أيضا|طلبت الصراحة؟ اجلس أولا
@opca chat
ok.|ok?? why the full stop??|ok!!! love you!!! all good!!!|Is that a yes or a no?|So you agree with me
ok.|ok ?? pourquoi le point ??|ok !!! bisous !!! tout va bien !!!|C'est un oui ou un non ?|Donc tu es d'accord avec moi
طيب.|طيب؟؟ لماذا النقطة؟؟|طيب!!! أحبك!!! كل شيء تمام!!!|هل هذه نعم أم لا؟|إذن أنت تتفق معي
@opca chat
my parents want to meet you|Why? What did you tell them?|I'd love to!!! (I'd rather not)|What can't I say in front of them?|I told you they would
mes parents veulent te rencontrer|Pourquoi ? Tu leur as dit quoi ?|Avec plaisir !!! (non)|Je ne dois pas parler de quoi ?|Je te l'avais dit
أهلي يريدون أن يتعرفوا عليك|لماذا؟ ماذا قلت لهم؟|بكل سرور!!! (لا أريد)|ما الذي يجب ألا أقوله أمامهم؟|قلت لك إنهم سيطلبون ذلك
@mpcr chat
can i bring a friend?|Do they know who I am?|Bring ten!!! (I have four chairs)|Who? For how long?|The one who ignored me last time?
je peux venir avec quelqu'un ?|Cette personne sait qui je suis ?|Viens à dix !!! (j'ai quatre chaises)|Qui ? Pour combien de temps ?|La personne qui m'a ignoré la dernière fois ?
ممكن أحضر معي أحدا؟|هل يعرف من أنا؟|عشرة أشخاص لو أردت!!! (عندي أربعة كراسي)|من؟ وكم سيبقى؟|ذلك الذي تجاهلني آخر مرة؟
@mpcr chat
don't tell anyone, but we broke up|This is just like my breakup. So:|I'm coming!!! I've cancelled everything|Block, shower, sleep. In that order|Good. I never forgave them for your birthday
ne le dis à personne, mais c'est fini entre nous|C'est exactement comme ma rupture. Alors :|J'arrive !!! J'ai tout annulé|Tu bloques, tu te douches, tu dors. Dans cet ordre|Tant mieux. Je n'ai jamais pardonné ton anniversaire
لا تخبر أحدا، لكننا انفصلنا|هذا يشبه انفصالي تماما. اسمع:|أنا قادم!!! ألغيت كل شيء|حظر ثم دش ثم نوم. بهذا الترتيب|جيد. لم أسامحه على ما فعله في عيد ميلادك
@mpcr chat
i saw your ex today|Did they ask about me?|Aw! Say hi!!! (don't say hi)|Where? With who? What time?|Were they wearing my jumper?
j'ai vu ton ex aujourd'hui|On t'a parlé de moi ?|Oh ! Passe le bonjour !!! (non)|Où ? Avec qui ? À quelle heure ?|Avec mon pull sur le dos ?
رأيت الإكس اليوم|هل سأل عني؟|سلم عليه!!! (لا تسلم عليه)|أين؟ مع من؟ أي ساعة؟|هل كان يلبس كنزتي؟
@mpcr chat
i feel like you don't listen to me|That's crazy, I feel that all the time too|You're right!!! Always!!! Sorry!!!|Go on. You have my full attention until 20:00|You said that in May as well
j'ai l'impression que tu ne m'écoutes pas|C'est fou, moi aussi je ressens ça|Tu as raison !!! Toujours !!! Pardon !!!|Vas-y. Je t'écoute jusqu'à 20 h|Tu as déjà dit ça en mai
أشعر أنك لا تسمعني|غريب، وأنا أيضا أشعر بهذا دائما|معك حق!!! دائما!!! سامحني!!!|تفضل. كلي آذان حتى الساعة 20:00|قلت هذا في مايو أيضا
`;
const CONFS=`
g|I have answered someone in my head and never for real.|J'ai déjà répondu dans ma tête, et jamais pour de vrai.|رددت على شخص في خيالي فقط ولم أرد فعلا.
g|I have watched a call ring out, then texted "you called?"|J'ai déjà laissé sonner, puis écrit « tu m'as appelé ? »|تركت الهاتف يرن ثم كتبت «هل اتصلت؟».
g|I have disappeared on someone who did nothing wrong.|J'ai déjà disparu alors que l'autre n'avait rien fait de mal.|اختفيت من حياة شخص لم يخطئ معي.
g|I read messages from the notification so nobody knows.|Je lis les messages dans la notification pour que ça ne se voie pas.|أقرأ الرسائل من الإشعارات حتى لا يعرف أحد.
g|I have felt relieved when someone I love cancelled.|Ça m'a déjà soulagé que quelqu'un que j'aime annule.|ارتحت عندما ألغى شخص أحبه موعدنا.
o|I have checked when someone was last online. Today.|J'ai vérifié la dernière connexion de quelqu'un. Aujourd'hui.|تفقدت آخر ظهور لشخص ما. اليوم.
o|I have written a whole paragraph, then sent "ok".|J'ai déjà écrit un long message, puis envoyé « ok ».|كتبت رسالة طويلة ثم أرسلت «طيب» فقط.
o|I have asked "are you mad at me?" this month.|J'ai demandé « tu m'en veux ? » ce mois-ci.|سألت «هل أنت غاضب مني؟» هذا الشهر.
o|I have asked three friends to analyse one text.|J'ai déjà fait analyser un seul message par trois potes.|طلبت من ثلاثة أصدقاء تحليل رسالة واحدة.
o|I still go red about something from years ago.|J'ai encore honte d'un truc qui date d'il y a des années.|ما زلت أخجل من موقف مر عليه سنوات.
m|I have posted a story for one single person.|J'ai déjà posté une story pour une seule personne.|نشرت قصة من أجل شخص واحد فقط.
m|I have imagined who would cry at my funeral.|J'ai déjà imaginé qui pleurerait à mon enterrement.|تخيلت من سيبكي في جنازتي.
m|A friend told me their problem. We ended up on mine.|On m'a confié un problème. On a fini par parler du mien.|حكى لي صديق مشكلته، وانتهى بنا الحديث عن مشكلتي.
m|I have looked in the mirror while crying.|J'ai déjà regardé le miroir en pleurant.|نظرت إلى المرآة وأنا أبكي.
m|I zoom in on myself first. Every photo.|Je zoome d'abord sur moi. Sur chaque photo.|أكبّر صورتي أنا أولا. في كل صورة.
c|I said "you choose", then hated what they chose.|J'ai dit « choisis », puis j'ai détesté le choix.|قلت «اختر أنت» ثم لم يعجبني الاختيار.
c|I have tried to fix someone I was in love with.|J'ai déjà essayé de réparer quelqu'un que j'aimais.|حاولت إصلاح شخص كنت أحبه.
c|I have a plan for someone else's life.|J'ai un plan pour la vie de quelqu'un d'autre.|عندي خطة لحياة شخص آخر.
c|I said "leave it, I'll do it" this week.|J'ai dit « laisse, je vais le faire » cette semaine.|قلت «اتركها، سأفعلها أنا» هذا الأسبوع.
c|I get angry when nobody helps. I don't let them help.|Je râle qu'on ne m'aide pas. Mais je ne laisse personne m'aider.|أغضب لأن لا أحد يساعدني، ولا أترك أحدا يساعدني.
p|I have stayed with someone because leaving felt rude.|J'ai déjà continué une relation parce que je n'osais pas partir.|بقيت مع شخص لأنني لم أجرؤ على الرحيل.
p|I have laughed at a joke that hurt me.|J'ai déjà ri d'une blague qui m'a fait mal.|ضحكت على نكتة جرحتني.
p|I have said sorry to someone who hurt me.|J'ai déjà demandé pardon à quelqu'un qui m'avait blessé.|اعتذرت لشخص هو الذي جرحني.
p|I have said "me too" and didn't mean it.|J'ai déjà dit « moi aussi » sans le penser.|قلت «وأنا أيضا» ولم أكن أعنيها.
p|Nobody close to me knows I'm tired of helping.|Personne autour de moi ne sait que j'en ai marre d'aider.|لا أحد حولي يعرف أنني تعبت من المساعدة.
r|I have screenshots of someone I no longer talk to.|J'ai des captures de quelqu'un à qui je ne parle plus.|عندي لقطات شاشة من شخص لم أعد أكلمه.
r|I said "it's fine". It still isn't.|J'ai dit « c'est bon ». Ça ne l'est toujours pas.|قلت «لا بأس»، وما زال هناك بأس.
r|I was a little happy when my ex's new love ended.|La rupture de mon ex m'a fait un peu plaisir.|فرحت قليلا عندما فشلت علاقة الإكس الجديدة.
r|I have stopped writing to see who'd write first.|J'ai déjà arrêté d'écrire pour voir qui écrirait en premier.|توقفت عن المراسلة لأرى من سيكتب أولا.
r|I can quote something cruel said to me years ago.|Je peux citer mot pour mot une méchanceté d'il y a des années.|أحفظ بالحرف كلاما جارحا قيل لي قبل سنوات.
a|I have kept arguing after I realised I was wrong.|J'ai déjà continué un débat en sachant que j'avais tort.|واصلت النقاش بعد أن عرفت أنني على خطأ.
a|I have said "I told you so" to someone who was crying.|J'ai déjà dit « je te l'avais dit » à quelqu'un qui pleurait.|قلت «ألم أقل لك؟» لشخص كان يبكي.
a|My last apology had a "but" in it.|Dans mes dernières excuses, il y avait un « mais ».|كان في آخر اعتذار لي كلمة «لكن».
a|I have scrolled back months to prove a point.|J'ai déjà remonté des mois de messages pour prouver un truc.|عدت إلى رسائل قبل شهور لأثبت أنني على حق.
a|I have ruined a nice evening over a detail.|J'ai déjà gâché une belle soirée pour un détail.|أفسدت سهرة جميلة بسبب تفصيل صغير.
l|I have said "leaving now" from my bed.|J'ai déjà dit « je pars » depuis mon lit.|قلت «خرجت الآن» وأنا في السرير.
l|I answered so late that it no longer mattered.|J'ai déjà répondu si tard que ça ne servait plus à rien.|رددت بعد فوات الأوان ولم يعد الرد مهما.
l|I told someone how I felt when it was too late.|J'ai déjà avoué mes sentiments trop tard.|اعترفت بمشاعري بعد فوات الأوان.
l|I have missed a moment that mattered to someone I love.|J'ai déjà raté un moment important pour quelqu'un que j'aime.|فاتتني لحظة مهمة لشخص أحبه.
l|I owe someone a reply from last month.|Je dois une réponse à quelqu'un depuis le mois dernier.|ما زلت مدينا لشخص برد منذ الشهر الماضي.
`;
// Sliders: cut = where "overthinker", "late" and "ghost" begin. from = first clock time in minutes, or list = the named stops.
window.SLIDES=[
{from:1140,max:270,step:5,at:60,cut:[60,85,270],en:[UI.en.sq,UI.en.s.c,UI.en.s.o,UI.en.s.l,UI.en.s.g],fr:[UI.fr.sq,UI.fr.s.c,UI.fr.s.o,UI.fr.s.l,UI.fr.s.g],ar:[UI.ar.sq,UI.ar.s.c,UI.ar.s.o,UI.ar.s.l,UI.ar.s.g]},
{from:420,max:150,step:5,at:60,cut:[60,105,150],en:['Your train leaves at 09:00. When are you at the station?','Very early, with snacks for everyone','Early, checking the platform nine times','Running. The doors are closing','You told nobody you weren\'t coming'],fr:['Ton train part à 9 h. Tu es à la gare à quelle heure ?','Très tôt, avec à manger pour tout le monde','En avance, tu vérifies le quai neuf fois','En courant. Les portes se ferment','Tu n\'as prévenu personne que tu ne venais pas'],ar:['قطارك ينطلق الساعة 09:00. متى تصل إلى المحطة؟','باكرا جدا، مع وجبات للجميع','قبل الموعد، مع تفقد الرصيف تسع مرات','ركضا، والأبواب تُغلق','لم تخبر أحدا أنك لن تأتي']},
{max:8,step:1,at:3,cut:[2,4,7],en:['A friend texts you. How long before you reply?','Right away, in bullet points','After nine drafts','"Sorry, just saw this!"','They have stopped waiting'],fr:['On t\'écrit. Tu réponds au bout de combien de temps ?','Tout de suite, avec des puces','Après neuf brouillons','« Pardon, je viens de voir ! »','On ne t\'attend plus'],ar:['تصلك رسالة. بعد كم من الوقت ترد؟','فورا، وبنقاط مرتبة','بعد تسع مسودات','«عذرا، رأيتها الآن!»','لم يعد أحد ينتظر الرد'],list:{en:['5 sec','1 min','10 min','1 hour','5 hours','1 day','3 days','1 week','Never'],fr:['5 s','1 min','10 min','1 heure','5 heures','1 jour','3 jours','1 semaine','Jamais'],ar:['5 ثوان','دقيقة','10 دقائق','ساعة','5 ساعات','يوم','3 أيام','أسبوع','أبدا']}},
{from:1320,max:420,step:10,at:60,cut:[60,150,420],en:['You have to be up at 7. When do you fall asleep?','Alarm set, clothes folded, lights off','Busy with something you said in 2016','One more episode. Again','Online all night, answering nobody'],fr:['Tu te lèves à 7 h. Tu t\'endors à quelle heure ?','Réveil réglé, habits pliés, lumière éteinte','Tu repenses à une phrase de 2016','Encore un épisode. Encore','En ligne toute la nuit, sans répondre'],ar:['عليك الاستيقاظ الساعة 7. متى تنام؟','المنبه جاهز والملابس مرتبة والضوء مطفأ','تفكر في جملة قلتها في 2016','حلقة أخيرة. مرة أخرى','على الهاتف طوال الليل دون رد على أحد']},
{max:7,step:1,at:2,cut:[1,4,6],en:['The project is due on Friday. When do you start?','Finished, printed and filed','You start early, then restart six times','Coffee, panic, genius','Your team is still looking for you'],fr:['Le projet est à rendre vendredi. Tu commences quand ?','Fini, imprimé, classé','Tu commences tôt, puis tu recommences six fois','Café, panique, génie','Ton équipe te cherche encore'],ar:['موعد تسليم المشروع يوم الجمعة. متى تبدأ؟','منجز ومطبوع ومحفوظ في الملف','تبدأ باكرا ثم تعيد من الصفر ست مرات','قهوة وذعر وعبقرية','فريقك ما زال يبحث عنك'],list:{en:['Last month','Last week','Monday','Tuesday','Thursday','Friday','Next week','Never'],fr:['Il y a un mois','Il y a 7 jours','Lundi','Mardi','Jeudi','Vendredi','Après','Jamais'],ar:['قبل شهر','قبل أسبوع','الاثنين','الثلاثاء','الخميس','الجمعة','بعد الموعد','أبدا']}}];
// Buttons: [title, hint, button, waited, pressed once, pressed again and again, pressed at the last moment]
const B=l=>[UI[l].bq,UI[l].bp,UI[l].bb,UI[l].b.p,UI[l].b.a,UI[l].b.m,UI[l].b.r];
window.BUTTONS=[{en:B('en'),fr:B('fr'),ar:B('ar')},
{en:['The last slice of pizza. It isn\'t yours.','Just wait. Someone will come for it.','Take it','I left the last slice','I took it. I had good reasons','I grabbed it again and again','I waited until nobody was looking'],fr:['La dernière part de pizza. Ce n\'est pas la tienne.','Attends. Quelqu\'un va venir la prendre.','La prendre','J\'ai laissé la dernière part','Je l\'ai prise. J\'avais de bonnes raisons','J\'ai essayé encore et encore','J\'ai attendu que personne ne regarde'],ar:['آخر قطعة بيتزا، وهي ليست لك.','الانتظار يكفي. صاحبها قادم.','أخذها','تركت آخر قطعة','أخذتها، وعندي أسبابي','حاولت أخذها مرة بعد مرة','انتظرت حتى لم ينظر أحد']},
{en:['Someone is talking. Let them finish.','Just listen. It\'s nearly over.','Interrupt','I let them finish','I finished their sentence. Better','I interrupted again and again','I waited, then interrupted the ending'],fr:['Quelqu\'un parle. Laisse finir.','Écoute. C\'est presque terminé.','Couper la parole','J\'ai laissé finir','J\'ai fini sa phrase. En mieux','J\'ai coupé la parole encore et encore','J\'ai attendu, puis coupé la fin'],ar:['شخص يتكلم. من الأدب عدم المقاطعة.','الاستماع يكفي. أوشك على الانتهاء.','مقاطعة','تركته يكمل','أكملت جملته بشكل أفضل','قاطعته مرة بعد مرة','انتظرت ثم قاطعت النهاية']},
{en:['Your ex is online. Do not text.','Just breathe. It will pass.','Send "hey"','I didn\'t text my ex','I texted. I had a point to make','I texted again and again','I waited, then sent it at the end'],fr:['Ton ex est en ligne. N\'écris pas.','Respire. Ça va passer.','Envoyer « hey »','Je n\'ai pas écrit à mon ex','J\'ai écrit. J\'avais un argument','J\'ai écrit encore et encore','J\'ai attendu, puis envoyé à la fin'],ar:['شخص من ماضيك متصل الآن. ممنوع إرسال أي شيء.','نفس عميق، وسيمر الأمر.','إرسال «مرحبا»','لم أرسل شيئا','أرسلت، فعندي وجهة نظر','أرسلت مرة بعد مرة','انتظرت ثم أرسلت في النهاية']},
{en:['A cat is sleeping. Do not touch it.','Just look. It\'s beautiful.','Touch it','I let the cat sleep','I touched it. It was sleeping wrong','I woke it up for attention','I waited, then got my revenge'],fr:['Un chat dort. Ne le touche pas.','Regarde. C\'est beau.','Le toucher','J\'ai laissé dormir le chat','Je l\'ai touché. Il dormait mal','Je l\'ai réveillé pour avoir de l\'attention','J\'ai attendu le moment parfait'],ar:['قطة نائمة. ممنوع لمسها.','النظر يكفي. ما أجملها.','لمسها','تركت القطة نائمة','لمستها، فقد كانت تنام بشكل خاطئ','أيقظتها لتهتم بي','انتظرت ثم انتقمت']}];

// ---- put everything together ----
const nb=t=>t.replace(/« /g,'«\u00a0').replace(/ ([»?!:])/g,'\u00a0$1').replace(/(\d) h\b/g,'$1\u00a0h');
window.ALL=PACK.trim().split(/^@/m).filter(Boolean).map(b=>{const[h,en,fr,ar]=b.trim().split('\n'),[k,chat]=h.split(' ');const q=[k,en.split('|'),nb(fr).split('|'),ar.split('|')];if(chat)q.chat=1;return q});
window.CONF={};for(const l of['en','fr','ar']){CONF[l]={};for(const k in COLOR)CONF[l][k]=[]}
CONFS.trim().split('\n').forEach(r=>{const[k,en,fr,ar]=r.split('|');CONF.en[k].push(en);CONF.fr[k].push(nb(fr));CONF.ar[k].push(ar)});
for(const v of[...SLIDES,...BUTTONS])v.fr=v.fr.map(nb);
// Picks the steps of one game. seen = {question id: number of the game it was last answered in}: new ones first, then the oldest.
window.deal=(seen={})=>{
  const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},at=id=>seen[id]||0;
  const oldest=(ids,key)=>mix([...ids]).sort((a,b)=>at(key+a)-at(key+b))[0],range=n=>[...Array(n).keys()];
  const pool=(k,chat)=>range(ALL.length).filter(i=>ALL[i][0]===k&&!!ALL[i].chat===chat),left=(k,chat)=>pool(k,chat).filter(i=>!at('q'+i)).length;
  const sets=[...new Set(ALL.map(q=>q[0]))],take=(from,n,chat)=>mix([...from]).sort((a,b)=>left(b,chat)-left(a,chat)).slice(0,n);
  const cs=take(sets,3,true),qs=take(sets.filter(k=>!cs.includes(k)),4,false);   // 7 different answer sets keep the traits even
  const step=chat=>k=>['q',oldest(pool(k,chat),'q'),mix([0,1,2,3])],b=mix(cs.map(step(true))),a=mix(qs.map(step(false)));
  return[b[0],a[0],a[1],['s',oldest(range(SLIDES.length),'s')],b[1],a[2],['b',oldest(range(BUTTONS.length),'b')],a[3],b[2],['i'],
    ...mix(Object.keys(COLOR)).map(k=>['f',k,oldest(range(CONF.en[k].length),'f'+k)])];
};
