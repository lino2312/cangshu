// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_EFillType_LV, __exp_MListItem;
export {
    __exp_EFillType_LV as EFillType_LV, __exp_MListItem as MListItem
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EFillType_LV":
            __exp_EFillType_LV = v;
            break;
        case "MListItem":
            __exp_MListItem = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h, b;
void 0;
var v, p = __export("EFillType_LV", ((v = {})[v.NONE = 0] = "NONE", v[v.FADEIN = 1] = "FADEIN", v[v.POP = 2] = "POP", v[v.ONE_BY_ONE = 3] = "ONE_BY_ONE", v));
__export("MListItem", function(e) {
    function r(t, n, x) {
        var r;
        return (r = Reflect.construct(e, [], this.constructor) || this)._item = void 0, r._key = void 0, r._nIndex = void 0, r._listview = void 0, r.uiTransform = void 0, r._uiTransform_item = void 0, r._tFixScale = new __m1.Vec3(1, 1, 1), r._item = __m1.instantiate(x), r._item.active = !0, r._item.parent = __m0.assertThisInitialized(r), r._item.setPosition(0, 0), r._key = t, r._nIndex = n, r._uiTransform_item = r._item.getComponent(__m1.UITransform) || r._item.addComponent(__m1.UITransform), r.uiTransform = r.getComponent(__m1.UITransform) || r.addComponent(__m1.UITransform), r.uiTransform.setContentSize(r._uiTransform_item.contentSize), r._tFixScale = r._item.scale.clone(), r
    }
    __m0.inheritsLoose(r, e), r.create = function(e, t, n) {
        return new r(e, t, n)
    };
    var b = r.prototype;
    return b.setOpacity = function(e) {
        this.uiOpacity.opacity = e
    }, b.setScaleEx = function(e) {
        this._item.scale = "number" == (void 0 === e ? "undefined" : t._(e)) ? __m1.v3(e, e, e) : e
    }, b.setListView = function(e) {
        this._listview = e
    }, b.setContentSize = function(e) {
        this._uiTransform_item.setContentSize(e), this.uiTransform.setContentSize(e)
    }, b.setContentWidth = function(e) {
        this._uiTransform_item.width = e, this.uiTransform.width = e
    }, b.setContentHeight = function(e) {
        this._uiTransform_item.height = e, this.uiTransform.height = e
    }, b.updateNodeWidget = function() {
        var e = this._item.getComponent(__m1.Widget);
        e && e.updateAlignment()
    }, b.showAct = function(e, t) {
        e != p.NONE && (e == p.FADEIN ? __m1.tween(this.uiOpacity).set({
            opacity: 0
        }).to(.1, {
            opacity: 255
        }).start() : e == p.POP ? (__m1.Tween.stopAllByTarget(this.node), __m1.tween(this.node).set({
            scale: new __m1.Vec3(0, 0, 0)
        }).to(.1, {
            scale: this._tFixScale.clone()
        }).start()) : e == p.ONE_BY_ONE && (__m1.Tween.stopAllByTarget(this.uiOpacity), __m1.tween(this.uiOpacity).set({
            opacity: 0
        }).delay(t).set({
            opacity: 255
        }).start()))
    }, b.reset = function() {
        __m1.Tween.stopAllByTarget(this.node), __m1.Tween.stopAllByTarget(this.uiOpacity), this.setScaleEx(this._tFixScale), this.uiOpacity.opacity = 255, this.active = !1, this.parent = null, this._nIndex = 0
    }, __m0.createClass(r, [{
        key: "key",
        get: function() {
            return this._key
        },
        set: function(e) {
            this._key = e
        }
    }, {
        key: "nIndex",
        get: function() {
            return this._nIndex
        },
        set: function(e) {
            this._nIndex = e
        }
    }, {
        key: "width",
        get: function() {
            return this.uiTransform.width
        }
    }, {
        key: "height",
        get: function() {
            return this.uiTransform.height
        }
    }, {
        key: "x",
        get: function() {
            return this.position.x
        }
    }, {
        key: "y",
        get: function() {
            return this.position.y
        }
    }, {
        key: "node",
        get: function() {
            return this._item
        }
    }, {
        key: "uiOpacity",
        get: function() {
            return this._item.getComponent(__m1.UIOpacity) || this._item.addComponent(__m1.UIOpacity)
        }
    }]), r
}(__m1.Node)), void 0
