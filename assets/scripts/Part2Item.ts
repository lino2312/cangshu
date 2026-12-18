// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './UIUtil';
import * as __m3 from './GameApp';
import * as __m4 from './ConfigLoader';
import * as __m5 from './ItemAssets';
import * as __m6 from './GameConfig';
import * as __m7 from './AdUtil';
import * as __m8 from './animation-util';
import * as __m9 from './SoundConfig';
import * as __m10 from './ProjectileUtil';
import * as __m11 from './Analytics';
import * as __m12 from './GameUIConfig';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_Part2Item;
export {
    __exp_Part2Item as Part2Item
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Part2Item":
            __exp_Part2Item = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U;
void 0, __export("Part2Item", function(e) {
    var r, g = {
        ocpoV: function(e, t) {
            return e === t
        }
    };

    function F() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).bOpen = !1, t.nIndex = -1, t.strID = "", t.nType = -1, t.eState = __m6.EItemState.Normal, t.part2ItemMgr = null, t._imageLoadVersion = 0, t._retainedFrame = null, t._imageLoading = !1, t
    }
    __m0.inheritsLoose(F, e);
    var G = F.prototype;
    return G.init = function(e, t) {
        var n = this;
        this.clearImage(), ++this._imageLoadVersion, this.part2ItemMgr = t, this.nIndex = e, this.node.active = !0, this.bOpen = e < t.partCount, __m2.uiUtil.setNodeVisible(this.node, "ndHint", !1), __m2.uiUtil.setNodeVisible(this.node, "ndInfo", this.bOpen), __m2.uiUtil.setNodeVisible(this.node, "ndAd", !this.bOpen), __m2.uiUtil.setNodeVisible(this.node, "ndInfo/img", !1), __m2.uiUtil.getNode(this.node, "ndInfo/imgBg").getComponent(__m1.Sprite).color = new __m1.Color(255, 255, 255, 255), __m2.uiUtil.addTouchEvent(this.node, null, function(e, t) {
            if (!n.bOpen) {
                var x = n.node.nOriScaleX,
                    i = n.node.nOriScaleY,
                    r = x || n.node.scale.x,
                    a = i || n.node.scale.y;
                null == x && (n.node.nOriScaleX = r, n.node.nOriScaleY = a), n.node.setScale(r, a);
                var o = .9 * r,
                    u = .9 * a;
                if (e == __m1.NodeEventType.TOUCH_START) n.node.setScale(o, u);
                else if (e == __m1.NodeEventType.TOUCH_END) {
                    n.node.setScale(r, a);
                    var f = function() {
                        __m7.watchRewardVideo("addPlace", "addPlace", "观看完整视频后可解锁槽位").then(function(e) {
                            e && n.part2ItemMgr.unlock()
                        })
                    };
                    "false" != __m3.GameApp.storage.get(__m6.EGameKey.FirstAddPart2, "true") ? (__m3.GameApp.storage.set(__m6.EGameKey.FirstAddPart2, "false"), __m3.GameApp.Layer.open(__m12.ViewName.FirstPromptPopup, {
                        nType: __m6.EFirstPrompt.AddPart2,
                        fDo: f
                    })) : f()
                } else e == __m1.NodeEventType.TOUCH_CANCEL && n.node.setScale(r, a)
            }
        })
    }, G.matchesProgress = function(e) {
        if (!this.strID) return null === e;
        if (!e || e.id !== this.strID) return !1;
        var t = __m2.uiUtil.getNode(this.node, "ndInfo/img");
        return e.scaleX === t.scale.x && e.scaleY === t.scale.y && g.ocpoV(e.angle, t.angle)
    }, G.getProgress = function() {
        if (!this.strID) return null;
        var e = __m2.uiUtil.getNode(this.node, "ndInfo/img");
        return {
            id: this.strID,
            scaleX: e.scale.x,
            scaleY: e.scale.y,
            angle: e.angle
        }
    }, G.restoreProgress = (r = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    this.strID = e.id, this.nType = __m4.getItemTypeByID(e.id), t = ++this._imageLoadVersion, this._imageLoading = !0, n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m5.itemAssets.loadSpriteFrame(e.id)];
                case 2:
                    if (i = n.sent(), t !== this._imageLoadVersion || null == (x = this.node) || !x.isValid) return [2];
                    return r = __m2.uiUtil.getNode(this.node, "ndInfo/img"), this.setImageFrame(r.getComponent(__m1.Sprite), i), r.setScale(e.scaleX, e.scaleY, 1), r.angle = e.angle, r.active = !0, [3, 4];
                case 3:
                    return t === this._imageLoadVersion && (this._imageLoading = !1), [7];
                case 4:
                    return [2]
            }
        })
    }), function(e) {
        return r.apply(this, arguments)
    }), G.fly = function() {
        this.eState != __m6.EItemState.Fly && this.part2ItemMgr.checkFly(this) && (this.eState = __m6.EItemState.Fly)
    }, G.flyToPart1 = function(e, t) {
        var n = this;
        this.eState = __m6.EItemState.Fly, this.playHintAct(!1);
        var x = __m2.uiUtil.getNode(this.node, "ndInfo/img"),
            i = __m2.uiUtil.getNode(this.part2ItemMgr.gameLayer.node, "ndAction"),
            r = __m2.uiUtil.getNode(e, "ndInfo/ndAction"),
            o = new __m1.Node;
        o.parent = i, o.setPosition(this.node.position.clone()), o.setWorldPosition(this.node.worldPosition.clone()), o.setScale(x.scale), o.angle = x.angle;
        var f = x.getComponent(__m1.Sprite).spriteFrame;
        f && (f.addRef(), o.once(__m1.NodeEventType.NODE_DESTROYED, function() {
            return n.releaseImageFrame(f)
        })), o.addComponent(__m1.Sprite).spriteFrame = f, __m2.uiUtil.setNodeVisible(this.node, "ndInfo/img", !1);
        var l = o.worldPosition.x > e.worldPosition.x ? 35 : -35;
        __m10.throwTo(o, e, function() {
            __m9.playItemFallBoxSound(n.strID), __m8.AnimationUtil.playAnimation(e), o.destroy(), t(n.nType), n.flyToPart1Finish()
        }, {
            arcHeight: 150,
            rotateBy: l,
            minDuration: __m6.ITEM_FLY_DURATION_MIN,
            maxDuration: __m6.ITEM_FLY_DURATION_MAX,
            speed: __m6.ITEM_FLY_SPEED,
            apexParent: r,
            airScale: .08
        })
    }, G.readyFly = function(e) {
        this.strID = e, this._imageLoading = !0
    }, G.flyFinish = function(e, t, n) {
        var x, i = {
                mAYLU: function(e, t) {
                    return e != t
                }
            },
            r = this;
        this.strID = e, this.nType = __m4.getItemTypeByID(e);
        var o = ++this._imageLoadVersion,
            c = null == t ? void 0 : t.data;
        c && null != (x = this.node) && x.isValid ? (this._imageLoading = !0, this.playGetAct(), this.playHintAct(!0), __m5.itemAssets.loadSpriteFrame(this.strID).then(function(e) {
            var x, u;
            if (o === r._imageLoadVersion && null != (x = r.node) && x.isValid && e && e.isValid) {
                var f = __m2.uiUtil.getNode(r.node, "ndInfo/img", !1),
                    l = null == f ? void 0 : f.getComponent(__m1.Sprite);
                if (f && l && i.mAYLU(null, t) && null != (u = t.node) && u.isValid) {
                    r.setImageFrame(l, e), f.active = !0;
                    var d = __m6.PART2_ITEM_WIDTH / e.rect.width,
                        h = __m6.PART2_ITEM_HEIGHT / e.rect.height,
                        b = Math.min(d, h, 1),
                        v = c.scaleX > 0 ? 1 : -1,
                        p = c.scaleY > 0 ? 1 : -1;
                    f.setScale(b * v, b * p), f.angle = c.angle + n, t.remove(), r.part2ItemMgr.checkShowExtraPopup(), r.part2ItemMgr.checkFly(r)
                }
            } else console.error("Part2Item spriteFrame is invalid:", r.strID)
        })["catch"](function(e) {
            o === r._imageLoadVersion && console.error("Part2Item spriteFrame load failed:", r.strID, e)
        }).finally(function() {
            o === r._imageLoadVersion && (r._imageLoading = !1)
        })) : this._imageLoading = !1
    }, G.flyToPart1Finish = function() {
        this.clearImage(), this.strID = "", this.nType = -1, this.eState = __m6.EItemState.Normal
    }, G.playWarningAct = function() {
        var e = __m2.uiUtil.getNode(this.node, "ndInfo/imgBg").getComponent(__m1.Sprite);
        __m1.tween(e).to(.45, {
            color: new __m1.Color(194, 50, 50, 255)
        }).to(.45, {
            color: new __m1.Color(255, 255, 255, 255)
        }).union().repeat(3).start()
    }, G.playGetAct = function() {
        var e = __m2.uiUtil.getNode(this.node, "ndInfo/imgBg").getComponent(__m1.Sprite);
        __m1.tween(e).to(.15, {
            color: new __m1.Color(230, 188, 88, 255)
        }).delay(.1).to(.15, {
            color: new __m1.Color(255, 255, 255, 255)
        }).start()
    }, G.playHintAct = function(e) {
        void 0 === e && (e = !0);
        var t = __m2.uiUtil.getNode(this.node, "ndHint");
        if (e) {
            t.active = !0, __m2.uiUtil.setLabelText(t, "ndLabel/Label", __m4.getItemTypeName(this.nType)).getComponent(__m1.Label).updateRenderData(!0), t.getChildByName("ndLabel").getComponent(__m1.Layout).updateLayout();
            var n = t.getChildByName("imgbg").getComponent(__m1.UITransform),
                x = t.getChildByName("ndLabel").getComponent(__m1.UITransform);
            n.setContentSize(x.contentSize.clone().width + 20, n.contentSize.height);
            var i = t.getComponent(__m1.UIOpacity) || t.addComponent(__m1.UIOpacity);
            __m1.Tween.stopAllByTarget(i), __m1.tween(i).set({
                opacity: 0
            }).to(.2, {
                opacity: 255
            }).delay(3).to(.2, {
                opacity: 0
            }).call(function() {
                t.active = !1
            }).start()
        } else if (t.active) {
            var r = t.getComponent(__m1.UIOpacity) || t.addComponent(__m1.UIOpacity);
            __m1.Tween.stopAllByTarget(r), __m1.tween(r).to(.2, {
                opacity: 0
            }).call(function() {
                t.active = !1
            }).start()
        }
    }, G.unlock = function() {
        console.warn("Part2Item 看广告解锁格子", this.nIndex), __m11.analytics.trackUseProp("addPlace"), this.bOpen = !0, __m2.uiUtil.setNodeVisible(this.node, "ndInfo", this.bOpen), __m2.uiUtil.setNodeVisible(this.node, "ndAd", !this.bOpen)
    }, G.clear = function() {
        ++this._imageLoadVersion, this.clearImage(), this.strID = "", this.nType = -1, this.eState = __m6.EItemState.Normal, this.bOpen = !1, this.nIndex = -1, __m1.Tween.stopAllByTarget(this.node)
    }, G.clearImage = function() {
        var e;
        if (this._imageLoading = !1, this.releaseRetainedFrame(), null != (e = this.node) && e.isValid) {
            var t = __m2.uiUtil.getNode(this.node, "ndInfo/img", !1),
                n = null == t ? void 0 : t.getComponent(__m1.Sprite);
            n && (n.spriteFrame = null), t && (t.active = !1)
        }
    }, G.setImageFrame = function(e, t) {
        if (null == t || !t.isValid || !t.texture) throw Error("Part2Item spriteFrame texture is invalid: " + this.strID);
        if (this._retainedFrame !== t) {
            t.addRef();
            var n = this._retainedFrame;
            this._retainedFrame = t, e.spriteFrame = t, n && this.releaseImageFrame(n)
        } else e.spriteFrame = t
    }, G.releaseImageFrame = function(e) {
        __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return e.decRef()
        })
    }, G.releaseRetainedFrame = function() {
        var e = this._retainedFrame;
        this._retainedFrame = null, e && this.releaseImageFrame(e)
    }, G.onDestroy = function() {
        ++this._imageLoadVersion, this.releaseRetainedFrame()
    }, __m0.createClass(F, [{
        key: "isImageLoading",
        get: function() {
            return this._imageLoading
        }
    }, {
        key: "imageGeneration",
        get: function() {
            return this._imageLoadVersion
        }
    }]), F
}(__m1.Component)), void 0
