// ============================================================================
//  ISLA AND THE TANGLED TIMES — THE STORY
//  Follows the family's ten-part story. Fifteen days before the all-school
//  Spelling Bee, things start showing up in Scottsdale from every time and
//  every world: Kuromi in the hallway, Marie Curie in the science lab,
//  Katherine Johnson at the chalkboard, Bilbo eating everybody's lunch.
//  Something with far too many arms is weaving every time into one great knot.
//  It calls itself the Tangler, and it wants the Keeper.
//
//  Each world is a short run of spelling challenges (10 words each). The team
//  grows as the story goes: it starts with just Isla and Kuromi.
// ============================================================================
window.STORY = (function () {
  var NAMES = {
    isla: "Isla", kuromi: "Kuromi", baku: "Baku", miffy: "Miffy", george: "George the Terrible", shoemi: "Shoe-mi",
    hermione: "Hermione", luna: "Luna", marie: "Madame Curie", katherine: "Katherine Johnson", manya: "Manya", katie: "Katie",
    bilbo: "Bilbo Baggins", squirrelflight: "Squirrelflight", lionblaze: "Lionblaze", dovewing: "Dovewing", jayfeather: "Jayfeather",
    brambleclaw: "Brambleclaw", ivypool: "Ivypool", zero: "The Zero", tangler: "The Tangler", ottoline: "Grandma Ottoline",
    mom: "Mom", dad: "Dad", mcgonagall: "Professor McGonagall", hat: "The Sorting Hat", judge: "The Head Judge", mk: "Ms. K", dobby: "Dobby",
  };
  // each teammate's colour (for their magic) and what they shout when they help
  var COLORS = {
    kuromi: "#ff4fa3", baku: "#a87aff", miffy: "#ff9a3a", george: "#ff7a2a", shoemi: "#b060ff", hermione: "#ffb84a", luna: "#9ad8ff",
    marie: "#7affd0", katherine: "#6ab0ff", manya: "#7affd0", katie: "#6ab0ff", bilbo: "#8ad86a", squirrelflight: "#ff8a3a",
    lionblaze: "#ffd24a", dovewing: "#c8d8ff", jayfeather: "#a8c8ff", brambleclaw: "#d8a86a", ivypool: "#e8f0ff", zero: "#4a9aff",
  };
  var CHEERS = {
    kuromi: ["K-U-R-O-M-I!", "Mwa-ha-ha!", "Too easy!", "I'm a genius!"], baku: ["Sorry! Sorry!", "Slurp!", "Oh! Sorry!"],
    miffy: ["All right.", "That was nice.", "Well done."], george: ["Tremble!", "That was EVIL!", "Mwa-ha-ha!"],
    shoemi: ["WHEEEEE!", "SOUP!", "BOUNCE!"], hermione: ["Brilliant!", "Lumos!", "By the book!"], luna: ["How lovely.", "Wrackspurts!", "Oh, nicely done."],
    marie: ["Eureka!", "Fascinating!", "Precisely."], katherine: ["Check the numbers!", "Right on!", "Plain old hope!"],
    manya: ["Eureka!", "Precisely!", "Last in, first out!"], katie: ["I counted!", "Every problem has a solution!", "That's it!"],
    bilbo: ["Marvelous!", "Splendid!", "For the Shire!"], squirrelflight: ["ThunderClan!", "Well done!", "Steady!"],
    lionblaze: ["Gallop!", "ROAR!", "For the Clan!"], dovewing: ["I heard that!", "Yes!", "Perfect!"], jayfeather: ["Acceptable.", "Hmph. Good.", "Not bad."],
    brambleclaw: ["Fine catch!", "ThunderClan!", "Strong!"], ivypool: ["Got it!", "Quick!", "Yes!"], zero: ["Hello, Isla.", "Something!", "Ten!"],
  };

  // what the word means (shown under the word card, like Manya and Katie's quizzes)
  var CLUES = {
    "arachnid": "A spider, a scorpion or a tick: anything with eight legs.", "solenodon": "A tiny Caribbean animal with a long nose.",
    "mysticetes": "The big baleen whales (from the Greek word for mustache).", "porpoises": "Small cousins of the dolphins.",
    "stomatopods": "The mantis shrimp.", "annelids": "The worms.", "bogong moth": "A moth that flies across Australia by starlight.",
    "sensilla": "The tiny sensing hairs on insects.", "ampulla": "A sensing spot in a shark's snout.", "lactobacillus": "The good bacteria in yogurt.",
    "eponymous": "Named after a person (like polonium, named for Poland).", "salicylic acid": "Comes from willow bark. Like aspirin.",
    "bioluminescence": "Light a living thing makes itself, like a firefly.", "chitinous": "Hard, like an insect's shell.",
    "trichobothria": "Hairs on a spider's legs that feel every thread tremble.", "vibrissae": "Whiskers.", "endothermy": "Being warm-blooded.",
    "thermotaxis": "Finding your way by following warmth.", "echolocation": "Finding things by listening to echoes, like a bat.",
    "odorant": "Something that has a smell.", "euphemism": "A nice way of saying something not-so-nice.",
    "bildungsroman": "A story about a young person growing up.", "aphrodite": "The Greek goddess of love.", "amharic": "The language of Ethiopia.",
    "krio": "A language many people speak in Sierra Leone.", "eritrea": "A country by the Red Sea.", "addis ababa": "The capital of Ethiopia.",
    "gloucester": "A sneaky English town (it sounds like GLOSS-ter).", "spes phthisica": "Latin: a burst of hope at the very end.",
    "frankincense": "A sweet-smelling resin, burned like incense.", "alabaster": "A smooth white stone, used for statues.", "cerulean": "Deep sky blue.",
    "ototoxic": "So loud it could hurt your ears.", "irascibility": "Grumpiness.", "seminal": "Starting whole new kinds of ideas.",
    "calibrate": "To set a measuring tool so it reads correctly.", "phenomenon": "Something that happens that you can observe.",
    "hypothesis": "A scientist's best guess, ready to be tested.", "approximation": "A close guess, not exact.",
    "trenchant": "Sharp and to the point.", "comprehensible": "Easy to understand.", "preconception": "An idea you had before you knew the facts.",
    "inaugurate": "To start something officially.", "conspicuous": "Easy to notice.", "inanimate": "Not alive, like a chair.",
    "quizzically": "In a puzzled way.", "blithely": "Happily, without a care.", "persistent": "Never giving up.", "appetizing": "Tasty-looking.",
    "cuisine": "A style of cooking.", "diffidence": "Shyness.", "reluctance": "Not wanting to do something.", "despondent": "Very sad.",
    "tenuous": "Very thin and weak.", "enigmatic": "Mysterious.", "phantasmal": "Ghostly.", "innocuous": "Harmless.",
    "pulmonary": "About the lungs.", "neurological": "About the nerves and brain.", "psychological": "About the mind.",
    "electrolytes": "Salts in sports drinks that help your body.", "alleviate": "To make something hurt less.",
    "conflagration": "A big fire.", "arsonists": "People who set fires on purpose.", "acolyte": "A loyal helper or follower.",
    "dominion": "A ruler's kingdom.", "protectorate": "A place another power controls.", "legation": "A group of diplomats.",
    "consulate": "An office for another country's officials.", "assemblage": "A collection gathered together.", "affinities": "Natural likings.",
    "embodiment": "A perfect example of something.", "wallowing": "Rolling around in a feeling.", "apologetic": "Saying sorry.",
    "pathologically": "So much you just can't help it.", "undulating": "Moving in waves.", "asymmetric": "Lopsided.", "torrential": "Pouring hard.",
    "panoramic": "A wide view of everything.", "perpendicular": "Meeting at a right angle.", "hemisphere": "Half of the Earth.",
    "increments": "Small steps.", "modish": "Fashionable.", "sauntered": "Walked in a slow, relaxed way.", "canter": "A horse's easy run.",
    "gauntlets": "Big armored gloves.", "embankment": "A steep bank of earth.", "foliage": "Leaves.", "mewling": "Crying like a kitten.",
    "lemmings": "Little rodents said to follow each other off cliffs.", "sentinels": "Guards who keep watch.", "unrelenting": "Never letting up.",
    "credenza": "A low cabinet.", "settee": "A small sofa.", "chickadee": "A little round songbird.", "burnished": "Polished until it shines.",
    "palazzo": "An Italian palace.", "mortar": "The cement between bricks.", "finesse": "Skill and grace.", "generosity": "Being kind and giving.",
    "self-sufficient": "Not needing anybody's help.", "thrummed": "Hummed with a steady beat.", "bifocals": "Glasses with two strengths in each lens.",
    "kelp": "A long seaweed.", "cartridge": "A case that holds ink.", "synthetic": "Made by people, not nature.", "marlin": "A big fish with a pointy nose.",
    "solidarity": "Standing together.", "integrity": "Doing the right thing, even when nobody is watching.", "segregation": "Keeping people apart unfairly.",
    "prejudice": "Deciding about people before you know them.", "boycotting": "Refusing to use something, as a protest.",
    "cosmodrome": "A launch site for rockets.", "elliptical": "Shaped like a stretched circle.", "megahertz": "A measure of radio frequency.",
    "regolith": "The dusty soil on the moon.", "duende": "A wild, joyful spirit.", "persnickety": "Fussy about details.",
    "optometrist": "An eye doctor who checks your glasses.", "fickle": "Changing your mind a lot.", "matrilineal": "Passed from mother to daughter.",
    "predecessor": "The one who came before you.", "insurrection": "A rebellion.", "precedent": "Something that happened before, used as an example.",
    "jovial": "Cheerful.", "snarkiness": "Sarcasm.", "piteously": "In a way that makes you feel sorry for someone.", "truant": "Skipping school.",
    "woven": "Made by weaving threads.", "thimble": "A little metal cap for sewing.", "custody": "Being in charge of looking after something.",
    "rendezvous": "A meeting place.", "singularity": "A single point where things get very strange.", "hypothermia": "Being dangerously cold.",
    "reservoir": "A big store of water.", "meticulous": "Very careful about every detail.", "staccato": "Short, sharp notes.",
    "aeolus": "The Greek god of the winds.", "battalion": "A big group of soldiers.", "perimeter": "The edge around something.",
    "carrion": "Dead animals that scavengers eat.", "arnica": "A plant used for bruises.", "romerillo": "A Cuban weed used for healing.",
    "sputnik": "The first satellite, launched in 1957.", "lunar": "About the moon.", "molten": "Melted by heat.", "rigid": "Stiff.",
    "reinstate": "To put something back the way it was.", "compromise": "Each side gives a little.", "elite": "The very best.",
    "initiation": "A ceremony to join a group.", "civilian": "Someone who isn't a soldier.", "inferior": "Lower or worse than others.",
    "investment": "Putting something in now to get more later.", "pentathlete": "An athlete who does five events.",
  };

  // themed words for some challenges (half of the ten come from here, when they fit the word mix)
  var POOLS = {
    library: ["bildungsroman", "eponymous", "euphemism", "subscription", "alphabetical", "comprehensible", "inanimate", "conspicuous", "quizzically", "pamphlet", "blithely", "persistent"],
    orbit: ["perpendicular", "hemisphere", "elliptical", "approximation", "increments", "trenchant", "inaugurate", "preconception", "cosmodrome", "megahertz", "lunar", "regolith", "porpoises"],
    doors: ["undulating", "phantasmal", "innocuous", "enigmatic", "cerulean", "asymmetric", "influenza", "frankincense", "censers", "brazier", "conflagration", "arsonists", "yakuza", "legation", "consulate"],
    wave: ["torrential", "unrelenting", "propeller", "embankment", "foliage", "sentinels", "chitinous", "ototoxic", "echolocation", "mewling", "undulating", "asymmetric"],
    genius: ["arachnid", "solenodon", "mysticetes", "porpoises", "stomatopods", "annelids", "bogong moth", "sensilla", "ampulla", "lactobacillus", "eponymous", "bioluminescence", "trichobothria", "vibrissae", "endothermy", "thermotaxis"],
    guards: ["lemmings", "sentinels", "acolyte", "tenuous", "conspicuous", "blithely", "persistent", "pathologically", "sauntered", "gauntlets", "chitinous", "unrelenting"],
    hat: ["dominion", "imperial", "authority", "reluctance", "diplomatically", "wallowing", "self-sufficient", "assemblage", "affinities", "embodiment"],
    woven: ["panoramic", "cerulean", "undulating", "tenuous", "phantasmal", "despondent", "reassurance", "torrential", "thrummed", "enigmatic"],
    feast: ["appetizing", "cuisine", "prosciutto", "arugula", "quiche", "mayonnaise", "generosity", "finesse", "brazier", "censers", "frankincense", "saxophone"],
    shops: ["modish", "asymmetric", "panoramic", "cuisine", "lactobacillus", "conspicuous", "palazzo", "consulate", "legation", "yakuza", "torrential", "inanimate"],
    house: ["credenza", "settee", "juniper", "forsythia", "chickadee", "doberman", "shar-pei", "burnished", "crocheted", "subscription", "generator", "kerosene"],
    soup: ["bifocals", "kelp", "tissues", "granola", "buttons", "cartridge", "magnesium", "synthetic", "marlin", "haddock", "bratwurst", "tortillas", "cutlery", "chisel", "helium", "salamanders", "polaroid", "monorail", "fertilizer"],
    snow: ["solidarity", "integrity", "alphabetical", "segregation", "prejudice", "salary", "boycotting", "investment", "cosmodrome", "elliptical", "megahertz", "exploratory", "regolith", "inferior"],
    evil: ["insurrection", "precedent", "elite", "initiation", "jovial", "snarkiness", "piteously", "fickle", "duende", "sorceress", "persnickety", "truant"],
    tapestry: ["woven", "thimble", "matrilineal", "predecessor", "rendezvous", "suspension", "singularity", "perimeter", "battalion", "civilian", "carrion", "arnica", "romerillo"],
    gym: ["reservoir", "hypothermia", "meticulous", "exploratory", "convertible", "collateral", "staccato", "aeolus", "duration", "compromise", "reinstate", "custody"],
  };

  var WORLDS = [
    // ===================================================================== 1. SCHOOL (Part 1)
    {
      id: "school", num: 1, name: "BASIS Scottsdale", blurb: "Fifteen days to the Bee. Something is out of place.", part: "Part 1",
      letters: "BEIGE", color: "#ffd36b", music: "school",
      arrive: [
        ["kuromi", "So THIS is a school. It's very beige. Where are the snacks?"],
        ["isla", "Kuromi, you knocked a whole row of encyclopedias over in the library. Mrs. Fenwick is going to think I did it!"],
        ["kuromi", "What's the point of a prank if nobody notices? Nobody can see me except you. It's SO boring."],
        ["isla", "Then let's put the books back. Tap the floor to walk to the golden light. And please don't eat anything."],
        ["kuromi", "No promises."],
      ],
      gotAll: [["isla", "B-E-I-G-E. Beige!"], ["kuromi", "That's MY word! I said beige! Isla, the threads are spelling my words. I'm famous."], ["katherine", "And the doors in the basement are glowing. Let's go see, children."]],
      notYet: [["isla", "The basement stairs! But there are loose threads glowing all over the school. Let's find all five letters first."]],
      stages: [
        { team: ["kuromi"],
          enc: { type: "puzzle", title: "Kuromi in the Library", goal: "Every word stands one toppled book back up.", done: "The library is tidy again!", pool: "library", music: "mischief" },
          start: [["kuromi", "Isla! Watch this! Dominoes!"], ["isla", "Kuromi, NO! Okay. Every word puts one book back. Before Mrs. Fenwick comes back."], ["kuromi", "Ooh, you can see me! You can REALLY see me."]],
          after: [["kuromi", "Fine. Fine! The books are back. But only because you're the only one who can see me. And because I'm hungry."], ["isla", "Wait. Listen. A BANG, from the science lab! And a blue light!"]] },
        { team: ["kuromi", "marie", "katherine"], cine: "lab",
          enc: { type: "puzzle", title: "The Woman at the Chalkboard", goal: "Every word draws one piece of John Glenn's orbit, so the capsule comes home safe.", done: "Splashdown in the Atlantic!", pool: "orbit", music: "tangled" },
          start: [["katherine", "Just one moment. I've almost got it. The capsule comes down here, in the Atlantic, where the porpoises swim, if the angle is exactly right."], ["isla", "You're Katherine Johnson. From NASA!"], ["katherine", "And this is certainly not Langley, Virginia. Well, if you like math, help me check the numbers. Every word, one more piece of the orbit."], ["kuromi", "I'll help too. I'm licking the chalk tray."]],
          after: [["katherine", "He made it home safe. Some folks had a preconception that a woman like me couldn't do this kind of math."], ["marie", "Madame, I am Marie Curie, of Paris. I propose that we combine our observations. Two scientists are better than one."], ["isla", "Three. I'm a mathematician too."], ["kuromi", "Four. I'm a genius at pranks."]] },
        { team: ["kuromi", "marie", "katherine"], gate: true,
          enc: { type: "puzzle", title: "The Wobbly Doors", goal: "The basement doors are rippling. Every word steadies one door, until one swings open.", done: "The Arithmancy Door opens!", pool: "doors", music: "web" },
          start: [["katherine", "Well, now. That doesn't look right."], ["isla", "Doors aren't supposed to wiggle. Their colors are leaking into each other!"], ["marie", "We must calibrate our thinking to strange facts. Spell, child. Steady them."]],
          after: [["hermione", "Isla! Thank goodness! Everything's going mad at Hogwarts! There's a pirate ship in the Black Lake, and Professor Snape's potions all turned into lemonade!"], ["luna", "Oh, hello. This is a lovely basement. Lots of Wrackspurts. Something is pulling the threads, I think. Pulling them all into a knot."], ["squirrelflight", "I'm Squirrelflight, deputy of ThunderClan. Firestar sent us. He said: find the girl with the green glasses."], ["jayfeather", "Jayfeather. Medicine cat. Why does this place smell like chalk and chemicals and... is that a rabbit?"], ["kuromi", "I'M NOT A RABBIT!"]] },
      ],
      end: ["weaver"], hat: "cowboy",
    },
    // ===================================================================== 2. THE FOREST (Part 2)
    {
      id: "forest", num: 2, name: "The Forest of the Clans", blurb: "Half winter, half summer. A knot as big as a house.", part: "Part 2",
      letters: "WAVES", color: "#9ad8ff", music: "forest",
      arrive: [
        ["katherine", "Oh my. I've never seen a forest that couldn't make up its mind."],
        ["squirrelflight", "Follow me. Firestar wants you to see the hollow."],
        ["kuromi", "Faster, horsey! Giddyup!"],
        ["lionblaze", "I am not a horse."],
        ["kuromi", "You're a horsey now. GALLOP!"],
      ],
      gotAll: [["isla", "W-A-V-E-S."], ["katie", "Waves come in sets. That's what Luna's father says. Little, little, big."], ["squirrelflight", "The gray guards are climbing out of the hollow. Get to the top of the bank!"]],
      notYet: [["squirrelflight", "The guards are down there. Find the loose letters first, and then we face them together."]],
      stages: [
        { team: ["kuromi", "marie", "katherine", "hermione", "luna", "squirrelflight", "lionblaze", "dovewing", "jayfeather"],
          enc: { type: "battle", title: "The Time Wave", foe: "The Time Wave", goal: "A wave of time is rolling at you, faster than you can run. Every word gets the team one rock closer to cover!", done: "Everyone behind the rocks!", pool: "wave", music: "guards" },
          start: [["dovewing", "It's a sound like the whole world breathing in."], ["katherine", "It's a time wave. It's changing the age of everything it touches. And it's fast."], ["squirrelflight", "Everyone get down! Behind the rocks! NOW!"], ["marie", "Just one more measurement! This is extraordinary!"]],
          after: [] },
        { team: ["kuromi", "manya", "katie", "hermione", "luna", "squirrelflight", "lionblaze", "dovewing", "jayfeather"], chain: true, cine: "wave",
          enc: { type: "puzzle", title: "The Genius Quiz", goal: "Manya and Katie quiz Isla on her Bee words, genius to genius. Read the clue, then spell!", done: "Isla, you're going to win this thing!", pool: "genius", music: "forest" },
          start: [["katie", "What's this? Your spelling bee words? Then we'll quiz you. Genius to genius."], ["manya", "We have nothing better to do while the cats patrol. And I enjoy a challenge."], ["kuromi", "Quiz me too."], ["katie", "All right. Spell 'cat.'"], ["kuromi", "K-U-R-O-M-I."], ["katie", "That's not even close."], ["kuromi", "It's how I spell it."]],
          after: [["kuromi", "My turn again. Spell 'newt.' K-U-R-O-M-I. See? I'm undefeated."], ["lionblaze", "Squirrelflight! The knot! It's moving!"]] },
        { team: ["kuromi", "manya", "katie", "hermione", "luna", "squirrelflight", "lionblaze", "dovewing", "jayfeather"], gate: true,
          enc: { type: "battle", title: "Kuromi's Plan", foe: "The Gray Guards", goal: "The guards want Manya and Katie. Every word, Kuromi draws a face on one, and it stops, bewildered!", done: "Every guard is utterly bewildered!", pool: "guards", music: "guards" },
          start: [["luna", "They're not coming for us. They're coming for them. The wave made them young. Their threads came loose."], ["hermione", "Diffindo! ...It didn't work."], ["kuromi", "Stand back. Something brilliant is about to happen. Watch and learn."], ["isla", "Kuromi, what are you doing with Ms. K's marker?"], ["kuromi", "Giving them FACES. Spell, Isla! Every word, I draw!"]],
          after: [["jayfeather", "That was the silliest plan I have ever seen."], ["kuromi", "It worked, didn't it?"], ["jayfeather", "...Yes. It did."], ["kuromi", "I'm the greatest genius of all time. Better than Marie and Katherine put together."], ["manya", "I would not go that far."]] },
      ],
      end: ["wrist"], hat: "goggles",
    },
    // ===================================================================== 3. HOGWARTS AT THANKSGIVING (Parts 3-4)
    {
      id: "hall", num: 3, name: "Hogwarts at Thanksgiving", blurb: "House Kuromi, a woven Legoland, and a rabbit in the gravy.", part: "Parts 3 and 4",
      letters: "FEAST", color: "#ffb84a", music: "feast",
      arrive: [
        ["mcgonagall", "Miss Isla. Your young friends are in my study. I have never seen two eight-year-olds go through so much parchment."],
        ["kuromi", "What's THAT? Is it a hat? I love hats. I wear a hat. Can I wear that hat?"],
        ["mcgonagall", "That is the Sorting Hat. It is not a toy."],
        ["kuromi", "Too late."],
      ],
      gotAll: [["isla", "F-E-A-S-T."], ["hermione", "Exactly what Kuromi landed in. Twice."], ["katie", "She'll be back at the end of the hall in sixteen minutes. Places, everyone!"]],
      notYet: [["hermione", "Kuromi could pop back anywhere. Collect the loose letters while we wait, and then everyone gets in position!"]],
      stages: [
        { team: ["kuromi", "hermione", "luna", "manya", "katie"],
          enc: { type: "puzzle", title: "The Sorting Hat Has Opinions", goal: "The Hat is having a terrible time. Every word helps it think about one more House.", done: "HOUSE KUROMI!", pool: "hat", music: "mischief" },
          start: [["hat", "Hmm. Hmmmm. Well, well, well. A great deal of mischief. A VERY great deal of mischief. And a strong smell of mayo."], ["kuromi", "Put me in the best House!"], ["hat", "Difficult. Very difficult. Spell, young Keeper, while I think."]],
          after: [["hat", "In a thousand years, I have never met anyone quite like you. I am putting you in a House of your own. HOUSE KUROMI!"], ["kuromi", "I have my own House. I have my OWN HOUSE! I'm the head of House Kuromi. And the only student. And the Quidditch team. I give myself a hundred points."], ["mcgonagall", "Come along, before she decides to redecorate the castle."]] },
        { team: ["kuromi", "hermione", "luna", "manya", "katie"], chain: true, cine: "pulled",
          enc: { type: "puzzle", title: "The Woven Day", goal: "Isla's happiest day, stitched forever. Every word unravels one piece of the picture, so tomorrow can come.", done: "ISLA!", pool: "woven", music: "woven" },
          start: [["tangler", "Beautiful, isn't it? Your happiest day. I have woven it for you, little Keeper. Every stitch."], ["tangler", "You can stay here. Forever. Your family will always be laughing. No goodbyes."],
            ["?", "What should Isla do?", [
              ["Climb into the log boat and stay", [["tangler", "Yes. Climb in with them. Stay..."], ["isla", "Wait. Mom's eyes. In the real memory they sparkled. Here they're just... stitches. They don't see me."], ["isla", "And nobody will ever finish laughing at the joke. Nothing will ever happen next."]], false],
              ["\"I want to see what happens next.\"", [["isla", "It's not real. The happy part was that it was HAPPENING. If nothing ever happens next, it isn't happy. It's just stuck."], ["tangler", "Stay, little Keeper. STAY."], ["isla", "No. I want to see what happens next. Even the hard parts."]], true]]]],
          after: [["kuromi", "ISLA! IF YOU DON'T COME BACK RIGHT NOW, I'M GOING TO EAT ALL YOUR THANKSGIVING PIE! EVEN THE ONE WITH MAYO IN IT!"], ["isla", "...I heard you. I heard all of you."], ["kuromi", "It was the pie, wasn't it. The pie threat is what did it."], ["isla", "It was everyone. But the pie threat helped."]] },
        { team: ["kuromi", "hermione", "luna", "manya", "katie", "squirrelflight", "lionblaze", "dovewing", "jayfeather"], gate: true, cine: "tail", chain: false, kind: "catch",
          enc: { type: "puzzle", title: "The Great Kuromi Catch", goal: "Kuromi pops back somewhere in the Great Hall. Use the clues to guess where she'll land, then spell to untie a loop!", done: "Kuromi is UNTIED!", pool: "feast", music: "feast" },
          start: [["isla", "Here's the plan. Luna watches the thread. Dovewing listens. Jayfeather sniffs. Lionblaze and Squirrelflight catch. Manya unties. Katie counts."], ["hermione", "And what do you do?"], ["isla", "I talk to Kuromi. And I make sure she doesn't eat the tweezers."], ["lionblaze", "A warrior should never go into battle on an empty stomach."]],
          after: [["kuromi", "You did it! You licked gravy off my tail to save me! That's the nicest disgusting thing anyone's ever done for me."], ["jayfeather", "She's fine. Disgustingly sticky. But fine."], ["kuromi", "Thank you, Medicine Cat Jayfeather."], ["kuromi", "...I was scared. On the moon. I thought I might be stuck somewhere, all by myself, forever. Okay, maybe I need some people."], ["isla", "That's allowed."]] },
      ],
      end: ["baku"], hat: "pilgrim",
    },
    // ===================================================================== 4. KIERLAND (Part 5)
    {
      id: "kierland", num: 4, name: "Kierland and the Quarter", blurb: "Black Friday. A mammoth trying on scarves.", part: "Part 5",
      letters: "SHOPS", color: "#ff7ab8", music: "mischief",
      arrive: [
        ["kuromi", "IT'S BEAUTIFUL! Baku, we're going to the Kierland!"],
        ["baku", "Is it safe? Kierlands sound dangerous. Sorry."],
        ["isla", "You two promised you'd be very, very, very good."],
        ["kuromi", "We'll be SO good."],
        ["baku", "We'll be so good. (I crossed my wings behind my back. Is that how promises work? Sorry.)"],
      ],
      gotAll: [["isla", "S-H-O-P-S. And every thread in both shopping centers leads to the plaza."], ["katie", "About one thousand main loops, by my approximation. Last tied, first untied."], ["kuromi", "And while you untie, everyone will be watching ME."]],
      notYet: [["manya", "The knot is guarded. Collect the loose letters first; the threads will tell us the order."]],
      stages: [
        { team: ["kuromi", "baku"],
          enc: { type: "puzzle", title: "Kuromi Loose in Kierland", goal: "Kuromi has been VERY busy. Every word undoes one prank before Mom notices.", done: "Everything back on the shelves!", pool: "shops", music: "mischief" },
          start: [["kuromi", "Bow before me, toys!"], ["isla", "They're inanimate. They can't bow."], ["kuromi", "Then I'll bow them myself."], ["baku", "She also tried on every hat in the hat store. All at once. Sorry."], ["isla", "Okay. Every word fixes one thing. Quickly!"]],
          after: [["isla", "Wait. The music's all mixed up. Jingle Bells, then a medieval trumpet, then a caveman banging a drum. All at once."], ["baku", "Oh no. Oh no, oh no. Sorry. Oh no."], ["isla", "There's a woolly mammoth trying on scarves. And threads on everyone's wrists. Even Mom's."], ["isla", "HELP, I texted Hermione. Scottsdale Quarter. Giant knot. Bring everyone."]] },
        { team: ["kuromi", "baku", "hermione", "luna", "manya", "katie", "squirrelflight", "lionblaze", "dovewing", "jayfeather"],
          enc: { type: "puzzle", title: "The Kuromi Show", goal: "Today, everyone can see Kuromi. Every word is one act of the show, and one more gray guard turns to watch!", done: "Every guard is watching the show!", pool: "shops", music: "show" },
          start: [["lionblaze", "The doors are opening by themselves. Doors should not open by themselves."], ["jayfeather", "That mannequin has no odorant at all. Anything that doesn't smell is up to no good."], ["kuromi", "HELLO, MALL! MY NAME IS KUROMI! AND THIS IS THE KUROMI SHOW!"], ["kuromi", "I'm not cute. I'm COOL. There's a difference. Cool people have pink skulls."]],
          after: [["isla", "It's working. Every single guard is looking at the stage."], ["hermione", "Even they like Kuromi."], ["luna", "Everybody likes Kuromi. Eventually."], ["isla", "GO! While everyone's in the conga line!"]] },
        { team: ["kuromi", "baku", "hermione", "luna", "manya", "katie", "squirrelflight", "lionblaze", "dovewing", "jayfeather"], gate: true, kind: "knot",
          enc: { type: "puzzle", title: "Untying the Giant Knot", goal: "Last tied, first untied! Tap the loop with the BIGGEST number, then spell to pull it free.", done: "The giant knot unravels like fireworks!", pool: "shops", music: "tangled" },
          start: [["manya", "The knot is vibrating. I can tell which loops were tied first, and which were tied last."], ["katie", "So I worked each loop's order out as a little math problem. Biggest answer first. Last in, first out!"], ["kuromi", "Ugh. Math. Fine. I'll keep the guards busy."]],
          after: [["baku", "Sorry. It was made of bad dreams. It tasted like Mondays."], ["isla", "Baku, they're scared of you! You ATE a MONSTER!"], ["kuromi", "Baku. Go get 'em."], ["isla", "We did it. Every thread on every wrist is gone."]] },
      ],
      end: ["knot"], hat: "pizza",
    },
    // ===================================================================== 5. ISLA'S HOUSE (Parts 6-7)
    {
      id: "house", num: 5, name: "Isla's House", blurb: "A very strange Saturday. Then soup for breakfast.", part: "Parts 6 and 7",
      letters: "GHOST", color: "#ffe08a", music: "home",
      arrive: [
        ["dad", "Has anyone seen the forsythia bush? It was there last night. Now there's a palm tree. With coconuts."],
        ["isla", "It's... the weather."],
        ["dad", "Right. The weather."],
        ["kuromi", "Don't worry, Isla. If everything gets weird, I'll protect you. I'm extremely good at weird."],
        ["baku", "These waffles are wonderful. Thank you. Sorry. Thank you."],
        ["kuromi", "You don't have to say sorry to waffles."],
      ],
      gotAll: [["isla", "G-H-O-S-T."], ["dad", "The ghost again. 'The ghost' is our family's euphemism for things nobody can explain."], ["george", "It is NOT a ghost. It is GEORGE THE TERRIBLE. And Shoe-mi has made BREAKFAST."]],
      notYet: [["isla", "Something smells like tomatoes, crayons, and the inside of a gym shoe. But first, the letters glowing around the house!"]],
      stages: [
        { team: ["kuromi", "baku"],
          enc: { type: "puzzle", title: "The Living Room Goes Wobbly", goal: "A ripple is wobbling through the house. Every word turns one thing back into what it was.", done: "Everything's back to normal!", pool: "house", music: "mischief" },
          start: [["dad", "HONEY! The TV is doing something weird! The Great British Bake Off turned into a JOUST!"], ["mom", "I put a lasagna in the oven. I'm almost sure of it. Now it's a pheasant."], ["kuromi", "I'll fix it! STOP CHANGING! ...Okay, now it's a family of penguins. That's not better."]],
          after: [["baku", "Sorry. I slurped the wobbly feeling. It tasted like history class."], ["isla", "Baku, you're amazing."], ["dad", "Okay. Now I know something weird is going on."]] },
        { team: ["kuromi", "baku"], chain: true, cine: "notebook",
          enc: { type: "battle", title: "The Words Come Off the Page", foe: "The Word Tornado", goal: "Isla's story is spinning off the page! Every word you spell catches a flying word and puts it back in the notebook.", done: "FLASH!", music: "gobbler" },
          start: [["kuromi", "They won't stay! They're too slippery! Ow! That word has SPIKES!"], ["baku", "Sorry! They're not dreams! I can't eat them! They taste like pencil!"], ["isla", "Then we spell them back. Every word, one word home!"]],
          after: [] },
        { team: ["kuromi", "baku", "george", "shoemi"], cine: "visitors", gate: true,
          enc: { type: "puzzle", title: "Soup for Breakfast", goal: "Shoe-mi made breakfast soup. With EVERYTHING. Every word fishes one thing out of the pot.", done: "The soup is (mostly) safe!", pool: "soup", music: "soup" },
          start: [["shoemi", "GOOD MORNING! I MADE BREAKFAST SOUP!"], ["isla", "Shoe-mi. Those are my dad's bifocals."], ["shoemi", "I KNOW! THEY'RE FOR FLAVOR!"], ["isla", "And is that... a beetle?"], ["shoemi", "OF COURSE IT'S A BEETLE! ALL SOUP NEEDS A BEETLE! IT'S THE MOST IMPORTANT INGREDIENT!"], ["dad", "Has anyone seen my glasses? Why... why do my glasses smell like tomato soup?"]],
          after: [["george", "We have formed a CLUB. The Evil Club. I am the president."], ["kuromi", "I'm also the president. It was a compromise."], ["baku", "I'm the secretary. Sorry. They made me."], ["george", "Today we shall do the most evil deeds ever done! This house will TREMBLE!"], ["isla", "Please don't make the house tremble."], ["kuromi", "Too late."]] },
      ],
      end: ["evilclub"], hat: "egypt",
    },
    // ===================================================================== 6. HOGWARTS IN THE SNOW (Part 7)
    {
      id: "snow", num: 6, name: "Hogwarts in the Snow", blurb: "Counting stairs, the Homework Gobbler, and a web that comes down.", part: "Part 7",
      letters: "COUNT", color: "#cfe6ff", music: "snow",
      arrive: [
        ["hermione", "You made them up? In your notebook? That's extraordinary. And very worrying."],
        ["luna", "They're wonderful. Hello, Shoe-mi. I like your laces."],
        ["shoemi", "I LIKE YOUR EARRINGS! ARE THEY RADISHES? CAN I PUT THEM IN SOUP?"],
        ["luna", "Of course."],
        ["george", "Human child. I am George the Terrible. I am here to frighten you."],
        ["katie", "Hello, George. Do you know what seven times eight is?"],
        ["george", "...No? ...Fine. But only so I can use math for EVIL."],
      ],
      gotAll: [["isla", "C-O-U-N-T."], ["katie", "Katie counts everything. That's what keeps me solid."], ["dovewing", "Shh. Listen. Click. Click. Click. It's coming from everywhere at once."]],
      notYet: [["dovewing", "Something's coming. Something with needles. Find the loose letters first, quick!"]],
      stages: [
        { team: ["manya", "katie", "hermione", "luna", "kuromi", "baku", "george", "shoemi"],
          enc: { type: "puzzle", title: "Counting to Stay Solid", goal: "Katie is fading. When she counts, she stays solid. Every word, she counts one more flight of stairs!", done: "Katie is completely solid!", pool: "snow", music: "snow" },
          start: [["manya", "Every hour, a little more. Madam Pomfrey says it is not an illness. Her own time is calling her back."], ["kuromi", "When I feel like I'm fading away, I do something really loud. Watch. I AM KUROMI AND I AM THE BEST!"], ["katie", "...I am Katherine Johnson. I love numbers. And I count everything."], ["isla", "Then let's count. Every word, one more flight of stairs."]],
          after: [["katie", "One hundred and forty-two staircases. Some of them move, so I had to count them twice. Seven thousand, four hundred and twelve steps."], ["manya", "That's Katie."], ["luna", "Isla. Did you ever write a story about a creature that eats homework?"]] },
        { team: ["manya", "katie", "hermione", "luna", "kuromi", "baku", "george", "shoemi", "lionblaze", "dovewing", "brambleclaw", "ivypool"],
          enc: { type: "battle", title: "The Homework Gobbler", foe: "The Homework Gobbler", goal: "Your homework is only safe when it's finished. Spell fast! Every word, the Gobbler shrinks!", done: "POP! A puff of crayon dust!", music: "gobbler" },
          start: [["george", "I'll stop it with EVIL! Behold my FIRE! ...Behold my CLAWS! ...Behold my TERRIBLE ROAR!"], ["george", "(squeak)"], ["george", "Isla! Why did you make it so SCARY?"], ["isla", "I was SIX!"], ["katie", "Think! You made it up! What's its weakness?"],
            ["?", "What did Isla's 1st-grade story say the Homework Gobbler hates?", [
              ["Mustaches", [["kuromi", "Mustache attack! ...It licked it off. With its long purple tongue. That was a VERY good mustache!"]], false],
              ["Being slurped", [["baku", "SLURP! ...Sorry! It's made of a story, not a dream! It tastes like crayons!"]], false],
              ["Finished homework", [["isla", "It only eats homework that isn't finished yet! So I'll FINISH it. Right now. Every word on the list!"]], true]]]],
          after: [["hermione", "Did you just spell four hundred and fifty words? In a row? From memory?"], ["katie", "In about five minutes. That's a new record, I bet."], ["manya", "Isla, you are going to win that Bee."], ["dovewing", "Stop. Listen. Click. Click. Click."]] },
        { team: ["manya", "katie", "hermione", "luna", "kuromi", "baku", "george", "shoemi", "lionblaze", "dovewing", "brambleclaw", "ivypool"], gate: true, chain: true, cine: "netfall",
          enc: { type: "battle", title: "The Web Closes In", foe: "The Tangler's Net", goal: "Every door is sealed. Every word pushes the threads back a little. Hold on!", done: "Something is coming...", music: "web" },
          start: [["tangler", "Hello, little Keeper. This is not a knot. This is a net. And you are all inside it."], ["katie", "I'm scared, Isla."], ["isla", "Me too. Everyone, back to back! Spell with me! Hold the circle!"], ["kuromi", "You tried really hard. That counts. Now SPELL."]],
          after: [] },
      ],
      end: ["nothing", "miffy", "taken"], hat: "lion",
    },
    // ===================================================================== 7. INTO THE TAPESTRY (Parts 8-9)
    {
      id: "tapestry", num: 7, name: "Into the Tapestry", blurb: "Every moment that ever happened, woven together and frozen.", part: "Parts 8 and 9",
      letters: "WOVEN", color: "#c8a8ff", music: "woven",
      arrive: [
        ["ottoline", "My darling girl. You must stay together. And you must not touch the threads, if you can help it."],
        ["shoemi", "THIS NEEDS A BEETLE."],
        ["ottoline", "It does not."],
        ["dovewing", "I can hear her. Far away. Two thousand three hundred and six. Two thousand three hundred and seven..."],
        ["manya", "She's still holding on."],
        ["isla", "Everyone hold hands. Or paws. Or wings. Don't let go."],
      ],
      gotAll: [["isla", "W-O-V-E-N."], ["dovewing", "She stopped counting. Four thousand and ninety-nine, and then... nothing. But she's close."], ["manya", "Then we run."]],
      notYet: [["dovewing", "She's that way. Find the loose letters, they'll unravel the path to her."]],
      stages: [
        { team: ["manya", "hermione", "luna", "kuromi", "miffy", "baku", "george", "shoemi", "zero", "dovewing", "lionblaze", "squirrelflight"],
          enc: { type: "puzzle", title: "Stuck in the Parade", goal: "Kuromi hit a woven piñata, and Miffy wouldn't let go! Every word unwinds one coil of thread.", done: "Free!", pool: "tapestry", music: "mischief" },
          start: [["kuromi", "I've always wanted to hit one of those. Just one hit."], ["isla", "Kuromi, no."], ["kuromi", "HEY! LET GO! I'm the PRESIDENT OF THE EVIL CLUB!"], ["miffy", "I have you."], ["kuromi", "I don't need your HELP!"], ["miffy", "All right."], ["isla", "Miffy, let go, you'll get caught too!"], ["miffy", "No. I will not let go."]],
          after: [["kuromi", "You didn't let go. You could have gotten stuck forever. In a turkey parade."], ["miffy", "You are my frenemy. And frenemies do not let go of each other."], ["kuromi", "Don't tell anyone I'm hugging you. And I still don't like you."], ["miffy", "I know."], ["george", "That was the most beautiful, disgusting thing I have ever seen."]] },
        { team: ["manya", "hermione", "luna", "kuromi", "miffy", "baku", "george", "shoemi", "zero", "dovewing", "lionblaze", "squirrelflight"],
          enc: { type: "battle", title: "The Gray Guards Attack", foe: "The Battalion", goal: "Dozens of guards, in perfect rows. Every word, a different friend does what they do best!", done: "A very strange battle!", pool: "tapestry", music: "guards",
            assists: ["lionblaze", "hermione", "zero", "baku", "george", "shoemi", "kuromi", "miffy", "squirrelflight", "luna"],
            moves: ["Lionblaze swipes!", "Lumos Maxima!", "The Zero unravels!", "SLURP! (sorry)", "I AM GEORGE! FEAR ME! (squeak)", "WHEEEEE! Bounce!", "Mustache attack!", "Miffy is very calm. The guard relaxes.", "ThunderClan, battle positions!", "That one just wants to go home."] },
          start: [["jayfeather", "Gray guards. Lots of them. They smell like dust and old cobwebs."], ["squirrelflight", "ThunderClan! Battle positions!"], ["george", "I AM GEORGE THE TERRIBLE! FEAR ME!"], ["lionblaze", "That was a squeak, George."], ["george", "A TERRIFYING squeak."]],
          after: [["george", "HA! I was evil!"], ["lionblaze", "You were a distraction. A very good one."], ["george", "I'll take it."], ["shoemi", "THAT WAS THE BEST GAME EVER!"]] },
        { team: ["manya", "hermione", "luna", "kuromi", "miffy", "baku", "george", "shoemi", "zero", "dovewing", "lionblaze", "squirrelflight", "bilbo"], gate: true, cine: "bilbo", kind: "knot",
          enc: { type: "puzzle", title: "Katie in the Picture", goal: "Katie is being woven into her old office. Last in, first out: tap the loop with the biggest number, then spell to untie it!", done: "Katie blinks!", pool: "snow", music: "woven" },
          start: [["manya", "Katie!"], ["isla", "Don't touch the threads! Let the Zero go first."], ["zero", "She has been here too long. The threads are thick. We need to untie them too. The way you untied the knots before."], ["isla", "Last in, first out. Manya, you know how."]],
          after: [["kuromi", "YOU ARE KATHERINE JOHNSON AND YOU ARE THE BEST!"], ["miffy", "You are Katherine Johnson. And you love to count."], ["katie", "...Manya? I was counting as hard as I could. And then I forgot what number came next. And then I forgot... me."], ["katie", "Four thousand and ninety-nine. And... four thousand and one hundred. There. I finished."], ["kuromi", "It was the yelling that did it. My yelling. Definitely."], ["miffy", "All right."]] },
      ],
      end: ["loom"], hat: "laurel",
    },
    // ===================================================================== 8. DECEMBER 8th (Part 10)
    {
      id: "gym", num: 8, name: "December 8th", blurb: "The day of the Bee. The day of the great wave.", part: "Part 10",
      letters: "WORDS", color: "#ffe68a", music: "bee", finale: true,
      arrive: [
        ["kuromi", "She remembered me again. She made me a pancake. And she spelled my name right."],
        ["george", "She made ME a pancake? George the Terrible? The most evil dragon in all the land?"],
        ["isla", "Eat your pancake, George."],
        ["katie", "Sixty-seven minutes until the wave. The cats are in the rafters. The Zero is by the back wall. A zero is very easy to overlook."],
        ["bilbo", "I popped in without a ticket, by complete accident, and decided to stay. Is that popcorn? Splendid."],
      ],
      gotAll: [["isla", "W-O-R-D-S."], ["kuromi", "Isla. Your practice word is seventy. Then it's the real Bee. You're SO ready."]],
      notYet: [["kuromi", "The real Bee starts at 2:30! The loose letters first, go go go!"]],
      stages: [
        { team: ["manya", "katie", "kuromi", "miffy", "baku", "george", "shoemi", "zero", "bilbo", "hermione", "luna"],
          enc: { type: "battle", title: "The Great Wave", foe: "The Tangler's Great Thread", goal: "The thread is lifting Isla toward the loom! Every word, another friend grabs on and pulls her down.", done: "...", music: "guards",
            assists: ["kuromi", "miffy", "manya", "katie", "george", "lionblaze", "hermione", "baku", "shoemi", "bilbo"],
            moves: ["Kuromi grabs her left foot!", "Miffy grabs her right foot!", "Manya grabs her hand!", "Katie grabs her other hand!", "George grabs her sweater!", "Lionblaze grabs her shoes!", "Protego!", "SLURP! Sorry! Mondays!", "WHEEEE! Bounce!", "Not one step closer! I've faced a dragon!"] },
          start: [["tangler", "Hello, little Keeper. I told you I would be waiting."], ["kuromi", "ISLA!"], ["isla", "ZERO! The thread!"], ["zero", "It's too strong. It's woven from every world. From you. I can't make it nothing. Because it isn't nothing."], ["kuromi", "Then we PULL. Everybody, spell and grab on!"]],
          after: [["george", "I didn't mean to help! I was trying to be EVIL!"], ["isla", "I know! That's why it worked!"], ["katie", "It's too strong. We can't hold on much longer!"],
            ["?", "Isla looks at the Tangler, holding the thread with all its arms. Shaking. Afraid. What should she do?", [
              ["Pull harder", [["isla", "PULL!"], ["zero", "It only holds tighter, Isla. It's so afraid of letting go."]], false],
              ["Tell everyone to let go", [["isla", "Let go. Everybody. Please. Let go of me."], ["kuromi", "WHAT?"], ["isla", "Trust me."], ["kuromi", "...Okay."]], true]]]] },
        { team: ["manya", "katie", "kuromi", "miffy", "baku", "george", "shoemi", "zero", "bilbo", "hermione", "luna"], cine: "nextto", chain: true, kind: "knot",
          enc: { type: "puzzle", title: "The Last Knot", goal: "The Tangler calls the knots in reverse order. Tap the loop with the biggest number, then spell to untie it!", done: "Only one knot left.", pool: "gym", music: "tangled" },
          start: [["tangler", "The web. I can't hold it anymore. I don't want to hold it anymore. But I don't know how to let them go."], ["isla", "Last in, first out. If we untie this one, the whole web comes loose."], ["tangler", "I tied them. I know the order. Every single one."], ["zero", "Then we do it together."]],
          after: [["isla", "Do you want to do it? It's yours. You tied it."], ["tangler", "I'm sorry. For everything."], ["isla", "I know. It's okay."]] },
        { team: [], cine: "goinghome", gate: true, bee: true,
          enc: { type: "puzzle", title: "The Spelling Bee", goal: "December 8th. The real Bee. Ten rounds. Just spell, calm and completely yourself.", done: "Every word, spelled!", music: "bee", mix: { one: 0, two: 30, three: 70 } },
          start: [["mk", "This year, every single speller gets a certificate, just for being brave enough to stand up there."], ["judge", "Our first speller is Isla."], ["isla", "(Win or lose. We love you.)"]],
          after: [["judge", "Correct."], ["mom", "That's our girl!"], ["isla", "Bildungsroman. A story about a young person growing up, and learning who they are."]] },
      ],
      end: ["final"], hat: "bee",
    },
  ];

  // the storybook captions under each cutscene shot
  var CINE = {
    intro: [
      "It was the Sunday before Thanksgiving, and Isla's house smelled like cinnamon. The all-school Spelling Bee was on December 8th. Fifteen days away. She had counted.",
      "\"Three Bee words. The hard ones,\" said Mom. \"Your first word is arachnid.\" \"A-R-A-C-H-N-I-D,\" said Isla. \"Anything with eight legs.\"",
      "Last year, when she was only in 2nd grade, Isla had been the runner-up. Second place in the whole school! This year, she was ready.",
      "Then Mom's phone buzzed. \"That's strange. The weather app says there's a torrential snowstorm in Scottsdale.\" The sun was shining. It was seventy-two degrees.",
      "But on the front lawn, a single snowflake was drifting down out of the clear blue sky. Then another. They fell on one small patch of grass, and they didn't melt.",
      "On Monday, the weird things got weirder. Horse-drawn carriages on Scottsdale Road. A puddle of seawater with a starfish in it, outside the library.",
      "And at the end of the hallway: a small white figure in a black jester's hood, with a bright pink skull. She drew a mustache on the Spelling Bee poster.",
      "It was Kuromi. A cartoon. From Isla's stickers. Kuromi turned, looked straight at Isla, and winked. Isla had never been late to class in her whole life. She ran after her.",
    ],
    lab: [
      "The science lab was full of a thin, pale haze that smelled like butane and hot metal. A bottle of glycerin had tipped over on the counter.",
      "In the middle of the room stood a woman in a long black dress, holding a glass tube with a soft, ghostly, blue-green glow. \"Qui êtes-vous? Where is my laboratory?\"",
      "\"You're Marie Curie,\" Isla whispered. \"It's not the year you think it is.\" \"Interesting,\" said Marie. \"A very interesting phenomenon.\"",
      "\"Is it a glowstick?\" asked Kuromi. \"It is not bioluminescence, little rabbit.\" \"Madame Curie,\" said Isla carefully, \"could you put that in the lead box? Please?\"",
      "\"Third observation,\" muttered Marie, writing in her notebook. \"The rabbit is eating my pencil eraser.\" \"Is it appetizing?\" \"No. It's terrible. Do you have another one?\"",
      "On the way to the basement, Isla heard chalk. Clicking and scratching on a chalkboard. Fast. Very fast.",
    ],
    weaver: [
      "At lunch, a small round man with very hairy bare feet sat at the end of the third-grade table, eating everybody's lunch. Quiche. Prosciutto. A chocolate éclair.",
      "\"Bilbo Baggins, at your service. Of Bag End. And this! I have never seen anything so beautiful in all my life.\" \"It's a French pastry.\" \"Marvelous.\"",
      "\"Just before I was pulled away, I saw a shadow. A tall, thin shadow, with many long arms, sitting at an enormous loom. And one of the threads... was me.\"",
      "Bilbo began to shimmer. \"Oh dear. I'm being pulled again.\" He stuffed two pastries into his pocket. \"For the road. Beware the weaver. Don't let it tie the last knot.\" Pop.",
      "Katherine drew a curve: one strange thing every few hours, then every hour, then every few minutes. \"My best approximation: fifteen days.\" December 8th. The Bee. \"Well,\" said Kuromi. \"That's rude.\"",
      "That night, at midnight, Isla heard a sound outside her window. Click. Click. Click. Like knitting needles. Like a thousand tiny claws.",
      "The sky was full of threads. Millions of them, glowing gold and silver and blue, knotted into a web of light. And in the middle, a tall shadow with far too many arms.",
      "Hello, little Keeper. I want to give you everything. Every time, every world, woven into one endless now. You will help me, whether you want to or not. Call me... the Tangler.",
    ],
    wave: [
      "There was a flash of blinding blue light. Isla could see Marie and Katherine flickering inside the wave, like pictures in a flip book. Old. Young. Younger.",
      "The wave rolled on, over the rocks, over Isla's head. For one second she felt five years old, then twelve, then eight again. Then it was gone.",
      "There, lying in a heap of clothes far too big for them, were two little girls. \"Mon Dieu,\" whispered the first. \"I am... small.\"",
      "\"I'm eight years old again,\" said the second. \"I counted the rings on that tree stump as the wave went by. Also, I recognize my own knees.\"",
      "\"Ha! You're tiny! You're so TINY!\" Kuromi rolled on the ground. \"You are a very rude rabbit,\" said little Marie. \"I'm not a rabbit!\" \"You smell like one,\" said Jayfeather.",
      "Hermione waved her wand with great finesse, and the giant dresses shrank: navy blue for Marie, bright yellow for Katherine. \"Very modish,\" said Luna. \"In 1875.\"",
    ],
    wrist: [
      "They ran, through the tightening branches, all the way to the birch door. Lionblaze slammed it shut. \"Where are you two going to sleep?\" asked Isla.",
      "\"At Hogwarts,\" said Hermione. \"And if anyone asks,\" said Luna, \"you can be Manya and Katie.\" \"Manya is what my family called me when I was small. How did you know?\" Luna just smiled.",
      "\"There is a Latin phrase, spes phthisica,\" said Manya. \"A burst of hope at the very end. But I don't think this is the end. I think this is just hope.\" \"Plain old hope,\" said Katie. \"My favorite kind.\"",
      "That night, Kuromi snored in the sock drawer with a sock over her face. And Isla noticed a faint glow on her wrist.",
      "Tied around it, thin as a hair, was a glowing thread. Silver and gold. It wouldn't come off. And very gently, it was pulling. Toward the window. Toward the sky.",
      "There you are, little Keeper. I have you now. One thread at a time. Twelve days.",
    ],
    pulled: [
      "One moment, Isla was sitting on the rug in Professor McGonagall's study, with her friends all around her. The next, the thread on her wrist gave a huge, violent yank.",
      "The study vanished, and the world went white. When she could see again, everything around her was made of thread. The grass was stitches. The sky was cerulean yarn.",
      "It was Legoland. Woven Legoland, from last summer. And at the bottom of the log ride sat her family, laughing in the middle of some wonderful joke. Stitched in place. Forever.",
    ],
    tail: [
      "On Thanksgiving morning, Isla woke up to an outraged scream. \"WHAT IS THIS THING ON MY TAIL? I'M BEING FISHED! LIKE A TROUT!\"",
      "Tied around Kuromi's tail was a glowing thread. And just as Aunt Rach arrived with a quiche, Kuromi vanished in a puff of glitter.",
      "One minute later: pop. A golden Egyptian headdress. \"A pharaoh tried to make me his royal pet. I bit him. Also, they have really good dates.\"",
      "Two minutes: pop. Covered in goo. \"Dinosaur. A big one. It sneezed on me.\" Four minutes: pop. Flying goggles. \"I flew a plane. Only upside down.\"",
      "Eight minutes: pop. An imperial purple robe and a crown of golden leaves. \"Rome was fun.\" One, two, four, eight. Isla's math brain tingled. Every trip was twice as long.",
      "\"It's doubling,\" said Katie, at the Hogwarts Thanksgiving feast. \"Sixteen, thirty-two, sixty-four... after twenty trips, almost two years. We have to catch her. Fast.\"",
    ],
    baku: [
      "Dinner was wonderful. Kuromi only did three pranks. She swapped the salt and the sugar. And she drew a tiny mustache on Dad's mashed potatoes, with gravy.",
      "\"Huh,\" said Dad. \"My potatoes have a mustache.\" \"The ghost again,\" said Mom. \"I think it's a very handsome mustache,\" said Dad, and ate it.",
      "That night, Isla heard a whistling sound. Something falling from very high up. WHEEEEE... SPLOOSH. Right into the leftover cranberry sauce.",
      "A small round purple creature with bat wings and a long droopy nose. \"BAKU?!\" \"Kuromi! I've been EVERYWHERE! A pirate ship! A volcano! A subscription box of socks!\"",
      "\"And the big spooky thing with lots of arms said to tell you: 'She was very clever today. But next time, I'll pull all my threads at once.'\" He sniffled. \"Sorry.\"",
    ],
    knot: [
      "The last loop came free. The giant knot unraveled all at once, and millions of threads shot up into the sky like fireworks.",
      "The Viking longship faded out of the splash fountain. The mammoth dropped the scarf. One Roman soldier grabbed a slice of pizza on the way out.",
      "Then Mom came hurrying across the plaza, and stopped. She was looking down at Kuromi. Kuromi looked up at her. \"...Hello.\"",
      "\"Isla. Is this... the ghost?\" \"Yeah. Her name is Kuromi. She's been living in my sock drawer.\" \"Did you put mayonnaise in my apple pie?\" \"Yes. Sorry. I thought it was sugar.\"",
      "Mom laughed so hard she had to sit down on the edge of the fountain. \"Do you like waffles?\" \"I LOVE waffles.\" \"Then I'll make waffles tomorrow.\"",
      "In the dressing room, Katie stopped. Her hands were fading, like a photograph left out in the sun. And very faint, a crackling voice: \"Get the girl to check the numbers.\"",
    ],
    notebook: [
      "Ms. K's assignment: write a story about an unusual hero. Isla chewed her pencil, smiled, and wrote: Once upon a time, there was a shoe named Shoe-mi.",
      "Shoe-mi was a purple sneaker with googly eyes, and she BOUNCED. She believed absolutely anything could go in soup. A beetle! A saxophone! Grandma's reading glasses!",
      "Her best friend was a very small dragon named George, who was certain he was EVIL. But whenever he tried, he helped somebody by accident.",
      "He tried to burn down the village, and lit every candle just in time for a wedding. \"NO! That was supposed to be EVIL!\" \"George,\" whispered Kuromi, \"is my HERO.\"",
      "Then the words on the page began to glow. Silver, like moonlight on water. And on Isla's wrist, her thread was glowing too.",
      "Every single word lifted off the page, spinning, like snowflakes falling upward. Shoe-mi. George. Soup. Beetle. And from the back of the notebook, her Bee words too.",
    ],
    visitors: [
      "When Isla opened her eyes, the room was quiet. And standing on her rug were two creatures she had made up, a couple of hours ago, with a pencil.",
      "\"HI! I'M SHOE-MI! I LOVE YOU! YOU'RE THE ONE WHO WROTE ME! YOU HAVE PENCIL ON YOUR FINGERS! DO YOU HAVE ANY SOUP?\"",
      "\"I AM GEORGE! GEORGE THE TERRIBLE! THE MOST EVIL DRAGON IN ALL THE LAND! TREMBLE BEFORE ME, PUNY HUMAN!\" Nobody trembled. \"Hi, George.\"",
      "George breathed a tiny puff of fire. It hit Isla's cold cocoa, which was suddenly perfectly warm again. \"NO! That was supposed to be EVIL!\" \"Thank you, George.\"",
      "Kuromi held out her paw. \"I'm Kuromi. I'm also extremely evil. Maybe we can be evil together.\" George stared at her hood. \"You have a skull. On your head. It's the coolest thing I've ever seen.\"",
      "\"SOUP'S READY!\" shouted Shoe-mi, holding Isla's pencil cup: a pencil, a marble, three paperclips, a sock and Isla's toothbrush. \"It's made with generosity!\"",
    ],
    evilclub: [
      "The Evil Club's first evil deed: George stole Mom's car keys and hid them under the couch cushions. Where he found her earring. Lost a month ago. \"No. No, no, no.\"",
      "The second: George swooped at a family of quail, who ran straight through the fence, away from the neighbor's sneaking calico cat. \"I saved them,\" said George. \"Again.\"",
      "The third: burn the old Halloween pumpkin to ashes! His tiny fire lit the candle inside, and it glowed. \"Oh, how pretty! Who lit the jack-o'-lantern?\" said Mom. George put his head in his claws.",
      "The fourth: draw a mustache on sleeping Dad. But Dad was having a nightmare about giant spiders. Baku slurped it up. \"Sorry. The spiders tasted like popcorn.\"",
      "Kuromi slowly put the cap back on her marker. \"Maybe we'll draw the mustache later.\" \"That,\" said George, \"is the least evil club I have ever been in.\"",
    ],
    netfall: [
      "Above Hogwarts, the gray winter sky filled with threads. Millions of them, weaving themselves together faster than anyone could follow. The sky was turning into a web.",
      "And the web was coming down. \"Back inside! Everyone! Now!\" The threads curled in under the doors like smoke, and began to climb the walls.",
      "\"Rendezvous at the Arithmancy Door!\" They tumbled through, into the basement of BASIS Scottsdale. For a second, Isla felt a flood of relief.",
      "Then she looked up. The threads had followed them. Every door was sealed. Diffindo, nothing. Incendio, nothing. They were trapped.",
    ],
    nothing: [
      "Then everything went very, very quiet. In the middle of the web, right in front of the sixth door, there was a hole. Perfectly round. Perfectly dark.",
      "Wherever the threads came near it, they simply weren't there anymore. \"No!\" hissed the Tangler. \"What are you? You are not in my web! You are not ANYTHING!\"",
      "And from inside the dark circle came a voice, low and round, like a hum. \"Hello, Isla.\" Only what was never woven can cut the thread. The answer is nothing at all.",
      "\"You told me once that I was something. That I just needed someone to stand next to. So I came to stand next to you.\" Isla hugged it. It felt like hugging a quiet summer night.",
      "George crept up, eyes shining. \"Are you the Zero that ate all the numbers? You are the most EVIL thing I have ever heard of. You are my HERO.\" The Zero laughed.",
      "\"Being evil was the loneliest thing I ever did. Do you know what made me stop? A friend.\" \"That's the worst secret I've ever heard,\" said George. But he sat down next to it, and stayed.",
      "Kuromi drew a very small, very modish mustache on the edge of the blue circle. \"Welcome to the Evil Club.\" \"I've never had a mustache before,\" said the Zero. \"I look very distinguished.\"",
    ],
    miffy: [
      "On Monday, in the reading corner, sat a little white rabbit with two long ears, a little X for a mouth, and a plain orange dress. \"Hello. I am Miffy. I came out of my book.\"",
      "The two white rabbits looked at each other. \"You are a rabbit too,\" said Miffy. \"I,\" said Kuromi, \"am NOT a rabbit.\" \"All right,\" said Miffy. \"I think we will be friends.\" \"We will not.\"",
      "Contest one: who runs the fastest. Kuromi took ten seconds. Miffy took five minutes, because she stopped to look at a flower. \"Did you see the flower?\" Kuromi stomped off to look. It was very pretty.",
      "Contest two: the best prank. Kuromi tied a fifth grader to the turkey float. Miffy sat with a lonely first grader until two friends asked her to play. \"That was not a prank.\" \"No. But she is happy now.\"",
      "That night, they invented the first nice prank: a trail of paper rabbit footprints to Dad's favorite peach pie. FOR THE BEST DAD. LOVE, THE GHOSTS. \"My whole life is a lie,\" said Kuromi. \"Did you like it?\" \"...A little.\"",
    ],
    taken: [
      "Late that night, Dovewing and Ivypool scratched at Isla's window. \"The Tangler was talking to itself. It said: 'First, I will take the one who counts.'\"",
      "They ran through the dark, to the school, to the basement, through the Arithmancy Door, up to the little tower room. Manya sat up in bed. \"Isla? What...\"",
      "Katie's bed was empty. On the nightstand, her notebook, full of numbers. The last line wasn't numbers at all: I'm counting as hard as I",
      "Miffy climbed onto the bed and sat close to Manya, being calm and soft. And Kuromi sat in her lap, and didn't make a single joke. \"The Tangler took her. So we take her back.\"",
      "Then Dovewing went perfectly still. \"Far away. Farther than anything I've ever heard. A little girl's voice. And she's counting.\" One thousand and one. One thousand and two.",
    ],
    bilbo: [
      "In a woven scene of a cozy round room with a green door, someone was sitting by the fire. \"Mr. Baggins!\" He was frozen. And his legs had already turned into thread.",
      "The Zero drifted close, and the threads loosened. Bilbo blinked. \"Oh! My tea's gone stone cold. I couldn't even blink. All I could think about was second breakfast.\"",
      "\"WANT SOME SOUP? IT HAS HADDOCK! AND A CRACKER! AND A BEETLE!\" Being a polite hobbit, he took a very small spoonful. \"That is the most... interesting... soup I have ever eaten.\"",
      "\"I saw the Tangler weave me in. It was humming, like a lullaby. A sad one. It didn't seem wicked, exactly. It seemed... afraid.\"",
    ],
    loom: [
      "The tapestry began to ripple, and the scenes slid apart like curtains. Behind them was a loom, bigger than a castle. And at it, hunched in a ragged gray cloak, the Tangler.",
      "You took her. You took the one who counts. \"She doesn't belong in a picture. She belongs in her own life, where she can grow up and change things.\"",
      "Change is how things end. Every person you love will someday say goodbye. I have watched it for longer than you can imagine. I could not bear it anymore.",
      "\"Endings are sad,\" said Isla. \"But they're also how new things start.\" On the day of your Bee, whispered the Tangler, fading. When the great wave comes. I will be waiting.",
      "Back at Ottoline's cottage, Manya set down her spoon. \"The great wave. If we stand in it on purpose, Katie and I, thinking hard about who we are... I think it could carry us home. Grown up.\"",
      "\"For good?\" \"Yes. My work is not finished. And someday, a little girl in Scottsdale reads about us in a library book.\" \"That's what happened,\" said Isla. \"Then it must happen again.\"",
      "\"That's the hardest part of being a Keeper,\" said Ottoline, holding her close. \"Opening doors for people. Even when it means they have to walk through them and leave.\"",
      "On the morning of December 8th, there were five extra plates on the kitchen table, with five cards in Mom's handwriting. KUROMI. BAKU. MIFFY. GEORGE. SHOE-MI. \"Win or lose,\" said Mom. \"We love you.\"",
    ],
    nextto: [
      "Isla floated up, through the unraveling ceiling, all the way to the loom. You came, whispered the Tangler. You came on your own.",
      "\"What you need,\" said Isla gently, \"is a friend. You've been alone at this loom for a really long time, watching everything end. All by yourself.\"",
      "\"A zero by itself is nothing. But a zero next to a one makes ten. And a scared weaver next to a friend... maybe that makes something new too.\"",
      "Nobody has ever offered to stand next to me. \"I'm offering.\" Slowly, very slowly, the Tangler reached out one long gray hand. And took hers.",
      "A thread of gold appeared at the hem of its cloak. Then blue. Then green, then red, then purple, until the Tangler was wrapped in every color in every world. Oh. This is... warm.",
    ],
    goinghome: [
      "The great wave was still rolling. \"Katie,\" said Manya quietly. \"It's time.\" \"I don't want to go.\" \"But somebody has to check the numbers.\"",
      "Manya leaned close. \"What was it you wanted to tell me? About the lead box?\" \"Keep the radium in it. Don't carry it in your pocket. Please.\" \"I will remember. I promise.\"",
      "Katie counted. Manya named the elements. Hydrogen. Helium. Lithium. They stepped into the wave, flickering like a flip book. Eight. Ten. Fifteen. Twenty. Thirty.",
      "Just before it rolled out through the wall, they turned around. Marie Curie raised one hand. Katherine Johnson gave a little wave. Then they were gone.",
      "The Tangler would live in the space between, with Ottoline and the Zero, weaving blankets and scarves. \"Not to hold things. Just to remember them.\" \"I'll make you soup,\" said the Zero. \"WITH A BEETLE.\"",
      "Jayfeather sniffed her once. \"You smell like courage. And pancakes. Don't make it weird.\" Bilbo shook her hand very formally, his pockets full of popcorn. \"For the road.\"",
      "Then the hardest goodbye. \"You're going.\" \"Yes.\" \"Fine. Good. Whatever.\" Then Kuromi threw herself at Miffy. \"You're the worst frenemy ever. I'm going to miss you SO much.\" \"Any time someone reads my book, I will be there.\"",
      "\"I'll come back,\" said Kuromi at the door to Mariland. \"Whenever you need someone to put mayonnaise in a pie. Thanks for seeing me. When nobody else could.\" \"Always.\" \"Sorry! Thank you! Sorry!\" said Baku.",
      "\"Can I still be evil? Just a little?\" asked George. \"You can try as much as you want. But you'll always end up helping people.\" George and Shoe-mi glowed, and floated down onto the page as words.",
    ],
    final: [
      "In the back row, on Katie's empty chair, was a sheet of paper covered in numbers. At the bottom it said: 4,101. Still counting. Good luck, Isla. Love, Katie.",
      "High in the rafters, a pair of green eyes gleamed, and a dark ginger tail flicked once, as if to say you've got this. By the back wall, a blue circle with a tiny mustache, next to a cloak of every color.",
      "Her notebook glowed faintly silver. Dear Isla, good luck at the Bee. I hope it is very EVIL. I mean very good. Your friend, George. P.S. Shoe-mi made you good-luck soup. It has your lucky pencil in it.",
      "Isla felt calm. Not nervous. Not scared. Whatever happened at that microphone, it wouldn't change who she was. A Keeper. A friend. And a really good speller.",
    ],
  };

  // the order cutscenes appear in the Story Scenes list
  var SCENES = [["intro", "Fifteen Days to the Bee"], ["lab", "The Woman in the Black Dress"], ["weaver", "The Weaver"], ["wave", "The Time Wave"], ["wrist", "The Thread on Isla's Wrist"],
    ["pulled", "The Tapestry"], ["tail", "Kuromi Goes Everywhere"], ["baku", "Baku!"], ["knot", "The Most Famous Rabbit in Scottsdale"], ["notebook", "Isla Writes a Story"],
    ["visitors", "Unexpected Visitors"], ["evilclub", "The Evil Club Strikes"], ["netfall", "The Web Closes In"], ["nothing", "Something That Isn't There"], ["miffy", "Two White Rabbits"],
    ["taken", "The Sound of Counting"], ["bilbo", "A Hobbit in a Frame"], ["loom", "The Weaver at the Loom"], ["nextto", "Standing Next to It"], ["goinghome", "Goodbyes and Beginnings"], ["final", "The Last Word"]];

  // Kuromi's catches in the Great Hall: clues, and where she really lands
  var CATCH = [
    { at: "pie", clues: [["luna", "The thread is getting fat. Over something orange."], ["dovewing", "I hear a rushing sound. At the Gryffindor end!"], ["jayfeather", "I smell pumpkin. And bananas. And trouble."]] },
    { at: "eclairs", clues: [["luna", "It's drifting toward the teachers' table."], ["dovewing", "It sounds like it's landing on something soft and creamy."], ["jayfeather", "Not the turkey. I'd know. Something with chocolate on top."]] },
    { at: "gravy", clues: [["luna", "Oh dear. It can't make up its mind!"], ["dovewing", "A splashy sound. Something runny!"], ["jayfeather", "Brown and buttery. Not sweet."], ["squirrelflight", "Not the sweet potatoes, they're on the brazier."]] },
  ];
  var TRIPS = ["Egypt: a pharaoh's golden headdress", "A dinosaur sneeze. Lots of goo.", "An old biplane, flying upside down", "Rome, in an imperial purple robe", "A jazz club in New Orleans, with a saxophone", "The MOON, with a little flag", "Back! Sticky, but back!", "A Viking longship", "A woolly mammoth's scarf sale", "Free! No more trips!"];

  return { WORLDS: WORLDS, NAMES: NAMES, COLORS: COLORS, CHEERS: CHEERS, CLUES: CLUES, POOLS: POOLS, CINE: CINE, SCENES: SCENES, CATCH: CATCH, TRIPS: TRIPS };
})();

// Spelling-bee words, wherever they turn up in the story (dialog and cutscene
// captions), are shown bigger, bold and in colour, just like in the books.
window.beeHTML = (function () {
  var one = {}, multi = [];
  [].concat(TIERS.one, TIERS.two, TIERS.three).forEach(function (w) {
    w = w.toLowerCase().trim();
    if (/\s/.test(w)) multi.push(w); else one[w] = true;
  });
  multi.sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  return function (text) {
    var s = esc(String(text)), marks = [];
    multi.forEach(function (ph) {
      var re = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + ph.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-zÀ-ÿ])", "gi");
      s = s.replace(re, function (m, pre, w) { marks.push(w); return pre + "\u0001" + (marks.length - 1) + "\u0002"; });
    });
    s = s.replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'\-]*/g, function (w) {
      var k = w.toLowerCase();
      if (one[k]) return '<span class="bee">' + w + "</span>";
      if (/'s$/.test(k) && one[k.slice(0, -2)]) return '<span class="bee">' + w.slice(0, -2) + "</span>" + w.slice(-2);
      return w;
    });
    return s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return '<span class="bee">' + marks[+i] + "</span>"; });
  };
})();
