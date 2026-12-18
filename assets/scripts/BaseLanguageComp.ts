// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './GameApp';
let __exp_BaseLanguageComp;
export {
    __exp_BaseLanguageComp as BaseLanguageComp
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "BaseLanguageComp":
            __exp_BaseLanguageComp = v;
            break;
    }
    return v;
}
var t, n, x, i, r;
void 0, __m1._decorator.property, __export("BaseLanguageComp", function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        __m3.GameApp.language && __m3.GameApp.language.addNode(this), e.prototype.onLoad.call(this)
    }, x.upLanguageData = function() {}, x.onDestroy = function() {
        __m3.GameApp.language && __m3.GameApp.language.removeNode(this), e.prototype.onDestroy.call(this)
    }, n
}(__m2.BaseComp)), void 0
