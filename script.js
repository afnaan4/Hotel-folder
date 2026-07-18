
// AI Chatbot Logic
const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.getElementById('chat-window');
const sendBtn = document.getElementById('send-btn');
const userMsgInput = document.getElementById('user-msg');
const chatBox = document.getElementById('chat-box');

chatToggle.onclick = () => chatWindow.classList.toggle('hidden');

sendBtn.onclick = handleChat;
userMsgInput.onkeypress = (e) => { if(e.key === 'Enter') handleChat(); };

function handleChat() {
    let text = 

userMsgInput.value.trim().toLowerCase();
    if(text === "") return;

    // Show User Message
    chatBox.innerHTML += `<p style="margin-bottom:10px;"><strong>You:</strong> ${userMsgInput.value}</p>`;
    userMsgInput.value = "";

    // AI Response Simulation
    setTimeout(() => {
        let response = "I'm sorry, I didn't quite get that. Can you please contact our reception?";
        
        if(text.includes("hello") || text.includes("hi")) {
            response = "Welcome to Royal Hotel! How can I help you today?";
        } else if(text.includes("price") || 

text.includes("cost")) {
            response = "Our rooms range from $55 to $150 per night. You can check the Booking section for details.";
        } else if(text.includes("food") || text.includes("menu")) {
            response = "We serve delicious local and international dishes. Click 'View Menu' in our Services section!";
        } else if(text.includes("location") || text.includes("where")) {
            response = "We are located in the heart of Hargeisa. Check the map on our website!";
        }

        chatBox.innerHTML += `<p style="color:#0c2461; margin-bottom:10px;"><strong>AI:</strong> ${response}</p>`;
        chatBox.scrollTop = 

chatBox.scrollHeight;
    }, 600);
}

// Menu Modal Logic
const modal = document.getElementById('menu-modal');
function openMenu() { modal.classList.remove('hidden'); }
function closeMenu() { modal.classList.add('hidden'); }

// Booking Form Handling
document.getElementById('hotel-booking-form').onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('fullname').value;
    this.classList.add('hidden');
    const confirmMsg = 

document.getElementById('confirmation-msg');
    confirmMsg.classList.remove('hidden');
    confirmMsg.innerHTML = `<div class="success-card">✅ Excellence! ${name}, your booking request has been sent successfully.</div>`;
};