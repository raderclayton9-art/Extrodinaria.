// ===============================
// core/input.js
// ===============================

// Takes raw user text and returns a structured object
export function parseInput(rawText) {
    const text = rawText.trim();

    // Empty message
    if (text.length === 0) {
        return {
            type: "empty",
            raw: rawText,
            text: "",
            command: null,
            action: null
        };
    }

    // Commands: /something
    if (text.startsWith("/")) {
        const parts = text.split(" ");
        return {
            type: "command",
            raw: rawText,
            text: text,
            command: {
                name: parts[0].substring(1).toLowerCase(),
                args: parts.slice(1)
            },
            action: null
        };
    }

    // Actions: *hug*, *smile*, *waves*
    const actionMatch = text.match(/^\*(.*?)\*$/);
    if (actionMatch) {
        return {
            type: "action",
            raw: rawText,
            text: text,
            command: null,
            action: actionMatch[1].trim().toLowerCase()
        };
    }

    // Normal message
    return {
        type: "message",
        raw: rawText,
        text: text,
        command: null,
        action: null
    };
}
