/**
 * Copyright (c) 2026 Salesforce, Inc.
 */
/**
 * Copyright (c) 2026 Salesforce, Inc.
 */
/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 *
 * @param value
 * @param msg
 */
function invariant(value, msg) {
  if (!value) {
    throw new Error(`Invariant Violation: ${msg}`);
  }
}
/**
 *
 * @param value
 * @param msg
 */
function isTrue$1(value, msg) {
  if (!value) {
    throw new Error(`Assert Violation: ${msg}`);
  }
}
/**
 *
 * @param value
 * @param msg
 */
function isFalse$1(value, msg) {
  if (value) {
    throw new Error(`Assert Violation: ${msg}`);
  }
}
/**
 *
 * @param msg
 */
function fail(msg) {
  throw new Error(msg);
}
var assert = /*#__PURE__*/Object.freeze({
  __proto__: null,
  fail: fail,
  invariant: invariant,
  isFalse: isFalse$1,
  isTrue: isTrue$1
});

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const {
  /** Detached {@linkcode Object.assign}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign MDN Reference}. */
  assign,
  /** Detached {@linkcode Object.create}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create MDN Reference}. */
  create,
  /** Detached {@linkcode Object.defineProperties}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties MDN Reference}. */
  defineProperties,
  /** Detached {@linkcode Object.defineProperty}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty MDN Reference}. */
  defineProperty,
  /** Detached {@linkcode Object.entries}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries MDN Reference}. */
  entries,
  /** Detached {@linkcode Object.freeze}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze MDN Reference}. */
  freeze,
  /** Detached {@linkcode Object.getOwnPropertyDescriptor}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor MDN Reference}. */
  getOwnPropertyDescriptor: getOwnPropertyDescriptor$1,
  /** Detached {@linkcode Object.getOwnPropertyDescriptors}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors MDN Reference}. */
  getOwnPropertyDescriptors,
  /** Detached {@linkcode Object.getOwnPropertyNames}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames MDN Reference}. */
  getOwnPropertyNames: getOwnPropertyNames$1,
  /** Detached {@linkcode Object.getPrototypeOf}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf MDN Reference}. */
  getPrototypeOf: getPrototypeOf$1,
  /** Detached {@linkcode Object.hasOwnProperty}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty MDN Reference}. */
  hasOwnProperty: hasOwnProperty$1,
  /** Detached {@linkcode Object.isFrozen}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isFrozen MDN Reference}. */
  isFrozen,
  /** Detached {@linkcode Object.keys}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys MDN Reference}. */
  keys,
  /** Detached {@linkcode Object.seal}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal MDN Reference}. */
  seal,
  /** Detached {@linkcode Object.setPrototypeOf}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf MDN Reference}. */
  setPrototypeOf
} = Object;
const {
  /** Detached {@linkcode Array.isArray}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray MDN Reference}. */
  isArray: isArray$1,
  /** Detached {@linkcode Array.from}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from MDN Reference}. */
  from: ArrayFrom
} = Array;
// For some reason, JSDoc don't get picked up for multiple renamed destructured constants (even
// though it works fine for one, e.g. isArray), so comments for these are added to the export
// statement, rather than this declaration.
const {
  filter: ArrayFilter,
  indexOf: ArrayIndexOf,
  join: ArrayJoin,
  map: ArrayMap,
  pop: ArrayPop,
  push: ArrayPush$1,
  slice: ArraySlice,
  splice: ArraySplice,
  unshift: ArrayUnshift,
  forEach // Weird anomaly!
} = Array.prototype;
/** Detached {@linkcode String.fromCharCode}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fromCharCode MDN Reference}. */
const {
  fromCharCode: StringFromCharCode
} = String;
// No JSDocs here - see comment for Array.prototype
const {
  charAt: StringCharAt,
  charCodeAt: StringCharCodeAt,
  replace: StringReplace,
  slice: StringSlice,
  toLowerCase: StringToLowerCase,
  trim: StringTrim
} = String.prototype;
/**
 * Determines whether the argument is `undefined`.
 * @param obj Value to test
 * @returns `true` if the value is `undefined`.
 */
function isUndefined$1(obj) {
  return obj === undefined;
}
/**
 * Determines whether the argument is `null`.
 * @param obj Value to test
 * @returns `true` if the value is `null`.
 */
function isNull(obj) {
  return obj === null;
}
/**
 * Determines whether the argument is `true`.
 * @param obj Value to test
 * @returns `true` if the value is `true`.
 */
function isTrue(obj) {
  return obj === true;
}
/**
 * Determines whether the argument is `false`.
 * @param obj Value to test
 * @returns `true` if the value is `false`.
 */
function isFalse(obj) {
  return obj === false;
}
/**
 * Determines whether the argument is a function.
 * @param obj Value to test
 * @returns `true` if the value is a function.
 */
// Replacing `Function` with a narrower type that works for all our use cases is tricky...
// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
function isFunction$1(obj) {
  return typeof obj === 'function';
}
/**
 * Determines whether the argument is an object or null.
 * @param obj Value to test
 * @returns `true` if the value is an object or null.
 */
function isObject(obj) {
  return typeof obj === 'object';
}
/**
 * Determines whether the argument is a string.
 * @param obj Value to test
 * @returns `true` if the value is a string.
 */
function isString(obj) {
  return typeof obj === 'string';
}
/** Does nothing! 🚀 */
function noop() {
  /* Do nothing */
}
const OtS = {}.toString;
/**
 * Converts the argument to a string, safely accounting for objects with "null" prototype.
 * Note that `toString(null)` returns `"[object Null]"` rather than `"null"`.
 * @param obj Value to convert to a string.
 * @returns String representation of the value.
 */
function toString(obj) {
  if (obj?.toString) {
    // Arrays might hold objects with "null" prototype So using
    // Array.prototype.toString directly will cause an error Iterate through
    // all the items and handle individually.
    if (isArray$1(obj)) {
      // This behavior is slightly different from Array#toString:
      // 1. Array#toString calls `this.join`, rather than Array#join
      // Ex: arr = []; arr.join = () => 1; arr.toString() === 1; toString(arr) === ''
      // 2. Array#toString delegates to Object#toString if `this.join` is not a function
      // Ex: arr = []; arr.join = 'no'; arr.toString() === '[object Array]; toString(arr) = ''
      // 3. Array#toString converts null/undefined to ''
      // Ex: arr = [null, undefined]; arr.toString() === ','; toString(arr) === '[object Null],undefined'
      // 4. Array#toString converts recursive references to arrays to ''
      // Ex: arr = [1]; arr.push(arr, 2); arr.toString() === '1,,2'; toString(arr) throws
      // Ref: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toString
      return ArrayJoin.call(ArrayMap.call(obj, toString), ',');
    }
    return obj.toString();
  } else if (typeof obj === 'object') {
    // This catches null and returns "[object Null]". Weird, but kept for backwards compatibility.
    return OtS.call(obj);
  } else {
    return String(obj);
  }
}
/**
 * Gets the property descriptor for the given object and property key. Similar to
 * {@linkcode Object.getOwnPropertyDescriptor}, but looks up the prototype chain.
 * @param o Value to get the property descriptor for
 * @param p Property key to get the descriptor for
 * @returns The property descriptor for the given object and property key.
 */
function getPropertyDescriptor(o, p) {
  do {
    const d = getOwnPropertyDescriptor$1(o, p);
    if (!isUndefined$1(d)) {
      return d;
    }
    o = getPrototypeOf$1(o);
  } while (o !== null);
}

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// These must be updated when the enum is updated.
// It's a bit annoying to do have to do this manually, but this makes the file tree-shakeable,
// passing the `verify-treeshakeable.js` test.
const allVersions = [58 /* APIVersion.V58_244_SUMMER_23 */, 59 /* APIVersion.V59_246_WINTER_24 */, 60 /* APIVersion.V60_248_SPRING_24 */, 61 /* APIVersion.V61_250_SUMMER_24 */, 62 /* APIVersion.V62_252_WINTER_25 */, 63 /* APIVersion.V63_254_SPRING_25 */, 64 /* APIVersion.V64_256_SUMMER_25 */, 65 /* APIVersion.V65_258_WINTER_26 */, 66 /* APIVersion.V66_260_SPRING_26 */];
const LOWEST_API_VERSION = allVersions[0];
/**
 * @param apiVersionFeature
 */
function minApiVersion(apiVersionFeature) {
  switch (apiVersionFeature) {
    case 0 /* APIFeature.LOWERCASE_SCOPE_TOKENS */:
    case 1 /* APIFeature.TREAT_ALL_PARSE5_ERRORS_AS_ERRORS */:
      return 59 /* APIVersion.V59_246_WINTER_24 */;
    case 3 /* APIFeature.DISABLE_OBJECT_REST_SPREAD_TRANSFORMATION */:
    case 4 /* APIFeature.SKIP_UNNECESSARY_REGISTER_DECORATORS */:
    case 5 /* APIFeature.USE_COMMENTS_FOR_FRAGMENT_BOOKENDS */:
    case 2 /* APIFeature.USE_FRAGMENTS_FOR_LIGHT_DOM_SLOTS */:
      return 60 /* APIVersion.V60_248_SPRING_24 */;
    case 7 /* APIFeature.ENABLE_ELEMENT_INTERNALS_AND_FACE */:
    case 6 /* APIFeature.USE_LIGHT_DOM_SLOT_FORWARDING */:
      return 61 /* APIVersion.V61_250_SUMMER_24 */;
    case 8 /* APIFeature.ENABLE_THIS_DOT_HOST_ELEMENT */:
    case 9 /* APIFeature.ENABLE_THIS_DOT_STYLE */:
    case 10 /* APIFeature.TEMPLATE_CLASS_NAME_OBJECT_BINDING */:
      return 62 /* APIVersion.V62_252_WINTER_25 */;
    case 11 /* APIFeature.ENABLE_COMPLEX_TEMPLATE_EXPRESSIONS */:
      return 66 /* APIVersion.V66_260_SPRING_26 */;
  }
}
/**
 *
 * @param apiVersionFeature
 * @param apiVersion
 */
function isAPIFeatureEnabled(apiVersionFeature, apiVersion) {
  return apiVersion >= minApiVersion(apiVersionFeature);
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * According to the following list, there are 48 aria attributes of which two (ariaDropEffect and
 * ariaGrabbed) are deprecated:
 * https://www.w3.org/TR/wai-aria-1.1/#x6-6-definitions-of-states-and-properties-all-aria-attributes
 *
 * The above list of 46 aria attributes is consistent with the following resources:
 * https://github.com/w3c/aria/pull/708/files#diff-eacf331f0ffc35d4b482f1d15a887d3bR11060
 * https://wicg.github.io/aom/spec/aria-reflection.html
 *
 * NOTE: If you update this list, please update test files that implicitly reference this list!
 * Searching the codebase for `aria-flowto` and `ariaFlowTo` should be good enough to find all usages.
 */
const AriaPropertyNames = ['ariaActiveDescendant', 'ariaAtomic', 'ariaAutoComplete', 'ariaBusy', 'ariaChecked', 'ariaColCount', 'ariaColIndex', 'ariaColIndexText', 'ariaColSpan', 'ariaControls', 'ariaCurrent', 'ariaDescribedBy', 'ariaDescription', 'ariaDetails', 'ariaDisabled', 'ariaErrorMessage', 'ariaExpanded', 'ariaFlowTo', 'ariaHasPopup', 'ariaHidden', 'ariaInvalid', 'ariaKeyShortcuts', 'ariaLabel', 'ariaLabelledBy', 'ariaLevel', 'ariaLive', 'ariaModal', 'ariaMultiLine', 'ariaMultiSelectable', 'ariaOrientation', 'ariaOwns', 'ariaPlaceholder', 'ariaPosInSet', 'ariaPressed', 'ariaReadOnly', 'ariaRelevant', 'ariaRequired', 'ariaRoleDescription', 'ariaRowCount', 'ariaRowIndex', 'ariaRowIndexText', 'ariaRowSpan', 'ariaSelected', 'ariaSetSize', 'ariaSort', 'ariaValueMax', 'ariaValueMin', 'ariaValueNow', 'ariaValueText', 'ariaBrailleLabel', 'ariaBrailleRoleDescription', 'role'];
const {
  AriaAttrNameToPropNameMap,
  AriaPropNameToAttrNameMap
} = /*@__PURE__*/(() => {
  const AriaAttrNameToPropNameMap = create(null);
  const AriaPropNameToAttrNameMap = create(null);
  // Synthetic creation of all AOM property descriptors for Custom Elements
  forEach.call(AriaPropertyNames, propName => {
    const attrName = StringToLowerCase.call(StringReplace.call(propName, /^aria/, () => 'aria-'));
    // These type assertions are because the map types are a 1:1 mapping of ariaX to aria-x.
    // TypeScript knows we have one of ariaX | ariaY and one of aria-x | aria-y, and tries to
    // prevent us from doing ariaX: aria-y, but we that it's safe.
    AriaAttrNameToPropNameMap[attrName] = propName;
    AriaPropNameToAttrNameMap[propName] = attrName;
  });
  return {
    AriaAttrNameToPropNameMap,
    AriaPropNameToAttrNameMap
  };
})();

/*
 * Copyright (c) 2024, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const ContextEventName = 'lightning:context-request';
let contextKeys;
function getContextKeys() {
  return contextKeys;
}
function isTrustedContext(target) {
  {
    // The runtime didn't set a trustedContext set
    // this check should only be performed for runtimes that care about filtering context participants to track
    return true;
  }
}

/*
 * Copyright (c) 2023, Salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const KEY__SHADOW_RESOLVER = '$shadowResolver$';
const KEY__SHADOW_STATIC = '$shadowStaticNode$';
const KEY__SHADOW_TOKEN = '$shadowToken$';
const KEY__SYNTHETIC_MODE = '$$lwc-synthetic-mode';
const KEY__SCOPED_CSS = '$scoped$';
const KEY__NATIVE_ONLY_CSS = '$nativeOnly$';
const KEY__NATIVE_GET_ELEMENT_BY_ID = '$nativeGetElementById$';
const KEY__NATIVE_QUERY_SELECTOR_ALL = '$nativeQuerySelectorAll$';
const XML_NAMESPACE = 'http://www.w3.org/XML/1998/namespace';
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const XLINK_NAMESPACE = 'http://www.w3.org/1999/xlink';

/*
 * Copyright (c) 2020, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const CAMEL_REGEX = /-([a-z])/g;
// These are HTML standard prop/attribute IDL mappings, but are not predictable based on camel/kebab-case conversion
const SPECIAL_PROPERTY_ATTRIBUTE_MAPPING = /*@__PURE__@*/new Map([['accessKey', 'accesskey'], ['readOnly', 'readonly'], ['tabIndex', 'tabindex'], ['bgColor', 'bgcolor'], ['colSpan', 'colspan'], ['rowSpan', 'rowspan'], ['contentEditable', 'contenteditable'], ['crossOrigin', 'crossorigin'], ['dateTime', 'datetime'], ['formAction', 'formaction'], ['isMap', 'ismap'], ['maxLength', 'maxlength'], ['minLength', 'minlength'], ['noValidate', 'novalidate'], ['useMap', 'usemap'], ['htmlFor', 'for']]);
// Global properties that this framework currently reflects. For CSR, the native
// descriptors for these properties are added from HTMLElement.prototype to
// LightningElement.prototype. For SSR, in order to match CSR behavior, this
// list is used to determine which attributes to reflect.
const REFLECTIVE_GLOBAL_PROPERTY_SET = /*@__PURE__@*/new Set(['accessKey', 'dir', 'draggable', 'hidden', 'id', 'lang', 'spellcheck', 'tabIndex', 'title']);
/**
 * Map associating previously transformed HTML property into HTML attribute.
 */
const CACHED_PROPERTY_ATTRIBUTE_MAPPING = /*@__PURE__@*/new Map();
/**
 *
 * @param propName
 */
function htmlPropertyToAttribute(propName) {
  const ariaAttributeName = AriaPropNameToAttrNameMap[propName];
  if (!isUndefined$1(ariaAttributeName)) {
    return ariaAttributeName;
  }
  const specialAttributeName = SPECIAL_PROPERTY_ATTRIBUTE_MAPPING.get(propName);
  if (!isUndefined$1(specialAttributeName)) {
    return specialAttributeName;
  }
  const cachedAttributeName = CACHED_PROPERTY_ATTRIBUTE_MAPPING.get(propName);
  if (!isUndefined$1(cachedAttributeName)) {
    return cachedAttributeName;
  }
  let attributeName = '';
  for (let i = 0, len = propName.length; i < len; i++) {
    const code = StringCharCodeAt.call(propName, i);
    if (code >= 65 &&
    // "A"
    code <= 90 // "Z"
    ) {
      attributeName += '-' + StringFromCharCode(code + 32);
    } else {
      attributeName += StringFromCharCode(code);
    }
  }
  CACHED_PROPERTY_ATTRIBUTE_MAPPING.set(propName, attributeName);
  return attributeName;
}
/**
 * Map associating previously transformed kabab-case attributes into camel-case props.
 */
const CACHED_KEBAB_CAMEL_MAPPING = /*@__PURE__@*/new Map();
/**
 *
 * @param attrName
 */
function kebabCaseToCamelCase(attrName) {
  let result = CACHED_KEBAB_CAMEL_MAPPING.get(attrName);
  if (isUndefined$1(result)) {
    result = StringReplace.call(attrName, CAMEL_REGEX, g => g[1].toUpperCase());
    CACHED_KEBAB_CAMEL_MAPPING.set(attrName, result);
  }
  return result;
}

/*
 * Copyright (c) 2020, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * [ncls] - Normalize class name attribute.
 *
 * Transforms the provided class property value from an object/string into a string the diffing algo
 * can operate on.
 *
 * This implementation is borrowed from Vue:
 * https://github.com/vuejs/core/blob/e790e1bdd7df7be39e14780529db86e4da47a3db/packages/shared/src/normalizeProp.ts#L63-L82
 */
function normalizeClass(value) {
  if (isUndefined$1(value) || isNull(value)) {
    // Returning undefined here improves initial render cost, because the old vnode's class will be considered
    // undefined in the `patchClassAttribute` routine, so `oldClass === newClass` will be true so we return early
    return undefined;
  }
  let res = '';
  if (isString(value)) {
    res = value;
  } else if (isArray$1(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + ' ';
      }
    }
  } else if (isObject(value) && !isNull(value)) {
    // Iterate own enumerable keys of the object
    const _keys = keys(value);
    for (let i = 0; i < _keys.length; i += 1) {
      const key = _keys[i];
      if (value[key]) {
        res += key + ' ';
      }
    }
  }
  return StringTrim.call(res);
}
let sanitizeHtmlContentImpl = () => {
  // locker-service patches this function during runtime to sanitize HTML content.
  throw new Error('sanitizeHtmlContent hook must be implemented.');
};
/**
 * EXPERIMENTAL: This function acts like a hook for Lightning Locker Service and other similar
 * libraries to sanitize HTML content. This hook process the content passed via the template to
 * lwc:inner-html directive.
 * It is meant to be overridden via `setHooks`; it throws an error by default.
 */
const sanitizeHtmlContent = value => {
  return sanitizeHtmlContentImpl();
};
function maybeSanitizeHtmlContent(value) {
  return value;
}
function flattenStylesheets(stylesheets) {
  const list = [];
  for (const stylesheet of stylesheets) {
    if (!isArray$1(stylesheet)) {
      list.push(stylesheet);
    } else {
      list.push(...flattenStylesheets(stylesheet));
    }
  }
  return list;
}
function isTrustedSignal(target) {
  {
    return false;
  }
}
if (!globalThis.lwcRuntimeFlags) {
  Object.defineProperty(globalThis, 'lwcRuntimeFlags', {
    value: create(null)
  });
}
/**
 * Whether reporting is enabled.
 *
 * Note that this may seem redundant, given you can just check if the currentDispatcher is undefined,
 * but it turns out that Terser only strips out unused code if we use this explicit boolean.
 */
let enabled$1 = false;
/**
 * Report to the current dispatcher, if there is one.
 * @param reportingEventId
 * @param payload data to report
 */
function report(reportingEventId, payload) {
}
/**
 * Return true if reporting is enabled
 */
function isReportingEnabled() {
  return enabled$1;
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function getComponentTag(vm) {
  return `<${StringToLowerCase.call(vm.tagName)}>`;
}
// TODO [#1695]: Unify getComponentStack and getErrorComponentStack
function getComponentStack(vm) {
  const stack = [];
  let prefix = '';
  while (!isNull(vm.owner)) {
    ArrayPush$1.call(stack, prefix + getComponentTag(vm));
    vm = vm.owner;
    prefix += '\t';
  }
  return ArrayJoin.call(stack, '\n');
}
function getErrorComponentStack(vm) {
  const wcStack = [];
  let currentVm = vm;
  while (!isNull(currentVm)) {
    ArrayPush$1.call(wcStack, getComponentTag(currentVm));
    currentVm = currentVm.owner;
  }
  return wcStack.reverse().join('\n\t');
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function addErrorComponentStack(vm, error) {
  if (!isFrozen(error) && isUndefined$1(error.wcStack)) {
    const wcStack = getErrorComponentStack(vm);
    defineProperty(error, 'wcStack', {
      get() {
        return wcStack;
      }
    });
  }
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const alreadyLoggedMessages = new Set();
function log(method, message, vm, once) {
  let msg = `[LWC ${method}]: ${message}`;
  if (!isUndefined$1(vm)) {
    msg = `${msg}\n${getComponentStack(vm)}`;
  }
  if (once) {
    if (alreadyLoggedMessages.has(msg)) {
      return;
    }
    alreadyLoggedMessages.add(msg);
  }
  try {
    throw new Error(msg);
  } catch (e) {
    /* eslint-disable-next-line no-console */
    console[method](e);
  }
}
function logError(message, vm) {
  log('error', message, vm, false);
}
function logWarnOnce(message, vm) {
  log('warn', message, vm, true);
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
let nextTickCallbackQueue = [];
const SPACE_CHAR = 32;
const EmptyObject = seal(create(null));
const EmptyArray = seal([]);
function flushCallbackQueue() {
  const callbacks = nextTickCallbackQueue;
  nextTickCallbackQueue = []; // reset to a new queue
  for (let i = 0, len = callbacks.length; i < len; i += 1) {
    callbacks[i]();
  }
}
function addCallbackToNextTick(callback) {
  if (nextTickCallbackQueue.length === 0) {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    Promise.resolve().then(flushCallbackQueue);
  }
  ArrayPush$1.call(nextTickCallbackQueue, callback);
}
// Throw an error if we're running in prod mode. Ensures code is truly removed from prod mode.
function assertNotProd() {
  /* istanbul ignore if */
  {
    // this method should never leak to prod
    throw new ReferenceError();
  }
}
function shouldBeFormAssociated(Ctor) {
  const ctorFormAssociated = Boolean(Ctor.formAssociated);
  const apiVersion = getComponentAPIVersion(Ctor);
  const apiFeatureEnabled = isAPIFeatureEnabled(7 /* APIFeature.ENABLE_ELEMENT_INTERNALS_AND_FACE */, apiVersion);
  return ctorFormAssociated && apiFeatureEnabled;
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const TargetToReactiveRecordMap = new WeakMap();
function getReactiveRecord(target) {
  let reactiveRecord = TargetToReactiveRecordMap.get(target);
  if (isUndefined$1(reactiveRecord)) {
    const newRecord = create(null);
    reactiveRecord = newRecord;
    TargetToReactiveRecordMap.set(target, newRecord);
  }
  return reactiveRecord;
}
let currentReactiveObserver = null;
function valueMutated(target, key) {
  const reactiveRecord = TargetToReactiveRecordMap.get(target);
  if (!isUndefined$1(reactiveRecord)) {
    const reactiveObservers = reactiveRecord[key];
    if (!isUndefined$1(reactiveObservers)) {
      for (let i = 0, len = reactiveObservers.length; i < len; i += 1) {
        const ro = reactiveObservers[i];
        ro.notify();
      }
    }
  }
}
function valueObserved(target, key) {
  // We should determine if an active Observing Record is present to track mutations.
  if (currentReactiveObserver === null) {
    return;
  }
  const ro = currentReactiveObserver;
  const reactiveRecord = getReactiveRecord(target);
  let reactiveObservers = reactiveRecord[key];
  if (isUndefined$1(reactiveObservers)) {
    reactiveObservers = [];
    reactiveRecord[key] = reactiveObservers;
  } else if (reactiveObservers[0] === ro) {
    return; // perf optimization considering that most subscriptions will come from the same record
  }
  if (ArrayIndexOf.call(reactiveObservers, ro) === -1) {
    ro.link(reactiveObservers);
  }
}
class ReactiveObserver {
  constructor(callback) {
    this.listeners = [];
    this.callback = callback;
  }
  observe(job) {
    const inceptionReactiveRecord = currentReactiveObserver;
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    currentReactiveObserver = this;
    let error;
    try {
      job();
    } catch (e) {
      error = Object(e);
    } finally {
      currentReactiveObserver = inceptionReactiveRecord;
      if (error !== undefined) {
        throw error; // eslint-disable-line no-unsafe-finally
      }
    }
  }
  /**
   * This method is responsible for disconnecting the Reactive Observer
   * from any Reactive Record that has a reference to it, to prevent future
   * notifications about previously recorded access.
   */
  reset() {
    const {
      listeners
    } = this;
    const len = listeners.length;
    if (len > 0) {
      for (let i = 0; i < len; i++) {
        const set = listeners[i];
        const setLength = set.length;
        // The length is usually 1, so avoid doing an indexOf when we know for certain
        // that `this` is the first item in the array.
        if (setLength > 1) {
          // Swap with the last item before removal.
          // (Avoiding splice here is a perf optimization, and the order doesn't matter.)
          const index = ArrayIndexOf.call(set, this);
          set[index] = set[setLength - 1];
        }
        // Remove the last item
        ArrayPop.call(set);
      }
      listeners.length = 0;
    }
  }
  // friend methods
  notify() {
    this.callback.call(undefined, this);
  }
  link(reactiveObservers) {
    ArrayPush$1.call(reactiveObservers, this);
    // we keep track of observing records where the observing record was added to so we can do some clean up later on
    ArrayPush$1.call(this.listeners, reactiveObservers);
  }
  isObserving() {
    return currentReactiveObserver === this;
  }
}

/*
 * Copyright (c) 2024, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * This map keeps track of objects to signals. There is an assumption that the signal is strongly referenced
 * on the object which allows the SignalTracker to be garbage collected along with the object.
 */
const TargetToSignalTrackerMap = new WeakMap();
function getSignalTracker(target) {
  let signalTracker = TargetToSignalTrackerMap.get(target);
  if (isUndefined$1(signalTracker)) {
    signalTracker = new SignalTracker();
    TargetToSignalTrackerMap.set(target, signalTracker);
  }
  return signalTracker;
}
function subscribeToSignal(target, signal, update) {
  const signalTracker = getSignalTracker(target);
  if (isFalse(signalTracker.seen(signal))) {
    signalTracker.subscribeToSignal(signal, update);
  }
}
function unsubscribeFromSignals(target) {
  if (TargetToSignalTrackerMap.has(target)) {
    const signalTracker = getSignalTracker(target);
    signalTracker.unsubscribeFromSignals();
    signalTracker.reset();
  }
}
/**
 * A normalized string representation of an error, because browsers behave differently
 */
const errorWithStack = err => {
  if (typeof err !== 'object' || err === null) {
    return String(err);
  }
  const stack = 'stack' in err ? String(err.stack) : '';
  const message = 'message' in err ? String(err.message) : '';
  const constructor = err.constructor.name;
  return stack.includes(message) ? stack : `${constructor}: ${message}\n${stack}`;
};
/**
 * This class is used to keep track of the signals associated to a given object.
 * It is used to prevent the LWC engine from subscribing duplicate callbacks multiple times
 * to the same signal. Additionally, it keeps track of all signal unsubscribe callbacks, handles invoking
 * them when necessary and discarding them.
 */
class SignalTracker {
  constructor() {
    this.signalToUnsubscribeMap = new Map();
  }
  seen(signal) {
    return this.signalToUnsubscribeMap.has(signal);
  }
  subscribeToSignal(signal, update) {
    try {
      const unsubscribe = signal.subscribe(update);
      if (isFunction$1(unsubscribe)) {
        // TODO [#3978]: Evaluate how we should handle the case when unsubscribe is not a function.
        // Long term we should throw an error or log a warning.
        this.signalToUnsubscribeMap.set(signal, unsubscribe);
      }
    } catch (err) {
      logWarnOnce(`Attempted to subscribe to an object that has the shape of a signal but received the following error: ${errorWithStack(err)}`);
    }
  }
  unsubscribeFromSignals() {
    try {
      this.signalToUnsubscribeMap.forEach(unsubscribe => unsubscribe());
    } catch (err) {
      logWarnOnce(`Attempted to call a signal's unsubscribe callback but received the following error: ${errorWithStack(err)}`);
    }
  }
  reset() {
    this.signalToUnsubscribeMap.clear();
  }
}
function componentValueMutated(vm, key) {
  // On the server side, we don't need mutation tracking. Skipping it improves performance.
  {
    valueMutated(vm.component, key);
  }
}
function componentValueObserved(vm, key, target = {}) {
  const {
    component,
    tro
  } = vm;
  // On the server side, we don't need mutation tracking. Skipping it improves performance.
  {
    valueObserved(component, key);
  }
  // The portion of reactivity that's exposed to signals is to subscribe a callback to re-render the VM (templates).
  // We check the following to ensure re-render is subscribed at the correct time.
  //  1. The template is currently being rendered (there is a template reactive observer)
  //  2. There was a call to a getter to access the signal (happens during vnode generation)
  if (lwcRuntimeFlags.ENABLE_EXPERIMENTAL_SIGNALS && isObject(target) && !isNull(target) && true &&
  // Only subscribe if a template is being rendered by the engine
  tro.isObserving()) {
    if (isTrustedSignal()) {
      // Subscribe the template reactive observer's notify method, which will mark the vm as dirty and schedule hydration.
      subscribeToSignal(component, target, tro.notify.bind(tro));
    }
  }
}
function createReactiveObserver(callback) {
  // On the server side, we don't need mutation tracking. Skipping it improves performance.
  return new ReactiveObserver(callback);
}

/*
 * Copyright (c) 2020, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function resolveCircularModuleDependency(fn) {
  const module = fn();
  return module?.__esModule ? module.default : module;
}
function isCircularModuleDependency(obj) {
  return isFunction$1(obj) && hasOwnProperty$1.call(obj, '__circular__');
}

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const instrumentDef = globalThis.__lwc_instrument_cmp_def ?? noop;
const instrumentInstance = globalThis.__lwc_instrument_cmp_instance ?? noop;

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// This is a temporary workaround to get the @lwc/engine-server to evaluate in node without having
// to inject at runtime.
const HTMLElementConstructor = typeof HTMLElement !== 'undefined' ? HTMLElement : function () {};
const HTMLElementPrototype = HTMLElementConstructor.prototype;

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// Apply ARIA string reflection behavior to a prototype.
// This is deliberately kept separate from @lwc/aria-reflection. @lwc/aria-reflection is a global polyfill that is
// needed for backwards compatibility in LEX, whereas this is designed to only apply to our own
// LightningElement/BaseBridgeElement prototypes.
// Note we only need to handle ARIA reflections that aren't already in Element.prototype
const ariaReflectionPolyfillDescriptors = create(null);
for (const [propName, attrName] of entries(AriaPropNameToAttrNameMap)) {
  if (isUndefined$1(getPropertyDescriptor(HTMLElementPrototype, propName))) {
    // Note that we need to call this.{get,set,has,remove}Attribute rather than dereferencing
    // from Element.prototype, because these methods are overridden in LightningElement.
    ariaReflectionPolyfillDescriptors[propName] = {
      get() {
        return this.getAttribute(attrName);
      },
      set(newValue) {
        // TODO [#3284]: According to the spec, IDL nullable type values
        // (null and undefined) should remove the attribute; however, we
        // only do so in the case of null for historical reasons.
        // See also https://github.com/w3c/aria/issues/1858
        if (isNull(newValue)) {
          this.removeAttribute(attrName);
        } else {
          this.setAttribute(attrName, newValue);
        }
      },
      // configurable and enumerable to allow it to be overridden – this mimics Safari's/Chrome's behavior
      configurable: true,
      enumerable: true
    };
  }
}
// Add descriptors for ARIA attributes
for (const [attrName, propName] of entries(AriaAttrNameToPropNameMap)) {}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * This is a descriptor map that contains
 * all standard properties that a Custom Element can support (including AOM properties), which
 * determines what kind of capabilities the Base HTML Element and
 * Base Lightning Element should support.
 */
const HTMLElementOriginalDescriptors = create(null);
forEach.call(keys(AriaPropNameToAttrNameMap), propName => {
  // Note: intentionally using our in-house getPropertyDescriptor instead of getOwnPropertyDescriptor here because
  // in IE11, some properties are on Element.prototype instead of HTMLElement, just to be sure.
  const descriptor = getPropertyDescriptor(HTMLElementPrototype, propName);
  if (!isUndefined$1(descriptor)) {
    HTMLElementOriginalDescriptors[propName] = descriptor;
  }
});
for (const propName of REFLECTIVE_GLOBAL_PROPERTY_SET) {
  // Note: intentionally using our in-house getPropertyDescriptor instead of getOwnPropertyDescriptor here because
  // in IE11, id property is on Element.prototype instead of HTMLElement, and we suspect that more will fall into
  // this category, so, better to be sure.
  const descriptor = getPropertyDescriptor(HTMLElementPrototype, propName);
  if (!isUndefined$1(descriptor)) {
    HTMLElementOriginalDescriptors[propName] = descriptor;
  }
}

/*
 * Copyright (c) 2026, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const lockerModeComponents = new WeakSet();
/**
 * Returns true if the constructor was registered via `registerLockerModeComponent`.
 * @param Ctor
 */
function isLockerModeComponent(Ctor) {
  return lockerModeComponents.has(Ctor);
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function updateComponentValue(vm, key, newValue) {
  const {
    cmpFields
  } = vm;
  if (newValue !== cmpFields[key]) {
    cmpFields[key] = newValue;
    componentValueMutated(vm, key);
  }
}

/**
 * Copyright (C) 2017 salesforce.com, inc.
 */
const {
  isArray
} = Array;
const {
  prototype: ObjectDotPrototype,
  getPrototypeOf,
  create: ObjectCreate,
  defineProperty: ObjectDefineProperty,
  isExtensible,
  getOwnPropertyDescriptor,
  getOwnPropertyNames,
  getOwnPropertySymbols,
  preventExtensions,
  hasOwnProperty
} = Object;
const {
  push: ArrayPush,
  concat: ArrayConcat
} = Array.prototype;
function isUndefined(obj) {
  return obj === undefined;
}
function isFunction(obj) {
  return typeof obj === 'function';
}
const proxyToValueMap = new WeakMap();
function registerProxy(proxy, value) {
  proxyToValueMap.set(proxy, value);
}
const unwrap$1 = replicaOrAny => proxyToValueMap.get(replicaOrAny) || replicaOrAny;
class BaseProxyHandler {
  constructor(membrane, value) {
    this.originalTarget = value;
    this.membrane = membrane;
  }
  // Shared utility methods
  wrapDescriptor(descriptor) {
    if (hasOwnProperty.call(descriptor, 'value')) {
      descriptor.value = this.wrapValue(descriptor.value);
    } else {
      const {
        set: originalSet,
        get: originalGet
      } = descriptor;
      if (!isUndefined(originalGet)) {
        descriptor.get = this.wrapGetter(originalGet);
      }
      if (!isUndefined(originalSet)) {
        descriptor.set = this.wrapSetter(originalSet);
      }
    }
    return descriptor;
  }
  copyDescriptorIntoShadowTarget(shadowTarget, key) {
    const {
      originalTarget
    } = this;
    // Note: a property might get defined multiple times in the shadowTarget
    //       but it will always be compatible with the previous descriptor
    //       to preserve the object invariants, which makes these lines safe.
    const originalDescriptor = getOwnPropertyDescriptor(originalTarget, key);
    // TODO: it should be impossible for the originalDescriptor to ever be undefined, this `if` can be removed
    /* istanbul ignore else */
    if (!isUndefined(originalDescriptor)) {
      const wrappedDesc = this.wrapDescriptor(originalDescriptor);
      ObjectDefineProperty(shadowTarget, key, wrappedDesc);
    }
  }
  lockShadowTarget(shadowTarget) {
    const {
      originalTarget
    } = this;
    const targetKeys = ArrayConcat.call(getOwnPropertyNames(originalTarget), getOwnPropertySymbols(originalTarget));
    targetKeys.forEach(key => {
      this.copyDescriptorIntoShadowTarget(shadowTarget, key);
    });
    const {
      membrane: {
        tagPropertyKey
      }
    } = this;
    if (!isUndefined(tagPropertyKey) && !hasOwnProperty.call(shadowTarget, tagPropertyKey)) {
      ObjectDefineProperty(shadowTarget, tagPropertyKey, ObjectCreate(null));
    }
    preventExtensions(shadowTarget);
  }
  // Shared Traps
  // TODO: apply() is never called
  /* istanbul ignore next */
  apply(shadowTarget, thisArg, argArray) {
    /* No op */
  }
  // TODO: construct() is never called
  /* istanbul ignore next */
  construct(shadowTarget, argArray, newTarget) {
    /* No op */
  }
  get(shadowTarget, key) {
    const {
      originalTarget,
      membrane: {
        valueObserved
      }
    } = this;
    const value = originalTarget[key];
    valueObserved(originalTarget, key);
    return this.wrapValue(value);
  }
  has(shadowTarget, key) {
    const {
      originalTarget,
      membrane: {
        tagPropertyKey,
        valueObserved
      }
    } = this;
    valueObserved(originalTarget, key);
    // since key is never going to be undefined, and tagPropertyKey might be undefined
    // we can simply compare them as the second part of the condition.
    return key in originalTarget || key === tagPropertyKey;
  }
  ownKeys(shadowTarget) {
    const {
      originalTarget,
      membrane: {
        tagPropertyKey
      }
    } = this;
    // if the membrane tag key exists and it is not in the original target, we add it to the keys.
    const keys = isUndefined(tagPropertyKey) || hasOwnProperty.call(originalTarget, tagPropertyKey) ? [] : [tagPropertyKey];
    // small perf optimization using push instead of concat to avoid creating an extra array
    ArrayPush.apply(keys, getOwnPropertyNames(originalTarget));
    ArrayPush.apply(keys, getOwnPropertySymbols(originalTarget));
    return keys;
  }
  isExtensible(shadowTarget) {
    const {
      originalTarget
    } = this;
    // optimization to avoid attempting to lock down the shadowTarget multiple times
    if (!isExtensible(shadowTarget)) {
      return false; // was already locked down
    }
    if (!isExtensible(originalTarget)) {
      this.lockShadowTarget(shadowTarget);
      return false;
    }
    return true;
  }
  getPrototypeOf(shadowTarget) {
    const {
      originalTarget
    } = this;
    return getPrototypeOf(originalTarget);
  }
  getOwnPropertyDescriptor(shadowTarget, key) {
    const {
      originalTarget,
      membrane: {
        valueObserved,
        tagPropertyKey
      }
    } = this;
    // keys looked up via getOwnPropertyDescriptor need to be reactive
    valueObserved(originalTarget, key);
    let desc = getOwnPropertyDescriptor(originalTarget, key);
    if (isUndefined(desc)) {
      if (key !== tagPropertyKey) {
        return undefined;
      }
      // if the key is the membrane tag key, and is not in the original target,
      // we produce a synthetic descriptor and install it on the shadow target
      desc = {
        value: undefined,
        writable: false,
        configurable: false,
        enumerable: false
      };
      ObjectDefineProperty(shadowTarget, tagPropertyKey, desc);
      return desc;
    }
    if (desc.configurable === false) {
      // updating the descriptor to non-configurable on the shadow
      this.copyDescriptorIntoShadowTarget(shadowTarget, key);
    }
    // Note: by accessing the descriptor, the key is marked as observed
    // but access to the value, setter or getter (if available) cannot observe
    // mutations, just like regular methods, in which case we just do nothing.
    return this.wrapDescriptor(desc);
  }
}
const getterMap$1 = new WeakMap();
const setterMap$1 = new WeakMap();
const reverseGetterMap = new WeakMap();
const reverseSetterMap = new WeakMap();
class ReactiveProxyHandler extends BaseProxyHandler {
  wrapValue(value) {
    return this.membrane.getProxy(value);
  }
  wrapGetter(originalGet) {
    const wrappedGetter = getterMap$1.get(originalGet);
    if (!isUndefined(wrappedGetter)) {
      return wrappedGetter;
    }
    const handler = this;
    const get = function () {
      // invoking the original getter with the original target
      return handler.wrapValue(originalGet.call(unwrap$1(this)));
    };
    getterMap$1.set(originalGet, get);
    reverseGetterMap.set(get, originalGet);
    return get;
  }
  wrapSetter(originalSet) {
    const wrappedSetter = setterMap$1.get(originalSet);
    if (!isUndefined(wrappedSetter)) {
      return wrappedSetter;
    }
    const set = function (v) {
      // invoking the original setter with the original target
      originalSet.call(unwrap$1(this), unwrap$1(v));
    };
    setterMap$1.set(originalSet, set);
    reverseSetterMap.set(set, originalSet);
    return set;
  }
  unwrapDescriptor(descriptor) {
    if (hasOwnProperty.call(descriptor, 'value')) {
      // dealing with a data descriptor
      descriptor.value = unwrap$1(descriptor.value);
    } else {
      const {
        set,
        get
      } = descriptor;
      if (!isUndefined(get)) {
        descriptor.get = this.unwrapGetter(get);
      }
      if (!isUndefined(set)) {
        descriptor.set = this.unwrapSetter(set);
      }
    }
    return descriptor;
  }
  unwrapGetter(redGet) {
    const reverseGetter = reverseGetterMap.get(redGet);
    if (!isUndefined(reverseGetter)) {
      return reverseGetter;
    }
    const handler = this;
    const get = function () {
      // invoking the red getter with the proxy of this
      return unwrap$1(redGet.call(handler.wrapValue(this)));
    };
    getterMap$1.set(get, redGet);
    reverseGetterMap.set(redGet, get);
    return get;
  }
  unwrapSetter(redSet) {
    const reverseSetter = reverseSetterMap.get(redSet);
    if (!isUndefined(reverseSetter)) {
      return reverseSetter;
    }
    const handler = this;
    const set = function (v) {
      // invoking the red setter with the proxy of this
      redSet.call(handler.wrapValue(this), handler.wrapValue(v));
    };
    setterMap$1.set(set, redSet);
    reverseSetterMap.set(redSet, set);
    return set;
  }
  set(shadowTarget, key, value) {
    const {
      originalTarget,
      membrane: {
        valueMutated
      }
    } = this;
    const oldValue = originalTarget[key];
    if (oldValue !== value) {
      originalTarget[key] = value;
      valueMutated(originalTarget, key);
    } else if (key === 'length' && isArray(originalTarget)) {
      // fix for issue #236: push will add the new index, and by the time length
      // is updated, the internal length is already equal to the new length value
      // therefore, the oldValue is equal to the value. This is the forking logic
      // to support this use case.
      valueMutated(originalTarget, key);
    }
    return true;
  }
  deleteProperty(shadowTarget, key) {
    const {
      originalTarget,
      membrane: {
        valueMutated
      }
    } = this;
    delete originalTarget[key];
    valueMutated(originalTarget, key);
    return true;
  }
  setPrototypeOf(shadowTarget, prototype) {}
  preventExtensions(shadowTarget) {
    if (isExtensible(shadowTarget)) {
      const {
        originalTarget
      } = this;
      preventExtensions(originalTarget);
      // if the originalTarget is a proxy itself, it might reject
      // the preventExtension call, in which case we should not attempt to lock down
      // the shadow target.
      // TODO: It should not actually be possible to reach this `if` statement.
      // If a proxy rejects extensions, then calling preventExtensions will throw an error:
      // https://codepen.io/nolanlawson-the-selector/pen/QWMOjbY
      /* istanbul ignore if */
      if (isExtensible(originalTarget)) {
        return false;
      }
      this.lockShadowTarget(shadowTarget);
    }
    return true;
  }
  defineProperty(shadowTarget, key, descriptor) {
    const {
      originalTarget,
      membrane: {
        valueMutated,
        tagPropertyKey
      }
    } = this;
    if (key === tagPropertyKey && !hasOwnProperty.call(originalTarget, key)) {
      // To avoid leaking the membrane tag property into the original target, we must
      // be sure that the original target doesn't have yet.
      // NOTE: we do not return false here because Object.freeze and equivalent operations
      // will attempt to set the descriptor to the same value, and expect no to throw. This
      // is an small compromise for the sake of not having to diff the descriptors.
      return true;
    }
    ObjectDefineProperty(originalTarget, key, this.unwrapDescriptor(descriptor));
    // intentionally testing if false since it could be undefined as well
    if (descriptor.configurable === false) {
      this.copyDescriptorIntoShadowTarget(shadowTarget, key);
    }
    valueMutated(originalTarget, key);
    return true;
  }
  /*LWC compiler v9.7.2*/
}
const getterMap = new WeakMap();
const setterMap = new WeakMap();
class ReadOnlyHandler extends BaseProxyHandler {
  wrapValue(value) {
    return this.membrane.getReadOnlyProxy(value);
  }
  wrapGetter(originalGet) {
    const wrappedGetter = getterMap.get(originalGet);
    if (!isUndefined(wrappedGetter)) {
      return wrappedGetter;
    }
    const handler = this;
    const get = function () {
      // invoking the original getter with the original target
      return handler.wrapValue(originalGet.call(unwrap$1(this)));
    };
    getterMap.set(originalGet, get);
    return get;
  }
  wrapSetter(originalSet) {
    const wrappedSetter = setterMap.get(originalSet);
    if (!isUndefined(wrappedSetter)) {
      return wrappedSetter;
    }
    const set = function (v) {};
    setterMap.set(originalSet, set);
    return set;
  }
  set(shadowTarget, key, value) {
    /* istanbul ignore next */
    return false;
  }
  deleteProperty(shadowTarget, key) {
    /* istanbul ignore next */
    return false;
  }
  setPrototypeOf(shadowTarget, prototype) {}
  preventExtensions(shadowTarget) {
    /* istanbul ignore next */
    return false;
  }
  defineProperty(shadowTarget, key, descriptor) {
    /* istanbul ignore next */
    return false;
  }
  /*LWC compiler v9.7.2*/
}
function defaultValueIsObservable(value) {
  // intentionally checking for null
  if (value === null) {
    return false;
  }
  // treat all non-object types, including undefined, as non-observable values
  if (typeof value !== 'object') {
    return false;
  }
  if (isArray(value)) {
    return true;
  }
  const proto = getPrototypeOf(value);
  return proto === ObjectDotPrototype || proto === null || getPrototypeOf(proto) === null;
}
const defaultValueObserved = (obj, key) => {
  /* do nothing */
};
const defaultValueMutated = (obj, key) => {
  /* do nothing */
};
function createShadowTarget(value) {
  return isArray(value) ? [] : {};
}
class ObservableMembrane {
  constructor(options = {}) {
    this.readOnlyObjectGraph = new WeakMap();
    this.reactiveObjectGraph = new WeakMap();
    const {
      valueMutated,
      valueObserved,
      valueIsObservable,
      tagPropertyKey
    } = options;
    this.valueMutated = isFunction(valueMutated) ? valueMutated : defaultValueMutated;
    this.valueObserved = isFunction(valueObserved) ? valueObserved : defaultValueObserved;
    this.valueIsObservable = isFunction(valueIsObservable) ? valueIsObservable : defaultValueIsObservable;
    this.tagPropertyKey = tagPropertyKey;
  }
  getProxy(value) {
    const unwrappedValue = unwrap$1(value);
    if (this.valueIsObservable(unwrappedValue)) {
      // When trying to extract the writable version of a readonly we return the readonly.
      if (this.readOnlyObjectGraph.get(unwrappedValue) === value) {
        return value;
      }
      return this.getReactiveHandler(unwrappedValue);
    }
    return unwrappedValue;
  }
  getReadOnlyProxy(value) {
    value = unwrap$1(value);
    if (this.valueIsObservable(value)) {
      return this.getReadOnlyHandler(value);
    }
    return value;
  }
  unwrapProxy(p) {
    return unwrap$1(p);
  }
  getReactiveHandler(value) {
    let proxy = this.reactiveObjectGraph.get(value);
    if (isUndefined(proxy)) {
      // caching the proxy after the first time it is accessed
      const handler = new ReactiveProxyHandler(this, value);
      proxy = new Proxy(createShadowTarget(value), handler);
      registerProxy(proxy, value);
      this.reactiveObjectGraph.set(value, proxy);
    }
    return proxy;
  }
  getReadOnlyHandler(value) {
    let proxy = this.readOnlyObjectGraph.get(value);
    if (isUndefined(proxy)) {
      // caching the proxy after the first time it is accessed
      const handler = new ReadOnlyHandler(this, value);
      proxy = new Proxy(createShadowTarget(value), handler);
      registerProxy(proxy, value);
      this.readOnlyObjectGraph.set(value, proxy);
    }
    return proxy;
  }
}
/** version: 2.0.0 */

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const lockerLivePropertyKey = Symbol.for('@@lockerLiveValue');
const reactiveMembrane = new ObservableMembrane({
  valueObserved,
  valueMutated,
  tagPropertyKey: lockerLivePropertyKey
});
function getReadOnlyProxy(value) {
  // We must return a frozen wrapper around the value, so that child components cannot mutate properties passed to
  // them from their parents. This applies to both the client and server.
  return reactiveMembrane.getReadOnlyProxy(value);
}
function getReactiveProxy(value) {
  // On the server side, we don't need mutation tracking. Skipping it improves performance.
  return reactiveMembrane.getProxy(value);
}
// Making the component instance a live value when using Locker to support expandos.
function markLockerLiveObject(obj) {
  // On the server side, we don't need mutation tracking. Skipping it improves performance.
  {
    obj[lockerLivePropertyKey] = undefined;
  }
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * This module is responsible for producing the ComponentDef object that is always
 * accessible via `vm.def`. This is lazily created during the creation of the first
 * instance of a component class, and shared across all instances.
 *
 * This structure can be used to synthetically create proxies, and understand the
 * shape of a component. It is also used internally to apply extra optimizations.
 */
/**
 * This operation is called with a descriptor of an standard html property
 * that a Custom Element can support (including AOM properties), which
 * determines what kind of capabilities the Base Lightning Element should support. When producing the new descriptors
 * for the Base Lightning Element, it also include the reactivity bit, so the standard property is reactive.
 * @param propName
 * @param descriptor
 */
function createBridgeToElementDescriptor(propName, descriptor) {
  const {
    get,
    set,
    enumerable,
    configurable
  } = descriptor;
  if (!isFunction$1(get)) {
    throw new TypeError(`Detected invalid public property descriptor for HTMLElement.prototype.${propName} definition. Missing the standard getter.`);
  }
  if (!isFunction$1(set)) {
    throw new TypeError(`Detected invalid public property descriptor for HTMLElement.prototype.${propName} definition. Missing the standard setter.`);
  }
  return {
    enumerable,
    configurable,
    get() {
      const vm = getAssociatedVM(this);
      if (isBeingConstructed(vm)) {
        return;
      }
      componentValueObserved(vm, propName);
      return get.call(vm.elm);
    },
    set(newValue) {
      const vm = getAssociatedVM(this);
      updateComponentValue(vm, propName, newValue);
      return set.call(vm.elm, newValue);
    }
  };
}
const refsCache = new WeakMap();
/**
 * This class is the base class for any LWC element.
 * Some elements directly extends this class, others implement it via inheritance.
 */
// @ts-expect-error When exported, it will conform, but we need to build it first!
const LightningElement = function () {
  // This should be as performant as possible, while any initialization should be done lazily
  if (isNull(vmBeingConstructed)) {
    // Thrown when doing something like `new LightningElement()` or
    // `class Foo extends LightningElement {}; new Foo()`
    throw new TypeError('Illegal constructor');
  }
  if (!new.target && !lwcRuntimeFlags.LEGACY_LOCKER_ENABLED &&
  // Even if Locker is disabled at a page level, some individual components still run in Locker mode
  !isLockerModeComponent(vmBeingConstructed.def.ctor)) {
    throw new Error('LightningElement must be constructed.');
  }
  // This is a no-op unless Lightning DevTools are enabled.
  instrumentInstance(this, vmBeingConstructed);
  const vm = vmBeingConstructed;
  const {
    def,
    elm
  } = vm;
  const {
    bridge
  } = def;
  setPrototypeOf(elm, bridge.prototype);
  vm.component = this;
  // Locker hooks assignment. When the LWC engine run with Locker, Locker intercepts all the new
  // component creation and passes hooks to instrument all the component interactions with the
  // engine. We are intentionally hiding this argument from the formal API of LightningElement
  // because we don't want folks to know about it just yet.
  if (arguments.length === 1) {
    const {
      callHook,
      setHook,
      getHook
    } = arguments[0];
    vm.callHook = callHook;
    vm.setHook = setHook;
    vm.getHook = getHook;
  }
  markLockerLiveObject(this);
  // Linking elm, shadow root and component with the VM.
  associateVM(this, vm);
  associateVM(elm, vm);
  if (vm.renderMode === 1 /* RenderMode.Shadow */) {
    vm.renderRoot = doAttachShadow(vm);
  } else {
    vm.renderRoot = elm;
  }
  return this;
};
function doAttachShadow(vm) {
  const {
    elm,
    mode,
    shadowMode,
    def: {
      ctor
    },
    renderer: {
      attachShadow
    }
  } = vm;
  const shadowRoot = attachShadow(elm, {
    [KEY__SYNTHETIC_MODE]: shadowMode === 1 /* ShadowMode.Synthetic */,
    delegatesFocus: Boolean(ctor.delegatesFocus),
    mode
  });
  vm.shadowRoot = shadowRoot;
  associateVM(shadowRoot, vm);
  return shadowRoot;
}
// Type assertion because we need to build the prototype before it satisfies the interface.
LightningElement.prototype = {
  constructor: LightningElement,
  dispatchEvent(event) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        dispatchEvent
      }
    } = vm;
    return dispatchEvent(elm, event);
  },
  addEventListener(type, listener, options) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        addEventListener
      }
    } = vm;
    const wrappedListener = getWrappedComponentsListener(vm, listener);
    addEventListener(elm, type, wrappedListener, options);
  },
  removeEventListener(type, listener, options) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        removeEventListener
      }
    } = vm;
    const wrappedListener = getWrappedComponentsListener(vm, listener);
    removeEventListener(elm, type, wrappedListener, options);
  },
  hasAttribute(name) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        getAttribute
      }
    } = vm;
    return !isNull(getAttribute(elm, name));
  },
  hasAttributeNS(namespace, name) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        getAttribute
      }
    } = vm;
    return !isNull(getAttribute(elm, name, namespace));
  },
  removeAttribute(name) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        removeAttribute
      }
    } = vm;
    removeAttribute(elm, name);
  },
  removeAttributeNS(namespace, name) {
    const {
      elm,
      renderer: {
        removeAttribute
      }
    } = getAssociatedVM(this);
    removeAttribute(elm, name, namespace);
  },
  getAttribute(name) {
    const vm = getAssociatedVM(this);
    const {
      elm
    } = vm;
    const {
      getAttribute
    } = vm.renderer;
    return getAttribute(elm, name);
  },
  getAttributeNS(namespace, name) {
    const vm = getAssociatedVM(this);
    const {
      elm
    } = vm;
    const {
      getAttribute
    } = vm.renderer;
    return getAttribute(elm, name, namespace);
  },
  setAttribute(name, value) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        setAttribute
      }
    } = vm;
    setAttribute(elm, name, value);
  },
  setAttributeNS(namespace, name, value) {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        setAttribute
      }
    } = vm;
    setAttribute(elm, name, value, namespace);
  },
  getBoundingClientRect() {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        getBoundingClientRect
      }
    } = vm;
    return getBoundingClientRect(elm);
  },
  attachInternals() {
    const vm = getAssociatedVM(this);
    const {
      def: {
        ctor
      },
      elm,
      apiVersion,
      renderer: {
        attachInternals
      }
    } = vm;
    if (!isAPIFeatureEnabled(7 /* APIFeature.ENABLE_ELEMENT_INTERNALS_AND_FACE */, apiVersion)) {
      throw new Error(`The attachInternals API is only supported in API version 61 and above. ` + `The current version is ${apiVersion}. ` + `To use this API, update the LWC component API version. https://lwc.dev/guide/versioning`);
    }
    const internals = attachInternals(elm);
    if (vm.shadowMode === 1 /* ShadowMode.Synthetic */ && supportsSyntheticElementInternals(ctor)) {
      const handler = {
        get(target, prop) {
          if (prop === 'shadowRoot') {
            return vm.shadowRoot;
          }
          const value = Reflect.get(target, prop);
          if (typeof value === 'function') {
            return value.bind(target);
          }
          return value;
        },
        set(target, prop, value) {
          return Reflect.set(target, prop, value);
        }
      };
      return new Proxy(internals, handler);
    } else if (vm.shadowMode === 1 /* ShadowMode.Synthetic */) {
      throw new Error('attachInternals API is not supported in synthetic shadow.');
    }
    return internals;
  },
  get isConnected() {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        isConnected
      }
    } = vm;
    return isConnected(elm);
  },
  get classList() {
    const vm = getAssociatedVM(this);
    const {
      elm,
      renderer: {
        getClassList
      }
    } = vm;
    return getClassList(elm);
  },
  get template() {
    const vm = getAssociatedVM(this);
    return vm.shadowRoot;
  },
  get hostElement() {
    const vm = getAssociatedVM(this);
    const apiVersion = getComponentAPIVersion(vm.def.ctor);
    if (!isAPIFeatureEnabled(8 /* APIFeature.ENABLE_THIS_DOT_HOST_ELEMENT */, apiVersion)) {
      // Simulate the old behavior for `this.hostElement` to avoid a breaking change
      return undefined;
    }
    return vm.elm;
  },
  get refs() {
    const vm = getAssociatedVM(this);
    if (isUpdatingTemplate) {
      // If the template is in the process of being updated, then we don't want to go through the normal
      // process of returning the refs and caching them, because the state of the refs is unstable.
      // This can happen if e.g. a template contains `<div class={foo}></div>` and `foo` is computed
      // based on `this.refs.bar`.
      return;
    }
    const {
      refVNodes,
      cmpTemplate
    } = vm;
    // For backwards compatibility with component written before template refs
    // were introduced, we return undefined if the template has no refs defined
    // anywhere. This fixes components that may want to add an expando called `refs`
    // and are checking if it exists with `if (this.refs)`  before adding it.
    // Note we use a null refVNodes to indicate that the template has no refs defined.
    if (isNull(refVNodes)) {
      return;
    }
    // The refNodes can be cached based on the refVNodes, since the refVNodes
    // are recreated from scratch every time the template is rendered.
    // This happens with `vm.refVNodes = null` in `template.ts` in `@lwc/engine-core`.
    let refs = refsCache.get(refVNodes);
    if (isUndefined$1(refs)) {
      refs = create(null);
      for (const key of keys(refVNodes)) {
        refs[key] = refVNodes[key].elm;
      }
      freeze(refs);
      refsCache.set(refVNodes, refs);
    }
    return refs;
  },
  // For backwards compat, we allow component authors to set `refs` as an expando
  set refs(value) {
    defineProperty(this, 'refs', {
      configurable: true,
      enumerable: true,
      writable: true,
      value
    });
  },
  get shadowRoot() {
    // From within the component instance, the shadowRoot is always reported as "closed".
    // Authors should rely on this.template instead.
    return null;
  },
  get children() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.getChildren(vm.elm);
  },
  get childNodes() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    // getChildNodes returns a NodeList, which has `item(index: number): Node | null`.
    // NodeListOf<T> extends NodeList, but claims to not return null. That seems inaccurate,
    // but these are built-in types, so ultimately not our problem.
    return renderer.getChildNodes(vm.elm);
  },
  get firstChild() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.getFirstChild(vm.elm);
  },
  get firstElementChild() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.getFirstElementChild(vm.elm);
  },
  get lastChild() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.getLastChild(vm.elm);
  },
  get lastElementChild() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.getLastElementChild(vm.elm);
  },
  get ownerDocument() {
    const vm = getAssociatedVM(this);
    const renderer = vm.renderer;
    return renderer.ownerDocument(vm.elm);
  },
  get tagName() {
    const {
      elm,
      renderer
    } = getAssociatedVM(this);
    return renderer.getTagName(elm);
  },
  get style() {
    const {
      elm,
      renderer,
      def
    } = getAssociatedVM(this);
    const apiVersion = getComponentAPIVersion(def.ctor);
    if (!isAPIFeatureEnabled(9 /* APIFeature.ENABLE_THIS_DOT_STYLE */, apiVersion)) {
      // Simulate the old behavior for `this.style` to avoid a breaking change
      return undefined;
    }
    return renderer.getStyle(elm);
  },
  render() {
    const vm = getAssociatedVM(this);
    return vm.def.template;
  },
  toString() {
    const vm = getAssociatedVM(this);
    return `[object ${vm.def.name}]`;
  }
};
const queryAndChildGetterDescriptors = create(null);
const queryMethods = ['getElementsByClassName', 'getElementsByTagName', 'querySelector', 'querySelectorAll'];
// Generic passthrough for query APIs on HTMLElement to the relevant Renderer APIs
for (const queryMethod of queryMethods) {
  queryAndChildGetterDescriptors[queryMethod] = {
    value(arg) {
      const vm = getAssociatedVM(this);
      const {
        elm,
        renderer
      } = vm;
      return renderer[queryMethod](elm, arg);
    },
    configurable: true,
    enumerable: true,
    writable: true
  };
}
defineProperties(LightningElement.prototype, queryAndChildGetterDescriptors);
const lightningBasedDescriptors = create(null);
for (const propName in HTMLElementOriginalDescriptors) {
  lightningBasedDescriptors[propName] = createBridgeToElementDescriptor(propName, HTMLElementOriginalDescriptors[propName]);
}
// Apply ARIA reflection to LightningElement.prototype, on both the browser and server.
// This allows `this.aria*` property accessors to work from inside a component, and to reflect `aria-*` attrs.
// Note this works regardless of whether the global ARIA reflection polyfill is applied or not.
{
  // In the browser, we use createBridgeToElementDescriptor, so we can get the normal reactivity lifecycle for
  // aria* properties
  for (const [propName, descriptor] of entries(ariaReflectionPolyfillDescriptors)) {
    lightningBasedDescriptors[propName] = createBridgeToElementDescriptor(propName, descriptor);
  }
}
defineProperties(LightningElement.prototype, lightningBasedDescriptors);
defineProperty(LightningElement, 'CustomElementConstructor', {
  get() {
    // If required, a runtime-specific implementation must be defined.
    throw new ReferenceError('The current runtime does not support CustomElementConstructor.');
  },
  configurable: true
});

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function createObservedFieldPropertyDescriptor(key) {
  return {
    get() {
      const vm = getAssociatedVM(this);
      const val = vm.cmpFields[key];
      componentValueObserved(vm, key, val);
      return val;
    },
    set(newValue) {
      const vm = getAssociatedVM(this);
      updateComponentValue(vm, key, newValue);
    },
    enumerable: true,
    configurable: true
  };
}

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const AdapterToTokenMap = new Map();
function createContextWatcher(vm, wireDef, callbackWhenContextIsReady) {
  const {
    adapter
  } = wireDef;
  const adapterContextToken = AdapterToTokenMap.get(adapter);
  if (isUndefined$1(adapterContextToken)) {
    return; // no provider found, nothing to be done
  }
  const {
    elm,
    context: {
      wiredConnecting,
      wiredDisconnecting
    },
    renderer: {
      registerContextConsumer
    }
  } = vm;
  // waiting for the component to be connected to formally request the context via the token
  ArrayPush$1.call(wiredConnecting, () => {
    // This will attempt to connect the current element with one of its anscestors
    // that can provide context for the given wire adapter. This relationship is
    // keyed on the secret & internal value of `adapterContextToken`, which is unique
    // to a given wire adapter.
    //
    // Depending on the runtime environment, this connection is made using either DOM
    // events (in the browser) or a custom traversal (on the server).
    registerContextConsumer(elm, adapterContextToken, {
      setNewContext(newContext) {
        // eslint-disable-next-line @lwc/lwc-internal/no-invalid-todo
        // TODO: dev-mode validation of config based on the adapter.contextSchema
        callbackWhenContextIsReady(newContext);
        // Return true as the context is always consumed here and the consumer should
        // stop bubbling.
        return true;
      },
      setDisconnectedCallback(disconnectCallback) {
        // adds this callback into the disconnect bucket so it gets disconnected from parent
        // the the element hosting the wire is disconnected
        ArrayPush$1.call(wiredDisconnecting, disconnectCallback);
      }
    });
  });
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const DeprecatedWiredElementHost = '$$DeprecatedWiredElementHostKey$$';
const DeprecatedWiredParamsMeta = '$$DeprecatedWiredParamsMetaKey$$';
const WireMetaMap = new Map();
function createFieldDataCallback(vm, name) {
  return value => {
    updateComponentValue(vm, name, value);
  };
}
function createMethodDataCallback(vm, method) {
  return value => {
    // dispatching new value into the wired method
    runWithBoundaryProtection(vm, vm.owner, noop, () => {
      // job
      method.call(vm.component, value);
    }, noop);
  };
}
function createConfigWatcher(component, configCallback, callbackWhenConfigIsReady) {
  let hasPendingConfig = false;
  // creating the reactive observer for reactive params when needed
  const ro = createReactiveObserver(() => {
    if (hasPendingConfig === false) {
      hasPendingConfig = true;
      // collect new config in the micro-task
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      Promise.resolve().then(() => {
        hasPendingConfig = false;
        // resetting current reactive params
        ro.reset();
        // dispatching a new config due to a change in the configuration
        computeConfigAndUpdate();
      });
    }
  });
  const computeConfigAndUpdate = () => {
    let config;
    ro.observe(() => config = configCallback(component));
    // eslint-disable-next-line @lwc/lwc-internal/no-invalid-todo
    // TODO: dev-mode validation of config based on the adapter.configSchema
    // @ts-expect-error it is assigned in the observe() callback
    callbackWhenConfigIsReady(config);
  };
  return {
    computeConfigAndUpdate,
    ro
  };
}
function createConnector(vm, name, wireDef) {
  const {
    method,
    adapter,
    configCallback,
    dynamic
  } = wireDef;
  let debugInfo;
  const fieldOrMethodCallback = isUndefined$1(method) ? createFieldDataCallback(vm, name) : createMethodDataCallback(vm, method);
  const dataCallback = value => {
    fieldOrMethodCallback(value);
  };
  let context;
  let connector;
  // Workaround to pass the component element associated to this wire adapter instance.
  defineProperty(dataCallback, DeprecatedWiredElementHost, {
    value: vm.elm
  });
  defineProperty(dataCallback, DeprecatedWiredParamsMeta, {
    value: dynamic
  });
  runWithBoundaryProtection(vm, vm, noop, () => {
    // job
    connector = new adapter(dataCallback, {
      tagName: vm.tagName
    });
  }, noop);
  const updateConnectorConfig = config => {
    // every time the config is recomputed due to tracking,
    // this callback will be invoked with the new computed config
    runWithBoundaryProtection(vm, vm, noop, () => {
      // job
      if ("production" !== 'production') ;
      connector.update(config, context);
    }, noop);
  };
  // Computes the current wire config and calls the update method on the wire adapter.
  // If it has params, we will need to observe changes in the next tick.
  const {
    computeConfigAndUpdate,
    ro
  } = createConfigWatcher(vm.component, configCallback, updateConnectorConfig);
  // if the adapter needs contextualization, we need to watch for new context and push it alongside the config
  if (!isUndefined$1(adapter.contextSchema)) {
    createContextWatcher(vm, wireDef, newContext => {
      // every time the context is pushed into this component,
      // this callback will be invoked with the new computed context
      if (context !== newContext) {
        context = newContext;
        // Note: when new context arrives, the config will be recomputed and pushed along side the new
        // context, this is to preserve the identity characteristics, config should not have identity
        // (ever), while context can have identity
        if (vm.state === 1 /* VMState.connected */) {
          computeConfigAndUpdate();
        }
      }
    });
  }
  return {
    // @ts-expect-error the boundary protection executes sync, connector is always defined
    connector,
    computeConfigAndUpdate,
    resetConfigWatcher: () => ro.reset()
  };
}
function storeWiredMethodMeta(descriptor, adapter, configCallback, dynamic) {
  // support for callable adapters
  if (adapter.adapter) {
    adapter = adapter.adapter;
  }
  const method = descriptor.value;
  const def = {
    adapter,
    method,
    configCallback,
    dynamic
  };
  WireMetaMap.set(descriptor, def);
}
function storeWiredFieldMeta(descriptor, adapter, configCallback, dynamic) {
  // support for callable adapters
  if (adapter.adapter) {
    adapter = adapter.adapter;
  }
  const def = {
    adapter,
    configCallback,
    dynamic
  };
  WireMetaMap.set(descriptor, def);
}
function installWireAdapters(vm) {
  const {
    context,
    def: {
      wire
    }
  } = vm;
  const wiredConnecting = context.wiredConnecting = [];
  const wiredDisconnecting = context.wiredDisconnecting = [];
  for (const fieldNameOrMethod in wire) {
    const descriptor = wire[fieldNameOrMethod];
    const wireDef = WireMetaMap.get(descriptor);
    if (!isUndefined$1(wireDef)) {
      const {
        connector,
        computeConfigAndUpdate,
        resetConfigWatcher
      } = createConnector(vm, fieldNameOrMethod, wireDef);
      const hasDynamicParams = wireDef.dynamic.length > 0;
      ArrayPush$1.call(wiredConnecting, () => {
        connector.connect();
        if (!lwcRuntimeFlags.ENABLE_WIRE_SYNC_EMIT) {
          if (hasDynamicParams) {
            // eslint-disable-next-line @typescript-eslint/no-floating-promises
            Promise.resolve().then(computeConfigAndUpdate);
            return;
          }
        }
        computeConfigAndUpdate();
      });
      ArrayPush$1.call(wiredDisconnecting, () => {
        connector.disconnect();
        resetConfigWatcher();
      });
    }
  }
}
function connectWireAdapters(vm) {
  const {
    wiredConnecting
  } = vm.context;
  for (let i = 0, len = wiredConnecting.length; i < len; i += 1) {
    wiredConnecting[i]();
  }
}
function disconnectWireAdapters(vm) {
  const {
    wiredDisconnecting
  } = vm.context;
  runWithBoundaryProtection(vm, vm, noop, () => {
    // job
    for (let i = 0, len = wiredDisconnecting.length; i < len; i += 1) {
      wiredDisconnecting[i]();
    }
  }, noop);
}
function createPublicPropertyDescriptor(key) {
  return {
    get() {
      const vm = getAssociatedVM(this);
      if (isBeingConstructed(vm)) {
        return;
      }
      const val = vm.cmpProps[key];
      componentValueObserved(vm, key, val);
      return val;
    },
    set(newValue) {
      const vm = getAssociatedVM(this);
      vm.cmpProps[key] = newValue;
      componentValueMutated(vm, key);
    },
    enumerable: true,
    configurable: true
  };
}
function createPublicAccessorDescriptor(key, descriptor) {
  const {
    get,
    set,
    enumerable,
    configurable
  } = descriptor;
  assert.invariant(isFunction$1(get), `Invalid public accessor ${toString(key)} decorated with @api. The property is missing a getter.`);
  return {
    get() {
      return get.call(this);
    },
    set(newValue) {
      getAssociatedVM(this);
      if (set) {
        set.call(this, newValue);
      }
    },
    enumerable,
    configurable
  };
}
function internalTrackDecorator(key) {
  return {
    get() {
      const vm = getAssociatedVM(this);
      const val = vm.cmpFields[key];
      componentValueObserved(vm, key, val);
      return val;
    },
    set(newValue) {
      const vm = getAssociatedVM(this);
      const reactiveOrAnyValue = getReactiveProxy(newValue);
      updateComponentValue(vm, key, reactiveOrAnyValue);
    },
    enumerable: true,
    configurable: true
  };
}
function internalWireFieldDecorator(key) {
  return {
    get() {
      const vm = getAssociatedVM(this);
      componentValueObserved(vm, key);
      return vm.cmpFields[key];
    },
    set(value) {
      const vm = getAssociatedVM(this);
      /**
       * Reactivity for wired fields is provided in wiring.
       * We intentionally add reactivity here since this is just
       * letting the author to do the wrong thing, but it will keep our
       * system to be backward compatible.
       */
      updateComponentValue(vm, key, value);
    },
    enumerable: true,
    configurable: true
  };
}
/**
 * INTERNAL: This function can only be invoked by compiled code. The compiler
 * will prevent this function from being imported by user-land code.
 * @param Ctor
 * @param meta
 */
function registerDecorators(Ctor, meta) {
  const proto = Ctor.prototype;
  const {
    publicProps,
    publicMethods,
    wire,
    track,
    fields
  } = meta;
  const apiMethods = create(null);
  const apiFields = create(null);
  const wiredMethods = create(null);
  const wiredFields = create(null);
  const observedFields = create(null);
  const apiFieldsConfig = create(null);
  let descriptor;
  if (!isUndefined$1(publicProps)) {
    for (const fieldName in publicProps) {
      const propConfig = publicProps[fieldName];
      apiFieldsConfig[fieldName] = propConfig.config;
      descriptor = getOwnPropertyDescriptor$1(proto, fieldName);
      if (propConfig.config > 0) {
        if (isUndefined$1(descriptor)) {
          // TODO [#3441]: This line of code does not seem possible to reach.
          throw new Error();
        }
        descriptor = createPublicAccessorDescriptor(fieldName, descriptor);
      } else {
        // [W-9927596] If a component has both a public property and a private setter/getter
        // with the same name, the property is defined as a public accessor. This branch is
        // only here for backward compatibility reasons.
        if (!isUndefined$1(descriptor) && !isUndefined$1(descriptor.get)) {
          descriptor = createPublicAccessorDescriptor(fieldName, descriptor);
        } else {
          descriptor = createPublicPropertyDescriptor(fieldName);
        }
      }
      apiFields[fieldName] = descriptor;
      defineProperty(proto, fieldName, descriptor);
    }
  }
  if (!isUndefined$1(publicMethods)) {
    forEach.call(publicMethods, methodName => {
      descriptor = getOwnPropertyDescriptor$1(proto, methodName);
      if (isUndefined$1(descriptor)) {
        throw new Error();
      }
      apiMethods[methodName] = descriptor;
    });
  }
  if (!isUndefined$1(wire)) {
    for (const fieldOrMethodName in wire) {
      const {
        adapter,
        method,
        config: configCallback,
        dynamic = []
      } = wire[fieldOrMethodName];
      descriptor = getOwnPropertyDescriptor$1(proto, fieldOrMethodName);
      if (method === 1) {
        if (isUndefined$1(descriptor)) {
          throw new Error(`Missing descriptor for wired method "${fieldOrMethodName}".`);
        }
        wiredMethods[fieldOrMethodName] = descriptor;
        storeWiredMethodMeta(descriptor, adapter, configCallback, dynamic);
      } else {
        descriptor = internalWireFieldDecorator(fieldOrMethodName);
        wiredFields[fieldOrMethodName] = descriptor;
        storeWiredFieldMeta(descriptor, adapter, configCallback, dynamic);
        defineProperty(proto, fieldOrMethodName, descriptor);
      }
    }
  }
  if (!isUndefined$1(track)) {
    for (const fieldName in track) {
      descriptor = getOwnPropertyDescriptor$1(proto, fieldName);
      descriptor = internalTrackDecorator(fieldName);
      defineProperty(proto, fieldName, descriptor);
    }
  }
  if (!isUndefined$1(fields)) {
    for (let i = 0, n = fields.length; i < n; i++) {
      const fieldName = fields[i];
      descriptor = getOwnPropertyDescriptor$1(proto, fieldName);
      // [W-9927596] Only mark a field as observed whenever it isn't a duplicated public nor
      // tracked property. This is only here for backward compatibility purposes.
      const isDuplicatePublicProp = !isUndefined$1(publicProps) && fieldName in publicProps;
      const isDuplicateTrackedProp = !isUndefined$1(track) && fieldName in track;
      if (!isDuplicatePublicProp && !isDuplicateTrackedProp) {
        observedFields[fieldName] = createObservedFieldPropertyDescriptor(fieldName);
      }
    }
  }
  setDecoratorsMeta(Ctor, {
    apiMethods,
    apiFields,
    apiFieldsConfig,
    wiredMethods,
    wiredFields,
    observedFields
  });
  return Ctor;
}
const signedDecoratorToMetaMap = new Map();
function setDecoratorsMeta(Ctor, meta) {
  signedDecoratorToMetaMap.set(Ctor, meta);
}
const defaultMeta = {
  apiMethods: EmptyObject,
  apiFields: EmptyObject,
  apiFieldsConfig: EmptyObject,
  wiredMethods: EmptyObject,
  wiredFields: EmptyObject,
  observedFields: EmptyObject
};
function getDecoratorsMeta(Ctor) {
  const meta = signedDecoratorToMetaMap.get(Ctor);
  return isUndefined$1(meta) ? defaultMeta : meta;
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const signedTemplateSet = new Set();
function defaultEmptyTemplate() {
  return [];
}
signedTemplateSet.add(defaultEmptyTemplate);
function isTemplateRegistered(tpl) {
  return signedTemplateSet.has(tpl);
}
/**
 * INTERNAL: This function can only be invoked by compiled code. The compiler
 * will prevent this function from being imported by userland code.
 * @param tpl
 */
function registerTemplate(tpl) {
  signedTemplateSet.add(tpl);
  // chaining this method as a way to wrap existing
  // assignment of templates easily, without too much transformation
  return tpl;
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * This module is responsible for creating the base bridge class BaseBridgeElement
 * that represents the HTMLElement extension used for any LWC inserted in the DOM.
 */
// A bridge descriptor is a descriptor whose job is just to get the component instance
// from the element instance, and get the value or set a new value on the component.
// This means that across different elements, similar names can get the exact same
// descriptor, so we can cache them:
const cachedGetterByKey = create(null);
const cachedSetterByKey = create(null);
function assertPublicBridgeMember(vm, memberMap, memberName) {
  if (!hasOwnProperty$1.call(memberMap, memberName)) {
    throw new TypeError(`Invalid attempt to access "${memberName}" on <${vm.def.name}>. This member is not a public property or method of the component.`);
  }
}
function createGetter(key) {
  let fn = cachedGetterByKey[key];
  if (isUndefined$1(fn)) {
    fn = cachedGetterByKey[key] = function () {
      const vm = getAssociatedVM(this);
      assertPublicBridgeMember(vm, vm.def.props, key);
      const {
        getHook
      } = vm;
      return getHook(vm.component, key);
    };
  }
  return fn;
}
function createSetter(key) {
  let fn = cachedSetterByKey[key];
  if (isUndefined$1(fn)) {
    fn = cachedSetterByKey[key] = function (newValue) {
      const vm = getAssociatedVM(this);
      assertPublicBridgeMember(vm, vm.def.props, key);
      const {
        setHook
      } = vm;
      newValue = getReadOnlyProxy(newValue);
      setHook(vm.component, key, newValue);
    };
  }
  return fn;
}
function createMethodCaller(methodName) {
  return function () {
    const vm = getAssociatedVM(this);
    assertPublicBridgeMember(vm, vm.def.methods, methodName);
    const {
      callHook,
      component
    } = vm;
    const fn = component[methodName];
    return callHook(vm.component, fn, ArraySlice.call(arguments));
  };
}
function createAttributeChangedCallback(attributeToPropMap, superAttributeChangedCallback) {
  return function attributeChangedCallback(attrName, oldValue, newValue) {
    // W-17420330 & W-23590585
    if (this instanceof BaseBridgeElement || lwcRuntimeFlags.ENABLE_LEGACY_ATTRIBUTE_CHANGED_CALLBACK) {
      if (oldValue === newValue) {
        // Ignore same values.
        return;
      }
      const propName = attributeToPropMap[attrName];
      if (isUndefined$1(propName)) {
        if (!isUndefined$1(superAttributeChangedCallback)) {
          // delegate unknown attributes to the super.
          // Typescript does not like it when you treat the `arguments` object as an array
          // @ts-expect-error type-mismatch
          superAttributeChangedCallback.apply(this, arguments);
        }
        return;
      }
      // Reflect attribute change to the corresponding property when changed from outside.
      this[propName] = newValue;
    }
  };
}
function HTMLBridgeElementFactory(SuperClass, publicProperties, methods, observedFields, proto, hasCustomSuperClass) {
  const HTMLBridgeElement = class extends SuperClass {
    /*LWC compiler v9.7.2*/
  };
  // generating the hash table for attributes to avoid duplicate fields and facilitate validation
  // and false positives in case of inheritance.
  const attributeToPropMap = create(null);
  const {
    attributeChangedCallback: superAttributeChangedCallback
  } = SuperClass.prototype;
  const {
    observedAttributes: superObservedAttributes = []
  } = SuperClass;
  const descriptors = create(null);
  // expose getters and setters for each public props on the new Element Bridge
  for (let i = 0, len = publicProperties.length; i < len; i += 1) {
    const propName = publicProperties[i];
    attributeToPropMap[htmlPropertyToAttribute(propName)] = propName;
    descriptors[propName] = {
      get: createGetter(propName),
      set: createSetter(propName),
      enumerable: true,
      configurable: true
    };
  }
  // expose public methods as props on the new Element Bridge
  for (let i = 0, len = methods.length; i < len; i += 1) {
    const methodName = methods[i];
    descriptors[methodName] = {
      value: createMethodCaller(methodName),
      writable: true,
      configurable: true
    };
  }
  // creating a new attributeChangedCallback per bridge because they are bound to the corresponding
  // map of attributes to props. We do this after all other props and methods to avoid the possibility
  // of getting overrule by a class declaration in user-land, and we make it non-writable, non-configurable
  // to preserve this definition.
  descriptors.attributeChangedCallback = {
    value: createAttributeChangedCallback(attributeToPropMap, superAttributeChangedCallback)
  };
  // To avoid leaking private component details, accessing internals from outside a component is not allowed.
  descriptors.attachInternals = {
    set() {
    },
    get() {
    }
  };
  descriptors.formAssociated = {
    set() {
    },
    get() {
    }
  };
  // Specify attributes for which we want to reflect changes back to their corresponding
  // properties via attributeChangedCallback.
  defineProperty(HTMLBridgeElement, 'observedAttributes', {
    get() {
      return [...superObservedAttributes, ...keys(attributeToPropMap)];
    }
  });
  defineProperties(HTMLBridgeElement.prototype, descriptors);
  return HTMLBridgeElement;
}
// We do some special handling of non-standard ARIA props like ariaLabelledBy as well as props without (as of this
// writing) broad cross-browser support like ariaBrailleLabel. This is so the reflection works correctly and preserves
// backwards compatibility with the previous global polyfill approach.
//
// The goal here is to expose `elm.aria*` property accessors to work from outside a component, and to reflect `aria-*`
// attrs. This is especially important because the template compiler compiles aria-* attrs on components to aria* props.
// Note this works regardless of whether the global ARIA reflection polyfill is applied or not.
//
// Also note this ARIA reflection only really makes sense in the browser. On the server, there is no
// `renderedCallback()`, so you cannot do e.g. `this.template.querySelector('x-child').ariaBusy = 'true'`. So we don't
// need to expose ARIA props outside the LightningElement
const basePublicProperties = [...getOwnPropertyNames$1(HTMLElementOriginalDescriptors), ...getOwnPropertyNames$1(ariaReflectionPolyfillDescriptors)];
const BaseBridgeElement = HTMLBridgeElementFactory(HTMLElementConstructor, basePublicProperties, []);
freeze(BaseBridgeElement);
seal(BaseBridgeElement.prototype);

/*
 * Copyright (c) 2025, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const VALID_SCOPE_TOKEN_REGEX = /^[a-zA-Z0-9\-_]+$/;
function getOrCreateAbortSignal(cssContent) {
  return undefined;
}
function makeHostToken(token) {
  // Note: if this ever changes, update the `cssScopeTokens` returned by `@lwc/compiler`
  return `${token}-host`;
}
function createInlineStyleVNode(content) {
  return api.h('style', {
    key: 'style',
    // special key
    attrs: {
      type: 'text/css'
    }
  }, [api.t(content)]);
}
function updateStylesheetToken(vm, template) {
  const {
    elm,
    context,
    renderMode,
    shadowMode,
    renderer: {
      getClassList,
      removeAttribute,
      setAttribute
    }
  } = vm;
  const {
    stylesheets: newStylesheets
  } = template;
  const newStylesheetToken = template.stylesheetToken;
  const {
    stylesheets: newVmStylesheets
  } = vm;
  const isSyntheticShadow = renderMode === 1 /* RenderMode.Shadow */ && shadowMode === 1 /* ShadowMode.Synthetic */;
  const {
    hasScopedStyles
  } = context;
  let newToken;
  let newHasTokenInClass;
  let newHasTokenInAttribute;
  // Reset the styling token applied to the host element.
  const oldToken = context.stylesheetToken;
  const oldHasTokenInClass = context.hasTokenInClass;
  const oldHasTokenInAttribute = context.hasTokenInAttribute;
  if (!isUndefined$1(oldToken)) {
    if (oldHasTokenInClass) {
      getClassList(elm).remove(makeHostToken(oldToken));
    }
    if (oldHasTokenInAttribute) {
      removeAttribute(elm, makeHostToken(oldToken));
    }
  }
  // Apply the new template styling token to the host element, if the new template has any
  // associated stylesheets. In the case of light DOM, also ensure there is at least one scoped stylesheet.
  const hasNewStylesheets = hasStyles(newStylesheets);
  const hasNewVmStylesheets = hasStyles(newVmStylesheets);
  if (hasNewStylesheets || hasNewVmStylesheets) {
    newToken = newStylesheetToken;
  }
  // Set the new styling token on the host element
  if (!isUndefined$1(newToken)) {
    if (hasScopedStyles) {
      const hostScopeTokenClass = makeHostToken(newToken);
      getClassList(elm).add(hostScopeTokenClass);
      newHasTokenInClass = true;
    }
    if (isSyntheticShadow) {
      setAttribute(elm, makeHostToken(newToken), '');
      newHasTokenInAttribute = true;
    }
  }
  // Update the styling tokens present on the context object.
  context.stylesheetToken = newToken;
  context.hasTokenInClass = newHasTokenInClass;
  context.hasTokenInAttribute = newHasTokenInAttribute;
}
function evaluateStylesheetsContent(stylesheets, stylesheetToken, vm) {
  const content = [];
  let root;
  for (let i = 0; i < stylesheets.length; i++) {
    let stylesheet = stylesheets[i];
    if (isArray$1(stylesheet)) {
      ArrayPush$1.apply(content, evaluateStylesheetsContent(stylesheet, stylesheetToken, vm));
    } else {
      const isScopedCss = isTrue(stylesheet[KEY__SCOPED_CSS]);
      const isNativeOnlyCss = isTrue(stylesheet[KEY__NATIVE_ONLY_CSS]);
      const {
        renderMode,
        shadowMode
      } = vm;
      if (lwcRuntimeFlags.DISABLE_LIGHT_DOM_UNSCOPED_CSS && !isScopedCss && renderMode === 0 /* RenderMode.Light */) {
        logError('Unscoped CSS is not supported in Light DOM in this environment. Please use scoped CSS ' + '(*.scoped.css) instead of unscoped CSS (*.css). See also: https://sfdc.co/scoped-styles-light-dom');
        continue;
      }
      // Apply the scope token only if the stylesheet itself is scoped, or if we're rendering synthetic shadow.
      const scopeToken = isScopedCss || shadowMode === 1 /* ShadowMode.Synthetic */ && renderMode === 1 /* RenderMode.Shadow */ ? stylesheetToken : undefined;
      // Use the actual `:host` selector if we're rendering global CSS for light DOM, or if we're rendering
      // native shadow DOM. Synthetic shadow DOM never uses `:host`.
      const useActualHostSelector = renderMode === 0 /* RenderMode.Light */ ? !isScopedCss : shadowMode === 0 /* ShadowMode.Native */;
      // Use the native :dir() pseudoclass only in native shadow DOM. Otherwise, in synthetic shadow,
      // we use an attribute selector on the host to simulate :dir().
      let useNativeDirPseudoclass;
      if (renderMode === 1 /* RenderMode.Shadow */) {
        useNativeDirPseudoclass = shadowMode === 0 /* ShadowMode.Native */;
      } else {
        // Light DOM components should only render `[dir]` if they're inside of a synthetic shadow root.
        // At the top level (root is null) or inside of a native shadow root, they should use `:dir()`.
        if (isUndefined$1(root)) {
          // Only calculate the root once as necessary
          root = getNearestShadowComponent(vm);
        }
        useNativeDirPseudoclass = isNull(root) || root.shadowMode === 0 /* ShadowMode.Native */;
      }
      let cssContent;
      if (isNativeOnlyCss && renderMode === 1 /* RenderMode.Shadow */ && shadowMode === 1 /* ShadowMode.Synthetic */) {
        // Native-only (i.e. disableSyntheticShadowSupport) CSS should be ignored entirely
        // in synthetic shadow. It's fine to use in either native shadow or light DOM, but in
        // synthetic shadow it wouldn't be scoped properly and so should be ignored.
        cssContent = '/* ignored native-only CSS */';
      } else {
        cssContent = stylesheet(scopeToken, useActualHostSelector, useNativeDirPseudoclass);
      }
      ArrayPush$1.call(content, cssContent);
    }
  }
  return content;
}
function getStylesheetsContent(vm, template) {
  const {
    stylesheets,
    stylesheetToken
  } = template;
  const {
    stylesheets: vmStylesheets
  } = vm;
  if (!isUndefined$1(stylesheetToken) && !isValidScopeToken(stylesheetToken)) {
    throw new Error('stylesheet token must be a valid string');
  }
  const hasTemplateStyles = hasStyles(stylesheets);
  const hasVmStyles = hasStyles(vmStylesheets);
  if (hasTemplateStyles) {
    const content = evaluateStylesheetsContent(stylesheets, stylesheetToken, vm);
    if (hasVmStyles) {
      // Slow path – merge the template styles and vm styles
      ArrayPush$1.apply(content, evaluateStylesheetsContent(vmStylesheets, stylesheetToken, vm));
    }
    return content;
  }
  if (hasVmStyles) {
    // No template styles, so return vm styles directly
    return evaluateStylesheetsContent(vmStylesheets, stylesheetToken, vm);
  }
  // Fastest path - no styles, so return an empty array
  return EmptyArray;
}
// It might be worth caching this to avoid doing the lookup repeatedly, but
// perf testing has not shown it to be a huge improvement yet:
// https://github.com/salesforce/lwc/pull/2460#discussion_r691208892
function getNearestShadowComponent(vm) {
  let owner = vm;
  while (!isNull(owner)) {
    if (owner.renderMode === 1 /* RenderMode.Shadow */) {
      return owner;
    }
    owner = owner.owner;
  }
  return owner;
}
/**
 * If the component that is currently being rendered uses scoped styles,
 * this returns the unique token for that scoped stylesheet. Otherwise
 * it returns null.
 * @param owner
 */
function getScopeTokenClass(owner) {
  const {
    cmpTemplate,
    context
  } = owner;
  return context.hasScopedStyles && cmpTemplate?.stylesheetToken || null;
}
function getNearestNativeShadowComponent(vm) {
  const owner = getNearestShadowComponent(vm);
  if (!isNull(owner) && owner.shadowMode === 1 /* ShadowMode.Synthetic */) {
    // Synthetic-within-native is impossible. So if the nearest shadow component is
    // synthetic, we know we won't find a native component if we go any further.
    return null;
  }
  return owner;
}
function createStylesheet(vm, stylesheets) {
  const {
    renderMode,
    shadowMode,
    renderer: {
      insertStylesheet
    }
  } = vm;
  if (renderMode === 1 /* RenderMode.Shadow */ && shadowMode === 1 /* ShadowMode.Synthetic */) {
    for (let i = 0; i < stylesheets.length; i++) {
      const stylesheet = stylesheets[i];
      insertStylesheet(stylesheet, undefined, getOrCreateAbortSignal());
    }
  } else if (vm.hydrated) {
    // Note: We need to ensure that during hydration, the stylesheets method is the same as those in ssr.
    //       This works in the client, because the stylesheets are created, and cached in the VM
    //       the first time the VM renders.
    // native shadow or light DOM, SSR
    return ArrayMap.call(stylesheets, createInlineStyleVNode);
  } else {
    // native shadow or light DOM, DOM renderer
    const root = getNearestNativeShadowComponent(vm);
    // null root means a global style
    const target = isNull(root) ? undefined : root.shadowRoot;
    for (let i = 0; i < stylesheets.length; i++) {
      const stylesheet = stylesheets[i];
      insertStylesheet(stylesheet, target, getOrCreateAbortSignal());
    }
  }
  return null;
}
function isValidScopeToken(token) {
  if (!isString(token)) {
    return false;
  }
  // See W-16614556
  return VALID_SCOPE_TOKEN_REGEX.test(token);
}

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * A map where the keys are weakly held and the values are a Set that are also each weakly held.
 * The goal is to avoid leaking the values, which is what would happen with a WeakMap<K, Set<V>>.
 *
 * Note that this is currently only intended to be used in dev/PRODDEBUG environments.
 *
 * This implementation relies on WeakRefs and FinalizationRegistry.
 * For some background, see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef
 */
class WeakMultiMap {
  constructor() {
    this._map = new WeakMap();
    this._registry = new FinalizationRegistry(weakRefs => {
      // This should be considered an optional cleanup method to remove GC'ed values from their respective arrays.
      // JS VMs are not obligated to call FinalizationRegistry callbacks.
      // Work backwards, removing stale VMs
      for (let i = weakRefs.length - 1; i >= 0; i--) {
        const vm = weakRefs[i].deref();
        if (isUndefined$1(vm)) {
          ArraySplice.call(weakRefs, i, 1); // remove
        }
      }
    });
  }
  _getWeakRefs(key) {
    let weakRefs = this._map.get(key);
    if (isUndefined$1(weakRefs)) {
      weakRefs = [];
      this._map.set(key, weakRefs);
    }
    return weakRefs;
  }
  get(key) {
    const weakRefs = this._getWeakRefs(key);
    const result = new Set();
    for (const weakRef of weakRefs) {
      const vm = weakRef.deref();
      if (!isUndefined$1(vm)) {
        result.add(vm);
      }
    }
    return result;
  }
  add(key, value) {
    const weakRefs = this._getWeakRefs(key);
    // Skip adding if already present
    for (const weakRef of weakRefs) {
      if (weakRef.deref() === value) {
        return;
      }
    }
    ArrayPush$1.call(weakRefs, new WeakRef(value));
    // It's important here not to leak the second argument, which is the "held value." The FinalizationRegistry
    // effectively creates a strong reference between the first argument (the "target") and the held value. When
    // the target is GC'ed, the callback is called, and then the held value is GC'ed.
    // Putting the key here would mean the key is not GC'ed until the value is GC'ed, which defeats the purpose
    // of the WeakMap. Whereas putting the weakRefs array here is fine, because it doesn't have a strong reference
    // to anything. See also this example:
    // https://gist.github.com/nolanlawson/79a3d36e8e6cc25c5048bb17c1795aea
    this._registry.register(value, weakRefs);
  }
  delete(key) {
    this._map.delete(key);
  }
}
let swappedStyleMap = /*@__PURE__@*/new WeakMap();
// The important thing here is the weak values – VMs are transient (one per component instance) and should be GC'ed,
// so we don't want to create strong references to them.
// The weak keys are kind of useless, because Templates, LightningElementConstructors, and Stylesheets are
// never GC'ed. But maybe they will be someday, so we may as well use weak keys too.
// The "pure" annotations are so that Rollup knows for sure it can remove these from prod mode
let activeTemplates = /*@__PURE__@*/new WeakMultiMap();
let activeComponents = /*@__PURE__@*/new WeakMultiMap();
let activeStyles = /*@__PURE__@*/new WeakMultiMap();
function getStyleOrSwappedStyle(style) {
  assertNotProd(); // this method should never leak to prod
  // TODO [#4154]: shows stale content when swapping content back and forth multiple times
  const visited = new Set();
  while (swappedStyleMap.has(style) && !visited.has(style)) {
    visited.add(style);
    style = swappedStyleMap.get(style);
  }
  return style;
}
function addActiveStylesheets(stylesheets, vm) {
  if (isUndefined$1(stylesheets) || isNull(stylesheets)) {
    // Ignore non-existent stylesheets
    return;
  }
  for (const stylesheet of flattenStylesheets(stylesheets)) {
    // this is necessary because we don't hold the list of styles
    // in the vm, we only hold the selected (already swapped template)
    // but the styles attached to the template might not be the actual
    // active ones, but the swapped versions of those.
    const swappedStylesheet = getStyleOrSwappedStyle(stylesheet);
    // this will allow us to keep track of the stylesheet that are
    // being used by a hot component
    activeStyles.add(swappedStylesheet, vm);
  }
}
function setActiveVM(vm) {
  assertNotProd(); // this method should never leak to prod
  // tracking active component
  const Ctor = vm.def.ctor;
  // this will allow us to keep track of the hot components
  activeComponents.add(Ctor, vm);
  // tracking active template
  const template = vm.cmpTemplate;
  if (!isNull(template)) {
    // this will allow us to keep track of the templates that are
    // being used by a hot component
    activeTemplates.add(template, vm);
    // Tracking active styles from the template or the VM. `template.stylesheets` are implicitly associated
    // (e.g. `foo.css` associated with `foo.html`), whereas `vm.stylesheets` are from `static stylesheets`.
    addActiveStylesheets(template.stylesheets, vm);
    addActiveStylesheets(vm.stylesheets, vm);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * This module is responsible for producing the ComponentDef object that is always
 * accessible via `vm.def`. This is lazily created during the creation of the first
 * instance of a component class, and shared across all instances.
 *
 * This structure can be used to synthetically create proxies, and understand the
 * shape of a component. It is also used internally to apply extra optimizations.
 */
const CtorToDefMap = new WeakMap();
function getCtorProto(Ctor) {
  let proto = getPrototypeOf$1(Ctor);
  if (isNull(proto)) {
    throw new ReferenceError(`Invalid prototype chain for ${Ctor.name}, you must extend LightningElement.`);
  }
  // covering the cases where the ref is circular in AMD
  if (isCircularModuleDependency(proto)) {
    const p = resolveCircularModuleDependency(proto);
    // escape hatch for Locker and other abstractions to provide their own base class instead
    // of our Base class without having to leak it to user-land. If the circular function returns
    // itself, that's the signal that we have hit the end of the proto chain, which must always
    // be base.
    proto = p === proto ? LightningElement : p;
  }
  return proto;
}
function createComponentDef(Ctor) {
  // Enforce component-level feature flag if provided at compile time
  if (!isComponentFeatureEnabled(Ctor)) {
    const metadata = getComponentMetadata(Ctor);
    const componentName = Ctor.name || metadata?.sel || 'Unknown';
    const componentFeatureFlagPath = metadata?.componentFeatureFlag?.path || 'Unknown';
    throw new Error(`Component ${componentName} is disabled by the feature flag at ${componentFeatureFlagPath}.`);
  }
  const {
    shadowSupportMode: ctorShadowSupportMode,
    renderMode: ctorRenderMode,
    formAssociated: ctorFormAssociated
  } = Ctor;
  const decoratorsMeta = getDecoratorsMeta(Ctor);
  const {
    apiFields,
    apiFieldsConfig,
    apiMethods,
    wiredFields,
    wiredMethods,
    observedFields
  } = decoratorsMeta;
  const proto = Ctor.prototype;
  let {
    connectedCallback,
    disconnectedCallback,
    renderedCallback,
    errorCallback,
    formAssociatedCallback,
    formResetCallback,
    formDisabledCallback,
    formStateRestoreCallback,
    render
  } = proto;
  const superProto = getCtorProto(Ctor);
  const hasCustomSuperClass = superProto !== LightningElement;
  const superDef = hasCustomSuperClass ? getComponentInternalDef(superProto) : lightingElementDef;
  const bridge = HTMLBridgeElementFactory(superDef.bridge, keys(apiFields), keys(apiMethods));
  const props = assign(create(null), superDef.props, apiFields);
  const propsConfig = assign(create(null), superDef.propsConfig, apiFieldsConfig);
  const methods = assign(create(null), superDef.methods, apiMethods);
  const wire = assign(create(null), superDef.wire, wiredFields, wiredMethods);
  connectedCallback = connectedCallback || superDef.connectedCallback;
  disconnectedCallback = disconnectedCallback || superDef.disconnectedCallback;
  renderedCallback = renderedCallback || superDef.renderedCallback;
  errorCallback = errorCallback || superDef.errorCallback;
  formAssociatedCallback = formAssociatedCallback || superDef.formAssociatedCallback;
  formResetCallback = formResetCallback || superDef.formResetCallback;
  formDisabledCallback = formDisabledCallback || superDef.formDisabledCallback;
  formStateRestoreCallback = formStateRestoreCallback || superDef.formStateRestoreCallback;
  render = render || superDef.render;
  let shadowSupportMode = superDef.shadowSupportMode;
  if (!isUndefined$1(ctorShadowSupportMode)) {
    shadowSupportMode = ctorShadowSupportMode;
    if (isReportingEnabled() && (shadowSupportMode === 'any' || shadowSupportMode === 'native')) {
      report("ShadowSupportModeUsage" /* ReportingEventId.ShadowSupportModeUsage */, {
        tagName: Ctor.name});
    }
  }
  let renderMode = superDef.renderMode;
  if (!isUndefined$1(ctorRenderMode)) {
    renderMode = ctorRenderMode === 'light' ? 0 /* RenderMode.Light */ : 1 /* RenderMode.Shadow */;
  }
  let formAssociated = superDef.formAssociated;
  if (!isUndefined$1(ctorFormAssociated)) {
    formAssociated = ctorFormAssociated;
  }
  const template = getComponentRegisteredTemplate(Ctor) || superDef.template;
  const name = Ctor.name || superDef.name;
  // installing observed fields into the prototype.
  defineProperties(proto, observedFields);
  const def = {
    ctor: Ctor,
    name,
    wire,
    props,
    propsConfig,
    methods,
    bridge,
    template,
    renderMode,
    shadowSupportMode,
    formAssociated,
    connectedCallback,
    disconnectedCallback,
    errorCallback,
    formAssociatedCallback,
    formDisabledCallback,
    formResetCallback,
    formStateRestoreCallback,
    renderedCallback,
    render
  };
  // This is a no-op unless Lightning DevTools are enabled.
  instrumentDef(def);
  return def;
}
/**
 * EXPERIMENTAL: This function allows for the identification of LWC constructors. This API is
 * subject to change or being removed.
 * @param ctor
 */
function isComponentConstructor(ctor) {
  if (!isFunction$1(ctor)) {
    return false;
  }
  // Fast path: LightningElement is part of the prototype chain of the constructor.
  if (ctor.prototype instanceof LightningElement) {
    return true;
  }
  // Slow path: LightningElement is not part of the prototype chain of the constructor, we need
  // climb up the constructor prototype chain to check in case there are circular dependencies
  // to resolve.
  let current = ctor;
  do {
    if (isCircularModuleDependency(current)) {
      const circularResolved = resolveCircularModuleDependency(current);
      // If the circular function returns itself, that's the signal that we have hit the end
      // of the proto chain, which must always be a valid base constructor.
      if (circularResolved === current) {
        return true;
      }
      current = circularResolved;
    }
    if (current === LightningElement) {
      return true;
    }
  } while (!isNull(current) && (current = getPrototypeOf$1(current)));
  // Finally return false if the LightningElement is not part of the prototype chain.
  return false;
}
function getComponentInternalDef(Ctor) {
  let def = CtorToDefMap.get(Ctor);
  if (isUndefined$1(def)) {
    if (isCircularModuleDependency(Ctor)) {
      const resolvedCtor = resolveCircularModuleDependency(Ctor);
      def = getComponentInternalDef(resolvedCtor);
      // Cache the unresolved component ctor too. The next time if the same unresolved ctor is used,
      // look up the definition in cache instead of re-resolving and recreating the def.
      CtorToDefMap.set(Ctor, def);
      return def;
    }
    if (!isComponentConstructor(Ctor)) {
      throw new TypeError(`${Ctor} is not a valid component, or does not extends LightningElement from "lwc". You probably forgot to add the extend clause on the class declaration.`);
    }
    def = createComponentDef(Ctor);
    CtorToDefMap.set(Ctor, def);
  }
  return def;
}
function getComponentHtmlPrototype(Ctor) {
  const def = getComponentInternalDef(Ctor);
  return def.bridge;
}
const lightingElementDef = {
  name: LightningElement.name,
  props: lightningBasedDescriptors,
  propsConfig: EmptyObject,
  methods: EmptyObject,
  renderMode: 1 /* RenderMode.Shadow */,
  shadowSupportMode: 'reset',
  formAssociated: undefined,
  wire: EmptyObject,
  bridge: BaseBridgeElement,
  template: defaultEmptyTemplate,
  render: LightningElement.prototype.render
};

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function isVBaseElement(vnode) {
  const {
    type
  } = vnode;
  return type === 2 /* VNodeType.Element */ || type === 3 /* VNodeType.CustomElement */;
}
function isSameVnode(vnode1, vnode2) {
  return vnode1.key === vnode2.key && vnode1.sel === vnode2.sel;
}
function isVCustomElement(vnode) {
  return vnode.type === 3 /* VNodeType.CustomElement */;
}
function isVFragment(vnode) {
  return vnode.type === 5 /* VNodeType.Fragment */;
}
function isVScopedSlotFragment(vnode) {
  return vnode.type === 6 /* VNodeType.ScopedSlotFragment */;
}
function isVStatic(vnode) {
  return vnode.type === 4 /* VNodeType.Static */;
}
function isVStaticPartElement(vnode) {
  return vnode.type === 1 /* VStaticPartType.Element */;
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const sanitizedHtmlContentSymbol = Symbol('lwc-get-sanitized-html-content');
// W-23680734: brand "trusted sanitized HTML" objects by IDENTITY, not by a structural
// property/symbol. The previous brand check (`sanitizedHtmlContentSymbol in value`) and read
// (`value[sanitizedHtmlContentSymbol]`) resolve through `value`'s own property semantics, so an
// object with caller-controlled property behavior can report the brand and yield markup it does
// not legitimately hold — trust based on shape rather than provenance.
//
// A WeakMap keyed on the wrapper's identity closes that gap: `WeakMap.prototype.has`/`get`
// perform an internal-slot identity lookup that does not consult the object's property handlers,
// and only wrappers we created were ever registered — so any other object is `false` regardless
// of its shape. This mirrors the existing identity-based trust sets for signals/context in
// `@lwc/shared` (`isTrustedSignal`, `isTrustedContext`).
const sanitizedContentToString = new WeakMap();
function isSanitizedHtmlContent(object) {
  if (!isObject(object) || isNull(object)) {
    return false;
  }
  // Kill-switch: when the flag is set, fall back to the legacy structural symbol brand.
  // Present so the hardening can be disabled at runtime if it regresses a legit integration;
  // the default (flag unset) is the safe, identity-based check.
  if (lwcRuntimeFlags.DISABLE_SANITIZED_HTML_CONTENT_IDENTITY_CHECK) {
    return sanitizedHtmlContentSymbol in object;
  }
  // Identity check — only wrappers we created are members, independent of `object`'s shape.
  return sanitizedContentToString.has(object);
}
function getSanitizedContent(object) {
  if (lwcRuntimeFlags.DISABLE_SANITIZED_HTML_CONTENT_IDENTITY_CHECK) {
    return object[sanitizedHtmlContentSymbol];
  }
  // Read the sanitized string from OUR map by identity, never from a property access on
  // `object` (whose semantics may be caller-controlled).
  return sanitizedContentToString.get(object);
}
/**
 * Wrap a pre-sanitized string designated for `.innerHTML` via `lwc:inner-html`
 * as an object branded by identity in a module-private WeakMap that only we have access to.
 * @param sanitizedString
 * @returns SanitizedHtmlContent
 */
function createSanitizedHtmlContent(sanitizedString) {
  // The wrapper keeps the non-enumerable symbol property so the legacy kill-switch path and
  // any structural consumers still work; the authoritative brand is WeakMap membership.
  const wrapper = create(null, {
    [sanitizedHtmlContentSymbol]: {
      value: sanitizedString,
      configurable: false,
      writable: false
    }
  });
  sanitizedContentToString.set(wrapper, sanitizedString);
  return wrapper;
}
/**
 * Safely call setProperty on an Element while handling any SanitizedHtmlContent objects correctly
 *
 * @param setProperty - renderer.setProperty
 * @param elm - Element
 * @param key - key to set
 * @param value -  value to set
 */
function safelySetProperty(setProperty, elm, key, value) {
  // See W-16614337
  // we support setting innerHTML to `undefined` because it's inherently safe
  if ((key === 'innerHTML' || key === 'outerHTML') && !isUndefined$1(value)) {
    if (isSanitizedHtmlContent(value)) {
      // it's a SanitizedHtmlContent object
      setProperty(elm, key, getSanitizedContent(value));
    }
  } else {
    setProperty(elm, key, value);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const ColonCharCode = 58;
function patchAttributes(oldVnode, vnode, renderer) {
  const {
    data,
    elm
  } = vnode;
  const {
    attrs
  } = data;
  if (isUndefined$1(attrs)) {
    return;
  }
  const oldAttrs = isNull(oldVnode) ? EmptyObject : oldVnode.data.attrs;
  // Attrs may be the same due to the static content optimization, so we can skip diffing
  if (oldAttrs === attrs) {
    return;
  }
  // Note VStaticPartData does not contain the external property so it will always default to false.
  const external = 'external' in data ? data.external : false;
  const {
    setAttribute,
    removeAttribute,
    setProperty
  } = renderer;
  for (const key in attrs) {
    const cur = attrs[key];
    const old = oldAttrs[key];
    if (old !== cur) {
      let propName;
      // For external custom elements, sniff to see if the attr should be considered a prop.
      // Use kebabCaseToCamelCase directly because we don't want to set props like `ariaLabel` or `tabIndex`
      // on a custom element versus just using the more reliable attribute format.
      if (external && (propName = kebabCaseToCamelCase(key)) in elm) {
        safelySetProperty(setProperty, elm, propName, cur);
      } else if (StringCharCodeAt.call(key, 3) === ColonCharCode) {
        // Assume xml namespace
        setAttribute(elm, key, cur, XML_NAMESPACE);
      } else if (StringCharCodeAt.call(key, 5) === ColonCharCode) {
        // Assume xlink namespace
        setAttribute(elm, key, cur, XLINK_NAMESPACE);
      } else if (isNull(cur) || isUndefined$1(cur)) {
        removeAttribute(elm, key);
      } else {
        setAttribute(elm, key, cur);
      }
    }
  }
}
function patchSlotAssignment(oldVnode, vnode, renderer) {
  const {
    slotAssignment
  } = vnode;
  if (oldVnode?.slotAssignment === slotAssignment) {
    return;
  }
  const {
    elm
  } = vnode;
  const {
    setAttribute,
    removeAttribute
  } = renderer;
  if (isUndefined$1(slotAssignment) || isNull(slotAssignment)) {
    removeAttribute(elm, 'slot');
  } else {
    setAttribute(elm, 'slot', slotAssignment);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function isLiveBindingProp(sel, key) {
  // For properties with live bindings, we read values from the DOM element
  // instead of relying on internally tracked values.
  return sel === 'input' && (key === 'value' || key === 'checked');
}
function patchProps(oldVnode, vnode, renderer) {
  const {
    props
  } = vnode.data;
  if (isUndefined$1(props)) {
    return;
  }
  let oldProps;
  if (!isNull(oldVnode)) {
    oldProps = oldVnode.data.props;
    // Props may be the same due to the static content optimization, so we can skip diffing
    if (oldProps === props) {
      return;
    }
    if (isUndefined$1(oldProps)) {
      oldProps = EmptyObject;
    }
  }
  const isFirstPatch = isNull(oldVnode);
  const {
    elm,
    sel
  } = vnode;
  const {
    getProperty,
    setProperty
  } = renderer;
  for (const key in props) {
    const cur = props[key];
    // Set the property if it's the first time is is patched or if the previous property is
    // different than the one previously set.
    if (isFirstPatch || cur !== (isLiveBindingProp(sel, key) ? getProperty(elm, key) : oldProps[key]) || !(key in oldProps) // this is required because the above case will pass when `cur` is `undefined` and key is missing in `oldProps`
    ) {
      safelySetProperty(setProperty, elm, key, cur);
    }
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const classNameToClassMap = create(null);
function getMapFromClassName(className) {
  if (isUndefined$1(className) || isNull(className) || className === '') {
    return EmptyObject;
  }
  // computed class names must be string
  // This will throw if className is a symbol or null-prototype object
  // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
  className = isString(className) ? className : className + '';
  let map = classNameToClassMap[className];
  if (map) {
    return map;
  }
  map = create(null);
  let start = 0;
  let o;
  const len = className.length;
  for (o = 0; o < len; o++) {
    if (StringCharCodeAt.call(className, o) === SPACE_CHAR) {
      if (o > start) {
        map[StringSlice.call(className, start, o)] = true;
      }
      start = o + 1;
    }
  }
  if (o > start) {
    map[StringSlice.call(className, start, o)] = true;
  }
  classNameToClassMap[className] = map;
  return map;
}
function patchClassAttribute(oldVnode, vnode, renderer) {
  const {
    elm,
    data: {
      className: newClass
    }
  } = vnode;
  const oldClass = isNull(oldVnode) ? undefined : oldVnode.data.className;
  if (oldClass === newClass) {
    return;
  }
  const newClassMap = getMapFromClassName(newClass);
  const oldClassMap = getMapFromClassName(oldClass);
  if (oldClassMap === newClassMap) {
    // These objects are cached by className string (`classNameToClassMap`), so we can only get here if there is
    // a key collision due to types, e.g. oldClass is `undefined` and newClass is `""` (empty string), or oldClass
    // is `1` (number) and newClass is `"1"` (string).
    return;
  }
  const {
    getClassList
  } = renderer;
  const classList = getClassList(elm);
  let name;
  for (name in oldClassMap) {
    // remove only if it is not in the new class collection and it is not set from within the instance
    if (isUndefined$1(newClassMap[name])) {
      classList.remove(name);
    }
  }
  for (name in newClassMap) {
    if (isUndefined$1(oldClassMap[name])) {
      classList.add(name);
    }
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// The style property is a string when defined via an expression in the template.
function patchStyleAttribute(oldVnode, vnode, renderer, owner) {
  const {
    elm,
    data: {
      style: newStyle
    }
  } = vnode;
  const oldStyle = isNull(oldVnode) ? undefined : oldVnode.data.style;
  if (oldStyle === newStyle) {
    return;
  }
  const {
    setAttribute,
    removeAttribute
  } = renderer;
  if (!isString(newStyle) || newStyle === '') {
    removeAttribute(elm, 'style');
  } else {
    setAttribute(elm, 'style', newStyle);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function applyEventListeners(vnode, renderer) {
  const {
    elm,
    data
  } = vnode;
  const {
    on
  } = data;
  if (isUndefined$1(on)) {
    return;
  }
  const {
    addEventListener
  } = renderer;
  for (const name in on) {
    const handler = on[name];
    addEventListener(elm, name, handler);
  }
}

/*
 * Copyright (c) 2025, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function patchDynamicEventListeners(oldVnode, vnode, renderer, owner) {
  const {
    elm,
    data: {
      dynamicOn,
      dynamicOnRaw
    },
    sel
  } = vnode;
  // dynamicOn : A cloned version of the object passed to lwc:on, with null prototype and only its own enumerable properties.
  const oldDynamicOn = oldVnode?.data?.dynamicOn ?? EmptyObject;
  const newDynamicOn = dynamicOn ?? EmptyObject;
  // dynamicOnRaw : object passed to lwc:on
  // Compare dynamicOnRaw to check if same object is passed to lwc:on
  oldVnode?.data?.dynamicOnRaw === dynamicOnRaw;
  const {
    addEventListener,
    removeEventListener
  } = renderer;
  const attachedEventListeners = getAttachedEventListeners(owner, elm);
  // Properties that are present in 'oldDynamicOn' but not in 'newDynamicOn'
  for (const eventType in oldDynamicOn) {
    if (!(eventType in newDynamicOn)) {
      // Remove listeners that were attached previously but don't have a corresponding property in `newDynamicOn`
      const attachedEventListener = attachedEventListeners[eventType];
      removeEventListener(elm, eventType, attachedEventListener);
      attachedEventListeners[eventType] = undefined;
    }
  }
  // Ensure that the event listeners that are attached match what is present in `newDynamicOn`
  for (const eventType in newDynamicOn) {
    const typeExistsInOld = eventType in oldDynamicOn;
    const newCallback = newDynamicOn[eventType];
    // Skip if callback hasn't changed
    if (typeExistsInOld && oldDynamicOn[eventType] === newCallback) {
      continue;
    }
    // Remove listener that was attached previously
    if (typeExistsInOld) {
      const attachedEventListener = attachedEventListeners[eventType];
      removeEventListener(elm, eventType, attachedEventListener);
    }
    // Bind new callback to owner component and add it as listener to element
    const newBoundEventListener = bindEventListener(owner, newCallback);
    addEventListener(elm, eventType, newBoundEventListener);
    // Store the newly added eventListener
    attachedEventListeners[eventType] = newBoundEventListener;
  }
}
function getAttachedEventListeners(vm, elm) {
  let attachedEventListeners = vm.attachedEventListeners.get(elm);
  if (isUndefined$1(attachedEventListeners)) {
    attachedEventListeners = {};
    vm.attachedEventListeners.set(elm, attachedEventListeners);
  }
  return attachedEventListeners;
}
function bindEventListener(vm, fn) {
  return function (event) {
    invokeEventListener(vm, fn, vm.component, event);
  };
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// The HTML class property becomes the vnode.data.classMap object when defined as a string in the template.
// The compiler takes care of transforming the inline classnames into an object. It's faster to set the
// different classnames properties individually instead of via a string.
function applyStaticClassAttribute(vnode, renderer) {
  const {
    elm,
    data: {
      classMap
    }
  } = vnode;
  if (isUndefined$1(classMap)) {
    return;
  }
  const {
    getClassList
  } = renderer;
  const classList = getClassList(elm);
  for (const name in classMap) {
    classList.add(name);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// The HTML style property becomes the vnode.data.styleDecls object when defined as a string in the template.
// The compiler takes care of transforming the inline style into an object. It's faster to set the
// different style properties individually instead of via a string.
function applyStaticStyleAttribute(vnode, renderer) {
  const {
    elm,
    data: {
      styleDecls
    }
  } = vnode;
  if (isUndefined$1(styleDecls)) {
    return;
  }
  const {
    setCSSStyleProperty
  } = renderer;
  for (let i = 0; i < styleDecls.length; i++) {
    const [prop, value, important] = styleDecls[i];
    setCSSStyleProperty(elm, prop, value, important);
  }
}

/*
 * Copyright (c) 2023, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// Set a ref (lwc:ref) on a VM, from a template API
function applyRefs(vnode, owner) {
  const {
    data
  } = vnode;
  const {
    ref
  } = data;
  if (isUndefined$1(ref)) {
    return;
  }
  // If this method is called, then vm.refVNodes is set as the template has refs.
  // If not, then something went wrong and we threw an error above.
  const refVNodes = owner.refVNodes;
  // In cases of conflict (two elements with the same ref), prefer the last one,
  // in depth-first traversal order. This happens automatically due to how we render
  refVNodes[ref] = vnode;
}

/*
 * Copyright (c) 2024, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function patchTextVNode(n1, n2, renderer) {
  n2.elm = n1.elm;
  if (n2.text !== n1.text) {
    updateTextContent$1(n2, renderer);
  }
}
function patchTextVStaticPart(n1, n2, renderer) {
  if (isNull(n1) || n2.text !== n1.text) {
    updateTextContent$1(n2, renderer);
  }
}
function updateTextContent$1(vnode, renderer) {
  const {
    elm,
    text
  } = vnode;
  const {
    setText
  } = renderer;
  setText(elm, text);
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * Given an array of static parts, mounts the DOM element to the part based on the staticPartId
 * @param root the root element
 * @param parts an array of VStaticParts
 * @param renderer the renderer to use
 */
function traverseAndSetElements(root, parts, renderer) {
  const numParts = parts.length;
  // Optimization given that, in most cases, there will be one part, and it's just the root
  if (numParts === 1) {
    const firstPart = parts[0];
    if (firstPart.partId === 0) {
      // 0 means the root node
      firstPart.elm = root;
      return;
    }
  }
  const partIdsToParts = new Map();
  for (const staticPart of parts) {
    partIdsToParts.set(staticPart.partId, staticPart);
  }
  // Note that we traverse using `*Child`/`*Sibling` rather than `children` because the browser uses a linked
  // list under the hood to represent the DOM tree, so it's faster to do this than to create an underlying array
  // by calling `children`.
  const {
    nextSibling,
    getFirstChild,
    getParentNode
  } = renderer;
  let numFoundParts = 0;
  let partId = -1;
  // Depth-first traversal. We assign a partId to each element, which is an integer based on traversal order.
  // This function is very hot, which is why it's micro-optimized. Note we don't use a stack at all; we traverse
  // using an algorithm that relies on the parentNode getter: https://stackoverflow.com/a/5285417
  // This is very slightly faster than a TreeWalker (~0.5% on js-framework-benchmark create-10k), but basically
  // the same idea.
  let node = root;
  while (!isNull(node)) {
    // visit node
    partId++;
    const part = partIdsToParts.get(partId);
    if (!isUndefined$1(part)) {
      part.elm = node;
      numFoundParts++;
      if (numFoundParts === numParts) {
        return; // perf optimization - stop traversing once we've found everything we need
      }
    }
    const child = getFirstChild(node);
    if (!isNull(child)) {
      // walk down
      node = child;
    } else {
      let sibling;
      while (isNull(sibling = nextSibling(node))) {
        // walk up
        node = getParentNode(node);
      }
      // walk right
      node = sibling;
    }
  }
}
/**
 * Given an array of static parts, do all the mounting required for these parts.
 * @param root the root element
 * @param vnode the parent VStatic
 * @param renderer the renderer to use
 */
function mountStaticParts(root, vnode, renderer) {
  const {
    parts,
    owner
  } = vnode;
  if (isUndefined$1(parts)) {
    return;
  }
  // This adds `part.elm` to each `part`. We have to do this on every mount because the `parts`
  // array is recreated from scratch every time, so each `part.elm` is now undefined.
  traverseAndSetElements(root, parts, renderer);
  // Currently only event listeners and refs are supported for static vnodes
  for (const part of parts) {
    if (isVStaticPartElement(part)) {
      // Event listeners only need to be applied once when mounting
      applyEventListeners(part, renderer);
      // Refs must be updated after every render due to refVNodes getting reset before every render
      applyRefs(part, owner);
      patchAttributes(null, part, renderer);
      patchClassAttribute(null, part, renderer);
      patchStyleAttribute(null, part, renderer);
    } else {
      patchTextVStaticPart(null, part, renderer);
    }
  }
}
/**
 * Updates the static elements based on the content of the VStaticParts
 * @param n1 the previous VStatic vnode
 * @param n2 the current VStatic vnode
 * @param renderer the renderer to use
 */
function patchStaticParts(n1, n2, renderer) {
  const {
    parts: currParts,
    owner: currPartsOwner
  } = n2;
  if (isUndefined$1(currParts)) {
    return;
  }
  const {
    parts: prevParts
  } = n1;
  for (let i = 0; i < currParts.length; i++) {
    const prevPart = prevParts[i];
    const part = currParts[i];
    // Patch only occurs if the vnode is newly generated, which means the part.elm is always undefined
    // Since the vnode and elements are the same we can safely assume that prevParts[i].elm is defined.
    part.elm = prevPart.elm;
    if (isVStaticPartElement(part)) {
      // Refs must be updated after every render due to refVNodes getting reset before every render
      applyRefs(part, currPartsOwner);
      patchAttributes(prevPart, part, renderer);
      patchClassAttribute(prevPart, part, renderer);
      patchStyleAttribute(prevPart, part, renderer);
    } else {
      patchTextVStaticPart(null, part, renderer);
    }
  }
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function patchChildren(c1, c2, parent, renderer) {
  if (hasDynamicChildren(c2)) {
    updateDynamicChildren(c1, c2, parent, renderer);
  } else {
    updateStaticChildren(c1, c2, parent, renderer);
  }
}
function patch(n1, n2, parent, renderer) {
  if (n1 === n2) {
    return;
  }
  switch (n2.type) {
    case 0 /* VNodeType.Text */:
      // VText has no special capability, fallback to the owner's renderer
      patchTextVNode(n1, n2, renderer);
      break;
    case 1 /* VNodeType.Comment */:
      // VComment has no special capability, fallback to the owner's renderer
      patchComment(n1, n2, renderer);
      break;
    case 4 /* VNodeType.Static */:
      patchStatic(n1, n2, renderer);
      break;
    case 5 /* VNodeType.Fragment */:
      patchFragment(n1, n2, parent, renderer);
      break;
    case 2 /* VNodeType.Element */:
      patchElement(n1, n2, n2.data.renderer ?? renderer);
      break;
    case 3 /* VNodeType.CustomElement */:
      patchCustomElement(n1, n2, parent, n2.data.renderer ?? renderer);
      break;
  }
}
function mount(node, parent, renderer, anchor) {
  switch (node.type) {
    case 0 /* VNodeType.Text */:
      // VText has no special capability, fallback to the owner's renderer
      mountText(node, parent, anchor, renderer);
      break;
    case 1 /* VNodeType.Comment */:
      // VComment has no special capability, fallback to the owner's renderer
      mountComment(node, parent, anchor, renderer);
      break;
    case 4 /* VNodeType.Static */:
      // VStatic cannot have a custom renderer associated to them, using owner's renderer
      mountStatic(node, parent, anchor, renderer);
      break;
    case 5 /* VNodeType.Fragment */:
      mountFragment(node, parent, anchor, renderer);
      break;
    case 2 /* VNodeType.Element */:
      // If the vnode data has a renderer override use it, else fallback to owner's renderer
      mountElement(node, parent, anchor, node.data.renderer ?? renderer);
      break;
    case 3 /* VNodeType.CustomElement */:
      // If the vnode data has a renderer override use it, else fallback to owner's renderer
      mountCustomElement(node, parent, anchor, node.data.renderer ?? renderer);
      break;
  }
}
function mountText(vnode, parent, anchor, renderer) {
  const {
    owner
  } = vnode;
  const {
    createText
  } = renderer;
  const textNode = vnode.elm = createText(vnode.text);
  linkNodeToShadow(textNode, owner, renderer);
  insertNode(textNode, parent, anchor, renderer);
}
function patchComment(n1, n2, renderer) {
  n2.elm = n1.elm;
  // FIXME: Comment nodes should be static, we shouldn't need to diff them together. However
  // it is the case today.
  if (n2.text !== n1.text) {
    updateTextContent$1(n2, renderer);
  }
}
function mountComment(vnode, parent, anchor, renderer) {
  const {
    owner
  } = vnode;
  const {
    createComment
  } = renderer;
  const commentNode = vnode.elm = createComment(vnode.text);
  linkNodeToShadow(commentNode, owner, renderer);
  insertNode(commentNode, parent, anchor, renderer);
}
function mountFragment(vnode, parent, anchor, renderer) {
  const {
    children
  } = vnode;
  mountVNodes(children, parent, renderer, anchor);
  vnode.elm = vnode.leading.elm;
}
function patchFragment(n1, n2, parent, renderer) {
  const {
    children,
    stable
  } = n2;
  if (stable) {
    updateStaticChildren(n1.children, children, parent, renderer);
  } else {
    updateDynamicChildren(n1.children, children, parent, renderer);
  }
  // Note: not reusing n1.elm, because during patching, it may be patched with another text node.
  n2.elm = n2.leading.elm;
}
function mountElement(vnode, parent, anchor, renderer) {
  const {
    sel,
    owner,
    data: {
      svg
    }
  } = vnode;
  const {
    createElement
  } = renderer;
  const namespace = isTrue(svg) ? SVG_NAMESPACE : undefined;
  const elm = vnode.elm = createElement(sel, namespace);
  linkNodeToShadow(elm, owner, renderer);
  applyStyleScoping(elm, owner, renderer);
  applyDomManual(elm, vnode);
  patchElementPropsAndAttrsAndRefs$1(null, vnode, renderer);
  insertNode(elm, parent, anchor, renderer);
  mountVNodes(vnode.children, elm, renderer, null);
}
function patchStatic(n1, n2, renderer) {
  n2.elm = n1.elm;
  // slotAssignments can only apply to the top level element, never to a static part.
  patchSlotAssignment(n1, n2, renderer);
  // The `refs` object is blown away in every re-render, so we always need to re-apply them
  patchStaticParts(n1, n2, renderer);
}
function patchElement(n1, n2, renderer) {
  const elm = n2.elm = n1.elm;
  patchElementPropsAndAttrsAndRefs$1(n1, n2, renderer);
  patchChildren(n1.children, n2.children, elm, renderer);
}
function mountStatic(vnode, parent, anchor, renderer) {
  const {
    owner
  } = vnode;
  const {
    cloneNode,
    isSyntheticShadowDefined
  } = renderer;
  const elm = vnode.elm = cloneNode(vnode.fragment, true);
  // Define the root node shadow resolver
  linkNodeToShadow(elm, owner, renderer);
  const {
    renderMode,
    shadowMode
  } = owner;
  if (isSyntheticShadowDefined) {
    // Marks this node as Static to propagate the shadow resolver. must happen after elm is assigned to the proper shadow
    if (shadowMode === 1 /* ShadowMode.Synthetic */ || renderMode === 0 /* RenderMode.Light */) {
      elm[KEY__SHADOW_STATIC] = true;
    }
  }
  // slotAssignments can only apply to the top level element, never to a static part.
  patchSlotAssignment(null, vnode, renderer);
  mountStaticParts(elm, vnode, renderer);
  insertNode(elm, parent, anchor, renderer);
}
function mountCustomElement(vnode, parent, anchor, renderer) {
  const {
    sel,
    owner,
    ctor
  } = vnode;
  const {
    createCustomElement
  } = renderer;
  /**
   * Note: if the upgradable constructor does not expect, or throw when we new it
   * with a callback as the first argument, we could implement a more advanced
   * mechanism that only passes that argument if the constructor is known to be
   * an upgradable custom element.
   */
  let vm;
  const upgradeCallback = elm => {
    // the custom element from the registry is expecting an upgrade callback
    vm = createViewModelHook(elm, vnode, renderer);
  };
  // Should never get a tag with upper case letter at this point; the compiler
  // should produce only tags with lowercase letters. However, the Java
  // compiler may generate tagnames with uppercase letters so - for backwards
  // compatibility, we lower case the tagname here.
  const normalizedTagname = sel.toLowerCase();
  const useNativeLifecycle = !lwcRuntimeFlags.DISABLE_NATIVE_CUSTOM_ELEMENT_LIFECYCLE;
  const isFormAssociated = shouldBeFormAssociated(ctor);
  const elm = createCustomElement(normalizedTagname, upgradeCallback, useNativeLifecycle, isFormAssociated);
  vnode.elm = elm;
  vnode.vm = vm;
  linkNodeToShadow(elm, owner, renderer);
  applyStyleScoping(elm, owner, renderer);
  if (vm) {
    allocateChildren(vnode, vm);
  }
  patchElementPropsAndAttrsAndRefs$1(null, vnode, renderer);
  insertNode(elm, parent, anchor, renderer);
  if (vm) {
    {
      if (!useNativeLifecycle) {
        runConnectedCallback(vm);
      }
    }
  }
  mountVNodes(vnode.children, elm, renderer, null);
  if (vm) {
    appendVM(vm);
  }
}
function patchCustomElement(n1, n2, parent, renderer) {
  // TODO [#3331]: This if branch should be removed in 246 with lwc:dynamic
  if (n1.ctor !== n2.ctor) {
    // If the constructor differs, unmount the current component and mount a new one using the new
    // constructor.
    const anchor = renderer.nextSibling(n1.elm);
    unmount(n1, parent, renderer, true);
    mountCustomElement(n2, parent, anchor, renderer);
  } else {
    // Otherwise patch the existing component with new props/attrs/etc.
    const elm = n2.elm = n1.elm;
    const vm = n2.vm = n1.vm;
    patchElementPropsAndAttrsAndRefs$1(n1, n2, renderer);
    if (!isUndefined$1(vm)) {
      // in fallback mode, the allocation will always set children to
      // empty and delegate the real allocation to the slot elements
      allocateChildren(n2, vm);
      // Solves an edge case with slotted VFragments in native shadow mode.
      //
      // During allocation, in native shadow, slotted VFragment nodes are flattened and their text delimiters are removed
      // to avoid interfering with native slot behavior. When this happens, if any of the fragments
      // were not stable, the children must go through the dynamic diffing algo.
      //
      // If the new children (n2.children) contain no VFragments, but the previous children (n1.children) were dynamic,
      // the new nodes must be marked dynamic so that all nodes are properly updated. The only indicator that the new
      // nodes need to be dynamic comes from the previous children, so we check that to determine whether we need to
      // mark the new children dynamic.
      //
      // Example:
      // n1.children: [div, VFragment('', div, null, ''), div] => [div, div, null, div]; // marked dynamic
      // n2.children: [div, null, div] => [div, null, div] // marked ???
      const {
        shadowMode,
        renderMode
      } = vm;
      if (shadowMode == 0 /* ShadowMode.Native */ && renderMode !== 0 /* RenderMode.Light */ && hasDynamicChildren(n1.children)) {
        // No-op if children has already been marked dynamic by 'allocateChildren()'.
        markAsDynamicChildren(n2.children);
      }
    }
    // in fallback mode, the children will be always empty, so, nothing
    // will happen, but in native, it does allocate the light dom
    patchChildren(n1.children, n2.children, elm, renderer);
    if (!isUndefined$1(vm)) {
      // this will probably update the shadowRoot, but only if the vm is in a dirty state
      // this is important to preserve the top to bottom synchronous rendering phase.
      rerenderVM(vm);
    }
  }
}
function mountVNodes(vnodes, parent, renderer, anchor, start = 0, end = vnodes.length) {
  for (; start < end; ++start) {
    const vnode = vnodes[start];
    if (isVNode(vnode)) {
      mount(vnode, parent, renderer, anchor);
    }
  }
}
function unmount(vnode, parent, renderer, doRemove = false) {
  const {
    type,
    elm,
    sel
  } = vnode;
  // When unmounting a VNode subtree not all the elements have to removed from the DOM. The
  // subtree root, is the only element worth unmounting from the subtree.
  if (doRemove && type !== 5 /* VNodeType.Fragment */) {
    // The vnode might or might not have a data.renderer associated to it
    // but the removal used here is from the owner instead.
    removeNode(elm, parent, renderer);
  }
  switch (type) {
    case 5 /* VNodeType.Fragment */:
      {
        unmountVNodes(vnode.children, parent, renderer, doRemove);
        break;
      }
    case 2 /* VNodeType.Element */:
      {
        // Slot content is removed to trigger slotchange event when removing slot.
        // Only required for synthetic shadow.
        const shouldRemoveChildren = sel === 'slot' && vnode.owner.shadowMode === 1 /* ShadowMode.Synthetic */;
        unmountVNodes(vnode.children, elm, renderer, shouldRemoveChildren);
        break;
      }
    case 3 /* VNodeType.CustomElement */:
      {
        const {
          vm
        } = vnode;
        // No need to unmount the children here, `removeVM` will take care of removing the
        // children.
        if (!isUndefined$1(vm)) {
          removeVM(vm);
        }
      }
  }
}
function unmountVNodes(vnodes, parent, renderer, doRemove = false, start = 0, end = vnodes.length) {
  for (; start < end; ++start) {
    const ch = vnodes[start];
    if (isVNode(ch)) {
      unmount(ch, parent, renderer, doRemove);
    }
  }
}
function isVNode(vnode) {
  return vnode != null;
}
function linkNodeToShadow(elm, owner, renderer) {
  const {
    renderRoot,
    renderMode,
    shadowMode
  } = owner;
  const {
    isSyntheticShadowDefined
  } = renderer;
  // TODO [#1164]: this should eventually be done by the polyfill directly
  if (isSyntheticShadowDefined) {
    if (shadowMode === 1 /* ShadowMode.Synthetic */ || renderMode === 0 /* RenderMode.Light */) {
      elm[KEY__SHADOW_RESOLVER] = renderRoot[KEY__SHADOW_RESOLVER];
    }
  }
}
function insertFragmentOrNode(vnode, parent, anchor, renderer) {
  if (isVFragment(vnode)) {
    const children = vnode.children;
    for (let i = 0; i < children.length; i += 1) {
      const child = children[i];
      if (!isNull(child)) {
        renderer.insert(child.elm, parent, anchor);
      }
    }
  } else {
    renderer.insert(vnode.elm, parent, anchor);
  }
}
function insertNode(node, parent, anchor, renderer) {
  renderer.insert(node, parent, anchor);
}
function removeNode(node, parent, renderer) {
  renderer.remove(node, parent);
}
function patchElementPropsAndAttrsAndRefs$1(oldVnode, vnode, renderer) {
  if (isNull(oldVnode)) {
    applyEventListeners(vnode, renderer);
    applyStaticClassAttribute(vnode, renderer);
    applyStaticStyleAttribute(vnode, renderer);
  }
  const {
    owner
  } = vnode;
  patchDynamicEventListeners(oldVnode, vnode, renderer, owner);
  // Attrs need to be applied to element before props IE11 will wipe out value on radio inputs if
  // value is set before type=radio.
  patchClassAttribute(oldVnode, vnode, renderer);
  patchStyleAttribute(oldVnode, vnode, renderer);
  patchAttributes(oldVnode, vnode, renderer);
  patchProps(oldVnode, vnode, renderer);
  patchSlotAssignment(oldVnode, vnode, renderer);
  // The `refs` object is blown away in every re-render, so we always need to re-apply them
  applyRefs(vnode, owner);
}
function applyStyleScoping(elm, owner, renderer) {
  const {
    getClassList
  } = renderer;
  // Set the class name for `*.scoped.css` style scoping.
  const scopeToken = getScopeTokenClass(owner);
  if (!isNull(scopeToken)) {
    if (!isValidScopeToken(scopeToken)) {
      // See W-16614556
      throw new Error('stylesheet token must be a valid string');
    }
    // TODO [#2762]: this dot notation with add is probably problematic
    // probably we should have a renderer api for just the add operation
    getClassList(elm).add(scopeToken);
  }
  // Set property element for synthetic shadow DOM style scoping.
  const {
    stylesheetToken: syntheticToken
  } = owner.context;
  if (owner.shadowMode === 1 /* ShadowMode.Synthetic */) {
    if (!isUndefined$1(syntheticToken)) {
      elm.$shadowToken$ = syntheticToken;
    }
  }
}
function applyDomManual(elm, vnode) {
  const {
    owner,
    data: {
      context
    }
  } = vnode;
  if (owner.shadowMode === 1 /* ShadowMode.Synthetic */ && context?.lwc?.dom === 'manual') {
    elm.$domManual$ = true;
  }
}
function allocateChildren(vnode, vm) {
  // A component with slots will re-render because:
  // 1- There is a change of the internal state.
  // 2- There is a change on the external api (ex: slots)
  //
  // In case #1, the vnodes in the cmpSlots will be reused since they didn't changed. This routine emptied the
  // slotted children when those VCustomElement were rendered and therefore in subsequent calls to allocate children
  // in a reused VCustomElement, there won't be any slotted children.
  // For those cases, we will use the reference for allocated children stored when rendering the fresh VCustomElement.
  //
  // In case #2, we will always get a fresh VCustomElement.
  const children = vnode.aChildren || vnode.children;
  const {
    renderMode,
    shadowMode
  } = vm;
  // If any of the children being allocated are VFragments, we remove the text delimiters and flatten all immediate
  // children VFragments to avoid them interfering with default slot behavior.
  const allocatedChildren = flattenFragmentsInChildren(children);
  vnode.children = allocatedChildren;
  vm.aChildren = allocatedChildren;
  if (shadowMode === 1 /* ShadowMode.Synthetic */ || renderMode === 0 /* RenderMode.Light */) {
    // slow path
    allocateInSlot(vm, allocatedChildren, vnode.owner);
    // save the allocated children in case this vnode is reused.
    vnode.aChildren = allocatedChildren;
    // every child vnode is now allocated, and the host should receive none directly, it receives them via the shadow!
    vnode.children = EmptyArray;
  }
}
/**
 * Flattens the contents of all VFragments in an array of VNodes, removes the text delimiters on those VFragments, and
 * marks the resulting children array as dynamic. Uses a stack (array) to iteratively traverse the nested VFragments
 * and avoid the perf overhead of creating/destroying throwaway arrays/objects in a recursive approach.
 *
 * With the delimiters removed, the contents are marked dynamic so they are diffed correctly.
 *
 * This function is used for slotted VFragments to avoid the text delimiters interfering with slotting functionality.
 * @param children
 */
function flattenFragmentsInChildren(children) {
  const flattenedChildren = [];
  // Initialize our stack with the direct children of the custom component and check whether we have a VFragment.
  // If no VFragment is found in children, we don't need to traverse anything or mark the children dynamic and can return early.
  const nodeStack = [];
  let fragmentFound = false;
  for (let i = children.length - 1; i > -1; i -= 1) {
    const child = children[i];
    ArrayPush$1.call(nodeStack, child);
    fragmentFound = fragmentFound || !!(child && isVFragment(child));
  }
  if (!fragmentFound) {
    return children;
  }
  let currentNode;
  while (!isUndefined$1(currentNode = ArrayPop.call(nodeStack))) {
    if (!isNull(currentNode) && isVFragment(currentNode)) {
      const fChildren = currentNode.children;
      // Ignore the start and end text node delimiters
      for (let i = fChildren.length - 2; i > 0; i -= 1) {
        ArrayPush$1.call(nodeStack, fChildren[i]);
      }
    } else {
      ArrayPush$1.call(flattenedChildren, currentNode);
    }
  }
  // We always mark the children as dynamic because nothing generates stable VFragments yet.
  // If/when stable VFragments are generated by the compiler, this code should be updated to
  // not mark dynamic if all flattened VFragments were stable.
  markAsDynamicChildren(flattenedChildren);
  return flattenedChildren;
}
function createViewModelHook(elm, vnode, renderer) {
  let vm = getAssociatedVMIfPresent(elm);
  // There is a possibility that a custom element is registered under tagName, in which case, the
  // initialization is already carry on, and there is nothing else to do here since this hook is
  // called right after invoking `document.createElement`.
  if (!isUndefined$1(vm)) {
    return vm;
  }
  const {
    sel,
    mode,
    ctor,
    owner
  } = vnode;
  vm = createVM(elm, ctor, renderer, {
    mode,
    owner,
    tagName: sel
  });
  return vm;
}
function allocateInSlot(vm, children, owner) {
  const {
    cmpSlots: {
      slotAssignments: oldSlotsMapping
    }
  } = vm;
  const cmpSlotsMapping = create(null);
  // Collect all slots into cmpSlotsMapping
  for (let i = 0, len = children.length; i < len; i += 1) {
    const vnode = children[i];
    if (isNull(vnode)) {
      continue;
    }
    let slotName = '';
    if (isVBaseElement(vnode) || isVStatic(vnode)) {
      slotName = vnode.slotAssignment ?? '';
    } else if (isVScopedSlotFragment(vnode)) {
      slotName = vnode.slotName;
    }
    // Can't use toString here because Symbol(1).toString() is 'Symbol(1)'
    // but elm.setAttribute('slot', Symbol(1)) is an error.
    // the following line also throws same error for symbols
    // Similar for Object.create(null)
    // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
    const normalizedSlotName = '' + slotName;
    const vnodes = cmpSlotsMapping[normalizedSlotName] = cmpSlotsMapping[normalizedSlotName] || [];
    ArrayPush$1.call(vnodes, vnode);
  }
  vm.cmpSlots = {
    owner,
    slotAssignments: cmpSlotsMapping
  };
  if (isFalse(vm.isDirty)) {
    // We need to determine if the old allocation is really different from the new one
    // and mark the vm as dirty
    const oldKeys = keys(oldSlotsMapping);
    if (oldKeys.length !== keys(cmpSlotsMapping).length) {
      markComponentAsDirty(vm);
      return;
    }
    for (let i = 0, len = oldKeys.length; i < len; i += 1) {
      const key = oldKeys[i];
      if (isUndefined$1(cmpSlotsMapping[key]) || oldSlotsMapping[key].length !== cmpSlotsMapping[key].length) {
        markComponentAsDirty(vm);
        return;
      }
      const oldVNodes = oldSlotsMapping[key];
      const vnodes = cmpSlotsMapping[key];
      for (let j = 0, a = cmpSlotsMapping[key].length; j < a; j += 1) {
        if (oldVNodes[j] !== vnodes[j]) {
          markComponentAsDirty(vm);
          return;
        }
      }
    }
  }
}
const DynamicChildren = new WeakSet();
// dynamic children means it was either generated by an iteration in a template
// or part of an unstable fragment, and will require a more complex diffing algo.
function markAsDynamicChildren(children) {
  DynamicChildren.add(children);
}
function hasDynamicChildren(children) {
  return DynamicChildren.has(children);
}
function createKeyToOldIdx(children, beginIdx, endIdx) {
  const map = {};
  for (let j = beginIdx; j <= endIdx; ++j) {
    const ch = children[j];
    if (isVNode(ch)) {
      const {
        key
      } = ch;
      if (key !== undefined) {
        map[key] = j;
      }
    }
  }
  return map;
}
function updateDynamicChildren(oldCh, newCh, parent, renderer) {
  let oldStartIdx = 0;
  let newStartIdx = 0;
  let oldEndIdx = oldCh.length - 1;
  let oldStartVnode = oldCh[0];
  let oldEndVnode = oldCh[oldEndIdx];
  const newChEnd = newCh.length - 1;
  let newEndIdx = newChEnd;
  let newStartVnode = newCh[0];
  let newEndVnode = newCh[newEndIdx];
  let oldKeyToIdx;
  let idxInOld;
  let elmToMove;
  let before;
  let clonedOldCh = false;
  while (oldStartIdx <= oldEndIdx && newStartIdx <= newEndIdx) {
    if (!isVNode(oldStartVnode)) {
      oldStartVnode = oldCh[++oldStartIdx]; // Vnode might have been moved left
    } else if (!isVNode(oldEndVnode)) {
      oldEndVnode = oldCh[--oldEndIdx];
    } else if (!isVNode(newStartVnode)) {
      newStartVnode = newCh[++newStartIdx];
    } else if (!isVNode(newEndVnode)) {
      newEndVnode = newCh[--newEndIdx];
    } else if (isSameVnode(oldStartVnode, newStartVnode)) {
      patch(oldStartVnode, newStartVnode, parent, renderer);
      oldStartVnode = oldCh[++oldStartIdx];
      newStartVnode = newCh[++newStartIdx];
    } else if (isSameVnode(oldEndVnode, newEndVnode)) {
      patch(oldEndVnode, newEndVnode, parent, renderer);
      oldEndVnode = oldCh[--oldEndIdx];
      newEndVnode = newCh[--newEndIdx];
    } else if (isSameVnode(oldStartVnode, newEndVnode)) {
      // Vnode moved right
      patch(oldStartVnode, newEndVnode, parent, renderer);
      // In the case of fragments, the `elm` property of a vfragment points to the leading
      // anchor. To determine the next sibling of the whole fragment, we need to use the
      // trailing anchor as the argument to nextSibling():
      // [..., [leading, ...content, trailing], nextSibling, ...]
      let anchor;
      if (isVFragment(oldEndVnode)) {
        anchor = renderer.nextSibling(oldEndVnode.trailing.elm);
      } else {
        anchor = renderer.nextSibling(oldEndVnode.elm);
      }
      insertFragmentOrNode(oldStartVnode, parent, anchor, renderer);
      oldStartVnode = oldCh[++oldStartIdx];
      newEndVnode = newCh[--newEndIdx];
    } else if (isSameVnode(oldEndVnode, newStartVnode)) {
      // Vnode moved left
      patch(oldEndVnode, newStartVnode, parent, renderer);
      insertFragmentOrNode(newStartVnode, parent, oldStartVnode.elm, renderer);
      oldEndVnode = oldCh[--oldEndIdx];
      newStartVnode = newCh[++newStartIdx];
    } else {
      if (oldKeyToIdx === undefined) {
        oldKeyToIdx = createKeyToOldIdx(oldCh, oldStartIdx, oldEndIdx);
      }
      idxInOld = oldKeyToIdx[newStartVnode.key];
      if (isUndefined$1(idxInOld)) {
        // New element
        mount(newStartVnode, parent, renderer, oldStartVnode.elm);
        newStartVnode = newCh[++newStartIdx];
      } else {
        elmToMove = oldCh[idxInOld];
        if (isVNode(elmToMove)) {
          if (elmToMove.sel !== newStartVnode.sel) {
            // New element
            mount(newStartVnode, parent, renderer, oldStartVnode.elm);
          } else {
            patch(elmToMove, newStartVnode, parent, renderer);
            // Delete the old child, but copy the array since it is read-only.
            // The `oldCh` will be GC'ed after `updateDynamicChildren` is complete,
            // so we only care about the `oldCh` object inside this function.
            // To avoid cloning over and over again, we check `clonedOldCh`
            // and only clone once.
            if (!clonedOldCh) {
              clonedOldCh = true;
              oldCh = [...oldCh];
            }
            // We've already cloned at least once, so it's no longer read-only
            oldCh[idxInOld] = undefined;
            insertFragmentOrNode(elmToMove, parent, oldStartVnode.elm, renderer);
          }
        }
        newStartVnode = newCh[++newStartIdx];
      }
    }
  }
  if (oldStartIdx <= oldEndIdx || newStartIdx <= newEndIdx) {
    if (oldStartIdx > oldEndIdx) {
      // There's some cases in which the sub array of vnodes to be inserted is followed by null(s) and an
      // already processed vnode, in such cases the vnodes to be inserted should be before that processed vnode.
      let i = newEndIdx;
      let n;
      do {
        n = newCh[++i];
      } while (!isVNode(n) && i < newChEnd);
      before = isVNode(n) ? n.elm : null;
      mountVNodes(newCh, parent, renderer, before, newStartIdx, newEndIdx + 1);
    } else {
      unmountVNodes(oldCh, parent, renderer, true, oldStartIdx, oldEndIdx + 1);
    }
  }
}
function updateStaticChildren(c1, c2, parent, renderer) {
  const c1Length = c1.length;
  const c2Length = c2.length;
  if (c1Length === 0) {
    // the old list is empty, we can directly insert anything new
    mountVNodes(c2, parent, renderer, null);
    return;
  }
  if (c2Length === 0) {
    // the old list is nonempty and the new list is empty so we can directly remove all old nodes
    // this is the case in which the dynamic children of an if-directive should be removed
    unmountVNodes(c1, parent, renderer, true);
    return;
  }
  // if the old list is not empty, the new list MUST have the same
  // amount of nodes, that's why we call this static children
  let anchor = null;
  for (let i = c2Length - 1; i >= 0; i -= 1) {
    const n1 = c1[i];
    const n2 = c2[i];
    if (n2 !== n1) {
      if (isVNode(n1)) {
        if (isVNode(n2)) {
          if (isSameVnode(n1, n2)) {
            // both vnodes are equivalent, and we just need to patch them
            patch(n1, n2, parent, renderer);
            anchor = n2.elm;
          } else {
            // removing the old vnode since the new one is different
            unmount(n1, parent, renderer, true);
            mount(n2, parent, renderer, anchor);
            anchor = n2.elm;
          }
        } else {
          // removing the old vnode since the new one is null
          unmount(n1, parent, renderer, true);
        }
      } else if (isVNode(n2)) {
        mount(n2, parent, renderer, anchor);
        anchor = n2.elm;
      }
    }
  }
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const SymbolIterator = Symbol.iterator;
function addVNodeToChildLWC(vnode) {
  ArrayPush$1.call(getVMBeingRendered().velements, vnode);
}
// [s]tatic [p]art
function sp(partId, data, text) {
  // Static part will always have either text or data, it's guaranteed by the compiler.
  const type = isNull(text) ? 1 /* VStaticPartType.Element */ : 0 /* VStaticPartType.Text */;
  return {
    type,
    partId,
    data,
    text,
    elm: undefined // elm is defined later
  };
}
// [s]coped [s]lot [f]actory
function ssf(slotName, factory) {
  return {
    type: 6 /* VNodeType.ScopedSlotFragment */,
    factory,
    owner: getVMBeingRendered(),
    elm: undefined,
    sel: '__scoped_slot_fragment__',
    key: undefined,
    slotName
  };
}
// [st]atic node
function st(fragmentFactory, key, parts) {
  const owner = getVMBeingRendered();
  const fragment = fragmentFactory(parts);
  const vnode = {
    type: 4 /* VNodeType.Static */,
    sel: '__static__',
    key,
    elm: undefined,
    fragment,
    owner,
    parts,
    slotAssignment: undefined
  };
  return vnode;
}
// [fr]agment node
function fr(key, children, stable) {
  const owner = getVMBeingRendered();
  const useCommentNodes = isAPIFeatureEnabled(5 /* APIFeature.USE_COMMENTS_FOR_FRAGMENT_BOOKENDS */, owner.apiVersion);
  const leading = useCommentNodes ? co('') : t('');
  const trailing = useCommentNodes ? co('') : t('');
  return {
    type: 5 /* VNodeType.Fragment */,
    sel: '__fragment__',
    key,
    elm: undefined,
    children: [leading, ...children, trailing],
    stable,
    owner,
    leading,
    trailing
  };
}
// [h]tml node
function h(sel, data, children = EmptyArray) {
  const vmBeingRendered = getVMBeingRendered();
  const {
    key,
    slotAssignment
  } = data;
  const vnode = {
    type: 2 /* VNodeType.Element */,
    sel,
    data,
    children,
    elm: undefined,
    key,
    owner: vmBeingRendered,
    slotAssignment
  };
  return vnode;
}
// [t]ab[i]ndex function
function ti(value) {
  // if value is greater than 0, we normalize to 0
  // If value is an invalid tabIndex value (null, undefined, string, etc), we let that value pass through
  // If value is less than -1, we don't care
  const shouldNormalize = value > 0 && !(isTrue(value) || isFalse(value));
  return shouldNormalize ? 0 : value;
}
// [s]lot element node
function s(slotName, data, children, slotset) {
  const vmBeingRendered = getVMBeingRendered();
  const {
    renderMode,
    apiVersion
  } = vmBeingRendered;
  if (!isUndefined$1(slotset) && !isUndefined$1(slotset.slotAssignments) && !isUndefined$1(slotset.slotAssignments[slotName]) && slotset.slotAssignments[slotName].length !== 0) {
    const newChildren = [];
    const slotAssignments = slotset.slotAssignments[slotName];
    for (let i = 0; i < slotAssignments.length; i++) {
      const vnode = slotAssignments[i];
      if (!isNull(vnode)) {
        const assignedNodeIsScopedSlot = isVScopedSlotFragment(vnode);
        // The only sniff test for a scoped <slot> element is the presence of `slotData`
        const isScopedSlotElement = !isUndefined$1(data.slotData);
        // Check if slot types of parent and child are matching
        if (assignedNodeIsScopedSlot !== isScopedSlotElement) {
          // Ignore slot content from parent
          continue;
        }
        // If the passed slot content is factory, evaluate it and add the produced vnodes
        if (assignedNodeIsScopedSlot) {
          // Evaluate in the scope of the slot content's owner
          // if a slotset is provided, there will always be an owner. The only case where owner is
          // undefined is for root components, but root components cannot accept slotted content
          setVMBeingRendered(slotset.owner);
          try {
            // The factory function is a template snippet from the slot set owner's template,
            // hence switch over to the slot set owner's template reactive observer
            const {
              tro
            } = slotset.owner;
            tro.observe(() => {
              ArrayPush$1.call(newChildren, vnode.factory(data.slotData, data.key));
            });
          } finally {
            setVMBeingRendered(vmBeingRendered);
          }
        } else {
          // This block is for standard slots (non-scoped slots)
          let clonedVNode;
          if (renderMode === 0 /* RenderMode.Light */ && isAPIFeatureEnabled(6 /* APIFeature.USE_LIGHT_DOM_SLOT_FORWARDING */, apiVersion) && (isVBaseElement(vnode) || isVStatic(vnode)) && vnode.slotAssignment !== data.slotAssignment) {
            // When the light DOM slot assignment (slot attribute) changes, we can't use the same reference
            // to the vnode because the current way the diffing algo works, it will replace the original
            // reference to the host element with a new one. This means the new element will be mounted and
            // immediately unmounted. Creating a copy of the vnode preserves a reference to the previous
            // host element.
            clonedVNode = {
              ...vnode,
              slotAssignment: data.slotAssignment
            };
            // For disconnectedCallback to work correctly in synthetic lifecycle mode, we need to link the
            // current VM's velements to the clone, so that when the VM unmounts, the clone also unmounts.
            // Note this only applies to VCustomElements, since those are the elements that we manually need
            // to call disconnectedCallback for, when running in synthetic lifecycle mode.
            //
            // You might think it would make more sense to add the clonedVNode to the same velements array
            // as the original vnode's VM (i.e. `vnode.owner.velements`) rather than the current VM (i.e.
            // `vmBeingRendered.velements`), but this actually might not trigger disconnectedCallback
            // in synthetic lifecycle mode. The reason for this is that a reactivity change may cause
            // the slottable component to unmount, but _not_ the slotter component (see issue #4446).
            //
            // If this occurs, then the slottable component (i.e .this component we are rendering right
            // now) is the one that needs to own the clone. Whereas if a reactivity change higher in the
            // tree causes the slotter to unmount, then the slottable will also unmount. So using the
            // current VM works either way.
            if (isVCustomElement(vnode)) {
              addVNodeToChildLWC(clonedVNode);
            }
          }
          // If the slot content is standard type, the content is static, no additional
          // processing needed on the vnode
          ArrayPush$1.call(newChildren, clonedVNode ?? vnode);
        }
      }
    }
    children = newChildren;
  }
  const {
    shadowMode
  } = vmBeingRendered;
  if (renderMode === 0 /* RenderMode.Light */) {
    // light DOM slots - backwards-compatible behavior uses flattening, new behavior uses fragments
    if (isAPIFeatureEnabled(2 /* APIFeature.USE_FRAGMENTS_FOR_LIGHT_DOM_SLOTS */, apiVersion)) {
      return fr(data.key, children, 0);
    } else {
      sc(children);
      return children;
    }
  }
  if (shadowMode === 1 /* ShadowMode.Synthetic */) {
    // TODO [#1276]: compiler should give us some sort of indicator when a vnodes collection is dynamic
    sc(children);
  }
  return h('slot', data, children);
}
// [c]ustom element node
function c(sel, Ctor, data, children = EmptyArray) {
  const vmBeingRendered = getVMBeingRendered();
  const {
    key,
    slotAssignment
  } = data;
  const vnode = {
    type: 3 /* VNodeType.CustomElement */,
    sel,
    data,
    children,
    elm: undefined,
    key,
    slotAssignment,
    ctor: Ctor,
    owner: vmBeingRendered,
    mode: 'open',
    // TODO [#1294]: this should be defined in Ctor
    aChildren: undefined,
    vm: undefined
  };
  addVNodeToChildLWC(vnode);
  return vnode;
}
// [i]terable node
function i(iterable, factory) {
  const list = [];
  // TODO [#1276]: compiler should give us some sort of indicator when a vnodes collection is dynamic
  sc(list);
  if (isUndefined$1(iterable) || isNull(iterable)) {
    return list;
  }
  const iterator = iterable[SymbolIterator]();
  let next = iterator.next();
  let j = 0;
  let {
    value,
    done: last
  } = next;
  while (last === false) {
    // implementing a look-back-approach because we need to know if the element is the last
    next = iterator.next();
    last = next.done;
    // template factory logic based on the previous collected value
    const vnode = factory(value, j, j === 0, last === true);
    if (isArray$1(vnode)) {
      ArrayPush$1.apply(list, vnode);
    } else {
      // `isArray` doesn't narrow this block properly...
      ArrayPush$1.call(list, vnode);
    }
    // preparing next value
    j += 1;
    value = next.value;
  }
  return list;
}
/**
 * [f]lattening
 * @param items
 */
function f(items) {
  const len = items.length;
  const flattened = [];
  // TODO [#1276]: compiler should give us some sort of indicator when a vnodes collection is dynamic
  sc(flattened);
  for (let j = 0; j < len; j += 1) {
    const item = items[j];
    if (isArray$1(item)) {
      ArrayPush$1.apply(flattened, item);
    } else {
      // `isArray` doesn't narrow this block properly...
      ArrayPush$1.call(flattened, item);
    }
  }
  return flattened;
}
// [t]ext node
function t(text) {
  return {
    type: 0 /* VNodeType.Text */,
    sel: '__text__',
    text,
    elm: undefined,
    key: undefined,
    owner: getVMBeingRendered()
  };
}
// [co]mment node
function co(text) {
  return {
    type: 1 /* VNodeType.Comment */,
    sel: '__comment__',
    text,
    elm: undefined,
    key: undefined,
    owner: getVMBeingRendered()
  };
}
// [d]ynamic text
function d(value) {
  return value == null ? '' : String(value);
}
// [b]ind function
function b(fn) {
  const vmBeingRendered = getVMBeingRendered();
  if (isNull(vmBeingRendered)) {
    throw new Error();
  }
  const vm = vmBeingRendered;
  return function (event) {
    invokeEventListener(vm, fn, vm.component, event);
  };
}
// [k]ey function
function k(compilerKey, obj) {
  switch (typeof obj) {
    case 'number':
    case 'string':
      return compilerKey + ':' + obj;
  }
}
// [g]lobal [id] function
function gid(id) {
  const vmBeingRendered = getVMBeingRendered();
  if (isUndefined$1(id) || id === '') {
    return id;
  }
  // We remove attributes when they are assigned a value of null
  if (isNull(id)) {
    return null;
  }
  const {
    idx,
    shadowMode
  } = vmBeingRendered;
  if (shadowMode === 1 /* ShadowMode.Synthetic */) {
    return StringReplace.call(id, /\S+/g, id => `${id}-${idx}`);
  }
  return id;
}
// [f]ragment [id] function
function fid(url) {
  const vmBeingRendered = getVMBeingRendered();
  if (isUndefined$1(url) || url === '') {
    return url;
  }
  // We remove attributes when they are assigned a value of null
  if (isNull(url)) {
    return null;
  }
  const {
    idx,
    shadowMode
  } = vmBeingRendered;
  // Apply transformation only for fragment-only-urls, and only in shadow DOM
  if (shadowMode === 1 /* ShadowMode.Synthetic */ && /^#/.test(url)) {
    return `${url}-${idx}`;
  }
  return url;
}
/**
 * [ddc] - create a (deprecated) dynamic component via `<x-foo lwc:dynamic={Ctor}>`
 *
 * TODO [#3331]: remove usage of lwc:dynamic in 246
 * @param sel
 * @param Ctor
 * @param data
 * @param children
 */
function ddc(sel, Ctor, data, children = EmptyArray) {
  // null or undefined values should produce a null value in the VNodes
  if (isNull(Ctor) || isUndefined$1(Ctor)) {
    return null;
  }
  if (!isComponentConstructor(Ctor)) {
    throw new Error(`Invalid LWC Constructor ${toString(Ctor)} for custom element <${sel}>.`);
  }
  return c(sel, Ctor, data, children);
}
/**
 * [dc] - create a dynamic component via `<lwc:component lwc:is={Ctor}>`
 * @param Ctor
 * @param data
 * @param children
 */
function dc(Ctor, data, children = EmptyArray) {
  // Null or undefined values should produce a null value in the VNodes.
  // This is the only value at compile time as the constructor will not be known.
  if (isNull(Ctor) || isUndefined$1(Ctor)) {
    return null;
  }
  if (!isComponentConstructor(Ctor)) {
    throw new Error(`Invalid constructor: "${toString(Ctor)}" is not a LightningElement constructor.`);
  }
  // Look up the dynamic component's name at runtime once the constructor is available.
  // This information is only known at runtime and is stored as part of registerComponent.
  const sel = getComponentRegisteredName(Ctor);
  if (isUndefined$1(sel) || sel === '') {
    throw new Error(`Invalid LWC constructor ${toString(Ctor)} does not have a registered name`);
  }
  return c(sel, Ctor, data, children);
}
/**
 * slow children collection marking mechanism. this API allows the compiler to signal
 * to the engine that a particular collection of children must be diffed using the slow
 * algo based on keys due to the nature of the list. E.g.:
 *
 * - slot element's children: the content of the slot has to be dynamic when in synthetic
 * shadow mode because the `vnode.children` might be the slotted
 * content vs default content, in which case the size and the
 * keys are not matching.
 * - children that contain dynamic components
 * - children that are produced by iteration
 * @param vnodes
 */
function sc(vnodes) {
  // We have to mark the vnodes collection as dynamic so we can later on
  // choose to use the snabbdom virtual dom diffing algo instead of our
  // static dummy algo.
  markAsDynamicChildren(vnodes);
  return vnodes;
}
// [s]anitize [h]tml [c]ontent
function shc(content) {
  const sanitizedString = sanitizeHtmlContent();
  return createSanitizedHtmlContent(sanitizedString);
}
const ncls = normalizeClass;
const api = freeze({
  s,
  h,
  c,
  i,
  f,
  t,
  d,
  b,
  k,
  co,
  dc,
  fr,
  ti,
  st,
  gid,
  fid,
  shc,
  ssf,
  ddc,
  sp,
  ncls
});

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// HAS_SCOPED_STYLE | SHADOW_MODE_SYNTHETIC = 3
const MAX_CACHE_KEY = 3;
// Mapping of cacheKeys to `string[]` (assumed to come from a tagged template literal) to an Element.
// Note that every unique tagged template literal will have a unique `string[]`. So by using `string[]`
// as the WeakMap key, we effectively associate each Element with a unique tagged template literal.
// See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates
// Also note that this array only needs to be large enough to account for the maximum possible cache key
const fragmentCache = ArrayFrom({
  length: MAX_CACHE_KEY + 1
}, () => new WeakMap());
function getFromFragmentCache(cacheKey, strings) {
  return fragmentCache[cacheKey].get(strings);
}
function setInFragmentCache(cacheKey, strings, element) {
  fragmentCache[cacheKey].set(strings, element);
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
let isUpdatingTemplate = false;
let vmBeingRendered = null;
function getVMBeingRendered() {
  return vmBeingRendered;
}
function setVMBeingRendered(vm) {
  vmBeingRendered = vm;
}
function validateSlots(vm) {
  assertNotProd(); // this method should never leak to prod
  const {
    cmpSlots
  } = vm;
  for (const slotName in cmpSlots.slotAssignments) {
    assert.isTrue(isArray$1(cmpSlots.slotAssignments[slotName]), `Slots can only be set to an array, instead received ${toString(cmpSlots.slotAssignments[slotName])} for slot "${slotName}" in ${vm}.`);
  }
}
function checkHasMatchingRenderMode(template, vm) {
  // don't validate in prod environments where reporting is disabled
  if (!isReportingEnabled()) {
    return;
  }
  // don't validate the default empty template - it is not inherently light or shadow
  if (template === defaultEmptyTemplate) {
    return;
  }
  // TODO [#4663]: `renderMode` mismatch between template and component causes `console.error` but no error
  // Note that `undefined` means shadow in this case, because shadow is the default.
  const vmIsLight = vm.renderMode === 0 /* RenderMode.Light */;
  const templateIsLight = template.renderMode === 'light';
  if (vmIsLight !== templateIsLight) {
    report("RenderModeMismatch" /* ReportingEventId.RenderModeMismatch */, {
      tagName: vm.tagName,
      mode: vm.renderMode
    });
  }
}
const browserExpressionSerializer = (partToken, classAttrToken) => {
  // This will insert the scoped style token as a static class attribute in the fragment
  // bypassing the need to call applyStyleScoping when mounting static parts.
  const type = StringCharAt.call(partToken, 0);
  switch (type) {
    case "c" /* STATIC_PART_TOKEN_ID.CLASS */:
      return classAttrToken;
    case "t" /* STATIC_PART_TOKEN_ID.TEXT */:
      // Using a single space here gives us a single empty text node
      return ' ';
    default:
      return '';
  }
};
// This function serializes the expressions generated by static content optimization.
// Currently this is only needed for SSR.
// TODO [#4078]: Split the implementation between @lwc/engine-dom and @lwc/engine-server
function buildSerializeExpressionFn(parts) {
  {
    return browserExpressionSerializer;
  }
}
function buildParseFragmentFn(createFragmentFn) {
  return function parseFragment(strings, ...keys) {
    return function applyFragmentParts(parts) {
      const {
        context: {
          hasScopedStyles,
          stylesheetToken
        },
        shadowMode,
        renderer
      } = getVMBeingRendered();
      const hasStyleToken = !isUndefined$1(stylesheetToken);
      const isSyntheticShadow = shadowMode === 1 /* ShadowMode.Synthetic */;
      let cacheKey = 0;
      if (hasStyleToken && hasScopedStyles) {
        cacheKey |= 1 /* FragmentCacheKey.HAS_SCOPED_STYLE */;
      }
      if (hasStyleToken && isSyntheticShadow) {
        cacheKey |= 2 /* FragmentCacheKey.SHADOW_MODE_SYNTHETIC */;
      }
      // Cache is only here to prevent calling innerHTML multiple times which doesn't happen on the server.
      {
        // Disable this on the server to prevent cache poisoning when expressions are used.
        const cached = getFromFragmentCache(cacheKey, strings);
        if (!isUndefined$1(cached)) {
          return cached;
        }
      }
      // See W-16614556
      // TODO [#2826]: freeze the template object
      if (hasStyleToken && !isValidScopeToken(stylesheetToken)) {
        throw new Error('stylesheet token must be a valid string');
      }
      const classToken = hasScopedStyles && hasStyleToken ? ' ' + stylesheetToken : '';
      const classAttrToken = hasScopedStyles && hasStyleToken ? ` class="${stylesheetToken}"` : '';
      const attrToken = hasStyleToken && isSyntheticShadow ? ' ' + stylesheetToken : '';
      // In the browser, we provide the entire class attribute as a perf optimization to avoid applying it on mount.
      // The remaining class expression will be applied when the static parts are mounted.
      // In SSR, the entire class attribute (expression included) is assembled along with the fragment.
      // This is why in the browser we provide the entire class attribute and in SSR we only provide the class token.
      const exprClassToken = classAttrToken;
      // TODO [#3624]: The implementation of this function should be specific to @lwc/engine-dom and @lwc/engine-server.
      // Find a way to split this in a future refactor.
      const serializeExpression = buildSerializeExpressionFn();
      let htmlFragment = '';
      for (let i = 0, n = keys.length; i < n; i++) {
        switch (keys[i]) {
          case 0:
            // styleToken in existing class attr
            htmlFragment += strings[i] + classToken;
            break;
          case 1:
            // styleToken for added class attr
            htmlFragment += strings[i] + classAttrToken;
            break;
          case 2:
            // styleToken as attr
            htmlFragment += strings[i] + attrToken;
            break;
          case 3:
            // ${1}${2}
            htmlFragment += strings[i] + classAttrToken + attrToken;
            break;
          default:
            // expressions ${partId:attributeName/textId}
            htmlFragment += strings[i] + serializeExpression(keys[i], exprClassToken);
            break;
        }
      }
      htmlFragment += strings[strings.length - 1];
      const element = createFragmentFn(htmlFragment, renderer);
      // Cache is only here to prevent calling innerHTML multiple times which doesn't happen on the server.
      {
        setInFragmentCache(cacheKey, strings, element);
      }
      return element;
    };
  };
}
// Note: at the moment this code executes, we don't have a renderer yet.
const parseFragment = buildParseFragmentFn((html, renderer) => {
  const {
    createFragment
  } = renderer;
  return createFragment(maybeSanitizeHtmlContent(html));
});
function evaluateTemplate(vm, html) {
  const isUpdatingTemplateInception = isUpdatingTemplate;
  const vmOfTemplateBeingUpdatedInception = vmBeingRendered;
  let vnodes = [];
  runWithBoundaryProtection(vm, vm.owner, () => {
    // pre
    vmBeingRendered = vm;
  }, () => {
    // job
    const {
      component,
      context,
      cmpSlots,
      cmpTemplate,
      tro
    } = vm;
    tro.observe(() => {
      // Reset the cache memoizer for template when needed.
      if (html !== cmpTemplate) {
        // Check that the template was built by the compiler.
        if (!isTemplateRegistered(html)) {
          throw new TypeError(`Invalid template returned by the render() method on ${vm.tagName}. It must return an imported template (e.g.: \`import html from "./${vm.def.name}.html"\`), instead, it has returned: ${toString(html)}.`);
        }
        checkHasMatchingRenderMode(html, vm);
        // Perf opt: do not reset the shadow root during the first rendering (there is
        // nothing to reset).
        if (!isNull(cmpTemplate)) {
          // It is important to reset the content to avoid reusing similar elements
          // generated from a different template, because they could have similar IDs,
          // and snabbdom just rely on the IDs.
          resetComponentRoot(vm);
        }
        vm.cmpTemplate = html;
        // Create a brand new template cache for the swapped templated.
        context.tplCache = create(null);
        // Set the computeHasScopedStyles property in the context, to avoid recomputing it repeatedly.
        context.hasScopedStyles = computeHasScopedStyles(html, vm);
        // Update the scoping token on the host element.
        updateStylesheetToken(vm, html);
        // Evaluate, create stylesheet and cache the produced VNode for future
        // re-rendering.
        const stylesheetsContent = getStylesheetsContent(vm, html);
        context.styleVNodes = stylesheetsContent.length === 0 ? null : createStylesheet(vm, stylesheetsContent);
      }
      if ("production" !== 'production') ;
      // right before producing the vnodes, we clear up all internal references
      // to custom elements from the template.
      vm.velements = [];
      // Set the global flag that template is being updated
      isUpdatingTemplate = true;
      vnodes = Reflect.apply(html, undefined, [api, component, cmpSlots, context.tplCache]);
      const {
        styleVNodes
      } = context;
      if (!isNull(styleVNodes)) {
        // It's important here not to mutate the underlying `vnodes` returned from the template invocation.
        // The reason for this is because, due to the static content optimization, the vnodes array
        // may be a static array shared across multiple component instances. E.g. this occurs in the
        // case of an empty `<template></template>` in a `component.html` file, due to the underlying
        // children being `[]` (no children). If we append the `<style>` vnode to this array, then the same
        // array will be reused for every component instance, i.e. whenever `tmpl()` is called.
        vnodes = [...styleVNodes, ...vnodes];
      }
    });
  }, () => {
    // post
    isUpdatingTemplate = isUpdatingTemplateInception;
    vmBeingRendered = vmOfTemplateBeingUpdatedInception;
  });
  return vnodes;
}
function computeHasScopedStylesInStylesheets(stylesheets) {
  if (hasStyles(stylesheets)) {
    for (let i = 0; i < stylesheets.length; i++) {
      if (isTrue(stylesheets[i][KEY__SCOPED_CSS])) {
        return true;
      }
    }
  }
  return false;
}
function computeHasScopedStyles(template, vm) {
  const {
    stylesheets
  } = template;
  const vmStylesheets = !isUndefined$1(vm) ? vm.stylesheets : null;
  return computeHasScopedStylesInStylesheets(stylesheets) || computeHasScopedStylesInStylesheets(vmStylesheets);
}
function hasStyles(stylesheets) {
  return !isUndefined$1(stylesheets) && !isNull(stylesheets) && stylesheets.length > 0;
}
let vmBeingConstructed = null;
function isBeingConstructed(vm) {
  return vmBeingConstructed === vm;
}
function invokeComponentCallback(vm, fn, args) {
  const {
    component,
    callHook,
    owner
  } = vm;
  runWithBoundaryProtection(vm, owner, noop, () => {
    callHook(component, fn, args);
  }, noop);
}
function invokeComponentConstructor(vm, Ctor) {
  const vmBeingConstructedInception = vmBeingConstructed;
  let error;
  vmBeingConstructed = vm;
  /**
   * Constructors don't need to be wrapped with a boundary because for root elements
   * it should throw, while elements from template are already wrapped by a boundary
   * associated to the diffing algo.
   */
  try {
    // job
    const result = new Ctor();
    // When strict, reject when the constructor returns a *native* HTMLElement — that is,
    // result instanceof HTMLElement.
    const useStrictValidation = !lwcRuntimeFlags.DISABLE_STRICT_VALIDATION && true;
    const isMismatchedConstructor = vmBeingConstructed.component !== result;
    const isInvalidConstructor = isMismatchedConstructor || useStrictValidation && result instanceof HTMLElement;
    if (isInvalidConstructor) {
      throw new TypeError('Invalid component constructor, the class should extend LightningElement.');
    }
  } catch (e) {
    error = Object(e);
  } finally {
    vmBeingConstructed = vmBeingConstructedInception;
    if (!isUndefined$1(error)) {
      addErrorComponentStack(vm, error);
      // re-throwing the original error annotated after restoring the context
      throw error; // eslint-disable-line no-unsafe-finally
    }
  }
}
function invokeComponentRenderMethod(vm) {
  const {
    def: {
      render
    },
    callHook,
    component,
    owner
  } = vm;
  const vmBeingRenderedInception = getVMBeingRendered();
  let html;
  let renderInvocationSuccessful = false;
  runWithBoundaryProtection(vm, owner, () => {
    setVMBeingRendered(vm);
  }, () => {
    // job
    vm.tro.observe(() => {
      html = callHook(component, render);
      renderInvocationSuccessful = true;
    });
  }, () => {
    setVMBeingRendered(vmBeingRenderedInception);
  });
  // If render() invocation failed, process errorCallback in boundary and return an empty template
  return renderInvocationSuccessful ? evaluateTemplate(vm, html) : [];
}
function invokeEventListener(vm, fn, thisValue, event) {
  const {
    callHook,
    owner
  } = vm;
  runWithBoundaryProtection(vm, owner, noop, () => {
    // job
    if ("production" !== 'production') ;
    callHook(thisValue, fn, [event]);
  }, noop);
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const registeredComponentMap = new Map();
/**
 * INTERNAL: This function can only be invoked by compiled code. The compiler
 * will prevent this function from being imported by userland code.
 * @param Ctor
 * @param metadata
 */
function registerComponent(
// We typically expect a LightningElementConstructor, but technically you can call this with anything
Ctor, metadata) {
  if (isFunction$1(Ctor)) {
    // TODO [#3331]: add validation to check the value of metadata.sel is not an empty string.
    registeredComponentMap.set(Ctor, metadata);
  }
  // chaining this method as a way to wrap existing assignment of component constructor easily,
  // without too much transformation
  return Ctor;
}
function getComponentRegisteredTemplate(Ctor) {
  return registeredComponentMap.get(Ctor)?.tmpl;
}
function getComponentRegisteredName(Ctor) {
  return registeredComponentMap.get(Ctor)?.sel;
}
function getComponentAPIVersion(Ctor) {
  const metadata = registeredComponentMap.get(Ctor);
  const apiVersion = metadata?.apiVersion;
  if (isUndefined$1(apiVersion)) {
    // This should only occur in our integration tests; in practice every component
    // is registered, and so this code path should not get hit. But to be safe,
    // return the lowest possible version.
    return LOWEST_API_VERSION;
  }
  return apiVersion;
}
function supportsSyntheticElementInternals(Ctor) {
  return registeredComponentMap.get(Ctor)?.enableSyntheticElementInternals || false;
}
function isComponentFeatureEnabled(Ctor) {
  const flag = registeredComponentMap.get(Ctor)?.componentFeatureFlag;
  // Default to true if not provided
  return flag?.value !== false;
}
function getComponentMetadata(Ctor) {
  return registeredComponentMap.get(Ctor);
}
function getTemplateReactiveObserver(vm) {
  const reactiveObserver = createReactiveObserver(() => {
    const {
      isDirty
    } = vm;
    if (isFalse(isDirty)) {
      markComponentAsDirty(vm);
      scheduleRehydration(vm);
    }
  });
  return reactiveObserver;
}
function resetTemplateObserverAndUnsubscribe(vm) {
  const {
    tro,
    component
  } = vm;
  tro.reset();
  // Unsubscribe every time the template reactive observer is reset.
  if (lwcRuntimeFlags.ENABLE_EXPERIMENTAL_SIGNALS) {
    unsubscribeFromSignals(component);
  }
}
function renderComponent(vm) {
  // The engine should only hold a subscription to a signal if it is rendered in the template.
  // Because of the potential presence of conditional rendering logic, we unsubscribe on each render
  // in the scenario where it is present in one condition but not the other.
  // For example:
  // 1. There is an lwc:if=true conditional where the signal is present on the template.
  // 2. The lwc:if changes to false and the signal is no longer present on the template.
  // If the signal is still subscribed to, the template will re-render when it receives a notification
  // from the signal, even though we won't be using the new value.
  resetTemplateObserverAndUnsubscribe(vm);
  const vnodes = invokeComponentRenderMethod(vm);
  vm.isDirty = false;
  vm.isScheduled = false;
  return vnodes;
}
function markComponentAsDirty(vm) {
  vm.isDirty = true;
}
const cmpEventListenerMap = new WeakMap();
function getWrappedComponentsListener(vm, listener) {
  if (!isFunction$1(listener)) {
    throw new TypeError('Expected an EventListener but received ' + typeof listener); // avoiding problems with non-valid listeners
  }
  let wrappedListener = cmpEventListenerMap.get(listener);
  if (isUndefined$1(wrappedListener)) {
    wrappedListener = function (event) {
      invokeEventListener(vm, listener, undefined, event);
    };
    cmpEventListenerMap.set(listener, wrappedListener);
  }
  return wrappedListener;
}

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

function __classPrivateFieldGet(receiver, state, kind, f) {
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (typeof state === "function" ? receiver !== state || true : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return state.set(receiver, value), value;
}
typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};
var _ContextBinding_renderer, _ContextBinding_providedContextVarieties, _ContextBinding_elm;
// Provider-listener teardowns per VM, registered on connect and invoked on disconnect. Without this
// the listener closures retain the detached component after every mount/unmount.
const contextProviderUnregisters = new WeakMap();
class ContextBinding {
  constructor(vm, component, providedContextVarieties) {
    _ContextBinding_renderer.set(this, void 0);
    _ContextBinding_providedContextVarieties.set(this, void 0);
    _ContextBinding_elm.set(this, void 0);
    this.component = component;
    __classPrivateFieldSet(this, _ContextBinding_renderer, vm.renderer);
    __classPrivateFieldSet(this, _ContextBinding_elm, vm.elm);
    __classPrivateFieldSet(this, _ContextBinding_providedContextVarieties, providedContextVarieties);
    // Register the component as a context provider.
    const unregister = __classPrivateFieldGet(this, _ContextBinding_renderer, "f").registerContextProvider(__classPrivateFieldGet(this, _ContextBinding_elm, "f"), ContextEventName, contextConsumer => {
      // This callback is invoked when the provided context is consumed somewhere down
      // in the component's subtree.
      return contextConsumer.setNewContext(__classPrivateFieldGet(this, _ContextBinding_providedContextVarieties, "f"));
    });
    // deprecated engine-server doesn't provide `unregister`
    if (unregister) {
      const unregisters = contextProviderUnregisters.get(vm);
      if (isUndefined$1(unregisters)) {
        contextProviderUnregisters.set(vm, [unregister]);
      } else {
        ArrayPush$1.call(unregisters, unregister);
      }
    }
  }
  provideContext(contextVariety, providedContextSignal) {
    if (__classPrivateFieldGet(this, _ContextBinding_providedContextVarieties, "f").has(contextVariety)) {
      logWarnOnce('Multiple contexts of the same variety were provided. Only the first context will be used.');
      return;
    }
    __classPrivateFieldGet(this, _ContextBinding_providedContextVarieties, "f").set(contextVariety, providedContextSignal);
  }
  consumeContext(contextVariety, contextProvidedCallback) {
    __classPrivateFieldGet(this, _ContextBinding_renderer, "f").registerContextConsumer(__classPrivateFieldGet(this, _ContextBinding_elm, "f"), ContextEventName, {
      setNewContext: providerContextVarieties => {
        // If the provider has the specified context variety, then it is consumed
        // and true is returned to stop bubbling.
        if (providerContextVarieties.has(contextVariety)) {
          contextProvidedCallback(providerContextVarieties.get(contextVariety));
          return true;
        }
        // Return false as context has not been found/consumed
        // and the consumer should continue traversing the context tree
        return false;
      }
    });
  }
}
_ContextBinding_renderer = new WeakMap(), _ContextBinding_providedContextVarieties = new WeakMap(), _ContextBinding_elm = new WeakMap();
function connectContext(vm) {
  // Non-decorated objects
  connect(vm, keys(vm.cmpFields), vm.cmpFields);
  // Decorated objects like @api context
  connect(vm, keys(vm.cmpProps), vm.cmpProps);
}
function disconnectContext(vm) {
  // Non-decorated objects
  disconnect(vm, keys(vm.cmpFields), vm.cmpFields);
  // Decorated objects like @api context
  disconnect(vm, keys(vm.cmpProps), vm.cmpProps);
  // Remove the provider listeners registered on connect.
  const unregisters = contextProviderUnregisters.get(vm);
  if (!isUndefined$1(unregisters)) {
    for (let i = 0; i < unregisters.length; i++) {
      unregisters[i]();
    }
    contextProviderUnregisters.delete(vm);
  }
}
function connect(vm, enumerableKeys, contextContainer) {
  const contextKeys = getContextKeys();
  if (isUndefined$1(contextKeys)) {
    return;
  }
  const {
    connectContext
  } = contextKeys;
  const {
    component
  } = vm;
  const contextfulKeys = ArrayFilter.call(enumerableKeys, enumerableKey => isTrustedContext(contextContainer[enumerableKey]));
  if (contextfulKeys.length === 0) {
    return;
  }
  const providedContextVarieties = new Map();
  try {
    for (let i = 0; i < contextfulKeys.length; i++) {
      contextContainer[contextfulKeys[i]][connectContext](new ContextBinding(vm, component, providedContextVarieties));
    }
  } catch (err) {
    logWarnOnce(`Attempted to connect to trusted context but received the following error: ${err.message}`);
  }
}
function disconnect(vm, enumerableKeys, contextContainer) {
  const contextKeys = getContextKeys();
  if (!contextKeys) {
    return;
  }
  const {
    disconnectContext
  } = contextKeys;
  const {
    component
  } = vm;
  const contextfulKeys = ArrayFilter.call(enumerableKeys, enumerableKey => isTrustedContext(contextContainer[enumerableKey]));
  if (contextfulKeys.length === 0) {
    return;
  }
  try {
    for (let i = 0; i < contextfulKeys.length; i++) {
      contextContainer[contextfulKeys[i]][disconnectContext](component);
    }
  } catch (err) {
    logWarnOnce(`Attempted to disconnect from trusted context but received the following error: ${err.message}`);
  }
}

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
let idx = 0;
/** The internal slot used to associate different objects the engine manipulates with the VM */
const ViewModelReflection = new WeakMap();
function callHook(cmp, fn, args = []) {
  return fn.apply(cmp, args);
}
function setHook(cmp, prop, newValue) {
  cmp[prop] = newValue;
}
function getHook(cmp, prop) {
  return cmp[prop];
}
function rerenderVM(vm) {
  rehydrate(vm);
}
function connectRootElement(elm) {
  const vm = getAssociatedVM(elm);
  // Usually means moving the element from one place to another, which is observable via
  // life-cycle hooks.
  if (vm.state === 1 /* VMState.connected */) {
    disconnectRootElement(elm);
  }
  runConnectedCallback(vm);
  rehydrate(vm);
}
function disconnectRootElement(elm) {
  const vm = getAssociatedVM(elm);
  resetComponentStateWhenRemoved(vm);
}
function appendVM(vm) {
  rehydrate(vm);
}
// just in case the component comes back, with this we guarantee re-rendering it
// while preventing any attempt to rehydration until after reinsertion.
function resetComponentStateWhenRemoved(vm) {
  const {
    state
  } = vm;
  if (state !== 2 /* VMState.disconnected */) {
    // Making sure that any observing record will not trigger the rehydrated on this vm
    resetTemplateObserverAndUnsubscribe(vm);
    runDisconnectedCallback(vm);
    // Spec: https://dom.spec.whatwg.org/#concept-node-remove (step 14-15)
    runChildNodesDisconnectedCallback(vm);
    runLightChildNodesDisconnectedCallback(vm);
  }
}
// this method is triggered by the diffing algo only when a vnode from the
// old vnode.children is removed from the DOM.
function removeVM(vm) {
  resetComponentStateWhenRemoved(vm);
}
function getNearestShadowAncestor(owner) {
  let ancestor = owner;
  while (!isNull(ancestor) && ancestor.renderMode === 0 /* RenderMode.Light */) {
    ancestor = ancestor.owner;
  }
  return ancestor;
}
function createVM(elm, ctor, renderer, options) {
  const {
    mode,
    owner,
    tagName,
    hydrated
  } = options;
  const def = getComponentInternalDef(ctor);
  const apiVersion = getComponentAPIVersion(ctor);
  const vm = {
    elm,
    def,
    idx: idx++,
    state: 0 /* VMState.created */,
    isScheduled: false,
    isDirty: true,
    tagName,
    mode,
    owner,
    refVNodes: null,
    attachedEventListeners: new WeakMap(),
    children: EmptyArray,
    aChildren: EmptyArray,
    velements: EmptyArray,
    cmpProps: create(null),
    cmpFields: create(null),
    cmpSlots: {
      slotAssignments: create(null)
    },
    cmpTemplate: null,
    hydrated: Boolean(hydrated),
    renderMode: def.renderMode,
    context: {
      stylesheetToken: undefined,
      hasTokenInClass: undefined,
      hasTokenInAttribute: undefined,
      hasScopedStyles: undefined,
      styleVNodes: null,
      tplCache: EmptyObject,
      wiredConnecting: EmptyArray,
      wiredDisconnecting: EmptyArray
    },
    // Properties set right after VM creation.
    tro: null,
    shadowMode: null,
    stylesheets: null,
    // Properties set by the LightningElement constructor.
    component: null,
    shadowRoot: null,
    renderRoot: null,
    callHook,
    setHook,
    getHook,
    renderer,
    apiVersion
  };
  vm.stylesheets = computeStylesheets(vm, def.ctor);
  vm.shadowMode = computeShadowMode(def, vm.owner, renderer, hydrated);
  vm.tro = getTemplateReactiveObserver(vm);
  // We don't need to report the shadow mode if we're rendering in light DOM
  if (isReportingEnabled() && vm.renderMode === 1 /* RenderMode.Shadow */) {
    report("ShadowModeUsage" /* ReportingEventId.ShadowModeUsage */, {
      tagName: vm.tagName,
      mode: vm.shadowMode
    });
  }
  // Create component instance associated to the vm and the element.
  invokeComponentConstructor(vm, def.ctor);
  // Initializing the wire decorator per instance only when really needed
  if (hasWireAdapters(vm)) {
    installWireAdapters(vm);
  }
  return vm;
}
function validateComponentStylesheets(vm, stylesheets) {
  let valid = true;
  const validate = arrayOrStylesheet => {
    if (isArray$1(arrayOrStylesheet)) {
      for (let i = 0; i < arrayOrStylesheet.length; i++) {
        validate(arrayOrStylesheet[i]);
      }
    } else if (!isFunction$1(arrayOrStylesheet)) {
      // function assumed to be a stylesheet factory
      valid = false;
    }
  };
  if (!isArray$1(stylesheets)) {
    valid = false;
  } else {
    validate(stylesheets);
  }
  return valid;
}
// Validate and flatten any stylesheets defined as `static stylesheets`
function computeStylesheets(vm, ctor) {
  const {
    stylesheets
  } = ctor;
  if (!isUndefined$1(stylesheets)) {
    const valid = validateComponentStylesheets(vm, stylesheets);
    if (valid) {
      return flattenStylesheets(stylesheets);
    }
  }
  return null;
}
// Compute the shadowMode/renderMode without creating a VM. This is used in some scenarios like hydration.
function computeShadowAndRenderMode(Ctor, renderer) {
  const def = getComponentInternalDef(Ctor);
  const {
    renderMode
  } = def;
  // Assume null `owner` - this is what happens in hydration cases anyway
  // Also assume we are not in hydration mode for this exported API
  const shadowMode = computeShadowMode(def, /* owner */null, renderer, false);
  return {
    renderMode,
    shadowMode
  };
}
function computeShadowMode(def, owner, renderer, hydrated) {
  if (
  // Force the shadow mode to always be native. Used for running tests with synthetic shadow patches
  // on, but components running in actual native shadow mode
  // If synthetic shadow is explicitly disabled, use pure-native
  lwcRuntimeFlags.DISABLE_SYNTHETIC_SHADOW ||
  // hydration only supports native shadow
  isTrue(hydrated)) {
    return 0 /* ShadowMode.Native */;
  }
  const {
    isSyntheticShadowDefined
  } = renderer;
  let shadowMode;
  if (isSyntheticShadowDefined) {
    if (def.renderMode === 0 /* RenderMode.Light */) {
      // ShadowMode.Native implies "not synthetic shadow" which is consistent with how
      // everything defaults to native when the synthetic shadow polyfill is unavailable.
      shadowMode = 0 /* ShadowMode.Native */;
    } else if (def.shadowSupportMode === 'native') {
      shadowMode = 0 /* ShadowMode.Native */;
    } else {
      const shadowAncestor = getNearestShadowAncestor(owner);
      if (!isNull(shadowAncestor) && shadowAncestor.shadowMode === 0 /* ShadowMode.Native */) {
        // Transitive support for native Shadow DOM. A component in native mode
        // transitively opts all of its descendants into native.
        shadowMode = 0 /* ShadowMode.Native */;
      } else {
        // Synthetic if neither this component nor any of its ancestors are configured
        // to be native.
        shadowMode = 1 /* ShadowMode.Synthetic */;
      }
    }
  } else {
    // Native if the synthetic shadow polyfill is unavailable.
    shadowMode = 0 /* ShadowMode.Native */;
  }
  return shadowMode;
}
function associateVM(obj, vm) {
  ViewModelReflection.set(obj, vm);
}
function getAssociatedVM(obj) {
  const vm = ViewModelReflection.get(obj);
  return vm;
}
function getAssociatedVMIfPresent(obj) {
  const maybeVm = ViewModelReflection.get(obj);
  return maybeVm;
}
function rehydrate(vm) {
  if (isTrue(vm.isDirty)) {
    const children = renderComponent(vm);
    patchShadowRoot(vm, children);
  }
}
function patchShadowRoot(vm, newCh) {
  const {
    renderRoot,
    children: oldCh,
    renderer
  } = vm;
  // reset the refs; they will be set during `patchChildren`
  resetRefVNodes(vm);
  // caching the new children collection
  vm.children = newCh;
  if (newCh.length > 0 || oldCh.length > 0) {
    // patch function mutates vnodes by adding the element reference,
    // however, if patching fails it contains partial changes.
    if (oldCh !== newCh) {
      runWithBoundaryProtection(vm, vm, () => {
      }, () => {
        // job
        patchChildren(oldCh, newCh, renderRoot, renderer);
      }, () => {
      });
    }
  }
  if (vm.state === 1 /* VMState.connected */) {
    // If the element is connected, that means connectedCallback was already issued, and
    // any successive rendering should finish with the call to renderedCallback, otherwise
    // the connectedCallback will take care of calling it in the right order at the end of
    // the current rehydration process.
    runRenderedCallback(vm);
  }
}
function runRenderedCallback(vm) {
  const {
    def: {
      renderedCallback
    }
  } = vm;
  if (!isUndefined$1(renderedCallback)) {
    invokeComponentCallback(vm, renderedCallback);
  }
}
let rehydrateQueue = [];
function flushRehydrationQueue() {
  const vms = rehydrateQueue.sort((a, b) => a.idx - b.idx);
  rehydrateQueue = []; // reset to a new queue
  for (let i = 0, len = vms.length; i < len; i += 1) {
    const vm = vms[i];
    try {
      // We want to prevent rehydration from occurring when nodes are detached from the DOM as this can trigger
      // unintended side effects, like lifecycle methods being called multiple times.
      if (vm.state === 1 /* VMState.connected */) {
        rehydrate(vm);
      }
    } catch (error) {
      if (i + 1 < len) {
        // pieces of the queue are still pending to be rehydrated, those should have priority
        if (rehydrateQueue.length === 0) {
          addCallbackToNextTick(flushRehydrationQueue);
        }
        ArrayUnshift.apply(rehydrateQueue, ArraySlice.call(vms, i + 1));
      }
      // re-throwing the original error will break the current tick, but since the next tick is
      // already scheduled, it should continue patching the rest.
      throw error;
    }
  }
}
function runConnectedCallback(vm) {
  const {
    state
  } = vm;
  if (state === 1 /* VMState.connected */) {
    return; // nothing to do since it was already connected
  }
  vm.state = 1 /* VMState.connected */;
  if (hasWireAdapters(vm)) {
    connectWireAdapters(vm);
  }
  if (lwcRuntimeFlags.ENABLE_EXPERIMENTAL_SIGNALS) {
    // Setup context before connected callback is executed
    connectContext(vm);
  }
  const {
    connectedCallback
  } = vm.def;
  if (!isUndefined$1(connectedCallback)) {
    invokeComponentCallback(vm, connectedCallback);
  }
  // This test only makes sense in the browser, with synthetic lifecycle, and when reporting is enabled or
  // we're in dev mode. This is to detect a particular issue with synthetic lifecycle.
  if (lwcRuntimeFlags.DISABLE_NATIVE_CUSTOM_ELEMENT_LIFECYCLE && (isReportingEnabled())) {
    if (!vm.renderer.isConnected(vm.elm)) {
      report("ConnectedCallbackWhileDisconnected" /* ReportingEventId.ConnectedCallbackWhileDisconnected */, {
        tagName: vm.tagName
      });
    }
  }
}
function hasWireAdapters(vm) {
  return getOwnPropertyNames$1(vm.def.wire).length > 0;
}
function runDisconnectedCallback(vm) {
  if (lwcRuntimeFlags.ENABLE_EXPERIMENTAL_SIGNALS) {
    disconnectContext(vm);
  }
  if (isFalse(vm.isDirty)) {
    // this guarantees that if the component is reused/reinserted,
    // it will be re-rendered because we are disconnecting the reactivity
    // linking, so mutations are not automatically reflected on the state
    // of disconnected components.
    vm.isDirty = true;
  }
  vm.state = 2 /* VMState.disconnected */;
  if (hasWireAdapters(vm)) {
    disconnectWireAdapters(vm);
  }
  const {
    disconnectedCallback
  } = vm.def;
  if (!isUndefined$1(disconnectedCallback)) {
    invokeComponentCallback(vm, disconnectedCallback);
  }
}
function runChildNodesDisconnectedCallback(vm) {
  const {
    velements: vCustomElementCollection
  } = vm;
  // Reporting disconnection for every child in inverse order since they are
  // inserted in reserved order.
  for (let i = vCustomElementCollection.length - 1; i >= 0; i -= 1) {
    const {
      elm
    } = vCustomElementCollection[i];
    // There are two cases where the element could be undefined:
    // * when there is an error during the construction phase, and an error
    //   boundary picks it, there is a possibility that the VCustomElement
    //   is not properly initialized, and therefore is should be ignored.
    // * when slotted custom element is not used by the element where it is
    //   slotted into it, as  a result, the custom element was never
    //   initialized.
    if (!isUndefined$1(elm)) {
      const childVM = getAssociatedVMIfPresent(elm);
      // The VM associated with the element might be associated undefined
      // in the case where the VM failed in the middle of its creation,
      // eg: constructor throwing before invoking super().
      if (!isUndefined$1(childVM)) {
        resetComponentStateWhenRemoved(childVM);
      }
    }
  }
}
function runLightChildNodesDisconnectedCallback(vm) {
  const {
    aChildren: adoptedChildren
  } = vm;
  recursivelyDisconnectChildren(adoptedChildren);
}
/**
 * The recursion doesn't need to be a complete traversal of the vnode graph,
 * instead it can be partial, when a custom element vnode is found, we don't
 * need to continue into its children because by attempting to disconnect the
 * custom element itself will trigger the removal of anything slotted or anything
 * defined on its shadow.
 * @param vnodes
 */
function recursivelyDisconnectChildren(vnodes) {
  for (let i = 0, len = vnodes.length; i < len; i += 1) {
    const vnode = vnodes[i];
    if (!isNull(vnode) && !isUndefined$1(vnode.elm)) {
      switch (vnode.type) {
        case 2 /* VNodeType.Element */:
          recursivelyDisconnectChildren(vnode.children);
          break;
        case 3 /* VNodeType.CustomElement */:
          {
            const vm = getAssociatedVM(vnode.elm);
            resetComponentStateWhenRemoved(vm);
            break;
          }
      }
    }
  }
}
// This is a super optimized mechanism to remove the content of the root node (shadow root
// for shadow DOM components and the root element itself for light DOM) without having to go
// into snabbdom. Especially useful when the reset is a consequence of an error, in which case the
// children VNodes might not be representing the current state of the DOM.
function resetComponentRoot(vm) {
  recursivelyRemoveChildren(vm.children, vm);
  vm.children = EmptyArray;
  runChildNodesDisconnectedCallback(vm);
  vm.velements = EmptyArray;
}
// Helper function to remove all children of the root node.
// If the set of children includes VFragment nodes, we need to remove the children of those nodes too.
// Since VFragments can contain other VFragments, we need to traverse the entire of tree of VFragments.
// If the set contains no VFragment nodes, no traversal is needed.
function recursivelyRemoveChildren(vnodes, vm) {
  const {
    renderRoot,
    renderer: {
      remove
    }
  } = vm;
  for (let i = 0, len = vnodes.length; i < len; i += 1) {
    const vnode = vnodes[i];
    if (!isNull(vnode)) {
      // VFragments are special; their .elm property does not point to the root element since they have no single root.
      if (isVFragment(vnode)) {
        recursivelyRemoveChildren(vnode.children, vm);
      } else if (!isUndefined$1(vnode.elm)) {
        remove(vnode.elm, renderRoot);
      }
    }
  }
}
function scheduleRehydration(vm) {
  if (isTrue(vm.isScheduled)) {
    return;
  }
  vm.isScheduled = true;
  if (rehydrateQueue.length === 0) {
    addCallbackToNextTick(flushRehydrationQueue);
  }
  ArrayPush$1.call(rehydrateQueue, vm);
}
function getErrorBoundaryVM(vm) {
  let currentVm = vm;
  while (!isNull(currentVm)) {
    if (!isUndefined$1(currentVm.def.errorCallback)) {
      return currentVm;
    }
    currentVm = currentVm.owner;
  }
}
function runWithBoundaryProtection(vm, owner, pre, job, post) {
  let error;
  pre();
  try {
    job();
  } catch (e) {
    error = Object(e);
  } finally {
    post();
    if (!isUndefined$1(error)) {
      addErrorComponentStack(vm, error);
      const errorBoundaryVm = isNull(owner) ? undefined : getErrorBoundaryVM(owner);
      // Error boundaries are not in effect when server-side rendering. `errorCallback`
      // is intended to allow recovery from errors - changing the state of a component
      // and instigating a re-render. That is at odds with the single-pass, synchronous
      // nature of SSR. For that reason, all errors bubble up to the `renderComponent`
      // call site.
      if (isUndefined$1(errorBoundaryVm)) {
        throw error; // eslint-disable-line no-unsafe-finally
      }
      resetComponentRoot(vm); // remove offenders
      // error boundaries must have an ErrorCallback
      const errorCallback = errorBoundaryVm.def.errorCallback;
      invokeComponentCallback(errorBoundaryVm, errorCallback, [error, error.wcStack]);
    }
  }
}
function runFormAssociatedCustomElementCallback(vm, faceCb, args) {
  const {
    renderMode,
    shadowMode,
    def: {
      ctor
    }
  } = vm;
  if (shadowMode === 1 /* ShadowMode.Synthetic */ && renderMode !== 0 /* RenderMode.Light */ && !supportsSyntheticElementInternals(ctor)) {
    throw new Error('Form associated lifecycle methods are not available in synthetic shadow. Please use native shadow or light DOM.');
  }
  invokeComponentCallback(vm, faceCb, args);
}
function runFormAssociatedCallback(elm, form) {
  const vm = getAssociatedVM(elm);
  const {
    formAssociatedCallback
  } = vm.def;
  if (!isUndefined$1(formAssociatedCallback)) {
    runFormAssociatedCustomElementCallback(vm, formAssociatedCallback, [form]);
  }
}
function runFormDisabledCallback(elm, disabled) {
  const vm = getAssociatedVM(elm);
  const {
    formDisabledCallback
  } = vm.def;
  if (!isUndefined$1(formDisabledCallback)) {
    runFormAssociatedCustomElementCallback(vm, formDisabledCallback, [disabled]);
  }
}
function runFormResetCallback(elm) {
  const vm = getAssociatedVM(elm);
  const {
    formResetCallback
  } = vm.def;
  if (!isUndefined$1(formResetCallback)) {
    runFormAssociatedCustomElementCallback(vm, formResetCallback);
  }
}
function runFormStateRestoreCallback(elm, state, reason) {
  const vm = getAssociatedVM(elm);
  const {
    formStateRestoreCallback
  } = vm.def;
  if (!isUndefined$1(formStateRestoreCallback)) {
    runFormAssociatedCustomElementCallback(vm, formStateRestoreCallback, [state, reason]);
  }
}
function resetRefVNodes(vm) {
  const {
    cmpTemplate
  } = vm;
  vm.refVNodes = !isNull(cmpTemplate) && cmpTemplate.hasRefs ? create(null) : null;
}
// This is a "handoff" from synthetic-shadow to engine-core – we want to clean up after ourselves
// so nobody else can misuse these global APIs.
delete globalThis[KEY__NATIVE_GET_ELEMENT_BY_ID];
delete globalThis[KEY__NATIVE_QUERY_SELECTOR_ALL];
// Our detection logic relies on some modern browser features. We can just skip reporting the data
// for unsupported browsers
function supportsCssEscape() {
  return typeof CSS !== 'undefined' && isFunction$1(CSS.escape);
}
// If this page is not using synthetic shadow, then we don't need to install detection. Note
// that we are assuming synthetic shadow is loaded before LWC.
function isSyntheticShadowLoaded() {
  // We should probably be calling `renderer.isSyntheticShadowDefined`, but 1) we don't have access to the renderer,
  // and 2) this code needs to run in @lwc/engine-core, so it can access `logWarn()` and `report()`.
  return hasOwnProperty$1.call(Element.prototype, KEY__SHADOW_TOKEN);
}
// Detecting cross-root ARIA in synthetic shadow only makes sense for the browser
if (supportsCssEscape() && isSyntheticShadowLoaded()) ;
// Deeply freeze the entire array (of arrays) of stylesheet factory functions
function deepFreeze(stylesheets) {
  traverseStylesheets(stylesheets, subStylesheets => {
    freeze(subStylesheets);
  });
}
// Deep-traverse an array (of arrays) of stylesheet factory functions, and call the callback for every array/function
function traverseStylesheets(stylesheets, callback) {
  callback(stylesheets);
  for (let i = 0; i < stylesheets.length; i++) {
    const stylesheet = stylesheets[i];
    if (isArray$1(stylesheet)) {
      traverseStylesheets(stylesheet, callback);
    } else {
      callback(stylesheet);
    }
  }
}
function addLegacyStylesheetTokensShim(tmpl) {
  // When ENABLE_FROZEN_TEMPLATE is false, then we shim stylesheetTokens on top of stylesheetToken for anyone who
  // is accessing the old internal API (backwards compat). Details: W-14210169
  defineProperty(tmpl, 'stylesheetTokens', {
    enumerable: true,
    configurable: true,
    get() {
      const {
        stylesheetToken
      } = this;
      if (isUndefined$1(stylesheetToken)) {
        return stylesheetToken;
      }
      // Shim for the old `stylesheetTokens` property
      // See https://github.com/salesforce/lwc/pull/2332/files#diff-7901555acef29969adaa6583185b3e9bce475cdc6f23e799a54e0018cb18abaa
      return {
        hostAttribute: `${stylesheetToken}-host`,
        shadowAttribute: stylesheetToken
      };
    },
    set(value) {
      // If the value is null or some other exotic object, you would be broken anyway in the past
      // because the engine would try to access hostAttribute/shadowAttribute, which would throw an error.
      // However it may be undefined in newer versions of LWC, so we need to guard against that case.
      this.stylesheetToken = isUndefined$1(value) ? undefined : value.shadowAttribute;
    }
  });
}
function freezeTemplate(tmpl) {
  // TODO [#2782]: remove this flag and delete the legacy behavior
  if (lwcRuntimeFlags.ENABLE_FROZEN_TEMPLATE) {
    // Deep freeze the template
    freeze(tmpl);
    if (!isUndefined$1(tmpl.stylesheets)) {
      deepFreeze(tmpl.stylesheets);
    }
  } else {
    // template is not frozen - shim, report, and warn
    // this shim should be applied in both dev and prod
    addLegacyStylesheetTokensShim(tmpl);
  }
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
//
// Feature detection
//
// This check for constructable style sheets is similar to Fast's:
// https://github.com/microsoft/fast/blob/d49d1ec/packages/web-components/fast-element/src/dom.ts#L51-L53
// See also: https://github.com/whatwg/webidl/issues/1027#issuecomment-934510070
const supportsConstructableStylesheets = isFunction$1(CSSStyleSheet.prototype.replaceSync) && isArray$1(document.adoptedStyleSheets);
const stylesheetCache = new Map();
function createFreshStyleElement(content) {
  const elm = document.createElement('style');
  elm.type = 'text/css';
  elm.textContent = content;
  // Add an attribute to distinguish global styles added by LWC as opposed to other frameworks/libraries on the page
  elm.setAttribute('data-rendered-by-lwc', '');
  return elm;
}
function createStyleElement(content, cacheData) {
  const {
    element,
    usedElement
  } = cacheData;
  // If the <style> was already used, then we should clone it. We cannot insert
  // the same <style> in two places in the DOM.
  if (usedElement) {
    // This `<style>` may be repeated multiple times in the DOM, so cache it. It's a bit
    // faster to call `cloneNode()` on an existing node than to recreate it every time.
    return element.cloneNode(true);
  }
  // We don't clone every time, because that would be a perf tax on the first time
  cacheData.usedElement = true;
  return element;
}
function createConstructableStylesheet(content) {
  const stylesheet = new CSSStyleSheet();
  stylesheet.replaceSync(content);
  return stylesheet;
}
function insertConstructableStylesheet(content, target, cacheData, signal) {
  const {
    adoptedStyleSheets
  } = target;
  const {
    stylesheet
  } = cacheData;
  // The reason we prefer .push() rather than reassignment is for perf: https://github.com/salesforce/lwc/pull/2683
  adoptedStyleSheets.push(stylesheet);
}
function insertStyleElement(content, target, cacheData, signal) {
  const elm = createStyleElement(content, cacheData);
  target.appendChild(elm);
}
function getCacheData(content, useConstructableStylesheet) {
  let cacheData = stylesheetCache.get(content);
  if (isUndefined$1(cacheData)) {
    cacheData = {
      stylesheet: undefined,
      element: undefined,
      roots: undefined,
      global: false,
      usedElement: false
    };
    stylesheetCache.set(content, cacheData);
  }
  // Create <style> elements or CSSStyleSheets on-demand, as needed
  if (useConstructableStylesheet && isUndefined$1(cacheData.stylesheet)) {
    cacheData.stylesheet = createConstructableStylesheet(content);
  } else if (!useConstructableStylesheet && isUndefined$1(cacheData.element)) {
    cacheData.element = createFreshStyleElement(content);
  }
  return cacheData;
}
function insertGlobalStylesheet(content, signal) {
  // Force a <style> element for global stylesheets. See comment below.
  const cacheData = getCacheData(content, false);
  if (cacheData.global) {
    // already inserted
    return;
  }
  cacheData.global = true; // mark inserted
  // TODO [#2922]: use document.adoptedStyleSheets in supported browsers. Currently we can't, due to backwards compat.
  insertStyleElement(content, document.head, cacheData);
}
function insertLocalStylesheet(content, target, signal) {
  const cacheData = getCacheData(content, supportsConstructableStylesheets);
  let {
    roots
  } = cacheData;
  if (isUndefined$1(roots)) {
    roots = cacheData.roots = new WeakSet(); // lazily initialize (not needed for global styles)
  } else if (roots.has(target)) {
    // already inserted
    return;
  }
  roots.add(target); // mark inserted
  // Constructable stylesheets are only supported in certain browsers:
  // https://caniuse.com/mdn-api_document_adoptedstylesheets
  // The reason we use it is for perf: https://github.com/salesforce/lwc/pull/2460
  if (supportsConstructableStylesheets) {
    insertConstructableStylesheet(content, target, cacheData);
  } else {
    // Fall back to <style> element
    insertStyleElement(content, target, cacheData);
  }
}
/**
 * Injects a stylesheet into the global (document) level or inside a shadow root.
 * @param content CSS content to insert
 * @param target ShadowRoot to insert into, or undefined if global (document) level
 * @param signal AbortSignal for aborting the stylesheet render. Used in dev mode for HMR to unrender stylesheets.
 */
function insertStylesheet(content, target, signal) {
  if (isUndefined$1(target)) {
    // global
    insertGlobalStylesheet(content);
  } else {
    // local
    insertLocalStylesheet(content, target);
  }
}

/*
 * Copyright (c) 2023, Salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const cachedConstructors = new Map();
const nativeLifecycleElementsToUpgradedByLWC = new WeakMap();
let elementBeingUpgradedByLWC = false;
let BaseUpgradableConstructor;
let BaseHTMLElement;
function createBaseUpgradableConstructor() {
  // Creates a constructor that is intended to be used directly as a custom element, except that the upgradeCallback is
  // passed in to the constructor so LWC can reuse the same custom element constructor for multiple components.
  // Another benefit is that only LWC can create components that actually do anything – if you do
  // `customElements.define('x-foo')`, then you don't have access to the upgradeCallback, so it's a dummy custom element.
  // This class should be created once per tag name.
  // TODO [#2972]: this class should expose observedAttributes as necessary
  BaseUpgradableConstructor = class TheBaseUpgradableConstructor extends HTMLElement {
    constructor(upgradeCallback, useNativeLifecycle) {
      super();
      if (useNativeLifecycle) {
        // When in native lifecycle mode, we need to keep track of instances that were created outside LWC
        // (i.e. not created by `lwc.createElement()`). If the element uses synthetic lifecycle, then we don't
        // need to track this.
        nativeLifecycleElementsToUpgradedByLWC.set(this, elementBeingUpgradedByLWC);
      }
      // If the element is not created using lwc.createElement(), e.g. `document.createElement('x-foo')`,
      // then elementBeingUpgradedByLWC will be false
      if (elementBeingUpgradedByLWC) {
        upgradeCallback(this);
      }
      // TODO [#2970]: LWC elements cannot be upgraded via new Ctor()
      // Do we want to support this? Throw an error? Currently for backwards compat it's a no-op.
    }
    connectedCallback() {
      // native `connectedCallback`/`disconnectedCallback` are only enabled in native lifecycle mode
      if (isTrue(nativeLifecycleElementsToUpgradedByLWC.get(this))) {
        connectRootElement(this);
      }
    }
    disconnectedCallback() {
      // native `connectedCallback`/`disconnectedCallback` are only enabled in native lifecycle mode
      if (isTrue(nativeLifecycleElementsToUpgradedByLWC.get(this))) {
        disconnectRootElement(this);
      }
    }
    formAssociatedCallback(form) {
      runFormAssociatedCallback(this, form);
    }
    formDisabledCallback(disabled) {
      runFormDisabledCallback(this, disabled);
    }
    formResetCallback() {
      runFormResetCallback(this);
    }
    formStateRestoreCallback(state, reason) {
      runFormStateRestoreCallback(this, state, reason);
    }
    /*LWC compiler v9.7.2*/
  };
  BaseHTMLElement = HTMLElement; // cache to track if it changes
}
const createUpgradableConstructor = isFormAssociated => {
  if (HTMLElement !== BaseHTMLElement) {
    // If the global HTMLElement changes out from under our feet, then we need to create a new
    // BaseUpgradableConstructor from scratch (since it extends from HTMLElement). This can occur if
    // polyfills are in play, e.g. a polyfill for scoped custom element registries.
    // This workaround can potentially be removed when W-15361244 is resolved.
    createBaseUpgradableConstructor();
  }
  // Using a BaseUpgradableConstructor superclass here is a perf optimization to avoid
  // re-defining the same logic (connectedCallback, disconnectedCallback, etc.) over and over.
  class UpgradableConstructor extends BaseUpgradableConstructor {
    /*LWC compiler v9.7.2*/
  }
  if (isFormAssociated) {
    // Perf optimization - the vast majority of components have formAssociated=false,
    // so we can skip the setter in those cases, since undefined works the same as false.
    UpgradableConstructor.formAssociated = isFormAssociated;
  }
  return UpgradableConstructor;
};
function getUpgradableConstructor(tagName, isFormAssociated) {
  let UpgradableConstructor = cachedConstructors.get(tagName);
  if (isUndefined$1(UpgradableConstructor)) {
    if (!isUndefined$1(customElements.get(tagName))) {
      throw new Error(`Unexpected tag name "${tagName}". This name is a registered custom element, preventing LWC to upgrade the element.`);
    }
    UpgradableConstructor = createUpgradableConstructor(isFormAssociated);
    customElements.define(tagName, UpgradableConstructor);
    cachedConstructors.set(tagName, UpgradableConstructor);
  }
  return UpgradableConstructor;
}
const createCustomElement = (tagName, upgradeCallback, useNativeLifecycle, isFormAssociated) => {
  const UpgradableConstructor = getUpgradableConstructor(tagName, isFormAssociated);
  if (Boolean(UpgradableConstructor.formAssociated) !== isFormAssociated) {
    throw new Error(`<${tagName}> was already registered with formAssociated=${UpgradableConstructor.formAssociated}. It cannot be re-registered with formAssociated=${isFormAssociated}. Please rename your component to have a different name than <${tagName}>`);
  }
  elementBeingUpgradedByLWC = true;
  try {
    return new UpgradableConstructor(upgradeCallback, useNativeLifecycle);
  } finally {
    elementBeingUpgradedByLWC = false;
  }
};

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
/**
 * A factory function that produces a renderer.
 * Renderer encapsulates operations that are required to render an LWC component into the underlying
 * runtime environment. In the case of @lwc/enigne-dom, it is meant to be used in a DOM environment.
 * A renderer can only be directly invoked once.
 * @param baseRenderer Either null or the base renderer imported from 'lwc'.
 * @returns The created renderer
 * @example
 * import { renderer, rendererFactory } from 'lwc';
 * const customRenderer = rendererFactory(renderer);
 */
function rendererFactory(baseRenderer) {
  if (typeof rendererFactory === 'function' && (typeof lwcRuntimeFlags !== 'object' || !lwcRuntimeFlags?.DISABLE_RENDERER_FACTORY_GUARD)) {
    const seal = Symbol.for('@lwc/engine-dom:rendererFactory:sealed');
    if (Object.prototype.hasOwnProperty.call(rendererFactory, seal)) {
      throw new Error('Cannot call rendererFactory more than once.');
    }
    Object.defineProperty(rendererFactory, seal, {
      value: true
    });
  }
  // Type assertion because this is replaced by rollup with an object, not a string.
  // See `injectInlineRenderer` in /scripts/rollup/rollup.config.js
  const renderer = function (exports) {
    /**
     * Copyright (c) 2026 Salesforce, Inc.
     */
    /*
     * Copyright (c) 2018, salesforce.com, inc.
     * All rights reserved.
     * SPDX-License-Identifier: MIT
     * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
     */
    /**
     *
     * @param value
     * @param msg
     */
    function invariant(value, msg) {
      if (!value) {
        throw new Error(`Invariant Violation: ${msg}`);
      }
    }
    /**
     *
     * @param value
     * @param msg
     */
    function isTrue$1(value, msg) {
      if (!value) {
        throw new Error(`Assert Violation: ${msg}`);
      }
    }
    /**
     *
     * @param value
     * @param msg
     */
    function isFalse$1(value, msg) {
      if (value) {
        throw new Error(`Assert Violation: ${msg}`);
      }
    }
    /**
     *
     * @param msg
     */
    function fail(msg) {
      throw new Error(msg);
    }
    var assert = /*#__PURE__*/Object.freeze({
      __proto__: null,
      fail: fail,
      invariant: invariant,
      isFalse: isFalse$1,
      isTrue: isTrue$1
    });

    /*
     * Copyright (c) 2024, Salesforce, Inc.
     * All rights reserved.
     * SPDX-License-Identifier: MIT
     * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
     */
    const {
      /** Detached {@linkcode Object.getOwnPropertyDescriptors}; see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors MDN Reference}. */
      getOwnPropertyDescriptors
    } = Object;
    /**
     * Determines whether the argument is `undefined`.
     * @param obj Value to test
     * @returns `true` if the value is `undefined`.
     */
    function isUndefined(obj) {
      return obj === undefined;
    }
    /**
     * Determines whether the argument is `null`.
     * @param obj Value to test
     * @returns `true` if the value is `null`.
     */
    function isNull(obj) {
      return obj === null;
    }
    /** version: 9.7.2 */

    /*
     * Copyright (c) 2024, Salesforce, Inc.
     * All rights reserved.
     * SPDX-License-Identifier: MIT
     * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
     */
    // Like @lwc/shared, but for DOM APIs
    const ElementDescriptors = getOwnPropertyDescriptors(Element.prototype);
    const ElementAttachShadow = ElementDescriptors.attachShadow.value;
    const ElementShadowRootGetter = ElementDescriptors.shadowRoot.get;

    /*
     * Copyright (c) 2023, salesforce.com, inc.
     * All rights reserved.
     * SPDX-License-Identifier: MIT
     * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
     */
    class WireContextSubscriptionEvent extends CustomEvent {
      constructor(adapterToken, {
        setNewContext,
        setDisconnectedCallback
      }) {
        super(adapterToken, {
          bubbles: true,
          composed: true
        });
        this.setNewContext = setNewContext;
        this.setDisconnectedCallback = setDisconnectedCallback;
      }
      /*LWC compiler v9.7.2*/
    }
    function registerContextConsumer(elm, adapterContextToken, subscriptionPayload) {
      dispatchEvent(elm, new WireContextSubscriptionEvent(adapterContextToken, subscriptionPayload));
    }
    function registerContextProvider(elm, adapterContextToken, onContextSubscription) {
      const listener = evt => {
        const {
          setNewContext,
          setDisconnectedCallback
        } = evt;
        // If context subscription is successful, stop event propagation
        if (onContextSubscription({
          setNewContext,
          setDisconnectedCallback
        })) {
          evt.stopImmediatePropagation();
        }
      };
      addEventListener(elm, adapterContextToken, listener);
      // Caller removes the listener on disconnect; otherwise its closure retains the detached element.
      return () => removeEventListener(elm, adapterContextToken, listener);
    }

    /*
     * Copyright (c) 2018, salesforce.com, inc.
     * All rights reserved.
     * SPDX-License-Identifier: MIT
     * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
     */
    function cloneNode(node, deep) {
      return node.cloneNode(deep);
    }
    function createElement(tagName, namespace) {
      return isUndefined(namespace) ? document.createElement(tagName) : document.createElementNS(namespace, tagName);
    }
    function createText(content) {
      return document.createTextNode(content);
    }
    function createComment(content) {
      return document.createComment(content);
    }
    // See W-17015807 & W-24431217
    // The template compiler never emits <template> elements in static content. Rejecting them also
    // avoids having to search their content, which querySelector does not descend into.
    const FORBIDDEN_TAG_REGEX = /<(?:iframe|template)[\s/>]/i;
    // Parse the fragment HTML string into DOM
    function createFragment(html) {
      const template = document.createElement('template');
      template.innerHTML = html;
      const {
        content
      } = template;
      if (!lwcRuntimeFlags.ENABLE_LOOSE_PARSE_FRAGMENT && FORBIDDEN_TAG_REGEX.test(html) && !isNull(content.querySelector('iframe, template'))) {
        throw new Error('Illegal parseFragment invocation.');
      }
      return content.firstChild;
    }
    function insert(node, parent, anchor) {
      parent.insertBefore(node, anchor);
    }
    function remove(node, parent) {
      parent.removeChild(node);
    }
    function nextSibling(node) {
      return node.nextSibling;
    }
    function previousSibling(node) {
      return node.previousSibling;
    }
    function getParentNode(node) {
      return node.parentNode;
    }
    function attachShadow(element, options) {
      // `shadowRoot` will be non-null in two cases:
      //   1. upon initial load with an SSR-generated DOM, while in Shadow render mode
      //   2. when a webapp author places <c-app> in their static HTML and mounts their
      //      root component with customElement.define('c-app', Ctor)
      // see W-17441501
      const shadowRoot = ElementShadowRootGetter.call(element);
      if (!isNull(shadowRoot)) {
        return shadowRoot;
      }
      return ElementAttachShadow.call(element, options);
    }
    function setText(node, content) {
      node.nodeValue = content;
    }
    function getProperty(node, key) {
      return node[key];
    }
    function setProperty(node, key, value) {
      node[key] = value;
    }
    function getAttribute(element, name, namespace) {
      return isUndefined(namespace) ? element.getAttribute(name) : element.getAttributeNS(namespace, name);
    }
    function setAttribute(element, name, value, namespace) {
      return isUndefined(namespace) ? element.setAttribute(name, value) : element.setAttributeNS(namespace, name, value);
    }
    function removeAttribute(element, name, namespace) {
      if (isUndefined(namespace)) {
        element.removeAttribute(name);
      } else {
        element.removeAttributeNS(namespace, name);
      }
    }
    function addEventListener(target, type, callback, options) {
      target.addEventListener(type, callback, options);
    }
    function removeEventListener(target, type, callback, options) {
      target.removeEventListener(type, callback, options);
    }
    function dispatchEvent(target, event) {
      return target.dispatchEvent(event);
    }
    function getClassList(element) {
      return element.classList;
    }
    function setCSSStyleProperty(element, name, value, important) {
      // TODO [#0]: How to avoid this type casting? Shall we use a different type interface to
      // represent elements in the engine?
      element.style.setProperty(name, value, important ? 'important' : '');
    }
    function getBoundingClientRect(element) {
      return element.getBoundingClientRect();
    }
    function querySelector(element, selectors) {
      return element.querySelector(selectors);
    }
    function querySelectorAll(element, selectors) {
      return element.querySelectorAll(selectors);
    }
    function getElementsByTagName(element, tagNameOrWildCard) {
      return element.getElementsByTagName(tagNameOrWildCard);
    }
    function getElementsByClassName(element, names) {
      return element.getElementsByClassName(names);
    }
    function getChildren(element) {
      return element.children;
    }
    function getChildNodes(element) {
      return element.childNodes;
    }
    function getFirstChild(element) {
      return element.firstChild;
    }
    function getFirstElementChild(element) {
      return element.firstElementChild;
    }
    function getLastChild(element) {
      return element.lastChild;
    }
    function getLastElementChild(element) {
      return element.lastElementChild;
    }
    function isConnected(node) {
      return node.isConnected;
    }
    function assertInstanceOfHTMLElement(elm, msg) {
      assert.invariant(elm instanceof HTMLElement, msg);
    }
    function ownerDocument(element) {
      return element.ownerDocument;
    }
    function getTagName(elm) {
      return elm.tagName;
    }
    function getStyle(elm) {
      return elm.style;
    }
    function attachInternals(elm) {
      return attachInternalsFunc.call(elm);
    }
    // Use the attachInternals method from HTMLElement.prototype because access to it is removed
    // in HTMLBridgeElement, ie: elm.attachInternals is undefined.
    // Additionally, cache the attachInternals method to protect against 3rd party monkey-patching.
    const attachInternalsFunc = typeof ElementInternals !== 'undefined' ? HTMLElement.prototype.attachInternals : () => {
      throw new Error('attachInternals API is not supported in this browser environment.');
    };
    exports.addEventListener = addEventListener;
    exports.assertInstanceOfHTMLElement = assertInstanceOfHTMLElement;
    exports.attachInternals = attachInternals;
    exports.attachShadow = attachShadow;
    exports.cloneNode = cloneNode;
    exports.createComment = createComment;
    exports.createElement = createElement;
    exports.createFragment = createFragment;
    exports.createText = createText;
    exports.dispatchEvent = dispatchEvent;
    exports.getAttribute = getAttribute;
    exports.getBoundingClientRect = getBoundingClientRect;
    exports.getChildNodes = getChildNodes;
    exports.getChildren = getChildren;
    exports.getClassList = getClassList;
    exports.getElementsByClassName = getElementsByClassName;
    exports.getElementsByTagName = getElementsByTagName;
    exports.getFirstChild = getFirstChild;
    exports.getFirstElementChild = getFirstElementChild;
    exports.getLastChild = getLastChild;
    exports.getLastElementChild = getLastElementChild;
    exports.getParentNode = getParentNode;
    exports.getProperty = getProperty;
    exports.getStyle = getStyle;
    exports.getTagName = getTagName;
    exports.insert = insert;
    exports.isConnected = isConnected;
    exports.nextSibling = nextSibling;
    exports.ownerDocument = ownerDocument;
    exports.previousSibling = previousSibling;
    exports.querySelector = querySelector;
    exports.querySelectorAll = querySelectorAll;
    exports.registerContextConsumer = registerContextConsumer;
    exports.registerContextProvider = registerContextProvider;
    exports.remove = remove;
    exports.removeAttribute = removeAttribute;
    exports.removeEventListener = removeEventListener;
    exports.setAttribute = setAttribute;
    exports.setCSSStyleProperty = setCSSStyleProperty;
    exports.setProperty = setProperty;
    exports.setText = setText;
    return exports;
  }({});
  // Meant to inherit any properties passed via the base renderer as the argument to the factory.
  Object.setPrototypeOf(renderer, baseRenderer);
  return renderer;
}

/*
 * Copyright (c) 2023, Salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// Host element mutation tracking is for SSR only
const startTrackingMutations = noop;
const stopTrackingMutations = noop;
/**
 * The base renderer that will be used by engine-core.
 * This will be used for DOM operations when lwc is running in a browser environment.
 */
const renderer = assign(
// The base renderer will invoke the factory with null and assign additional properties that are
// shared across renderers
rendererFactory(null),
// Properties that are either not required to be sandboxed or rely on a globally shared information
{
  // insertStyleSheet implementation shares a global cache of stylesheet data
  insertStylesheet,
  // relies on a shared global cache
  createCustomElement,
  defineCustomElement: getUpgradableConstructor,
  isSyntheticShadowDefined: hasOwnProperty$1.call(Element.prototype, KEY__SHADOW_TOKEN),
  startTrackingMutations,
  stopTrackingMutations
});

/*
 * Copyright (c) 2024, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// Like @lwc/shared, but for DOM APIs
const ElementDescriptors = getOwnPropertyDescriptors(Element.prototype);
ElementDescriptors.attachShadow.value;
ElementDescriptors.shadowRoot.get;

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
// TODO [#2472]: Remove this workaround when appropriate.
// eslint-disable-next-line @lwc/lwc-internal/no-global-node
const _Node$1 = Node;
const ConnectingSlot = new WeakMap();
const DisconnectingSlot = new WeakMap();
function callNodeSlot(node, slot) {
  const fn = slot.get(node);
  if (!isUndefined$1(fn)) {
    fn(node);
  }
  return node; // for convenience
}
let monkeyPatched = false;
function monkeyPatchDomAPIs() {
  if (monkeyPatched) {
    // don't double-patch
    return;
  }
  monkeyPatched = true;
  // Monkey patching Node methods to be able to detect the insertions and removal of root elements
  // created via createElement.
  const {
    appendChild,
    insertBefore,
    removeChild,
    replaceChild
  } = _Node$1.prototype;
  assign(_Node$1.prototype, {
    appendChild(newChild) {
      const appendedNode = appendChild.call(this, newChild);
      return callNodeSlot(appendedNode, ConnectingSlot);
    },
    insertBefore(newChild, referenceNode) {
      const insertedNode = insertBefore.call(this, newChild, referenceNode);
      return callNodeSlot(insertedNode, ConnectingSlot);
    },
    removeChild(oldChild) {
      const removedNode = removeChild.call(this, oldChild);
      return callNodeSlot(removedNode, DisconnectingSlot);
    },
    replaceChild(newChild, oldChild) {
      const replacedNode = replaceChild.call(this, newChild, oldChild);
      callNodeSlot(replacedNode, DisconnectingSlot);
      callNodeSlot(newChild, ConnectingSlot);
      return replacedNode;
    }
  });
}
/**
 * EXPERIMENTAL: This function is almost identical to document.createElement with the slightly
 * difference that in the options, you can pass the `is` property set to a Constructor instead of
 * just a string value. The intent is to allow the creation of an element controlled by LWC without
 * having to register the element as a custom element.
 *
 * NOTE: The returned type incorrectly includes _all_ properties defined on the component class,
 * even though the runtime object only uses those decorated with `@api`. This is due to a
 * limitation of TypeScript. To avoid inferring incorrect properties, provide an explicit generic
 * parameter, e.g. `createElement<typeof LightningElement>('x-foo', { is: FooCtor })`.
 * @param sel The tagname of the element to create
 * @param options Control the behavior of the created element
 * @param options.is The LWC component that the element should be
 * @param options.mode What kind of shadow root to use
 * @returns The created HTML element
 * @throws Throws when called with invalid parameters.
 * @example
 * const el = createElement('x-foo', { is: FooCtor });
 */
function createElement(sel, options) {
  if (!isObject(options) || isNull(options)) {
    throw new TypeError(`"createElement" function expects an object as second parameter but received "${toString(options)}".`);
  }
  const Ctor = options.is;
  if (!isFunction$1(Ctor)) {
    throw new TypeError(`"createElement" function expects an "is" option with a valid component constructor.`);
  }
  const {
    createCustomElement
  } = renderer;
  // tagName must be all lowercase, unfortunately, we have legacy code that is
  // passing `sel` as a camel-case, which makes them invalid custom elements name
  // the following line guarantees that this does not leaks beyond this point.
  const tagName = StringToLowerCase.call(sel);
  const useNativeCustomElementLifecycle = !lwcRuntimeFlags.DISABLE_NATIVE_CUSTOM_ELEMENT_LIFECYCLE;
  const isFormAssociated = shouldBeFormAssociated(Ctor);
  // the custom element from the registry is expecting an upgrade callback
  /*
   * Note: if the upgradable constructor does not expect, or throw when we new it
   * with a callback as the first argument, we could implement a more advanced
   * mechanism that only passes that argument if the constructor is known to be
   * an upgradable custom element.
   */
  const upgradeCallback = elm => {
    createVM(elm, Ctor, renderer, {
      tagName,
      mode: options.mode !== 'closed' ? 'open' : 'closed',
      owner: null
    });
    if (!useNativeCustomElementLifecycle) {
      // Monkey-patch on-demand, because `lwcRuntimeFlags.DISABLE_NATIVE_CUSTOM_ELEMENT_LIFECYCLE` may be set to
      // `true` lazily, after `@lwc/engine-dom` has finished initializing but before a component has rendered.
      monkeyPatchDomAPIs();
      ConnectingSlot.set(elm, connectRootElement);
      DisconnectingSlot.set(elm, disconnectRootElement);
    }
  };
  return createCustomElement(tagName, upgradeCallback, useNativeCustomElementLifecycle, isFormAssociated);
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
function clearNode(node) {
  const childNodes = renderer.getChildNodes(node);
  for (let i = childNodes.length - 1; i >= 0; i--) {
    renderer.remove(childNodes[i], node);
  }
}
/**
 * The internal `buildCustomElementConstructor`. Should not be accessible to external users!
 * @internal
 * @param Ctor LWC constructor to build
 * @returns A Web Component class
 */
function buildCustomElementConstructor(Ctor) {
  var _a;
  const HtmlPrototype = getComponentHtmlPrototype(Ctor);
  const {
    observedAttributes
  } = HtmlPrototype;
  const {
    attributeChangedCallback
  } = HtmlPrototype.prototype;
  return _a = class extends HTMLElement {
    constructor() {
      super();
      if (!isNull(this.shadowRoot)) {
        clearNode(this.shadowRoot);
      }
      // Compute renderMode/shadowMode in advance. This must be done before `createVM` because `createVM` may
      // mutate the element.
      const {
        shadowMode,
        renderMode
      } = computeShadowAndRenderMode(Ctor, renderer);
      // Native shadow components are allowed to have pre-existing `childNodes` before upgrade. This supports
      // use cases where a custom element has declaratively-defined slotted content, e.g.:
      // https://github.com/salesforce/lwc/issues/3639
      const isNativeShadow = renderMode === 1 /* RenderMode.Shadow */ && shadowMode === 0 /* ShadowMode.Native */;
      if (!isNativeShadow && this.childNodes.length > 0) {
        clearNode(this);
      }
      createVM(this, Ctor, renderer, {
        mode: 'open',
        owner: null,
        tagName: this.tagName
      });
    }
    connectedCallback() {
      connectRootElement(this);
    }
    disconnectedCallback() {
      disconnectRootElement(this);
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (!lwcRuntimeFlags.ENABLE_LEGACY_ATTRIBUTE_CHANGED_CALLBACK || this instanceof BaseBridgeElement) {
        // W-17420330
        attributeChangedCallback.call(this, name, oldValue, newValue);
      }
    }
    formAssociatedCallback(form) {
      runFormAssociatedCallback(this, form);
    }
    formDisabledCallback(disabled) {
      runFormDisabledCallback(this, disabled);
    }
    formResetCallback() {
      runFormResetCallback(this);
    }
    formStateRestoreCallback(state, reason) {
      runFormStateRestoreCallback(this, state, reason);
    }
    /*LWC compiler v9.7.2*/
  }, _a.observedAttributes = observedAttributes,
  // Note CustomElementConstructor is not upgraded by LWC and inherits directly from HTMLElement which means it calls the native
  // attachInternals API.
  _a.formAssociated = Boolean(Ctor.formAssociated), _a;
}

/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: MIT
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/MIT
 */
const ComponentConstructorToCustomElementConstructorMap = new Map();
function getCustomElementConstructor(Ctor) {
  if (Ctor === LightningElement) {
    throw new TypeError(`Invalid Constructor. LightningElement base class can't be claimed as a custom element.`);
  }
  let ce = ComponentConstructorToCustomElementConstructorMap.get(Ctor);
  if (isUndefined$1(ce)) {
    ce = buildCustomElementConstructor(Ctor);
    ComponentConstructorToCustomElementConstructorMap.set(Ctor, ce);
  }
  return ce;
}
/**
 * This static getter builds a Web Component class from a LWC constructor so it can be registered
 * as a new element via customElements.define() at any given time.
 * @example
 * import Foo from 'ns/foo';
 * customElements.define('x-foo', Foo.CustomElementConstructor);
 * const elm = document.createElement('x-foo');
 */
defineProperty(LightningElement, 'CustomElementConstructor', {
  get() {
    return getCustomElementConstructor(this);
  }
});
freeze(LightningElement);
seal(LightningElement.prototype);
/** version: 9.7.2 */

function stylesheet$f(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;--silica-accent: #0a84ff;}.demo" + shadowSelector + " {font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif;}.controls" + shadowSelector + " {display: flex;flex-wrap: wrap;justify-content: center;align-items: flex-end;gap: 14px 28px;margin-bottom: 16px;}.control" + shadowSelector + " {display: flex;flex-direction: column;align-items: center;gap: 6px;min-width: 0;max-width: 100%;}.control-label" + shadowSelector + " {font-size: 12px;font-weight: 700;letter-spacing: 0.04em;text-transform: uppercase;color: #2a2a33;padding: 3px 10px;border-radius: 999px;background: rgba(255, 255, 255, 0.78);box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);}.control-hint" + shadowSelector + " {font-weight: 500;letter-spacing: 0;text-transform: none;color: #5c5c68;margin-left: 4px;}.photo-row" + shadowSelector + " {display: flex;flex-wrap: wrap;align-items: center;justify-content: center;gap: 10px;margin: -4px 0 16px;}.photo-status" + shadowSelector + " {font-size: 13px;color: #2a2a33;padding: 4px 12px;border-radius: 999px;background: rgba(255, 255, 255, 0.78);max-width: 100%;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}.photo-input" + shadowSelector + " {display: none;}.grid" + shadowSelector + " {display: grid;grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));gap: 20px;}.grid-2" + shadowSelector + " {grid-template-columns: repeat(2, minmax(0, 1fr));}@media (max-width: 720px) {.grid-2" + shadowSelector + " {grid-template-columns: 1fr;}}.hero" + shadowSelector + " {grid-column: 1 / -1;}.eyebrow" + shadowSelector + " {margin: 0 0 6px;font-size: 12px;font-weight: 700;letter-spacing: 0.08em;text-transform: uppercase;opacity: 0.7;}.title" + shadowSelector + " {margin: 0 0 8px;font-size: 30px;line-height: 1.15;font-weight: 700;letter-spacing: -0.03em;}.card-title" + shadowSelector + " {margin: 0 0 12px;font-size: 17px;font-weight: 700;letter-spacing: -0.02em;}.body" + shadowSelector + " {margin: 0 0 16px;font-size: 15px;line-height: 1.5;opacity: 0.85;}.row" + shadowSelector + " {display: flex;flex-wrap: wrap;gap: 10px;}.stack" + shadowSelector + " {display: flex;flex-direction: column;align-items: flex-start;gap: 14px;}.hint" + shadowSelector + " {margin: 14px 0 0;font-size: 13px;opacity: 0.7;}.stat" + shadowSelector + " {font-size: 34px;font-weight: 700;letter-spacing: -0.03em;}.dock" + shadowSelector + " {display: flex;justify-content: center;margin-bottom: 22px;}.wide" + shadowSelector + " {grid-column: 1 / -1;}.form-grid" + shadowSelector + " {display: grid;grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));gap: 16px 18px;}.span-2" + shadowSelector + " {grid-column: 1 / -1;}.stack-wide" + shadowSelector + " {display: flex;flex-direction: column;gap: 18px;}.spaced" + shadowSelector + " {margin-top: 20px;}.submit-row" + shadowSelector + " {display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 12px;}.summary" + shadowSelector + " {margin: 0;font-size: 14px;opacity: 0.8;}.on-backdrop" + shadowSelector + " {padding: 0 6px;}.footer" + shadowSelector + " {display: flex;gap: 10px;}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$e = [stylesheet$f];

function stylesheet$e(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  return ".lg" + shadowSelector + " {--_lg-blur: var(--silica-blur, 16px);--_lg-saturate: var(--silica-saturate, 180%);--_lg-tint: var(--silica-tint, rgba(255, 255, 255, 0.14));--_lg-rim: var(--silica-rim, rgba(255, 255, 255, 0.65));--_lg-radius: var(--silica-radius, 24px);--_lg-shadow: var(\n --silica-shadow,\n 0 1px 2px rgba(15, 23, 42, 0.06),\n 0 10px 30px -6px rgba(15, 23, 42, 0.22)\n );--_lg-text: var(--silica-text, #0b0b0f);--_lg-accent: var(--silica-accent, #0a84ff);--_lg-glow: var(--silica-glow, rgba(255, 255, 255, 0.35));--_lg-x: 50%;--_lg-y: 0%;position: relative;isolation: auto;border-radius: var(--_lg-radius);box-shadow: var(--_lg-shadow);color: var(--_lg-text);font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );-webkit-font-smoothing: antialiased;overflow: hidden;transition:\n transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),\n box-shadow 0.3s ease;}.lg.lg--dark" + shadowSelector + " {--_lg-tint: var(--silica-tint, rgba(22, 22, 28, 0.32));--_lg-rim: var(--silica-rim, rgba(255, 255, 255, 0.35));--_lg-text: var(--silica-text, #ffffff);--_lg-glow: var(--silica-glow, rgba(255, 255, 255, 0.16));}.lg.lg--clear" + shadowSelector + " {--_lg-tint: var(--silica-clear-tint, rgba(255, 255, 255, 0.04));--_lg-blur: var(--silica-clear-blur, 4px);}.lg.lg--dark.lg--clear" + shadowSelector + " {--_lg-tint: var(--silica-clear-tint, rgba(0, 0, 0, 0.06));}.lg.lg--tinted" + shadowSelector + " {--_lg-tint: var(--silica-tinted-tint, color-mix(in srgb, var(--_lg-accent) 32%, transparent));--_lg-text: var(--silica-on-tinted, #ffffff);}.lg.lg--prominent" + shadowSelector + " {--_lg-tint: color-mix(in srgb, var(--_lg-accent) var(--silica-prominent-mix, 82%), transparent);--_lg-text: var(--silica-on-accent, #ffffff);--_lg-rim: rgba(255, 255, 255, 0.55);}.lg-blur" + shadowSelector + ",.lg-refract" + shadowSelector + ",.lg-tint" + shadowSelector + ",.lg-rim" + shadowSelector + " {position: absolute;inset: 0;border-radius: inherit;pointer-events: none;}.lg-blur" + shadowSelector + " {-webkit-backdrop-filter: blur(var(--_lg-blur)) saturate(var(--_lg-saturate));backdrop-filter: blur(var(--_lg-blur)) saturate(var(--_lg-saturate));}.lg-refract" + shadowSelector + " {display: none;}.lg-refract.lg-refract--on" + shadowSelector + " {display: block;opacity: var(--silica-liquid, 1);}.lg-tint" + shadowSelector + " {background:\n radial-gradient(\n 120% 80% at var(--_lg-x) var(--_lg-y),\n var(--_lg-glow) 0%,\n transparent 55%\n ),\n var(--_lg-tint);box-shadow: inset 0 0 0 1px var(--silica-border, transparent);transition: background 0.25s ease;}.lg-rim" + shadowSelector + " {padding: 1.25px;background:\n linear-gradient(\n 160deg,\n var(--_lg-rim) 0%,\n rgba(255, 255, 255, 0.08) 38%,\n rgba(255, 255, 255, 0) 55%,\n rgba(255, 255, 255, 0.18) 82%,\n var(--_lg-rim) 100%\n );-webkit-mask:\n linear-gradient(#000 0 0) content-box,\n linear-gradient(#000 0 0);-webkit-mask-composite: xor;mask:\n linear-gradient(#000 0 0) content-box exclude,\n linear-gradient(#000 0 0);box-shadow:\n inset 0 1px 1px rgba(255, 255, 255, 0.35),\n inset 0 -1px 1px rgba(0, 0, 0, 0.04);opacity: var(--silica-rim-opacity, 1);}.lg-content" + shadowSelector + " {position: relative;z-index: 1;}.lg-defs" + shadowSelector + " {position: absolute;width: 0;height: 0;overflow: hidden;pointer-events: none;}.lg--interactive" + shadowSelector + " {cursor: pointer;}.lg--interactive:hover" + shadowSelector + " {box-shadow:\n 0 1px 2px rgba(15, 23, 42, 0.08),\n 0 16px 40px -8px rgba(15, 23, 42, 0.3);}.lg--interactive:active" + shadowSelector + " {transform: scale(0.97);}.lg-focus:focus-visible" + shadowSelector + " {outline: 2px solid var(--silica-accent, #0a84ff);outline-offset: 3px;}@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {.lg" + shadowSelector + " {--_lg-tint: rgba(255, 255, 255, 0.82);}.lg.lg--dark" + shadowSelector + " {--_lg-tint: rgba(28, 28, 34, 0.86);}}@media (prefers-reduced-transparency: reduce) {.lg-blur" + shadowSelector + ", .lg-refract.lg-refract--on" + shadowSelector + " {display: none;}.lg" + shadowSelector + " {--_lg-tint: rgba(250, 250, 252, 0.96);}.lg.lg--dark" + shadowSelector + " {--_lg-tint: rgba(30, 30, 36, 0.96);}}@media (prefers-reduced-motion: reduce) {.lg" + shadowSelector + ", .lg-tint" + shadowSelector + " {transition: none;}.lg--interactive:active" + shadowSelector + " {transform: none;}}@media (forced-colors: active) {.lg" + shadowSelector + " {border: 1px solid CanvasText;background: Canvas;color: CanvasText;}.lg-blur" + shadowSelector + ", .lg-refract" + shadowSelector + ", .lg-tint" + shadowSelector + ", .lg-rim" + shadowSelector + " {display: none;}}";
  /*LWC compiler v9.7.2*/
}
var stylesheet0 = [stylesheet$e];

function stylesheet$d(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: inline-block;vertical-align: middle;max-width: 100%;}.lg.seg" + shadowSelector + " {max-width: 100%;--_lg-radius: 999px;--_lg-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 6px 18px -8px rgba(15, 23, 42, 0.25);}.seg-track" + shadowSelector + " {position: relative;display: flex;padding: 4px;box-sizing: border-box;max-width: 100%;overflow-x: auto;overscroll-behavior-x: contain;scrollbar-width: none;-webkit-overflow-scrolling: touch;}.seg-track" + shadowSelector + "::-webkit-scrollbar {display: none;}.lg.seg-thumb" + shadowSelector + " {--_lg-radius: 999px;--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.55));--_lg-shadow: 0 2px 8px rgba(15, 23, 42, 0.16);--silica-bezel: 10px;--silica-refraction: 18;position: absolute;top: 4px;bottom: 4px;left: 0;width: 0;z-index: 0;transition:\n transform 0.45s cubic-bezier(0.34, 1.4, 0.64, 1),\n width 0.3s ease;}.lg--dark" + shadowSelector + " .lg.seg-thumb" + shadowSelector + " {--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.16));}.seg-btn" + shadowSelector + " {position: relative;z-index: 1;appearance: none;border: 0;background: transparent;color: inherit;font: inherit;font-size: 14px;font-weight: 600;letter-spacing: -0.01em;padding: 8px 14px;flex: 1 0 auto;white-space: nowrap;border-radius: 999px;cursor: pointer;opacity: 0.72;transition: opacity 0.2s ease;}.seg-btn:hover" + shadowSelector + ",.seg-btn--on" + shadowSelector + " {opacity: 1;}@media (pointer: coarse) {.seg-btn" + shadowSelector + " {padding: 11px 16px;}}@media (prefers-reduced-motion: reduce) {.lg.seg-thumb" + shadowSelector + " {transition: none;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$d = [stylesheet0, stylesheet$d];

const $fragment1$d = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment2$c = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment3$a = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment4$9 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment5$7 = parseFragment`<span class="lg seg-thumb${0}" aria-hidden="true"${2}><span class="lg-blur${0}"${2}></span><span class="lg-refract${0}"${2}></span><span class="lg-tint${0}"${2}></span><span class="lg-rim${0}"${2}></span></span>`;
const $fragment6$6 = parseFragment`<button${"c0"} type="button" role="radio"${"a0:aria-checked"}${"a0:tabindex"}${"a0:data-value"}${2}>${"t1"}</button>`;
const stc0$e = {
  "lg-content": true,
  "seg-track": true
};
const stc1$c = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 14
};
function tmpl$e($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, st: api_static_fragment, b: api_bind, ti: api_tab_index, k: api_key, d: api_dynamic_text, sp: api_static_part, i: api_iterator, f: api_flatten, h: api_element} = $api;
  const {_m0, _m1, _m2} = $ctx;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.surfaceClass),
    key: 0
  }, [api_static_fragment($fragment1$d, 2), api_static_fragment($fragment2$c, 4), api_static_fragment($fragment3$a, 6), api_static_fragment($fragment4$9, 8), api_element("div", {
    classMap: stc0$e,
    attrs: {
      "role": "radiogroup",
      "aria-label": $cmp.label
    },
    key: 9,
    on: _m0 || ($ctx._m0 = {
      "keydown": api_bind($cmp.handleKeydown)
    })
  }, api_flatten([api_static_fragment($fragment5$7, 11), api_iterator($cmp.items, function (item) {
    return api_static_fragment($fragment6$6, api_key(13, item.value), [api_static_part(0, {
      on: _m2 || ($ctx._m2 = {
        "click": api_bind($cmp.handleClick)
      }),
      className: api_normalize_class_name(item.className),
      attrs: {
        "aria-checked": item.ariaChecked,
        "tabindex": api_tab_index(item.tabIndex),
        "data-value": item.value
      }
    }, null), api_static_part(1, null, api_dynamic_text(item.label))]);
  })]))]), api_element("div", stc1$c)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$e = registerTemplate(tmpl$e);
tmpl$e.stylesheets = [];
tmpl$e.stylesheetToken = "lwc-66eg5lnq3ru";
if (_implicitStylesheets$d) {
  tmpl$e.stylesheets.push.apply(tmpl$e.stylesheets, _implicitStylesheets$d);
}
freezeTemplate(tmpl$e);

/*
 * silicaUtils: feature detection, the lens displacement map, and the SilicaSurface
 * mixin that wires liquid refraction into any component using the .lg layer stack.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
let uidCounter = 0;

/** A document-unique id. The mixin creates the filter DOM itself, so LWC id-mangling never applies. */
function uid(prefix = 'lg') {
  uidCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${uidCounter}`;
}
let liquidSupport;
/**
 * True on Chromium (Chrome, Edge, Brave, Arc, Opera), the only engines that render
 * SVG filters in backdrop-filter. Safari and Firefox parse url() there but draw nothing.
 */
function isLiquidSupported() {
  if (liquidSupport !== undefined) return liquidSupport;
  liquidSupport = false;
  try {
    const nav = window.navigator;
    const brands = nav.userAgentData && nav.userAgentData.brands;
    // Lightning Web Security can hide userAgentData, so fall back to the UA string.
    // iOS browsers (CriOS, EdgiOS) are WebKit and never match "Chrome/".
    const isChromium = Array.isArray(brands) && brands.some(b => /Chromium/i.test(b.brand)) || /\bChrome\/\d+/.test(nav.userAgent || '');
    const hasBackdrop = window.CSS && window.CSS.supports && window.CSS.supports('backdrop-filter', 'blur(1px)');
    liquidSupport = Boolean(isChromium && hasBackdrop);
  } catch (e) {
    liquidSupport = false;
  }
  return liquidSupport;
}

/** The real focused element: document.activeElement stops at the outermost shadow host. */
function deepActiveElement() {
  let el = document.activeElement;
  while (el && el.shadowRoot && el.shadowRoot.activeElement) {
    el = el.shadowRoot.activeElement;
  }
  return el;
}
function prefersReducedTransparency() {
  try {
    return window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
  } catch (e) {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Lens displacement map                                               */
/* ------------------------------------------------------------------ */

const mapCache = new Map();
const MAX_MAP_DIM = 384; // generated at reduced resolution, scaled up by feImage

/**
 * Builds a displacement map (data URL) for a rounded rect of w×h with corner
 * radius r. Inside a band `bezel` px wide at the edge, each pixel is pushed
 * inward along the edge normal, stronger near the rim (a convex-lens falloff).
 * R encodes x displacement and G encodes y; 128 means no displacement.
 */
function lensMap(w, h, r, bezel) {
  w = Math.max(1, Math.round(w));
  h = Math.max(1, Math.round(h));
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  bezel = Math.max(1, Math.min(bezel, w / 2, h / 2));
  const key = `${w}x${h}r${Math.round(r)}b${Math.round(bezel)}`;
  const hit = mapCache.get(key);
  if (hit) return hit;
  const scale = Math.min(1, MAX_MAP_DIM / Math.max(w, h));
  const cw = Math.max(1, Math.round(w * scale));
  const ch = Math.max(1, Math.round(h * scale));
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const hw = w / 2;
  const hh = h / 2;
  const innerW = hw - r;
  const innerH = hh - r;
  for (let j = 0; j < ch; j++) {
    const py = (j + 0.5) / scale - hh;
    const ay = Math.abs(py);
    const sy = py < 0 ? -1 : 1;
    for (let i = 0; i < cw; i++) {
      const px = (i + 0.5) / scale - hw;
      const ax = Math.abs(px);
      const sx = px < 0 ? -1 : 1;

      // signed distance to the rounded rect (negative inside)
      const qx = ax - innerW;
      const qy = ay - innerH;
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const outside = Math.sqrt(ox * ox + oy * oy);
      const sd = outside + Math.min(Math.max(qx, qy), 0) - r;
      const depth = -sd; // distance from the edge, inward

      let dx = 0;
      let dy = 0;
      if (depth > 0 && depth < bezel) {
        // outward normal of the SDF
        let nx;
        let ny;
        if (qx > 0 && qy > 0) {
          nx = ox / (outside || 1);
          ny = oy / (outside || 1);
        } else if (qx > qy) {
          nx = 1;
          ny = 0;
        } else {
          nx = 0;
          ny = 1;
        }
        nx *= sx;
        ny *= sy;
        const t = 1 - depth / bezel; // 1 at the rim, 0 at the inner edge of the band
        const mag = t * t * (3 - 2 * t); // smoothstep, soft lens shoulder
        dx = -nx * mag; // push inward
        dy = -ny * mag;
      }
      const o = (j * cw + i) * 4;
      data[o] = Math.round(128 + dx * 127);
      data[o + 1] = Math.round(128 + dy * 127);
      data[o + 2] = 128;
      data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL('image/png');
  if (mapCache.size > 64) mapCache.clear();
  mapCache.set(key, url);
  return url;
}

/* ------------------------------------------------------------------ */
/* SVG filter construction                                             */
/* ------------------------------------------------------------------ */

function el$1(name, attrs) {
  const node = document.createElementNS(SVG_NS, name);
  Object.keys(attrs).forEach(k => node.setAttribute(k, String(attrs[k])));
  return node;
}
function buildFilter(id) {
  const filter = el$1('filter', {
    id,
    x: 0,
    y: 0,
    width: '100%',
    height: '100%',
    'color-interpolation-filters': 'sRGB'
  });
  const image = el$1('feImage', {
    x: 0,
    y: 0,
    width: 1,
    height: 1,
    preserveAspectRatio: 'none',
    result: 'lens'
  });
  const displace = el$1('feDisplacementMap', {
    in: 'SourceGraphic',
    in2: 'lens',
    scale: 0,
    xChannelSelector: 'R',
    yChannelSelector: 'G'
  });
  filter.appendChild(image);
  filter.appendChild(displace);
  return {
    filter,
    image,
    displace
  };
}
function readPx(style, prop, fallback) {
  const v = parseFloat(style.getPropertyValue(prop));
  return Number.isFinite(v) ? v : fallback;
}

/* ------------------------------------------------------------------ */
/* SilicaSurface mixin                                                  */
/* ------------------------------------------------------------------ */

/**
 * class MyThing extends SilicaSurface(LightningElement) { ... }
 *
 * Template contract:
 *  - one <div class="lg-defs" lwc:dom="manual"></div> somewhere in the template
 *  - each glass surface contains <span class="lg-refract"></span>
 *    (its parent element is the measured surface)
 *  - define `@api disableLiquid = false` in the subclass so consumers can opt out
 *
 * If the subclass defines renderedCallback / disconnectedCallback, it must call super.
 * Optional hook: onSilicaResize() runs when any observed surface changes size.
 */
const SilicaSurface = Base => registerDecorators(class extends Base {
  constructor(...args) {
    super(...args);
    this._lgStates = new Map();
    // refract element -> state
    this._lgObserver = void 0;
    this._lgSvg = void 0;
  }
  get liquidEnabled() {
    return !this.disableLiquid && isLiquidSupported() && !prefersReducedTransparency();
  }
  renderedCallback() {
    if (super.renderedCallback) super.renderedCallback();
    this._lgSync();
  }
  disconnectedCallback() {
    if (super.disconnectedCallback) super.disconnectedCallback();
    if (this._lgObserver) this._lgObserver.disconnect();
    this._lgObserver = undefined;
    this._lgStates.forEach(s => {
      clearTimeout(s.timer);
      s.filter.remove();
    });
    this._lgStates.clear();
  }

  /** Call after a surface's size changes in a way ResizeObserver can't see. */
  refreshGlass() {
    this._lgStates.forEach(s => this._lgUpdate(s, true));
  }
  _lgSync() {
    const refracts = Array.from(this.template.querySelectorAll('.lg-refract'));

    // drop state for refract layers that are no longer rendered
    this._lgStates.forEach((state, node) => {
      if (!refracts.includes(node)) {
        if (this._lgObserver) this._lgObserver.unobserve(state.surface);
        clearTimeout(state.timer);
        state.filter.remove();
        this._lgStates.delete(node);
      }
    });
    if (!this.liquidEnabled) {
      refracts.forEach(n => {
        n.classList.remove('lg-refract--on');
        n.style.backdropFilter = '';
      });
      return;
    }
    const defs = this.template.querySelector('.lg-defs');
    if (!defs) return;
    if (!this._lgSvg || !defs.contains(this._lgSvg)) {
      this._lgSvg = el$1('svg', {
        width: 0,
        height: 0,
        'aria-hidden': 'true',
        focusable: 'false'
      });
      this._lgSvg.style.position = 'absolute';
      defs.appendChild(this._lgSvg);
    }
    if (!this._lgObserver && typeof ResizeObserver !== 'undefined') {
      this._lgObserver = new ResizeObserver(() => {
        // subclasses can re-measure (e.g. move a sliding thumb) first
        if (typeof this.onSilicaResize === 'function') this.onSilicaResize();
        // Don't match entry.target against our nodes: Lightning Web Security
        // can hand back wrapped nodes, so identity checks fail. Updating every
        // surface is cheap because _lgUpdate skips unchanged sizes.
        this._lgStates.forEach(s => this._lgUpdate(s, false));
      });
    }
    refracts.forEach(node => {
      if (this._lgStates.has(node)) return;
      const surface = node.parentElement;
      const id = uid('lg-lens');
      const parts = buildFilter(id);
      this._lgSvg.appendChild(parts.filter);
      const state = {
        node,
        surface,
        id,
        ...parts,
        key: ''
      };
      this._lgStates.set(node, state);
      if (this._lgObserver) this._lgObserver.observe(surface);
      state.fresh = true;
    });

    // Re-check every surface on each render (sliding thumbs change size when the
    // selection changes). Unchanged sizes return early, so this is cheap.
    this._lgStates.forEach(state => {
      const force = state.fresh;
      state.fresh = false;
      this._lgUpdate(state, force);
    });
  }
  _lgUpdate(state, force) {
    try {
      this._lgApply(state, force);
    } catch (e) {
      // never let one surface break the others; blur still shows
      // eslint-disable-next-line no-console
      console.warn('[silica] refraction update failed', e);
    }
  }
  _lgApply(state, force) {
    const {
      surface,
      node,
      image,
      displace,
      id
    } = state;
    const w = surface.offsetWidth;
    const h = surface.offsetHeight;
    if (!w || !h) {
      // Not laid out yet (a hidden Lightning tab, a closed modal's slot).
      // Retry quickly for a few frames, then once a second while connected.
      // ResizeObserver alone isn't enough: under Lightning Web Security it
      // doesn't reliably reach us.
      state.retries = (state.retries || 0) + 1;
      if (!this._lgStates.has(node)) return;
      if (state.retries <= 30 && typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => this._lgUpdate(state, true));
      } else {
        clearTimeout(state.timer);
        state.timer = setTimeout(() => this._lgUpdate(state, true), 1000);
      }
      return;
    }
    state.retries = 0;
    const cs = window.getComputedStyle(surface);
    const radius = readPx(cs, 'border-top-left-radius', 0);
    const bezel = readPx(cs, '--silica-bezel', 22);
    // Themes turn refraction off with --silica-liquid: 0, handled purely in CSS
    // (opacity on the layer), so switching back on needs no re-render.
    const strength = readPx(cs, '--silica-refraction', 48);
    const key = `${w}|${h}|${radius}|${bezel}|${strength}`;
    if (!force && key === state.key) return;
    state.key = key;
    if (strength <= 0) {
      node.classList.remove('lg-refract--on');
      return;
    }
    const url = lensMap(w, h, radius, Math.min(bezel, Math.min(w, h) / 2));
    if (!url) return;
    image.setAttribute('href', url);
    image.setAttribute('width', w);
    image.setAttribute('height', h);
    // keep displacement proportional on small controls
    const scale = Math.min(strength, Math.min(w, h) * 0.9);
    displace.setAttribute('scale', scale);
    node.style.backdropFilter = `url(#${id})`;
    node.classList.add('lg-refract--on');
  }
  /*LWC compiler v9.7.2*/
}, {
  fields: ["_lgStates", "_lgObserver", "_lgSvg"]
});

/**
 * Moves a sliding indicator (thumb, lens) over the target button. The first
 * placement jumps straight there instead of animating in from the left edge.
 */
function placeIndicator(indicator, target) {
  if (!indicator) return;
  if (!target || !target.offsetWidth) {
    indicator.style.opacity = target ? '' : '0';
    return;
  }
  const first = !indicator.style.width;
  if (first) indicator.style.transition = 'none';
  indicator.style.opacity = '';
  indicator.style.width = `${target.offsetWidth}px`;
  indicator.style.transform = `translateX(${target.offsetLeft}px)`;
  if (first) {
    // flush styles, then restore the CSS transition for later moves
    // eslint-disable-next-line no-unused-expressions
    indicator.offsetWidth;
    requestAnimationFrame(() => {
      indicator.style.transition = '';
    });
  }
}

/**
 * Calls onWidth(width) whenever el's width changes (and once at the start).
 * Reads el.clientWidth instead of the ResizeObserver entry, because Lightning Web
 * Security wraps entry targets. Returns a function that stops observing.
 */
function observeWidth(el, onWidth) {
  if (!el) return () => {};
  let last = -1;
  const check = () => {
    const w = el.clientWidth;
    if (w !== last) {
      last = w;
      onWidth(w);
    }
  };
  check();
  // Lightning Web Security can swallow ResizeObserver callbacks, so window resizes
  // (rotation, browser resize) are watched as well; both just call check().
  window.addEventListener('resize', check);
  let ro;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(check);
    ro.observe(el);
  }
  return () => {
    window.removeEventListener('resize', check);
    if (ro) ro.disconnect();
  };
}

/* ------------------------------------------------------------------ */
/* Style-attribute sanitizers                                          */
/* ------------------------------------------------------------------ */

const CSS_LENGTH = /^(0|\d*\.?\d+(px|rem|em|vh|vw|dvh|svh|lvh|%)|auto|none)$/;

/**
 * A single CSS length (480px, 60vh, 100%, auto) or the fallback. Public @api values
 * go into style attributes, so anything else (e.g. "1px;background:url(...)") is
 * refused rather than escaped.
 */
function safeCssLength(value, fallback) {
  const v = String(value === undefined || value === null ? '' : value).trim();
  return CSS_LENGTH.test(v) ? v : fallback;
}

/**
 * A url("...") for a background image, or '' when the URL isn't allowed.
 * Allowed: https:, http:, same-origin paths (/resource/..., ./x) and data:image/...
 * Other schemes (javascript:, file:, ...) return ''.
 */
function safeCssUrl(value) {
  // Inside url("..."), only a quote, a backslash or a line break can end the
  // string; refuse those (and other control characters) instead of escaping them.
  const v = String(value === undefined || value === null ? '' : value).trim().replace(/ /g, '%20');
  // eslint-disable-next-line no-control-regex
  if (!v || /["\\\u0000-\u001f\u007f]/.test(v)) {
    return '';
  }
  const ok = /^https?:\/\//i.test(v) || /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/i.test(v) || /^(\/|\.\/|\.\.\/)/.test(v) || /^[a-z0-9_\-./]+$/i.test(v);
  return ok ? `url("${v}")` : '';
}

/** Tracks the pointer over a surface and sets --_lg-x / --_lg-y for the specular glow. */
function trackGlow(event) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--_lg-x', `${(event.clientX - rect.left) / rect.width * 100}%`);
  target.style.setProperty('--_lg-y', `${(event.clientY - rect.top) / rect.height * 100}%`);
}
function resetGlow(event) {
  const target = event.currentTarget;
  target.style.removeProperty('--_lg-x');
  target.style.removeProperty('--_lg-y');
}

/**
 * Segmented control with a sliding glass thumb.
 * options: [{ label, value }]. Fires `change` with detail { value }.
 * Keyboard: arrow keys, Home and End move the selection.
 */
class SilicaSegmentedControl extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    /** Accessible name for the group. */
    this.label = void 0;
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    this._options = [];
    this._value = void 0;
  }
  get options() {
    return this._options;
  }
  set options(v) {
    this._options = Array.isArray(v) ? v : [];
  }
  get value() {
    return this._value !== undefined ? this._value : this._options[0] && this._options[0].value;
  }
  set value(v) {
    this._value = v;
  }
  get surfaceClass() {
    return `lg seg${this.tone === 'dark' ? ' lg--dark' : ''}`;
  }
  get items() {
    const current = String(this.value);
    return this._options.map(o => {
      const selected = String(o.value) === current;
      return {
        label: o.label,
        value: String(o.value),
        ariaChecked: selected ? 'true' : 'false',
        tabIndex: selected ? '0' : '-1',
        className: `seg-btn lg-focus${selected ? ' seg-btn--on' : ''}`
      };
    });
  }
  renderedCallback() {
    this._placeThumb();
    super.renderedCallback();
  }
  onSilicaResize() {
    this._placeThumb();
  }
  _placeThumb() {
    const on = this.template.querySelector('.seg-btn--on');
    placeIndicator(this.template.querySelector('.seg-thumb'), on);
    this._revealSelected(on);
  }

  // when the track scrolls, keep the selected option in view (without moving the page)
  _revealSelected(btn) {
    const track = this.template.querySelector('.seg-track');
    if (!btn || !track || track.scrollWidth <= track.clientWidth) return;
    const left = btn.offsetLeft;
    const right = left + btn.offsetWidth;
    if (left < track.scrollLeft) track.scrollLeft = left - 4;else if (right > track.scrollLeft + track.clientWidth) track.scrollLeft = right - track.clientWidth + 4;
  }
  _select(value, focus) {
    if (String(value) === String(this.value)) return;
    this._value = value;
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        value
      }
    }));
    if (focus) {
      // focus the newly selected button once it has re-rendered
      Promise.resolve().then(() => {
        const btn = this.template.querySelector('.seg-btn--on');
        if (btn) btn.focus();
      });
    }
  }
  _originalValue(str) {
    const match = this._options.find(o => String(o.value) === str);
    return match ? match.value : str;
  }
  handleClick(event) {
    this._select(this._originalValue(event.currentTarget.dataset.value), false);
  }
  handleKeydown(event) {
    const n = this._options.length;
    if (!n) return;
    const idx = Math.max(0, this._options.findIndex(o => String(o.value) === String(this.value)));
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (idx + 1) % n;else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (idx - 1 + n) % n;else if (event.key === 'Home') next = 0;else if (event.key === 'End') next = n - 1;
    if (next === null) return;
    event.preventDefault();
    this._select(this._options[next].value, true);
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaSegmentedControl, {
  publicProps: {
    label: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    options: {
      config: 3
    },
    value: {
      config: 3
    }
  },
  fields: ["_options", "_value"]
});
const __lwc_component_class_internal$e = registerComponent(SilicaSegmentedControl, {
  tmpl: _tmpl$e,
  sel: "c-silica-segmented-control",
  apiVersion: 66
});

function stylesheet$c(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: inline-block;vertical-align: middle;}.lg.btn" + shadowSelector + " {--_lg-radius: 999px;--_lg-shadow: var(\n --silica-button-shadow,\n 0 1px 2px rgba(15, 23, 42, 0.08),\n 0 6px 18px -6px rgba(15, 23, 42, 0.28)\n );appearance: none;border: 0;margin: 0;padding: 0;background: transparent;font: inherit;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );font-weight: 600;letter-spacing: -0.01em;line-height: 1;display: inline-flex;width: 100%;}.btn-content" + shadowSelector + " {display: inline-flex;align-items: center;justify-content: center;gap: 8px;width: 100%;white-space: nowrap;}.btn--small" + shadowSelector + " .btn-content" + shadowSelector + " {padding: 8px 14px;font-size: 13px;}.btn--medium" + shadowSelector + " .btn-content" + shadowSelector + " {padding: 11px 20px;font-size: 15px;}.btn--large" + shadowSelector + " .btn-content" + shadowSelector + " {padding: 15px 28px;font-size: 17px;}.lg.btn:active" + shadowSelector + " {transform: scale(0.94);}.lg.btn:disabled" + shadowSelector + " {cursor: not-allowed;transform: none;box-shadow: none;color: color-mix(in srgb, var(--_lg-text) 45%, transparent);}.lg.btn:disabled" + shadowSelector + " .lg-tint" + shadowSelector + " {background: var(--_lg-tint);}@media (prefers-reduced-motion: reduce) {.lg.btn:active" + shadowSelector + " {transform: none;}}@media (pointer: coarse) {.btn--small" + shadowSelector + " .btn-content" + shadowSelector + " {padding: 11px 16px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$c = [stylesheet0, stylesheet$c];

const $fragment1$c = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment2$b = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment3$9 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment4$8 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment5$6 = parseFragment`<span${3}>${"t1"}</span>`;
const stc0$d = {
  classMap: {
    "lg-content": true,
    "btn-content": true
  },
  key: 9
};
const stc1$b = {
  key: 10
};
const stc2$8 = [];
const stc3$6 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 14
};
function tmpl$d($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, b: api_bind, st: api_static_fragment, s: api_slot, d: api_dynamic_text, sp: api_static_part, fr: api_fragment, h: api_element} = $api;
  const {_m0} = $ctx;
  return [api_element("button", {
    className: api_normalize_class_name($cmp.surfaceClass),
    attrs: {
      "type": $cmp.buttonType,
      "disabled": $cmp.disabled ? "" : null,
      "aria-label": $cmp.ariaLabel
    },
    key: 0,
    on: _m0 || ($ctx._m0 = {
      "pointermove": api_bind($cmp.handleMove),
      "pointerleave": api_bind($cmp.handleLeave)
    })
  }, [api_static_fragment($fragment1$c, 2), api_static_fragment($fragment2$b, 4), api_static_fragment($fragment3$9, 6), api_static_fragment($fragment4$8, 8), api_element("span", stc0$d, [api_slot("", stc1$b, stc2$8, $slotset), $cmp.label ? api_fragment(11, [api_static_fragment($fragment5$6, 13, [api_static_part(1, null, api_dynamic_text($cmp.label))])], 0) : null])]), api_element("div", stc3$6)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$d = registerTemplate(tmpl$d);
tmpl$d.slots = [""];
tmpl$d.stylesheets = [];
tmpl$d.stylesheetToken = "lwc-1aqruptb63";
if (_implicitStylesheets$c) {
  tmpl$d.stylesheets.push.apply(tmpl$d.stylesheets, _implicitStylesheets$c);
}
freezeTemplate(tmpl$d);

const VARIANTS$1 = new Set(['glass', 'prominent', 'tinted']);
const SIZES = new Set(['small', 'medium', 'large']);

/**
 * Glass pill button. Listen for the normal `click` event on <c-silica-button>.
 * Note: a button inside shadow DOM does not submit a <form> outside it.
 */
class SilicaButton extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    /** glass | prominent | tinted */
    this.variant = 'glass';
    /** small | medium | large */
    this.size = 'medium';
    /** light | dark */
    this.tone = 'light';
    this.disabled = false;
    /** button | submit | reset */
    this.type = 'button';
    /** Accessible name when the button only contains an icon. */
    this.ariaLabel = void 0;
    this.disableLiquid = false;
  }
  get buttonType() {
    return ['submit', 'reset'].includes(this.type) ? this.type : 'button';
  }
  get surfaceClass() {
    const v = VARIANTS$1.has(this.variant) ? this.variant : 'glass';
    const s = SIZES.has(this.size) ? this.size : 'medium';
    let cls = `lg lg--interactive lg-focus btn btn--${s}`;
    if (v !== 'glass') cls += ` lg--${v}`;
    if (this.tone === 'dark') cls += ' lg--dark';
    return cls;
  }

  /** Programmatic focus, like a native button. */
  focus() {
    const b = this.template.querySelector('button');
    if (b) b.focus();
  }
  handleMove(event) {
    trackGlow(event);
  }
  handleLeave(event) {
    resetGlow(event);
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaButton, {
  publicProps: {
    label: {
      config: 0
    },
    variant: {
      config: 0
    },
    size: {
      config: 0
    },
    tone: {
      config: 0
    },
    disabled: {
      config: 0
    },
    type: {
      config: 0
    },
    ariaLabel: {
      config: 0
    },
    disableLiquid: {
      config: 0
    }
  },
  publicMethods: ["focus"]
});
const __lwc_component_class_internal$d = registerComponent(SilicaButton, {
  tmpl: _tmpl$d,
  sel: "c-silica-button",
  apiVersion: 66
});

function stylesheet$b(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: inline-block;max-width: 100%;}.lg.bar" + shadowSelector + " {--_lg-radius: 999px;max-width: 100%;}.tabs" + shadowSelector + " {position: relative;display: inline-flex;max-width: 100%;box-sizing: border-box;padding: 6px;gap: 2px;overflow-x: auto;scrollbar-width: none;overscroll-behavior-x: contain;}.tabs" + shadowSelector + "::-webkit-scrollbar {display: none;}.lg.tab-lens" + shadowSelector + " {--_lg-radius: 999px;--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.3));--_lg-shadow: 0 2px 10px rgba(15, 23, 42, 0.14);--silica-bezel: 14px;--silica-refraction: 26;position: absolute;top: 6px;bottom: 6px;left: 0;width: 0;transition:\n transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1),\n width 0.3s ease;}.lg--dark" + shadowSelector + " .lg.tab-lens" + shadowSelector + " {--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.12));}.tab" + shadowSelector + " {position: relative;z-index: 1;appearance: none;border: 0;background: transparent;color: inherit;font: inherit;cursor: pointer;display: inline-flex;flex-direction: column;align-items: center;justify-content: center;gap: 3px;flex: 0 0 auto;min-width: 72px;padding: 8px 14px;border-radius: 999px;opacity: 0.7;transition:\n opacity 0.2s ease,\n color 0.2s ease;}.tab:hover" + shadowSelector + " {opacity: 1;}.tab--on" + shadowSelector + " {opacity: 1;color: var(--silica-accent, #0a84ff);}.lg--dark" + shadowSelector + " .tab--on" + shadowSelector + " {color: var(--silica-accent, #64d2ff);}.tab-icon" + shadowSelector + " {font-size: 20px;line-height: 1;}.tab-label" + shadowSelector + " {font-size: 11px;font-weight: 600;letter-spacing: 0.01em;}@media (prefers-reduced-motion: reduce) {.lg.tab-lens" + shadowSelector + " {transition: none;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$b = [stylesheet0, stylesheet$b];

const $fragment1$b = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment2$a = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment3$8 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment4$7 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment5$5 = parseFragment`<span class="lg tab-lens${0}" aria-hidden="true"${2}><span class="lg-blur${0}"${2}></span><span class="lg-refract${0}"${2}></span><span class="lg-tint${0}"${2}></span><span class="lg-rim${0}"${2}></span></span>`;
const $fragment6$5 = parseFragment`<span class="tab-icon${0}" aria-hidden="true"${2}>${"t1"}</span>`;
const $fragment7$5 = parseFragment`<span class="tab-label${0}"${2}>${"t1"}</span>`;
const stc0$c = {
  "lg-content": true,
  "tabs": true
};
const stc1$a = {
  "role": "tablist"
};
const stc2$7 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 18
};
function tmpl$c($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, st: api_static_fragment, b: api_bind, ti: api_tab_index, k: api_key, d: api_dynamic_text, sp: api_static_part, fr: api_fragment, h: api_element, i: api_iterator, f: api_flatten} = $api;
  const {_m0, _m1} = $ctx;
  return [api_element("nav", {
    className: api_normalize_class_name($cmp.surfaceClass),
    attrs: {
      "aria-label": $cmp.label
    },
    key: 0
  }, [api_static_fragment($fragment1$b, 2), api_static_fragment($fragment2$a, 4), api_static_fragment($fragment3$8, 6), api_static_fragment($fragment4$7, 8), api_element("div", {
    classMap: stc0$c,
    attrs: stc1$a,
    key: 9,
    on: _m0 || ($ctx._m0 = {
      "keydown": api_bind($cmp.handleKeydown)
    })
  }, api_flatten([api_static_fragment($fragment5$5, 11), api_iterator($cmp.tabs, function (tab) {
    return api_element("button", {
      className: api_normalize_class_name(tab.className),
      attrs: {
        "type": "button",
        "role": "tab",
        "aria-selected": tab.ariaSelected,
        "tabindex": api_tab_index(tab.tabIndex),
        "data-value": tab.value
      },
      key: api_key(12, tab.value),
      on: _m1 || ($ctx._m1 = {
        "click": api_bind($cmp.handleClick)
      })
    }, [tab.icon ? api_fragment(13, [api_static_fragment($fragment6$5, 15, [api_static_part(1, null, api_dynamic_text(tab.icon))])], 0) : null, api_static_fragment($fragment7$5, 17, [api_static_part(1, null, api_dynamic_text(tab.label))])]);
  })]))]), api_element("div", stc2$7)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$c = registerTemplate(tmpl$c);
tmpl$c.stylesheets = [];
tmpl$c.stylesheetToken = "lwc-3dgl31ceabr";
if (_implicitStylesheets$b) {
  tmpl$c.stylesheets.push.apply(tmpl$c.stylesheets, _implicitStylesheets$b);
}
freezeTemplate(tmpl$c);

/**
 * Floating glass tab bar with a sliding lens.
 * items: [{ label, value, icon }]  (icon is a short text glyph or emoji)
 * Fires `select` with detail { value }.
 */
class SilicaTabBar extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    /** Accessible name for the navigation landmark. */
    this.label = 'Tabs';
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    this._items = [];
    this._value = void 0;
  }
  get items() {
    return this._items;
  }
  set items(v) {
    this._items = Array.isArray(v) ? v : [];
  }
  get value() {
    return this._value !== undefined ? this._value : this._items[0] && this._items[0].value;
  }
  set value(v) {
    this._value = v;
  }
  get surfaceClass() {
    return `lg bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
  }
  get tabs() {
    const current = String(this.value);
    return this._items.map(t => {
      const selected = String(t.value) === current;
      return {
        label: t.label,
        icon: t.icon,
        value: String(t.value),
        ariaSelected: selected ? 'true' : 'false',
        tabIndex: selected ? '0' : '-1',
        className: `tab lg-focus${selected ? ' tab--on' : ''}`
      };
    });
  }
  renderedCallback() {
    this._placeLens();
    super.renderedCallback();
  }
  onSilicaResize() {
    this._placeLens();
  }
  _placeLens() {
    placeIndicator(this.template.querySelector('.tab-lens'), this.template.querySelector('.tab--on'));
  }
  _select(value, focus) {
    if (String(value) === String(this.value)) return;
    this._value = value;
    this.dispatchEvent(new CustomEvent('select', {
      detail: {
        value
      }
    }));
    if (focus) {
      Promise.resolve().then(() => {
        const btn = this.template.querySelector('.tab--on');
        if (btn) btn.focus();
      });
    }
  }
  _originalValue(str) {
    const match = this._items.find(t => String(t.value) === str);
    return match ? match.value : str;
  }
  handleClick(event) {
    this._select(this._originalValue(event.currentTarget.dataset.value), false);
  }
  handleKeydown(event) {
    const n = this._items.length;
    if (!n) return;
    const idx = Math.max(0, this._items.findIndex(t => String(t.value) === String(this.value)));
    let next = null;
    if (event.key === 'ArrowRight') next = (idx + 1) % n;else if (event.key === 'ArrowLeft') next = (idx - 1 + n) % n;else if (event.key === 'Home') next = 0;else if (event.key === 'End') next = n - 1;
    if (next === null) return;
    event.preventDefault();
    this._select(this._items[next].value, true);
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaTabBar, {
  publicProps: {
    label: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    items: {
      config: 3
    },
    value: {
      config: 3
    }
  },
  fields: ["_items", "_value"]
});
const __lwc_component_class_internal$c = registerComponent(SilicaTabBar, {
  tmpl: _tmpl$c,
  sel: "c-silica-tab-bar",
  apiVersion: 66
});

function stylesheet$a(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.panel" + shadowSelector + " {height: 100%;box-sizing: border-box;}.panel--pad-none" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 0;}.panel--pad-small" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 12px;}.panel--pad-medium" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 20px;}.panel--pad-large" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 32px;}@media (max-width: 480px) {.panel--pad-medium" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 16px;}.panel--pad-large" + shadowSelector + " .lg-content" + shadowSelector + " {padding: 20px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$a = [stylesheet0, stylesheet$a];

const $fragment1$a = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment2$9 = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment3$7 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment4$6 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const stc0$b = {
  classMap: {
    "lg-content": true
  },
  key: 9
};
const stc1$9 = {
  key: 10
};
const stc2$6 = [];
const stc3$5 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 11
};
function tmpl$b($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, b: api_bind, st: api_static_fragment, s: api_slot, h: api_element} = $api;
  const {_m0} = $ctx;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.surfaceClass),
    key: 0,
    on: _m0 || ($ctx._m0 = {
      "pointermove": api_bind($cmp.handleMove),
      "pointerleave": api_bind($cmp.handleLeave)
    })
  }, [api_static_fragment($fragment1$a, 2), api_static_fragment($fragment2$9, 4), api_static_fragment($fragment3$7, 6), api_static_fragment($fragment4$6, 8), api_element("div", stc0$b, [api_slot("", stc1$9, stc2$6, $slotset)])]), api_element("div", stc3$5)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$b = registerTemplate(tmpl$b);
tmpl$b.slots = [""];
tmpl$b.stylesheets = [];
tmpl$b.stylesheetToken = "lwc-29evq6lug4v";
if (_implicitStylesheets$a) {
  tmpl$b.stylesheets.push.apply(tmpl$b.stylesheets, _implicitStylesheets$a);
}
freezeTemplate(tmpl$b);

const VARIANTS = new Set(['regular', 'clear', 'tinted']);
const PADDINGS = new Set(['none', 'small', 'medium', 'large']);
class SilicaPanel extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    /** regular | clear | tinted */
    this.variant = 'regular';
    /** light | dark */
    this.tone = 'light';
    /** none | small | medium | large */
    this.padding = 'medium';
    /** Hover lift, press squish and a pointer-following highlight. */
    this.interactive = false;
    /** Turn off edge refraction and use blur only. */
    this.disableLiquid = false;
  }
  get surfaceClass() {
    const v = VARIANTS.has(this.variant) ? this.variant : 'regular';
    const p = PADDINGS.has(this.padding) ? this.padding : 'medium';
    let cls = `lg panel panel--pad-${p}`;
    if (v !== 'regular') cls += ` lg--${v}`;
    if (this.tone === 'dark') cls += ' lg--dark';
    if (this.interactive) cls += ' lg--interactive';
    return cls;
  }
  handleMove(event) {
    if (this.interactive) trackGlow(event);
  }
  handleLeave(event) {
    if (this.interactive) resetGlow(event);
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaPanel, {
  publicProps: {
    variant: {
      config: 0
    },
    tone: {
      config: 0
    },
    padding: {
      config: 0
    },
    interactive: {
      config: 0
    },
    disableLiquid: {
      config: 0
    }
  }
});
const __lwc_component_class_internal$b = registerComponent(SilicaPanel, {
  tmpl: _tmpl$b,
  sel: "c-silica-panel",
  apiVersion: 66
});

function stylesheet$9(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: inline-block;vertical-align: middle;}.toggle" + shadowSelector + " {display: inline-flex;align-items: center;gap: 10px;cursor: pointer;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );font-size: 15px;color: var(--silica-text, #0b0b0f);}.toggle--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.track" + shadowSelector + " {position: relative;width: 62px;height: 30px;padding: 0;border: 0;border-radius: 999px;cursor: inherit;background: var(--silica-control-track, rgba(120, 120, 128, 0.28));box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12);transition: background 0.3s ease;}.toggle--dark" + shadowSelector + " .track" + shadowSelector + " {background: var(--silica-control-track, rgba(120, 120, 128, 0.42));}.toggle--on" + shadowSelector + " .track" + shadowSelector + " {background: var(--silica-accent, #34c759);}.lg.thumb" + shadowSelector + " {--_lg-radius: 999px;--_lg-tint: var(--silica-knob-tint, rgba(255, 255, 255, 0.72));--_lg-shadow: 0 2px 6px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);--silica-bezel: 8px;--silica-refraction: 14;position: absolute;top: 2px;left: 2px;width: 38px;height: 26px;display: block;transition:\n transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1),\n width 0.2s ease;}.toggle--on" + shadowSelector + " .lg.thumb" + shadowSelector + " {transform: translateX(20px);}.track:active" + shadowSelector + " .lg.thumb" + shadowSelector + " {--_lg-tint: rgba(255, 255, 255, 0.12);--_lg-blur: 0px;}.toggle--disabled" + shadowSelector + " {cursor: not-allowed;opacity: 0.5;}@media (prefers-reduced-motion: reduce) {.lg.thumb" + shadowSelector + " {transition: none;}}@media (pointer: coarse) {.toggle" + shadowSelector + " {min-height: 44px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$9 = [stylesheet0, stylesheet$9];

const $fragment1$9 = parseFragment`<button class="track lg-focus${0}" type="button" role="switch"${"a0:aria-checked"}${"a0:aria-label"}${"a0:disabled"}${2}><span class="lg thumb${0}"${2}><span class="lg-blur${0}"${2}></span><span class="lg-refract${0}"${2}></span><span class="lg-tint${0}"${2}></span><span class="lg-rim${0}"${2}></span></span></button>`;
const $fragment2$8 = parseFragment`<span class="toggle-label${0}" aria-hidden="true"${2}>${"t1"}</span>`;
const stc0$a = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 6
};
function tmpl$a($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, b: api_bind, sp: api_static_part, st: api_static_fragment, d: api_dynamic_text, fr: api_fragment, h: api_element} = $api;
  const {_m0, _m1} = $ctx;
  return [api_element("label", {
    className: api_normalize_class_name($cmp.rootClass),
    key: 0
  }, [api_static_fragment($fragment1$9, 2, [api_static_part(0, {
    on: _m1 || ($ctx._m1 = {
      "click": api_bind($cmp.handleClick)
    }),
    attrs: {
      "aria-checked": $cmp.ariaChecked,
      "aria-label": $cmp.label,
      "disabled": $cmp.disabled ? "" : null
    }
  }, null)]), $cmp.label ? api_fragment(3, [api_static_fragment($fragment2$8, 5, [api_static_part(1, null, api_dynamic_text($cmp.label))])], 0) : null]), api_element("div", stc0$a)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$a = registerTemplate(tmpl$a);
tmpl$a.stylesheets = [];
tmpl$a.stylesheetToken = "lwc-73s6gktfdvb";
if (_implicitStylesheets$9) {
  tmpl$a.stylesheets.push.apply(tmpl$a.stylesheets, _implicitStylesheets$9);
}
freezeTemplate(tmpl$a);

/** Glass switch. Fires `change` with detail { checked }. */
class SilicaToggle extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    this.disabled = false;
    /** light | dark: colour of the label text and the off track */
    this.tone = 'light';
    this.disableLiquid = false;
    this._checked = false;
  }
  get checked() {
    return this._checked;
  }
  set checked(value) {
    this._checked = Boolean(value);
  }
  get ariaChecked() {
    return this._checked ? 'true' : 'false';
  }
  get rootClass() {
    let cls = 'toggle';
    if (this._checked) cls += ' toggle--on';
    if (this.disabled) cls += ' toggle--disabled';
    if (this.tone === 'dark') cls += ' toggle--dark';
    return cls;
  }
  handleClick(event) {
    // the click would otherwise also reach the wrapping <label>
    event.preventDefault();
    if (this.disabled) return;
    this._checked = !this._checked;
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        checked: this._checked
      }
    }));
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaToggle, {
  publicProps: {
    label: {
      config: 0
    },
    disabled: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    checked: {
      config: 3
    }
  },
  fields: ["_checked"]
});
const __lwc_component_class_internal$a = registerComponent(SilicaToggle, {
  tmpl: _tmpl$a,
  sel: "c-silica-toggle",
  apiVersion: 66
});

function stylesheet$8(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.in" + shadowSelector + " {display: flex;flex-direction: column;gap: 6px;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );color: var(--silica-text, #0b0b0f);}.in--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.in-label" + shadowSelector + " {font-size: 13px;font-weight: 600;letter-spacing: -0.005em;}.in-req" + shadowSelector + " {color: var(--silica-error, #ff3b30);}.lg.in-field" + shadowSelector + " {--_lg-radius: var(--silica-field-radius, 14px);--_lg-tint: var(--silica-field-tint, rgba(255, 255, 255, 0.3));--_lg-shadow: 0 1px 2px rgba(15, 23, 42, 0.05), 0 4px 14px -6px rgba(15, 23, 42, 0.2);--silica-bezel: 10px;--silica-refraction: 18;display: block;cursor: text;transition: box-shadow 0.2s ease;}.lg.lg--dark.in-field" + shadowSelector + " {--_lg-tint: var(--silica-field-tint, rgba(0, 0, 0, 0.18));}.lg.in-field:focus-within" + shadowSelector + " {--_lg-tint: var(--silica-field-tint-focus, rgba(255, 255, 255, 0.5));box-shadow:\n 0 0 0 3px color-mix(in srgb, var(--silica-accent, #0a84ff) 35%, transparent),\n 0 4px 14px -6px rgba(15, 23, 42, 0.2);}.lg.lg--dark.in-field:focus-within" + shadowSelector + " {--_lg-tint: var(--silica-field-tint-focus, rgba(0, 0, 0, 0.28));}.in--invalid" + shadowSelector + " .lg.in-field" + shadowSelector + " {box-shadow:\n 0 0 0 2px color-mix(in srgb, var(--silica-error, #ff3b30) 70%, transparent),\n 0 4px 14px -6px rgba(15, 23, 42, 0.2);}.in-content" + shadowSelector + " {display: flex;align-items: center;gap: 8px;padding: 0 14px;}.in-field--area" + shadowSelector + " .in-content" + shadowSelector + " {align-items: flex-start;}.in-icon" + shadowSelector + " {flex: none;opacity: 0.55;}.in-control" + shadowSelector + " {flex: 1;min-width: 0;border: 0;outline: 0;background: transparent;color: inherit;font: inherit;font-size: 15px;padding: 11px 0;-webkit-appearance: none;appearance: none;}.in-control" + shadowSelector + "::placeholder {color: currentColor;opacity: 0.45;}.in-control" + shadowSelector + "::-webkit-search-cancel-button {-webkit-appearance: none;}.in-area" + shadowSelector + " {resize: vertical;min-height: 64px;line-height: 1.45;}.in-msg" + shadowSelector + " {font-size: 12px;opacity: 0.7;min-height: 0;}.in-msg--empty" + shadowSelector + " {display: none;}.in-msg--error" + shadowSelector + " {opacity: 1;color: var(--silica-error, #d70015);font-weight: 500;}.in--dark" + shadowSelector + " .in-msg--error" + shadowSelector + " {color: var(--silica-error, #ff6961);}.in--disabled" + shadowSelector + " {opacity: 0.55;}.in--disabled" + shadowSelector + " .lg.in-field" + shadowSelector + " {cursor: not-allowed;}@media (pointer: coarse) {.in-control" + shadowSelector + " {font-size: 16px;}.in-control:not(.in-area)" + shadowSelector + " {min-height: 44px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$8 = [stylesheet0, stylesheet$8];

const $fragment1$8 = parseFragment`<span class="in-req${0}" aria-hidden="true"${2}> *</span>`;
const $fragment2$7 = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment3$6 = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment4$5 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment5$4 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment6$4 = parseFragment`<svg class="in-icon${0}" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"${2}><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"${3}/><path d="M20 20l-4.2-4.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"${3}/></svg>`;
const $fragment7$4 = parseFragment`<textarea class="in-control in-area${0}"${"a0:name"}${"a0:value"}${"a0:placeholder"}${"a0:rows"}${"a0:required"}${"a0:disabled"}${"a0:readonly"}${"a0:maxlength"}${"a0:aria-invalid"}${"a0:aria-describedby"}${2}></textarea>`;
const $fragment8$4 = parseFragment`<span${"a0:id"}${"c0"}${2}>${"t1"}</span>`;
const stc0$9 = {
  classMap: {
    "in-label": true
  },
  key: 2
};
const stc1$8 = {
  classMap: {
    "lg-content": true,
    "in-content": true
  },
  key: 15
};
const stc2$5 = {
  "in-control": true
};
const stc3$4 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 25
};
function tmpl$9($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, d: api_dynamic_text, t: api_text, st: api_static_fragment, fr: api_fragment, h: api_element, gid: api_scoped_id, b: api_bind, sp: api_static_part} = $api;
  const {_m0, _m1, _m2} = $ctx;
  return [api_element("label", {
    className: api_normalize_class_name($cmp.rootClass),
    key: 0
  }, [$cmp.label ? api_fragment(1, [api_element("span", stc0$9, [api_text(api_dynamic_text($cmp.label)), $cmp.required ? api_fragment(3, [api_static_fragment($fragment1$8, 5)], 0) : null])], 0) : null, api_element("span", {
    className: api_normalize_class_name($cmp.fieldClass),
    key: 6
  }, [api_static_fragment($fragment2$7, 8), api_static_fragment($fragment3$6, 10), api_static_fragment($fragment4$5, 12), api_static_fragment($fragment5$4, 14), api_element("span", stc1$8, [$cmp.isSearch ? api_fragment(16, [api_static_fragment($fragment6$4, 18)], 0) : null, $cmp.isTextarea ? api_fragment(19, [api_static_fragment($fragment7$4, 21, [api_static_part(0, {
    on: _m1 || ($ctx._m1 = {
      "input": api_bind($cmp.handleInput),
      "blur": api_bind($cmp.handleBlur)
    }),
    attrs: {
      "name": $cmp.name,
      "value": $cmp.value,
      "placeholder": $cmp.placeholder,
      "rows": $cmp.rows,
      "required": $cmp.required ? "" : null,
      "disabled": $cmp.disabled ? "" : null,
      "readonly": $cmp.readOnly ? "" : null,
      "maxlength": $cmp.maxLength,
      "aria-invalid": $cmp.ariaInvalid,
      "aria-describedby": api_scoped_id("in-msg")
    }
  }, null)])], 0) : api_fragment(19, [api_element("input", {
    classMap: stc2$5,
    attrs: {
      "type": $cmp.inputType,
      "name": $cmp.name,
      "placeholder": $cmp.placeholder,
      "required": $cmp.required ? "" : null,
      "disabled": $cmp.disabled ? "" : null,
      "readonly": $cmp.readOnly ? "" : null,
      "maxlength": $cmp.maxLength,
      "min": $cmp.min,
      "max": $cmp.max,
      "step": $cmp.step,
      "pattern": $cmp.pattern,
      "autocomplete": $cmp.autocomplete,
      "aria-invalid": $cmp.ariaInvalid,
      "aria-describedby": api_scoped_id("in-msg")
    },
    props: {
      "value": $cmp.value
    },
    key: 22,
    on: _m2 || ($ctx._m2 = {
      "input": api_bind($cmp.handleInput),
      "blur": api_bind($cmp.handleBlur)
    })
  })], 0)])]), api_static_fragment($fragment8$4, 24, [api_static_part(0, {
    className: api_normalize_class_name($cmp.messageClass),
    attrs: {
      "id": api_scoped_id("in-msg")
    }
  }, null), api_static_part(1, null, api_dynamic_text($cmp.message))])]), api_element("div", stc3$4)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$9 = registerTemplate(tmpl$9);
tmpl$9.stylesheets = [];
tmpl$9.stylesheetToken = "lwc-6urop0flne5";
if (_implicitStylesheets$8) {
  tmpl$9.stylesheets.push.apply(tmpl$9.stylesheets, _implicitStylesheets$8);
}
freezeTemplate(tmpl$9);

const TYPES = new Set(['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'date', 'time', 'textarea']);

/**
 * Glass text field. type="textarea" renders a multi-line field.
 * Fires `change` with detail { value } on every keystroke.
 * Validation uses the browser's constraint API (required, type, pattern, min, max…);
 * errors show after the field loses focus, or when reportValidity() is called.
 */
class SilicaInput extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    this.name = void 0;
    this.placeholder = void 0;
    /** text | email | password | number | search | tel | url | date | time | textarea */
    this.type = 'text';
    this.required = false;
    this.disabled = false;
    this.readOnly = false;
    this.maxLength = void 0;
    this.min = void 0;
    this.max = void 0;
    this.step = void 0;
    this.pattern = void 0;
    this.autocomplete = void 0;
    /** Rows for type="textarea". */
    this.rows = 3;
    /** Shown under the field when there is no error. */
    this.fieldLevelHelp = void 0;
    /** Replaces the browser's validation text. */
    this.messageWhenInvalid = void 0;
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    this._value = '';
    this._error = '';
    this._customError = '';
  }
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = v === undefined || v === null ? '' : String(v);
  }

  /** Force an error message (e.g. from server-side validation). Empty string clears it. */
  setCustomValidity(message) {
    this._customError = message || '';
    const control = this._control();
    if (control) control.setCustomValidity(this._customError);
    this._error = this._customError;
  }
  checkValidity() {
    const control = this._control();
    return control ? control.checkValidity() : true;
  }
  reportValidity() {
    const valid = this.checkValidity();
    this._error = valid ? '' : this._errorText();
    return valid;
  }
  focus() {
    const control = this._control();
    if (control) control.focus();
  }
  get inputType() {
    return TYPES.has(this.type) && this.type !== 'textarea' ? this.type : 'text';
  }
  get isTextarea() {
    return this.type === 'textarea';
  }
  get isSearch() {
    return this.type === 'search';
  }
  get rootClass() {
    let cls = 'in';
    if (this.tone === 'dark') cls += ' in--dark';
    if (this.disabled) cls += ' in--disabled';
    if (this._error) cls += ' in--invalid';
    return cls;
  }
  get fieldClass() {
    let cls = 'lg in-field';
    if (this.tone === 'dark') cls += ' lg--dark';
    if (this.isTextarea) cls += ' in-field--area';
    return cls;
  }
  get ariaInvalid() {
    return this._error ? 'true' : 'false';
  }
  get message() {
    return this._error || this.fieldLevelHelp || '';
  }
  get messageClass() {
    if (!this.message) return 'in-msg in-msg--empty';
    return this._error ? 'in-msg in-msg--error' : 'in-msg';
  }
  _control() {
    return this.template.querySelector('.in-control');
  }
  _errorText() {
    const control = this._control();
    if (this._customError) return this._customError;
    return this.messageWhenInvalid || control && control.validationMessage || 'Check this field.';
  }
  handleInput(event) {
    this._value = event.target.value;
    // once an error is showing, clear it as soon as the value becomes valid
    if (this._error && !this._customError && event.target.checkValidity()) this._error = '';
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        value: this._value
      }
    }));
  }
  handleBlur() {
    this.reportValidity();
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaInput, {
  publicProps: {
    label: {
      config: 0
    },
    name: {
      config: 0
    },
    placeholder: {
      config: 0
    },
    type: {
      config: 0
    },
    required: {
      config: 0
    },
    disabled: {
      config: 0
    },
    readOnly: {
      config: 0
    },
    maxLength: {
      config: 0
    },
    min: {
      config: 0
    },
    max: {
      config: 0
    },
    step: {
      config: 0
    },
    pattern: {
      config: 0
    },
    autocomplete: {
      config: 0
    },
    rows: {
      config: 0
    },
    fieldLevelHelp: {
      config: 0
    },
    messageWhenInvalid: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    value: {
      config: 3
    }
  },
  publicMethods: ["setCustomValidity", "checkValidity", "reportValidity", "focus"],
  fields: ["_value", "_error", "_customError"]
});
const __lwc_component_class_internal$9 = registerComponent(SilicaInput, {
  tmpl: _tmpl$9,
  sel: "c-silica-input",
  apiVersion: 66
});

function stylesheet$7(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;--_sl-thumb-w: 38px;--_sl-thumb-h: 26px;}.sl" + shadowSelector + " {font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );color: var(--silica-text, #0b0b0f);}.sl--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.sl-head" + shadowSelector + " {display: flex;justify-content: space-between;align-items: baseline;margin-bottom: 6px;font-size: 14px;}.sl-label" + shadowSelector + " {font-weight: 600;}.sl-value" + shadowSelector + " {font-variant-numeric: tabular-nums;opacity: 0.75;}.sl-body" + shadowSelector + " {position: relative;height: 30px;}.sl-track" + shadowSelector + " {position: absolute;left: 0;right: 0;top: 50%;height: 6px;transform: translateY(-50%);border-radius: 999px;background: var(--silica-control-track, rgba(120, 120, 128, 0.26));box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);overflow: hidden;}.sl--dark" + shadowSelector + " .sl-track" + shadowSelector + " {background: var(--silica-control-track, rgba(120, 120, 128, 0.45));}.sl-fill" + shadowSelector + " {height: 100%;width: calc(var(--_p) * (100% - var(--_sl-thumb-w)) + var(--_sl-thumb-w) / 2);background: var(--silica-accent, #0a84ff);border-radius: inherit;}.sl-input" + shadowSelector + " {position: absolute;inset: 0;width: 100%;height: 100%;margin: 0;opacity: 0;cursor: pointer;-webkit-appearance: none;appearance: none;background: transparent;}.sl-input" + shadowSelector + "::-webkit-slider-thumb {-webkit-appearance: none;width: var(--_sl-thumb-w);height: var(--_sl-thumb-h);}.sl-input" + shadowSelector + "::-moz-range-thumb {width: var(--_sl-thumb-w);height: var(--_sl-thumb-h);border: 0;}.sl-input:disabled" + shadowSelector + " {cursor: not-allowed;}.lg.sl-thumb" + shadowSelector + " {--_lg-radius: 999px;--_lg-tint: var(--silica-knob-tint, rgba(255, 255, 255, 0.78));--_lg-shadow: 0 2px 8px rgba(0, 0, 0, 0.2), 0 0 0 0.5px rgba(0, 0, 0, 0.05);--silica-bezel: 9px;--silica-refraction: 16;position: absolute;top: 50%;left: calc(var(--_p) * (100% - var(--_sl-thumb-w)));width: var(--_sl-thumb-w);height: var(--_sl-thumb-h);margin-top: calc(var(--_sl-thumb-h) / -2);pointer-events: none;transition:\n transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),\n box-shadow 0.2s ease;}.sl-input:active" + shadowSelector + " ~ .lg.sl-thumb" + shadowSelector + " {--_lg-tint: rgba(255, 255, 255, 0.1);--_lg-blur: 0px;transform: scale(1.18);}.sl-input:focus-visible" + shadowSelector + " ~ .lg.sl-thumb" + shadowSelector + " {outline: 2px solid var(--silica-accent, #0a84ff);outline-offset: 3px;}.sl--disabled" + shadowSelector + " {opacity: 0.5;}@media (prefers-reduced-motion: reduce) {.lg.sl-thumb" + shadowSelector + " {transition: none;}}@media (pointer: coarse) {.sl-body" + shadowSelector + " {height: 44px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$7 = [stylesheet0, stylesheet$7];

const $fragment1$7 = parseFragment`<span class="sl-label${0}"${2}>${"t1"}</span>`;
const $fragment2$6 = parseFragment`<span class="sl-value${0}"${2}>${"t1"}</span>`;
const $fragment3$5 = parseFragment`<div class="sl-track${0}" aria-hidden="true"${2}><div class="sl-fill${0}"${2}></div></div>`;
const $fragment4$4 = parseFragment`<span class="lg sl-thumb${0}" aria-hidden="true"${2}><span class="lg-blur${0}"${2}></span><span class="lg-refract${0}"${2}></span><span class="lg-tint${0}"${2}></span><span class="lg-rim${0}"${2}></span></span>`;
const stc0$8 = {
  classMap: {
    "sl-head": true
  },
  key: 2
};
const stc1$7 = {
  classMap: {
    "sl-body": true
  },
  key: 8
};
const stc2$4 = {
  "sl-input": true
};
const stc3$3 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 14
};
function tmpl$8($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, d: api_dynamic_text, sp: api_static_part, st: api_static_fragment, fr: api_fragment, h: api_element, b: api_bind} = $api;
  const {_m0} = $ctx;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.rootClass),
    style: $cmp.rootStyle,
    key: 0
  }, [$cmp.hasHeader ? api_fragment(1, [api_element("div", stc0$8, [api_static_fragment($fragment1$7, 4, [api_static_part(1, null, api_dynamic_text($cmp.label))]), $cmp.showValue ? api_fragment(5, [api_static_fragment($fragment2$6, 7, [api_static_part(1, null, api_dynamic_text($cmp.displayValue))])], 0) : null])], 0) : null, api_element("div", stc1$7, [api_static_fragment($fragment3$5, 10), api_element("input", {
    classMap: stc2$4,
    attrs: {
      "type": "range",
      "min": $cmp.min,
      "max": $cmp.max,
      "step": $cmp.step,
      "disabled": $cmp.disabled ? "" : null,
      "aria-label": $cmp.label,
      "aria-valuetext": $cmp.displayValue
    },
    props: {
      "value": $cmp.value
    },
    key: 11,
    on: _m0 || ($ctx._m0 = {
      "input": api_bind($cmp.handleInput)
    })
  }), api_static_fragment($fragment4$4, 13)])]), api_element("div", stc3$3)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$8 = registerTemplate(tmpl$8);
tmpl$8.stylesheets = [];
tmpl$8.stylesheetToken = "lwc-44suj7dpu6e";
if (_implicitStylesheets$7) {
  tmpl$8.stylesheets.push.apply(tmpl$8.stylesheets, _implicitStylesheets$7);
}
freezeTemplate(tmpl$8);

/**
 * Range slider with a glass capsule thumb that turns into a clear lens while dragged.
 * A native <input type="range"> handles pointer and keyboard input underneath.
 * Fires `change` with detail { value } continuously while the value changes.
 */
class SilicaSlider extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.disabled = false;
    /** Show the current value next to the label. */
    this.showValue = false;
    /** Text after the value, e.g. "%" or " km". */
    this.unit = '';
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    this._value = void 0;
  }
  get value() {
    return this._value === undefined ? Number(this.min) : this._value;
  }
  set value(v) {
    const n = Number(v);
    this._value = Number.isFinite(n) ? n : undefined;
  }
  get fraction() {
    const min = Number(this.min);
    const max = Number(this.max);
    if (!(max > min)) return 0;
    return Math.min(1, Math.max(0, (this.value - min) / (max - min)));
  }
  get rootStyle() {
    return `--_p:${this.fraction}`;
  }
  get rootClass() {
    let cls = 'sl';
    if (this.tone === 'dark') cls += ' sl--dark';
    if (this.disabled) cls += ' sl--disabled';
    return cls;
  }
  get hasHeader() {
    return Boolean(this.label);
  }
  get displayValue() {
    return `${this.value}${this.unit || ''}`;
  }
  handleInput(event) {
    this._value = Number(event.target.value);
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        value: this._value
      }
    }));
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaSlider, {
  publicProps: {
    label: {
      config: 0
    },
    min: {
      config: 0
    },
    max: {
      config: 0
    },
    step: {
      config: 0
    },
    disabled: {
      config: 0
    },
    showValue: {
      config: 0
    },
    unit: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    value: {
      config: 3
    }
  },
  fields: ["_value"]
});
const __lwc_component_class_internal$8 = registerComponent(SilicaSlider, {
  tmpl: _tmpl$8,
  sel: "c-silica-slider",
  apiVersion: 66
});

function stylesheet$6(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.rg" + shadowSelector + " {border: 0;margin: 0;padding: 0;min-width: 0;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );color: var(--silica-text, #0b0b0f);}.rg--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.rg-legend" + shadowSelector + " {padding: 0;margin-bottom: 10px;font-size: 13px;font-weight: 600;}.rg-options" + shadowSelector + " {display: flex;gap: 12px;}.rg--vertical" + shadowSelector + " .rg-options" + shadowSelector + " {flex-direction: column;}.rg--horizontal" + shadowSelector + " .rg-options" + shadowSelector + " {flex-wrap: wrap;gap: 18px;}.rg-option" + shadowSelector + " {position: relative;display: inline-flex;align-items: center;gap: 10px;font-size: 15px;cursor: pointer;-webkit-tap-highlight-color: transparent;}.rg-native" + shadowSelector + " {position: absolute;width: 1px;height: 1px;margin: 0;opacity: 0;pointer-events: none;}.rg-dot" + shadowSelector + " {flex: none;width: 22px;height: 22px;border-radius: 50%;display: grid;place-items: center;background: var(--silica-control-fill, rgba(255, 255, 255, 0.5));border: 1px solid var(--silica-control-border, rgba(255, 255, 255, 0.8));box-shadow:\n inset 0 1px 1px rgba(255, 255, 255, 0.7),\n inset 0 -1px 2px rgba(0, 0, 0, 0.06),\n 0 1px 3px rgba(15, 23, 42, 0.15);transition:\n background 0.2s ease,\n transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);}.rg--dark" + shadowSelector + " .rg-dot" + shadowSelector + " {background: var(--silica-control-fill, rgba(255, 255, 255, 0.12));border-color: var(--silica-control-border, rgba(255, 255, 255, 0.3));}.rg-option:active" + shadowSelector + " .rg-dot" + shadowSelector + " {transform: scale(0.88);}.rg-core" + shadowSelector + " {width: 8px;height: 8px;border-radius: 50%;background: var(--silica-on-accent, #ffffff);box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);transform: scale(0);transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);}.rg-option--on" + shadowSelector + " .rg-dot" + shadowSelector + " {background: var(--silica-accent, #0a84ff);border-color: color-mix(in srgb, var(--silica-accent, #0a84ff) 70%, #ffffff);}.rg-option--on" + shadowSelector + " .rg-core" + shadowSelector + " {transform: scale(1);}.rg-native:focus-visible" + shadowSelector + " + .rg-dot" + shadowSelector + " {outline: 2px solid var(--silica-accent, #0a84ff);outline-offset: 2px;}.rg-option--disabled" + shadowSelector + " {cursor: not-allowed;opacity: 0.5;}@media (prefers-reduced-motion: reduce) {.rg-dot" + shadowSelector + ", .rg-core" + shadowSelector + " {transition: none;}}@media (forced-colors: active) {.rg-dot" + shadowSelector + " {border: 2px solid CanvasText;background: Canvas;}.rg-option--on" + shadowSelector + " .rg-core" + shadowSelector + " {background: Highlight;}}@media (pointer: coarse) {.rg-option" + shadowSelector + " {min-height: 44px;}.rg-options" + shadowSelector + " {gap: 4px 16px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$6 = [stylesheet$6];

const $fragment1$6 = parseFragment`<legend class="rg-legend${0}"${2}>${"t1"}</legend>`;
const $fragment2$5 = parseFragment`<span class="rg-dot${0}" aria-hidden="true"${2}><span class="rg-core${0}"${2}></span></span>`;
const $fragment3$4 = parseFragment`<span class="rg-text${0}"${2}>${"t1"}</span>`;
const stc0$7 = {
  classMap: {
    "rg-options": true
  },
  key: 4
};
const stc1$6 = {
  "rg-native": true
};
function tmpl$7($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, d: api_dynamic_text, sp: api_static_part, st: api_static_fragment, fr: api_fragment, k: api_key, b: api_bind, h: api_element, i: api_iterator} = $api;
  const {_m0} = $ctx;
  return [api_element("fieldset", {
    className: api_normalize_class_name($cmp.rootClass),
    key: 0
  }, [$cmp.label ? api_fragment(1, [api_static_fragment($fragment1$6, 3, [api_static_part(1, null, api_dynamic_text($cmp.label))])], 0) : null, api_element("div", stc0$7, api_iterator($cmp.items, function (o) {
    return api_element("label", {
      className: api_normalize_class_name(o.className),
      key: api_key(5, o.value)
    }, [api_element("input", {
      classMap: stc1$6,
      attrs: {
        "type": "radio",
        "name": $cmp.groupName,
        "disabled": o.disabled ? "" : null
      },
      props: {
        "value": o.value,
        "checked": o.checked
      },
      key: 6,
      on: _m0 || ($ctx._m0 = {
        "change": api_bind($cmp.handleChange)
      })
    }), api_static_fragment($fragment2$5, 8), api_static_fragment($fragment3$4, 10, [api_static_part(1, null, api_dynamic_text(o.label))])]);
  }))])];
  /*LWC compiler v9.7.2*/
}
var _tmpl$7 = registerTemplate(tmpl$7);
tmpl$7.stylesheets = [];
tmpl$7.stylesheetToken = "lwc-3r9hcg43sd5";
if (_implicitStylesheets$6) {
  tmpl$7.stylesheets.push.apply(tmpl$7.stylesheets, _implicitStylesheets$6);
}
freezeTemplate(tmpl$7);

/**
 * Glass-styled radio buttons built on native radios (arrow keys work as normal).
 * options: [{ label, value, disabled }]. Fires `change` with detail { value }.
 */
class SilicaRadioGroup extends LightningElement {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    /** vertical | horizontal */
    this.orientation = 'vertical';
    this.disabled = false;
    /** light | dark */
    this.tone = 'light';
    this._options = [];
    this._value = void 0;
    // synthetic shadow groups radios by name across the whole page, so each instance needs its own
    this.groupName = uid('silica-radio');
  }
  get options() {
    return this._options;
  }
  set options(v) {
    this._options = Array.isArray(v) ? v : [];
  }
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = v;
  }
  focus() {
    const target = this.template.querySelector('.rg-native:checked') || this.template.querySelector('.rg-native');
    if (target) target.focus();
  }
  get rootClass() {
    let cls = `rg rg--${this.orientation === 'horizontal' ? 'horizontal' : 'vertical'}`;
    if (this.tone === 'dark') cls += ' rg--dark';
    return cls;
  }
  get items() {
    const current = this._value === undefined ? undefined : String(this._value);
    return this._options.map(o => {
      const checked = String(o.value) === current;
      const disabled = this.disabled || Boolean(o.disabled);
      let className = 'rg-option';
      if (checked) className += ' rg-option--on';
      if (disabled) className += ' rg-option--disabled';
      return {
        label: o.label,
        value: String(o.value),
        checked,
        disabled,
        className
      };
    });
  }
  handleChange(event) {
    const str = event.target.value;
    const match = this._options.find(o => String(o.value) === str);
    this._value = match ? match.value : str;
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        value: this._value
      }
    }));
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaRadioGroup, {
  publicProps: {
    label: {
      config: 0
    },
    orientation: {
      config: 0
    },
    disabled: {
      config: 0
    },
    tone: {
      config: 0
    },
    options: {
      config: 3
    },
    value: {
      config: 3
    }
  },
  publicMethods: ["focus"],
  fields: ["_options", "_value", "groupName"]
});
const __lwc_component_class_internal$7 = registerComponent(SilicaRadioGroup, {
  tmpl: _tmpl$7,
  sel: "c-silica-radio-group",
  apiVersion: 66
});

function stylesheet$5(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: inline-block;vertical-align: middle;}.cb" + shadowSelector + " {position: relative;display: inline-flex;align-items: center;gap: 10px;cursor: pointer;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );font-size: 15px;color: var(--silica-text, #0b0b0f);-webkit-tap-highlight-color: transparent;}.cb--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.cb-native" + shadowSelector + " {position: absolute;width: 1px;height: 1px;margin: 0;opacity: 0;pointer-events: none;}.cb-box" + shadowSelector + " {position: relative;flex: none;width: 22px;height: 22px;border-radius: 7px;display: grid;place-items: center;color: var(--silica-on-accent, #ffffff);background: var(--silica-control-fill, rgba(255, 255, 255, 0.5));border: 1px solid var(--silica-control-border, rgba(255, 255, 255, 0.8));box-shadow:\n inset 0 1px 1px rgba(255, 255, 255, 0.7),\n inset 0 -1px 2px rgba(0, 0, 0, 0.06),\n 0 1px 3px rgba(15, 23, 42, 0.15);transition:\n background 0.2s ease,\n border-color 0.2s ease,\n transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);}.cb--dark" + shadowSelector + " .cb-box" + shadowSelector + " {background: var(--silica-control-fill, rgba(255, 255, 255, 0.12));border-color: var(--silica-control-border, rgba(255, 255, 255, 0.3));}.cb:active" + shadowSelector + " .cb-box" + shadowSelector + " {transform: scale(0.88);}.cb--on" + shadowSelector + " .cb-box" + shadowSelector + ",.cb--mixed" + shadowSelector + " .cb-box" + shadowSelector + " {background: var(--silica-accent, #0a84ff);border-color: color-mix(in srgb, var(--silica-accent, #0a84ff) 70%, #ffffff);}.cb-check" + shadowSelector + " {stroke-dasharray: 24;stroke-dashoffset: 24;transition: stroke-dashoffset 0.25s ease 0.05s;}.cb--on" + shadowSelector + " .cb-check" + shadowSelector + " {stroke-dashoffset: 0;}.cb-dash" + shadowSelector + " {position: absolute;width: 10px;height: 3px;border-radius: 2px;background: currentColor;transform: scaleX(0);transition: transform 0.2s ease;}.cb--mixed" + shadowSelector + " .cb-dash" + shadowSelector + " {transform: scaleX(1);}.cb-native:focus-visible" + shadowSelector + " + .cb-box" + shadowSelector + " {outline: 2px solid var(--silica-accent, #0a84ff);outline-offset: 2px;}.cb--disabled" + shadowSelector + " {cursor: not-allowed;opacity: 0.5;}@media (prefers-reduced-motion: reduce) {.cb-box" + shadowSelector + ", .cb-check" + shadowSelector + ", .cb-dash" + shadowSelector + " {transition: none;}}@media (forced-colors: active) {.cb-box" + shadowSelector + " {border: 2px solid CanvasText;background: Canvas;}.cb--on" + shadowSelector + " .cb-box" + shadowSelector + ", .cb--mixed" + shadowSelector + " .cb-box" + shadowSelector + " {background: Highlight;}}@media (pointer: coarse) {.cb" + shadowSelector + " {min-height: 44px;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$5 = [stylesheet$5];

const $fragment1$5 = parseFragment`<span class="cb-box${0}" aria-hidden="true"${2}><svg class="cb-check${0}" viewBox="0 0 24 24" width="14" height="14"${2}><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"${3}/></svg><span class="cb-dash${0}"${2}></span></span>`;
const $fragment2$4 = parseFragment`<span class="cb-text${0}"${2}>${"t1"}</span>`;
const stc0$6 = {
  "cb-native": true
};
function tmpl$6($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, b: api_bind, h: api_element, st: api_static_fragment, d: api_dynamic_text, sp: api_static_part, fr: api_fragment} = $api;
  const {_m0} = $ctx;
  return [api_element("label", {
    className: api_normalize_class_name($cmp.rootClass),
    key: 0
  }, [api_element("input", {
    classMap: stc0$6,
    attrs: {
      "type": "checkbox",
      "name": $cmp.name,
      "disabled": $cmp.disabled ? "" : null,
      "aria-label": $cmp.ariaLabelValue
    },
    props: {
      "checked": $cmp.checked
    },
    key: 1,
    on: _m0 || ($ctx._m0 = {
      "change": api_bind($cmp.handleChange)
    })
  }), api_static_fragment($fragment1$5, 3), $cmp.showLabel ? api_fragment(4, [api_static_fragment($fragment2$4, 6, [api_static_part(1, null, api_dynamic_text($cmp.label))])], 0) : null])];
  /*LWC compiler v9.7.2*/
}
var _tmpl$6 = registerTemplate(tmpl$6);
tmpl$6.stylesheets = [];
tmpl$6.stylesheetToken = "lwc-5smu040gqdh";
if (_implicitStylesheets$5) {
  tmpl$6.stylesheets.push.apply(tmpl$6.stylesheets, _implicitStylesheets$5);
}
freezeTemplate(tmpl$6);

/**
 * Glass-styled checkbox. It uses tint, rim and shadow but no backdrop-filter, so
 * it stays cheap when repeated (one per datatable row).
 * Fires `change` with detail { checked }.
 */
class SilicaCheckbox extends LightningElement {
  constructor(...args) {
    super(...args);
    this.label = void 0;
    /** Keep the label for screen readers but don't show it. */
    this.hideLabel = false;
    this.name = void 0;
    this.disabled = false;
    /** light | dark */
    this.tone = 'light';
    this._checked = false;
    this._indeterminate = false;
  }
  get checked() {
    return this._checked;
  }
  set checked(v) {
    this._checked = Boolean(v);
  }

  /** Shows a dash (e.g. "some rows selected"). Cleared when the user clicks. */
  get indeterminate() {
    return this._indeterminate;
  }
  set indeterminate(v) {
    this._indeterminate = Boolean(v);
  }
  focus() {
    const input = this.template.querySelector('input');
    if (input) input.focus();
  }
  get showLabel() {
    return this.label && !this.hideLabel;
  }
  get ariaLabelValue() {
    return this.hideLabel ? this.label : undefined;
  }
  get rootClass() {
    let cls = 'cb';
    if (this._checked) cls += ' cb--on';
    if (this._indeterminate && !this._checked) cls += ' cb--mixed';
    if (this.disabled) cls += ' cb--disabled';
    if (this.tone === 'dark') cls += ' cb--dark';
    return cls;
  }
  renderedCallback() {
    const input = this.template.querySelector('input');
    if (input) input.indeterminate = this._indeterminate && !this._checked;
  }
  handleChange(event) {
    this._checked = event.target.checked;
    this._indeterminate = false;
    this.dispatchEvent(new CustomEvent('change', {
      detail: {
        checked: this._checked
      }
    }));
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaCheckbox, {
  publicProps: {
    label: {
      config: 0
    },
    hideLabel: {
      config: 0
    },
    name: {
      config: 0
    },
    disabled: {
      config: 0
    },
    tone: {
      config: 0
    },
    checked: {
      config: 3
    },
    indeterminate: {
      config: 3
    }
  },
  publicMethods: ["focus"],
  fields: ["_checked", "_indeterminate"]
});
const __lwc_component_class_internal$6 = registerComponent(SilicaCheckbox, {
  tmpl: _tmpl$6,
  sel: "c-silica-checkbox",
  apiVersion: 66
});

function stylesheet$4(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return [((useActualHostSelector ? ":host {" : hostSelector + " {")), "display: block;}.lg.dt", shadowSelector, " {--_lg-radius: var(--silica-radius, 22px);--_dt-line: var(--silica-table-line, rgba(255, 255, 255, 0.45));--_dt-hover: var(--silica-table-hover, rgba(255, 255, 255, 0.22));--_dt-head: var(--silica-table-head, rgba(255, 255, 255, 0.55));--_dt-selected: color-mix(in srgb, var(--silica-accent, #0a84ff) 14%, transparent);--silica-bezel: 20px;--silica-refraction: 36;}.lg.dt--dark", shadowSelector, " {--_dt-line: var(--silica-table-line, rgba(255, 255, 255, 0.1));--_dt-hover: var(--silica-table-hover, rgba(255, 255, 255, 0.06));--_dt-head: var(--silica-table-head, rgba(30, 30, 40, 0.7));--_dt-selected: color-mix(in srgb, var(--silica-accent, #0a84ff) 24%, transparent);}.dt-content", shadowSelector, " {display: flex;flex-direction: column;}.dt-scroll", shadowSelector, " {overflow: auto;}.dt-table", shadowSelector, " {width: 100%;border-collapse: separate;border-spacing: 0;font-size: 14px;}.dt-th", shadowSelector, " {position: sticky;top: 0;z-index: 2;padding: 0 16px;height: 44px;text-align: left;font-size: 12px;font-weight: 700;letter-spacing: 0.04em;text-transform: uppercase;white-space: nowrap;background: var(--_dt-head);border-bottom: 1px solid var(--_dt-line);}.dt-head-label", shadowSelector, " {opacity: 0.7;}.dt-sort", shadowSelector, " {appearance: none;border: 0;background: transparent;color: inherit;font: inherit;letter-spacing: inherit;text-transform: inherit;padding: 6px 0;display: inline-flex;align-items: center;gap: 6px;cursor: pointer;opacity: 0.7;border-radius: 6px;}.dt-sort:hover", shadowSelector, ",.dt-th--sorted", shadowSelector, " .dt-sort", shadowSelector, " {opacity: 1;}.dt-right", shadowSelector, " .dt-sort", shadowSelector, " {flex-direction: row-reverse;}.dt-arrow", shadowSelector, " {display: inline-grid;opacity: 0;transition:\n transform 0.25s ease,\n opacity 0.2s ease;}.dt-sort:hover", shadowSelector, " .dt-arrow", shadowSelector, " {opacity: 0.45;}.dt-arrow--on", shadowSelector, ",.dt-sort:hover", shadowSelector, " .dt-arrow--on", shadowSelector, " {opacity: 1;}.dt-arrow--asc", shadowSelector, " {transform: rotate(180deg);}.dt-td", shadowSelector, " {padding: 0 16px;height: 48px;border-bottom: 1px solid var(--_dt-line);white-space: nowrap;}.dt-row:last-child", shadowSelector, " .dt-td", shadowSelector, " {border-bottom: 0;}.dt-right", shadowSelector, " {text-align: right;}.dt-num", shadowSelector, " {font-variant-numeric: tabular-nums;}.dt-select", shadowSelector, " {width: 22px;padding-right: 4px;}.dt-row", shadowSelector, " {transition: background 0.15s ease;}.dt-row:hover", shadowSelector, " {background: var(--_dt-hover);}.dt-row--selected", shadowSelector, ",.dt-row--selected:hover", shadowSelector, " {background: var(--_dt-selected);}.dt-empty", shadowSelector, " {padding: 40px 16px;text-align: center;opacity: 0.6;}.dt--cards", shadowSelector, " .dt-table", shadowSelector, ",.dt--cards", shadowSelector, " tbody", shadowSelector, " {display: block;}.dt--cards", shadowSelector, " thead", shadowSelector, " {display: none;}.dt-cardbar", shadowSelector, " {display: flex;align-items: center;justify-content: space-between;flex-wrap: wrap;gap: 8px 12px;padding: 10px 16px;background: var(--_dt-head);border-bottom: 1px solid var(--_dt-line);font-size: 14px;}.dt-sortbar", shadowSelector, " {display: flex;align-items: center;gap: 8px;margin-left: auto;min-width: 0;}.dt-sortby", shadowSelector, " {font-size: 13px;opacity: 0.7;white-space: nowrap;}.dt-pick", shadowSelector, " {position: relative;display: inline-flex;align-items: center;min-width: 0;}.dt-pick-select", shadowSelector, " {appearance: none;-webkit-appearance: none;min-width: 0;max-width: 180px;height: 34px;padding: 0 32px 0 14px;border: 0;border-radius: 999px;background: var(--silica-control-track, rgba(120, 120, 128, 0.16));color: inherit;font: inherit;font-size: 14px;font-weight: 600;text-overflow: ellipsis;cursor: pointer;}.dt-pick-select", shadowSelector, " option", shadowSelector, " {color: #111;}.dt-pick-chevron", shadowSelector, " {position: absolute;right: 12px;pointer-events: none;opacity: 0.7;}.dt-dir", shadowSelector, " {appearance: none;border: 0;width: 34px;height: 34px;flex: 0 0 auto;display: inline-grid;place-items: center;border-radius: 999px;background: var(--silica-control-track, rgba(120, 120, 128, 0.16));color: inherit;cursor: pointer;}.dt-dir:disabled", shadowSelector, " {opacity: 0.4;cursor: default;}.dt-dir-arrow", shadowSelector, " {display: inline-grid;transition: transform 0.25s ease;}@media (pointer: coarse) {.dt-pick-select", shadowSelector, " {height: 40px;font-size: 16px;}.dt-dir", shadowSelector, " {width: 40px;height: 40px;}}.dt--cards", shadowSelector, " .dt-row", shadowSelector, " {position: relative;display: grid;grid-template-columns: 1fr;row-gap: 2px;padding: 12px 16px;border-bottom: 1px solid var(--_dt-line);}.dt--cards", shadowSelector, " .dt-row:last-child", shadowSelector, " {border-bottom: 0;}.dt--cards.dt--selectable", shadowSelector, " .dt-row", shadowSelector, " {padding-left: 56px;}.dt--cards", shadowSelector, " .dt-td", shadowSelector, " {display: flex;align-items: center;justify-content: space-between;gap: 12px;height: auto;min-height: 26px;padding: 0;border: 0;white-space: normal;text-align: right;}.dt--cards", shadowSelector, " .dt-td", shadowSelector, "::before {content: attr(data-label);flex: 0 0 auto;font-size: 12px;font-weight: 600;letter-spacing: 0.03em;text-transform: uppercase;opacity: 0.6;text-align: left;}.dt--cards", shadowSelector, " .dt-td--primary", shadowSelector, " {font-size: 15px;font-weight: 600;text-align: left;min-height: 28px;}.dt--cards", shadowSelector, " .dt-td--primary", shadowSelector, "::before {display: none;}.dt--cards", shadowSelector, " td.dt-select", shadowSelector, " {position: absolute;left: 16px;top: 12px;height: 28px;display: flex;align-items: center;width: auto;padding: 0;border: 0;}.dt--cards-wide", shadowSelector, " .dt-row", shadowSelector, " {grid-template-columns: 1fr 1fr;column-gap: 24px;row-gap: 8px;}.dt--cards-wide", shadowSelector, " .dt-td", shadowSelector, " {flex-direction: column;align-items: flex-start;justify-content: flex-start;gap: 2px;text-align: left;}.dt--cards-wide", shadowSelector, " .dt-td--primary", shadowSelector, " {grid-column: 1 / -1;}.dt--cards", shadowSelector, " .dt-empty", shadowSelector, " {display: block;}.dt-badge", shadowSelector, " {--_badge-c: rgba(80, 80, 92, 0.9);--_badge-bg: rgba(120, 120, 128, 0.18);display: inline-flex;align-items: center;gap: 6px;padding: 3px 10px;border-radius: 999px;font-size: 12px;font-weight: 600;line-height: 1.4;color: var(--silica-badge-text, var(--_badge-c));background: var(--silica-badge-bg, var(--_badge-bg));border: 1px solid var(--silica-badge-border, rgba(255, 255, 255, 0.6));box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);}.dt-badge", shadowSelector, "::before {content: '';width: 6px;height: 6px;border-radius: 50%;background: var(--_badge-c);display: var(--silica-badge-dot, none);}.dt-badge--success", shadowSelector, " {--_badge-c: #0b7a2f;--_badge-bg: rgba(52, 199, 89, 0.22);}.dt-badge--warning", shadowSelector, " {--_badge-c: #8a4b00;--_badge-bg: rgba(255, 159, 10, 0.24);}.dt-badge--error", shadowSelector, " {--_badge-c: #b3150b;--_badge-bg: rgba(255, 59, 48, 0.2);}.dt-badge--info", shadowSelector, " {--_badge-c: #0050a8;--_badge-bg: rgba(10, 132, 255, 0.2);}.dt--dark", shadowSelector, " .dt-badge", shadowSelector, " {border-color: var(--silica-badge-border, rgba(255, 255, 255, 0.18));box-shadow: none;}.dt--dark", shadowSelector, " .dt-badge--neutral", shadowSelector, " {--_badge-c: rgba(235, 235, 245, 0.85);}.dt--dark", shadowSelector, " .dt-badge--success", shadowSelector, " {--_badge-c: #6ee58f;}.dt--dark", shadowSelector, " .dt-badge--warning", shadowSelector, " {--_badge-c: #ffc268;}.dt--dark", shadowSelector, " .dt-badge--error", shadowSelector, " {--_badge-c: #ff8c84;}.dt--dark", shadowSelector, " .dt-badge--info", shadowSelector, " {--_badge-c: #7cc0ff;}.dt-foot", shadowSelector, " {padding: 12px 16px;border-top: 1px solid var(--_dt-line);}@media (prefers-reduced-transparency: reduce) {.dt-th", shadowSelector, " {background: rgba(245, 245, 247, 0.98);}.dt--dark", shadowSelector, " .dt-th", shadowSelector, " {background: rgba(30, 30, 36, 0.98);}}"].join('');
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$4 = [stylesheet0, stylesheet$4];

function stylesheet$3(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.pg" + shadowSelector + " {display: flex;align-items: center;justify-content: space-between;flex-wrap: wrap;gap: 12px;font-family: var(\n --silica-font,\n -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, 'Helvetica Neue', Arial, sans-serif\n );color: var(--silica-text, #0b0b0f);}.pg--dark" + shadowSelector + " {color: var(--silica-text, #ffffff);}.pg-summary" + shadowSelector + " {font-size: 13px;font-variant-numeric: tabular-nums;opacity: 0.75;}.lg.pg-bar" + shadowSelector + " {max-width: 100%;--_lg-radius: 999px;--_lg-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 6px 18px -8px rgba(15, 23, 42, 0.25);margin-left: auto;}.pg-track" + shadowSelector + " {position: relative;display: flex;align-items: center;padding: 4px;gap: 2px;}.lg.pg-lens" + shadowSelector + " {--_lg-radius: 999px;--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.55));--_lg-shadow: 0 2px 8px rgba(15, 23, 42, 0.16);--silica-bezel: 9px;--silica-refraction: 14;position: absolute;top: 4px;bottom: 4px;left: 0;width: 0;transition:\n transform 0.45s cubic-bezier(0.34, 1.4, 0.64, 1),\n width 0.3s ease;}.lg--dark" + shadowSelector + " .lg.pg-lens" + shadowSelector + " {--_lg-tint: var(--silica-thumb-tint, rgba(255, 255, 255, 0.16));}.pg-btn" + shadowSelector + " {position: relative;z-index: 1;appearance: none;border: 0;background: transparent;color: inherit;font: inherit;font-size: 14px;font-weight: 600;font-variant-numeric: tabular-nums;min-width: 34px;height: 32px;padding: 0 8px;border-radius: 999px;cursor: pointer;display: inline-grid;place-items: center;opacity: 0.72;transition: opacity 0.2s ease;}.pg-btn:hover:not(:disabled)" + shadowSelector + ",.pg-num--on" + shadowSelector + " {opacity: 1;}.pg-btn:disabled" + shadowSelector + " {opacity: 0.3;cursor: default;}.pg-compact" + shadowSelector + " {position: relative;z-index: 1;padding: 0 10px;font-size: 14px;font-weight: 600;font-variant-numeric: tabular-nums;white-space: nowrap;}.pg-gap" + shadowSelector + " {min-width: 22px;text-align: center;opacity: 0.5;font-size: 14px;}@media (max-width: 520px) {.lg.pg-bar" + shadowSelector + " {margin-left: 0;}.pg" + shadowSelector + " {justify-content: center;}}@media (pointer: coarse) {.pg-btn" + shadowSelector + " {height: 40px;min-width: 36px;}}@media (prefers-reduced-motion: reduce) {.lg.pg-lens" + shadowSelector + " {transition: none;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$3 = [stylesheet0, stylesheet$3];

const $fragment1$4 = parseFragment`<span class="pg-summary${0}"${2}>${"t1"}</span>`;
const $fragment2$3 = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment3$3 = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment4$3 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment5$3 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment6$3 = parseFragment`<span class="lg pg-lens${0}" aria-hidden="true"${2}><span class="lg-blur${0}"${2}></span><span class="lg-refract${0}"${2}></span><span class="lg-tint${0}"${2}></span><span class="lg-rim${0}"${2}></span></span>`;
const $fragment7$3 = parseFragment`<button class="pg-btn pg-step lg-focus${0}" type="button" aria-label="Previous page"${"a0:disabled"}${"a0:data-page"}${2}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"${3}><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${3}/></svg></button>`;
const $fragment8$3 = parseFragment`<span class="pg-compact${0}" aria-live="polite"${"a0:aria-label"}${2}>${"t1"}</span>`;
const $fragment9$2 = parseFragment`<span class="pg-gap${0}" aria-hidden="true"${2}>…</span>`;
const $fragment10$2 = parseFragment`<button${"c0"} type="button"${"a0:aria-label"}${"a0:aria-current"}${"a0:data-page"}${2}>${"t1"}</button>`;
const $fragment11$2 = parseFragment`<button class="pg-btn pg-step lg-focus${0}" type="button" aria-label="Next page"${"a0:disabled"}${"a0:data-page"}${2}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"${3}><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${3}/></svg></button>`;
const stc0$5 = {
  classMap: {
    "lg-content": true,
    "pg-track": true
  },
  key: 13
};
const stc1$5 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 28
};
function tmpl$5($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, d: api_dynamic_text, sp: api_static_part, st: api_static_fragment, fr: api_fragment, b: api_bind, k: api_key, i: api_iterator, f: api_flatten, h: api_element} = $api;
  const {_m0, _m1, _m2, _m3, _m4, _m5} = $ctx;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.rootClass),
    key: 0
  }, [$cmp.showSummary ? api_fragment(1, [api_static_fragment($fragment1$4, 3, [api_static_part(1, null, api_dynamic_text($cmp.summary))])], 0) : null, api_element("nav", {
    className: api_normalize_class_name($cmp.surfaceClass),
    attrs: {
      "aria-label": $cmp.label
    },
    key: 4
  }, [api_static_fragment($fragment2$3, 6), api_static_fragment($fragment3$3, 8), api_static_fragment($fragment4$3, 10), api_static_fragment($fragment5$3, 12), api_element("div", stc0$5, api_flatten([api_static_fragment($fragment6$3, 15), api_static_fragment($fragment7$3, 17, [api_static_part(0, {
    on: _m1 || ($ctx._m1 = {
      "click": api_bind($cmp.handleClick)
    }),
    attrs: {
      "disabled": $cmp.isFirst ? "" : null,
      "data-page": $cmp.prevPage
    }
  }, null)]), $cmp.isCompact ? api_fragment(18, [api_static_fragment($fragment8$3, 20, [api_static_part(0, {
    attrs: {
      "aria-label": $cmp.compactAriaLabel
    }
  }, null), api_static_part(1, null, api_dynamic_text($cmp.compactLabel))])], 0) : null, api_iterator($cmp.pages, function (p) {
    return p.isGap ? api_fragment(21, [api_static_fragment($fragment9$2, api_key(23, p.key))], 0) : api_fragment(21, [api_static_fragment($fragment10$2, api_key(25, p.key), [api_static_part(0, {
      on: _m3 || ($ctx._m3 = {
        "click": api_bind($cmp.handleClick)
      }),
      className: api_normalize_class_name(p.className),
      attrs: {
        "aria-label": p.ariaLabel,
        "aria-current": p.ariaCurrent,
        "data-page": p.page
      }
    }, null), api_static_part(1, null, api_dynamic_text(p.page))])], 0);
  }), api_static_fragment($fragment11$2, 27, [api_static_part(0, {
    on: _m5 || ($ctx._m5 = {
      "click": api_bind($cmp.handleClick)
    }),
    attrs: {
      "disabled": $cmp.isLast ? "" : null,
      "data-page": $cmp.nextPage
    }
  }, null)])]))])]), api_element("div", stc1$5)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$5 = registerTemplate(tmpl$5);
tmpl$5.stylesheets = [];
tmpl$5.stylesheetToken = "lwc-5jpa1vk0qn5";
if (_implicitStylesheets$3) {
  tmpl$5.stylesheets.push.apply(tmpl$5.stylesheets, _implicitStylesheets$3);
}
freezeTemplate(tmpl$5);

const SLOT = 38; // a page button plus its gap (touch size)
const CHROME = 8 + SLOT * 2; // track padding plus the previous and next buttons

/**
 * Pagination with a sliding glass lens on the current page.
 * Give it total-items + page-size (or total-pages). `page` is 1-based.
 * Fires `pagechange` with detail { page }.
 *
 * Responsive: it measures its own width and drops sibling pages, then shows
 * "4 / 24" between the arrows, so it never overflows a phone screen.
 */
class SilicaPaginator extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.totalItems = void 0;
    this.pageSize = 10;
    /** Use instead of total-items + page-size. */
    this.totalPages = void 0;
    /** Page buttons shown on each side of the current page. */
    this.siblingCount = 1;
    /** Show "11–20 of 95" next to the control (needs total-items). */
    this.showSummary = false;
    this.label = 'Pagination';
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    this._page = 1;
    this._width = 0;
  }
  get page() {
    return this._page;
  }
  set page(v) {
    const n = parseInt(v, 10);
    this._page = Number.isFinite(n) && n > 0 ? n : 1;
  }
  get pageCount() {
    if (this.totalPages !== undefined && this.totalPages !== null) {
      return Math.max(1, parseInt(this.totalPages, 10) || 1);
    }
    const total = Number(this.totalItems) || 0;
    const size = Math.max(1, Number(this.pageSize) || 10);
    return Math.max(1, Math.ceil(total / size));
  }
  get current() {
    return Math.min(Math.max(1, this._page), this.pageCount);
  }
  get isFirst() {
    return this.current <= 1;
  }
  get isLast() {
    return this.current >= this.pageCount;
  }
  get prevPage() {
    return this.current - 1;
  }
  get nextPage() {
    return this.current + 1;
  }
  get rootClass() {
    return `pg${this.tone === 'dark' ? ' pg--dark' : ''}`;
  }
  get surfaceClass() {
    return `lg pg-bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
  }
  get summary() {
    const total = Number(this.totalItems) || 0;
    if (!total) return '0 items';
    const size = Math.max(1, Number(this.pageSize) || 10);
    const start = (this.current - 1) * size + 1;
    const end = Math.min(total, this.current * size);
    return `${start}–${end} of ${total}`;
  }

  /** page slots that fit the measured width (unknown width: no limit) */
  get fitSlots() {
    return this._width ? Math.floor((this._width - CHROME) / SLOT) : Infinity;
  }

  /** too narrow for "1 … 5 … 24": show "5 / 24" instead */
  get isCompact() {
    return this.pageCount > this.fitSlots && this.fitSlots < 5;
  }
  get compactLabel() {
    return `${this.current} / ${this.pageCount}`;
  }
  get compactAriaLabel() {
    return `Page ${this.current} of ${this.pageCount}`;
  }

  /** 1 … 4 5 6 … 20  (first, last, current ± siblings, gaps) */
  get pages() {
    if (this.isCompact) return [];
    const count = this.pageCount;
    const cur = this.current;
    const wanted = Math.max(0, parseInt(this.siblingCount, 10) || 0);
    // fewer siblings when the full set would not fit
    const sib = Math.min(wanted, Math.max(0, Math.floor((this.fitSlots - 5) / 2)));
    const slots = sib * 2 + 5; // first, last, current, two gaps
    const list = [];
    const range = (a, b) => {
      for (let i = a; i <= b; i++) list.push(i);
    };
    if (count <= slots) {
      range(1, count);
    } else if (cur <= 3 + sib) {
      // near the start: 1 2 3 4 5 … 24
      range(1, 3 + 2 * sib);
      list.push('gap-r', count);
    } else if (cur >= count - 2 - sib) {
      // near the end: 1 … 20 21 22 23 24
      list.push(1, 'gap-l');
      range(count - 2 - 2 * sib, count);
    } else {
      // middle: 1 … 11 12 13 … 24
      list.push(1, 'gap-l');
      range(cur - sib, cur + sib);
      list.push('gap-r', count);
    }
    return list.map(p => {
      if (typeof p === 'string') return {
        key: p,
        isGap: true
      };
      const on = p === cur;
      return {
        key: `p${p}`,
        page: p,
        isGap: false,
        ariaLabel: `Page ${p}`,
        ariaCurrent: on ? 'page' : undefined,
        className: `pg-btn pg-num lg-focus${on ? ' pg-num--on' : ''}`
      };
    });
  }
  renderedCallback() {
    if (!this._stopWidth) {
      const root = this.template.querySelector('.pg');
      if (root) {
        this._stopWidth = observeWidth(root, w => {
          // the summary sits on the same row when there is room for both
          const summary = this.template.querySelector('.pg-summary');
          const beside = summary && w > 520 ? summary.offsetWidth + 12 : 0;
          this._width = w - beside;
        });
      }
    }
    this._placeLens();
    super.renderedCallback();
  }
  disconnectedCallback() {
    if (this._stopWidth) this._stopWidth();
    this._stopWidth = null;
    super.disconnectedCallback();
  }
  onSilicaResize() {
    this._placeLens();
  }
  _placeLens() {
    placeIndicator(this.template.querySelector('.pg-lens'), this.template.querySelector('.pg-num--on'));
  }
  handleClick(event) {
    const target = parseInt(event.currentTarget.dataset.page, 10);
    if (!Number.isFinite(target)) return;
    const next = Math.min(Math.max(1, target), this.pageCount);
    if (next === this.current) return;
    this._page = next;
    this.dispatchEvent(new CustomEvent('pagechange', {
      detail: {
        page: next
      }
    }));
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaPaginator, {
  publicProps: {
    totalItems: {
      config: 0
    },
    pageSize: {
      config: 0
    },
    totalPages: {
      config: 0
    },
    siblingCount: {
      config: 0
    },
    showSummary: {
      config: 0
    },
    label: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    page: {
      config: 3
    }
  },
  fields: ["_page", "_width"]
});
const __lwc_component_class_internal$5 = registerComponent(SilicaPaginator, {
  tmpl: _tmpl$5,
  sel: "c-silica-paginator",
  apiVersion: 66
});

const $fragment1$3 = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment2$2 = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment3$2 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment4$2 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment5$2 = parseFragment`<span class="dt-sortby${0}" aria-hidden="true"${2}>Sort by</span>`;
const $fragment6$2 = parseFragment`<option${"a0:value"}${"a0:selected"}${3}>${"t1"}</option>`;
const $fragment7$2 = parseFragment`<svg class="dt-pick-chevron${0}" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"${2}><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${3}/></svg>`;
const $fragment8$2 = parseFragment`<button class="dt-dir lg-focus${0}" type="button"${"a0:aria-label"}${"a0:title"}${"a0:disabled"}${2}><span${"c1"}${2}><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"${3}><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"${3}/></svg></span></button>`;
const $fragment9$1 = parseFragment`<button class="dt-sort lg-focus${0}" type="button"${"a0:data-field"}${2}><span${3}>${"t2"}</span><span${"c3"} aria-hidden="true"${2}><svg viewBox="0 0 24 24" width="12" height="12"${3}><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"${3}/></svg></span></button>`;
const $fragment10$1 = parseFragment`<span class="dt-head-label${0}"${2}>${"t1"}</span>`;
const $fragment11$1 = parseFragment`<span${"c0"}${2}>${"t1"}</span>`;
const $fragment12$1 = parseFragment`<tr${3}><td class="dt-empty${0}"${"a1:colspan"}${2}>${"t2"}</td></tr>`;
const stc0$4 = {
  classMap: {
    "lg-content": true,
    "dt-content": true
  },
  key: 9
};
const stc1$4 = {
  classMap: {
    "dt-cardbar": true
  },
  key: 11
};
const stc2$3 = {
  classMap: {
    "dt-sortbar": true
  },
  key: 15
};
const stc3$2 = {
  classMap: {
    "dt-pick": true
  },
  key: 18
};
const stc4$2 = {
  "dt-pick-select": true,
  "lg-focus": true
};
const stc5$2 = {
  "aria-label": "Sort by"
};
const stc6$2 = {
  "dt-scroll": true
};
const stc7$2 = {
  "dt-table": true
};
const stc8$1 = {
  key: 28
};
const stc9$1 = {
  key: 29
};
const stc10$1 = {
  classMap: {
    "dt-th": true,
    "dt-select": true
  },
  attrs: {
    "scope": "col"
  },
  key: 31
};
const stc11$1 = {
  key: 39
};
const stc12$1 = {
  "dt-td": true,
  "dt-select": true
};
const stc13$1 = {
  classMap: {
    "dt-foot": true
  },
  key: 52
};
const stc14$1 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 54
};
function tmpl$4($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, st: api_static_fragment, b: api_bind, c: api_custom_element, fr: api_fragment, k: api_key, d: api_dynamic_text, sp: api_static_part, i: api_iterator, h: api_element, f: api_flatten, t: api_text} = $api;
  const {_m0, _m1, _m2, _m3, _m4, _m5, _m6, _m7, _m8, _m9, _m10} = $ctx;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.surfaceClass),
    key: 0
  }, [api_static_fragment($fragment1$3, 2), api_static_fragment($fragment2$2, 4), api_static_fragment($fragment3$2, 6), api_static_fragment($fragment4$2, 8), api_element("div", stc0$4, [$cmp.showCardBar ? api_fragment(10, [api_element("div", stc1$4, [$cmp.selectable ? api_fragment(12, [api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
    props: {
      "label": $cmp.selectAllLabel,
      "tone": $cmp.tone,
      "checked": $cmp.allSelected,
      "indeterminate": $cmp.someSelected
    },
    key: 13,
    on: _m0 || ($ctx._m0 = {
      "change": api_bind($cmp.handleSelectAll)
    })
  })], 0) : null, $cmp.hasSortable ? api_fragment(14, [api_element("div", stc2$3, [api_static_fragment($fragment5$2, 17), api_element("span", stc3$2, [api_element("select", {
    classMap: stc4$2,
    attrs: stc5$2,
    key: 19,
    on: _m1 || ($ctx._m1 = {
      "change": api_bind($cmp.handleSortSelect)
    })
  }, api_iterator($cmp.sortOptions, function (o) {
    return api_static_fragment($fragment6$2, api_key(21, o.value), [api_static_part(0, {
      attrs: {
        "value": o.value,
        "selected": o.selected ? "" : null
      }
    }, null), api_static_part(1, null, api_dynamic_text(o.label))]);
  })), api_static_fragment($fragment7$2, 23)]), api_static_fragment($fragment8$2, 25, [api_static_part(0, {
    on: _m3 || ($ctx._m3 = {
      "click": api_bind($cmp.handleSortDirection)
    }),
    attrs: {
      "aria-label": $cmp.sortDirectionLabel,
      "title": $cmp.sortDirectionLabel,
      "disabled": $cmp.isUnsorted ? "" : null
    }
  }, null), api_static_part(1, {
    className: api_normalize_class_name($cmp.dirArrowClass)
  }, null)])])], 0) : null])], 0) : null, api_element("div", {
    classMap: stc6$2,
    style: $cmp.scrollStyle,
    key: 26
  }, [api_element("table", {
    classMap: stc7$2,
    attrs: {
      "aria-label": $cmp.label,
      "aria-rowcount": $cmp.totalCount
    },
    key: 27
  }, [api_element("thead", stc8$1, [api_element("tr", stc9$1, api_flatten([$cmp.selectable ? api_fragment(30, [api_element("th", stc10$1, [api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
    props: {
      "label": "Select all rows on this page",
      "hideLabel": true,
      "tone": $cmp.tone,
      "checked": $cmp.allSelected,
      "indeterminate": $cmp.someSelected
    },
    key: 32,
    on: _m4 || ($ctx._m4 = {
      "change": api_bind($cmp.handleSelectAll)
    })
  })])], 0) : null, api_iterator($cmp.headerCells, function (h) {
    return api_element("th", {
      className: api_normalize_class_name(h.className),
      attrs: {
        "scope": "col",
        "aria-sort": h.ariaSort
      },
      key: api_key(33, h.fieldName)
    }, [h.sortable ? api_fragment(34, [api_static_fragment($fragment9$1, 36, [api_static_part(0, {
      on: _m6 || ($ctx._m6 = {
        "click": api_bind($cmp.handleSort)
      }),
      attrs: {
        "data-field": h.fieldName
      }
    }, null), api_static_part(2, null, api_dynamic_text(h.label)), api_static_part(3, {
      className: api_normalize_class_name(h.arrowClass)
    }, null)])], 0) : api_fragment(34, [api_static_fragment($fragment10$1, 38, [api_static_part(1, null, api_dynamic_text(h.label))])], 0)]);
  })]))]), api_element("tbody", stc11$1, api_flatten([api_iterator($cmp.pageRows, function (row) {
    return api_element("tr", {
      className: api_normalize_class_name(row.className),
      attrs: {
        "aria-selected": row.ariaSelected,
        "data-key": row.key
      },
      key: api_key(40, row.key),
      on: _m7 || ($ctx._m7 = {
        "click": api_bind($cmp.handleRowClick)
      })
    }, api_flatten([$cmp.selectable ? api_fragment(41, [api_element("td", {
      classMap: stc12$1,
      key: 42,
      on: _m8 || ($ctx._m8 = {
        "click": api_bind($cmp.stopClick)
      })
    }, [api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
      attrs: {
        "data-key": row.key
      },
      props: {
        "label": row.selectLabel,
        "hideLabel": true,
        "tone": $cmp.tone,
        "checked": row.selected
      },
      key: 43,
      on: _m9 || ($ctx._m9 = {
        "change": api_bind($cmp.handleRowSelect)
      })
    })])], 0) : null, api_iterator(row.cells, function (cell) {
      return api_element("td", {
        className: api_normalize_class_name(cell.className),
        attrs: {
          "data-label": cell.label
        },
        key: api_key(44, cell.key)
      }, [cell.isBadge ? api_fragment(45, [api_static_fragment($fragment11$1, 47, [api_static_part(0, {
        className: api_normalize_class_name(cell.badgeClass)
      }, null), api_static_part(1, null, api_dynamic_text(cell.display))])], 0) : api_fragment(45, [api_text(api_dynamic_text(cell.display))], 0)]);
    })]));
  }), $cmp.isEmpty ? api_fragment(48, [api_static_fragment($fragment12$1, 50, [api_static_part(1, {
    attrs: {
      "colspan": $cmp.colspan
    }
  }, null), api_static_part(2, null, api_dynamic_text($cmp.emptyMessage))])], 0) : null]))])]), $cmp.showPaginator ? api_fragment(51, [api_element("div", stc13$1, [api_custom_element("c-silica-paginator", __lwc_component_class_internal$5, {
    props: {
      "totalItems": $cmp.totalCount,
      "pageSize": $cmp.pageSize,
      "page": $cmp.currentPage,
      "tone": $cmp.tone,
      "showSummary": true
    },
    key: 53,
    on: _m10 || ($ctx._m10 = {
      "pagechange": api_bind($cmp.handlePage)
    })
  })])], 0) : null])]), api_element("div", stc14$1)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$4 = registerTemplate(tmpl$4);
tmpl$4.stylesheets = [];
tmpl$4.stylesheetToken = "lwc-17vd3b66i6i";
if (_implicitStylesheets$4) {
  tmpl$4.stylesheets.push.apply(tmpl$4.stylesheets, _implicitStylesheets$4);
}
freezeTemplate(tmpl$4);

const BADGE_VARIANTS = new Set(['success', 'warning', 'error', 'info', 'neutral']);
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

// rows become cards below this width (of the table itself, not the screen), or
// whenever the columns would not fit without scrolling sideways
const CARD_BREAKPOINT = 600;
const ALIGN_RIGHT = new Set(['number', 'currency', 'percent']);

/**
 * Data table on a glass surface: sortable columns, row selection, built-in pagination.
 *
 * columns: [{ label, fieldName, type, sortable, currencyCode, variants }]
 *   type: text (default) | number | currency | percent (0.25 → 25%) | date | badge
 *   variants (badge only): { 'Closed Won': 'success', 'Closed Lost': 'error', … }
 *   badge variants: neutral | success | warning | error | info
 * data: array of objects; key-field names the unique id field (default "id").
 *
 * Events:
 *   sort          { fieldName, sortDirection }  (rows are also sorted in place
 *                                                unless external-sort is set)
 *   rowselection  { selectedRows }
 *   rowclick      { row }
 *
 * Responsive: layout="auto" (default) switches to stacked cards, one per row with
 * "label  value" lines, when the table is narrower than 600px or its columns would
 * not fit. The header turns into
 * a toolbar with "Select all" and a "Sort by" picker. layout="table" or "cards" fixes one layout.
 */
class SilicaDatatable extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.keyField = 'id';
    this.label = 'Data table';
    this.selectable = false;
    /** Rows per page. 0 shows every row without a paginator. */
    this.pageSize = 0;
    /** CSS length; the body scrolls under a sticky header beyond this. */
    this.maxHeight = void 0;
    /** Don't sort locally; only fire `sort` (for server-side sorting). */
    this.externalSort = false;
    this.emptyMessage = 'No records to display';
    /** light | dark */
    this.tone = 'light';
    this.disableLiquid = false;
    /** auto | table | cards */
    this.layout = 'auto';
    this._columns = [];
    this._data = [];
    this._sortedBy = void 0;
    this._sortDirection = 'asc';
    this._selected = new Set();
    this._page = 1;
    this._narrow = false;
    this._width = 0;
    this._tableWidth = 0;
  }
  // natural width of the columns, measured in table layout

  get columns() {
    return this._columns;
  }
  set columns(v) {
    this._columns = Array.isArray(v) ? v : [];
  }
  get data() {
    return this._data;
  }
  set data(v) {
    this._data = Array.isArray(v) ? v : [];
    // drop selections that no longer exist
    const keys = new Set(this._data.map(r => this._keyOf(r)));
    this._selected = new Set([...this._selected].filter(k => keys.has(k)));
  }
  get sortedBy() {
    return this._sortedBy;
  }
  set sortedBy(v) {
    this._sortedBy = v;
  }

  /** asc | desc */
  get sortedDirection() {
    return this._sortDirection;
  }
  set sortedDirection(v) {
    this._sortDirection = v === 'desc' ? 'desc' : 'asc';
  }

  /** Keys of the selected rows. Set it to preselect. */
  get selectedRows() {
    return this._data.filter(r => this._selected.has(this._keyOf(r)));
  }
  get selectedRowKeys() {
    return [...this._selected];
  }
  set selectedRowKeys(v) {
    this._selected = new Set((Array.isArray(v) ? v : []).map(String));
  }
  get isCards() {
    if (this.layout === 'cards') return true;
    if (this.layout === 'table') return false;
    return this._narrow;
  }
  get surfaceClass() {
    return `lg dt${this.tone === 'dark' ? ' lg--dark dt--dark' : ''}${this.isCards ? ' dt--cards' : ''}${this.isCards && this._width >= 520 ? ' dt--cards-wide' : ''}${this.selectable ? ' dt--selectable' : ''}`;
  }
  renderedCallback() {
    if (!this._stopWidth) {
      const root = this.template.querySelector('.dt');
      if (root) {
        this._stopWidth = observeWidth(root, w => {
          this._width = w;
          this._updateNarrow();
        });
      }
    }
    if (!this.isCards) {
      const table = this.template.querySelector('.dt-table');
      if (table && table.scrollWidth !== this._tableWidth) {
        this._tableWidth = table.scrollWidth;
        this._updateNarrow();
      }
    }
    super.renderedCallback();
  }
  _updateNarrow() {
    const need = Math.max(CARD_BREAKPOINT, this._tableWidth);
    const narrow = this._width > 0 && this._width < need;
    if (narrow !== this._narrow) this._narrow = narrow;
  }
  disconnectedCallback() {
    if (this._stopWidth) this._stopWidth();
    this._stopWidth = null;
    super.disconnectedCallback();
  }
  get scrollStyle() {
    const h = safeCssLength(this.maxHeight, '');
    return h ? `max-height:${h}` : '';
  }

  /** A row's key: its key-field value, or its position in `data` when that is missing. */
  _keyOf(row) {
    const v = row ? row[this.keyField] : undefined;
    return v !== undefined && v !== null ? String(v) : `__row-${this._data.indexOf(row)}`;
  }
  get selectAllLabel() {
    return this.showPaginator ? 'Select page' : 'Select all';
  }
  get colspan() {
    return this._columns.length + (this.selectable ? 1 : 0);
  }
  get totalCount() {
    return this._data.length;
  }
  get isEmpty() {
    return this._data.length === 0;
  }
  get showPaginator() {
    return Number(this.pageSize) > 0 && this._data.length > Number(this.pageSize);
  }
  get pageCount() {
    const size = Number(this.pageSize);
    return size > 0 ? Math.max(1, Math.ceil(this._data.length / size)) : 1;
  }
  get currentPage() {
    return Math.min(this._page, this.pageCount);
  }
  get headerCells() {
    return this._columns.map(c => {
      const sorted = this._sortedBy === c.fieldName;
      let className = 'dt-th';
      if (ALIGN_RIGHT.has(c.type)) className += ' dt-right';
      if (sorted) className += ' dt-th--sorted';
      return {
        label: c.label,
        fieldName: c.fieldName,
        sortable: Boolean(c.sortable),
        className,
        ariaSort: c.sortable ? sorted ? this._sortDirection === 'asc' ? 'ascending' : 'descending' : 'none' : undefined,
        arrowClass: `dt-arrow${sorted ? ' dt-arrow--on' : ''}${sorted && this._sortDirection === 'asc' ? ' dt-arrow--asc' : ''}`
      };
    });
  }
  get sortedData() {
    const rows = [...this._data];
    if (this.externalSort || !this._sortedBy) return rows;
    const col = this._columns.find(c => c.fieldName === this._sortedBy) || {};
    const dir = this._sortDirection === 'desc' ? -1 : 1;
    const field = this._sortedBy;
    const value = r => {
      const v = r[field];
      if (v === undefined || v === null || v === '') return null;
      if (col.type === 'date') return Date.parse(v);
      if (ALIGN_RIGHT.has(col.type)) return Number(v);
      return v;
    };
    rows.sort((a, b) => {
      const va = value(a);
      const vb = value(b);
      if (va === null && vb === null) return 0;
      if (va === null) return 1; // blanks last
      if (vb === null) return -1;
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      return String(va).localeCompare(String(vb), undefined, {
        numeric: true,
        sensitivity: 'base'
      }) * dir;
    });
    return rows;
  }
  get visibleData() {
    const rows = this.sortedData;
    const size = Number(this.pageSize);
    if (!(size > 0)) return rows;
    const start = (this.currentPage - 1) * size;
    return rows.slice(start, start + size);
  }
  get pageRows() {
    return this.visibleData.map((row, i) => {
      const key = this._keyOf(row);
      const selected = this._selected.has(key);
      const first = this._columns[0];
      const name = first ? row[first.fieldName] : key;
      return {
        key,
        selected,
        ariaSelected: this.selectable ? String(selected) : undefined,
        selectLabel: `Select ${name}`,
        className: `dt-row${selected ? ' dt-row--selected' : ''}`,
        cells: this._columns.map(c => this._cell(row, c))
      };
    });
  }
  get allSelected() {
    const rows = this.pageRows;
    return rows.length > 0 && rows.every(r => r.selected);
  }
  get someSelected() {
    const rows = this.pageRows;
    return !this.allSelected && rows.some(r => r.selected);
  }
  _cell(row, col) {
    const raw = row[col.fieldName];
    let className = 'dt-td';
    if (ALIGN_RIGHT.has(col.type)) className += ' dt-right dt-num';
    if (col === this._columns[0]) className += ' dt-td--primary';
    const cell = {
      key: col.fieldName,
      className,
      label: col.label,
      display: this._format(raw, col),
      isBadge: false
    };
    if (col.type === 'badge' && raw !== undefined && raw !== null && raw !== '') {
      const wanted = col.variants && col.variants[raw];
      const variant = BADGE_VARIANTS.has(wanted) ? wanted : 'neutral';
      cell.isBadge = true;
      cell.badgeClass = `dt-badge dt-badge--${variant}`;
    }
    return cell;
  }
  _format(value, col) {
    if (value === undefined || value === null || value === '') return '';
    try {
      switch (col.type) {
        case 'number':
          return new Intl.NumberFormat(undefined, {
            maximumFractionDigits: 2
          }).format(value);
        case 'currency':
          {
            // whole amounts drop the cents; anything else keeps the currency's decimals
            const whole = Number.isInteger(Number(value));
            return new Intl.NumberFormat(undefined, {
              style: 'currency',
              currency: col.currencyCode || 'USD',
              ...(whole ? {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
              } : {})
            }).format(value);
          }
        case 'percent':
          return new Intl.NumberFormat(undefined, {
            style: 'percent',
            maximumFractionDigits: 1
          }).format(value);
        case 'date':
          {
            // Salesforce date fields arrive as YYYY-MM-DD, which JavaScript reads as
            // UTC midnight: format those in UTC so they don't show the day before
            // west of Greenwich. Datetimes keep the user's time zone.
            const d = new Date(value);
            const opts = {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            };
            if (DATE_ONLY.test(String(value))) opts.timeZone = 'UTC';
            return Number.isNaN(d.getTime()) ? String(value) : new Intl.DateTimeFormat(undefined, opts).format(d);
          }
        default:
          return String(value);
      }
    } catch (e) {
      return String(value);
    }
  }
  _emitSelection() {
    this.dispatchEvent(new CustomEvent('rowselection', {
      detail: {
        selectedRows: this.selectedRows
      }
    }));
  }
  handleSort(event) {
    const field = event.currentTarget.dataset.field;
    if (this._sortedBy === field) {
      this._applySort(field, this._sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      this._applySort(field, 'asc');
    }
  }
  _applySort(field, direction) {
    this._sortedBy = field;
    this._sortDirection = direction;
    this._page = 1;
    this.dispatchEvent(new CustomEvent('sort', {
      detail: {
        fieldName: field,
        sortDirection: direction
      }
    }));
  }

  // ---- card layout toolbar: select all + "Sort by" picker ----

  get sortableColumns() {
    return this._columns.filter(c => c.sortable);
  }
  get hasSortable() {
    return this.sortableColumns.length > 0;
  }
  get showCardBar() {
    return this.isCards && (this.selectable || this.hasSortable);
  }
  get isUnsorted() {
    return !this._sortedBy;
  }
  get sortOptions() {
    const options = this.sortableColumns.map(c => ({
      value: c.fieldName,
      label: c.label,
      selected: c.fieldName === this._sortedBy
    }));
    if (!this._sortedBy) options.unshift({
      value: '',
      label: 'None',
      selected: true
    });
    return options;
  }
  get sortDirectionLabel() {
    return this._sortDirection === 'desc' ? 'Descending, switch to ascending' : 'Ascending, switch to descending';
  }
  get dirArrowClass() {
    return `dt-dir-arrow${this._sortDirection === 'asc' ? ' dt-arrow--asc' : ''}`;
  }
  handleSortSelect(event) {
    const field = event.target.value;
    if (field) this._applySort(field, 'asc');
  }
  handleSortDirection() {
    if (this._sortedBy) this._applySort(this._sortedBy, this._sortDirection === 'asc' ? 'desc' : 'asc');
  }
  handleSelectAll(event) {
    const checked = event.detail.checked;
    const next = new Set(this._selected);
    this.pageRows.forEach(r => checked ? next.add(r.key) : next.delete(r.key));
    this._selected = next;
    this._emitSelection();
  }
  handleRowSelect(event) {
    const key = event.currentTarget.dataset.key;
    const next = new Set(this._selected);
    if (event.detail.checked) next.add(key);else next.delete(key);
    this._selected = next;
    this._emitSelection();
  }
  stopClick(event) {
    event.stopPropagation();
  }
  handleRowClick(event) {
    const key = event.currentTarget.dataset.key;
    const row = this._data.find(r => this._keyOf(r) === key);
    if (row) this.dispatchEvent(new CustomEvent('rowclick', {
      detail: {
        row
      }
    }));
  }
  handlePage(event) {
    this._page = event.detail.page;
    const scroller = this.template.querySelector('.dt-scroll');
    if (scroller) scroller.scrollTop = 0;
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaDatatable, {
  publicProps: {
    keyField: {
      config: 0
    },
    label: {
      config: 0
    },
    selectable: {
      config: 0
    },
    pageSize: {
      config: 0
    },
    maxHeight: {
      config: 0
    },
    externalSort: {
      config: 0
    },
    emptyMessage: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    layout: {
      config: 0
    },
    columns: {
      config: 3
    },
    data: {
      config: 3
    },
    sortedBy: {
      config: 3
    },
    sortedDirection: {
      config: 3
    },
    selectedRows: {
      config: 1
    },
    selectedRowKeys: {
      config: 3
    }
  },
  fields: ["_columns", "_data", "_sortedBy", "_sortDirection", "_selected", "_page", "_narrow", "_width", "_tableWidth"]
});
const __lwc_component_class_internal$4 = registerComponent(SilicaDatatable, {
  tmpl: _tmpl$4,
  sel: "c-silica-datatable",
  apiVersion: 66
});

function stylesheet$2(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  var suffixToken = token ? ("-" + token) : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.bd" + shadowSelector + " {position: relative;overflow: hidden;border-radius: var(--silica-backdrop-radius, 20px);background: var(--_bd-base);color: #0b0b0f;}.bd--aurora" + shadowSelector + " {--_bd-base: linear-gradient(135deg, #e0e7ff 0%, #fce7f3 50%, #dbeafe 100%);--_bd-1: #7c3aed;--_bd-2: #06b6d4;--_bd-3: #f472b6;}.bd--sunset" + shadowSelector + " {--_bd-base: linear-gradient(160deg, #fff1e6 0%, #ffd6c9 45%, #fbc2eb 100%);--_bd-1: #f97316;--_bd-2: #e11d48;--_bd-3: #facc15;}.bd--ocean" + shadowSelector + " {--_bd-base: linear-gradient(180deg, #cffafe 0%, #bae6fd 50%, #c7d2fe 100%);--_bd-1: #0ea5e9;--_bd-2: #14b8a6;--_bd-3: #6366f1;}.bd--graphite" + shadowSelector + " {--_bd-base: linear-gradient(160deg, #0f172a 0%, #1e1b4b 55%, #111827 100%);--_bd-1: #6366f1;--_bd-2: #0ea5e9;--_bd-3: #db2777;color: #ffffff;}.bd--dusk" + shadowSelector + " {--_bd-base:\n radial-gradient(120% 60% at 50% 115%, rgba(240, 150, 180, 0.42), transparent 60%),\n linear-gradient(180deg, #3a4896 0%, #5462b4 30%, #7270c0 55%, #9682c4 78%, #6a5aa6 100%);--_bd-1: #f7b6c8;--_bd-2: #9fb4ff;--_bd-3: #ffc9d6;color: #ffffff;}.bd--dusk" + shadowSelector + " .blob" + shadowSelector + " {opacity: 0.55;filter: blur(70px);}.bd--dusk" + shadowSelector + " .blob-3" + shadowSelector + " {width: 70%;left: 10%;bottom: -30%;}.bd--dusk" + shadowSelector + " .grain" + shadowSelector + " {display: none;}.bd--dusk" + shadowSelector + "::after {content: '';position: absolute;inset: 0;pointer-events: none;background: radial-gradient(140% 100% at 50% 40%, transparent 55%, rgba(20, 16, 60, 0.35) 100%);}.bd--photo" + shadowSelector + " {--_bd-base: linear-gradient(180deg, #141428 0%, #2a2346 45%, #151a2c 100%);--_bd-1: #7a5cc8;--_bd-2: #3b4f8f;--_bd-3: #c08aa8;color: #fff;}.bd--photo" + shadowSelector + " .blob" + shadowSelector + ",.bd--photo" + shadowSelector + " .grain" + shadowSelector + " {display: none;}.bd--photo" + shadowSelector + "::after {content: '';position: absolute;inset: 0;pointer-events: none;background:\n radial-gradient(130% 100% at 50% 40%, transparent 45%, rgba(6, 6, 18, 0.5) 100%),\n rgba(8, 8, 20, 0.18);}.bd--image" + shadowSelector + " {background:\n var(--_bd-image) center / cover no-repeat,\n var(--_bd-base);}.bd--image" + shadowSelector + " .blob" + shadowSelector + " {opacity: 0.35;}.bd-art" + shadowSelector + " {position: absolute;inset: 0;pointer-events: none;}.blob" + shadowSelector + " {position: absolute;border-radius: 50%;filter: blur(40px);opacity: 0.75;animation: drift" + suffixToken + " 22s ease-in-out infinite alternate;}.blob-1" + shadowSelector + " {width: 46%;aspect-ratio: 1;left: -8%;top: -12%;background: radial-gradient(circle at 30% 30%, var(--_bd-1), transparent 70%);}.blob-2" + shadowSelector + " {width: 40%;aspect-ratio: 1;right: -6%;top: 18%;background: radial-gradient(circle at 60% 40%, var(--_bd-2), transparent 70%);animation-duration: 26s;animation-direction: alternate-reverse;}.blob-3" + shadowSelector + " {width: 36%;aspect-ratio: 1;left: 28%;bottom: -18%;background: radial-gradient(circle at 50% 50%, var(--_bd-3), transparent 70%);animation-duration: 30s;}.grain" + shadowSelector + " {position: absolute;inset: 0;background-image:\n repeating-linear-gradient(\n 115deg,\n rgba(255, 255, 255, 0.0) 0 22px,\n rgba(255, 255, 255, 0.22) 22px 24px\n );mix-blend-mode: soft-light;}.bd-content" + shadowSelector + " {position: relative;z-index: 1;padding: var(--silica-backdrop-padding, 24px);}@media (max-width: 480px) {.bd-content" + shadowSelector + " {padding: var(--silica-backdrop-padding, 12px);}}.bd--still" + shadowSelector + " .blob" + shadowSelector + " {animation: none;}@keyframes drift" + suffixToken + " {0% {transform: translate(0, 0) scale(1);}50% {transform: translate(6%, 8%) scale(1.08);}100% {transform: translate(-4%, 4%) scale(0.96);}}@media (prefers-reduced-motion: reduce) {.blob" + shadowSelector + " {animation: none;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$2 = [stylesheet$2];

const $fragment1$2 = parseFragment`<div class="bd-art${0}" aria-hidden="true"${2}><span class="blob blob-1${0}"${2}></span><span class="blob blob-2${0}"${2}></span><span class="blob blob-3${0}"${2}></span><span class="grain${0}"${2}></span></div>`;
const stc0$3 = {
  classMap: {
    "bd-content": true
  },
  key: 3
};
const stc1$3 = {
  key: 4
};
const stc2$2 = [];
function tmpl$3($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, st: api_static_fragment, s: api_slot, h: api_element} = $api;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.rootClass),
    style: $cmp.rootStyle,
    key: 0
  }, [api_static_fragment($fragment1$2, 2), api_element("div", stc0$3, [api_slot("", stc1$3, stc2$2, $slotset)])])];
  /*LWC compiler v9.7.2*/
}
var _tmpl$3 = registerTemplate(tmpl$3);
tmpl$3.slots = [""];
tmpl$3.stylesheets = [];
tmpl$3.stylesheetToken = "lwc-6fm9p2k94gg";
if (_implicitStylesheets$2) {
  tmpl$3.stylesheets.push.apply(tmpl$3.stylesheets, _implicitStylesheets$2);
}
freezeTemplate(tmpl$3);

var DEFAULT_PHOTO = './resources/silicaPhoto.jpg';

const PRESETS = new Set(['aurora', 'sunset', 'ocean', 'graphite', 'dusk', 'photo']);
// "photo" shows image-url when given, otherwise the bundled silicaPhoto static
// resource. Replace that resource to change the default photo org-wide.
const PHOTOS = {
  photo: DEFAULT_PHOTO
};

/**
 * Wallpaper container. Glass needs something colourful behind it, and most
 * Lightning pages are flat white, so wrap glass components in this.
 */
class SilicaBackdrop extends LightningElement {
  constructor(...args) {
    super(...args);
    /** aurora | sunset | ocean | graphite | dusk | photo */
    this.preset = 'aurora';
    /** Background image URL. With preset="photo" it replaces the default photo;
        with other presets it is drawn under the colour blobs. */
    this.imageUrl = void 0;
    /** One CSS length, e.g. 480px, 100vh or 100%. Anything else falls back to 360px. */
    this.minHeight = '360px';
    /** Disable the slow blob drift. */
    this.still = false;
  }
  get presetName() {
    return PRESETS.has(this.preset) ? this.preset : 'aurora';
  }

  /** image-url wins; otherwise a photo preset supplies its own image */
  get image() {
    return this.imageUrl || PHOTOS[this.presetName];
  }
  get rootClass() {
    const p = this.presetName;
    const hasImage = Boolean(this.image && safeCssUrl(this.image));
    return `bd bd--${p}${hasImage ? ' bd--image' : ''}${this.still ? ' bd--still' : ''}`;
  }
  get rootStyle() {
    // both values are validated, not escaped: anything unexpected is dropped
    const parts = [`min-height:${safeCssLength(this.minHeight, '360px')}`];
    const url = this.image ? safeCssUrl(this.image) : '';
    if (url) parts.push(`--_bd-image:${url}`);
    return parts.join(';');
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaBackdrop, {
  publicProps: {
    preset: {
      config: 0
    },
    imageUrl: {
      config: 0
    },
    minHeight: {
      config: 0
    },
    still: {
      config: 0
    }
  }
});
const __lwc_component_class_internal$3 = registerComponent(SilicaBackdrop, {
  tmpl: _tmpl$3,
  sel: "c-silica-backdrop",
  apiVersion: 66
});

function stylesheet$1(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  var suffixToken = token ? ("-" + token) : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: contents;}.overlay" + shadowSelector + " {position: fixed;inset: 0;z-index: 9000;display: flex;align-items: center;justify-content: center;padding: 24px;}.scrim" + shadowSelector + " {position: absolute;inset: 0;background: rgba(10, 12, 20, 0.28);-webkit-backdrop-filter: blur(2px);backdrop-filter: blur(2px);animation: fade" + suffixToken + " 0.25s ease both;}.sentinel" + shadowSelector + " {position: absolute;width: 1px;height: 1px;overflow: hidden;}.lg.sheet" + shadowSelector + " {--_lg-radius: var(--silica-radius, 32px);--_lg-tint: var(--silica-tint, rgba(255, 255, 255, 0.38));--_lg-shadow: 0 30px 80px -20px rgba(10, 12, 20, 0.45);--silica-bezel: 28px;width: min(520px, 100%);max-height: calc(100% - 48px);display: flex;flex-direction: column;animation: rise" + suffixToken + " 0.45s cubic-bezier(0.34, 1.4, 0.64, 1) both;}.lg--dark.sheet" + shadowSelector + " {--_lg-tint: var(--silica-tint, rgba(22, 22, 28, 0.5));}.sheet-body" + shadowSelector + " {display: flex;flex-direction: column;min-height: 0;padding: 22px 24px 20px;}.sheet-header" + shadowSelector + " {display: flex;align-items: center;justify-content: space-between;gap: 12px;margin-bottom: 10px;}.sheet-title" + shadowSelector + " {margin: 0;font-size: 20px;font-weight: 700;letter-spacing: -0.02em;}.close" + shadowSelector + " {flex: none;width: 30px;height: 30px;border-radius: 50%;border: 0;display: grid;place-items: center;color: inherit;cursor: pointer;background: var(--silica-control-track, rgba(120, 120, 128, 0.2));}.close:hover" + shadowSelector + " {background: var(--silica-control-track-hover, rgba(120, 120, 128, 0.32));}.sheet-slot" + shadowSelector + " {overflow: auto;font-size: 15px;line-height: 1.5;}.sheet-footer" + shadowSelector + " {display: flex;justify-content: flex-end;gap: 10px;margin-top: 18px;}@keyframes fade" + suffixToken + " {from {opacity: 0;}}@keyframes rise" + suffixToken + " {from {transform: translateY(24px) scale(0.96);}}@media (prefers-reduced-motion: reduce) {.scrim" + shadowSelector + ", .lg.sheet" + shadowSelector + " {animation: none;}}@media (max-width: 480px) {.overlay" + shadowSelector + " {align-items: flex-end;padding: 8px 8px calc(8px + env(safe-area-inset-bottom, 0px));}.lg.sheet" + shadowSelector + " {--_lg-radius: var(--silica-radius, 28px);width: 100%;max-height: 88vh;max-height: 88dvh;}.sheet-body" + shadowSelector + " {padding: 18px 18px 16px;}.sheet-footer" + shadowSelector + " {flex-wrap: wrap;}}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets$1 = [stylesheet0, stylesheet$1];

const $fragment1$1 = parseFragment`<div class="scrim${0}"${2}></div>`;
const $fragment2$1 = parseFragment`<span class="sentinel${0}" tabindex="0"${2}></span>`;
const $fragment3$1 = parseFragment`<span class="lg-blur${0}"${2}></span>`;
const $fragment4$1 = parseFragment`<span class="lg-refract${0}"${2}></span>`;
const $fragment5$1 = parseFragment`<span class="lg-tint${0}"${2}></span>`;
const $fragment6$1 = parseFragment`<span class="lg-rim${0}"${2}></span>`;
const $fragment7$1 = parseFragment`<header class="sheet-header${0}"${2}><h2${"a1:id"} class="sheet-title${0}"${2}>${"t2"}</h2><button class="close lg-focus${0}" type="button" aria-label="Close"${2}><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"${3}><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"${3}/></svg></button></header>`;
const $fragment8$1 = parseFragment`<span class="sentinel${0}" tabindex="0"${2}></span>`;
const stc0$2 = {
  "overlay": true
};
const stc1$2 = {
  classMap: {
    "lg-content": true,
    "sheet-body": true
  },
  key: 15
};
const stc2$1 = {
  classMap: {
    "sheet-slot": true
  },
  key: 18
};
const stc3$1 = {
  key: 19
};
const stc4$1 = [];
const stc5$1 = {
  classMap: {
    "sheet-footer": true
  },
  key: 20
};
const stc6$1 = {
  attrs: {
    "name": "footer"
  },
  key: 21
};
const stc7$1 = {
  classMap: {
    "lg-defs": true
  },
  context: {
    lwc: {
      dom: "manual"
    }
  },
  key: 24
};
function tmpl$2($api, $cmp, $slotset, $ctx) {
  const {b: api_bind, sp: api_static_part, st: api_static_fragment, ncls: api_normalize_class_name, gid: api_scoped_id, d: api_dynamic_text, s: api_slot, h: api_element, fr: api_fragment} = $api;
  const {_m0, _m1, _m2, _m3, _m4, _m5, _m6, _m7} = $ctx;
  return [$cmp.open ? api_fragment(0, [api_element("div", {
    classMap: stc0$2,
    key: 1,
    on: _m0 || ($ctx._m0 = {
      "keydown": api_bind($cmp.handleKeydown)
    })
  }, [api_static_fragment($fragment1$1, 3, [api_static_part(0, {
    on: _m2 || ($ctx._m2 = {
      "click": api_bind($cmp.handleScrimClick)
    })
  }, null)]), api_static_fragment($fragment2$1, 5, [api_static_part(0, {
    on: _m4 || ($ctx._m4 = {
      "focus": api_bind($cmp.handleSentinel)
    })
  }, null)]), api_element("section", {
    className: api_normalize_class_name($cmp.surfaceClass),
    attrs: {
      "role": "dialog",
      "aria-modal": "true",
      "aria-labelledby": api_scoped_id("silica-modal-heading")
    },
    key: 6
  }, [api_static_fragment($fragment3$1, 8), api_static_fragment($fragment4$1, 10), api_static_fragment($fragment5$1, 12), api_static_fragment($fragment6$1, 14), api_element("div", stc1$2, [api_static_fragment($fragment7$1, 17, [api_static_part(1, {
    attrs: {
      "id": api_scoped_id("silica-modal-heading")
    }
  }, null), api_static_part(2, null, api_dynamic_text($cmp.heading)), api_static_part(3, {
    on: _m5 || ($ctx._m5 = {
      "click": api_bind($cmp.handleClose)
    })
  }, null)]), api_element("div", stc2$1, [api_slot("", stc3$1, stc4$1, $slotset)]), api_element("footer", stc5$1, [api_slot("footer", stc6$1, stc4$1, $slotset)])])]), api_static_fragment($fragment8$1, 23, [api_static_part(0, {
    on: _m7 || ($ctx._m7 = {
      "focus": api_bind($cmp.handleSentinel)
    })
  }, null)])])], 0) : null, api_element("div", stc7$1)];
  /*LWC compiler v9.7.2*/
}
var _tmpl$2 = registerTemplate(tmpl$2);
tmpl$2.slots = ["", "footer"];
tmpl$2.stylesheets = [];
tmpl$2.stylesheetToken = "lwc-57jdklv5k97";
if (_implicitStylesheets$1) {
  tmpl$2.stylesheets.push.apply(tmpl$2.stylesheets, _implicitStylesheets$1);
}
freezeTemplate(tmpl$2);

/**
 * Glass dialog. Controlled: the parent sets `open` and listens for `close`
 * (fired on Esc, the close button, or a click on the scrim).
 * The default slot is the body; slot="footer" holds the actions.
 */
class SilicaModal extends SilicaSurface(LightningElement) {
  constructor(...args) {
    super(...args);
    this.heading = void 0;
    /** light | dark */
    this.tone = 'light';
    /** Keep the modal open when the scrim is clicked. */
    this.disableScrimClose = false;
    this.disableLiquid = false;
    this._open = false;
    this._returnFocus = void 0;
    this._needsFocus = false;
  }
  get open() {
    return this._open;
  }
  set open(value) {
    const next = Boolean(value);
    if (next && !this._open) {
      this._returnFocus = deepActiveElement();
      this._needsFocus = true;
    }
    if (!next && this._open) {
      this._restoreFocus();
    }
    this._open = next;
  }
  get surfaceClass() {
    return `lg sheet${this.tone === 'dark' ? ' lg--dark' : ''}`;
  }
  renderedCallback() {
    if (this._open && this._needsFocus) {
      this._needsFocus = false;
      const close = this.template.querySelector('.close');
      if (close) close.focus();
    }
    super.renderedCallback();
  }
  _restoreFocus() {
    const target = this._returnFocus;
    this._returnFocus = undefined;
    if (target && typeof target.focus === 'function') {
      Promise.resolve().then(() => target.focus());
    }
  }
  _requestClose() {
    this.dispatchEvent(new CustomEvent('close'));
  }
  handleClose() {
    this._requestClose();
  }
  handleScrimClick() {
    if (!this.disableScrimClose) this._requestClose();
  }
  handleKeydown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this._requestClose();
    }
  }

  /** Focus left the dialog by tabbing: send it back to the close button. */
  handleSentinel() {
    const close = this.template.querySelector('.close');
    if (close) close.focus();
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaModal, {
  publicProps: {
    heading: {
      config: 0
    },
    tone: {
      config: 0
    },
    disableScrimClose: {
      config: 0
    },
    disableLiquid: {
      config: 0
    },
    open: {
      config: 3
    }
  },
  fields: ["_open", "_returnFocus", "_needsFocus"]
});
const __lwc_component_class_internal$2 = registerComponent(SilicaModal, {
  tmpl: _tmpl$2,
  sel: "c-silica-modal",
  apiVersion: 66
});

function stylesheet(token, useActualHostSelector, useNativeDirPseudoclass) {
  var shadowSelector = token ? ("[" + token + "]") : "";
  var hostSelector = token ? ("[" + token + "-host]") : "";
  return ((useActualHostSelector ? ":host {" : hostSelector + " {")) + "display: block;}.theme" + shadowSelector + " {display: contents;}.theme--frost" + shadowSelector + " {--silica-liquid: 0;--silica-rim-opacity: 0;--silica-blur: 30px;--silica-saturate: 115%;--silica-tint: rgba(238, 236, 255, 0.14);--silica-border: rgba(255, 255, 255, 0.24);--silica-glow: rgba(255, 255, 255, 0.05);--silica-shadow: 0 16px 48px -20px rgba(24, 16, 64, 0.45);--silica-button-shadow: 0 6px 20px -10px rgba(24, 16, 64, 0.45);--silica-radius: 18px;--silica-field-radius: 12px;--silica-text: rgba(255, 255, 255, 0.94);--silica-accent: #cdbdff;--silica-on-accent: #1e1745;--silica-on-tinted: #ffffff;--silica-prominent-mix: 92%;--silica-error: #ffb4ab;--silica-field-tint: rgba(255, 255, 255, 0.07);--silica-field-tint-focus: rgba(255, 255, 255, 0.13);--silica-thumb-tint: rgba(255, 255, 255, 0.2);--silica-knob-tint: rgba(255, 255, 255, 0.9);--silica-control-track: rgba(255, 255, 255, 0.18);--silica-control-track-hover: rgba(255, 255, 255, 0.26);--silica-control-fill: rgba(255, 255, 255, 0.08);--silica-control-border: rgba(255, 255, 255, 0.4);--silica-table-head: rgba(255, 255, 255, 0.06);--silica-table-line: rgba(255, 255, 255, 0.12);--silica-table-hover: rgba(255, 255, 255, 0.06);--silica-badge-text: rgba(255, 255, 255, 0.92);--silica-badge-bg: rgba(255, 255, 255, 0.08);--silica-badge-border: rgba(255, 255, 255, 0.24);--silica-badge-dot: block;color: rgba(255, 255, 255, 0.94);text-shadow: 0 1px 2px rgba(20, 16, 60, 0.22);}.theme--frost-dark" + shadowSelector + " {--silica-liquid: 0;--silica-rim-opacity: 0;--silica-blur: 34px;--silica-saturate: 125%;--silica-tint: rgba(16, 14, 30, 0.42);--silica-clear-tint: rgba(16, 14, 30, 0.24);--silica-clear-blur: 18px;--silica-tinted-tint: color-mix(in srgb, #b9a8ff 30%, rgba(16, 14, 30, 0.42));--silica-border: rgba(255, 255, 255, 0.14);--silica-glow: rgba(255, 255, 255, 0.04);--silica-shadow: 0 20px 60px -24px rgba(0, 0, 0, 0.7);--silica-button-shadow: 0 6px 20px -10px rgba(0, 0, 0, 0.6);--silica-radius: 18px;--silica-field-radius: 12px;--silica-text: rgba(255, 255, 255, 0.95);--silica-accent: #b9a8ff;--silica-on-accent: #17122f;--silica-on-tinted: #ffffff;--silica-prominent-mix: 94%;--silica-error: #ffb4ab;--silica-field-tint: rgba(0, 0, 0, 0.22);--silica-field-tint-focus: rgba(0, 0, 0, 0.32);--silica-thumb-tint: rgba(255, 255, 255, 0.16);--silica-knob-tint: rgba(255, 255, 255, 0.92);--silica-control-track: rgba(255, 255, 255, 0.14);--silica-control-track-hover: rgba(255, 255, 255, 0.22);--silica-control-fill: rgba(0, 0, 0, 0.2);--silica-control-border: rgba(255, 255, 255, 0.36);--silica-table-head: rgba(0, 0, 0, 0.18);--silica-table-line: rgba(255, 255, 255, 0.09);--silica-table-hover: rgba(255, 255, 255, 0.05);--silica-badge-text: rgba(255, 255, 255, 0.92);--silica-badge-bg: rgba(255, 255, 255, 0.06);--silica-badge-border: rgba(255, 255, 255, 0.18);--silica-badge-dot: block;color: rgba(255, 255, 255, 0.95);text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);}.theme--frost-dark.theme--on-light" + shadowSelector + " {--silica-tint: rgba(16, 14, 30, 0.6);--silica-clear-tint: rgba(16, 14, 30, 0.48);--silica-tinted-tint: color-mix(in srgb, #b9a8ff 30%, rgba(16, 14, 30, 0.6));--silica-thumb-tint: rgba(255, 255, 255, 0.2);--silica-border: rgba(255, 255, 255, 0.18);}.theme--frost-light" + shadowSelector + " {--silica-liquid: 0;--silica-rim-opacity: 0;--silica-blur: 28px;--silica-saturate: 140%;--silica-tint: rgba(255, 255, 255, 0.42);--silica-border: rgba(255, 255, 255, 0.7);--silica-glow: rgba(255, 255, 255, 0.12);--silica-shadow: 0 16px 48px -24px rgba(30, 27, 75, 0.3);--silica-button-shadow: 0 6px 18px -10px rgba(30, 27, 75, 0.3);--silica-radius: 18px;--silica-field-radius: 12px;--silica-text: #1c1a33;--silica-accent: #5b4bdb;--silica-on-accent: #ffffff;--silica-field-tint: rgba(255, 255, 255, 0.5);--silica-field-tint-focus: rgba(255, 255, 255, 0.75);--silica-thumb-tint: rgba(255, 255, 255, 0.85);--silica-knob-tint: #ffffff;--silica-control-track: rgba(30, 27, 75, 0.12);--silica-control-track-hover: rgba(30, 27, 75, 0.18);--silica-control-fill: rgba(255, 255, 255, 0.7);--silica-control-border: rgba(30, 27, 75, 0.18);--silica-table-head: rgba(255, 255, 255, 0.45);--silica-table-line: rgba(30, 27, 75, 0.08);--silica-table-hover: rgba(255, 255, 255, 0.35);--silica-badge-text: #1c1a33;--silica-badge-bg: rgba(255, 255, 255, 0.55);--silica-badge-border: rgba(30, 27, 75, 0.1);--silica-badge-dot: block;color: #1c1a33;}";
  /*LWC compiler v9.7.2*/
}
var _implicitStylesheets = [stylesheet];

const stc0$1 = {
  key: 1
};
const stc1$1 = [];
function tmpl$1($api, $cmp, $slotset, $ctx) {
  const {ncls: api_normalize_class_name, s: api_slot, h: api_element} = $api;
  return [api_element("div", {
    className: api_normalize_class_name($cmp.themeClass),
    key: 0
  }, [api_slot("", stc0$1, stc1$1, $slotset)])];
  /*LWC compiler v9.7.2*/
}
var _tmpl$1 = registerTemplate(tmpl$1);
tmpl$1.slots = [""];
tmpl$1.stylesheets = [];
tmpl$1.stylesheetToken = "lwc-1uqksi4hpfa";
if (_implicitStylesheets) {
  tmpl$1.stylesheets.push.apply(tmpl$1.stylesheets, _implicitStylesheets);
}
freezeTemplate(tmpl$1);

const THEMES = new Set(['liquid', 'frost', 'frost-dark', 'frost-light']);

/**
 * Restyles every glass component inside it by setting design tokens, which inherit
 * through shadow DOM. Components need no changes.
 *
 *   liquid       default look: specular rim, refraction on Chromium
 *   frost        clean, flat frosted glass: hairline borders, no rim, no refraction.
 *                Follows `tone`: light text and a lavender accent on dark wallpapers,
 *                dark text and an indigo accent on light ones
 *   frost-dark   smoked frosted glass with light text, for photos; on tone="light"
 *                the smoke gets heavier so the text still reads on a pale wallpaper
 *   frost-light  frost with tone="light" fixed
 *
 * Any token can still be overridden on an element inside the theme.
 */
class SilicaTheme extends LightningElement {
  constructor(...args) {
    super(...args);
    /** liquid | frost | frost-dark | frost-light */
    this.name = 'liquid';
    /** What the glass sits on: dark (default) or light. Frost picks its text colour from it. */
    this.tone = 'dark';
  }
  get themeClass() {
    let name = THEMES.has(this.name) ? this.name : 'liquid';
    if (name === 'frost' && this.tone === 'light') name = 'frost-light';
    return `theme theme--${name}${this.tone === 'light' ? ' theme--on-light' : ''}`;
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaTheme, {
  publicProps: {
    name: {
      config: 0
    },
    tone: {
      config: 0
    }
  }
});
const __lwc_component_class_internal$1 = registerComponent(SilicaTheme, {
  tmpl: _tmpl$1,
  sel: "c-silica-theme",
  apiVersion: 66
});

const $fragment1 = parseFragment`<span class="control-label${0}"${2}>Look <span class="control-hint${0}"${2}>how the glass is drawn</span></span>`;
const $fragment2 = parseFragment`<span class="control-label${0}"${2}>Wallpaper <span class="control-hint${0}"${2}>what&#x27;s behind the glass</span></span>`;
const $fragment3 = parseFragment`<span class="photo-status${0}"${2}>${"t1"}</span>`;
const $fragment4 = parseFragment`<input class="photo-input${0}" type="file" accept="image/*" tabindex="-1" aria-hidden="true"${2}>`;
const $fragment5 = parseFragment`<p class="eyebrow${0}"${2}>Silica UI for Lightning</p>`;
const $fragment6 = parseFragment`<h1 class="title${0}"${2}>Frosted, refracting surfaces in plain LWC.</h1>`;
const $fragment7 = parseFragment`<p class="body${0}"${2}>Blur works in every modern browser. Chromium also bends the backdrop at the edges.</p>`;
const $fragment8 = parseFragment`<h2 class="card-title${0}"${2}>Settings</h2>`;
const $fragment9 = parseFragment`<p class="hint${0}"${2}>${"t1"}</p>`;
const $fragment10 = parseFragment`<h2 class="card-title${0}"${2}>Clear variant</h2>`;
const $fragment11 = parseFragment`<p class="body${0}"${2}>Barely-there glass for content over busy backgrounds.</p>`;
const $fragment12 = parseFragment`<p class="hint${0}"${2}>${"t1"}</p>`;
const $fragment13 = parseFragment`<h2 class="card-title${0}"${2}>Tinted variant</h2>`;
const $fragment14 = parseFragment`<p class="body${0}"${2}>Uses --silica-accent. Set it on any ancestor.</p>`;
const $fragment15 = parseFragment`<div class="stat${0}"${2}>$128,400</div>`;
const $fragment16 = parseFragment`<p class="hint${0}"${2}>Pipeline this quarter</p>`;
const $fragment17 = parseFragment`<h2 class="card-title${0}"${2}>New opportunity</h2>`;
const $fragment18 = parseFragment`<h2 class="card-title${0}"${2}>Deal settings</h2>`;
const $fragment19 = parseFragment`<h2 class="card-title${0}"${2}>Priority and options</h2>`;
const $fragment20 = parseFragment`<p class="summary${0}"${2}>${"t1"}</p>`;
const $fragment21 = parseFragment`<p class="hint${0}"${2}>${"t1"}</p>`;
const $fragment22 = parseFragment`<p class="hint on-backdrop${0}"${2}>${"t1"}</p>`;
const $fragment23 = parseFragment`<h2 class="card-title${0}"${2}>Standalone paginator</h2>`;
const $fragment24 = parseFragment`<p class="hint${0}"${2}>${"t1"}</p>`;
const $fragment25 = parseFragment`<p${3}>The sheet refracts whatever is behind it. Press Esc, click the scrim, or use the buttons to close.</p>`;
const stc0 = {
  classMap: {
    "demo": true
  },
  key: 0
};
const stc1 = {
  classMap: {
    "controls": true
  },
  key: 1
};
const stc2 = {
  classMap: {
    "control": true
  },
  key: 2
};
const stc3 = {
  classMap: {
    "control": true
  },
  key: 6
};
const stc4 = {
  classMap: {
    "photo-row": true
  },
  key: 11
};
const stc5 = {
  "label": "Choose your own photo…",
  "size": "small"
};
const stc6 = {
  "label": "Use default",
  "size": "small"
};
const stc7 = {
  classMap: {
    "dock": true
  },
  key: 21
};
const stc8 = {
  classMap: {
    "grid": true
  },
  key: 24
};
const stc9 = {
  "hero": true
};
const stc10 = {
  classMap: {
    "row": true
  },
  key: 32
};
const stc11 = {
  "label": "Open modal",
  "variant": "prominent"
};
const stc12 = {
  props: {
    "label": "Tinted",
    "variant": "tinted"
  },
  key: 35
};
const stc13 = {
  classMap: {
    "stack": true
  },
  key: 40
};
const stc14 = {
  props: {
    "variant": "tinted",
    "interactive": true
  },
  key: 54
};
const stc15 = {
  classMap: {
    "grid": true,
    "grid-2": true
  },
  key: 64
};
const stc16 = {
  "wide": true
};
const stc17 = {
  classMap: {
    "form-grid": true
  },
  key: 68
};
const stc18 = {
  "field": true
};
const stc19 = {
  "data-field": "name"
};
const stc20 = {
  "data-field": "email"
};
const stc21 = {
  "data-field": "amount"
};
const stc22 = {
  "field": true,
  "span-2": true
};
const stc23 = {
  "data-field": "notes"
};
const stc24 = {
  classMap: {
    "stack-wide": true
  },
  key: 77
};
const stc25 = {
  "data-field": "discount"
};
const stc26 = {
  "data-field": "probability"
};
const stc27 = {
  "data-field": "priority"
};
const stc28 = {
  classMap: {
    "stack": true,
    "spaced": true
  },
  key: 85
};
const stc29 = {
  "data-field": "autoSend"
};
const stc30 = {
  "data-field": "terms"
};
const stc31 = {
  classMap: {
    "submit-row": true
  },
  key: 90
};
const stc32 = {
  classMap: {
    "row": true
  },
  key: 93
};
const stc33 = {
  "label": "Save opportunity",
  "variant": "prominent"
};
const stc34 = {
  classMap: {
    "grid": true
  },
  key: 100
};
const stc35 = {
  classMap: {
    "wide": true
  },
  key: 101
};
const stc36 = {
  slotAssignment: "footer",
  classMap: {
    "footer": true
  },
  key: 114
};
const stc37 = {
  "label": "Save",
  "variant": "prominent"
};
function tmpl($api, $cmp, $slotset, $ctx) {
  const {st: api_static_fragment, b: api_bind, c: api_custom_element, h: api_element, d: api_dynamic_text, sp: api_static_part, fr: api_fragment} = $api;
  const {_m0, _m1, _m2, _m3, _m4, _m5, _m6, _m7, _m8, _m9, _m10, _m11, _m12, _m13, _m14, _m15, _m16, _m17, _m18, _m19, _m20, _m21, _m22, _m23, _m24, _m25} = $ctx;
  return [api_element("div", stc0, [api_element("div", stc1, [api_element("div", stc2, [api_static_fragment($fragment1, 4), api_custom_element("c-silica-segmented-control", __lwc_component_class_internal$e, {
    props: {
      "label": "Look",
      "options": $cmp.lookOptions,
      "value": $cmp.look
    },
    key: 5,
    on: _m0 || ($ctx._m0 = {
      "change": api_bind($cmp.handleLook)
    })
  })]), api_element("div", stc3, [api_static_fragment($fragment2, 8), api_custom_element("c-silica-segmented-control", __lwc_component_class_internal$e, {
    props: {
      "label": "Wallpaper",
      "options": $cmp.presetOptions,
      "value": $cmp.preset
    },
    key: 9,
    on: _m1 || ($ctx._m1 = {
      "change": api_bind($cmp.handlePreset)
    })
  })])]), $cmp.isPhoto ? api_fragment(10, [api_element("div", stc4, [api_static_fragment($fragment3, 13, [api_static_part(1, null, api_dynamic_text($cmp.photoStatus))]), api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: stc5,
    key: 14,
    on: _m2 || ($ctx._m2 = {
      "click": api_bind($cmp.choosePhoto)
    })
  }), $cmp.customPhoto ? api_fragment(15, [api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: stc6,
    key: 16,
    on: _m3 || ($ctx._m3 = {
      "click": api_bind($cmp.resetPhoto)
    })
  })], 0) : null, api_static_fragment($fragment4, 18, [api_static_part(0, {
    on: _m5 || ($ctx._m5 = {
      "change": api_bind($cmp.handlePhotoFile)
    })
  }, null)])])], 0) : null, api_custom_element("c-silica-theme", __lwc_component_class_internal$1, {
    props: {
      "name": $cmp.look,
      "tone": $cmp.wallpaperTone
    },
    key: 19
  }, [api_custom_element("c-silica-backdrop", __lwc_component_class_internal$3, {
    props: {
      "preset": $cmp.preset,
      "imageUrl": $cmp.customPhoto,
      "minHeight": "640px"
    },
    key: 20
  }, [api_element("div", stc7, [api_custom_element("c-silica-tab-bar", __lwc_component_class_internal$c, {
    props: {
      "label": "Demo pages",
      "tone": $cmp.tone,
      "items": $cmp.tabs,
      "value": $cmp.tab
    },
    key: 22,
    on: _m6 || ($ctx._m6 = {
      "select": api_bind($cmp.handleTab)
    })
  })]), $cmp.isOverview ? api_fragment(23, [api_element("div", stc8, [api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    classMap: stc9,
    props: {
      "tone": $cmp.tone,
      "interactive": true
    },
    key: 25
  }, [api_static_fragment($fragment5, 27), api_static_fragment($fragment6, 29), api_static_fragment($fragment7, 31), api_element("div", stc10, [api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: stc11,
    key: 33,
    on: _m7 || ($ctx._m7 = {
      "click": api_bind($cmp.openModal)
    })
  }), api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: {
      "label": "Secondary",
      "tone": $cmp.tone
    },
    key: 34
  }), api_custom_element("c-silica-button", __lwc_component_class_internal$d, stc12), api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: {
      "label": "Disabled",
      "tone": $cmp.tone,
      "disabled": true
    },
    key: 36
  })])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    props: {
      "tone": $cmp.tone
    },
    key: 37
  }, [api_static_fragment($fragment8, 39), api_element("div", stc13, [api_custom_element("c-silica-toggle", __lwc_component_class_internal$a, {
    props: {
      "label": "Notifications",
      "tone": $cmp.tone,
      "checked": $cmp.notifications
    },
    key: 41,
    on: _m8 || ($ctx._m8 = {
      "change": api_bind($cmp.handleNotifications)
    })
  }), api_custom_element("c-silica-toggle", __lwc_component_class_internal$a, {
    props: {
      "label": "Auto-sync",
      "tone": $cmp.tone,
      "checked": true
    },
    key: 42
  }), api_custom_element("c-silica-toggle", __lwc_component_class_internal$a, {
    props: {
      "label": "Disabled",
      "tone": $cmp.tone,
      "disabled": true
    },
    key: 43
  })]), api_static_fragment($fragment9, 45, [api_static_part(1, null, "Notifications: " + api_dynamic_text($cmp.notificationsLabel))])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    props: {
      "tone": $cmp.tone,
      "variant": "clear"
    },
    key: 46
  }, [api_static_fragment($fragment10, 48), api_static_fragment($fragment11, 50), api_custom_element("c-silica-segmented-control", __lwc_component_class_internal$e, {
    props: {
      "label": "Range",
      "tone": $cmp.tone,
      "options": $cmp.rangeOptions,
      "value": $cmp.range
    },
    key: 51,
    on: _m9 || ($ctx._m9 = {
      "change": api_bind($cmp.handleRange)
    })
  }), api_static_fragment($fragment12, 53, [api_static_part(1, null, "Range: " + api_dynamic_text($cmp.range))])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, stc14, [api_static_fragment($fragment13, 56), api_static_fragment($fragment14, 58), api_static_fragment($fragment15, 60), api_static_fragment($fragment16, 62)])])], 0) : null, $cmp.isForms ? api_fragment(63, [api_element("div", stc15, [api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    classMap: stc16,
    props: {
      "tone": $cmp.tone
    },
    key: 65
  }, [api_static_fragment($fragment17, 67), api_element("div", stc17, [api_custom_element("c-silica-input", __lwc_component_class_internal$9, {
    classMap: stc18,
    attrs: stc19,
    props: {
      "label": "Opportunity name",
      "placeholder": "Acme renewal",
      "required": true,
      "tone": $cmp.tone,
      "value": $cmp.form.name
    },
    key: 69,
    on: _m10 || ($ctx._m10 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_custom_element("c-silica-input", __lwc_component_class_internal$9, {
    classMap: stc18,
    attrs: stc20,
    props: {
      "label": "Contact email",
      "type": "email",
      "placeholder": "name@company.com",
      "required": true,
      "tone": $cmp.tone,
      "value": $cmp.form.email,
      "fieldLevelHelp": "We'll send the quote here."
    },
    key: 70,
    on: _m11 || ($ctx._m11 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_custom_element("c-silica-input", __lwc_component_class_internal$9, {
    classMap: stc18,
    attrs: stc21,
    props: {
      "label": "Amount",
      "type": "number",
      "min": "0",
      "step": "100",
      "placeholder": "0",
      "tone": $cmp.tone,
      "value": $cmp.form.amount
    },
    key: 71,
    on: _m12 || ($ctx._m12 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_custom_element("c-silica-input", __lwc_component_class_internal$9, {
    classMap: stc18,
    props: {
      "label": "Search accounts",
      "type": "search",
      "placeholder": "Search…",
      "tone": $cmp.tone
    },
    key: 72
  }), api_custom_element("c-silica-input", __lwc_component_class_internal$9, {
    classMap: stc22,
    attrs: stc23,
    props: {
      "label": "Notes",
      "type": "textarea",
      "rows": "3",
      "placeholder": "Anything the team should know",
      "tone": $cmp.tone,
      "value": $cmp.form.notes
    },
    key: 73,
    on: _m13 || ($ctx._m13 = {
      "change": api_bind($cmp.handleField)
    })
  })])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    props: {
      "tone": $cmp.tone
    },
    key: 74
  }, [api_static_fragment($fragment18, 76), api_element("div", stc24, [api_custom_element("c-silica-slider", __lwc_component_class_internal$8, {
    attrs: stc25,
    props: {
      "label": "Discount",
      "unit": "%",
      "min": "0",
      "max": "40",
      "step": "1",
      "value": $cmp.form.discount,
      "showValue": true,
      "tone": $cmp.tone
    },
    key: 78,
    on: _m14 || ($ctx._m14 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_custom_element("c-silica-slider", __lwc_component_class_internal$8, {
    attrs: stc26,
    props: {
      "label": "Probability",
      "unit": "%",
      "min": "0",
      "max": "100",
      "step": "5",
      "value": $cmp.form.probability,
      "showValue": true,
      "tone": $cmp.tone
    },
    key: 79,
    on: _m15 || ($ctx._m15 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_custom_element("c-silica-slider", __lwc_component_class_internal$8, {
    props: {
      "label": "Disabled",
      "min": "0",
      "max": "100",
      "value": "30",
      "tone": $cmp.tone,
      "disabled": true
    },
    key: 80
  })])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    props: {
      "tone": $cmp.tone
    },
    key: 81
  }, [api_static_fragment($fragment19, 83), api_custom_element("c-silica-radio-group", __lwc_component_class_internal$7, {
    attrs: stc27,
    props: {
      "label": "Priority",
      "options": $cmp.priorityOptions,
      "value": $cmp.form.priority,
      "tone": $cmp.tone
    },
    key: 84,
    on: _m16 || ($ctx._m16 = {
      "change": api_bind($cmp.handleField)
    })
  }), api_element("div", stc28, [api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
    attrs: stc29,
    props: {
      "label": "Send quote automatically",
      "tone": $cmp.tone,
      "checked": $cmp.form.autoSend
    },
    key: 86,
    on: _m17 || ($ctx._m17 = {
      "change": api_bind($cmp.handleCheck)
    })
  }), api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
    attrs: stc30,
    props: {
      "label": "I agree to the terms",
      "tone": $cmp.tone,
      "checked": $cmp.form.terms
    },
    key: 87,
    on: _m18 || ($ctx._m18 = {
      "change": api_bind($cmp.handleCheck)
    })
  }), api_custom_element("c-silica-checkbox", __lwc_component_class_internal$6, {
    props: {
      "label": "Disabled",
      "tone": $cmp.tone,
      "disabled": true
    },
    key: 88
  })])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    classMap: stc16,
    props: {
      "tone": $cmp.tone
    },
    key: 89
  }, [api_element("div", stc31, [api_static_fragment($fragment20, 92, [api_static_part(1, null, api_dynamic_text($cmp.formSummary))]), api_element("div", stc32, [api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: {
      "label": "Reset",
      "tone": $cmp.tone
    },
    key: 94,
    on: _m19 || ($ctx._m19 = {
      "click": api_bind($cmp.resetForm)
    })
  }), api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: stc33,
    key: 95,
    on: _m20 || ($ctx._m20 = {
      "click": api_bind($cmp.submitForm)
    })
  })])]), $cmp.formResult ? api_fragment(96, [api_static_fragment($fragment21, 98, [api_static_part(1, null, api_dynamic_text($cmp.formResult))])], 0) : null])])], 0) : null, $cmp.isData ? api_fragment(99, [api_element("div", stc34, [api_element("div", stc35, [api_custom_element("c-silica-datatable", __lwc_component_class_internal$4, {
    props: {
      "label": "Opportunities",
      "columns": $cmp.columns,
      "data": $cmp.opportunities,
      "keyField": "id",
      "selectable": true,
      "pageSize": "6",
      "sortedBy": "amount",
      "sortedDirection": "desc",
      "tone": $cmp.tone
    },
    key: 102,
    on: _m21 || ($ctx._m21 = {
      "rowselection": api_bind($cmp.handleSelection),
      "rowclick": api_bind($cmp.handleRowClick),
      "sort": api_bind($cmp.handleSort)
    })
  }), api_static_fragment($fragment22, 104, [api_static_part(1, null, api_dynamic_text($cmp.dataSummary))])]), api_custom_element("c-silica-panel", __lwc_component_class_internal$b, {
    classMap: stc16,
    props: {
      "tone": $cmp.tone
    },
    key: 105
  }, [api_static_fragment($fragment23, 107), api_custom_element("c-silica-paginator", __lwc_component_class_internal$5, {
    props: {
      "totalItems": "240",
      "pageSize": "10",
      "page": $cmp.bigPage,
      "showSummary": true,
      "tone": $cmp.tone
    },
    key: 108,
    on: _m22 || ($ctx._m22 = {
      "pagechange": api_bind($cmp.handleBigPage)
    })
  }), api_static_fragment($fragment24, 110, [api_static_part(1, null, "Page " + api_dynamic_text($cmp.bigPage))])])])], 0) : null]), api_custom_element("c-silica-modal", __lwc_component_class_internal$2, {
    props: {
      "heading": "Liquid glass modal",
      "open": $cmp.modalOpen,
      "tone": $cmp.tone
    },
    key: 111,
    on: _m23 || ($ctx._m23 = {
      "close": api_bind($cmp.closeModal)
    })
  }, [api_static_fragment($fragment25, 113), api_element("div", stc36, [api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: {
      "label": "Cancel",
      "tone": $cmp.tone
    },
    key: 115,
    on: _m24 || ($ctx._m24 = {
      "click": api_bind($cmp.closeModal)
    })
  }), api_custom_element("c-silica-button", __lwc_component_class_internal$d, {
    props: stc37,
    key: 116,
    on: _m25 || ($ctx._m25 = {
      "click": api_bind($cmp.closeModal)
    })
  })])])])])];
  /*LWC compiler v9.7.2*/
}
var _tmpl = registerTemplate(tmpl);
tmpl.stylesheets = [];
tmpl.stylesheetToken = "lwc-59cqcou6ij3";
if (_implicitStylesheets$e) {
  tmpl.stylesheets.push.apply(tmpl.stylesheets, _implicitStylesheets$e);
}
freezeTemplate(tmpl);

const DARK_WALLPAPERS = new Set(['graphite', 'dusk', 'photo']);
// a picked photo is scaled to fit this before use, so huge camera files stay light
const PHOTO_MAX_EDGE = 2400;
const PHOTO_MAX_BYTES = 25 * 1024 * 1024; // larger files could stall the tab while decoding

const EMPTY_FORM = {
  name: '',
  email: '',
  amount: '',
  notes: '',
  discount: 10,
  probability: 50,
  priority: 'medium',
  autoSend: true,
  terms: false
};
const ACCOUNTS = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne', 'Wonka', 'Hooli', 'Soylent', 'Tyrell', 'Cyberdyne', 'Vandelay'];
const STAGES = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
const PRODUCTS = ['Renewal', 'Expansion', 'Pilot', 'Platform deal', 'Add-on seats'];
function sampleOpportunities() {
  const rows = [];
  for (let i = 0; i < 23; i++) {
    const stage = STAGES[(i * 5 + 2) % STAGES.length];
    const account = ACCOUNTS[i % ACCOUNTS.length];
    const month = i % 12 + 1;
    rows.push({
      id: `opp-${i + 1}`,
      name: `${account} ${PRODUCTS[i % PRODUCTS.length]}`,
      account,
      stage,
      amount: 4000 + i * 7919 % 160 * 750,
      probability: stage === 'Closed Won' ? 1 : stage === 'Closed Lost' ? 0 : i * 13 % 9 / 10 + 0.1,
      closeDate: `2027-${String(month).padStart(2, '0')}-${String(i * 3 % 27 + 1).padStart(2, '0')}`
    });
  }
  return rows;
}
class SilicaDemo extends LightningElement {
  constructor(...args) {
    super(...args);
    this.preset = 'aurora';
    this.customPhoto = void 0;
    this.customPhotoName = void 0;
    this.look = 'liquid';
    this.range = 'week';
    this.tab = 'overview';
    this.notifications = true;
    this.modalOpen = false;
    this.form = {
      ...EMPTY_FORM
    };
    this.formResult = '';
    this.opportunities = sampleOpportunities();
    this.selectedCount = 0;
    this.lastClicked = '';
    this.sortInfo = 'Amount, high to low';
    this.bigPage = 1;
    this.presetOptions = [{
      label: 'Aurora',
      value: 'aurora'
    }, {
      label: 'Sunset',
      value: 'sunset'
    }, {
      label: 'Ocean',
      value: 'ocean'
    }, {
      label: 'Graphite',
      value: 'graphite'
    }, {
      label: 'Dusk',
      value: 'dusk'
    }, {
      label: 'Photo',
      value: 'photo'
    }];
    this.lookOptions = [{
      label: 'Liquid',
      value: 'liquid'
    }, {
      label: 'Frost',
      value: 'frost'
    }, {
      label: 'Frost dark',
      value: 'frost-dark'
    }];
    this.rangeOptions = [{
      label: 'Day',
      value: 'day'
    }, {
      label: 'Week',
      value: 'week'
    }, {
      label: 'Month',
      value: 'month'
    }, {
      label: 'Year',
      value: 'year'
    }];
    this.tabs = [{
      label: 'Overview',
      value: 'overview',
      icon: '◎'
    }, {
      label: 'Forms',
      value: 'forms',
      icon: '✎'
    }, {
      label: 'Data',
      value: 'data',
      icon: '▦'
    }];
    this.priorityOptions = [{
      label: 'Low',
      value: 'low'
    }, {
      label: 'Medium',
      value: 'medium'
    }, {
      label: 'High',
      value: 'high'
    }, {
      label: 'Critical (disabled)',
      value: 'critical',
      disabled: true
    }];
    this.columns = [{
      label: 'Opportunity',
      fieldName: 'name',
      sortable: true
    }, {
      label: 'Account',
      fieldName: 'account',
      sortable: true
    }, {
      label: 'Stage',
      fieldName: 'stage',
      type: 'badge',
      sortable: true,
      variants: {
        Prospecting: 'neutral',
        Qualification: 'info',
        Proposal: 'info',
        Negotiation: 'warning',
        'Closed Won': 'success',
        'Closed Lost': 'error'
      }
    }, {
      label: 'Amount',
      fieldName: 'amount',
      type: 'currency',
      currencyCode: 'USD',
      sortable: true
    }, {
      label: 'Probability',
      fieldName: 'probability',
      type: 'percent',
      sortable: true
    }, {
      label: 'Close date',
      fieldName: 'closeDate',
      type: 'date',
      sortable: true
    }];
  }
  /** what the glass sits on; frost and the components' text follow it */
  get wallpaperTone() {
    return this.isDarkWallpaper ? 'dark' : 'light';
  }
  get tone() {
    return this.look === 'frost-dark' ? 'dark' : this.wallpaperTone;
  }
  get isOverview() {
    return this.tab === 'overview';
  }
  get isForms() {
    return this.tab === 'forms';
  }
  get isData() {
    return this.tab === 'data';
  }
  get notificationsLabel() {
    return this.notifications ? 'on' : 'off';
  }
  get formSummary() {
    const f = this.form;
    return `${f.name || 'Untitled'} · ${f.discount}% discount · ${f.probability}% probability · ${f.priority} priority`;
  }
  get dataSummary() {
    let text = `${this.opportunities.length} opportunities · ${this.selectedCount} selected · sorted by ${this.sortInfo}`;
    if (this.lastClicked) text += ` · last clicked: ${this.lastClicked}`;
    return text;
  }
  get isDarkWallpaper() {
    return DARK_WALLPAPERS.has(this.preset);
  }

  // Every look works on every wallpaper (text follows the wallpaper's tone), so
  // changing one row never changes the other.
  handleLook(event) {
    this.look = event.detail.value;
  }
  get isPhoto() {
    return this.preset === 'photo';
  }
  get photoStatus() {
    return this.customPhoto ? `Your photo: ${this.customPhotoName}` : 'Default photo (the silicaPhoto static resource)';
  }
  choosePhoto() {
    const input = this.template.querySelector('.photo-input');
    if (input) {
      input.value = '';
      input.click();
    }
  }
  resetPhoto() {
    this.customPhoto = undefined;
    this.customPhotoName = undefined;
  }

  // The picked file stays in the browser: it is drawn to a canvas, scaled down and
  // turned into a data URL for the backdrop. Nothing is uploaded or saved.
  handlePhotoFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file || !file.type.startsWith('image/') || file.size > PHOTO_MAX_BYTES) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        this.customPhoto = canvas.toDataURL('image/jpeg', 0.85);
        this.customPhotoName = file.name;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  handlePreset(event) {
    this.preset = event.detail.value;
  }
  handleRange(event) {
    this.range = event.detail.value;
  }
  handleTab(event) {
    this.tab = event.detail.value;
  }
  handleNotifications(event) {
    this.notifications = event.detail.checked;
  }
  handleField(event) {
    const field = event.currentTarget.dataset.field;
    this.form = {
      ...this.form,
      [field]: event.detail.value
    };
    this.formResult = '';
  }
  handleCheck(event) {
    const field = event.currentTarget.dataset.field;
    this.form = {
      ...this.form,
      [field]: event.detail.checked
    };
    this.formResult = '';
  }
  submitForm() {
    const fields = [...this.template.querySelectorAll('c-silica-input')];
    // reportValidity on every field so all errors show at once
    const valid = fields.map(f => f.reportValidity()).every(Boolean);
    if (!valid) {
      this.formResult = 'Fix the highlighted fields first.';
      return;
    }
    if (!this.form.terms) {
      this.formResult = 'Agree to the terms to continue.';
      return;
    }
    this.formResult = `Saved "${this.form.name}" (demo only, nothing was sent).`;
  }
  resetForm() {
    this.form = {
      ...EMPTY_FORM
    };
    this.formResult = '';
  }
  handleSelection(event) {
    this.selectedCount = event.detail.selectedRows.length;
  }
  handleRowClick(event) {
    this.lastClicked = event.detail.row.name;
  }
  handleSort(event) {
    const col = this.columns.find(c => c.fieldName === event.detail.fieldName);
    this.sortInfo = `${col ? col.label : event.detail.fieldName}, ${event.detail.sortDirection === 'asc' ? 'ascending' : 'descending'}`;
  }
  handleBigPage(event) {
    this.bigPage = event.detail.page;
  }
  openModal() {
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
  }
  /*LWC compiler v9.7.2*/
}
registerDecorators(SilicaDemo, {
  fields: ["preset", "customPhoto", "customPhotoName", "look", "range", "tab", "notifications", "modalOpen", "form", "formResult", "opportunities", "selectedCount", "lastClicked", "sortInfo", "bigPage", "presetOptions", "lookOptions", "rangeOptions", "tabs", "priorityOptions", "columns"]
});
const __lwc_component_class_internal = registerComponent(SilicaDemo, {
  tmpl: _tmpl,
  sel: "c-silica-demo",
  apiVersion: 66
});

const el = createElement('c-silica-demo', {
  is: __lwc_component_class_internal
});
document.querySelector('#root').appendChild(el);
