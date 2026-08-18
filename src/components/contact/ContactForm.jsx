import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { Button } from '../common/Button';
import { validateContactForm } from '../../utils/validators';
import { sendContactMessage } from '../../services/contactService';
import { useToast } from '../../context/ToastContext';

const initialValues = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [statusMessage, setStatusMessage] = useState('');
  const { showToast } = useToast();

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    try {
      await sendContactMessage(values);
      setStatus('success');
      setStatusMessage('Message sent successfully!');
      showToast('Message sent successfully!', 'success');
      setValues(initialValues);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err.message || 'Something went wrong. Please try again.');
      showToast('Something went wrong.', 'error');
    }
  };

  const fieldClass = (field) =>
    `w-full rounded-md border bg-surface px-4 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-green ${
      errors[field] ? 'border-danger' : 'border-border'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4" aria-describedby={status === 'error' ? 'form-status' : undefined}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-text-secondary">Name</label>
          <input id="name" type="text" value={values.name} onChange={handleChange('name')} className={fieldClass('name')} aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-text-secondary">Email</label>
          <input id="email" type="email" value={values.email} onChange={handleChange('email')} className={fieldClass('email')} aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-text-secondary">Subject</label>
        <input id="subject" type="text" value={values.subject} onChange={handleChange('subject')} className={fieldClass('subject')} aria-invalid={Boolean(errors.subject)} />
        {errors.subject && <p className="mt-1 text-xs text-danger">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-text-secondary">Message</label>
        <textarea id="message" rows={5} value={values.message} onChange={handleChange('message')} className={fieldClass('message')} aria-invalid={Boolean(errors.message)} />
        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
      </div>

      <Button type="submit" disabled={status === 'loading'} className="self-start">
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={16} /> Send Message
          </>
        )}
      </Button>

      {status === 'error' && (
        <p id="form-status" role="alert" className="text-sm text-danger">
          {statusMessage}
        </p>
      )}
      {status === 'success' && (
        <p id="form-status" role="status" className="text-sm text-accent-green">
          {statusMessage}
        </p>
      )}
    </form>
  );
}
