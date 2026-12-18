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
    // EASY
    {
        difficulty: "EASY",
        question: "What does the word suffrage mean?",
        answers: [
            "The right to vote",
            "The right to own land",
            "The right to protest"
        ],
        correct: 0,
        explanation: "Suffrage means the right to vote in political elections."
    },
    {
        difficulty: "EASY",
        question: "Where was the Seneca Falls Convention held?",
        answers: [
            "Washington, D.C.",
            "Seneca Falls, New York",
            "Boston, Massachusetts"
        ],
        correct: 1,
        explanation: "The convention took place in Seneca Falls, New York, in July 1848."
    },
    {
        difficulty: "EASY",
        question: "Who was Susan B. Anthony?",
        answers: [
            "A U.S. president",
            "A famous suffragist",
            "A Supreme Court justice"
        ],
        correct: 1,
        explanation: "Susan B. Anthony was a major leader in the women's suffrage movement."
    },
    {
        difficulty: "EASY",
        question: "What year was the 19th Amendment ratified?",
        answers: [
            "1848",
            "1913",
            "1920"
        ],
        correct: 2,
        explanation: "The 19th Amendment was ratified in 1920."
    },

    // MEDIUM
    {
        difficulty: "MEDIUM",
        question: "Who helped organize the Seneca Falls Convention?",
        answers: [
            "Elizabeth Cady Stanton and Lucretia Mott",
            "Susan B. Anthony and Alice Paul",
            "Abraham Lincoln and Frederick Douglass"
        ],
        correct: 0,
        explanation: "Elizabeth Cady Stanton and Lucretia Mott were important organizers of the 1848 convention."
    },
    {
        difficulty: "MEDIUM",
        question: "What document was produced at the Seneca Falls Convention?",
        answers: [
            "The Declaration of Independence",
            "The Declaration of Sentiments",
            "The Bill of Rights"
        ],
        correct: 1,
        explanation: "The Declaration of Sentiments called for greater equality for women, including voting rights."
    },
    {
        difficulty: "MEDIUM",
        question: "What happened during the 1913 Washington Suffrage Parade?",
        answers: [
            "Women marched to demand voting rights",
            "Congress immediately passed the 19th Amendment",
            "The president announced women's voting rights"
        ],
        correct: 0,
        explanation: "Thousands of women marched in Washington, D.C., to demand a constitutional amendment."
    },
    {
        difficulty: "MEDIUM",
        question: "Which state provided the final ratification needed for the 19th Amendment?",
        answers: [
            "New York",
            "California",
            "Tennessee"
        ],
        correct: 2,
        explanation: "Tennessee became the 36th state to ratify the amendment on August 18, 1920."
    },

    // HARD
    {
        difficulty: "HARD",
        question: "What did the 19th Amendment prohibit?",
        answers: [
            "All voting requirements",
            "Denying voting rights on account of sex",
            "Political parties from campaigning"
        ],
        correct: 1,
        explanation: "The amendment prohibited denying or restricting voting rights on account of sex."
    },
    {
        difficulty: "HARD",
        question: "Why didn't the 19th Amendment guarantee equal voting access for every woman?",
        answers: [
            "Women still had to serve in the military",
            "States could cancel all elections",
            "Racial discrimination and other barriers continued"
        ],
        correct: 2,
        explanation: "Discriminatory laws and practices, including poll taxes and literacy tests, continued to block many women, especially Black women, from voting."
    },
    {
        difficulty: "HARD",
        question: "What role did Alice Paul play in the suffrage movement?",
        answers: [
            "She organized demonstrations and protests for voting rights",
            "She became the first woman president",
            "She wrote the Declaration of Independence"
        ],
        correct: 0,
        explanation: "Alice Paul helped organize major protests and pushed for a constitutional amendment granting women voting rights."
    },
    {
        difficulty: "HARD",
        question: "Why was the women's suffrage movement important to American democracy?",
        answers: [
            "It eliminated every form of discrimination",
            "It expanded political participation and challenged inequality",
            "It ended the need for elections"
        ],
        correct: 1,
        explanation: "The movement expanded women's political participation and helped advance the struggle for equal rights, although discrimination continued."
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
    document.getElementById("progress-text").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

document.getElementById("progress-fill").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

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
    const percentage = Math.round((score / questions.length) * 100);

    let grade;
    let message;

    if (percentage >= 90) {
        grade = "A";
        message = "Outstanding! You're a suffrage history expert!";
    } else if (percentage >= 80) {
        grade = "B";
        message = "Great work! You know your history!";
    } else if (percentage >= 70) {
        grade = "C";
        message = "Good effort! You're getting there!";
    } else {
        grade = "D";
        message = "Keep learning! Every attempt makes you better!";
    }

    document.querySelector(".challenge").innerHTML = `
        <div class="results-screen">
            <p class="eyebrow">EXHIBITION COMPLETE</p>
            <h2>Your Historical Knowledge</h2>

            <div class="grade-circle">
                <span>${grade}</span>
            </div>

            <h3>${percentage}%</h3>
            <p>${score} out of ${questions.length} questions correct</p>

            <p class="result-message">${message}</p>

            <p>
                The struggle for voting rights changed American democracy,
                but the fight for equal access to the ballot continued.
            </p>

            <button onclick="location.reload()">Explore Again</button>
        </div>
    `;
if (percentage >= 90 && typeof confetti === "function") {
    confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.6 }
    });
}
}
