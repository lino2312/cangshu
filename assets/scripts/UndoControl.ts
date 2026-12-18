// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_UndoController;
export {
    __exp_UndoController as UndoController
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "UndoController":
            __exp_UndoController = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
void 0;
var c, u = __m1._decorator.ccclass;
__m1._decorator.property, __export("UndoController", u("UndoController")(c = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._ctrlPressed = !1, t._editor = void 0, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        __m1.input.on(__m1.Input.EventType.KEY_DOWN, this.onKeyDown, this), __m1.input.on(__m1.Input.EventType.KEY_UP, this.onKeyUp, this)
    }, x.init = function(e) {
        this._editor = e
    }, x.onDestroy = function() {
        __m1.input.off(__m1.Input.EventType.KEY_DOWN, this.onKeyDown, this), __m1.input.off(__m1.Input.EventType.KEY_UP, this.onKeyUp, this)
    }, x.onKeyDown = function(e) {
        e.keyCode !== __m1.KeyCode.CTRL_LEFT && e.keyCode !== __m1.KeyCode.CTRL_RIGHT ? e.keyCode === __m1.KeyCode.KEY_Z && this._ctrlPressed && this.onCtrlZ() : this._ctrlPressed = !0
    }, x.onKeyUp = function(e) {
        e.keyCode !== __m1.KeyCode.CTRL_LEFT && e.keyCode !== __m1.KeyCode.CTRL_RIGHT || (this._ctrlPressed = !1)
    }, x.onCtrlZ = function() {
        console.log("触发 Ctrl + Z"), this._editor.recover()
    }, n
}(__m1.Component)) || c), void 0
