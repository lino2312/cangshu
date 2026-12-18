// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './MListView';
import * as __m7 from './GameModel';
let __exp_RankPopup;
export {
    __exp_RankPopup as RankPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "RankPopup":
            __exp_RankPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f = {
    jsdGb: "RankPopup"
};
void 0;
var l, d = __m1._decorator.ccclass;
__m1._decorator.property, __export("RankPopup", d(f.jsdGb)(l = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._lv = void 0, t._rankData = void 0, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        e.prototype.onLoad.call(this), this.initView(), this.initListView(), this.initButton()
    }, x.initView = function() {}, x.initButton = function() {
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.RankPopup)
        })
    }, x.initListView = function() {
        var e = this,
            t = __m3.uiUtil.getNode(this.node, "imgBg/ndListView").getComponent(__m6.MListView);
        t.clearAllItem(), t.addItemInitListener(function(e, t) {}), t.addItemUpdateListener(function(t, n) {
            var x = e._rankData.ranks[n];
            __m3.uiUtil.setLabelText(t, "ndItem/labRank", x.rank.toString()), __m3.uiUtil.setLabelText(t, "ndItem/labStarNum", x.val.toString()), __m3.uiUtil.setLabelText(t, "ndItem/labName", x.name), __m3.uiUtil.setNodeVisible(t, "ndItem/img_Card1", 1 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/img_Card2", 2 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/img_Card3", 3 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/img_Card4", x.rank >= 4), __m3.uiUtil.setNodeVisible(t, "ndItem/img_top1", 1 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/img_top2", 2 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/img_top3", 3 == x.rank), __m3.uiUtil.setNodeVisible(t, "ndItem/labRank", x.rank >= 4);
            var i = null != x.headImg && "" != x.headImg;
            __m3.uiUtil.setNodeVisible(t, "ndItem/imgIconDefault", !i);
            var a = __m3.uiUtil.setNodeVisible(t, "ndItem/ndIconRemote/imgIconRemote", i);
            i && e.setNodeSpriteByUrl(a, x.headImg, null, null, null, function() {
                __m3.uiUtil.setNodeVisible(t, "ndItem/imgIconDefault", !0), __m3.uiUtil.setNodeVisible(t, "ndItem/ndIconRemote", !1)
            })
        }), this._lv = t, this.getLevelList()
    }, x.getLevelList = function() {
        var e = this;
        ! function t() {
            e.isValid && __m7.gameModel.requestRankList().then(function(n) {
                if (e.isValid) return n ? (e._rankData = n, e.fillListView(n.ranks.length), void e.updateOwnInfo()) : void __m4.GameApp.Layer.open(__m5.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        t()
                    },
                    reminderContent: "网络异常，重新获取排行榜。"
                })
            })["catch"](function() {
                e.isValid && __m4.GameApp.Layer.open(__m5.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        t()
                    },
                    reminderContent: "网络异常，重新获取排行榜。"
                })
            })
        }()
    }, x.fillListView = function(e) {
        this._lv.setItemKeysAuto(e), this._lv.fillItems()
    }, x.updateOwnInfo = function() {
        var e = this._rankData.selfRank,
            t = __m3.uiUtil.getNode(this.node, "imgBg/ndOwnInfo");
        __m3.uiUtil.setLabelText(t, "labRank", e.rank.toString()), __m3.uiUtil.setNodeVisible(t, "labRank_1", 0 == e.rank), __m3.uiUtil.setNodeVisible(t, "labRank", 0 != e.rank), __m3.uiUtil.setLabelText(t, "labRank", e.rank.toString()), __m3.uiUtil.setLabelText(t, "labStarNum", e.val.toString()), __m3.uiUtil.setLabelText(t, "labName", e.name);
        var n = null != e.headImg && "" != e.headImg;
        __m3.uiUtil.setNodeVisible(t, "imgIconDefault", !n);
        var x = __m3.uiUtil.setNodeVisible(t, "ndIconRemote", n);
        n && this.setNodeSpriteByUrl(__m3.uiUtil.getNode(x, "imgIconRemote"), e.headImg, null, null, null, function() {
            __m3.uiUtil.setNodeVisible(t, "imgIconDefault", !0), __m3.uiUtil.setNodeVisible(t, "ndIconRemote", !1)
        })
    }, n
}(__m2.BaseComp)) || l), void 0
