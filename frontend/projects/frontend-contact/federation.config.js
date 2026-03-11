const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'frontend-contact',

  exposes: {
    './Component': './projects/frontend-contact/src/app/app.component.ts',
  },

  shared: {
    ...shareAll(
      { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      ['@primeng/themes', '@primeuix']
    ),
  },
});
