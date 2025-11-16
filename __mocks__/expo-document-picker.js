// __mocks__/expo-document-picker.js

// Provide a simple default export if the module uses one
const mockedModule = {
  // Mock an asynchronous function
  getDocumentAsync: jest.fn(() =>
    Promise.resolve({
      canceled: false,
      assets: [
        {
          name: 'test.apkg',
          size: 1024,
          uri: 'file://test.apkg',
        },
      ],
    })
  ),

  // Mock a constant or synchronous property
  DocumentPickerResult: {
    canceled: false,
    assets: [
      {
        name: 'test.apkg',
        size: 1024,
        uri: 'file://test.apkg',
      },
    ],
  },
};

// Use CommonJS (Node.js) syntax for compatibility with Jest's module environment
module.exports = mockedModule;
