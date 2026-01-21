document.getElementById("supportForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your request has been submitted. Our team will contact you soon.");
});

function chatbotReply() {
    let userText = document.getElementById("userInput").value.toLowerCase();
    let reply = "";

    if (userText.includes("doctor")) {
        reply = "Our doctors are available from 9 AM to 6 PM.";
    } 
    else if (userText.includes("medicine")) {
        reply = "Free medicines are provided for registered patients.";
    }
    else if (userText.includes("emergency")) {
        reply = "For emergencies, please contact our helpline immediately.";
    }
    else {
        reply = "Thank you for your query. Our team will assist you shortly.";
    }

    document.getElementById("botReply").innerText = reply;
}
