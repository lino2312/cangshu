// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './platform';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_ViewUtil;
export {
    __exp_ViewUtil as ViewUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ViewUtil":
            __exp_ViewUtil = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v;
void 0, __export("ViewUtil", function() {
    function t() {}
    return t.nodeTreeInfoLite = function(e, n) {
        for (var x = n || new Map, i = e.children, r = 0; r < i.length; r++) {
            var a = i[r];
            0 > a.name.indexOf(" ") && x.set(a.name, a), t.nodeTreeInfoLite(a, x)
        }
        return x
    }, t.findNodes = function(e, n, x) {
        for (var i = x || [], r = n.children, a = 0; a < r.length; a++) {
            var o = r[a].name;
            e.test(o) && i.push(r[a]), t.findNodes(e, r[a], i)
        }
        return i
    }, t.isPointInNodeBB = function(t, n) {
        return e._(t, __m1.Vec3) && (t = new __m1.Vec2(t.x, t.y)), n.getComponent(__m1.UITransform).getBoundingBoxToWorld().contains(t)
    }, t.calculateWorldToNodePos = function(t, n) {
        return e._(t, __m1.Vec2) && (t = new __m1.Vec3(t.x, t.y, 0)), n.getComponent(__m1.UITransform).convertToNodeSpaceAR(t)
    }, t.isNodeBBIntersect = function(e, t) {
        return e.getComponent(__m1.UITransform).getBoundingBoxToWorld().intersects(t.getComponent(__m1.UITransform).getBoundingBoxToWorld())
    }, t.calculateNodeToWorldPos = function(t, n) {
        return e._(n, __m1.Vec2) && (n = new __m1.Vec3(n.x, n.y, 0)), t.getComponent(__m1.UITransform).convertToWorldSpaceAR(n)
    }, t.calculateASpaceToBSpacePos = function(e, t, n) {
        var x = e.getComponent(__m1.UITransform).convertToWorldSpaceAR(n);
        return t.getComponent(__m1.UITransform).convertToNodeSpaceAR(x)
    }, t.calculateScreenPosToSpacePos = function(e, t) {
        var n = e.getUILocation(),
            x = __m1.v3(n.x, n.y);
        return t.getComponent(__m1.UITransform).convertToNodeSpaceAR(x)
    }, t.uniformScale = function(e, t, n, x) {
        var i, r = n / e,
            a = x / t;
        return i = r < a ? r : a, new __m1.Size(Math.floor(e * i), Math.floor(t * i))
    }, t.createPrefabNode = function(e, t) {
        var n = __m2.GameApp.res.get(e, __m1.Prefab, t);
        return n ? __m1.instantiate(n) : null
    }, t.createPrefabNodeAsync = function(e, t, i) {
        var r = {
                SlkRQ: function(e, t) {
                    return e + t
                }
            },
            a = this;
        return void 0 === i && (i = !1), new Promise(__m0.asyncToGenerator(function(x, o) {
            var c, u;
            return n._(this, function(n) {
                return (c = a.createPrefabNode(e, t)) ? x(c) : (u = new Date, __m2.GameApp.res.load(t, e, __m1.Prefab, function(n, c) {
                    n ? (i && o(), null == __m3.platform || __m3.platform.trackEvent("error", {
                        type: "createPrefabNodeAsync",
                        message: r.SlkRQ("名为【" + e, "】的资源加载失败:") + n
                    })) : c ? (new Date().getTime(), u.getTime(), x(a.createPrefabNode(e, t))) : (i && o(), null == __m3.platform || __m3.platform.trackEvent("error", {
                        type: "createPrefabNodeAsync",
                        message: "名为【" + e + "】的资源加载失败:" + n
                    }))
                })), [2]
            })
        }))
    }, t.loadPrefabNode = function(e, t) {
        var n = this;
        __m2.GameApp.res.load(e, __m1.Prefab, function(x, i) {
            x ? null == __m3.platform || __m3.platform.trackEvent("error", {
                type: "loadPrefabNode",
                message: "名为【" + e + "】的资源加载失败"
            }) : t(n.createPrefabNode(e))
        })
    }, t.addNodeAnimation = function(e, t, n, x) {
        if (void 0 === n && (n = !0), void 0 === x && (x = !1), t && t.isValid) {
            var i = t.getComponent(__m1.Animation);
            null == i && (i = t.addComponent(__m1.Animation));
            var r = __m2.GameApp.res.get(e, __m1.AnimationClip);
            if (r && !(n && i.getState(r.name) && i.getState(r.name).isPlaying)) {
                if (x) return i.defaultClip = r, void i.play();
                i.once(__m1.Animation.EventType.FINISHED, function() {
                    i.defaultClip && i.play()
                }, this), i.getState(r.name) || i.createState(r, r.name), i.play(r.name)
            }
        }
    }, t
}()), void 0
