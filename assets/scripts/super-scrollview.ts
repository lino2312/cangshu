// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './super-layout';
let __exp_ScrollViewDirection, __exp_SuperScrollview;
export {
    __exp_ScrollViewDirection as ScrollViewDirection, __exp_SuperScrollview as SuperScrollview
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ScrollViewDirection":
            __exp_ScrollViewDirection = v;
            break;
        case "SuperScrollview":
            __exp_SuperScrollview = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p = {
    SJbQX: "SuperScrollview"
};
void 0;
var m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D = __m1._decorator.ccclass,
    B = __m1._decorator.property,
    U = new __m1.Vec2,
    F = __export("ScrollViewDirection", ((m = {})[m.HORIZONTAL = 0] = "HORIZONTAL", m[m.VERTICAL = 1] = "VERTICAL", m[m.NONE = 2] = "NONE", m));
__export(p.SJbQX, (g = D("SuperScrollview"), y = B({
    tooltip: "注意！向上传递事件只会发送当前滑动相反方向,如果开启horizontal则会发送vertical事件。如果开启vertical则会发送horizontal事件。同时开启horizontal和vertical 不会发送任何事件"
}), _ = B({
    displayName: "顶部偏移量",
    tooltip: "下拉时超过此偏移会发送下拉事件",
    visible: function() {
        return this.pullRefresh
    }
}), S = B({
    displayName: "满足触发Header的倍数",
    visible: function() {
        return this.pullRefresh
    }
}), w = B({
    displayName: "底部偏移量",
    tooltip: "上拉时超过此偏移会发送上拉事件",
    visible: function() {
        return this.pullRefresh
    }
}), k = B({
    displayName: "满足触发Footer的倍数",
    visible: function() {
        return this.pullRefresh
    }
}), T = B({
    type: __m1.EventHandler,
    visible: function() {
        return this.pullRefresh
    }
}), I = B({
    type: __m1.EventHandler,
    visible: function() {
        return this.pullRefresh
    }
}), g((P = __m0.applyDecoratedDescriptor((A = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return (t = Reflect.construct(e, r, this.constructor) || this).direction = F.NONE, t._layout = void 0, __m0.initializerDefineProperty(t, "isTransmitEvent", P, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "pullRefresh", C, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "headerOutOffset", L, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "headerMultiple", E, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "footerOutOffset", M, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "footerMultiple", O, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "headerEvents", N, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "footerEvents", R, __m0.assertThisInitialized(t)), t.prevLocation = new __m1.Vec2, t.location = new __m1.Vec2, t._touchBeganPosition = new __m1.Vec2, t._touchEndPosition = new __m1.Vec2, t.isMoveHeader = !1, t.isMoveFooter = !1, t.isLockHeader = !1, t.isLockFooter = !1, t.headerProgress = 0, t.footerProgress = 0, t.isCustomScroll = !1, t.canTouchMove = !0, t.isCallSoonFinish = !1, t
    }
    __m0.inheritsLoose(t, e);
    var a = t.prototype;
    return a.onLoad = function() {
        this.layout.autoCenter && (this.brake = .7)
    }, a.onEnable = function() {
        e.prototype.onEnable.call(this), this.node.on(__m1.PageView.EventType.SCROLL_ENG_WITH_THRESHOLD, this.dispatchPageTurningEvent, this)
    }, a.onDisable = function() {
        e.prototype.onDisable.call(this), this.node.off(__m1.PageView.EventType.SCROLL_ENG_WITH_THRESHOLD, this.dispatchPageTurningEvent, this)
    }, a.getPages = function() {
        return Array(this.layout.itemTotal)
    }, a._getContentTopBoundary = function() {
        return this._content ? 0 == this.layout.isOfTopBoundary ? this._topBoundary : this.layout.isOfTopBoundary : -1
    }, a._getContentBottomBoundary = function() {
        return this._content ? 0 == this.layout.isOfButtomBoundary ? this._bottomBoundary : this.layout.isOfButtomBoundary : -1
    }, a._getContentLeftBoundary = function() {
        return this._content ? 0 == this.layout.isOfLeftBoundary ? this._leftBoundary : this.layout.isOfLeftBoundary : -1
    }, a._getContentRightBoundary = function() {
        return this._content ? 0 == this.layout.isOfRightBoundary ? this._rightBoundary : this.layout.isOfRightBoundary : -1
    }, a._onTouchBegan = function(t, n) {
        this.isCallSoonFinish = !1, this.isCustomScroll = !1, this.layout.onTouchBegin(), this.canTouchMove && (this.direction = F.NONE, this.layout.isPageView && (t.touch.getUILocation(U), __m1.Vec2.set(this._touchBeganPosition, U.x, U.y)), e.prototype._onTouchBegan.call(this, t, n), this.isTransmitEvent && this.transmitEvent(t, __m1.Node.EventType.TOUCH_START))
    }, a._onTouchMoved = function(t, n) {
        var x, i;
        if (this.isCallSoonFinish = !1, this.isCustomScroll = !1, this.canTouchMove) {
            if (this.isTransmitEvent) {
                if (this.direction == F.NONE) {
                    var r = t.getStartLocation(),
                        a = t.getLocation(),
                        o = Math.abs(r.x - a.x),
                        c = Math.abs(r.y - a.y);
                    o > c ? this.direction = F.HORIZONTAL : c > o && (this.direction = F.VERTICAL)
                }
                if (this.vertical && this.direction === F.HORIZONTAL || this.horizontal && this.direction == F.VERTICAL) return void this.transmitEvent(t, __m1.Node.EventType.TOUCH_MOVE)
            }
            if (this.prevLocation = null == (x = t.touch) ? void 0 : x.getPreviousLocation(), this.location = null == (i = t.touch) ? void 0 : i.getLocation(), e.prototype._onTouchMoved.call(this, t, n), this.pullRefresh) {
                var f = this._getHowMuchOutOfBoundary(),
                    d = this.vertical ? f.y : -f.x;
                !(d > 0) || this.isLockHeader || this.isLockFooter ? !(d < 0) || this.isLockHeader || this.isLockFooter ? 0 != d || this.isLockHeader || this.isLockFooter || this.clearProgress() : (this.footerProgress = 1e-4 > -d ? 0 : -d / this.footerOutOffset, this.isMoveFooter = this.footerProgress >= this.footerMultiple, __m1.EventHandler.emitEvents(this.footerEvents, this, {
                    action: !1,
                    progress: this.footerProgress,
                    stage: this.isMoveFooter ? "wait" : "touch"
                }), __m1.EventHandler.emitEvents(this.headerEvents, this, {
                    action: !1,
                    progress: 0,
                    stage: "release"
                })) : (this.headerProgress = d < 1e-4 ? 0 : d / this.headerOutOffset, this.isMoveHeader = this.headerProgress >= this.headerMultiple, __m1.EventHandler.emitEvents(this.headerEvents, this, {
                    action: !1,
                    progress: this.headerProgress,
                    stage: this.isMoveHeader ? "wait" : "touch"
                }), __m1.EventHandler.emitEvents(this.footerEvents, this, {
                    action: !1,
                    progress: 0,
                    stage: "release"
                }))
            }
        }
    }, a._onTouchEnded = function(t, n) {
        this.isCallSoonFinish = !1, this.isCustomScroll = !1, this.canTouchMove && (this.layout.isPageView && (t.touch.getUILocation(U), __m1.Vec2.set(this._touchEndPosition, U.x, U.y)), e.prototype._onTouchEnded.call(this, t, n), this.isTransmitEvent && this.transmitEvent(t, __m1.Node.EventType.TOUCH_END))
    }, a._onTouchCancelled = function(t, n) {
        this.isCallSoonFinish = !1, this.isCustomScroll = !1, this.canTouchMove && (this.layout.isPageView && (t.touch.getUILocation(U), __m1.Vec2.set(this._touchEndPosition, U.x, U.y)), this.isTransmitEvent && this.transmitEvent(t, __m1.Node.EventType.TOUCH_CANCEL), e.prototype._onTouchCancelled.call(this, t, n))
    }, a.scrollToAny = function(e, t, n) {
        void 0 === n && (n = !0), this.isCustomScroll = !0, t ? this._startAutoScroll(e, t, n, !0) : this._moveContent(e)
    }, a.release = function() {
        this.isMoveHeader = !1, this.isMoveFooter = !1, (this.isLockHeader || this.isLockFooter) && (this.vertical && this.isLockHeader && (this._topBoundary += this.headerOutOffset), this.vertical && this.isLockFooter && (this._bottomBoundary -= this.footerOutOffset), this.horizontal && this.isLockHeader && (this._leftBoundary -= this.headerOutOffset), this.horizontal && this.isLockFooter && (this._rightBoundary += this.footerOutOffset), this.clearProgress(), this.layout.onPositionChanged(), this.isLockHeader = !1, this.isLockFooter = !1, this.startAutoScroll())
    }, a.startAutoScroll = function() {
        this._autoScrolling = !0, this._outOfBoundaryAmountDirty = !0
    }, a._startAutoScroll = function(t, n, x, i) {
        if (void 0 === i && (i = !1), this.pullRefresh && (this.isMoveHeader && !this.isLockHeader ? (this.vertical && (this._topBoundary -= this.headerOutOffset, t.y -= this.headerOutOffset), this.horizontal && (this._leftBoundary += this.headerOutOffset, t.x += this.headerOutOffset), this.isLockHeader = !0, __m1.EventHandler.emitEvents(this.headerEvents, this, {
                action: !0,
                progress: this.headerProgress,
                stage: "lock"
            })) : this.isMoveFooter && !this.isLockFooter && (this.vertical && (this._bottomBoundary += this.footerOutOffset, t.y += this.footerOutOffset), this.horizontal && (this._rightBoundary -= this.footerOutOffset, t.x -= this.footerOutOffset), this.isLockFooter = !0, __m1.EventHandler.emitEvents(this.footerEvents, this, {
                action: !0,
                progress: this.footerProgress,
                stage: "lock"
            }))), e.prototype._startAutoScroll.call(this, t, n, x), !i && this.layout.autoCenter) {
            var r = this._calculateTouchMoveVelocity();
            this.isQuicklyScrollable(r) || this.soonFinish()
        }
    }, a._updateScrollBar = function(t) {
        if (e.prototype._updateScrollBar.call(this, new __m1.Vec2(t.x, t.y)), !this._autoScrollBraking && this._autoScrolling && this.pullRefresh) {
            var n = this.vertical ? t.y : -t.x;
            if (n > 0) {
                var x = n < 1e-4 ? 0 : n / this.headerOutOffset;
                this.isLockHeader ? (this.headerProgress = 1 == this.headerProgress ? this.headerProgress : Math.max(x, 1), __m1.EventHandler.emitEvents(this.headerEvents, this, {
                    action: !1,
                    progress: this.headerProgress,
                    stage: "lock"
                })) : (this.headerProgress = x < this.headerProgress ? x : this.headerProgress, __m1.EventHandler.emitEvents(this.headerEvents, this, {
                    action: !1,
                    progress: this.headerProgress,
                    stage: "release"
                }))
            } else if (n < 0) {
                var i = 1e-4 > -n ? 0 : -n / this.footerOutOffset;
                this.isLockFooter ? (this.footerProgress = 1 == this.footerProgress ? this.footerProgress : Math.max(i, 1), __m1.EventHandler.emitEvents(this.footerEvents, this, {
                    action: !1,
                    progress: this.footerProgress,
                    stage: "lock"
                })) : (this.footerProgress = i < this.footerProgress ? i : this.footerProgress, __m1.EventHandler.emitEvents(this.footerEvents, this, {
                    action: !1,
                    progress: this.footerProgress,
                    stage: "release"
                }))
            } else 0 == n && (this.isLockHeader || this.isLockFooter || this.clearProgress())
        }
    }, a.clearProgress = function() {
        __m1.EventHandler.emitEvents(this.headerEvents, this, {
            action: !1,
            progress: 0,
            stage: "release"
        }), __m1.EventHandler.emitEvents(this.footerEvents, this, {
            action: !1,
            progress: 0,
            stage: "release"
        })
    }, a.dispatchPageTurningEvent = function() {
        this.layout._lastPageIndex !== this.layout._currPageIndex && (this.layout._lastPageIndex = this.layout._currPageIndex, __m1.EventHandler.emitEvents(this.layout.pageEvents, this, __m1.PageView.EventType.PAGE_TURNING), this.node.emit(__m1.PageView.EventType.PAGE_TURNING, this))
    }, a._handleReleaseLogic = function(t) {
        this.layout.isPageView ? (this._autoScrollToPage(), this._scrolling && (this._scrolling = !1, this._autoScrolling || this._dispatchEvent(__m1.ScrollView.EventType.SCROLL_ENDED))) : e.prototype._handleReleaseLogic.call(this, t)
    }, a._autoScrollToPage = function() {
        if (this._startBounceBackIfNeeded()) {
            var e = this._getHowMuchOutOfBoundary();
            this._clampDelta(e), (e.x > 0 || e.y < 0) && (this.layout.horizontal ? this.layout.horizontalAxisDirection == __m2.SuperLayout.HorizontalAxisDirection.LEFT_TO_RIGHT ? this.layout._currPageIndex = 0 === this.layout.itemTotal ? 0 : this.layout.itemTotal - 1 : this.layout._currPageIndex = 0 : this.layout.verticalAxisDirection == __m2.SuperLayout.VerticalAxisDirection.TOP_TO_BOTTOM ? this.layout._currPageIndex = 0 === this.layout.itemTotal ? 0 : this.layout.itemTotal - 1 : this.layout._currPageIndex = 0), (e.x < 0 || e.y > 0) && (this.layout.horizontal ? this.layout.horizontalAxisDirection == __m2.SuperLayout.HorizontalAxisDirection.LEFT_TO_RIGHT ? this.layout._currPageIndex = 0 : this.layout._currPageIndex = 0 === this.layout.itemTotal ? 0 : this.layout.itemTotal - 1 : this.layout.verticalAxisDirection == __m2.SuperLayout.VerticalAxisDirection.TOP_TO_BOTTOM ? this.layout._currPageIndex = 0 : this.layout._currPageIndex = 0 === this.layout.itemTotal ? 0 : this.layout.itemTotal - 1), this.layout.indicator && this.layout.indicator._changedState()
        } else {
            var t = new __m1.Vec2;
            __m1.Vec2.subtract(t, this._touchBeganPosition, this._touchEndPosition);
            var n = this.layout._currPageIndex,
                x = n + this.getDragDirection(t),
                i = this.layout.pageTurningSpeed * Math.abs(n - x);
            if (this.layout.footerLoop && x >= this.layout.itemTotal && (x = 0), this.layout.headerLoop && x < 0 && (x = this.layout.itemTotal - 1), x < this.layout.itemTotal) {
                if (this.isScrollable(t, n, x)) return void this.scrollToPage(x, i);
                var r = this._calculateTouchMoveVelocity();
                if (this.isQuicklyScrollable(r)) return void this.scrollToPage(x, i)
            }
            this.scrollToPage(n, i)
        }
    }, a.savePageIndex = function(e) {
        return !(e < 0 || e >= this.layout.itemTotal) && (this.layout._currPageIndex = e, this.layout.indicator && this.layout.indicator._changedState(), !0)
    }, a.scrollToPage = function(e, t) {
        void 0 === t && (t = .3), e < 0 || e >= this.layout.itemTotal || this.savePageIndex(e) && this.layout.scrollToIndex(e, t)
    }, a.isQuicklyScrollable = function(e) {
        if (this.horizontal) {
            if (Math.abs(e.x) > this.layout.autoPageTurningThreshold) return !0
        } else if (this.vertical && Math.abs(e.y) > this.layout.autoPageTurningThreshold) return !0;
        return !1
    }, a.getDragDirection = function(e) {
        return this.horizontal ? 0 === e.x ? 0 : this.layout.horizontalAxisDirection == __m2.SuperLayout.HorizontalAxisDirection.LEFT_TO_RIGHT ? e.x > 0 ? this.layout.groupItemTotal : -this.layout.groupItemTotal : e.x < 0 ? this.layout.groupItemTotal : -this.layout.groupItemTotal : 0 === e.y ? 0 : this.layout.verticalAxisDirection == __m2.SuperLayout.VerticalAxisDirection.TOP_TO_BOTTOM ? e.y < 0 ? this.layout.groupItemTotal : -this.layout.groupItemTotal : e.y > 0 ? this.layout.groupItemTotal : -this.layout.groupItemTotal
    }, a.isScrollable = function(e, t, n) {
        var x = this.view;
        return !!x && (this.horizontal ? Math.abs(e.x) >= x.width * this.layout.scrollThreshold : !!this.vertical && Math.abs(e.y) >= x.height * this.layout.scrollThreshold)
    }, a.transmitEvent = function(e, t) {
        var n = new __m1.EventTouch(e.getTouches(), e.bubbles, e.type);
        n.type = t, n.touch = e.touch, e.target.parent.dispatchEvent(n)
    }, a.soonFinish = function() {
        this.isCallSoonFinish = !0, this.layout.soonFinish()
    }, a._processAutoScrolling = function(e) {
        var t = this._isNecessaryAutoScrollBrake(),
            n = t ? .015 : 1;
        this._autoScrollAccumulatedTime += 1 / n * e;
        var x, i = Math.min(1, this._autoScrollAccumulatedTime / this._autoScrollTotalTime);
        this._autoScrollAttenuate && (i = (x = i - 1) * x * x * x * x + 1);
        var r = this._autoScrollTargetDelta.clone();
        r.multiplyScalar(i);
        var a = this._autoScrollStartPosition.clone();
        a.add(r);
        var o = 1e-4 >= Math.abs(i - 1);
        if (Math.abs(i - 1) <= this.getScrollEndedEventTiming() && !this._isScrollEndedWithThresholdEventFired && (this._dispatchEvent(__m1.ScrollView.EventType.SCROLL_ENG_WITH_THRESHOLD), this._isScrollEndedWithThresholdEventFired = !0), this.elastic) {
            var c = a.clone();
            c.subtract(this._autoScrollBrakingStartPosition), t && c.multiplyScalar(n), a.set(this._autoScrollBrakingStartPosition), a.add(c)
        } else {
            var u = a.clone();
            u.subtract(this.getContentPosition());
            var f = this._getHowMuchOutOfBoundary(u);
            f.equals(__m1.Vec3.ZERO, 1e-4) || (a.add(f), o = !0)
        }
        o && (this._autoScrolling = !1), !this.layout.autoCenter || this.isCallSoonFinish || this.isCustomScroll || (this._autoScrollTotalTime < 2 || i >= .8) && this.soonFinish();
        var l = a.clone();
        l.subtract(this.getContentPosition()), this._clampDelta(l), this._moveContent(l, o), this._dispatchEvent(__m1.ScrollView.EventType.SCROLLING), this._autoScrolling || (this._isBouncing = !1, this._scrolling = !1, this._dispatchEvent(__m1.ScrollView.EventType.SCROLL_ENDED))
    }, __m0.createClass(t, [{
        key: "autoScrolling",
        set: function(e) {
            this._autoScrolling = e
        }
    }, {
        key: "layout",
        get: function() {
            var e;
            return this._layout || (this._layout = null == (e = this.content) ? void 0 : e.getComponent(__m2.SuperLayout)), this._layout
        }
    }, {
        key: "curPageIdx",
        get: function() {
            return this.layout._currPageIndex
        }
    }]), t
}(__m1.ScrollView)).prototype, "isTransmitEvent", [y], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), C = __m0.applyDecoratedDescriptor(A.prototype, "pullRefresh", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), L = __m0.applyDecoratedDescriptor(A.prototype, "headerOutOffset", [_], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 200
    }
}), E = __m0.applyDecoratedDescriptor(A.prototype, "headerMultiple", [S], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 2
    }
}), M = __m0.applyDecoratedDescriptor(A.prototype, "footerOutOffset", [w], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 200
    }
}), O = __m0.applyDecoratedDescriptor(A.prototype, "footerMultiple", [k], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 2
    }
}), N = __m0.applyDecoratedDescriptor(A.prototype, "headerEvents", [T], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), R = __m0.applyDecoratedDescriptor(A.prototype, "footerEvents", [I], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), A)) || A)), void 0
