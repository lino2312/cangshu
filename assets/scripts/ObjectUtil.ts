// @ts-nocheck
import * as __m0 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_ObjectUtil;
export {
    __exp_ObjectUtil as ObjectUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ObjectUtil":
            __exp_ObjectUtil = v;
            break;
    }
    return v;
}
var n;
void 0, __export("ObjectUtil", function() {
    function e() {}
    return e.deepCopy = function(e) {
        if ("object" != (void 0 === e ? "undefined" : t._(e))) return e;
        var n = Array.isArray(e) ? [] : {};
        for (var x in e) e.hasOwnProperty(x) && ("object" == t._(e[x]) ? n[x] = this.deepCopy(e[x]) : n[x] = e[x]);
        return n
    }, e.shallowEqual = function(e, n) {
        if (e === n) return !0;
        if ("object" != (void 0 === e ? "undefined" : t._(e)) || null === e || "object" != (void 0 === n ? "undefined" : t._(n)) || null === n) return !1;
        var x = Object.keys(e),
            i = Object.keys(n);
        if (x.length !== i.length) return !1;
        for (var r = 0; r < x.length; r++) {
            var a = x[r];
            if (e[a] !== n[a]) return !1
        }
        return !0
    }, e.isEmptyObject = function(e) {
        return !e || e && 0 === Object.keys(e).length && e.constructor === Object
    }, e
}()), void 0
