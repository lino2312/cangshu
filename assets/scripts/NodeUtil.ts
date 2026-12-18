// @ts-nocheck
import * as __m0 from 'cc';
let __exp_NodeUtil;
export {
    __exp_NodeUtil as NodeUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NodeUtil":
            __exp_NodeUtil = v;
            break;
    }
    return v;
}
var t, n, x, i = {
    nrkZX: "3edd031CNtLv4/336t6LGCJ"
};
void 0, __export("NodeUtil", function() {
    function e() {}
    return e.traverseAllChildren = function(t) {
        var n = [];
        return t.children.forEach(function(t) {
            n.push(t), n.push.apply(n, e.traverseAllChildren(t))
        }), n
    }, e.getAllNodeByNameFirst = function(e, t) {
        var n = this.traverseAllChildren(e),
            x = null;
        return n.forEach(function(e) {
            e.name === t && (x = e)
        }), x
    }, e.getAllNodeByName = function(e, t) {
        var n = this.traverseAllChildren(e),
            x = [];
        return n.forEach(function(e) {
            e.name === t && x.push(e)
        }), x
    }, e.getNodeByName = function(e, t) {
        var n = [];
        return e.children.forEach(function(e) {
            e.name === t && n.push(e)
        }), n
    }, e.getNodeByNameFirst = function(t, n, x) {
        void 0 === x && (x = !0);
        var i = e.getNodeByName(t, n);
        if (0 == i.length) return null;
        var r = i.shift();
        return x && i.length > 0 && i.forEach(function(e) {
            e.activeInHierarchy && (e.active = !1), e.destroy()
        }), r
    }, e.worldToLocal = function(e, t, i) {
        void 0 === i && (i = null);
        var r = i || new __m0.Vec3;
        return e.getComponent(__m0.UITransform) ? e.getComponent(__m0.UITransform).convertToNodeSpaceAR(t, r) : e.inverseTransformPoint(r, t), r
    }, e.localToWorld = function(e, t, i) {
        void 0 === i && (i = null);
        var r = i || new __m0.Vec3;
        if (e.getComponent(__m0.UITransform)) e.getComponent(__m0.UITransform).convertToWorldSpaceAR(t, r);
        else {
            var a = e.getWorldMatrix();
            __m0.Vec3.transformMat4(r, t, a)
        }
        return r
    }, e.findParentWithComponent = function(e, t, n) {
        for (var x = e.parent; x;) {
            if (x.name === n) return x.getComponent(t) ? x : null;
            if (x.getComponent(t)) return x;
            x = x.parent
        }
        return null
    }, e.localToWorld3D = function(e, t, x) {
        void 0 === x && (x = null);
        var i = x || new __m0.Vec3,
            r = e.getWorldMatrix();
        return __m0.Vec3.transformMat4(i, t, r), i
    }, e
}()), void 0
