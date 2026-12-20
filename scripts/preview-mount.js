(function () {
  'use strict';

  const React = window.React;
  const entry = window.__sportsModule;
  if (!entry || typeof entry.factory !== 'function') {
    throw new Error('lib/client.js did not register through __ModuleLoader__');
  }

  const moduleExports = entry.factory((id) => {
    if (id === 'react') return React;
    throw new Error(`Unexpected external dependency: ${id}`);
  });

  const registered = [];
  const uiSymbol = Symbol.for('dsh-ustc-campus.ui.v1');
  window[uiSymbol] = {
    registerServiceCard(spec) {
      registered.push(spec);
      return () => {
        const index = registered.indexOf(spec);
        if (index >= 0) registered.splice(index, 1);
      };
    }
  };

  let cleanup = null;
  moduleExports.apply({
    effect(fn) {
      cleanup = fn();
    }
  });

  const spec = registered[0];
  if (!spec) throw new Error('Service card was not registered');

  const params = new URLSearchParams(window.location.search);
  const withKit = params.get('kit') !== '0';
  const kit = withKit ? {
    MdBadge: ({ tone = 'neutral', children }) => React.createElement(
      'span',
      { className: `uc-badge uc-badge--${tone}` },
      children
    ),
    MdButton: ({ variant = 'tonal', size = 'sm', className = '', children, ...rest }) => React.createElement(
      'button',
      {
        type: 'button',
        ...rest,
        className: ['uc-btn', `uc-btn--${variant}`, size === 'sm' ? 'uc-btn--sm' : '', className].filter(Boolean).join(' ')
      },
      children
    ),
    MdStatusBanner: ({ tone = 'info', children }) => React.createElement(
      'div',
      { className: `uc-banner uc-banner--${tone}`, role: tone === 'error' ? 'alert' : 'status' },
      children
    ),
    SafeLink: ({ href, className = 'uc-link', showIcon = true, children, ...rest }) => React.createElement(
      'a',
      { href, className, target: '_blank', rel: 'noopener noreferrer', ...rest },
      React.createElement('span', null, children),
      showIcon ? React.createElement('span', { 'aria-hidden': 'true' }, ' ↗') : null
    )
  } : undefined;

  const root = window.ReactDOMClient.createRoot(document.getElementById('app'));
  root.render(React.createElement(spec.Component, { active: true, kit }));
  window.__preview = { specId: spec.id, withKit, cleanup };
})();
