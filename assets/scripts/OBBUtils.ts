// @ts-nocheck
import * as __m0 from 'cc';
let __exp_OBBUtils;
export {
    __exp_OBBUtils as OBBUtils
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "OBBUtils":
            __exp_OBBUtils = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a;
void 0;
var o = __export("OBBUtils", function() {
    function e() {}
    return e.getNodeOBB = function(t, n, x, o) {
        var c = t.worldPosition.clone(),
            u = new __m0.Vec3(x, n, o);
        t.getWorldMatrix(e._tempMat4), e._tempMat4.getRotation(e._tempQuat), __m0.math.Mat3.fromQuat(e._tempMat3, e._tempQuat);
        var f = new __m0.geometry.OBB;
        return f.center = c, f.halfExtents = u, f.orientation = e._tempMat3.clone(), f
    }, e.isPointInside = function(t, n) {
        var x = t.clone().subtract(n.center);
        return __m0.math.Mat3.invert(e._tempInvMat3, n.orientation), __m0.Vec3.transformMat3(x, x, e._tempInvMat3), Math.abs(x.x) <= n.halfExtents.x && Math.abs(x.y) <= n.halfExtents.y && Math.abs(x.z) <= n.halfExtents.z
    }, e.rayIntersectsOBB = function(e, t) {
        return __m0.geometry.intersect.rayOBB(e, t)
    }, e.obbIntersectsOBB = function(e, t) {
        return __m0.geometry.intersect.obbWithOBB(e, t)
    }, e
}());
o._tempMat4 = new __m0.Mat4, o._tempQuat = new __m0.Quat, o._tempMat3 = new __m0.math.Mat3, o._tempInvMat3 = new __m0.math.Mat3, void 0
