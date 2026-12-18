// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './MListItem';
let __exp_EScrollDir_LV, __exp_MListView;
export {
    __exp_EScrollDir_LV as EScrollDir_LV, __exp_MListView as MListView
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EScrollDir_LV":
            __exp_EScrollDir_LV = v;
            break;
        case "MListView":
            __exp_MListView = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A = {
    Umatz: "prefab",
    gIIUs: function(e, t, n, x, i) {
        return e(t, n, x, i)
    }
};
var P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee, et, en, ex, ei, er, ea, es, eo, ec, eu, ef, el, ed, eh, eb, ev, ep, em, eg, ey, e_, eS, ew, ek = {
    ZPbgl: function(e, t) {
        return e > t
    },
    ksTLw: "创建item失败，key---"
};
void 0;
var eT = __export("EScrollDir_LV", ((P = {})[P.HORIZONTAL = 1] = "HORIZONTAL", P[P.VERTICAL = 2] = "VERTICAL", P)),
    eI = ((C = eI || {})[C.NORMAL = 0] = "NORMAL", C[C.ARROW = 1] = "ARROW", C[C.ARROW_BUTTON = 2] = "ARROW_BUTTON", C),
    eA = __m1._decorator.ccclass,
    eP = __m1._decorator.property,
    eC = __m1._decorator.menu,
    eL = __m1._decorator.disallowMultiple,
    eE = __m1._decorator.requireComponent,
    eM = (L = eA("Item_MListView"), E = eP({
        type: __m1.Prefab,
        tooltip: "预制体\n注：Prefab和Node只需填一个，都添加时默认用Prefab！",
        displayName: "Prefab"
    }), M = eP({
        type: __m1.Node,
        tooltip: "节点\n注：Prefab和Node只需填一个，都添加时默认用Prefab！",
        displayName: "Node"
    }), O = eP({
        tooltip: "自定义item的大小，不勾选则使用item真实大小",
        displayName: "Custom Size"
    }), N = eP({
        tooltip: "Item的大小",
        displayName: "Size",
        visible: function() {
            return this.bCustomSize
        }
    }), R = eP({
        tooltip: "Item之间的间隙",
        displayName: "Space"
    }), D = eP({
        tooltip: "起始Item的偏移量",
        displayName: "Start Offset"
    }), B = eP({
        tooltip: "强行居中Item\n 竖直滚动：Item水平居中，起始Item偏移量x失效\n 水平滚动：Item上下居中,起始Item偏移量y失效",
        displayName: "Force Center"
    }), L((F = __m0.applyDecoratedDescriptor((U = function() {
        __m0.initializerDefineProperty(this, "prefab", F, this), __m0.initializerDefineProperty(this, "node", G, this), __m0.initializerDefineProperty(this, "bCustomSize", V, this), __m0.initializerDefineProperty(this, "tSize", j, this), __m0.initializerDefineProperty(this, "tSpace", H, this), __m0.initializerDefineProperty(this, "tOriOffset", z, this), __m0.initializerDefineProperty(this, "bForceCenter", W, this)
    }).prototype, A.Umatz, [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return null
        }
    }), G = __m0.applyDecoratedDescriptor(U.prototype, "node", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return null
        }
    }), V = __m0.applyDecoratedDescriptor(U.prototype, "bCustomSize", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return !1
        }
    }), j = __m0.applyDecoratedDescriptor(U.prototype, "tSize", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return new __m1.Size(0, 0)
        }
    }), H = __m0.applyDecoratedDescriptor(U.prototype, "tSpace", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return new __m1.Size(0, 0)
        }
    }), z = __m0.applyDecoratedDescriptor(U.prototype, "tOriOffset", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return new __m1.Vec2(0, 0)
        }
    }), W = __m0.applyDecoratedDescriptor(U.prototype, "bForceCenter", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
            return !0
        }
    }), U)) || U);
__export("MListView", (q = eA("MListView"), J = eE(__m1.Mask), K = eL(), Y = eC("组件/MListView(动态列表)"), Z = eP({
    type: __m1.Enum(eT),
    tooltip: "滚动方向\n HORIZONTAL:水平滚动\n VERTICAL:垂直滚动",
    displayName: "Direction"
}), X = eP({
    tooltip: "是否开启滚动惯性",
    displayName: "Inertia"
}), Q = eP({
    tooltip: "开启惯性后，用户停止触摸后多快停止滚动 0表示永远不停止，1表示立刻停止",
    displayName: "Brake",
    visible: function() {
        return this.inertia_editor
    }
}), $ = eP({
    tooltip: "是否允许滚动内容超过边界，并且停止触摸后回弹",
    displayName: "Elastic"
}), ee = eP({
    tooltip: "回弹的持续时间，0表示立即回弹",
    displayName: "Bounce Duration",
    visible: function() {
        return this.elastic_editor
    }
}), et = eP({
    tooltip: "滚动行为是否会取消子节点上注册的触摸事件",
    displayName: "Cancel Inner Events"
}), en = eP({
    type: eM,
    tooltip: "填充的item详情",
    displayName: "Item"
}), ex = eP({
    type: __m1.Enum(__m2.EFillType_LV),
    tooltip: "Item填充类型\n NONE:直接显示\n FADEIN:淡入\n POP:弹出",
    displayName: "Item Fill Type"
}), ei = eP({
    tooltip: "自动计算一行或一列最多放几个Item",
    displayName: " Row/Column Auto"
}), er = eP({
    type: __m1.CCInteger,
    tooltip: "一行或一竖放几个Item(内容Item)",
    displayName: "Row/Column Count",
    visible: function() {
        return 0 == this.bAutoGroup
    }
}), ea = eP({
    type: __m1.Enum(eI),
    tooltip: "显示前进|后退的标识\nNORMAL:不显示标识 \nARROW:显示标识，用于提示前后是否还有内容\nARROW_BUTTON:显示标识，作用同ARROW,并带有按钮事件",
    displayName: "Flag Type"
}), es = eP({
    type: __m1.Node,
    tooltip: "提示前面还有内容的标识|按钮",
    displayName: "Front Flag Node",
    visible: function() {
        return this.eFlagType != eI.NORMAL
    }
}), eo = eP({
    type: __m1.Node,
    tooltip: "提示后面还有内容的标识|按钮",
    displayName: "Rear Flag Node",
    visible: function() {
        return this.eFlagType != eI.NORMAL
    }
}), q(ec = J(ec = K(ec = Y(((ew = function(e) {
    var t = {
        dDpeQ: function(e, t) {
            return e >= t
        }
    };

    function a() {
        for (var t, x = arguments.length, r = Array(x), a = 0; a < x; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "eScrollDir", eu, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "inertia_editor", ef, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "brake_editor", el, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "elastic_editor", ed, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "bounceDuration_editor", eh, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "cancelInnerEvents_editor", eb, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "item", ev, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "eFillType", ep, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "bAutoGroup", em, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "nGroup", eg, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "eFlagType", ey, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "frontFlagNode", e_, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "rearFlagNode", eS, __m0.assertThisInitialized(t)), t._scrollview = void 0, t._tItemKeys = [], t._tItemObj = [], t._tItemObjCache = [], t._fItemInitListener = void 0, t._fItemUpdateListener = void 0, t._bListenerScrolling = !1, t._fListenerScrolling = void 0, t._fScrollingEvent = function() {
            return t._onScrolling()
        }, t._fFlagEventFunc = void 0, t._bFirstFillItem = !0, t._bInit = !1, t._uiTransform = void 0, t._uiTransform_content = void 0, t._nIndex = 0, t._nMaxIndex = 0, t._nShowNum = 0, t._tOriPosition = new __m1.Vec2(0, 0), t
    }
    __m0.inheritsLoose(a, e);
    var o = a.prototype;
    return o.onDestroy = function() {
        this.changeScrollingListener(!1)
    }, o._init = function() {
        if (!this._scrollview) {
            this._scrollview = this.node.addComponent(__m1.ScrollView), this._uiTransform = this.node.getComponent(__m1.UITransform);
            var e = new __m1.Node;
            e.name = "content", e.parent = this.node, this._uiTransform_content = e.getComponent(__m1.UITransform) || e.addComponent(__m1.UITransform), this._scrollview.content = e, this.inertia = this.inertia_editor, this.brake = this.brake_editor, this.elastic = this.elastic_editor, this.bounceDuration = this.bounceDuration_editor, this.cancelInnerEvents = this.cancelInnerEvents_editor;
            var t = this.node.getComponent(__m1.Widget);
            t && t.enabled && t && t.updateAlignment(), this._uiTransform_content.setContentSize(this._uiTransform.contentSize), this.setDirection(this.eScrollDir), this.changeScrollingListener(!0)
        }
    }, o.changeScrollingListener = function(e, t) {
        void 0 === t && (t = !1), (e != this._bListenerScrolling || t) && (this._bListenerScrolling = e, this._bListenerScrolling ? this.node.on("scrolling", this._fScrollingEvent, this) : this.node.off("scrolling", this._fScrollingEvent, this))
    }, o.setDirection = function(e) {
        this._init(), this.eScrollDir = e, this._scrollview.horizontal = e == eT.HORIZONTAL, this._scrollview.vertical = e == eT.VERTICAL;
        var t = .5 * !this._scrollview.horizontal,
            n = this._scrollview.vertical ? 1 : .5;
        this._uiTransform_content.setAnchorPoint(t, n)
    }, o.setItemPrefab = function(e) {
        this.item.prefab = e
    }, o.setItemNode = function(e) {
        this.item.node = e
    }, o.setItemSize = function(e) {
        this.item.bCustomSize && (this.item.tSize = e)
    }, o.setItemSpace = function(e) {
        this.item.tSpace = e
    }, o.setOriOffset = function(e) {
        this.item.tOriOffset = e
    }, o.forceItemCenter = function(e) {
        this.item.bForceCenter = e
    }, o.setItemFillType = function(e) {
        this.eFillType = e
    }, o.setGroupSize = function(e) {
        this.nGroup = Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1, this.bAutoGroup = !1
    }, o.setGroupSizeAuto = function(e) {
        this.bAutoGroup = e
    }, o.addItemInitListener = function(e) {
        this._bInit = !0, this._fItemInitListener = e
    }, o.addItemUpdateListener = function(e) {
        this._fItemUpdateListener = e
    }, o.setItemKeysAuto = function(e) {
        this._tItemKeys = [];
        for (var t = 0; t < e; t++) this._tItemKeys.push(t)
    }, o.setItemKeys = function(e) {
        this._tItemKeys = e
    }, o.addItemKey = function(e) {
        this._tItemKeys[this._tItemKeys.length] = e
    }, o.getItemKeys = function() {
        return this._tItemKeys
    }, o.getIndexByKey = function(e) {
        for (var t = 0; t < this._tItemKeys.length; t++)
            if (this._tItemKeys[t] == e) return t;
        console.error("getIndexByKey Err, key :", e)
    }, o.updateItemByKey = function(e) {
        if (null != this._fItemUpdateListener)
            for (var t = 0; t < this._tItemObj.length; t++) {
                var n = this._tItemObj[t];
                if (n.key == e) return void this._fItemUpdateListener(n, e)
            }
    }, o.updateItemByIndex = function(e) {
        if (null != this._fItemUpdateListener)
            for (var t = 0; t < this._tItemObj.length; t++) {
                var n = this._tItemObj[t];
                if (n.nIndex == e) return void this._fItemUpdateListener(n, n.key)
            }
    }, o.updateAllItems = function() {
        if (null != this._fItemUpdateListener)
            for (var e = 0; e < this._tItemObj.length; e++) {
                var t = this._tItemObj[e];
                __m1.isValid(t) && this._fItemUpdateListener(t, t.key)
            }
    }, o.getAllItems = function() {
        return this._tItemObj
    }, o.createItem = function(e) {
        var t = this.getIndexByKey(e),
            n = this.item.prefab || this.item.node;
        return __m2.MListItem.create(e, t, n)
    }, o.fillItems = function() {
        if (this._init(), this.resetListView(), this._bFirstFillItem && (this._bFirstFillItem = !1, this.eFlagType != eI.NORMAL && (null == this.frontFlagNode || null == this.rearFlagNode ? console.error("Front Flag Node 、 Rear Flag Node 任何一个都不能为空！！") : this.eFlagType == eI.ARROW_BUTTON && (null == this._fFlagEventFunc ? console.error("请先给Flag添加需要的点击事件，如gg.ui.addButtonEvent") : (this._fFlagEventFunc(this.frontFlagNode, null, this.scrollToFront.bind(this)), this._fFlagEventFunc(this.rearFlagNode, null, this.scrollToRear.bind(this)))))), !this.item.bCustomSize) {
            var e = this.item.prefab || this.item.node;
            if (null == e) return void console.error("警告：必须通过接口 setPrefab 或 setNode 设置内容item,或通过编辑器拖拉 ！ ");
            var t = __m1.instantiate(e),
                n = t.getComponent(__m1.UITransform);
            if (!n) return console.error("警告：内容item必须包含UITransform组件！"), void t.destroy();
            this.item.tSize = n.contentSize, t.destroy()
        }
        var x = this.tSize,
            i = this.item.tSpace,
            r = this.item.tOriOffset,
            a = this.item.tSize,
            o = this._tItemKeys.length;
        if (a.width <= 0 || a.height <= 0) console.error("警告：内容item的宽高必须大于0！", a);
        else {
            if (this.bAutoGroup)
                if (this.eScrollDir == eT.HORIZONTAL) {
                    var c = a.height + i.height;
                    this.nGroup = c > 0 ? Math.max(1, Math.floor((x.height - 2 * r.y + i.height) / c)) : 1
                } else {
                    var u = a.width + i.width;
                    this.nGroup = u > 0 ? Math.max(1, Math.floor((x.width - 2 * r.x + i.width) / u)) : 1
                }
            else this.nGroup = Number.isFinite(this.nGroup) ? Math.max(1, Math.floor(this.nGroup)) : 1;
            if (this.eScrollDir == eT.HORIZONTAL) {
                var f = a.width + i.width;
                if (f <= 0) return void console.error("警告：内容item的宽度与水平间隙之和必须大于0！");
                this._nShowNum = Math.ceil(this._uiTransform.width / f) + 1;
                var l = -x.width * this._uiTransform.anchorX;
                this._scrollview.content.setPosition(l, 0);
                var d = this._getContentLength(o);
                this._uiTransform_content.setContentSize(d, this._uiTransform_content.height), this._tOriPosition.x = a.width / 2 + r.x, this.item.bForceCenter ? this._tOriPosition.y = (this.nGroup * a.height + (this.nGroup - 1) * i.height) / 2 - a.height / 2 : this._tOriPosition.y = r.y, this._uiTransform.height < a.height && console.warn("警告：item的高不能大于listview的高！！！")
            } else {
                var h = a.height + i.height;
                if (h <= 0) return void console.error("警告：内容item的高度与垂直间隙之和必须大于0！");
                this._nShowNum = Math.ceil(this._uiTransform.height / h) + 1;
                var b = x.height * (1 - this._uiTransform.anchorY);
                this._scrollview.content.setPosition(0, b);
                var v = this._getContentLength(o);
                this._uiTransform_content.setContentSize(this._uiTransform_content.width, v), this._tOriPosition.y = -a.height / 2 + r.y, this.item.bForceCenter ? this._tOriPosition.x = -(this.nGroup * a.width + (this.nGroup - 1) * i.width) / 2 + a.width / 2 : this._tOriPosition.x = -x.width / 2 + a.width / 2 + r.x, this._uiTransform.width < a.width && console.warn("警告：item的宽不能大于listview的宽！！！")
            }
            var m = Math.ceil(o / this.nGroup),
                g = (this._nShowNum < m ? this._nShowNum : m) * this.nGroup;
            this._nMaxIndex = Math.max(m - this._nShowNum, 0), g = Math.min(g, o);
            for (var _ = 0; _ < g; _++) {
                var S = this._getItem(_);
                S.position = this._getItemPos(_), S.showAct(this.eFillType, .05 * _)
            }
            this._updateArrowState()
        }
    }, o.addItems = function(e) {
        var t = Array.isArray(e) ? e.length : 1;
        if (this._tItemKeys = this._tItemKeys.concat(e), !this._scrollview || this._nShowNum <= 0) this.fillItems();
        else {
            var n = this._tItemKeys.length,
                x = Math.ceil(n / this.nGroup);
            this._nMaxIndex = Math.max(x - this._nShowNum, 0);
            var i, r, a = this._scrollview.getScrollOffset(),
                o = this.item.tSize,
                c = this.item.tSpace;
            if (this.eScrollDir == eT.HORIZONTAL) {
                this._uiTransform_content.width = this._getContentLength(n);
                var u = Math.floor(Math.abs(a.x) / (o.width + c.width));
                i = o.width / 2 + this.item.tOriOffset.x + (o.width + c.width) * (u + this._nShowNum)
            } else {
                this._uiTransform_content.height = this._getContentLength(n);
                var f = Math.floor(a.y / (o.height + c.height));
                r = -o.height / 2 - this.item.tOriOffset.y - (o.height + c.height) * (f + this._nShowNum)
            }
            for (var l = 0; l < t; l++) {
                var d = this._tItemKeys.length - t + l,
                    h = this._getItemPos(d);
                if (this.eScrollDir == eT.HORIZONTAL && ek.ZPbgl(h.x, i) || this.eScrollDir == eT.VERTICAL && h.y < r) break;
                this._getItem(d).position = h
            }
            this._updateArrowState()
        }
    }, o.delItems = function(e) {
        var t = -1;
        if (Array.isArray(e)) {
            for (var n = 0; n < e.length; n++)
                for (var x = 0; x < this._tItemKeys.length; x++)
                    if (this._tItemKeys[x] == e[n]) {
                        this._tItemKeys.splice(x, 1), t = -1 == t ? x : Math.min(t, x);
                        break
                    }
        } else
            for (var i = 0; i < this._tItemKeys.length; i++)
                if (this._tItemKeys[i] == e) {
                    this._tItemKeys.splice(i, 1), t = i;
                    break
                } if (-1 != t)
            if (!this._scrollview || this._nShowNum <= 0) this.fillItems();
            else {
                var r = this._tItemKeys.length,
                    a = Math.ceil(r / this.nGroup);
                if (this._nMaxIndex = Math.max(a - this._nShowNum, 0), this._nIndex = Math.min(this._nIndex, this._nMaxIndex), this.eScrollDir == eT.HORIZONTAL ? this._uiTransform_content.width = this._getContentLength(r) : this._uiTransform_content.height = this._getContentLength(r), this._clampContentPosition(), this._tItemObj.reduce(function(e, t) {
                        return Math.max(e, t.nIndex)
                    }, -1) < t) this._updateArrowState();
                else {
                    this.clearAllItem();
                    for (var o = this._nIndex * this.nGroup, c = -this.nGroup; c < this._nShowNum * this.nGroup; c++) {
                        var u = o + c;
                        if (!(u < 0)) {
                            if (u >= this._tItemKeys.length) break;
                            this._getItem(u).position = this._getItemPos(u)
                        }
                    }
                    this._updateArrowState()
                }
            }
        else console.error("列表中不存在key = ", e)
    }, o.clearAllItem = function() {
        for (var e = this._tItemObj.length - 1; e >= 0; e--) {
            var t = this._tItemObj[e];
            t.parent = null, t.active = !1, t.reset(), this._tItemObjCache.push(t)
        }
        this._tItemObj = []
    }, o.resetListView = function() {
        this._scrollview.stopAutoScroll(), __m1.Tween.stopAllByTarget(this._scrollview.content), this.clearAllItem(), this._uiTransform_content.setContentSize(this._uiTransform.contentSize), this._nIndex = 0, this._nMaxIndex = 0, this._nShowNum = 0
    }, o.setFlagEventFunc = function(e) {
        this._fFlagEventFunc = e
    }, o.scrollToFront = function() {
        var e = this;
        __m1.Tween.stopAllByTarget(this._scrollview.content), this._scrollview.stopAutoScroll(), this.changeScrollingListener(!1);
        var t = this._scrollview.getScrollOffset(),
            n = 0,
            x = 0,
            i = this.item.tSize,
            r = this.item.tSpace;
        if (this.eScrollDir == eT.HORIZONTAL) {
            var a = Math.abs(t.x);
            n = a >= i.width + r.width ? i.width + r.width : a
        } else {
            var o = t.y;
            x = o >= i.height + r.height ? i.height + r.height : o
        }
        __m1.tween(this._scrollview.content).by(.3, {
            position: new __m1.Vec3(n, -x, 0)
        }).call(function() {
            e._onScrolling(), e.changeScrollingListener(!0), __m1.Tween.stopAllByTarget(e._scrollview.content)
        }).start(), __m1.tween(this._scrollview.content).delay(.02).call(function() {
            e._onScrolling()
        }).union().repeatForever().start()
    }, o.scrollToRear = function() {
        var e = this;
        __m1.Tween.stopAllByTarget(this._scrollview.content), this._scrollview.stopAutoScroll(), this.changeScrollingListener(!1);
        var n = this._scrollview.getScrollOffset(),
            x = 0,
            i = 0,
            r = this.item.tSize,
            a = this.item.tSpace;
        if (this.eScrollDir == eT.HORIZONTAL) {
            var o = this.tContentSize.width - (Math.abs(n.x) + this.tSize.width);
            x = o >= r.width + a.width ? r.width + a.width : o
        } else {
            var c = this.tContentSize.height - (n.y + this.tSize.height);
            i = t.dDpeQ(c, r.height + a.height) ? r.height + a.height : c
        }
        __m1.tween(this._scrollview.content).by(.3, {
            position: new __m1.Vec3(-x, i, 0)
        }).call(function() {
            e._onScrolling(), e.changeScrollingListener(!0), __m1.Tween.stopAllByTarget(e._scrollview.content)
        }).start(), __m1.tween(this._scrollview.content).delay(.02).call(function() {
            e._onScrolling()
        }).union().repeatForever().start()
    }, o.scrollTo = function(e, t, n) {
        var x = this;
        if (n = n || .3, -1 != this._tItemKeys.indexOf(e)) {
            __m1.Tween.stopAllByTarget(this._scrollview.content), this._scrollview.stopAutoScroll(), this.changeScrollingListener(!1);
            var i = this.getIndexByKey(e),
                r = this._getContentPositionForIndex(i);
            __m1.tween(this._scrollview.content).to(n, {
                position: r
            }).call(function() {
                x._onScrolling(), x.changeScrollingListener(!0), __m1.Tween.stopAllByTarget(x._scrollview.content), t && t()
            }).start(), __m1.tween(this._scrollview.content).delay(.02).call(function() {
                x._onScrolling()
            }).union().repeatForever().start()
        } else console.error("列表中不存在该item，key = ", e)
    }, o.scrollToEnd = function(e, t) {
        this.scrollTo(this._tItemKeys[this._tItemKeys.length - 1], e, t)
    }, o.jumpTo = function(e, t, n) {
        if (void 0 === n && (n = !1), -1 != this._tItemKeys.indexOf(e)) {
            this._scrollview.stopAutoScroll();
            var x = this.getIndexByKey(e);
            this._scrollview.content.setPosition(this._getContentPositionForIndex(x, n)), this._onScrolling(), t && t()
        } else console.error("列表中不存在该item，key = ", e)
    }, o.jumpToEnd = function(e) {
        this.jumpTo(this._tItemKeys[this._tItemKeys.length - 1], e)
    }, o.setScrollingListener = function(e) {
        this._fListenerScrolling = e
    }, o._getContentLength = function(e) {
        var t = Math.max(1, this.nGroup),
            n = Math.ceil(Math.max(0, e) / t),
            x = this.eScrollDir == eT.HORIZONTAL,
            i = x ? this._uiTransform.width : this._uiTransform.height,
            r = x ? this.item.tSize.width : this.item.tSize.height,
            a = x ? this.item.tSpace.width : this.item.tSpace.height,
            o = x ? this.item.tOriOffset.x : this.item.tOriOffset.y,
            c = n * (r + a) + (n > 0 ? Math.max(0, o) : 0);
        return Math.max(i, c)
    }, o._getContentPositionBounds = function() {
        var e = -this._uiTransform.width * this._uiTransform.anchorX,
            t = e - Math.max(0, this._uiTransform_content.width - this._uiTransform.width),
            n = this._uiTransform.height * (1 - this._uiTransform.anchorY);
        return {
            nStartX: e,
            nEndX: t,
            nStartY: n,
            nEndY: n + Math.max(0, this._uiTransform_content.height - this._uiTransform.height)
        }
    }, o._clampContentPosition = function() {
        var e = this._scrollview.content.position,
            t = this._getContentPositionBounds();
        if (this.eScrollDir == eT.HORIZONTAL) {
            var n = Math.min(t.nStartX, Math.max(t.nEndX, e.x));
            this._scrollview.content.setPosition(n, e.y, e.z)
        } else {
            var x = Math.max(t.nStartY, Math.min(t.nEndY, e.y));
            this._scrollview.content.setPosition(e.x, x, e.z)
        }
    }, o._getContentPositionForIndex = function(e, t) {
        void 0 === t && (t = !1);
        var n = this._getItemPos(e),
            x = this._scrollview.content.position,
            i = this._getContentPositionBounds();
        if (this.eScrollDir == eT.HORIZONTAL) {
            var r = i.nStartX - n.x + (t ? this._uiTransform.width : this.item.tSize.width) / 2,
                a = Math.min(i.nStartX, Math.max(i.nEndX, r));
            return new __m1.Vec3(a, x.y, x.z)
        }
        var o = i.nStartY - n.y - (t ? this._uiTransform.height : this.item.tSize.height) / 2,
            c = Math.max(i.nStartY, Math.min(i.nEndY, o));
        return new __m1.Vec3(x.x, c, x.z)
    }, o._getItemPos = function(e) {
        var t = 0,
            n = 0,
            x = Math.floor(e / this.nGroup),
            i = e % this.nGroup,
            r = this.item.tSize,
            a = this.item.tSpace;
        return this._scrollview.horizontal ? (t = this._tOriPosition.x + (r.width + a.width) * x, n = this._tOriPosition.y - i * (r.height + a.height)) : (t = this._tOriPosition.x + i * (r.width + a.width), n = this._tOriPosition.y - (r.height + a.height) * x), new __m1.Vec3(t, n, 0)
    }, o._getItem = function(e) {
        var t = this._tItemObjCache.pop(),
            n = this._tItemKeys[e];
        return null == t && (t = this.createItem(n), this._fItemInitListener && this._fItemInitListener(t, n), t.setContentSize(this.item.tSize), t.setListView(this)), null == t && console.error(ek.ksTLw, n), t.parent = this._scrollview.content, t.active = !0, t.nIndex = e, t.key = n, this._fItemUpdateListener && this._fItemUpdateListener(t, n), this._tItemObj.push(t), t
    }, o._refreshItem = function(e) {
        e < 0 || e >= this._tItemKeys.length || (this._getItem(e).position = this._getItemPos(e))
    }, o._updateArrowState = function() {
        var e, t;
        if (this.eFlagType != eI.NORMAL && null != (e = this.frontFlagNode) && e.isValid && null != (t = this.rearFlagNode) && t.isValid) {
            var n = this._scrollview.getScrollOffset(),
                x = !0,
                i = !0,
                r = this.item.tSize;
            if (this.eScrollDir == eT.HORIZONTAL) {
                if (this.tContentSize.width > this.tSize.width) {
                    var a = Math.abs(n.x);
                    x = a <= .1 * r.width, i = a + this.tSize.width >= this.tContentSize.width - .1 * r.width
                }
            } else if (this.tContentSize.height > this.tSize.height) {
                var o = n.y;
                x = o <= .1 * r.height, i = o + this.tSize.height >= this.tContentSize.height - .1 * r.height
            }
            this.frontFlagNode.active = !x, this.rearFlagNode.active = !i
        }
    }, o._onScrolling = function(e) {
        void 0 === e && (e = !1), !e && this._fListenerScrolling && this._fListenerScrolling(), this._updateArrowState();
        var t = this._scrollview.getScrollOffset(),
            n = this.item.tSize,
            x = this.item.tSpace,
            i = this.item.tOriOffset;
        if (this.eScrollDir == eT.HORIZONTAL) {
            var r = Math.floor(Math.abs(t.x + i.x) / (n.width + x.width));
            if (t.x > 0) {
                if (0 == this._nIndex) return;
                r = 0
            } else if (-t.x + this.tSize.width >= this._uiTransform_content.width) {
                if (this._nIndex == this._nMaxIndex) return;
                r = this._nMaxIndex
            }
            if (r != this._nIndex) {
                var a = n.width / 2 + i.x,
                    o = a + (n.width + x.width) * r,
                    c = a + (n.width + x.width) * (r + this._nShowNum),
                    u = [],
                    f = [];
                this._tItemObj.forEach(function(e, t) {
                    e.x < o || e.x > c ? u.push(e.nIndex) : f.push(e.nIndex)
                });
                for (var l = 0; l < u.length; l++)
                    for (var d = 0; d < this._tItemObj.length; d++) {
                        var h = this._tItemObj[d];
                        if (h.nIndex == u[l]) {
                            h.reset(), this._tItemObjCache.push(h), this._tItemObj.splice(d, 1);
                            break
                        }
                    }
                this._nIndex = r;
                for (var b = this._nIndex * this.nGroup, v = 0; v < this._nShowNum * this.nGroup; v++) 0 > f.indexOf(b + v) && this._refreshItem(b + v)
            }
        } else {
            var p = Math.floor((t.y - i.y) / (n.height + x.height));
            if (t.y < 0) {
                if (0 == this._nIndex) return;
                p = 0
            } else if (t.y + this.tSize.height >= this._uiTransform_content.height) {
                if (this._nIndex == this._nMaxIndex) return;
                p = this._nMaxIndex
            }
            if (p != this._nIndex) {
                var m = -n.height / 2 - i.y,
                    g = m - (n.height + x.height) * p,
                    y = m - (n.height + x.height) * (p + this._nShowNum),
                    _ = [],
                    S = [];
                this._tItemObj.forEach(function(e, t) {
                    e.y > g || e.y < y ? _.push(e.nIndex) : S.push(e.nIndex)
                });
                for (var w = 0; w < _.length; w++)
                    for (var k = 0; k < this._tItemObj.length; k++) {
                        var T = this._tItemObj[k];
                        if (T.nIndex == _[w]) {
                            T.reset(), this._tItemObjCache.push(T), this._tItemObj.splice(k, 1);
                            break
                        }
                    }
                this._nIndex = p;
                for (var I = this._nIndex * this.nGroup, A = 0; A < this._nShowNum * this.nGroup; A++) 0 > S.indexOf(I + A) && this._refreshItem(I + A)
            }
        }
    }, __m0.createClass(a, [{
        key: "bInit",
        get: function() {
            return this._bInit
        }
    }, {
        key: "inertia",
        get: function() {
            return this._scrollview.inertia
        },
        set: function(e) {
            this._scrollview.inertia = e
        }
    }, {
        key: "brake",
        get: function() {
            return this._scrollview.brake
        },
        set: function(e) {
            this._scrollview.brake = e
        }
    }, {
        key: "elastic",
        get: function() {
            return this._scrollview.elastic
        },
        set: function(e) {
            this._scrollview.elastic = e
        }
    }, {
        key: "bounceDuration",
        get: function() {
            return this._scrollview.bounceDuration
        },
        set: function(e) {
            this._scrollview.bounceDuration = e
        }
    }, {
        key: "cancelInnerEvents",
        get: function() {
            return this._scrollview.cancelInnerEvents
        },
        set: function(e) {
            this._scrollview.cancelInnerEvents = e
        }
    }, {
        key: "tSize",
        get: function() {
            return this._uiTransform.contentSize
        }
    }, {
        key: "tContentSize",
        get: function() {
            return this._uiTransform_content.contentSize
        }
    }]), a
}(__m1.Component)).ScrollDir = eT, ew.FillType = __m2.EFillType_LV, eu = __m0.applyDecoratedDescriptor(ew.prototype, "eScrollDir", [Z], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eT.VERTICAL
    }
}), ef = __m0.applyDecoratedDescriptor(ew.prototype, "inertia_editor", [X], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), el = __m0.applyDecoratedDescriptor(ew.prototype, "brake_editor", [Q], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .75
    }
}), ed = __m0.applyDecoratedDescriptor(ew.prototype, "elastic_editor", [$], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), eh = __m0.applyDecoratedDescriptor(ew.prototype, "bounceDuration_editor", [ee], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .23
    }
}), eb = __m0.applyDecoratedDescriptor(ew.prototype, "cancelInnerEvents_editor", [et], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), ev = __m0.applyDecoratedDescriptor(ew.prototype, "item", [en], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new eM
    }
}), ep = __m0.applyDecoratedDescriptor(ew.prototype, "eFillType", [ex], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return __m2.EFillType_LV.NONE
    }
}), em = __m0.applyDecoratedDescriptor(ew.prototype, "bAutoGroup", [ei], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), eg = __m0.applyDecoratedDescriptor(ew.prototype, "nGroup", [er], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 1
    }
}), ey = __m0.applyDecoratedDescriptor(ew.prototype, "eFlagType", [ea], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return eI.NORMAL
    }
}), e_ = A.gIIUs(__m0.applyDecoratedDescriptor, ew.prototype, "frontFlagNode", [es], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), eS = __m0.applyDecoratedDescriptor(ew.prototype, "rearFlagNode", [eo], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), ec = ew)) || ec) || ec) || ec) || ec)), void 0
