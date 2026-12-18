// @ts-nocheck
import * as __m0 from './core_js';
let __exp_parseLoop, __exp_Base64;
export {
    __exp_parseLoop as parseLoop, __exp_Base64 as Base64
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "parseLoop":
            __exp_parseLoop = v;
            break;
        case "Base64":
            __exp_Base64 = v;
            break;
    }
    return v;
}
var t;
var r = __export("parseLoop", function(e, r, n) {
    for (var i = [], o = 0, c = 0; c < r; c += 1)
        if (c % 4) {
            var a = n[e.charCodeAt(c - 1)] << c % 4 * 2 | n[e.charCodeAt(c)] >>> 6 - c % 4 * 2;
            i[o >>> 2] |= a << 24 - o % 4 * 8, o += 1
        } return __m0.WordArray.create(i, o)
});
__export("Base64", {
    stringify: function(e) {
        var t = e.words,
            r = e.sigBytes,
            n = this._map;
        e.clamp();
        for (var i = [], o = 0; o < r; o += 3)
            for (var c = (t[o >>> 2] >>> 24 - o % 4 * 8 & 255) << 16 | (t[o + 1 >>> 2] >>> 24 - (o + 1) % 4 * 8 & 255) << 8 | t[o + 2 >>> 2] >>> 24 - (o + 2) % 4 * 8 & 255, a = 0; a < 4 && o + .75 * a < r; a += 1) i.push(n.charAt(c >>> 6 * (3 - a) & 63));
        var f = n.charAt(64);
        if (f)
            for (; i.length % 4;) i.push(f);
        return i.join("")
    },
    parse: function(e) {
        var t = e.length,
            n = this._map,
            i = this._reverseMap;
        if (!i) {
            this._reverseMap = [], i = this._reverseMap;
            for (var o = 0; o < n.length; o += 1) i[n.charCodeAt(o)] = o
        }
        var c = n.charAt(64);
        if (c) {
            var a = e.indexOf(c); - 1 !== a && (t = a)
        }
        return r(e, t, i)
    },
    _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
})
