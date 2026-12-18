// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './NumberUtil';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_TimeUtil;
export {
    __exp_TimeUtil as TimeUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TimeUtil":
            __exp_TimeUtil = v;
            break;
    }
    return v;
}
var t, x, i;
void 0, __export("TimeUtil", function() {
    var e;

    function x() {}
    return x.daysBetween = function(e, t) {
        null == t && (t = +new Date);
        var n = new Date(e).toLocaleDateString(),
            x = new Date(t).toLocaleDateString(),
            i = new Date(n).getTime(),
            r = new Date(x).getTime();
        return Math.abs(i - r) / 864e5
    }, x.secsBetween = function(e, t) {
        var n = Math.abs(t - e) / 1e3;
        return Math.floor(n) + 1
    }, x.timeStampToDuration = function(e, t) {
        void 0 === t && (t = 1);
        var n = Math.floor(e / 1e3),
            x = Math.floor(n / 3600);
        x = __m2.NumberUtil.fillNum(x, 2);
        var r = Math.floor(n % 3600 / 60);
        r = __m2.NumberUtil.fillNum(r, 2);
        var a = n % 3600 % 60;
        a = __m2.NumberUtil.fillNum(a, 2);
        var o = "";
        return 1 == t ? o = x + "小时" + r + "分" + a + "秒" : 2 == t ? o = x + ":" + r + ":" + a : 3 == t && (o = "00" == x ? r + ":" + a : x + ":" + r + ":" + a), o
    }, x.timeStampToDurationHour = function(e) {
        var t = Math.floor(e / 1e3),
            n = Math.floor(t / 3600);
        n = __m2.NumberUtil.fillNum(n, 2);
        var x = Math.floor(t % 3600 / 60),
            r = t % 3600 % 60;
        return n + ":" + (x = __m2.NumberUtil.fillNum(x, 2)) + ":" + (r = __m2.NumberUtil.fillNum(r, 2))
    }, x.sleep = (e = __m0.asyncToGenerator(function(e) {
        return n._(this, function(t) {
            return [2, new Promise(function(t) {
                setTimeout(function() {
                    t()
                }, e)
            })]
        })
    }), function(t) {
        return e.apply(this, arguments)
    }), x.formatTimestamp = function(e) {
        var t = new Date(e),
            n = function(e) {
                return e < 10 ? "0" + e : e.toString()
            };
        return t.getFullYear() + "-" + n(t.getMonth() + 1) + "-" + n(t.getDate()) + " " + n(t.getHours()) + ":" + n(t.getMinutes()) + ":" + n(t.getSeconds())
    }, x.getTodayTimestamp = function(e) {
        void 0 === e && (e = null);
        var t = new Date(e);
        return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime()
    }, x.getSecondsUntilTomorrow = function(e) {
        var t = void 0 !== e ? new Date(e) : new Date,
            n = new Date(t);
        n.setDate(t.getDate() + 1), n.setHours(0, 0, 0, 0);
        var x = n.getTime() - t.getTime();
        return Math.floor(x / 1e3)
    }, x.getTimestamp = function(e) {
        return new Date(e).getTime()
    }, x.getDaysFromTimestamp = function(e) {
        return Math.floor(e / 864e5)
    }, x
}()), void 0
