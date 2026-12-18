// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './GameApp';
import * as __m4 from './AlbumModel';
import * as __m5 from './TouchBlockManager';
import * as __m6 from './Config';
import * as __m7 from './GameUIConfig';
import * as __m8 from './SoundConfig';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_PhotoPopup;
export {
    __exp_PhotoPopup as PhotoPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "PhotoPopup":
            __exp_PhotoPopup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L;
void 0;
var E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y = __m1._decorator.ccclass,
    Z = __m1._decorator.property;
__export("PhotoPopup", (E = Y("PhotoPopup"), M = Z(__m1.Node), O = Z(__m1.Label), N = Z(__m1.Sprite), R = Z(__m1.Button), D = Z(__m1.Node), B = Z(__m1.Label), U = Z(__m1.Sprite), F = Z(__m1.Button), E((V = __m0.applyDecoratedDescriptor((G = function(e) {
    function t() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "contentRoot", V, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "themeLabel", j, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "photoSprite", H, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "closeButton", z, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "acquisitionRoot", W, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "acquisitionTheme", q, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "acquisitionPhoto", J, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "confirmButton", K, __m0.assertThisInitialized(t)), t.content = void 0, t.closing = !1, t.disposed = !1, t.frame = null, t.entering = !1, t.photoReady = !1, t.releasePhotoWait = null, t.sourcePhoto = null, t.sourceActive = !0, t.entrancePhoto = null, t.entranceTarget = null, t.infoOpacities = [], t.entranceTweens = [], t.maskFade = {
            opacity: 0
        }, t.maskDefaultOpacity = 255, t.setMaskOpacity = null, t
    }
    __m0.inheritsLoose(t, e);
    var c, u = t.prototype;
    return u.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), __m3.GameApp.audio.playEffect(__m8.Sound.pickupPhoto);
        var n = !0 === this.vp.params.acquisition;
        this.contentRoot.active = !n, this.acquisitionRoot.active = n, this.content = n ? this.acquisitionRoot : this.contentRoot, (n ? this.confirmButton : this.closeButton).node.on(__m1.Button.EventType.CLICK, function() {
            t.entering || (__m3.GameApp.audio.playEffect(__m8.Sound.clickButton), t.close())
        }), n || this.node.on(__m1.Node.EventType.TOUCH_END, function() {
            return t.close()
        }), this.fitToScreen(), n && this.prepareAcquisitionEntrance(this.vp.params.sourcePhoto), __m1.view.on("canvas-resize", this.fitToScreen, this), this.showPhoto().then(function() {
            t.photoReady = !0, t.tryStartAcquisitionEntrance()
        })
    }, u.prepareAcquisitionEntrance = function(e) {
        var t = this;
        if (__m1.isValid(e, !0)) {
            var n = this.acquisitionPhoto.node.parent,
                x = e.getComponent(__m1.UITransform),
                i = n.getComponent(__m1.UITransform),
                r = n.parent.getComponent(__m1.UITransform);
            if (!(!x || !i || !r || x.width <= 0 || x.height <= 0)) {
                this.entrancePhoto = n, this.entranceTarget = {
                    position: n.position.clone(),
                    scale: n.scale.clone(),
                    angle: n.angle
                };
                var a = (.5 - x.anchorX) * x.width,
                    o = (.5 - x.anchorY) * x.height,
                    c = function(e, t) {
                        return r.convertToNodeSpaceAR(x.convertToWorldSpaceAR(new __m1.Vec3(e, t, 0)))
                    },
                    u = c(a, o),
                    f = c(a + x.width / 2, o),
                    l = c(a, o + x.height / 2),
                    d = f.x - u.x,
                    h = f.y - u.y,
                    b = l.x - u.x,
                    y = l.y - u.y,
                    _ = 2 * Math.hypot(d, h) / i.width,
                    S = 2 * Math.hypot(b, y) / i.height * (d * y - h * b < 0 ? -1 : 1),
                    w = Math.atan2(h, d),
                    k = (.5 - i.anchorX) * i.width * _,
                    T = (.5 - i.anchorY) * i.height * S;
                n.setPosition(u.x - k * Math.cos(w) + T * Math.sin(w), u.y - k * Math.sin(w) - T * Math.cos(w), n.position.z), n.setScale(_, S, this.entranceTarget.scale.z), n.angle = 180 * w / Math.PI, n.active = !1, this.sourcePhoto = e, this.sourceActive = e.active, this.entering = !0, this.confirmButton.interactable = !1;
                var I = __m5.touchBlockManager.acquireBlock("正在加载相片"),
                    P = setTimeout(function() {
                        return t.tryStartAcquisitionEntrance(!0)
                    }, 2e4);
                this.releasePhotoWait = function() {
                    clearTimeout(P), I(), t.releasePhotoWait = null
                };
                var C = this.acquisitionRoot.children.filter(function(e) {
                    return e !== n
                }).concat(n.children.filter(function(e) {
                    return e !== t.acquisitionPhoto.node
                }));
                this.infoOpacities = C.map(function(e) {
                    var t = e.getComponent(__m1.UIOpacity) || e.addComponent(__m1.UIOpacity),
                        n = t.opacity;
                    return t.opacity = 0, {
                        component: t,
                        opacity: n
                    }
                }), this.vp.maskOpacity = 0, this.vp.onMaskReady = function(e, n) {
                    t.maskDefaultOpacity = e, t.setMaskOpacity = n, t.tryStartAcquisitionEntrance()
                }
            }
        }
    }, u.tryStartAcquisitionEntrance = function(e) {
        var t, n = this;
        if (void 0 === e && (e = !1), !this.disposed && !this.closing && this.entering && !this.entranceTweens.length && (e || this.photoReady && this.setMaskOpacity)) {
            this.setMaskOpacity || (this.vp.maskOpacity = void 0), null == (t = this.releasePhotoWait) || t.call(this);
            var x = this.entrancePhoto;
            x.active = !0, __m1.isValid(this.sourcePhoto, !0) && (this.sourcePhoto.active = !1), this.entranceTweens.push(__m1.tween(this.maskFade).to(.8, {
                opacity: this.maskDefaultOpacity
            }, {
                easing: "quadInOut",
                onUpdate: function() {
                    return null == n.setMaskOpacity ? void 0 : n.setMaskOpacity(n.maskFade.opacity)
                }
            }).call(function() {
                return null == n.setMaskOpacity ? void 0 : n.setMaskOpacity()
            }).start()), this.entranceTweens.push(__m1.tween(x).to(.8, this.entranceTarget, {
                easing: "quadInOut"
            }).call(function() {
                for (var e, t = __m0.createForOfIteratorHelperLoose(n.infoOpacities); !(e = t()).done;) {
                    var x = e.value,
                        i = x.component,
                        r = x.opacity;
                    n.entranceTweens.push(__m1.tween(i).delay(.1).to(.35, {
                        opacity: r
                    }, {
                        easing: "quadOut"
                    }).start())
                }
            }).delay(.1 + .35).call(function() {
                n.entering = !1, n.confirmButton.interactable = !0
            }).start())
        }
    }, u.showPhoto = (c = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, c;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    e = this.vp.params.level, t = "texture/album/photo_reference", x = "记忆相册", n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, __m4.albumModel.loadPhotos()];
                case 2:
                    return n.sent(), (i = __m4.albumModel.getPhoto(e)) && (t = i.image, x = i.themeName), [3, 4];
                case 3:
                    return r = n.sent(), console.warn("[PhotoPopup] 相册配置加载失败，使用默认相片", r), [3, 4];
                case 4:
                    if (!(!this.disposed && !this.closing) || (((a = !0 === this.vp.params.acquisition) ? this.acquisitionTheme : this.themeLabel).string = x, !t)) return [3, 8];
                    n.label = 5;
                case 5:
                    return n.trys.push([5, 7, , 8]), [4, __m3.GameApp.res.loadAsync(__m6.Bundle.ASSETS_LEVEL, t + "/spriteFrame", __m1.SpriteFrame)];
                case 6:
                    if (o = n.sent(), this.disposed || this.closing || !o) return [2];
                    return o.addRef(), this.frame = o, (a ? this.acquisitionPhoto : this.photoSprite).spriteFrame = o, [3, 8];
                case 7:
                    return c = n.sent(), this.disposed || this.closing || console.warn("[PhotoPopup] 相片加载失败", c), [3, 8];
                case 8:
                    return [2]
            }
        })
    }), function() {
        return c.apply(this, arguments)
    }), u.fitToScreen = function() {
        var e = __m1.view.getVisibleSize(),
            t = this.content.getComponent(__m1.UITransform),
            n = Math.min(1, (e.width - 48) / t.width, (e.height - 96) / t.height);
        this.content.setScale(n, n, 1)
    }, u.close = function() {
        if (!this.closing) {
            this.closing = !0;
            var e = this.vp.params.onClosed;
            __m3.GameApp.Layer.remove(__m7.ViewName.PhotoPopup, !0), null == e || e()
        }
    }, u.onDestroy = function() {
        this.disposed = !0, null == (t = this.releasePhotoWait) || t.call(this);
        for (var t, n, x, i, r = __m0.createForOfIteratorHelperLoose(this.entranceTweens); !(i = r()).done;) i.value.stop();
        this.entranceTweens = [], null == (n = this.setMaskOpacity) || n.call(this), this.setMaskOpacity = null, __m1.isValid(this.sourcePhoto, !0) && (this.sourcePhoto.active = this.sourceActive), this.closing || null == (x = this.vp) || null == (x = x.params) || null == x.onCancelled || x.onCancelled();
        var o = this.frame;
        this.frame = null, o && __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return o.decRef()
        }), __m1.view.off("canvas-resize", this.fitToScreen, this), e.prototype.onDestroy.call(this)
    }, t
}(__m2.BaseComp)).prototype, "contentRoot", [M], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), j = __m0.applyDecoratedDescriptor(G.prototype, "themeLabel", [O], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), H = __m0.applyDecoratedDescriptor(G.prototype, "photoSprite", [N], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), z = __m0.applyDecoratedDescriptor(G.prototype, "closeButton", [R], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), W = __m0.applyDecoratedDescriptor(G.prototype, "acquisitionRoot", [D], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), q = __m0.applyDecoratedDescriptor(G.prototype, "acquisitionTheme", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), J = __m0.applyDecoratedDescriptor(G.prototype, "acquisitionPhoto", [U], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), K = __m0.applyDecoratedDescriptor(G.prototype, "confirmButton", [F], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), G)) || G)), void 0
