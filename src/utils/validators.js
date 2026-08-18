const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values) {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = 'Name is required.';
  }

  if (!values.email?.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.subject?.trim()) {
    errors.subject = 'Subject is required.';
  }

  const message = values.message?.trim() || '';
  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 20) {
    errors.message = 'Message should be at least 20 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message should be under 2000 characters.';
  }

  return errors;
}
