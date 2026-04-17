const Concept = require("../models/Concept");
const User = require("../models/User");
const Attempt = require("../models/Attempt");
const TeacherSignupCode = require("../models/TeacherSignupCode");

const DEFAULT_TEACHER_SIGNUP_CODE = "TEACHER2026";

const ensureTeacherSignupCode = async () => {
  const existingCode = await TeacherSignupCode.findOne({
    code: DEFAULT_TEACHER_SIGNUP_CODE,
  });

  if (!existingCode) {
    await TeacherSignupCode.create({
      code: DEFAULT_TEACHER_SIGNUP_CODE,
      label: "Default teacher signup code",
    });
    console.log("Teacher Sign-Up Code Seeded");
  }
};

const conceptsData = [
  // -------------------------------------------- TIER 1 ---------------------------------------------
  {
    id: "foundation_signs",
    title: "Foundation: Choosing Operations",
    description: "Identify whether to Add, Subtract, Multiply, or Divide.",
    prerequisites: [],
    questions: [
      {
        text: "A box has 7 items. You add 5 more.",
        correctAnswer: "+",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [7, 5],
      },
      {
        text: "A box has 12 items. You add 4 more.",
        correctAnswer: "+",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [12, 4],
      },
      {
        text: "A box has 10 items. You remove 2.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [10, 2],
      },
      {
        text: "A box has 5 items. You remove 3.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [5, 3],
      },
      {
        text: "A box has 5 items. You remove 4.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [5, 4],
      },
      {
        text: "There are 4 boxes with 11 items in each.",
        correctAnswer: "×",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [4, 11],
      },
      {
        text: "44 items are shared into 4 piles.",
        correctAnswer: "÷",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [44, 4],
      },
      {
        text: "22 items are shared into 2 piles.",
        correctAnswer: "÷",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [22, 2],
      },
      {
        text: "A gardener plants 6 rows of 5 flowers.",
        correctAnswer: "×",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [6, 5],
      },
      {
        text: "You have 15 candies and give 5 away.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [15, 5],
      },
      {
        text: "A shelf has 9 books. You put 9 more.",
        correctAnswer: "+",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [9, 9],
      },
      {
        text: "30 students are split into 6 groups.",
        correctAnswer: "÷",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [30, 6],
      },
      {
        text: "A pack has 8 stickers. You buy 4 packs.",
        correctAnswer: "×",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [8, 4],
      },
      {
        text: "You had 20 pencils but lost 7.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [20, 7],
      },
      {
        text: "A team scored 10 points then 5 more.",
        correctAnswer: "+",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [10, 5],
      },
      {
        text: "18 apples are put into 3 baskets equally.",
        correctAnswer: "÷",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [18, 3],
      },
      {
        text: "Each cat eats 2 treats. There are 7 cats.",
        correctAnswer: "×",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [7, 2],
      },
      {
        text: "A bus had 25 people. 5 people got off.",
        correctAnswer: "-",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [25, 5],
      },
      {
        text: "You found 6 shells and then 6 more.",
        correctAnswer: "+",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 1,
        options: ["+", "-", "×", "÷"],
        operands: [6, 6],
      },
      {
        text: "40 cookies are shared among 8 friends.",
        correctAnswer: "÷",
        concept: "foundation_signs",
        type: "conceptual",
        difficulty: 2,
        options: ["+", "-", "×", "÷"],
        operands: [40, 8],
      },
    ],
  },
  // -------------------------------------------- TIER 2 ---------------------------------------------
  {
    id: "visual_addition",
    title: "Visual Addition",
    description: "Using bar models to visualize addition.",
    prerequisites: ["foundation_signs"],
    questions: [
      {
        text: "Ella has 17 red marbles and 6 blue marbles. How many in total?",
        correctAnswer: "23",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [17, 6],
        visualData: {
          showTotal: true,
          parts: [
            { value: 17, label: "17", color: "#fca5a5" },
            { value: 6, label: "6", color: "#93c5fd" },
          ],
        },
      },
      {
        text: "Liam has 10 stickers. He buys 5 more. How many does he have now?",
        correctAnswer: "15",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [10, 5],
        visualData: {
          showTotal: true,
          parts: [
            { value: 10, label: "10", color: "#fcd34d" },
            { value: 5, label: "5", color: "#86efac" },
          ],
        },
      },
      {
        text: "Sam has 18 cards. Someone gives them 6 more. How many trading cards does Sam have in total now?",
        correctAnswer: "24",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [18, 6],
        visualData: {
          showTotal: true,
          parts: [
            { value: 18, label: "18", color: "#fc4d4d" },
            { value: 6, label: "6", color: "#efdc86" },
          ],
        },
      },
      {
        text: "On the bright yellow school bus, there are 9 boys sitting in the front seats and 13 girls sitting in the back seats. How many students are on the bus in total?",
        correctAnswer: "22",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [9, 13],
        visualData: {
          showTotal: true,
          parts: [
            { value: 9, label: "9", color: "#fd93d4" },
            { value: 13, label: "13", color: "#a5fce6" },
          ],
        },
      },
      {
        text: "A shop has 18 adventure books. They get a shipment of 3 more. How many books are there now?",
        correctAnswer: "21",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [18, 3],
        visualData: {
          showTotal: true,
          parts: [
            { value: 18, label: "18", color: "#E07A5F" },
            { value: 3, label: "3", color: "#F2CC8F" },
          ],
        },
      },
      {
        text: "A baker made 20 cupcakes and then 15 more. The total number of cupcakes with him is?",
        correctAnswer: "35",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [20, 15],
        visualData: {
          showTotal: true,
          parts: [
            { value: 20, label: "20", color: "#fca5a5" },
            { value: 15, label: "15", color: "#93c5fd" },
          ],
        },
      },
      {
        text: "Tom has 12 toy cars. His friend gives him 8. How many cars does Tom have now?",
        correctAnswer: "20",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [12, 8],
        visualData: {
          showTotal: true,
          parts: [
            { value: 12, label: "12", color: "#fcd34d" },
            { value: 8, label: "8", color: "#86efac" },
          ],
        },
      },
      {
        text: "A big apple tree has 25 juicy red apples and 10 crunchy green apples. How many apples are growing on the tree in total?",
        correctAnswer: "35",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [25, 10],
        visualData: {
          showTotal: true,
          parts: [
            { value: 25, label: "25", color: "#fc4d4d" },
            { value: 10, label: "10", color: "#efdc86" },
          ],
        },
      },
      {
        text: "Anna saved $30 and her brother saved $20. So there total saving amount is?",
        correctAnswer: "50",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [30, 20],
        visualData: {
          showTotal: true,
          parts: [
            { value: 30, label: "30", color: "#fd93d4" },
            { value: 20, label: "20", color: "#a5fce6" },
          ],
        },
      },
      {
        text: "A fisherman caught 14 fish in the morning. Later that day, he caught 7 more. How many fish did he catch in total?",
        correctAnswer: "21",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [14, 7],
        visualData: {
          showTotal: true,
          parts: [
            { value: 14, label: "14", color: "#E07A5F" },
            { value: 7, label: "7", color: "#F2CC8F" },
          ],
        },
      },
      {
        text: "There are 11 dogs and 9 cats at the shelter. How many pets are there in the shelter",
        correctAnswer: "20",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [11, 9],
        visualData: {
          showTotal: true,
          parts: [
            { value: 11, label: "11", color: "#fca5a5" },
            { value: 9, label: "9", color: "#93c5fd" },
          ],
        },
      },
      {
        text: "A box contains 16 pencils and 4 pens. The total number of pen in the box is?",
        correctAnswer: "20",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [16, 4],
        visualData: {
          showTotal: true,
          parts: [
            { value: 16, label: "16", color: "#fcd34d" },
            { value: 4, label: "4", color: "#86efac" },
          ],
        },
      },
      {
        text: "A beautiful garden has 12 red roses and 18 yellow tulips blooming in the sun. How many flowers are in the garden in total?",
        correctAnswer: "30",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [12, 18],
        visualData: {
          showTotal: true,
          parts: [
            { value: 12, label: "12", color: "#fc4d4d" },
            { value: 18, label: "18", color: "#efdc86" },
          ],
        },
      },
      {
        text: "You read 22 pages of your book in the morning. Before bed, you read 8 more pages.How many pages did you read in total?",
        correctAnswer: "30",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [22, 8],
        visualData: {
          showTotal: true,
          parts: [
            { value: 22, label: "22", color: "#E07A5F" },
            { value: 8, label: "8", color: "#F2CC8F" },
          ],
        },
      },
      {
        text: "A clothing store has 40 blue shirts and 10 red shirts hanging on a rack. How many shirts are on the rack in total?",
        correctAnswer: "50",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [40, 10],
        visualData: {
          showTotal: true,
          parts: [
            { value: 40, label: "40", color: "#fca5a5" },
            { value: 10, label: "10", color: "#93c5fd" },
          ],
        },
      },
      {
        text: "A farmer has 13 spotted cows grazing in a field. In the field next door, there are 12 fluffy white sheep. How many animals are on the farm in total?",
        correctAnswer: "25",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [13, 12],
        visualData: {
          showTotal: true,
          parts: [
            { value: 13, label: "13", color: "#fcd34d" },
            { value: 12, label: "12", color: "#86efac" },
          ],
        },
      },
      {
        text: "You have 19 blue marbles in a jar. While playing outside, you find 11 more marbles hidden in the grass and add them to your jar. How many marbles do you have in total?",
        correctAnswer: "30",
        concept: "visual_addition",
        type: "visual",
        difficulty: 2,
        operands: [19, 11],
        visualData: {
          showTotal: true,
          parts: [
            { value: 19, label: "19", color: "#fc4d4d" },
            { value: 11, label: "11", color: "#efdc86" },
          ],
        },
      },
      {
        text: "In a quiet pond, 7 big frogs are sitting on lily pads. Suddenly, 8 small frogs jump in to swim with them. How many frogs are in the pond altogether?",
        correctAnswer: "15",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [7, 8],
        visualData: {
          showTotal: true,
          parts: [
            { value: 7, label: "7", color: "#fd93d4" },
            { value: 8, label: "8", color: "#a5fce6" },
          ],
        },
      },
      {
        text: "A boy has 14 shiny stickers. He goes to the store and buys 6 more to add to his collection. How many stickers does he have now?",
        correctAnswer: "20",
        concept: "visual_addition",
        type: "visual",
        difficulty: 1,
        operands: [14, 6],
        visualData: {
          showTotal: true,
          parts: [
            { value: 14, label: "14", color: "#E07A5F" },
            { value: 6, label: "6", color: "#F2CC8F" },
          ],
        },
      },
    ],
  },
  {
    id: "visual_subtraction",
    title: "Visual Subtraction",
    description: "Using bar models to visualize taking away.",
    prerequisites: ["foundation_signs"],
    questions: [
      {
        text: "You have 10 apples. You eat 3. How many are left?",
        correctAnswer: "7",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [10, 3],
        visualData: {
          showTotal: true,
          parts: [
            { value: 3, label: "3", color: "#fca5a5" }, // The part taken away
            { value: 7, label: "?", color: "#cbd5e1" }, // The unknown remainder
          ],
        },
      },
      {
        text: "There are 15 birds on a fence. 5 fly away. How many stay?",
        correctAnswer: "10",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [15, 5],
        visualData: {
          showTotal: true,
          parts: [
            { value: 5, label: "5", color: "#93c5fd" },
            { value: 10, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "A box holds 12 crayons. You take out 4. How many are left inside?",
        correctAnswer: "8",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [12, 4],
        visualData: {
          showTotal: true,
          parts: [
            { value: 4, label: "4", color: "#fcd34d" },
            { value: 8, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "You have 18 stickers. You give 9 to a friend. How many do you keep?",
        correctAnswer: "9",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [18, 9],
        visualData: {
          showTotal: true,
          parts: [
            { value: 9, label: "9", color: "#E07A5F" },
            { value: 9, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "A baker makes 20 cookies. 8 of them are sold. How many are left?",
        correctAnswer: "12",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 2,
        operands: [20, 8],
        visualData: {
          showTotal: true,
          parts: [
            { value: 8, label: "8", color: "#F2CC8F" },
            { value: 12, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "There are 25 balloons. 10 of them pop. How many balloons are left?",
        correctAnswer: "15",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 2,
        operands: [25, 10],
        visualData: {
          showTotal: true,
          parts: [
            { value: 10, label: "10", color: "#fd93d4" },
            { value: 15, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "A pond has 14 fish. 6 swim away. How many fish are still there?",
        correctAnswer: "8",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [14, 6],
        visualData: {
          showTotal: true,
          parts: [
            { value: 6, label: "6", color: "#86efac" },
            { value: 8, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "A book has 30 pages. You read 12 pages. How many are left to read?",
        correctAnswer: "18",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 2,
        operands: [30, 12],
        visualData: {
          showTotal: true,
          parts: [
            { value: 12, label: "12", color: "#a5fce6" },
            { value: 18, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "You collect 22 shells. You drop 11 on the way home. How many did you bring back?",
        correctAnswer: "11",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 2,
        operands: [22, 11],
        visualData: {
          showTotal: true,
          parts: [
            { value: 11, label: "11", color: "#fc4d4d" },
            { value: 11, label: "?", color: "#cbd5e1" },
          ],
        },
      },
      {
        text: "A toy store has 16 teddy bears. They sell 7. How many teddy bears remain?",
        correctAnswer: "9",
        concept: "visual_subtraction",
        type: "visual",
        difficulty: 1,
        operands: [16, 7],
        visualData: {
          showTotal: true,
          parts: [
            { value: 7, label: "7", color: "#818cf8" },
            { value: 9, label: "?", color: "#cbd5e1" },
          ],
        },
      },
    ],
  },
  // -------------------------------------------- TIER 3 ---------------------------------------------
  //  A, : Icon items
  {
    id: "visual_icons",
    title: "Match the Operations",
    description: "Match The Following",
    prerequisites: ["visual_addition", "visual_subtraction"],
    questions: [
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 2,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 4, icon: "cat" },
                { count: 2, icon: "cat" },
              ],
              operator: "+",
              matchId: "R1",
            },
            { id: "L2", type: "text", content: "15 - 8", matchId: "R2" }, // Equals 7
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "banana" },
                { count: 3, icon: "banana" },
              ],
              operator: "×",
              matchId: "R3", // Equals 9
            },
            { id: "L4", type: "text", content: "12 ÷ 3", matchId: "R4" }, // Equals 4
          ],
          rightItems: [
            { id: "R3", type: "text", content: "9" },
            { id: "R4", type: "text", content: "4" },
            { id: "R1", type: "text", content: "6" },
            { id: "R5", type: "text", content: "8" }, // Distractor
            { id: "R2", type: "text", content: "7" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 3,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 5, icon: "orange" },
                { count: 3, icon: "orange" },
              ],
              operator: "+",
              matchId: "R1", // Equals 8
            },
            { id: "L2", type: "text", content: "14 - 5", matchId: "R2" }, // Equals 9
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "pencil" },
                { count: 2, icon: "pencil" },
              ],
              operator: "×",
              matchId: "R3", // Equals 6
            },
            { id: "L4", type: "text", content: "16 ÷ 4", matchId: "R4" }, // Equals 4
          ],
          rightItems: [
            { id: "R4", type: "text", content: "4" },
            { id: "R2", type: "text", content: "9" },
            { id: "R5", type: "text", content: "10" }, // Distractor
            { id: "R3", type: "text", content: "6" },
            { id: "R1", type: "text", content: "8" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 3,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "dog" },
                { count: 4, icon: "dog" },
              ],
              operator: "+",
              matchId: "R1", // Equals 7
            },
            { id: "L2", type: "text", content: "20 - 8", matchId: "R2" }, // Equals 12
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 5, icon: "apple" },
                { count: 2, icon: "apple" },
              ],
              operator: "×",
              matchId: "R3", // Equals 10
            },
            { id: "L4", type: "text", content: "15 ÷ 3", matchId: "R4" }, // Equals 5
          ],
          rightItems: [
            { id: "R1", type: "text", content: "7" },
            { id: "R5", type: "text", content: "15" }, // Distractor
            { id: "R3", type: "text", content: "10" },
            { id: "R2", type: "text", content: "12" },
            { id: "R4", type: "text", content: "5" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 4,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 6, icon: "star" },
                { count: 3, icon: "star" },
              ],
              operator: "+",
              matchId: "R1", // Equals 9
            },
            { id: "L2", type: "text", content: "18 - 7", matchId: "R2" }, // Equals 11
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 4, icon: "car" },
                { count: 3, icon: "car" },
              ],
              operator: "×",
              matchId: "R3", // Equals 12
            },
            { id: "L4", type: "text", content: "20 ÷ 5", matchId: "R4" }, // Equals 4
          ],
          rightItems: [
            { id: "R2", type: "text", content: "11" },
            { id: "R1", type: "text", content: "9" },
            { id: "R4", type: "text", content: "4" },
            { id: "R3", type: "text", content: "12" },
            { id: "R5", type: "text", content: "10" }, // Distractor
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 4,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 2, icon: "banana" },
                { count: 6, icon: "banana" },
              ],
              operator: "+",
              matchId: "R1", // Equals 8
            },
            { id: "L2", type: "text", content: "11 - 4", matchId: "R2" }, // Equals 7
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 5, icon: "pencil" },
                { count: 3, icon: "pencil" },
              ],
              operator: "×",
              matchId: "R3", // Equals 15
            },
            { id: "L4", type: "text", content: "18 ÷ 3", matchId: "R4" }, // Equals 6
          ],
          rightItems: [
            { id: "R3", type: "text", content: "15" },
            { id: "R4", type: "text", content: "6" },
            { id: "R5", type: "text", content: "9" }, // Distractor
            { id: "R1", type: "text", content: "8" },
            { id: "R2", type: "text", content: "7" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 2,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "apple" },
                { count: 2, icon: "apple" },
              ],
              operator: "+",
              matchId: "R1", // Equals 5
            },
            { id: "L2", type: "text", content: "10 - 4", matchId: "R2" }, // Equals 6
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 2, icon: "car" },
                { count: 4, icon: "car" },
              ],
              operator: "×",
              matchId: "R3", // Equals 8
            },
            { id: "L4", type: "text", content: "14 ÷ 2", matchId: "R4" }, // Equals 7
          ],
          rightItems: [
            { id: "R4", type: "text", content: "7" },
            { id: "R2", type: "text", content: "6" },
            { id: "R1", type: "text", content: "5" },
            { id: "R5", type: "text", content: "9" }, // Distractor
            { id: "R3", type: "text", content: "8" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 3,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 4, icon: "dog" },
                { count: 5, icon: "dog" },
              ],
              operator: "+",
              matchId: "R1", // Equals 9
            },
            { id: "L2", type: "text", content: "15 - 3", matchId: "R2" }, // Equals 12
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "star" },
                { count: 5, icon: "star" },
              ],
              operator: "×",
              matchId: "R3", // Equals 15
            },
            { id: "L4", type: "text", content: "20 ÷ 4", matchId: "R4" }, // Equals 5
          ],
          rightItems: [
            { id: "R3", type: "text", content: "15" },
            { id: "R1", type: "text", content: "9" },
            { id: "R5", type: "text", content: "10" }, // Distractor
            { id: "R4", type: "text", content: "5" },
            { id: "R2", type: "text", content: "12" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 4,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 5, icon: "cat" },
                { count: 5, icon: "cat" },
              ],
              operator: "+",
              matchId: "R1", // Equals 13
            },
            { id: "L2", type: "text", content: "22 - 8", matchId: "R2" }, // Equals 14
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 4, icon: "orange" },
                { count: 4, icon: "orange" },
              ],
              operator: "×",
              matchId: "R3", // Equals 16
            },
            { id: "L4", type: "text", content: "24 ÷ 3", matchId: "R4" }, // Equals 8
          ],
          rightItems: [
            { id: "R2", type: "text", content: "14" },
            { id: "R4", type: "text", content: "8" },
            { id: "R1", type: "text", content: "10" },
            { id: "R3", type: "text", content: "16" },
            { id: "R5", type: "text", content: "12" }, // Distractor
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 2,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 5, icon: "banana" },
                { count: 5, icon: "banana" },
              ],
              operator: "+",
              matchId: "R1", // Equals 10
            },
            { id: "L2", type: "text", content: "12 - 9", matchId: "R2" }, // Equals 3
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 2, icon: "pencil" },
                { count: 2, icon: "pencil" },
              ],
              operator: "×",
              matchId: "R3", // Equals 12
            },
            { id: "L4", type: "text", content: "16 ÷ 2", matchId: "R4" }, // Equals 8
          ],
          rightItems: [
            { id: "R5", type: "text", content: "6" }, // Distractor
            { id: "R1", type: "text", content: "10" },
            { id: "R3", type: "text", content: "4" },
            { id: "R2", type: "text", content: "3" },
            { id: "R4", type: "text", content: "8" },
          ],
        },
      },
      {
        text: "Connect the problem on the left to its correct answer on the right",
        correctAnswer: "matched",
        type: "icons_items",
        difficulty: 3,
        visualData: {
          leftItems: [
            {
              id: "L1",
              type: "iconEquation",
              groups: [
                { count: 4, icon: "bird" },
                { count: 3, icon: "bird" },
              ],
              operator: "+",
              matchId: "R1", // Equals 11
            },
            { id: "L2", type: "text", content: "17 - 8", matchId: "R2" }, // Equals 9
            {
              id: "L3",
              type: "iconEquation",
              groups: [
                { count: 3, icon: "box" },
                { count: 6, icon: "box" },
              ],
              operator: "×",
              matchId: "R3", // Equals 18
            },
            { id: "L4", type: "text", content: "21 ÷ 7", matchId: "R4" }, // Equals 3
          ],
          rightItems: [
            { id: "R1", type: "text", content: "11" },
            { id: "R4", type: "text", content: "3" },
            { id: "R5", type: "text", content: "14" }, // Distractor
            { id: "R2", type: "text", content: "9" },
            { id: "R3", type: "text", content: "7" },
          ],
        },
      },
    ],
  },
  //  ------------------------------------------------------B, : Single Addition ---------------------------------------------
  {
    id: "add_single",
    title: "Single Digit Addition",
    description: "Adding numbers from 0 to 9.",
    prerequisites: ["visual_addition"],
    questions: [
      {
        text: "Deepak went to an apple orchard and picked 4 big apples from a low branch. He then reached up high and picked 2 more. What is the current count of Deepak’s apples?",
        correctAnswer: "6",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [4, 2],
      },
      {
        text: "Raju started the day with 9 sharp pencils. Geeta found 3 more pencils on her desk and decided to give them to Raju. How many pencils does Raju have in total?",
        correctAnswer: "12",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [9, 3],
      },
      {
        text: "Seetha earned 3 stickers on Monday for cleaning her room. On Tuesday, she earned 5 more stickers for helping in the garden. How many stickers has Seetha earned altogether?",
        correctAnswer: "8",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [3, 5],
      },
      {
        text: "Ravi has 6 bouncy balls in his toy box. His friend comes over to play and gives him 4 more balls as a gift. How many balls does Ravi have in total now?",
        correctAnswer: "10",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [6, 4],
      },
      {
        text: "Anu bought 8 cookies at the school bake sale. On her way home, her friend gives her 1 more cookie that they didn't sell. How many cookies does Anu have in her bag?",
        correctAnswer: "9",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [8, 1],
      },
      {
        text: "here are 5 little blue birds sitting quietly on a branch of a big oak tree. Suddenly, 2 more birds fly in to join their friends. How many birds are sitting on the branch now?",
        correctAnswer: "7",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [5, 2],
      },
      {
        text: "It is Sam’s birthday and he already has 9 marbles. His friend gives him a small box, but when Sam opens it, the box is empty! He got 0 more marbles. How many marbles does Sam have in total?",
        correctAnswer: "9",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [9, 0],
      },
      {
        text: "Tom has 3 cool toy cars in his collection. For his birthday, his aunt gives him 3 more toy cars. How many toys does Tom have now?",
        correctAnswer: "6",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [3, 3],
      },
      {
        text: "Karan found 7 pencils at the back of his desk. While cleaning the classroom, he found 2 more pencils on the floor and picked them up. How many pencils does Karan have now?",
        correctAnswer: "9",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [7, 2],
      },
      {
        text: "A flower shop has 4 roses left in a jar. A delivery truck arrives and brings 5 fresh lilies to put in the same jar. What is the total number of flowers in the jar now?",
        correctAnswer: "9",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [4, 5],
      },
      {
        text: "In the kitchen, 2 hungry cats are waiting for their breakfast. Suddenly, 1 more cat runs into the room because it hears the food bowl clinking. How many cats are in the kitchen now?",
        correctAnswer: "3",
        concept: "add_single",
        type: "direct",
        difficulty: 1,
        operands: [2, 1],
      },
    ],
  },
  //  ------------------------------------------------------C, : Single Subtraction ---------------------------------------------

  {
    id: "sub_single",
    title: "Single Digit Subtraction",
    description: "Subtracting numbers from 0 to 9.",
    prerequisites: ["visual_subtraction"],
    questions: [
      {
        text: "Riya has 5 candies. She eats 5 candies. How many candies are left?",
        correctAnswer: "0",
        concept: "sub_single",
        type: "direct",
        difficulty: 2,
        operands: [5, 5],
      },
      {
        text: "Aarav has 7 stickers. He gives away 4. How many stickers are left?",
        correctAnswer: "3",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [7, 4],
      },
      {
        text: "There are 9 balls. 5 are taken out. How many balls are left?",
        correctAnswer: "4",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [9, 5],
      },
      {
        text: "Mia has 10 cookies. She eats 7. How many cookies are left?",
        correctAnswer: "3",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [10, 7],
      },
      {
        text: "There are 8 birds. 3 flew away. How many birds are left?",
        correctAnswer: "5",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [8, 3],
      },
      {
        text: "Maya started a game with 6 marbles. She played a round with her best friend and lost 3 of them. How many marbles does Maya have now?",
        correctAnswer: "3",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [6, 3],
      },
      {
        text: "Emma has 3 colorful toy cars. She wants to be kind, so she gives 1 car to her friend, Tom. How many toy cars does Emma have left?",
        correctAnswer: "2",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [3, 1],
      },
      {
        text: "Ben brought 7 bright yellow pencils to art class. While he was drawing a big sun, 2 of his pencils rolled off the table and disappeared. How many pencils does Ben have left to finish his drawing?",
        correctAnswer: "5",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [7, 2],
      },
      {
        text: "For your birthday party, you have 10 bright red balloons. Suddenly, a gust of wind blows and 5 of the balloons fly away into the sky.How many balloons do you have left to hold?",
        correctAnswer: "5",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [10, 5],
      },
      {
        text: "Aria found 9 purple flowers in the grass. She picked 6 of them to weave into a pretty flower crown for her hair. How many flowers are left on the ground?",
        correctAnswer: "3",
        concept: "sub_single",
        type: "direct",
        difficulty: 1,
        operands: [9, 6],
      },
    ],
  },
  // -------------------------------------------- TIER 4 ---------------------------------------------

  {
    id: "mixed_ops_basic",
    title: "Basic Mixed Operations",
    description: "Simple addition and subtraction mixed.",
    prerequisites: ["sub_single", "add_single"],
    questions: [
      {
        text: "Leo has 5 marbles. He gets 2 more from a friend, but then he loses 1. How many marbles does he have now?",
        correctAnswer: "6",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [5, 2, 1],
      },
      {
        text: "There are 10 cookies in a jar. You eat 5 of them, and then your mom puts 3 more back in. How many cookies are in the jar?",
        correctAnswer: "8",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [10, 5, 3],
      },
      {
        text: "A box has 8 pencils. You add 2 more pencils, but then you give 5 away to your classmates. How many pencils are left?",
        correctAnswer: "5",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [8, 2, 5],
      },
      {
        text: "You see 4 birds on a fence. 4 more birds fly down to join them, but then 2 birds fly away. How many birds are on the fence?",
        correctAnswer: "6",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [4, 4, 2],
      },
      {
        text: "A pond has 9 frogs. 3 frogs hop away, but then 1 more frog jumps in. How many frogs are in the pond now?",
        correctAnswer: "7",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [9, 3, 1],
      },
      {
        text: "You have 6 toy cars. You get 3 more for your birthday, but you lose 4 of them in the grass. How many toy cars do you have?",
        correctAnswer: "5",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [6, 3, 4],
      },
      {
        text: "There are 15 kids on a bus. 5 kids get off at the park, and 2 more kids get on. How many kids are on the bus now?",
        correctAnswer: "12",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [15, 5, 2],
      },
      {
        text: "Rani has 7 stickers. She earns 3 more stickers, but then she uses 10 stickers on a big card. How many stickers does she have left?",
        correctAnswer: "0",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [7, 3, 10],
      },
      {
        text: "A fish tank has 20 fish. 10 fish are moved to a different tank, and 5 new fish are added. How many fish are in the tank?",
        correctAnswer: "15",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [20, 10, 5],
      },
      {
        text: "A shelf has 12 books. You put 8 more books on it, but then you take 4 books off to read. How many books are on the shelf?",
        correctAnswer: "16",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [12, 8, 4],
      },
      {
        text: "You have 10 red balloons and 10 blue balloons. If 5 balloons pop, how many balloons do you have left in total?",
        correctAnswer: "15",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [10, 10, 5],
      },
      {
        text: "You have 5 candies. You give all 5 away, but then your friend gives you 5 new candies. How many candies do you have now?",
        correctAnswer: "5",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [5, 5, 5],
      },
      {
        text: "14 ducks are in a lake. 1 more duck joins them, but then 5 ducks fly away. How many ducks are left in the lake?",
        correctAnswer: "10",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [14, 1, 5],
      },
      {
        text: "A parking lot has 8 cars. 2 cars drive away, and then 6 more cars come to park. How many cars are in the lot?",
        correctAnswer: "12",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [8, 2, 6],
      },
      {
        text: "You have 11 toy blocks. You get 9 more blocks, but you give 10 blocks to your sister. How many blocks do you have left?",
        correctAnswer: "10",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [11, 9, 10],
      },
      {
        text: "7 cats are playing. 2 cats go home, and then 4 more cats come to play. How many cats are playing now?",
        correctAnswer: "9",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [7, 2, 4],
      },
      {
        text: "A jar has 18 pens. 8 pens run out of ink and are thrown away, then you buy 3 new pens. How many pens are in the jar?",
        correctAnswer: "13",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [18, 8, 3],
      },
      {
        text: "You have 6 eggs in a nest. 6 more eggs are laid, but 2 eggs break. How many eggs are left in the nest?",
        correctAnswer: "10",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [6, 6, 2],
      },
      {
        text: "9 stars are shining in the sky. 1 more star appears, but then 5 stars are hidden by clouds. How many stars can you see?",
        correctAnswer: "5",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [9, 1, 5],
      },
      {
        text: "20 kids are playing at recess. 5 kids go inside, and 10 more kids come out to play. How many kids are playing now?",
        correctAnswer: "25",
        concept: "mixed_ops_basic",
        type: "algebraic",
        difficulty: 4,
        operands: [20, 5, 10],
      },
    ],
  },
];

// --------------------------------------------------------- test -------------------------------------------------------
// seedData.js

// const seedData = async () => {
//   try {
//     const count = await Concept.countDocuments();
//     if (count > 0) {
//       const teacherExists = await User.findOne({ username: "teacher1" });
//       if (!teacherExists) {
//         await User.create({
//           username: "teacher1",
//           password: "password123",
//           role: "teacher",
//           mastery: {},
//           zpdNodes: [],
//           avatar: "beam",
//           streak: 0,
//         });
//         console.log("Teacher User Seeded");
//       }
//       await ensureTeacherSignupCode();
//       return;
//     }

//     await Concept.deleteMany({});
//     await User.deleteMany({});
//     await Attempt.deleteMany({});
//     await TeacherSignupCode.deleteMany({});

//     await Concept.insertMany(conceptsData);
//     console.log("Concepts Seeded");

//     const testUser = new User({
//       username: "student1",
//       password: "password123", // Pre-save hook will hash this
//       role: "student",
//       mastery: {},
//       zpdNodes: ["foundation_signs"], // sign selection
//       // zpdNodes: ["visual_addition"], // bar
//       // zpdNodes: ["visual_icons"], // Match the following
//       // zpdNodes: ["add_single"], // normal
//     });

//     // Initialize mastery for root
//     testUser.mastery.set("foundation_signs", {
//       // sign selection
//       // testUser.mastery.set("visual_addition", {
//       // bar
//       // testUser.mastery.set("visual_icons", {
//       // Match the following
//       // testUser.mastery.set("add_single", {
//       // normal
//       status: "unlocked",
//       successCount: 0,
//       streak: 0,
//       attemptCount: 0,
//       lastAttempts: [],
//     });

//     await testUser.save();
//     console.log("Test User Seeded");

//     const teacherUser = new User({
//       username: "teacher1",
//       password: "password123",
//       role: "teacher",
//       mastery: {},
//       zpdNodes: [],
//       avatar: "beam",
//     });

//     await teacherUser.save();
//     console.log("Teacher User Seeded");

//     await ensureTeacherSignupCode();
//   } catch (error) {
//     console.error("Seeding Error:", error);
//   }
// };
// module.exports = seedData;

// const seedData = async () => {
//   try {
//     await Concept.deleteMany({});
//     await User.deleteMany({});
//     await Attempt.deleteMany({});
//     await TeacherSignupCode.deleteMany({});
//     console.log("Database Wiped Clean");

//     await Concept.insertMany(conceptsData);

//     // 2. This student1 will now be FRESH with a 0 streak
//     const testUser = new User({
//       username: "student1",
//       password: "password123",
//       role: "student",
//       streak: 0, // This is what shows in your top right corner!
//       zpdNodes: ["foundation_signs"],
//       mastery: {
//         foundation_signs: {
//           status: "unlocked",
//           successCount: 0,
//           streak: 0,
//           attemptCount: 0,
//           lastAttempts: [],
//         },
//       },
//     });

//     await testUser.save();
//     console.log("Test User Seeded with Streak: 0");
//     console.log("Test User Seeded Successfully");

//     // 3. CREATE TEACHER
//     const teacherUser = new User({
//       username: "teacher1",
//       password: "password123",
//       role: "teacher",
//       mastery: {},
//       zpdNodes: [],
//       avatar: "beam",
//       streak: 0,
//     });

//     await teacherUser.save();
//     console.log("Teacher User Seeded Successfully");

//     await ensureTeacherSignupCode();
//   } catch (error) {
//     console.error("Seeding Error:", error);
//   }
// };

// module.exports = seedData;

const seedData = async () => {
  try {
    await Concept.deleteMany({});
    await User.deleteMany({});
    await Attempt.deleteMany({});
    await TeacherSignupCode.deleteMany({});
    console.log("Database Wiped Clean");

    await ensureTeacherSignupCode();

    await Concept.insertMany(conceptsData);
    console.log("Concepts Seeded");

    // =========================================================================
    // 🧪 TESTING SWITCHBOARD: Uncomment the concept you want to test
    // =========================================================================

    const testUser = new User({
      username: "student1",
      password: "password123",
      role: "student",
      streak: 0,

      // --- 1. CHOOSE ACTIVE ZPD NODE ---
      zpdNodes: ["foundation_signs"], // Conceptual (Sign selection)
      // zpdNodes: ["visual_addition"], // Visual (Bar model)
      // zpdNodes: ["visual_subtraction"], // Visual (Bar model)
      // zpdNodes: ["visual_icons"], // Icons (Match the following)
      // zpdNodes: ["add_single"],      // Direct Input (Normal math)
      // zpdNodes: ["sub_single"],      // Direct Input (Normal math)
      // zpdNodes: ["mixed_ops_basic"],  // Mixed Logic (Algebraic)

      mastery: {
        // --- 2. UNCOMMENT MATCHING MASTERY BLOCK ---
        // Foundational Conceptual (Sign selection)
        foundation_signs: {
          status: "unlocked",
          successCount: 0,
          attemptCount: 0,
          lastAttempts: [],
        },
        // // Visual (Bar model)
        // visual_addition: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
        // // Visual (Bar model Subtraction)
        // visual_subtraction: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
        // // Icons (Match the following)
        // visual_icons: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
        // // Direct Input (Addition)
        // add_single: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
        // // Direct Input (Subtraction)
        // sub_single: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
        // // Mixed Basic Operations
        // mixed_ops_basic: {
        //   status: "unlocked",
        //   successCount: 0,
        //   attemptCount: 0,
        //   lastAttempts: [],
        // },
      },
    });

    await testUser.save();
    console.log("Test User (student1) Seeded Successfully");

    // =========================================================================

    // 3. CREATE TEACHER
    const teacherUser = new User({
      username: "teacher1",
      password: "password123",
      role: "teacher",
      mastery: {},
      zpdNodes: [],
      avatar: "beam",
      streak: 0,
    });

    await teacherUser.save();
    console.log("Teacher User Seeded Successfully");
  } catch (error) {
    console.error("Seeding Error:", error);
  }
};

module.exports = seedData;
