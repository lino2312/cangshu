// @ts-nocheck
import * as __m0 from 'cc';
let __exp_Base64Util;
export {
    __exp_Base64Util as Base64Util
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Base64Util":
            __exp_Base64Util = v;
            break;
    }
    return v;
}
var t;
void 0, __export("Base64Util", function() {
    function e() {}
    return e.encode = function(t) {
        for (var n = "", x = e._chars, i = t.length, r = 0; r < i;) {
            var a = Math.min(r + 32768, i);
            n += e._encodeChunk(t.subarray(r, a), x), r = a
        }
        return n
    }, e.decode = function(t) {
        for (var n = e._chars, x = t.replace(/[^A-Za-z0-9\+\/\=]/g, ""), i = x.length, r = [], a = 0; a < i;) {
            var o = n.indexOf(x.charAt(a++)),
                c = n.indexOf(x.charAt(a++)),
                u = n.indexOf(x.charAt(a++)),
                f = n.indexOf(x.charAt(a++)),
                l = o << 2 | c >> 4,
                d = (15 & c) << 4 | u >> 2,
                h = (3 & u) << 6 | f;
            r.push(l), 64 !== u && r.push(d), 64 !== f && r.push(h)
        }
        return new Uint8Array(r)
    }, e._encodeChunk = function(e, t) {
        for (var n = e.length, x = "", i = 0; i < n;) {
            var r = e[i++],
                a = i < n ? e[i++] : NaN,
                o = i < n ? e[i++] : NaN,
                c = r >> 2,
                u = (3 & r) << 4 | a >> 4,
                f = isNaN(a) ? 64 : (15 & a) << 2 | o >> 6,
                l = isNaN(o) ? 64 : 63 & o;
            x += t.charAt(c) + t.charAt(u) + t.charAt(f) + t.charAt(l)
        }
        return x
    }, e.strToUint8 = function(e) {
        return new TextEncoder().encode(e)
    }, e.uint8ToStr = function(e) {
        return new TextDecoder().decode(e)
    }, e.strToBase64 = function(t) {
        var n = e.strToUint8(t);
        return e.encode(n)
    }, e.base64ToStr = function(t) {
        var n = e.decode(t);
        return e.uint8ToStr(n)
    }, e
}())._chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", void 0
