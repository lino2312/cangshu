// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './ConfigLoader';
import * as __m4 from './Config';
import * as __m5 from './ItemAssets';
import * as __m6 from './PolygonHitUtil';
import * as __m7 from './UIUtil';
import * as __m8 from './UndoControl';
import * as __m9 from './AudioManager';
import * as __m10 from './MListView';
import * as __m11 from './SceneItemConfig';
import * as __m12 from './GameSimulationApi';
import * as __m13 from './LevelBackgroundAssets';
import * as __m14 from './LevelBackgroundView';
import * as __m15 from './LevelConfigFactory';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _ts_values as x
} from './_swc_runtime';
let __exp_editor1;
export {
    __exp_editor1 as editor1
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "editor1":
            __exp_editor1 = v;
            break;
    }
    return v;
}
var i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee, et, en, ex, ei, er, ea, es, eo, ec, eu, ef, el, ed, eh, eb, ev;
var ep, em, eg, ey, e_, eS, ew, ek, eT, eI, eA, eP = {
    MbxDf: "ndOrderList",
    yQpJb: function(e, t) {
        return e == t
    },
    lwPuH: "btnMore",
    lolUl: "btnQian",
    NCWyO: "新增订单类型不能为空!",
    MrsqE: function(e, t) {
        return e != t
    }
};
void 0;
var eC = __m1._decorator.ccclass,
    eL = __m1._decorator.property,
    eE = ((ep = eE || {})[ep.Move = 0] = "Move", ep[ep.Del = 1] = "Del", ep[ep.Add = 2] = "Add", ep[ep.Transform = 3] = "Transform", ep),
    eM = new __m1.Color(255, 255, 255, 255),
    eO = new __m1.Color(255, 255, 0, 255),
    eN = new __m1.Color(255, 0, 0, 255),
    eR = new __m1.Color(0, 255, 0, 255),
    eD = new __m1.Color(0, 255, 0, 255),
    eB = new __m1.Color(255, 255, 255, 255);
__export("editor1", (em = eC("editor1"), eg = eL(__m1.Node), ey = eL(__m1.Node), e_ = eL(__m1.Node), eS = eL(__m1.Node), em((ek = __m0.applyDecoratedDescriptor((ew = function(e) {
    var i, l, d, V, ep, em, eg, ey, e_, eS, ew = {
        XZSIA: function(e, t) {
            return e != t
        },
        eVitN: function(e, t) {
            return e === t
        },
        KdtqV: "btnTypeItem/labUse",
        qseYE: function(e, t) {
            return e / t
        },
        ArJVP: "img",
        svOge: function(e, t) {
            return e + t
        }
    };

    function eC() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, eP.MbxDf, ek, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "btnOrderTmp", eT, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "btnPictureTmp", eI, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "ndItemTmp", eA, __m0.assertThisInitialized(t)), t._nOrderIndex = 0, t._itemGroups = [], t._nDelIndex = -1, t._nAddOrderType = -1, t._nCurSelectOrderIndex = -1, t._ndCurSelectItem = null, t._nCurLevel = -1, t._backgroundView = null, t._backgroundSpriteFrame = null, t._backgroundLoadVersion = 0, t._levelLoadVersion = 0, t._tRecoverData = [], t._nUUID = 0, t._editBox = null, t._ndItemCommon = void 0, t._bShowOrder = !1, t._bKadian = !1, t._pictureListRequest = 0, t._addItemKind = __m11.ESceneItemKind.Order, t._lastAddOrderTypeByKind = new Map, t._specialItemTypes = [], t._itemGesture = "idle", t._layerWheelHideTime = 0, t._itemHandleStates = new WeakMap, t._selectedWorldPosition = null, t._commonWorldPosition = null, t._pointerDown = !1, t._rightMouseHeld = !1, t._ignoreRightGesture = !1, t._spacePressed = !1, t._gestureScrollView = null, t._gestureScrollEnabled = !0, t._endItemMove = null, t._moveItemToPointer = null, t._rotationPointerAngle = null, t._sceneItemPress = null, t._orderScrollTrack = null, t._orderScrollThumb = null, t._orderScrollGrab = null, t.onBrowserMouseDown = function(e) {
            var n;
            if (t.enabledInHierarchy && e.target === __m1.game.canvas && 2 === e.button) return "move" === t._itemGesture || t._pointerDown || null != (n = t._sceneItemPress) && n.confirmed || t.hasOpenEditorPanel() || t.isEditingText() ? (t._ignoreRightGesture = !0, e.preventDefault(), void e.stopImmediatePropagation()) : void(t._rightMouseHeld = !0)
        }, t.onBrowserMouseUp = function(e) {
            2 === e.button && t._ignoreRightGesture ? (t._ignoreRightGesture = !1, e.preventDefault(), e.stopImmediatePropagation()) : Promise.resolve().then(function() {
                2 === e.button ? (t._rightMouseHeld = !1, t.finishQuickRotate()) : 0 === e.button && (t.finishSceneItemPress(), null == t._endItemMove || t._endItemMove(), t._pointerDown = !1, t._orderScrollGrab = null)
            })
        }, t.onEditorContextMenu = function(e) {
            return e.preventDefault()
        }, t.resetEditorInput = function() {
            t._layerWheelHideTime = 0, t.finishSceneItemPress(), null == t._endItemMove || t._endItemMove(), t.finishQuickRotate(), t._rightMouseHeld = !1, t._ignoreRightGesture = !1, t._pointerDown = !1, t._spacePressed = !1, t._orderScrollGrab = null, t.setItemHandlesTransparent(t.hasOpenEditorPanel())
        }, t._bInitDelOrderUI = !1, t._bInitAddOrderUI = !1, t._bInitItemHandleUI = !1, t._ndHandleItem = null, t._colorHandleItemOld = null, t._bInitDelAllUI = !1, t
    }
    __m0.inheritsLoose(eC, e);
    var eL = eC.prototype;
    return eL.getEditorItems = function() {
        var e = this;
        return __m7.uiUtil.getNode(this.node, "ndBg/imgBg").children.filter(function(t) {
            var n;
            return t !== (null == (n = e._backgroundView) ? void 0 : n.node)
        })
    }, eL.clearEditorItems = function() {
        for (var e, t = __m0.createForOfIteratorHelperLoose(this.getEditorItems()); !(e = t()).done;) {
            var n = e.value;
            n.removeFromParent(), n.destroy()
        }
    }, eL.getItemBottomIndex = function() {
        var e;
        return null != (e = this._backgroundView) && e.node ? 1 : 0
    }, eL.releaseBackgroundImage = function() {
        var e = this._backgroundSpriteFrame;
        this._backgroundSpriteFrame = null, e && __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            e.isValid && e.decRef()
        })
    }, eL.hasOpenEditorPanel = function() {
        return this.node.children.some(function(e) {
            return e.name.startsWith("ndPop") && e.activeInHierarchy
        })
    }, eL.isEditingText = function() {
        return this.node.getComponentsInChildren(__m1.EditBox).some(function(e) {
            return e.isFocused()
        })
    }, eL.canUseItemShortcuts = function() {
        return this.enabledInHierarchy && __m1.isValid(this._ndCurSelectItem, !0) && this._ndCurSelectItem.activeInHierarchy && !this.hasOpenEditorPanel() && !this.isEditingText()
    }, eL.stopEditorEvent = function(e) {
        e.propagationStopped = !0, e.propagationImmediateStopped = !0
    }, eL.initEditorInput = function() {
        this.node.on(__m1.Node.EventType.MOUSE_DOWN, this.onEditorMouseDown, this, !0), this.node.on(__m1.Node.EventType.MOUSE_MOVE, this.onEditorMouseMove, this, !0), this.node.on(__m1.Node.EventType.MOUSE_UP, this.onEditorMouseUp, this, !0), this.node.on(__m1.Node.EventType.MOUSE_WHEEL, this.onEditorMouseWheel, this, !0);
        for (var e, n = 0, x = [__m1.Node.EventType.TOUCH_START, __m1.Node.EventType.TOUCH_MOVE, __m1.Node.EventType.TOUCH_END, __m1.Node.EventType.TOUCH_CANCEL]; n < x.length; n++) {
            var i = x[n];
            this.node.on(i, this.onEditorTouch, this, !0)
        }
        __m1.input.on(__m1.Input.EventType.KEY_DOWN, this.onEditorKeyDown, this), __m1.input.on(__m1.Input.EventType.KEY_UP, this.onEditorKeyUp, this), __m1.input.on(__m1.Input.EventType.MOUSE_UP, this.onEditorMouseUp, this), "undefined" != ("u" < typeof window ? "undefined" : t._(window)) && (window.addEventListener("mousedown", this.onBrowserMouseDown, !0), window.addEventListener("mouseup", this.onBrowserMouseUp, !0), window.addEventListener("blur", this.resetEditorInput), null == (e = __m1.game.canvas) || e.addEventListener("contextmenu", this.onEditorContextMenu)), __m1.game.on(__m1.Game.EVENT_HIDE, this.resetEditorInput, this)
    }, eL.onEditorTouch = function(e) {
        var t, n = this;
        if (this._rightMouseHeld || "rotate" === this._itemGesture) return "idle" !== this._itemGesture || e.type !== __m1.Node.EventType.TOUCH_END && e.type !== __m1.Node.EventType.TOUCH_CANCEL ? void this.stopEditorEvent(e) : void(e.type = __m1.Node.EventType.TOUCH_CANCEL);
        if (e.type === __m1.Node.EventType.TOUCH_START && "idle" === this._itemGesture && !this._pointerDown && !this._sceneItemPress && !this.hasOpenEditorPanel() && !this.isEditingText() && this.isScenePointerEvent(e)) {
            var x = this.findSceneItemAtPointer(e);
            if (x) {
                var i = this._sceneItemPress = {
                    item: x,
                    location: e.getUILocation().clone(),
                    confirmed: !1
                };
                return Promise.resolve().then(function() {
                    n._sceneItemPress !== i || n._rightMouseHeld || n.confirmSceneItemPress()
                }), void this.stopEditorEvent(e)
            }
        }
        if (this._sceneItemPress) {
            if (e.type === __m1.Node.EventType.TOUCH_MOVE) return this.moveSceneItemPress(e.getUILocation()), void this.stopEditorEvent(e);
            if (e.type === __m1.Node.EventType.TOUCH_END || e.type === __m1.Node.EventType.TOUCH_CANCEL) return e.type === __m1.Node.EventType.TOUCH_END && (this.confirmSceneItemPress(), this.moveSceneItemPress(e.getUILocation())), this.finishSceneItemPress(), void this.stopEditorEvent(e)
        }
        "move" === this._itemGesture && e.target !== (null == (t = this._ndCurSelectItem) ? void 0 : t.getChildByName("btnMove")) && this.stopEditorEvent(e)
    }, eL.onEditorMouseDown = function(e) {
        var t;
        if (e.getButton() !== __m1.EventMouse.BUTTON_LEFT) {
            if (e.getButton() === __m1.EventMouse.BUTTON_RIGHT && (this._rightMouseHeld = !0, !("idle" !== this._itemGesture || this._pointerDown || null != (t = this._sceneItemPress) && t.confirmed) && (this._sceneItemPress = null, this.canUseItemShortcuts()))) {
                for (var n = e.target; n && n !== this.node; n = n.parent)
                    if ("ndUI" === n.name || n.name.startsWith("ndPop")) return;
                this._itemGesture = "rotate", this.pauseSceneScroll(__m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView)), this.setItemHandlesTransparent(!0), this._rotationPointerAngle = this.getRotationPointerAngle(e.getUILocation()), this.stopEditorEvent(e)
            }
        } else {
            if ("rotate" === this._itemGesture) return void this.stopEditorEvent(e);
            if (this._pointerDown = !0, this._sceneItemPress) this.confirmSceneItemPress();
            else if ("idle" === this._itemGesture && !this._rightMouseHeld && !this.hasOpenEditorPanel() && !this.isEditingText() && this.isScenePointerEvent(e)) {
                var x = this.findSceneItemAtPointer(e);
                x && (this._sceneItemPress = {
                    item: x,
                    location: e.getUILocation().clone(),
                    confirmed: !1
                }, this.confirmSceneItemPress())
            }
        }
    }, eL.onEditorMouseMove = function(e) {
        var t, n;
        null != (t = this._sceneItemPress) && t.confirmed ? (this.moveSceneItemPress(e.getUILocation()), this.stopEditorEvent(e)) : "rotate" === this._itemGesture ? (this.rotateItemTowards(e.getUILocation()), this.stopEditorEvent(e)) : "move" === this._itemGesture && (null == (n = this._moveItemToPointer) || n.call(this, e.getUILocation()), this.stopEditorEvent(e))
    }, eL.onEditorMouseUp = function(e) {
        if (e.getButton() === __m1.EventMouse.BUTTON_RIGHT) this._rightMouseHeld = !1, this.finishQuickRotate();
        else if (e.getButton() === __m1.EventMouse.BUTTON_LEFT) {
            var t, n;
            this._pointerDown = !1, null != (t = this._sceneItemPress) && t.confirmed && this.moveSceneItemPress(e.getUILocation()), this.finishSceneItemPress(), null == (n = this._endItemMove) || n.call(this), this._orderScrollGrab = null
        }
    }, eL.getRotationPointerAngle = function(e) {
        var t = this._ndCurSelectItem.getComponent(__m1.UITransform).convertToNodeSpaceAR(new __m1.Vec3(e.x, e.y));
        return t.x * t.x + t.y * t.y < 1 ? null : Math.atan2(t.y, t.x)
    }, eL.rotateItemTowards = function(e) {
        var t = this._ndCurSelectItem;
        if (__m1.isValid(t, !0) && t.activeInHierarchy && !this.hasOpenEditorPanel()) {
            var n = this.getRotationPointerAngle(e);
            if (null !== n) {
                if (null !== this._rotationPointerAngle) {
                    var x = n - this._rotationPointerAngle,
                        i = Math.atan2(Math.sin(x), Math.cos(x));
                    __m7.uiUtil.getNode(t, "img").angle += 180 * i / Math.PI
                }
                this._rotationPointerAngle = n
            }
        } else this.finishQuickRotate()
    }, eL.finishQuickRotate = function() {
        "rotate" === this._itemGesture && (this._itemGesture = "idle", this._rotationPointerAngle = null, this.resumeSceneScroll(), this.setItemHandlesTransparent(!1))
    }, eL.pauseSceneScroll = function(e) {
        this._gestureScrollView !== e && (this._gestureScrollView = e, this._gestureScrollEnabled = e.enabled, e.stopAutoScroll(), e.enabled = !1)
    }, eL.resumeSceneScroll = function() {
        __m1.isValid(this._gestureScrollView) && (this._gestureScrollView.enabled = this._gestureScrollEnabled), this._gestureScrollView = null
    }, eL.setItemHandlesTransparent = function(e) {
        e = e || this._layerWheelHideTime > 0;
        for (var t = 0, n = [this._ndCurSelectItem, this._ndItemCommon]; t < n.length; t++) {
            var x = n[t];
            if (__m1.isValid(x) && this._itemHandleStates.get(x) !== e) {
                for (var i = 0, r = ["btnMove", "btnMore"]; i < r.length; i++) {
                    var a = r[i],
                        o = x.getChildByName(a);
                    o && ((o.getComponent(__m1.UIOpacity) || o.addComponent(__m1.UIOpacity)).opacity = 255 * !e)
                }
                this._itemHandleStates.set(x, e)
            }
        }
    }, eL.recordItemTransform = function(e) {
        var t = __m7.uiUtil.getNode(e, "img");
        this.addRecoverData({
            type: eE.Transform,
            node: e,
            nUUID: e.nUUID,
            scale: t.scale.clone(),
            nSiblingIndex: e.getSiblingIndex()
        })
    }, eL.isScenePointerEvent = function(e) {
        for (var t = e.target === this.node, n = e.target; n && n !== this.node; n = n.parent) {
            if ("ndUI" === n.name || n.name.startsWith("ndPop") || "btnMove" === n.name || "btnMore" === n.name) return !1;
            "ndBg" === n.name && (t = !0)
        }
        return t
    }, eL.findSceneItemAtPointer = function(e) {
        for (var t, n = null, x = __m0.createForOfIteratorHelperLoose(this._itemGroups); !(t = x()).done;)
            for (var i, r = t.value, a = __m0.createForOfIteratorHelperLoose(r.items); !(i = a()).done;) {
                var o = i.value;
                if (__m1.isValid(o, !0) && o.activeInHierarchy) {
                    var u = __m7.uiUtil.getNode(o, "img/img/img", !1);
                    null != u && u.getComponent(__m1.UITransform) && __m6.PolygonHitUtil.isTouchInsidePolygon(u, e) && (!n || o.getSiblingIndex() > n.getSiblingIndex()) && (n = o)
                }
            }
        return n
    }, eL.selectSceneItem = function(e) {
        var t, n = this._ndCurSelectItem;
        if (__m1.isValid(n, !0) && n !== e) {
            __m7.uiUtil.setNodeVisible(n, "btnMove", !1), __m7.uiUtil.setNodeVisible(n, "btnMore", !1);
            var x, i = eP.yQpJb(null, x = __m7.uiUtil.getNode(n, "img/img/img", !1)) ? void 0 : x.getComponent(__m1.Sprite);
            i && (i.color = n.nOrderIndex === this._nCurSelectOrderIndex ? eN : eB)
        }
        this._ndCurSelectItem = e, __m7.uiUtil.setNodeVisible(e, "btnMove", !0), __m7.uiUtil.setNodeVisible(e, eP.lwPuH, !0);
        var r = null == (t = __m7.uiUtil.getNode(e, "img/img/img", !1)) ? void 0 : t.getComponent(__m1.Sprite);
        r && (r.color = eD), this.changeCommonItemState(!0)
    }, eL.confirmSceneItemPress = function() {
        var e = this._sceneItemPress;
        e && !e.confirmed && ("idle" === this._itemGesture && !this._rightMouseHeld && !this.hasOpenEditorPanel() && __m1.isValid(e.item, !0) && e.item.activeInHierarchy && this.enabledInHierarchy ? (e.confirmed = !0, this.selectSceneItem(e.item), this.pauseSceneScroll(__m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView))) : this.finishSceneItemPress())
    }, eL.moveSceneItemPress = function(e) {
        var t, n = this._sceneItemPress;
        if (null != n && n.confirmed)
            if (__m1.isValid(n.item, !0) && n.item.activeInHierarchy && !this.hasOpenEditorPanel()) {
                var x = e.x - n.location.x,
                    i = e.y - n.location.y;
                "idle" === this._itemGesture && x * x + i * i >= 16 && this.beginItemMove(n.item, n.location), "move" === this._itemGesture && (null == (t = this._moveItemToPointer) || t.call(this, e))
            } else this.finishSceneItemPress()
    }, eL.finishSceneItemPress = function() {
        var e;
        this._sceneItemPress && (this._sceneItemPress = null, null == (e = this._endItemMove) || e.call(this), this.resumeSceneScroll())
    }, eL.beginItemMove = function(e, t) {
        var n = this;
        if ("idle" === this._itemGesture && !this.hasOpenEditorPanel() && this._ndCurSelectItem === e && !this._rightMouseHeld && __m1.isValid(e, !0) && e.activeInHierarchy && this.enabledInHierarchy) {
            var x = e.parent.getComponent(__m1.UITransform),
                i = x.convertToNodeSpaceAR(new __m1.Vec3(t.x, t.y)),
                r = e.position.clone();
            this._itemGesture = "move", this.pauseSceneScroll(__m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView)), this.setItemHandlesTransparent(!0);
            var a = t.x,
                o = t.y;
            this._moveItemToPointer = function(t) {
                if (t.x !== a || t.y !== o) {
                    a = t.x, o = t.y;
                    var n = x.convertToNodeSpaceAR(new __m1.Vec3(t.x, t.y));
                    e.setPosition(r.x + n.x - i.x, r.y + n.y - i.y, r.z)
                }
            }, this._endItemMove = function() {
                n._itemGesture = "idle", n._endItemMove = null, n._moveItemToPointer = null, n.resumeSceneScroll(), n.setItemHandlesTransparent(!1)
            }, this.addRecoverData({
                node: e,
                strID: e.name,
                nUUID: e.nUUID,
                pos: r,
                type: eE.Move,
                nSiblingIndex: e.getSiblingIndex(),
                nOrderIndex: e.nOrderIndex
            })
        }
    }, eL.onEditorKeyDown = function(e) {
        if (e.keyCode === __m1.KeyCode.SPACE && !this._spacePressed && (this._spacePressed = !0, this.canUseItemShortcuts())) {
            var t = this._ndCurSelectItem;
            this.recordItemTransform(t);
            var n = __m7.uiUtil.getNode(t, "img");
            n.setScale(-n.scale.x, n.scale.y, n.scale.z)
        }
    }, eL.onEditorKeyUp = function(e) {
        e.keyCode === __m1.KeyCode.SPACE && (this._spacePressed = !1)
    }, eL.onEditorMouseWheel = function(e) {
        if (this.enabledInHierarchy) {
            var t = e.getScrollY();
            if (t) {
                var n = __m7.uiUtil.getNode(this.node, "ndPopAddOrder");
                if (n.activeInHierarchy) {
                    var x = __m7.uiUtil.getNode(n, "ndBg/ndListView").getComponent(__m1.ScrollView);
                    return x && this.scrollOrderListTo(x.getScrollOffset().y - 100 * Math.sign(t)), void this.stopEditorEvent(e)
                }
                if (this.canUseItemShortcuts()) {
                    for (var i = e.target; i && i !== this.node; i = i.parent)
                        if ("ndUI" === i.name) return;
                    var r = this._ndCurSelectItem,
                        a = r.getSiblingIndex(),
                        o = Math.max(this.getItemBottomIndex(), Math.min(r.parent.children.length - 1, a + Math.sign(t)));
                    this._layerWheelHideTime = .2, this.setItemHandlesTransparent(!0), a !== o && (this.recordItemTransform(r), r.setSiblingIndex(o)), this.stopEditorEvent(e)
                }
            }
        }
    }, eL.onDisable = function() {
        this.resetEditorInput()
    }, eL.onDestroy = function() {
        var e, n;
        ++this._backgroundLoadVersion, ++this._levelLoadVersion, null == (e = this._backgroundView) || e.dispose(), this.releaseBackgroundImage(), this.resetEditorInput(), __m1.input.off(__m1.Input.EventType.KEY_DOWN, this.onEditorKeyDown, this), __m1.input.off(__m1.Input.EventType.KEY_UP, this.onEditorKeyUp, this), __m1.input.off(__m1.Input.EventType.MOUSE_UP, this.onEditorMouseUp, this), this.node.targetOff(this), __m1.game.off(__m1.Game.EVENT_HIDE, this.resetEditorInput, this), "undefined" != ("u" < typeof window ? "undefined" : t._(window)) && (window.removeEventListener("mousedown", this.onBrowserMouseDown, !0), window.removeEventListener("mouseup", this.onBrowserMouseUp, !0), window.removeEventListener("blur", this.resetEditorInput), null == (n = __m1.game.canvas) || n.removeEventListener("contextmenu", this.onEditorContextMenu))
    }, eL.getEditorTypeConfig = function(e) {
        return void 0 === e && (e = __m11.ESceneItemKind.Order), e === __m11.ESceneItemKind.Order ? __m3.getItemTypeConfig() : new Map(this._specialItemTypes.filter(function(t) {
            return t.kind === e
        }).map(function(e) {
            return [e.type, e]
        }))
    }, eL.onLoad = (i = __m0.asyncToGenerator(function() {
        var e, t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return __m1.view.setDesignResolutionSize(1460, 1560, __m1.ResolutionPolicy.FIXED_HEIGHT), __m2.GameApp.res || (__m2.GameApp.init(), t = new __m1.Node("PersistRootNode"), __m1.director.addPersistRootNode(t), __m2.GameApp.audio = t.addComponent(__m9.AudioManager)), this.addComponent(__m8.UndoController).init(this), null != (x = globalThis.Editor) && ew.XZSIA(null, e = x.Message) && e.request && (__m2.GameApp.res.releaseBundle(__m4.Bundle.ASSETS_BUNDLE), __m2.GameApp.res.releaseBundle(__m4.Bundle.ASSETS_LEVEL), __m2.GameApp.res.releaseBundle(__m4.Bundle.CONFIG)), [4, this.warnDuplicateItemAssets()];
                case 1:
                    return n.sent(), [4, __m3.loadItemTypeConfig()];
                case 2:
                    return n.sent(), i = this, r = "_specialItemTypes", [4, __m3.LoadConfigForEditor("json/specialitemtype")];
                case 3:
                    return i[r] = n.sent(), [4, __m3.loadAllLevelConfig()];
                case 4:
                    return n.sent(), this.changeAddOrderUIState(!1), this.changeDelOrderUIState(!1), this.changeItemMoreHandleUIState(!1), this.changeDelAllUIState(!1), this.initButton(), this.initView(), this.initEditorInput(), [2]
            }
        })
    }), function() {
        return i.apply(this, arguments)
    }), l = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, u, f, l, d, h, b, v, p, m, g, y, _, S, w;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (n.trys.push([0, 9, , 10]), !(null != (t = globalThis.Editor) && null != (e = t.Message) && e.request)) return [3, 2];
                    return [4, t.Message.request("polygon-collider-tools", "check-item-duplicates", !0)];
                case 1:
                    return [2, void n.sent()];
                case 2:
                    x = new Map, i = 0, r = [__m4.Bundle.ASSETS_BUNDLE, __m4.Bundle.ASSETS_ITEMS], n.label = 3;
                case 3:
                    if (!(i < r.length)) return [3, 8];
                    return o = r[i], [4, __m2.GameApp.res.loadBundle(o)];
                case 4:
                    u = n.sent(), f = __m0.createForOfIteratorHelperLoose([
                        ["prefab/type", __m1.Prefab, "Prefab"],
                        ["texture/type", __m1.SpriteFrame, "图片"]
                    ]), n.label = 5;
                case 5:
                    if ((a = f()).done) return [3, 7];
                    for (h = (d = a.value)[0], b = d[1], v = d[2], p = __m0.createForOfIteratorHelperLoose(u.getDirWithPath(h, b)); !(l = p()).done;) m = l.value.path.replace(/\/spriteFrame$/, ""), g = v + "重复：" + m.slice(m.lastIndexOf("/") + 1), x.has(g) || x.set(g, new Set), x.get(g).add("assets/" + o + "/" + m);
                    n.label = 6;
                case 6:
                    return [3, 5];
                case 7:
                    return i++, [3, 3];
                case 8:
                    if (!(y = [].concat(x).filter(function(e) {
                            return e[1].size > 1
                        })).length) return [2];
                    return _ = "发现重复物品资源，请修复后重新打开编辑器。\n\n" + y.map(function(e) {
                        var t = e[0],
                            n = e[1];
                        return "【" + t + "】\n" + [].concat(n).join("\n")
                    }).join("\n\n"), console.error("[editor]", _), null == globalThis.alert || globalThis.alert(_), [3, 10];
                case 9:
                    return S = n.sent(), w = "物品资源重复检查失败，请检查后重新打开编辑器：" + (S.message || S), console.error("[editor]", w), null == globalThis.alert || globalThis.alert(w), [3, 10];
                case 10:
                    return [2]
            }
        })
    }), eL.warnDuplicateItemAssets = function() {
        return l.apply(this, arguments)
    }, eL.initView = function() {
        var e = this,
            t = __m7.uiUtil.getNode(this.node, "ndUI/EditBox");
        this._editBox = t.getComponent(__m1.EditBox), t.on(__m1.EditBox.EventType.EDITING_DID_ENDED, function(t) {
            __m7.uiUtil.getNode(e.node, "ndUI/EditBox_bg").getComponent(__m1.EditBox).string = t.string
        }, this), __m7.uiUtil.fullScreenBySize(this.node, "ndUI", 2), __m7.uiUtil.fullScreenBySize(this.node, "ndBg", 2)
    }, eL.initButton = function() {
        var e = this;
        __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnAddOrder", function() {
            e._nCurLevel <= 0 ? console.error("请先选择关卡!") : (e._addItemKind = __m11.ESceneItemKind.Order, e.changeAddOrderUIState(!0))
        }), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnAddPhoto", __m0.asyncToGenerator(function() {
            var t, x;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (!(e._nCurLevel <= 0)) return [3, 1];
                        return console.error("请先选择关卡!"), [3, 4];
                    case 1:
                        return n.trys.push([1, 3, , 4]), t = "_specialItemTypes", [4, __m3.LoadConfigForEditor("json/specialitemtype")];
                    case 2:
                        return e[t] = n.sent(), e._addItemKind = __m11.ESceneItemKind.Photo, e.changeAddOrderUIState(!0), [3, 4];
                    case 3:
                        return x = n.sent(), console.error("读取特殊物品分类失败:", x), [3, 4];
                    case 4:
                        return [2]
                }
            })
        })), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnSelectLevel", function() {
            var t, n, x, i = null != (t = null == (n = __m7.uiUtil.getNode(e.node, "ndUI/EditBox").getComponent(__m1.EditBox)) ? void 0 : n.string) ? t : "";
            if ("" != i) {
                var r = parseInt(i);
                r <= 0 ? console.error("关卡号范围错误!") : (null == (x = __m7.uiUtil.getNode(e.node, "ndUI/EditBox_bg").getComponent(__m1.EditBox)) || x.string, e.loadLevelConfig(r)["catch"](function(e) {
                    return console.error("加载关卡失败", r, e)
                }))
            } else console.error("请输入关卡号!")
        }), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnStart", function() {
            e._nCurLevel <= 0 ? console.error("请先选择关卡!") : e.save()
        }), this.initSimulationButton(), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnDelAll", function() {
            e._nCurLevel <= 0 ? console.error("请先选择关卡!") : e.changeDelAllUIState(!0)
        }), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnRecover", function() {
            e._tRecoverData.length <= 0 ? console.error("没有可以恢复的操作!") : e.recover()
        }), __m7.uiUtil.addButtonEvent(this.node, "ndUI/EditBox_bgpos/btnLook", function() {
            var t, n;
            if (e._nCurLevel <= 0) console.error("请先选择关卡!");
            else {
                var x = null != (t = null == (n = __m7.uiUtil.getNode(e.node, "ndUI/EditBox_bgpos").getComponent(__m1.EditBox)) ? void 0 : n.string) ? t : "";
                "" != x ? __m7.uiUtil.getNode(e.node, "ndBg").getComponent(__m1.ScrollView).content.setPosition(new __m1.Vec3(parseInt(x), 0, 0)) : console.error("请输入正确的位置!")
            }
        }), this._ndItemCommon = __m1.instantiate(this.ndItemTmp), this._ndItemCommon.parent = this.node, this._ndItemCommon.setPosition(0, 0), this._ndItemCommon.active = !1, __m7.uiUtil.addButtonEvent(this._ndItemCommon, "btnMore", function() {
            e.changeItemMoreHandleUIState(!0, e._ndCurSelectItem)
        }), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnShowOrder", function() {
            if (e._nCurLevel <= 0) console.error("请先选择关卡!");
            else {
                e._bShowOrder = !e._bShowOrder;
                var t = e._bShowOrder ? "显示全部元素" : "显示选中分组元素";
                __m7.uiUtil.setLabelText(e.node, "ndUI/btnShowOrder/Label", t), e.changeAllItemState()
            }
        })
    }, eL.initSimulationButton = function() {
        var e = this,
            t = __m1.instantiate(__m7.uiUtil.getNode(this.node, "ndUI/btnStart"));
        t.name = "btnSimulateWin", t.parent = __m7.uiUtil.getNode(this.node, "ndUI"), t.setPosition(244, -430, 0), __m7.uiUtil.setLabelText(t, "Label", "模拟通关"), __m7.uiUtil.addButtonEvent(this.node, "ndUI/btnSimulateWin", function() {
            return e.simulateCurrentLayout()
        })
    }, eL.simulateCurrentLayout = function() {
        if (this._nCurLevel <= 0) console.error("[编辑器模拟通关] 请先选择关卡");
        else {
            var e = this._itemGroups.filter(function(e) {
                    return e.kind === __m11.ESceneItemKind.Order
                }).reverse().map(function(e) {
                    return {
                        type: e.type,
                        count: e.items.length
                    }
                }),
                t = this.getEditorItems(),
                n = t.filter(function(e) {
                    return !e.active
                });
            try {
                n.forEach(function(e) {
                    return e.active = !0
                });
                var x = t.map(function(e) {
                        var t, n = __m7.uiUtil.getNode(e, "img/img/img", !1),
                            x = null == n ? void 0 : n.getComponent(__m1.PolygonCollider2D),
                            i = null == n ? void 0 : n.getComponent(__m1.UITransform);
                        if (!n || null == x || !x.enabled || x.points.length < 3 || !i) throw Error("物品资源尚未准备好: " + e.name);
                        var r = null != (t = e.itemKind) ? t : __m11.ESceneItemKind.Order;
                        return {
                            ndImg: n,
                            nType: __m11.getSceneItemType(e.name, r),
                            isSpecial: !__m11.getSceneItemDefinition(r).requiresOrder,
                            getRect: function() {
                                return i.getBoundingBoxToWorld()
                            },
                            getSiblingIndex: function() {
                                return e.getSiblingIndex()
                            }
                        }
                    }),
                    i = __m12.getRequiredUnlocksForLayout(e, x),
                    r = i.part1UnlockCount + i.part2UnlockCount,
                    a = i.won ? "可通关" : i.searchIncomplete ? "结果不确定" : "无法通关",
                    o = "第 " + this._nCurLevel + " 关" + a + "，共需解锁 " + r + " 个（Part2 " + i.part2UnlockCount + " 个，Part1 " + i.part1UnlockCount + " 个）" + (i.reason ? "，" + i.reason : "");
                console.warn("[编辑器模拟通关] " + o, i)
            } catch (e) {
                console.error("[编辑器模拟通关] 无法模拟当前摆放", e)
            } finally {
                n.forEach(function(e) {
                    return e.active = !1
                })
            }
        }
    }, eL.loadLevelConfig = (d = __m0.asyncToGenerator(function(e) {
        var t, i, r, a, o, c, u, f, l, d, h, b, v, p;
        return n._(this, function(m) {
            switch (m.label) {
                case 0:
                    return t = this, i = ++this._levelLoadVersion, this.resetEditorInput(), [4, this.refreshEditorConfigBundle(e)];
                case 1:
                    if (m.sent(), !this.node.isValid || i !== this._levelLoadVersion) return [3, 13];
                    this.clearEditorItems(), this.ndOrderList.removeAllChildren(), this.changePictureList(-1), this._nOrderIndex = 0, this._itemGroups = [], this._nDelIndex = -1, this._nAddOrderType = -1, this._nCurSelectOrderIndex = -1, this._ndCurSelectItem = null, this._tRecoverData = [], this._bShowOrder = !1, this._bKadian = !1, a = this._bShowOrder ? "显示全部元素" : "显示选中分组元素", __m7.uiUtil.setLabelText(this.node, "ndUI/btnShowOrder/Label", a), console.warn("加载关卡", e), this._nCurLevel = e, m.label = 2;
                case 2:
                    return m.trys.push([2, 4, , 6]), [4, __m3.LoadConfigForEditor("json/level/level_" + e)];
                case 3:
                    return r = m.sent(), [3, 6];
                case 4:
                    if (o = m.sent(), !__m3.isConfigNotFoundError(o) || !(c = __m3.getLevelConfigByLevel(e, !0))) throw o;
                    return r = __m15.createEmptyLevelConfig(c), [4, this.saveLevelConfig(JSON.stringify(r), e)];
                case 5:
                    return m.sent(), console.warn("[editor] created empty level config: level_" + e), [3, 6];
                case 6:
                    if (!(u = this.node.isValid && i === this._levelLoadVersion)) return [3, 8];
                    return [4, this.updateBackground(e)];
                case 7:
                    m.sent(), u = this.node.isValid && i === this._levelLoadVersion, m.label = 8;
                case 8:
                    if (!u) return [3, 13];
                    for (__m3.setLevelConfig(r), f = [].concat(r.content), l = !0, d = r.bgPosX || 0, __m7.uiUtil.getNode(this.node, "ndUI/EditBox_bgpos").getComponent(__m1.EditBox).string = d.toString(), __m7.uiUtil.getNode(this.node, "ndUI/EditBox_bg").getComponent(__m1.EditBox).string = r.bg, __m7.uiUtil.getNode(this.node, "ndUI/EditBox_levelName").getComponent(__m1.EditBox).string = r.levelName, __m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView).content.setPosition(new __m1.Vec3(d, 0, 0)), h = r.order.length - 1; h >= 0; h--) this.addOneOrder(r.order[h].type, l), l = !1;
                    b = [].concat(this._itemGroups), v = function() {
                        var e, x, i, a, o, c, u, l, d;
                        return n._(this, function(n) {
                            if (i = null != (e = (x = f[p]).kind) ? e : __m11.ESceneItemKind.Order, !__m11.getSceneItemDefinition(i).requiresOrder) return a = __m11.getSceneItemType(x.id, i), (o = t._itemGroups.find(function(e) {
                                return e.kind === i && e.type === a
                            })) || (t.addOneOrder(a, !1, i), o = t._itemGroups[t._itemGroups.length - 1]), c = t.addOneItem_Load(x, o.index), [2, (o.items.push(c), __m7.uiUtil.setLabelText(o.btn, "labCount", o.items.length), 1)];
                            for (u = 0; u < b.length; u++)
                                if ((l = b[u]).type == __m3.getItemTypeByID(x.id) && r.order[r.order.length - 1 - u].count > l.items.length) {
                                    d = t.addOneItem_Load(x, l.index), l.items.push(d), __m7.uiUtil.setLabelText(l.btn, "labCount", l.items.length);
                                    break
                                } return [2]
                        })
                    }, p = 0, m.label = 9;
                case 9:
                    if (!(p < f.length)) return [3, 12];
                    return [5, x._(v())];
                case 10:
                    m.sent(), m.label = 11;
                case 11:
                    return p++, [3, 9];
                case 12:
                    -1 === this._nCurSelectOrderIndex && this._itemGroups.length > 0 && this.changeSelectOrder(this._itemGroups[0].index), this.changeCommonItemState(!1), this.updateTotalCount(), this.updateRecoverCount(), m.label = 13;
                case 13:
                    return [2]
            }
        })
    }), function(e) {
        return d.apply(this, arguments)
    }), eL.changeCommonItemState = function(e) {
        if (__m1.isValid(this._ndItemCommon)) {
            var t = this.hasOpenEditorPanel();
            if (e = e && !t, this.setItemHandlesTransparent(t || "idle" !== this._itemGesture), this._ndItemCommon.active = e, e) {
                var n, x, i = this._ndCurSelectItem.getWorldPosition(null != (n = this._selectedWorldPosition) ? n : this._selectedWorldPosition = new __m1.Vec3),
                    r = this._ndItemCommon.getWorldPosition(null != (x = this._commonWorldPosition) ? x : this._commonWorldPosition = new __m1.Vec3);
                r.x === i.x && r.y === i.y && r.z === i.z || this._ndItemCommon.setWorldPosition(i)
            }
        }
    }, eL.changeAllItemState = function() {
        for (var e = 0; e < this._itemGroups.length; e++)
            for (var t = this._itemGroups[e], n = t.items.length - 1; n >= 0; n--) t.items[n].active = !this._bShowOrder || t.index == this._nCurSelectOrderIndex
    }, eL.updateBackground = (V = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, c;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (null == (null == (t = __m3.getLevelConfigByLevel(e, !0)) ? void 0 : t.bg)) throw Error("缺少关卡背景配置：" + e);
                    return x = ++this._backgroundLoadVersion, [4, __m13.levelBackgroundAssets.load(t.bg)];
                case 1:
                    return i = n.sent(), this.node.isValid && x === this._backgroundLoadVersion && e === this._nCurLevel && (c = (o = __m7.uiUtil.getNode(this.node, "ndBg/imgBg")).getComponent(__m1.Sprite), __m13.levelBackgroundAssets.isPrefab(i) ? (null != this._backgroundView || (this._backgroundView = new __m14.LevelBackgroundView), r = this._backgroundView.mount(i, o, {
                        level: e
                    }, !0), c.spriteFrame = null, c.enabled = !1, this.releaseBackgroundImage()) : (null == (a = this._backgroundView) || a.dispose(), this._backgroundView = null, i.addRef(), this.releaseBackgroundImage(), this._backgroundSpriteFrame = i, c.enabled = !0, c.spriteFrame = i, r = i), o.getComponent(__m1.UITransform).setContentSize(r.width, r.height), __m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView).content.getComponent(__m1.UITransform).setContentSize(r.width, r.height)), [2]
            }
        })
    }), function(e) {
        return V.apply(this, arguments)
    }), eL.updateTypeCount = function() {
        for (var e = {
                utaqa: function(e, t) {
                    return e === t
                }
            }, t = [], n = 0; n < this._itemGroups.length; n++) {
            var x = this._itemGroups[n];
            x.kind === __m11.ESceneItemKind.Order && -1 == t.indexOf(x.type) && t.push(x.type)
        }
        __m7.uiUtil.setLabelText(this.node, "ndUI/labTypeCount/labCount", t.length.toString()), __m7.uiUtil.setLabelText(this.node, "ndUI/labOrderCount/labCount", this._itemGroups.filter(function(t) {
            return e.utaqa(t.kind, __m11.ESceneItemKind.Order)
        }).length.toString())
    }, eL.updateTotalCount = function() {
        for (var e = 0, t = 0; t < this._itemGroups.length; t++) e += this._itemGroups[t].items.length;
        __m7.uiUtil.setLabelText(this.node, "ndUI/labTotalCount/labCount", e.toString())
    }, eL.updateRecoverCount = function() {
        __m7.uiUtil.setLabelText(this.node, "ndUI/btnRecover/labCount", this._tRecoverData.length.toString())
    }, eL.getOrderIdx = function(e) {
        for (var t = 0; t < this._itemGroups.length; t++)
            if (this._itemGroups[t].index == e) return t;
        return -1
    }, eL.addOneOrder = function(e, t, n) {
        var x = this;
        void 0 === t && (t = !0), void 0 === n && (n = __m11.ESceneItemKind.Order);
        var i = this._itemGroups.find(function(t) {
            return t.kind === n && t.type === e
        });
        if (n !== __m11.ESceneItemKind.Order && i) t && this.changeSelectOrder(i.index);
        else if (-1 != e) {
            var r = this.getEditorTypeConfig(n).get(e);
            if (null == r && n !== __m11.ESceneItemKind.Order && (r = {
                    name: __m11.getSceneItemDefinition(n).name + " " + e
                }), null != r) {
                var a = __m7.uiUtil.getNode(this.node, "ndUI/ndOrderList/view/content"),
                    o = __m1.instantiate(this.btnOrderTmp);
                o.parent = a, o.setPosition(0, 0), o.active = !0, __m7.uiUtil.setLabelText(o, "Label", n === __m11.ESceneItemKind.Order ? r.name : "[" + __m11.getSceneItemDefinition(n).name + "] " + r.name);
                for (var c = 0, u = [eP.lolUl, "btnHou", "btnKadian"]; c < u.length; c++) {
                    var f = u[c];
                    __m7.uiUtil.setNodeVisible(o, f, n === __m11.ESceneItemKind.Order)
                }
                __m7.uiUtil.addButtonEvent(o, null, function() {
                    x.changeSelectOrder(o.nIndex)
                }), __m7.uiUtil.addButtonEvent(o, "btnDelOrder", function() {
                    x._nDelIndex = o.nIndex, x.changeDelOrderUIState(!0)
                }), __m7.uiUtil.addButtonEvent(o, "btnQian", function() {
                    var e = x.getOrderIdx(o.nIndex);
                    if (0 != e && -1 != e) {
                        var t = x._itemGroups[e - 1].btn.position.clone(),
                            n = x._itemGroups[e].btn.position.clone(),
                            i = x._itemGroups[e - 1].btn.getSiblingIndex(),
                            r = x._itemGroups[e].btn.getSiblingIndex(),
                            a = [x._itemGroups[e - 1], x._itemGroups[e]];
                        x._itemGroups[e] = a[0], x._itemGroups[e - 1] = a[1], x._itemGroups[e - 1].btn.setSiblingIndex(i), x._itemGroups[e].btn.setSiblingIndex(r), x._itemGroups[e - 1].btn.setPosition(t), x._itemGroups[e].btn.setPosition(n)
                    }
                }), __m7.uiUtil.addButtonEvent(o, "btnHou", function() {
                    var e = x.getOrderIdx(o.nIndex);
                    if (-1 != e && e != x._itemGroups.length - 1) {
                        var t = x._itemGroups[e].btn.position.clone(),
                            n = x._itemGroups[e + 1].btn.position.clone(),
                            i = x._itemGroups[e].btn.getSiblingIndex(),
                            r = x._itemGroups[e + 1].btn.getSiblingIndex(),
                            a = [x._itemGroups[e + 1], x._itemGroups[e]];
                        x._itemGroups[e] = a[0], x._itemGroups[e + 1] = a[1], x._itemGroups[e].btn.setSiblingIndex(i), x._itemGroups[e + 1].btn.setSiblingIndex(r), x._itemGroups[e].btn.setPosition(t), x._itemGroups[e + 1].btn.setPosition(n)
                    } else console.error("订单后移失败!")
                }), o.bKadian = !1, __m7.uiUtil.addButtonEvent(o, "btnKadian", function() {
                    o.bKadian = !o.bKadian;
                    var e = o.bKadian ? "卡点" : "不卡点";
                    __m7.uiUtil.setLabelText(o, "btnKadian/Label", e), x._nCurSelectOrderIndex == o.nIndex && (x._bKadian = o.bKadian)
                }), this._nOrderIndex++, this._itemGroups.push({
                    kind: n,
                    index: this._nOrderIndex,
                    btn: o,
                    type: e,
                    items: []
                }), o.nIndex = this._nOrderIndex, t && this.changeSelectOrder(this._nOrderIndex), this.updateTypeCount()
            } else console.error("新增订单类型配置不存在!")
        } else console.error(eP.NCWyO)
    }, eL.changeSelectOrder = function(e) {
        for (var t = -1, n = __m11.ESceneItemKind.Order, x = 0; x < this._itemGroups.length; x++) {
            var i = this._itemGroups[x];
            if (i.index == e) {
                n = i.kind, t = i.type, i.btn.getComponent(__m1.Sprite).color = eO, this._bKadian = i.btn.bKadian;
                for (var r = 0; r < i.items.length; r++) {
                    var a = __m7.uiUtil.getNode(i.items[r], "img/img/img", !1);
                    a && i.items[r] != this._ndCurSelectItem && (a.getComponent(__m1.Sprite).color = eN)
                }
            } else if (i.btn.getComponent(__m1.Sprite).color = eM, eP.MrsqE(-1, this._nCurSelectOrderIndex) && this._nCurSelectOrderIndex == i.index)
                for (var o = 0; o < i.items.length; o++) {
                    var c, u = i.items[o];
                    if (i.items[o] != this._ndCurSelectItem) {
                        var f = null == (c = __m7.uiUtil.getNode(u, "img/img/img", !1)) ? void 0 : c.getComponent(__m1.Sprite);
                        f && (f.color = eB)
                    }
                }
        }
        this._nCurSelectOrderIndex = e, this.changeAllItemState(), -1 != t && this.changePictureList(t, n)
    }, eL.updatePictureUseCount = function(e, t, n) {
        if (-1 != e && e == this._nCurSelectOrderIndex)
            for (var x = __m7.uiUtil.getNode(this.node, "ndUI/ndPictureList/view/content").children, i = 0; i < x.length; i++) {
                var r = x[i];
                if (r.name == t) {
                    var a = __m7.uiUtil.getNode(r, "labUseCount").getComponent(__m1.Label),
                        o = parseInt(a.string);
                    n ? o++ : o--, a.string = "" + o;
                    break
                }
            } else console.error("更新图片使用次数失败!" + e, this._nCurSelectOrderIndex, n)
    }, eL.loadAssetByUuid = function(e, t) {
        return new Promise(function(n, x) {
            __m1.assetManager.loadAny({
                uuid: e,
                type: t
            }, {
                reloadAsset: !0
            }, function(t, i) {
                !t && i ? n(i) : x(t || Error("加载资源失败: " + e))
            })
        })
    }, ep = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (void 0 === t && (t = __m11.ESceneItemKind.Order), r = __m11.getSceneItemIdPrefix(t, e), a = function(e) {
                            return e.startsWith(r) && /^\d+$/ ["test"](e.slice(r.length))
                        }, !(null != (o = globalThis.Editor) && null != (x = o.Message) && x.request)) return [3, 5];
                    c = [], u = 0, f = [__m4.Bundle.ASSETS_BUNDLE, __m4.Bundle.ASSETS_ITEMS], n.label = 1;
                case 1:
                    if (!(u < f.length)) return [3, 4];
                    return l = f[u], h = (d = c.push).apply, b = [c], [4, o.Message.request("asset-db", "query-assets", {
                        pattern: "db://assets/" + l + "/texture/type/" + r + "*",
                        importer: "image"
                    })];
                case 2:
                    h.apply(d, b.concat([n.sent()])), n.label = 3;
                case 3:
                    return u++, [3, 1];
                case 4:
                    for (v = 0, i = [], p = c; v < p.length; v++)(g = (m = p[v]).url.match(/\/([^/]+)\.[^/]+$/)) && a(g[1]) && (null == (y = Object.values(m.subAssets || {}).find(function(e) {
                        return "sprite-frame" === e.importer
                    })) || !y.uuid || m.invalid || y.invalid || !1 === m.imported || !1 === y.imported ? console.warn("图片尚未导入为 SpriteFrame，请等待导入完成后重新选择类型:", m.url) : i.push({
                        id: g[1],
                        uuid: y.uuid
                    }));
                    return [3, 9];
                case 5:
                    i = [], _ = 0, S = [__m4.Bundle.ASSETS_BUNDLE, __m4.Bundle.ASSETS_ITEMS], n.label = 6;
                case 6:
                    if (!(_ < S.length)) return [3, 9];
                    return k = S[_], [4, __m2.GameApp.res.loadBundle(k)];
                case 7:
                    T = n.sent(), (w = i).push.apply(w, T.getDirWithPath("texture/type", __m1.SpriteFrame).flatMap(function(e) {
                        var t = e.path.match(/^texture\/type\/([^/]+)\/spriteFrame$/);
                        return t && a(t[1]) ? [{
                            id: t[1]
                        }] : []
                    })), n.label = 8;
                case 8:
                    return _++, [3, 6];
                case 9:
                    return [2, i.filter(function(e, t, n) {
                        return n.findIndex(function(t) {
                            return t.id === e.id
                        }) === t
                    }).sort(function(e, t) {
                        return Number(e.id.slice(r.length)) - Number(t.id.slice(r.length))
                    })]
            }
        })
    }), eL.getPictureAssets = function(e, t) {
        return ep.apply(this, arguments)
    }, em = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (x = this.getPrefabPath(e), null == (i = globalThis.Editor) || null == (t = i.Message) || !t.request) return [2, __m5.itemAssets.loadPrefab(e)];
                    return r = "db://assets/" + __m5.getItemBundleName(e) + "/" + x + ".prefab", [4, i.Message.request("asset-db", "query-uuid", r)];
                case 1:
                    if (!(a = n.sent())) throw Error("找不到 " + e + " 的 Prefab，请先使用碰撞工具生成: " + r);
                    return [2, this.loadAssetByUuid(a, __m1.Prefab)]
            }
        })
    }), eL.loadItemPrefab = function(e) {
        return em.apply(this, arguments)
    }, eg = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, a, o, u, f, l, d, h, b, v, p, m;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (x = this, void 0 === t && (t = __m11.ESceneItemKind.Order), i = ++this._pictureListRequest, (r = __m7.uiUtil.getNode(this.node, "ndUI/ndPictureList/view/content")).destroyAllChildren(), r.removeAllChildren(), -1 == e) return [3, 13];
                    a = function() {
                        return i === x._pictureListRequest && __m1.isValid(x.node, !0) && __m1.isValid(r, !0)
                    }, o = function(t, n) {
                        var i = __m1.instantiate(x.btnPictureTmp);
                        i.parent = r, i.setPosition(0, 0), i.active = !0, i.name = n;
                        var a = 120 / t.rect.width,
                            o = 120 / t.rect.height,
                            c = Math.min(a, o, 1),
                            u = __m7.uiUtil.getNode(i, "img");
                        u.scale = new __m1.Vec3(c, c, c), u.getComponent(__m1.Sprite).spriteFrame = t;
                        var f = x._nCurSelectOrderIndex;
                        __m7.uiUtil.addButtonEvent(i, null, function() {
                            f === x._nCurSelectOrderIndex && x.addOneItem(n, e)
                        });
                        for (var l = 0, d = 0; d < x._itemGroups.length; d++) {
                            var h = x._itemGroups[d];
                            if (h.index == x._nCurSelectOrderIndex) {
                                for (var b = 0; b < h.items.length; b++) h.items[b].name == n && l++;
                                break
                            }
                        }
                        __m7.uiUtil.setLabelText(i, "labUseCount", "" + l)
                    }, n.label = 1;
                case 1:
                    return n.trys.push([1, 12, , 13]), [4, this.getPictureAssets(e, t)];
                case 2:
                    0 === (u = n.sent()).length && a() && console.warn("该分类暂无图片，请导入 assets_items 的 texture/type/" + __m11.getSceneItemIdPrefix(t, e) + "序号.png 并生成同名预制体"), l = __m0.createForOfIteratorHelperLoose(u), n.label = 3;
                case 3:
                    if ((f = l()).done) return [3, 11];
                    if (d = f.value, !a()) return [2];
                    h = this.getPathById(d.id) + "/spriteFrame", n.label = 4;
                case 4:
                    if (n.trys.push([4, 9, , 10]), !d.uuid) return [3, 6];
                    return [4, this.loadAssetByUuid(d.uuid, __m1.SpriteFrame)];
                case 5:
                    return v = n.sent(), [3, 8];
                case 6:
                    return [4, __m5.itemAssets.loadSpriteFrame(d.id)];
                case 7:
                    v = n.sent(), n.label = 8;
                case 8:
                    if (b = v, !a()) return [2];
                    return o(b, d.id), [3, 10];
                case 9:
                    return p = n.sent(), console.warn("加载图片失败!" + h, p), [3, 10];
                case 10:
                    return [3, 3];
                case 11:
                    return [3, 13];
                case 12:
                    return m = n.sent(), console.error("读取图片列表失败:", e, m), [3, 13];
                case 13:
                    return [2]
            }
        })
    }), eL.changePictureList = function(e, t) {
        return eg.apply(this, arguments)
    }, eL.changeDelOrderUIState = function(e) {
        var t = this;
        if (!e || "idle" === this._itemGesture) {
            var n = __m7.uiUtil.setNodeVisible(this.node, "ndPopDelOrder", e);
            if (this.changeCommonItemState(__m1.isValid(this._ndCurSelectItem, !0)), 0 != e) {
                for (var x = 0; x < this._itemGroups.length; x++) {
                    var i = this._itemGroups[x];
                    if (i.index == this._nDelIndex) {
                        var r, a = null != (r = this.getEditorTypeConfig(i.kind).get(i.type)) ? r : {
                            name: __m11.getSceneItemDefinition(i.kind).name + " " + i.type
                        };
                        __m7.uiUtil.setLabelText(n, "ndBg/labCurSelectType", a.name);
                        var o = i.kind === __m11.ESceneItemKind.Order ? "删除订单" : "删除" + __m11.getSceneItemDefinition(i.kind).name + "分组";
                        __m7.uiUtil.setLabelText(n, "ndBg/labSelectDes", o), __m7.uiUtil.setLabelText(n, "ndBg/btnSure/Label", o);
                        break
                    }
                }
                this._bInitDelOrderUI || (this._bInitDelOrderUI = !0, __m7.uiUtil.addButtonEvent(n, "ndBg/btnSure", function() {
                    if (-1 != t._nDelIndex) {
                        t._ndCurSelectItem = null, t.changeCommonItemState(!1);
                        for (var e = 0; e < t._itemGroups.length; e++) {
                            var n = t._itemGroups[e];
                            if (n.index == t._nDelIndex) {
                                for (var x = 0; x < n.items.length; x++) n.items[x].destroy();
                                n.btn.removeFromParent(), t._itemGroups.splice(e, 1), t.changeDelOrderUIState(!1), n.index == t._nCurSelectOrderIndex && (t._nCurSelectOrderIndex = -1, t._itemGroups.length > 0 ? t.changeSelectOrder(t._itemGroups[0].index) : t.changePictureList(-1));
                                break
                            }
                        }
                        t.updateTypeCount(), t.updateTotalCount(), t.updateRecoverCount()
                    } else console.error("删除订单索引不能为空!")
                }), __m7.uiUtil.addButtonEvent(n, "ndBg/btnExit", function() {
                    t.changeDelOrderUIState(!1)
                }))
            }
        }
    }, eL.getOrderCountByType = function(e, t) {
        ew.eVitN(void 0, t) && (t = __m11.ESceneItemKind.Order);
        for (var n = 0, x = 0; x < this._itemGroups.length; x++) {
            var i = this._itemGroups[x];
            i.kind === t && i.type == e && n++
        }
        return n
    }, eL.changeAddOrderUIState = function(e) {
        var t, n, x = this;
        if (!e || "idle" === this._itemGesture) {
            var i = __m7.uiUtil.setNodeVisible(this.node, "ndPopAddOrder", e);
            if (this.changeCommonItemState(__m1.isValid(this._ndCurSelectItem, !0)), 0 != e) {
                var r = __m7.uiUtil.getNode(i, "ndBg"),
                    a = __m1.view.getVisibleSize(),
                    o = r.getComponent(__m1.UITransform).contentSize,
                    c = Math.min(1, ew.qseYE(a.width - 40, o.width), (a.height - 40) / o.height);
                r.setScale(c, c, 1), this._nAddOrderType = null != (t = this._lastAddOrderTypeByKind.get(this._addItemKind)) ? t : -1;
                var u = __m11.getSceneItemDefinition(this._addItemKind).name;
                __m7.uiUtil.setLabelText(r, "labTypeDes", "选择" + u + "分类"), __m7.uiUtil.setLabelText(r, "btnSure/Label", this._addItemKind === __m11.ESceneItemKind.Order ? "添加订单" : "添加" + u), __m7.uiUtil.setLabelText(r, "labNoResults", "没有匹配的" + u + "分类"), __m7.uiUtil.getNode(r, "EditBoxSearch").getComponent(__m1.EditBox).placeholder = "输入" + u + "分类编号或名称搜索";
                var f = this.getEditorTypeConfig(this._addItemKind).get(this._nAddOrderType),
                    l = __m7.uiUtil.setLabelText(i, "ndBg/labCurSelectType", null != (n = null == f ? void 0 : f.name) ? n : "");
                __m7.uiUtil.setNodeVisible(i, "ndBg/btnTypeItem", !1);
                var d = __m7.uiUtil.getNode(i, "ndBg/EditBoxSearch").getComponent(__m1.EditBox);
                if (d.string = "", this._bInitAddOrderUI) this.refreshAddOrderList(!0);
                else {
                    this._bInitAddOrderUI = !0;
                    var b = __m7.uiUtil.getNode(i, "ndBg/ndListView").getComponent(__m10.MListView);
                    b.addItemInitListener(function(e, t) {
                        __m7.uiUtil.addButtonEvent(e, "btnTypeItem", function() {
                            x._nAddOrderType = e.key, x._lastAddOrderTypeByKind.set(x._addItemKind, e.key);
                            var t = x.getEditorTypeConfig(x._addItemKind).get(e.key);
                            __m7.uiUtil.setLabelText(l, null, t.name)
                        })
                    }), b.addItemUpdateListener(function(e, t) {
                        var n = x.getEditorTypeConfig(x._addItemKind).get(e.key),
                            i = x.getOrderCountByType(e.key, x._addItemKind),
                            r = __m7.uiUtil.setNodeVisible(e, ew.KdtqV, i > 0);
                        __m7.uiUtil.setLabelText(r, null, i.toString()), __m7.uiUtil.setLabelText(e, "btnTypeItem/Label", t + "." + n.name), __m7.uiUtil.getNode(e, "btnTypeItem").getComponent(__m1.Sprite).color = t >= 100 && t <= 111 || 422 === t || 376 === t ? new __m1.Color(0, 255, 0) : new __m1.Color(255, 255, 255)
                    }), d.node.on(__m1.EditBox.EventType.TEXT_CHANGED, function() {
                        return x.refreshAddOrderList()
                    }, this), __m7.uiUtil.addButtonEvent(i, "ndBg/btnClearSearch", function() {
                        d.string = "", x.refreshAddOrderList()
                    }), this.refreshAddOrderList(!0), __m7.uiUtil.addButtonEvent(i, "ndBg/btnSure", function() {
                        -1 != x._nAddOrderType ? (x.changeAddOrderUIState(!1), x.addOneOrder(x._nAddOrderType, !0, x._addItemKind)) : console.warn("新增订单类型不能为空!")
                    }), __m7.uiUtil.addButtonEvent(i, "ndBg/btnExit", function() {
                        x.changeAddOrderUIState(!1)
                    })
                }
            }
        }
    }, eL.refreshAddOrderList = function(e) {
        void 0 === e && (e = !1);
        var t = __m7.uiUtil.getNode(this.node, "ndPopAddOrder/ndBg"),
            n = __m7.uiUtil.getNode(t, "EditBoxSearch").getComponent(__m1.EditBox).string.trim().toLowerCase(),
            x = [];
        this.getEditorTypeConfig(this._addItemKind).forEach(function(e, t) {
            (!n || String(t).includes(n) || e.name.toLowerCase().includes(n)) && x.push(t)
        }), x.includes(this._nAddOrderType) || (this._nAddOrderType = -1, __m7.uiUtil.setLabelText(t, "labCurSelectType", ""));
        var i = __m7.uiUtil.getNode(t, "ndListView").getComponent(__m10.MListView);
        i.setItemKeys(x), i.fillItems(), e && -1 !== this._nAddOrderType && i.jumpTo(this._nAddOrderType, void 0, !0), __m7.uiUtil.setNodeVisible(t, "labNoResults", 0 == x.length), this.initAddOrderScrollBar(), this.updateAddOrderScrollBar()
    }, eL.initAddOrderScrollBar = function() {
        var e = this;
        if (!this._orderScrollTrack) {
            var t = __m7.uiUtil.getNode(this.node, "ndPopAddOrder/ndBg/ndListView"),
                n = t.getComponent(__m1.UITransform),
                x = this._orderScrollTrack = new __m1.Node("orderScrollTrack");
            x.layer = t.layer, x.parent = t.parent, x.setPosition(t.position.x + n.width / 2 + 14, t.position.y, 0), x.addComponent(__m1.UITransform).setContentSize(24, n.height);
            var i = x.addComponent(__m1.Graphics);
            i.fillColor = new __m1.Color(48, 54, 64, 180), i.roundRect(-7, -n.height / 2, 14, n.height, 7), i.fill();
            var r = this._orderScrollThumb = new __m1.Node("handle");
            r.layer = t.layer, r.parent = x, r.addComponent(__m1.UITransform), r.addComponent(__m1.Graphics).fillColor = new __m1.Color(220, 228, 240, 255), x.on(__m1.Node.EventType.TOUCH_START, function(t) {
                var n = x.getComponent(__m1.UITransform).convertToNodeSpaceAR(new __m1.Vec3(t.getUILocation().x, t.getUILocation().y)),
                    i = r.getComponent(__m1.UITransform).height / 2;
                e._orderScrollGrab = Math.abs(n.y - r.position.y) <= i ? n.y - r.position.y : 0, e.dragAddOrderScrollBar(t)
            }), x.on(__m1.Node.EventType.TOUCH_MOVE, this.dragAddOrderScrollBar, this);
            var a = function(t) {
                e._orderScrollGrab = null, e.stopEditorEvent(t)
            };
            x.on(__m1.Node.EventType.TOUCH_END, a), x.on(__m1.Node.EventType.TOUCH_CANCEL, a)
        }
    }, eL.dragAddOrderScrollBar = function(e) {
        if (null !== this._orderScrollGrab) {
            var t = this._orderScrollTrack,
                n = t.getComponent(__m1.UITransform).height,
                x = this._orderScrollThumb.getComponent(__m1.UITransform).height,
                i = e.getUILocation(),
                r = t.getComponent(__m1.UITransform).convertToNodeSpaceAR(new __m1.Vec3(i.x, i.y)),
                a = __m7.uiUtil.getNode(this.node, "ndPopAddOrder/ndBg/ndListView").getComponent(__m1.ScrollView),
                o = (n / 2 - x / 2 - r.y + this._orderScrollGrab) / Math.max(1, n - x);
            this.scrollOrderListTo(o * a.getMaxScrollOffset().y), this.stopEditorEvent(e)
        }
    }, eL.scrollOrderListTo = function(e) {
        var t = __m7.uiUtil.getNode(this.node, "ndPopAddOrder/ndBg/ndListView"),
            n = t.getComponent(__m1.ScrollView),
            x = Math.max(0, n.getMaxScrollOffset().y);
        n.stopAutoScroll(), n.scrollToOffset(new __m1.Vec2(0, Math.max(0, Math.min(x, e))), 0), t.emit(__m1.ScrollView.EventType.SCROLLING, n), this.updateAddOrderScrollBar()
    }, eL.updateAddOrderScrollBar = function() {
        if (this._orderScrollTrack) {
            var e = __m7.uiUtil.getNode(this.node, "ndPopAddOrder/ndBg/ndListView").getComponent(__m1.ScrollView),
                t = this._orderScrollTrack.getComponent(__m1.UITransform).height,
                n = Math.max(0, e.getMaxScrollOffset().y),
                x = Math.min(t, Math.max(42, t * t / (t + n))),
                i = this._orderScrollThumb.getComponent(__m1.UITransform);
            if (i.height !== x) {
                i.setContentSize(20, x);
                var r = this._orderScrollThumb.getComponent(__m1.Graphics);
                r.clear(), r.roundRect(-10, -x / 2, 20, x, 8), r.fill()
            }
            var a = (t - x) * (.5 - (n > 0 ? Math.max(0, Math.min(1, e.getScrollOffset().y / n)) : 0));
            this._orderScrollThumb.position.y !== a && this._orderScrollThumb.setPosition(0, a, 0)
        }
    }, eL.changeItemMoreHandleUIState = function(e, t) {
        var n = this;
        if (!e || "idle" === this._itemGesture && __m1.isValid(t, !0)) {
            var x = __m7.uiUtil.setNodeVisible(this.node, "ndPopItemHandle", e);
            if (this.changeCommonItemState(__m1.isValid(this._ndCurSelectItem, !0)), 0 != e) {
                this._ndHandleItem = t;
                var i = __m7.uiUtil.getNode(t, "img/img/img").getComponent(__m1.Sprite);
                if (this._colorHandleItemOld = i.color.clone(), i.color = eR, t.position.y > -200) {
                    var r = new __m1.Vec3(0, t.position.clone().y - 200, 0);
                    __m7.uiUtil.setNodePosition(x, "ndBg", r)
                } else {
                    var a = new __m1.Vec3(0, t.position.clone().y + 200, 0);
                    __m7.uiUtil.setNodePosition(x, "ndBg", a)
                }
                if (!this._bInitItemHandleUI) {
                    this._bInitItemHandleUI = !0;
                    var o = __m7.uiUtil.addTouchEvent(x, "ndBg/btnAngle_add", function(e, t) {
                            e == __m1.NodeEventType.TOUCH_START ? (o.scale = new __m1.Vec3(1.1, 1.1, 1.1), __m1.tween(n._ndHandleItem).call(function() {
                                __m7.uiUtil.getNode(n._ndHandleItem, "img").angle -= 2
                            }).delay(.1).union().repeatForever().start()) : e == __m1.NodeEventType.TOUCH_END && (o.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        }),
                        c = __m7.uiUtil.addTouchEvent(x, "ndBg/btnAngle_reduce", function(e, t) {
                            e == __m1.NodeEventType.TOUCH_START ? (c.scale = new __m1.Vec3(1.1, 1.1, 1.1), __m1.tween(n._ndHandleItem).call(function() {
                                __m7.uiUtil.getNode(n._ndHandleItem, "img").angle += 2
                            }).delay(.1).union().repeatForever().start()) : e == __m1.NodeEventType.TOUCH_END && (c.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        }),
                        u = __m7.uiUtil.addTouchEvent(x, "ndBg/btnScaleX", function(e, t) {
                            e == __m1.NodeEventType.TOUCH_START ? (u.scale = new __m1.Vec3(1.1, 1.1, 1.1), __m1.tween(n._ndHandleItem).call(function() {
                                __m7.uiUtil.getNode(n._ndHandleItem, "img").angle -= 2
                            }).delay(.1).union().repeatForever().start()) : e == __m1.NodeEventType.TOUCH_END && (o.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        });
                    __m7.uiUtil.addButtonEvent(x, "ndBg/btnScaleX", function() {
                        var e = __m7.uiUtil.getNode(n._ndHandleItem, "img");
                        e.scale = e.scale.multiply3f(-1, 1, 1)
                    }), __m7.uiUtil.addButtonEvent(x, "ndBg/btnScaleY", function() {
                        var e = __m7.uiUtil.getNode(n._ndHandleItem, ew.ArJVP);
                        e.scale = e.scale.multiply3f(1, -1, 1)
                    });
                    var f = __m7.uiUtil.addTouchEvent(x, "ndBg/btnScale_add", function(e, t) {
                            e == __m1.NodeEventType.TOUCH_START ? (f.scale = new __m1.Vec3(1.1, 1.1, 1.1), __m1.tween(n._ndHandleItem).call(function() {
                                var e = __m7.uiUtil.getNode(n._ndHandleItem, "img"),
                                    t = e.scale.x,
                                    x = e.scale.y;
                                e.scale = new __m1.Vec3(t + .02 * (t > 0 ? 1 : -1), x + .02 * (x > 0 ? 1 : -1), 1)
                            }).delay(.1).union().repeatForever().start()) : e == __m1.NodeEventType.TOUCH_END && (__m1.Tween.stopAllByTarget(n._ndHandleItem), f.scale = new __m1.Vec3(1, 1, 1))
                        }),
                        l = __m7.uiUtil.addTouchEvent(x, "ndBg/btnScale_reduce", function(e, t) {
                            e == __m1.NodeEventType.TOUCH_START ? (l.scale = new __m1.Vec3(1.1, 1.1, 1.1), __m1.tween(n._ndHandleItem).call(function() {
                                var e = __m7.uiUtil.getNode(n._ndHandleItem, "img"),
                                    t = e.scale.x,
                                    x = e.scale.y;
                                e.scale = new __m1.Vec3(t - .02 * (t > 0 ? 1 : -1), x - .02 * (x > 0 ? 1 : -1), 1)
                            }).delay(.1).union().repeatForever().start()) : e == __m1.NodeEventType.TOUCH_END && (l.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        }),
                        d = __m7.uiUtil.addTouchEvent(x, "ndBg/btnZOrder_add", function(e, t) {
                            if (e == __m1.NodeEventType.TOUCH_START) {
                                d.scale = new __m1.Vec3(1.1, 1.1, 1.1);
                                var x = function() {
                                    var e = n._ndHandleItem,
                                        t = e.getSiblingIndex();
                                    e.setSiblingIndex(t + 1)
                                };
                                __m1.tween(n._ndHandleItem).call(function() {
                                    x()
                                }).delay(1).call(function() {
                                    __m1.tween(n._ndHandleItem).call(function() {
                                        x()
                                    }).delay(.03).union().repeatForever().start()
                                }).start()
                            } else e == __m1.NodeEventType.TOUCH_END && (d.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        }),
                        h = __m7.uiUtil.addTouchEvent(x, "ndBg/btnZOrder_reduce", function(e, t) {
                            if (e == __m1.NodeEventType.TOUCH_START) {
                                h.scale = new __m1.Vec3(1.1, 1.1, 1.1);
                                var x = function() {
                                    var e = n._ndHandleItem,
                                        t = e.getSiblingIndex();
                                    t <= n.getItemBottomIndex() || e.setSiblingIndex(t - 1)
                                };
                                __m1.tween(n._ndHandleItem).call(function() {
                                    x()
                                }).delay(1).call(function() {
                                    __m1.tween(n._ndHandleItem).call(function() {
                                        x()
                                    }).delay(.03).union().repeatForever().start()
                                }).start()
                            } else e == __m1.NodeEventType.TOUCH_END && (h.scale = new __m1.Vec3(1, 1, 1), __m1.Tween.stopAllByTarget(n._ndHandleItem))
                        });
                    __m7.uiUtil.addButtonEvent(x, "ndBg/btnZOrder_top", function() {
                        __m1.isValid(n._ndHandleItem) && n._ndHandleItem.parent && (__m1.Tween.stopAllByTarget(n._ndHandleItem), n._ndHandleItem.setSiblingIndex(n._ndHandleItem.parent.children.length - 1))
                    }), __m7.uiUtil.addButtonEvent(x, "ndBg/btnZOrder_bottom", function() {
                        __m1.isValid(n._ndHandleItem) && (__m1.Tween.stopAllByTarget(n._ndHandleItem), n._ndHandleItem.setSiblingIndex(n.getItemBottomIndex()))
                    }), __m7.uiUtil.addTouchEventEnd(x, null, function() {
                        n.changeItemMoreHandleUIState(!1, n._ndHandleItem)
                    }), __m7.uiUtil.addButtonEvent(x, "ndBg/btnDel", function() {
                        n.delOneItem(n._ndHandleItem), n.changeItemMoreHandleUIState(!1)
                    })
                }
            } else t && (__m7.uiUtil.getNode(t, "img/img/img").getComponent(__m1.Sprite).color = this._colorHandleItemOld)
        }
    }, eL.changeDelAllUIState = function(e) {
        var t = this;
        if (!e || "idle" === this._itemGesture) {
            var n = __m7.uiUtil.setNodeVisible(this.node, "ndPopDelAll", e);
            this.changeCommonItemState(__m1.isValid(this._ndCurSelectItem, !0)), 0 != e && (this._bInitDelAllUI || (this._bInitDelAllUI = !0, __m7.uiUtil.addButtonEvent(n, "ndBg/btnSure", function() {
                t.clearEditorItems(), t.ndOrderList.removeAllChildren(), t.changePictureList(-1), t._nOrderIndex = 0, t._itemGroups = [], t._nDelIndex = -1, t._nAddOrderType = -1, t._nCurSelectOrderIndex = -1, t._ndCurSelectItem = null, t._tRecoverData = [], t.changeCommonItemState(!1), t.updateTypeCount(), t.updateTotalCount(), t.updateRecoverCount(), t.changeDelAllUIState(!1)
            }), __m7.uiUtil.addButtonEvent(n, "ndBg/btnExit", function() {
                t.changeDelAllUIState(!1)
            })))
        }
    }, eL.addOneItem_Load = function(e, t) {
        var n, x = this,
            i = __m1.instantiate(this.ndItemTmp),
            r = __m7.uiUtil.getNode(this.node, "ndBg/imgBg"),
            a = __m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView);
        i.parent = r;
        var o = e.x,
            c = e.y;
        i.setPosition(o, c), this.bindItemMove(i, a), i.itemKind = null != (n = e.kind) ? n : __m11.ESceneItemKind.Order, i.nType = __m11.getSceneItemType(e.id, e.kind), i.nOrderIndex = t, i.name = e.id, this.loadItemPrefab(e.id).then(function(e) {
            if (__m1.isValid(i, !0)) {
                var n = __m1.instantiate(e);
                n.parent = __m7.uiUtil.getNode(i, "img"), n.name = "img", x._nCurSelectOrderIndex == t && (__m7.uiUtil.getNode(n, "img").getComponent(__m1.Sprite).color = eN)
            }
        })["catch"](function(t) {
            console.error("加载物品 Prefab 失败:", e.id, t)
        });
        var u = __m7.uiUtil.getNode(i, "img");
        return u.angle = e.angle, u.scale = new __m1.Vec3(e.scaleX, e.scaleY, 1), i.nUUID = this._nUUID++, __m7.uiUtil.addButtonEvent(i, "btnMore", function() {
            x.changeItemMoreHandleUIState(!0, i)
        }), __m7.uiUtil.setNodeVisible(i, "btnMove", !1), __m7.uiUtil.setNodeVisible(i, "btnMore", !1), i
    }, eL.addOneItem = function(e, t, n) {
        var x, i, r = this;
        void 0 === n && (n = null);
        var a = null != (x = null == (i = n) ? void 0 : i.nOrderIndex) ? x : this._nCurSelectOrderIndex,
            o = this._itemGroups.find(function(e) {
                return e.index === a && e.type === t
            });
        if (o) {
            if (__m1.isValid(this._ndCurSelectItem)) {
                __m7.uiUtil.setNodeVisible(this._ndCurSelectItem, "btnMove", !1), __m7.uiUtil.setNodeVisible(this._ndCurSelectItem, "btnMore", !1);
                var c, u = null == (c = __m7.uiUtil.getNode(this._ndCurSelectItem, "img/img/img", !1)) ? void 0 : c.getComponent(__m1.Sprite);
                u && this._ndCurSelectItem.nOrderIndex == this._nCurSelectOrderIndex ? u.color = eN : u && (u.color = eB)
            }
            n && null != n.nOrderIndex && (console.log(n.nOrderIndex), this.changeSelectOrder(n.nOrderIndex));
            var f = __m1.instantiate(this.ndItemTmp),
                l = __m7.uiUtil.getNode(this.node, "ndBg/imgBg"),
                d = __m7.uiUtil.getNode(this.node, "ndBg").getComponent(__m1.ScrollView);
            f.parent = l;
            var h = -d.content.position.x;
            f.setPosition(h, 0), f.name = e, f.itemKind = o.kind, this.loadItemPrefab(e).then(function(e) {
                if (__m1.isValid(f, !0)) {
                    var t = __m1.instantiate(e);
                    t.parent = __m7.uiUtil.getNode(f, "img"), t.name = "img", __m7.uiUtil.getNode(t, "img").getComponent(__m1.Sprite).color = r._ndCurSelectItem === f ? eD : r._nCurSelectOrderIndex === o.index ? eN : eB
                }
            })["catch"](function(t) {
                console.error("加载物品 Prefab 失败:", e, t)
            }), this.bindItemMove(f, d), f.nType = t, f.nOrderIndex = this._nCurSelectOrderIndex, this._ndCurSelectItem = f, this.changeCommonItemState(!0), __m7.uiUtil.addButtonEvent(f, "btnMore", function() {
                r.changeItemMoreHandleUIState(!0, f)
            });
            for (var b = 0; b < this._itemGroups.length; b++) {
                var v = this._itemGroups[b];
                if (v.type == t && v.index == this._nCurSelectOrderIndex) {
                    if (v.items.push(f), __m7.uiUtil.setLabelText(v.btn, "labCount", v.items.length), !this._bKadian && v.items[v.items.length - 2]) {
                        for (var p = v.items[0].getSiblingIndex(), m = 0; m < v.items.length - 1; m++) v.items[m].getSiblingIndex() - p == 1 && (p = v.items[m].getSiblingIndex());
                        f.setSiblingIndex(p + 1)
                    }
                    break
                }
            }
            if (null == n) {
                f.nUUID = this._nUUID++;
                var g = {
                    node: f,
                    strID: e,
                    nUUID: f.nUUID,
                    pos: f.position.clone(),
                    type: eE.Del
                };
                this.addRecoverData(g)
            } else {
                var _, S = __m7.uiUtil.getNode(f, "img");
                n.scale && S.setScale(n.scale), S.angle = null != (_ = n.angle) ? _ : 0, f.nUUID = n.nUUID, f.setPosition(n.pos), f.setSiblingIndex(n.nSiblingIndex);
                for (var w = 0; w < this._tRecoverData.length; w++) {
                    var k = this._tRecoverData[w];
                    k.nUUID == n.nUUID && (k.node = f)
                }
            }
            this.updatePictureUseCount(this._nCurSelectOrderIndex, e, !0), this.updateTotalCount(), this.updateRecoverCount()
        } else console.error("请先选择物品分组；已删除分组中的物品不能恢复")
    }, eL.delOneItem = function(e, t) {
        void 0 === t && (t = null);
        for (var n = -1, x = "", i = 0; i < this._itemGroups.length; i++) {
            var r = this._itemGroups[i];
            if (r.type == e.nType && r.index == e.nOrderIndex) {
                n = r.index, x = e.name, r.items.splice(r.items.indexOf(e), 1), __m7.uiUtil.setLabelText(r.btn, "labCount", r.items.length);
                break
            }
        }
        if (null == t) {
            var a = {
                nUUID: e.nUUID,
                strID: e.name,
                itemType: e.nType,
                pos: e.position.clone(),
                type: eE.Add,
                nSiblingIndex: e.getSiblingIndex(),
                nOrderIndex: n,
                angle: __m7.uiUtil.getNode(e, "img").angle,
                scale: __m7.uiUtil.getNode(e, "img").scale.clone()
            };
            this.addRecoverData(a)
        }
        this._ndCurSelectItem = null, this.changeCommonItemState(!1), e.removeFromParent(), e.destroy(), this.updatePictureUseCount(n, x, !1), this.updateTypeCount(), this.updateTotalCount(), this.updateRecoverCount()
    }, eL.addRecoverData = function(e) {
        this._tRecoverData.length >= 10 && this._tRecoverData.splice(0, 1), this._tRecoverData.push(e), this.updateRecoverCount()
    }, eL.recover = function() {
        if ("idle" === this._itemGesture && !this.hasOpenEditorPanel() && !this.isEditingText() && 0 != this._tRecoverData.length) {
            var e = this._tRecoverData.pop();
            e.type == eE.Add ? this.addOneItem(e.strID, e.itemType, e) : e.type == eE.Del ? this.delOneItem(e.node, e) : e.type == eE.Move ? e.node.setPosition(e.pos) : e.type == eE.Transform && __m1.isValid(e.node, !0) && (__m7.uiUtil.getNode(e.node, "img").setScale(e.scale), e.node.setSiblingIndex(e.nSiblingIndex)), this.updateRecoverCount()
        }
    }, eL.bindItemMove = function(e, t) {
        var n = this,
            x = e.getChildByName("btnMove");
        if (x && t) {
            var i = 0;
            x.on(__m1.Node.EventType.TOUCH_START, function(t) {
                var x = ++i,
                    r = t.getUILocation().clone();
                Promise.resolve().then(function() {
                    x === i && n.beginItemMove(e, r)
                }), t.propagationStopped = !0
            }), x.on(__m1.Node.EventType.MOUSE_DOWN, function(t) {
                ++i, t.getButton() === __m1.EventMouse.BUTTON_LEFT && n.beginItemMove(e, t.getUILocation())
            }), x.on(__m1.Node.EventType.TOUCH_MOVE, function(t) {
                "move" === n._itemGesture && n._ndCurSelectItem === e && (null == n._moveItemToPointer || n._moveItemToPointer(t.getUILocation())), t.propagationStopped = !0
            });
            var r = function(t) {
                ++i, n._ndCurSelectItem === e && (null == n._endItemMove || n._endItemMove()), t.propagationStopped = !0
            };
            x.on(__m1.Node.EventType.TOUCH_END, r), x.on(__m1.Node.EventType.TOUCH_CANCEL, r)
        }
    }, eL.getPathById = function(e) {
        return "texture/type/" + e
    }, eL.getPrefabPath = function(e) {
        return "prefab/type/" + e
    }, eL.refreshEditorConfigBundle = (ey = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(null != (x = globalThis.Editor) && null != (t = x.Message) && t.request)) return [3, 7];
                    i = "db://assets/config/json/level/level_" + e + ".json", n.label = 1;
                case 1:
                    return n.trys.push([1, 4, 5, 6]), [4, x.Message.request("asset-db", "reimport-asset", i)];
                case 2:
                    return n.sent(), [4, x.Message.request("asset-db", "refresh-asset", "db://assets/config")];
                case 3:
                    return n.sent(), [3, 6];
                case 4:
                    return r = n.sent(), console.warn("[editor] refresh config bundle failed", r), [3, 6];
                case 5:
                    return __m2.GameApp.res.releaseBundle(__m4.Bundle.CONFIG), [7];
                case 6:
                    return [3, 8];
                case 7:
                    __m2.GameApp.res.releaseBundle(__m4.Bundle.CONFIG), n.label = 8;
                case 8:
                    return [2]
            }
        })
    }), function(e) {
        return ey.apply(this, arguments)
    }), e_ = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, c, u, l;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    for (r = {
                            bgPosX: "" == (i = null == (e = __m7.uiUtil.getNode(this.node, "ndUI/EditBox_bgpos").getComponent(__m1.EditBox)) ? void 0 : e.string) ? 0 : parseInt(i) || 0,
                            bg: null == (t = __m7.uiUtil.getNode(this.node, "ndUI/EditBox_bg").getComponent(__m1.EditBox)) ? void 0 : t.string,
                            levelName: (null == (x = __m7.uiUtil.getNode(this.node, "ndUI/EditBox_levelName").getComponent(__m1.EditBox)) ? void 0 : x.string) || "默认",
                            order: [],
                            content: []
                        }, a = this._itemGroups.length - 1; a >= 0; a--) this._itemGroups[a].kind === __m11.ESceneItemKind.Order && r.order.push({
                        type: this._itemGroups[a].type,
                        count: this._itemGroups[a].items.length
                    });
                    for (o = this.getEditorItems(), c = 0; c < o.length; c++) {
                        if (u = o[c], l = __m7.uiUtil.getNode(u, "img"), !__m7.uiUtil.getNode(u, "img/img/img", !1)) return [2, void console.error("物品预制体尚未加载成功，不能保存关卡: " + u.name)];
                        r.content.push(__m0.extends({}, u.itemKind !== __m11.ESceneItemKind.Order ? {
                            kind: u.itemKind
                        } : {}, {
                            id: u.name,
                            x: Math.round(u.position.x),
                            y: Math.round(u.position.y),
                            scaleX: Number(l.scale.x.toFixed(2)),
                            scaleY: Number(l.scale.y.toFixed(2)),
                            angle: Math.floor(l.angle)
                        }))
                    }
                    return [4, this.saveLevelConfig(JSON.stringify(r), this._nCurLevel)];
                case 1:
                    return n.sent(), [2]
            }
        })
    }), eL.save = function() {
        return e_.apply(this, arguments)
    }, eL.saveLevelConfig = (eS = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, a, o, c, u, f;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (i = globalThis.Editor, r = "db://assets/config/json/level/level_" + t + ".json", a = "json/level/level_" + t, o = JSON.parse(e), !(null != i && null != (x = i.Message) && x.request)) return [3, 7];
                    return [4, i.Message.request("asset-db", "query-asset-info", r)];
                case 1:
                    if (!n.sent()) return [3, 3];
                    return [4, i.Message.request("asset-db", "save-asset", r, e)];
                case 2:
                    return n.sent(), console.warn("[editor] updated", r), [3, 5];
                case 3:
                    return [4, i.Message.request("asset-db", "create-asset", r, e)];
                case 4:
                    n.sent(), console.warn("[editor] created", r), n.label = 5;
                case 5:
                    return __m3.setConfigCache(a, o), __m3.setLevelConfig(o), [4, this.refreshEditorConfigBundle(t)];
                case 6:
                    return [2, void n.sent()];
                case 7:
                    return c = new Blob([e], {
                        type: "application/json;charset=utf-8"
                    }), u = URL.createObjectURL(c), (f = document.createElement("a")).href = u, f.download = "level_" + t + ".json", f.click(), URL.revokeObjectURL(u), console.warn(ew.svOge("[editor] browser preview: downloaded level_" + t, ".json")), __m3.setConfigCache(a, o), __m3.setLevelConfig(o), [2]
            }
        })
    }), function(e, t) {
        return eS.apply(this, arguments)
    }), eL.update = function(e) {
        this._layerWheelHideTime = Math.max(0, this._layerWheelHideTime - e), __m1.isValid(this._ndCurSelectItem, !0) && this._ndCurSelectItem.activeInHierarchy ? this.changeCommonItemState(!0) : ("idle" !== this._itemGesture && this.resetEditorInput(), this.changeCommonItemState(!1)), this._orderScrollTrack && __m7.uiUtil.getNode(this.node, "ndPopAddOrder").activeInHierarchy && this.updateAddOrderScrollBar()
    }, eC
}(__m1.Component)).prototype, "ndOrderList", [eg], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eT = __m0.applyDecoratedDescriptor(ew.prototype, "btnOrderTmp", [ey], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eI = __m0.applyDecoratedDescriptor(ew.prototype, "btnPictureTmp", [e_], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eA = __m0.applyDecoratedDescriptor(ew.prototype, "ndItemTmp", [eS], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), ew)) || ew)), void 0
