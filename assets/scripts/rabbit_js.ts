// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_RabbitAlgo, __exp_Rabbit;
export {
    __exp_RabbitAlgo as RabbitAlgo, __exp_Rabbit as Rabbit
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "RabbitAlgo":
            __exp_RabbitAlgo = v;
            break;
        case "Rabbit":
            __exp_Rabbit = v;
            break;
    }
    return v;
}
var t, r;
var n = [],
    i = [],
    o = [];

function c() {
    for (var e = this._X, t = this._C, r = 0; r < 8; r += 1) i[r] = t[r];
    t[0] = t[0] + 0x4d34d34d + this._b | 0, t[1] = t[1] + 0xd34d34d3 + +(t[0] >>> 0 < i[0] >>> 0) | 0, t[2] = t[2] + 0x34d34d34 + +(t[1] >>> 0 < i[1] >>> 0) | 0, t[3] = t[3] + 0x4d34d34d + +(t[2] >>> 0 < i[2] >>> 0) | 0, t[4] = t[4] + 0xd34d34d3 + +(t[3] >>> 0 < i[3] >>> 0) | 0, t[5] = t[5] + 0x34d34d34 + +(t[4] >>> 0 < i[4] >>> 0) | 0, t[6] = t[6] + 0x4d34d34d + +(t[5] >>> 0 < i[5] >>> 0) | 0, t[7] = t[7] + 0xd34d34d3 + +(t[6] >>> 0 < i[6] >>> 0) | 0, this._b = +(t[7] >>> 0 < i[7] >>> 0);
    for (var n = 0; n < 8; n += 1) {
        var c = e[n] + t[n],
            a = 65535 & c,
            f = c >>> 16,
            s = ((a * a >>> 17) + a * f >>> 15) + f * f,
            x = ((0xffff0000 & c) * c | 0) + ((65535 & c) * c | 0);
        o[n] = s ^ x
    }
    e[0] = o[0] + (o[7] << 16 | o[7] >>> 16) + (o[6] << 16 | o[6] >>> 16) | 0, e[1] = o[1] + (o[0] << 8 | o[0] >>> 24) + o[7] | 0, e[2] = o[2] + (o[1] << 16 | o[1] >>> 16) + (o[0] << 16 | o[0] >>> 16) | 0, e[3] = o[3] + (o[2] << 8 | o[2] >>> 24) + o[1] | 0, e[4] = o[4] + (o[3] << 16 | o[3] >>> 16) + (o[2] << 16 | o[2] >>> 16) | 0, e[5] = o[5] + (o[4] << 8 | o[4] >>> 24) + o[3] | 0, e[6] = o[6] + (o[5] << 16 | o[5] >>> 16) + (o[4] << 16 | o[4] >>> 16) | 0, e[7] = o[7] + (o[6] << 8 | o[6] >>> 24) + o[5] | 0
}
var a = __export("RabbitAlgo", function(e) {
    function r() {
        for (var t, r = arguments.length, n = Array(r), i = 0; i < r; i++) n[i] = arguments[i];
        return (t = Reflect.construct(e, n, this.constructor) || this).blockSize = 4, t.ivSize = 2, t
    }
    __m0.inheritsLoose(r, e);
    var i = r.prototype;
    return i._doReset = function() {
        for (var e = this._key.words, t = this.cfg.iv, r = 0; r < 4; r += 1) e[r] = 0xff00ff & (e[r] << 8 | e[r] >>> 24) | 0xff00ff00 & (e[r] << 24 | e[r] >>> 8);
        this._X = [e[0], e[3] << 16 | e[2] >>> 16, e[1], e[0] << 16 | e[3] >>> 16, e[2], e[1] << 16 | e[0] >>> 16, e[3], e[2] << 16 | e[1] >>> 16];
        var n = this._X;
        this._C = [e[2] << 16 | e[2] >>> 16, 0xffff0000 & e[0] | 65535 & e[1], e[3] << 16 | e[3] >>> 16, 0xffff0000 & e[1] | 65535 & e[2], e[0] << 16 | e[0] >>> 16, 0xffff0000 & e[2] | 65535 & e[3], e[1] << 16 | e[1] >>> 16, 0xffff0000 & e[3] | 65535 & e[0]];
        var i = this._C;
        this._b = 0;
        for (var o = 0; o < 4; o += 1) c.call(this);
        for (var a = 0; a < 8; a += 1) i[a] ^= n[a + 4 & 7];
        if (t) {
            var f = t.words,
                s = f[0],
                x = f[1],
                u = 0xff00ff & (s << 8 | s >>> 24) | 0xff00ff00 & (s << 24 | s >>> 8),
                l = 0xff00ff & (x << 8 | x >>> 24) | 0xff00ff00 & (x << 24 | x >>> 8),
                h = u >>> 16 | 0xffff0000 & l,
                d = l << 16 | 65535 & u;
            i[0] ^= u, i[1] ^= h, i[2] ^= l, i[3] ^= d, i[4] ^= u, i[5] ^= h, i[6] ^= l, i[7] ^= d;
            for (var b = 0; b < 4; b += 1) c.call(this)
        }
    }, i._doProcessBlock = function(e, t) {
        var r = e,
            i = this._X;
        c.call(this), n[0] = i[0] ^ i[5] >>> 16 ^ i[3] << 16, n[1] = i[2] ^ i[7] >>> 16 ^ i[5] << 16, n[2] = i[4] ^ i[1] >>> 16 ^ i[7] << 16, n[3] = i[6] ^ i[3] >>> 16 ^ i[1] << 16;
        for (var o = 0; o < 4; o += 1) n[o] = 0xff00ff & (n[o] << 8 | n[o] >>> 24) | 0xff00ff00 & (n[o] << 24 | n[o] >>> 8), r[t + o] ^= n[o]
    }, r
}(__m1.StreamCipher));
__export("Rabbit", __m1.StreamCipher._createHelper(a))
