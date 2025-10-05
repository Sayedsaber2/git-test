var quoteObj = [
  {
    qoute:
      "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    auther: "― Albert Einstein",
  },
  {
    qoute:
      "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
    auther: "― Bernard M. Baruch",
  },
  {
    qoute:
      "  “You've gotta dance like there's nobody watching, Love like you'll never be hurt, Sing like there's nobody listening, And live like it's heaven on earth.”",
    auther: "― William W. Purkey",
  },
  {
    qoute: "“You only live once, but if you do it right, once is enough.”",
    auther: "― Mae West",
  },
  {
    qoute: "  “Be the change that you wish to see in the world.”",
    auther: "― Mahatma Gandhi",
  },
];
var last = -1;
function addQuote() {
  do {
    var random = Math.floor(Math.random() * quoteObj.length);
  } while (random === last);
  last = random;
  document.getElementById("Quote").innerHTML = quoteObj[random].qoute;
  document.getElementById("author").innerHTML = quoteObj[random].auther;
}
