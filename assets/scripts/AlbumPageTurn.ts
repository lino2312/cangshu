// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './AlbumPaperSprite';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_AlbumPageTurn;
export {
    __exp_AlbumPageTurn as AlbumPageTurn
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AlbumPageTurn":
            __exp_AlbumPageTurn = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g;
void 0, __export("AlbumPageTurn", function() {
    function e(e, t) {
        this.texture = void 0, this.frame = void 0, this.material = void 0, this.paper = void 0, this.shadow = void 0, this.captureRoot = void 0, this.captureCamera = void 0, this.captureCopy = void 0, this.captureDone = void 0, this.captureResolve = void 0, this.animation = void 0, this.disposed = !1, this.params = new __m1.Vec4(0, 610, 988, .7), this.book = e, this.texture = new __m1.RenderTexture, this.texture.reset({
            width: 610,
            height: 988
        }), this.frame = new __m1.SpriteFrame, this.frame.texture = this.texture, this.material = new __m1.Material, this.material.initialize({
            effectAsset: t,
            defines: {
                USE_LOCAL: !0,
                SAMPLE_FROM_RT: !0
            }
        });
        var n = this.makeNode("PageShadow", e);
        this.shadow = n.addComponent(__m1.Graphics), n.active = !1, this.paper = this.makeNode("TurningPage", e), this.paper.setPosition(298.5, 16), this.paper.getComponent(__m1.UITransform).setContentSize(610, 988);
        var x = this.paper.addComponent(__m2.AlbumPaperSprite);
        x.sizeMode = __m1.Sprite.SizeMode.CUSTOM, x.spriteFrame = this.frame, x.customMaterial = this.material, this.paper.active = !1
    }
    var x, y = e.prototype;
    return y.makeNode = function(e, t) {
        var n = new __m1.Node(e);
        return n.layer = t.layer, n.addComponent(__m1.UITransform), n.parent = t, n
    }, y.play = (x = __m0.asyncToGenerator(function(e, t, x, i) {
        var r, a, o;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (r = this, void 0 === i && (i = function() {}), this.disposed) return [3, 7];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, this.capture(t)];
                case 2:
                    return a = n.sent(), [3, 4];
                case 3:
                    throw o = n.sent(), this.clearCapture(), this.hide(), o;
                case 4:
                    if (!(a && !this.disposed)) return [3, 6];
                    return e < 0 && i(), this.paper.active = !0, this.shadow.node.active = !0, this.draw(+(e > 0)), [4, new Promise(function(t) {
                        r.animation = {
                            elapsed: 0,
                            direction: e,
                            commit: x,
                            resolve: t
                        }
                    })];
                case 5:
                    n.sent(), n.label = 6;
                case 6:
                    n.label = 7;
                case 7:
                    return [2]
            }
        })
    }), function(e, t, n, i) {
        return x.apply(this, arguments)
    }), y.update = function(e) {
        var t = this.animation;
        if (t) {
            t.elapsed += e;
            var n = Math.min(1, t.elapsed / .5),
                x = n < .5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2;
            this.draw(t.direction > 0 ? 1 - x : x), n < 1 || (this.clearCapture(), t.commit(), this.hide(), this.animation = null, t.resolve())
        }
    }, y.refresh = function(e) {
        var t, n, x = this;
        !this.disposed && null != (t = this.captureCopy) && t.isValid && null != (n = this.captureCamera) && n.isValid && (e(this.captureCopy), this.captureDone || (this.captureCamera.targetTexture = this.texture, this.captureCamera.enabled = !0, this.captureDone = function() {
            x.pauseCapture()
        }, __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, this.captureDone)))
    }, y.draw = function(e) {
        this.params.x = e, this.material.setProperty("paperParams", this.params);
        var t = Math.sin(Math.PI * e),
            n = this.shadow;
        n.clear();
        for (var x = 610 * Math.max(0, Math.cos(Math.PI * e)), i = 298.5 - x, r = 80 * t, a = 0; a < 18; a++) {
            var o = 610 * a / 18 - 311.5,
                u = Math.abs(o + 610 / 36 - i),
                f = 25 * (o > i) * t + 30 * Math.max(0, 1 - u / Math.max(1, r)) * t;
            n.fillColor = new __m1.Color(69, 45, 19, Math.round(f)), n.rect(o, -474, 610 / 18 + .5, 980), n.fill()
        }
    }, y.capture = function(e) {
        var t = this,
            n = __m1.instantiate(this.book);
        this.captureCopy = n;
        for (var x = 0, d = ["TurningPage", "PageShadow"]; x < d.length; x++) {
            var h, b = d[x];
            null == (h = n.getChildByName(b)) || h.destroy()
        }
        n.setPosition(0, 0, 0), n.setScale(1, 1, 1), n.angle = 0;
        try {
            e(n)
        } catch (e) {
            throw n.destroy(), e
        }! function e(t) {
            t.layer = 524288, t.children.forEach(e)
        }(n);
        var v = new __m1.Node("AlbumCaptureCanvas");
        this.captureRoot = v, v.layer = 524288, this.book.scene.addChild(v), v.setPosition(1e5, 1e5);
        var p = v.addComponent(__m1.Canvas);
        p.alignCanvasWithScreen = !1, v.getComponent(__m1.UITransform).setContentSize(610, 988), n.parent = v;
        var m = this.makeNode("AlbumCaptureCamera", v);
        m.setPosition(-6.5, 16, 1e3);
        var g = m.addComponent(__m1.Camera);
        return this.captureCamera = g, g.projection = __m1.Camera.ProjectionType.ORTHO, g.orthoHeight = 494, g.near = .1, g.far = 2e3, g.clearFlags = __m1.Camera.ClearFlag.SOLID_COLOR, g.clearColor = new __m1.Color(0, 0, 0, 0), g.visibility = 524288, g.targetTexture = this.texture, p.cameraComponent = g, new Promise(function(e) {
            t.captureResolve = e, t.captureDone = function() {
                t.captureDone = function() {
                    t.pauseCapture(), t.captureResolve = null, e(!t.disposed)
                }, __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, t.captureDone)
            }, __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, t.captureDone)
        })
    }, y.clearCapture = function() {
        var e, t;
        this.pauseCapture(), null != (e = this.captureCamera) && e.isValid && (this.captureCamera.targetTexture = null), this.captureCamera = null, this.captureCopy = null, null != (t = this.captureRoot) && t.isValid && (this.captureRoot.active = !1, this.captureRoot.destroy()), this.captureRoot = null
    }, y.pauseCapture = function() {
        var e;
        this.captureDone && __m1.director.off(__m1.DirectorEvent.AFTER_DRAW, this.captureDone), this.captureDone = null, null != (e = this.captureCamera) && e.isValid && (this.captureCamera.enabled = !1, this.captureCamera.targetTexture = null)
    }, y.hide = function() {
        var e;
        this.paper.isValid && (this.paper.active = !1), null != (e = this.shadow.node) && e.isValid && (this.shadow.node.active = !1)
    }, y.dispose = function() {
        var e, t, n = this;
        if (!this.disposed) {
            this.disposed = !0, this.clearCapture(), null == (e = this.captureResolve) || e.call(this, !1), this.captureResolve = null, this.hide();
            var x = this.animation;
            this.animation = null, null == x || x.resolve(), this.paper.isValid && (this.paper.getComponent(__m1.Sprite).spriteFrame = null, this.paper.destroy()), null != (t = this.shadow.node) && t.isValid && this.shadow.node.destroy(), __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                n.frame.destroy(), n.texture.destroy(), n.material.destroy()
            })
        }
    }, e
}()), void 0
