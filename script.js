const API_KEY = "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"; // ⚠️ exposed publicly

const chatBox = document.getElementById("chat-box");
const inputField = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.innerText = message;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const userMessage = inputField.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, "user");
    inputField.value = "";

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost", 
                "X-Title": "Chatbot"
            },
            body: JSON.stringify({
                model: "openai/gpt-4o-mini",
                messages: [
                    { role: "user", content: userMessage }
                ]
            })
        });

        const data = await response.json();

        if (!data.choices) {
            throw new Error(data.error?.message || "API error");
        }

        const botReply = data.choices[0].message.content;
        addMessage(botReply, "bot");

    } catch (error) {
        addMessage("Error: " + error.message, "bot");
        console.error(error);
    }
}

sendBtn.addEventListener("click", sendMessage);

inputField.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});