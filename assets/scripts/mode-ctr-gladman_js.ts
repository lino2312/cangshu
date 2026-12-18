// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_CTRGladman;
export {
    __exp_CTRGladman as CTRGladman
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CTRGladman":
            __exp_CTRGladman = v;
            break;
    }
    return v;
}
var t, r;
var n = function(e) {
        var t = e;
        if (255 == (e >> 24 & 255)) {
            var r = e >> 16 & 255,
                n = e >> 8 & 255,
                i = 255 & e;
            255 === r ? (r = 0, 255 === n ? (n = 0, 255 === i ? i = 0 : i += 1) : n += 1) : r += 1, t = 0 + (r << 16) + (n << 8) + i
        } else t += 0x1000000;
        return t
    },
    i = __export("CTRGladman", function(e) {
        function r() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        return __m0.inheritsLoose(r, e), r
    }(__m1.BlockCipherMode));
i.Encryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = e,
            i = this._cipher,
            o = i.blockSize,
            c = this._iv,
            a = this._counter;
        c && (this._counter = c.slice(0), a = this._counter, this._iv = void 0),
            function(e) {
                var t = e;
                t[0] = n(t[0]), 0 === t[0] && (t[1] = n(t[1]))
            }(a);
        var f = a.slice(0);
        i.encryptBlock(f, 0);
        for (var s = 0; s < o; s += 1) r[t + s] ^= f[s]
    }, r
}(i), i.Decryptor = i.Encryptor
