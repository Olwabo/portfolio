// MOBILE MENU TOGGLE
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      navLinks.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 780) {
          navLinks.classList.remove('open');
          const icon = menuToggle.querySelector('i');
          if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
          }
        }
      });
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else if (currentPage === 'index.html' && href === 'index.html') {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  console.log('Olwabo Salelo Portfolio — Welcome!');
});

function handleSubmit(event) {
  event.preventDefault();
  
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  formMessage.style.display = 'none';
  
  if (!name || !email || !message) {
    showMessage('Please fill in all required fields.', 'error');
    return false;
  }
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return false;
  }
  
  submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  submitBtn.disabled = true;
  
  const data = {
    name: name,
    email: email,
    subject: subject || 'Portfolio Contact',
    message: message
  };
  
  console.log('Sending data:', data);
  
  fetch('https://formspree.io/f/xjyvryjg', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(data)
  })
  .then(response => {
    console.log('Response status:', response.status);
    if (response.ok) {
      return response.json();
    } else {
      return response.json().then(err => {
        console.error('Formspree error:', err);
        throw new Error(err.error || 'Form submission failed');
      });
    }
  })
  .then(data => {
    console.log('Success response:', data);
    showMessage('Thank you, ' + name + '! Your message has been sent. I\'ll get back to you soon.', 'success');
    form.reset();
  })
  .catch(error => {
    console.error('Error details:', error);
    showMessage('Error: ' + error.message + '. Please try again or email me directly at saleloolwabo99@gmail.com', 'error');
  })
  .finally(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  });
  
  return false;
}

function showMessage(text, type) {
  const formMessage = document.getElementById('formMessage');
  formMessage.innerHTML = text;
  formMessage.style.display = 'block';
  
  if (type === 'success') {
    formMessage.style.background = '#ecfdf5';
    formMessage.style.color = '#065f46';
    formMessage.style.border = '1px solid #a7f3d0';
  } else {
    formMessage.style.background = '#fef2f2';
    formMessage.style.color = '#b91c1c';
    formMessage.style.border = '1px solid #fecaca';
  }
  
  clearTimeout(window.messageTimeout);
  window.messageTimeout = setTimeout(() => {
    formMessage.style.display = 'none';
  }, 8000);
}