// Accessible client-side validation for the contact form
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  var rules = {
    name: function (v) { return v.trim() ? '' : 'Please enter your full name.'; },
    email: function (v) {
      if (!v.trim()) return 'Please enter your email address.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address, for example name@example.com.';
    },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Please enter a message of at least 10 characters.'; }
  };

  function validateField(id) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + '-error');
    var msg = rules[id](input.value);
    if (msg) {
      error.textContent = msg;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      error.textContent = '';
      error.hidden = true;
      input.removeAttribute('aria-invalid');
    }
    return !msg;
  }

  Object.keys(rules).forEach(function (id) {
    document.getElementById(id).addEventListener('blur', function () { validateField(id); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = '';
    status.textContent = '';

    var firstInvalid = null;
    Object.keys(rules).forEach(function (id) {
      if (!validateField(id) && !firstInvalid) firstInvalid = document.getElementById(id);
    });

    if (firstInvalid) {
      status.className = 'is-error';
      status.textContent = 'Your message was not sent. Please fix the errors below and try again.';
      firstInvalid.focus();
      return;
    }

    // Demo only: replace with a real form endpoint (fetch/POST) in production
    status.textContent = 'Thank you! Your message has been sent. I will reply soon.';
    status.focus();
    form.reset();
  });
})();
