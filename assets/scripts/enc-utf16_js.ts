// @ts-nocheck
import * as __m0 from './core_js';
let __exp_Utf16BE, __exp_Utf16, __exp_Utf16LE;
export {
    __exp_Utf16BE as Utf16BE, __exp_Utf16 as Utf16, __exp_Utf16LE as Utf16LE
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Utf16BE":
            __exp_Utf16BE = v;
            break;
        case "Utf16":
            __exp_Utf16 = v;
            break;
        case "Utf16LE":
            __exp_Utf16LE = v;
            break;
    }
    return v;
}
var t;
var r = function(e) {
        return e << 8 & 0xff00ff00 | e >>> 8 & 0xff00ff
    },
    n = __export("Utf16BE", {
        stringify: function(e) {
            for (var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i += 2) {
                var o = t[i >>> 2] >>> 16 - i % 4 * 8 & 65535;
                n.push(String.fromCharCode(o))
            }
            return n.join("")
        },
        parse: function(e) {
            for (var r = e.length, n = [], i = 0; i < r; i += 1) n[i >>> 1] |= e.charCodeAt(i) << 16 - i % 2 * 16;
            return __m0.WordArray.create(n, 2 * r)
        }
    });
__export("Utf16", n), __export("Utf16LE", {
    stringify: function(e) {
        for (var t = e.words, n = e.sigBytes, i = [], o = 0; o < n; o += 2) {
            var c = r(t[o >>> 2] >>> 16 - o % 4 * 8 & 65535);
            i.push(String.fromCharCode(c))
        }
        return i.join("")
    },
    parse: function(e) {
        for (var n = e.length, i = [], o = 0; o < n; o += 1) i[o >>> 1] |= r(e.charCodeAt(o) << 16 - o % 2 * 16);
        return __m0.WordArray.create(i, 2 * n)
    }
})
