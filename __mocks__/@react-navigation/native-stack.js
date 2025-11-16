// __mocks__/@react-navigation/native-stack.js
// Mock React Navigation native stack module

module.exports = {
  NativeStackNavigationProp: jest.fn(),
  createNativeStackNavigator: jest.fn(() => ({
    Navigator: ({ children }) => children,
    Screen: ({ children }) => children,
  })),
};
