const React = require('react');

function Navigator({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Screen() {
  return null;
}

function createBottomTabNavigator() {
  return {
    Navigator,
    Screen,
  };
}

module.exports = {
  createBottomTabNavigator,
};