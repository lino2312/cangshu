// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './Analytics';
import * as __m4 from './Config';
import * as __m5 from './GameUIConfig';
import * as __m6 from './GameModel';
import * as __m7 from './LevelEntryBackground';
import * as __m8 from './LevelProgress';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_settleLevel, __exp_showSettlementNotice;
export {
    __exp_settleLevel as settleLevel, __exp_showSettlementNotice as showSettlementNotice
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "settleLevel":
            __exp_settleLevel = v;
            break;
        case "showSettlementNotice":
            __exp_showSettlementNotice = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f;

function l(e, t, n, x) {
    return d.apply(this, arguments)
}

function d() {
    return (d = __m0.asyncToGenerator(function(e, t, x, a) {
        var c, f, l, d, h, b, v, p;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    void 0 === a && (a = {}), l = __m5.ViewName.ReminderCommonPopup, d = new Promise(function(e) {
                        f = e
                    }), n.label = 1;
                case 1:
                    return n.trys.push([1, 7, , 8]), [4, __m7.openWaitingView(l, {
                        reminderTitle: a.reminderTitle,
                        reminderContent: e,
                        confirmText: t,
                        hideExit: !0,
                        fSure: function() {
                            return f(!0)
                        }
                    }, x, "正在打开结算提示", function() {
                        return f(!1)
                    })];
                case 2:
                    if (h = n.sent(), b = function() {
                            f(!1), __m2.GameApp.Layer.get(l) === h && __m2.GameApp.Layer.remove(l, !0)
                        }, !x.isValid) return [2, (b(), !1)];
                    x.node.once(__m1.NodeEventType.NODE_DESTROYED, b), n.label = 3;
                case 3:
                    return n.trys.push([3, , 5, 6]), [4, d];
                case 4:
                    if (n.sent()) return [2, !0];
                    return [3, 6];
                case 5:
                    return null == (v = x.node) || v.off(__m1.NodeEventType.NODE_DESTROYED, b), [7];
                case 6:
                    return [3, 8];
                case 7:
                    return p = n.sent(), console.warn("[LevelSettlement] 结算提示打开失败", p), [3, 8];
                case 8:
                    return [2, (x.isValid && __m2.GameApp.Layer.toast(null != (c = a.failureMessage) ? c : "结算尚未完成，请重新登录后重试"), !1)]
            }
        })
    })).apply(this, arguments)
}

function h() {
    return (h = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, o, u, d;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    void 0 === x && (x = function() {
                        return t.isValid
                    }), i = __m8.levelProgress.sessionId, r = function() {
                        return x() && i === __m8.levelProgress.sessionId
                    }, n.label = 1;
                case 1:
                    if (!r()) return [3, 8];
                    if (o = __m8.levelProgress.saveSettlement(e), u = !1, !o) return [3, 5];
                    n.label = 2;
                case 2:
                    return n.trys.push([2, 4, , 5]), [4, __m6.gameModel.requestCompleteLevel(e.isWin, e.useTime, e.level)];
                case 3:
                    return u = n.sent(), [3, 5];
                case 4:
                    return d = n.sent(), console.warn("[LevelSettlement] 结算请求失败", d), [3, 5];
                case 5:
                    if (!r()) return [2, !1];
                    if (u) {
                        __m8.levelProgress.clear();
                        try {
                            e.isWin ? __m3.analytics.trackFinishLevel(e.level, e.useTime) : __m3.analytics.trackFail(e.level, "outPlace")
                        } catch (e) {
                            console.warn("[LevelSettlement] 结算上报失败", e)
                        }
                        return [2, !0]
                    }
                    return [4, l(o ? "网络异常，关卡结算未完成，请重试。" : "结算数据保存失败，请重试。", "重试", t)];
                case 6:
                    if (!n.sent()) return [2, !1];
                    n.label = 7;
                case 7:
                    return [3, 1];
                case 8:
                    return [2, !1]
            }
        })
    })).apply(this, arguments)
}
__export({
    settleLevel: function(e, t, n) {
        return h.apply(this, arguments)
    },
    showSettlementNotice: l
}), void 0, void 0
