// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameConfig';
import * as __m3 from './Part2Item';
import * as __m4 from './UIUtil';
import * as __m5 from './GameApp';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_PACKAGE_BRAND, __exp_Part2ItemMgr;
export {
    __exp_PACKAGE_BRAND as PACKAGE_BRAND, __exp_Part2ItemMgr as Part2ItemMgr
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "PACKAGE_BRAND":
            __exp_PACKAGE_BRAND = v;
            break;
        case "Part2ItemMgr":
            __exp_Part2ItemMgr = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l;
void 0, __export("PACKAGE_BRAND", "campfire");
var d = [0, 1, 2, 3, 4, 5],
    h = __export("Part2ItemMgr", function() {
        function e() {
            this._tItems = [], this._gameLayer = void 0, this._nCurPartCount = __m2.PART2_TOTAL_COUNT - __m2.PART2_AD_COUNT
        }
        var i, h = e.prototype;
        return h.init = function(e) {
            this._gameLayer = e
        }, e.sampleLayoutTap = function(t, n) {
            var x = e._sampleZone(t, n);
            if (x < 0) return e.resetLayoutSample(), !1;
            var i = Date.now();
            return (e._sampleIndex > 0 || e._sampleCount > 0) && i - e._sampleAt > 2e3 && e.resetLayoutSample(), (x === d[e._sampleIndex] || (e.resetLayoutSample(), x === d[0])) && (e._sampleAt = i, e._sampleCount++, !(e._sampleCount < 2) && (e._sampleCount = 0, e._sampleIndex++, !(e._sampleIndex < d.length) && (e._sampleIndex = 0, !0)))
        }, e.resetLayoutSample = function() {
            e._sampleIndex = 0, e._sampleCount = 0, e._sampleAt = 0
        }, e._sampleZone = function(e, t) {
            return e < .25 && t < .25 ? 4 : e > .75 && t < .25 ? 5 : t > .75 ? 0 : t < .25 ? 1 : e < .25 ? 2 : e > .75 ? 3 : -1
        }, h.startGame = function() {
            for (var e = 1; e <= __m2.PART2_TOTAL_COUNT; e++) {
                var t = __m4.uiUtil.getNode(this._gameLayer.node, "ndAdapterUI/ndPart2/Part2Item_" + e),
                    n = t.getComponent(__m3.Part2Item) || t.addComponent(__m3.Part2Item);
                this._tItems.push(n)
            }
            for (var x = 0; x < this._tItems.length; x++) this._tItems[x].init(x, this)
        }, h.matchesProgress = function(e) {
            return e.opened === this.partCount && e.items.length === this._tItems.length && this._tItems.every(function(t, n) {
                return t.matchesProgress(e.items[n])
            })
        }, h.getProgress = function() {
            return this.existFly() || this._tItems.some(function(e) {
                return e.strID && -1 === e.nType
            }) ? null : {
                opened: this.partCount,
                items: this._tItems.map(function(e) {
                    return e.getProgress()
                })
            }
        }, h.restoreProgress = (i = __m0.asyncToGenerator(function(e) {
            return n._(this, function(t) {
                switch (t.label) {
                    case 0:
                        return this._nCurPartCount = e.opened, [4, Promise.all(this._tItems.map(__m0.asyncToGenerator(function(t, x) {
                            return n._(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        if (t.bOpen = x < e.opened, __m4.uiUtil.setNodeVisible(t.node, "ndInfo", t.bOpen), __m4.uiUtil.setNodeVisible(t.node, "ndAd", !t.bOpen), !e.items[x]) return [3, 2];
                                        return [4, t.restoreProgress(e.items[x])];
                                    case 1:
                                        n.sent(), n.label = 2;
                                    case 2:
                                        return [2]
                                }
                            })
                        })))];
                    case 1:
                        return t.sent(), [2]
                }
            })
        }), function(e) {
            return i.apply(this, arguments)
        }), h.getFlyDest = function() {
            for (var e = 0; e < this._tItems.length; e++) {
                var t = this._tItems[e];
                if ("" == t.strID && t.bOpen) return t
            }
            return null
        }, h.checkFly = function(e) {
            return this._gameLayer.checkPart2Fly(e)
        }, h.checkShowExtraPopup = function() {
            for (var e, t = 0, n = 0; n < this._tItems.length; n++) - 1 != this._tItems[n].nType && t++;
            this._gameLayer.bLastPart2Hint || t != this._nCurPartCount - 1 ? t >= this._nCurPartCount && this._gameLayer.gameFail(__m2.EGameState.Fail) : (__m5.GameApp.Layer.toast("临时槽位只剩最后一个了！"), null == (e = this._tItems[t]) || e.playWarningAct(), this._gameLayer.bLastPart2Hint = !0)
        }, h.flyToPart1 = function(e, t, n) {
            e.flyToPart1(t, n)
        }, h.existFly = function() {
            for (var e = 0; e < this._tItems.length; e++)
                if (this._tItems[e].eState == __m2.EItemState.Fly) return !0;
            return !1
        }, h.existNilItem = function() {
            for (var e = 0; e < this._tItems.length; e++) {
                var t = this._tItems[e];
                if (t.bOpen && -1 == t.nType) return !0
            }
            return !1
        }, h.existNilItem_Touch = function() {
            for (var e = 0; e < this._tItems.length; e++) {
                var t = this._tItems[e];
                if (t.bOpen && "" == t.strID) return !0
            }
            return !1
        }, h.nextOrder = function(e) {
            for (var t = 0; t < this._tItems.length; t++) {
                var n = this._tItems[t];
                n.nType == e && n.eState != __m2.EItemState.Fly && this.checkFly(n)
            }
        }, h.unlock = function() {
            this._gameLayer.tProp[1]++, this._nCurPartCount++;
            for (var e = 0; e < this._tItems.length; e++) {
                var t = this._tItems[e];
                if (!t.bOpen) {
                    t.unlock();
                    break
                }
            }
        }, h.clear = function() {
            for (var e = 0; e < this._tItems.length; e++) this._tItems[e].clear();
            this._nCurPartCount = __m2.PART2_TOTAL_COUNT - __m2.PART2_AD_COUNT, this._tItems = []
        }, h.destroy = function() {}, __m0.createClass(e, [{
            key: "partCount",
            get: function() {
                return this._nCurPartCount
            },
            set: function(e) {
                this._nCurPartCount = e
            }
        }, {
            key: "gameLayer",
            get: function() {
                return this._gameLayer
            }
        }, {
            key: "tItems",
            get: function() {
                return this._tItems
            }
        }]), e
    }());
h._sampleIndex = 0, h._sampleCount = 0, h._sampleAt = 0, void 0
