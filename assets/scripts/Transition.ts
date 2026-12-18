// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './PackageBranding';
import * as __m4 from './UIUtil';
import * as __m5 from './SoundConfig';
let __exp_Transition;
export {
    __exp_Transition as Transition
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Transition":
            __exp_Transition = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
void 0;
var S, w, k = __m1._decorator.ccclass,
    T = __m1._decorator.property;
__export("Transition", k("Transition")((w = __m0.applyDecoratedDescriptor((S = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "feather", w, __m0.assertThisInitialized(t)), t._maskTransform = null, t._imageTransform = null, t._imageSprite = null, t._renderers = [], t._params = new __m1.Vec4, t._radiusState = {
            value: 0
        }, t
    }
    __m0.inheritsLoose(t, e);
    var a = t.prototype;
    return a.onLoad = function() {
        for (var e = __m4.uiUtil.fixScreenWidth(this.node), t = __m4.uiUtil.fullScreenByScale(this.node, "ndMask/imgBg", e.contentSize), n = __m3.showPackageBranding(__m4.uiUtil.getNode(this.node, "ndMask/imgBg")), x = 0; x < n.length; x++) n[x].setScale(1 / t, 1 / t);
        var i = __m4.uiUtil.getNode(this.node, "ndMask/imgBg"),
            r = __m4.uiUtil.getNode(this.node, "ndMask");
        this._maskTransform = (null == r ? void 0 : r.getComponent(__m1.UITransform)) || null, this._imageTransform = (null == i ? void 0 : i.getComponent(__m1.UITransform)) || null, this._imageSprite = (null == i ? void 0 : i.getComponent(__m1.Sprite)) || null, this.ensureRenderers(), this.updateMaterialParams(0)
    }, a.onEnable = function() {
        this.ensureRenderers(), this.updateMaterialParams(this._radiusState.value)
    }, a.show = function(e) {
        if (e) this.node.active = !0, this.setRadius(0, this._maskTransform);
        else {
            var t = __m1.view.getVisibleSize().height + 700;
            this.setRadius(this.radiusFromMaskWidth(t), this._maskTransform)
        }
    }, a.play = function(e, t) {
        var n = {
                JuuXZ: function(e, t) {
                    return e == t
                }
            },
            x = this;
        this.node.active = !0;
        var i = __m1.view.getVisibleSize().height + 700,
            r = e ? this.radiusFromMaskWidth(i) : 0;
        __m1.Tween.stopAllByTarget(this._radiusState), __m1.tween(this._radiusState).call(function() {
            e && x.scheduleOnce(function() {
                __m2.GameApp.audio.playEffect(__m5.Sound.appearingVoice)
            })
        }).to(e ? 1 : .5, {
            value: r
        }, {
            easing: "quadInOut",
            onUpdate: function() {
                return x.setRadius(x._radiusState.value, x._maskTransform)
            }
        }).call(function() {
            n.JuuXZ(null, t) || t(), x.node.active = !1
        }).start()
    }, a.setRadius = function(e, t) {
        this._radiusState.value = Math.max(0, e);
        var n, x, i = (null == (n = this._imageTransform) ? void 0 : n.height) || 1560,
            r = (null == (x = __m4.uiUtil.getNode(this.node, "ndMask/imgBg")) ? void 0 : x.scale.y) || 1,
            a = this.maskWidthFromRadius(this._radiusState.value, i, r);
        null == t || t.setContentSize(a, a), this.updateMaterialParams(this._radiusState.value)
    }, a.updateMaterialParams = function(e) {
        var t = this.ensureRenderers();
        if (t.length && this._imageTransform) {
            var n, x = this._imageTransform.height || 1560,
                i = this._imageTransform.convertToWorldSpaceAR(__m1.Vec3.ZERO),
                a = this._imageTransform.convertToWorldSpaceAR(new __m1.Vec3(0, x, 0)),
                o = __m1.Vec3.distance(i, a);
            this._params.set(e * o, Math.max(1e-4, this.feather * o), i.x, i.y);
            for (var c, u = __m0.createForOfIteratorHelperLoose(t); !(c = u()).done;) null == (n = c.value.getMaterialInstance(0)) || n.setProperty("transitionParams", this._params)
        }
    }, a.ensureRenderers = function() {
        if (!this._imageSprite) {
            var e = __m4.uiUtil.getNode(this.node, "ndMask/imgBg");
            this._imageSprite = (null == e ? void 0 : e.getComponent(__m1.Sprite)) || null
        }
        if (this._renderers.length || !this._imageSprite) return this._renderers;
        var t = this._imageSprite.customMaterial;
        this._renderers = this._imageSprite.node.getComponentsInChildren(__m1.UIRenderer);
        for (var n, x = __m0.createForOfIteratorHelperLoose(this._renderers); !(n = x()).done;) {
            var i = n.value;
            t && (i.customMaterial = t)
        }
        return this._renderers
    }, a.radiusFromMaskWidth = function(e) {
        var t, n;
        return e / (((null == (t = this._imageTransform) ? void 0 : t.height) || 1560) * ((null == (n = __m4.uiUtil.getNode(this.node, "ndMask/imgBg")) ? void 0 : n.scale.y) || 1)) * .5
    }, a.maskWidthFromRadius = function(e, t, n) {
        return e * t * n * 2
    }, t
}(__m1.Component)).prototype, "feather", [T], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .05
    }
}), S)) || S), void 0
