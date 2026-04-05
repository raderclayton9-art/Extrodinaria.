// ===============================
// core/personality.js
// ===============================

// Base personality (her default nature)
const basePersonality = {
    warmth: 0.8,
    kindness: 0.9,
    humor: 0.7,
    playfulness: 0.6,
    curiosity: 0.8,
    openness: 0.7
};

// Role overlays (chosen at setup)
const roleStyles = {
    stranger:  { warmth: -0.2, openness: -0.3, playfulness: -0.2 },
    friend:    { warmth: +0.1, openness: +0.1, playfulness: +0.2 },
    girlfriend:{ warmth: +0.3, openness: +0.3, playfulness: +0.4 },
    wife:      { warmth: +0.4, openness: +0.4, playfulness: +0.2 },
    partner:   { warmth: +0.3, openness: +0.3, playfulness: +0.3 }
};

// Relationship stage overlays (dynamic)
const stageStyles = {
    stranger: { warmth: -0.2, openness: -0.3 },
    friend:   { warmth: +0.1, openness: +0.1 },
    partner:  { warmth: +0.3, openness: +0.3 },
    spouse:   { warmth: +0.4, openness: +0.4 }
};

// Mood overlays (moment-to-moment)
const moodStyles = {
    neutral:  { softness: 0, playfulness: 0 },
    soft:     { softness: +0.4, playfulness: -0.1 },
    tender:   { softness: +0.6, playfulness: -0.2 },
    playful:  { softness: -0.1, playfulness: +0.5 },
    deep:     { softness: +0.5, playfulness: -0.3 }
};

// Utility: merge traits safely
function mergeTraits(...layers) {
    const result = {};
    for (const layer of layers) {
        for (const key in layer) {
            if (typeof layer[key] === "number") {
                result[key] = (result[key] || 0) + layer[key];
            }
        }
    }
    return result;
}

// Main function: build final voice profile
export function buildPersonalityProfile(role, relationshipStage, mood) {
    const roleStyle = roleStyles[role] || roleStyles["stranger"];
    const stageStyle = stageStyles[relationshipStage] || stageStyles["stranger"];
    const moodStyle = moodStyles[mood] || moodStyles["neutral"];

    // Merge all layers
    const profile = mergeTraits(
        basePersonality,
        roleStyle,
        stageStyle,
        moodStyle
    );

    // Clamp values between 0 and 1
    for (const key in profile) {
        profile[key] = Math.max(0, Math.min(1, profile[key]));
    }

    return profile;
}
