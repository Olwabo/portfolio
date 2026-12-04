const themeToggleButton = document.getElementById('theme-toggle');
const themeIcon = themeToggleButton.querySelector('i');
const userThemePreference = localStorage.getItem('theme');

if (userThemePreference === 'light') {
  document.body.classList.add('light-mode');
  themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggleButton.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLightMode = document.body.classList.contains('light-mode');
  
  if (isLightMode) {
    localStorage.setItem('theme', 'light');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  } else {
    localStorage.setItem('theme', 'dark');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
  }
});

function handleSubmit(event) {
  event.preventDefault();
  
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.innerHTML;
  
  const userName = document.getElementById('name').value.trim();
  const userEmail = document.getElementById('email').value.trim();
  const emailSubject = document.getElementById('subject').value.trim();
  const emailMessage = document.getElementById('message').value.trim();
  
  formMessage.style.display = 'none';
  
  if (!userName || !userEmail || !emailMessage) {
    showMessage('Please fill in all required fields.', 'error');
    return false;
  }
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(userEmail)) {
    showMessage('Please enter a valid email address.', 'error');
    return false;
  }
  
  submitButton.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  submitButton.disabled = true;
  
  const formData = {
    name: userName,
    email: userEmail,
    subject: emailSubject || 'Portfolio Contact',
    message: emailMessage
  };
  
  fetch('https://formspree.io/f/xjyvryjg', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(response => {
    if (response.ok) {
      return response.json();
    } else {
      return response.json().then(errorResponse => {
        throw new Error(errorResponse.error || 'Form submission failed');
      });
    }
  })
  .then(() => {
    showMessage('Thank you, ' + userName + '! Your message has been sent. I\'ll get back to you soon.', 'success');
    form.reset();
  })
  .catch(error => {
    showMessage('Error: ' + error.message + '. Please try again or email me directly at saleloolwabo99@gmail.com', 'error');
  })
  .finally(() => {
    submitButton.innerHTML = originalButtonText;
    submitButton.disabled = false;
  });
  
  return false;
}

function showMessage(messageText, messageType) {
  const formMessage = document.getElementById('formMessage');
  formMessage.innerHTML = messageText;
  formMessage.style.display = 'block';
  
  if (messageType === 'success') {
    formMessage.style.background = 'rgba(34, 197, 94, 0.1)';
    formMessage.style.color = '#22c55e';
    formMessage.style.border = '1px solid rgba(34, 197, 94, 0.3)';
  } else {
    formMessage.style.background = 'rgba(239, 68, 68, 0.1)';
    formMessage.style.color = '#ef4444';
    formMessage.style.border = '1px solid rgba(239, 68, 68, 0.3)';
  }
  
  clearTimeout(window.messageTimeout);
  window.messageTimeout = setTimeout(() => {
    formMessage.style.display = 'none';
  }, 8000);
}