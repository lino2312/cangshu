// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './SoundConfig';
let __exp_Pagination;
export {
    __exp_Pagination as Pagination
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Pagination":
            __exp_Pagination = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
var f, l = {
    aGSVS: function(e, t, n) {
        return e(t, n)
    }
};
void 0;
var d = __m1._decorator.ccclass;
__export("Pagination", d("Pagination")(f = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).previous = void 0, t.next = void 0, t.current = void 0, t.total = void 0, t.onTurn = void 0, t.turnSound = __m3.Sound.clickButton, t
    }
    l.aGSVS(__m0.inheritsLoose, n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        this.initView()
    }, x.bind = function(e, t) {
        void 0 === t && (t = __m3.Sound.clickButton), this.initView(), this.onTurn = e, this.turnSound = t
    }, x.setPage = function(e, t, n) {
        void 0 === n && (n = !1), this.initView(), this.current.string = t > 0 ? String(e + 1) : "0", this.total.string = String(t);
        for (var x = 0, r = [
                [this.previous, t > 0 && e > 0],
                [this.next, t > 0 && e < t - 1]
            ]; x < r.length; x++) {
            var a = r[x],
                o = a[0],
                c = a[1];
            o.interactable = c && !n, o.node.getComponent(__m1.UIOpacity).opacity = c ? 255 : 165
        }
    }, x.initView = function() {
        if (!this.previous) {
            this.previous = this.node.getChildByName("Previous").getComponent(__m1.Button), this.next = this.node.getChildByName("Next").getComponent(__m1.Button);
            var e = this.node.getChildByName("Page");
            this.current = e.getChildByName("Current").getComponent(__m1.Label), this.total = e.getChildByName("Total").getComponent(__m1.Label), this.previous.node.on(__m1.Button.EventType.CLICK, this.turnPrevious, this), this.next.node.on(__m1.Button.EventType.CLICK, this.turnNext, this)
        }
    }, x.turnPrevious = function() {
        this.turn(this.previous, -1)
    }, x.turnNext = function() {
        this.turn(this.next, 1)
    }, x.turn = function(e, t) {
        e.interactable && this.onTurn && (this.turnSound && __m2.GameApp.audio.playEffect(this.turnSound), this.onTurn(t))
    }, x.onDestroy = function() {
        var e, t;
        null == (e = this.previous) || null == (e = e.node) || e.off(__m1.Button.EventType.CLICK, this.turnPrevious, this), null == (t = this.next) || null == (t = t.node) || t.off(__m1.Button.EventType.CLICK, this.turnNext, this), this.onTurn = null
    }, n
}(__m1.Component)) || f), void 0
