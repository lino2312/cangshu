// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_compareVersion, __exp_disableAllTouch, __exp_disableBtn, __exp_disableTouch, __exp_extractVersionByRegex, __exp_generateUUID, __exp_isObject, __exp_mangleArr, __exp_mergeDeep, __exp_nodePlayAnim, __exp_processInFrames, __exp_rGame, __exp_showComponentNode, __exp_showNode, __exp_sleep, __exp_sleepOneFram, __exp_tempDisableButton, __exp_to;
export {
    __exp_compareVersion as compareVersion, __exp_disableAllTouch as disableAllTouch, __exp_disableBtn as disableBtn, __exp_disableTouch as disableTouch, __exp_extractVersionByRegex as extractVersionByRegex, __exp_generateUUID as generateUUID, __exp_isObject as isObject, __exp_mangleArr as mangleArr, __exp_mergeDeep as mergeDeep, __exp_nodePlayAnim as nodePlayAnim, __exp_processInFrames as processInFrames, __exp_rGame as rGame, __exp_showComponentNode as showComponentNode, __exp_showNode as showNode, __exp_sleep as sleep, __exp_sleepOneFram as sleepOneFram, __exp_tempDisableButton as tempDisableButton, __exp_to as to
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "compareVersion":
            __exp_compareVersion = v;
            break;
        case "disableAllTouch":
            __exp_disableAllTouch = v;
            break;
        case "disableBtn":
            __exp_disableBtn = v;
            break;
        case "disableTouch":
            __exp_disableTouch = v;
            break;
        case "extractVersionByRegex":
            __exp_extractVersionByRegex = v;
            break;
        case "generateUUID":
            __exp_generateUUID = v;
            break;
        case "isObject":
            __exp_isObject = v;
            break;
        case "mangleArr":
            __exp_mangleArr = v;
            break;
        case "mergeDeep":
            __exp_mergeDeep = v;
            break;
        case "nodePlayAnim":
            __exp_nodePlayAnim = v;
            break;
        case "processInFrames":
            __exp_processInFrames = v;
            break;
        case "rGame":
            __exp_rGame = v;
            break;
        case "showComponentNode":
            __exp_showComponentNode = v;
            break;
        case "showNode":
            __exp_showNode = v;
            break;
        case "sleep":
            __exp_sleep = v;
            break;
        case "sleepOneFram":
            __exp_sleepOneFram = v;
            break;
        case "tempDisableButton":
            __exp_tempDisableButton = v;
            break;
        case "to":
            __exp_to = v;
            break;
    }
    return v;
}
var i, r, a, o, c, u, f, l, d, h = {
    QbDbo: function(e, t) {
        return e == t
    },
    rZMcg: function(e, t) {
        return e != t
    }
};

function b(e, t, n, x) {
    null != e && null != e && (e.active = t)
}

function v(e, t) {
    e.interactable = !t
}
__export({
    compareVersion: function(e, t) {
        for (var n = e.split("."), x = t.split("."), i = Math.max(n.length, x.length); n.length < i;) n.push("0");
        for (; x.length < i;) x.push("0");
        for (var r = 0; r < i; r++) {
            var a = parseInt(n[r]),
                o = parseInt(x[r]);
            if (a > o) return 1;
            if (a < o) return -1
        }
        return 0
    },
    disableAllTouch: function(e) {
        if (h.QbDbo(null, p)) {
            var t = __m1.director.getScene().getComponentInChildren(__m1.Canvas).node.children;
            p = t[t.length - 1].getComponent(__m1.BlockInputEvents)
        }
        p.enabled = e
    },
    disableBtn: v,
    disableTouch: function(e, t) {
        t ? e.pauseSystemEvents(!0) : e.resumeSystemEvents(!0)
    },
    extractVersionByRegex: function(e) {
        var t = e.match(/\d+(\.\d+)+/);
        return t ? t[0] : ""
    },
    generateUUID: function() {
        var e = new Date().getTime().toString();
        return (e = e.slice(e.length - 11, e.length)) + "-xxxxxx".replace(/[xy]/g, function(e) {
            var t = 16 * Math.random() | 0;
            return ("x" === e ? t : 3 & t | 8).toString(16)
        })
    },
    isObject: y,
    mangleArr: function(e) {
        if (null != e && e.constructor === Array) {
            var t = e.length;
            if (null != t) {
                if (t > 2)
                    for (var n = 0; n < t / 2; n += 2) {
                        var x = e[t - n - 1];
                        e[t - n - 1] = e[n], e[n] = x
                    }
                e.sort(function(e, t) {
                    return Math.random() - .5
                })
            }
        }
    },
    mergeDeep: function e(t) {
        for (var n, x, i = arguments.length, r = Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) r[a - 1] = arguments[a];
        if (!r.length) return t;
        var o = r.shift();
        if (y(t) && y(o))
            for (var c in o) y(o[c]) ? (t[c] || Object.assign(t, ((n = {})[c] = {}, n)), e(t[c], o[c])) : Object.assign(t, ((x = {})[c] = o[c], x));
        return e.apply(void 0, [t].concat(r))
    },
    nodePlayAnim: function(e, t) {
        if (null != e) {
            var n = e.getComponent(__m1.Animation);
            h.rZMcg(null, n) && n.play(t)
        }
    },
    processInFrames: function(t, x, r, a) {
        void 0 === r && (r = 10);
        var o = 0,
            c = t.length;
        0 === c ? null == a || a() : function u() {
            var f, l = 0;
            (f = __m0.asyncToGenerator(function() {
                var i, f, d;
                return n._(this, function(n) {
                    switch (n.label) {
                        case 0:
                            if (!(o >= c)) return [3, 1];
                            return null == a || a(), [3, 7];
                        case 1:
                            if (!(l < r && o < c)) return [3, 6];
                            if (i = t[o], f = x(t, i, o), o++, l++, !e._(f, Promise)) return [3, 5];
                            n.label = 2;
                        case 2:
                            return n.trys.push([2, 4, , 5]), [4, f];
                        case 3:
                            return n.sent(), [3, 5];
                        case 4:
                            return d = n.sent(), console.warn("processInFrames handler error:", d), [3, 5];
                        case 5:
                            return [3, 1];
                        case 6:
                            o >= c ? null == a || a() : requestAnimationFrame(u), n.label = 7;
                        case 7:
                            return [2]
                    }
                })
            }), function() {
                return f.apply(this, arguments)
            })()
        }()
    },
    rGame: function(e) {
        if (e) return console.log != _ || console.error != _ || console.warn != _ || console.debug != _ ? (console.log = _, console.error = _, console.warn = _, console.debug = _, !0) : (console.log = _, console.error = _, console.warn = _, console.debug = _, !1)
    },
    showComponentNode: function(e, t, n, x) {
        null != e && b(e.node, t)
    },
    showNode: b,
    sleep: function(e) {
        return m.apply(this, arguments)
    },
    sleepOneFram: function(e) {
        return g.apply(this, arguments)
    },
    tempDisableButton: function(t, n) {
        if (void 0 === n && (n = 0), null != t) {
            e._(t, __m1.EventTouch) && (t = t.target);
            var x = null;
            if (e._(t, __m1.Button) ? x = t : e._(t, __m1.Node) && (x = t.getComponent(__m1.Button)), null != x) {
                var i = function() {
                    v(x, !1)
                };
                return v(x, !0), x.scheduleOnce(i, n),
                    function() {
                        i(), x.unschedule(i)
                    }
            }
        }
    },
    to: function(e) {
        return e.then(function(e) {
            return [null, e]
        })["catch"](function(e) {
            return [e, null]
        })
    }
}), void 0;
var p = null;

function m() {
    return (m = __m0.asyncToGenerator(function(e) {
        return n._(this, function(t) {
            switch (t.label) {
                case 0:
                    return [4, new Promise(function(t) {
                        return setTimeout(t, e)
                    })];
                case 1:
                    return t.sent(), [2]
            }
        })
    })).apply(this, arguments)
}

function g() {
    return (g = __m0.asyncToGenerator(function(e) {
        return n._(this, function(t) {
            switch (t.label) {
                case 0:
                    return [4, new Promise(function(t) {
                        return e.scheduleOnce(t)
                    })];
                case 1:
                    return t.sent(), [2]
            }
        })
    })).apply(this, arguments)
}

function y(e) {
    return e && "object" == (void 0 === e ? "undefined" : t._(e)) && !Array.isArray(e)
}
var _ = function() {};
void 0
