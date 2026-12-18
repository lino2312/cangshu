// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_AnimationUtil;
export {
    __exp_AnimationUtil as AnimationUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AnimationUtil":
            __exp_AnimationUtil = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u;
void 0, __export("AnimationUtil", function() {
    function t() {}
    return t.runAnimation = function(t, i, o, c, u) {
        var f;
        void 0 === i && (i = 1), (f = e._(t, __m1.Node) ? t.getComponent(__m1.sp.Skeleton) : t) && (1 == i ? f.setAnimation(0, o, !1) : 2 == i ? f.setAnimation(0, o, !0) : 3 == i && (f.setCompleteListener(__m0.asyncToGenerator(function(e) {
            return n._(this, function(e) {
                return f.setCompleteListener(null), f.setAnimation(0, c, !0), u && u(), [2]
            })
        })), f.setAnimation(0, o, !1)))
    }, t.playAnimationAndChange = function(t, n, x, i) {
        var r;
        (r = e._(t, __m1.Animation) ? t : t.getComponent(__m1.Animation)) && (console.log("播放动画1"), this.showAndPlayAnimation(t, n, function() {
            console.log("播放动画2"), r.node.active = !0, r.play(x), i && i()
        }))
    }, t.showAndPlayAnimation = function(t, n, x) {
        var i;
        (i = e._(t, __m1.Animation) ? t : t.getComponent(__m1.Animation)) && (i.node.active = !0, this.playAnimation(t, n, function() {
            i.node.active = !1, x && x()
        }))
    }, t.playAnimation = function(t, n, x) {
        var i;
        (i = e._(t, __m1.Animation) ? t : t.getComponent(__m1.Animation)) ? (i.stop(), i.off(__m1.Animation.EventType.FINISHED), i.on(__m1.Animation.EventType.FINISHED, function() {
            i.off(__m1.Animation.EventType.FINISHED), x && x()
        }), i.play(n)) : console.warn("AnimationUtil.playAnimation 动画节点为空", t.name)
    }, t.stopAnimation = function(t, n) {
        var x;
        (x = e._(t, __m1.Animation) ? t : t.getComponent(__m1.Animation)) && (x.stop(), x.off(__m1.Animation.EventType.FINISHED))
    }, t.playAnimationAny = function(e, t) {
        var n = this;
        return new Promise(function(x, i) {
            n.playAnimation(e, t, function() {
                x()
            })
        })
    }, t.resetParticle = function(e) {
        if (e) {
            var t = e.getComponentsInChildren(__m1.ParticleSystem2D);
            t && t.length > 0 && t.forEach(function(e) {
                e && (e.node.active = !0, e.resetSystem())
            })
        }
    }, t.resetParticle3D = function(e) {
        if (e) {
            var t = e.getComponentsInChildren(__m1.ParticleSystem);
            t && t.length > 0 && t.forEach(function(e) {
                e && (e.node.active = !0, e.stop(), e.clear(), e.play())
            })
        }
    }, t
}()), void 0
