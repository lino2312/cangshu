// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameSimulationApi';
import * as __m5 from './GameApp';
import * as __m6 from './env';
import * as __m7 from './MListView';
import * as __m8 from './GameConfig';
import * as __m9 from './GameModel';
import * as __m10 from './user-data';
import * as __m11 from './WeakNetwork';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_GMLayer;
export {
    __exp_GMLayer as GMLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GMLayer":
            __exp_GMLayer = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B;
void 0;
var U, F = __m1._decorator.ccclass;
__m1._decorator.property, __export("GMLayer", F("GMLayer")(U = function(e) {
    var r, a, _, U = {
        gBdXz: "labProp3/labCount"
    };

    function F() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._nViewType = 0, t._bShowTool = !1, t._bShowStatistic = !1, t._autoGameSpeedButtons = [], t._exportSceneButtons = [], t.fSelectLevel = void 0, t.fFinishLevel = void 0, t.fGetStatisticData = void 0, t.fLevelsUnlocked = void 0, t.fExportScene = void 0, t.fExportAllScenes = void 0, t._bBatchRunning = !1, t.tViewSize = new __m1.Size, t
    }
    __m0.inheritsLoose(F, e);
    var G = F.prototype;
    return G.onLoad = function() {
        e.prototype.onLoad.call(this), __m3.uiUtil.fixScreenWidth(this.node), this.tViewSize = __m1.view.getVisibleSize(), this.initView(), this.initButton(), this.initListView()
    }, G.init = function(e) {
        this._nViewType = e;
        var t = __m5.GameApp.config.game.config.noAds;
        __m3.uiUtil.setNodeVisible(this.node, "ndStatistic", 0 != e), __m3.uiUtil.setNodeVisible(this.node, "ndTool/btnFinishLevel", 0 != e), this._exportSceneButtons.forEach(function(t) {
            return t.active = 0 != e && __m1.sys.isBrowser && !__m6.EDITOR
        }), __m3.uiUtil.setNodeVisible(this.node, "ndTool/btnStartTest", 0 != e && __m6.EDITOR), __m3.uiUtil.setNodeVisible(this.node, "ndTool/btnStartTestFast", 0 != e && __m6.EDITOR), this._autoGameSpeedButtons.forEach(function(t) {
            return t.active = 0 != e && __m6.EDITOR
        }), __m3.uiUtil.setNodeVisible(this.node, "ndNoAd", 0 == e && t), __m3.uiUtil.setNodeVisible(this.node, "ndTool", !t || __m5.GameApp.config.game.config.isTest), __m3.uiUtil.setNodeVisible(this.node, "ndStatistic", !t && 0 != e)
    }, G.initCallback = function(e, t, n, x, i, r) {
        void 0 === t && (t = null), void 0 === n && (n = null), void 0 === x && (x = null), void 0 === i && (i = null), void 0 === r && (r = null), this.fSelectLevel = e, this.fFinishLevel = t, this.fGetStatisticData = n, this.fLevelsUnlocked = x, this.fExportScene = i, this.fExportAllScenes = r
    }, G.initView = function() {
        var e = __m3.uiUtil.getNode(this.node, "ndTool"),
            t = __m3.uiUtil.getNode(this.node, "ndStatistic");
        e.setPosition(new __m1.Vec3(this.tViewSize.width / 2 + 200, 0, 0)), t.setPosition(new __m1.Vec3(-this.tViewSize.width / 2 - 200, 0, 0))
    }, G.initButton = function() {
        var e = {
                ZjtEQ: function(e, t) {
                    return e + t
                }
            },
            t = this,
            n = __m3.uiUtil.getNode(this.node, "ndTool");
        if (__m3.uiUtil.addButtonEvent(n, "btnShow", function() {
                t._bShowTool = !t._bShowTool, n.setPosition(t._bShowTool ? new __m1.Vec3(t.tViewSize.width / 2, 0, 0) : new __m1.Vec3(t.tViewSize.width / 2 + 200, 0, 0)), t._bShowTool && t.updateListView()
            }), __m3.uiUtil.addButtonEvent(n, "btnSelectLevel", function() {
                var e = Number(__m3.uiUtil.getNode(n, "EditBox").getComponent(__m1.EditBox).string);
                e <= 0 ? console.error("无效的关卡编号") : t.fSelectLevel(e)
            }), __m3.uiUtil.addButtonEvent(n, "btnFinishLevel", function() {
                t.fFinishLevel()
            }), null != __m1.sys && __m1.sys.isBrowser && !__m6.EDITOR) {
            var x = __m1.instantiate(__m3.uiUtil.getNode(n, "btnFinishLevel"));
            x.name = "btnExportScene", x.parent = n, x.setPosition(-106.999, -691, 0), __m3.uiUtil.setLabelText(x, "Label", "导出场景 JPG"), this._exportSceneButtons.push(x), __m3.uiUtil.addButtonEvent(n, "btnExportScene", function() {
                null == t.fExportScene || t.fExportScene()
            });
            var i = __m1.instantiate(__m3.uiUtil.getNode(n, "btnFinishLevel"));
            i.name = "btnExportAllScenes", i.parent = n, i.setPosition(-106.999, -753, 0), __m3.uiUtil.setLabelText(i, "Label", "导出全部场景"), this._exportSceneButtons.push(i), __m3.uiUtil.addButtonEvent(n, "btnExportAllScenes", function() {
                null == t.fExportAllScenes || t.fExportAllScenes()
            })
        }
        this.initBatchButtons(n), this.initAdFailureToggle(n), this.initAutoGameSpeedButtons(n), this.initWeakNetworkToggle(n), __m3.uiUtil.addButtonEvent(n, "btnStartTest", function() {
            __m4.simulateGame().then(function(e) {
                var t = e.part1Open - (__m8.PART1_TOTAL_COUNT - __m8.PART1_AD_COUNT),
                    n = e.part2Open - (__m8.PART2_TOTAL_COUNT - __m8.PART2_AD_COUNT),
                    x = "共需解锁 " + (t + n) + " 个（Part2 " + n + " 个，Part1 " + t + " 个）";
                e.won ? console.warn("simulateGame 通关，" + x, e) : console.warn("simulateGame 停止，" + x, e)
            })["catch"](function(e) {
                console.error("simulateGame 执行异常", e)
            })
        }), __m3.uiUtil.addButtonEvent(n, "btnStartTestFast", function() {
            var t, n = __m4.getRequiredUnlocksFast(),
                x = "共需解锁 " + (n.part1UnlockCount + n.part2UnlockCount) + " 个（Part2 " + n.part2UnlockCount + " 个，Part1 " + n.part1UnlockCount + " 个）";
            n.won ? (console.warn(e.ZjtEQ("快速模拟通关，", x), n), __m5.GameApp.Layer.toast("有通关路径")) : n.searchIncomplete ? (console.warn("快速模拟结果不确定：" + (null != (t = n.reason) ? t : "搜索未完成") + "，" + x, n), __m5.GameApp.Layer.toast("验证未完成，请稍后重试")) : (console.warn("快速模拟确认无通关路径，" + x, n), __m5.GameApp.Layer.toast("无通关路径"))
        });
        var r = __m3.uiUtil.getNode(this.node, "ndStatistic");
        __m3.uiUtil.addButtonEvent(r, "btnShow", function() {
            if (t._bShowStatistic = !t._bShowStatistic, r.setPosition(t._bShowStatistic ? new __m1.Vec3(-t.tViewSize.width / 2, 0, 0) : new __m1.Vec3(-t.tViewSize.width / 2 - 200, 0, 0)), t._bShowStatistic) {
                var e = t.fGetStatisticData();
                t.updateStatisticData(e)
            }
        });
        var a = __m3.uiUtil.getNode(this.node, "ndNoAd");
        this.initNoAdUnlockButton(a);
        var o = !0;
        __m3.uiUtil.addButtonEvent(a, "btnChange", function() {
            o = !o, __m3.uiUtil.setNodeVisible(a, "EditBox", o), __m3.uiUtil.setNodeVisible(a, "btnStart", o), __m3.uiUtil.setNodeVisible(a, "btnUnlockAllLevels", o);
            var e = o ? ">" : "<";
            __m3.uiUtil.setLabelText(a, "btnChange/Label", e)
        }), __m3.uiUtil.addButtonEvent(a, "btnStart", function() {
            var e = Number(__m3.uiUtil.getNode(a, "EditBox").getComponent(__m1.EditBox).string);
            e <= 0 ? console.error("无效的关卡编号") : t.fSelectLevel(e)
        })
    }, G.initAutoGameSpeedButtons = function(e) {
        for (var t, n = this, i = __m3.uiUtil.getNode(e, "btnStartTest"), r = __m0.createForOfIteratorHelperLoose([1, 2, 4].entries()); !(t = r()).done;) ! function() {
            var x = t.value,
                r = x[0],
                a = x[1],
                o = __m1.instantiate(i);
            o.name = "btnAutoGameSpeed" + a, o.parent = e, o.active = !1, o.setPosition(i.position.x + 60 * (r - 1), i.position.y + 54, 0), o.getComponent(__m1.UITransform).setContentSize(56, 38);
            var c = __m3.uiUtil.getNode(o, "Label");
            c.getComponent(__m1.UITransform).width = 54, c.getComponent(__m1.Label).fontSize = 18, __m3.uiUtil.setLabelText(o, "Label", a + "倍速"), n._autoGameSpeedButtons.push(o), __m3.uiUtil.addButtonEvent(e, o.name, function() {
                __m4.setAutoGameSpeed(a), n.refreshAutoGameSpeedButtons()
            })
        }();
        this.refreshAutoGameSpeedButtons()
    }, G.refreshAutoGameSpeedButtons = function() {
        var e = __m4.getAutoGameSpeed();
        this._autoGameSpeedButtons.forEach(function(t, n) {
            t.getComponent(__m1.Sprite).color = e === [1, 2, 4][n] ? new __m1.Color(145, 221, 165) : __m1.Color.WHITE
        })
    }, G.initAdFailureToggle = function(e) {
        this.createTestToggle(e, "toggleAdFailure", "模拟广告失败", 110, function() {
            return __m10.userData.simulateAdFailure
        }, function(e) {
            __m10.userData.simulateAdFailure = e
        })
    }, G.initWeakNetworkToggle = function(e) {
        this.createTestToggle(e, "toggleWeakNetwork", "弱网模式", 60, function() {
            return __m11.weakNetwork.enabled
        }, function(e) {
            __m11.weakNetwork.setEnabled(e) || __m5.GameApp.Layer.toast("弱网设置保存失败，请重试")
        })
    }, G.createTestToggle = function(e, t, n, x, i, r) {
        if (__m5.GameApp.config.game.config.isTest) {
            var a = new __m1.Node(t);
            a.layer = e.layer, a.parent = e, a.active = !0, a.setPosition(-100, x, 0), a.addComponent(__m1.UITransform).setContentSize(190, 40);
            var o = a.addComponent(__m1.Toggle);
            o.isChecked = i();
            var c = __m1.instantiate(__m3.uiUtil.getNode(e, "btnFinishLevel/Label"));
            c.parent = a, c.setPosition(15, 0, 0), c.getComponent(__m1.UITransform).width = 150, c.getComponent(__m1.Label).fontSize = 22, __m3.uiUtil.setLabelText(a, "Label", n);
            var u = new __m1.Node("check");
            u.layer = a.layer, u.parent = a, u.setPosition(-78, 0, 0);
            var f = u.addComponent(__m1.Graphics),
                d = function() {
                    f.clear(), f.strokeColor = __m1.Color.WHITE, f.lineWidth = 2, f.rect(-12, -12, 24, 24), f.stroke(), o.isChecked && (f.moveTo(-8, 0), f.lineTo(-2, -6), f.lineTo(8, 7), f.stroke())
                };
            a.on("toggle", function() {
                r(o.isChecked), o.isChecked = i(), d()
            }, this), d()
        }
    }, G.initNoAdUnlockButton = function(e) {
        var t = this,
            n = __m1.instantiate(__m3.uiUtil.getNode(this.node, "ndTool/btnFinishLevel"));
        n.name = "btnUnlockAllLevels", n.parent = e, n.active = !0, n.setPosition(-50, -75, 0), n.getComponent(__m1.UITransform).width = 180, __m3.uiUtil.getNode(n, "Label").getComponent(__m1.UITransform).width = 180, __m3.uiUtil.setLabelText(n, "Label", "一键解锁所有关卡"), __m3.uiUtil.addButtonEvent(e, "btnUnlockAllLevels", function() {
            return t.unlockAllLevels()
        })
    }, r = {
        WfsmW: "解锁失败，请重试"
    }, a = __m0.asyncToGenerator(function() {
        var e, t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!__m5.GameApp.config.game.config.noAds) return [3, 8];
                    if (!this._bBatchRunning) return [3, 1];
                    return __m5.GameApp.Layer.toast("正在解锁关卡中..."), [3, 8];
                case 1:
                    if (e = __m9.gameModel.nMaxLevel, !(!Number.isInteger(e) || e <= 0)) return [3, 2];
                    return __m5.GameApp.Layer.toast("关卡配置未加载"), [3, 8];
                case 2:
                    this._bBatchRunning = !0, n.label = 3;
                case 3:
                    return n.trys.push([3, 6, 7, 8]), [4, __m9.gameModel.requestStartLevel(e, !0, {
                        waitMessage: "正在解锁全部关卡"
                    })];
                case 4:
                    if (n.sent() !== __m9.EGameLevelStartResult.Success) return [2, void __m5.GameApp.Layer.toast("开始关卡失败，请重试")];
                    return [4, __m9.gameModel.requestCompleteLevel(!0, 1200)];
                case 5:
                    if (!n.sent()) return [2, void __m5.GameApp.Layer.toast(r.WfsmW)];
                    return __m5.GameApp.Layer.toast("所有关卡已解锁"), null == (t = this.fLevelsUnlocked) || t.call(this), [3, 8];
                case 6:
                    return x = n.sent(), console.error("[GMLayer] 一键解锁所有关卡失败", x), __m5.GameApp.Layer.toast("解锁失败，请重试"), [3, 8];
                case 7:
                    return this._bBatchRunning = !1, [7];
                case 8:
                    return [2]
            }
        })
    }), G.unlockAllLevels = function() {
        return a.apply(this, arguments)
    }, G.initBatchButtons = function(e) {
        var t = this,
            n = __m3.uiUtil.getNode(e, "btnFinishLevel"),
            x = __m3.uiUtil.getNode(e, "EditBox");
        if (n && x) {
            var i = __m1.instantiate(n);
            i.name = "btnUnlockAll", i.parent = e, i.setPosition(-106.999, 300, 0), __m3.uiUtil.setLabelText(i, "Label", "一键解锁"), __m3.uiUtil.addButtonEvent(e, "btnUnlockAll", function() {
                var e = __m9.gameModel.nMaxLevel;
                e <= 0 ? (console.error("[GMLayer] 一键解锁失败：nMaxLevel 未初始化"), __m5.GameApp.Layer.toast("关卡配置未加载")) : t.batchPlayLevels(e, "一键解锁")
            });
            var r = __m1.instantiate(x);
            r.name = "ebPlayToLevel", r.parent = e, r.setPosition(-104.938, 238, 0);
            var a = r.getComponent(__m1.EditBox);
            a.string = "", a.placeholder = "目标关卡(可超配表)";
            var o = __m1.instantiate(n);
            o.name = "btnPlayToLevel", o.parent = e, o.setPosition(-106.999, 176, 0), __m3.uiUtil.setLabelText(o, "Label", "打通到N关"), __m3.uiUtil.addButtonEvent(e, "btnPlayToLevel", function() {
                var e = Number(a.string);
                !Number.isInteger(e) || e <= 0 ? (console.error("[GMLayer] 无效的目标关卡编号"), __m5.GameApp.Layer.toast("无效的目标关卡编号")) : t.batchPlayLevels(e, "打通到N关")
            })
        } else console.error("[GMLayer] 批量通关按钮初始化失败：缺少克隆模板节点")
    }, G.batchPlayLevels = (_ = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (void 0 === t && (t = "批量通关"), !this._bBatchRunning) return [3, 1];
                    return __m5.GameApp.Layer.toast("正在批量通关中..."), [3, 11];
                case 1:
                    if (!(e < (x = __m9.gameModel.getCurLevel()))) return [3, 2];
                    return __m5.GameApp.Layer.toast("当前进度已到第 " + x + " 关，无需通关"), [3, 11];
                case 2:
                    this._bBatchRunning = !0, console.warn("[GMLayer] " + t + "开始：第 " + x + " 关 -> 第 " + e + " 关"), i = x - 1, n.label = 3;
                case 3:
                    n.trys.push([3, , 9, 10]), r = x, n.label = 4;
                case 4:
                    if (!(r <= e)) return [3, 8];
                    return [4, __m9.gameModel.requestStartLevel(r, !0, {
                        waitMessage: "正在解锁第 " + r + " 关"
                    })];
                case 5:
                    if ((a = n.sent()) != __m9.EGameLevelStartResult.Success) return console.error("[GMLayer] " + t + "开始关卡失败，level=" + r, a), __m5.GameApp.Layer.toast("第 " + r + " 关开始失败"), [3, 8];
                    return [4, __m9.gameModel.requestCompleteLevel(!0, 1)];
                case 6:
                    if (!n.sent()) return console.error("[GMLayer] " + t + "完成关卡失败，level=" + r), __m5.GameApp.Layer.toast("第 " + r + " 关完成失败"), [3, 8];
                    i = r, console.warn("[GMLayer] " + t + "进度：" + r + "/" + e), n.label = 7;
                case 7:
                    return r++, [3, 4];
                case 8:
                    return [3, 10];
                case 9:
                    return this._bBatchRunning = !1, [7];
                case 10:
                    i >= e ? (console.warn("[GMLayer] " + t + "完成：已打通前 " + e + " 关"), __m5.GameApp.Layer.toast("已打通前 " + e + " 关")) : (console.warn("[GMLayer] " + t + "中断：已打通到第 " + i + " 关"), __m5.GameApp.Layer.toast("通关中断，已打通到第 " + i + " 关")), this.updateListView(), n.label = 11;
                case 11:
                    return [2]
            }
        })
    }), function(e, t) {
        return _.apply(this, arguments)
    }), G.initListView = function() {
        var e = this,
            t = __m3.uiUtil.getNode(this.node, "ndTool/ndListView").getComponent(__m7.MListView);
        t.addItemInitListener(function(t, n) {
            __m3.uiUtil.addButtonEvent(t, null, function() {
                e.fSelectLevel(t.key + 1)
            })
        }), t.addItemUpdateListener(function(e, t) {
            __m3.uiUtil.setLabelText(e, "ndItem/labLevel", "关卡" + (t + 1))
        })
    }, G.updateListView = function() {
        var e = __m3.uiUtil.getNode(this.node, "ndTool/ndListView").getComponent(__m7.MListView),
            t = __m9.gameModel.nMaxLevel;
        e.setItemKeysAuto(t), e.fillItems()
    }, G.updateStatisticData = function(e) {
        if (e) {
            var t = __m3.uiUtil.getNode(this.node, "ndStatistic");
            __m3.uiUtil.setLabelText(t, "labLevel/labCount", e.nLevel.toString()), __m3.uiUtil.setLabelText(t, "labTime/labCount", e.strTime), __m3.uiUtil.setLabelText(t, "labProp/labCount", e.nProp.toString()), __m3.uiUtil.setLabelText(t, "labProp1/labCount", e.nProp1.toString()), __m3.uiUtil.setLabelText(t, "labProp2/labCount", e.nProp2.toString()), __m3.uiUtil.setLabelText(t, U.gBdXz, e.nProp3.toString())
        } else console.error("tData is null")
    }, F
}(__m2.BaseComp)) || U), void 0
