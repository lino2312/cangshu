// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './Config';
import * as __m4 from './CfigEnv';
import * as __m5 from './platform';
import * as __m6 from './ConfigLoader';
import * as __m7 from './TouchBlockManager';
import * as __m8 from './AlbumModel';
import * as __m9 from './LevelProgress';
import * as __m10 from './NextLevelPrefetch';
import * as __m11 from './content/LocalCampaign';
import * as __m12 from './content/CrySession';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_startLevelFailureMessage, __exp_EGameLevelStartResult, __exp_gameModel;
export {
    __exp_startLevelFailureMessage as startLevelFailureMessage, __exp_EGameLevelStartResult as EGameLevelStartResult, __exp_gameModel as gameModel
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "startLevelFailureMessage":
            __exp_startLevelFailureMessage = v;
            break;
        case "EGameLevelStartResult":
            __exp_EGameLevelStartResult = v;
            break;
        case "gameModel":
            __exp_gameModel = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g;
__export("startLevelFailureMessage", function(e) {
    switch (e) {
        case _.RequestInProgress:
            return "正在确认上一次开局，请稍候";
        case _.OutcomeUnknown:
            return "开局结果尚未确认，请重新进入游戏核对进度和体力";
        case _.InsufficientEnergy:
            return "体力不足，请先补充体力";
        case _.MaxLevelExceeded:
            return "已到最新关卡";
        case _.UnsupportedLevel:
            return "当前版本暂不支持此关卡，请更新游戏后重试";
        default:
            return "开始游戏失败，请重试"
    }
}), void 0;
var y, _ = __export("EGameLevelStartResult", ((y = {})[y.Success = 1] = "Success", y[y.Fail = 2] = "Fail", y[y.MaxLevelExceeded = 3] = "MaxLevelExceeded", y[y.InsufficientEnergy = 4] = "InsufficientEnergy", y[y.ConfigMismatch = 5] = "ConfigMismatch", y[y.OutcomeUnknown = 6] = "OutcomeUnknown", y[y.UnsupportedLevel = 7] = "UnsupportedLevel", y[y.RequestInProgress = 8] = "RequestInProgress", y));

function S(e) {
    return Array.isArray(null == e ? void 0 : e.content) && Array.isArray(null == e ? void 0 : e.order)
}
__export("gameModel", new(function() {
    function e() {
        this.entrySession = {
            pending: !1,
            unknown: !1
        }, this._nCurLevel = 1, this._objUserData = null, this._nCurMaxLevel = 1, this.levelListRequest = null, this.levelListListeners = new Set, this.nEnergy = 0, this.nMaxEnergy = 0, this.nEnergyUpdateAt = 0, this.nEnergyRecoverTime = 0, this.nEnergyPerAd = 0, this.nEnergyPerLevel = 0, this.nEnergyRewardWin = 0, this.nLevelExtraTime = 0, this.nMaxLevel = 0, this.nTwoStarTime = 0, this.nThreeStarTime = 0, this.nPlayCount_showSidebar = 0, this.nSideBarStatus = 0, this.hasShowedPlayHint = !1, this.bFirstShowSubscribe = !0, this.bShowLevelPathHint = !1
    }
    var r, y, w, k, T, I, A, P, C, L, E, M, O, N = e.prototype;
    return N.subscribeLevelList = function(e) {
        var t = this;
        return this.levelListListeners.add(e),
            function() {
                t.levelListListeners["delete"](e)
            }
    }, N.hasEnoughForLevelEntry = function() {
        return this.nEnergy >= this.nEnergyPerLevel
    }, N.energyFull = function() {
        return this.nEnergy >= this.nMaxEnergy
    }, N.userLogin = function(e, t, n) {
        void 0 === n && (n = null), this.entrySession = {
            pending: !1,
            unknown: !1
        }, this._objUserData = n;
        var x, i, r = this._loadLevel(),
            q = null,
            jump = 0;
        try {
            q = __m2.GameApp.config && __m2.GameApp.config.query ? __m2.GameApp.config.query.data : null
        } catch (err) {}
        jump = Math.floor(Number(null == q ? void 0 : q.level));
        // ?level=16 直接跳关；否则本地进度优先，不被偏低的登录回包打回第 1 关
        return jump >= 1 ? r = jump : null != e && e > 0 && (r = Math.max(r, Math.floor(e))), this.nPlayCount_showSidebar = 0, __m11.prepare(this), this.setMaxCurLevel(__m4.INFINITE_LEVEL ? e : t), jump >= 1 && this.setMaxCurLevel(Math.max(this.getMaxCurLevel() || 1, r)), this.setCurLevel(r), __m8.albumModel.startSession(t || e || r, String((null == (x = n) || null == (x = x.basic) ? void 0 : x.uid) || (null == (i = n) || null == (i = i.basic) ? void 0 : i.openId) || "local")), r
    }, N.getCurLevel = function() {
        return this._nCurLevel
    }, N.setCurLevel = function(e) {
        this._nCurLevel = e, this._saveLevel(e)
    }, N.getMaxCurLevel = function() {
        return this._nCurMaxLevel
    }, N.setMaxCurLevel = function(e) {
        this._nCurMaxLevel = e
    }, N._loadLevel = function() {
        return Math.max(1, __m2.GameApp.storage.getNumber(__m3.STORAGE_KEY.LEVEL_LOCAL, 1))
    }, N._saveLevel = function(e) {
        __m2.GameApp.storage.set(__m3.STORAGE_KEY.LEVEL_LOCAL, Math.max(1, Math.floor(e)))
    }, N.requestLevelList = (r = __m0.asyncToGenerator(function(e) {
        var t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    t = this, void 0 === e && (e = {}), x = !1 === e.blockInput ? function() {} : __m7.touchBlockManager.acquireBlock("正在获取关卡列表"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), this.levelListRequest || (this.levelListRequest = this.fetchLevelList()["finally"](function() {
                        t.levelListRequest = null
                    })), [4, this.levelListRequest];
                case 2:
                    return [2, n.sent()];
                case 3:
                    return x(), [7];
                case 4:
                    return [2]
            }
        })
    }), function(e) {
        return r.apply(this, arguments)
    }), y = __m0.asyncToGenerator(function() {
        var e, t, x, r, o, f;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.LevelList, {}, !1)];
                case 1:
                    if (!(e = n.sent()).isSucc || null == (t = e.res) || 0 !== t.errcode) return [2, null];
                    if (null == (x = this.parseData(t.data))) return [2, (console.warn("[GameLevelModel] 关卡列表 data 解析失败。"), null)];
                    if (!Array.isArray(x.levels) || !Number.isInteger(x.totalLevel) || x.totalLevel < 0 || x.levels.length !== x.totalLevel || !Number.isInteger(x.realPlayLevel) || x.realPlayLevel < 1 || x.levels.some(function(e, t) {
                            return !e || e.level !== t + 1
                        })) return [2, (console.warn("[GameModel] 关卡列表数据不完整，保留原状态。"), null)];
                    for (__m4.INFINITE_LEVEL || (this.nMaxLevel = x.totalLevel, this.setMaxCurLevel(x.realPlayLevel)), __m8.albumModel.syncProgress(x.realPlayLevel, x.levels), o = __m0.createForOfIteratorHelperLoose(this.levelListListeners); !(r = o()).done;) {
                        f = r.value;
                        try {
                            f(x)
                        } catch (e) {
                            console.warn("[GameModel] 刷新关卡界面失败。", e)
                        }
                    }
                    return [2, x]
            }
        })
    }),     N.fetchLevelList = function() {
        var e = this;
        return __m11.isLocalMode().then(function(t) {
            if (!t) return y.apply(e, arguments);
            return __m11.buildLevelList(e.getCurLevel()).then(function(t) {
                e.nMaxLevel = t.totalLevel, e.setMaxCurLevel(Math.max(e.getMaxCurLevel(), t.realPlayLevel));
                for (var n, x = __m0.createForOfIteratorHelperLoose(e.levelListListeners); !(n = x()).done;) try {
                    n.value(t)
                } catch (e) {
                    console.warn("[GameModel] 刷新关卡界面失败。", e)
                }
                return t
            })
        })
    }, w = __m0.asyncToGenerator(function() {
        var e, t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return [4, __m6.LoadConfig("json/level/level_1")];
                case 1:
                    if (null == (x = n.sent()) || null == (e = x.order) || !e.length || null == x || null == (t = x.content) || !t.length) throw Error("[GameLevelModel] 本地第一关配置不完整。");
                    return this.setCurLevel(1), this.setMaxCurLevel(1), this.nMaxLevel = Math.max(1, this.nMaxLevel), __m6.setLevelConfig(x), [2]
            }
        })
    }), N.prepareLocalFirstLevel = function() {
        return w.apply(this, arguments)
    }, N.requestStartLevel = (k = __m0.asyncToGenerator(function(e, t, x) {
        var i;
        return n._(this, function(n) {
            return (void 0 === t && (t = !1), void 0 === x && (x = {}), __m10.nextLevelPrefetch.setNextLevel(e, null), __m2.GameApp.config.game.config.isTest || __m2.GameApp.config.game.config.noAds, !__m4.INFINITE_LEVEL && e > this.nMaxLevel) ? [2, _.MaxLevelExceeded] : __m4.INFINITE_LEVEL || __m6.getAllLevelConfig().has(e) ? (i = {
                level: e,
                exceedMax: !0,
                skipEnergy: t || __m2.GameApp.config.game.config.noAds,
                allowLockedLevel: __m2.GameApp.config.game.config.isTest || __m2.GameApp.config.game.config.noAds
            }, [2, this.sendLevelEntry(!1, i, x)]) : [2, _.UnsupportedLevel]
        })
    }), function(e, t, n) {
        return __m11.prepare(this), __m11.blocksLevel(e) ? Promise.resolve(_.MaxLevelExceeded) : k.apply(this, arguments)
    }), T = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, o, u, f, l, h, v, y, w, k, T;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (__m10.nextLevelPrefetch.setNextLevel(e, null), !Number.isSafeInteger(e) || e < 1) return [2, {
                        result: _.Fail
                    }];
                    f = {
                        level: e,
                        skipEnergy: !0,
                        allowLockedLevel: !(!__m2.GameApp.config.game.config.isTest && !__m2.GameApp.config.game.config.noAds),
                        exceedMax: !0
                    }, l = this.entrySession, h = __m7.touchBlockManager.acquireBlock(), n.label = 1;
                case 1:
                    return n.trys.push([1, 3, 4, 5]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.LevelRecoverStart, f, !1)];
                case 2:
                    return u = n.sent(), [3, 5];
                case 3:
                    return v = n.sent(), [2, (console.warn("[GameModel] 恢复开局请求失败，保留存档。", v), {
                        result: _.Fail
                    })];
                case 4:
                    return h(), [7];
                case 5:
                    if (l !== this.entrySession) return [2, {
                        result: _.Fail
                    }];
                    if (w = null != (i = null == (y = null == (x = u) ? void 0 : x.res) ? void 0 : y.errcode) ? i : null == y ? void 0 : y.code, null != (r = u) && r.isSucc && 40100 === w) return [2, (this.nEnergy = 0, {
                        result: _.InsufficientEnergy,
                        errcode: w
                    })];
                    if (null == (o = u) || !o.isSucc || !y || 0 !== w) return [2, {
                        result: _.Fail,
                        errcode: w
                    }];
                    if (!S(null == (k = this.parseData(y.data)) ? void 0 : k.level)) return [2, {
                        result: _.Fail,
                        errcode: w
                    }];
                    return [2, ((T = void 0 !== t && !__m9.isSameLevelConfig(t, k.level)) && __m9.levelProgress.saveEntry(e, k.level, !0), this.applyConfirmedLevel(e, k), __m6.setLevelConfig(k.level), __m10.nextLevelPrefetch.setNextLevel(e, k.nextLevel), {
                        result: T ? _.ConfigMismatch : _.Success
                    })]
            }
        })
    }), N.requestRecoverStartLevel = function(e, t) {
        var n = this;
        return __m11.enterLocalLevel(e).then(function(x) {
            return x ? (__m6.setLevelConfig(x), {
                result: _.Success
            }) : T.apply(n, [e, t])
        })
    }, N.requestChallengeLevel = (I = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            return (void 0 === t && (t = !1), __m10.nextLevelPrefetch.setNextLevel(e, null), __m2.GameApp.config.game.config.isTest, __m4.INFINITE_LEVEL || __m6.getAllLevelConfig().has(e)) ? (x = {
                level: e,
                skipEnergy: t || __m2.GameApp.config.game.config.noAds
            }, [2, this.sendLevelEntry(!0, x, {})]) : [2, _.UnsupportedLevel]
        })
    }), function(e, t) {
        return I.apply(this, arguments)
    }), N.sendLevelEntry = (A = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, o, u, l, h, v, p, y, w, k, T;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (i = this.entrySession, (r = !t.skipEnergy) && i.unknown) return [2, _.OutcomeUnknown];
                    if (r && i.pending) return [2, _.RequestInProgress];
                    o = !1 === x.blockInput ? function() {} : __m7.touchBlockManager.acquireBlock(x.waitMessage), u = e ? __m3.HttpProtobufApiPath.LevelChallenge : __m3.HttpProtobufApiPath.LevelStart, l = e ? "requestChallengeLevel" : "requestStartLevel", r && (i.pending = !0), h = !1, n.label = 1;
                case 1:
                    return n.trys.push([1, 3, 4, 5]), [4, __m2.GameApp.http.postAsyncByArraybuffer(u, t, !1)];
                case 2:
                    if (v = n.sent(), i !== this.entrySession) return [2, _.Fail];
                    if (w = null == v ? void 0 : v.res, null == v || !v.isSucc || null == (null == w ? void 0 : w.errcode)) return [2, (__m5.platform.trackEvent("error", {
                        type: l,
                        message: "未收到开局结果 " + (null != (p = null == v ? void 0 : v.err) ? p : "") + "，level=" + t.level
                    }), _.OutcomeUnknown)];
                    if (0 !== w.errcode) return [2, (h = !0, 40101 === w.errcode ? _.MaxLevelExceeded : 40100 === w.errcode ? (this.nEnergy = 0, _.InsufficientEnergy) : (__m5.platform.trackEvent("error", {
                        type: l,
                        message: "业务失败：errcode=" + w.errcode + " errmsg=" + (null != (y = w.errmsg) ? y : "") + " level=" + t.level
                    }), _.Fail))];
                    return [2, (k = this.parseData(w.data)) && (!1 === x.applyLevelConfig || S(k.level)) ? (!1 !== x.applyLevelConfig && __m9.levelProgress.saveEntry(t.level, k.level), this.applyConfirmedLevel(t.level, k), !1 !== x.applyLevelConfig && __m6.setLevelConfig(k.level), e || __m10.nextLevelPrefetch.setNextLevel(t.level, k.nextLevel), h = !0, _.Success) : _.OutcomeUnknown];
                case 3:
                    return T = n.sent(), [2, (console.warn("[GameModel] 开局结果尚未确认", T), _.OutcomeUnknown)];
                case 4:
                    return r && (i.pending = !1, i.unknown = !h), o(), [7];
                case 5:
                    return [2]
            }
        })
    }), function(e, t, n) {
        var x = this, i = arguments, r = t && t.level;
        return __m11.enterLocalLevel(r).then(function(eLevel) {
            if (!eLevel) return A.apply(x, i);
            __m6.setLevelConfig(eLevel), x.nMaxLevel = Math.max(x.nMaxLevel, 100);
            try {
                __m9.levelProgress.saveEntry(r, eLevel, !0)
            } catch (e) {}
            return x.applyConfirmedLevel(r, {}), _.Success
        })
    }), N.applyConfirmedLevel = function(e, t) {
        void 0 !== t.energy && (this.nEnergy = t.energy, this.nEnergyUpdateAt = t.energyUpdateAt);
        try {
            this.setCurLevel(e)
        } catch (e) {
            console.warn("[GameModel] 保存当前关卡号失败", e)
        }
        try {
            var n;
            null == (n = this._objUserData) || n.setLevel(e)
        } catch (e) {
            console.warn("[GameModel] 保存用户关卡备份失败", e)
        }
    }, N.requestCompleteLevel = (P = __m0.asyncToGenerator(function(e, x, i) {
        var r, o, f, l, d, h, p, m, g;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    void 0 === i && (i = this.getCurLevel()), d = {
                        level: l = i,
                        isWin: e,
                        allowLockedLevel: __m2.GameApp.config.game.config.isTest || __m2.GameApp.config.game.config.noAds,
                        exceedMax: !0,
                        useTime: x
                    }, h = __m7.touchBlockManager.acquireBlock("正在结算第 " + l + " 关"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.LevelComplete, d, !1)];
                case 2:
                    return f = n.sent(), [3, 4];
                case 3:
                    return h(), [7];
                case 4:
                    if (!f.isSucc || null == (p = f.res) || 0 !== p.errcode) return [2, !1];
                    if (null == (m = this.parseData(p.data))) return [2, (console.warn("[GameLevelModel] 完成关卡 data 解析失败。"), !1)];
                    return g = null != (r = m.realPlayLevel) ? r : m.RealPlayLevel, [2, "number" != (void 0 === g ? "undefined" : t._(g)) || !Number.isSafeInteger(g) || g < 1 ? (console.warn("[GameLevelModel] 完成关卡缺少有效的 realPlayLevel。"), !1) : (this.setCurLevel(m.currentLevel), this.setMaxCurLevel(g), __m4.INFINITE_LEVEL || (this.nMaxLevel = Math.max(this.nMaxLevel, g)), null == (o = this._objUserData) || o.setLevel(m.currentLevel), this.nEnergy = m.energy, this.nEnergyUpdateAt = m.energyUpdateAt, e && __m8.albumModel.recordWin(l), __m8.albumModel.syncProgress(g), !0)]
            }
        })
    }), function(e, t, n) {
        var x = this, i = arguments;
        return __m11.isLocalMode().then(function(r) {
            if (!r) return P.apply(x, i);
            var o = null != n ? n : x.getCurLevel();
            if (e) {
                __m12.saveStars(o, __m12.crySession.stars());
                var a = Math.min(100, o + 1);
                x.setCurLevel(a), x.setMaxCurLevel(Math.max(x.getMaxCurLevel(), a)), x.nMaxLevel = Math.max(x.nMaxLevel, a);
                try {
                    __m8.albumModel.recordWin(o), __m8.albumModel.syncProgress(a)
                } catch (e) {}
            }
            return !0
        })
    }), N.requestAdEnergy = (C = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    t = __m7.touchBlockManager.acquireBlock("正在领取体力"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.AdEnergy, {}, !1)];
                case 2:
                    return e = n.sent(), [3, 4];
                case 3:
                    return t(), [7];
                case 4:
                    if (!e.isSucc || null == (x = e.res) || 0 !== x.errcode) return [2, !1];
                    return [2, null == (i = this.parseData(x.data)) ? (console.warn("[GameLevelModel] 广告体力 data 解析失败。"), !1) : (this.nEnergy = i.energy, this.nEnergyUpdateAt = i.energyUpdateAt, !0)]
            }
        })
    }), function() {
        return C.apply(this, arguments)
    }), N.requestHasNewLevel = (L = __m0.asyncToGenerator(function() {
        var e, t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.HasNewLevel, {}, !1)];
                case 1:
                    if (!(e = n.sent()).isSucc || null == (t = e.res) || 0 !== t.errcode) return [2, !1];
                    return [2, null == (x = this.parseData(t.data)) ? (console.warn("[GameLevelModel] 检查是否有新关卡 data 解析失败。"), !1) : x.hasNewLevel]
            }
        })
    }), function() {
        return L.apply(this, arguments)
    }), E = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    t = __m7.touchBlockManager.acquireBlock("正在加载排行榜"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.RankList, {}, !1)];
                case 2:
                    return e = n.sent(), [3, 4];
                case 3:
                    return t(), [7];
                case 4:
                    if (!e.isSucc || null == (x = e.res) || 0 !== x.errcode) return [2, null];
                    return [2, null == (i = this.parseData(x.data)) ? (console.warn("[GameLevelModel] 获取排行榜 data 解析失败。"), null) : i]
            }
        })
    }), N.requestRankList = function() {
        return E.apply(this, arguments)
    }, M = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, o, u, f;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    r = {
                        name: e || "",
                        headImg: t || "",
                        gender: x
                    }, o = __m7.touchBlockManager.acquireBlock("正在保存玩家资料"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.UpdateInfo, r, !1)];
                case 2:
                    return i = n.sent(), [3, 4];
                case 3:
                    return o(), [7];
                case 4:
                    if (!i.isSucc || null == (u = i.res) || 0 !== u.errcode) return [2, !1];
                    return [2, null == (f = this.parseData(u.data)) ? (console.warn("[GameLevelModel] 更新玩家信息 data 解析失败。"), !1) : (this._objUserData.basic.headImg = f.headImg, this._objUserData.basic.gender = f.gender, this._objUserData.basic.name = f.name, this._objUserData.basic.isAuth = f.isAuth, !0)]
            }
        })
    }), N.requestUpdateInfo = function(e, t, n) {
        return M.apply(this, arguments)
    }, N.requestSyncSidebar = (O = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, o;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    x = {
                        event: e || 0
                    }, i = __m7.touchBlockManager.acquireBlock(2 === e ? "正在领取侧边栏奖励" : "正在同步侧边栏状态"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, __m2.GameApp.http.postAsyncByArraybuffer(__m3.HttpProtobufApiPath.SyncSidebar, x, !1)];
                case 2:
                    return t = n.sent(), [3, 4];
                case 3:
                    return i(), [7];
                case 4:
                    if (!t.isSucc || null == (r = t.res) || 0 !== r.errcode) return [2, !1];
                    return [2, null == (o = this.parseData(r.data)) ? (console.warn("[GameLevelModel] 同步侧边栏 data 解析失败。"), !1) : (this._objUserData.basic.sideBarStatus = o.sideBarStatus, this._objUserData.basic.energy = o.energy, this._objUserData.basic.energyUpdateAt = o.energyUpdateAt, this.nEnergy = o.energy, this.nEnergyUpdateAt = o.energyUpdateAt, this.nSideBarStatus = o.sideBarStatus, !0)]
            }
        })
    }), function(e) {
        return O.apply(this, arguments)
    }), N.parseData = function(e) {
        if (null == e) return null;
        if ("string" == (void 0 === e ? "undefined" : t._(e))) try {
            return JSON.parse(e)
        } catch (e) {
            return console.warn("[GameLevelModel] data JSON.parse 失败:", e), null
        }
        return e
    }, e
}())), void 0
