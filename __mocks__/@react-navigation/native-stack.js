const React = require('react');

function Navigator({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Screen() {
  return null;
}

function createNativeStackNavigator() {
  return {
    Navigator,
    Screen,
  };
}

module.exports = {
  createNativeStackNavigator,
};