// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
let __exp_X64Word, __exp_X64WordArray;
export {
    __exp_X64Word as X64Word, __exp_X64WordArray as X64WordArray
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "X64Word":
            __exp_X64Word = v;
            break;
        case "X64WordArray":
            __exp_X64WordArray = v;
            break;
    }
    return v;
}
var t, r, n;
var i = __m1.WordArray;
__export("X64Word", function(e) {
    function r(t, r) {
        var n;
        return (n = Reflect.construct(e, [], this.constructor) || this).high = t, n.low = r, n
    }
    return __m0.inheritsLoose(r, e), r
}(__m1.Base)), __export("X64WordArray", function(e) {
    function r(t, r) {
        var n;
        return void 0 === t && (t = []), void 0 === r && (r = 8 * t.length), (n = Reflect.construct(e, [], this.constructor) || this).words = t, n.sigBytes = r, n
    }
    __m0.inheritsLoose(r, e);
    var n = r.prototype;
    return n.toX32 = function() {
        for (var e = this.words, t = e.length, r = [], n = 0; n < t; n += 1) {
            var o = e[n];
            r.push(o.high), r.push(o.low)
        }
        return i.create(r, this.sigBytes)
    }, n.clone = function() {
        var t = e.prototype.clone.call(this);
        t.words = this.words.slice(0);
        for (var r = t.words, n = r.length, i = 0; i < n; i += 1) r[i] = r[i].clone();
        return t
    }, r
}(__m1.Base))
