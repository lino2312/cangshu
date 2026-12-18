// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './platform';
let __exp_VibrateManager;
export {
    __exp_VibrateManager as VibrateManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "VibrateManager":
            __exp_VibrateManager = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r = "game_vibrate";
__export("VibrateManager", function() {
    function e() {
        this._switcg_vibrate = !0
    }
    e.getInstance = function() {
        return null == this._instance && (this._instance = new e, this._instance.load()), this._instance
    };
    var n = e.prototype;
    return n.save = function() {
        var e = {
            vibrate: this._switcg_vibrate
        };
        __m2.GameApp.storage.set(r, e)
    }, n.load = function() {
        var e = __m2.GameApp.storage.getJson(r);
        e && (this._switcg_vibrate = e.vibrate)
    }, n.play = function(e) {
        this._switcg_vibrate && __m3.platform.vibrate(e)
    }, __m0.createClass(e, [{
        key: "switcg_vibrate",
        get: function() {
            return this._switcg_vibrate
        },
        set: function(e) {
            this._switcg_vibrate = e
        }
    }]), e
}())._instance = null, void 0
