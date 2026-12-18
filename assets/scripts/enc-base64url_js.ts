// @ts-nocheck
import * as __m0 from './enc-base64_js';
let __exp_Base64url;
export {
    __exp_Base64url as Base64url
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Base64url":
            __exp_Base64url = v;
            break;
    }
    return v;
}
var t;
__export("Base64url", {
    stringify: function(e, t) {
        void 0 === t && (t = !0);
        var r = e.words,
            n = e.sigBytes,
            i = t ? this._safeMap : this._map;
        e.clamp();
        for (var o = [], c = 0; c < n; c += 3)
            for (var a = (r[c >>> 2] >>> 24 - c % 4 * 8 & 255) << 16 | (r[c + 1 >>> 2] >>> 24 - (c + 1) % 4 * 8 & 255) << 8 | r[c + 2 >>> 2] >>> 24 - (c + 2) % 4 * 8 & 255, f = 0; f < 4 && c + .75 * f < n; f += 1) o.push(i.charAt(a >>> 6 * (3 - f) & 63));
        var s = i.charAt(64);
        if (s)
            for (; o.length % 4;) o.push(s);
        return o.join("")
    },
    parse: function(e, r) {
        void 0 === r && (r = !0);
        var n = e.length,
            i = r ? this._safeMap : this._map,
            o = this._reverseMap;
        if (!o) {
            this._reverseMap = [], o = this._reverseMap;
            for (var c = 0; c < i.length; c += 1) o[i.charCodeAt(c)] = c
        }
        var a = i.charAt(64);
        if (a) {
            var f = e.indexOf(a); - 1 !== f && (n = f)
        }
        return __m0.parseLoop(e, n, o)
    },
    _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
    _safeMap: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
})
