// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './LanguageLabel';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_CommonPrompt;
export {
    __exp_CommonPrompt as CommonPrompt
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CommonPrompt":
            __exp_CommonPrompt = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f;
void 0;
var l, d, h, b, v, p, m, g, y, _, S = __m1._decorator.ccclass,
    w = __m1._decorator.property;
__export("CommonPrompt", (l = S("CommonPrompt"), d = w(__m3.LanguageLabel), h = w(__m3.LanguageLabel), b = w(__m3.LanguageLabel), v = w(__m3.LanguageLabel), l((m = __m0.applyDecoratedDescriptor((p = function(e) {
    var n = {
        fmpwt: "function"
    };

    function a() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "lab_title", m, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "lab_content", g, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "lab_ok", y, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "lab_cancel", _, __m0.assertThisInitialized(t)), t.config = {}, t
    }
    __m0.inheritsLoose(a, e);
    var o = a.prototype;
    return o.onTouchEnd = function(e, t) {
        switch (e.target.name) {
            case "btn_ok":
                this.onOk();
                break;
            case "btn_cancel":
                this.onCancel()
        }
    }, o.onAdded = function(e) {
        void 0 === e && (e = {}), this.config = e || {}, this.setTitle(), this.setContent(), this.setBtnOkLabel(), this.setBtnCancelLabel(), this.node.active = !0
    }, o.setTitle = function() {
        this.lab_title.string = this.config.title
    }, o.setContent = function() {
        this.lab_content.string = this.config.content
    }, o.setBtnOkLabel = function() {
        this.lab_ok.string = this.config.okWord
    }, o.setBtnCancelLabel = function() {
        this.lab_cancel && (this.lab_cancel.string = this.config.cancelWord, this.lab_cancel.node.parent.active = this.config.needCancel || !1)
    }, o.onOk = function() {
        "function" == t._(this.config.okFunc) && this.config.okFunc(), this.close()
    }, o.onClose = function() {
        "function" == t._(this.config.closeFunc) && this.config.closeFunc(), this.close()
    }, o.onCancel = function() {
        n.fmpwt == t._(this.config.cancelFunc) && this.config.cancelFunc(), this.close()
    }, o.close = function() {
        __m2.GameApp.Layer.removeByNode(this.node)
    }, o.onDestroy = function() {
        this.config = null
    }, a
}(__m1.Component)).prototype, "lab_title", [d], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), g = __m0.applyDecoratedDescriptor(p.prototype, "lab_content", [h], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), y = __m0.applyDecoratedDescriptor(p.prototype, "lab_ok", [b], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), _ = __m0.applyDecoratedDescriptor(p.prototype, "lab_cancel", [v], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), p)) || p)), void 0
