// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './StartupTrace';
import * as __m3 from './GameApp';
import * as __m4 from './GameUIConfig';
import * as __m5 from './Analytics';
import * as __m6 from './GameModel';
import * as __m7 from './LoginService';
import * as __m8 from './LevelProgress';
import * as __m9 from './PackageSdk';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_DirectPlayStartup, __exp_directPlayStartup;
export {
    __exp_DirectPlayStartup as DirectPlayStartup, __exp_directPlayStartup as directPlayStartup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "DirectPlayStartup":
            __exp_DirectPlayStartup = v;
            break;
        case "directPlayStartup":
            __exp_directPlayStartup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b;
void 0;
var v = __export("DirectPlayStartup", function() {
    var e, i, v = {
        cYeLj: function(e, t) {
            return e == t
        },
        rUwlS: "直玩补登录或开局失败"
    };

    function p() {
        var e = this;
        this.active = !1, this.firstLevelReady = !1, this.loginData = null, this.reloginListenerBound = !1, this.feedListenerBound = !1, this.feedEntered = !1, this.playerStarted = !1, this.loginCompleted = !1, this.startupCompleted = !1, this.startupTask = null, this.lastError = null, this.onReLogin = function(t) {
            e.active && !e.playerStarted && (e.loginData = t, e.tryStartLogin())
        }, this.onFeedStatusChange = function(t) {
            var n = t.type;
            e.active && "feedEnter" === n && (e.feedEntered = !0, e.tryStartLogin())
        }
    }
    var m = p.prototype;
    return m.initFromLaunch = function() {
        if (this.active) return !0;
        if (__m1.sys.platform !== __m1.sys.Platform.BYTEDANCE_MINI_GAME || "u" < typeof tt) return !1;
        var e, t, n, x = v.cYeLj(null, tt.getLaunchOptionsSync) ? void 0 : tt.getLaunchOptionsSync();
        return "3041" === String(null != (e = null == x ? void 0 : x.scene) ? e : "").slice(-4) && "2" === String(null != (t = null == x || null == (n = x.query) ? void 0 : n.feed_game_channel) ? t : "") && (this.active = !0, __m2.startupTrace.setRoute("direct_play"), __m7.loginService.usesTySdk ? (__m7.loginService.initializeChannelSdk(), this.reloginListenerBound = !0, __m9.tySdk.onReLogin(this.onReLogin), this.prepareTyLogin()) : tt.onFeedStatusChange && (this.feedListenerBound = !0, tt.onFeedStatusChange(this.onFeedStatusChange)), !0)
    }, m.prepareTyLogin = (e = __m0.asyncToGenerator(function() {
        var e, t;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return n.trys.push([0, 2, , 3]), [4, __m9.tySdk.login()];
                case 1:
                    if (e = n.sent(), !this.active || this.playerStarted || this.loginData) return [2];
                    return !e.isGuest && e.openId && (this.loginData = e, this.tryStartLogin()), [3, 3];
                case 2:
                    if (t = n.sent(), !this.active || this.playerStarted || this.loginData) return [2];
                    return this.lastError = t, console.error("[DirectPlayStartup] initial tysdk.login failed", t), [3, 3];
                case 3:
                    return [2]
            }
        })
    }), function() {
        return e.apply(this, arguments)
    }), m.onFirstLevelReady = function() {
        this.active && !this.firstLevelReady && (this.firstLevelReady = !0, __m2.startupTrace.begin("direct_entry_wait"), null == tt.reportScene || tt.reportScene({
            sceneId: 7001,
            fail: function(e) {
                return console.error("[DirectPlayStartup] reportScene failed", e)
            }
        }), this.tryStartLogin())
    }, m.tryStartLogin = function() {
        var e = __m7.loginService.usesTySdk ? !!this.loginData : this.feedEntered;
        this.active && this.firstLevelReady && e && !this.playerStarted && (this.playerStarted = !0, __m2.startupTrace.endNode("direct_entry_wait"), this.stopWaitingForLogin(), this.completeDirectPlayStartup()["catch"](function(e) {
            console.error("[DirectPlayStartup] 补登录或首关开局失败", e)
        }))
    }, m.completeDirectPlayStartup = function() {
        var e = this;
        return this.startupCompleted ? Promise.resolve() : this.startupTask ? this.startupTask : this.playerStarted ? (this.lastError = null, this.startupTask = __m2.startupTrace.run("direct_supplemental", function() {
            return e.completeStartupInternal()
        }).then(function() {
            __m2.startupTrace.businessComplete()
        })["catch"](function(t) {
            throw e.lastError = null != t ? t : Error(v.rUwlS), __m2.startupTrace.fail(e.lastError), e.lastError
        })["finally"](function() {
            return e.startupTask = null
        }), this.startupTask) : Promise.reject(Error("直玩玩家尚未开始游玩"))
    }, m.completeStartupInternal = (i = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (this.loginCompleted) return [3, 2];
                    return __m5.analytics.trackLogin("start", 1, "huoke", !0), [4, __m7.loginService.login(null != (t = this.loginData) ? t : void 0)];
                case 1:
                    n.sent(), __m5.analytics.trackLogin("end", 1, "huoke", !0), this.loginCompleted = !0, __m7.loginService.showUserId(), __m5.analytics.trackLogin("zhiwan", 1, "huoke", !0), n.label = 2;
                case 2:
                    return null == (x = null == (e = __m3.GameApp.Layer.get(__m4.ViewName.GameLayer)) ? void 0 : e.getComponent("GameLayer")) || x.setProgressSavingEnabled(!1), __m8.levelProgress.skipRecovery(), [4, __m6.gameModel.requestStartLevel(1, !1, {
                        blockInput: !1,
                        applyLevelConfig: !1
                    })];
                case 3:
                    if ((i = n.sent()) !== __m6.EGameLevelStartResult.Success) throw Error("直玩首关补开局失败: " + i);
                    return this.startupCompleted = !0, null == x || x.setProgressSavingEnabled(!0), __m5.analytics.trackStartLevel(1), [2]
            }
        })
    }), function() {
        return i.apply(this, arguments)
    }), m.dispose = function() {
        this.active = !1, this.stopWaitingForLogin()
    }, m.stopWaitingForLogin = function() {
        this.feedListenerBound && (null == tt.offFeedStatusChange || tt.offFeedStatusChange(this.onFeedStatusChange), this.feedListenerBound = !1), this.reloginListenerBound && (__m9.tySdk.onReLogin(void 0), this.reloginListenerBound = !1)
    }, __m0.createClass(p, [{
        key: "isActive",
        get: function() {
            return this.active
        }
    }]), p
}());
__export("directPlayStartup", new v), void 0
