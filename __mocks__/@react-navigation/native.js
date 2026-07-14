const React = require('react');

const DefaultTheme = {
  dark: false,
  colors: {
    primary: '#4f46e5',
    background: '#f7f8fc',
    card: '#ffffff',
    text: '#111827',
    border: '#e5e7eb',
    notification: '#4f46e5',
  },
};

function NavigationContainer({ children }) {
  return React.createElement(React.Fragment, null, children);
}

module.exports = {
  DefaultTheme,
  NavigationContainer,
};