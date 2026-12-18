// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './StringUtil';
let __exp_TimerManager, __exp_Timer;
export {
    __exp_TimerManager as TimerManager, __exp_Timer as Timer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TimerManager":
            __exp_TimerManager = v;
            break;
        case "Timer":
            __exp_Timer = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a;
void 0, __export("TimerManager", function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).times = {}, t.date_s = new Date, t.date_s_start = new Date, t.polymeric_s = 0, t.date_c = new Date, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.update = function(e) {
        for (var t in this.times) {
            var n = this.times[t];
            n.timer.update(e) && n.object[n.field] > 0 && (n.object[n.field]--, 0 == n.object[n.field] ? this.onTimerComplete(n) : n.onSecond && n.onSecond.call(n.object))
        }
    }, x.onTimerComplete = function(e) {
        e.onComplete && e.onComplete.call(e.object), e.event && this.node.dispatchEvent(e.event), delete this.times[e.id]
    }, x.register = function(e, t, n, x) {
        var i = new o;
        i.step = 1;
        var r = {};
        return r.id = __m2.StringUtil.guid(), r.timer = i, r.object = e, r.field = t, r.onSecond = n, r.onComplete = x, this.times[r.id] = r, r.id
    }, x.unRegister = function(e) {
        this.times[e] && delete this.times[e]
    }, x.setServerTime = function(e) {
        this.polymeric_s = Date.now(), this.date_s_start.setTime(e)
    }, x.getServerTime = function() {
        return this.date_s_start.getTime() + Date.now() - this.polymeric_s
    }, x.getServerDate = function() {
        return this.date_s.setTime(this.getServerTime()), this.date_s
    }, x.getClientTime = function() {
        return Date.now()
    }, x.getClientDate = function() {
        return this.date_c.setTime(this.getClientTime()), this.date_c
    }, x.getTime = function() {
        return __m1.game.totalTime
    }, x.save = function() {
        for (var e in this.times) this.times[e].startTime = this.getTime()
    }, x.load = function() {
        for (var e in this.times) {
            var t = Math.floor((this.getTime() - (this.times[e].startTime || this.getTime())) / 1e3),
                n = this.times[e];
            n.object[n.field] = n.object[n.field] - t, n.object[n.field] <= 0 ? (n.object[n.field] = 0, this.onTimerComplete(n)) : this.times[e].startTime = null
        }
    }, n
}(__m1.Component));
var o = __export("Timer", function() {
    function e(e) {
        void 0 === e && (e = 0), this.callback = null, this._elapsedTime = 0, this._step = -1, this.step = e
    }
    var t = e.prototype;
    return t.update = function(e) {
        var t;
        return !(this.step <= 0) && (this._elapsedTime += e, this._elapsedTime >= this._step && (this._elapsedTime -= this._step, null == (t = this.callback) || t.call(this), !0))
    }, t.reset = function() {
        this._elapsedTime = 0
    }, t.stop = function() {
        this._elapsedTime = 0, this.step = -1
    }, __m0.createClass(e, [{
        key: "elapsedTime",
        get: function() {
            return this._elapsedTime
        }
    }, {
        key: "step",
        get: function() {
            return this._step
        },
        set: function(e) {
            this._step = e, this._elapsedTime = 0
        }
    }, {
        key: "progress",
        get: function() {
            return this._elapsedTime / this._step
        }
    }]), e
}());
void 0
