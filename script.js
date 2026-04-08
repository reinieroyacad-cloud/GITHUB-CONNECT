function showPage(pageId) {
    document.getElementById('register-page').style.display = 'none';
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
    const target = document.getElementById(pageId);
    target.style.display = (pageId === 'main-content') ? 'block' : 'flex';
}

function register() {
    const u = document.getElementById('reg-user').value;
    const p = document.getElementById('reg-pass').value;
    if(!u || !p) return alert("Fill up ka muna!");
    localStorage.setItem('user', u); localStorage.setItem('pass', p);
    alert("Registered! Login na."); showPage('login-page');
}

function login() {
    const u = document.getElementById('login-user').value;
    const p = document.getElementById('login-pass').value;
    if(u === localStorage.getItem('user') && p === localStorage.getItem('pass')) {
        showPage('main-content'); startTyping(); loadQuiz();
    } else { alert("Mali!"); }
}

function logout() { location.reload(); }

function startTyping() {
    const text = "Future IT Professional | Programming Student";
    let i = 0; const el = document.getElementById("typing");
    function type() { if(i < text.length) { el.innerHTML += text.charAt(i); i++; setTimeout(type, 100); } }
    type();
}

const quizData = [
    { q: "1. Ano ang HTML?", a: "HyperText Markup Language", opts: ["HyperText Markup Language", "High Language", "Style Sheet"] },
    { q: "2. Ano ang pang-style ng web?", a: "CSS", opts: ["Java", "CSS", "Python"] },
    { q: "3. Brain ng computer?", a: "CPU", opts: ["RAM", "Monitor", "CPU"] },
    { q: "4. Error sa program tawag ay?", a: "Bug", opts: ["Virus", "Bug", "Worm"] },
    { q: "5. Language para sa logic/interactive?", a: "JS", opts: ["HTML", "JS", "SQL"] }
];
let currQ = 0; let score = 0;

function loadQuiz() {
    const qBox = document.getElementById("options-container");
    const qData = quizData[currQ];
    document.getElementById("question-text").innerText = qData.q;
    qBox.innerHTML = "";
    qData.opts.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt; btn.onclick = () => { if(opt === qData.a) score++; currQ++; if(currQ < quizData.length) loadQuiz(); else showResult(); };
        qBox.appendChild(btn);
    });
}

function showResult() {
    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("result-container").style.display = "block";
    document.getElementById("score-text").innerText = `Score: ${score} / 5`;
}

function restartQuiz() { currQ = 0; score = 0; document.getElementById("quiz-container").style.display = "block"; loadQuiz(); }