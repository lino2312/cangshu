// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './TimeUtils';
import * as __m4 from './platform';
import * as __m5 from './user-data';
import * as __m6 from './AnalyticsKeys';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_analytics;
export {
    __exp_analytics as analytics
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "analytics":
            __exp_analytics = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u;
void 0, __export("analytics", new(function() {
    function e() {}
    var x = e.prototype;
    return x.track = function(e, x) {
        if (void 0 === x && (x = {}), __m4.platform) {
            var r, f = __m0.extends({}, {
                platform: r = __m4.platform.string(),
                version: __m2.GameApp.config.game.config.version,
                scene: String(__m5.userData.getLaunchParam("scene", 0)),
                game: __m6.getAnalyticsGameName(r, __m2.GameApp.config.game.config.projectName),
                level_num: __m5.userData.getLevel(),
                status: __m5.userData.isRegisterToday() ? "new" : "old"
            }, x);
            "string" == t._(f.type) && (f.type = __m6.normalizeAnalyticsPropType(f.type)), __m4.platform.trackEvent(e, f)
        }
    }, x.userSetOnce = function(e) {
        __m4.platform.trackUserSetOnce(__m0.extends({}, e, {
            game: __m6.getAnalyticsGameName(__m4.platform.string(), __m2.GameApp.config.game.config.projectName)
        }))
    }, x.userSet = function(e) {
        __m4.platform.trackUserSet(e)
    }, x.trackInit = function() {
        this.track("init")
    }, x.trackLogin = function(e, t, n, x) {
        void 0 === x && (x = !1), this.track("login", {
            step: e,
            RealPlayLevel: t,
            way: n,
            is_true: x
        })
    }, x.trackStartLevel = function(e) {
        this.track("startLevel", {
            level: e,
            type: "main"
        })
    }, x.trackUseProp = function(e) {
        this.track("useProp", {
            type: e
        })
    }, x.trackFinishLevel = function(e, t) {
        this.track("finishLevel", {
            level: e,
            time: Math.max(0, Number(t.toFixed(1)))
        })
    }, x.trackFail = function(e, t) {
        void 0 === t && (t = "outPlace"), this.track("fail", {
            level: e,
            reason: t
        })
    }, x.trackRestartLevel = function(e) {
        this.track("restartLevel", {
            level: e
        })
    }, x.trackError = function(e, t) {
        this.track("error", {
            type: e,
            msg: t
        })
    }, x.trackRemainingNum = function(e, t, n) {
        this.track("remainingnum", {
            type: e,
            cnt: n,
            total: t
        })
    }, x.trackSidebarOpen = function(e) {
        this.track("sideBar_open", {
            place: e
        })
    }, x.trackSidebarGoto = function() {
        this.track("sideBar_goTo")
    }, x.trackSidebarGetPrice = function() {
        this.track("sideBar_getPrice")
    }, x.getRegisterTimeText = function() {
        var e = __m5.userData.getRegisterTime();
        return e > 0 ? __m3.TimeUtil.formatTimestamp(e) : ""
    }, e
}())), void 0
