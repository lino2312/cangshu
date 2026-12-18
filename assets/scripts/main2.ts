// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Root';
let __exp_main;
export {
    __exp_main as main
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "main":
            __exp_main = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r, a = __m1._decorator.ccclass;
__m1._decorator.property, __export("main", a("main")(r = function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.start = function() {
        this.onShowView()
    }, x.onShowView = function() {}, n
}(__m2.Root)) || r), void 0
