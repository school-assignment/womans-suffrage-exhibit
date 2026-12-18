const events = [
    {
        year: "1848",
        title: "The Seneca Falls Convention",
        date: "July 19–20, 1848",
        description: "Organized by Elizabeth Cady Stanton and Lucretia Mott, the Seneca Falls Convention brought together activists to discuss women's rights.",
        significance: "The convention produced the Declaration of Sentiments, which demanded greater equality for women, including the right to vote."
    },
    {
        year: "1869",
        title: "Two Organizations Emerge",
        date: "1869",
        description: "The American Equal Rights movement split into two major organizations: the National Woman Suffrage Association and the American Woman Suffrage Association.",
        significance: "These organizations pursued different strategies to achieve women's voting rights."
    },
    {
        year: "1890",
        title: "A United Movement",
        date: "1890",
        description: "The two major suffrage organizations united to form the National American Woman Suffrage Association.",
        significance: "The merger helped create a stronger national organization for the suffrage movement."
    },
    {
        year: "1913",
        title: "The Washington Suffrage Parade",
        date: "March 3, 1913",
        description: "Thousands of women marched in Washington, D.C., demanding a constitutional amendment granting women the right to vote.",
        significance: "The parade brought national attention to the movement."
    },
    {
        year: "1919",
        title: "The 19th Amendment",
        date: "June 4, 1919",
        description: "Congress passed a constitutional amendment prohibiting the denial of voting rights on account of sex.",
        significance: "The amendment was sent to the states for ratification."
    },
    {
        year: "1920",
        title: "A Historic Victory",
        date: "August 18, 1920",
        description: "Tennessee became the 36th state to ratify the 19th Amendment.",
        significance: "The amendment became part of the Constitution on August 26, 1920. However, discriminatory barriers continued to prevent many women, especially women of color, from voting."
    }
];

const questions = [
    {
        question: "Where was the first major women's rights convention held in 1848?",
        answers: ["Boston", "Seneca Falls", "Washington, D.C."],
        correct: 1,
        explanation: "The Seneca Falls Convention took place in New York in July 1848."
    },
    {
        question: "Who helped organize the Seneca Falls Convention?",
        answers: ["Elizabeth Cady Stanton", "Abraham Lincoln", "Susan B. Anthony alone"],
        correct: 0,
        explanation: "Elizabeth Cady Stanton and Lucretia Mott were key organizers."
    },
    {
        question: "What did the 19th Amendment address?",
        answers: [
            "Women's property taxes",
            "Women's voting rights",
            "Women's right to attend college"
        ],
        correct: 1,
        explanation: "The 19th Amendment prohibited denying the right to vote on account of sex."
    },
    {
        question: "Which state supplied the final ratification needed in 1920?",
        answers: ["New York", "California", "Tennessee"],
        correct: 2,
        explanation: "Tennessee became the 36th state to ratify the amendment."
    }
];

let currentQuestion = 0;
let score = 0;

function beginExhibit() {
    document.querySelector(".intro").classList.add("hidden");
    document.getElementById("exhibit").classList.remove("hidden");

    loadTimeline();
    showQuestion();
}

function loadTimeline() {
    const timeline = document.getElementById("timeline");

    events.forEach((event, index) => {
        const button = document.createElement("button");

        button.textContent = event.year;
        button.className = "timeline-button";

        button.onclick = () => showEvent(index);

        timeline.appendChild(button);
    });

    showEvent(0);
}

function showEvent(index) {
    const event = events[index];
    const artifact = document.querySelector(".artifact");

artifact.style.animation = "none";
artifact.offsetHeight;
artifact.style.animation = "fadeIn 0.8s ease";

    document.getElementById("event-title").textContent =
        event.title;

    document.getElementById("event-date").textContent =
        event.date;

    document.getElementById("event-description").textContent =
        event.description;

    document.getElementById("event-significance").textContent =
        event.significance;

    document.querySelectorAll(".timeline-button").forEach(
        (button, i) => {
            button.classList.toggle("active", i === index);
        }
    );
}

function showQuestion() {
    const question = questions[currentQuestion];

    document.getElementById("question").textContent =
        question.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("next-question").classList.add("hidden");

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.onclick = () => checkAnswer(index);

        answers.appendChild(button);
    });
}

function checkAnswer(selected) {
    const question = questions[currentQuestion];

    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }

        if (index === selected && selected !== question.correct) {
            button.classList.add("wrong");
        }
    });

    if (selected === question.correct) {
        score++;

        document.getElementById("feedback").textContent =
            "Correct! " + question.explanation;
    } else {
        document.getElementById("feedback").textContent =
            "Not quite. " + question.explanation;
    }

    document.getElementById("next-question").classList.remove("hidden");

    if (currentQuestion === questions.length - 1) {
        document.getElementById("next-question").textContent =
            "View Results →";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= questions.length) {
        showResults();
        return;
    }

    document.getElementById("next-question").textContent =
        "Next Question →";

    showQuestion();
}

function showResults() {
    document.querySelector(".challenge").innerHTML = `
        <p class="eyebrow">EXHIBITION COMPLETE</p>
        <h2>Your Historical Knowledge</h2>
        <p>You answered ${score} out of ${questions.length} questions correctly.</p>
        <p>The struggle for voting rights changed American democracy,
        but the fight for equal access to the ballot continued.</p>
        <button onclick="location.reload()">Explore Again</button>
    `;
}