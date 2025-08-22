document.addEventListener('DOMContentLoaded', function () {
  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + targetId);
      }
    });
  });

  // Contact form validation
  var form = document.querySelector('form');
  if (!form) return;

  function clearErrors() {
    form.querySelectorAll('.form-error').forEach(function (el) { el.remove(); });
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) { el.removeAttribute('aria-invalid'); el.style.borderColor = ''; });
  }

  function showError(field, message) {
    var err = document.createElement('div');
    err.className = 'form-error';
    err.textContent = message;
    err.style.color = '#b91c1c';
    err.style.fontSize = '13px';
    err.style.marginTop = '6px';
    field.setAttribute('aria-invalid', 'true');
    field.style.borderColor = '#b91c1c';
    field.parentNode.appendChild(err);
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isPhone(value) {
    var digits = value.replace(/[^0-9]/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    var name = form.querySelector('[name="name"]');
    var contact = form.querySelector('[name="contact"]');
    var message = form.querySelector('[name="message"]');
    var firstInvalid = null;

    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      firstInvalid = firstInvalid || name;
    }

    var contactVal = contact.value.trim();
    if (!contactVal) {
      showError(contact, 'Please provide a phone or email');
      firstInvalid = firstInvalid || contact;
    } else {
      if (contactVal.indexOf('@') !== -1) {
        if (!isEmail(contactVal)) {
          showError(contact, 'Please enter a valid email address');
          firstInvalid = firstInvalid || contact;
        }
      } else {
        if (!isPhone(contactVal)) {
          showError(contact, 'Please enter a valid phone number');
          firstInvalid = firstInvalid || contact;
        }
      }
    }

    if (!message.value.trim()) {
      showError(message, 'Please enter a brief message');
      firstInvalid = firstInvalid || message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      setTimeout(function () {
        submitBtn.textContent = 'Sent';
        submitBtn.disabled = false;
      }, 900);
    }
  });
});
