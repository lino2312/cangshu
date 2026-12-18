// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_Vec3Util;
export {
    __exp_Vec3Util as Vec3Util
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Vec3Util":
            __exp_Vec3Util = v;
            break;
    }
    return v;
}
var t, n, x;
void 0, __export("Vec3Util", function() {
    function e() {}
    return e.onGetVector = function(e, t) {
        var n = new __m1.Vec3;
        return __m1.Vec3.subtract(n, t, e), n
    }, e.getCoordinateByDistance = function(e, t, n) {
        var i = t.subtract(e),
            r = n / i.length();
        return new __m1.Vec3(e.x + i.x * r, e.y + i.y * r, e.z + i.z * r)
    }, e.calculateNewPoint = function(e, t, n) {
        var x = t.normalize();
        return e.add(x.multiplyScalar(n))
    }, e.calculateNewCoordinate = function(e, t, n) {
        var x = t.subtract(e).normalize();
        return e.add(x.multiplyScalar(n))
    }, e.reflectVector = function(e, t) {
        var n = e.x * t.x + e.y * t.y + e.z * t.z,
            i = new __m1.Vec3(2 * t.x * n, 2 * t.y * n, 2 * t.z * n);
        return new __m1.Vec3(e.x - i.x, e.y - i.y, e.z - i.z).normalize()
    }, e.findPointOnRay = function(e, t, n, i) {
        var r = new __m1.Vec3;
        __m1.Vec3.subtract(r, t, e);
        var a = new __m1.Vec3;
        __m1.Vec3.normalize(a, r);
        var o = __m1.Vec3.len(r),
            c = __m1.Vec3.dot(t, n),
            u = __m1.Vec3.dot(e, n),
            f = __m1.Vec3.dot(a, n);
        if (0 === f) return null;
        var l = (i + (c - u)) / f;
        if (l < 0 || l > o) return null;
        var d = new __m1.Vec3;
        return __m1.Vec3.scaleAndAdd(d, e, a, l), d
    }, e.restrictMax = function(e, t) {
        var n = Math.sqrt(e.x * e.x + e.z * e.z);
        if (n > t) {
            var x = t / n;
            e.x *= x, e.z *= x
        }
        return e
    }, e.limitMinLength = function(e, t) {
        return e.length() < t && e.normalize().multiplyScalar(t), e
    }, e.limitMaxLength = function(e, t) {
        return e.length() > t && e.normalize().multiplyScalar(t), e
    }, e.calculateCircleCenterAtCollision = function(e, t, n) {
        var i = t / 2,
            r = n.length(),
            a = new __m1.Vec3(n.x / r, n.y / r, n.z / r),
            o = e.x + i * a.x,
            c = e.y + i * a.y,
            u = e.z + i * a.z;
        return new __m1.Vec3(o, c, u)
    }, e.getCenterPoint = function(e, t) {
        return new __m1.Vec3((e.x + t.x) / 2, (e.y + t.y) / 2, (e.z + t.z) / 2)
    }, e.calculateExtendedPoint = function(e, t, n) {
        var i = new __m1.Vec3;
        __m1.Vec3.subtract(i, t, e);
        var r = new __m1.Vec3;
        __m1.Vec3.normalize(r, i);
        var a = new __m1.Vec3;
        return __m1.Vec3.scaleAndAdd(a, t, r, n), a
    }, e.intersectRayWithAABB = function(e, t, n, i) {
        var r = (e.x - n.x) / i.x,
            a = (t.x - n.x) / i.x;
        if (r > a) {
            var o = [a, r];
            r = o[0], a = o[1]
        }
        var c = (e.y - n.y) / i.y,
            u = (t.y - n.y) / i.y;
        if (c > u) {
            var f = [u, c];
            c = f[0], u = f[1]
        }
        if (r > u || c > a) return null;
        c > r && (r = c), u < a && (a = u);
        var l = (e.z - n.z) / i.z,
            d = (t.z - n.z) / i.z;
        if (l > d) {
            var h = [d, l];
            l = h[0], d = h[1]
        }
        if (r > d || l > a || (l > r && (r = l), d < a && (a = d), a < 0)) return null;
        var b = new __m1.Vec3;
        return __m1.Vec3.scaleAndAdd(b, n, i, r), b
    }, e.getPointOnRay = function(e, t, n) {
        var i = new __m1.Vec3;
        __m1.Vec3.normalize(i, t);
        var r = new __m1.Vec3;
        return __m1.Vec3.scaleAndAdd(r, e, i, n), r
    }, __m0.createClass(e, null, [{
        key: "x",
        get: function() {
            return new __m1.Vec3(1, 0, 0)
        }
    }]), e
}()), void 0
