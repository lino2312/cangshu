// @ts-nocheck
import * as __m0 from 'cc';
let __exp_StringUtil;
export {
    __exp_StringUtil as StringUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "StringUtil":
            __exp_StringUtil = v;
            break;
    }
    return v;
}
var t;
var n;
__export("StringUtil", void 0), void 0, (n || (n = __export("StringUtil", {}))).replacePlaceholders = function(e, t) {
    return e.replace(/\{(\d+)\}/g, function(e, n) {
        var x = parseInt(n);
        return void 0 !== t[x] ? t[x] : e
    })
}, void 0
