// Toggle mobile navigation drawer
const toggleBtn = document.getElementById('mobileToggle');
const menuList = document.getElementById('menuList');

if (toggleBtn && menuList) {
  toggleBtn.addEventListener('click', () => {
    menuList.classList.toggle('open');
  });
}

// Validate Project Inquiry Form
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Reset feedback messages
    const fields = ['clientName', 'clientEmail', 'clientPhone', 'projectDetails'];
    fields.forEach((id) => {
      document.getElementById(`${id}Err`).textContent = '';
    });
    document.getElementById('submitFeedback').textContent = '';

    // Capture inputs
    const nameVal = document.getElementById('clientName').value.trim();
    const emailVal = document.getElementById('clientEmail').value.trim();
    const phoneVal = document.getElementById('clientPhone').value.trim();
    const detailsVal = document.getElementById('projectDetails').value.trim();

    let formOk = true;

    if (nameVal.length < 3) {
      document.getElementById('clientNameErr').textContent = 'Full name must be at least 3 characters.';
      formOk = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      document.getElementById('clientEmailErr').textContent = 'Enter a valid email address.';
      formOk = false;
    }

    if (!/^\d{10}$/.test(phoneVal)) {
      document.getElementById('clientPhoneErr').textContent = 'Enter a valid 10-digit phone number.';
      formOk = false;
    }

    if (detailsVal.length < 15) {
      document.getElementById('projectDetailsErr').textContent = 'Please describe your project in at least 15 characters.';
      formOk = false;
    }

    if (formOk) {
      document.getElementById('submitFeedback').textContent =
        'Request received! Our architecture team will call you within 24 hours.';
      inquiryForm.reset();
    }
  });
}
