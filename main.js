// Contact Form Submission (Demo Only)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    const message = document.querySelector('.form-message');
    form?.addEventListener('submit', function(e) {
        e.preventDefault();
        message.style.display = 'block';
        message.innerText = 'Thank you for your message! (실제 전송 기능은 미구현)';
        form.reset();
        setTimeout(() => {
            message.style.display = 'none';
        }, 2500);
    });
});
