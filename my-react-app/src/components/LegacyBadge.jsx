import { Component } from 'react';

/**
 * ES6 Class Component displaying verified academic standing and campus metadata.
 */
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: props.campus || 'Magallanes, Makati City',
      institution: props.institution || 'Asia Pacific College',
      program: props.program || 'BS Information Technology',
      yearLevel: props.yearLevel || 'Sophomore',
      showCredentialId: false,
    };
  }

  toggleCredentialDetails = () => {
    this.setState((prevState) => ({
      showCredentialId: !prevState.showCredentialId,
    }));
  };

  render() {
    const { campus, institution, program, yearLevel, showCredentialId } =
      this.state;

    return (
      <section
        className="apc-banner"
        title="Official Student Status"
        aria-label="Academic Credential Banner"
      >
        <div>
          <p>
            <strong>{program}</strong> &bull; {yearLevel} Standing
          </p>
          <p className="apc-badge-meta">
            {institution} &mdash; {campus}
            {showCredentialId ? ' • School of Computing & IT (SOCIT)' : ''}
          </p>
        </div>

        <button
          type="button"
          className="apc-badge-pill"
          onClick={this.toggleCredentialDetails}
          aria-expanded={showCredentialId}
        >
          {showCredentialId ? 'Verified • SOCIT APC' : 'Academic Standing'}
        </button>
      </section>
    );
  }
}

export default LegacyBadge;
