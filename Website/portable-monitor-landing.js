// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
  
    faqItems.forEach(item => {
      const questionButton = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
  
      questionButton.addEventListener('click', () => {
        item.classList.toggle('active');
        questionButton.classList.toggle('active');
      });
    });
  });