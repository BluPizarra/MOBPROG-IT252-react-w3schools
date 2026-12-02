import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: props.campus || 'Magallanes, Makati City',
      institution: props.institution || 'Asia Pacific College',
      program: props.program || 'BS Information Technology',
    };
  }

  render() {
    const { campus, institution, program } = this.state;

    return (
      <section
        className="apc-banner"
        title="Official Student Status"
        aria-label="Academic Credential Banner"
      >
        <p>
          <strong>{program}</strong>
        </p>
        <p className="apc-badge-meta">
          {institution} &mdash; {campus} &bull; School of Computing and
          Information Technologies
        </p>
      </section>
    );
  }
}

export default LegacyBadge;
