// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './PackageBranding';
import * as __m3 from './BaseComp';
import * as __m4 from './UIUtil';
import * as __m5 from './GameApp';
import * as __m6 from './GameUIConfig';
import * as __m7 from './platform';
import * as __m8 from './Analytics';
import * as __m9 from './events';
import * as __m10 from './GameModel';
import * as __m11 from './HomeLayer';
let __exp_SidebarPopup;
export {
    __exp_SidebarPopup as SidebarPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SidebarPopup":
            __exp_SidebarPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h;
void 0;
var b, v = __m1._decorator.ccclass;
__m1._decorator.property, __export("SidebarPopup", v("SidebarPopup")(b = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._disposePlatformEvent = null, t._syncingSidebar = !1, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), __m10.gameModel.nPlayCount_showSidebar = 0, this._disposePlatformEvent = __m9.platformEvent.on(function(e) {
            e.onShow && t.syncSidebarAfterShow()
        }), this.initView(), this.initButton()
    }, x.onDestroy = function() {
        var t;
        null == (t = this._disposePlatformEvent) || t.call(this), this._disposePlatformEvent = null, e.prototype.onDestroy.call(this)
    }, x.syncSidebarAfterShow = function() {
        var e = this;
        this._syncingSidebar || "true" !== __m5.GameApp.storage.get("PendingSidebarSync") || (0 === __m10.gameModel.nSideBarStatus ? (this._syncingSidebar = !0, __m10.gameModel.requestSyncSidebar(1).then(function(t) {
            var n;
            t && (__m5.GameApp.storage.remove("PendingSidebarSync"), __m8.analytics.trackSidebarGetPrice(), null != (n = e.node) && n.isValid && e.initView())
        })["catch"](function(e) {
            console.error("[SidebarPopup] onShow 同步侧边栏失败。", e)
        })["finally"](function() {
            e._syncingSidebar = !1
        })) : __m5.GameApp.storage.remove("PendingSidebarSync"))
    }, x.initView = function() {
        __m2.showPackageBranding(__m4.uiUtil.getNode(this.node, "imgBg"), "sidebar");
        var e = __m10.gameModel.nSideBarStatus;
        __m4.uiUtil.setNodeVisible(this.node, "imgBg/img_Reward1", 2 != e), __m4.uiUtil.setNodeVisible(this.node, "imgBg/img_Reward2", 2 == e), __m4.uiUtil.setNodeVisible(this.node, "imgBg/btnGo", 1 != e), __m4.uiUtil.setNodeVisible(this.node, "imgBg/btnGet", 1 == e)
    }, x.initButton = function() {
        __m4.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            __m5.GameApp.Layer.remove(__m6.ViewName.SidebarPopup)
        }), __m4.uiUtil.addButtonEvent(this.node, "imgBg/btnGet", function() {
            ! function e() {
                __m10.gameModel.requestSyncSidebar(2).then(function(t) {
                    var n;
                    t ? (null == (n = __m5.GameApp.Layer.get(__m6.ViewName.HomeLayer)) || null == (n = n.getComponent(__m11.HomeLayer)) || n.updateEnergy(), __m5.GameApp.Layer.remove(__m6.ViewName.SidebarPopup), __m5.GameApp.Layer.toast("成功领取")) : __m5.GameApp.Layer.open(__m6.ViewName.ReminderCommonPopup, {
                        fSure: function() {
                            e()
                        },
                        reminderContent: "网络异常，请重试。"
                    })
                })["catch"](function() {
                    __m5.GameApp.Layer.open(__m6.ViewName.ReminderCommonPopup, {
                        fSure: function() {
                            e()
                        },
                        reminderContent: "网络异常，请重试。"
                    })
                })
            }()
        }), __m4.uiUtil.addButtonEvent(this.node, "imgBg/btnGo", function() {
            __m8.analytics.trackSidebarGoto(), 0 === __m10.gameModel.nSideBarStatus && __m5.GameApp.storage.set("PendingSidebarSync", "true"), __m7.platform.navigateToScene("sidebar", function(e) {
                e ? "true" == __m5.GameApp.storage.get("FirstGotoSidebar") || __m5.GameApp.storage.set("FirstGotoSidebar", "true") : __m5.GameApp.storage.remove("PendingSidebarSync")
            })
        })
    }, n
}(__m3.BaseComp)) || b), void 0
