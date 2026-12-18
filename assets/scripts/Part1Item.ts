// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameConfig';
import * as __m3 from './ConfigLoader';
import * as __m4 from './env';
import * as __m5 from './UIUtil';
import * as __m6 from './AdUtil';
import * as __m7 from './animation-util';
import * as __m8 from './SoundConfig';
import * as __m9 from './GameApp';
import * as __m10 from './GameModel';
import * as __m11 from './Analytics';
import * as __m12 from './GameUIConfig';
let __exp_Part1Item;
export {
    __exp_Part1Item as Part1Item
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Part1Item":
            __exp_Part1Item = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S;
var w = {
    WXYQW: function(e, t) {
        return e === t
    },
    jRRbG: "ndInfo/ndTask/ndLab/lab_3"
};
void 0, __export("Part1Item", function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).nIndex = -1, t.bOpen = !1, t.nCurCount_1 = 0, t.nCurCount_2 = 0, t.nTotalCount = 0, t.nType = -1, t.part1ItemMgr = null, t.bOrderTransitioning = !1, t.orderRevision = 0, t._ndEndNice = null, t
    }
    __m0.inheritsLoose(n, e);
    var u = n.prototype;
    return u.init = function(e, t) {
        var n = this;
        this.nIndex = e, this.node.active = !0, this.bOpen = e < t.partCount, this.part1ItemMgr = t, __m5.uiUtil.setNodeVisible(this.node, "ndInfo", this.bOpen), __m5.uiUtil.setNodeVisible(this.node, "ndAd", !this.bOpen), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/labIndex", __m4.EDITOR), this.updateFillButton(), __m5.uiUtil.addButtonEvent(this.node, "ndInfo/btnFull", function() {
            n.part1ItemMgr.gameLayer.skillFillBasket(n)
        }), __m5.uiUtil.addTouchEvent(this.node, null, function(e, t) {
            if (!n.bOpen) {
                var i = n.node.nOriScaleX,
                    r = n.node.nOriScaleY,
                    a = i || n.node.scale.x,
                    o = r || n.node.scale.y;
                null == i && (n.node.nOriScaleX = a, n.node.nOriScaleY = o), n.node.setScale(a, o);
                var c = .9 * a,
                    u = .9 * o;
                if (e == __m1.NodeEventType.TOUCH_START) n.node.setScale(c, u);
                else if (e == __m1.NodeEventType.TOUCH_END) {
                    n.node.setScale(a, o);
                    var d = function() {
                        __m6.watchRewardVideo("addBox", "addBox", "观看完整视频后可解锁收纳箱").then(function(e) {
                            e && n.part1ItemMgr.unlock()
                        })
                    };
                    "false" != __m9.GameApp.storage.get(__m2.EGameKey.FirstAddPart1, "true") ? (__m9.GameApp.storage.set(__m2.EGameKey.FirstAddPart1, "false"), __m9.GameApp.Layer.open(__m12.ViewName.FirstPromptPopup, {
                        nType: __m2.EFirstPrompt.AddPart1,
                        fDo: d
                    })) : d()
                } else e == __m1.NodeEventType.TOUCH_CANCEL && n.node.setScale(a, o)
            }
        })
    }, u.initData = function(e, t) {
        (this.orderRevision++, e) ? (__m5.uiUtil.setNodeVisible(this.node, "ndInfo", !0), this.nType = e.type, this.nCurCount_1 = 0, this.nCurCount_2 = 0, this.nTotalCount = e.count, __m5.uiUtil.setLabelText(this.node, "ndInfo/labIndex", "" + t), this.flushUpdateInfo()) : (console.warn("order is null"), this.noneOrder())
    }, u.nextOrder = function(e, t, n, x) {
        var c = this;
        (w.WXYQW(void 0, x) && (x = !0), x) ? (this.bOrderTransitioning = !0, this.updateFillButton(), __m9.GameApp.audio.playEffect(__m8.Sound.clickRight1_end), __m7.AnimationUtil.playAnimation(this.node, "animation_Order_Correct", function() {
            c.scheduleOnce(function() {
                __m9.GameApp.audio.playEffect(__m8.Sound.coverLid)
            }, .17), __m7.AnimationUtil.playAnimation(c.node, "animation_Order_completed", function() {
                c.initData(e, t), c.nType = e.type, c.nCurCount_1 = 0, c.nCurCount_2 = 0, c.nTotalCount = e.count, c.flushUpdateInfo();
                var x = __m1.instantiate(c.part1ItemMgr.gameLayer.ndEndNice);
                c._ndEndNice = x, x.parent = c.part1ItemMgr.gameLayer.node, x.active = !0, x.setWorldPosition(c.node.worldPosition.clone().add3f(0, 50, 0)), __m9.GameApp.audio.playEffect(__m8.Sound.orderCompleteNice), __m7.AnimationUtil.playAnimation(x, null, function() {
                    if (x.destroy(), c._ndEndNice = null, 1 == __m10.gameModel.getCurLevel() && c.part1ItemMgr.bFirstPlayHint3) {
                        c.part1ItemMgr.bFirstPlayHint3 = !1, __m9.GameApp.audio.playEffect(__m8.Sound.finish);
                        var e = __m5.uiUtil.setNodeVisible(c.part1ItemMgr.gameLayer.node, "ndHint3", !0),
                            t = e.getComponent(__m1.UIOpacity) || e.addComponent(__m1.UIOpacity);
                        __m1.tween(t).set({
                            opacity: 0
                        }).to(.2, {
                            opacity: 255
                        }).delay(2).to(.2, {
                            opacity: 0
                        }).call(function() {
                            e.active = !1
                        }).start()
                    }
                    __m1.tween(__m5.uiUtil.getNode(c.node, "ndInfo")).to(.2, {
                        scale: new __m1.Vec3(1, 1, 1)
                    }).call(function() {
                        try {
                            n(c.nType)
                        } finally {
                            c.bOrderTransitioning = !1, c.updateFillButton()
                        }
                    }).start()
                })
            })
        })) : (this.bOrderTransitioning = !1, this.initData(e, t), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/imgBg3", !1), this.nType = e.type, this.nCurCount_1 = 0, this.nCurCount_2 = 0, this.nTotalCount = e.count, this.flushUpdateInfo(), n(this.nType))
    }, u.flushUpdateInfo = function() {
        this.updateFillButton(), __m5.uiUtil.setLabelText(this.node, "ndInfo/labName", __m3.getItemTypeName(this.nType)), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/ndTask", !0).scale = new __m1.Vec3(1, 1, 1), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/imgBg3", !1), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/img01", !1), __m5.uiUtil.setLabelText(this.node, "ndInfo/ndTask/ndLab/lab_1", this.nCurCount_1), __m5.uiUtil.setLabelText(this.node, "ndInfo/ndTask/ndLab/lab_2", "/"), __m5.uiUtil.setLabelText(this.node, "ndInfo/ndTask/ndLab/lab_3", this.nTotalCount)
    }, u.noneOrder = function(e) {
        var t = this;
        (void 0 === e && (e = !1), this.orderRevision++, __m5.uiUtil.setNodeVisible(this.node, "ndInfo/btnFull", !1), e) ? (this.bOrderTransitioning = !0, __m7.AnimationUtil.playAnimation(this.node, "animation_Order_Correct", function() {
            t.scheduleOnce(function() {
                __m9.GameApp.audio.playEffect(__m8.Sound.coverLid)
            }, .17), __m7.AnimationUtil.playAnimation(t.node, "animation_Order_completed", function() {
                var e = __m1.instantiate(t.part1ItemMgr.gameLayer.ndEndNice);
                e.parent = t.part1ItemMgr.gameLayer.node, e.active = !0, e.setWorldPosition(t.node.worldPosition.clone().add3f(0, 50, 0)), __m9.GameApp.audio.playEffect(__m8.Sound.orderCompleteNice), __m7.AnimationUtil.playAnimation(e, null, function() {
                    e.destroy(), t.nType = -1, t.nCurCount_1 = 0, t.nCurCount_2 = 0, t.nTotalCount = 0;
                    var n = __m5.uiUtil.getNode(t.node, "ndInfo");
                    __m5.uiUtil.setLabelText(n, "labName", ""), __m5.uiUtil.setNodeVisible(n, "ndTask", !1), __m5.uiUtil.setNodeVisible(n, "imgBg3", !1), __m5.uiUtil.setNodeVisible(n, "img01", !1), n.active = !1;
                    try {
                        t.part1ItemMgr.checkGameWin()
                    } finally {
                        t.bOrderTransitioning = !1
                    }
                })
            })
        })) : (this.bOrderTransitioning = !1, this.nType = -1, this.nCurCount_1 = 0, this.nCurCount_2 = 0, this.nTotalCount = 0, __m5.uiUtil.setLabelText(this.node, "ndInfo/labName", ""), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/ndTask", !1), __m5.uiUtil.setNodeVisible(this.node, "ndInfo", !1), this.part1ItemMgr.checkGameWin())
    }, u.isFinish = function() {
        return this.nTotalCount > 0 && this.nCurCount_1 == this.nTotalCount
    }, u.canFill = function() {
        return this.bOpen && !this.bOrderTransitioning && this.nType >= 0 && this.nCurCount_2 < this.nTotalCount
    }, u.updateFillButton = function() {
        __m5.uiUtil.setNodeVisible(this.node, "ndInfo/btnFull", this.canFill())
    }, u.flyFinish = function() {
        this.nCurCount_1++;
        var e = __m5.uiUtil.getNode(this.node, "ndInfo/ndTask/ndLab/lab_1");
        e.bInAction || (e.bInAction = !0, __m1.tween(e).to(.1, {
            scale: new __m1.Vec3(1.5, 1.5, 1.5)
        }, {
            easing: "backOut"
        }).to(.1, {
            scale: new __m1.Vec3(1, 1, 1)
        }, {
            easing: "backIn"
        }).call(function() {
            e.bInAction = !1
        }).start()), __m5.uiUtil.setLabelText(this.node, "ndInfo/ndTask/ndLab/lab_1", this.nCurCount_1), __m5.uiUtil.setLabelText(this.node, "ndInfo/ndTask/ndLab/lab_2", "/"), __m5.uiUtil.setLabelText(this.node, w.jRRbG, this.nTotalCount), this.part1ItemMgr.checkGameWin()
    }, u.unlock = function() {
        console.warn("Part1Item 看广告解锁格子", this.nIndex), __m11.analytics.trackUseProp("addBox"), this.bOpen = !0, __m5.uiUtil.setNodeVisible(this.node, "ndInfo", this.bOpen), __m5.uiUtil.setNodeVisible(this.node, "ndAd", !this.bOpen), this.part1ItemMgr.nextOrder(this, !1)
    }, u.clear = function() {
        this.orderRevision++, __m5.uiUtil.setNodeVisible(this.node, "ndInfo/btnFull", !1), __m7.AnimationUtil.stopAnimation(this.node);
        var e = __m5.uiUtil.getNode(this.node, "ndInfo");
        __m1.Tween.stopAllByTarget(e), e.scale = new __m1.Vec3(1, 1, 1), this._ndEndNice && (__m7.AnimationUtil.stopAnimation(this._ndEndNice), this._ndEndNice.destroy(), this._ndEndNice = null), this.nIndex = -1, this.bOpen = !1, this.nType = -1, this.nCurCount_1 = 0, this.nCurCount_2 = 0, this.nTotalCount = 0, this.bOrderTransitioning = !1, __m5.uiUtil.setLabelText(this.node, "ndInfo/labName", ""), __m5.uiUtil.setNodeVisible(this.node, "ndInfo/ndTask", !1), __m1.Tween.stopAllByTarget(this.node)
    }, n
}(__m1.Component)), void 0
