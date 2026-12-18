// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ViewUtil';
import * as __m3 from './Notify';
import * as __m4 from './CommonUtil';
import * as __m5 from './Config';
import * as __m6 from './UIStyle';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LayerNotify;
export {
    __exp_LayerNotify as LayerNotify
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LayerNotify":
            __exp_LayerNotify = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g;
void 0;
var y = "请稍候";
__export("LayerNotify", function(e) {
    function i(t) {
        (n = Reflect.construct(e, [t], this.constructor) || this).black = void 0, n.waits = [], n.wait = null, n.waitLabel = null, n.fallbackLabel = null, n.loadingWait = !1, n.notify = null, n.notifyItem = null;
        var n, x = n.addComponent(__m1.Widget);
        return x.isAlignLeft = x.isAlignRight = x.isAlignTop = x.isAlignBottom = !0, x.left = x.right = x.top = x.bottom = 0, x.alignMode = 2, x.enabled = !0, n.init(), n
    }
    __m0.inheritsLoose(i, e);
    var _, S, w, k = i.prototype;
    return k.init = function() {
        this.layer = __m1.Layers.Enum.UI_2D, this.black = this.addComponent(__m1.BlockInputEvents), this.black.enabled = !1
    }, k.beginWait = function(e) {
        var t = this,
            n = {
                message: e
            };
        return this.addWait(n),
            function() {
                return t.endWait(n)
            }
    }, k.waitOpen = (_ = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            return void 0 === e && (e = !1), void 0 === t && (t = y), x = e ? __m4.CommonUtil.createUUID() : "", [2, (this.addWait({
                message: t,
                legacyId: x
            }), x)]
        })
    }), function(e, t) {
        return _.apply(this, arguments)
    }), k.waitClose = function(e) {
        void 0 === e && (e = "");
        var t = this.waits.find(function(t) {
            return t.legacyId === e
        });
        t && this.endWait(t)
    }, k.addWait = function(e) {
        this.waits.push(e), 1 === this.waits.length && this.refreshWait()
    }, k.endWait = function(e) {
        var t = this.waits.indexOf(e);
        t < 0 || (this.waits.splice(t, 1), 0 === t && this.refreshWait())
    }, k.refreshWait = function() {
        if (__m1.isValid(this, !0)) {
            var e = this.waits[0];
            if (this.black.enabled = !!e, this.wait) return this.wait.active = !!e, void(e && (this.waitLabel.string = e.message || y));
            e ? (null != this.fallbackLabel || (this.fallbackLabel = this.createFallbackLabel()), this.fallbackLabel.string = e.message || y, this.fallbackLabel.node.active = !0, this.loadingWait || this.loadWait()) : this.fallbackLabel && (this.fallbackLabel.node.active = !1)
        }
    }, k.loadWait = (S = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    this.loadingWait = !0, n.label = 1;
                case 1:
                    return n.trys.push([1, 3, 4, 5]), [4, __m2.ViewUtil.createPrefabNodeAsync("common/prefab/wait", __m5.Bundle.RESOURCES, !0)];
                case 2:
                    if (t = n.sent(), !__m1.isValid(this, !0)) return [2, void(null == t || t.destroy())];
                    if (!(x = null == t || null == (e = t.getChildByName("message")) ? void 0 : e.getComponent(__m1.Label))) throw null == t || t.destroy(), Error("wait.prefab 缺少 message 文本");
                    return this.wait = t, this.waitLabel = x, t.active = !1, t.parent = this, t.setSiblingIndex(0), this.fallbackLabel.node.active = !1, this.fallbackLabel.node.destroy(), this.fallbackLabel = null, this.refreshWait(), [3, 5];
                case 3:
                    return i = n.sent(), console.warn("[LayerNotify] 等待界面加载失败，使用文字提示", i), [3, 5];
                case 4:
                    return this.loadingWait = !1, [7];
                case 5:
                    return [2]
            }
        })
    }), function() {
        return S.apply(this, arguments)
    }), k.createFallbackLabel = function() {
        var e = new __m1.Node("WaitMessage");
        e.layer = this.layer, e.parent = this, e.setSiblingIndex(0), e.addComponent(__m1.UITransform).setContentSize(702, 84);
        var t = e.addComponent(__m1.Label);
        t.fontSize = 32, t.lineHeight = 40, t.horizontalAlign = __m1.Label.HorizontalAlign.CENTER, t.verticalAlign = __m1.Label.VerticalAlign.CENTER, t.overflow = __m1.Label.Overflow.CLAMP, t.fontSize = 30, t.color = __m6.UIStyle.CREAM, t.enableOutline = !0, t.outlineWidth = 4, t.outlineColor = __m6.UIStyle.DARK_OUTLINE;
        var n = e.addComponent(__m1.Widget);
        return n.isAlignLeft = n.isAlignRight = n.isAlignVerticalCenter = !0, n.left = n.right = 24, n.verticalCenter = -115, n.updateAlignment(), t
    }, w = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, a, o, c;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    i = this, void 0 === t && (t = !1), void 0 === x && (x = !1), n.label = 1;
                case 1:
                    if (n.trys.push([1, 4, , 5]), null != this.notify) return [3, 3];
                    return r = this, a = "notify", [4, __m2.ViewUtil.createPrefabNodeAsync("common/prefab/notify", __m5.Bundle.RESOURCES)];
                case 2:
                    r[a] = n.sent(), this.notifyItem = __m1.find("item", this.notify), this.notifyItem.parent = null, n.label = 3;
                case 3:
                    return this.notify.parent = this, c = (o = __m1.instantiate(this.notifyItem)).getChildByName("prompt").getComponent(__m3.Notify), o.parent = this.notify, c.onComplete = function() {
                        0 == i.notify.children.length && (i.notify.parent = null)
                    }, x ? c.toastSprite(e, t) : c.toast(e, t), this.notify.children.length > 3 && this.notify.children[0].destroy(), [3, 5];
                case 4:
                    return n.sent(), [3, 5];
                case 5:
                    return [2]
            }
        })
    }), k.toast = function(e, t, n) {
        return w.apply(this, arguments)
    }, i
}(__m1.Node)), void 0
