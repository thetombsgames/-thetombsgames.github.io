$(document).ready(function(){
  var quotes = [
    {
      word: "The purpose of a storyteller is not to tell you how to think, but to give you questions to think upon.",
      name: "The Way of Kings"
    },
    {
      word: "Life before Death.<br>Strength before Weakness.<br>Journey before Destination.",
      name: "The Way of Kings"
    },
    {
      word: "Elend: I kind of lost track of time…<br>Breeze: For two hours?<br>Elend: There were books involved.",
      name: "The Well of Ascension"
    },
    {
      word: "You should try not to talk so much, friend. You'll sound far less stupid that way.",
      name: "Mistborn: The Final Empire"
    },
    {
      word: "By now, it is probably very late at night, and you have stayed up to read this book when you should have gone to sleep. If this is the case, then I commend you for falling into my trap. It is a writer's greatest pleasure to hear that someone was kept up until the unholy hours of the morning reading one of his books. It goes back to authors being terrible people who delight in the suffering of others. Plus, we get a kickback from the caffeine industry...",
      name: "Alcatraz Versus the Evil Librarians"
    },
    {
      word: "It's easy to believe in something when you win all the time...The losses are what define a man's faith.",
      name: "The Well of Ascension"
    },
    {
      word: "Sometimes a hypocrite is nothing more than a man in the process of changing.",
      name: "Oathbringer"
    },
    {
      word: "The most important step a man can take. It's not the first one, is it? It's the next one. Always the next step, Dalinar.",
      name: "Oathbringer"
    },
    {
      word: "Sometimes the prize is not worth the costs. The means by which we achieve victory are as important as the victory itself.",
      name: "The Way of Kings"
    },
    {
      word: "To lack feeling is to be dead, but to act on every feeling is to be a child.",
      name: "The Way of Kings"
    },
    {
      word: "Somehow, we'll find it. The balance between whom we wish to be and whom we need to be. But for now, we simply have to be satisfied with who we are.",
      name: "The Hero of Ages"
    },
    {
      word: "I've always been very confident in my immaturity.",
      name: "The Final Empire"
    },
    {
      word: "Somebody has to start. Somebody has to step forward and do what is right, because it is right.",
      name: "The Way of Kings"
    },
    {
      word: "Mocking a woman is like drinking too much wine. It may be fun for a short time, but the hangover is hell.",
      name: "Warbreaker"
    },
    {
      word: "Our belief is often strongest when it should be weakest. That is the nature of hope.",
      name: "The Final Empire"
    },
    {
      word: "Expectations were like fine pottery. The harder you held them, the more likely they were to crack.",
      name: "The Way of Kings"
    },
    {
      word: "Accept the pain, but don't accept that you deserved it.",
      name: "Oathbringer"
    },
    {
      word: "\"Good men don't become legends,\" he said quietly.<br>\"Good men don't need to become legends.\" She opened her eyes, looking up at him. \"They just do what's right anyway.\"",
      name: "The Well of Ascension"
    },
    {
      word: "If you give up what you want most for what you think you should want more, you'll end up miserable.",
      name: "The Hero of Ages"
    },
    {
      word: "“Why hasn't anyone killed him yet?”<br>“Dumb luck,” Wit said. “In that I’m lucky you’re all so dumb.”",
      name: "Words of Radiance"
    },
    {
      word: "Men rarely see their own actions as unjustified.",
      name: "The Final Empire"
    },
    {
      word: "The question,’ she replied, ‘is not whether you will love, hurt, dream, and die. It is what you will love, why you will hurt, when you will dream, and how you will die. This is your choice. You cannot pick the destination, only the path.",
      name: "Oathbringer"
    },
    {
      word: "“Ah, the outdoors,\" Shallan said. \"I visited that mythical place once.”",
      name: "The Way of Kings"
    },
    {
      word: "A man can only lead when others accept him as their leader, and he has only as much authority as his subjects give to him. All of the brilliant ideas in the world cannot save your kingdom if no one will listen to them.",
      name: "The Well of Ascension"
    },
    {
      word: "“It will,” Wit said, “but then it will get better. Then it will get worse again. Then better. This is life, and I will not lie by saying every day will be sunshine. But there will be sunshine again, and that is a very different thing to say. That is truth. I promise you, Kaladin: You will be warm again.”",
      name: "Rhythm of War"
    },
    {
      word: "It was amazing how many books one could fit into a room, assuming one didn't want to move around very much.",
      name: "The Well of Ascension"
    },
    {
      word: "“The only time you seem honest is when you’re insulting someone!”<br>“The only honest things I can say to you are insults.”",
      name: "Words of Radiance"
    },
    {
      word: "The mark of a great man is one who knows when to set aside the important things in order to accomplish the vital ones.",
      name: "The Alloy of Law"
    },
    {
      word: "A man was defined not by his flaws, but by how he overcame them.",
      name: "The Well of Ascension"
    },
    {
      word: "Lately, I feel like my life is a book written in a language I don't know how to read.",
      name: "The Hero of Ages"
    },
    {
      word: "We follow the codes not because they bring gain, but because we loathe the people we would otherwise become.",
      name: "The Way of Kings"
    },
    {
      word: "“I ain't grouchy,” Teft snapped. “I just have a low threshold for stupidity.”",
      name: "Words of Radiance"
    },
    {
      word: "Remember, the past need not become our future as well.",
      name: "Elantris"
    },
    {
      word: "The right belief is like a good cloak, I think. If it fits you well, it keeps you warm and safe. The wrong fit however, can suffocate.",
      name: "The Final Empire"
    },
    {
      word: "There’s more to being a warrior than killing. A true warrior — the best warrior — isn’t cruel or mean. He doesn’t claw an enemy who can’t fight back. Where’s the honor in that?",
      name: "Forest of Secrets"
    },
    {
      word: "\"And Jaypaw-well, Jaypaw can heal cats.\"<br>\"Thanks a bunch.\" muttered Jaypaw.",
      name: "Outcast"
    },
    {
      word: "Our code is different from the warrior code. It reaches across boundaries. To us, every cat is simply that — a cat, with the same right to life as any other. We made a promise to heal and protect, remember?",
      name: "Night Whispers"
    },
    {
      word: "Bumblestripe: “I think we showed them.”<br>Hazeltail: “Showed them what? How much blood can be spilled in a pointless battle?\"",
      name: "Night Whispers"
    },
    {
      word: "It's like everyone tells a story about themselves inside their own head. Always. All the time. That story makes you what you are. We build ourselves out of that story.",
      name: "The Name of the Wind"
    },
    {
      word: "When we are children we seldom think of the future. This innocence leaves us free to enjoy ourselves as few adults can. The day we fret about the future is the day we leave our childhood behind.",
      name: "The Name of the Wind"
    },
    {
      word: "Call a jack a jack. Call a spade a spade. But always call a whore a lady. Their lives are hard enough, and it never hurts to be polite.",
      name: "The Name of the Wind"
    },
    {
      word: "You have to be a bit of a liar to tell a story the right way.",
      name: "The Name of the Wind"
    },
    {
      word: "Bones mend. Regret stays with you forever.",
      name: "The Name of the Wind"
    },
    {
      word: "My parents danced together, her head on his chest. Both had their eyes closed. They seemed so perfectly content. If you can find someone like that, someone who you can hold and close your eyes to the world with, then you're lucky. Even if it only lasts for a minute or a day. The image of them gently swaying to the music is how I picture love in my mind even after all these years.",
      name: "The Name of the Wind"
    },
    {
      word: "Congratulations. That was the stupidest thing I've ever seen. Ever.",
      name: "The Name of the Wind"
    },
    {
      word: "Using words to talk of words is like using a pencil to draw a picture of itself, on itself. Impossible. Confusing. Frustrating ... but there are other ways to understanding.",
      name: "The Name of the Wind"
    },
    {
      word: "You do not know the first note of the music that moves me.",
      name: "The Name of the Wind"
    },
    {
      word: "Music is a proud, temperamental mistress. Give her the time and attention she deserves, and she is yours. Slight her and there will come a day when you call and she will not answer. So I began sleeping less to give her the time she needed.",
      name: "The Name of the Wind"
    },
    {
      word: "“Are you hurt?\"<br>\"Absolutely,\" I said. \"Especially in my everywhere.”",
      name: "The Name of the Wind"
    },
    {
      word: "Just pity him, my boy. Tomorrow we'll be on our way, but he'll have to keep his own disagreeable company until the day he dies.",
      name: "The Name of the Wind"
    },
    {
      word: "It wasn't even a good note. \"If you are reading this I am probably dead.\" What sort of a note is that?",
      name: "The Name of the Wind"
    },
    {
      word: "Fear tends to come from ignorance. Once I knew what the problem was, it was just a problem, nothing to fear.",
      name: "The Name of the Wind"
    },
    {
      word: "Too much truth confuses the facts. Too much honesty makes you sound insincere",
      name: "The Name of the Wind"
    },
    {
      word: "Anger can keep you warm at night, and wounded pride can spur a man to wondrous things.",
      name: "The Name of the Wind"
    },
    {
      word: "It's the questions we can't answer that teach us the most. They teach us how to think. If you give a man an answer, all he gains is a little fact. But give him a question and he'll look for his own answers.",
      name: "The Wise Man's Fear"
    },
    {
      word: "It had flaws, but what does that matter when it comes to matters of the heart? We love what we love. Reason does not enter into it. In many ways, unwise love is the truest love. Anyone can love a thing because. That's as easy as putting a penny in your pocket. But to love something despite. To know the flaws and love them too. That is rare and pure and perfect.",
      name: "The Wise Man's Fear"
    },
    {
      word: "Half of seeming clever is keeping your mouth shut at the right times.",
      name: "The Wise Man's Fear"
    },
    {
      word: "I've waited a long time to show these flowers how pretty you are.",
      name: "The Wise Man's Fear"
    },
    {
      word: "Knowing your own ignorance is the first step to enlightenment.",
      name: "The Wise Man's Fear"
    },
    {
      word: "All the truth in the world is held in stories.",
      name: "The Wise Man's Fear"
    },
    {
      word: "“How about this?\" Simmon asked me. \"Which is worse, stealing a pie or killing Ambrose?\"<br>I gave it a moment's hard thought. \"A meat pie, or a fruit pie?”",
      name: "The Wise Man's Fear"
    },
    {
      word: "There are so many men, all endlessly attempting to sweep me off my feet. And there is one of you, trying just the opposite. Making sure my feet are firm beneath me, lest I fall.",
      name: "The Wise Man's Fear"
    },
    {
      word: "“It’s not over if you’re still here,” Chronicler said. “It’s not a tragedy if you’re still alive.”",
      name: "The Wise Man's Fear"
    },
    {
      word: "I swear I've never met a man who has your knack for lack of social grace. If you weren't naturally charming, someone would have stabbed you by now.",
      name: "The Wise Man's Fear"
    },
    {
      word: "Only a fool worries over what he can’t control.",
      name: "The Wise Man's Fear"
    },
    {
      word: "Death was like an unpleasant neighbor. You didn’t talk about him for fear he might hear you and decide to pay a visit.",
      name: "The Wise Man's Fear"
    },
    {
      word: "That is how heavy a secret can become. It can make blood flow easier than ink.",
      name: "The Wise Man's Fear"
    },
    {
      word: "Why would I want to win anything other than a beautiful game?",
      name: "The Wise Man's Fear"
    },
    {
      word: "I won the only duel I ever lost.",
      name: "The Wise Man's Fear"
    },
    {
      word: "But sometimes the best help a person can find is helping someone else.",
      name: "The Wise Man's Fear"
    },
    {
      word: "The desire for knowledge shapes a man.",
      name: "The Wise Man's Fear"
    },
    {
      word: "When someone tells you a piece of their life, they’re giving you a gift, not granting you your due.",
      name: "The Wise Man's Fear"
    }

  ];
  
  $("#new-quote").click(function(){
    var random = Math.floor((Math.random() * quotes.length) + 1); 
    $("#text").html("\""+quotes[random].word+"\"");
    $("#author").html("- "+quotes[random].name);
    event.preventDefault();
  });

  var random = Math.floor((Math.random() * quotes.length) + 1);
  $("#text").html("\""+quotes[random].word+"\"");
  $("#author").html("- "+quotes[random].name);
});
