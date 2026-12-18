// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './UIUtil';
import * as __m3 from './GameConfig';
import * as __m4 from './SceneItemConfig';
import * as __m5 from './animation-util';
import * as __m6 from './SoundConfig';
import * as __m7 from './SpriteOutlineGlow';
import * as __m8 from './PhotoHintStyle';
import * as __m9 from './ProjectileUtil';
import * as __m10 from './ItemAssets';
import * as __m11 from './content/FlatItem';
import * as __m12 from './content/CrySession';
let __exp_Part3Item;
export {
    __exp_Part3Item as Part3Item
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Part3Item":
            __exp_Part3Item = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L;
void 0, __export("Part3Item", function(e) {
    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).data = null, t.nIndex = -1, t.nType = -1, t.strID = "", t.bOpen = !1, t.eState = __m3.EItemState.Normal, t.part3ItemMgr = null, t.ndImg = null, t.prefabRoot = null, t.ndTouch = null, t.bGuideAct = !1, t
    }
    __m0.inheritsLoose(x, e);
    var h = x.prototype;
    return h.init = function(e, t, n) {
        this.nIndex = e, this.part3ItemMgr = n, this.node.active = !0, t ? (this.nType = __m4.getSceneItemType(t.id, t.kind), this.strID = t.id, this.data = t, this.node.position = new __m1.Vec3(t.x, t.y, 0), this.node.angle = t.angle, this.node.scale = new __m1.Vec3(t.scaleX, t.scaleY, 1), this.node.name = this.strID, this.eState = __m3.EItemState.Normal) : console.error("data is null")
    }, h.loadType = function(e) {
        var t = this,
            n = this.getPrefabPath(this.data.id),
            x = this.data.id;
        if (__m11.isPackItem(x)) return __m10.itemAssets.loadSpriteFrame(x).then(function(i) {
            if (!i || null == t.node || !t.node.isValid || !t.data) return e(i);
            __m11.mountFlatItem(t, i, x);
            var r = function() {
                "hamster" === t.data.kind ? __m11.tremble(t.ndImg) : (t.data.hide || t.data.fake) && __m11.wiggle(t.ndImg), e(i)
            };
            return t.data.hide ? __m10.itemAssets.loadSpriteFrame(x + "_hide").then(function(n) {
                var x;
                n && null != (x = t.ndImg) && x.isValid && (x = t.ndImg.getComponent(__m1.Sprite)) && (x.spriteFrame = n), r()
            })["catch"](r) : r()
        })["catch"](function(t) {
            console.error("Part3Item pack load failed:", x, t), e(void 0, t)
        });
        __m10.itemAssets.loadPrefab(x).then(function(n) {
            var x;
            if (n && null != (x = t.node) && x.isValid && t.data) {
                var i = __m1.instantiate(n);
                t.prefabRoot = i, i.parent = t.node, t.ndImg = __m2.uiUtil.getNode(i, "img"), t.ndTouch = __m2.uiUtil.getNode(i, "ndTouch", !1), e(n)
            } else e(n)
        })["catch"](function(t) {
            console.error("Part3Item prefab load failed:", n, t), e(void 0, t)
        })
    }, h.fly = function() {
        this.eState === __m3.EItemState.Normal && this.part3ItemMgr.checkFly(this) && (this.data && this.data.hide && __m12.crySession.markFound(), this.eState = __m3.EItemState.Fly)
    }, h.flyToPart1 = function(e, t) {
        var n = this;
        this.bGuideAct && (this.bGuideAct = !1, __m1.Tween.stopAllByTarget(this.ndImg), __m7.SpriteOutlineGlow.clear(this.ndImg));
        var x = __m2.uiUtil.getNode(this.part3ItemMgr.gameLayer.node, "ndAction"),
            c = __m2.uiUtil.getNode(e, "ndInfo/ndAction"),
            u = this.node.worldPosition.clone();
        this.node.removeFromParent(), this.node.parent = x, this.node.worldPosition = u;
        var f = this.ndImg.getComponent(__m1.Sprite),
            l = 110 / this.ndImg.getComponent(__m1.UITransform).width,
            d = 130 / this.ndImg.getComponent(__m1.UITransform).height,
            h = this.data.scaleX > 0 ? 1 : -1,
            v = this.data.scaleY > 0 ? 1 : -1,
            y = Math.min(l, d, 1),
            _ = new __m1.Vec3(y * h, y * v, y),
            S = u.clone().add3f(0, 20, 0),
            w = u.clone().add3f(0, 15, 0),
            k = this.node.scale.clone().multiply3f(1.2, 1.2, 1.2).multiply(this.part3ItemMgr.ndContent.scale),
            P = this.node.scale.clone().multiply3f(1.1, 1.1, 1.1).multiply(this.part3ItemMgr.ndContent.scale);
        __m1.tween(this.node).to(.15, {
            worldPosition: S,
            scale: k
        }, {
            easing: "quadOut"
        }).to(.1, {
            worldPosition: w,
            scale: P
        }, {
            easing: "quadInOut"
        }).delay(.2).call(function() {
            __m9.throwTo(n.node, e, function() {
                __m6.playItemFallBoxSound(n.strID), __m5.AnimationUtil.playAnimation(e), t(n.nType), n.remove()
            }, {
                arcHeight: 150,
                rotateRange: {
                    min: -40,
                    max: 40
                },
                minDuration: __m3.ITEM_FLY_DURATION_MIN,
                maxDuration: __m3.ITEM_FLY_DURATION_MAX,
                speed: __m3.ITEM_FLY_SPEED,
                endScale: _,
                apexParent: c,
                airScale: .08
            })
        }).start()
    }, h.flyToPart2 = function(e, t) {
        var n = this,
            x = __m2.uiUtil.getNode(this.part3ItemMgr.gameLayer.node, "ndAction"),
            r = this.node.worldPosition.clone();
        this.node.removeFromParent(), this.node.parent = x, this.node.worldPosition = r;
        var c = this.ndImg.getComponent(__m1.Sprite),
            u = __m3.PART2_ITEM_WIDTH / this.ndImg.getComponent(__m1.UITransform).width,
            f = __m3.PART2_ITEM_HEIGHT / this.ndImg.getComponent(__m1.UITransform).height,
            l = this.data.scaleX > 0 ? 1 : -1,
            d = this.data.scaleY > 0 ? 1 : -1,
            h = Math.min(u, f, 1),
            v = new __m1.Vec3(h * l, h * d, h),
            S = r.clone().add3f(0, 20, 0),
            w = r.clone().add3f(0, 15, 0),
            k = this.node.scale.clone().multiply3f(1.2, 1.2, 1.2).multiply(this.part3ItemMgr.ndContent.scale),
            T = this.node.scale.clone().multiply3f(1.1, 1.1, 1.1).multiply(this.part3ItemMgr.ndContent.scale);
        __m1.tween(this.node).to(.15, {
            worldPosition: S,
            scale: k
        }, {
            easing: "quadOut"
        }).to(.1, {
            worldPosition: w,
            scale: T
        }, {
            easing: "quadInOut"
        }).call(function() {
            __m9.throwTo(n.node, e, function() {
                t(n.strID, n, 0)
            }, {
                arcHeight: 100,
                rotateBy: 0,
                speed: __m3.ITEM_FLY_SPEED,
                minDuration: __m3.ITEM_FLY_DURATION_MIN,
                maxDuration: __m3.ITEM_FLY_DURATION_MAX,
                endScale: v,
                airScale: .04
            })
        }).start()
    }, h.playFloat = function(e, t) {
        void 0 === e && (e = 10), void 0 === t && (t = 1.2);
        var n = this.ndImg.position.clone(),
            x = new __m1.Vec3(n.x, n.y + e, n.z);
        __m1.Tween.stopAllByTarget(this.ndImg), __m1.tween(this.ndImg).to(t, {
            position: x
        }, {
            easing: "sineInOut"
        }).to(t, {
            position: n
        }, {
            easing: "sineInOut"
        }).union().repeatForever().start()
    }, h.changeHintState = function(e) {
        __m1.Tween.stopAllByTarget(this.ndImg);
        var t = this.ndImg.getChildByName(__m7.SpriteOutlineGlow.EFFECT_NODE_NAME);
        if (!e) return this.ndImg.scale = new __m1.Vec3(1, 1, 1), __m7.SpriteOutlineGlow.clear(this.ndImg), void(t && t.destroy());
        if (t && (__m7.SpriteOutlineGlow.clear(this.ndImg), t.destroy()), this.itemKind !== __m4.ESceneItemKind.Photo) __m7.SpriteOutlineGlow.glow(this.ndImg, 12, __m1.Color.YELLOW, 1), __m1.tween(this.ndImg).to(.5, {
            scale: new __m1.Vec3(1.06, 1.06, 1.06)
        }, {
            easing: "quadInOut"
        }).to(.5, {
            scale: new __m1.Vec3(1, 1, 1)
        }, {
            easing: "quadInOut"
        }).union().repeatForever().start();
        else {
            this.ndImg.scale = new __m1.Vec3(1, 1, 1);
            var n = __m8.PHOTO_HINT_STYLE,
                x = n.colorRGB,
                a = x[0],
                u = x[1],
                f = x[2];
            __m7.SpriteOutlineGlow.pulseGlow(this.ndImg, n.minRadius, n.maxRadius, n.period, new __m1.Color(a, u, f, 255), n.strength)
        }
    }, h.getSiblingIndex = function() {
        return this.node.getSiblingIndex()
    }, h.getRect = function() {
        return this.ndImg ? this.ndImg.getComponent(__m1.UITransform).getBoundingBoxToWorld() : null
    }, h.getPrefabPath = function(e) {
        return "prefab/type/" + e
    }, h.remove = function() {
        this.node.destroy()
    }, h.clear = function() {
        this.data = null, this.nIndex = -1, this.nType = -1, this.strID = "", this.eState = __m3.EItemState.Normal, this.node.bShaking = !1, this.ndImg = null, this.prefabRoot = null, this.ndTouch = null, __m1.Tween.stopAllByTarget(this.node), this.remove()
    }, h.showPolygonCollider = function(e, t) {
        if (void 0 === t && (t = !0), null == e || !e.isValid) return null;
        var n = e.getComponent(__m1.PolygonCollider2D);
        if (!n || n.points.length < 3) return null;
        var x = this.getComponent(__m1.Graphics);
        x || (x = this.addComponent(__m1.Graphics)), x.clear(), x.lineWidth = 4, x.strokeColor = __m1.Color.RED, x.fillColor = new __m1.Color(255, 0, 0, 200);
        var i = n.offset,
            r = n.points,
            a = r[0];
        x.moveTo(a.x + i.x, a.y + i.y);
        for (var o = 1; o < r.length; o++) {
            var u = r[o];
            x.lineTo(u.x + i.x, u.y + i.y)
        }
        return x.close(), t && x.fill(), x.stroke(), x
    }, __m0.createClass(x, [{
        key: "itemKind",
        get: function() {
            var e, t;
            return null != (e = null == (t = this.data) ? void 0 : t.kind) ? e : __m4.ESceneItemKind.Order
        }
    }, {
        key: "isSpecial",
        get: function() {
            return !__m4.getSceneItemDefinition(this.itemKind).requiresOrder
        }
    }]), x
}(__m1.Component)), void 0
