// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('nav');
  
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      nav.classList.toggle('active');
      
      // Icon animation
      const icon = this.querySelector('i');
      if (nav.classList.contains('active')) {
        icon.classList.replace('bx-menu', 'bx-x');
      } else {
        icon.classList.replace('bx-x', 'bx-menu');
      }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
        nav.classList.remove('active');
        menuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
      }
    });
    
    // Close menu when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        nav.classList.remove('active');
        menuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
      });
    });
  }
  
  // Typing Effect for Homepage
  const typeTextElement = document.getElementById("type-text");
  if (typeTextElement) {
    const words = ["Coding", "Pengetikan", "PowerPoint"];
    let currentWordIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 60;
    const delayBetweenWords = 1000;

    function typeEffect() {
      const currentWord = words[currentWordIndex];

      if (isDeleting) {
        currentCharIndex--;
      } else {
        currentCharIndex++;
      }

      typeTextElement.textContent = currentWord.substring(0, currentCharIndex);

      let timeout = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && currentCharIndex === currentWord.length) {
        timeout = delayBetweenWords;
        isDeleting = true;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentWordIndex = (currentWordIndex + 1) % words.length;
        timeout = 300;
      }

      setTimeout(typeEffect, timeout);
    }

    typeEffect();
  }
});

// Testimonial Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
  const carousel = document.querySelector('.testimonial-container');
  const navButtons = document.querySelectorAll('.carousel-nav button');
  
  if (carousel && navButtons.length > 0) {
    // Update active nav button when scrolling
    carousel.addEventListener('scroll', function() {
      const scrollPosition = carousel.scrollLeft;
      const cardWidth = carousel.querySelector('.testimonial-list').offsetWidth;
      const activeIndex = Math.round(scrollPosition / cardWidth);
      
      navButtons.forEach((button, index) => {
        if (index === activeIndex) {
          button.classList.add('active');
        } else {
          button.classList.remove('active');
        }
      });
    });
    
    // Navigate when button clicked
    navButtons.forEach((button, index) => {
      button.addEventListener('click', function() {
        const cardWidth = carousel.querySelector('.testimonial-list').offsetWidth;
        carousel.scrollTo({
          left: cardWidth * index,
          behavior: 'smooth'
        });
        
        navButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
      });
    });
    
    // Auto-create navigation buttons based on testimonial count
    const testimonialCount = document.querySelectorAll('.testimonial-list').length;
    const navContainer = document.querySelector('.carousel-nav');
    
    if (navContainer && testimonialCount > 1) {
      navContainer.innerHTML = ''; // Clear existing buttons
      
      for (let i = 0; i < testimonialCount; i++) {
        const button = document.createElement('button');
        if (i === 0) button.classList.add('active');
        button.addEventListener('click', function() {
          const cardWidth = carousel.querySelector('.testimonial-list').offsetWidth;
          carousel.scrollTo({
            left: cardWidth * i,
            behavior: 'smooth'
          });
          
          document.querySelectorAll('.carousel-nav button').forEach(btn => {
            btn.classList.remove('active');
          });
          this.classList.add('active');
        });
        navContainer.appendChild(button);
      }
    }
  }
});
// script.js
function setTreeRating() {
  const ratings = document.querySelectorAll('.rating');
  
  ratings.forEach(rating => {
    const stars = rating.querySelectorAll('i');
    const ratingValue = parseInt(rating.getAttribute('data-rating'));
    
    stars.forEach((star, index) => {
      if (index < ratingValue) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', setTreeRating);
// Fungsi untuk mengatur rating pohon
function setTreeRating() {
  document.querySelectorAll('.rating').forEach(rating => {
    const value = parseInt(rating.dataset.rating);
    rating.querySelectorAll('i').forEach((star, idx) => {
      star.classList.toggle('active', idx < value);
    });
  });
}

// Panggil saat load dan resize
window.addEventListener('DOMContentLoaded', setTreeRating);
window.addEventListener('resize', setTreeRating);