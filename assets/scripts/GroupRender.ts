// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_GroupRender;
export {
    __exp_GroupRender as GroupRender
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GroupRender":
            __exp_GroupRender = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r, a = __m1._decorator.ccclass;
__m1._decorator.property, __m1._decorator.type, __m1._decorator.disallowMultiple, __m1._decorator.requireComponent, __m1._decorator.executeInEditMode, __export("GroupRender", a("GroupRender")(r = function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onEnable = function() {
        this.node.openGroupRendering = !0
    }, x.onDisable = function() {
        this.node.openGroupRendering = null
    }, n
}(__m1.Component)) || r), void 0
