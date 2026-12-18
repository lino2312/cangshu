// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './_cjsmeta__tbmp_mp-cloud-sdk';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_default, __exp___cjsMetaURL;
export {
    __exp_default as
    default, __exp___cjsMetaURL as __cjsMetaURL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "default":
            __exp_default = v;
            break;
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
var i, r;
var a = {
    hwqqg: function(e, t) {
        return e < t
    },
    SpYCM: function(e, t) {
        return e + t
    },
    APJiC: function(e, t, n) {
        return e(t, n)
    }
};
__export("default", void 0);
var o = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(o, function(x, i, r, o, c) {
    var u = {
        oLqbi: function(e, t) {
            return e + t
        },
        ZuGON: "BlackBerry",
        AytIj: function(e, t, n) {
            return e(t, n)
        },
        StQnq: "Cannot register onShow callback.",
        Ysqdk: "WECHAT_GAME",
        NNdav: function(e, t) {
            return e === t
        },
        EHzGp: function(e, t, n) {
            return e(t, n)
        },
        rNvRs: "track_update",
        SQxst: "getDistinctId",
        rkWcB: "initInstanceForNative",
        rlaXB: "getAccountIdForNative"
    };

    function f(e) {
        return (f = "function" == typeof Symbol && "symbol" == t._(Symbol.iterator) ? function(e) {
            return void 0 === e ? "undefined" : t._(e)
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : void 0 === e ? "undefined" : t._(e)
        })(e)
    }

    function l(t, n) {
        if (!e._(t, n)) throw TypeError("Cannot call a class as a function")
    }

    function d(e, t) {
        for (var n = 0; n < t.length; n++) {
            var x = t[n];
            x.enumerable = x.enumerable || !1, x.configurable = !0, "value" in x && (x.writable = !0), Object.defineProperty(e, x.key, x)
        }
    }

    function h(e, t, n) {
        return t && d(e.prototype, t), n && d(e, n), e
    }
    var b = "3.5.0",
        v = "cocoscreator",
        p = {},
        m = Array.prototype,
        g = Object.prototype,
        y = m.slice,
        _ = g.toString,
        S = Object.prototype.hasOwnProperty,
        w = m.forEach,
        k = Array.isArray,
        T = {},
        I = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    p.each = function(e, t, n) {
        if (null == e) return !1;
        if (w && e.forEach === w) e.forEach(t, n);
        else if (e.length === +e.length) {
            for (var x = 0, i = e.length; x < i; x++)
                if (x in e && t.call(n, e[x], x, e) === T) return !1
        } else
            for (var r in e)
                if (S.call(e, r) && t.call(n, e[r], r, e) === T) return !1
    }, p.extend = function(e) {
        return p.each(y.call(arguments, 1), function(t) {
            for (var n in t) void 0 !== t[n] && (e[n] = t[n])
        }), e
    }, p.extend2Layers = function(e) {
        return p.each(y.call(arguments, 1), function(t) {
            for (var n in t) void 0 !== t[n] && (p.isObject(t[n]) && p.isObject(e[n]) ? p.extend(e[n], t[n]) : e[n] = t[n])
        }), e
    }, p.isArray = k || function(e) {
        return "[object Array]" === _.call(e)
    }, p.isFunction = function(e) {
        try {
            return "function" == (void 0 === e ? "undefined" : t._(e))
        } catch (e) {
            return !1
        }
    }, p.isPromise = function(e) {
        return "[object Promise]" === _.call(e) && null != e
    }, p.isObject = function(e) {
        return "[object Object]" === _.call(e) && null != e
    }, p.isEmptyObject = function(e) {
        if (p.isObject(e)) {
            for (var t in e)
                if (S.call(e, t)) return !1;
            return !0
        }
        return !1
    }, p.isUndefined = function(e) {
        return void 0 === e
    }, p.isString = function(e) {
        return "[object String]" === _.call(e)
    }, p.isDate = function(e) {
        return "[object Date]" === _.call(e)
    }, p.isBoolean = function(e) {
        return "[object Boolean]" === _.call(e)
    }, p.isNumber = function(e) {
        return "[object Number]" === _.call(e) && /[\d\.]+/.test(String(e))
    }, p.isJSONString = function(e) {
        try {
            JSON.parse(e)
        } catch (e) {
            return !1
        }
        return !0
    }, p.decodeURIComponent = function(e) {
        var t = "";
        try {
            t = decodeURIComponent(e)
        } catch (n) {
            t = e
        }
        return t
    }, p.encodeURIComponent = function(e) {
        var t = "";
        try {
            t = encodeURIComponent(e)
        } catch (n) {
            t = e
        }
        return t
    }, p.utf8Encode = function(e) {
        for (var t, n = "", x = t = 0, i = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, r = 0; r < i; r++) {
            var a = e.charCodeAt(r),
                o = null;
            a < 128 ? t++ : o = 127 < a && a < 2048 ? String.fromCharCode(a >> 6 | 192, 63 & a | 128) : String.fromCharCode(a >> 12 | 224, a >> 6 & 63 | 128, 63 & a | 128), null !== o && (x < t && (n += e.substring(x, t)), n += o, x = t = r + 1)
        }
        return x < t && (n += e.substring(x, e.length)), n
    }, p.base64Encode = function(e) {
        var t, n, x, i, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
            a = 0,
            o = 0,
            c = "",
            u = [];
        if (!e) return e;
        for (e = p.utf8Encode(e); t = (i = e.charCodeAt(a++) << 16 | e.charCodeAt(a++) << 8 | e.charCodeAt(a++)) >> 18 & 63, n = i >> 12 & 63, x = i >> 6 & 63, i &= 63, u[o++] = r.charAt(t) + r.charAt(n) + r.charAt(x) + r.charAt(i), a < e.length;);
        switch (c = u.join(""), e.length % 3) {
            case 1:
                c = c.slice(0, -2) + "==";
                break;
            case 2:
                c = c.slice(0, -1) + "="
        }
        return c
    }, p.encodeDates = function(e) {
        return p.each(e, function(t, n) {
            if (p.isDate(t)) e[n] = p.formatDate(t);
            else if (p.isObject(t)) e[n] = p.encodeDates(t);
            else if (p.isArray(t))
                for (var x = 0; x < t.length; x++) p.isDate(t[x]) && (e[n][x] = p.formatDate(t[x]))
        }), e
    }, p.formatDate = function(e) {
        var t;

        function n(e) {
            return e < 10 ? "0" + e : e
        }
        return e.getFullYear() + "-" + n(u.oLqbi(e.getMonth(), 1)) + "-" + n(e.getDate()) + " " + n(e.getHours()) + ":" + n(e.getMinutes()) + ":" + n(e.getSeconds()) + "." + ((t = e.getMilliseconds()) < 100 && 9 < t ? "0" + t : t < 10 ? "00" + t : t)
    }, p.formatTimeZone = function(e, t) {
        return "number" != typeof t ? e : new Date(e.getTime() + (e = 6e4 * e.getTimezoneOffset()) + 36e5 * t)
    }, p.getTimeZone = function(e, t) {
        return "number" == typeof t ? t : 0 - e.getTimezoneOffset() / 60
    }, p.searchObjDate = function(e, t) {
        try {
            (p.isObject(e) || p.isArray(e)) && p.each(e, function(n, x) {
                p.isObject(n) || p.isArray(n) ? p.searchObjDate(e[x], t) : p.isDate(n) && (e[x] = p.formatDate(p.formatTimeZone(n, t)))
            })
        } catch (e) {
            A.warn(e)
        }
    }, p.UUID = function() {
        var e = new Date().getTime();
        return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e
    }, p.UUIDv4 = function() {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
            var t = 16 * Math.random() | 0;
            return ("x" === e ? t : 3 & t | 8).toString(16)
        })
    }, p.setMpPlatform = function(e) {
        p.mpPlatform = e
    }, p.getMpPlatform = function() {
        return p.mpPlatform
    }, p.createExtraHeaders = function() {
        return {
            "TA-Integration-Type": v,
            "TA-Integration-Version": b,
            "TA-Integration-Count": "1",
            "TA-Integration-Extra": p.getMpPlatform()
        }
    }, p.checkAppId = function(e) {
        if (e) return e.replace(/\s+/g, "")
    }, p.checkUrl = function(e) {
        if (e) return e = e.replace(/\s+/g, ""), p.url("basic", e)
    }, p.url = function() {
        function e() {
            return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/)
        }

        function t(e, t) {
            var n = e.charAt(0);
            return t = t.split(n), n === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1]
        }

        function n(e, t) {
            for (var n, x, i = e.charAt(0), r = t.split("&"), a = [], o = {}, c = e.substring(1), u = 0, f = r.length; u < f; u++)
                if ("" !== (a = (a = r[u].match(/(.*?)=(.*)/)) || [r[u], r[u], ""])[1].replace(/\s/g, "")) {
                    if (a[2] = (x = a[2] || "", p.decodeURIComponent(x.replace(/\+/g, " "))), c === a[1]) return a[2];
                    (n = a[1].match(/(.*)\[([0-9]+)\]/)) ? (o[n[1]] = o[n[1]] || [], o[n[1]][n[2]] = a[2]) : o[a[1]] = a[2]
                } return i === e ? o : o[c]
        }
        return function(x, i) {
            var r = {};
            if ("tld?" === x) return e();
            if (i = i || window.location.toString(), !x) return i;
            if (x = x.toString(), i.match(/^mailto:([^/].+)/)) a = i.match(/^mailto:([^/].+)/), r.protocol = "mailto", r.email = a[1];
            else {
                if (i.match(/(.*?)\/#!(.*)/) && (i = (a = i.match(/(.*?)\/#!(.*)/))[1] + a[2]), i.match(/(.*?)#(.*)/) && (a = i.match(/(.*?)#(.*)/), r.hash = a[2], i = a[1]), r.hash && x.match(/^#/)) return n(x, r.hash);
                if (i.match(/(.*?)\?(.*)/) && (a = i.match(/(.*?)\?(.*)/), r.query = a[2], i = a[1]), r.query && x.match(/^\?/)) return n(x, r.query);
                if (i.match(/(.*?):?\/\/(.*)/) && (a = i.match(/(.*?):?\/\/(.*)/), r.protocol = a[1].toLowerCase(), i = a[2]), i.match(/(.*?)(\/.*)/) && (r.path = (a = i.match(/(.*?)(\/.*)/))[2], i = a[1]), r.path = (r.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), x.match(/^[-0-9]+$/) && (x = x.replace(/^([^/])/, "/$1")), x.match(/^\//)) return t(x, r.path.substring(1));
                if ((a = (a = t("/-1", r.path.substring(1))) && a.match(/(.*?)\.(.*)/)) && (r.file = a[0], r.filename = a[1], r.fileext = a[2]), i.match(/(.*):([0-9]+)$/) && (a = i.match(/(.*):([0-9]+)$/), r.port = a[2], i = a[1]), i.match(/(.*?)@(.*)/) && (a = i.match(/(.*?)@(.*)/), r.auth = a[1], i = a[2]), r.auth && (a = r.auth.match(/(.*):(.*)/), r.user = a ? a[1] : r.auth, r.pass = a ? a[2] : void 0), r.hostname = i.toLowerCase(), "." === x.charAt(0)) return t(x, r.hostname);
                e() && (a = r.hostname.match(e())) && (r.tld = a[3], r.domain = a[2] ? a[2] + "." + a[3] : void 0, r.sub = a[1] || void 0);
                var a = r.port ? ":" + r.port : "";
                r.protocol = r.protocol || window.location.protocol.replace(":", ""), r.port = r.port || ("https" === r.protocol ? "443" : "80"), r.protocol = r.protocol || ("443" === r.port ? "https" : "http"), r.basic = r.protocol + "://" + r.hostname + a
            }
            return x in r ? r[x] : "{}" === x ? r : ""
        }
    }(), p.createString = function(e) {
        for (var t = Math.random().toString(36).substr(2); a.hwqqg(t.length, e);) t += Math.random().toString(36).substr(2);
        return t.substr(0, e)
    }, p.createAesKey = function() {
        return p.createString(16)
    }, p.generateEncryptyData = function(e, n) {
        if (void 0 === n) return e;
        var x = n.publicKey,
            i = n.version;
        if (void 0 === x || void 0 === i || "undefined" == ("u" < typeof CryptoJS ? "undefined" : t._(CryptoJS)) || "undefined" == ("u" < typeof JSEncrypt ? "undefined" : t._(JSEncrypt))) return e;
        var r = p.createAesKey();
        try {
            var a = CryptoJS.enc.Utf8.parse(r),
                o = CryptoJS.enc.Utf8.parse(JSON.stringify(e)),
                c = p.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7;
            return a = CryptoJS.AES.encrypt(o, a, {
                mode: CryptoJS.mode.ECB,
                padding: c
            }).toString(), (c = new JSEncrypt).setPublicKey(x), !1 === (c = c.encrypt(r)) ? (A.warn("Encryption failed, return the original data"), e) : {
                pkv: i,
                ekey: c,
                payload: a
            }
        } catch (e) {
            A.warn("Encryption failed, return the original data: " + e)
        }
        return e
    }, p.getUtm = function() {
        var e = {};
        return p.each(I, function(t) {
            try {
                var n = p.getQueryParam(location.href, t);
                n.length && (e[t] = n)
            } catch (e) {
                A.warn("get utm fail: " + e)
            }
        }), JSON.stringify(e)
    }, p.getQueryParam = function(e, n) {
        return n = n.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), e = p.decodeURIComponent(e), null === (e = new RegExp("[\\?&]" + n + "=([^&#]*)").exec(e)) || e && "string" != t._(e[1]) && e[1].length ? "" : p.decodeURIComponent(e[1])
    }, p.getUtmFromQuery = function(e) {
        var t = {};
        return p.each(I, function(n) {
            e[n] && (t[n] = e[n])
        }), JSON.stringify(t)
    }, p.indexOf = function(e, t) {
        var n = e.indexOf;
        if (n) return n.call(e, t);
        for (var x = 0; x < e.length; x++)
            if (t === e[x]) return x;
        return -1
    }, p.checkCalibration = function(e, t, n) {
        return e
    }, p.isClickType = function(e) {
        return ({
            tap: 1,
            longpress: 1,
            longtap: 1
        })[e]
    }, p.getCurrentTimeStamp = function() {
        return Date.now()
    }, p.getCurrentDate = function() {
        return new Date(Date.now())
    };
    var A = "object" === f(A) ? A : {};
    A.info = function() {
        if ("object" === ("undefined" == ("u" < typeof console ? "undefined" : t._(console)) ? "undefined" : f(console)) && console.log && A.enabled) try {
            return arguments[0] = a.SpYCM("[ThinkingData] Info: ", arguments[0]), A.listener && A.listener(arguments[0]), console.log.apply(console, arguments)
        } catch (e) {
            A.listener && A.listener(arguments[0]), console.log("[ThinkingData] Info: " + arguments[0])
        }
    }, A.warn = function() {
        if ("object" === ("undefined" == ("u" < typeof console ? "undefined" : t._(console)) ? "undefined" : f(console)) && console.log && A.enabled) try {
            return arguments[0] = "[ThinkingData] Warning: " + arguments[0], console.warn.apply(console, arguments)
        } catch (e) {
            console.warn("[ThinkingData] Warning: " + arguments[0])
        }
    };
    var P = function() {
            function e() {
                l(this, e), this.config = {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_mg"
                }
            }
            return h(e, [{
                key: "getConfig",
                value: function() {
                    return this.config
                }
            }, {
                key: "initSdkConfig",
                value: function() {}
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    if (e = localStorage.getItem(e), !t) return p.isJSONString(e) ? JSON.parse(e) : {};
                    n(p.isJSONString(e) ? JSON.parse(e) : {})
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    localStorage.setItem(e, t)
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    localStorage.removeItem(e)
                }
            }, {
                key: "_setSystemProxy",
                value: function(e) {
                    this._sysCallback = e
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    var t = {
                        mp_platform: "web",
                        system: this._getOs(),
                        screenWidth: window.screen.width,
                        screenHeight: window.screen.height,
                        systemLanguage: navigator.language
                    };
                    this._sysCallback && (t = p.extend(t, this._sysCallback(e))), e.success(t), e.complete()
                }
            }, {
                key: "_getOs",
                value: function() {
                    var e = navigator.userAgent;
                    return /Windows/i.test(e) ? /Phone/ ["test"](e) || /WPDesktop/ ["test"](e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/ ["test"](e) ? "iOS" : /Android/ ["test"](e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? u.ZuGON : /Mac/i.test(e) ? "MacOS" : /Linux/ ["test"](e) ? "Linux" : /CrOS/ ["test"](e) ? "ChromeOS" : ""
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    e.complete()
                }
            }, {
                key: "onNetworkStatusChange",
                value: function() {}
            }, {
                key: "request",
                value: function(e) {
                    var t = {},
                        n = new XMLHttpRequest;
                    if (n.open(e.method, e.url), e.header)
                        for (var x in e.header) n.setRequestHeader(x, e.header[x]);
                    return n.onreadystatechange = function() {
                        4 === n.readyState && 200 === n.status ? (t.statusCode = 200, p.isJSONString(n.responseText) && (t.data = JSON.parse(n.responseText)), e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t))
                    }, n.ontimeout = function() {
                        t.errMsg = "timeout", e.fail(t)
                    }, n.send(e.data), n
                }
            }, {
                key: "initAutoTrackInstance",
                value: function(e, t) {
                    this.instance = e, this.autoTrack = t.autoTrack;
                    var n = this;
                    n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function() {
                        document.hidden ? n.onPageHide(!0) : (n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"))
                    })
                }
            }, {
                key: "setGlobal",
                value: function(e, t) {
                    window[t] = e
                }
            }, {
                key: "getAppOptions",
                value: function() {}
            }, {
                key: "showToast",
                value: function() {}
            }, {
                key: "onPageShow",
                value: function() {
                    var e;
                    this.autoTrack.appShow && (e = {}, p.extend(e, this.autoTrack.properties), p.isFunction(this.autoTrack.callback) && p.extend(e, this.autoTrack.callback("appShow")), this.instance._internalTrack("ta_page_show", e))
                }
            }, {
                key: "onPageHide",
                value: function(e) {
                    var t;
                    this.autoTrack.appHide && (t = {}, p.extend(t, this.autoTrack.properties), p.isFunction(this.autoTrack.callback) && p.extend(t, this.autoTrack.callback("appHide")), this.instance._internalTrack("ta_page_hide", t, new Date, null, e))
                }
            }, {
                key: "setGlobalData",
                value: function(e) {
                    window.tdanalytics2024 = e
                }
            }], [{
                key: "createInstance",
                value: function() {
                    return new e
                }
            }]), e
        }(),
        C = {
            data: 1,
            onLoad: 1,
            onShow: 1,
            onReady: 1,
            onPullDownRefresh: 1,
            onShareAppMessage: 1,
            onShareTimeline: 1,
            onReachBottom: 1,
            onPageScroll: 1,
            onResize: 1,
            onTabItemTap: 1,
            onHide: 1,
            onUnload: 1,
            onAddToFavorites: 1
        },
        L = function() {
            function e(t, n) {
                l(this, e), this.taInstance = t, this.config = n.autoTrack || {}, this.disablePresetList = n.disablePresetProperties || [], this.referrer = "Directly open", this.config.isPlugin ? (t.App = function() {
                    App.apply(this, arguments)
                }, inension(t.Page)) : (t = App, App = this._initAppExtention(t), t = Page, Page = this._initPageExtension(t))
            }
            return a.APJiC(h, e, [{
                key: "_initPageExtension",
                value: function(e) {
                    var n = this;
                    return function(x) {
                        var i = x.onShow,
                            r = x.onShareAppMessage,
                            a = x.onUnload,
                            o = x.onAddToFavorites;
                        return x.onShow = function(e) {
                            n.onPageShow(), "function" == typeof i && i.call(this, e)
                        }, "function" == (void 0 === r ? "undefined" : t._(r)) && (x.onShareAppMessage = function(e) {
                            return e = r.call(this, e), n.onPageShare(e)
                        }), x.onUnload = function() {
                            n.onPageUnload(), "function" == (void 0 === a ? "undefined" : t._(a)) && a.call(this)
                        }, x.onAddToFavorites = function() {
                            n.onPageAddToFavorites(), "function" == typeof o && o.call(this)
                        }, n._handleClickProxy(x), e(x)
                    }
                }
            }, {
                key: "_handleClickProxy",
                value: function(e) {
                    if (this.config.mpClick) {
                        var t, n = [];
                        for (t in e) "function" != typeof e[t] || C[t] || n.push(t);
                        for (var x = 0; x < n.length; x++) this.clickMethodProxy(e, n[x])
                    }
                }
            }, {
                key: "clickMethodProxy",
                value: function(e, t) {
                    var n = this,
                        x = e[t];
                    e[t] = function() {
                        var e = x.call(this, arguments),
                            t = arguments[0];
                        return p.isObject(t) && n._trackClickEvent(t), e
                    }
                }
            }, {
                key: "_trackClickEvent",
                value: function(e) {
                    var t = e.currentTarget || {},
                        n = e.target || {};
                    n.id && t.id && n.id !== t.id || (n = {}, (e = e.type) && p.isClickType(e) && (e = t.dataset || {}, this.disablePresetList.includes("#element_id") || (n["#element_id"] = t.id), this.disablePresetList.includes("#element_type") || (n["#element_type"] = e.type), this.disablePresetList.includes("#element_content") || (n["#element_content"] = e.content), this.disablePresetList.includes("#url_path") || (n["#url_path"] = this._getCurrentPath()), p.extend(n, this.config.properties), p.isFunction(this.config.callback) && p.extend(n, this.config.callback("mpClick")), this.taInstance._internalTrack("ta_mp_click", n)))
                }
            }, {
                key: "_initAppExtention",
                value: function(e) {
                    var n = this;
                    return function(x) {
                        var i = x.onLaunch,
                            r = x.onShow,
                            a = x.onHide;
                        return x.onLaunch = function(e) {
                            n.onAppLaunch(e, this), "function" == (void 0 === i ? "undefined" : t._(i)) && i.call(this, e)
                        }, x.onShow = function(e) {
                            n.onAppShow(e), "function" == (void 0 === r ? "undefined" : t._(r)) && r.call(this, e)
                        }, x.onHide = function() {
                            n.onAppHide(), "function" == (void 0 === a ? "undefined" : t._(a)) && a.call(this)
                        }, e(x)
                    }
                }
            }, {
                key: "onAppLaunch",
                value: function(e, t) {
                    this._setAutoTrackProperties(e), p.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), this.config.appLaunch && (t = {}, this.disablePresetList.includes("#url_path") || e && e.path && (t["#url_path"] = this._getPath(e.path)), e && (this.disablePresetList.includes("#utm") || e.query && (t["#utm"] = p.getUtmFromQuery(e.query)), this.disablePresetList.includes("#start_reason") || (t["#start_reason"] = JSON.stringify(e))), p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("appLaunch")), this.taInstance._internalTrack("ta_mp_launch", t))
                }
            }, {
                key: "onAppShow",
                value: function(e) {
                    var t;
                    this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(e), this.config.appShow && (t = {}, this.disablePresetList.includes("#url_path") || e && e.path && (t["#url_path"] = this._getPath(e.path)), e && (this.disablePresetList.includes("#utm") || e.query && (t["#utm"] = p.getUtmFromQuery(e.query)), this.disablePresetList.includes("#start_reason") || (t["#start_reason"] = JSON.stringify(e))), p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mp_show", t))
                }
            }, {
                key: "onAppHide",
                value: function() {
                    var e;
                    this.config.appHide && (e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = this._getCurrentPath()), p.extend(e, this.config.properties), p.isFunction(this.config.callback) && p.extend(e, this.config.callback("appHide")), this.taInstance._internalTrack("ta_mp_hide", e), this.taInstance.flush())
                }
            }, {
                key: "_getCurrentPath",
                value: function() {
                    var e = "Not to get";
                    try {
                        var t = getCurrentPages();
                        e = t[t.length - 1].route
                    } catch (e) {
                        A.info(e)
                    }
                    return e
                }
            }, {
                key: "_setAutoTrackProperties",
                value: function(e) {
                    var t = {};
                    this.disablePresetList.includes("#scene") || (t["#scene"] = e.scene), this.taInstance._setAutoTrackProperties(t)
                }
            }, {
                key: "_getPath",
                value: function(e) {
                    return "string" == (void 0 === e ? "undefined" : t._(e)) ? e.replace(/^\//, "") : "Abnormal values"
                }
            }, {
                key: "_generateShareInfo",
                value: function() {
                    return JSON.stringify({
                        distinctId: this.taInstance.getDistinctId()
                    })
                }
            }, {
                key: "onPageShare",
                value: function(e) {
                    var t = p.isObject(e) ? e : {};
                    return this.config.pageShare && (e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = this._getCurrentPath()), p.extend(e, this.config.properties), p.isFunction(this.config.callback) && p.extend(e, this.config.callback("pageShare")), this.taInstance._internalTrack("ta_mp_share", e), (p.isUndefined(t.path) || "" === t.path) && (t.path = this._getCurrentPath()), p.isString(t.path) && (-1 === t.path.indexOf("?") ? t.path = t.path + "?" : "&" !== t.path.slice(-1) && (t.path = t.path + "&"), t.path = t.path + "tdshare=" + encodeURIComponent(this._generateShareInfo()))), t
                }
            }, {
                key: "onPageShow",
                value: function() {
                    var e, t;
                    this.config.pageLeave && this.taInstance.timeEvent("ta_page_leave"), this.config.pageShow && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), this.disablePresetList.includes("#referrer") || (t["#referrer"] = this.referrer), p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("pageShow")), this.referrer = e, this.taInstance._internalTrack("ta_mp_view", t))
                }
            }, {
                key: "onPageUnload",
                value: function() {
                    var e, t;
                    this.config.pageLeave && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("pageLeave")), this.taInstance._internalTrack("ta_page_leave", t))
                }
            }, {
                key: "onPageAddToFavorites",
                value: function() {
                    var e, t;
                    this.config.mpFavorite && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("mpFavorite")), this.taInstance._internalTrack("ta_add_favorite", t))
                }
            }]), e
        }(),
        E = function() {
            function e(t, n, x) {
                var i = this;
                u.AytIj(l, this, e), this.taInstance = t, this.config = n.autoTrack || {}, this.disablePresetList = n.disablePresetProperties || [], n = x.getLaunchOptionsSync(), this._onLaunch(n), this._onShow(n), this.startTracked = !0, x.onShow(function(e) {
                    i._onShow(e)
                }), x.onHide(function() {
                    var e;
                    i.startTracked = !1, i.config.appHide && (e = {}, p.extend(e, i.config.properties), p.isFunction(i.config.callback) && p.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("ta_mg_hide", e), i.taInstance.flush())
                })
            }
            return h(e, [{
                key: "_onLaunch",
                value: function(e) {
                    var t;
                    this.disablePresetList.includes("#scene") || e && e.scene && this.taInstance._setAutoTrackProperties({
                        "#scene": e.scene
                    }), this.config.appLaunch && (t = {}, p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("appLaunch")), this.disablePresetList.includes("#start_reason") || e && (t["#start_reason"] = JSON.stringify(e)), this.taInstance._internalTrack("ta_mg_launch", t))
                }
            }, {
                key: "_onShow",
                value: function(e) {
                    var t;
                    this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), this.config.appShow && (t = {}, p.extend(t, this.config.properties), p.isFunction(this.config.callback) && p.extend(t, this.config.callback("appShow")), this.disablePresetList.includes("#start_reason") || e && (t["#start_reason"] = JSON.stringify(e)), this.taInstance._internalTrack("ta_mg_show", t)))
                }
            }]), e
        }(),
        M = function() {
            function e(t, n, x) {
                l(this, e), this.api = t, this.config = n, this._config = x
            }
            return h(e, [{
                key: "getConfig",
                value: function() {
                    return this.config
                }
            }, {
                key: "initSdkConfig",
                value: function() {}
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    if (t) this.api.getStorage({
                        key: e,
                        success: function(e) {
                            n(e = p.isJSONString(e.data) ? JSON.parse(e.data) : {})
                        },
                        fail: function() {
                            A.warn("getStorage faild"), n({})
                        }
                    });
                    else try {
                        if ("dd_mp" === this._config.platform || "ali_mp" === this._config.platform || "ali_mg" === this._config.platform) {
                            var x = this.api.getStorageSync({
                                key: e
                            });
                            return p.isJSONString(x.data) ? JSON.parse(x.data) : {}
                        }
                        return x = this.api.getStorageSync(e), p.isJSONString(x) ? JSON.parse(x) : {}
                    } catch (e) {
                        return {}
                    }
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    try {
                        "ali_mp" === this._config.platform || "tb_mp" === this._config.platform || "dd_mp" === this._config.platform || "ali_mg" === this._config.platform ? this.api.setStorageSync({
                            key: e,
                            data: t
                        }) : this.api.setStorageSync(e, t)
                    } catch (e) {}
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    try {
                        p.isFunction(this.api.removeStorage) ? this.api.removeStorage({
                            key: e
                        }) : p.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
                            key: e
                        })
                    } catch (e) {}
                }
            }, {
                key: "_getPlatform",
                value: function() {
                    return ""
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    var t = this._config.mpPlatform,
                        n = this;
                    this.api.getSystemInfo({
                        success: function(x) {
                            var i;
                            p.isFunction(t) ? x.mp_platform = t(x) : x.mp_platform = t, "ali_mp" !== n._config.platform && "ali_mg" !== n._config.platform && "kuaishou_mp" !== n._config.platform && "kuaishou_mg" !== n._config.platform || (x.system = x.platform + " " + x.system), "wechat_mp" === n._config.platform || "wechat_mg" === n._config.platform ? (i = n.api.getAccountInfoSync(), x.appVersion = i.miniProgram.version) : "tt_mg" !== n._config.platform && "tt_mg" !== n._config.platform || (x.appVersion = n.api.getEnvInfoSync().microapp.mpVersion), e.success(x), "wechat" === t && e.complete()
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    p.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
                        success: function(t) {
                            e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    }) : (e.success({}), e.complete())
                }
            }, {
                key: "onNetworkStatusChange",
                value: function(e) {
                    p.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({})
                }
            }, {
                key: "request",
                value: function(e) {
                    if ("ali_mp" !== this._config.platform && "dd_mp" !== this._config.platform && "ali_mg" !== this._config.platform) return this.api.request(e);
                    var t = p.extend({}, e);
                    return t.headers = e.header, t.header = void 0, t.success = function(t) {
                        t.statusCode = t.status, e.success(t)
                    }, t.fail = function(t) {
                        t.errMsg = t.errorMessage, e.fail(t)
                    }, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t)
                }
            }, {
                key: "initAutoTrackInstance",
                value: function(e, t) {
                    return p.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new(this._config.mp ? L : E)(e, t, this.api)
                }
            }, {
                key: "setGlobal",
                value: function(e, t) {
                    this._config.mp ? A.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : "ali_mg" !== this._config.platform && (GameGlobal[t] = e)
                }
            }, {
                key: "getAppOptions",
                value: function(e) {
                    var t = {};
                    try {
                        t = this.api.getLaunchOptionsSync()
                    } catch (e) {
                        A.warn("Cannot get launch options.")
                    }
                    if (p.isFunction(e)) try {
                        this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e)
                    } catch (e) {
                        A.warn(u.StQnq)
                    }
                    return t
                }
            }, {
                key: "showToast",
                value: function(e) {
                    var t;
                    p.isFunction(this.api.showToast) && (t = {
                        title: e
                    }, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), this.api.showToast(t))
                }
            }, {
                key: "setGlobalData",
                value: function(e) {
                    "wechat_mg" === this._config.platform ? GameGlobal && (GameGlobal.tdanalytics2024 = e) : "ali_mp" === this._config.platform ? global.tdanalytics2024 = e : "tt_mp" === this._config.platform || "kuaishou_mp" === this._config.platform ? this.api.tdanalytics2024 = e : globalThis.tdanalytics2024 = e
                }
            }], [{
                key: "createInstance",
                value: function() {
                    return this._createInstance("R_CURRENT_PLATFORM")
                }
            }, {
                key: "_createInstance",
                value: function(t) {
                    switch (t) {
                        case "wechat_mp":
                            return new e(wx, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_wechat",
                                plat: "wx"
                            }, {
                                mpPlatform: "wechat",
                                mp: !0,
                                platform: t
                            });
                        case "wechat_mg":
                            return new e(wx, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_wechat_game",
                                plat: "wx"
                            }, {
                                mpPlatform: "wechat",
                                platform: t
                            });
                        case "qq_mp":
                            return new e(qq, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qq"
                            }, {
                                mpPlatform: "qq",
                                mp: !0,
                                platform: t
                            });
                        case "qq_mg":
                            return new e(qq, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qq_game"
                            }, {
                                mpPlatform: "qq",
                                platform: t
                            });
                        case "baidu_mp":
                            return new e(swan, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_swan"
                            }, {
                                mpPlatform: function(e) {
                                    return e.host
                                },
                                mp: !0,
                                platform: t
                            });
                        case "baidu_mg":
                            return new e(swan, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_swan_game"
                            }, {
                                mpPlatform: function(e) {
                                    return e.host
                                },
                                platform: t
                            });
                        case "tt_mg":
                            return new e(tt, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_tt_game"
                            }, {
                                mpPlatform: function(e) {
                                    return e.appName
                                },
                                platform: t
                            });
                        case "tt_mp":
                            return new e(tt, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_tt"
                            }, {
                                mpPlatform: function(e) {
                                    return e.appName
                                },
                                mp: !0,
                                platform: t
                            });
                        case "ali_mp":
                            return new e(my, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_ali"
                            }, {
                                mpPlatform: function(e) {
                                    return e.app
                                },
                                mp: !0,
                                platform: t
                            });
                        case "ali_mg":
                            return new e(my, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_ali_game"
                            }, {
                                mpPlatform: function(e) {
                                    return e.app
                                },
                                platform: t
                            });
                        case "dd_mp":
                            return new e(dd, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_dd"
                            }, {
                                mpPlatform: "dingding",
                                mp: !0,
                                platform: t
                            });
                        case "bl_mg":
                            return new e(bl, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_mg"
                            }, {
                                mpPlatform: "bilibili",
                                platform: t
                            });
                        case "kuaishou_mp":
                            return new e(ks, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_kuaishou"
                            }, {
                                mpPlatform: "kuaishou",
                                mp: !0,
                                platform: t
                            });
                        case "kuaishou_mg":
                            return new e(ks, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_kuaishou"
                            }, {
                                mpPlatform: "kuaishou",
                                platform: t
                            });
                        case "qh360_mg":
                            return new e(qh, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qh360"
                            }, {
                                mpPlatform: "qh360",
                                platform: t
                            });
                        case "tb_mp":
                            return new e(my, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_tb"
                            }, {
                                mpPlatform: "tb",
                                mp: !0,
                                platform: t
                            });
                        case "jd_mp":
                            return new e(jd, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_jd"
                            }, {
                                mpPlatform: "jd",
                                mp: !0,
                                platform: t
                            });
                        case "qh360_mp":
                            return new e(qh, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qh360"
                            }, {
                                mpPlatform: "qh360",
                                mp: !0,
                                platform: t
                            });
                        case "mt_mg":
                            return new e(mt, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_mt"
                            }, {
                                mpPlatform: "mt",
                                mp: !1,
                                platform: t
                            });
                        case "WEB":
                            return new P.createInstance
                    }
                }
            }]), e
        }(),
        O = function e(t, n) {
            var x = this;
            l(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function() {
                var e;
                x.config.appHide && x.taInstance.timeEvent("ta_mg_hide"), x.config.appShow && (e = {}, p.extend(e, x.config.properties), p.isFunction(x.config.callback) && p.extend(e, x.config.callback("appShow")), x.taInstance._internalTrack("ta_mg_show"))
            }), qg.onHide(function() {
                var e;
                x.config.appHide && (e = {}, p.extend(e, x.config.properties), p.isFunction(x.config.callback) && p.extend(e, x.config.callback("appHide")), x.taInstance._internalTrack("ta_mg_hide"))
            })
        },
        N = function() {
            function e() {
                l(this, e), this.config = {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_vivo_game",
                    asyncPersistence: !0
                }
            }
            return h(e, [{
                key: "getConfig",
                value: function() {
                    return this.config || {}
                }
            }, {
                key: "initSdkConfig",
                value: function() {}
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    if (!t) return t = qg.getStorageSync({
                        key: e
                    }), p.isJSONString(t) ? JSON.parse(t) : {};
                    qg.getStorage({
                        key: e,
                        success: function(e) {
                            n(e = p.isJSONString(e) ? JSON.parse(e) : {})
                        },
                        fail: function() {
                            n({})
                        }
                    })
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    qg.setStorage({
                        key: e,
                        value: t
                    })
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    qg.deleteStorage({
                        key: e
                    })
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    qg.getSystemInfo({
                        success: function(t) {
                            var n = [t.osType, t.osVersionName].join(" ");
                            t.brand = t.manufacturer, t.system = n, t.mp_platform = "vivo_qg", e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    qg.getNetworkType({
                        success: function(t) {
                            t.networkType = t.type, e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "onNetworkStatusChange",
                value: function(e) {
                    qg.subscribeNetworkStatus({
                        callback: function(t) {
                            t.networkType = t.type, e(t)
                        }
                    })
                }
            }, {
                key: "request",
                value: function(e) {
                    return qg.request({
                        url: e.url,
                        data: e.data,
                        method: e.method,
                        header: e.header,
                        success: function(t) {
                            e.success(t)
                        },
                        fail: function(t) {
                            e.fail(t)
                        }
                    })
                }
            }, {
                key: "initAutoTrackInstance",
                value: function(e, t) {
                    return new O(e, t.autoTrack)
                }
            }, {
                key: "setGlobal",
                value: function(e, t) {
                    globalThis[t] = e
                }
            }, {
                key: "getAppOptions",
                value: function() {
                    return {}
                }
            }, {
                key: "showToast",
                value: function(e) {
                    qg.showToast({
                        message: e,
                        duration: 0
                    })
                }
            }, {
                key: "setGlobalData",
                value: function() {}
            }], [{
                key: "createInstance",
                value: function() {
                    return new e
                }
            }]), e
        }(),
        R = function e(t, n, x) {
            var i = this;
            l(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && (n = {}, p.extend(n, this.config.properties), p.isFunction(this.config.callback) && p.extend(n, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mg_show", n)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), x.onShow(function() {
                var e;
                i.config.appHide && i.taInstance.timeEvent("ta_mg_hide"), i.config.appShow && (e = {}, p.extend(e, i.config.properties), p.isFunction(i.config.callback) && p.extend(e, i.config.callback("appShow")), i.taInstance._internalTrack("ta_mg_show", e))
            }), x.onHide(function() {
                var e;
                i.config.appHide && (e = {}, p.extend(e, i.config.properties), p.isFunction(i.config.callback) && p.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("ta_mg_hide", e))
            })
        },
        D = function() {
            function e(t, n, x) {
                l(this, e), this.api = t, this.config = n, this._config = x
            }
            return h(e, [{
                key: "getConfig",
                value: function() {
                    return this.config || {}
                }
            }, {
                key: "initSdkConfig",
                value: function() {}
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    if (e = localStorage.getItem(e), !t) return p.isJSONString(e) ? JSON.parse(e) : {};
                    n(p.isJSONString(e) ? JSON.parse(e) : {})
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    localStorage.setItem(e, t)
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    localStorage.removeItem(e)
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    var t = this._config.mpPlatform;
                    this.api.getSystemInfo({
                        success: function(n) {
                            n.mp_platform = t, e.success(n)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    this.api.getNetworkType({
                        success: function(t) {
                            e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "onNetworkStatusChange",
                value: function(e) {
                    this.api.onNetworkStatusChange({
                        callback: function(t) {
                            e(t)
                        }
                    })
                }
            }, {
                key: "request",
                value: function(e) {
                    var t = {},
                        n = new XMLHttpRequest;
                    if (n.open(e.method, e.url), e.header)
                        for (var x in e.header) n.setRequestHeader(x, e.header[x]);
                    return n.onreadystatechange = function() {
                        4 === n.readyState && 200 === n.status ? (t.statusCode = 200, p.isJSONString(n.responseText) && (t.data = JSON.parse(n.responseText)), e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t))
                    }, n.ontimeout = function() {
                        t.errMsg = "timeout", e.fail(t)
                    }, n.send(e.data), n
                }
            }, {
                key: "initAutoTrackInstance",
                value: function(e, t) {
                    return new R(e, t.autoTrack, this.api)
                }
            }, {
                key: "setGlobal",
                value: function(e, t) {
                    globalThis[t] = e
                }
            }, {
                key: "getAppOptions",
                value: function() {
                    return this.api.getLaunchOptionsSync()
                }
            }, {
                key: "showToast",
                value: function(e) {
                    this.api.showToast({
                        title: e,
                        icon: "none",
                        duration: 2e3
                    })
                }
            }, {
                key: "setGlobalData",
                value: function() {}
            }], [{
                key: "createInstance",
                value: function() {
                    return this._createInstance("R_CURRENT_PLATFORM")
                }
            }, {
                key: "_createInstance",
                value: function(t) {
                    switch (t) {
                        case "oppo":
                            return new e(qg, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qg_oppo_game"
                            }, {
                                mpPlatform: "oppo_qg"
                            });
                        case "huawei":
                            return new e(hbs, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qg_huawei_game"
                            }, {
                                mpPlatform: "huawei_qg"
                            });
                        case "mz":
                            return new e(qg, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qg_mz_game"
                            }, {
                                mpPlatform: "mz"
                            });
                        case "xiaomi":
                            return new e(qg, {
                                persistenceName: "thinkingdata",
                                persistenceNameOld: "thinkingdata_qg"
                            }, {
                                mpPlatform: "xiaomi"
                            })
                    }
                }
            }]), e
        }(),
        B = function() {
            function e() {
                l(this, e), this.config = {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tt_game"
                };
                var t = i("@tbmp/mp-cloud-sdk");
                this.cloud = new t.Cloud
            }
            return h(e, [{
                key: "initSdkConfig",
                value: function(e) {
                    this.initConfig = e, this.cloud.init({
                        env: this.initConfig.cloudEnv
                    })
                }
            }, {
                key: "getConfig",
                value: function() {
                    return this.config || {}
                }
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    if (!t) return t = my.getStorageSync({
                        key: e
                    }), p.isObject(t) && t.data ? JSON.parse(t.data) : {};
                    my.getStorage({
                        key: e,
                        success: function(e) {
                            n(e = p.isJSONString(e) ? JSON.parse(e) : {})
                        },
                        fail: function() {
                            n({})
                        }
                    })
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    try {
                        my.setStorageSync({
                            key: e,
                            data: t
                        })
                    } catch (e) {}
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    try {
                        my.removeStorage({
                            key: e
                        })
                    } catch (e) {}
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    my.getSystemInfo({
                        success: function(t) {
                            t.system = t.system + " " + t.version, t.systemLanguage = t.language, t.mp_platform = "tb", e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    my.getNetworkType({
                        success: function(t) {
                            e.success(t)
                        },
                        complete: function() {
                            e.complete()
                        }
                    })
                }
            }, {
                key: "onNetworkStatusChange",
                value: function(e) {
                    my.onNetworkStatusChange(e)
                }
            }, {
                key: "request",
                value: function(e) {
                    try {
                        var t = {};
                        t.path = this.getUrlPath(e.url), t.method = e.method, t.headers = e.header, t.exts = {
                            cloudAppId: this.initConfig.cloudAppId,
                            domain: this.initConfig.serverUrl
                        }, "GET" === e.method ? t.params = {
                            appid: this.initConfig.appId
                        } : "POST" === e.method && (t.body = e.data), this.cloud.application.httpRequest(t).then(function(t) {
                            t ? e.success(JSON.parse(t)) : e.fail({
                                errMsg: "error"
                            })
                        })["catch"](function(t) {
                            e.fail({
                                errMsg: t
                            })
                        })
                    } catch (t) {
                        e.fail({
                            errMsg: t
                        })
                    }
                }
            }, {
                key: "getUrlPath",
                value: function(e) {
                    return e.includes("sync_xcx") ? "/sync_xcx" : e.includes("data_debug") ? "/data_debug" : e.includes("config") ? "/config" : void 0
                }
            }, {
                key: "initAutoTrackInstance",
                value: function() {}
            }, {
                key: "setGlobal",
                value: function() {}
            }, {
                key: "getAppOptions",
                value: function() {
                    return {}
                }
            }, {
                key: "showToast",
                value: function(e) {
                    my.showToast({
                        content: e,
                        duration: 3e3
                    })
                }
            }, {
                key: "setGlobalData",
                value: function() {}
            }], [{
                key: "createInstance",
                value: function() {
                    return new e
                }
            }]), e
        }(),
        U = function() {
            function e() {
                l(this, e)
            }
            return h(e, null, [{
                key: "createInstance",
                value: function() {
                    var e = Object.freeze({
                        WECHAT_GAME: 104,
                        QQ_PLAY: 105,
                        BAIDU_GAME: 107,
                        VIVO_GAME: 108,
                        OPPO_GAME: 109,
                        HUAWEI_GAME: 110,
                        XIAOMI_GAME: 111,
                        BYTEDANCE_GAME: 117,
                        QTT_GAME: 116,
                        LINKSURE: 119,
                        ALI_GAME: 113,
                        TAOBAO_GAME: 121,
                        WECHAT_MINI_GAME: u.Ysqdk,
                        BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
                        XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
                        OPPO_MINI_GAME: "OPPO_MINI_GAME",
                        VIVO_MINI_GAME: "VIVO_MINI_GAME",
                        HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
                        BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
                        QTT_MINI_GAME: "QTT_MINI_GAME",
                        LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME",
                        ALIPAY_MINI_GAME: "ALIPAY_MINI_GAME",
                        TAOBAO_MINI_GAME: "TAOBAO_MINI_GAME"
                    });
                    if (cc.sys.platform === e.WECHAT_GAME || cc.sys.platform === e.WECHAT_MINI_GAME) return M._createInstance("wechat_mg");
                    if (cc.sys.platform === e.BAIDU_GAME || cc.sys.platform === e.BAIDU_MIN_GAME) return M._createInstance("baidu_mg");
                    if (cc.sys.platform === e.VIVO_GAME || cc.sys.platform === e.VIVO_MINI_GAME) return N.createInstance();
                    if (cc.sys.platform === e.QQ_PLAY) return M._createInstance("qq_mg");
                    if (cc.sys.platform === e.OPPO_GAME || cc.sys.platform === e.OPPO_MINI_GAME) return D._createInstance("oppo");
                    if (cc.sys.platform === e.HUAWEI_GAME || cc.sys.platform === e.HUAWEI_QUICK_GAME) return D._createInstance("huawei");
                    if (cc.sys.platform === e.XIAOMI_GAME || cc.sys.platform === e.XIAOMI_QUICK_GAME) return D._createInstance("xiaomi");
                    if (cc.sys.platform === e.BYTEDANCE_GAME || cc.sys.platform === e.BYTEDANCE_MINI_GAME) return M._createInstance("tt_mg");
                    if (cc.sys.platform === e.ALI_GAME || cc.sys.platform === e.ALIPAY_MINI_GAME) return M._createInstance("ali_mg");
                    if (cc.sys.platform === e.TAOBAO_MINI_GAME || cc.sys.platform === e.TAOBAO_GAME) return B.createInstance();
                    var t = P.createInstance();
                    return t._sysCallback = function() {
                        return {
                            system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
                        }
                    }, t.getNetworkType = function(e) {
                        var t = {};
                        switch (cc.sys.getNetworkType()) {
                            case cc.sys.NetworkType.LAN:
                                t.networkType = "WIFI";
                                break;
                            case cc.sys.NetworkType.WWAN:
                                t.networkType = "WWAN";
                                break;
                            default:
                                t.networkType = "NONE"
                        }
                        e.success(t), e.complete()
                    }, t.getSystemInfo = function(e) {
                        var n = {
                            mp_platform: cc.sys.platform.toString(),
                            system: t._getOs(),
                            screenWidth: window.screen.width,
                            screenHeight: window.screen.height
                        };
                        t._sysCallback && (n = p.extend(n, t._sysCallback(e))), e.success(n), e.complete()
                    }, t
                }
            }]), e
        }(),
        F = function() {
            function e() {
                l(this, e)
            }
            return h(e, null, [{
                key: "_getCurrentPlatform",
                value: function() {
                    return this.currentPlatform || (this.currentPlatform = U.createInstance())
                }
            }, {
                key: "getConfig",
                value: function() {
                    return this._getCurrentPlatform().getConfig()
                }
            }, {
                key: "initConfig",
                value: function(e) {
                    this._getCurrentPlatform().initSdkConfig(e)
                }
            }, {
                key: "isWxPlat",
                value: function() {
                    return "wx" === this.getConfig().plat
                }
            }, {
                key: "getStorage",
                value: function(e, t, n) {
                    return this._getCurrentPlatform().getStorage(e, t, n)
                }
            }, {
                key: "setStorage",
                value: function(e, t) {
                    return this._getCurrentPlatform().setStorage(e, t)
                }
            }, {
                key: "removeStorage",
                value: function(e) {
                    return this._getCurrentPlatform().removeStorage(e)
                }
            }, {
                key: "getSystemInfo",
                value: function(e) {
                    return this._getCurrentPlatform().getSystemInfo(e)
                }
            }, {
                key: "getNetworkType",
                value: function(e) {
                    return this._getCurrentPlatform().getNetworkType(e)
                }
            }, {
                key: "onNetworkStatusChange",
                value: function(e) {
                    this._getCurrentPlatform().onNetworkStatusChange(e)
                }
            }, {
                key: "request",
                value: function(e) {
                    return this._getCurrentPlatform().request(e)
                }
            }, {
                key: "initAutoTrackInstance",
                value: function(e, t) {
                    return this._getCurrentPlatform().initAutoTrackInstance(e, t)
                }
            }, {
                key: "setGlobal",
                value: function(e, t) {
                    e && t && this._getCurrentPlatform().setGlobal(e, t)
                }
            }, {
                key: "getAppOptions",
                value: function(e) {
                    return this._getCurrentPlatform().getAppOptions(e)
                }
            }, {
                key: "showDebugToast",
                value: function(e) {
                    this._getCurrentPlatform().showToast(e)
                }
            }, {
                key: "setGlobalData",
                value: function(e) {
                    this._getCurrentPlatform().setGlobalData(e)
                }
            }]), e
        }(),
        G = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/,
        V = function() {
            function e() {
                l(this, e)
            }
            return h(e, null, [{
                key: "stripProperties",
                value: function(e) {
                    return p.isObject(e) && p.each(e, function(e, t) {
                        p.isString(e) || p.isNumber(e) || p.isDate(e) || p.isBoolean(e) || p.isArray(e) || p.isObject(e) || A.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object")
                    }), e
                }
            }, {
                key: "_checkPropertiesKey",
                value: function(e) {
                    var t = !0;
                    return p.each(e, function(e, n) {
                        G.test(n) || (A.warn("Invalid KEY: " + n), t = !1)
                    }), t
                }
            }, {
                key: "event",
                value: function(e) {
                    return !(!p.isString(e) || !G.test(e)) || (A.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), !1)
                }
            }, {
                key: "propertyName",
                value: function(e) {
                    return !(!p.isString(e) || !G.test(e)) || (A.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), !1)
                }
            }, {
                key: "properties",
                value: function(e) {
                    return this.stripProperties(e), !(e && (p.isObject(e) ? !this._checkPropertiesKey(e) && (A.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 1) : (A.warn("properties can be none, but it must be an object"), 1)))
                }
            }, {
                key: "propertiesMust",
                value: function(e) {
                    return this.stripProperties(e), void 0 === e || !p.isObject(e) || p.isEmptyObject(e) ? (A.warn("properties must be an object with a value"), !1) : !!this._checkPropertiesKey(e) || (A.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), !1)
                }
            }, {
                key: "userId",
                value: function(e) {
                    return !(!p.isString(e) || !/^.{1,64}$/.test(e)) || (A.warn("The user ID must be a string of less than 64 characters and cannot be null"), !1)
                }
            }, {
                key: "userAddProperties",
                value: function(e) {
                    if (!this.propertiesMust(e)) return !1;
                    for (var t in e)
                        if (!p.isNumber(e[t])) return A.warn("The attributes of userAdd need to be Number"), !1;
                    return !0
                }
            }, {
                key: "userAppendProperties",
                value: function(e) {
                    if (!this.propertiesMust(e)) return !1;
                    for (var t in e)
                        if (!p.isArray(e[t])) return A.warn("The attribute of userAppend must be Array"), !1;
                    return !0
                }
            }]), e
        }(),
        j = function() {
            function e(t, n, x, i, r) {
                l(this, e), this.data = t, this.serverUrl = n, this.callback = r, this.tryCount = p.isNumber(x) ? x : 1, this.timeout = p.isNumber(i) ? i : 3e3, this.taClassName = "HttpTask"
            }
            return h(e, [{
                key: "run",
                value: function() {
                    var e = this,
                        t = p.createExtraHeaders();
                    t["content-type"] = "application/json", this.runTime = p.getCurrentTimeStamp(), F.request({
                        url: this.serverUrl,
                        method: "POST",
                        data: this.data,
                        header: t,
                        success: function(t) {
                            e.onSuccess(t)
                        },
                        fail: function(t) {
                            e.onFailed(t)
                        }
                    })
                }
            }, {
                key: "onSuccess",
                value: function(e) {
                    if (!this.sendTimeout())
                        if (p.isObject(e) && 200 === e.statusCode) {
                            var t;
                            switch ((p.isUndefined(e.data) || p.isUndefined(e.data.code)) && (e.data = {
                                    code: 0
                                }), e.data.code) {
                                case 0:
                                    t = "success";
                                    break;
                                case -1:
                                    t = "invalid data";
                                    break;
                                case -2:
                                    t = "invalid APP ID";
                                    break;
                                default:
                                    t = "Unknown return code"
                            }
                            this.callback({
                                code: e.data.code,
                                msg: t
                            })
                        } else this.callback({
                            code: -3,
                            msg: p.isObject(e) ? e.statusCode : "Unknown error"
                        })
                }
            }, {
                key: "onFailed",
                value: function(e) {
                    this.sendTimeout() || (0 < --this.tryCount ? this.run() : this.callback({
                        code: -3,
                        msg: p.isObject(e) ? e.errMsg : "Unknown error"
                    }))
                }
            }, {
                key: "sendTimeout",
                value: function() {
                    return p.getCurrentTimeStamp() - this.runTime > this.timeout
                }
            }]), e
        }(),
        H = function() {
            function e(t, n, x, i, r, a, o) {
                l(this, e), this.data = t, this.serverDebugUrl = n, this.callback = o, this.tryCount = p.isNumber(x) ? x : 1, this.timeout = p.isNumber(i) ? i : 3e3, this.dryrun = r, this.deviceId = a, this.taClassName = "HttpTaskDebug"
            }
            return h(e, [{
                key: "run",
                value: function() {
                    var e = this,
                        t = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])),
                        n = p.createExtraHeaders();
                    n["content-type"] = "application/x-www-form-urlencoded";
                    var x = F.request({
                            url: this.serverDebugUrl,
                            method: "POST",
                            data: t,
                            header: n,
                            success: function(t) {
                                e.onSuccess(t), clearTimeout(i)
                            },
                            fail: function(t) {
                                e.onFailed(t), clearTimeout(i)
                            }
                        }),
                        i = setTimeout(function() {
                            (p.isObject(x) || p.isPromise(x)) && p.isFunction(x.abort) && x.abort()
                        }, this.timeout)
                }
            }, {
                key: "onSuccess",
                value: function(e) {
                    if (p.isObject(e) && 200 === e.statusCode) {
                        var t;
                        if ((p.isUndefined(e.data) || p.isUndefined(e.data.errorLevel)) && (e.data = {
                                errorLevel: 0
                            }), 0 === e.data.errorLevel) t = "Verify data success.";
                        else if (u.NNdav(1, e.data.errorLevel)) {
                            for (var n = e.data.errorProperties, x = "", i = 0; i < n.length; i++) {
                                var r = n[i].errorReason;
                                x = x + " propertyName:" + n[i].propertyName + " errorReasons:" + r + "\n"
                            }
                            t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + x
                        } else 2 !== e.data.errorLevel && -1 !== e.data.errorLevel || (t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + e.data.errorReasons);
                        A.info(t), this.callback({
                            code: e.data.errorLevel,
                            msg: t
                        })
                    } else this.callback({
                        code: -3,
                        msg: p.isObject(e) ? e.statusCode : "Unknown error"
                    })
                }
            }, {
                key: "onFailed",
                value: function(e) {
                    0 < --this.tryCount ? this.run() : this.callback({
                        code: -3,
                        msg: p.isObject(e) ? e.errMsg : "Unknown error"
                    })
                }
            }]), e
        }(),
        z = new(function() {
            function e() {
                u.EHzGp(l, this, e), this.items = [], this.isRunning = !1, this.showDebug = !1
            }
            return h(e, [{
                key: "enqueue",
                value: function(e, t, n, x) {
                    var i = this,
                        r = (x = !(3 < arguments.length && void 0 !== x) || x, this);
                    t = "debug" === n.debugMode ? new H(e, t, n.maxRetries, n.sendTimeout, 0, n.deviceId, function(e) {
                        r.isRunning = !1, delete i.runTime, p.isFunction(n.callback) && n.callback(e), r._runNext(), !1 === r.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (r.showDebug = !0, p.isFunction(F.showDebugToast) && F.showDebugToast("The current mode is Debug")))
                    }) : "debugOnly" === n.debugMode ? new H(e, t, n.maxRetries, n.sendTimeout, 1, n.deviceId, function(e) {
                        r.isRunning = !1, delete i.runTime, p.isFunction(n.callback) && n.callback(e), r._runNext(), !1 === r.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (r.showDebug = !0, p.isFunction(F.showDebugToast) && F.showDebugToast("The current mode is debugOnly")))
                    }) : new j(JSON.stringify(e), t, n.maxRetries, n.sendTimeout, function(e) {
                        r.isRunning = !1, delete i.runTime, p.isFunction(n.callback) && n.callback(e), r._runNext()
                    }), !0 === x ? (this.items.push(t), this._runNext()) : t.run()
                }
            }, {
                key: "_dequeue",
                value: function() {
                    return this.items.shift()
                }
            }, {
                key: "_runNext",
                value: function() {
                    if (0 < this.items.length && !this.isRunning)
                        if (this.isRunning = !0, this.runTime = p.getCurrentDate(), "HttpTask" !== this.items[0].taClassName) this._dequeue().run();
                        else {
                            var e = this.items.splice(0, this.items.length),
                                t = e[0],
                                n = JSON.parse(t.data),
                                x = n["#app_id"],
                                i = [];
                            i.push(t.callback);
                            for (var r = 1; r < e.length; r++) {
                                var a = e[r],
                                    o = JSON.parse(a.data);
                                o["#app_id"] === x && t.serverUrl === a.serverUrl ? (n.data = n.data.concat(o.data), i.push(a.callback)) : this.items.push(a)
                            }
                            var c = p.getCurrentTimeStamp();
                            n["#flush_time"] = c, new j(JSON.stringify(n), t.serverUrl, t.tryCount, t.timeout, function(e) {
                                for (var t in i) Object.hasOwnProperty.call(i, t) && (0, i[t])(e)
                            }).run()
                        }
                }
            }, {
                key: "runTimeout",
                value: function(e) {
                    return !!(p.isDate(this.runTime) && p.getCurrentDate().getTime() - this.runTime.getTime() > e)
                }
            }, {
                key: "resetTimeout",
                value: function() {
                    this.isRunning = !1, delete this.runTime
                }
            }]), e
        }()),
        W = {
            name: "thinkingdata",
            is_plugin: !1,
            maxRetries: 3,
            sendTimeout: 3e3,
            enablePersistence: !0,
            asyncPersistence: !1,
            enableLog: !0,
            strict: !1,
            debugMode: "none",
            enableCalibrationTime: !1,
            enableBatch: !1,
            disablePresetProperties: [],
            cloudEnv: "online",
            reportingToTencentSdk: 3
        },
        q = {
            properties: {},
            disableList: [],
            initDisableList: function(e) {
                this.disableList = e, this.disableList.includes("#lib") || (this.properties["#lib"] = v), this.disableList.includes("#lib_version") || (this.properties["#lib_version"] = b)
            },
            initDeviceId: function(e) {
                p.isString(e) && (this.disableList.includes("#device_id") || (this.properties["#device_id"] = e))
            },
            getSystemInfo: function(e) {
                var t = this;
                F.onNetworkStatusChange(function(e) {
                    t.disableList.includes("#network_type") || (t.properties["#network_type"] = e.networkType)
                }), F.getNetworkType({
                    success: function(e) {
                        t.disableList.includes("#network_type") || (t.properties["#network_type"] = e.networkType)
                    },
                    complete: function() {
                        F.getSystemInfo({
                            success: function(e) {
                                var n = e.system ? e.system.replace(/\s+/g, " ").split(" ") : [],
                                    x = {};
                                t.disableList.includes("#manufacturer") || (x["#manufacturer"] = e.brand), t.disableList.includes("#device_model") || (x["#device_model"] = e.model), t.disableList.includes("#screen_width") || (x["#screen_width"] = Number(e.screenWidth)), t.disableList.includes("#screen_height") || (x["#screen_height"] = Number(e.screenHeight)), t.disableList.includes("#os") || (x["#os"] = n[0]), t.disableList.includes("#os_version") || (x["#os_version"] = n[1]), t.disableList.includes("#mp_platform") || (x["#mp_platform"] = e.mp_platform), t.disableList.includes("#system_language") || (x["#system_language"] = e.systemLanguage), t.disableList.includes("#app_version") || (x["#app_version"] = e.appVersion), p.extend(t.properties, x), p.setMpPlatform(e.mp_platform)
                            },
                            complete: function() {
                                e()
                            }
                        })
                    }
                })
            }
        },
        J = function() {
            function e(t, n) {
                var x = this;
                l(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, this.nameOld = t.persistenceNameOld), t.asyncPersistence ? (this._state = {}, F.getStorage(this.name, !0, function(e) {
                    p.isEmptyObject(e) ? F.getStorage(x.nameOld, !0, function(e) {
                        x._state = p.extend2Layers({}, e, x._state), x._init(t, n), x._save()
                    }) : (x._state = p.extend2Layers({}, e, x._state), x._init(t, n), x._save())
                })) : (this._state = F.getStorage(this.name) || {}, p.isEmptyObject(this._state) && (this._state = F.getStorage(this.nameOld) || {}), this._init(t, n))) : (this._state = {}, this._init(t, n))
            }
            return h(e, [{
                key: "_init",
                value: function(e, n) {
                    this.getDistinctId() || this.setDistinctId(p.UUID()), e.isChildInstance || (this.getDeviceId() || this._setDeviceId(p.UUID()), q.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == (void 0 === n ? "undefined" : t._(n)) && n(), this._save()
                }
            }, {
                key: "_save",
                value: function() {
                    this.enabled && this.initComplete && F.setStorage(this.name, JSON.stringify(this._state))
                }
            }, {
                key: "_set",
                value: function(e, t) {
                    var n, x = this;
                    "string" == typeof e ? (n = {})[e] = t : "object" === f(e) && (n = e), p.each(n, function(e, t) {
                        x._state[t] = e
                    }), this._save()
                }
            }, {
                key: "_get",
                value: function(e) {
                    return this._state[e]
                }
            }, {
                key: "setEventTimer",
                value: function(e, t) {
                    var n = this._state.event_timers || {};
                    n[e] = t, this._set("event_timers", n)
                }
            }, {
                key: "removeEventTimer",
                value: function(e) {
                    var t = (this._state.event_timers || {})[e];
                    return p.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t
                }
            }, {
                key: "getDeviceId",
                value: function() {
                    return this._state.device_id
                }
            }, {
                key: "_setDeviceId",
                value: function(e) {
                    this.getDeviceId() ? A.warn("cannot modify the device id.") : this._set("device_id", e)
                }
            }, {
                key: "getDistinctId",
                value: function() {
                    return this._state.distinct_id
                }
            }, {
                key: "setDistinctId",
                value: function(e) {
                    this._set("distinct_id", e)
                }
            }, {
                key: "getAccountId",
                value: function() {
                    return this._state.account_id
                }
            }, {
                key: "setAccountId",
                value: function(e) {
                    this._set("account_id", e)
                }
            }, {
                key: "getSuperProperties",
                value: function() {
                    return this._state.props || {}
                }
            }, {
                key: "setSuperProperties",
                value: function(e, t) {
                    e = t ? e : p.extend(this.getSuperProperties(), e), this._set("props", e)
                }
            }]), e
        }(),
        K = function() {
            function e(t, n) {
                l(this, e), this.config = t, this.ta = n, this.timer = null, this.batchConfig = p.extend({
                    size: 6,
                    interval: 6e3,
                    maxLimit: 500
                }, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 30 < this.batchConfig.size && (this.batchConfig.size = 30), this.storageKey = "ta_mpsdk_" + this.config.appId, this.maxLimit = this.batchConfig.maxLimit, this.batchList = [], n = F.getStorage(this.storageKey), p.isArray(n) && (this.batchList = n), n = "tab_tampsdk_" + this.config.appId;
                var x = F.getStorage(n);
                if (p.isArray(x)) {
                    for (var i = 0; i < x.length; i++) {
                        var r = F.getStorage(x[i]);
                        this.batchList.push(r), F.removeStorage(x[i])
                    }
                    F.removeStorage(n)
                }
                this.dataHasChange = !1, this.dataSendTimeStamp = 0
            }
            return h(e, [{
                key: "batchInterval",
                value: function() {
                    this.loopWrite(), this.loopSend()
                }
            }, {
                key: "loopWrite",
                value: function() {
                    var e = this;
                    setTimeout(function() {
                        e.batchWrite(), e.loopWrite()
                    }, 500)
                }
            }, {
                key: "batchWrite",
                value: function() {
                    this.dataHasChange && (this.dataHasChange = !1, F.setStorage(this.storageKey, JSON.stringify(this.batchList)))
                }
            }, {
                key: "loopSend",
                value: function() {
                    var e = this;
                    e.timer = setTimeout(function() {
                        e.batchSend(), clearTimeout(e.timer), e.loopSend()
                    }, this.batchConfig.interval)
                }
            }, {
                key: "add",
                value: function(e) {
                    this.batchList.length > this.maxLimit && this.batchList.shift(), this.batchList.push(e), this.dataHasChange = !0, this.batchList.length > this.batchConfig.size && this.batchSend()
                }
            }, {
                key: "flush",
                value: function() {
                    clearTimeout(this.timer), this.batchSend(), this.loopSend()
                }
            }, {
                key: "batchSend",
                value: function() {
                    var e, t, n, x = p.getCurrentTimeStamp();
                    0 !== this.dataSendTimeStamp && x - this.dataSendTimeStamp < this.config.sendTimeout + 500 || (this.dataSendTimeStamp = p.getCurrentTimeStamp(), 0 < (e = (x = 30 < this.batchList.length ? this.batchList.slice(0, 30) : this.batchList).length) && ((t = {}).data = x, t["#app_id"] = this.config.appId, t["#flush_time"] = p.getCurrentTimeStamp(), n = this, z.enqueue(t, this.ta.serverUrl, {
                        maxRetries: 1,
                        sendTimeout: this.config.sendTimeout,
                        callback: function(x) {
                            0 === x.code && (A.info("Flush success: " + JSON.stringify(t, null, 4)), n.batchRemove(e))
                        },
                        debugMode: this.config.debugMode,
                        deviceId: this.ta.getDeviceId()
                    }, !1)))
                }
            }, {
                key: "batchRemove",
                value: function(e) {
                    this.dataSendTimeStamp = 0, this.batchList.splice(0, e), this.dataHasChange = !0, this.batchWrite()
                }
            }]), e
        }(),
        Y = function() {
            var e = {
                IFhQV: function(e, t) {
                    return e + t
                }
            };

            function n(e) {
                if (l(this, n), e) {
                    if (!F.isWxPlat() || 1 !== e.reportingToTencentSdk && 2 !== e.reportingToTencentSdk || (t = e.tgaInitParams.tgaSDK, e.tgaInitParams && t && ("debug" !== e.debugMode && "debugOnly" !== e.debugMode || t.setDebug(!0), this.wxSdk = new t({
                            user_action_set_id: e.tgaInitParams.user_action_set_id,
                            secret_key: e.tgaInitParams.secret_key,
                            appid: e.tgaInitParams.appid
                        }), e.tgaInitParams.openId ? this.wxSdk.setOpenId(e.tgaInitParams.openId) : e.tgaInitParams.unionId && this.wxSdk.setUnionId(e.tgaInitParams.unionId))), this.isTADisable = 1 === e.reportingToTencentSdk, e.appId = e.appId ? p.checkAppId(e.appId) : p.checkAppId(e.appid), e.serverUrl = e.serverUrl ? p.checkUrl(e.serverUrl) : p.checkUrl(e.server_url), !e.appId || !e.serverUrl) throw Error("appId or serverUrl can not be empty");
                    var t = p.extend({}, W, F.getConfig());
                    p.isObject(e) ? this.config = p.extend(t, e) : this.config = t, this._init(this.config)
                }
            }
            return h(n, [{
                key: "_init",
                value: function(e) {
                    var t = this;
                    this.name = e.name, this.appId = e.appId || e.appid;
                    var n = e.serverUrl || e.server_url;
                    this.serverUrl = n + "/sync_xcx", this.serverDebugUrl = n + "/data_debug", this.configUrl = n + "/config", this.autoTrackProperties = {}, F.initConfig(e), this._queue = [], this.observers = [], this.updateConfig(this.configUrl, this.appId), e.isChildInstance ? this._state = {} : (A.enabled = e.enableLog, this.instances = [], this._state = {
                        getSystemInfo: !1,
                        initComplete: !1
                    }, F.setGlobal(this, this.name)), q.initDisableList(this.config.disablePresetProperties), this.store = new J(e, function() {
                        t.config.asyncPersistence && p.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), t._updateState()
                    }), this.enabled = !p.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), this.isOptOut = !!p.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), !e.isChildInstance && e.autoTrack && (this.autoTrack = F.initAutoTrackInstance(this, e)), void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new K(this.config, this), this.batchConsumer.batchInterval())
                }
            }, {
                key: "initSystemInfo",
                value: function() {
                    var e = this;
                    this.config.isChildInstance || q.getSystemInfo(function() {
                        e._updateState({
                            getSystemInfo: !0
                        })
                    })
                }
            }, {
                key: "updateConfig",
                value: function(t, n) {
                    var x = this,
                        i = p.createExtraHeaders();
                    i["content-type"] = "application/json";
                    var r = F.request({
                        url: t + "?appid=" + n,
                        method: "GET",
                        header: i,
                        success: function(t) {
                            p.isUndefined(t) || p.isUndefined(t.data) || (A.info(e.IFhQV("Get remote config success(", n) + ") :" + JSON.stringify(t.data)), p.isUndefined(t.data.data) || (x.config.syncBatchSize = t.data.data.sync_batch_size, x.config.syncInterval = t.data.data.sync_interval, x.config.disableEventList = t.data.data.disable_event_list, p.isUndefined(t.data.data.secret_key) || (t = t.data.data.secret_key, x.config.secretKey = {
                                publicKey: t.key,
                                version: t.version
                            })))
                        },
                        fail: function(e) {
                            A.info("Get remote config fail(" + n + ") :" + e.errMsg)
                        }
                    });
                    setTimeout(function() {
                        (p.isObject(r) || p.isPromise(r)) && p.isFunction(r.abort) && r.abort()
                    }, 3e3)
                }
            }, {
                key: "initInstance",
                value: function(e, t) {
                    if (!F.isWxPlat() || !this.isTADisable)
                        if (this.config.isChildInstance) A.warn("initInstance() cannot be called on child instance");
                        else if (t.appId === this.appId) {
                        if (p.isString(e) && e !== this.name && p.isUndefined(this[e])) {
                            var x = new n(p.extend({}, this.config, {
                                enablePersistence: !1,
                                isChildInstance: !0,
                                name: e
                            }, t));
                            return this[e] = x, this.instances.push(e), this[e]._state = this._state, x
                        }
                        A.warn("initInstance() failed due to the name is invalid: " + e)
                    } else A.warn("initInstance() failed due to the appId is invalid: " + t.appId)
                }
            }, {
                key: "lightInstance",
                value: function(e) {
                    if (!F.isWxPlat() || !this.isTADisable) return this[e]
                }
            }, {
                key: "_setAutoTrackProperties",
                value: function(e) {
                    p.extend(this.autoTrackProperties, e)
                }
            }, {
                key: "init",
                value: function() {
                    if (!F.isWxPlat() || !this.isTADisable) {
                        if (this.initSystemInfo(), this._state.initComplete) return !1;
                        this._updateState({
                            initComplete: !0
                        }), A.info("TDAnalytics SDK initialize success, AppId = " + this.config.appId + ", ServerUrl = " + this.config.serverUrl + ", Mode = " + ("none" === this.config.debugMode ? "normal" : this.config.debugMode) + ", DeviceId = " + this.getDeviceId() + ", Lib = " + v + ", LibVersion = " + b)
                    }
                }
            }, {
                key: "_isReady",
                value: function() {
                    return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete
                }
            }, {
                key: "_updateState",
                value: function(e) {
                    var t = this;
                    p.isObject(e) && p.extend(this._state, e), this._onStateChange(), p.each(this.instances, function(e) {
                        t[e]._onStateChange()
                    })
                }
            }, {
                key: "_onStateChange",
                value: function() {
                    var e = this;
                    this._isReady() && this._queue && 0 < this._queue.length && (p.each(this._queue, function(t) {
                        e[t[0]].apply(e, y.call(t[1]))
                    }), this._queue = [])
                }
            }, {
                key: "_hasDisabled",
                value: function() {
                    var e = !this.enabled || this.isOptOut;
                    return e && A.info("SDK is Pause or Stop!"), e
                }
            }, {
                key: "_sendRequest",
                value: function(e, t, n) {
                    if (!this._hasDisabled())
                        if (p.isUndefined(this.config.disableEventList) || !this.config.disableEventList.includes(e.eventName)) {
                            t = p.isDate(t) ? t : p.getCurrentDate();
                            var x = {
                                data: [{
                                    "#type": e.type,
                                    "#time": p.formatDate(p.formatTimeZone(t, this.config.zoneOffset)),
                                    "#distinct_id": this.store.getDistinctId()
                                }]
                            };
                            if (this.store.getAccountId() && (x.data[0]["#account_id"] = this.store.getAccountId()), "track" === e.type || u.rNvRs === e.type || "track_overwrite" === e.type ? (x.data[0]["#event_name"] = e.eventName, "track_update" === e.type || "track_overwrite" === e.type ? x.data[0]["#event_id"] = e.extraId : e.firstCheckId && (x.data[0]["#first_check_id"] = e.firstCheckId), x.data[0].properties = p.extend({
                                    "#zone_offset": p.getTimeZone(t, this.config.zoneOffset)
                                }, q.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), t = this.store.removeEventTimer(e.eventName), p.isUndefined(t) || (86400 < (i = parseFloat(((i = p.getCurrentTimeStamp() - t) / 1e3).toFixed(3))) ? i = 86400 : i < 0 && (i = 0), x.data[0].properties["#duration"] = i)) : x.data[0].properties = {}, p.isObject(e.properties) && !p.isEmptyObject(e.properties) && p.extend(x.data[0].properties, e.properties), p.searchObjDate(x.data[0], this.config.zoneOffset), 1 < this.config.maxRetries && (x.data[0]["#uuid"] = p.UUIDv4()), x["#app_id"] = this.appId, this.notifyAllObserver("onDataEnqueue", {
                                    appId: this.appId,
                                    event: x.data[0]
                                }), A.info("Enqueue data, " + JSON.stringify(x, null, 4)), "debug" === e.debugMode || "debugOnly" === e.debugMode) return z.runTimeout(this.config.sendTimeout) && z.resetTimeout(), void z.enqueue(x, this.serverDebugUrl, {
                                maxRetries: this.config.maxRetries,
                                sendTimeout: this.config.sendTimeout,
                                callback: e.onComplete,
                                debugMode: e.debugMode,
                                deviceId: this.getDeviceId()
                            });
                            var i = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl;
                            if (p.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (x.data[0] = p.generateEncryptyData(x.data[0], this.config.secretKey)), this.batchConsumer && "none" === this.config.debugMode && !n) return this.batchConsumer.add(x.data[0]), void(p.isFunction(e.onComplete) && e.onComplete({
                                code: 0,
                                msg: "success"
                            }));
                            n ? (n = new FormData, "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (n.append("source", "client"), n.append("appid", this.appId), n.append("dryRun", +("debugOnly" === this.config.debugMode)), n.append("deviceId", this.getDeviceId()), n.append("data", JSON.stringify(x.data[0])), navigator.sendBeacon(i, n)) : (n = p.getCurrentTimeStamp(), x["#flush_time"] = n, navigator.sendBeacon(i, JSON.stringify(x))), p.isFunction(e.onComplete) && e.onComplete({
                                statusCode: 200
                            })) : (z.runTimeout(this.config.sendTimeout) && z.resetTimeout(), z.enqueue(x, i, {
                                maxRetries: this.config.maxRetries,
                                sendTimeout: this.config.sendTimeout,
                                callback: e.onComplete,
                                debugMode: this.config.debugMode,
                                deviceId: this.getDeviceId()
                            }))
                        } else A.info("Disabled Event : " + e.eventName)
                }
            }, {
                key: "_isObjectParams",
                value: function(e) {
                    return p.isObject(e) && p.isFunction(e.onComplete)
                }
            }, {
                key: "track",
                value: function(e, t, n, x) {
                    var i;
                    F.isWxPlat() && (this.wxSdk && (t = t || {}, this.wxSdk.track(e, t)), this.isTADisable) || this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).eventName, t = i.properties, n = i.time, x = i.onComplete), V.event(e) && V.properties(t) || !this.config.strict ? this._internalTrack(e, t, n, x, !1, !0) : p.isFunction(x) && x({
                        code: -1,
                        msg: "invalid parameters"
                    }))
                }
            }, {
                key: "trackInternal",
                value: function(e) {
                    this._hasDisabled() || this._internalTrack(e.eventName, e.properties, e.time, e.onComplete, !1, !0, e.debugMode)
                }
            }, {
                key: "trackUpdate",
                value: function(e) {
                    var t, n;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventId && (V.event(e.eventName) && V.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = p.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = p.isDate(e.time) ? e.time : p.getCurrentDate(), this._sendRequest({
                        type: "track_update",
                        eventName: e.eventName,
                        properties: t,
                        onComplete: e.onComplete,
                        extraId: e.eventId
                    }, n)) : this._queue.push(["trackUpdate", [e]]) : (A.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), p.isFunction(e.onComplete) && e.onComplete({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "trackOverwrite",
                value: function(e) {
                    var t, n;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventId && (V.event(e.eventName) && V.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = p.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = p.isDate(e.time) ? e.time : p.getCurrentDate(), this._sendRequest({
                        type: "track_overwrite",
                        eventName: e.eventName,
                        properties: t,
                        onComplete: e.onComplete,
                        extraId: e.eventId
                    }, n)) : this._queue.push(["trackOverwrite", [e]]) : (A.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), p.isFunction(e.onComplete) && e.onComplete({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "trackFirstEvent",
                value: function(e) {
                    var t, n;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventName && (V.event(e.eventName) && V.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = p.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = p.isDate(e.time) ? e.time : p.getCurrentDate(), this._sendRequest({
                        type: "track",
                        eventName: e.eventName,
                        properties: t,
                        onComplete: e.onComplete,
                        firstCheckId: e.firstCheckId || this.getDeviceId()
                    }, n)) : this._queue.push(["trackFirstEvent", [e]]) : (A.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), p.isFunction(e.onComplete) && e.onComplete({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "_internalTrack",
                value: function(e, t, n, x, i, r, a) {
                    !r && (this.wxSdk && ((t = t || {}).trackBy = "ThinkingData", this.wxSdk.track(e, t)), this.isTADisable) || this._hasDisabled() || (r = p.checkCalibration(t, n, this.config.enableCalibrationTime), n = p.isDate(n) ? n : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "track",
                        eventName: e,
                        debugMode: a,
                        properties: r,
                        onComplete: x
                    }, n, i) : this._queue.push(["_internalTrack", [e, t, n, x, i, !0]]))
                }
            }, {
                key: "userSet",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (x = e).properties, t = x.time, n = x.onComplete), V.propertiesMust(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_set",
                        properties: e,
                        onComplete: n
                    }, t) : this._queue.push(["userSet", [e, t, n]])) : (A.warn("calling userSet failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "userSetOnce",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (x = e).properties, t = x.time, n = x.onComplete), V.propertiesMust(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_setOnce",
                        properties: e,
                        onComplete: n
                    }, t) : this._queue.push(["userSetOnce", [e, t, n]])) : (A.warn("calling userSetOnce failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "userUnset",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(x) && (e = x.property, t = x.time, n = x.onComplete), V.propertyName(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? ((x = {})[e] = 0, this._sendRequest({
                        type: "user_unset",
                        properties: x,
                        onComplete: n
                    }, t)) : this._queue.push(["userUnset", [e, n, t]])) : (A.warn("calling userUnset failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "userDel",
                value: function(e, t) {
                    var n;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (n = e).time, t = n.onComplete), e = p.isDate(e) ? e : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_del",
                        onComplete: t
                    }, e) : this._queue.push(["userDel", [e, t]]))
                }
            }, {
                key: "userAdd",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (x = e).properties, t = x.time, n = x.onComplete), V.userAddProperties(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_add",
                        properties: e,
                        onComplete: n
                    }, t) : this._queue.push(["userAdd", [e, t, n]])) : (A.warn("calling userAdd failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "userAppend",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (x = e).properties, t = x.time, n = x.onComplete), V.userAppendProperties(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_append",
                        properties: e,
                        onComplete: n
                    }, t) : this._queue.push(["userAppend", [e, t, n]])) : (A.warn("calling userAppend failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "userUniqAppend",
                value: function(e, t, n) {
                    var x;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (x = e).properties, t = x.time, n = x.onComplete), V.userAppendProperties(e) || !this.config.strict ? (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? this._sendRequest({
                        type: "user_uniq_append",
                        properties: e,
                        onComplete: n
                    }, t) : this._queue.push(["userUniqAppend", [e, t, n]])) : (A.warn("calling userAppend failed due to invalid arguments"), p.isFunction(n) && n({
                        code: -1,
                        msg: "invalid parameters"
                    })))
                }
            }, {
                key: "flush",
                value: function() {
                    F.isWxPlat() && this.isTADisable || this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush()
                }
            }, {
                key: "authorizeOpenID",
                value: function(e) {
                    this.identify(e)
                }
            }, {
                key: "identify",
                value: function(e) {
                    if (!(F.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === e || "" === e.trim())) {
                        if ("number" == (void 0 === e ? "undefined" : t._(e))) e = String(e);
                        else if ("string" != (void 0 === e ? "undefined" : t._(e))) return !1;
                        this.store.setDistinctId(e), A.info("Setting distinct ID, DistinctId = " + e), this.notifyAllObserver("onAccountChanged", {
                            accountId: this.getAccountId(),
                            distinctId: e
                        })
                    }
                }
            }, {
                key: "getDistinctId",
                value: function() {
                    return F.isWxPlat() && this.isTADisable ? "" : this.store.getDistinctId()
                }
            }, {
                key: "login",
                value: function(e) {
                    if (!(F.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === e || "" === e.trim())) {
                        if ("number" == (void 0 === e ? "undefined" : t._(e))) e = String(e);
                        else if ("string" != (void 0 === e ? "undefined" : t._(e))) return !1;
                        this.store.setAccountId(e), A.info("Login SDK, AccountId = " + e), this.notifyAllObserver("onAccountChanged", {
                            accountId: e,
                            distinctId: this.getDistinctId()
                        })
                    }
                }
            }, {
                key: "getAccountId",
                value: function() {
                    return F.isWxPlat() && this.isTADisable ? "" : this.store.getAccountId()
                }
            }, {
                key: "logout",
                value: function() {
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (this.store.setAccountId(null), A.info("Logout SDK"), this.notifyAllObserver("onAccountChanged", {
                        accountId: "",
                        distinctId: this.getDistinctId()
                    }))
                }
            }, {
                key: "notifyAllObserver",
                value: function(e, t) {
                    for (var n = 0; n < this.observers.length; n++) this.observers[n](e, t)
                }
            }, {
                key: "setSuperProperties",
                value: function(e) {
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || (V.propertiesMust(e) || !this.config.strict ? (p.searchObjDate(e, this.config.zoneOffset), this.store.setSuperProperties(e)) : A.warn("setSuperProperties parameter must be a valid property value"))
                }
            }, {
                key: "clearSuperProperties",
                value: function() {
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || this.store.setSuperProperties({}, !0)
                }
            }, {
                key: "unsetSuperProperty",
                value: function(e) {
                    var t;
                    F.isWxPlat() && this.isTADisable || this._hasDisabled() || p.isString(e) && (delete(t = this.getSuperProperties())[e], this.store.setSuperProperties(t, !0))
                }
            }, {
                key: "getSuperProperties",
                value: function() {
                    return F.isWxPlat() && this.isTADisable ? {} : this.store.getSuperProperties()
                }
            }, {
                key: "getPresetProperties",
                value: function() {
                    if (F.isWxPlat() && this.isTADisable) return {};
                    var e, t, n, x = q.properties,
                        i = {};
                    this.config.disablePresetProperties.includes("#os") || (e = x["#os"], i.os = p.isUndefined(e) ? "" : e), this.config.disablePresetProperties.includes("#screen_width") || (e = x["#screen_width"], i.screenWidth = p.isUndefined(e) ? 0 : e), this.config.disablePresetProperties.includes("#screen_height") || (t = x["#screen_height"], i.screenHeight = p.isUndefined(t) ? 0 : t), this.config.disablePresetProperties.includes("#network_type") || (t = x["#network_type"], i.networkType = p.isUndefined(t) ? "" : t), this.config.disablePresetProperties.includes("#device_model") || (n = x["#device_model"], i.deviceModel = p.isUndefined(n) ? "" : n), this.config.disablePresetProperties.includes("#os_version") || (n = x["#os_version"], i.osVersion = p.isUndefined(n) ? "" : n), this.config.disablePresetProperties.includes("#device_id") || (i.deviceId = this.getDeviceId());
                    var r = p.getTimeZone(p.getCurrentDate(), this.config.zoneOffset);
                    return i.zoneOffset = r, this.config.disablePresetProperties.includes("#manufacturer") || (x = x["#manufacturer"], i.manufacturer = p.isUndefined(x) ? "" : x), i.toEventPresetProperties = function() {
                        var e = {};
                        return i.deviceModel && (e["#device_model"] = i.deviceModel), i.deviceId && (e["#device_id"] = i.deviceId), i.screenWidth && (e["#screen_width"] = i.screenWidth), i.screenHeight && (e["#screen_height"] = i.screenHeight), i.os && (e["#os"] = i.os), i.osVersion && (e["#os_version"] = i.osVersion), i.networkType && (e["#network_type"] = i.networkType), e["#zone_offset"] = r, i.manufacturer && (e["#manufacturer"] = i.manufacturer), e
                    }, i
                }
            }, {
                key: "setDynamicSuperProperties",
                value: function(e) {
                    if (F.isWxPlat() && this.isTADisable) return {};
                    this._hasDisabled() || ("function" == (void 0 === e ? "undefined" : t._(e)) ? V.properties(e()) || !this.config.strict ? this.dynamicProperties = e : A.warn("A dynamic public property must return a valid property value") : A.warn("setDynamicSuperProperties parameter must be a function type"))
                }
            }, {
                key: "registerAnalyticsObserver",
                value: function(e) {
                    this._hasDisabled() || ("function" == (void 0 === e ? "undefined" : t._(e)) ? this.observers.push(e) : A.warn("registerAnalyticsObserver parameter must be a function type"))
                }
            }, {
                key: "timeEvent",
                value: function(e, t) {
                    if (F.isWxPlat() && this.isTADisable) return {};
                    this._hasDisabled() || (t = p.isDate(t) ? t : p.getCurrentDate(), this._isReady() ? V.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : A.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push(["timeEvent", [e, t]]))
                }
            }, {
                key: "getDeviceId",
                value: function() {
                    return F.isWxPlat() && this.isTADisable ? "" : q.properties["#device_id"]
                }
            }, {
                key: "enableTracking",
                value: function(e) {
                    F.isWxPlat() && this.isTADisable || (this.enabled = e, this.store._set("ta_enabled", e))
                }
            }, {
                key: "optOutTracking",
                value: function() {
                    F.isWxPlat() && this.isTADisable || (this.store.setSuperProperties({}, !0), this.store.setDistinctId(p.UUID()), this.store.setAccountId(null), this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0))
                }
            }, {
                key: "optOutTrackingAndDeleteUser",
                value: function() {
                    var e;
                    F.isWxPlat() && this.isTADisable || (e = p.getCurrentDate(), this._sendRequest({
                        type: "user_del"
                    }, e), this.optOutTracking())
                }
            }, {
                key: "optInTracking",
                value: function() {
                    F.isWxPlat() && this.isTADisable || (this.isOptOut = !1, this.store._set("ta_isOptOut", !1))
                }
            }, {
                key: "setTrackStatus",
                value: function(e) {
                    if (!F.isWxPlat() || !this.isTADisable) {
                        switch (e) {
                            case "PAUSE":
                                this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
                                break;
                            case "STOP":
                                this.eventSaveOnly = !1, this.optOutTracking(!0);
                                break;
                            case "SAVE_ONLY":
                                break;
                            case "NORMAL":
                            default:
                                this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0)
                        }
                        A.info("Change Status to " + e)
                    }
                }
            }]), n
        }(),
        Z = {
            name: "thinkingdata",
            enableLog: !0,
            enableNative: !1,
            enableAutoCalibrated: !1
        },
        X = function() {
            var e = {
                JwZgL: "entry/src/main/ets/CocosCreatorProxyApi"
            };

            function t(e) {
                l(this, t), e.appId = e.appId ? p.checkAppId(e.appId) : p.checkAppId(e.appid), e.serverUrl = e.serverUrl ? p.checkUrl(e.serverUrl) : p.checkUrl(e.server_url);
                var n = p.extend({}, Z, F.getConfig());
                p.isObject(e) ? this.config = p.extend(n, e) : this.config = n, this._init(this.config)
            }
            return h(t, [{
                key: "_isNativePlatform",
                value: function() {
                    return !(!(this._isIOS() || this._isAndroid() || this._isOpenHarmony()) || !this.config.enableNative)
                }
            }, {
                key: "_isIOS",
                value: function() {
                    return !(!cc.sys.isNative || "iOS" !== cc.sys.os)
                }
            }, {
                key: "_isAndroid",
                value: function() {
                    return !(!cc.sys.isNative || "Android" !== cc.sys.os)
                }
            }, {
                key: "_isOpenHarmony",
                value: function() {
                    return !(!cc.sys.isNative || "OpenHarmony" !== cc.sys.os)
                }
            }, {
                key: "_init",
                value: function(e) {
                    var t;
                    this.name = e.name, this.appId = e.appId || e.appid, this._isNativePlatform() ? (!(t = cc.ENGINE_VERSION) || (t = t.match(/^(\d+)/)) && t[1] && (this.majorVersion = parseInt(t[1], 10)), this.initInstanceForNative(e), this._readStorage(e)) : this.taJs = new Y(e)
                }
            }, {
                key: "_readStorage",
                value: function(e) {
                    var t = this,
                        n = e.persistenceName,
                        x = e.persistenceNameOld;
                    e.isChildInstance && (n = e.persistenceName + "_" + e.name, x = e.persistenceNameOld + "_" + e.name), this._state = F.getStorage(n) || {}, p.isEmptyObject(this._state) && (this._state = F.getStorage(x) || {}), p.isEmptyObject(this._state) ? F.getStorage(n, !0, function(e) {
                        p.isEmptyObject(e) ? F.getStorage(x, !0, function(e) {
                            t._state = p.extend2Layers({}, e, t._state)
                        }) : t._state = p.extend2Layers({}, e, t._state), t._state.distinct_id && t.identifyForNative(t._state.distinct_id), t._state.account_id && t.loginForNative(t._state.account_id)
                    }) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), this._state.account_id && this.loginForNative(this._state.account_id))
                }
            }, {
                key: "initInstance",
                value: function(e, t) {
                    return this._isNativePlatform() ? p.isUndefined(t) ? this[e] = new ThinkingAnalyticsAPI(this.config) : this[e] = new ThinkingAnalyticsAPI(t) : this[e] = this.taJs.initInstance(e, t), this[e]
                }
            }, {
                key: "lightInstance",
                value: function() {
                    return this._isNativePlatform() ? this.lightInstanceForNative(this.appId) : this
                }
            }, {
                key: "init",
                value: function() {
                    if (this._isNativePlatform()) {
                        var e = this;
                        return window.__autoTrackCallback = function(t) {
                            return p.isFunction(e.config.autoTrack.callback) ? (t = e.config.autoTrack.callback(t), JSON.stringify(t)) : "{}"
                        }, void this.startThinkingAnalyticsForNative(this.appId)
                    }
                    this.taJs.init()
                }
            }, {
                key: "track",
                value: function(e, t, n, x) {
                    this._isNativePlatform() ? this.trackForNative(e, t, this.appId) : this.taJs.track(e, t, n, x)
                }
            }, {
                key: "trackInternal",
                value: function(e) {
                    this._isNativePlatform() || this.taJs.trackInternal(e)
                }
            }, {
                key: "trackUpdate",
                value: function(e) {
                    this._isNativePlatform() ? this.trackUpdateForNative(e, this.appId) : this.taJs.trackUpdate(e)
                }
            }, {
                key: "trackOverwrite",
                value: function(e) {
                    this._isNativePlatform() ? this.trackOverwriteForNative(e, this.appId) : this.taJs.trackOverwrite(e)
                }
            }, {
                key: "trackFirstEvent",
                value: function(e) {
                    this._isNativePlatform() ? this.trackFirstEventForNative(e, this.appId) : this.taJs.trackFirstEvent(e)
                }
            }, {
                key: "userSet",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userSetForNative(e, this.appId) : this.taJs.userSet(e, t, n)
                }
            }, {
                key: "userSetOnce",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userSetOnceForNative(e, this.appId) : this.taJs.userSetOnce(e, t, n)
                }
            }, {
                key: "userUnset",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userUnsetForNative(e, this.appId) : this.taJs.userUnset(e, t, n)
                }
            }, {
                key: "userDel",
                value: function(e, t) {
                    this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(e, t)
                }
            }, {
                key: "userAdd",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userAddForNative(e, this.appId) : this.taJs.userAdd(e, t, n)
                }
            }, {
                key: "userAppend",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userAppendForNative(e, this.appId) : this.taJs.userAppend(e, t, n)
                }
            }, {
                key: "userUniqAppend",
                value: function(e, t, n) {
                    this._isNativePlatform() ? this.userUniqAppendForNative(e, this.appId) : this.taJs.userUniqAppend(e, t, n)
                }
            }, {
                key: "flush",
                value: function() {
                    this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush()
                }
            }, {
                key: "authorizeOpenID",
                value: function(e) {
                    this.identify(e)
                }
            }, {
                key: "identify",
                value: function(e) {
                    this._isNativePlatform() ? this.identifyForNative(e, this.appId) : this.taJs.identify(e)
                }
            }, {
                key: "getDistinctId",
                value: function() {
                    return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId()
                }
            }, {
                key: "login",
                value: function(e) {
                    this._isNativePlatform() ? this.loginForNative(e, this.appId) : this.taJs.login(e)
                }
            }, {
                key: "getAccountId",
                value: function() {
                    return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId()
                }
            }, {
                key: "logout",
                value: function() {
                    this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout()
                }
            }, {
                key: "setSuperProperties",
                value: function(e) {
                    this._isNativePlatform() ? this.setSuperPropertiesForNative(e, this.appId) : this.taJs.setSuperProperties(e)
                }
            }, {
                key: "clearSuperProperties",
                value: function() {
                    this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties()
                }
            }, {
                key: "unsetSuperProperty",
                value: function(e) {
                    this._isNativePlatform() ? this.unsetSuperPropertyForNative(e, this.appId) : this.taJs.unsetSuperProperty(e)
                }
            }, {
                key: "getSuperProperties",
                value: function() {
                    return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties()
                }
            }, {
                key: "getPresetProperties",
                value: function() {
                    if (this._isNativePlatform()) {
                        var e = this.getPresetPropertiesForNative(this.appId),
                            t = {},
                            n = e["#os"];
                        t.os = p.isUndefined(n) ? "" : n, n = e["#screen_width"], t.screenWidth = p.isUndefined(n) ? 0 : n, n = e["#screen_height"], t.screenHeight = p.isUndefined(n) ? 0 : n, n = e["#network_type"], t.networkType = p.isUndefined(n) ? "" : n, n = e["#device_model"], t.deviceModel = p.isUndefined(n) ? "" : n, n = e["#os_version"], t.osVersion = p.isUndefined(n) ? "" : n, t.deviceId = this.getDeviceId();
                        var x = 0 - new Date().getTimezoneOffset() / 60;
                        return t.zoneOffset = x, e = e["#manufacturer"], t.manufacturer = p.isUndefined(e) ? "" : e, t.toEventPresetProperties = function() {
                            return {
                                "#device_model": t.deviceModel,
                                "#device_id": t.deviceId,
                                "#screen_width": t.screenWidth,
                                "#screen_height": t.screenHeight,
                                "#os": t.os,
                                "#os_version": t.osVersion,
                                "#network_type": t.networkType,
                                "#zone_offset": x,
                                "#manufacturer": t.manufacturer
                            }
                        }, t
                    }
                    return this.taJs.getPresetProperties()
                }
            }, {
                key: "setDynamicSuperProperties",
                value: function(e) {
                    this._isNativePlatform() ? "function" == typeof e ? this.dynamicProperties = e : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(e)
                }
            }, {
                key: "registerAnalyticsObserver",
                value: function(e) {
                    this._isNativePlatform() || this.taJs.registerAnalyticsObserver(e)
                }
            }, {
                key: "timeEvent",
                value: function(e, t) {
                    return this._isNativePlatform() ? this.timeEventForNative(e, this.appId) : this.taJs.timeEvent(e, t)
                }
            }, {
                key: "getDeviceId",
                value: function() {
                    return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId()
                }
            }, {
                key: "enableTracking",
                value: function() {}
            }, {
                key: "optOutTracking",
                value: function() {}
            }, {
                key: "optOutTrackingAndDeleteUser",
                value: function() {}
            }, {
                key: "optInTracking",
                value: function() {}
            }, {
                key: "setTrackStatus",
                value: function(e) {
                    this._isNativePlatform() ? this.setTrackStatusForNative(e, this.appId) : this.taJs.setTrackStatus(e)
                }
            }, {
                key: "trackForNative",
                value: function(e, t, n) {
                    p.isUndefined(t) && (t = {}), t = p.extend(t, this.dynamicProperties ? this.dynamicProperties() : {}), t = p.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t), n) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:appId:", e, JSON.stringify(t), n) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "track", JSON.stringify({
                        eventName: e,
                        properties: t,
                        appId: n
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "track", JSON.stringify({
                        eventName: e,
                        properties: t,
                        appId: n
                    }), !0))
                }
            }, {
                key: "trackUpdateForNative",
                value: function(e, t) {
                    e.properties = p.extend(p.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e.eventName, JSON.stringify(e.properties), e.eventId, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "trackUpdate", JSON.stringify({
                        event: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackUpdate", JSON.stringify({
                        event: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "trackFirstEventForNative",
                value: function(e, t) {
                    e.properties = p.extend(p.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e.eventName, JSON.stringify(e.properties), e.firstCheckId, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "trackFirst", JSON.stringify({
                        event: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackFirst", JSON.stringify({
                        event: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "trackOverwriteForNative",
                value: function(t, n) {
                    t.properties = p.extend(p.isUndefined(t.properties) ? {} : t.properties, this.dynamicProperties ? this.dynamicProperties() : {}), t = p.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", t.eventName, JSON.stringify(t.properties), t.eventId, n) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(t), n) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "trackOverwrite", JSON.stringify({
                        event: t,
                        appId: n
                    })) : jsb.reflection.callStaticMethod(e.JwZgL, "trackOverwrite", JSON.stringify({
                        event: t,
                        appId: n
                    }), !0))
                }
            }, {
                key: "timeEventForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", e, t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "timeEvent", JSON.stringify({
                        eventName: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "timeEvent", JSON.stringify({
                        eventName: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "loginForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", e, t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "login", JSON.stringify({
                        accountId: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "login", JSON.stringify({
                        accountId: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "logoutForNative",
                value: function(e) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", e) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "logout", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "logout", e, !0))
                }
            }, {
                key: "setSuperPropertiesForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "setSuperProperties", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setSuperProperties", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "getSuperPropertiesForNative",
                value: function(e) {
                    var t = "{}";
                    return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", e) : this._isOpenHarmony() && (t = 2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "getSuperProperties", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getSuperProperties", e, !0)), JSON.parse(t)
                }
            }, {
                key: "unsetSuperPropertyForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", e, t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "unsetSuperProperty", JSON.stringify({
                        property: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "unsetSuperProperty", JSON.stringify({
                        property: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "clearSuperPropertiesForNative",
                value: function(e) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", e) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "clearSuperProperties", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "clearSuperProperties", e, !0))
                }
            }, {
                key: "userSetForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userSet", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSet", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userSetOnceForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userSetOnce", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSetOnce", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userAppendForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userAppend", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAppend", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userUniqAppendForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userUniqAppend", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUniqAppend", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userAddForNative",
                value: function(e, t) {
                    e = p.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userAdd", JSON.stringify({
                        properties: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAdd", JSON.stringify({
                        properties: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userUnsetForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", e, t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userUnset", JSON.stringify({
                        property: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUnset", JSON.stringify({
                        property: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: "userDelForNative",
                value: function(e) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", e) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "userDel", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userDel", e, !0))
                }
            }, {
                key: "flushForNative",
                value: function(e) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", e) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "flush", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "flush", e, !0))
                }
            }, {
                key: "identifyForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", e, t) : this._isOpenHarmony() && (2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "setDistinctId", JSON.stringify({
                        distinctId: e,
                        appId: t
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setDistinctId", JSON.stringify({
                        distinctId: e,
                        appId: t
                    }), !0))
                }
            }, {
                key: u.rkWcB,
                value: function(e) {
                    this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", v, b), jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initWithConfig", "(Ljava/lang/String;)V", JSON.stringify(e))) : this._isIOS() ? (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", v, b), jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initWithConfig:", JSON.stringify(e))) : this._isOpenHarmony() && (2 === this.majorVersion ? (jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "setCustomerLibInfo", JSON.stringify({
                        lib: v,
                        version: b
                    })), jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "initWithConfig", JSON.stringify(e))) : (jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setCustomerLibInfo", JSON.stringify({
                        lib: v,
                        version: b
                    }), !0), jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "initWithConfig", JSON.stringify(e), !0)))
                }
            }, {
                key: "lightInstanceForNative",
                value: function(e) {
                    return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:", e) : void 0
                }
            }, {
                key: "startThinkingAnalyticsForNative",
                value: function(e) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", e)
                }
            }, {
                key: "getDeviceIdForNative",
                value: function(e) {
                    return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", e) : this._isOpenHarmony() ? 2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "getDeviceId", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getDeviceId", e, !0) : void 0
                }
            }, {
                key: "getDistinctIdForNative",
                value: function(e) {
                    return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", e) : this._isOpenHarmony() ? 2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "getDistinctId", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", u.SQxst, e, !0) : void 0
                }
            }, {
                key: u.rlaXB,
                value: function(e) {
                    return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", e) : this._isOpenHarmony() ? 2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "getAccountId", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getAccountId", e, !0) : void 0
                }
            }, {
                key: "getPresetPropertiesForNative",
                value: function(e) {
                    var t = "{}";
                    return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", e) : this._isOpenHarmony() && (t = 2 === this.majorVersion ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "getPresetProperties", e) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getPresetProperties", e, !0)), JSON.parse(t)
                }
            }, {
                key: "setTrackStatusForNative",
                value: function(e, t) {
                    this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", e, t)
                }
            }], [{
                key: "calibrateTime",
                value: function(e) {
                    var t, n;
                    cc.sys.isNative && ("Android" === cc.sys.os ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "calibrateTime", "(J)V", e) : "iOS" === cc.sys.os ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "calibrateTime:", e) : "OpenHarmony" === cc.sys.os && (t = 0, !(n = cc.ENGINE_VERSION) || (n = n.match(/^(\d+)/)) && n[1] && (t = parseInt(n[1], 10)), u.NNdav(2, t) ? jsb.reflection.callStaticMethod(!0, "entry/src/main/ets/CocosCreatorProxyApi", "calibrateTime", JSON.stringify({
                        timestamp: e
                    })) : jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "calibrateTime", JSON.stringify({
                        timestamp: e
                    }), !0)))
                }
            }]), t
        }();
    window.ThinkingAnalyticsAPI = X;
    var Q = function() {
        function e() {
            l(this, e)
        }
        return h(e, null, [{
            key: "_shareInstance",
            value: function(e) {
                return void 0 !== this._instanceMaps[e] ? this._instanceMaps[e] : void 0 !== this._defaultInstance ? this._defaultInstance : void 0
            }
        }, {
            key: "init",
            value: function(e, t) {
                try {
                    if (this._instanceMaps && this._instanceMaps[e.appId]) return;
                    var n = new X(e);
                    void 0 !== n && (void 0 === this._defaultInstance && (this._defaultInstance = n, this._instanceMaps = {}), this._instanceMaps[e.appId] = n, p.isFunction(t) && t(), n.init())
                } catch (e) {
                    console.log("TDAnalytics SDK initialize fail with reason = " + e)
                }
            }
        }, {
            key: "lightInstance",
            value: function(e) {
                return this._shareInstance(e).lightInstance()
            }
        }, {
            key: "track",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).track(e.eventName, e.properties, e.time, e.onComplete)
            }
        }, {
            key: "trackInternal",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackInternal(e)
            }
        }, {
            key: "trackFirst",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackFirstEvent(e)
            }
        }, {
            key: "trackUpdate",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackUpdate(e)
            }
        }, {
            key: "trackOverwrite",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackOverwrite(e)
            }
        }, {
            key: "timeEvent",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).timeEvent(e.eventName, e.time)
            }
        }, {
            key: "userSet",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSet(e.properties, e.time, e.onComplete)
            }
        }, {
            key: "userSetOnce",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSetOnce(e.properties, e.time, e.onComplete)
            }
        }, {
            key: "userUnset",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUnset(e.property, e.time, e.onComplete)
            }
        }, {
            key: "userAdd",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAdd(e.properties, e.time, e.onComplete)
            }
        }, {
            key: "userAppend",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAppend(e.properties, e.time, e.onComplete)
            }
        }, {
            key: "userUniqAppend",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUniqAppend(e.properties, e.time, e.onComplete)
            }
        }, {
            key: "userDelete",
            value: function(e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userDel(e.time, e.onComplete)
            }
        }, {
            key: "setSuperProperties",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setSuperProperties(e)
            }
        }, {
            key: "unsetSuperProperty",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).unsetSuperProperty(e)
            }
        }, {
            key: "clearSuperProperties",
            value: function(e) {
                this._shareInstance(e).clearSuperProperties()
            }
        }, {
            key: "getSuperProperties",
            value: function(e) {
                return this._shareInstance(e).getSuperProperties()
            }
        }, {
            key: "setDynamicSuperProperties",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setDynamicSuperProperties(e)
            }
        }, {
            key: "registerAnalyticsObserver",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).registerAnalyticsObserver(e)
            }
        }, {
            key: "getPresetProperties",
            value: function(e) {
                return this._shareInstance(e).getPresetProperties()
            }
        }, {
            key: "login",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).login(e)
            }
        }, {
            key: "logout",
            value: function(e) {
                this._shareInstance(e).logout()
            }
        }, {
            key: "setDistinctId",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).identify(e)
            }
        }, {
            key: "getDistinctId",
            value: function(e) {
                return this._shareInstance(e).getDistinctId()
            }
        }, {
            key: "getAccountId",
            value: function(e) {
                return this._shareInstance(e).getAccountId()
            }
        }, {
            key: "getSDKVersion",
            value: function() {
                return b
            }
        }, {
            key: "getDeviceId",
            value: function(e) {
                return this._shareInstance(e).getDeviceId()
            }
        }, {
            key: "flush",
            value: function(e) {
                this._shareInstance(e).flush()
            }
        }, {
            key: "setTrackStatus",
            value: function(e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setTrackStatus(e)
            }
        }, {
            key: "calibrateTime",
            value: function(e) {
                X.calibrateTime(e)
            }
        }, {
            key: "ThinkingDataAPI",
            value: function() {
                return X
            }
        }]), e
    }();
    F.setGlobalData(Q), window.TDAnalytics = Q, r.exports = Q, __export("default", r.exports)
}, function() {
    return {
        "@tbmp/mp-cloud-sdk": __m1.__cjsMetaURL
    }
})
