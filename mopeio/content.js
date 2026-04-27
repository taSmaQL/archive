let chatMap = {
    "r": "Hi!",
    "t": "Party up?",
    "y": "I'm friendly.",
    "f": "Help!",
    "g": "Don't kill me :3",
    "h": "1vs1?"
};

function fireKey(el, key) {
    const options = {
        key: key,
        code: key === "Enter" ? "Enter" : `Key${key.toUpperCase()}`,
        keyCode: key === "Enter" ? 13 : key.toUpperCase().charCodeAt(0),
        which: key === "Enter" ? 13 : key.toUpperCase().charCodeAt(0),
        bubbles: true,
        composed: true,
        view: window
    };

    el.dispatchEvent(new KeyboardEvent('keyup', options));
}

async function sendChat(text) {
    const target = document.activeElement || window;

    fireKey(target, "Enter");

    await new Promise(r => setTimeout(r, 50));

    const input = document.querySelector('input, textarea') || target;
    
    for (let char of text) {
        if (input.tagName === 'INPUT') {
            input.value += char;
            input.dispatchEvent(new Event('input', { bubbles: true }));
        }
        fireKey(input, char);
    }

    await new Promise(r => setTimeout(r, 50));
    fireKey(input, "Enter");
}

// HOTKEYS: r, t, y, f, g, h
window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const key = e.key.toLowerCase();
    if (chatMap[key]) {
        e.preventDefault();
        sendChat(chatMap[key]);
    }
});