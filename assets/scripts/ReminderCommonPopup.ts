// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './UIStyle';
let __exp_ReminderCommonPopup;
export {
    __exp_ReminderCommonPopup as ReminderCommonPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ReminderCommonPopup":
            __exp_ReminderCommonPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
void 0;
var f, l = __m1._decorator.ccclass;
__m1._decorator.property, __export("ReminderCommonPopup", l("ReminderCommonPopup")(f = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._fSure = null, t._fExit = null, t._strReminderContent = "", t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        e.prototype.onLoad.call(this), this._fSure = this.vp.params.fSure, this._fExit = this.vp.params.fExit, this._strReminderContent = this.vp.params.reminderContent, this.initView(), this.initButton()
    }, x.initView = function() {
        __m3.uiUtil.setLabelText(this.node, "imgBg/labDes", this._strReminderContent);
        var e = this.vp.params;
        if (e.reminderTitle) {
            var t = __m3.uiUtil.getNode(this.node, "imgBg/labDes"),
                n = __m3.uiUtil.getNode(this.node, "imgBg/title"),
                x = __m1.instantiate(t);
            x.name = "labTitle", x.parent = n.parent, x.setPosition(n.position), x.getComponent(__m1.UITransform).setContentSize(500, 70);
            var o = x.getComponent(__m1.Label);
            o.string = e.reminderTitle, o.fontSize = 40, o.lineHeight = 48, o.color = __m5.UIStyle.CREAM, o.enableOutline = !0, o.outlineColor = __m5.UIStyle.DARK_OUTLINE, o.outlineWidth = 4, o.overflow = __m1.Label.Overflow.SHRINK, n.active = !1, t.getComponent(__m1.UITransform).setContentSize(480, 192);
            var u = t.getComponent(__m1.Label);
            u.fontSize = 36, u.overflow = __m1.Label.Overflow.SHRINK
        }
        e.confirmText && (__m3.uiUtil.setLabelText(this.node, "imgBg/btnSure/AD", e.confirmText), __m3.uiUtil.getNode(this.node, "imgBg/btnSure/AD").getComponent(__m1.UITransform).setContentSize(300, 70)), e.hideExit && __m3.uiUtil.setNodeVisible(this.node, "imgBg/btnExit", !1)
    }, x.initButton = function() {
        var e = this;
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            null == e._fExit || e._fExit(), __m4.GameApp.Layer.remove(e.vp.config.id)
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnSure", function() {
            null == e._fSure || e._fSure(), __m4.GameApp.Layer.remove(e.vp.config.id)
        })
    }, n
}(__m2.BaseComp)) || f), void 0
