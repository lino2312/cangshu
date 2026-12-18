// @ts-nocheck
import * as __m0 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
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
var n;
void 0, __export("StringUtil", function() {
    function e() {}
    return e.guid = function() {
        for (var e = "", t = 1; t <= 32; t++) e += Math.floor(16 * Math.random()).toString(16), 8 != t && 12 != t && 16 != t && 20 != t || (e += "-");
        return e
    }, e.numberTotPermil = function(e) {
        return e.toLocaleString()
    }, e.numberToThousand = function(e, t) {
        if (void 0 === t && (t = 2), e < 1e3) return e.toString();
        var n = Math.floor(Math.log(e) / Math.log(1e3));
        return (e / Math.pow(1e3, n)).toFixed(t) + ["", "K", "M", "G"][n]
    }, e.numberToTenThousand = function(e, t) {
        if (void 0 === t && (t = 2), e < 1e4) return e.toString();
        var n = Math.floor(Math.log(e) / Math.log(1e4));
        return (e / Math.pow(1e4, n)).toFixed(t) + ["", "万", "亿", "万亿"][n]
    }, e.format = function(e, t) {
        var n = {
            "M+": e.getMonth() + 1,
            "d+": e.getDate(),
            "h+": e.getHours(),
            "m+": e.getMinutes(),
            "s+": e.getSeconds(),
            "q+": Math.floor((e.getMonth() + 3) / 3),
            S: e.getMilliseconds()
        };
        for (var x in /(y+)/.test(t) && (t = t.replace(RegExp.$1, (e.getFullYear() + "").substr(4 - RegExp.$1.length))), n) RegExp("(" + x + ")").test(t) && (t = t.replace(RegExp.$1, 1 == RegExp.$1.length ? n[x] : ("00" + n[x]).substr(("" + n[x]).length)));
        return t
    }, e.stringToArray1 = function(e) {
        return "" == e ? [] : e.split(",")
    }, e.stringToArray2 = function(e) {
        return "" == e ? [] : e.split("|")
    }, e.stringToArray3 = function(e) {
        return "" == e ? [] : e.split(":")
    }, e.stringToArray4 = function(e) {
        return "" == e ? [] : e.split(";")
    }, e.sub = function(e, t, n) {
        void 0 === n && (n = !1);
        var x = /[^\x00-\xff]/g;
        if (e.replace(x, "mm").length <= t) return e;
        for (var i = Math.floor(t / 2); i < e.length; i++)
            if (e.substr(0, i).replace(x, "mm").length >= t) return n ? e.substr(0, i) + "..." : e.substr(0, i);
        return e
    }, e.stringLen = function(e) {
        for (var t = 0, n = e.length, x = -1, i = 0; i < n; i++) t += (x = e.charCodeAt(i)) >= 0 && x <= 128 ? 1 : 2;
        return t
    }, e.IsEmpty = function(e) {
        return !e || 0 === e.length
    }, e.ToString = function(e) {
        if (this.IsEmpty(e)) return "";
        if ("string" == (void 0 === e ? "undefined" : t._(e))) return e;
        try {
            return String(e)
        } catch (e) {
            return ""
        }
    }, e.substitute = function(e) {
        if (null == e) return "";
        for (var t, n = arguments.length, x = Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) x[i - 1] = arguments[i];
        t = 1 === x.length && Array.isArray(x[0]) ? x[0] : x;
        for (var r = 0; r < t.length; r++) {
            var a = RegExp("\\{" + r + "\\}", "g");
            e = e.replace(a, void 0 !== t[r] && null !== t[r] ? t[r] : "")
        }
        return e
    }, e
}()), void 0
