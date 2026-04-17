const faq = [
  {
    question: "Who is Choukri ?",
    answer: "Choukri is a software engineer, graduated of the Faculty of Engineering of Djibouti."
  },
  {
    question: " What are Choukri's skills ?",
    answer: "She excels in programming languages such as html, css, javascript and in the implementations of websites."
  },
  {
    question: "What are choukri's projects ?",
    answer: "She has set up various projects on the languages she study to promote her skills and develop her knowledge of coding. For more information click en project."
  },
  {
    question: " How to contact Choukri ?",
    answer: "Our support is available for any opportunity. Contact via email: choukritaher123@gmail.com or by number: +253 77 29 88 15."
  }
];

function renderQuestions() {
  const wrap = document.getElementById('questions-wrap');
  wrap.innerHTML = `<p class="questions-label">Questions fréquentes</p>`;

  faq.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'q-btn';
    btn.textContent = item.question;
    btn.addEventListener('click', () => askQuestion(item.question, item.answer));
    wrap.appendChild(btn);
  });
}

function askQuestion(question, answer) {
  const messages = document.getElementById('chat-messages');
  const wrap = document.getElementById('questions-wrap');
  const backBtn = document.getElementById('back-btn');

  messages.innerHTML = '';
  wrap.style.display = 'none';
  backBtn.style.display = 'inline';

  const userMsg = document.createElement('p');
  userMsg.className = 'msg-user';
  userMsg.textContent = question;
  messages.appendChild(userMsg);

  const typing = document.createElement('p');
  typing.className = 'msg-bot';
  typing.textContent = '...';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  setTimeout(() => {
    typing.textContent = answer;
    messages.scrollTop = messages.scrollHeight;
  }, 700);
}

function showQuestions() {
  const messages = document.getElementById('chat-messages');
  const wrap = document.getElementById('questions-wrap');
  const backBtn = document.getElementById('back-btn');

  messages.innerHTML = '<p class="msg-bot">Choisissez une question ci-dessous 👇</p>';
  wrap.style.display = 'block';
  backBtn.style.display = 'none';
}

function toggleChat() {
  const chatWindow = document.getElementById('chat-window');
  const isOpen = chatWindow.style.display === 'flex';
  chatWindow.style.display = isOpen ? 'none' : 'flex';
}

renderQuestions();