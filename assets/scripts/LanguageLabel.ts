// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseLanguageComp';
import * as __m3 from './GameApp';
let __exp_LanguageLabel;
export {
    __exp_LanguageLabel as LanguageLabel
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LanguageLabel":
            __exp_LanguageLabel = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l;
void 0;
var d, h, b, v, p, m, g, y = __m1._decorator.ccclass,
    _ = __m1._decorator.property,
    S = __m1._decorator.menu,
    w = __m1._decorator.requireComponent;
__export("LanguageLabel", (d = y("LanguageLabel"), h = S("ui/language/LanguageLabel"), b = w(__m1.LabelComponent), v = _({
    displayName: "文本key"
}), d(p = h(p = b((g = __m0.applyDecoratedDescriptor((m = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return (t = Reflect.construct(e, r, this.constructor) || this)._string = "", __m0.initializerDefineProperty(t, "key", g, __m0.assertThisInitialized(t)), t.label_node = void 0, t
    }
    __m0.inheritsLoose(t, e);
    var a = t.prototype;
    return a.onLoad = function() {
        e.prototype.onLoad.call(this)
    }, a.upLanguageData = function() {
        this.label_node || (this.label_node = this.node.getComponent(__m1.Label)), this.label_node.string = __m3.GameApp.language.getLangByID(this._string)
    }, a.getLangByIDFormat = function(e) {
        for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), x = 1; x < t; x++) n[x - 1] = arguments[x];
        this.string = __m3.GameApp.language.getLangByIDFormat(e, n)
    }, __m0.createClass(t, [{
        key: "string",
        get: function() {
            return this._string
        },
        set: function(e) {
            this._string = e
        }
    }]), t
}(__m2.BaseLanguageComp)).prototype, "key", [v], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ""
    }
}), p = m)) || p) || p) || p)), void 0
