// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './LayerUI';
import * as __m3 from './ViewUtil';
import * as __m4 from './Config';
import * as __m5 from './UIStyle';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LayerPopUp;
export {
    __exp_LayerPopUp as LayerPopUp
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LayerPopUp":
            __exp_LayerPopUp = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d;
void 0, __export("LayerPopUp", function(e) {
    function r(t) {
        var n;
        return (n = Reflect.construct(e, [t], this.constructor) || this).black = void 0, n.mask = void 0, n.maskLoadingTask = null, n.defaultMaskOpacity = 255, n.init(), n
    }
    __m0.inheritsLoose(r, e);
    var f, h, b = r.prototype;
    return b.init = function() {
        this.layer = __m1.Layers.Enum.UI_2D, this.black = this.addComponent(__m1.BlockInputEvents), this.black.enabled = !1
    }, b.showUi = function(t) {
        e.prototype.showUi.call(this, t), this.openVacancyRemove(t.config), this.black.enabled = !0
    }, b.onHide = function(t) {
        e.prototype.onHide.call(this, t), this.setBlackDisable()
    }, b.setBlackDisable = function() {
        0 == this.ui_nodes.size && (this.black.enabled = !1), this.closeVacancyRemove(), this.closeMask()
    }, b.closeMask = function() {
        this.updateMask()
    }, b.openVacancyRemove = (f = __m0.asyncToGenerator(function(e) {
        var t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, this.hasEventListener(__m1.Node.EventType.TOUCH_END, this.onTouchEnd, this) || this.on(__m1.Node.EventType.TOUCH_END, this.onTouchEnd, this), !1 === e.mask) return [3, 2];
                    return [4, this.getMaskNode()];
                case 1:
                    n.sent(), this.updateMask(), null != (i = this.ui_nodes.get(e.id)) && i.valid && (null == (x = i.node) ? void 0 : x.parent) === this && (null == i.onMaskReady || i.onMaskReady(this.defaultMaskOpacity, function(n) {
                        i.valid && t.ui_nodes.get(e.id) === i && (i.maskOpacity = n, t.updateMask())
                    })), n.label = 2;
                case 2:
                    return [2]
            }
        })
    }), function(e) {
        return f.apply(this, arguments)
    }), b.closeVacancyRemove = function() {
        for (var e, t = !0, n = __m0.createForOfIteratorHelperLoose(this.ui_nodes.values()); !(e = n()).done;)
            if (e.value.config.vacancy) {
                t = !1;
                break
            } t && this.hasEventListener(__m1.Node.EventType.TOUCH_END, this.onTouchEnd, this) && this.off(__m1.Node.EventType.TOUCH_END, this.onTouchEnd, this)
    }, b.onTouchEnd = function(e) {
        var t = this;
        e.target === this && this.ui_nodes.forEach(function(e) {
            e.valid && e.config.vacancy && t.remove(e.config.id, !0)
        })
    }, b.clear = function(t) {
        e.prototype.clear.call(this, t), this.black.enabled = !1, this.closeVacancyRemove(), this.closeMask()
    }, b.updateMask = function() {
        var e;
        if (this.mask) {
            for (var t, n = null, i = __m0.createForOfIteratorHelperLoose(this.ui_nodes.values()); !(t = i()).done;) {
                var r, a = t.value;
                a.valid && !1 !== a.config.mask && (null == (r = a.node) ? void 0 : r.parent) === this && (!n || a.node.getSiblingIndex() > n.node.getSiblingIndex()) && (n = a)
            }
            if (n) {
                var maskNew = this.mask.parent !== this,
                    maskFade = maskNew || this.mask.__fadingOut;
                this.mask.parent = this;
                var o = this.mask.getSiblingIndex(),
                    c = n.node.getSiblingIndex(),
                    f = o < c ? c - 1 : c;
                o !== f && this.mask.setSiblingIndex(f);
                var l = this.mask.getComponent(__m1.Sprite),
                    d = l.color.clone();
                d.a = null != (e = n.maskOpacity) ? e : this.defaultMaskOpacity, l.color = d, maskFade && __m5.UIStyle.maskIn(this.mask, maskNew)
            } else if (this.mask.parent === this && !this.mask.__fadingOut) {
                var maskLayer = this,
                    maskNode = this.mask;
                __m5.UIStyle.maskOut(maskNode, function() {
                    maskNode.isValid && maskNode.parent === maskLayer && (maskNode.parent = null)
                })
            }
        }
    }, b.getMaskNode = (h = __m0.asyncToGenerator(function() {
        var e;
        return n._(this, function(t) {
            return e = this, [2, null != this.mask ? this.mask : (null == this.maskLoadingTask && (this.maskLoadingTask = __m3.ViewUtil.createPrefabNodeAsync("common/prefab/mask", __m4.Bundle.RESOURCES).then(function(t) {
                return e.mask = t, e.defaultMaskOpacity = t.getComponent(__m1.Sprite).color.a, t
            })["finally"](function() {
                e.maskLoadingTask = null
            })), this.maskLoadingTask)]
        })
    }), function() {
        return h.apply(this, arguments)
    }), r
}(__m2.LayerUI)), void 0
