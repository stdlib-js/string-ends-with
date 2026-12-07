// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import{isPrimitive as s}from"https://cdn.jsdelivr.net/gh/stdlib-js/assert-is-integer@esm/index.mjs";import{isPrimitive as t}from"https://cdn.jsdelivr.net/gh/stdlib-js/assert-is-string@esm/index.mjs";import e from"https://cdn.jsdelivr.net/gh/stdlib-js/error-tools-fmtprodmsg@esm/index.mjs";import r from"https://cdn.jsdelivr.net/gh/stdlib-js/string-base-ends-with@esm/index.mjs";function i(i,n,d){if(!t(i))throw new TypeError(e("1Od3F",i));if(!t(n))throw new TypeError(e("1Od39",n));if(arguments.length>2){if(!s(d))throw new TypeError(e("1Od2z",d))}else d=i.length;return r(i,n,d)}export{i as default};
//# sourceMappingURL=index.mjs.map
