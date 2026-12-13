# Nexus Tech Store

 Nexus Tech Store is a one-page website for gaming consoles with an AI Chatbot that answers questions **ONLY** about the website.

 - **Live Site: [Level 2 Capstone](https://loganlm051.github.io/level-2-capstone/)**

 - **Repository: [Level 2 Capstone Repo](https://github.com/LoganLM051/level-2-capstone/)**

 ![Nexus Tech Store Homepage](/images/homepage1.jpg)

 ## Theme

 Nexus Tech Stores sells the most popular consoles on the market at their standard price, for all ages. This page includes: 
 
 - 6 Consoles for sale with their name and price
 - Hours & Location of the store
 - A chatbot helper at the bottom of the page that answers questions about ONLY the website.

 ## How the AI Chatbot works

  1. The user asks a random question, about either the store or something else. Then clicks **Ask Us**
  2. `script.js` sends the system prompt and question to the proxy-key server on render
  3. proxy-key adds my Gemini-key api and asks Gemini AI
  4. Only the answer comes back, and shows the answer in `the message bubble`
  
  > My API key is not shown on the repo, it lives purely on render and is not shown or redirected to on the website.

  ## System Prompts 

  - Answers only questions about Nexus Tech Store
  - Any questions about anything else, or too complicated questions will deny the question with "Sorry, I can only help with Nexus Tech Store questions. Ask me about our products, hours or location!"
  - Uses only the facts that I proved, does not make up any facts otherwise

  ## My Challenges 
  
  ### Products from Data - Challenge A 

  - Using arrays in javascript with the const `products`, additionally using a forEach function to loop each card inside the array.

### Quick Questions - Challenge H 

- Using 3 new elements from HTML, 3 new buttons upon clicking these buttons `consoles-quick` `location` and `list-quick` all 3 of these buttons will fill up the `questionBox.value` and send a question to the chatbot, which the chatbot will answer.




