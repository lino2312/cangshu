// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_throwTo, __exp_ProjectileUtil;
export {
    __exp_throwTo as throwTo, __exp_ProjectileUtil as ProjectileUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "throwTo":
            __exp_throwTo = v;
            break;
        case "ProjectileUtil":
            __exp_ProjectileUtil = v;
            break;
    }
    return v;
}
var x, i, r, a, o;
__export("throwTo", function(e, n, x, i) {
    return "function" == (void 0 === x ? "undefined" : t._(x)) ? c.throwTo(e, n, x, i) : c.throwTo(e, n, x)
}), void 0;
var c = __export("ProjectileUtil", function() {
    function n() {}
    return n.throwTo = function(i, c, u, f) {
        var l = {
            cQaod: function(e, t) {
                return e + t
            }
        };
        void 0 === u && (u = {}), void 0 === f && (f = {});
        var d = e._(c, __m1.Node) ? c : null;
        if (null == i || !i.isValid || d && !d.isValid) return n.createInactiveHandle();
        var h = "function" == (void 0 === u ? "undefined" : t._(u)) ? __m0.extends({}, f, {
                onComplete: u
            }) : u,
            b = {
                progress: 0
            },
            v = i.worldPosition.clone(),
            p = i.scale.clone(),
            m = n.getEndScale(p, h),
            g = i.angle,
            y = n.getRotateBy(h),
            _ = n.clamp(n.finiteOr(h.airScale, .06), 0, .8),
            S = new __m1.Vec3;
        n.setDestination(S, c, h.endOffset);
        var w, k, T, I = __m1.Vec3.distance(v, S),
            A = n.getConfiguredArcHeight(h.arcHeight, I),
            P = new __m1.Vec3,
            C = new __m1.Vec3,
            L = new __m1.Vec3,
            E = Math.max(v.y, S.y) + A,
            M = n.getApexProgress(v.y, S.y, E),
            O = n.getHorizontalArrivalProgress(h),
            N = !0 === (null == (w = h.apexParent) ? void 0 : w.isValid),
            R = n.getPathLength(v, S, E, M, O, N),
            D = n.getDuration(R, h),
            B = !1,
            U = !1,
            F = -1,
            G = new Promise(function(e) {
                k = e
            }),
            V = function(e) {
                U || (U = !0, k(e))
            },
            j = function() {
                var e = h.apexParent;
                null != e && e.isValid && i.parent !== e && (i.getWorldPosition(L), i.setParent(e), i.setWorldPosition(L))
            },
            H = function(e) {
                n.getPosition(P, e, v, S, E, M, O, N), i.setWorldPosition(P);
                var t = n.clamp(e, 0, 1),
                    x = 1,
                    a = 1;
                if (e < M && M > 0) {
                    var o = Math.sin(Math.PI * n.clamp(e / M, 0, 1));
                    x = 1 + o * _ * .7, a = l.cQaod(1, o * _)
                } else if (e > M && M < 1) {
                    var c = n.clamp((e - M) / (1 - M), 0, 1),
                        u = n.clamp((c - .35) / .65, 0, 1),
                        f = Math.sin(Math.PI * u);
                    x = 1 - f * _ * .75, a = 1 + f * _ * 1.25
                }
                __m1.Vec3.lerp(C, p, m, t), C.x *= x, C.y *= a, i.setScale(C), 0 !== y && (i.angle = g + y * n.getRotationProgress(e, M))
            },
            z = function(e) {
                if (!U) {
                    if (!i.isValid) return null == (t = T) || t.stop(), void V(!1);
                    var t, x, r, a = n.clamp(e, 0, 1);
                    if (h.followTarget && null != d && d.isValid && (n.setDestination(S, d, h.endOffset), E = Math.max(v.y, S.y) + A, M = n.getApexProgress(v.y, S.y, E)), !B && a >= M && (H(M), B = !0, j(), null == h.onApex || h.onApex(i, y), U || !i.isValid)) return null == (x = T) || x.stop(), void V(!1);
                    H(a), a === F || (F = a, null == h.onUpdate || h.onUpdate(a, i), i.isValid) || (null == (r = T) || r.stop(), V(!1))
                }
            };
        return T = __m1.tween(b).to(D, {
            progress: 1
        }, {
            easing: h.easing || "linear",
            onUpdate: function() {
                return z(b.progress)
            }
        }).call(function() {
            !U && i.isValid ? (z(1), !U && i.isValid ? (V(!0), null == h.onComplete || h.onComplete(i, y)) : V(!1)) : V(!1)
        }), z(0), U || T.start(), {
            finished: G,
            rotateBy: y,
            pause: function() {
                U || T.pause()
            },
            resume: function() {
                U || T.resume()
            },
            cancel: function(e) {
                void 0 === e && (e = !1), U || (T.stop(), e && i.isValid && (j(), H(1)), V(!1))
            }
        }
    }, n.createInactiveHandle = function() {
        return {
            finished: Promise.resolve(!1),
            rotateBy: 0,
            pause: function() {},
            resume: function() {},
            cancel: function() {}
        }
    }, n.setDestination = function(t, n, x) {
        e._(n, __m1.Node) ? n.getWorldPosition(t) : t.set(n), x && t.add(x)
    }, n.getEndScale = function(e, t) {
        var x, i = (null == (x = t.endScale) ? void 0 : x.clone()) || e.clone();
        return i.x = n.finiteOr(i.x, e.x), i.y = n.finiteOr(i.y, e.y), i.z = n.finiteOr(i.z, e.z), !1 !== t.preserveFlip && (i.x = Math.abs(i.x) * (e.x < 0 ? -1 : 1), i.y = Math.abs(i.y) * (e.y < 0 ? -1 : 1)), i
    }, n.getDuration = function(e, x) {
        if ("number" == t._(x.duration) && Number.isFinite(x.duration)) return Math.max(0, x.duration);
        var i = n.finiteOr(x.speed, 1400),
            r = Math.max(0, n.finiteOr(x.minDuration, .3)),
            a = Math.max(r, n.finiteOr(x.maxDuration, .75));
        return n.clamp(e / (i > 0 ? i : 1400), r, a)
    }, n.getConfiguredArcHeight = function(e, x) {
        return "number" == (void 0 === e ? "undefined" : t._(e)) && Number.isFinite(e) ? Math.max(0, e) : n.getArcHeight(x)
    }, n.getArcHeight = function(e) {
        return e <= .001 ? 0 : Math.min(260, Math.max(80, .24 * e))
    }, n.getHorizontalArrivalProgress = function(e) {
        var t, x, i = null != (t = e.apexParent) && t.isValid ? .82 : .88,
            r = null != (x = e.horizontalArrivalProgress) ? x : i;
        return Number.isFinite(r) ? n.clamp(r, .1, 1) : i
    }, n.getHorizontalProgress = function(e, t, x) {
        if (t >= 1) return n.clamp(e, 0, 1);
        var i = n.clamp(e / t, 0, 1);
        return x ? 1 - (1 - i) * (1 - i) : i
    }, n.getPosition = function(e, t, x, i, a, o, c, u) {
        var f = n.getHorizontalProgress(t, c, u);
        return __m1.Vec3.lerp(e, x, i, f), e.y = n.getY(t, x.y, i.y, a, o), e
    }, n.getPathLength = function(e, t, x, i, a, o) {
        for (var c = e.clone(), u = new __m1.Vec3, f = 0, l = 1; l <= 20; l++) n.getPosition(u, l / 20, e, t, x, i, a, o), f += __m1.Vec3.distance(c, u), c.set(u);
        return f
    }, n.getRotationProgress = function(e, t) {
        var x = n.clamp(e, 0, 1);
        return t <= 0 || t >= 1 ? n.smoothStep(x) : x <= t ? .4 * n.smoothStep(x / t) : .4 + .6 * n.smoothStep((x - t) / (1 - t))
    }, n.smoothStep = function(e) {
        return e * e * (3 - 2 * e)
    }, n.clamp = function(e, t, n) {
        return Math.min(n, Math.max(t, e))
    }, n.finiteOr = function(e, t) {
        return "number" == typeof e && Number.isFinite(e) ? e : t
    }, n.getRotateBy = function(e) {
        if (void 0 !== e.rotateBy) return n.finiteOr(e.rotateBy, 0);
        if (!e.rotateRange) return 0;
        var t = n.finiteOr(e.rotateRange.min, 0),
            x = n.finiteOr(e.rotateRange.max, t),
            i = Math.min(t, x),
            r = Math.max(t, x);
        return i + Math.random() * (r - i)
    }, n.getApexProgress = function(e, t, n) {
        var x = Math.max(0, n - e),
            i = Math.max(0, n - t);
        if (0 === x && 0 === i) return .5;
        if (0 === x) return 0;
        if (0 === i) return 1;
        var r = Math.sqrt(x);
        return r / (r + Math.sqrt(i))
    }, n.getY = function(e, t, n, x, i) {
        if (i <= 0) return x - (x - n) * e * e;
        if (i >= 1) {
            var r = 1 - e;
            return x - (x - t) * r * r
        }
        if (e <= i) {
            var a = 1 - e / i;
            return x - (x - t) * a * a
        }
        var s = (e - i) / (1 - i);
        return x - (x - n) * s * s
    }, n
}());
void 0
