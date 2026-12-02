import { useRef, useState } from 'react';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  website: '',
  teamSize: 1,
  targetDate: '',
  priority: 3,
  swatchColor: '#50577a',
  topic: 'collaboration',
  contactMethod: 'email',
  interests: ['Frontend'],
  message: '',
  agreeTerms: false,
};

const INTEREST_OPTIONS = ['Frontend', 'Databases', 'Embedded'];

function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);

  // Refs for DOM focus management, uncontrolled input reading, and mutable counters
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const quickTagRef = useRef(null);
  const submissionCountRef = useRef(0);

  const handleFieldChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (type === 'checkbox' && name === 'interests') {
      setFormData((prev) => {
        const exists = prev.interests.includes(value);
        return {
          ...prev,
          interests: exists
            ? prev.interests.filter((item) => item !== value)
            : [...prev.interests, value],
        };
      });
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFocusName = () => {
    nameInputRef.current?.focus();
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setError('');
    setSubmittedPayload(null);
    if (quickTagRef.current) {
      quickTagRef.current.value = '';
    }
    nameInputRef.current?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      nameInputRef.current?.focus();
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      emailInputRef.current?.focus();
      return;
    }

    if (!formData.agreeTerms) {
      setError('Please confirm the inquiry acknowledgement checkbox before sending.');
      return;
    }

    submissionCountRef.current += 1;
    const quickTag = quickTagRef.current?.value.trim() || 'None';

    setError('');
    setSubmittedPayload({
      ...formData,
      quickTag,
      submissionNumber: submissionCountRef.current,
      submittedAt: new Date().toLocaleTimeString(),
    });
  };

  return (
    <div className="sass-card">
      <div className="section-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h3 className="section-title" style={{ fontSize: '1.2rem' }}>
            Contact &amp; Inquiry Form
          </h3>
          <p className="section-subtitle">
            Demonstrates controlled inputs (text, email, tel, url, number, date,
            range, color, select, radio, checkbox, textarea) alongside React refs.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleFocusName}
        >
          Focus Name Input
        </button>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="fullName">Full Name (text + ref)</label>
            <input
              ref={nameInputRef}
              id="fullName"
              name="fullName"
              type="text"
              className="form-control"
              placeholder="e.g. Bludylan Cyrus Pizarra"
              value={formData.fullName}
              onChange={handleFieldChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email Address (email + ref)</label>
            <input
              ref={emailInputRef}
              id="email"
              name="email"
              type="email"
              className="form-control"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleFieldChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number (tel)</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="form-control"
              placeholder="+63 900 000 0000"
              value={formData.phone}
              onChange={handleFieldChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="website">GitHub or Portfolio (url)</label>
            <input
              id="website"
              name="website"
              type="url"
              className="form-control"
              placeholder="https://github.com/BluPizarra"
              value={formData.website}
              onChange={handleFieldChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="topic">Inquiry Topic (select)</label>
            <select
              id="topic"
              name="topic"
              className="form-control"
              value={formData.topic}
              onChange={handleFieldChange}
            >
              <option value="collaboration">Project Collaboration</option>
              <option value="internship">Internship Opportunity</option>
              <option value="academic">Academic / Coursework</option>
              <option value="feedback">General Feedback</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="teamSize">Collaborators Count (number)</label>
            <input
              id="teamSize"
              name="teamSize"
              type="number"
              min="1"
              max="20"
              className="form-control"
              value={formData.teamSize}
              onChange={handleFieldChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="targetDate">Target Date (date)</label>
            <input
              id="targetDate"
              name="targetDate"
              type="date"
              className="form-control"
              value={formData.targetDate}
              onChange={handleFieldChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="quickTag">Uncontrolled Reference Tag (useRef)</label>
            <input
              ref={quickTagRef}
              id="quickTag"
              type="text"
              className="form-control"
              placeholder="Optional tag read via ref"
              defaultValue="MOBPROG-IT252"
            />
          </div>

          <div className="form-field">
            <label htmlFor="priority">
              Priority Level: {formData.priority} / 5 (range)
            </label>
            <input
              id="priority"
              name="priority"
              type="range"
              min="1"
              max="5"
              className="form-control"
              value={formData.priority}
              onChange={handleFieldChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="swatchColor">
              Preferred Swatch ({formData.swatchColor}) (color)
            </label>
            <input
              id="swatchColor"
              name="swatchColor"
              type="color"
              className="form-control"
              value={formData.swatchColor}
              onChange={handleFieldChange}
            />
          </div>
        </div>

        <fieldset className="form-fieldset">
          <legend>Preferred Contact Method (radio)</legend>
          <div className="option-row">
            {['email', 'github', 'discord'].map((method) => (
              <label key={method} className="option-label">
                <input
                  type="radio"
                  name="contactMethod"
                  value={method}
                  checked={formData.contactMethod === method}
                  onChange={handleFieldChange}
                />
                {method.charAt(0).toUpperCase() + method.slice(1)}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>Areas of Interest (multi-checkbox)</legend>
          <div className="option-row">
            {INTEREST_OPTIONS.map((interest) => (
              <label key={interest} className="option-label">
                <input
                  type="checkbox"
                  name="interests"
                  value={interest}
                  checked={formData.interests.includes(interest)}
                  onChange={handleFieldChange}
                />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="form-field">
          <label htmlFor="message">Message (textarea)</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            className="form-control"
            placeholder="Write a brief note about your project or question..."
            value={formData.message}
            onChange={handleFieldChange}
          />
        </div>

        <label className="option-label">
          <input
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleFieldChange}
          />
          I confirm this message is ready for preview submission.
        </label>

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            Submit Inquiry
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReset}
          >
            Reset Form
          </button>
        </div>
      </form>

      {submittedPayload && (
        <div className="form-success" style={{ marginTop: '1.15rem' }}>
          <strong>
            Preview Submitted (#{submittedPayload.submissionNumber} at{' '}
            {submittedPayload.submittedAt})
          </strong>
          <p style={{ margin: '0.4rem 0 0' }}>
            From <strong>{submittedPayload.fullName}</strong> (
            {submittedPayload.email}) via{' '}
            <strong>{submittedPayload.contactMethod}</strong> • Topic:{' '}
            <strong>{submittedPayload.topic}</strong> • Interests:{' '}
            {submittedPayload.interests.length > 0
              ? submittedPayload.interests.join(', ')
              : 'None'}{' '}
            • Ref Tag: <code>{submittedPayload.quickTag}</code>
          </p>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
