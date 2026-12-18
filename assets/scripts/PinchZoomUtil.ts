// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './events';
import * as __m3 from './platform-const';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_enablePinchZoom;
export {
    __exp_enablePinchZoom as enablePinchZoom
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "enablePinchZoom":
            __exp_enablePinchZoom = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h, b;
__export("enablePinchZoom", function(e, x, v, p, m) {
    void 0 === x && (x = {}), void 0 === v && (v = e);
    var g = null != (et = x.minScale) ? et : 1,
        y = null != (en = x.maxScale) ? en : 1.5,
        _ = new Map,
        S = e.getComponent(__m1.UITransform),
        w = v.getComponent(__m1.UITransform),
        k = null == (ex = m || (null == p ? void 0 : p.node)) ? void 0 : ex.getComponent(__m1.UITransform),
        T = 0,
        I = v.scale.x,
        A = S && 0 !== I ? S.width / Math.abs(I) : 0,
        P = S && 0 !== I ? S.height / Math.abs(I) : 0,
        C = !1,
        L = !1,
        E = !0,
        M = !0,
        O = [],
        N = !1,
        R = new __m1.Vec3,
        D = new __m1.Vec3,
        B = function(e, t) {
            return Math.hypot(e.x - t.x, e.y - t.y)
        },
        U = function(e) {
            var t = e.getUILocation();
            return new __m1.Vec2(t.x, t.y)
        },
        F = function() {
            null != p && p.isValid && L && (p.horizontal = E, p.vertical = M), L = !1
        },
        G = function(e) {
            var t = -e.anchorPoint.x * e.width,
                n = t + e.width,
                x = -e.anchorPoint.y * e.height,
                i = x + e.height;
            return [e.convertToWorldSpaceAR(new __m1.Vec3(t, x)), e.convertToWorldSpaceAR(new __m1.Vec3(t, i)), e.convertToWorldSpaceAR(new __m1.Vec3(n, x)), e.convertToWorldSpaceAR(new __m1.Vec3(n, i))].reduce(function(e, t) {
                return {
                    minX: Math.min(e.minX, t.x),
                    minY: Math.min(e.minY, t.y),
                    maxX: Math.max(e.maxX, t.x),
                    maxY: Math.max(e.maxY, t.y)
                }
            }, {
                minX: 1 / 0,
                minY: 1 / 0,
                maxX: -1 / 0,
                maxY: -1 / 0
            })
        },
        V = function() {
            w && k && (R = k.convertToWorldSpaceAR(new __m1.Vec3), D = w.convertToNodeSpaceAR(R))
        },
        j = function(t, n, i) {
            v.setScale(new __m1.Vec3(t, t, v.scale.z)), S && n > 0 && i > 0 && S.setContentSize(n * t, i * t),
                function() {
                    if (w && k) {
                        var t = w.convertToWorldSpaceAR(D),
                            n = e.worldPosition;
                        e.setWorldPosition(new __m1.Vec3(n.x + R.x - t.x, n.y + R.y - t.y, n.z + R.z - t.z))
                    }
                }(),
                function() {
                    if (S && k && e.isValid) {
                        var t = G(S),
                            n = G(k),
                            x = 0,
                            i = 0;
                        if (t.maxX - t.minX <= n.maxX - n.minX ? x = (n.minX + n.maxX - t.minX - t.maxX) / 2 : t.minX > n.minX ? x = n.minX - t.minX : t.maxX < n.maxX && (x = n.maxX - t.maxX), t.maxY - t.minY <= n.maxY - n.minY ? i = (n.minY + n.maxY - t.minY - t.maxY) / 2 : t.minY > n.minY ? i = n.minY - t.minY : t.maxY < n.maxY && (i = n.maxY - t.maxY), 0 !== x || 0 !== i) {
                            var a = e.worldPosition;
                            e.setWorldPosition(new __m1.Vec3(a.x + x, a.y + i, a.z))
                        }
                    }
                }(), C || null == x.onScaleChanged || x.onScaleChanged(t)
        },
        H = function(e) {
            for (var t, x = __m0.createForOfIteratorHelperLoose(_.keys()); !(t = x()).done;) {
                var i = t.value;
                e.has(i) || _.delete(i)
            }
        },
        z = function(e) {
            H(new Set(e.getAllTouches().map(function(e) {
                return e.getID()
            })))
        },
        W = function() {
            return 2 === O.length && O.every(function(e) {
                return _.has(e)
            })
        },
        q = function() {
            if (!(C || _.size < 2) && e.isValid) {
                O = Array.from(_.keys()).slice(0, 2);
                var t = _.get(O[0]),
                    n = _.get(O[1]);
                t && n && ((T = B(t, n)) <= 0 ? O = [] : (I = v.scale.x, A = S && 0 !== I ? S.width / Math.abs(I) : 0, P = S && 0 !== I ? S.height / Math.abs(I) : 0, V(), C = !0, null == p || p.stopAutoScroll(), null != p && p.isValid && !L && (E = p.horizontal, M = p.vertical, p.horizontal = !1, p.vertical = !1, L = !0), null == x.onGestureCancel || x.onGestureCancel()))
            }
        },
        J = function() {
            T = 0, O = [], C && (C = !1, null == p || p.stopAutoScroll(), F(), null == x.onScaleChanged || x.onScaleChanged(v.scale.x), null == x.onGestureCancel || x.onGestureCancel())
        },
        K = function(e) {
            void 0 === e && (e = !1), C && !W() && J(), e && q()
        },
        Y = function(t) {
            if (!N && t.touch && e.isValid) {
                z(t);
                var n = t.touch.getID();
                _.has(n) && Q(), _.set(n, U(t.touch)), _.size > 2 ? Q() : K(!0)
            }
        },
        Z = function(t) {
            if (!N && t.touch && e.isValid) {
                z(t);
                var n = t.touch.getID();
                if (_.has(n) && _.set(n, U(t.touch)), K(!0), C && W() && !(T <= 0)) {
                    var x = O.map(function(e) {
                        return _.get(e)
                    });
                    j(Math.min(y, Math.max(g, I * B(x[0], x[1]) / T)), A, P)
                }
            }
        },
        X = function(e) {
            N || (e.touch && _["delete"](e.touch.getID()), z(e), K())
        },
        Q = function() {
            _.clear(), J(), F(), null == x.onGestureCancel || x.onGestureCancel()
        },
        $ = function() {
            N || Q()
        },
        ee = function(e) {
            N || (e.type === __m1.Input.EventType.TOUCH_CANCEL && e.touch && _.has(e.touch.getID()) ? Q() : X(e))
        };
    v.on(__m1.Node.EventType.TOUCH_START, Y, void 0, !0), v.on(__m1.Node.EventType.TOUCH_MOVE, Z, void 0, !0), v.on(__m1.Node.EventType.TOUCH_END, X, void 0, !0), v.on(__m1.Node.EventType.TOUCH_CANCEL, $, void 0, !0), __m1.input.on(__m1.Input.EventType.TOUCH_END, ee), __m1.input.on(__m1.Input.EventType.TOUCH_CANCEL, ee), __m1.game.on(__m1.Game.EVENT_HIDE, Q), __m1.game.on(__m1.Game.EVENT_SHOW, Q);
    for (var et, en, ex, ei, er = __m2.adEvent.on(function(e) {
            e !== __m3.AdEvent.VIDEO && e !== __m3.AdEvent.VIDEO_END || Q()
        }), ea = [], es = x.nativeTouchSource, eo = function(e) {
            !N && Array.isArray(null == e ? void 0 : e.touches) && (H(new Set(e.touches.map(function(e) {
                return e.identifier
            }))), K())
        }, ec = __m0.createForOfIteratorHelperLoose(["Start", "Move", "End", "Cancel"]); !(ei = ec()).done;) ! function() {
        var e = ei.value,
            n = null == es ? void 0 : es["onTouch" + e],
            x = null == es ? void 0 : es["offTouch" + e];
        if ("function" == (void 0 === n ? "undefined" : t._(n)) && "function" == (void 0 === x ? "undefined" : t._(x))) {
            var i = "Cancel" === e ? $ : eo;
            try {
                n.call(es, i), ea.push(function() {
                    return x.call(es, i)
                })
            } catch (e) {
                console.warn("[PinchZoom] native touch listener", e)
            }
        }
    }();
    return {
        destroy: function() {
            if (!N) {
                N = !0, __m1.isValid(v, !0) && (v.off(__m1.Node.EventType.TOUCH_START, Y, void 0, !0), v.off(__m1.Node.EventType.TOUCH_MOVE, Z, void 0, !0), v.off(__m1.Node.EventType.TOUCH_END, X, void 0, !0), v.off(__m1.Node.EventType.TOUCH_CANCEL, $, void 0, !0)), __m1.input.off(__m1.Input.EventType.TOUCH_END, ee), __m1.input.off(__m1.Input.EventType.TOUCH_CANCEL, ee), __m1.game.off(__m1.Game.EVENT_HIDE, Q), __m1.game.off(__m1.Game.EVENT_SHOW, Q), er();
                for (var e = 0; e < ea.length; e++) {
                    var t = ea[e];
                    try {
                        t()
                    } catch (e) {
                        console.warn("[PinchZoom] remove native listener", e)
                    }
                }
                Q()
            }
        },
        isPinching: function() {
            return C
        },
        getTouchCount: function() {
            return _.size
        },
        hasTouch: function(e) {
            return _.has(e)
        },
        reset: Q,
        zoomBy: function(t) {
            if (N || C || !e.isValid || !v.isValid || !Number.isFinite(t) || 0 === t) return !1;
            var n = Math.abs(v.scale.x),
                i = Math.min(y, Math.max(g, n + t));
            if (1e-4 > Math.abs(i - n)) return !1;
            var r = S && n > 0 ? S.width / n : 0,
                a = S && n > 0 ? S.height / n : 0;
            return V(), null == p || p.stopAutoScroll(), j(i, r, a), null == x.onGestureCancel || x.onGestureCancel(), !0
        }
    }
}), void 0, void 0
