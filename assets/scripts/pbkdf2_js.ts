// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './sha256_js';
let __exp_PBKDF2Algo, __exp_PBKDF2;
export {
    __exp_PBKDF2Algo as PBKDF2Algo, __exp_PBKDF2 as PBKDF2
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "PBKDF2Algo":
            __exp_PBKDF2Algo = v;
            break;
        case "PBKDF2":
            __exp_PBKDF2 = v;
            break;
    }
    return v;
}
var t, r, n, i, o;
var c = __export("PBKDF2Algo", function(e) {
    function c(t) {
        var n;
        return (n = Reflect.construct(e, [], this.constructor) || this).cfg = Object.assign(new __m1.Base, {
            keySize: 4,
            hasher: __m2.SHA256Algo,
            iterations: 25e4
        }, t), n
    }
    return __m0.inheritsLoose(c, e), c.prototype.compute = function(e, t) {
        for (var r = this.cfg, o = __m1.HMAC.create(r.hasher, e), c = __m1.WordArray.create(), a = __m1.WordArray.create([1]), f = c.words, s = a.words, x = r.keySize, u = r.iterations; f.length < x;) {
            var l = o.update(t).finalize(a);
            o.reset();
            for (var h = l.words, d = h.length, b = l, p = 1; p < u; p += 1) {
                b = o.finalize(b), o.reset();
                for (var v = b.words, y = 0; y < d; y += 1) h[y] ^= v[y]
            }
            c.concat(l), s[0] += 1
        }
        return c.sigBytes = 4 * x, c
    }, c
}(__m1.Base));
__export("PBKDF2", function(e, t, r) {
    return c.create(r).compute(e, t)
})
