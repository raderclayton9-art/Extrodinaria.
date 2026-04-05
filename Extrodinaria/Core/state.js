// ===============================
// core/state.js
// ===============================

// The AI's internal state
export const state = {
    relationshipStage: "stranger",   // stranger → friend → partner → spouse
    trust: 0,
    affection: 0,
    commitment: 0,
    mood: "neutral",                 // neutral, soft, playful, tender, guarded
    shortMemory: [],                 // last 10–20 messages
    longMemory: {}                   // optional tags like { likes_music: true }
};

// Relationship evolution thresholds
const thresholds = {
    toFriend: 20,
    toPartner: 40,
    toSpouse: 60
};

// -------------------------------
// MEMORY MANAGEMENT
// -------------------------------
export function rememberMessage(text) {
    state.shortMemory.push(text);
    if (state.shortMemory.length > 20) {
        state.shortMemory.shift();
    }
}

export function setLongTermTag(key, value = true) {
    state.longMemory[key] = value;
}

export function getLongTermTag(key) {
    return state.longMemory[key] || null;
}

// -------------------------------
// STATE UPDATES FROM EMOTION ENGINE
// -------------------------------
export function applyEmotionDeltas(deltas) {
    // deltas = { trust: +2, affection: +1, commitment: 0, mood: "soft" }

    if (typeof deltas.trust === "number") {
        state.trust = clamp(state.trust + deltas.trust, 0, 100);
    }

    if (typeof deltas.affection === "number") {
        state.affection = clamp(state.affection + deltas.affection, 0, 100);
    }

    if (typeof deltas.commitment === "number") {
        state.commitment = clamp(state.commitment + deltas.commitment, 0, 100);
    }

    if (deltas.mood) {
        state.mood = deltas.mood;
    }

    updateRelationshipStage();
}

// -------------------------------
// RELATIONSHIP EVOLUTION
// -------------------------------
function updateRelationshipStage() {
    const { trust, affection, commitment } = state;

    if (state.relationshipStage === "stranger" && trust >= thresholds.toFriend) {
        state.relationshipStage = "friend";
        return;
    }

    if (state.relationshipStage === "friend" && affection >= thresholds.toPartner) {
        state.relationshipStage = "partner";
        return;
    }

    if (state.relationshipStage === "partner" && commitment >= thresholds.toSpouse) {
        state.relationshipStage = "spouse";
        return;
    }
}

// -------------------------------
// UTILS
// -------------------------------
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
