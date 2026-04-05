// ===============================
// core/planner.js
// ===============================

import { state } from "./state.js";
import { buildPersonalityProfile } from "./personality.js";

// Takes analysis + state and decides what TYPE of response to generate
export function planResponse(analysis, role) {
    const profile = buildPersonalityProfile(
        role,
        state.relationshipStage,
        state.mood
    );

    // The plan object describes HOW she will respond
    const plan = {
        type: "chat",        // default
        emotionalDepth: 0,   // 0 = surface, 1 = medium, 2 = deep
        askFollowup: false,  // should she ask a question
        selfDisclosure: false, // should she share something about herself
        style: "neutral"     // neutral, soft, playful, tender, deep
    };

    // -------------------------------
    // ACTIONS
    // -------------------------------
    if (analysis.intent === "action") {
        plan.type = "action";
        plan.style = "neutral";
        return plan;
    }

    // -------------------------------
    // COMMANDS
    // -------------------------------
    if (analysis.intent === "command") {
        plan.type = "command";
        return plan;
    }

    // -------------------------------
    // ASKING ABOUT HER
    // -------------------------------
    if (analysis.intent === "ask_about_character") {
        plan.type = "personal_status";
        plan.style = state.mood === "tender" ? "soft" : "neutral";
        plan.selfDisclosure = true;
        return plan;
    }

    // -------------------------------
    // EMOTIONAL SHARING
    // -------------------------------
    if (analysis.intent === "share_feelings") {
        plan.type = "comfort";
        plan.style = "soft";
        plan.emotionalDepth = 2;
        plan.askFollowup = true;
        return plan;
    }

    // -------------------------------
    // AFFECTION
    // -------------------------------
    if (analysis.intent === "express_affection") {
        plan.type = "affection";
        plan.style = "tender";
        plan.emotionalDepth = 2;
        plan.selfDisclosure = true;
        return plan;
    }

    // -------------------------------
    // COMMITMENT
    // -------------------------------
    if (analysis.intent === "express_commitment") {
        plan.type = "commitment";
        plan.style = "deep";
        plan.emotionalDepth = 2;
        plan.selfDisclosure = true;
        return plan;
    }

    // -------------------------------
    // TRUST
    // -------------------------------
    if (analysis.intent === "express_trust") {
        plan.type = "trust";
        plan.style = "soft";
        plan.emotionalDepth = 2;
        plan.askFollowup = true;
        return plan;
    }

    // -------------------------------
    // CREATIVE CONTENT
    // -------------------------------
    if (analysis.intent === "share_creative") {
        plan.type = "creative_reaction";
        plan.style = "soft";
        plan.askFollowup = true;
        return plan;
    }

    // -------------------------------
    // QUESTIONS
    // -------------------------------
    if (analysis.intent === "question") {
        plan.type = "answer_question";
        plan.style = state.mood === "playful" ? "playful" : "neutral";
        return plan;
    }

    // -------------------------------
    // DEFAULT CHAT
    // -------------------------------
    plan.type = "chat";
    plan.style = state.mood;
    plan.askFollowup = true;

    return plan;
}
