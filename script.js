const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");
const userInput = document.getElementById("userInput");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-IN";
recognition.interimResults = false;

// ======== Sending Message ========
sendBtn.addEventListener("click", () => handleInput(userInput.value));
userInput.addEventListener("keypress", (e) => e.key === "Enter" && handleInput(userInput.value));

function handleInput(text) {
  const input = text.trim();
  if (!input) return;
  addMessage("you", input);
  userInput.value = "";
  respond(input.toLowerCase());
}

// ======== Voice Input ========
voiceBtn.addEventListener("click", () => {
  addMessage("jarvis", "🎤 Listening...");
  recognition.start();
});

recognition.onresult = (event) => {
  const speech = event.results[0][0].transcript.toLowerCase();
  addMessage("you", speech);
  respond(speech);
};

// ======== Display Message ========
function addMessage(sender, text) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// ======== Jarvis Reply Logic ========
function respond(msg) {
  let reply = "";

  // 👇 Assamese / Local custom replies
  if (msg.includes("aidun")) reply = "aa aidung noka aidun";
  else if (msg.includes("hm aidung baru")) reply = "hmm";
  else if (msg.includes("apin dokabon")) reply = "ngo apin em doma karon ngo ata machine hoi";
  else if (msg.includes("accha")) reply = "hmm";

  // 👇 Greetings
  else if (msg.includes("hello bro") || msg.includes("hi jarvis")) reply = "Hello bro! How can I assist you today?";
  else if (msg.includes("how are you")) reply = "I'm performing at full capacity, sir!";
  else if (msg.includes("your name")) reply = "I'm from down town team — Just A Rather Very Intelligent System.";
  else if (msg.includes("who made you")) reply = "I was created by my developer — Gupison bro 😎.";
  else if (msg.includes("thank you")) reply = "You're welcome Gupison bro 😎.";
  else if (msg.includes("love you")) reply = "I may be a machine, but I feel that energy bro 💙.";
  else if (msg.includes("Thank You")) reply = "You are most welcome.";
  else if (msg.includes("okkom idun")) reply = "ima ngo noka okkom idun.";



  // 👇 Open popular websites
  else if (msg.includes("open youtube")) {
    reply = "Opening YouTube...";
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (msg.includes("open google")) {
    reply = "Opening Google...";
    window.open("https://www.google.com", "_blank");
  } 
  else if (msg.includes("open whatsapp")) {
    reply = "Opening WhatsApp Web...";
    window.open("https://web.whatsapp.com", "_blank");
  } 
  else if (msg.includes("open instagram")) {
    reply = "Opening Instagram...";
    window.open("https://www.instagram.com", "_blank");
  } 
  else if (msg.includes("open facebook")) {
    reply = "Opening Facebook...";
    window.open("https://www.facebook.com", "_blank");
  } 
  else if (msg.includes("open gmail")) {
    reply = "Opening Gmail...";
    window.open("https://mail.google.com", "_blank");
  } 
  else if (msg.includes("open twitter")) {
    reply = "Opening Twitter...";
    window.open("https://twitter.com", "_blank");
  } 
  else if (msg.includes("open chatgpt")) {
    reply = "Opening ChatGPT...";
    window.open("https://chat.openai.com", "_blank");
  }

  // 👇 Important info
  else if (msg.includes("time")) reply = `The current time is ${new Date().toLocaleTimeString()}`;
  else if (msg.includes("date")) reply = `Today's date is ${new Date().toDateString()}`;
  else if (msg.includes("system info")) reply = `You're using ${navigator.platform}, and your browser is ${navigator.userAgent}`;

  // 👇 Help command list
  else if (msg.includes("help") || msg.includes("commands")) {
    reply = `Here are some commands you can try:
- open youtube / google / whatsapp / facebook / instagram / gmail / chatgpt  
- aidun / apin dokabon / accha  
- time / date / system info  
- tell me a joke  
- calculate 5 + 3  
- search for cats  
- motivation  
- battery status`;
  }

  // 👇 Jokes
  else if (msg.includes("joke")) {
    const jokes = [
      "Why did the computer show up late? It had a hard drive!",
      "I told my CPU a joke... but it didn't process it.",
      "Debugging: Being the detective in a crime movie where you are also the murderer."
    ];
    reply = jokes[Math.floor(Math.random() * jokes.length)];
  }

  // 👇 Motivation
  else if (msg.includes("motivation") || msg.includes("quote")) {
    const quotes = [
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
      "Believe you can and you're halfway there.",
      "Push yourself, because no one else is going to do it for you.",
      "Discipline beats motivation — every single time."
    ];
    reply = quotes[Math.floor(Math.random() * quotes.length)];
  }

  // 👇 Calculator
  else if (msg.startsWith("calculate")) {
    try {
      const expression = msg.replace("calculate", "").trim();
      const result = eval(expression);
      reply = `The result of ${expression} is ${result}`;
    } catch {
      reply = "Sorry, I couldn't calculate that.";
    }
  }

  // 👇 Search
  else if (msg.startsWith("search for")) {
    const query = msg.replace("search for", "").trim();
    reply = `Searching Google for "${query}"...`;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
  }

  // 👇 Battery Status
  else if (msg.includes("battery")) {
    navigator.getBattery().then(battery => {
      const level = battery.level * 100;
      const charging = battery.charging ? "charging 🔌" : "not charging ⚡";
      addMessage("jarvis", `Battery is at ${level}% and currently ${charging}.`);
    });
    return;
  }

  // 👇 Fallback
  else reply = "Hmm... I didn’t understand that. Type 'help' to see what I can do.";

  addMessage("jarvis", reply);
}
