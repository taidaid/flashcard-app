// __mocks__/@react-navigation/native.js
// Mock React Navigation native module

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockUseRoute = jest.fn();
const mockUseNavigation = jest.fn(() => ({
  navigate: mockNavigate,
  goBack: mockGoBack,
}));

module.exports = {
  useRoute: mockUseRoute,
  useNavigation: mockUseNavigation,
  RouteProp: jest.fn(),
  NavigationContainer: ({ children }) => children,
  // Export mock functions for test access
  __mockNavigate: mockNavigate,
  __mockGoBack: mockGoBack,
  __mockUseRoute: mockUseRoute,
  __mockUseNavigation: mockUseNavigation,
};
