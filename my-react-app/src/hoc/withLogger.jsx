import { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  function LoggedComponent(props) {
    useEffect(() => {
      console.log(`Recruiter viewed: ${componentName}`);
    }, []);

    return <WrappedComponent {...props} />;
  }

  LoggedComponent.displayName = `withLogger(${componentName || WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return LoggedComponent;
};

export default withLogger;
