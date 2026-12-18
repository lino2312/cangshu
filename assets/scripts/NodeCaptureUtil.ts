// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_NodeCaptureUtil;
export {
    __exp_NodeCaptureUtil as NodeCaptureUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NodeCaptureUtil":
            __exp_NodeCaptureUtil = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l;
void 0, __export("NodeCaptureUtil", function() {
    function e() {}
    return e.captureNode = function(e) {
        if (null == e || !e.isValid || !e.activeInHierarchy || !e.scene) return Promise.resolve(null);
        var t = this.getWorldBounds(e);
        if (!t || t.width <= 0 || t.height <= 0) return Promise.resolve(null);
        var n = Math.max(1, Math.ceil(t.width) + 2),
            f = Math.max(1, Math.ceil(t.height) + 2),
            l = new __m1.RenderTexture;
        l.reset({
            width: n,
            height: f
        });
        var d = new __m1.Node("NodeCaptureCamera");
        e.scene.addChild(d), d.setPosition(t.x + .5 * t.width, t.y + .5 * t.height, 1e3);
        var h = d.addComponent(__m1.Camera);
        h.projection = __m1.Camera.ProjectionType.ORTHO, h.orthoHeight = f, h.near = .1, h.far = 2e3, h.clearFlags = __m1.Camera.ClearFlag.SOLID_COLOR, h.clearColor = new __m1.Color(0, 0, 0, 0), h.visibility = this.CAPTURE_LAYER, h.targetTexture = l;
        var b = [],
            v = [];
        return this.setCaptureLayer(e, b, v), new Promise(function(e) {
            __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                var t = new __m1.SpriteFrame;
                t.texture = l, h.targetTexture = null, d.destroy();
                for (var x = 0; x < b.length; x++) b[x].isValid && (b[x].layer = v[x]);
                var i = !1;
                e({
                    spriteFrame: t,
                    renderTexture: l,
                    width: n,
                    height: f,
                    release: function() {
                        i || (i = !0, t.destroy(), l.destroy())
                    }
                })
            })
        })
    }, e.setCaptureLayer = function(e, n, x) {
        n.push(e), x.push(e.layer), e.layer |= this.CAPTURE_LAYER;
        for (var i, r = __m0.createForOfIteratorHelperLoose(e.children); !(i = r()).done;) {
            var a = i.value;
            this.setCaptureLayer(a, n, x)
        }
    }, e.getWorldBounds = function(e) {
        var n = e.getComponent(__m1.UITransform);
        if (n) return n.getBoundingBoxToWorld();
        var x = new __m1.Rect,
            i = !1;
        return function e(n) {
            var r = n.getComponent(__m1.UITransform);
            if (r) {
                var a = r.getBoundingBoxToWorld();
                a.width > 0 && a.height > 0 && (i ? __m1.Rect.union(x, x, a) : (x.set(a), i = !0))
            }
            for (var o, c = __m0.createForOfIteratorHelperLoose(n.children); !(o = c()).done;) {
                var u = o.value;
                u.active && e(u)
            }
        }(e), i ? x : null
    }, e
}()).CAPTURE_LAYER = 524288, void 0
