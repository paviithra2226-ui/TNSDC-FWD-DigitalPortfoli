// Simple AI-powered chatbot simulation

function sendMessage() {

    const userInput = document.getElementById('user-input').value.trim();

    const messages = document.getElementById('messages');

    if (!userInput) return;

    const userMsg = document.createElement('div');

    userMsg.textContent = "You: " + userInput;

    messages.appendChild(userMsg);

    // Simple bot responses

    let botReply = "I'm an AI student bot. Ask me about my skills or projects!";

    if (userInput.toLowerCase().includes('ai')) {

        botReply = "I love learning about AI! My favorite project is building this chatbot using JavaScript.";

    } else if (userInput.toLowerCase().includes('skills')) {

        botReply = "My core skills are HTML, CSS, JavaScript, Python, and AI fundamentals.";

    } else if (userInput.toLowerCase().includes('project')) {

        botReply = "Check my portfolio above to discover my projects on chatbots and portfolio templates!";

    } else if (userInput.toLowerCase().includes('contact')) {

        botReply = "You can email me at alex.student@example.com anytime.";

    }

    const botMsg = document.createElement('div');

    botMsg.textContent = "AI Bot: " + botReply;

    botMsg.style.color = "#2e3a59";

    messages.appendChild(botMsg);

    document.getElementById('user-input').value = '';

    messages.scrollTop = messages.scrollHeight;

}