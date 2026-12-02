import { forwardRef, useRef, useState } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.72rem 0.9rem',
      borderRadius: '8px',
      border: '1px solid var(--border, #102a71)',
      backgroundColor: 'var(--bg, #00112e)',
      color: 'var(--text, #fffdf0)',
      fontSize: '0.94rem',
      outline: 'none',
    }}
  />
));

CustomInput.displayName = 'CustomInput';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  inquiryType: 'Internship',
  message: '',
  subscribe: false,
  contactMethod: 'Email',
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState(null);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrorMsg('');
    setSubmittedDetails(null);
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setErrorMsg('Please enter your name before sending.');
      nameInputRef.current?.focus();
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please provide a valid email address.');
      emailInputRef.current?.focus();
      return;
    }

    setErrorMsg('');
    setSubmittedDetails({
      ...formData,
      submittedAt: new Date().toLocaleTimeString(),
    });
  };

  const wrapperStyle = {
    maxWidth: '720px',
    margin: '1.25rem auto',
    backgroundColor: 'var(--surface, #001840)',
    color: 'var(--text, #fffdf0)',
    border: '1px solid var(--border, #102a71)',
    borderTop: '4px solid #f5c400',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: 'var(--shadow-md)',
  };

  const labelStyle = {
    display: 'block',
    fontWeight: 600,
    fontSize: '0.86rem',
    marginBottom: '0.45rem',
    color: 'var(--text, #fffdf0)',
    letterSpacing: '0.01em',
  };

  const rowGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1rem',
    marginBottom: '1.1rem',
  };

  const selectStyle = {
    width: '100%',
    padding: '0.72rem 0.9rem',
    borderRadius: '8px',
    border: '1px solid var(--border, #102a71)',
    backgroundColor: 'var(--bg, #00112e)',
    color: 'var(--text, #fffdf0)',
    fontSize: '0.94rem',
  };

  const primaryButtonStyle = {
    backgroundColor: '#102a71',
    color: '#ffdc5f',
    border: '1px solid #f5c400',
    borderRadius: '8px',
    padding: '0.68rem 1.35rem',
    fontWeight: 700,
    fontSize: '0.92rem',
    cursor: 'pointer',
  };

  const ghostButtonStyle = {
    backgroundColor: 'transparent',
    color: 'var(--text-muted, #c8d2eb)',
    border: '1px solid var(--border, #102a71)',
    borderRadius: '8px',
    padding: '0.68rem 1.1rem',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer',
  };

  const focusButtonStyle = {
    backgroundColor: '#f5c400',
    color: '#001840',
    border: 'none',
    borderRadius: '7px',
    padding: '0.48rem 0.9rem',
    fontWeight: 700,
    fontSize: '0.82rem',
    cursor: 'pointer',
  };

  return (
    <section aria-label="Contact Form">
      <form onSubmit={handleSubmit} style={wrapperStyle} noValidate>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            paddingBottom: '1.25rem',
            marginBottom: '1.35rem',
            borderBottom: '1px solid var(--border, #102a71)',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '1.45rem',
                color: 'var(--apc-heading, #ffdc5f)',
              }}
            >
              Get in Touch
            </h2>
            <p
              style={{
                margin: '0.3rem 0 0',
                fontSize: '0.9rem',
                color: 'var(--text-muted, #c8d2eb)',
              }}
            >
              Inquiries for internships, software builds, and collaborations.
            </p>
          </div>

          <button
            type="button"
            style={focusButtonStyle}
            onClick={() => nameInputRef.current?.focus()}
          >
            Focus Name
          </button>
        </div>

        <div style={rowGridStyle}>
          <div>
            <label htmlFor="contact-name" style={labelStyle}>
              Full Name
            </label>
            <CustomInput
              ref={nameInputRef}
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="contact-email" style={labelStyle}>
              Email Address
            </label>
            <CustomInput
              ref={emailInputRef}
              id="contact-email"
              type="email"
              name="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div style={rowGridStyle}>
          <div>
            <label htmlFor="inquiry-type" style={labelStyle}>
              Inquiry Purpose
            </label>
            <select
              id="inquiry-type"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="Internship">Internship / OJT Opportunity</option>
              <option value="Collaboration">Project Collaboration</option>
              <option value="Freelance">Web / Software Development</option>
              <option value="General">General Inquiry</option>
            </select>
          </div>

          <div>
            <span style={labelStyle}>Preferred Reply Channel</span>
            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap',
                paddingTop: '0.45rem',
              }}
            >
              {['Email', 'LinkedIn', 'GitHub'].map((channel) => (
                <label
                  key={channel}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="contactMethod"
                    value={channel}
                    checked={formData.contactMethod === channel}
                    onChange={handleChange}
                  />
                  {channel}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.1rem' }}>
          <label htmlFor="contact-message" style={labelStyle}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            placeholder="Share details regarding the role, project scope, or timeline..."
            value={formData.message}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.75rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid var(--border, #102a71)',
              backgroundColor: 'var(--bg, #00112e)',
              color: 'var(--text, #fffdf0)',
              fontSize: '0.94rem',
              resize: 'vertical',
            }}
          />
        </div>

        <div style={{ marginBottom: '1.35rem' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontSize: '0.92rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />
            Send me a copy of your Resume (PDF)
          </label>
        </div>

        {errorMsg && (
          <div
            role="alert"
            style={{
              marginBottom: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(245, 196, 0, 0.14)',
              borderLeft: '4px solid #f5c400',
              color: 'var(--text, #fffdf0)',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}
          >
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="submit" style={primaryButtonStyle}>
            Send Inquiry
          </button>
          <button type="button" style={ghostButtonStyle} onClick={handleReset}>
            Clear Form
          </button>
        </div>

        {submittedDetails && (
          <div
            role="status"
            style={{
              marginTop: '1.35rem',
              padding: '1rem 1.15rem',
              borderRadius: '8px',
              backgroundColor: 'var(--surface-alt, #102a71)',
              borderLeft: '4px solid #f5c400',
              color: 'var(--text, #fffdf0)',
              fontSize: '0.92rem',
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>
              Inquiry Recorded ({submittedDetails.submittedAt})
            </div>
            <div>
              Thank you, <strong>{submittedDetails.name}</strong> (
              {submittedDetails.email}). Purpose:{' '}
              <strong>{submittedDetails.inquiryType}</strong> &bull; Preferred
              reply: <strong>{submittedDetails.contactMethod}</strong> &bull;
              Resume copy:{' '}
              <strong>
                {submittedDetails.subscribe ? 'Requested' : 'Not requested'}
              </strong>
              .
            </div>
          </div>
        )}
      </form>
    </section>
  );
};

export default ContactForm;
