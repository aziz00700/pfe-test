const { ModuleFederationPlugin } = require('webpack').container;
const deps = require('./package.json').dependencies || {};

module.exports = {
  output: {
    uniqueName: 'harice_front_tiers',
    publicPath: 'auto',
  },
  optimization: {
    runtimeChunk: false,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'harice_front_tiers',
      filename: 'remoteEntry.js',
      exposes: {
        './TiersModule': './tiers-routing.module.ts',
      },
      shared: {
        '@angular/core': {
          singleton: true,
          strictVersion: true,
          requiredVersion: deps['@angular/core'],
        },
        '@angular/common': {
          singleton: true,
          strictVersion: true,
          requiredVersion: deps['@angular/common'],
        },
        '@angular/router': {
          singleton: true,
          strictVersion: true,
          requiredVersion: deps['@angular/router'],
        },
        rxjs: {
          singleton: true,
          strictVersion: true,
          requiredVersion: deps['rxjs'],
        },
      },
    }),
  ],
};

