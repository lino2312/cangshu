// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameConfig';
import * as __m3 from './ConfigLoader';
import * as __m4 from './GameLayer';
import * as __m5 from './GameApp';
import * as __m6 from './GameUIConfig';
import * as __m7 from './PolygonHitUtil';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _ts_values as x
} from './_swc_runtime';
let __exp_canWinFast, __exp_canWinGame, __exp_getAutoGameSpeed, __exp_getRequiredUnlocksFast, __exp_getRequiredUnlocksForLayout, __exp_setAutoGameSpeed, __exp_simulateGame;
export {
    __exp_canWinFast as canWinFast, __exp_canWinGame as canWinGame, __exp_getAutoGameSpeed as getAutoGameSpeed, __exp_getRequiredUnlocksFast as getRequiredUnlocksFast, __exp_getRequiredUnlocksForLayout as getRequiredUnlocksForLayout, __exp_setAutoGameSpeed as setAutoGameSpeed, __exp_simulateGame as simulateGame
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "canWinFast":
            __exp_canWinFast = v;
            break;
        case "canWinGame":
            __exp_canWinGame = v;
            break;
        case "getAutoGameSpeed":
            __exp_getAutoGameSpeed = v;
            break;
        case "getRequiredUnlocksFast":
            __exp_getRequiredUnlocksFast = v;
            break;
        case "getRequiredUnlocksForLayout":
            __exp_getRequiredUnlocksForLayout = v;
            break;
        case "setAutoGameSpeed":
            __exp_setAutoGameSpeed = v;
            break;
        case "simulateGame":
            __exp_simulateGame = v;
            break;
    }
    return v;
}
var t, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k = {
    PWpcw: function(e, t) {
        return e == t
    }
};
var T = {
    YgZgB: function(e, t, n, x, i, r, a, s) {
        return e(t, n, x, i, r, a, s)
    },
    FdRtQ: function(e, t) {
        return e < t
    }
};
__export({
    canWinFast: function(e, t, n) {
        var x, i;
        return void 0 === n && (n = {}), null != (x = null == (i = j(e, t, n, !1)) ? void 0 : i.won) && x
    },
    canWinGame: function(e) {
        return U.apply(this, arguments)
    },
    getAutoGameSpeed: function() {
        return L
    },
    getRequiredUnlocksFast: function(e) {
        void 0 === e && (e = {});
        var t, n, x, r, a, o, c, u = null != (t = e.gameLayer) ? t : eu(),
            f = null != (n = null == u || null == (x = u.part1ItemMgr) ? void 0 : x.partCount) ? n : A,
            d = null != (r = null == u || null == (a = u.part2ItemMgr) ? void 0 : a.partCount) ? r : P,
            h = null != (o = e.levelConfig) ? o : __m3.getLevelConfig(),
            v = null == u || null == (c = u.part3ItemMgr) ? void 0 : c.tItems;
        O && (O.gameLayer !== u || O.levelConfig !== h || !v || v.length !== O.items.length || v.some(function(e, t) {
            return e !== O.items[t]
        })) && (O = null);
        var p = u && h ? function(e, t) {
            var n = O;
            if (!n || n.gameLayer !== e || n.levelConfig !== t || e.eGameState !== __m2.EGameState.Playing || e.part1ItemMgr.partCount !== n.planning.part1Open || e.part2ItemMgr.partCount < n.planning.part2Open || eo(e)) return null;
            var x = e.part3ItemMgr.tItems;
            if (x.length !== n.items.length || x.some(function(e, x) {
                    var i, r, a;
                    return e !== n.items[x] || !(null != (i = e.node) && i.isValid) || !e.ndImg || e.eState !== __m2.EItemState.Normal || (null == (r = e.data) ? void 0 : r.id) !== (null == (a = t.content[e.nIndex]) ? void 0 : a.id)
                })) return null;
            var i = $(e, t.order);
            if (!i || !n.planning.startingSnapshot || V(i) !== V(n.planning.startingSnapshot)) return null;
            try {
                return G(x, t.order, i, e.part2ItemMgr.partCount, n.planning.itemPath) ? {
                    won: !0,
                    part1Open: n.planning.part1Open,
                    part2Open: e.part2ItemMgr.partCount,
                    part1UnlockCount: 0,
                    part2UnlockCount: 0,
                    reason: "已重新校验此前找到的通关路径",
                    searchIncomplete: !1
                } : null
            } catch (e) {
                return console.warn("快速模拟路径重新校验失败", e), null
            }
        }(u, h) : null;
        if (p) return p;
        var g = j(f, d, __m0.extends({}, e, {
            gameLayer: u,
            levelConfig: h
        }), !0);
        if (g) {
            var y = u && h ? $(u, h.order) : null;
            return g.won && u && h && y && (O = {
                gameLayer: u,
                levelConfig: h,
                items: u.part3ItemMgr.tItems.slice(),
                planning: g,
                sourceSnapshot: y
            }), {
                won: g.won,
                part1Open: g.part1Open,
                part2Open: g.part2Open,
                part1UnlockCount: g.part1UnlockCount,
                part2UnlockCount: g.part2UnlockCount,
                reason: g.reason,
                searchIncomplete: g.searchIncomplete
            }
        }
        return {
            won: !1,
            part1Open: f,
            part2Open: d,
            part1UnlockCount: 0,
            part2UnlockCount: 0,
            reason: "当前游戏状态无法进行快速模拟",
            searchIncomplete: !0
        }
    },
    getRequiredUnlocksForLayout: function(e, t) {
        if (!e.length || !t.length) return {
            won: !1,
            part1Open: A,
            part2Open: P,
            part1UnlockCount: 0,
            part2UnlockCount: 0,
            reason: "当前关卡没有订单或物品"
        };
        try {
            var n = J(t, e, A, P, void 0, !0);
            return n.itemPath, __m0.objectWithoutPropertiesLoose(n, I)
        } catch (e) {
            return console.error("编辑器快速模拟失败", e), {
                won: !1,
                part1Open: A,
                part2Open: P,
                part1UnlockCount: 0,
                part2UnlockCount: 0,
                reason: "物品几何数据计算失败"
            }
        }
    },
    setAutoGameSpeed: function(e) {
        (1 === e || 2 === e || 4 === e) && (L = e)
    },
    simulateGame: N
});
var I = ["itemPath"];
void 0;
var A = __m2.PART1_TOTAL_COUNT - __m2.PART1_AD_COUNT,
    P = __m2.PART2_TOTAL_COUNT - __m2.PART2_AD_COUNT,
    C = 0,
    L = 1,
    E = 0,
    M = null,
    O = null;

function N(e) {
    return R.apply(this, arguments)
}

function R() {
    return (R = __m0.asyncToGenerator(function(e) {
        var t, r, a, o, c, u, v, p, y, _, S, w, k, T, I, N, R, B, U, G, z, W, q, J;
        return n._(this, function(K) {
            switch (K.label) {
                case 0:
                    if (void 0 === e && (e = {}), a = A, o = P, null == (c = null != (t = e.gameLayer) ? t : eu()) || !c.isValid) return [2, {
                        won: !1,
                        state: __m2.EGameState.Fail,
                        moves: 0,
                        part1Open: a,
                        part2Open: o,
                        levelContentCount: 0,
                        reason: "当前场景中没有有效的 GameLayer"
                    }];
                    if (null == (u = null != (r = e.levelConfig) ? r : __m3.getLevelConfig()) || !u.order || !u.content) return [2, {
                        won: !1,
                        state: __m2.EGameState.Fail,
                        moves: 0,
                        part1Open: a,
                        part2Open: o,
                        levelContentCount: 0,
                        reason: "当前关卡配置尚未加载"
                    }];
                    e.levelConfig && __m3.setLevelConfig(e.levelConfig), v = function(e, t) {
                        var n = O;
                        if (!n || n.gameLayer !== e || n.levelConfig !== t || e.eGameState !== __m2.EGameState.Playing || e.part3ItemMgr.tItems.length !== n.items.length || e.part3ItemMgr.tItems.some(function(e, t) {
                                return e !== n.items[t]
                            })) return null;
                        var x = $(e, t.order);
                        return x && V(x) === V(n.sourceSnapshot) ? n.planning : null
                    }(c, u), p = new Set(c.part3ItemMgr.tItems);
                    var Y = y = ++C;
                    if (null != __m1.director && __m1.director.tick) {
                        if (!M) {
                            var Z = M = __m1.director.tick;
                            __m1.director.tick = function(e) {
                                return Z.call(__m1.director, e * L)
                            }
                        }
                        E = Y
                    }
                    K.label = 1;
                case 1:
                    return K.trys.push([1, , 11, 12]), c.restartGame(), w = null != (_ = e.waitTimeoutMs) ? _ : 5e3, k = null != (S = e.maxMoves) ? S : u.content.length + 20, [4, ed(function() {
                        if (y !== C) return !0;
                        var e = c.part3ItemMgr.tItems;
                        return c.eGameState === __m2.EGameState.Playing && c.part1ItemMgr.partCount === a && c.part2ItemMgr.partCount === o && e.length === u.content.length && e.every(function(e) {
                            var t;
                            return !p.has(e) && !!e.ndImg && !(null == (t = e.node) || !t.isValid)
                        })
                    }, w)];
                case 2:
                    if (T = K.sent(), y !== C) return [2, ef(c, a, o, 0, u, "模拟已被新的 simulateGame 调用替换")];
                    if (!T) return [2, ef(c, a, o, 0, u, "Part3 物品资源在限定时间内没有全部加载完成")];
                    if (I = 0, N = [], (R = function(e, t, n) {
                            var x = t.part3ItemMgr.tItems;
                            if (null == e || !e.won || e.itemPath.length !== n.content.length || x.length !== n.content.length) return null;
                            var r = new Map(x.map(function(e) {
                                    return [e.nIndex, e]
                                })),
                                a = e.itemPath.map(function(e) {
                                    return r.get(e.nIndex)
                                });
                            return a.some(function(t, n) {
                                var x, i, r;
                                return !t || !(null != (x = t.node) && x.isValid) || !t.ndImg || t.nType !== e.itemPath[n].nType || (null == (i = t.data) ? void 0 : i.id) !== (null == (r = e.itemPath[n].data) ? void 0 : r.id)
                            }) ? null : __m0.extends({}, e, {
                                itemPath: a
                            })
                        }(v, c, u)) && console.log("[simulateGame] 沿用测试模式快速验证找到的通关路径"), !(null != (B = null != R ? R : j(a, o, __m0.extends({}, e, {
                            gameLayer: c,
                            levelConfig: u
                        }), !0)) && B.won && (B.part1UnlockCount > 0 || B.part2UnlockCount > 0))) return [3, 4];
                    for (; c.part2ItemMgr.partCount < B.part2Open;) c.part2ItemMgr.unlock();
                    for (; c.part1ItemMgr.partCount < B.part1Open;) c.part1ItemMgr.unlock();
                    return a = c.part1ItemMgr.partCount, o = c.part2ItemMgr.partCount, console.log("[simulateGame] 快速规划需要解锁 Part1，已解锁至 Part1=" + a + "，Part2=" + o), [4, eb(function() {
                        return c.eGameState !== __m2.EGameState.Playing || !eo(c)
                    }, c, w)];
                case 3:
                    if (U = K.sent(), y !== C) return [2, ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")];
                    if (!U) return [2, ef(c, a, o, I, u, "解锁后的状态链在 " + w + "ms 内没有结算：" + ec(c))];
                    return F(c, u, B) && (N = B.itemPath.slice()), [3, 5];
                case 4:
                    null != B && B.won && F(c, u, B) && (N = B.itemPath.slice()), K.label = 5;
                case 5:
                    z = new Set(c.part3ItemMgr.tItems), W = function() {
                        var t, x, r, f, v, p, m, g, _, S, k, T, A;
                        return n._(this, function(n) {
                            var P, L, E, M, O, R, B, U, F, G, V, W, q;
                            switch (n.label) {
                                case 0:
                                    if (y !== C) return [2, {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    }];
                                    if (c.part3ItemMgr.tItems.some(function(e) {
                                            return !z.has(e)
                                        })) return [2, {
                                        v: ef(c, a, o, I, u, "模拟过程中游戏棋盘被重新创建")
                                    }];
                                    if (c.eGameState === __m2.EGameState.Win || c.eGameState === __m2.EGameState.Fail || c.eGameState === __m2.EGameState.TimeOut) return [2, 0];
                                    if (!(!(r = null != (t = N.shift()) ? t : null) || (P = c, L = r, !(P.part3ItemMgr.bCanTouch && L && !(null == (E = L.node) || !E.isValid) && L.eState === __m2.EItemState.Normal && L.ndImg && P.part3ItemMgr.tItems.indexOf(L) >= 0) || P.part3ItemMgr.isCovered(L, L.getRect(), L.getSiblingIndex())))) return [3, 5];
                                    if (N = [], !(m = null != (f = p = j(a, o, __m0.extends({}, e, {
                                            gameLayer: c,
                                            levelConfig: u
                                        }), !1)) && f.searchIncomplete && a >= __m2.PART1_TOTAL_COUNT && o >= __m2.PART2_TOTAL_COUNT)) return [3, 2];
                                    return console.log("[simulateGame] 快速搜索达到上限，继续分帧搜索通关路径"), [4, function(e, t, n) {
                                        return H.apply(this, arguments)
                                    }(c, u, y)];
                                case 1:
                                    p = n.sent(), m = y !== C, n.label = 2;
                                case 2:
                                    if (m) return [2, {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    }];
                                    if (!p) return [2, {
                                        v: ef(c, a, o, I, u, "当前游戏状态无法生成可执行路径")
                                    }];
                                    if (p.won) return [3, 4];
                                    if (p.searchIncomplete && o >= __m2.PART2_TOTAL_COUNT && a >= __m2.PART1_TOTAL_COUNT) return [2, {
                                        v: ef(c, a, o, I, u, p.reason)
                                    }];
                                    if (!(g = (M = c).part2ItemMgr.partCount < __m2.PART2_TOTAL_COUNT ? (M.part2ItemMgr.unlock(), "Part2") : M.part1ItemMgr.partCount < __m2.PART1_TOTAL_COUNT ? (M.part1ItemMgr.unlock(), "Part1") : null)) {
                                        return _ = c.part3ItemMgr.tItems.length, [2, {
                                            v: ef(c, a, o, I, u, _ > 0 ? (U = (O = c).part3ItemMgr.tItems.length, G = (F = O.part3ItemMgr.tItems.filter(function(e) {
                                                var t;
                                                return (null == e || null == (t = e.node) ? void 0 : t.isValid) && e.eState !== __m2.EItemState.Fly && !!e.ndImg
                                            })).filter(function(e) {
                                                return !O.part3ItemMgr.isCovered(e, e.getRect(), e.getSiblingIndex())
                                            }), V = Array.from(new Set(G.map(function(e) {
                                                return e.nType
                                            }))).join(","), W = (null != (R = O.part1ItemMgr._tItems) ? R : []).filter(function(e) {
                                                return e.bOpen && -1 !== e.nType
                                            }).map(function(e) {
                                                return e.nType + ":" + e.nCurCount_2 + "/" + e.nTotalCount
                                            }).join(","), q = (null != (B = O.part2ItemMgr._tItems) ? B : []).filter(function(e) {
                                                return !(null == e || !e.bOpen) && (void 0 !== e.strID ? "" !== e.strID : -1 !== e.nType)
                                            }).length, "没有可安全点击的 Part3 物品，模拟停止（剩余 " + U + "，有效 " + F.length + "，几何可点击 " + G.length + " [" + (V || "无") + "]，Part1 [" + (W || "无") + "]，Part2 占用 " + q + "/" + O.part2ItemMgr.partCount + "）") : "没有可继续执行的点击")
                                        }]
                                    }
                                    return a = c.part1ItemMgr.partCount, o = c.part2ItemMgr.partCount, console.log("[simulateGame] 当前槽位无通关路径，自动解锁 " + g + " 槽位，Part1=" + a + "，Part2=" + o), [4, eb(function() {
                                        return c.eGameState !== __m2.EGameState.Playing || !eo(c)
                                    }, c, w)];
                                case 3:
                                    return S = n.sent(), [2, y !== C ? {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    } : S ? 1 : {
                                        v: ef(c, a, o, I, u, "解锁后的状态链在 " + w + "ms 内没有结算：" + ec(c))
                                    }];
                                case 4:
                                    if (!(r = null != (v = (N = p.itemPath).shift()) ? v : null)) return [2, {
                                        v: ef(c, a, o, I, u, "规划已完成，但真实游戏尚未进入胜利状态")
                                    }];
                                    n.label = 5;
                                case 5:
                                    return [4, function(e, t, n) {
                                        return D.apply(this, arguments)
                                    }(c, r, w)];
                                case 6:
                                    if (k = n.sent(), y !== C) return [2, {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    }];
                                    if (!k || null == (x = r.node) || !x.isValid || 0 > c.part3ItemMgr.tItems.indexOf(r)) return [2, (N = [], 1)];
                                    return r.fly(), I++, [4, ed(function() {
                                        return c.eGameState !== __m2.EGameState.Playing || 0 > c.part3ItemMgr.tItems.indexOf(r)
                                    }, w)];
                                case 7:
                                    if (T = n.sent(), y !== C) return [2, {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    }];
                                    if (!T) return [2, {
                                        v: ef(c, a, o, I, u, "点击没有触发游戏状态变化")
                                    }];
                                    if (c.eGameState !== __m2.EGameState.Playing) return [3, 9];
                                    return [4, eb(function() {
                                        return c.eGameState !== __m2.EGameState.Playing || !eo(c)
                                    }, c, w)];
                                case 8:
                                    if (A = n.sent(), y !== C) return [2, {
                                        v: ef(c, a, o, I, u, "模拟已被新的 simulateGame 调用替换")
                                    }];
                                    if (!A) return [2, {
                                        v: ef(c, a, o, I, u, "点击后的状态链在 " + w + "ms 内没有结算：" + ec(c))
                                    }];
                                    n.label = 9;
                                case 9:
                                    return [2]
                            }
                        })
                    }, K.label = 6;
                case 6:
                    if (!(q = I < k)) return [3, 8];
                    return J = 0, [5, x._(W())];
                case 7:
                    q = J !== (G = K.sent()), K.label = 8;
                case 8:
                    if (!q) return [3, 10];
                    if (1 !== G && G) return [2, G.v];
                    K.label = 9;
                case 9:
                    return [3, 6];
                case 10:
                    return [2, I >= k && c.eGameState === __m2.EGameState.Playing ? ef(c, a, o, I, u, "达到最大模拟步数 " + k) : ef(c, a, o, I, u)];
                case 11:
                    return E === y && (M && (__m1.director.tick = M), M = null, E = 0), [7];
                case 12:
                    return [2]
            }
        })
    })).apply(this, arguments)
}

function D() {
    return (D = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, a, o, f, l, d, h, b, v, p, m, g, y;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (i = {
                            bkmUR: function(e, t) {
                                return e !== t
                            }
                        }, d = null == (l = null == (f = null == (r = e.part3ItemMgr) ? void 0 : r.ndContent) || null == (a = f.parent) ? void 0 : a.getComponent(__m1.ScrollView)) ? void 0 : l.view, h = null == f ? void 0 : f.getComponent(__m1.UITransform), !(f && l && d && h && null != t && null != (o = t.node) && o.isValid) || null === (b = B(t, d)) || 300 >= Math.abs(b) || (v = h.width - d.width) <= 0) return [2, !0];
                    return p = f.position.x - b, m = -d.anchorPoint.x * d.width + h.anchorPoint.x * h.width, g = Math.max(0, Math.min(1, (m - p) / v)), y = b > 0 ? 1 : -1, l.stopAutoScroll(), l.scrollToPercentHorizontal(g, .25, !1), [4, ed(function() {
                        var e, n, x, r, a, o, c, u, l = B(t, d);
                        return i.bkmUR(null, l) && 300 >= Math.abs(l) || (e = f, n = h, x = d, r = y, o = (a = e.position.x - n.anchorPoint.x * n.width) + n.width, u = (c = -x.anchorPoint.x * x.width) + x.width, r < 0 ? 1 >= Math.abs(a - c) : 1 >= Math.abs(o - u))
                    }, Math.min(x, 1e3))];
                case 1:
                    return [2, (n.sent(), l.stopAutoScroll(), !0)]
            }
        })
    })).apply(this, arguments)
}

function B(e, t) {
    if (null == e || null == (n = e.node) || !n.isValid || !t) return null;
    var n, x = t.convertToNodeSpaceAR(e.node.worldPosition),
        i = (.5 - t.anchorPoint.x) * t.width;
    return x.x - i
}

function U() {
    return (U = __m0.asyncToGenerator(function(e) {
        return n._(this, function(t) {
            switch (t.label) {
                case 0:
                    return void 0 === e && (e = {}), [4, N(e)];
                case 1:
                    return [2, t.sent().won]
            }
        })
    })).apply(this, arguments)
}

function F(e, t, n) {
    var x = e.part3ItemMgr.tItems,
        i = $(e, t.order);
    if (!i || !n.startingSnapshot || x.length !== n.itemPath.length || V(i) !== V(n.startingSnapshot)) return !1;
    try {
        return G(x, t.order, i, e.part2ItemMgr.partCount, n.itemPath)
    } catch (e) {
        return console.warn("自动游戏路径校验失败", e), !1
    }
}

function G(e, t, n, x, a) {
    for (var o, c = ee(e), u = c.map(function() {
            return !0
        }), f = {
            alive: u,
            covered: c.map(function(e, t) {
                return en(t, c, u)
            }),
            active: n.active.map(function(e) {
                return __m0.extends({}, e)
            }),
            buffer: n.buffer.slice(),
            nextOrderIndex: n.nextOrderIndex
        }, l = new Map(e.map(function(e, t) {
            return [e, t]
        })), d = __m0.createForOfIteratorHelperLoose(a); !(o = d()).done;) {
        var h = o.value,
            b = l.get(h);
        if (void 0 === b || !f.alive[b] || f.covered[b] || !c[b].isSpecial && !ea(c[b].type, f.active) && f.buffer.length + 1 >= x) return !1;
        X(b, c, f, t)
    }
    return f.alive.every(function(e) {
        return !e
    }) && Y(f, t)
}

function V(e) {
    return JSON.stringify({
        active: e.active.map(function(e) {
            return {
                type: e.type,
                total: e.total,
                delivered: e.delivered
            }
        }),
        buffer: e.buffer,
        nextOrderIndex: e.nextOrderIndex
    })
}

function j(e, t, n, x) {
    if (!Number.isInteger(e) || e < 1 || e > __m2.PART1_TOTAL_COUNT || !Number.isInteger(t) || t < 1 || t > __m2.PART2_TOTAL_COUNT) return null;
    var i, r, a, o, c = null != (i = n.levelConfig) ? i : __m3.getLevelConfig();
    if (null == c || !c.order || null == (r = c.content) || !r.length) return null;
    var u = null != (a = n.gameLayer) ? a : eu();
    if (null == u || !u.isValid || u.eGameState !== __m2.EGameState.Playing || null == (o = u.part3ItemMgr) || !o.tItems || eo(u)) return null;
    var f = u.part3ItemMgr.tItems.slice();
    if (f.some(function(e) {
            var t, n, x = c.content[e.nIndex];
            return !(null != e && e.ndImg && null != (t = e.node) && t.isValid && e.eState === __m2.EItemState.Normal && x && (null == (n = e.data) ? void 0 : n.id) === x.id)
        })) return null;
    try {
        var v = f.length < c.content.length || u.part1ItemMgr.partCount !== A,
            p = v ? $(u, c.order) : void 0;
        if (v && !p) return null;
        var g = p ? u.part1ItemMgr.partCount : e,
            y = p ? u.part2ItemMgr.partCount : t;
        return p && (g < 1 || g > __m2.PART1_TOTAL_COUNT || y < 1 || y > __m2.PART2_TOTAL_COUNT) ? null : T.YgZgB(J, f, c.order, g, y, p, x, {
            maxStates: q(n.maxSearchStates, z),
            timeLimitMs: q(n.searchTimeLimitMs, W)
        })
    } catch (e) {
        return console.warn("canWinFast 几何计算失败", e), null
    }
}

function H() {
    return (H = __m0.asyncToGenerator(function(e, t, x) {
        var r, a, o, c, u, f, d, h, b, v, p, m;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (o = e.part3ItemMgr.tItems.slice(), !(c = $(e, t.order))) return [2, null];
                    return d = {
                        alive: f = (u = ee(o)).map(function() {
                            return !0
                        }),
                        covered: u.map(function(e, t) {
                            return en(t, u, f)
                        }),
                        active: c.active.map(function(e) {
                            return __m0.extends({}, e)
                        }),
                        buffer: c.buffer.slice(),
                        nextOrderIndex: c.nextOrderIndex
                    }, h = {
                        maxStates: 25e4,
                        timeLimitMs: 6e4
                    }, [4, function(e, t, n, x, i, r) {
                        return K.apply(this, arguments)
                    }(u, d, t.order, e.part2ItemMgr.partCount, h, function() {
                        return x !== C || e.eGameState !== __m2.EGameState.Playing
                    })];
                case 1:
                    if ((b = n.sent()).cancelled) return [2, null];
                    return v = e.part1ItemMgr.partCount, p = e.part2ItemMgr.partCount, m = "time" === b.limitReason ? h.timeLimitMs + "ms 耗时上限" : h.maxStates + " 个状态上限", [2, {
                        won: !!b.itemIndexes,
                        part1Open: v,
                        part2Open: p,
                        part1UnlockCount: 0,
                        part2UnlockCount: 0,
                        itemPath: null != (r = null == (a = b.itemIndexes) ? void 0 : a.map(function(e) {
                            return o[e]
                        })) ? r : [],
                        reason: b.limitReached ? "深入搜索达到 " + m + "（已搜索 " + b.visitedStates + " 个状态，耗时 " + b.elapsedMs + "ms），结果不确定" : void 0,
                        searchIncomplete: b.limitReached
                    }]
            }
        })
    })).apply(this, arguments)
}
var z = 5e4,
    W = 250;

function q(e, t) {
    return "number" != typeof e || !Number.isFinite(e) || e <= 0 ? t : Math.max(1, Math.floor(e))
}

function J(e, t, n, x, r, a, o) {
    void 0 === a && (a = !1), void 0 === o && (o = {
        maxStates: z,
        timeLimitMs: W
    });
    for (var c = n, u = x, f = function(e, t, i, r) {
            return void 0 === t && (t = []), void 0 === r && (r = !1), {
                won: e,
                part1Open: n,
                part2Open: x,
                part1UnlockCount: n - c,
                part2UnlockCount: x - u,
                itemPath: t,
                reason: i,
                searchIncomplete: r
            }
        }, l = ee(e), b = l.map(function() {
            return !0
        }), v = {
            alive: b,
            covered: l.map(function(e, t) {
                return en(t, l, b)
            }),
            active: r ? r.active.map(function(e) {
                return __m0.extends({}, e)
            }) : t.slice(0, n).map(function(e, t) {
                return {
                    orderIndex: t,
                    type: e.type,
                    total: e.count,
                    delivered: 0
                }
            }),
            buffer: r ? r.buffer.slice() : [],
            nextOrderIndex: r ? r.nextOrderIndex : n
        }, p = 0;;) {
        var m = function(e, t, n, x, i) {
            var r, a = new Set,
                o = new Map,
                c = [],
                u = 0,
                f = Date.now(),
                l = f + i.timeLimitMs;
            return {
                itemIndexes: ! function t(f) {
                    if (Y(f, n)) {
                        if (f.alive.every(function(e) {
                                return !e
                            })) return !0;
                        if (e.some(function(e, t) {
                                return f.alive[t] && !e.isSpecial
                            })) return !1
                    }
                    if (++u > i.maxStates) return r = "states", !1;
                    if (0 == (63 & u) && Date.now() >= l) return r = "time", !1;
                    var d = Q(f);
                    if (a.has(d)) return !1;
                    for (var h = 0, b = et(e, f, n, x, o); h < b.length; h++) {
                        var v = b[h],
                            p = Z(f);
                        if (X(v, e, p, n), c.push(v), t(p)) return !0;
                        if (c.pop(), r) break
                    }
                    return a.add(d), !1
                }(Z(t)) ? null : c.slice(),
                limitReached: !!r,
                limitReason: r,
                visitedStates: u,
                elapsedMs: Date.now() - f
            }
        }(l, v, t, x, o);
        if (m.itemIndexes) {
            var g = p > 0 ? "有 " + p + " 种较少槽位配置搜索达到上限；当前解锁数已找到通关路径，但不保证是最少值" : void 0,
                y = f(!0, m.itemIndexes.map(function(t) {
                    return e[t]
                }), g);
            return y.startingSnapshot = {
                active: v.active.map(function(e) {
                    return __m0.extends({}, e)
                }),
                buffer: v.buffer.slice(),
                nextOrderIndex: v.nextOrderIndex
            }, y
        }
        if (m.limitReached) {
            if (a && x < __m2.PART2_TOTAL_COUNT) {
                p++, x++;
                continue
            }
            if (a && n < __m2.PART1_TOTAL_COUNT) {
                p++, n++, ei(v, t);
                continue
            }
            return f(!1, [], "路径搜索达到 " + ("time" === m.limitReason ? o.timeLimitMs + "ms 耗时上限" : o.maxStates + " 个状态上限") + "（已搜索 " + m.visitedStates + " 个状态，耗时 " + m.elapsedMs + "ms），结果不确定", !0)
        }
        if (!a) return f(!1);
        if (x < __m2.PART2_TOTAL_COUNT) x++;
        else {
            if (!(n < __m2.PART1_TOTAL_COUNT)) return f(!1);
            n++, ei(v, t)
        }
    }
}

function K() {
    return (K = __m0.asyncToGenerator(function(e, t, i, r, a, o) {
        var c, u, f, l, d, h, b, v, p, m, g, y;
        return n._(this, function(_) {
            switch (_.label) {
                case 0:
                    u = new Set, f = new Map, l = [{
                        state: Z(t),
                        next: 0
                    }], d = [], b = (h = Date.now()) + 12, v = 0, p = function(e, t, n) {
                        return void 0 === n && (n = !1), {
                            itemIndexes: e,
                            limitReached: !!t,
                            limitReason: t,
                            visitedStates: v,
                            elapsedMs: Date.now() - h,
                            cancelled: n
                        }
                    }, m = function() {
                        l.pop(), l.length && d.pop()
                    }, g = function() {
                        var t, x, c, g, y;
                        return n._(this, function(n) {
                            switch (n.label) {
                                case 0:
                                    if ((t = l[l.length - 1]).candidates) return [3, 4];
                                    if (Y(t.state, i)) {
                                        if (t.state.alive.every(function(e) {
                                                return !e
                                            })) return [2, {
                                            v: p(d.slice())
                                        }];
                                        if (e.some(function(e, n) {
                                                return t.state.alive[n] && !e.isSpecial
                                            })) return [2, (m(), 0)]
                                    }
                                    if (++v > a.maxStates) return [2, {
                                        v: p(null, "states")
                                    }];
                                    if (0 != (15 & v)) return [3, 3];
                                    if (o()) return [2, {
                                        v: p(null, void 0, !0)
                                    }];
                                    if ((x = Date.now()) - h >= a.timeLimitMs) return [2, {
                                        v: p(null, "time")
                                    }];
                                    if (!(c = x >= b)) return [3, 2];
                                    return [4, el(0)];
                                case 1:
                                    n.sent(), b = Date.now() + 12, c = o(), n.label = 2;
                                case 2:
                                    if (c) return [2, {
                                        v: p(null, void 0, !0)
                                    }];
                                    n.label = 3;
                                case 3:
                                    if (t.signature = Q(t.state), u.has(t.signature)) return [2, (m(), 0)];
                                    t.candidates = et(e, t.state, i, r, f), n.label = 4;
                                case 4:
                                    if (t.next >= t.candidates.length) return [2, (u.add(t.signature), m(), 0)];
                                    return X(g = t.candidates[t.next++], e, y = Z(t.state), i), d.push(g), l.push({
                                        state: y,
                                        next: 0
                                    }), [2]
                            }
                        })
                    }, _.label = 1;
                case 1:
                    if (!l.length) return [3, 4];
                    return y = 0, [5, x._(g())];
                case 2:
                    if (y !== (c = _.sent()) && c) return [2, c.v];
                    _.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    return [2, p(null)]
            }
        })
    })).apply(this, arguments)
}

function Y(e, t) {
    return e.nextOrderIndex >= t.length && 0 === e.buffer.length && e.active.every(function(e) {
        return -1 === e.type
    })
}

function Z(e) {
    return {
        alive: e.alive.slice(),
        covered: e.covered.slice(),
        active: e.active.map(function(e) {
            return __m0.extends({}, e)
        }),
        buffer: e.buffer.slice(),
        nextOrderIndex: e.nextOrderIndex
    }
}

function X(e, t, n, x) {
    n.alive[e] = !1;
    for (var i, a = __m0.createForOfIteratorHelperLoose(t[e].affectedItems); !(i = a()).done;) {
        var o = i.value;
        n.alive[o] && (n.covered[o] = en(o, t, n.alive))
    }
    if (!t[e].isSpecial) {
        var c = t[e].type,
            u = ea(c, n.active);
        u ? ex(u, n, x) : n.buffer.push(c)
    }
}

function Q(e) {
    for (var t = [], n = 0; n < e.alive.length; n += 32) {
        for (var x = 0, i = 0; T.FdRtQ(i, 32) && n + i < e.alive.length; i++) e.alive[n + i] && (x = (x | 1 << i) >>> 0);
        t.push(x.toString(36))
    }
    var r = e.active.map(function(e) {
            return e.type + ":" + e.total + ":" + e.delivered
        }).join(","),
        a = e.buffer.slice().sort(function(e, t) {
            return e - t
        }).join(",");
    return t.join(".") + ";" + r + ";" + a + ";" + e.nextOrderIndex
}

function $(e, t) {
    var n, x, i = null != (n = e.part1ItemMgr._tItems) ? n : [],
        r = null != (x = e.part2ItemMgr._tItems) ? x : [];
    if (eo(e) || i.some(function(e) {
            return e.bOpen && e.nCurCount_1 < e.nCurCount_2
        })) return null;
    var a = i.filter(function(e) {
            return e.bOpen
        }).map(function(e, t) {
            var n = Math.max(0, Number(e.nTotalCount) || 0),
                x = Math.max(0, Math.min(n, Number(e.nCurCount_2) || 0));
            return {
                orderIndex: t,
                type: e.nType,
                total: n,
                delivered: x
            }
        }),
        o = 0 === t.length ? 0 : Number(e.part1ItemMgr._nCurOrderIndex);
    return !Number.isInteger(o) || o < 0 || o > t.length ? null : {
        active: a,
        buffer: r.filter(function(e) {
            return e.bOpen && -1 !== e.nType
        }).map(function(e) {
            return e.nType
        }),
        nextOrderIndex: o
    }
}

function ee(e) {
    for (var t = e.map(function(e) {
            return {
                item: e,
                type: e.nType,
                isSpecial: e.isSpecial,
                siblingIndex: e.getSiblingIndex(),
                blockers: [],
                affectedItems: [],
                lowerItems: [],
                coverageCache: new Map
            }
        }), n = e.map(function(e) {
            return e.getRect()
        }), x = 0; x < t.length; x++)
        for (var i = t[x].item, r = n[x], a = 0; a < t.length; a++)
            if (!(x === a || t[a].siblingIndex < t[x].siblingIndex)) {
                var o = t[a].item;
                null != r && r.intersects(n[a]) && __m7.PolygonHitUtil.isPolygonContact(i.ndImg, o.ndImg, .01) && (t[x].blockers.push(a), t[a].affectedItems.push(x), __m7.PolygonHitUtil.getContactOverlapPercent(i.ndImg, [o.ndImg]) >= .05 && t[a].lowerItems.push(x))
            } return t
}

function et(e, t, n, x, i) {
    for (var a = new Set(t.active.filter(function(e) {
            return -1 !== e.type && e.delivered < e.total
        }).map(function(e) {
            return e.type
        })), o = new Set(t.buffer), c = [], u = 0; u < e.length; u++)
        if (t.alive[u] && !t.covered[u])
            if (e[u].isSpecial) c.push({
                index: u,
                score: 2e6
            });
            else {
                var f = e[u].type,
                    l = a.has(f);
                if (l || !(t.buffer.length + 1 >= x)) {
                    var d = 0;
                    if (l) {
                        d += 1e6;
                        var h = function(e, t) {
                            var n;
                            return null != (n = t.find(function(t) {
                                return t.type === e && t.delivered < t.total
                            })) ? n : null
                        }(f, t.active);
                        d += h ? h.total - h.delivered : 0
                    } else d += o.has(f) ? -500 : 0, d += 100 * !!a.has(f), d += function(e, t, n, x) {
                        var i = n + ":" + e,
                            r = x.get(i);
                        if (void 0 !== r) return r;
                        var a = t.findIndex(function(t, x) {
                                return x >= n && t.type === e
                            }),
                            o = a < 0 ? -1e3 : Math.max(0, 300 - 5 * (a - n));
                        return x.set(i, o), o
                    }(f, n, t.nextOrderIndex, i);
                    for (var b, v = 0, p = __m0.createForOfIteratorHelperLoose(e[u].lowerItems); !(b = p()).done;) {
                        var m = b.value;
                        t.alive[m] && v++
                    }
                    d += 100 * v, d += .001 * e[u].siblingIndex, c.push({
                        index: u,
                        score: d
                    })
                }
            } return c.sort(function(e, t) {
        return t.score - e.score || e.index - t.index
    }), c.map(function(e) {
        return e.index
    })
}

function en(e, t, n) {
    for (var x, i = t[e], a = [], o = __m0.createForOfIteratorHelperLoose(i.blockers); !(x = o()).done;) {
        var c = x.value;
        n[c] && a.push(c)
    }
    var u = a.join(","),
        f = i.coverageCache.get(u);
    if (void 0 !== f) return f;
    var l = a.map(function(e) {
        return t[e].item.ndImg
    });
    if (0 === l.length) return i.coverageCache.set(u, !1), !1;
    var d = __m7.PolygonHitUtil.getContactOverlapPercent(i.item.ndImg, l) >= .045;
    return i.coverageCache.set(u, d), d
}

function ex(e, t, n) {
    if (e.delivered++, !(e.delivered < e.total)) {
        var x = n[t.nextOrderIndex++];
        if (!x) return e.orderIndex = -1, e.type = -1, e.total = 0, void(e.delivered = 0);
        e.orderIndex = t.nextOrderIndex - 1, e.type = x.type, e.total = x.count, e.delivered = 0, er(e, t, n)
    }
}

function ei(e, t) {
    var n = t[e.nextOrderIndex++],
        x = n ? {
            orderIndex: e.nextOrderIndex - 1,
            type: n.type,
            total: n.count,
            delivered: 0
        } : {
            orderIndex: -1,
            type: -1,
            total: 0,
            delivered: 0
        };
    e.active.push(x), er(x, e, t)
}

function er(e, t, n) {
    for (var x = 0; x < t.buffer.length;)
        if (t.buffer[x] === e.type) {
            t.buffer.splice(x, 1);
            var i = ea(e.type, t.active);
            if (!i) {
                t.buffer.push(e.type);
                break
            }
            ex(i, t, n)
        } else x++
}

function ea(e, t) {
    for (var n, x = null, i = __m0.createForOfIteratorHelperLoose(t); !(n = i()).done;) {
        var a = n.value;
        a.type !== e || a.delivered >= a.total || (!x || a.delivered > x.delivered) && (x = a)
    }
    return x
}

function es(e) {
    return !(k.PWpcw(null, e) || !e.bOpen || !e.strID || -1 !== e.nType && function(e) {
        if (null == e || null == (t = e.node) || !t.isValid) return !0;
        var t, n = e.node.getChildByName("ndInfo"),
            x = null == n ? void 0 : n.getChildByName("img");
        return !x || x.active
    }(e))
}

function eo(e) {
    if (e.part1ItemMgr.bWaitNextOrder || e.part1ItemMgr.existOrderTransition() || e.part2ItemMgr.existFly() || e.part3ItemMgr.existFly() || !e.part3ItemMgr.bCanTouch) return !0;
    var t, n, x = null != (t = e.part1ItemMgr._tItems) ? t : [];
    return !!x.some(function(e) {
        return e.bOpen && e.nCurCount_1 < e.nCurCount_2
    }) || !!x.some(function(e) {
        return e.bOpen && e.nTotalCount > 0 && -1 !== e.nType && e.nCurCount_1 >= e.nTotalCount
    }) || !!(null != (n = e.part2ItemMgr._tItems) ? n : []).some(function(e) {
        return es(e)
    }) || !!e._bCheckFail
}

function ec(e) {
    var t, n, x = [];
    e.part1ItemMgr.bWaitNextOrder && x.push("等待触发下一订单"), e.part1ItemMgr.existOrderTransition() && x.push("订单动画/回调未完成"), e.part2ItemMgr.existFly() && x.push("Part2 正在飞行"), e.part3ItemMgr.existFly() && x.push("Part3 正在飞行"), e.part3ItemMgr.bCanTouch || x.push("Part3 触摸仍被锁定");
    var i = (null != (t = e.part1ItemMgr._tItems) ? t : []).filter(function(e) {
        return e.bOpen && e.nCurCount_1 < e.nCurCount_2
    }).length;
    i > 0 && x.push(i + " 个 Part1 槽位等待物品到达");
    var r = (null != (n = e.part2ItemMgr._tItems) ? n : []).filter(function(e) {
        return es(e)
    }).length;
    return r > 0 && x.push(r + " 个 Part2 槽位等待资源"), e._bCheckFail && x.push("等待失败状态复核"), x.join("，") || "未发现已知的异步状态"
}

function eu() {
    var e, t = null == (e = __m5.GameApp.Layer) ? void 0 : e.get(__m6.ViewName.GameLayer);
    return null != t && t.isValid ? t.getComponent(__m4.GameLayer) : null
}

function ef(e, t, n, x, i, r) {
    return {
        won: e.eGameState === __m2.EGameState.Win,
        state: e.eGameState,
        moves: x,
        part1Open: t,
        part2Open: n,
        levelContentCount: i.content.length,
        reason: r
    }
}

function el(e) {
    return new Promise(function(t) {
        return setTimeout(t, e)
    })
}

function ed(e, t) {
    return eh.apply(this, arguments)
}

function eh() {
    return (eh = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    x = Date.now(), n.label = 1;
                case 1:
                    if (!(Date.now() - x <= t)) return [3, 4];
                    if (e()) return [2, !0];
                    return [4, el(40)];
                case 2:
                    n.sent(), n.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    return [2, e()]
            }
        })
    })).apply(this, arguments)
}

function eb(e, t, n) {
    return ev.apply(this, arguments)
}

function ev() {
    return (ev = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    i = ep(t), r = Date.now(), n.label = 1;
                case 1:
                    if (!(Date.now() - r <= x)) return [3, 4];
                    if (e()) return [2, !0];
                    return (a = ep(t)) !== i && (i = a, r = Date.now()), [4, el(40)];
                case 2:
                    n.sent(), n.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    return [2, e()]
            }
        })
    })).apply(this, arguments)
}

function ep(e) {
    var t, n, x = null != (t = e.part1ItemMgr._tItems) ? t : [],
        i = null != (n = e.part2ItemMgr._tItems) ? n : [];
    return [e.eGameState, +!!e.part1ItemMgr.bWaitNextOrder, +!!e.part1ItemMgr.existOrderTransition(), +!!e.part3ItemMgr.bCanTouch, e.part3ItemMgr.tItems.length, +!!e._bCheckFail, x.map(function(e) {
        return e.nType + ":" + e.nCurCount_1 + ":" + e.nCurCount_2 + ":" + e.nTotalCount
    }).join("|"), i.map(function(e) {
        var t;
        return (null != (t = e.strID) ? t : "") + ":" + e.nType + ":" + e.eState
    }).join("|")].join(";")
}
void 0
