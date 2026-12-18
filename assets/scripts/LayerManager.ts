// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './LayerUI';
import * as __m3 from './LayerPopUp';
import * as __m4 from './LayerDialog';
import * as __m5 from './LayerNotify';
import * as __m6 from './DelegateComponent';
import * as __m7 from './GameApp';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_LayerType, __exp_LayerManager;
export {
    __exp_LayerType as LayerType, __exp_LayerManager as LayerManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LayerType":
            __exp_LayerType = v;
            break;
        case "LayerManager":
            __exp_LayerManager = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b;
void 0;
var v, p = __export("LayerType", ((v = {}).GameApp = "LayerGame", v.UI = "LayerUI", v.loadingUI = "loadingUI", v.PopUp = "LayerPopUp", v.Dialog = "LayerDialog", v.animation = "LayerAnimation", v.System = "LayerSystem", v.Notify = "LayerNotify", v.Guide = "LayerGuide", v.Top = "LayerTop", v));
__export("LayerManager", function() {
    var t, i = v.prototype;

    function v(e) {
        this.root = void 0, this.camera = void 0, this.game = void 0, this.guide = void 0, this.animation = void 0, this.Top = void 0, this.ui = void 0, this.loading = void 0, this.popup = void 0, this.dialog = void 0, this.system = void 0, this.notify = void 0, this.configs = {}, this.root = e, this.camera = this.root.parent.getComponentInChildren(__m1.Camera), this.game = this.create_node(p.GameApp), this.ui = new __m2.LayerUI(p.UI), this.loading = new __m2.LayerUI(p.loadingUI), this.popup = new __m3.LayerPopUp(p.PopUp), this.dialog = new __m4.LayerDialog(p.Dialog), this.system = new __m4.LayerDialog(p.System), this.notify = new __m5.LayerNotify(p.Notify), this.animation = this.create_node(p.animation), this.guide = this.create_node(p.Guide), this.Top = this.create_node(p.Top), e.addChild(this.game), e.addChild(this.ui), e.addChild(this.loading), e.addChild(this.popup), e.addChild(this.dialog), e.addChild(this.animation), e.addChild(this.system), e.addChild(this.notify), e.addChild(this.guide), e.addChild(this.Top)
    }
    return i.init = function(e) {
        this.configs = e
    }, i.toast = function(e, t) {
        void 0 === t && (t = !1), this.notify.toast(e, t)
    }, i.toastSprite = function(e, t) {
        void 0 === t && (t = !1), this.notify.toast(e, t, !0)
    }, i.beginWait = function(e) {
        return this.notify.beginWait(e)
    }, i.waitOpen = function(e) {
        this.notify.waitOpen(!1, e)
    }, i.waitClose = function() {
        this.notify.waitClose()
    }, i.setConfig = function(e, t) {
        this.configs[e] = t
    }, i.getConfig = function(e) {
        return this.configs[e]
    }, i.open = function(e, t, n) {
        void 0 === t && (t = null);
        var x = this.configs[e];
        if (null != x) switch (x.id = e, this.applyDefaultStartAnimation(x), x.layer) {
            case p.UI:
                this.ui.add(x, t, n);
                break;
            case p.loadingUI:
                this.loading.add(x, t, n);
                break;
            case p.PopUp:
                this.popup.add(x, t, n);
                break;
            case p.Dialog:
                this.dialog.add(x, t, n);
                break;
            case p.System:
                this.system.add(x, t, n)
        }
    }, i.applyDefaultStartAnimation = function(e) {
        void 0 === e.startAn && (e.startAn = e.layer === p.PopUp || e.layer === p.Dialog)
    }, i.openAsync = (t = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            return x = this, [2, (void 0 === t && (t = null), new Promise(function(n, i) {
                x.open(e, t, {
                    onAdded: function(e, t) {
                        n(e)
                    }
                })
            }))]
        })
    }), function(e, n) {
        return t.apply(this, arguments)
    }), i.replace = function(e, t, n) {
        void 0 === n && (n = null), this.open(t, n), this.remove(e)
    }, i.replaceAsync = function(e, t, i) {
        var r = this;
        return void 0 === i && (i = null), new Promise(__m0.asyncToGenerator(function(x, a) {
            var o;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return [4, r.openAsync(t, i)];
                    case 1:
                        return o = n.sent(), r.remove(e), x(o), [2]
                }
            })
        }))
    }, i.has = function(e) {
        var t = this.configs[e];
        if (null == t) return !1;
        t.id = e;
        var n = !1;
        switch (t.layer) {
            case p.UI:
                n = this.ui.has(t.id);
                break;
            case p.PopUp:
                n = this.popup.has(t.id);
                break;
            case p.Dialog:
                n = this.dialog.has(t.id);
                break;
            case p.System:
                n = this.system.has(t.id)
        }
        return n
    }, i.get = function(e) {
        var t = this.configs[e];
        if (null == t) return null;
        t.id = e;
        var n = null;
        switch (t.layer) {
            case p.UI:
                n = this.ui.get(t.id);
                break;
            case p.PopUp:
                n = this.popup.get(t.id);
                break;
            case p.Dialog:
                n = this.dialog.get(t.id);
                break;
            case p.System:
                n = this.system.get(t.id)
        }
        return n
    }, i.remove = function(e, t) {
        var n = this.configs[e];
        if (null != n) switch (n.id = e, n.layer) {
            case p.UI:
                this.ui.remove(n.id, t);
                break;
            case p.loadingUI:
                this.loading.remove(n.id, t);
                break;
            case p.PopUp:
                this.popup.remove(n.id, t);
                break;
            case p.Dialog:
                this.dialog.remove(n.id, t);
                break;
            case p.System:
                this.system.remove(n.id, t)
        }
    }, i.removeByNode = function(t, n) {
        if (e._(t, __m1.Node)) {
            var x = t.getComponent(__m6.DelegateComponent);
            if (x && x.vp) {
                if (t.parent) t.parent.remove(x.vp.config.id, n);
                else if (n) switch (x.vp.config.layer) {
                    case p.UI:
                        this.ui.removeCache(x.vp.config.prefab);
                        break;
                    case p.PopUp:
                        this.popup.removeCache(x.vp.config.prefab);
                        break;
                    case p.Dialog:
                        this.dialog.removeCache(x.vp.config.prefab);
                        break;
                    case p.System:
                        this.system.removeCache(x.vp.config.prefab)
                }
            } else t.destroy()
        }
    }, i.isShowView = function(e) {
        switch (e) {
            case p.UI:
                return this.ui.isShowView();
            case p.PopUp:
                return this.popup.isShowView();
            case p.Dialog:
                return this.dialog.isShowView();
            case p.System:
                return this.system.isShowView()
        }
    }, i.clear = function(e, t) {
        void 0 === e && (e = !1), this.ui.clear(e, t), this.popup.clear(e), this.dialog.clear(e), this.system.clear(e), this.loading.clear(e)
    }, i.clearPopup = function(e) {
        void 0 === e && (e = !1), this.popup.clear(e)
    }, i.preload = function(e, t) {
        var n = this;
        return void 0 === t && (t = !0), new Promise(function(x, i) {
            var r = n.configs[e];
            if (null != r) {
                r.id = e;
                var a = r.prefab,
                    o = r.bundle;
                if (!a) {
                    if (!o) return void i();
                    a = o
                }
                o = o || __m7.GameApp.res.defaultBundleName, a && o && __m7.GameApp.res.loadBundle(o).then(function(r) {
                    r ? r.preload(a, function(r) {
                        !n.has(e) && t && __m7.GameApp.res.releaseBundle(o), r ? i() : x(null)
                    }) : i()
                })
            } else i()
        })
    }, i.create_node = function(e) {
        var t = new __m1.Node(e);
        t.layer = __m1.Layers.Enum.UI_2D;
        var n = t.addComponent(__m1.Widget);
        return n.isAlignLeft = n.isAlignRight = n.isAlignTop = n.isAlignBottom = !0, n.left = n.right = n.top = n.bottom = 0, n.alignMode = 2, n.enabled = !0, t
    }, v
}()), void 0
