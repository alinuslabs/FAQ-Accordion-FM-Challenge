const questions = document.querySelectorAll('.question')

document.querySelectorAll('.question').forEach(question => {
    question.addEventListener('click', () => {
        const card = question.closest('.question-card');
        const isActive = card.classList.contains('active');

        // Close all open cards first (accordion behaviour)
        document.querySelectorAll('.question-card').forEach(c => c.classList.remove('active'));

        // Re-open if it wasn't already open
        if (!isActive) card.classList.add('active');
    });
});