// proxyurl from render 

const proxyUrl = "https://proxy-key-6tkd.onrender.com/chat";

const systemPrompt = `
    You are the friendly helper on the website of Nexus Tech Shop, Nexus Tech Shop is a store for gaming consoles in Leesville, Louisiana.
    Only answer questions about Nexus Tech Shop, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: "Sorry, I can only help with Nexus Tech Shop questions. Ask me about our products, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
        Gaming Consoles: 
    - Sony Digital Playstation 5. Price: $599.99
    - Sony Digital Playstation 5 1TB. Price: $649.99
    - Sony Playstation 5 Pro. Price: $899.99
    - Nintendo Switch 2. Price: $499.99
    - Xbox Series S. Price: $499.99
    - Xbox Series X. Price: $749.99
        Store Hours: 
    - Monday to Friday: 5:00 AM to 9:00 PM
    - Saturday: 8:00 AM to 4:00 PM
    - Sunday: 8:00 AM to 4:00 PM
        Location: 
    - 170 Glove Street

    - Leesvile, Louisiana 71446

        Phone Number:
    - Phone: (337) 555-0532
`;

// get element ids from html
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// function dividing the side of the text bot results
function addMessage(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    if (who === "you"){
        bubble.className = "ml-auto w-fit max-w-[80%] bg-gray-600 text-white rounded-lg px-3 py-2 text-sm";
    } else {
    bubble.className = "mr-auto w-fit max-w-[80%] bg-gray-200 text-gray-600 rounded-lg px-3 py-2 text-sm";
    }

    messages.appendChild(bubble);
}

async function askUs() {
    const question = questionBox.value.trim();

    if (question === "") {
        statusText.textContent = "Type out a question first...";
        return;
    }

    addMessage("you", question);

    statusText.textContent= "Processing answer...";

    try {
        const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ system: systemPrompt, message: question }),
});

    const data = await response.json();
    console.log(data);

    if(!response.ok){
        statusText.textContent = `Something went wrong: ${response.error}`;
        return;
    }

    statusText.textContent = "";
    questionBox.value = "";

    addMessage("bot", data.reply);
    } catch (error) {
    statusText.textContent = "Our Chat Bot can't help now. Try again shortly or call  (337) 555-0532";
    }
}

askBtn.addEventListener("click", askUs);