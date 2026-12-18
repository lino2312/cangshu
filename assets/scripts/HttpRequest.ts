// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EncryptUtil';
import * as __m4 from './common';
import * as __m5 from './WeakNetwork';
import * as __m6 from './http_common_mjs_cjs__original__js';
import * as __m7 from './http_common_js';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_HttpEvent, __exp_HttpReturn, __exp_HttpRequest;
export {
    __exp_HttpEvent as HttpEvent, __exp_HttpReturn as HttpReturn, __exp_HttpRequest as HttpRequest
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "HttpEvent":
            __exp_HttpEvent = v;
            break;
        case "HttpReturn":
            __exp_HttpReturn = v;
            break;
        case "HttpRequest":
            __exp_HttpRequest = v;
            break;
    }
    return v;
}
var i, r, a, o, c, u, f, l, d;
void 0;
var h, b = {},
    v = __export("HttpEvent", ((h = {}).NO_NETWORK = "http_request_no_network", h.UNKNOWN_ERROR = "http_request_unknown_error", h.TIMEOUT = "http_request_timout", h.NOT_FOUND = "not_found", h)),
    p = __export("HttpReturn", function() {
        this.isSucc = !1, this.res = void 0, this.err = void 0
    });
__export("HttpRequest", function() {
    function x() {
        this.server = "http://127.0.0.1/", this.timeout = 1e4, this.header = new Map, this.commonParams = {}, this.pendingRequests = new Map
    }
    var o, h, m, g, y, _ = x.prototype;
    return _.addHeader = function(e, t) {
        this.header.set(e, t)
    }, _.addCommonParams = function(e, t) {
        this.commonParams[e] = t
    }, _.get = function(e, t, n) {
        void 0 === n && (n = null), this.sendRequest(e, n, !1, t)
    }, _.getAsync = function(e, t) {
        var n = this;
        return void 0 === t && (t = null), new Promise(function(x, i) {
            n.sendRequest(e, t, !1, function(e) {
                x(e)
            })
        })
    }, _.getByArraybuffer = function(e, t, n) {
        void 0 === n && (n = null), this.sendRequest(e, n, !1, t, "arraybuffer", !0)
    }, _.getAsyncByArraybuffer = function(e, t) {
        var n = this;
        return void 0 === t && (t = null), new Promise(function(x, i) {
            n.sendRequest(e, t, !1, function(e) {
                x(e)
            }, "arraybuffer", !0)
        })
    }, _.post = function(e, t, n, x) {
        void 0 === n && (n = null), void 0 === x && (x = !0), this.sendRequest(e, n, !0, t, null, !0, x)
    }, _.postAsync = function(e, t, n) {
        var x = this;
        return void 0 === t && (t = null), void 0 === n && (n = !0), new Promise(function(i, r) {
            x.sendRequest(e, t, !0, function(e) {
                i(e)
            }, null, !0, n)
        })
    }, _.postAsyncByArraybuffer = function(e, t, n) {
        var x = this;
        return void 0 === t && (t = null), void 0 === n && (n = !1), new Promise(function(i, r) {
            x.sendRequest(e, t, !0, function(e) {
                i(e)
            }, "arraybuffer", !0, n)
        })
    }, _.abort = function(e) {
        var t = b[this.server + e];
        t && t.abort()
    }, _.getParamString = function(t) {
        var n = "";
        for (var x in t) {
            var i = t[x];
            if (e._(i, Object))
                for (var r in i) n += r + "=" + i[r] + "&";
            else n += x + "=" + i + "&"
        }
        return n.substring(0, n.length - 1)
    }, _.queryParams = function(e) {
        return null == e ? "" : Object.keys(e).map(function(t) {
            return encodeURIComponent(t) + "=" + encodeURIComponent(e[t] + "")
        }).join("&")
    }, _.withQuery = function(e) {
        var t = this.queryParams(e);
        return t.length > 0 ? t : ""
    }, _.commonNetRequestPb = (o = __m0.asyncToGenerator(function(e) {
        var x, i, a, o, c, l, h, b, v, p, m, g, y;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return i = null == (x = __m0.extends({}, e)).platform ? "" : String(x.platform), a = null == x.ver ? "" : String(x.ver), o = null == x.game ? "" : String(x.game), c = x.uid, l = "number" == (void 0 === c ? "undefined" : t._(c)) ? c : Number(null != c ? c : 0), h = null == x.userId ? "" : String(x.userId), delete x.platform, delete x.ver, delete x.game, delete x.uid, delete x.userId, g = {
                        secret: b = __m4.generateUUID()
                    }, y = "content", [4, __m3.EncryptUtil.aesGcmEncryptBySha256First16Bytes(b, JSON.stringify(x))];
                case 1:
                    return g[y] = n.sent(), g.platform = i, g.ver = a, g.game = o, g.uid = Number.isFinite(l) ? l : 0, g.userId = h, p = __m0.extends({}, v = g, {
                        content: new Uint8Array(v.content)
                    }), [2, (m = __m7.default.message.EncryptedRequest.encode(p).finish()).buffer.slice(m.byteOffset, m.byteOffset + m.byteLength)]
            }
        })
    }), function(e) {
        return o.apply(this, arguments)
    }), _.parseCommonNetRequestPb = (h = {
        rydbG: function(e, t) {
            return e == t
        }
    }, m = __m0.asyncToGenerator(function(x) {
        var i, a, o, c, f, l, b, v, p;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (a = e._(x, Uint8Array) ? x : new Uint8Array(x), o = __m7.default.message.EncryptedRequest.decode(a), c = __m7.default.message.EncryptedRequest.toObject(o, {
                            longs: Number,
                            enums: String
                        }), f = null == o.secret ? "" : String(o.secret), !((l = null == o.content ? new ArrayBuffer(0) : o.content.buffer.slice(o.content.byteOffset, o.content.byteOffset + o.content.byteLength)).byteLength > 0)) return [3, 2];
                    return [4, __m3.EncryptUtil.aesGcmDecryptBySha256First16Bytes(f, l)];
                case 1:
                    return p = n.sent(), [3, 3];
                case 2:
                    p = "{}", n.label = 3;
                case 3:
                    return b = p, v = JSON.parse(b), [2, __m0.extends({}, v, {
                        platform: null == c.platform ? "" : String(c.platform),
                        ver: h.rydbG(null, c.ver) ? "" : String(c.ver),
                        game: null == c.game ? "" : String(c.game),
                        uid: "number" == t._(c.uid) ? c.uid : Number(null != (i = c.uid) ? i : 0),
                        userId: null == c.userId ? "" : String(c.userId)
                    })]
            }
        })
    }), function(e) {
        return m.apply(this, arguments)
    }), _.logNetwork = function(e, t, n, x) {
        void 0 === n && (n = "log"), void 0 === x && (x = !0);
        try {
            if (x && !__m2.GameApp.config.game.config.isTest) return;
            var i = new Date,
                r = [i.getHours(), i.getMinutes(), i.getSeconds()].map(function(e) {
                    return String(e).padStart(2, "0")
                }).join(":") + "." + String(i.getMilliseconds()).padStart(3, "0");
            console[n]("[HttpRequest] [" + r + "] " + e, t)
        } catch (e) {}
    }, _.logRequest = function(n, x, i, r) {
        void 0 === r && (r = !1);
        try {
            if (!__m2.GameApp.config.game.config.isTest) return;
            var a = JSON.stringify(i, function(n, x) {
                    if (e._(x, Error)) return {
                        name: x.name,
                        message: x.message
                    };
                    if ("data" === n && "string" == (void 0 === x ? "undefined" : t._(x))) try {
                        return JSON.parse(x)
                    } catch (e) {}
                    return x
                }),
                o = JSON.parse(null != a ? a : "null"),
                u = n + ":" + (x || "<unknown>") + " " + (r ? "error" : "params") + ":";
            this.logNetwork(u, r ? {
                error: o
            } : o, r ? "error" : "log")
        } catch (e) {}
    }, g = {
        VZZYR: function(e, t) {
            return e !== t
        }
    }, y = __m0.asyncToGenerator(function(e, t, x, o, c, u, f) {
        var d, h, m, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V;
        return n._(this, function(j) {
            switch (j.label) {
                case 0:
                    d = {
                        AKeEC: function(e, t) {
                            return e == t
                        }
                    }, h = this, void 0 === u && (u = !0), void 0 === f && (f = !0), y = null, _ = "", S = "", w = !1, k = [o], T = function(t) {
                        if (!w) {
                            w = !0, clearTimeout(m), h.pendingRequests.get(S) === k && h.pendingRequests.delete(S), y && (b[_] === y && delete b[_], y.onreadystatechange = null, y.onloadend = null, y.onerror = null, y.onabort = null, y.ontimeout = null), h.logRequest("res", e, t.isSucc ? t.res : t.err, !t.isSucc);
                            for (var n = 0, x = k; n < x.length; n++) {
                                var i = x[n];
                                try {
                                    d.AKeEC(null, i) || i(t)
                                } catch (t) {
                                    h.logNetwork("res:" + e + " callback error:", t, "error", !1)
                                }
                            }
                        }
                    }, I = function(e) {
                        var t = new p;
                        t.err = e, T(t)
                    }, j.label = 1;
                case 1:
                    var H;
                    if (j.trys.push([1, 4, , 5]), !e) return [2, void I(v.UNKNOWN_ERROR)];
                    if (A = 0 === e.toLowerCase().indexOf("http") ? e : this.server + e, t = __m0.extends({}, this.commonParams, t), P = this.withQuery(t), _ = f ? A + (A.indexOf("?") > -1 ? "&" : "?") + P : A, C = JSON.stringify(t), S = JSON.stringify([x, _, c, C]), L = this.pendingRequests.get(S)) return [2, void L.push(o)];
                    if (this.pendingRequests.set(S, k), this.logRequest("req", e, t), E = __m5.weakNetwork.failure("request", e)) return [2, void(m = setTimeout(function() {
                        return I(E)
                    }, 100))];
                    if (y = new XMLHttpRequest, b[_] = y, y.open(x ? "POST" : "GET", _), u && (M = Number.isFinite(this.timeout) && this.timeout > 0 ? this.timeout : 1e4, y.timeout = M, m = setTimeout(function() {
                            I(v.TIMEOUT);
                            try {
                                var t;
                                null == (t = y) || t.abort()
                            } catch (t) {
                                h.logNetwork("req:" + e + " abort error:", t, "warn", !1)
                            }
                        }, M)), O = !1, H = __m0.asyncToGenerator(function() {
                            var e, t, x, i, r;
                            return n._(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        if (!(!w && !O)) return [3, 8];
                                        if (O = !0, !(y.status < 200) && !(y.status >= 300)) return [3, 1];
                                        return I(404 === y.status ? v.NOT_FOUND : 0 === y.status || 500 === y.status ? v.NO_NETWORK : "HTTP " + y.status), [3, 8];
                                    case 1:
                                        if (n.trys.push([1, 7, , 8]), e = new p, t = "res", 204 !== y.status) return [3, 2];
                                        return x = null, [3, 6];
                                    case 2:
                                        if ("arraybuffer" !== c) return [3, 4];
                                        return [4, h.parseCommonNetRequestPb(y.response)];
                                    case 3:
                                        return i = n.sent(), [3, 5];
                                    case 4:
                                        i = JSON.parse(y.response), n.label = 5;
                                    case 5:
                                        x = i, n.label = 6;
                                    case 6:
                                        return e[t] = x, e.isSucc = !0, T(e), [3, 8];
                                    case 7:
                                        return r = n.sent(), I(r), [3, 8];
                                    case 8:
                                        return [2]
                                }
                            })
                        }), N = function() {
                            return H.apply(this, arguments)
                        }, y.onreadystatechange = function() {
                            4 === y.readyState && g.VZZYR(0, y.status) && N()
                        }, y.onloadend = function() {
                            N()
                        }, y.onerror = function() {
                            return I(v.NO_NETWORK)
                        }, y.onabort = function() {
                            return I(v.NO_NETWORK)
                        }, y.ontimeout = function() {
                            return I(v.TIMEOUT)
                        }, R = x ? C : P, "arraybuffer" !== c) return [3, 3];
                    return [4, this.commonNetRequestPb(t)];
                case 2:
                    if (R = j.sent(), w) return [2];
                    y.responseType = "arraybuffer", j.label = 3;
                case 3:
                    for (B = __m0.createForOfIteratorHelperLoose(this.header); !(D = B()).done;) F = (U = D.value)[0], G = U[1], y.setRequestHeader(F, G);
                    return y.setRequestHeader("Content-Type", "arraybuffer" === c ? "application/x-protobuf" : "application/json; charset=utf-8"), y.send(R), [3, 5];
                case 4:
                    return V = j.sent(), I(V), [3, 5];
                case 5:
                    return [2]
            }
        })
    }), _.sendRequest = function(e, t, n, x, i, r, a) {
        return y.apply(this, arguments)
    }, x
}()), void 0
