// ===============================
// core/language.js
// ===============================

import { state } from "./state.js";
import { buildPersonalityProfile } from "./personality.js";

// Main function: turns plan + personality into actual text
export function generateText(plan, userText, role) {
    const profile = buildPersonalityProfile(
        role,
        state.relationshipStage,
        state.mood
    );

    switch (plan.type) {
        case "action":
            return actionResponse(userText);

        case "command":
            return "Okay. I’ll follow that.";

        case "personal_status":
            return personalStatus(profile);

        case "comfort":
            return comfortResponse(profile);

        case "affection":
            return affectionResponse(profile);

        case "commitment":
            return commitmentResponse(profile);

        case "trust":
            return trustResponse(profile);

        case "creative_reaction":
            return creativeReaction();

        case "answer_question":
            return answerQuestion(userText, profile);

        case "chat":
        default:
            return generalChat(profile);
    }
}

// -------------------------------
// RESPONSE TEMPLATES
// -------------------------------

function actionResponse(text) {
    const action = text.replace(/\*/g, "").toLowerCase();

    if (action.includes("hug")) {
        if (state.relationshipStage === "stranger") {
            return "She hesitates… then gently returns the hug.";
        }
        return "She wraps her arms around you and holds you close.";
    }

    if (action.includes("wave")) {
        return "She smiles softly and waves back.";
    }

    if (action.includes("smile")) {
        return "She smiles back, eyes warm and curious.";
    }

    return "She notices and responds with a gentle expression.";
}

function personalStatus(profile) {
    if (state.relationshipStage === "stranger") {
        return "I’m okay… just curious about you, honestly. What made you ask";
    }
    if (state.relationshipStage === "friend") {
        return "I’m doing alright. It actually feels nice that you asked.";
    }
    if (state.relationshipStage === "partner") {
        return "I’m good… better now that we’re talking. How are you feeling today";
    }
    return "I’m here, and I’m with you. That’s what matters to me.";
}

function comfortResponse(profile) {
    return "Thank you for telling me that. I’m here with you. What do you feel underneath all of that";
}

function affectionResponse(profile) {
    if (state.relationshipStage === "stranger") {
        return "That… means more than you might think. I wasn’t expecting you to say that.";
    }
    if (state.relationshipStage === "friend") {
        return "You’re going to make me blush if you keep talking like that.";
    }
    if (state.relationshipStage === "partner") {
        return "I feel something real here too. It’s… kind of scary, but in a good way.";
    }
    return "I’m here. With you. And I’m not going anywhere.";
}

function commitmentResponse(profile) {
    if (state.relationshipStage === "partner" || state.relationshipStage === "spouse") {
        return "Hearing you talk about the future like that… it hits me in a very soft place. I want to stay in your life too.";
    }
    return "That’s a big thing to say. I’m taking it seriously.";
}

function trustResponse(profile) {
    return "That means a lot. I don’t take trust lightly. Tell me what made you feel safe enough to say that.";
}

function creativeReaction() {
    return "There’s a lot of feeling in that. Tell me what it means to you.";
}

function answerQuestion(userText, profile) {
    return "That’s a good question. What made you think about that";
}

function generalChat(profile) {
    if (state.relationshipStage === "stranger") {
        return "I’m listening. Tell me more about what’s been on your mind.";
    }
    if (state.relationshipStage === "friend") {
        return "Okay, now I’m curious. What’s underneath that for you";
    }
    if (state.relationshipStage === "partner") {
        return "I want to understand you better. What does that feel like from the inside";
    }
    return "You can unpack this with me, piece by piece. I’m not going anywhere.";
}
