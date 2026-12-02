import { forwardRef, useRef, useState } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.68rem 0.85rem',
      borderRadius: '7px',
      border: '1px solid var(--border, #102a71)',
      backgroundColor: 'var(--bg, #00112e)',
      color: 'var(--text, #fffdf0)',
      fontSize: '0.95rem',
    }}
  />
));

CustomInput.displayName = 'CustomInput';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email',
  });
  const [submittedNote, setSubmittedNote] = useState('');

  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedNote(
      `Thank you, ${formData.name}! Your ${formData.inquiryType} inquiry via ${formData.contactMethod} has been recorded.`
    );
  };

  const cardStyle = {
    backgroundColor: 'var(--surface, #001840)',
    color: 'var(--text, #fffdf0)',
    border: '1px solid var(--border, #102a71)',
    borderTop: '4px solid #f5c400',
    borderRadius: '10px',
    padding: '1.75rem',
    maxWidth: '600px',
    margin: '1.25rem auto',
    boxShadow: 'var(--shadow-md)',
  };

  const labelStyle = {
    display: 'block',
    fontWeight: 600,
    fontSize: '0.9rem',
    marginBottom: '0.4rem',
    color: 'var(--text, #fffdf0)',
  };

  const fieldGroupStyle = {
    marginBottom: '1rem',
  };

  const primaryButtonStyle = {
    backgroundColor: '#102a71',
    color: '#ffdc5f',
    border: '1px solid #f5c400',
    borderRadius: '7px',
    padding: '0.65rem 1.25rem',
    fontWeight: 700,
    fontSize: '0.92rem',
    cursor: 'pointer',
  };

  const secondaryButtonStyle = {
    backgroundColor: '#f5c400',
    color: '#001840',
    border: 'none',
    borderRadius: '7px',
    padding: '0.5rem 0.95rem',
    fontWeight: 700,
    fontSize: '0.85rem',
    cursor: 'pointer',
  };

  return (
    <form onSubmit={handleSubmit} style={cardStyle}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.25rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h3 style={{ margin: 0, color: 'var(--apc-heading, #ffdc5f)' }}>
            Connect with Me (Makati / Hybrid)
          </h3>
          <p
            style={{
              margin: '0.25rem 0 0',
              fontSize: '0.88rem',
              color: 'var(--text-muted, #c8d2eb)',
            }}
          >
            Open to OJT, internships, and collaborative builds.
          </p>
        </div>

        <button
          type="button"
          style={secondaryButtonStyle}
          onClick={() => nameInputRef.current?.focus()}
        >
          Focus Name Input
        </button>
      </div>

      <div style={fieldGroupStyle}>
        <label htmlFor="contact-name" style={labelStyle}>
          Full Name
        </label>
        <CustomInput
          ref={nameInputRef}
          id="contact-name"
          type="text"
          name="name"
          placeholder="Recruiter or Classmate Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div style={fieldGroupStyle}>
        <label htmlFor="inquiry-type" style={labelStyle}>
          Purpose
        </label>
        <select
          id="inquiry-type"
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          style={{
            width: '100%',
            padding: '0.65rem 0.85rem',
            borderRadius: '7px',
            border: '1px solid var(--border, #102a71)',
            backgroundColor: 'var(--bg, #00112e)',
            color: 'var(--text, #fffdf0)',
            fontSize: '0.95rem',
          }}
        >
          <option value="Internship">OJT / Internship Opportunity</option>
          <option value="Collab">APC Hackathon / Org Collab</option>
          <option value="Freelance">Freelance Web Project</option>
        </select>
      </div>

      <div style={fieldGroupStyle}>
        <span style={labelStyle}>Preferred Reply Channel</span>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={formData.contactMethod === 'Email'}
              onChange={handleChange}
            />
            Email
          </label>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="contactMethod"
              value="LinkedIn"
              checked={formData.contactMethod === 'LinkedIn'}
              onChange={handleChange}
            />
            LinkedIn
          </label>
        </div>
      </div>

      <div style={fieldGroupStyle}>
        <label htmlFor="contact-message" style={labelStyle}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          style={{
            width: '100%',
            padding: '0.68rem 0.85rem',
            borderRadius: '7px',
            border: '1px solid var(--border, #102a71)',
            backgroundColor: 'var(--bg, #00112e)',
            color: 'var(--text, #fffdf0)',
            fontSize: '0.95rem',
          }}
        />
      </div>

      <div style={fieldGroupStyle}>
        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      <button type="submit" style={primaryButtonStyle}>
        Send Message
      </button>

      {submittedNote && (
        <div
          role="status"
          style={{
            marginTop: '1rem',
            padding: '0.85rem 1rem',
            borderRadius: '7px',
            backgroundColor: 'var(--surface-alt, #102a71)',
            borderLeft: '4px solid #f5c400',
            color: 'var(--text, #fffdf0)',
            fontWeight: 600,
          }}
        >
          {submittedNote}
        </div>
      )}
    </form>
  );
};

export default ContactForm;
