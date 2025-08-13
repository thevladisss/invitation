// California Adventure Invitation - Interactive Features

// Function to handle date submission
function submitDate() {
  const dateInput = document.getElementById('trip-date');
  const selectedDate = dateInput.value;
  
  if (!selectedDate) {
    alert('Please select a date for your California adventure!');
    return;
  }
  
  // Format the date for display
  const formattedDate = new Date(selectedDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Create a celebration message
  const message = `🎉 Amazing choice! Your California adventure is set for ${formattedDate}! 🎉\n\nLet's start planning this incredible journey together!`;
  
  alert(message);
  
  // Add some visual feedback
  const submitBtn = document.querySelector('.submit-btn');
  submitBtn.textContent = 'Date Confirmed! 🎯';
  submitBtn.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
  
  // Reset button after a few seconds
  setTimeout(() => {
    submitBtn.textContent = 'Let\'s Plan This Trip!';
    submitBtn.style.background = 'linear-gradient(45deg, #3498db, #2980b9)';
  }, 3000);
}

// Add smooth scrolling for better navigation
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scrolling to all internal links
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Add some interactive animations
  const airplaneCards = document.querySelectorAll('.airplane-card');
  
  airplaneCards.forEach((card, index) => {
    // Add staggered animation on page load
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.6s ease';
      
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 100);
    }, index * 200);
  });
  
  // Add parallax effect to hero section
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
      hero.style.transform = `translateY(${rate}px)`;
    }
  });
  
  // Set minimum date to today for the date picker
  const dateInput = document.getElementById('trip-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Set a default date (3 months from now)
    const defaultDate = new Date();
    defaultDate.setMonth(defaultDate.getMonth() + 3);
    dateInput.value = defaultDate.toISOString().split('T')[0];
  }
  
  // Add some fun interactive elements
  const highlightItems = document.querySelectorAll('.highlight-item');
  
  highlightItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.background = '#e8f4fd';
      this.style.border = '2px solid #3498db';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.background = '#f8f9fa';
      this.style.border = 'none';
    });
  });
  
  // Add a countdown timer effect to the main title
  const mainTitle = document.querySelector('.main-title');
  if (mainTitle) {
    let originalText = mainTitle.textContent;
    let dots = '';
    
    setInterval(() => {
      dots = dots.length >= 3 ? '' : dots + '.';
      mainTitle.textContent = originalText + dots;
    }, 500);
  }
});

// Add some California-themed easter eggs
function addCaliforniaMagic() {
  // Random California facts that appear on hover
  const facts = [
    "California has the world's tallest trees!",
    "The Golden Gate Bridge is actually red, not gold!",
    "California produces 90% of US wine!",
    "Hollywood was originally a farming community!",
    "California has more national parks than any other state!"
  ];
  
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  
  // Create a floating fact bubble
  const factBubble = document.createElement('div');
  factBubble.textContent = randomFact;
  factBubble.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(52, 152, 219, 0.9);
    color: white;
    padding: 20px;
    border-radius: 15px;
    font-size: 1.2rem;
    z-index: 1000;
    animation: fadeInOut 3s ease-in-out;
  `;
  
  document.body.appendChild(factBubble);
  
  // Remove the bubble after animation
  setTimeout(() => {
    document.body.removeChild(factBubble);
  }, 3000);
}

// Add CSS animation for the fact bubble
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
  }
`;
document.head.appendChild(style);

// Add click event to trigger California magic
document.addEventListener('click', function(e) {
  // Only trigger on certain elements to avoid spam
  if (e.target.classList.contains('main-title') || 
      e.target.classList.contains('hero') ||
      e.target.classList.contains('airplane-section')) {
    addCaliforniaMagic();
  }
});
