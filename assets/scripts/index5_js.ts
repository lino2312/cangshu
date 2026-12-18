// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
let __exp___cjsMetaURL;
export {
    __exp___cjsMetaURL as __cjsMetaURL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "__cjsMetaURL":
            __exp___cjsMetaURL = v;
            break;
    }
    return v;
}
const __ctx = {
    meta: import.meta,
    import: (s) => import(s)
};
var r;
var n = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(n, function(e, t, r, n, i) {
    function o(e) {
        return "u" > typeof Float32Array ? function() {
            var t = new Float32Array([-0]),
                r = new Uint8Array(t.buffer),
                n = 128 === r[3];

            function i(e, n, i) {
                t[0] = e, n[i] = r[0], n[i + 1] = r[1], n[i + 2] = r[2], n[i + 3] = r[3]
            }

            function o(e, n, i) {
                t[0] = e, n[i] = r[3], n[i + 1] = r[2], n[i + 2] = r[1], n[i + 3] = r[0]
            }

            function c(e, n) {
                return r[0] = e[n], r[1] = e[n + 1], r[2] = e[n + 2], r[3] = e[n + 3], t[0]
            }

            function a(e, n) {
                return r[3] = e[n], r[2] = e[n + 1], r[1] = e[n + 2], r[0] = e[n + 3], t[0]
            }
            e.writeFloatLE = n ? i : o, e.writeFloatBE = n ? o : i, e.readFloatLE = n ? c : a, e.readFloatBE = n ? a : c
        }() : function() {
            function t(e, t, r, n) {
                var i = +(t < 0);
                if (i && (t = -t), 0 === t) e(1 / t > 0 ? 0 : 0x80000000, r, n);
                else if (isNaN(t)) e(0x7fc00000, r, n);
                else if (t > 34028234663852886e22) e((i << 31 | 0x7f800000) >>> 0, r, n);
                else if (t < 11754943508222875e-54) e((i << 31 | Math.round(t / 1401298464324817e-60)) >>> 0, r, n);
                else {
                    var o = Math.floor(Math.log(t) / Math.LN2);
                    e((i << 31 | o + 127 << 23 | 8388607 & Math.round(t * Math.pow(2, -o) * 8388608)) >>> 0, r, n)
                }
            }

            function r(e, t, r) {
                var n = e(t, r),
                    i = 2 * (n >> 31) + 1,
                    o = n >>> 23 & 255,
                    c = 8388607 & n;
                return 255 === o ? c ? NaN : 1 / 0 * i : 0 === o ? 1401298464324817e-60 * i * c : i * Math.pow(2, o - 150) * (c + 8388608)
            }
            e.writeFloatLE = t.bind(null, c), e.writeFloatBE = t.bind(null, a), e.readFloatLE = r.bind(null, f), e.readFloatBE = r.bind(null, s)
        }(), "u" > typeof Float64Array ? function() {
            var t = new Float64Array([-0]),
                r = new Uint8Array(t.buffer),
                n = 128 === r[7];

            function i(e, n, i) {
                t[0] = e, n[i] = r[0], n[i + 1] = r[1], n[i + 2] = r[2], n[i + 3] = r[3], n[i + 4] = r[4], n[i + 5] = r[5], n[i + 6] = r[6], n[i + 7] = r[7]
            }

            function o(e, n, i) {
                t[0] = e, n[i] = r[7], n[i + 1] = r[6], n[i + 2] = r[5], n[i + 3] = r[4], n[i + 4] = r[3], n[i + 5] = r[2], n[i + 6] = r[1], n[i + 7] = r[0]
            }

            function c(e, n) {
                return r[0] = e[n], r[1] = e[n + 1], r[2] = e[n + 2], r[3] = e[n + 3], r[4] = e[n + 4], r[5] = e[n + 5], r[6] = e[n + 6], r[7] = e[n + 7], t[0]
            }

            function a(e, n) {
                return r[7] = e[n], r[6] = e[n + 1], r[5] = e[n + 2], r[4] = e[n + 3], r[3] = e[n + 4], r[2] = e[n + 5], r[1] = e[n + 6], r[0] = e[n + 7], t[0]
            }
            e.writeDoubleLE = n ? i : o, e.writeDoubleBE = n ? o : i, e.readDoubleLE = n ? c : a, e.readDoubleBE = n ? a : c
        }() : function() {
            function t(e, t, r, n, i, o) {
                var c, a = +(n < 0);
                if (a && (n = -n), 0 === n) e(0, i, o + t), e(1 / n > 0 ? 0 : 0x80000000, i, o + r);
                else if (isNaN(n)) e(0, i, o + t), e(0x7ff80000, i, o + r);
                else if (n > 17976931348623157e292) e(0, i, o + t), e((a << 31 | 0x7ff00000) >>> 0, i, o + r);
                else if (n < 22250738585072014e-324) e((c = n / 5e-324) >>> 0, i, o + t), e((a << 31 | c / 0x100000000) >>> 0, i, o + r);
                else {
                    var f = Math.floor(Math.log(n) / Math.LN2);
                    1024 === f && (f = 1023), e(0x10000000000000 * (c = n * Math.pow(2, -f)) >>> 0, i, o + t), e((a << 31 | f + 1023 << 20 | 1048576 * c & 1048575) >>> 0, i, o + r)
                }
            }

            function r(e, t, r, n, i) {
                var o = e(n, i + t),
                    c = e(n, i + r),
                    a = 2 * (c >> 31) + 1,
                    f = c >>> 20 & 2047,
                    s = 0x100000000 * (1048575 & c) + o;
                return 2047 === f ? s ? NaN : 1 / 0 * a : 0 === f ? 5e-324 * a * s : a * Math.pow(2, f - 1075) * (s + 0x10000000000000)
            }
            e.writeDoubleLE = t.bind(null, c, 0, 4), e.writeDoubleBE = t.bind(null, a, 4, 0), e.readDoubleLE = r.bind(null, f, 0, 4), e.readDoubleBE = r.bind(null, s, 4, 0)
        }(), e
    }

    function c(e, t, r) {
        t[r] = 255 & e, t[r + 1] = e >>> 8 & 255, t[r + 2] = e >>> 16 & 255, t[r + 3] = e >>> 24
    }

    function a(e, t, r) {
        t[r] = e >>> 24, t[r + 1] = e >>> 16 & 255, t[r + 2] = e >>> 8 & 255, t[r + 3] = 255 & e
    }

    function f(e, t) {
        return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0
    }

    function s(e, t) {
        return (e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0
    }
    r.exports = o(o), r.exports, r.exports.writeFloatLE, r.exports.writeFloatBE, r.exports.readFloatLE, r.exports.readFloatBE, r.exports.writeDoubleLE, r.exports.writeDoubleBE, r.exports.readDoubleLE, r.exports.readDoubleBE
}, {})
