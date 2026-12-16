module.exports = {
  displayName: 'mobile',
  preset: '@react-native/jest-preset',
  moduleNameMapper: {
    '\\.(svg)$': '@nx/react-native/plugins/jest/svg-mock',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  coverageDirectory: '../../coverage/apps/mobile',
};
