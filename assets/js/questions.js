// Free thinking-skills check: question bank by age band.
// Each question: { s: skill, q: question, v: optional visual line, o: options, a: index of the right option }
// Skills: patterns, numbers, logic, words, shapes
window.IQQA_SKILLS = {
  patterns: { name: "Patterns", strong: "spots what comes next in a sequence and sees the rule behind it.", build: "noticing the rule in a sequence before guessing.", home: "Make bead, sticker or number patterns together and ask, \"What comes next, and why?\"" },
  numbers: { name: "Numbers", strong: "works comfortably with numbers and everyday maths.", build: "solving number questions in clear, small steps.", home: "Let your child work out bills, change and cooking quantities when you shop or cook." },
  logic: { name: "Logic", strong: "reasons step by step and keeps track of clues.", build: "lining up clues one at a time before answering.", home: "Play \"Who am I?\" riddles and simple ordering puzzles (who is taller, who came first)." },
  words: { name: "Words", strong: "sees links between words and their meanings.", build: "spotting how two words are related.", home: "Play word-link games at dinner: \"Cow is to calf as hen is to...?\"" },
  shapes: { name: "Shapes and space", strong: "pictures shapes, directions and objects clearly in the mind.", build: "imagining shapes and directions in the mind.", home: "Build with blocks, fold paper and give each other simple map directions." }
};

window.IQQA_BANDS = [
  {
    id: "5-6", min: 5, max: 6, label: "Age 5 to 6",
    questions: [
      { s: "patterns", q: "What comes next?", v: "🔴 🔵 🔴 🔵 🔴 ❓", o: ["🔴", "🔵", "🟢", "🟡"], a: 1 },
      { s: "numbers", q: "What number comes next?", v: "2, 4, 6, ❓", o: ["7", "8", "9", "10"], a: 1 },
      { s: "numbers", q: "Riya has 3 apples. Her mother gives her 2 more. How many apples does Riya have now?", o: ["4", "5", "6", "1"], a: 1 },
      { s: "words", q: "Which one is NOT a fruit?", o: ["Apple", "Banana", "Carrot", "Mango"], a: 2 },
      { s: "patterns", q: "What comes next?", v: "⭐ ⭐ 🌙 ⭐ ⭐ 🌙 ⭐ ⭐ ❓", o: ["⭐", "🌙", "☀️", "☁️"], a: 1 },
      { s: "shapes", q: "How many sides does a triangle have?", o: ["2", "3", "4", "5"], a: 1 },
      { s: "logic", q: "Ravi is taller than Sam. Sam is taller than Tia. Who is the shortest?", o: ["Ravi", "Sam", "Tia", "All the same"], a: 2 },
      { s: "numbers", q: "Which number is the biggest?", o: ["19", "91", "9", "59"], a: 1 },
      { s: "words", q: "A cat has a kitten. A dog has a...?", o: ["Calf", "Cub", "Puppy", "Chick"], a: 2 },
      { s: "shapes", q: "Which shape is round, like a coin?", o: ["Square", "Circle", "Triangle", "Rectangle"], a: 1 }
    ]
  },
  {
    id: "7-8", min: 7, max: 8, label: "Age 7 to 8",
    questions: [
      { s: "patterns", q: "What number comes next?", v: "3, 6, 9, 12, ❓", o: ["13", "14", "15", "18"], a: 2 },
      { s: "numbers", q: "One pencil costs ₹4. How much do 6 pencils cost?", o: ["₹10", "₹20", "₹24", "₹28"], a: 2 },
      { s: "logic", q: "All bloops are razzies. All razzies are lazzies. So, are all bloops lazzies?", o: ["Yes", "No", "Only some", "We can't tell"], a: 0 },
      { s: "patterns", q: "What number comes next?", v: "2, 4, 8, 16, ❓", o: ["18", "24", "30", "32"], a: 3 },
      { s: "shapes", q: "How many flat faces does a cube (like a dice) have?", o: ["4", "6", "8", "12"], a: 1 },
      { s: "numbers", q: "Which number is the odd one out?", v: "12, 18, 24, 25", o: ["12", "18", "24", "25"], a: 3 },
      { s: "numbers", q: "It is 3:00 now. What time will it be after two and a half hours?", o: ["5:00", "5:30", "6:30", "4:30"], a: 1 },
      { s: "words", q: "Which word can go in front of all three: ball, print, step?", o: ["Hand", "Foot", "Base", "Finger"], a: 1 },
      { s: "logic", q: "Meena is 3rd from the front and 3rd from the back of a line. How many children are in the line?", o: ["5", "6", "7", "4"], a: 0 },
      { s: "patterns", q: "What letter comes next?", v: "A, C, E, G, ❓", o: ["H", "I", "J", "K"], a: 1 }
    ]
  },
  {
    id: "9-10", min: 9, max: 10, label: "Age 9 to 10",
    questions: [
      { s: "patterns", q: "What number comes next?", v: "1, 4, 9, 16, 25, ❓", o: ["30", "34", "36", "49"], a: 2 },
      { s: "numbers", q: "A train leaves at 9:45 and the journey takes 1 hour 35 minutes. When does it arrive?", o: ["11:10", "11:20", "11:30", "10:80"], a: 1 },
      { s: "numbers", q: "5 pens cost ₹60. How much do 8 pens cost?", o: ["₹80", "₹90", "₹96", "₹100"], a: 2 },
      { s: "numbers", q: "Which number is the odd one out?", v: "121, 144, 169, 180", o: ["121", "144", "169", "180"], a: 3 },
      { s: "logic", q: "In a code, A = 1, B = 2, C = 3 and so on. CAT is written 3-1-20. How is DOG written?", o: ["4-15-7", "4-14-7", "5-15-7", "4-15-8"], a: 0 },
      { s: "shapes", q: "A square is cut into 4 equal small squares (2 rows of 2). How many squares can you count in total, of any size?", o: ["4", "5", "6", "8"], a: 1 },
      { s: "logic", q: "Chitra is older than Arjun. Arjun is older than Bela. Dev is younger than Bela. Who is the oldest?", o: ["Arjun", "Bela", "Chitra", "Dev"], a: 2 },
      { s: "patterns", q: "What number comes next?", v: "2, 3, 5, 8, 12, ❓", o: ["15", "16", "17", "18"], a: 2 },
      { s: "words", q: "Book is to library as painting is to...?", o: ["Brush", "Gallery", "Artist", "Colour"], a: 1 },
      { s: "logic", q: "I am a two-digit number between 50 and 70. My digits add up to 11, and my tens digit is one more than my ones digit. What am I?", o: ["56", "65", "47", "74"], a: 1 }
    ]
  },
  {
    id: "11-13", min: 11, max: 13, label: "Age 11 to 13",
    questions: [
      { s: "patterns", q: "What number comes next?", v: "3, 7, 15, 31, ❓", o: ["47", "55", "62", "63"], a: 3 },
      { s: "numbers", q: "A shirt costs ₹800 and has 25% off. What is the sale price?", o: ["₹575", "₹600", "₹625", "₹775"], a: 1 },
      { s: "numbers", q: "A class of 35 has boys and girls in the ratio 3 : 4. How many girls are there?", o: ["15", "18", "20", "21"], a: 2 },
      { s: "logic", q: "In a code, PENCIL is written as QFODJM. How is ERASER written?", o: ["FSBTFS", "FSBSFS", "DQZRDQ", "FRBTFS"], a: 0 },
      { s: "shapes", q: "What is the angle between the hour and minute hands at 3:00?", o: ["45°", "60°", "90°", "180°"], a: 2 },
      { s: "numbers", q: "What is the average of 12, 15, 18, 21 and 24?", o: ["16", "18", "19", "20"], a: 1 },
      { s: "numbers", q: "Which number is the odd one out?", v: "2, 3, 5, 9, 11", o: ["2", "3", "9", "11"], a: 2 },
      { s: "shapes", q: "You walk 5 m north, turn right and walk 3 m, then turn right again and walk 5 m. How far are you from where you started?", o: ["3 m", "5 m", "8 m", "13 m"], a: 0 },
      { s: "words", q: "Which word is closest in meaning to \"rapid\"?", o: ["Quiet", "Quick", "Heavy", "Rare"], a: 1 },
      { s: "shapes", q: "How many edges does a cube have?", o: ["6", "8", "10", "12"], a: 3 }
    ]
  },
  {
    id: "14-17", min: 14, max: 17, label: "Age 14 and up",
    questions: [
      { s: "patterns", q: "What number comes next?", v: "2, 6, 12, 20, 30, ❓", o: ["38", "40", "42", "44"], a: 2 },
      { s: "numbers", q: "6 workers build a wall in 10 days. Working at the same rate, how many days would 15 workers take?", o: ["3", "4", "5", "25"], a: 1 },
      { s: "numbers", q: "A fair die is rolled once. What is the chance of getting a number greater than 4?", o: ["1/6", "1/3", "1/2", "2/3"], a: 1 },
      { s: "logic", q: "All doctors are graduates. Some graduates are singers. Which statement MUST be true?", o: ["All doctors are singers", "Some doctors are singers", "No doctor is a singer", "None of these must be true"], a: 3 },
      { s: "numbers", q: "A price goes up by 20% and then comes down by 20%. What is the overall change?", o: ["No change", "4% lower", "4% higher", "2% lower"], a: 1 },
      { s: "numbers", q: "What is the smallest number that divides exactly by 4, 6 and 10?", o: ["30", "40", "60", "120"], a: 2 },
      { s: "patterns", q: "If 2 → 8, 3 → 27 and 4 → 64, then 5 → ?", o: ["100", "120", "125", "625"], a: 2 },
      { s: "logic", q: "A is B's sister. C is B's mother. D is C's father. How is D related to A?", o: ["Father", "Uncle", "Grandfather", "Brother"], a: 2 },
      { s: "shapes", q: "How many times do the hour and minute hands of a clock overlap in 12 hours?", o: ["10", "11", "12", "24"], a: 1 },
      { s: "numbers", q: "A car covers 180 km in 2 hours 30 minutes. What is its average speed?", o: ["60 km/h", "72 km/h", "75 km/h", "90 km/h"], a: 1 }
    ]
  }
];
