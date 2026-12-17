/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 */
'use strict';

if (gate(flags => !flags.fb && flags.experimental)) {
  it('uses the experimental defaults without a host', () => {
    const defaults = require('react/DO_NOT_USE_experimentalFlags.defaults');
    expect(require('react/DO_NOT_USE_experimentalFlags')).toEqual(defaults);
    expect(defaults.enableGestureTransition).toBe(true);
    const React = require('react');
    expect(
      React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.G,
    ).toBe(null);
  });

  it('lets a host override one flag and inherit all the others', () => {
    // Evaluating the test gates already loaded the default flags.
    jest.resetModules();
    jest.isolateModules(() => {
      jest.doMock('react/DO_NOT_USE_experimentalFlags', () =>
        require('./fixtures/ExperimentalFlag'),
      );
      const defaults = require('react/DO_NOT_USE_experimentalFlags.defaults');
      expect(require('react/DO_NOT_USE_experimentalFlags')).toEqual({
        ...defaults,
        enableGestureTransition: false,
      });

      const React = require('react');
      expect(
        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.G,
      ).toBe(undefined);
      const key = Symbol.for('react.optimistic_key');
      expect(React.createElement('div', {key}).key).toBe(key);
    });
  });
}

if (gate(flags => flags.source)) {
  it('uses the channel default for every experimental flag', () => {
    const defaults = require('react/DO_NOT_USE_experimentalFlags.defaults');
    Object.keys(defaults).forEach(name => {
      expect(defaults[name]).toBe(__EXPERIMENTAL__);
    });
  });
}

if (gate(flags => !flags.fb && !flags.experimental)) {
  it('keeps stable flags off', () => {
    const flags = require('shared/ReactFeatureFlags');
    expect(flags.enableGestureTransition).toBe(false);
    expect(flags.enableOptimisticKey).toBe(false);
  });
}

if (gate(flags => !flags.source)) {
  it('only publishes the two flag entries in experimental builds', () => {
    const manifest = require('react/package.json');
    expect(
      manifest.exports['./DO_NOT_USE_experimentalFlags'] !== undefined,
    ).toBe(__EXPERIMENTAL__);
    expect(
      manifest.exports['./DO_NOT_USE_experimentalFlags.defaults'] !== undefined,
    ).toBe(__EXPERIMENTAL__);
  });
}
