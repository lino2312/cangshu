// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Part1Item';
import * as __m3 from './GameConfig';
import * as __m4 from './UIUtil';
import * as __m5 from './GameApp';
import * as __m6 from './GameModel';
let __exp_Part1ItemMgr;
export {
    __exp_Part1ItemMgr as Part1ItemMgr
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Part1ItemMgr":
            __exp_Part1ItemMgr = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c;
void 0, __export("Part1ItemMgr", function() {
    function e() {
        this._tItems = [], this._gameLayer = void 0, this._tData = null, this._nCurOrderIndex = -1, this._nCurPartCount = __m3.PART1_TOTAL_COUNT - __m3.PART1_AD_COUNT, this.bWaitNextOrder = !1, this.bFirstPlayHint3 = !0
    }
    var n = e.prototype;
    return n.init = function(e) {
        this._gameLayer = e
    }, n.startGame = function(e, t) {
        t && (this._nCurPartCount = t.opened), this.bFirstPlayHint3 = !0;
        for (var n = 1; n <= __m3.PART1_TOTAL_COUNT; n++) {
            var r = __m4.uiUtil.getNode(this._gameLayer.node, "ndAdapterUI/ndPart1/Part1Item_" + n),
                o = r.getComponent(__m2.Part1Item) || r.addComponent(__m2.Part1Item);
            this._tItems.push(o)
        }
        this._tData = e;
        for (var c = 0; c < this._tItems.length; c++) {
            var u = this._tItems[c];
            if (u.init(c, this), t) {
                var f = t.items[c];
                u.nType = f.type, u.nTotalCount = f.total, u.nCurCount_1 = u.nCurCount_2 = f.count, __m4.uiUtil.setNodeVisible(u.node, "ndInfo", u.bOpen && -1 !== f.type), -1 !== f.type && u.flushUpdateInfo()
            } else u.bOpen && (u.initData(this._tData[c], c + 1), this._nCurOrderIndex = c + 1)
        }
        t && (this._nCurOrderIndex = t.next, this.bFirstPlayHint3 = !1)
    }, n.matchesProgress = function(e) {
        return e.opened === this.partCount && e.next === this._nCurOrderIndex && e.items.length === this._tItems.length && this._tItems.every(function(t, n) {
            var x = e.items[n];
            return x.type === t.nType && x.total === t.nTotalCount && x.count === t.nCurCount_1
        })
    }, n.getProgress = function() {
        return this.bWaitNextOrder || this.existOrderTransition() || this._tItems.some(function(e) {
            return e.nCurCount_1 !== e.nCurCount_2 || -1 !== e.nType && e.nCurCount_2 >= e.nTotalCount
        }) ? null : {
            opened: this.partCount,
            next: this._nCurOrderIndex,
            items: this._tItems.map(function(e) {
                return {
                    type: e.nType,
                    total: e.nTotalCount,
                    count: e.nCurCount_1
                }
            })
        }
    }, n.getHintType = function() {
        for (var e = [], t = 0; t < this._tItems.length; t++) {
            var n = this._tItems[t]; - 1 != n.nType && n.nCurCount_2 < n.nTotalCount && e.push(n.nType)
        }
        return e
    }, n.getFlyDest = function(e) {
        for (var t = null, n = 0; n < this._tItems.length; n++) {
            var x = this._tItems[n];
            x.nType == e && x.nCurCount_2 < x.nTotalCount && (null == t || x.nCurCount_2 > t.nCurCount_2) && (t = x)
        }
        return t ? (t.nCurCount_2++, t.updateFillButton(), t) : null
    }, n.flyFinish = function(e, t) {
        for (var n, x = this, i = 0; i < this._tItems.length; i++)
            if (n = function() {
                    var n = x._tItems[i];
                    if (!n.isFinish() && n.nType == e && n.nIndex == t) return n.flyFinish(), n.nCurCount_1 == n.nTotalCount && (x.bWaitNextOrder = !0, __m5.GameApp.timer.scheduleOnce(function() {
                        x.nextOrder(n)
                    }, .15)), {
                        v: void 0
                    }
                }()) return n.v
    }, n.nextOrder = function(e, t) {
        var n = this;
        return void 0 === t && (t = !0), 0 == e.nIndex && 1 == __m6.gameModel.getCurLevel() && this._gameLayer.closeGuide(), this._nCurOrderIndex >= this._tData.length ? (e.noneOrder(!0), this.bWaitNextOrder = !1, !1) : (e.nextOrder(this._tData[this._nCurOrderIndex], this._nCurOrderIndex + 1, function(e) {
            n._gameLayer.notifyPart2NextOrder(e), n.bWaitNextOrder = !1
        }, t), this._nCurOrderIndex++, !0)
    }, n.checkGameWin = function() {
        for (var e = 0; e < this._tItems.length; e++)
            if (-1 != this._tItems[e].nType) return !1;
        this._gameLayer.gameWin()
    }, n.existOrderTransition = function() {
        return this._tItems.some(function(e) {
            return e.bOrderTransitioning
        })
    }, n.unlock = function() {
        this._nCurPartCount++, this._gameLayer.tProp[0]++;
        for (var e = 0; e < this._tItems.length; e++) {
            var t = this._tItems[e];
            if (!t.bOpen) {
                t.unlock();
                break
            }
        }
    }, n.clear = function() {
        this.bWaitNextOrder = !1;
        for (var e = 0; e < this._tItems.length; e++) this._tItems[e].clear();
        this._tData = null, this._nCurOrderIndex = -1, this._nCurPartCount = __m3.PART1_TOTAL_COUNT - __m3.PART1_AD_COUNT, this._tItems = [], __m5.GameApp.timer.unscheduleAllCallbacks()
    }, n.destroy = function() {}, __m0.createClass(e, [{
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
    }]), e
}()), void 0
