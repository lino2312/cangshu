// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './super-scrollview';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_SuperLayout;
export {
    __exp_SuperLayout as SuperLayout
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SuperLayout":
            __exp_SuperLayout = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w;
var k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee, et, en, ex, ei, er, ea, es, eo, ec, eu, ef, el, ed, eh, eb, ev, ep, em, eg, ey, e_, eS, ew, ek, eT, eI, eA, eP, eC, eL, eE, eM, eO, eN, eR, eD, eB, eU, eF, eG = {
    ScEZJ: "TOP",
    XKlOs: function(e, t) {
        return e < t
    },
    tURcR: function(e, t) {
        return e + t
    },
    VeUlA: function(e, t) {
        return e == t
    },
    iYPZJ: function(e, t) {
        return e == t
    }
};
void 0;
var eV = __m1._decorator.ccclass,
    ej = __m1._decorator.property,
    eH = __m1._decorator.requireComponent,
    ez = ((k = ez || {})[k.HORIZONTAL = 0] = "HORIZONTAL", k[k.VERTICAL = 1] = "VERTICAL", k);
__m1.ccenum(ez);
var eW = ((T = eW || {})[T.TOP_TO_BOTTOM = 0] = "TOP_TO_BOTTOM", T[T.BOTTOM_TO_TOP = 1] = "BOTTOM_TO_TOP", T);
__m1.ccenum(eW);
var eq = ((I = eq || {})[I.LEFT_TO_RIGHT = 0] = "LEFT_TO_RIGHT", I[I.RIGHT_TO_LEFT = 1] = "RIGHT_TO_LEFT", I);
__m1.ccenum(eq);
var eJ = ((A = eJ || {})[A.NONE = 0] = "NONE", A[A.HEADER = 1] = "HEADER", A[A.FOOTER = 2] = "FOOTER", A),
    eK = ((P = eK || {})[P.TOP = 0] = eG.ScEZJ, P[P.BOTTOM = 1] = "BOTTOM", P);
__m1.ccenum(eK);
var eY = ((C = eY || {})[C.LEFT = 0] = "LEFT", C[C.RIGHT = 1] = "RIGHT", C);
__m1.ccenum(eY), __export("SuperLayout", (L = eV("SuperLayout"), E = eH(__m1.UITransform), M = ej(__m2.SuperScrollview), O = ej(__m1.UITransform), N = ej(__m1.Prefab), R = ej({
    type: ez
}), D = ej({
    type: eK,
    visible: function() {
        return this.layoutType == ez.VERTICAL && !this.autoCenter
    }
}), B = ej({
    type: eY,
    visible: function() {
        return this.layoutType == ez.HORIZONTAL && !this.autoCenter
    }
}), U = ej({
    type: eW
}), F = ej({
    type: eq
}), G = ej({
    tooltip: "最小值=1，大于1就是Grid模式"
}), V = ej({
    tooltip: "决定最多创建Prefab的数量"
}), j = ej({
    tooltip: "顶部填充"
}), H = ej({
    tooltip: "底部填充"
}), z = ej({
    tooltip: "左侧填充"
}), W = ej({
    tooltip: "右侧填充"
}), q = ej({
    tooltip: "横轴间距"
}), J = ej({
    tooltip: "纵轴间距"
}), K = ej({
    tooltip: "计算缩放后的尺寸"
}), Y = ej({
    tooltip: "开启翻页模式"
}), Z = ej({
    tooltip: "每个页面翻页时所需时间。单位：秒",
    visible: function() {
        return this.isPageView
    }
}), X = ej({
    type: __m1.PageViewIndicator,
    visible: function() {
        return this.isPageView
    }
}), Q = ej({
    slide: !0,
    range: [0, 1, .01],
    tooltip: "滚动临界值，默认单位百分比，当拖拽超出该数值时，松开会自动滚动下一页，小于时则还原",
    visible: function() {
        return this.isPageView
    }
}), $ = ej({
    tooltip: "快速滑动翻页临界值。当用户快速滑动时，会根据滑动开始和结束的距离与时间计算出一个速度值,该值与此临界值相比较，如果大于临界值，则进行自动翻页",
    visible: function() {
        return this.isPageView
    }
}), ee = ej({
    type: __m1.EventHandler,
    visible: function() {
        return this.isPageView
    }
}), et = ej({
    tooltip: "开启自动居中",
    visible: function() {
        return !this.isPageView
    }
}), en = ej({
    tooltip: "自动居中的滚动时间",
    visible: function() {
        return this.autoCenter
    }
}), ex = ej({
    type: __m1.Node,
    tooltip: "自动居中的参考节点，如果为空、则默认选择View中心",
    visible: function() {
        return this.autoCenter
    }
}), ei = ej({
    type: __m1.Vec2,
    tooltip: "自动居中时、Item的居中锚点",
    visible: function() {
        return this.autoCenter
    }
}), er = ej({
    tooltip: "上/左 无限循环"
}), ea = ej({
    tooltip: "下/右 无限循环"
}), es = ej(__m1.EventHandler), L(eo = E(((eF = function(e) {
    var t, c, u, f = {
        GEpuS: function(e, t) {
            return e == t
        },
        iNKgS: function(e, t) {
            return e < t
        },
        QokjL: function(e, t) {
            return e - t
        }
    };

    function l() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "scrollView", ec, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "view", eu, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "prefab", ef, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "layoutType", el, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "indexVerticalAxisDirection", ed, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "indexHorizontalAxisDirection", eh, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "verticalAxisDirection", eb, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "horizontalAxisDirection", ev, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "groupItemTotal", ep, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "multiple", em, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "paddingTop", eg, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "paddingBottom", ey, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "paddingLeft", e_, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "paddingRight", eS, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "spacingX", ew, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "spacingY", ek, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "affectedByScale", eT, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "isPageView", eI, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "pageTurningSpeed", eA, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "indicator", eP, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "scrollThreshold", eC, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "autoPageTurningThreshold", eL, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "pageEvents", eE, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "autoCenter", eM, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "centerTime", eO, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "centerNode", eN, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "centerAnchor", eR, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "headerLoop", eD, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "footerLoop", eB, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "refreshItemEvents", eU, __m0.assertThisInitialized(t)), t.stretchLock = {}, t._currPageIndex = 0, t._lastPageIndex = 0, t.isRestart = !1, t.scrollDirection = eJ.NONE, t.prevPos = new __m1.Vec3(0, 0, 0), t._maxPrefabTotal = 0, t.currentCreateItemTotal = 0, t._itemTotal = 0, t._centerPosition = void 0, t
    }
    __m0.inheritsLoose(l, e);
    var d = l.prototype;
    return d.onLoad = function() {
        var e, t, n, x = this;
        null == (e = this.transform) || e.setAnchorPoint(new __m1.Vec2(.5, .5)), null == (t = this.transform) || t.setContentSize(this.view.contentSize), this.node.setPosition(__m1.Vec3.ZERO), this.isPageView && (this.autoCenter = !1), null == (n = this.scrollView.view) || n.node.on(__m1.Node.EventType.SIZE_CHANGED, this.onViewSizeChange, this), Object.defineProperty(this.transform, "contentSize", {
            get: function() {
                return x.contentSize
            }
        }), Object.defineProperty(this.transform, "width", {
            get: function() {
                return x.contentSize.width
            }
        }), Object.defineProperty(this.transform, "height", {
            get: function() {
                return x.contentSize.height
            }
        })
    }, d.onEnable = function() {
        this.addEventListener()
    }, d.onDisable = function() {
        this.removeEventListener()
    }, d.total = function(e, t) {
        void 0 === t && (t = !1), this.scrollView.canTouchMove = !1, this.currentCreateItemTotal = e, this.createItems(e, t);
        var n = e - this.itemTotal;
        return this._itemTotal = e, this.refreshItems(n, t), t || this.updateItems(), this.scrollView.release(), this.indicator && this.indicator.setPageView(this.scrollView), this.autoCenter && this.scrollToCenter(), this.scrollView.canTouchMove = !0, this
    }, d.updateItems = function() {
        return this.resetIndexStartToEnd(this.headerIndex), this
    }, d.updateItemSize = function(e, t) {
        this.groupItemTotal > 1 || e && t && (e.__runtime_size = t, this.onChangeChildSize(e._uiProps.uiTransformComp))
    }, d.scrollToCenter = function() {
        this.soonFinish()
    }, d.scrollToHeader = function(e) {
        var t, n, x, i, r = 0;
        this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? (r = this.viewHeaderBoundary, this.indexVerticalAxisDirection == eK.BOTTOM && (r -= (null == (t = this.header) ? void 0 : t.height) + this.paddingTop + this.paddingBottom)) : (r = this.viewFooterBoundary, this.indexVerticalAxisDirection == eK.TOP && (r += (null == (n = this.header) ? void 0 : n.height) + this.paddingTop + this.paddingBottom)) : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? (r = this.viewHeaderBoundary, this.indexHorizontalAxisDirection == eY.RIGHT && (r += (null == (x = this.header) ? void 0 : x.width) + this.paddingLeft + this.paddingRight)) : (r = this.viewFooterBoundary, this.indexHorizontalAxisDirection == eY.LEFT && (r -= (null == (i = this.header) ? void 0 : i.width) + this.paddingLeft + this.paddingRight)), this.scrollToIndex(0, e, new __m1.Vec3(r, r))
    }, d.scrollToFooter = function(e) {
        var t, n, x, i, r = 0;
        if (this.vertical) {
            if (this.fixedItemHeight < this.view.height) return;
            this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? (r = this.viewFooterBoundary, this.indexVerticalAxisDirection == eK.BOTTOM && (r += (null == (t = this.footer) ? void 0 : t.height) + this.paddingTop + this.paddingBottom)) : (r = this.viewHeaderBoundary, this.indexVerticalAxisDirection == eK.TOP && (r -= (f.GEpuS(null, n = this.footer) ? void 0 : n.height) + this.paddingTop + this.paddingBottom))
        } else {
            if (f.iNKgS(this.fixedItemWidth, this.view.width)) return;
            this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? (r = this.viewFooterBoundary, this.indexHorizontalAxisDirection == eY.RIGHT && (r -= (null == (x = this.footer) ? void 0 : x.width) + this.paddingLeft + this.paddingRight)) : (r = this.viewHeaderBoundary, this.indexHorizontalAxisDirection == eY.LEFT && (r += (null == (i = this.footer) ? void 0 : i.width) + this.paddingLeft + this.paddingRight))
        }
        this.scrollToIndex(this.itemTotal - 1, e, new __m1.Vec3(r, r), !0)
    }, d.isNearFooter = function(e) {
        var t = !1;
        if (e > this.footerIndex && e < this.headerIndex) {
            var n = Math.abs(e - this.headerIndex) < Math.abs(e - this.footerIndex);
            t = this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? !n : n : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? !n : n
        } else e > this.footerIndex ? t = this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT : e < this.headerIndex && (t = this.vertical ? this.verticalAxisDirection != eW.TOP_TO_BOTTOM : this.horizontalAxisDirection != eq.LEFT_TO_RIGHT);
        return t
    }, d.getFooterOffset = function(e) {
        var t = this.footerIndex % this.groupItemTotal;
        return e % this.groupItemTotal - t + this.groupItemTotal
    }, d.getHeaderOffset = function(e) {
        return this.headerIndex % this.groupItemTotal - e % this.groupItemTotal + this.groupItemTotal
    }, d.offsetToHeader = function(e) {
        var t = 0;
        t = (this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.getHeaderOffset(e) : this.getFooterOffset(e) : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.getHeaderOffset(e) : this.getFooterOffset(e)) - this.groupItemTotal;
        for (var n = 0; n < t; n++) this.pushToHeader(!0)
    }, d.offsetToFooter = function(e) {
        var t = 0;
        t = (this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.getFooterOffset(e) : this.getHeaderOffset(e) : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.getFooterOffset(e) : this.getHeaderOffset(e)) - this.groupItemTotal;
        for (var n = 0; n < t; n++) this.pushToFooter(!0)
    }, d.resetIndexStartToEnd = function(e) {
        for (var t = 0; t < this.node.children.length; t++) {
            var n = this.node.children[t];
            n.__index = e, e++, (this.headerLoop || this.footerLoop) && (e < 0 || e >= this.itemTotal) && (e = 0), this.notifyRefreshItem(n)
        }
    }, d.resetIndexEndToStart = function(e) {
        for (var t = this.node.children.length - 1; t >= 0; t--) {
            var n = this.node.children[t];
            n.__index = e, e--, (this.headerLoop || this.footerLoop) && e < 0 && (e = this.itemTotal - 1), this.notifyRefreshItem(n)
        }
    }, d.scrollToIndex = function(e, t, n, x) {
        var i;
        if (void 0 === x && (x = !1), !(isNaN(e) || e < 0 || e > this.itemTotal - 1)) {
            this.scrollView.stopAutoScroll(), this.isPageView && this.scrollView.savePageIndex(e);
            var r = this.node.children.find(function(t) {
                    return t.__index == e
                }),
                a = this.isNearFooter(e);
            if (this.stretchLock.index = e, this.stretchLock.timeInSecond = t, this.stretchLock.boundary = n, this.stretchLock.reverse = x, !r) {
                0 == e && this.pushToHeader(), e == this.itemTotal - 1 && this.pushToFooter();
                var o = this.vertical && this.verticalAxisDirection == eW.TOP_TO_BOTTOM || !this.vertical && this.horizontalAxisDirection == eq.LEFT_TO_RIGHT;
                a ? (this.offsetToFooter(e), o ? this.resetIndexEndToStart(e) : this.resetIndexStartToEnd(e)) : (this.offsetToHeader(e), o ? this.resetIndexStartToEnd(e) : this.resetIndexEndToStart(e)), r = this.node.children.find(function(t) {
                    return t.__index == e
                })
            }
            if (r) {
                var c = r.getPosition().clone();
                this.autoCenter || (this.vertical ? this.indexVerticalAxisDirection == eK.TOP ? c.y = x ? this.getItemYMin(r._uiProps.uiTransformComp) - this.paddingBottom : this.getItemYMax(r._uiProps.uiTransformComp) + this.paddingTop : c.y = x ? this.getItemYMax(r._uiProps.uiTransformComp) + this.paddingTop : this.getItemYMin(r._uiProps.uiTransformComp) - this.paddingBottom : this.indexHorizontalAxisDirection == eY.LEFT ? c.x = x ? this.getItemXMax(r._uiProps.uiTransformComp) + this.paddingRight : f.QokjL(this.getItemXMin(r._uiProps.uiTransformComp), this.paddingLeft) : c.x = x ? this.getItemXMin(r._uiProps.uiTransformComp) - this.paddingLeft : this.getItemXMax(r._uiProps.uiTransformComp) + this.paddingRight);
                var u, l = null == (i = this.transform) ? void 0 : i.convertToWorldSpaceAR(c),
                    d = this.view.convertToNodeSpaceAR(l);
                u = !this.autoCenter && n ? n : this.getCenterAnchor(r._uiProps.uiTransformComp, this.centerPosition), d.multiply(new __m1.Vec3(-1, -1, 1)).add(u), this.scrollView.scrollToAny(d, t, !0)
            }
        }
    }, d.onViewSizeChange = (t = __m0.asyncToGenerator(function() {
        var e, t;
        return n._(this, function(n) {
            for (this.isRestart = !0, this.createItems(this.currentCreateItemTotal), this.resetChilds(!0), this.scrollToHeader(), e = 0; e < this.node.children.length; e++) t = this.node.children[e]._uiProps.uiTransformComp, this.setAndSaveSizeAndScale(t);
            return this.isRestart = !1, [2]
        })
    }), function() {
        return t.apply(this, arguments)
    }), d.setAndSaveSizeAndScale = function(e) {
        e.setContentSize(this.getItemSize(e)), e.node.__size = e.contentSize.clone(), e.node.__scale = e.node.getScale().clone()
    }, d.getCenterAnchor = function(e, t) {
        var n = t.clone();
        if (this.vertical) {
            var x = e.height * this.centerAnchor.y,
                i = e.height * e.anchorY;
            n.y -= x - i
        } else {
            var r = e.width * this.centerAnchor.x,
                a = e.width * e.anchorX;
            n.x += r - a
        }
        return n
    }, d.soonFinish = function() {
        if (this.autoCenter && !this.scrollView.pullRefresh) {
            this.scrollView.stopAutoScroll();
            for (var e = new __m1.Vec3(999999, 999999), t = 0; t < this.node.children.length; t++) {
                var n, x = this.node.children[t],
                    i = null == (n = this.transform) ? void 0 : n.convertToWorldSpaceAR(x.position),
                    r = this.view.convertToNodeSpaceAR(i),
                    a = {
                        width: !1,
                        height: !1
                    },
                    o = this.getCenterAnchor(x._uiProps.uiTransformComp, this.centerPosition),
                    c = r.subtract(o);
                a.width = Math.abs(c.x) < Math.abs(e.x), a.height = Math.abs(c.y) < Math.abs(e.y), (this.vertical && a.height || !this.vertical && a.width) && (e = c)
            }
            e.multiply(new __m1.Vec3(-1, -1, 1)), this.scrollView.scrollToAny(e, this.centerTime)
        }
    }, d.getItemSize = function(e) {
        var t = new __m1.Size;
        if (this.vertical) {
            var n = this.spacingX * (this.groupItemTotal - 1);
            t.width = (this.accommodWidth - n) / this.groupItemTotal, t.height = e.height
        } else {
            var x = this.spacingY * (this.groupItemTotal - 1);
            t.height = (this.accommodHeight - x) / this.groupItemTotal, t.width = e.width
        }
        return t
    }, d.getItemYMax = function(e) {
        if (!e) return 0;
        var t = this.getScaleHeight(e) * (1 - e.anchorY);
        return e.node.position.y + t
    }, d.getItemYMin = function(e) {
        if (!e) return 0;
        var t = this.getScaleHeight(e) * e.anchorY;
        return e.node.position.y - t
    }, d.getItemXMax = function(e) {
        if (!e) return 0;
        var t = this.getScaleWidth(e) * (1 - e.anchorX);
        return e.node.position.x + t
    }, d.getItemXMin = function(e) {
        if (!e) return 0;
        var t = this.getScaleWidth(e) * e.anchorX;
        return e.node.position.x - t
    }, d.getStartX = function(e) {
        if (!e) return 0;
        var t = 0;
        if (this.horizontalAxisDirection == eq.LEFT_TO_RIGHT) {
            var n = this.getScaleWidth(e) * e.anchorX;
            t = this.viewStartPoint.x + n
        } else {
            var x = this.getScaleWidth(e) * (1 - e.anchorX);
            t = this.viewStartPoint.x - x
        }
        return t
    }, d.getEndX = function(e) {
        if (!e) return 0;
        var t = 0;
        if (this.horizontalAxisDirection == eq.LEFT_TO_RIGHT) {
            var n = this.getScaleWidth(e) * (1 - e.anchorX);
            t = -this.viewStartPoint.x - n - this.paddingRight + this.paddingLeft
        } else {
            var x = this.getScaleWidth(e) * e.anchorX;
            t = -this.viewStartPoint.x + x + this.paddingLeft - this.paddingRight
        }
        return t
    }, d.getStartY = function(e) {
        if (!e) return 0;
        var t = 0;
        if (this.verticalAxisDirection == eW.TOP_TO_BOTTOM) {
            var n = this.getScaleHeight(e) * (1 - e.anchorY);
            t = this.viewStartPoint.y - n
        } else {
            var x = this.getScaleHeight(e) * e.anchorY;
            t = this.viewStartPoint.y + x
        }
        return t
    }, d.getEndY = function(e) {
        if (!e) return 0;
        var t = 0;
        if (this.verticalAxisDirection == eW.TOP_TO_BOTTOM) {
            var n = this.getScaleHeight(e) * e.anchorY;
            t = -this.viewStartPoint.y + n + this.paddingBottom - this.paddingTop
        } else {
            var x = this.getScaleHeight(e) * (1 - e.anchorY);
            t = -this.viewStartPoint.y - x - this.paddingTop + this.paddingBottom
        }
        return t
    }, d.isAccommodateByTop = function(e) {
        return this.getItemYMax(e) + this.paddingTop < .5 * this.accommodHeight
    }, d.isAccommodateByBottom = function(e) {
        return this.getItemYMin(e) - this.paddingBottom > -.5 * this.accommodHeight
    }, d.isAccommodateByLeft = function(e) {
        return this.getItemXMin(e) - this.paddingLeft > -.5 * this.accommodWidth
    }, d.isAccommodateByRight = function(e) {
        return this.getItemXMax(e) + this.paddingRight < .5 * this.accommodWidth
    }, d.getRelativeByLeft = function(e, t) {
        return this.getItemXMin(t) - this.spacingX - this.getScaleWidth(e) * (1 - e.anchorX)
    }, d.getRelativeByRight = function(e, t) {
        return this.getItemXMax(t) + this.spacingX + this.getScaleWidth(e) * e.anchorX
    }, d.getRelativeByTop = function(e, t) {
        return this.getItemYMax(t) + this.spacingY + this.getScaleHeight(e) * e.anchorY
    }, d.getRelativeByBottom = function(e, t) {
        return this.getItemYMin(t) - this.spacingY - this.getScaleHeight(e) * (1 - e.anchorY)
    }, d.setItemPosition = function(e, t, n, x) {
        void 0 === n && (n = !1), void 0 === x && (x = !1);
        var i = new __m1.Vec3;
        x ? (i.x = this.getStartX(e), i.y = this.getStartY(e)) : i = this.vertical ? this.getVerticalRelativePosition(e, t, n) : this.getHorizontalRelativePosition(e, t, n), e.node.setPosition(i)
    }, d.getVerticalRelativePosition = function(e, t, n) {
        var x = new __m1.Vec3,
            i = !1;
        return i = this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? n ? this.isAccommodateByLeft(t) : this.isAccommodateByRight(t) : n ? this.isAccommodateByRight(t) : this.isAccommodateByLeft(t), this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? x.x = n ? i ? this.getRelativeByLeft(e, t) : this.getEndX(e) : i ? this.getRelativeByRight(e, t) : this.getStartX(e) : x.x = n ? i ? this.getRelativeByRight(e, t) : this.getEndX(e) : i ? this.getRelativeByLeft(e, t) : this.getStartX(e), this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? x.y = n ? i ? t.node.position.y : this.getRelativeByTop(e, t) : i ? t.node.position.y : this.getRelativeByBottom(e, t) : x.y = n ? i ? t.node.position.y : this.getRelativeByBottom(e, t) : i ? t.node.position.y : this.getRelativeByTop(e, t), x
    }, d.getHorizontalRelativePosition = function(e, t, n) {
        var x = new __m1.Vec3,
            i = !1;
        return i = this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? n ? this.isAccommodateByTop(t) : this.isAccommodateByBottom(t) : n ? this.isAccommodateByBottom(t) : this.isAccommodateByTop(t), this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? x.y = n ? i ? this.getRelativeByTop(e, t) : this.getEndY(e) : i ? this.getRelativeByBottom(e, t) : this.getStartY(e) : x.y = n ? i ? this.getRelativeByBottom(e, t) : this.getEndY(e) : i ? this.getRelativeByTop(e, t) : this.getStartY(e), this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? x.x = n ? i ? t.node.position.x : this.getRelativeByLeft(e, t) : i ? t.node.position.x : this.getRelativeByRight(e, t) : x.x = n ? i ? t.node.position.x : this.getRelativeByRight(e, t) : i ? t.node.position.x : this.getRelativeByLeft(e, t), x
    }, d.refreshItems = function(e, t) {
        if (void 0 === t && (t = !1), e < 0) {
            for (var n = 0; n < -e; n++) this.headerLoop || this.footerLoop ? this.pushToHeader() : (this.pushToHeader(!0), this.pushToFooter());
            var x = this.headerIndex > 0 ? this.headerIndex : 0;
            x + this.node.children.length > this.itemTotal && (x += e), x < 0 && (x = 0);
            for (var i = 0; i < this.node.children.length; i++) {
                var r = this.node.children[i];
                (this.headerLoop || this.footerLoop) && x > this.itemTotal - 1 && (x = 0), r.__index = x, x++, t && this.notifyRefreshItem(r)
            }
            this.scrollView.stopAutoScroll(), this.scrollView.startAutoScroll()
        } else
            for (var a = 0; a < this.node.children.length; a++) this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.pushToFooter() : this.pushToHeader() : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.pushToFooter() : this.pushToHeader()
    }, d.createItems = function(e, t) {
        var n = this;
        if (this.node.children.length > e) this.removeItems(e);
        else if (this.needAddPrefab() || !(this._maxPrefabTotal > 0) || this._maxPrefabTotal != this.node.children.length)
            for (var x, i, r = e - this.node.children.length, a = 0; a < r && ! function() {
                    var e = __m1.instantiate(n.prefab),
                        t = e._uiProps.uiTransformComp;
                    if (n.setAndSaveSizeAndScale(t), e.__index = n.node.children.length, n.node.addChild(e), x = n.node.children.length - 2, i = 0 == e.__index ? n.footer : n.node.children[x]._uiProps.uiTransformComp, e.on(__m1.Node.EventType.SIZE_CHANGED, function() {
                            n.onChangeChildSize(t)
                        }, n, !0), e.on(__m1.Node.EventType.TRANSFORM_CHANGED, function(e) {
                            n.onChangeChildScale(e, t)
                        }, n, !0), n.notifyRefreshItem(e), n.setItemPosition(e._uiProps.uiTransformComp, i, !1, 0 == e.__index), !n.needAddPrefab()) return n._maxPrefabTotal = n.node.children.length, 1
                }(); a++);
    }, d.needAddPrefab = function() {
        var e = this.vertical ? this.contentSize.height : this.contentSize.width;
        return !!(e > 0) && !!(e < (this.vertical ? this.view.height : this.view.width) * this.multiple)
    }, c = __m0.asyncToGenerator(function(e) {
        var t, x;
        return n._(this, function(n) {
            return t = e.node, this.groupItemTotal > 1 ? (x = t.__size, e.setContentSize(x)) : (this.stretchLock.index == t.__index && this.scrollToIndex(this.stretchLock.index, this.stretchLock.timeInSecond, this.stretchLock.boundary, this.stretchLock.reverse), this.resetStrectchItems()), [2]
        })
    }), d.onChangeChildSize = function(e) {
        return c.apply(this, arguments)
    }, u = __m0.asyncToGenerator(function(e, t) {
        var x, i;
        return n._(this, function(n) {
            return e === __m1.Node.TransformBit.SCALE && this.affectedByScale && (x = t.node, this.groupItemTotal > 1 ? (i = x.__scale, t.node.setScale(i)) : (this.stretchLock.index == x.__index && this.scrollToIndex(this.stretchLock.index, this.stretchLock.timeInSecond, this.stretchLock.boundary, this.stretchLock.reverse), this.resetStrectchItems())), [2]
        })
    }), d.onChangeChildScale = function(e, t) {
        return u.apply(this, arguments)
    }, d.resetStrectchItems = function() {
        var e = this;
        if (!isNaN(this.stretchLock.index)) {
            var t = this.node.children.findIndex(function(t) {
                return t.__index == e.stretchLock.index
            });
            if (-1 != t) {
                for (var n = t; n >= 0; n--) {
                    var x = this.node.children[n];
                    n != t && n < t && this.setItemPosition(x._uiProps.uiTransformComp, this.node.children[n + 1]._uiProps.uiTransformComp, !0)
                }
                for (var i = t; i < this.node.children.length; i++) {
                    var r = this.node.children[i];
                    i != t && this.setItemPosition(r._uiProps.uiTransformComp, this.node.children[i - 1]._uiProps.uiTransformComp)
                }
                return
            }
        }
        this.scrollDirection == eJ.HEADER ? (this.unschedule(this.stretchToFooter), this.scheduleOnce(this.stretchToFooter)) : (this.unschedule(this.stretchToHeader), this.scheduleOnce(this.stretchToHeader))
    }, d.stretchToHeader = function() {
        for (var e = this.node.children.length - 1; e >= 0; e--) {
            var t = this.node.children[e];
            e != this.node.children.length - 1 && this.setItemPosition(t._uiProps.uiTransformComp, this.node.children[e + 1]._uiProps.uiTransformComp, !0)
        }
    }, d.stretchToFooter = function() {
        for (var e = 0; eG.XKlOs(e, this.node.children.length); e++) {
            var t = this.node.children[e];
            0 != e && this.setItemPosition(t._uiProps.uiTransformComp, this.node.children[e - 1]._uiProps.uiTransformComp)
        }
    }, d.removeItems = function(e) {
        for (var t = this.node.children.length - e, n = 0; n < t; n++) {
            var x = this.node.children[this.node.children.length - 1];
            x.off(__m1.Node.EventType.SIZE_CHANGED), x.off(__m1.Node.EventType.TRANSFORM_CHANGED), this.node.removeChild(x), x.destroy()
        }
    }, d.addEventListener = function() {
        this.node.on(__m1.SystemEventType.TRANSFORM_CHANGED, this.onPositionChanged, this)
    }, d.removeEventListener = function() {
        this.node.off(__m1.SystemEventType.TRANSFORM_CHANGED, this.onPositionChanged, this)
    }, d.resetChilds = function(e) {
        if (void 0 === e && (e = !1), this.vertical && this.fixedItemHeight <= this.view.height || !this.vertical && this.fixedItemWidth <= this.view.width) {
            var t, n = this.getStartX(this.header),
                x = this.getStartY(this.header);
            null == (t = this.header) || t.node.setPosition(new __m1.Vec3(n, x))
        }
        if (e)
            if (this.vertical) {
                var i, r = this.getStartX(this.header);
                null == (i = this.header) || i.node.setPosition(new __m1.Vec3(r, this.header.node.position.y))
            } else {
                var a, o = this.getStartY(this.header);
                null == (a = this.header) || a.node.setPosition(new __m1.Vec3(this.header.node.position.x, o))
            } this.stretchToFooter(), e || this.scrollView.startAutoScroll()
    }, d.onTouchBegin = function() {
        this.stretchLock = {}
    }, d.getUsedScaleValue = function(e) {
        return this.affectedByScale ? Math.abs(e) : 1
    }, d.getScaleWidth = function(e) {
        if (!e) return 0;
        var t = e.node.__runtime_size;
        return (t ? t.width : e.width) * this.getUsedScaleValue(e.node.scale.x)
    }, d.getScaleHeight = function(e) {
        if (!e) return 0;
        var t = e.node.__runtime_size;
        return (t ? t.height : e.height) * this.getUsedScaleValue(e.node.scale.y)
    }, d.onPositionChanged = function() {
        if (!this.isRestart) {
            if (this.vertical ? this.scrollView.prevLocation.y < this.scrollView.location.y ? this.scrollDirection = eJ.FOOTER : this.scrollView.prevLocation.y > this.scrollView.location.y ? this.scrollDirection = eJ.HEADER : this.scrollDirection = eJ.NONE : this.scrollView.prevLocation.x > this.scrollView.location.x ? this.scrollDirection = eJ.FOOTER : this.scrollView.prevLocation.x < this.scrollView.location.x ? this.scrollDirection = eJ.HEADER : this.scrollDirection = eJ.NONE, this.vertical)
                for (var e = 0; e < this.node.children.length; e++) Math.abs(this.prevPos.y - this.node.position.y) > 1e-5 && (this.prevPos.y < this.node.position.y ? this.pushToFooter() : this.prevPos.y > this.node.position.y && this.pushToHeader());
            else
                for (var t = 0; t < this.node.children.length; t++) Math.abs(this.prevPos.x - this.node.position.x) > 1e-5 && (this.prevPos.x > this.node.position.x ? this.pushToFooter() : this.prevPos.x < this.node.position.x && this.pushToHeader());
            this.prevPos = this.node.position.clone()
        }
    }, d.pushToFooter = function(e) {
        var t, n, x, i;
        (void 0 === e && (e = !1), this.vertical) ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? (e || this.headerBoundary - this.paddingTop > this.viewHeaderBoundary + (null == (t = this.header) ? void 0 : t.height)) && this.pushToFooterHandler() : (e || this.footerBoundary - this.paddingTop > this.viewHeaderBoundary + (null == (n = this.header) ? void 0 : n.height)) && this.pushToHeaderHandler(): this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? (e || this.headerBoundary + this.paddingLeft < this.viewHeaderBoundary - (null == (x = this.header) ? void 0 : x.width)) && this.pushToFooterHandler() : (e || this.footerBoundary + this.paddingLeft < this.viewHeaderBoundary - (null == (i = this.header) ? void 0 : i.width)) && this.pushToHeaderHandler()
    }, d.pushToHeader = function(e) {
        var t, n, x, i;
        (void 0 === e && (e = !1), this.vertical) ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? (e || this.footerBoundary + this.paddingBottom < this.viewFooterBoundary - (null == (t = this.footer) ? void 0 : t.height)) && this.pushToHeaderHandler() : (e || this.headerBoundary + this.paddingBottom < this.viewFooterBoundary - (null == (n = this.footer) ? void 0 : n.height)) && this.pushToFooterHandler(): this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? (e || this.footerBoundary - this.paddingRight > this.viewFooterBoundary + (null == (x = this.footer) ? void 0 : x.width)) && this.pushToHeaderHandler() : (e || f.QokjL(this.headerBoundary, this.paddingRight) > this.viewFooterBoundary + (null == (i = this.footer) ? void 0 : i.width)) && this.pushToFooterHandler()
    }, d.pushToFooterHandler = function() {
        var e, t, n = null == (e = this.header) ? void 0 : e.node;
        if (this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.footerLoop : this.headerLoop : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.footerLoop : this.headerLoop) this.footerIndex >= this.itemTotal - 1 ? n.__index = 0 : n.__index = this.footerIndex + 1;
        else {
            if (!this.footer || this.footerIndex >= this.itemTotal - 1) return;
            n.__index = this.footerIndex + 1
        }
        n.__index > 0 && n.__index < this.currentCreateItemTotal && this.notifyRefreshItem(n), this.setItemPosition(this.header, this.footer), null == (t = this.header) || t.node.setSiblingIndex(this.node.children.length)
    }, d.pushToHeaderHandler = function() {
        var e, t, n, x = null == (e = this.footer) ? void 0 : e.node;
        if ((n = this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.headerLoop : this.footerLoop : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.headerLoop : this.footerLoop) || 0 != this.headerIndex || (this.vertical ? this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.isAccommodateByLeft(this.header) : this.isAccommodateByRight(this.header) : this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.isAccommodateByTop(this.header) : this.isAccommodateByBottom(this.header)) && this.resetChilds(!0), n) 0 == this.headerIndex ? x.__index = this.itemTotal - 1 : x.__index = this.headerIndex - 1;
        else {
            if (!this.header || 0 == this.headerIndex) return;
            x.__index = this.headerIndex - 1
        }
        x.__index >= 0 && x.__index < this.currentCreateItemTotal && this.notifyRefreshItem(x), this.setItemPosition(this.footer, this.header, !0), null == (t = this.footer) || t.node.setSiblingIndex(0)
    }, d.notifyRefreshItem = function(e) {
        __m1.EventHandler.emitEvents(this.refreshItemEvents, e, e.__index)
    }, __m0.createClass(l, [{
        key: "currPageIndex",
        get: function() {
            return this._currPageIndex
        }
    }, {
        key: "lastPageIndex",
        get: function() {
            return this._lastPageIndex
        }
    }, {
        key: "vertical",
        get: function() {
            return this.layoutType == ez.VERTICAL
        }
    }, {
        key: "horizontal",
        get: function() {
            return this.layoutType == ez.HORIZONTAL
        }
    }, {
        key: "transform",
        get: function() {
            return this.node._uiProps.uiTransformComp
        }
    }, {
        key: "accommodWidth",
        get: function() {
            return this.view.width - this.paddingLeft - this.paddingRight
        }
    }, {
        key: "accommodHeight",
        get: function() {
            return this.view.height - this.paddingTop - this.paddingBottom
        }
    }, {
        key: "header",
        get: function() {
            return 0 == this.node.children.length ? null : this.node.children[0]._uiProps.uiTransformComp
        }
    }, {
        key: "footer",
        get: function() {
            return 0 == this.node.children.length ? null : this.node.children[this.node.children.length - 1]._uiProps.uiTransformComp
        }
    }, {
        key: "headerIndex",
        get: function() {
            return this.header ? this.header.node.__index : -1
        }
    }, {
        key: "footerIndex",
        get: function() {
            return this.footer ? this.footer.node.__index : -1
        }
    }, {
        key: "viewStartPoint",
        get: function() {
            var e = new __m1.Vec3;
            return this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? e.x = -.5 * this.view.width + this.paddingLeft : e.x = .5 * this.view.width - this.paddingRight, this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? e.y = .5 * this.view.height - this.paddingTop : e.y = -.5 * this.view.height + this.paddingBottom, e
        }
    }, {
        key: "viewHeaderBoundary",
        get: function() {
            return this.vertical ? .5 * this.view.height : -.5 * this.view.width
        }
    }, {
        key: "viewFooterBoundary",
        get: function() {
            return this.vertical ? -.5 * this.view.height : .5 * this.view.width
        }
    }, {
        key: "headerBoundary",
        get: function() {
            return this.header ? this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.node.position.y + this.getItemYMax(this.header) + this.paddingTop : this.node.position.y + this.getItemYMin(this.header) - this.paddingBottom : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.node.position.x + this.getItemXMin(this.header) - this.paddingLeft : this.node.position.x + this.getItemXMax(this.header) + this.paddingRight : 0
        }
    }, {
        key: "footerBoundary",
        get: function() {
            return this.footer ? this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? this.node.position.y + this.getItemYMin(this.footer) - this.paddingBottom : this.node.position.y + this.getItemYMax(this.footer) + this.paddingTop : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.node.position.x + this.getItemXMax(this.footer) + this.paddingRight : this.node.position.x + this.getItemXMin(this.footer) - this.paddingLeft : 0
        }
    }, {
        key: "centerHeaderBoundary",
        get: function() {
            var e, t = this.vertical ? "y" : "x";
            return e = this.centerNode ? this.viewHeaderBoundary - this.centerNode.position[t] : this.viewHeaderBoundary - this.view.node.position[t], this.vertical && this.verticalAxisDirection == eW.TOP_TO_BOTTOM || this.horizontal && this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.headerBoundary + e : this.footerBoundary + e
        }
    }, {
        key: "centerFooterBoundary",
        get: function() {
            var e, t = this.vertical ? "y" : "x";
            return e = this.centerNode ? this.viewFooterBoundary - this.centerNode.position[t] : this.viewFooterBoundary - this.view.node.position[t], this.vertical && this.verticalAxisDirection == eW.TOP_TO_BOTTOM || this.horizontal && this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? this.footerBoundary + e : this.headerBoundary + e
        }
    }, {
        key: "isOfLeftBoundary",
        get: function() {
            if (this.vertical) return 0;
            if (this.autoCenter) return this.scrollDirection == eJ.HEADER ? this.centerHeaderBoundary : 0;
            if (this.headerLoop) return this.header ? 0 : this.viewHeaderBoundary + this.node.position.x;
            if (!this.header || this.fixedItemWidth <= this.view.width) return this.viewHeaderBoundary + this.node.position.x;
            if (this.horizontalAxisDirection == eq.LEFT_TO_RIGHT) {
                if (0 == this.headerIndex) return this.headerBoundary
            } else if (this.footerIndex == this.itemTotal - 1) return this.footerBoundary;
            return 0
        }
    }, {
        key: "isOfTopBoundary",
        get: function() {
            if (!this.vertical) return 0;
            if (this.autoCenter) return this.scrollDirection == eJ.HEADER ? this.centerHeaderBoundary : 0;
            if (this.headerLoop) return this.header ? 0 : this.viewHeaderBoundary + this.node.position.y;
            if (!this.header || this.fixedItemHeight <= this.view.height) return this.viewHeaderBoundary + this.node.position.y;
            if (this.verticalAxisDirection == eW.TOP_TO_BOTTOM) {
                if (0 == this.headerIndex) return this.headerBoundary
            } else if (this.footerIndex == this.itemTotal - 1) return this.footerBoundary;
            return 0
        }
    }, {
        key: "isOfRightBoundary",
        get: function() {
            if (this.vertical) return 0;
            if (this.autoCenter) return this.scrollDirection == eJ.FOOTER ? this.centerFooterBoundary : 0;
            if (this.footerLoop) return this.footer ? 0 : this.viewFooterBoundary + this.node.position.x;
            if (!this.footer || this.fixedItemWidth <= this.view.width) return eG.tURcR(this.viewFooterBoundary, this.node.position.x);
            if (this.horizontalAxisDirection == eq.LEFT_TO_RIGHT) {
                if (this.footerIndex == this.itemTotal - 1) return this.footerBoundary
            } else if (0 == this.headerIndex) return this.headerBoundary;
            return 0
        }
    }, {
        key: "isOfButtomBoundary",
        get: function() {
            if (!this.vertical) return 0;
            if (this.autoCenter) return this.scrollDirection == eJ.FOOTER ? this.centerFooterBoundary : 0;
            if (this.footerLoop) return this.footer ? 0 : this.viewFooterBoundary + this.node.position.y;
            if (!this.footer || this.fixedItemHeight <= this.view.height) return this.viewFooterBoundary + this.node.position.y;
            if (this.verticalAxisDirection == eW.TOP_TO_BOTTOM) {
                if (this.footerIndex == this.itemTotal - 1) return this.footerBoundary
            } else if (eG.VeUlA(0, this.headerIndex)) return this.headerBoundary;
            return 0
        }
    }, {
        key: "fixedItemHeight",
        get: function() {
            return this.header ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? Math.abs(this.getItemYMax(this.header)) + Math.abs(this.getItemYMin(this.footer)) : Math.abs(this.getItemYMin(this.header)) + Math.abs(this.getItemYMax(this.footer)) : 0
        }
    }, {
        key: "fixedItemWidth",
        get: function() {
            return this.header ? this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? Math.abs(this.getItemXMin(this.header)) + Math.abs(this.getItemXMax(this.footer)) : Math.abs(this.getItemXMax(this.header)) + Math.abs(this.getItemXMin(this.footer)) : 0
        }
    }, {
        key: "contentSize",
        get: function() {
            if (0 == this.node.children.length) return this.view.contentSize;
            var e = new __m1.Size(this.view.contentSize.width, this.view.contentSize.height);
            return this.vertical ? this.verticalAxisDirection == eW.TOP_TO_BOTTOM ? e.height = this.headerBoundary + -this.footerBoundary : e.height = this.footerBoundary + -this.headerBoundary : this.horizontalAxisDirection == eq.LEFT_TO_RIGHT ? e.width = this.footerBoundary + -this.headerBoundary : e.width = this.headerBoundary + -this.footerBoundary, e.width < this.view.contentSize.width && (e.width = this.view.contentSize.width), e.height < this.view.contentSize.height && (e.height = this.view.contentSize.height), e
        }
    }, {
        key: "maxPrefabTotal",
        get: function() {
            return this._maxPrefabTotal
        }
    }, {
        key: "itemTotal",
        get: function() {
            return this._itemTotal
        }
    }, {
        key: "centerPosition",
        get: function() {
            if (!this._centerPosition)
                if (this._centerPosition = new __m1.Vec3, this.autoCenter) {
                    if (this.centerNode) {
                        var e, t = null == (e = this.centerNode.parent) || null == (e = e._uiProps.uiTransformComp) ? void 0 : e.convertToWorldSpaceAR(this.centerNode.position);
                        this._centerPosition = this.view.convertToNodeSpaceAR(t)
                    }
                } else this.vertical ? eG.iYPZJ(this.indexVerticalAxisDirection, eK.TOP) ? this._centerPosition.y = this.viewHeaderBoundary : this._centerPosition.y = this.viewFooterBoundary : this.indexHorizontalAxisDirection == eY.LEFT ? this._centerPosition.x = this.viewHeaderBoundary : this._centerPosition.x = this.viewFooterBoundary;
            return this._centerPosition
        }
    }]), l
}(__m1.Component)).VerticalAxisDirection = eW, eF.HorizontalAxisDirection = eq, ec = __m0.applyDecoratedDescriptor(eF.prototype, "scrollView", [M], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eu = __m0.applyDecoratedDescriptor(eF.prototype, "view", [O], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), ef = __m0.applyDecoratedDescriptor(eF.prototype, "prefab", [N], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), el = __m0.applyDecoratedDescriptor(eF.prototype, "layoutType", [R], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ez.VERTICAL
    }
}), ed = __m0.applyDecoratedDescriptor(eF.prototype, "indexVerticalAxisDirection", [D], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eK.TOP
    }
}), eh = __m0.applyDecoratedDescriptor(eF.prototype, "indexHorizontalAxisDirection", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eY.LEFT
    }
}), eb = __m0.applyDecoratedDescriptor(eF.prototype, "verticalAxisDirection", [U], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eW.TOP_TO_BOTTOM
    }
}), ev = __m0.applyDecoratedDescriptor(eF.prototype, "horizontalAxisDirection", [F], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eq.LEFT_TO_RIGHT
    }
}), ep = __m0.applyDecoratedDescriptor(eF.prototype, "groupItemTotal", [G], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 1
    }
}), em = __m0.applyDecoratedDescriptor(eF.prototype, "multiple", [V], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 2
    }
}), eg = __m0.applyDecoratedDescriptor(eF.prototype, "paddingTop", [j], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), ey = __m0.applyDecoratedDescriptor(eF.prototype, "paddingBottom", [H], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), e_ = __m0.applyDecoratedDescriptor(eF.prototype, "paddingLeft", [z], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), eS = __m0.applyDecoratedDescriptor(eF.prototype, "paddingRight", [W], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), ew = __m0.applyDecoratedDescriptor(eF.prototype, "spacingX", [q], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), ek = __m0.applyDecoratedDescriptor(eF.prototype, "spacingY", [J], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), eT = __m0.applyDecoratedDescriptor(eF.prototype, "affectedByScale", [K], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eI = __m0.applyDecoratedDescriptor(eF.prototype, "isPageView", [Y], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eA = __m0.applyDecoratedDescriptor(eF.prototype, "pageTurningSpeed", [Z], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .3
    }
}), eP = __m0.applyDecoratedDescriptor(eF.prototype, "indicator", [X], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eC = __m0.applyDecoratedDescriptor(eF.prototype, "scrollThreshold", [Q], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .5
    }
}), eL = __m0.applyDecoratedDescriptor(eF.prototype, "autoPageTurningThreshold", [$], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 100
    }
}), eE = __m0.applyDecoratedDescriptor(eF.prototype, "pageEvents", [ee], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), eM = __m0.applyDecoratedDescriptor(eF.prototype, "autoCenter", [et], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eO = __m0.applyDecoratedDescriptor(eF.prototype, "centerTime", [en], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 1
    }
}), eN = __m0.applyDecoratedDescriptor(eF.prototype, "centerNode", [ex], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: null
}), eR = __m0.applyDecoratedDescriptor(eF.prototype, "centerAnchor", [ei], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new __m1.Vec2(.5, .5)
    }
}), eD = __m0.applyDecoratedDescriptor(eF.prototype, "headerLoop", [er], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eB = __m0.applyDecoratedDescriptor(eF.prototype, "footerLoop", [ea], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eU = __m0.applyDecoratedDescriptor(eF.prototype, "refreshItemEvents", [es], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), eo = eF)) || eo) || eo)), void 0
