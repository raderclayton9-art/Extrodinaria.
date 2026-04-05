// ===============================
// core/emotion.js
// ===============================

import { applyEmotionDeltas } from "./state.js";

// Takes analysis results and returns emotional deltas
export function processEmotion(analysis) {
    const deltas = {
        trust: 0,
        affection: 0,
        commitment: 0,
        mood: null
    };

    // Vulnerability → trust + soft mood
    if (analysis.emotional.vulnerability) {
        deltas.trust += 2;
        deltas.mood = "soft";
    }

    // Affection → affection + tender mood
    if (analysis.emotional.affection) {
        deltas.affection += 3;
        deltas.mood = "tender";
    }

    // Commitment → commitment + deeper mood
    if (analysis.emotional.commitment) {
        deltas.commitment += 4;
        deltas.mood = "deep";
    }

    // Trust signals → trust boost
    if (analysis.emotional.trust) {
        deltas.trust += 2;
    }

    // Humor → playful mood
    if (analysis.emotional.humor && !analysis.emotional.vulnerability) {
        deltas.mood = "playful";
    }

    // If no mood was set, keep neutral
    if (!deltas.mood) {
        deltas.mood = "neutral";
    }

    // Apply changes to global state
    applyEmotionDeltas(deltas);

    return deltas;
}
