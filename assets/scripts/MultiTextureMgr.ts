// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_getMultiTextureInfo, __exp_getNodePath, __exp_MAX_MULTI_TEXTURE_NUM, __exp_CLOSE_MULTI, __exp_MultiTextureMgr, __exp_g_multiTextureMgr;
export {
    __exp_getMultiTextureInfo as getMultiTextureInfo, __exp_getNodePath as getNodePath, __exp_MAX_MULTI_TEXTURE_NUM as MAX_MULTI_TEXTURE_NUM, __exp_CLOSE_MULTI as CLOSE_MULTI, __exp_MultiTextureMgr as MultiTextureMgr, __exp_g_multiTextureMgr as g_multiTextureMgr
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getMultiTextureInfo":
            __exp_getMultiTextureInfo = v;
            break;
        case "getNodePath":
            __exp_getNodePath = v;
            break;
        case "MAX_MULTI_TEXTURE_NUM":
            __exp_MAX_MULTI_TEXTURE_NUM = v;
            break;
        case "CLOSE_MULTI":
            __exp_CLOSE_MULTI = v;
            break;
        case "MultiTextureMgr":
            __exp_MultiTextureMgr = v;
            break;
        case "g_multiTextureMgr":
            __exp_g_multiTextureMgr = v;
            break;
    }
    return v;
}
var n, x, i;
__export({
    getMultiTextureInfo: o,
    getNodePath: function(e) {
        for (var t = [], n = e; n && t.length < 32;) t.unshift(n.name), n = n.parent;
        return t.join("/")
    }
}), void 0;
var r = __export("MAX_MULTI_TEXTURE_NUM", 8),
    a = (__export("CLOSE_MULTI", !1), __export("MultiTextureMgr", function() {
        function e() {
            this._pools = new Map, this._compPools = new Map, this._overflowComps = new Set, this._activePool = null, this._emptyTexMap = new Map, this._emptyTexData = new Map, this.tAllMultiComp = []
        }
        e.instance = function() {
            return this._instance || (this._instance = new e), this._instance
        };
        var i = e.prototype;
        return i.reset = function() {
            var e = Array.from(new Set([].concat(this.tAllMultiComp, this._overflowComps)));
            this._pools.clear(), this._compPools.clear(), this._activePool = null, this.tAllMultiComp.length = 0, this._overflowComps.clear();
            for (var n = 0; n < e.length; n++) {
                var x = e[n],
                    i = null == x ? void 0 : x.resetMultiTextureState;
                "function" == (void 0 === i ? "undefined" : t._(i)) && i.call(x)
            }
        }, i.full = function() {
            return !!this._activePool && this._activePool.texMap.size >= r
        }, i.fillTexture = function(e, t, n) {
            var x = e.parent || e,
                i = this._pools.get(x);
            i || (i = {
                owner: x,
                texMap: new Map,
                texData: new Map,
                components: []
            }, this._pools.set(x, i)), this._activePool = i;
            var r = this._compPools.get(n);
            r && r !== i && this.delMultiComp(n);
            var a = this.getIdxByTextureInPool(t, i);
            return a < 0 && (a = this.setTexture(t, i)), a >= 0 && !n.bInMultiList && this.addMultiComp(n, i), a
        }, i.setTexture = function(e, t) {
            if (void 0 === t && (t = this._activePool), !t) return -1;
            var n = this.getIdxByTextureInPool(e, t);
            if (n >= 0) return n;
            if (t.texMap.size >= r) return -1;
            for (var x = -1, i = 0; i < r; i++)
                if (!t.texMap.has(i)) {
                    x = i;
                    break
                } if (x < 0) return -1;
            var a = this.getTextureId(e);
            return t.texMap.set(x, e), t.texData.set(a, {
                tex: e,
                ref: 0
            }), this.flushMaterialProperty(t), x
        }, i.delTexture = function(e, t) {
            if (void 0 === t && (t = null), t = t || this.findPoolByTexture(e)) {
                var x = this.getTextureId(e);
                t.texData["delete"](x);
                for (var i, r = __m0.createForOfIteratorHelperLoose(t.texMap); !(i = r()).done;) {
                    var a = i.value,
                        o = a[0],
                        c = a[1];
                    if (c === e || this.getTextureId(c) === x) {
                        t.texMap["delete"](o);
                        break
                    }
                }
                this.flushMaterialProperty(t), this.retryOverflowComponents(t), 0 === t.texMap.size && (this._pools.delete(t.owner), this._activePool === t && (this._activePool = null))
            }
        }, i.addTextureRef = function(e, t) {
            var n = t ? this._compPools.get(t) : this._activePool || this.findPoolByTexture(e),
                x = null == n ? void 0 : n.texData.get(this.getTextureId(e));
            x && x.ref++
        }, i.decTextureRef = function(e, t) {
            if (e) {
                var n = t ? this._compPools.get(t) : this.findPoolByTexture(e),
                    x = null == n ? void 0 : n.texData.get(this.getTextureId(e));
                x && (x.ref = Math.max(0, x.ref - 1), 0 === x.ref && this.delTexture(e, n))
            }
        }, i.addMultiComp = function(e, t) {
            void 0 === t && (t = this._activePool), t && this.isManagedComponent(e) && (e.bInMultiList || (e.bInMultiList = !0, t.components.push(e), this._compPools.set(e, t), this.tAllMultiComp.push(e)))
        }, i.delMultiComp = function(e) {
            if (e.bInMultiList) {
                e.bInMultiList = !1;
                var t = this._compPools.get(e);
                if (t) {
                    var n = t.components.indexOf(e);
                    n >= 0 && t.components.splice(n, 1)
                }
                this._compPools.delete(e);
                var x = this.tAllMultiComp.indexOf(e);
                x >= 0 && this.tAllMultiComp.splice(x, 1)
            }
        }, i.markOverflow = function(e) {
            this._overflowComps.add(e)
        }, i.clearOverflow = function(e) {
            this._overflowComps["delete"](e)
        }, i.flushMaterialProperty = function(e) {
            if (void 0 === e && (e = this._activePool), e)
                for (var t, x = __m0.createForOfIteratorHelperLoose(e.components.slice()); !(t = x()).done;) {
                    var i = t.value;
                    i.isValid && i.enabled && i.node.activeInHierarchy ? this.updateMaterialProperty(i, e) : i.bWaitUpdateMaterial = !0
                }
        }, i.updateMaterialProperty = function(e, t) {
            if (void 0 === t && (t = null), t = t || this._compPools.get(e) || null) {
                var n = e.getRenderMaterial(0);
                if (n) {
                    for (var x = 0; x < r; x++) n.setProperty("texture" + x, this.getTextureByIdx(x, t));
                    e.bClearMaterial = !1, e.bWaitUpdateMaterial = !1, e.bMultiTexFull = t.texMap.size >= r, e.nOldMultiTexCount = t.texMap.size, e.renderData && (e.renderData.material = e.getRenderMaterial(0)), e.markForUpdateRenderData()
                }
            }
        }, i.clearOtherMaterialProperty = function(e) {
            if (!e.bClearMaterial) {
                var t = e.getRenderMaterial(0);
                if (t) {
                    e.bClearMaterial = !0;
                    for (var n = 1; n < r; n++) t.setProperty("texture" + n, null);
                    e.markForUpdateRenderData()
                }
            }
        }, i.getIdxByTexture = function(e) {
            if (this._activePool) {
                var t = this.getIdxByTextureInPool(e, this._activePool);
                if (t >= 0) return t
            }
            for (var x, i = __m0.createForOfIteratorHelperLoose(this._pools.values()); !(x = i()).done;) {
                var r = x.value,
                    a = this.getIdxByTextureInPool(e, r);
                if (a >= 0) return a
            }
            return -1
        }, i.getIdxByTextureInPool = function(e, t) {
            for (var x, i = this.getTextureId(e), r = __m0.createForOfIteratorHelperLoose(t.texMap); !(x = r()).done;) {
                var a = x.value,
                    o = a[0],
                    c = a[1];
                if (c === e || this.getTextureId(c) === i) return o
            }
            return -1
        }, i.getTextureByIdx = function(e, t) {
            var n;
            return void 0 === t && (t = this._activePool), (null == (n = t) ? void 0 : n.texMap.get(e)) || null
        }, i.canAcceptTexture = function(e, t) {
            var n = e.parent || e,
                x = this._pools.get(n);
            return !x || x.texMap.size < r || this.getIdxByTextureInPool(t, x) >= 0
        }, i.getBatchTexture = function(e) {
            var t = this._compPools.get(e);
            if (!t || 0 === t.texMap.size) return null;
            for (var x, i = r, a = null, o = __m0.createForOfIteratorHelperLoose(t.texMap); !(x = o()).done;) {
                var c = x.value,
                    u = c[0],
                    f = c[1];
                u < i && (i = u, a = f)
            }
            return a
        }, i.findPoolByTexture = function(e) {
            for (var t, x = this.getTextureId(e), i = __m0.createForOfIteratorHelperLoose(this._pools.values()); !(t = i()).done;) {
                var r = t.value;
                if (r.texData.has(x)) return r
            }
            return null
        }, i.retryOverflowComponents = function(e) {
            for (var t = 0, n = Array.from(this._overflowComps); t < n.length; t++) {
                var x, i = n[t];
                if (i.isValid && i.enabled && (!i.node || i.node.activeInHierarchy)) {
                    var r = i.getSharedMaterial(0),
                        a = null == (x = i.spriteFrame) ? void 0 : x.texture;
                    r && a && (r.parent || r) === e.owner && this.canAcceptTexture(r, a) && i.refreshMultiTextureMaterial()
                } else this._overflowComps["delete"](i)
            }
        }, i.getTextureId = function(e) {
            return e.getId()
        }, i.isManagedComponent = function(e) {
            return !!e && "function" == t._(e.resetMultiTextureState)
        }, __m0.createClass(e, [{
            key: "texMap",
            get: function() {
                return this._activePool ? this._activePool.texMap : this._emptyTexMap
            }
        }, {
            key: "texData",
            get: function() {
                return this._activePool ? this._activePool.texData : this._emptyTexData
            }
        }, {
            key: "texMapCount",
            get: function() {
                return this._activePool ? this._activePool.texMap.size : 0
            }
        }]), e
    }()));

function o() {
    var e = a.instance();
    console.log("multi sprite count:", e.tAllMultiComp.length), console.log("multi texture count:", e.texMapCount), console.log("multi texture map:", e.texMap), console.log("multi texture data:", e.texData)
}
a._instance = void 0, __export("g_multiTextureMgr", a.instance()), globalThis.getMultiTextureInfo = o, void 0
