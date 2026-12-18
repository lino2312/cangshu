// @ts-nocheck
import * as __m0 from 'cc';
let __exp_NumberUtil;
export {
    __exp_NumberUtil as NumberUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NumberUtil":
            __exp_NumberUtil = v;
            break;
    }
    return v;
}
var t;
void 0, __export("NumberUtil", function() {
    function e() {}
    return e.keepTwoDecimal = function(e, t) {
        return void 0 === t && (t = 2), parseFloat(e.toFixed(t))
    }, e.randomNum = function(e, t) {
        return Math.floor(Math.random() * (t - e + 1)) + e
    }, e.shuffle = function(e) {
        for (var t = e.slice(), n = t.length - 1; n > 0; n--) {
            var x = Math.floor(Math.random() * (n + 1)),
                i = [t[x], t[n]];
            t[n] = i[0], t[x] = i[1]
        }
        return t
    }, e.fillNum = function(e, t, n) {
        for (e = e.toString(); e.length < t;) e = "0" + e;
        return n && e.length > t && (e = e.slice(e.length - t, e.length)), e
    }, e.ToNumber = function(e) {
        if (null == e || "" === e) return 0;
        var t = Number(e);
        return isNaN(t) ? 0 : t
    }, e.nearlyEqual = function(e, t, n) {
        return Math.abs(e - t) <= n
    }, e
}()), void 0
