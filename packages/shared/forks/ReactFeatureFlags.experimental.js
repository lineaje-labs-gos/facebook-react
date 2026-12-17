/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 */

// Stable builds inline this module with every flag off. Experimental builds
// publish it separately so hosts can inherit the defaults and override a subset.
const enabled: boolean = __EXPERIMENTAL__;

export const enableLegacyCache = enabled;

export const enableAsyncIterableChildren = enabled;

// Support thenables with status 'pending_weak' in Flight. A weak-pending
// thenable doesn't keep the stream open; if it resolves before the stream
// closes for other reasons, its value is emitted, otherwise its reference is
// left unfulfilled.
export const enableFlightWeakThenables = enabled;

// Let a Flight Client in the same process read a Flight render directly,
// through a tee created with `createTee` and passed to the server, instead of
// parsing the bytes.
export const enableFlightTee = enabled;

// Support Server References that point to objects (including Promises), not
// just functions. On the server the reference is the real object; on the
// client it's an opaque handle that can only be passed back to the server,
// where it resolves via the manifest.
export const enableFlightObjectReferences = enabled;

// Track metadata such as cache lifetimes and tags during a Flight render.
export const enableFlightLedgers = enabled;

export const enableTaint = enabled;

export const enableViewTransitionParentEnterExit = enabled;

export const enableGestureTransition = enabled;

export const enableScrollEndPolyfill = enabled;

export const enableFizzBlockingRender = enabled; // rel="expect"

export const enableSrcObject = enabled;

export const enableHydrationChangeEvent = enabled;

export const enableDefaultTransitionIndicator = enabled;

// Allows configuring the Suspense fallback throttle with a root option
// (`unstable_suspenseThrottle`) and per boundary with `<Suspense
// unstable_throttle={ms}>`.
export const enableSuspenseThrottleConfig = enabled;

export const enableOptimisticKey = enabled;

export const enableCPUSuspense = enabled;

// Test in www before enabling in open source.
// Enables DOM-server to stream its instruction set as data-attributes
// (handled with an MutationObserver) instead of inline-scripts
export const enableFizzExternalRuntime = enabled;
