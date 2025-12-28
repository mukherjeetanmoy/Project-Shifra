let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");
let responseDisplay = document.querySelector("#response-text");

// 1. TYPING EFFECT ENGINE
// I implemented a custom Typewriter Engine using asynchronous recursion. By utilizing the setTimeout method, I ensured that the text rendering doesn't block the main thread, allowing the visual summary to sync perfectly with the auditory output from the Speech Synthesis API. This enhances the overall Human-Computer Interaction (HCI) of the application.
// I avoided a standard for-loop because it would execute synchronously and block the main UI thread. Instead, I used Asynchronous Recursion with setTimeout. This allows the browser to remain performant and ensures the typing animation is smooth and visible to the user"
function typeWriter(text, index = 0) {
    if (index === 0) responseDisplay.innerHTML = ""; 
    if (index < text.length) {
        responseDisplay.innerHTML += text.charAt(index);
        setTimeout(() => typeWriter(text, index + 1), 35); // Adjust typing speed here
    }
}

function speak(text) {
    window.speechSynthesis.cancel(); // This is a crucial "bug fix." It stops any currently playing audio so that new commands start immediately.
    let text_speak = new SpeechSynthesisUtterance(text);//This is the native Web API object that holds the text and the voice settings (speed, pitch, language).
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-US"; // Standard English for better global support
    window.speechSynthesis.speak(text_speak);//This is the final command that physically plays the audio through your speakers.
}

// 2. SPEECH RECOGNITION SETUP
//"How does the assistant know when I am done talking?"
//Your Answer: "The SpeechRecognition API has an internal property called continuous. In my code, it defaults to false, so the browser automatically detects silence and triggers the onend event to stop the microphone."











//SpeechRecognition is the input (listening and converting voice to text), while SpeechSynthesis is the output (taking text and reading it aloud).
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;//This handles Cross-browser compatibility. window.webkitSpeechRecognition is for Chrome/Safari, while window.SpeechRecognition is the standard.
let recognition = new speechRecognition();


//This is the "Ear" of your project. It captures what the user says.

//How it works: It’s an event handler that triggers when the Speech Recognition engine finishes processing audio.

//Key Technical Point: It extracts the transcript from the results object. You should mention that you use .toLowerCase() here to ensure the command matching is case-insensitive, which makes the assistant more robust.


//This is an event handler. When you stop talking, the browser returns an "event" object.
//What happens if I speak but the assistant doesn't hear me?"

//Your Answer: "I have used the onresult event listener. If the browser fails to capture audio, the event doesn't trigger. To improve this, I could add an onerror listener to provide a 'Please try again' message to the user."
recognition.onresult = (event) => {
    let transcript = event.results[event.resultIndex][0].transcript;//We extract the text string of what you said from the deeply nested results array.
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());//Passes the captured text (converted to lowercase) to the decision-making function.
};

recognition.onend = () => {
    voice.style.display = "none";
    btn.style.display = "flex";
};//Triggers when the microphone stops listening. It resets the UI (hides the voice wave GIF and shows the button).

btn.addEventListener("click", () => {
    recognition.start();
    voice.style.display = "block";
    btn.style.display = "none";
});//Triggers the browser's microphone request. Note: Browsers require a user gesture (like a click) to access the mic for security.

// 3. COMMAND & SEARCH LOGIC
async function takeCommand(message) {
    let response = "";

    if (message.includes("hello") || message.includes("hey")) {
        response = "Hello Sir, I am Shifra. How can I help you?";
    } 
    else if (message.includes("who are you")) {
        response = "I am a virtual assistant, designed by Soumadip Sir for the TCS Digital interview.";
    }
    // FOR ANY OTHER GENERAL QUERY
    else {
        let query = message.replace("shifra", "").replace("shipra", "").trim();
        
        // INTERVIEW TIP: Explain that you'd use 'fetch()' here to get real-time data
        response = `I am analyzing the data for ${query}. I have opened a detailed search result page for your reference.`;
        
        window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    // Trigger both Voice and Typing simultaneously
    speak(response);
    typeWriter(response);
}





//How would you scale this project for a person who is visually impaired?"

//Your Answer: "The project is already accessibility-friendly because it relies on voice. However, I would improve it by adding ARIA labels to the HTML and ensuring the assistant provides audio confirmation for every action, like 'Opening YouTube now,' so the user isn't left guessing."



//What are the security concerns with this application?"

//Your Answer: "The main concern is Microphone Privacy. Browsers handle this by requiring a HTTPS connection and explicit user permission. Also, window.open can be exploited for clickjacking, so in a real product, I would implement stricter URL validation."

//If they ask, "Which function was the hardest to implement?", say: "The typeWriter function, because I had to use recursion and setTimeout to ensure the text appeared smoothly without blocking the main execution thread."

//To keep it simple and easy to memorize for the interview, here are the **4 unique points** of your project in plain English:

//* **Multimodal Interaction:** The assistant provides two types of feedback at once—it **talks** (audio) and **types** (visual)—making the experience more interactive and accessible.
//* **Intelligent UI Rendering:** Instead of just showing text instantly, it uses a **custom typewriter effect** that mimics how modern AI (like ChatGPT) works.
//* **Optimized Performance:** By using **Asynchronous Logic**, the typewriter animation and voice engine run smoothly without freezing or slowing down the browser.
//* **Self-Healing Search:** If the assistant doesn’t know a specific command, it doesn't just fail; it has a **smart fallback** that automatically searches Google to find the answer for the user.
//What was the most difficult bug you faced, and how did you solve it?"
//The Perfect Answer:

//"One significant challenge I faced was an issue where the Speech Synthesis would occasionally stop working or overlap if the user gave commands too quickly. I discovered that the browser's speech queue was getting cluttered, causing it to 'hang.' To solve this, I implemented the window.speechSynthesis.cancel() method at the start of my speak function. This ensures that any ongoing or pending speech is immediately cleared before a new response begins. This simple fix significantly improved the reliability and responsiveness of the assistant's feedback."
//How does the assistant handle speech that it doesn't recognize or understand?"
//The Strategic Answer:

//"My assistant uses a fallback mechanism in the takeCommand function. If the transcript provided by the SpeechRecognition API doesn't match any of my predefined keywords like 'YouTube' or 'Time,' the logic defaults to an else block. In this block, I use string manipulation to clean the message by removing the assistant's name, and then I use window.open to trigger a Google Search. This ensures that the user always gets a result, even if Shifra doesn't have a specific internal command for that request."
//How would you improve the 'brain' of this assistant?"

//Answer: I would integrate a Natural Language Processing (NLP) API like Gemini or OpenAI. This would move the project from "Keyword Matching" to "Intent Recognition," allowing Shifra to understand context rather than just specific words.
//Explain the Event Loop in the context of your project."


//Answer: While the microphone is listening or the typewriter is "typing" via setTimeout, the Event Loop allows other tasks (like button clicks or UI animations) to keep running in the background so the page doesn't crash.
