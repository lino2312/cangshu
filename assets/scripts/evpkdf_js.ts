// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './md5_js';
let __exp_EvpKDFAlgo, __exp_EvpKDF;
export {
    __exp_EvpKDFAlgo as EvpKDFAlgo, __exp_EvpKDF as EvpKDF
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EvpKDFAlgo":
            __exp_EvpKDFAlgo = v;
            break;
        case "EvpKDF":
            __exp_EvpKDF = v;
            break;
    }
    return v;
}
var t, r, n, i;
var o = __export("EvpKDFAlgo", function(e) {
    function o(t) {
        var n;
        return (n = Reflect.construct(e, [], this.constructor) || this).cfg = Object.assign(new __m1.Base, {
            keySize: 4,
            hasher: __m2.MD5Algo,
            iterations: 1
        }, t), n
    }
    return __m0.inheritsLoose(o, e), o.prototype.compute = function(e, t) {
        for (var r, i = this.cfg, o = i.hasher.create(), c = __m1.WordArray.create(), a = c.words, f = i.keySize, s = i.iterations; a.length < f;) {
            r && o.update(r), r = o.update(e).finalize(t), o.reset();
            for (var x = 1; x < s; x += 1) r = o.finalize(r), o.reset();
            c.concat(r)
        }
        return c.sigBytes = 4 * f, c
    }, o
}(__m1.Base));
__export("EvpKDF", function(e, t, r) {
    return o.create(r).compute(e, t)
})
