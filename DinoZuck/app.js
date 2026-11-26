const QUESTION_POOL = [
    {
        q: "In a 2018 congressional hearing, Zuckerberg did something that fueled 'lizard person' memes forever. What was it?",
        choices: [
            "Drank a glass of water in an oddly slow, robotic way",
            "Blinked only twice during the entire hearing",
            "Refused to sit in a normal chair"
        ],
        correct: "Drank a glass of water in an oddly slow, robotic way",
        note: "Real moment — that slow, deliberate sip broke the internet."
    },
    {
        q: "What company did Zuckerberg actually found in his Harvard dorm room in 2004?",
        choices: ["Facebook", "MySpace", "Friendster"],
        correct: "Facebook",
        note: "Real fact — thefacebook.com started as a Harvard-only directory."
    },
    {
        q: "Dino-truthers have a theory for why Zuckerberg never seems to sweat on stage. What is it?",
        choices: [
            "He's secretly cold-blooded and regulates heat like a reptile",
            "He uses industrial-strength antiperspirant",
            "He pre-chills every room to 40°F"
        ],
        correct: "He's secretly cold-blooded and regulates heat like a reptile",
        note: "Not peer-reviewed. Or reviewed at all."
    },
    {
        q: "What is Meta, the company Facebook rebranded as in 2021, primarily built around?",
        choices: ["The metaverse / VR", "Cryptocurrency mining", "Space travel"],
        correct: "The metaverse / VR",
        note: "Real fact — Meta leans hard into VR/AR via its Quest headsets."
    },
    {
        q: "Conspiracy forums point to Zuckerberg's famously still posture in interviews as proof of what?",
        choices: [
            "He's basking to regulate body temperature, iguana-style",
            "He's meditating",
            "He forgot the camera was on"
        ],
        correct: "He's basking to regulate body temperature, iguana-style",
        note: "Reptiles do bask in the sun. Correlation is not causation. Probably."
    },
    {
        q: "Which martial art is Zuckerberg genuinely known for competing in?",
        choices: ["Brazilian Jiu-Jitsu", "Taekwondo", "Fencing"],
        correct: "Brazilian Jiu-Jitsu",
        note: "Real fact — he's competed in (and medaled at) BJJ tournaments."
    },
    {
        q: "Online theorists claim Zuckerberg's go-to snack is a dead giveaway of dinosaur ancestry. What is it?",
        choices: ["Live crickets, obviously", "Craft beer", "Kale smoothies"],
        correct: "Live crickets, obviously",
        note: "Zero evidence for this. We just think it's funny."
    },
    {
        q: "What real animal does Zuckerberg actually raise on his Hawaii ranch?",
        choices: ["Cattle (Wagyu beef)", "Ostriches", "Alligators"],
        correct: "Cattle (Wagyu beef)",
        note: "Real fact — he's talked publicly about raising his own beef."
    },
    {
        q: "If Zuckerberg really is a dinosaur, fans joke which species fits best?",
        choices: ["A Velociraptor in a gray t-shirt", "A Brontosaurus", "A Pterodactyl"],
        correct: "A Velociraptor in a gray t-shirt",
        note: "Pure fan theory. The gray t-shirt, however, is extremely real."
    },
    {
        q: "What is the name of the AI home assistant Zuckerberg built himself as a personal project?",
        choices: ["Jarvis", "Friday", "Hal"],
        correct: "Jarvis",
        note: "Real fact — inspired by Iron Man, built in 2016."
    },
    {
        q: "Some joke that Zuckerberg rarely blinks during interviews because of what?",
        choices: [
            "Dinosaurs' living relatives (birds) have a nictitating membrane instead of a normal blink",
            "He's just really focused",
            "Studio lights dry out his eyes"
        ],
        correct: "Dinosaurs' living relatives (birds) have a nictitating membrane instead of a normal blink",
        note: "Birds really do have that membrane. Make of that what you will."
    },
    {
        q: "What university did Zuckerberg drop out of to focus on Facebook?",
        choices: ["Harvard", "Yale", "MIT"],
        correct: "Harvard",
        note: "Real fact — he returned decades later for an honorary degree."
    },
    {
        q: "A viral theory claims Zuckerberg's famous gray t-shirts are hiding what?",
        choices: ["Scaly skin", "A cape", "A second monitor"],
        correct: "Scaly skin",
        note: "Entirely unproven. The t-shirts, though, are 100% real."
    },
    {
        q: "What sport does Zuckerberg genuinely enjoy that involves riding ocean waves?",
        choices: ["Foil surfing", "Water skiing", "Jet skiing"],
        correct: "Foil surfing",
        note: "Real fact — he's posted videos foil surfing while carrying a flag."
    },
    {
        q: "What's the leading 'dino-truther' explanation for why Zuckerberg loves VR headsets?",
        choices: [
            "Dinosaurs had small brains that needed extra visual stimulation",
            "He gets motion sick easily",
            "He likes avatars with no legs"
        ],
        correct: "Dinosaurs had small brains that needed extra visual stimulation",
        note: "Scientific nonsense. Legless VR avatars were briefly real, though."
    },
    {
        q: "What was the Facebook predecessor Zuckerberg built that let Harvard students rate classmates' looks?",
        choices: ["Facemash", "HotOrNot", "RateMyFace"],
        correct: "Facemash",
        note: "Real fact — Facemash (2003) got him in early trouble with Harvard."
    },
    {
        q: "If Zuckerberg laid an egg, where do conspiracy theorists joke he'd hide it?",
        choices: [
            "Inside a data center, for safekeeping",
            "In the metaverse",
            "Under his desk at Meta HQ"
        ],
        correct: "Inside a data center, for safekeeping",
        note: "There is, we must stress, no egg."
    },
    {
        q: "What was the 2010 movie about Facebook's founding (and Zuckerberg) called?",
        choices: ["The Social Network", "The Founder", "Startup.com"],
        correct: "The Social Network",
        note: "Real fact — dramatizes the lawsuits around Facebook's founding."
    },
    {
        q: "Why do some memes claim Zuckerberg could survive a meteor strike?",
        choices: [
            "Because dinosaurs didn't see the last one coming, and he's learned his lesson",
            "Because he owns a bunker",
            "Because Meta's servers are meteor-proof"
        ],
        correct: "Because dinosaurs didn't see the last one coming, and he's learned his lesson",
        note: "A joke about extinction-event prep. He has reportedly built a bunker, though."
    },
    {
        q: "What does Meta primarily make its money from?",
        choices: ["Advertising", "Hardware sales", "Subscriptions"],
        correct: "Advertising",
        note: "Real fact — ads across Facebook & Instagram remain the core business."
    },
    {
        q: "What's the running joke about why Zuckerberg always wears the same outfit?",
        choices: [
            "Reptiles don't feel the cold, so he never dresses for weather",
            "He only owns one shirt",
            "He's saving money on laundry"
        ],
        correct: "Reptiles don't feel the cold, so he never dresses for weather",
        note: "He's actually said it's to cut down on daily decisions — a very mammal move."
    },
    {
        q: "What year did Zuckerberg announce Facebook's rebrand to Meta?",
        choices: ["2021", "2019", "2023"],
        correct: "2021",
        note: "Real fact — announced at Facebook Connect in October 2021."
    },
    {
        q: "Dino-truthers claim Zuckerberg's favorite hearing-room move is secretly a defense mechanism. Which one?",
        choices: [
            "Staying perfectly still so predators (senators) can't spot him",
            "Puffing up like a frill-necked lizard",
            "Sprinting out of the room"
        ],
        correct: "Staying perfectly still so predators (senators) can't spot him",
        note: "A joke about 'freeze' responses. No senators were harmed."
    },
    {
        q: "What was Zuckerberg's role at Facebook when it was still just a Harvard-only site?",
        choices: [
            "Founder and sole site admin, running it himself",
            "Marketing intern",
            "He wasn't involved at launch"
        ],
        correct: "Founder and sole site admin, running it himself",
        note: "Real fact — he coded and ran it solo in the earliest days."
    },
    {
        q: "If dinosaurs really did evolve into tech CEOs, what would be their favorite meeting-room feature?",
        choices: ["A heat lamp for basking between meetings", "A whiteboard", "A snack bar"],
        correct: "A heat lamp for basking between meetings",
        note: "Purely speculative dino-biology humor."
    },
    {
        q: "Which real 2018 event sparked most of the 'is Zuckerberg human' memes?",
        choices: [
            "His Senate hearing testimony on Cambridge Analytica",
            "The 2012 Facebook IPO roadshow",
            "A 2015 product keynote"
        ],
        correct: "His Senate hearing testimony on Cambridge Analytica",
        note: "Real event — the hearings went viral for all the wrong reasons."
    },
    {
        q: "Which prehistoric trait do fans joke explains Zuckerberg's competitive streak in business?",
        choices: ["Apex predator instincts", "A sweet tooth", "Fear of the ocean"],
        correct: "Apex predator instincts",
        note: "Zero scientific basis. Fun to say, though."
    },
    {
        q: "What combat sport has Zuckerberg actually competed in and won medals at?",
        choices: [
            "BJJ tournaments (adult white/blue belt divisions)",
            "Olympic wrestling",
            "Professional boxing"
        ],
        correct: "BJJ tournaments (adult white/blue belt divisions)",
        note: "Real fact — multiple gold medals at regional BJJ tournaments."
    },
    {
        q: "What's the joke explanation for why Zuckerberg loves building things in the metaverse?",
        choices: [
            "Dinosaurs went extinct before they got one, and he's making up for it",
            "It's cheaper than real estate",
            "He likes avatars that don't age"
        ],
        correct: "Dinosaurs went extinct before they got one, and he's making up for it",
        note: "Entirely a joke. Meta's metaverse investment, though, is very real money."
    },
    {
        q: "What is the name of the charitable organization Zuckerberg founded with his wife Priscilla Chan?",
        choices: ["Chan Zuckerberg Initiative", "The Zuckerberg Foundation", "Priscilla's Promise"],
        correct: "Chan Zuckerberg Initiative",
        note: "Real fact — focused on science, education, and justice initiatives."
    }
];

const ROUND_SIZE = 5;
const BEST_KEY = "dinozuck-best-score";
const PLAYED_KEY = "dinozuck-played-count";

const progressEl = document.getElementById("progress");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const scoreEl = document.getElementById("stat-score");
const bestEl = document.getElementById("stat-best");
const playedEl = document.getElementById("stat-played");

const state = {
    round: [],
    index: 0,
    score: 0,
    answered: false
};

function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function loadBest() {
    const raw = localStorage.getItem(BEST_KEY);
    return raw ? parseInt(raw, 10) || 0 : 0;
}

function saveBest(score) {
    const best = Math.max(score, loadBest());
    localStorage.setItem(BEST_KEY, String(best));
    return best;
}

function loadPlayed() {
    const raw = localStorage.getItem(PLAYED_KEY);
    return raw ? parseInt(raw, 10) || 0 : 0;
}

function bumpPlayed() {
    const played = loadPlayed() + 1;
    localStorage.setItem(PLAYED_KEY, String(played));
    return played;
}

function startRound() {
    state.round = shuffle(QUESTION_POOL).slice(0, ROUND_SIZE);
    state.index = 0;
    state.score = 0;
    state.answered = false;
    scoreEl.textContent = "0";
    bestEl.textContent = String(loadBest());
    playedEl.textContent = String(loadPlayed());
    restartButton.classList.add("hidden");
    nextButton.classList.add("hidden");
    statusEl.classList.add("hidden");
    statusEl.classList.remove("correct", "wrong", "verdict");
    renderQuestion();
}

function renderQuestion() {
    const item = state.round[state.index];
    state.answered = false;
    progressEl.textContent = `Question ${state.index + 1} of ${ROUND_SIZE}`;
    questionTextEl.textContent = item.q;
    statusEl.classList.add("hidden");
    statusEl.classList.remove("correct", "wrong");
    nextButton.classList.add("hidden");

    const shuffledChoices = shuffle(item.choices);
    choicesEl.innerHTML = "";
    shuffledChoices.forEach((choiceText) => {
        const button = document.createElement("button");
        button.className = "choice-button";
        button.type = "button";
        button.textContent = choiceText;
        button.addEventListener("click", () => selectAnswer(choiceText, item));
        choicesEl.appendChild(button);
    });
}

function selectAnswer(choiceText, item) {
    if (state.answered) {
        return;
    }
    state.answered = true;

    const buttons = Array.from(choicesEl.querySelectorAll(".choice-button"));
    buttons.forEach((button) => {
        button.disabled = true;
        if (button.textContent === item.correct) {
            button.classList.add("correct");
        } else if (button.textContent === choiceText) {
            button.classList.add("wrong");
        }
    });

    const isCorrect = choiceText === item.correct;
    if (isCorrect) {
        state.score += 1;
        scoreEl.textContent = String(state.score);
    }

    statusEl.classList.remove("hidden");
    statusEl.classList.toggle("correct", isCorrect);
    statusEl.classList.toggle("wrong", !isCorrect);
    statusEl.innerHTML = `${isCorrect ? "Correct!" : "Nope!"}<span class="note">${item.note}</span>`;

    if (state.index + 1 < ROUND_SIZE) {
        nextButton.classList.remove("hidden");
    } else {
        showResults();
    }
}

function showResults() {
    const best = saveBest(state.score);
    const played = bumpPlayed();
    bestEl.textContent = String(best);
    playedEl.textContent = String(played);

    progressEl.textContent = "Round complete";
    questionTextEl.textContent = `You scored ${state.score} out of ${ROUND_SIZE}.`;
    choicesEl.innerHTML = "";

    let verdict;
    if (state.score <= 1) {
        verdict = "Verdict: probably human. Definitely not paying attention to the lizard evidence.";
    } else if (state.score <= 3) {
        verdict = "Verdict: suspicious. The eyelids never quite blink right.";
    } else {
        verdict = "Verdict: confirmed — part dinosaur, part Silicon Valley.";
    }

    statusEl.classList.remove("hidden", "correct", "wrong");
    statusEl.classList.add("verdict");
    statusEl.textContent = verdict;

    nextButton.classList.add("hidden");
    restartButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
    state.index += 1;
    renderQuestion();
});

restartButton.addEventListener("click", startRound);

startRound();
