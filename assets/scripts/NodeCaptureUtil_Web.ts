// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './MultiSprite';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_NodeCaptureUtil_Web;
export {
    __exp_NodeCaptureUtil_Web as NodeCaptureUtil_Web
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NodeCaptureUtil_Web":
            __exp_NodeCaptureUtil_Web = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T;
void 0;
var I = __export("NodeCaptureUtil_Web", function() {
    var t;

    function r() {}
    return r.captureNode = function(e, t, n) {
        var x = this;
        void 0 === t && (t = !1), void 0 === n && (n = !1);
        var i = this.captureQueue.then(function() {
            return x.captureNodeInternal(e, t, n)
        });
        return this.captureQueue = i.then(function() {}, function() {}), i
    }, r.createCaptureJpegBlob = function(e, t) {
        if (void 0 === t && (t = .92), null == e || !e.pixels) return Promise.resolve(null);
        var n = document.createElement("canvas");
        n.width = e.width, n.height = e.height;
        var x = n.getContext("2d");
        if (!x) return Promise.resolve(null);
        var i = x.createImageData(e.width, e.height);
        return i.data.set(this.flipRows(e.pixels, e.width, e.height)), x.putImageData(i, 0, 0), new Promise(function(e) {
            return n.toBlob(e, "image/jpeg", t)
        })
    }, r.downloadCaptureJpeg = (t = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return void 0 === x && (x = .92), [4, this.createCaptureJpegBlob(e, x)];
                case 1:
                    if (!(i = n.sent())) return [2, !1];
                    return r = URL.createObjectURL(i), [2, ((a = document.createElement("a")).href = r, a.download = t, document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(function() {
                        return URL.revokeObjectURL(r)
                    }, 0), !0)]
            }
        })
    }), function(e, n, x) {
        return t.apply(this, arguments)
    }), r.captureNodeInternal = function(e, t, n) {
        var x, i = this;
        if (!(null != e && e.isValid && e.activeInHierarchy && e.scene && e.parent)) return Promise.resolve(null);
        var r = this.getNodeWorldRect(e);
        if (!r || r.width <= 0 || r.height <= 0) return Promise.resolve(null);
        var v = Math.max(1, Math.round(r.width)),
            p = Math.max(1, Math.round(r.height)),
            m = new __m1.RenderTexture;
        m.reset({
            width: v,
            height: p
        });
        var g = new __m1.Node("NodeCaptureCanvas");
        e.scene.addChild(g), g.setWorldPosition(r.x + .5 * r.width, (x = r.y, x + .5 * r.height), 0);
        var y = g.addComponent(__m1.Canvas);
        y.alignCanvasWithScreen = !1;
        var _ = g.getComponent(__m1.UITransform);
        _.width = v, _.height = p;
        var T = new __m1.Node("NodeCaptureCamera");
        g.addChild(T), T.layer = __m1.Layers.Enum.UI_2D, T.setPosition(0, 0, 1e3);
        var I = T.addComponent(__m1.Camera);
        I.projection = __m1.Camera.ProjectionType.ORTHO, I.orthoHeight = .5 * p, I.near = .1, I.far = 2e3, I.clearFlags = __m1.Camera.ClearFlag.SOLID_COLOR, I.clearColor = new __m1.Color(0, 0, 0, 0), I.visibility = this.CAPTURE_LAYER, I.targetTexture = m, y.cameraComponent = I;
        var A = this.copyRenderTree(e);
        return g.addChild(A), A.setWorldPosition(e.worldPosition), A.setWorldRotation(e.worldRotation), A.setWorldScale(e.worldScale), this.copyMaskGraphics(e, A), new Promise(function(x) {
            var r = function() {
                    T.active = !1, I.targetTexture = null, g.isValid && g.destroy()
                },
                a = function e(a) {
                    var o = null,
                        c = null;
                    try {
                        o = m.readPixels()
                    } catch (e) {
                        c = e
                    }
                    if (c) return r(), m.destroy(), console.error("[NodeCaptureUtil] 读取截图像素失败", c), void x(null);
                    if (!o) {
                        r();
                        var u = new __m1.SpriteFrame;
                        return u.texture = m, void x(i.createCaptureData(u, m, v, p))
                    }
                    if (a < 2 && !i.hasVisiblePixels(o)) __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                        return e(a + 1)
                    });
                    else {
                        if (!i.hasVisiblePixels(o)) {
                            r();
                            var f, l = new __m1.SpriteFrame;
                            return l.texture = m, void x(i.createCaptureData(l, m, v, p))
                        }
                        f = o, r(), __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                            try {
                                var e = t ? i.flipRows(f, v, p) : f,
                                    r = new __m1.ImageAsset;
                                r.reset({
                                    _data: e,
                                    width: v,
                                    height: p,
                                    format: __m1.Texture2D.PixelFormat.RGBA8888,
                                    _compressed: !1
                                });
                                var a = new __m1.Texture2D;
                                a.image = r;
                                var o = new __m1.SpriteFrame;
                                o.texture = a, o.flipUVY = !t, m.destroy(), x(i.createCaptureData(o, null, v, p, a, r, n ? e : void 0))
                            } catch (e) {
                                m.destroy(), console.error("[NodeCaptureUtil] 生成截图纹理失败", e), x(null)
                            }
                        })
                    }
                };
            __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                I.orthoHeight = .5 * p, i.copyMaskGraphics(e, A), __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                    return a(0)
                })
            })
        })
    }, r.createCaptureData = function(e, t, n, x, i, r, a) {
        var o = !1;
        return {
            spriteFrame: e,
            renderTexture: t,
            width: n,
            height: x,
            pixels: a,
            release: function() {
                o || (o = !0, e.destroy(), null == i || i.destroy(), null == r || r.destroy(), null == t || t.destroy())
            }
        }
    }, r.copyRenderTree = function(t) {
        var n = new __m1.Node(t.name);
        n.layer = this.CAPTURE_LAYER, n.active = t.active, n.setPosition(t.position), n.setRotation(t.rotation), n.setScale(t.scale);
        var i = t.getComponent(__m1.UITransform);
        if (i) {
            var r = n.addComponent(__m1.UITransform);
            r.setContentSize(i.contentSize), r.setAnchorPoint(i.anchorPoint)
        }
        var a = t.getComponent(__m1.UIOpacity);
        null != a && a.enabled && (n.addComponent(__m1.UIOpacity).opacity = a.opacity);
        var c = t.getComponent(__m1.Mask);
        if (null != c && c.enabled) {
            var f = n.addComponent(__m1.Mask);
            f.type = c.type, f.segments = c.segments, f.alphaThreshold = c.alphaThreshold, n.getComponent(__m1.Graphics) || n.addComponent(__m1.Graphics), f.inverted = c.inverted
        }
        var l = t.getComponent(__m1.Sprite);
        if (null != l && l.enabled && l.spriteFrame) {
            var d = n.addComponent(__m1.Sprite);
            d.spriteFrame = l.spriteFrame, d.color = l.color.clone(), d.type = l.type, d.fillType = l.fillType, d.fillCenter = l.fillCenter.clone(), d.fillStart = l.fillStart, d.fillRange = l.fillRange, d.trim = l.trim, d.grayscale = l.grayscale, d.sizeMode = __m1.Sprite.SizeMode.CUSTOM, e._(l, __m2.default) || (d.customMaterial = l.customMaterial)
        }
        for (var h, b = __m0.createForOfIteratorHelperLoose(t.children); !(h = b()).done;) {
            var y = h.value;
            y.active && y.isValid && n.addChild(this.copyRenderTree(y))
        }
        return n
    }, r.flipRows = function(e, t, n) {
        for (var x = 4 * t, i = new Uint8Array(e.length), r = 0; r < n; r++) i.set(e.subarray((n - 1 - r) * x, (n - r) * x), r * x);
        return i
    }, r.copyMaskGraphics = function(e, t) {
        var n = this,
            i = e.getComponent(__m1.Mask);
        if (null != i && i.enabled && i.type === __m1.Mask.Type.GRAPHICS_STENCIL) {
            var r, a = e.getComponent(__m1.Graphics),
                o = t.getComponent(__m1.Graphics),
                c = null == a || null == (r = a.impl) ? void 0 : r.paths;
            if (o && null != c && c.length) {
                o.clear();
                for (var u, f = __m0.createForOfIteratorHelperLoose(c); !(u = f()).done;) {
                    var l = u.value,
                        d = l.points;
                    if (null != d && d.length) {
                        o.moveTo(d[0].x, d[0].y);
                        for (var h = 1; h < d.length; h++) o.lineTo(d[h].x, d[h].y);
                        l.closed && o.close()
                    }
                }
                o.fill()
            }
        }
        e.children.filter(function(e) {
            return e.active && e.isValid
        }).forEach(function(e, x) {
            var i = t.children[x];
            i && n.copyMaskGraphics(e, i)
        })
    }, r.getNodeWorldRect = function(e) {
        var t = e.getComponent(__m1.UITransform);
        if (!t) return null;
        var n = t.contentSize,
            x = n.width,
            i = n.height;
        if (x <= 0 || i <= 0) return null;
        var r = t.anchorPoint,
            a = -r.x * x,
            o = (1 - r.x) * x,
            c = -r.y * i,
            f = (1 - r.y) * i;
        e.updateWorldTransform();
        for (var l = e.worldMatrix, d = [new __m1.Vec3(a, c, 0), new __m1.Vec3(o, c, 0), new __m1.Vec3(o, f, 0), new __m1.Vec3(a, f, 0)], h = new __m1.Vec3, b = Number.POSITIVE_INFINITY, v = 1 / 0, p = Number.NEGATIVE_INFINITY, m = Number.NEGATIVE_INFINITY, g = 0; g < d.length; g++) {
            var S = d[g];
            __m1.Vec3.transformMat4(h, S, l), b = Math.min(b, h.x), v = Math.min(v, h.y), p = Math.max(p, h.x), m = Math.max(m, h.y)
        }
        return Number.isFinite(b) && Number.isFinite(v) ? new __m1.Rect(b, v, p - b, m - v) : null
    }, r.hasVisiblePixels = function(e) {
        for (var t = 3; t < e.length; t += 4)
            if (0 !== e[t]) return !0;
        return !1
    }, r
}());
I.CAPTURE_LAYER = 524288, I.captureQueue = Promise.resolve(), void 0
