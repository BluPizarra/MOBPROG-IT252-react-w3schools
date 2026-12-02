import { Component } from 'react';

/**
 * Class Component demonstrating React constructor state, lifecycle methods
 * (componentDidMount / componentWillUnmount), and setState updates.
 */
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      endorsements: props.initialEndorsements ?? 3,
      sessionSeconds: 0,
    };
  }

  componentDidMount() {
    this.timerId = window.setInterval(() => {
      this.setState((prevState) => ({
        sessionSeconds: prevState.sessionSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerId) {
      window.clearInterval(this.timerId);
    }
  }

  handleEndorse = () => {
    this.setState((prevState) => ({
      endorsements: prevState.endorsements + 1,
    }));
  };

  render() {
    const { role = 'BS IT • 2nd Year', institution = 'Asia Pacific College' } =
      this.props;
    const { endorsements, sessionSeconds } = this.state;

    return (
      <aside className="legacy-badge" aria-label="Academic status class component">
        <div className="legacy-badge-top">
          <div>
            <div className="legacy-badge-title">
              Class Component Badge — {role}
            </div>
            <div className="legacy-badge-meta">
              {institution} • Active session: {sessionSeconds}s
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={this.handleEndorse}
          >
            Endorse ({endorsements})
          </button>
        </div>
      </aside>
    );
  }
}

export default LegacyBadge;
