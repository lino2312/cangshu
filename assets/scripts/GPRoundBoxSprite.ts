// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GPRoundBoxAssembler';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_GPRoundBoxSprite;
export {
    __exp_GPRoundBoxSprite as GPRoundBoxSprite
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GPRoundBoxSprite":
            __exp_GPRoundBoxSprite = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
void 0;
var S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee = __m1._decorator.ccclass,
    et = __m1._decorator.property,
    en = __m1._decorator.type;
__export("GPRoundBoxSprite", (S = ee("GPRoundBoxSprite"), w = et({
    serializable: !0
}), k = en(__m1.Sprite.SizeMode), T = et({
    serializable: !0
}), I = et({
    type: __m1.CCBoolean
}), A = et({
    serializable: !0
}), P = en(__m1.SpriteAtlas), C = et({
    type: __m1.CCInteger,
    serializable: !0
}), L = et({
    type: __m1.CCInteger,
    serializable: !0,
    min: 1
}), E = et({
    type: __m1.CCFloat,
    serializable: !0
}), M = et({
    type: __m1.CCFloat,
    serializable: !0,
    min: 0
}), O = et({
    serializable: !0
}), N = en(__m1.SpriteFrame), R = et({
    serializable: !0
}), D = et({
    serializable: !0
}), B = et({
    serializable: !0
}), U = et({
    serializable: !0
}), F = et({
    serializable: !0
}), G = et({
    serializable: !0
}), V = et({
    serializable: !0
}), j = et({
    serializable: !0
}), S((z = __m0.applyDecoratedDescriptor((H = function(t) {
    function n() {
        for (var e, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return e = Reflect.construct(t, x, this.constructor) || this, __m0.initializerDefineProperty(e, "_sizeMode", z, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_useGrayscale", W, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_atlas", q, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_segments", J, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_radius", K, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_spriteFrame", Y, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_leftTop", Z, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_rightTop", X, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_leftBottom", Q, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "_rightBottom", $, __m0.assertThisInitialized(e)), e
    }
    __m0.inheritsLoose(n, t);
    var u = n.prototype;
    return u.onLoad = function() {
        this._flushAssembler()
    }, u.__preload = function() {
        this.changeMaterialForDefine(), t.prototype.__preload.call(this)
    }, u.onEnable = function() {
        t.prototype.onEnable.call(this), this._activateMaterial(), this._spriteFrame && this._updateUVs()
    }, u.onDestroy = function() {
        t.prototype.onDestroy.call(this)
    }, u.changeSpriteFrameFromAtlas = function(e) {
        if (this._atlas) {
            var t = this._atlas.getSpriteFrame(e);
            this.spriteFrame = t
        }
    }, u.changeMaterialForDefine = function() {
        var t, n = this._instanceMaterialType;
        this._spriteFrame && (t = this._spriteFrame.texture);
        var x = !1;
        if (e._(t, __m1.cclegacy.TextureBase)) {
            var i = t.getPixelFormat();
            x = i === __m1.cclegacy.TextureBase.PixelFormat.RGBA_ETC1 || i === __m1.cclegacy.TextureBase.PixelFormat.RGB_A_PVRTC_4BPPV1 || i === __m1.cclegacy.TextureBase.PixelFormat.RGB_A_PVRTC_2BPPV1
        }
        x && this.grayscale ? this._instanceMaterialType = __m1.InstanceMaterialType.USE_ALPHA_SEPARATED_AND_GRAY : x ? this._instanceMaterialType = __m1.InstanceMaterialType.USE_ALPHA_SEPARATED : this.grayscale ? this._instanceMaterialType = __m1.InstanceMaterialType.GRAYSCALE : this._instanceMaterialType = __m1.InstanceMaterialType.ADD_COLOR_AND_TEXTURE, n !== this._instanceMaterialType && this.updateMaterial()
    }, u._updateBuiltinMaterial = function() {
        var n = t.prototype._updateBuiltinMaterial.call(this);
        if (this.spriteFrame && e._(this.spriteFrame.texture, __m1.RenderTexture)) {
            var x = __m0.extends({
                    SAMPLE_FROM_RT: !0
                }, n.passes[0].defines),
                i = new __m1.Material;
            i.initialize({
                effectAsset: n.effectAsset,
                defines: x
            }), n = i
        }
        return n
    }, u._render = function(e) {
        e.commitComp(this, this.renderData, this._spriteFrame, this._assembler, null)
    }, u._canRender = function() {
        if (!t.prototype._canRender.call(this)) return !1;
        var e = this._spriteFrame;
        return !(!e || !e.texture)
    }, u.resetAssembler = function() {
        this._assembler = null, this._flushAssembler()
    }, u._flushAssembler = function() {
        var e = __m2.GPRoundBoxAssembler;
        this._assembler !== e && (this.destroyRenderData(), this._assembler = e), this._renderData || this._assembler && this._assembler.createData && (this._renderData = this._assembler.createData(this), this._renderData.material = this.getRenderMaterial(0), this.markForUpdateRenderData(), this.spriteFrame && this._assembler && this._assembler.updateRenderData && this._assembler.updateRenderData(this), this._updateColor())
    }, u._applySpriteSize = function() {
        if (this._spriteFrame) {
            if (__m1.Sprite.SizeMode.RAW === this._sizeMode) {
                var e = this._spriteFrame.originalSize;
                this.node._uiProps.uiTransformComp.setContentSize(e)
            } else if (__m1.Sprite.SizeMode.TRIMMED === this._sizeMode) {
                var t = this._spriteFrame.rect;
                this.node._uiProps.uiTransformComp.setContentSize(t.width, t.height)
            }
            this.markForUpdateRenderData(!0), this.spriteFrame && this._assembler && this._assembler.updateRenderData && this._assembler.updateRenderData(this)
        }
    }, u._resized = function() {}, u._activateMaterial = function() {
        var e = this._spriteFrame,
            t = this.getRenderMaterial(0);
        e && t && this.markForUpdateRenderData(), this.renderData && (this.renderData.material = t)
    }, u._updateUVs = function() {
        this._assembler && this._assembler.updateUVs(this)
    }, u._applySpriteFrame = function(e) {
        var t = this._spriteFrame,
            n = !1;
        t && (e && e.texture === t.texture || (n = !0), n && (this.renderData && (this.renderData.textureDirty = !0), this.changeMaterialForDefine()), this._applySpriteSize())
    }, __m0.createClass(n, [{
        key: "sizeMode",
        get: function() {
            return this._sizeMode
        },
        set: function(e) {
            this._sizeMode !== e && (this._sizeMode = e, e !== __m1.Sprite.SizeMode.CUSTOM && this._applySpriteSize())
        }
    }, {
        key: "grayscale",
        get: function() {
            return this._useGrayscale
        },
        set: function(e) {
            this._useGrayscale !== e && (this._useGrayscale = e, this.changeMaterialForDefine(), this.updateMaterial())
        }
    }, {
        key: "spriteAtlas",
        get: function() {
            return this._atlas
        },
        set: function(e) {
            this._atlas !== e && (this._atlas = e)
        }
    }, {
        key: "segments",
        get: function() {
            return this._segments
        },
        set: function(e) {
            this._segments = e, this._renderData = null, this._flushAssembler()
        }
    }, {
        key: "radius",
        get: function() {
            return this._radius
        },
        set: function(e) {
            this._radius = e, this._updateUVs(), this.markForUpdateRenderData(!0)
        }
    }, {
        key: "spriteFrame",
        get: function() {
            return this._spriteFrame
        },
        set: function(e) {
            if (this._spriteFrame !== e) {
                var t = this._spriteFrame;
                this._spriteFrame = e, this.markForUpdateRenderData(), this._applySpriteFrame(t)
            }
        }
    }, {
        key: "leftTop",
        get: function() {
            return this._leftTop
        },
        set: function(e) {
            this._leftTop = e, this.resetAssembler()
        }
    }, {
        key: "rightTop",
        get: function() {
            return this._rightTop
        },
        set: function(e) {
            this._rightTop = e, this.resetAssembler()
        }
    }, {
        key: "leftBottom",
        get: function() {
            return this._leftBottom
        },
        set: function(e) {
            this._leftBottom = e, this.resetAssembler()
        }
    }, {
        key: "rightBottom",
        get: function() {
            return this._rightBottom
        },
        set: function(e) {
            this._rightBottom = e, this.resetAssembler()
        }
    }]), n
}(__m1.UIRenderer)).prototype, "_sizeMode", [w], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return __m1.Sprite.SizeMode.TRIMMED
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "sizeMode", [k], Object.getOwnPropertyDescriptor(H.prototype, "sizeMode"), H.prototype), W = __m0.applyDecoratedDescriptor(H.prototype, "_useGrayscale", [T], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "grayscale", [I], Object.getOwnPropertyDescriptor(H.prototype, "grayscale"), H.prototype), q = __m0.applyDecoratedDescriptor(H.prototype, "_atlas", [A], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "spriteAtlas", [P], Object.getOwnPropertyDescriptor(H.prototype, "spriteAtlas"), H.prototype), J = __m0.applyDecoratedDescriptor(H.prototype, "_segments", [C], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 10
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "segments", [L], Object.getOwnPropertyDescriptor(H.prototype, "segments"), H.prototype), K = __m0.applyDecoratedDescriptor(H.prototype, "_radius", [E], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 20
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "radius", [M], Object.getOwnPropertyDescriptor(H.prototype, "radius"), H.prototype), Y = __m0.applyDecoratedDescriptor(H.prototype, "_spriteFrame", [O], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "spriteFrame", [N], Object.getOwnPropertyDescriptor(H.prototype, "spriteFrame"), H.prototype), Z = __m0.applyDecoratedDescriptor(H.prototype, "_leftTop", [R], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "leftTop", [D], Object.getOwnPropertyDescriptor(H.prototype, "leftTop"), H.prototype), X = __m0.applyDecoratedDescriptor(H.prototype, "_rightTop", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "rightTop", [U], Object.getOwnPropertyDescriptor(H.prototype, "rightTop"), H.prototype), Q = __m0.applyDecoratedDescriptor(H.prototype, "_leftBottom", [F], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "leftBottom", [G], Object.getOwnPropertyDescriptor(H.prototype, "leftBottom"), H.prototype), $ = __m0.applyDecoratedDescriptor(H.prototype, "_rightBottom", [V], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), __m0.applyDecoratedDescriptor(H.prototype, "rightBottom", [j], Object.getOwnPropertyDescriptor(H.prototype, "rightBottom"), H.prototype), H)) || H)), void 0
