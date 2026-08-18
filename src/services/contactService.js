import { featureFlags } from '../config/site';

/**
 * Abstraction over the contact-form transport.
 * Wire up EmailJS, Formspree, or a custom backend here by setting
 * VITE_CONTACT_ENDPOINT and implementing the fetch call below.
 */
export async function sendContactMessage(payload) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (!featureFlags.contactBackend || !endpoint) {
    // No transport configured yet — surface this clearly instead of
    // pretending the message was sent.
    throw new Error(
      'No contact endpoint is configured yet. Set VITE_CONTACT_ENDPOINT in .env to connect EmailJS, Formspree, or a custom backend.'
    );
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('The message could not be sent. Please try again.');
  }

  return response.json().catch(() => ({}));
}
