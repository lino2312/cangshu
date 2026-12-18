// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './platform';
import * as __m4 from './user-data';
import * as __m5 from './Config';
import * as __m6 from './CfigEnv';
import * as __m7 from './PackageSdk';
import * as __m8 from './LevelProgress';
import * as __m9 from './FeedbackService';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LoginService, __exp_loginService;
export {
    __exp_LoginService as LoginService, __exp_loginService as loginService
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LoginService":
            __exp_LoginService = v;
            break;
        case "loginService":
            __exp_loginService = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g;
void 0;
var y = __export("LoginService", function() {
    function e() {
        this.channelSdkInitialized = !1, this.loginTask = null
    }
    var i, y = e.prototype;
    return y.login = function(e) {
        var t = this;
        return this.loginTask || (this.loginTask = this.loginInternal(e).catch(function(e) {
            throw console.error("[LoginService] login failed", e), e
        })["finally"](function() {
            return t.loginTask = null
        })), this.loginTask
    }, y.initializeChannelSdk = function() {
        var e = __m6.getTyPackageConfig();
        !this.channelSdkInitialized && e && (__m7.tySdk.init({
            gameId: e.gameId,
            gameVersion: __m6.default.config.version
        }), this.channelSdkInitialized = !0)
    }, i = __m0.asyncToGenerator(function(e) {
        var t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!this.usesTySdk) return [3, 4];
                    if (this.initializeChannelSdk(), null == e) return [3, 1];
                    return x = e, [3, 3];
                case 1:
                    return [4, __m7.tySdk.login()];
                case 2:
                    x = n.sent(), n.label = 3;
                case 3:
                    t = x, __m4.userData.strShortId_ty = t.shortId, __m4.userData.basic.openId = t.openId, n.label = 4;
                case 4:
                    return [4, __m3.platform.login()];
                case 5:
                    return n.sent(), __m8.levelProgress.startSession(String(__m4.userData.basic.uid || __m4.userData.basic.openId || (null == __m4.userData.getUUID ? void 0 : __m4.userData.getUUID()) || "local"), __m6.default.config.projectName, __m4.userData.curPlayLevel), __m9.feedbackService.refreshAfterLogin(), [2]
            }
        })
    }), y.loginInternal = function(e) {
        return i.apply(this, arguments)
    }, y.showUserId = function() {
        __m2.GameApp.res.load(__m5.Bundle.RESOURCES, "common/prefab/top_label", __m1.Prefab, function(e, t) {
            var n;
            if (!e && t) {
                if (null != (n = __m2.GameApp.Layer.Top) && n.isValid) {
                    var x = __m1.instantiate(t);
                    __m2.GameApp.Layer.Top.addChild(x);
                    var i = __m2.GameApp.Layer.root.getComponent(__m1.Widget).bottom;
                    x.getComponent(__m1.Label).string = __m4.userData.basic.uid && 0 !== __m4.userData.basic.uid ? String(__m4.userData.basic.uid) : __m4.userData.getUUID(), x.getComponent(__m1.Widget).bottom = -i, x.getComponent(__m1.Widget).updateAlignment()
                }
            } else console.error("uid提示加载失败", e)
        })
    }, __m0.createClass(e, [{
        key: "usesTySdk",
        get: function() {
            return __m6.isTyPackage()
        }
    }]), e
}());
__export("loginService", new y), void 0
