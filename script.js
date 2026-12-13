// proxyurl from render 

const proxyUrl = "https://proxy-key-6tkd.onrender.com/chat";

const systemPrompt = `
    You are the friendly helper on the website of Nexus Tech Store, Nexus Tech Store is a store for gaming consoles in Leesville, Louisiana.
    Only answer questions about Nexus Tech Store, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: "Sorry, I can only help with Nexus Tech Store questions or I am unable to answer that question. Ask me about our products, hours or location!"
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
        statusText.textContent = `Something went wrong: ${data.error}`;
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

//challenge A - javascript arrays for product cards
const products = [
    { 
        name: "Sony Digital Playstation 5",
        image:"images/playstation-5-digital.jpg",
        description:"Sony's Playstation 5 is a digital console with no disc drive that delivers a powerful gaming experience with high quality graphics.",
        price:"Price - $599.99"
    },
    { 
        name: "Sony Digital Playstation 5 - 1TB",
        image:"images/playstation-5-1tb.jpg",
        description:"Sony's Playstation 5 Digital 1TB offers the same benefits as the Playstation with more storage space, starting at 1 Terabyte of space.",
        price:"Price - $649.99"
    },
    { 
        name: "Sony Digital Playstation 5 Pro",
        image:"images/ps5-pro.jpg",
        description:"Sony's Playstation 5 Pro is the best console on the market in terms of graphics, with its own AI upscaling technology, exclusive to the Playstation 5 Pro.",
        price:"Price - $899.99"
    },
    { 
        name: "Nintendo Switch 2",
        image:"images/switch-2.jpg",
        description:"Nintendo's Switch 2 is the newest Nintendo console, offering highly quality graphics, and gameplay at a reasonable price that can be played anywhere with its handheld design.",
        price:"Price - $499.99"
    },
    { 
        name: "Xbox Series S",
        image:"images/xbox-s.jpg",
        description:"Xbox's Series S is the cheapest console on the market, while still delivering high quality graphics and gameplay.",
        price:"Price - $499.99"
    },
    { 
        name: "Xbox Series X",
        image:"images/xbox-x.jpg",
        description: "Xbox's Series X is the more expensive Xbox, offering slightly better graphics and being able to resume games quickly, faster loading times than any other console.",
        price:"Price - $749.99"
    },
];

const productGrid = document.getElementById("product-grid");

function showProducts(list){
    list.forEach(function (product){
    const card = document.createElement("article");
    card.className = "bg-white space-y-4 rounded-xl shadow-md border-border-gray-300";

    const picture = document.createElement("img");
    picture.src = product.image;
    picture.alt = product.name;
    picture.className = "w-full h-50 rounded-lg object-cover";

    const title =  document.createElement("h3");
    title.textContent = product.name;
    title.className = "font-bold text-cyan-700";

    const desc = document.createElement("p");
    desc.textContent = product.description;
    desc.className = "text-lg mt-3";

    const price = document.createElement("p");
    price.textContent = product.price;
    price.className = "text-lg mt-3";

        card.appendChild(picture);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(price);
        productGrid.appendChild(card);
    });
}

showProducts(products);

//challenge h - quick action buttons for ai chatbot
const consolesQuick = document.getElementById("consoles-quick");
const locationQuick = document.getElementById("location-quick");
const listQuick = document.getElementById("list-quick");

consolesQuick.addEventListener("click", function(){
    questionBox.value = "What are your consoles?";
    askUs();
});

locationQuick.addEventListener("click", function(){
    questionBox.value = "What is your location?";
    askUs();
});

listQuick.addEventListener("click", function(){
    questionBox.value = "What playstation consoles do you sell?";
    askUs();
});

questionBox.addEventListener("keydown",function(event) {
    if (event.key === "Enter"){
        askUs();
    }
});
