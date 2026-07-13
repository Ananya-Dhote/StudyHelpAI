// ===============================
// StudyHelp AI
// Created by Ananya Dhote
// ===============================

// Launch Chatbot Button
const launchBtn = document.getElementById("launchBtn");
const chatSection = document.getElementById("chatSection");

launchBtn.addEventListener("click", () => {

    chatSection.classList.add("show");

    chatSection.scrollIntoView({
        behavior: "smooth"
    });

});


// Send message when Enter is pressed
document.getElementById("message").addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        sendMessage();

    }

});


// Main Chat Function
async function sendMessage(){

    const input = document.getElementById("message");

    const message = input.value.trim();

    if(message === "") return;

    const chat = document.getElementById("chat-box");


    // User Message
    chat.innerHTML += `
        <div class="user-message">
            <strong>🧑 You:</strong><br>
            ${message}
        </div>
    `;

    input.value = "";

    chat.scrollTop = chat.scrollHeight;


    // Typing Indicator
    const typing = document.createElement("div");

    typing.className = "bot-message";

    typing.id = "typing";

    typing.innerHTML = "<strong>🤖 StudyHelp AI:</strong><br>Typing...";

    chat.appendChild(typing);

    chat.scrollTop = chat.scrollHeight;


    try{

        const response = await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                message:message

            })

        });


        const data = await response.json();


        document.getElementById("typing").remove();


        chat.innerHTML += `
            <div class="bot-message">
                <strong>🤖 StudyHelp AI:</strong><br>
                ${data.reply}
            </div>
        `;


    }catch(error){

        document.getElementById("typing").remove();

        chat.innerHTML += `
            <div class="bot-message">
                <strong>🤖 StudyHelp AI:</strong><br>
                Sorry! Something went wrong.
            </div>
        `;

    }

    chat.scrollTop = chat.scrollHeight;

}


// Smooth scrolling for navbar
document.querySelectorAll('nav a').forEach(anchor=>{

    anchor.addEventListener('click',function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({

            behavior:'smooth'

        });

    });

});


// Fade-in animation on scroll
const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

});


document.querySelectorAll(".card, .step, .about, .hero").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});