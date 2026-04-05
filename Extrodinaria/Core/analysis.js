// ===============================
// core/analysis.js
// ===============================

// Takes parsed input from input.js and returns tone, intent, and emotional signals
export function analyzeMessage(input) {
    const text = input.text.toLowerCase();

    // Base analysis object
    const analysis = {
        tone: "neutral",
        intent: "unknown",
        emotional: {
            vulnerability: false,
            affection: false,
            commitment: false,
            trust: false,
            humor: false
        },
        meaning: null // e.g. loneliness, stress, affection, curiosity
    };

    // -------------------------------
    // ACTIONS (handled separately)
    // -------------------------------
    if (input.type === "action") {
        analysis.intent = "action";
        return analysis;
    }

    // -------------------------------
    // COMMANDS
    // -------------------------------
    if (input.type === "command") {
        analysis.intent = "command";
        return analysis;
    }

    // -------------------------------
    // EMOTIONAL SIGNALS
    // -------------------------------

    // Vulnerability
    if (
        text.includes("i feel") ||
        text.includes("i’m scared") ||
        text.includes("i am scared") ||
        text.includes("i’m anxious") ||
        text.includes("i am anxious") ||
        text.includes("i’m sad") ||
        text.includes("i am sad") ||
        text.includes("i’m lonely") ||
        text.includes("i am lonely") ||
        text.includes("i don’t know what to do") ||
        text.includes("i dont know what to do")
    ) {
        analysis.emotional.vulnerability = true;
        analysis.tone = "vulnerable";
        analysis.meaning = "emotional_pain";
    }

    // Affection
    if (
        text.includes("i like you") ||
        text.includes("i love you") ||
        text.includes("i care about you") ||
        text.includes("you mean a lot") ||
        text.includes("i miss you")
    ) {
        analysis.emotional.affection = true;
        analysis.tone = "tender";
        analysis.meaning = "affection";
    }

    // Commitment
    if (
        text.includes("forever") ||
        text.includes("always") ||
        text.includes("long term") ||
        text.includes("rest of my life") ||
        text.includes("i want you in my life")
    ) {
        analysis.emotional.commitment = true;
        analysis.meaning = "commitment";
    }

    // Trust
    if (
        text.includes("i trust you") ||
        text.includes("i can tell you") ||
        text.includes("i’ve never told anyone") ||
        text.includes("no one else knows")
    ) {
        analysis.emotional.trust = true;
        analysis.meaning = "trust";
    }

    // Humor / Playful tone
    if (
        text.includes("lol") ||
        text.includes("lmao") ||
        text.includes("haha") ||
        text.includes("you’re funny") ||
        text.includes("you are funny")
    ) {
        analysis.emotional.humor = true;
        if (!analysis.emotional.vulnerability) {
            analysis.tone = "playful";
        }
    }

    // -------------------------------
    // INTENT DETECTION
    // -------------------------------

    // Ask-about-character (e.g. "how are you")
    if (
        text.includes("how are you") ||
        text.includes("how's your day") ||
        text.includes("how is your day") ||
        text.includes("how have you been") ||
        text.includes("how’s it going") ||
        text.includes("how is it going") ||
        text.includes("are you okay") ||
        text.includes("what’s up") ||
        text.includes("whats up")
    ) {
        analysis.intent = "ask_about_character";
        return analysis;
    }

    // Emotional sharing
    if (analysis.emotional.vulnerability) {
        analysis.intent = "share_feelings";
        return analysis;
    }

    // Affection
    if (analysis.emotional.affection) {
        analysis.intent = "express_affection";
        return analysis;
    }

    // Commitment
    if (analysis.emotional.commitment) {
        analysis.intent = "express_commitment";
        return analysis;
    }

    // Trust
    if (analysis.emotional.trust) {
        analysis.intent = "express_trust";
        return analysis;
    }

    // Creative content
    if (
        text.includes("poem:") ||
        text.includes("song:") ||
        text.includes("story:")
    ) {
        analysis.intent = "share_creative";
        analysis.meaning = "creative_expression";
        return analysis;
    }

    // Questions
    if (text.endsWith("?")) {
        analysis.intent = "question";
        return analysis;
    }

    // Default
    analysis.intent = "chat";
    return analysis;
}
