// ===============================
// main.js
// ===============================

import { parseInput } from "./core/input.js";
import { analyzeMessage } from "./core/analysis.js";
import { state, rememberMessage } from "./core/state.js";
import { processEmotion } from "./core/emotion.js";
import { planResponse } from "./core/planner.js";
import { generateText } from "./core/language.js";

// -------------------------------
// BASIC CONFIG
// -------------------------------
let role = "girlfriend"; // you can change this or wire it to a setup screen

// -------------------------------
// DOM REFERENCES
// -------------------------------
const chatWindow   = document.getElementById("chatWindow");
const typingBubble = document.getElementById("typingBubble");
const userInput    = document.getElementById("userInput");
const sendBtn      = document.getElementById("sendBtn");

// -------------------------------
// EVENT LISTENERS
// -------------------------------
sendBtn.addEventListener("click", handleUserSend);
userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleUserSend();
});

// -------------------------------
// INITIAL GREETING
// -------------------------------
sendCharacterMessage("Hi… you can talk to me about anything. What’s on your mind");

// -------------------------------
// CORE FLOW
// -------------------------------
function handleUserSend() {
    const rawText = userInput.value;
    const trimmed = rawText.trim();
    if (!trimmed) return;

    userInput.value = "";
    addMessageBubble(trimmed, "user");
    rememberMessage(trimmed);

    const input    = parseInput(rawText);
    const analysis = analyzeMessage(input);
    processEmotion(analysis);
    const plan     = planResponse(analysis, role);
    const reply    = generateText(plan, input.text, role);

    sendCharacterMessage(reply);
}

// -------------------------------
// UI HELPERS
// -------------------------------
function addMessageBubble(text, type) {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    bubble.textContent = text;

    if (type === "user") bubble.classList.add("userBubble");
    else bubble.classList.add("aiBubble");

    chatWindow.insertBefore(bubble, typingBubble);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendCharacterMessage(text) {
    const length    = text.length;
    const baseDelay = 1200;
    const perChar   = 40;
    let delay       = baseDelay + length * perChar;

    if (delay > 4000) delay = 4000;

    typingBubble.style.display = "block";
    chatWindow.scrollTop = chatWindow.scrollHeight;

    setTimeout(() => {
        typingBubble.style.display = "none";
        addMessageBubble(text, "ai");
    }, delay);
}
