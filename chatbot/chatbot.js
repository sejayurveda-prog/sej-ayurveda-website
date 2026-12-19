// ===============================
// SEJU CHATBOT FINAL JS
// ===============================

// Lead data object
let chatbotLead = {
  problem: "",
  duration: "",
  name: "",
  phone: ""
};

// Toggle chat open / close
function toggleChat() {
  document.getElementById("sejuChat").classList.toggle("active");
}

// Quick reply handler (problem selection)
function quickReply(text) {
  chatbotLead.problem = text;
  addUserMessage(text);

  setTimeout(() => {
    addBotMessage("Since how long are you facing this problem?");
  }, 500);
}

// Send message handler
function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  addUserMessage(text);
  input.value = "";

  // Step 1: Duration
  if (!chatbotLead.duration) {
    chatbotLead.duration = text;
    setTimeout(() => {
      addBotMessage("May I know your name?");
    }, 500);
    return;
  }

  // Step 2: Name
  if (!chatbotLead.name) {
    chatbotLead.name = text;
    setTimeout(() => {
      addBotMessage("Please share your contact number 📞");
    }, 500);
    return;
  }

  // Step 3: Phone
  if (!chatbotLead.phone) {
    chatbotLead.phone = text;
    sendLeadToBackend();
  }
}

// Add user message bubble
function addUserMessage(text) {
  const chatBody = document.getElementById("chatBody");
  const msg = document.createElement("div");
  msg.className = "msg user";
  msg.innerText = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Add bot message bubble
function addBotMessage(text) {
  const chatBody = document.getElementById("chatBody");
  const msg = document.createElement("div");
  msg.className = "msg bot";
  msg.innerText = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Send lead to backend (EMAIL)
function sendLeadToBackend() {
  addBotMessage("Thank you 🙏 Sending your details to our doctor...");

  fetch("https://sej-ayurveda-backend.onrender.com/api/chatbot/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(chatbotLead)
  })
    .then(res => res.json())
    .then(() => {
      addBotMessage("✅ Our team will contact you shortly.");
      resetChatbot();
    })
    .catch(() => {
      addBotMessage("⚠️ Something went wrong. Please try again later.");
    });
}

// Reset chatbot after submission
function resetChatbot() {
  chatbotLead = {
    problem: "",
    duration: "",
    name: "",
    phone: ""
  };
}
