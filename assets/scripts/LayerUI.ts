// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './platform';
import * as __m3 from './GameApp';
import * as __m4 from './DelegateComponent';
import * as __m5 from './BaseComp';
import * as __m6 from './common';
import * as __m7 from './EventConfig';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LayerUI;
export {
    __exp_LayerUI as LayerUI
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LayerUI":
            __exp_LayerUI = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h;
var b = {
    WLrsf: function(e, t) {
        return e(t)
    }
};
void 0, __export("LayerUI", function(e) {
    function i(t) {
        (n = Reflect.construct(e, [t], this.constructor) || this).ui_nodes = new Map, n.ui_cache = new Map, n.retry_views = new Map;
        var n, x = n.addComponent(__m1.Widget);
        return x.isAlignLeft = x.isAlignRight = x.isAlignTop = x.isAlignBottom = !0, x.left = x.right = x.top = x.bottom = 0, x.alignMode = 2, x.enabled = !0, n
    }
    __m0.inheritsLoose(i, e);
    var o = i.prototype;
    return o.add = function(e, t, n) {
        if (!e.id || !this.ui_nodes.has(e.id)) {
            var x = this.ui_cache.get(e.id);
            null == x && (x = {
                config: e,
                params: {},
                callbacks: {},
                valid: !0
            }), this.ui_nodes.set(e.id, x), x.params = null != t ? t : {}, x.callbacks = null != n ? n : {}, x.valid = !0, this.load(x, e.bundle)
        }
    }, o.load = function(e, t) {
        var i = this;
        if (e.valid && this.ui_nodes.get(e.config.id) === e)
            if (e && e.node) this.showUi(e);
            else {
                var a = e.config.prefab;
                if (!a) {
                    if (!t) return;
                    a = t
                }
                t = t || __m3.GameApp.res.defaultBundleName, __m3.GameApp.res.load(t, a, b.WLrsf(__m0.asyncToGenerator, function(x, o) {
                    var l, b, v, p;
                    return n._(this, function(n) {
                        switch (n.label) {
                            case 0:
                                if (!(e.valid && i.ui_nodes.get(e.config.id) === e)) return [3, 7];
                                if (!x) return [3, 6];
                                if (i.retry_views.has(e.config.id)) return [3, 2];
                                return i.retry_views.set(e.config.id, 3), [4, __m6.sleep(500)];
                            case 1:
                                return [2, (n.sent(), void i.load(e, t))];
                            case 2:
                                if (!((l = i.retry_views.get(e.config.id)) > 0)) return [3, 4];
                                return i.retry_views.set(e.config.id, l - 1), [4, __m6.sleep(500)];
                            case 3:
                                return n.sent(), b = void i.load(e, t), [3, 5];
                            case 4:
                                i.retry_views.delete(e.config.id), i.ui_nodes.delete(e.config.id), i.onHide(e), __m2.platform.trackEvent("error", {
                                    type: "LayerUI_Load",
                                    message: "LayerUI_Load_路径为【" + a + "】的预制加载失败:" + x
                                }), b = void __m3.GameApp.event.emit(__m7.EventMessage.SCENE_LOAD_ERROR, {
                                    uuid: e.config.id,
                                    error: x
                                }), n.label = 5;
                            case 5:
                                return [2, b];
                            case 6:
                                i.retry_views["delete"](e.config.id), v = __m1.instantiate(o), e.node = v, (p = v.addComponent(__m4.DelegateComponent)).vp = e, p.onHide = i.onHide.bind(i), i.showUi(e), n.label = 7;
                            case 7:
                                return [2]
                        }
                    })
                }))
            }
    }, o.onHide = function(e) {
        this.ui_nodes["delete"](e.config.id)
    }, o.showUi = function(e) {
        var t = e.node.getComponent(__m5.BaseComp);
        t && (t.vp = e, t.onShowAnimation()), e.node.getComponent(__m4.DelegateComponent).add(), e.node.parent = this, e.valid = !0
    }, o.remove = function(e, t) {
        var n = void 0;
        void 0 !== t && (n = t);
        var x = this.ui_nodes.get(e);
        if (x) {
            if (!x.node) return x.valid = !1, this.retry_views.delete(e), this.onHide(x), void(null == (i = x.callbacks) || null == i.onLoadCancelled || i.onLoadCancelled());
            void 0 === n && (n = void 0 === x.config.destroy || x.config.destroy), !1 === n && this.ui_cache.set(x.config.id, x);
            var i, r = x.node;
            r && r.isValid && r.getComponent(__m4.DelegateComponent).remove(n)
        }!0 === n && this.removeCache(e)
    }, o.removeCache = function(e) {
        var t = this.ui_cache.get(e);
        t && (this.ui_nodes["delete"](e), this.ui_cache["delete"](e), t.node.destroy())
    }, o.get = function(e) {
        var t = this.ui_nodes.get(e);
        return t ? t.node : null
    }, o.has = function(e) {
        return this.ui_nodes.has(e)
    }, o.isShowView = function() {
        return this.ui_nodes.size > 0
    }, o.clear = function(e, t) {
        var n = this,
            x = null;
        this.ui_nodes.forEach(function(i, r) {
            t && t === i.config.id ? x = i : (n.remove(i.config.id, e), i.valid = !1)
        }), this.ui_nodes.clear(), x && this.ui_nodes.set(x.config.id, x), e && this.ui_cache.forEach(function(e, t) {
            n.removeCache(t)
        })
    }, i
}(__m1.Node)), void 0
