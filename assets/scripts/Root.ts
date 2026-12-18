// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './GameQueryConfig';
import * as __m4 from './AudioManager';
import * as __m5 from './TimerManager';
import * as __m6 from './LayerManager';
import * as __m7 from './GUI';
import * as __m8 from './EventConfig';
import * as __m9 from './CfigEnvFramework';
import * as __m10 from './LanguageManager';
let __exp_Root;
export {
    __exp_Root as Root
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Root":
            __exp_Root = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w = {
    njvcy: "d9ee1z4TSZO7aYeohj+etpH",
    rgUMA: "gui"
};
void 0;
var k, T, I, A = __m1._decorator.property,
    P = !1;
__export("Root", (k = A({
    type: __m1.Node,
    tooltip: "界面层"
}), I = __m0.applyDecoratedDescriptor((T = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "gui", I, __m0.assertThisInitialized(t)), t.persistRootNode = null, t
    }
    __m0.inheritsLoose(t, e);
    var r = t.prototype;
    return r.onLoad = function() {
        P || (P = !0, __m2.GameApp.init(), this.enabled = !1, __m2.GameApp.config.query = new __m3.GameQueryConfig, __m2.GameApp.config.game = this.loadConfig(), __m2.GameApp.storage.init(__m2.GameApp.config.game.config.localDataKey, __m2.GameApp.config.game.config.localDataIv), __m2.GameApp.http.server = __m2.GameApp.config.game.config.isTest ? __m2.GameApp.config.game.config.httpServer_test : __m2.GameApp.config.game.config.httpServer, __m2.GameApp.http.timeout = __m2.GameApp.config.game.config.httpTimeout, this.enabled = !0, this.init(), this.run())
    }, r.loadConfig = function() {
        return __m9.default
    }, r.initGui = function() {}, r.initEcsSystem = function() {}, r.run = function() {}, r.init = function() {
        this.persistRootNode = new __m1.Node("PersistRootNode"), __m1.director.addPersistRootNode(this.persistRootNode), __m2.GameApp.audio = this.persistRootNode.addComponent(__m4.AudioManager), __m2.GameApp.audio.load(), __m2.GameApp.timer = this.persistRootNode.addComponent(__m5.TimerManager), __m2.GameApp.Layer = new __m6.LayerManager(this.gui), __m2.GameApp.language = new __m10.LanguageManager, this.initGui(), this.initEcsSystem(), __m1.game.on(__m1.Game.EVENT_SHOW, this.onShow, this), __m1.game.on(__m1.Game.EVENT_HIDE, this.onHide, this);
        var e = this.gui.addComponent(__m7.GUI);
        __m1.screen.on("window-resize", function() {
            e.resize2(), __m2.GameApp.event.emit(__m8.EventMessage.GAME_RESIZE)
        }, this), __m1.screen.on("fullscreen-change", function() {
            __m2.GameApp.event.emit(__m8.EventMessage.GAME_FULL_SCREEN)
        }, this), __m1.screen.on("orientation-change", function() {
            __m2.GameApp.event.emit(__m8.EventMessage.GAME_ORIENTATION)
        }, this)
    }, r.onShow = function() {
        __m2.GameApp.timer.load(), __m2.GameApp.audio.resumeAll(), __m1.director.resume(), __m1.game.resume(), __m2.GameApp.event.emit(__m8.EventMessage.GAME_SHOW)
    }, r.onHide = function() {
        __m2.GameApp.timer.save(), __m2.GameApp.audio.pauseAll(), __m1.director.pause(), __m1.game.pause(), __m2.GameApp.event.emit(__m8.EventMessage.GAME_HIDE)
    }, t
}(__m1.Component)).prototype, w.rgUMA, [k], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), T)), void 0
