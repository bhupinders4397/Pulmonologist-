
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuBtn.innerHTML = navLinks.classList.contains('open')
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const wasOpen = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(faq => {
      faq.classList.remove('active');
    });

    if (!wasOpen) item.classList.add('active');
  });
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Footer year
document.getElementById('year').textContent =
  new Date().getFullYear();

// Appointment form
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Change this to doctor's actual WhatsApp number
  const doctorNumber = '91XXXXXXXXXX';

  const name = document.getElementById('patientName').value.trim();
  const phone = document.getElementById('patientPhone').value.trim();
  const date = document.getElementById('date').value || 'Not specified';
  const type = document.getElementById('type').value;
  const message = document.getElementById('message').value.trim();

  const text = `Appointment Request
Name: ${name}
Phone: ${phone}
Date: ${date}
Consultation: ${type}
Message: ${message}`;

  window.open(
    'https://wa.me/' + doctorNumber + '?text=' + encodeURIComponent(text),
    '_blank',
    'noopener'
  );
});
