/* ==========================================================
   Little You — Quiz Content
   ----------------------------------------------------------
   All quiz text lives here, separate from the code in quiz.js.
   To add a new quiz, copy the "mochi" block, give it a new id
   (for example "cloud"), and fill in its questions and results.

   Each quiz has:
   - title:           shown at the top of the quiz
   - character:       the result drawing: "mochi", "cloud", or "kitten"
   - tieHeading:      result heading for a tie; {count} is replaced by
                      the number of tied results, e.g. "{count} kittens chose you!"
   - winnerHeading:   result heading for one winner; {name} is replaced
                      by the result's name, e.g. "{name} chose you!"
   - categories:      the four possible results (ids used for scoring)
   - mochiBreaks:     Mochi pops up after these page numbers
   - tieMessages:     what Mochi says for a 2-way or 3-way tie
   - questions:       one object per storybook page
                      every answer has a "category" that gets 1 point
   - results:         one description for each category
                      ("sayings" are what the result character says
                      when visitors hover over or tap it)

   Just for fun! These quizzes are not scientific personality tests.
   ========================================================== */

var QUIZZES = {

  /* ---------------- Quiz 1: Which Mochi Are You? ---------------- */
  mochi: {
    title: "Which Mochi Are You?",
    character: "mochi",
    tieHeading: "You're a mix of {count} mochi!",
    winnerHeading: "You are a {name}!",
    categories: ["strawberry", "matcha", "vanilla", "taro"],
    mochiBreaks: [3, 7],
    tieMessages: {
      two: [
        "Wow, you're so special! ♡",
        "Two mochi in one? So special!",
        "You're a double-flavor mochi!"
      ],
      three: ["A triple-flavor mochi! You're extra special!"]
    },

    questions: [
      {
        title: "Good morning!",
        icon: "🌅",
        text: "The sun peeks into your little room in Mochi Village. How do you start your day?",
        answers: [
          { emoji: "☀️", text: "Throw open the window and say good morning to everyone", category: "strawberry" },
          { emoji: "🍵", text: "Make a warm cup of tea and enjoy the quiet", category: "matcha" },
          { emoji: "🧸", text: "Snuggle under the blanket for five more minutes", category: "vanilla" },
          { emoji: "🌙", text: "Write down the wonderful dream you just had", category: "taro" }
        ]
      },
      {
        title: "A mysterious path",
        icon: "🌸",
        text: "On your walk, you find a little path you've never seen before. What do you do?",
        answers: [
          { emoji: "✨", text: "Follow it and see where the magic leads", category: "taro" },
          { emoji: "🎈", text: "Invite your friends to explore it together", category: "strawberry" },
          { emoji: "🗺️", text: "Check your map and pack some snacks first", category: "matcha" },
          { emoji: "🐱", text: "Help the lost kitten sitting by the path get home first", category: "vanilla" }
        ]
      },
      {
        title: "The sweet shop",
        icon: "🍡",
        text: "You stop by the village sweet shop. What catches your eye?",
        answers: [
          { emoji: "🍮", text: "A soft, classic treat that tastes like home", category: "vanilla" },
          { emoji: "🔮", text: "The secret limited flavor nobody has tried yet", category: "taro" },
          { emoji: "🍰", text: "The prettiest, pinkest dessert in the window", category: "strawberry" },
          { emoji: "🍃", text: "Something simple and not too sweet", category: "matcha" }
        ]
      },
      {
        title: "A friend feels sad",
        icon: "🐰",
        text: "Your friend Usagi is feeling down. How do you cheer them up?",
        answers: [
          { emoji: "🌿", text: "Listen calmly and help them think things through", category: "matcha" },
          { emoji: "🧣", text: "Bring a cozy blanket and their favorite snack", category: "vanilla" },
          { emoji: "🎨", text: "Make them a handmade card with a little drawing", category: "taro" },
          { emoji: "🎉", text: "Plan a fun surprise to make them laugh", category: "strawberry" }
        ]
      },
      {
        title: "Picnic time!",
        icon: "🧺",
        text: "You pack a picnic basket for lunch in the park. What's inside?",
        answers: [
          { emoji: "🍙", text: "Homemade rice balls for everyone, made with love", category: "vanilla" },
          { emoji: "🍱", text: "A neat bento box with everything perfectly arranged", category: "matcha" },
          { emoji: "⭐", text: "Star-shaped sandwiches in every color of the rainbow", category: "taro" },
          { emoji: "🧃", text: "Lots of snacks and games to share with the whole park", category: "strawberry" }
        ]
      },
      {
        title: "Rainy afternoon",
        icon: "🌧️",
        text: "Pitter-patter… it's raining in Mochi Village. Where are you?",
        answers: [
          { emoji: "📖", text: "Reading a book by the window", category: "matcha" },
          { emoji: "☔", text: "Watching the raindrops and imagining stories", category: "taro" },
          { emoji: "🎲", text: "Having a game afternoon with friends", category: "strawberry" },
          { emoji: "🍪", text: "Baking cookies to share with everyone", category: "vanilla" }
        ]
      },
      {
        title: "The lantern festival",
        icon: "🏮",
        text: "The village festival starts tonight! What's your plan?",
        answers: [
          { emoji: "🎊", text: "Join every game and dance in the middle of the crowd", category: "strawberry" },
          { emoji: "🍢", text: "Help at a food stall and share treats", category: "vanilla" },
          { emoji: "🎆", text: "Find the perfect quiet spot to watch the fireworks", category: "matcha" },
          { emoji: "🎐", text: "Write a secret wish and hang it on a paper lantern", category: "taro" }
        ]
      },
      {
        title: "A magical gift",
        icon: "🎁",
        text: "A friendly spirit offers you one magical item. Which do you choose?",
        answers: [
          { emoji: "🖌️", text: "A paintbrush that brings drawings to life", category: "taro" },
          { emoji: "🫖", text: "A teapot that never gets cold", category: "matcha" },
          { emoji: "🕯️", text: "A lamp that makes any room feel like home", category: "vanilla" },
          { emoji: "🌈", text: "Rainbow shoes that let you skip across the sky", category: "strawberry" }
        ]
      },
      {
        title: "Shooting star",
        icon: "🌠",
        text: "Before bed, you lie on the grass with Mochi and watch the night sky. A shooting star zooms by! What do you wish for?",
        answers: [
          { emoji: "🎡", text: "\"A big adventure with all my friends!\"", category: "strawberry" },
          { emoji: "🪐", text: "\"To visit a faraway, magical planet.\"", category: "taro" },
          { emoji: "🏡", text: "\"A peaceful little home in the forest.\"", category: "matcha" },
          { emoji: "💖", text: "\"That everyone I love stays happy and cozy.\"", category: "vanilla" }
        ]
      },
      {
        title: "Goodnight",
        icon: "🛏️",
        text: "Mochi asks what made today special. You say…",
        answers: [
          { emoji: "💕", text: "\"Spending time with the people I love.\"", category: "vanilla" },
          { emoji: "🌟", text: "\"All the laughing and fun adventures!\"", category: "strawberry" },
          { emoji: "🌙", text: "\"The little magical moments nobody else noticed.\"", category: "taro" },
          { emoji: "🍃", text: "\"A peaceful moment that felt just right.\"", category: "matcha" }
        ]
      }
    ],

    results: {
      strawberry: {
        name: "Strawberry Mochi",
        nickname: "The Sunshine Friend",
        topping: "🍓",
        color: "#fbc4d4",
        traits: ["Cheerful", "Brave", "Social"],
        description: "You're bubbly, bright, and full of energy! You turn ordinary days into adventures, and everyone feels a little happier when you're around.",
        tip: "Save some sunshine for yourself too ♡",
        sayings: ["Berry nice to meet you!", "You make me blush ♡", "Let's go on an adventure!"]
      },
      matcha: {
        name: "Matcha Mochi",
        nickname: "The Calm Leaf",
        topping: "🍃",
        color: "#cfe5b8",
        traits: ["Calm", "Thoughtful", "Reliable"],
        description: "You're peaceful and wise beyond your years. Friends come to you for advice because you always know how to make things feel steady.",
        tip: "It's okay to be a little silly sometimes!",
        sayings: ["Take a deep breath~", "Tea time together?", "Calm and cozy ♡"]
      },
      vanilla: {
        name: "Vanilla Mochi",
        nickname: "The Cozy Hug",
        topping: "🌼",
        color: "#fff4d6",
        traits: ["Kind", "Gentle", "Caring"],
        description: "You're soft-hearted and warm, like a favorite blanket. You notice when others need help and make everyone feel at home.",
        tip: "Take care of yourself as kindly as you care for others.",
        sayings: ["Sending you a soft hug!", "You're so sweet ♡", "Want a cookie?"]
      },
      taro: {
        name: "Taro Mochi",
        nickname: "The Dreamy Artist",
        topping: "🔮",
        color: "#dccdf5",
        traits: ["Creative", "Dreamy", "Original"],
        description: "You see magic in everyday things. Your imagination is full of colors and stories, and no one else is quite like you.",
        tip: "Keep dreaming! The world needs your ideas.",
        sayings: ["Let's dream big!", "I drew you a star ✦", "Magic is everywhere~"]
      }
    }
  },


  /* ---------------- Quiz 2: What Kind of Cloud Is Your Mood? ---------------- */
  cloud: {
    title: "What Kind of Cloud Is Your Mood?",
    character: "cloud",
    tieHeading: "You're a mix of {count} clouds!",
    winnerHeading: "You are a {name}!",
    categories: ["sunny", "rainbow", "drizzle", "sleepy"],
    mochiBreaks: [3, 7],
    tieMessages: {
      two: [
        "Wow, you're so special! ♡",
        "Two clouds in one sky? So special!",
        "You're a double-cloud day!"
      ],
      three: ["A triple-cloud sky! You're extra special!"]
    },

    questions: [
      {
        title: "Good morning, little cloud!",
        icon: "☁️",
        text: "You wake up as a tiny cloud floating above Cloud Town. What's your first thought?",
        answers: [
          { emoji: "🎨", text: "\"I wonder what colors I can turn into today!\"", category: "rainbow" },
          { emoji: "☀️", text: "\"Yay! A whole bright sky to play in!\"", category: "sunny" },
          { emoji: "😴", text: "\"Mmm… five more minutes of floating.\"", category: "sleepy" },
          { emoji: "💧", text: "\"I hope everyone down below is having a good morning.\"", category: "drizzle" }
        ]
      },
      {
        title: "The wind's invitation",
        icon: "🍃",
        text: "A playful breeze invites you to race across the sky. What do you do?",
        answers: [
          { emoji: "🤝", text: "Ask if the slow little cloud can join too", category: "drizzle" },
          { emoji: "🌀", text: "Race in loop-de-loops and silly shapes", category: "rainbow" },
          { emoji: "🏁", text: "Zoom ahead and cheer everyone on", category: "sunny" },
          { emoji: "🛶", text: "Let the breeze carry me along gently", category: "sleepy" }
        ]
      },
      {
        title: "Shapes in the sky",
        icon: "🔭",
        text: "Children below are guessing what shape you look like. What shape do you make?",
        answers: [
          { emoji: "🐑", text: "A sleepy little sheep", category: "sleepy" },
          { emoji: "🫶", text: "A big heart for someone who needs it", category: "drizzle" },
          { emoji: "🐉", text: "A dragon! No, a castle! No, a unicorn!", category: "rainbow" },
          { emoji: "🌻", text: "A big smiling sunflower", category: "sunny" }
        ]
      },
      {
        title: "A grumpy storm",
        icon: "⛈️",
        text: "A grumpy storm cloud rumbles nearby. What do you do?",
        answers: [
          { emoji: "😊", text: "Float over with a big smile and say hello", category: "sunny" },
          { emoji: "🌬️", text: "Drift somewhere quieter and let it pass", category: "sleepy" },
          { emoji: "👂", text: "Ask the storm cloud what's making it sad", category: "drizzle" },
          { emoji: "🎵", text: "Turn its thunder into a funny song", category: "rainbow" }
        ]
      },
      {
        title: "Lunch at the Cloud Café",
        icon: "🍽️",
        text: "It's lunchtime in the sky! What do you order?",
        answers: [
          { emoji: "🍮", text: "A warm, wobbly pudding, then a nap", category: "sleepy" },
          { emoji: "🍋", text: "Fizzy sunshine lemonade", category: "sunny" },
          { emoji: "🍲", text: "A cozy soup to share with a friend", category: "drizzle" },
          { emoji: "🍧", text: "Shaved ice with every syrup flavor at once", category: "rainbow" }
        ]
      },
      {
        title: "The rainbow bridge",
        icon: "🌈",
        text: "You reach a bridge made of rainbows. What do you do?",
        answers: [
          { emoji: "🏃", text: "Run across it as fast as I can!", category: "sunny" },
          { emoji: "🤲", text: "Help someone who's scared to cross", category: "drizzle" },
          { emoji: "🖍️", text: "Add a new color nobody has seen before", category: "rainbow" },
          { emoji: "🛋️", text: "Lie down on it and watch the sky go by", category: "sleepy" }
        ]
      },
      {
        title: "A letter from below",
        icon: "💌",
        text: "A little girl sends a paper plane up to the sky. What does it say?",
        answers: [
          { emoji: "✏️", text: "\"Can you draw me a picture in the sky?\"", category: "rainbow" },
          { emoji: "🌙", text: "\"Please bring me sweet dreams tonight.\"", category: "sleepy" },
          { emoji: "🌞", text: "\"Thank you for making today sunny!\"", category: "sunny" },
          { emoji: "🌱", text: "\"Our garden is thirsty. Can you help?\"", category: "drizzle" }
        ]
      },
      {
        title: "A quiet afternoon",
        icon: "🕰️",
        text: "The sky is calm this afternoon. How do you spend it?",
        answers: [
          { emoji: "🌧️", text: "Water the flower fields gently", category: "drizzle" },
          { emoji: "🪁", text: "Play with the kites in the park", category: "sunny" },
          { emoji: "💤", text: "Take the coziest nap on a mountaintop", category: "sleepy" },
          { emoji: "🫧", text: "Blow bubbles and give them silly faces", category: "rainbow" }
        ]
      },
      {
        title: "Sunset",
        icon: "🌇",
        text: "The sun begins to set. What color do you turn?",
        answers: [
          { emoji: "💜", text: "Purple, orange, AND pink, all at once", category: "rainbow" },
          { emoji: "💙", text: "A soft, gentle blue", category: "drizzle" },
          { emoji: "🧡", text: "Bright golden orange", category: "sunny" },
          { emoji: "🩷", text: "A sleepy, faded pink", category: "sleepy" }
        ]
      },
      {
        title: "Goodnight, sky",
        icon: "🌌",
        text: "The stars come out, and the moon asks what made you happy today.",
        answers: [
          { emoji: "🌙", text: "\"Floating along without a single worry.\"", category: "sleepy" },
          { emoji: "✨", text: "\"All the shapes and colors I made!\"", category: "rainbow" },
          { emoji: "💧", text: "\"Helping the flowers and friends down below.\"", category: "drizzle" },
          { emoji: "☀️", text: "\"Making everyone smile all day long!\"", category: "sunny" }
        ]
      }
    ],

    results: {
      sunny: {
        name: "Sunny Cloud",
        nickname: "The Bright Optimist",
        topping: "☀️",
        color: "#fff1b8",
        traits: ["Cheerful", "Energetic", "Positive"],
        description: "You light up every sky you float through! You find the fun in everything, and your smile is contagious.",
        tip: "Even sunny clouds need shade sometimes. Rest is okay!",
        sayings: ["Sunshine coming through!", "Let's play outside!", "You're so bright ♡"]
      },
      rainbow: {
        name: "Rainbow Cloud",
        nickname: "The Colorful Dreamer",
        topping: "🌈",
        color: "#ffd9ea",
        traits: ["Creative", "Playful", "Curious"],
        description: "Your mind is full of colors and wild ideas. You turn ordinary skies into art, and nobody can guess what shape you'll be next!",
        tip: "Share your colors. Someone out there needs a rainbow today.",
        sayings: ["Guess what shape I am!", "So many colors~", "Let's make art!"]
      },
      drizzle: {
        name: "Drizzle Cloud",
        nickname: "The Gentle Heart",
        topping: "💧",
        color: "#cfe6f7",
        traits: ["Caring", "Sensitive", "Thoughtful"],
        description: "You feel things deeply and notice what others need. Like a soft spring rain, you help everything around you grow.",
        tip: "Your feelings are a gift, so be gentle with yourself too.",
        sayings: ["Pitter-patter, hello!", "I'm here for you ♡", "Let's help the flowers grow"]
      },
      sleepy: {
        name: "Sleepy Cloud",
        nickname: "The Cozy Drifter",
        topping: "🌙",
        color: "#e3daf7",
        traits: ["Relaxed", "Peaceful", "Easygoing"],
        description: "You float through life at your own sweet pace. Nothing ruffles you, and being around you feels like a deep, calm breath.",
        tip: "Every once in a while, try floating somewhere new!",
        sayings: ["Yawn… hi there~", "Nap time soon?", "Just floating along ♡"]
      }
    }
  },


  /* ---------------- Quiz 3: Which Café Kitten Would Adopt You? ---------------- */
  kitten: {
    title: "Which Café Kitten Would Adopt You?",
    character: "kitten",
    tieHeading: "{count} kittens chose you!",
    winnerHeading: "{name} chose you!",
    categories: ["mango", "skye", "john", "luna"],
    mochiBreaks: [3, 7],
    tieMessages: {
      two: [
        "Wow, you're so special! ♡",
        "Two kittens chose you? So special!",
        "You're a double-kitten friend!"
      ],
      three: ["Three kittens chose you! You're extra special!"]
    },

    questions: [
      {
        title: "Welcome to Café Koneko",
        icon: "☕",
        text: "A little bell rings as you push open the café door. What do you do first?",
        answers: [
          { emoji: "🪶", text: "Wiggle a feather toy to see who wants to play", category: "mango" },
          { emoji: "👋", text: "Say hello to every kitten in the room", category: "skye" },
          { emoji: "🔍", text: "Find a quiet corner seat and look around", category: "john" },
          { emoji: "🛋️", text: "Sit on the comfiest cushion and hope someone joins me", category: "luna" }
        ]
      },
      {
        title: "The menu",
        icon: "🍰",
        text: "The waiter hands you a menu covered in tiny paw prints. What do you order?",
        answers: [
          { emoji: "🥛", text: "Warm honey milk", category: "luna" },
          { emoji: "🍹", text: "A fizzy soda with a cat-shaped jelly", category: "mango" },
          { emoji: "📷", text: "The cutest kitten latte art, to show my friends", category: "skye" },
          { emoji: "❓", text: "Whatever the \"mystery special\" is", category: "john" }
        ]
      },
      {
        title: "Stuck on the bookshelf",
        icon: "📚",
        text: "A kitten has climbed to the very top of the bookshelf and can't get down!",
        answers: [
          { emoji: "🧐", text: "Watch closely to figure out how it got up there", category: "john" },
          { emoji: "🤲", text: "Reach up gently and whisper \"It's okay\"", category: "luna" },
          { emoji: "🧗", text: "\"Ooh, can I climb up there too?!\"", category: "mango" },
          { emoji: "📣", text: "Get the whole café to cheer it down", category: "skye" }
        ]
      },
      {
        title: "Playtime",
        icon: "🧺",
        text: "The staff bring out a basket of toys. Which one do you pick?",
        answers: [
          { emoji: "🎀", text: "A sparkly ribbon wand, for a big show", category: "skye" },
          { emoji: "🧩", text: "A treat puzzle box", category: "john" },
          { emoji: "🧸", text: "A soft plush mouse to cuddle", category: "luna" },
          { emoji: "🎾", text: "A jingly ball to chase everywhere", category: "mango" }
        ]
      },
      {
        title: "A rainy window",
        icon: "🌧️",
        text: "It starts to rain outside. How do you spend the time?",
        answers: [
          { emoji: "🪟", text: "Watch raindrops race down the glass", category: "john" },
          { emoji: "💬", text: "Chat with the guests at the next table", category: "skye" },
          { emoji: "🧣", text: "Wrap up in a blanket with a sleepy kitten", category: "luna" },
          { emoji: "🔦", text: "Play chase-the-light with a phone flashlight", category: "mango" }
        ]
      },
      {
        title: "Photo time",
        icon: "📸",
        text: "The café is taking a group photo for its wall. Where are you?",
        answers: [
          { emoji: "🌟", text: "Right in the middle, striking a pose!", category: "skye" },
          { emoji: "💕", text: "Gently snuggling one kitten", category: "luna" },
          { emoji: "😜", text: "Mid-jump, pulling a silly face", category: "mango" },
          { emoji: "🎞️", text: "Behind the camera, taking the photo", category: "john" }
        ]
      },
      {
        title: "The shy kitten",
        icon: "🫣",
        text: "One tiny kitten is hiding under a chair. What do you do?",
        answers: [
          { emoji: "🪶", text: "Slide a feather nearby to invite it to play", category: "mango" },
          { emoji: "⏳", text: "Sit quietly nearby and let it come to me", category: "john" },
          { emoji: "🎶", text: "Hum a friendly little tune", category: "skye" },
          { emoji: "🍪", text: "Gently offer it a treat", category: "luna" }
        ]
      },
      {
        title: "Kitten nap time",
        icon: "💤",
        text: "All the kittens curl up for an afternoon nap. What do you do?",
        answers: [
          { emoji: "😴", text: "Doze off too, with a kitten on my lap", category: "luna" },
          { emoji: "✍️", text: "Write a sweet note in the café guestbook", category: "skye" },
          { emoji: "📖", text: "Read a book from the café shelf", category: "john" },
          { emoji: "🤫", text: "Tiptoe around making shadow puppets", category: "mango" }
        ]
      },
      {
        title: "The gift shop",
        icon: "🛍️",
        text: "Before leaving, you visit the little gift shop. What do you buy?",
        answers: [
          { emoji: "🧦", text: "Paw-print socks, perfect for running around", category: "mango" },
          { emoji: "🐱", text: "A squishy kitten pillow", category: "luna" },
          { emoji: "🔑", text: "Matching kitten keychains for all my friends", category: "skye" },
          { emoji: "🔖", text: "A cat-shaped bookmark", category: "john" }
        ]
      },
      {
        title: "Time to go home",
        icon: "🌙",
        text: "As you stand up, a kitten follows you to the door. What do you whisper?",
        answers: [
          { emoji: "🔭", text: "\"Next time, show me what you've discovered.\"", category: "john" },
          { emoji: "🐾", text: "\"Next time, let's play even longer!\"", category: "mango" },
          { emoji: "🤍", text: "\"I'll miss you. Stay warm and cozy.\"", category: "luna" },
          { emoji: "💌", text: "\"Tell everyone I said goodbye!\"", category: "skye" }
        ]
      }
    ],

    // Kitten results also have eyeColor, accentColor, and pattern,
    // which the kitten drawing in quiz.js uses (see kittenDrawing).
    // They have no "topping", so no emoji sits on their heads.
    results: {
      mango: {
        name: "Mango",
        nickname: "The Playful Rascal",
        color: "#ffcf9e",
        eyeColor: "#ffffff",
        accentColor: "#ee9a52",
        pattern: "tabby",
        traits: ["Energetic", "Mischievous", "Fun-loving"],
        description: "Mango, the orange Chinese domestic cat, never sits still, and neither do you! You turn any day into playtime, and your energy makes everyone laugh. Mango knew you were the perfect playmate the moment you walked in.",
        tip: "Even rascals need a cozy nap. Recharge!",
        sayings: ["Play with me!", "Catch me if you can~", "Hehe, got you!"]
      },
      skye: {
        name: "Skye",
        nickname: "The Café Star",
        color: "#fff4e6",
        eyeColor: "#8ccaf0",
        accentColor: "#bfa891",
        pattern: "points",
        traits: ["Charming", "Friendly", "Confident"],
        description: "You light up a room and make friends everywhere you go. Skye, the Ragdoll with sky-blue eyes, greets every guest at the door, and picked you because you're just as welcoming.",
        tip: "Quiet days are okay too. Even stars need a rest!",
        sayings: ["Welcome, welcome!", "Let's take a selfie!", "Everyone's my friend ♡"]
      },
      john: {
        name: "John",
        nickname: "The Quiet Observer",
        color: "#c3cede",
        eyeColor: "#e39b4f",
        accentColor: "#c3cede",
        pattern: "none",
        traits: ["Curious", "Clever", "Independent"],
        description: "You notice little things others miss. Like John, the British Blue, you explore at your own pace and love figuring out how things work. John chose you because you never rush.",
        tip: "Share your discoveries. Your friends love hearing your ideas!",
        sayings: ["Hmm… interesting~", "I saw that ♡", "Tea and a good book?"]
      },
      luna: {
        name: "Luna",
        nickname: "The Lap Cuddler",
        color: "#ffffff",
        eyeColor: "#f7d84a",
        accentColor: "#ffffff",
        pattern: "none",
        traits: ["Affectionate", "Gentle", "Loyal"],
        description: "You're warm and patient, and everyone feels safe around you. Luna, the white cat with golden-yellow eyes, climbed straight into your lap because you're the coziest person in the café.",
        tip: "Save some of those cuddles for yourself, too.",
        sayings: ["Purrr… so cozy", "Can I sit with you?", "You're my favorite ♡"]
      }
    }
  }
};


/* Things Mochi says in the pop-up bubble during every quiz
   (one is picked at random). Tie messages are inside each quiz above. */
var MOCHI_MESSAGES = {
  cheer: [
    "Hello there! You're doing great~",
    "Halfway there! Keep going ♡",
    "Mochi is cheering for you!",
    "Every answer is a good answer ♡",
    "Almost done, you sweet thing!",
    "Mochi mochi~ having fun?"
  ],

  // Said by the big reading-buddy Mochi beside the page (wide screens only)
  // when the quiz starts, on each new page, and when visitors hover or tap it
  positive: [
    "You're doing amazing!",
    "I love reading with you ♡",
    "Take your time~ no rush!",
    "There are no wrong answers!",
    "You have such a kind heart ♡",
    "Ooh, this page is my favorite!",
    "You're glowing today ✦",
    "Mochi is so proud of you!",
    "Keep going, superstar!",
    "Every choice says something sweet about you ♡",
    "You make this story extra cozy~",
    "Yay! A new page!"
  ]
};
