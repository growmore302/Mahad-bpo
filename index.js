document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        faqItem.classList.toggle('active');
        
        // This is a simple toggle. In the future, we can add more logic here.
        const answer = faqItem.querySelector('.faq-answer');
        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents page from refreshing

    // 1. Get the values from the form
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const service = document.getElementById('userLanguage').value;
    const message = document.getElementById('userMessage').value;

    // 2. Your WhatsApp Number
    const myNumber = "14099345662";

    // 3. Create the formatted message
    // %0a is the code for a "new line" in a URL
    const finalMessage = "Hello Mahad BPO! I would like to request a proposal.%0a%0a" +
        "*Name:* " + name + "%0a" +
        "*Email:* " + email + "%0a" +
        "*Service:* " + service + "%0a" +
        "*Details:* " + message;

    // 4. Open WhatsApp
    const whatsappUrl = "https://wa.me/" + myNumber + "?text=" + finalMessage;
    
    window.open(whatsappUrl, '_blank').focus();
});
