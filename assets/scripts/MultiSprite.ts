// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './MultiTextureMgr';
import * as __m3 from './MultiAssembler';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_default;
export {
    __exp_default as
    default
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "default":
            __exp_default = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d;
void 0;
var h, b, v, p, m, g = __m1._decorator.ccclass,
    y = __m1._decorator.menu,
    _ = __m1._decorator.property,
    S = new Set([1024, 1025, 1026]);
__export("default", (h = g("MultiSprite"), b = y("组件/MultiSprite(多纹理Sprite)"), v = _({
    type: __m1.Material
}), h(p = b((__m0.applyDecoratedDescriptor((m = function(t) {
    function n() {
        for (var e, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (e = Reflect.construct(t, x, this.constructor) || this)._textureIdx = -1, e._oldTexture = null, e._oldMaterialOwner = null, e._multiAssembler = null, e._multiAssemblerType = -1, e._multiFillType = -1, e._overflowMaterial = null, e._overflowMaterialOwner = null, e._overflowTexture = null, e._overflowGrayscale = !1, e._overflowSampleFromRT = !1, e._uvEventFrame = null, e.bInitIdx = !1, e.bMultiTexFull = !1, e.nOldMultiTexCount = 0, e.bInMultiList = !1, e.bWaitUpdateMaterial = !1, e.bClearMaterial = !1, e
    }
    __m0.inheritsLoose(n, t);
    var r = n.prototype;
    return r.requestRenderData = function(e) {
        return void 0 === e && (e = 0), __m3.requestMultiRenderData(this, e)
    }, r._flushAssembler = function() {
        var e = this.type,
            t = this.fillType;
        this._multiAssembler && e === this._multiAssemblerType && t === this._multiFillType || (this.destroyRenderData(), this._multiAssembler = new __m3.default(this), this._multiAssemblerType = e, this._multiFillType = t, this._assembler = this._multiAssembler), this.renderData || (this._multiAssembler.createData(this).material = this.getRenderMaterial(0), this.markForUpdateRenderData(), this.spriteFrame && this._multiAssembler.updateUVs(this), this._updateColor()), this.syncSpriteFrameUVEvent()
    }, r._updateBuiltinMaterial = function() {
        return this.customMaterial || t.prototype._updateBuiltinMaterial.call(this)
    }, r.getRenderMaterial = function(e) {
        return 0 === e && this._overflowMaterial ? this._overflowMaterial : t.prototype.getRenderMaterial.call(this, e)
    }, r.onEnable = function() {
        t.prototype.onEnable.call(this), this.syncSpriteFrameUVEvent(), this.refreshMultiTextureMaterial(), this.bWaitUpdateMaterial && __m2.g_multiTextureMgr.updateMaterialProperty(this)
    }, r.onDisable = function() {
        this.detachSpriteFrameUVEvent(), this.releaseManagedTexture(), __m2.g_multiTextureMgr.delMultiComp(this), __m2.g_multiTextureMgr.clearOverflow(this), this.clearOverflowMaterial(), this.textureIdx = -1, this.bWaitUpdateMaterial = !1, this.bMultiTexFull = !1, this.nOldMultiTexCount = 0, this.bClearMaterial = !1, t.prototype.onDisable.call(this)
    }, r.onDestroy = function() {
        this.detachSpriteFrameUVEvent(), this.releaseManagedTexture(), __m2.g_multiTextureMgr.delMultiComp(this), __m2.g_multiTextureMgr.clearOverflow(this), this.clearOverflowMaterial(), this.textureIdx = -1, t.prototype.onDestroy.call(this)
    }, r.resetMultiTextureState = function() {
        this._oldTexture = null, this._oldMaterialOwner = null, this._overflowTexture = null, this._overflowMaterialOwner = null, this.clearOverflowMaterial(), this._textureIdx = -1, this.bInitIdx = !1, this.bMultiTexFull = !1, this.nOldMultiTexCount = 0, this.bInMultiList = !1, this.bWaitUpdateMaterial = !1, this.bClearMaterial = !1
    }, r.syncMultiTextureBatchKey = function() {
        var e = this.renderData,
            t = __m2.g_multiTextureMgr.getBatchTexture(this);
        if (!e || !t) return this.spriteFrame;
        var n = t.getHash();
        return e.textureHash !== n && (e.updateTexture(t), e.updateHash()), t
    }, r._render = function(e) {
        var t = this.syncMultiTextureBatchKey();
        e.commitComp(this, this.renderData, t, this._assembler, null)
    }, r.refreshMultiTextureMaterial = function() {
        var e, t = this.getSharedMaterial(0),
            n = this.spriteFrame ? this.spriteFrame.texture : null,
            x = t ? t.parent || t : null;
        if (this._oldMaterialOwner && this._oldMaterialOwner !== x && this.releaseManagedTexture(), t && this.isMultiTextureMaterial(t) && n) {
            if (this.syncMaterialDefines(n), this._overflowMaterial && this._overflowMaterialOwner === x && this._overflowTexture === n && !__m2.g_multiTextureMgr.canAcceptTexture(t, n)) return this.textureIdx = 0, this.bInitIdx = !1, this.bMultiTexFull = !0, void(this.renderData && (this.renderData.material = this.getRenderMaterial(0)));
            var i = this.bInMultiList && this._oldTexture === n,
                r = __m2.g_multiTextureMgr.fillTexture(t, n, this);
            r < 0 ? (this.releaseManagedTexture(), __m2.g_multiTextureMgr.delMultiComp(this), (r = __m2.g_multiTextureMgr.fillTexture(t, n, this)) < 0 ? (this.textureIdx = 0, this.bInitIdx = !1, this.bMultiTexFull = !0, this._oldMaterialOwner = x, __m2.g_multiTextureMgr.markOverflow(this), this.useOverflowMaterial(t, n)) : (__m2.g_multiTextureMgr.clearOverflow(this), __m2.g_multiTextureMgr.addTextureRef(n, this), this._oldTexture = n, this.textureIdx = r, this.bInitIdx = !0, this._oldMaterialOwner = x, __m2.g_multiTextureMgr.updateMaterialProperty(this))) : (__m2.g_multiTextureMgr.clearOverflow(this), this.clearOverflowMaterial(), this._oldTexture !== n && (this.releaseManagedTexture(), __m2.g_multiTextureMgr.addTextureRef(n, this), this._oldTexture = n), this.textureIdx = r, this.bInitIdx = !0, this._oldMaterialOwner = x, i && this.nOldMultiTexCount === __m2.g_multiTextureMgr.texMapCount && this.bMultiTexFull === __m2.g_multiTextureMgr.full() && !this.bClearMaterial || __m2.g_multiTextureMgr.updateMaterialProperty(this)), this.renderData && (this.renderData.material = this.getRenderMaterial(0))
        } else this.releaseManagedTexture(), __m2.g_multiTextureMgr.delMultiComp(this), this.clearOverflowMaterial(), this.textureIdx = n ? 0 : -1, this.bInitIdx = !1, this._oldMaterialOwner = null, t && n && this.isMultiTextureMaterial(t) && (null == (e = this.getRenderMaterial(0)) || e.setProperty("texture0", n)), this.renderData && (this.renderData.material = this.getRenderMaterial(0))
    }, r.useOverflowMaterial = function(t, n) {
        var x = e._(n, __m1.RenderTexture);
        this._overflowMaterial && this._overflowMaterialOwner === t && this._overflowTexture === n && this._overflowGrayscale === this.grayscale && this._overflowSampleFromRT === x || (this.clearOverflowMaterial(), this._overflowMaterial = new __m1.Material, this._overflowMaterial.copy(t, {
            defines: {
                IS_GRAY: this.grayscale,
                SAMPLE_FROM_RT: x,
                CC_USE_EMBEDDED_ALPHA: this.isEmbeddedAlphaTexture(n)
            }
        }), this._overflowMaterialOwner = t, this._overflowGrayscale = this.grayscale, this._overflowSampleFromRT = x), this._overflowTexture = n, this._overflowMaterial.setProperty("texture0", n), __m2.g_multiTextureMgr.markOverflow(this), this.markForUpdateRenderData()
    }, r.clearOverflowMaterial = function() {
        this._overflowMaterial && (this._overflowMaterial.destroy(), this._overflowMaterial = null), this._overflowMaterialOwner = null, this._overflowTexture = null, this._overflowGrayscale = !1, this._overflowSampleFromRT = !1, __m2.g_multiTextureMgr.clearOverflow(this)
    }, r.isMultiTextureMaterial = function(e) {
        return !!this.multiTextureMaterial || ((e.name || "") + " " + (e.effectName || "")).toLowerCase().indexOf("multitexture") >= 0
    }, r.releaseManagedTexture = function() {
        this._oldTexture && (__m2.g_multiTextureMgr.decTextureRef(this._oldTexture, this), this._oldTexture = null), this.bInitIdx = !1, this._oldMaterialOwner = null
    }, r.syncMaterialDefines = function(t) {
        var n = this.getMaterialInstance(0) || this.getRenderMaterial(0);
        n && n.recompileShaders && n.recompileShaders({
            IS_GRAY: this.grayscale,
            SAMPLE_FROM_RT: e._(t, __m1.RenderTexture),
            CC_USE_EMBEDDED_ALPHA: this.isEmbeddedAlphaTexture(t)
        })
    }, r.isEmbeddedAlphaTexture = function(e) {
        return S.has(null == e || null == e.getPixelFormat ? void 0 : e.getPixelFormat())
    }, r.syncSpriteFrameUVEvent = function() {
        var e, t = this.spriteFrame,
            n = this._updateUVs,
            x = (null == (e = __m1.Sprite.EventType) ? void 0 : e.UV_UPDATED) || "uv_updated";
        this._uvEventFrame && this._uvEventFrame.off(x, n, this), t && t.off(x, n, this), this._uvEventFrame = null, this.enabled && this.node.activeInHierarchy && t && this.type === __m1.Sprite.Type.SLICED && (t.on(x, n, this), this._uvEventFrame = t)
    }, r.detachSpriteFrameUVEvent = function() {
        var e, t = this._uvEventFrame,
            n = this._updateUVs,
            x = (null == (e = __m1.Sprite.EventType) ? void 0 : e.UV_UPDATED) || "uv_updated";
        t && t.off(x, n, this), this._uvEventFrame = null
    }, __m0.createClass(n, [{
        key: "multiTextureMaterial",
        get: function() {
            return this.customMaterial
        },
        set: function(e) {
            this.customMaterial = e
        }
    }, {
        key: "textureIdx",
        get: function() {
            return this._textureIdx
        },
        set: function(e) {
            this._textureIdx !== e && (this._textureIdx = e, this.markForUpdateRenderData())
        }
    }]), n
}(__m1.Sprite)).prototype, "multiTextureMaterial", [v], Object.getOwnPropertyDescriptor(m.prototype, "multiTextureMaterial"), m.prototype), p = m)) || p) || p)), void 0
