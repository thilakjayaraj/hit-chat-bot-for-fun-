document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));

    // --- Chatbot Logic ---
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeBtn = document.getElementById('chat-close');
    const chatBadge = document.querySelector('.notification-badge');

    // Toggle Chat Window
    function toggleChat() {
        chatWindow.classList.toggle('hidden');
        if (!chatWindow.classList.contains('hidden')) {
            chatBadge.style.display = 'none'; // Hide badge when opened
            document.getElementById('chat-input').focus();
        }
    }

    chatToggle.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // Chat Message Logic
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    const messagesContainer = document.getElementById('chat-messages');

    // Knowledge Base for Simulated AI (Keywords)
    const knowledgeBase = {
        "admissions": "Our admissions are currently open! You can apply online via the 'Admissions' portal or visit our campus. Do you need the fee structure?",
        "courses": "We offer B.E./B.Tech in: <br>• Aeronautical<br>• AI & Data Science<br>• CSE<br>• ECE<br>• Mechanical<br>• IT",
        "fees": "The fee structure varies by department and scholarship eligibility. Please contact our accounts section at fees@hit.edu.in for a detailed breakdown.",
        "fee": "The fee structure varies by department and scholarship eligibility. Please contact our accounts section at fees@hit.edu.in for a detailed breakdown.",
        "placement": "We have a 95% placement record! Top recruiters include Infosys, TCS, Wipro, and Zoho.",
        "campus": "Our Valley Campus is located on the Pollachi Highway, featuring state-of-the-art labs, a library, and hostel facilities.",
        "hostel": "Yes, we provide separate hostel facilities for boys and girls with 24/7 security and Wi-Fi.",
        "contact": "You can reach us at info@hit.edu.in or call +91-422-1234567.",
        "hello": "Hello there! How can I help you today?",
        "hi": "Hi! Welcome to Hitech. Ask me anything about our college.",
        "default": "I'm still learning! Please contact our office directly at info@hit.edu.in for more specific queries. You can ask me about <b>Admissions, Courses, or Placements</b>."
    };

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
        messageDiv.innerHTML = text; // innerHTML to allow bold tags or breaks
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight; // Auto scroll to bottom
    }

    function getBotResponse(userText) {
        // Simple keyword matching
        const lowerText = userText.toLowerCase();

        // Check for matches
        for (const [key, response] of Object.entries(knowledgeBase)) {
            if (lowerText.includes(key)) {
                return response;
            }
        }
        return knowledgeBase["default"];
    }

    function handleSendMessage() {
        const text = chatInput.value.trim();
        if (text === "") return;

        // User Message
        addMessage(text, 'user');
        chatInput.value = "";

        // Simulated AI Delay (Typing effect)
        const loadingDiv = document.createElement('div');
        loadingDiv.classList.add('message', 'bot-message');
        loadingDiv.innerHTML = '<i class="fa-solid fa-ellipsis fa-fade"></i>'; // Loading dots
        messagesContainer.appendChild(loadingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        setTimeout(() => {
            messagesContainer.removeChild(loadingDiv);
            const botReply = getBotResponse(text);
            addMessage(botReply, 'bot');
        }, 1200); // 1.2s delay
    }

    sendBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

});
