import { useEffect, useRef } from 'react';

/**
 * Higher-Order Component (HOC) that logs component mount, render count,
 * and unmount lifecycle events to the console.
 */
export function withLogger(WrappedComponent, customName) {
  const componentName =
    customName || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function LoggedComponent(props) {
    const renderCountRef = useRef(0);
    renderCountRef.current += 1;

    useEffect(() => {
      console.info(
        `[withLogger] ${componentName} mounted at ${new Date().toLocaleTimeString()}`
      );
      return () => {
        console.info(
          `[withLogger] ${componentName} unmounted (total renders: ${renderCountRef.current})`
        );
      };
    }, []);

    return <WrappedComponent {...props} />;
  }

  LoggedComponent.displayName = `withLogger(${componentName})`;
  return LoggedComponent;
}

export default withLogger;
