import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: 'Magallanes, Makati City',
    };
  }

  render() {
    const program = this.props.program || 'BSIT Sophomore';

    return (
      <div className="apc-banner" title="Official Student Status">
        <p>
          <strong>{program}</strong> • Asia Pacific College ({this.state.campus})
        </p>
      </div>
    );
  }
}

export default LegacyBadge;
