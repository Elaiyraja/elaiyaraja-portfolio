
const chatButton = document.getElementById("chatButton");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");

chatButton.addEventListener("click", () => {
    chatBox.style.display = "block";
});

closeChat.addEventListener("click", () => {
    chatBox.style.display = "none";
});

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = type;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function portfolioAssistant(question) {

    const q = question.toLowerCase().trim();

    // Reject calculations and unrelated questions
    const unrelated = [
        /\b\d+\s*[\+\-*\/]\s*\d+\b/,
        /\b(weather|news|joke|recipe|translate|capital of)\b/
    ];

    if (unrelated.some(pattern => pattern.test(q))) {
        return "Sorry! I am Elaiyaraja's personal portfolio assistant. I can only answer questions about his portfolio, education, skills, projects and contact details.";
    }

    const topics = [
        "elaiyaraja", "portfolio", "about", "education",
        "college", "rvs", "student", "study", "year",
        "degree", "skill", "react", "javascript", "html",
        "css", "project", "projects", "work", "ai",
        "data science", "contact", "email", "phone",
        "linkedin", "github"
    ];

    if (!topics.some(topic => q.includes(topic))) {
        return "I can only answer questions about Elaiyaraja's portfolio. Please ask about his education, skills, projects or contact details.";
    }

    if (/email|phone|contact|linkedin|github/.test(q)) {
        return "Contact Elaiyaraja:\n\nEmail: rajadharshid@gmail.com\nPhone: +91 9342896834\nLinkedIn: linkedin.com/in/elaiyaraja-k-81a1ab32b\nGitHub: github.com/Elaiyaraja";
    }

    if (/project|projects|work/.test(q)) {
        return "Elaiyaraja's portfolio showcases AI Smart Complaint Management, SpamShield and React Web Applications. These are editable sample descriptions; ask him for the exact implementation details.";
    }

    if (/skill|react|javascript|html|css/.test(q)) {
        return "Elaiyaraja's listed skills include React JS, JavaScript, HTML, CSS, frontend development, and AI & Data Science.";
    }

    if (/college|rvs|education|student|study|year|degree/.test(q)) {
        return "Elaiyaraja is a third-year B.Tech Artificial Intelligence and Data Science student at RVS College of Engineering.";
    }

    if (/about|elaiyaraja|portfolio/.test(q)) {
        return "Elaiyaraja is a third-year B.Tech AI & Data Science student at RVS College of Engineering. He enjoys developing modern web applications using React.";
    }

    return "Please ask me something about Elaiyaraja's portfolio.";
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const question = userInput.value.trim();

    if (question === "") return;

    addMessage(question, "user");

    const answer = portfolioAssistant(question);

    userInput.value = "";

    setTimeout(() => {
        addMessage(answer, "bot");
    }, 300);
});
