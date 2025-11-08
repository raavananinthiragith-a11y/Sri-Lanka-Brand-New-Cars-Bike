// script.js
function showDetails(details) {
    document.getElementById('details-text').innerText = details;
    document.getElementById('details-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('details-modal').style.display = 'none';
}

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Your inquiry has been sent! We will get back to you soon.');
    this.reset();
});