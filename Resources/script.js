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
      name: " Mistborn: The Final Empire"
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
      name: "Mistborn: The Final Empire"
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
