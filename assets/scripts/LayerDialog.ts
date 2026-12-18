// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './LayerPopUp';
let __exp_LayerDialog;
export {
    __exp_LayerDialog as LayerDialog
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LayerDialog":
            __exp_LayerDialog = v;
            break;
    }
    return v;
}
var t, n, x;
void 0, __export("LayerDialog", function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).params = [], t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.add = function(e, t, n) {
        this.ui_nodes.size > 0 ? this.params.push({
            config: e,
            params: t,
            callbacks: n
        }) : (this.black.enabled = !0, this.show(e, t, n))
    }, x.show = function(e, t, n) {
        var x = this,
            i = this.ui_cache.get(e.id);
        null == i && ((i = {}).config = e, i.valid = !0), this.ui_nodes.set(e.id, i), i.callbacks = null != n ? n : {};
        var r = i.callbacks.onRemoved;
        return i.callbacks.onRemoved = function(e, t) {
            r && r(e, t), setTimeout(x.next.bind(x), 0)
        }, i.params = t || {}, this.load(i, e.bundle), e.prefab
    }, x.setBlackDisable = function() {
        0 == this.params.length && (this.black.enabled = !1, this.closeVacancyRemove(), this.closeMask())
    }, x.next = function() {
        if (this.params.length > 0) {
            var e = this.params.shift();
            this.show(e.config, e.params, e.callbacks)
        }
    }, n
}(__m2.LayerPopUp)), void 0
