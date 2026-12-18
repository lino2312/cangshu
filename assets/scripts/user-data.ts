// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './const';
import * as __m3 from './events';
import * as __m4 from './platform';
import * as __m5 from './common';
import * as __m6 from './GameApp';
import * as __m7 from './Config';
import * as __m8 from './StringUtil';
import * as __m9 from './TimeUtils';
import * as __m10 from './GameModel';
import * as __m11 from './TouchBlockManager';
import * as __m12 from './CfigEnv';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_USER_KEY_CLOUD, __exp_UserData, __exp_userData;
export {
    __exp_USER_KEY_CLOUD as USER_KEY_CLOUD, __exp_UserData as UserData, __exp_userData as userData
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "USER_KEY_CLOUD":
            __exp_USER_KEY_CLOUD = v;
            break;
        case "UserData":
            __exp_UserData = v;
            break;
        case "userData":
            __exp_userData = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
void 0;
var S = __export("USER_KEY_CLOUD", "user_data"),
    w = __export("UserData", function() {
        var e, a, w = {
            tmYTF: function(e, t) {
                return e < t
            }
        };

        function T() {
            this.strShortId_ty = "", this.basic = {
                uid: 0,
                userId: "123",
                openId: "test",
                isNew: !1,
                isAuth: !1,
                envConf: {
                    group_id: "@4F8FgKDKWJloaiT4MNxkQab51WeGOv2EPZx2qgOuLVQQafP63nfocmIujgn96zUFwD3lyr/jKjJbLPwa2u/4qA==",
                    group_id_njwd: "@4F8FgKDKWJloaiT4MNxkQab51WeGOv2EPZx2rQqjL1IQZvD11HnneGIujgn96zUFKfBVa/DL4wf6H/U1uYWdNQ==",
                    is_show_task_share: !0,
                    reactiveDay: 0
                },
                subscribeCnt: {},
                isReactive: !1
            }, this.setting = null, this.launchOption = {
                scene: 0,
                query: {},
                source_appid: ""
            }, this.lvlStartTime = 0, this.shareData = null, this.m_nLevel = 1, this.m_tLevel = 1, this.uuid = "", this.register_time = 0, this.noAd = !1, this.simulateAdFailure = !1, this.isHideo = !1, this.isCloundData = !1, this.isServerTime = !1, this.oldServerTime = null, this.isNewUser = !1, this.isNoUser = !1, this.isError = !1, this.is_nw = !1, this.curPlayLevel = null, this.isCloundUP = !1, this._userInfo = null
        }
        var I = T.prototype;
        return I.readUserData = (e = __m0.asyncToGenerator(function(e) {
            var t, x, i;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (this.curPlayLevel = Number.isSafeInteger(null == e ? void 0 : e.curPlayLevel) && e.curPlayLevel > 0 ? e.curPlayLevel : null, e.isNew) {
                            console.log("没有用户数据！！"), "" == this.uuid && this.getUUID(), __m4.platform.initTDAnalytics();
                            try {
                                __m4.platform.trackUserSetOnce({
                                    register_ver: __m6.GameApp.config.game.config.version,
                                    register_platform: __m4.platform.string(),
                                    game: __m6.GameApp.config.game.config.projectName
                                }), __m4.platform.trackUserSetOnce({
                                    register_time: __m9.TimeUtil.formatTimestamp(Date.now())
                                }), x = "normal", this.isNoUser && (x = "feed"), __m4.platform.trackUserSetOnce({
                                    register_source: x
                                }), __m4.platform.trackUserSetOnce({
                                    register_channel: __m8.StringUtil.ToString(this.getLaunchParam("channel", "")),
                                    register_scene: __m8.StringUtil.ToString(this.getLaunchParam("scene", 0))
                                }), __m4.platform.trackEvent("register", {
                                    register_ver: __m6.GameApp.config.game.config.version,
                                    channel: __m8.StringUtil.ToString(this.getLaunchParam("channel", "")),
                                    register_scene: __m8.StringUtil.ToString(this.getLaunchParam("scene", 0)),
                                    register_platform: __m4.platform.string(),
                                    register_time: __m9.TimeUtil.formatTimestamp(Date.now())
                                }), __m4.platform.trackUserSet({
                                    uid: this.basic.uid,
                                    device_model: __m8.StringUtil.ToString(__m4.platform.getSystemData().model),
                                    version: __m6.GameApp.config.game.config.version,
                                    openId: this.basic.openId || "",
                                    openID: this.basic.openId || "",
                                    platform: __m4.platform.string(),
                                    tailNum: this.basic.tailNum
                                }), __m6.GameApp.storage.set("status", __m9.TimeUtil.getTodayTimestamp())
                            } catch (e) {
                                console.error("error", e), __m4.platform.trackEvent("err", {
                                    message: "初始化用户打点数据异常：" + e
                                })
                            }
                            this.register_time = Date.now(), __m6.GameApp.storage.set("register_time", this.register_time), this.isNewUser = !0
                        } else __m4.platform.initTDAnalytics(), __m4.platform.trackUserSet({
                            uid: this.basic.uid,
                            version: __m6.GameApp.config.game.config.version,
                            openID: this.basic.openId || "",
                            platform: __m4.platform.string()
                        });
                        return this.m_nLevel = __m10.gameModel.userLogin(null == e ? void 0 : e.currentLevel, null == e ? void 0 : e.realPlayLevel, this), this.m_tLevel = null != (t = e.totalLevel) ? t : 1, this.register_time = e.createTime ? 1e3 * e.createTime : __m6.GameApp.storage.getNumber("register_time", 0), this.register_time <= 0 && (this.register_time = Date.now(), __m6.GameApp.storage.set("register_time", this.register_time)), [4, __m4.platform.getStorage("setting")];
                    case 1:
                        return (i = n.sent()) && (this.setting = i), this.setting || (this.setting = {
                            effectSound: !0,
                            bgmSound: !0,
                            virbrate: !0
                        }), this.m_nLevel <= 0 && (this.m_nLevel = 0), this.setLocalData(), this.is_nw && (__m6.GameApp.http.addCommonParams("uid", k.basic.uid + ""), __m6.GameApp.http.addCommonParams("userId", k.basic.userId)), [2]
                }
            })
        }), function(t) {
            return e.apply(this, arguments)
        }), I.getLaunchParam = function(e, t) {
            if (null == this.launchOption) return t;
            var n = this.launchOption[e];
            return null != n ? n : null != this.launchOption.query && null != this.launchOption.query[e] ? n = this.launchOption.query[e] : t
        }, I.syncLaunchOption = function(e) {
            console.log("<<<< syncLaunchOption:", e), console.log("<<<< syncLaunchOption:", JSON.stringify(e)), this.launchOption.query = {}, this.launchOption = __m0.extends({}, this.launchOption, e)
        }, I.sync = function(e) {
            this.basic = __m5.mergeDeep(this.basic, e), __m3.userEvent.emit(k)
        }, I.getSetting = function() {
            return this.setting || (this.setting = {
                effectSound: !0,
                bgmSound: !0,
                virbrate: !0
            }), this.setting
        }, I.setSetting = function(e, t) {
            void 0 === t && (t = !0), this.setting = __m0.extends({}, this.setting, e), __m3.userEvent.emit(this), t && this.setLocalData()
        }, I.getLevel = function() {
            return this.m_nLevel
        }, I.setLevel = function(e) {
            this.m_nLevel = e, this.setLocalData()
        }, I.getRegisterTime = function() {
            return this.register_time
        }, I.isRegisterToday = function() {
            return !(!this.register_time || this.register_time <= 0) && __m9.TimeUtil.getTodayTimestamp(__m6.GameApp.timer.getServerTime()) === __m9.TimeUtil.getTodayTimestamp(this.register_time)
        }, I.setLocalData = function() {
            var e = {
                m_nLevel: this.m_nLevel,
                uuid: this.uuid.toString(),
                save_time: new Date().getTime(),
                register_time: this.register_time
            };
            this.getSimpleJsonData(e), __m6.GameApp.storage.set(__m7.STORAGE_KEY.USER_DATA_BACKUPS, e);
            var t = JSON.stringify(e);
            __m4.platform.setStorage(__m7.STORAGE_KEY.USER_DATA, t), __m3.userEvent.emit(this)
        }, I.setCloudData = (a = __m0.asyncToGenerator(function() {
            var e, t, x, i, r;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (this.isCloundUP) return [3, 15];
                        if (this.isCloundUP = !0, !(e = {
                                m_nLevel: this.m_nLevel,
                                uuid: this.uuid.toString(),
                                save_time: new Date().getTime(),
                                register_time: this.register_time
                            }).uuid) return [2, (__m4.platform.trackEvent("error", {
                            type: "syncServerData",
                            message: "用户信息是空的，不上报"
                        }), void console.log("同步服务器数据失败，uuid为空"))];
                        return this.getSimpleJsonData(e), [4, __m5.to(this.syncServerData(e))];
                    case 1:
                        if (x = (t = n.sent())[0], i = t[1], x && console.error(x), i && console.log("同步服务器数据成功", i), !__m4.platform.isClound()) return [3, 14];
                        console.log("存储云服务数据"), n.label = 2;
                    case 2:
                        if (n.trys.push([2, 13, , 14]), !this.isCloundData) return [3, 4];
                        return console.log("本地判断有云服务数据1"), [4, __m4.platform.cloudUpdate(S, e)];
                    case 3:
                    case 5:
                        return n.sent(), [3, 12];
                    case 4:
                        if (this.isCloundData = __m6.GameApp.storage.getBoolean("is_clound_data"), !this.isCloundData) return [3, 6];
                        return console.log("本地判断有云服务数据2"), [4, __m4.platform.cloudUpdate(S, e)];
                    case 6:
                        return console.log("本地判断没有云服务数据"), [4, __m4.platform.cloudGet(S)];
                    case 7:
                        if (!n.sent()) return [3, 9];
                        return console.log("请求到云服务器数据"), [4, __m4.platform.cloudUpdate(S, e)];
                    case 8:
                        return n.sent(), [3, 11];
                    case 9:
                        return console.log("没有请求到云服务数据"), [4, __m4.platform.cloudAdd(S, e)];
                    case 10:
                        n.sent(), __m6.GameApp.storage.set("is_clound_data", !0), this.isCloundData = !0, n.label = 11;
                    case 11:
                        n.label = 12;
                    case 12:
                        return [3, 14];
                    case 13:
                        return r = n.sent(), console.error(r), [3, 14];
                    case 14:
                        this.isCloundUP = !1, n.label = 15;
                    case 15:
                        return [2]
                }
            })
        }), function() {
            return a.apply(this, arguments)
        }), I.setIsGuide = function(e) {
            __m6.GameApp.storage.set("is_guide", e)
        }, I.toString = function() {
            var e = {
                basic: this.basic,
                m_nLevel: this.m_nLevel,
                uuid: this.uuid,
                register_time: this.register_time
            };
            return JSON.stringify(e)
        }, I.randomShareInfo = function(e) {
            if (null == this.shareData) return __m2.DefaultShare;
            var t = this.shareData[e];
            return null == t || null == t.length || t.length <= 0 ? __m2.DefaultShare : t[Math.floor(100 * Math.random()) % t.length]
        }, I.getUUID = function() {
            return "" == this.uuid && this.setUUID(), console.log("uuid=", this.uuid), this.uuid
        }, I.setUUID = function() {
            this.uuid = this.basic.openId || ""
        }, I.getUseTime = function() {
            return (Date.now() - k.lvlStartTime) / 1e3
        }, I.getSimpleJsonData = function(e) {
            for (var t = {
                    lv: e.m_nLevel,
                    u: e.uuid,
                    st: e.save_time,
                    rt: e.register_time
                }, n = 0, x = Object.keys(e); w.tmYTF(n, x.length); n++) delete e[x[n]];
            for (var i = 0, r = Object.keys(t); i < r.length; i++) {
                var a = r[i];
                null != t[a] && (e[a] = t[a])
            }
        }, I.setSimpleJsonData = function(e) {
            var t, n;
            e.m_nLevel = null != (t = e.m_nLevel) ? t : e.lv, e.uuid = e.uuid || e.u, e.save_time = e.save_time || e.st, e.register_time = null != (n = e.register_time) ? n : e.rt, (!e.register_time || e.register_time <= 0) && (e.register_time = e.save_time && e.save_time > 0 ? e.save_time : Date.now());
            for (var x = ["basic", "m_nLevel", "uuid", "save_time", "register_time"], i = 0, r = Object.keys(e); i < r.length; i++) {
                var a = r[i];
                x.includes(a) || delete e[a]
            }
        }, I.parseServerPayload = function(e) {
            if (null == e) return null;
            if ("string" == (void 0 === e ? "undefined" : t._(e))) try {
                return JSON.parse(e)
            } catch (e) {
                return console.warn("UserData 解析服务端 JSON data 失败。", e), null
            }
            return "object" == (void 0 === e ? "undefined" : t._(e)) ? e : null
        }, I.parseServerUserData = function(e) {
            if (null != e) {
                var t = this.parseServerPayload("errcode" in e ? e.data : e);
                if (null != t) {
                    if (t.serverTime) {
                        var n = 1e3 * t.serverTime;
                        __m6.GameApp.timer.setServerTime(n), this.isServerTime = !0, __m6.GameApp.storage.set("SERVER_TIME", n)
                    } else this.isServerTime = !1, this.oldServerTime = __m6.GameApp.storage.get("SERVER_TIME", null), __m4.platform.trackEvent("error", {
                        type: "login",
                        message: "时间接口请求出错error " + JSON.stringify(e)
                    });
                    __m10.gameModel.nMaxLevel = t.totalLevel || 1, __m10.gameModel.nEnergy = t.energy, __m10.gameModel.nEnergyUpdateAt = t.energyUpdateAt, __m10.gameModel.nSideBarStatus = t.sideBarStatus;
                    var x = t.gameConfig;
                    null != x && (__m10.gameModel.nMaxEnergy = Math.floor(x.maxEnergy), __m10.gameModel.nEnergyRecoverTime = Math.floor(x.energyRecoverTime), __m10.gameModel.nEnergyPerAd = Math.floor(x.energyPerAd), __m10.gameModel.nEnergyPerLevel = Math.floor(x.energyPerLevel), __m10.gameModel.nEnergyRewardWin = Math.floor(x.energyRewardWin), __m10.gameModel.nLevelExtraTime = Math.floor(x.levelExtraTime), __m10.gameModel.nTwoStarTime = Math.floor(x.twoStarTime), __m10.gameModel.nThreeStarTime = Math.floor(x.threeStarTime))
                } else console.warn("UserData 解析服务端用户数据失败，服务端响应缺少 data。")
            } else console.warn("UserData 解析服务端用户数据失败，data 为空。")
        }, I.login = function(e, t) {
            var n = this;
            return void 0 === t && (t = !1), new Promise(function(x, i) {
                var r = {
                    scene: n.getLaunchParam("scene", 0)
                };
                if (t) {
                    var a = e;
                    __m6.GameApp.config.game.config.isTest && __m6.GameApp.config.query.data.openId && (a = __m6.GameApp.config.query.data.openId), r.openId = a
                } else r.code = e;
                __m12.isTyPackage() && (r.openId = k.basic.openId), __m6.GameApp.http.postAsyncByArraybuffer(__m7.HttpProtobufApiPath.PlatformLogin, r).then(function(e) {
                    if (e.isSucc) {
                        var t = e.res;
                        if (0 == t.errcode && t.data) {
                            var r = t.data;
                            if (r && r.uid) {
                                var a = r.bannedAt;
                                if (a) {
                                    var o = __m11.touchBlockManager.acquireBlock();
                                    return __m6.GameApp.Layer.clear(!0), __m4.platform.showModal({
                                        title: "友情提示",
                                        content: "您的账号被封禁，\n解禁时间：" + __m9.TimeUtil.formatTimestamp(1e3 * a) + "。\n(" + r.uid + ")",
                                        confirmText: "确定",
                                        showCancel: !1
                                    }).then(function(e) {
                                        e && __m4.platform.restar()
                                    })["finally"](o), void __m4.platform.trackEvent("cheat", {
                                        type: "bannedAt",
                                        message: "uid:" + r.uid + " bannedAt:" + a
                                    })
                                }
                                n.is_nw = !0, n.is_nw = !0, n.sync(r), n.parseServerUserData(t), k.readUserData(r).then(function() {
                                    x(null)
                                })["catch"](function(e) {
                                    __m4.platform.trackEvent("error", {
                                        type: "login",
                                        message: "读取用户数据失败 " + e
                                    }), console.error(e), __m4.platform.removeStorage(__m7.STORAGE_KEY.USER_DATA), __m6.GameApp.storage.remove(__m7.STORAGE_KEY.USER_DATA_BACKUPS), i(e)
                                })
                            } else __m4.platform.trackEvent("error", {
                                type: "login",
                                message: "服务器连接失败0： data为空 " + JSON.stringify(r)
                            }), i()
                        } else __m4.platform.trackEvent("error", {
                            type: "login",
                            message: "服务器连接失败1： " + JSON.stringify(t)
                        }), i()
                    } else __m4.platform.trackEvent("error", {
                        type: "login",
                        message: "服务器连接失败2：" + e.err
                    }), i()
                })["catch"](function(e) {
                    __m4.platform.trackEvent("error", {
                        type: "login",
                        message: "服务器连接失败3：" + e
                    }), i()
                })
            })
        }, I.loginOffline = function() {
            var e = this;
            return new Promise(function(t, n) {
                try {
                    var i = e.getOrCreateOfflineGuestId(),
                        r = 0 >= __m6.GameApp.storage.getNumber("register_time", 0),
                        a = {
                            userId: i,
                            openId: i,
                            uid: e.getOfflineDisplayUid(i),
                            isNew: r,
                            serverTime: Math.floor(Date.now() / 1e3),
                            name: "",
                            headImg: "",
                            isAuth: !1,
                            envConf: __m0.extends({}, e.basic.envConf),
                            cracked: !1,
                            subscribeCnt: {},
                            tailNum: 0,
                            clientData: "",
                            prop: {},
                            gender: 0
                        };
                    e.is_nw = !1, e.sync(a), e.readUserData(a).then(function() {
                        console.log("[UserData] 单机登录完成", {
                            openId: i,
                            isNew: r,
                            level: e.m_nLevel
                        }), t()
                    }).catch(function(e) {
                        console.error("[UserData] 单机读档失败", e), n(e)
                    })
                } catch (e) {
                    console.error("[UserData] 单机登录异常", e), n(e)
                }
            })
        }, I.getOrCreateOfflineGuestId = function() {
            var e = __m6.GameApp.storage.get(__m7.STORAGE_KEY.OFFLINE_GUEST_ID, "");
            return __m8.StringUtil.IsEmpty(e) && (e = __m5.generateUUID(), __m6.GameApp.storage.set(__m7.STORAGE_KEY.OFFLINE_GUEST_ID, e)), this.uuid = e, e
        }, I.getOfflineDisplayUid = function(e) {
            for (var t = 0, n = 0; n < e.length; n++) t = (t << 5) - t + e.charCodeAt(n) | 0;
            return Math.abs(t) || 1
        }, I.syncServerData = function(e) {
            var t = this;
            return new Promise(function(n, x) {
                if (t.is_nw) {
                    if (!e.uuid && !e.u) return __m4.platform.trackEvent("error", {
                        type: "syncServerData",
                        message: "用户信息是空的，不上报"
                    }), void x("用户信息是空的，不上报");
                    var i = {
                        userId: t.basic.userId,
                        data: JSON.stringify(e)
                    };
                    __m6.GameApp.http.postAsync("game/player/sync1", i, !1).then(function(e) {
                        if (!e.isSucc) return __m4.platform.trackEvent("error", {
                            type: "syncServerData",
                            message: "同步服务器数据失败:ret.isSucc " + e.isSucc
                        }), void x("error");
                        if (!e.res) return __m4.platform.trackEvent("error", {
                            type: "syncServerData",
                            message: "同步服务器数据失败:ret.res " + JSON.stringify(e.res)
                        }), void x("error");
                        var t = e.res;
                        0 != t.errcode ? (__m4.platform.trackEvent("error", {
                            type: "syncServerData",
                            message: "同步服务器数据失败:res.errcode " + t.errcode
                        }), x("error")) : n("success")
                    })["catch"](function(e) {
                        console.log("同步服务器数据失败", e), x(e)
                    })
                } else n(null)
            })
        }, I.getTotalLevel = function() {
            return this.m_tLevel
        }, I.setUserInfo = function(e) {
            this._userInfo = e
        }, I.getUserInfo = function() {
            return this._userInfo
        }, __m0.createClass(T, [{
            key: "uid",
            get: function() {
                return this.basic.uid
            }
        }]), T
    }()),
    k = __export("userData", new w);
void 0
