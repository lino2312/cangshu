// @ts-nocheck
import * as __m0 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_objectUtil;
export {
    __exp_objectUtil as objectUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "objectUtil":
            __exp_objectUtil = v;
            break;
    }
    return v;
}
var n;
var x;
__export("objectUtil", void 0), void 0, (x || (x = __export("objectUtil", {}))).deepCopy = function e(n) {
    if ("object" != (void 0 === n ? "undefined" : t._(n))) return n;
    var x = Array.isArray(n) ? [] : {};
    for (var i in n) n.hasOwnProperty(i) && ("object" == t._(n[i]) ? x[i] = e(n[i]) : x[i] = n[i]);
    return x
}, void 0
