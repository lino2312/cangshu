// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
let __exp_AudioEffect;
export {
    __exp_AudioEffect as AudioEffect
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AudioEffect":
            __exp_AudioEffect = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c;
var u;
void 0, __export("AudioEffect", (0, __m1._decorator.ccclass)("AudioEffect")(u = function(e) {
    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).effects = new Map, t._progress = 0, t._loadVersion = 0, t.bPlaying = !1, t._fStartCallback = void 0, t._fEndCallback = void 0, t
    }
    __m0.inheritsLoose(x, e);
    var i = x.prototype;
    return i.load = function(e, t, n) {
        var x = this;
        if (e) {
            var i = ++this._loadVersion;
            this.bPlaying = !0, this.effects.get(e) ? (this.clip = this.effects.get(e), this.play(), n && n()) : __m2.GameApp.res.load(__m2.GameApp.config.game.audio.bundle, e, __m1.AudioClip, function(t, r) {
                if (i === x._loadVersion && __m1.isValid(x, !0)) {
                    if (t) return x.bPlaying = !1, void console.error("AudioEffect.load: load AudioClip error", e, t);
                    x.effects.set(e, r), x.clip = r, x.play(), n && n()
                }
            })
        }
    }, i.stop = function() {
        ++this._loadVersion, this.bPlaying = !1, e.prototype.stop.call(this)
    }, i.onEnable = function() {
        this.node.on(__m1.AudioSource.EventType.STARTED, this.onAudioStarted, this), this.node.on(__m1.AudioSource.EventType.ENDED, this.onAudioEnded, this)
    }, i.onDisable = function() {
        this.node.off(__m1.AudioSource.EventType.STARTED, this.onAudioStarted, this), this.node.off(__m1.AudioSource.EventType.ENDED, this.onAudioEnded, this)
    }, i.setStartCallbackFunc = function(e) {
        this._fStartCallback = e
    }, i.onAudioStarted = function() {
        this._fStartCallback && this._fStartCallback()
    }, i.setEndCallbackFunc = function(e) {
        this._fEndCallback = e
    }, i.onAudioEnded = function() {
        this.bPlaying = !1, this._fEndCallback && this._fEndCallback()
    }, i.releaseAll = function() {
        for (var e in this.effects) __m2.GameApp.res.release(e);
        this.effects.clear()
    }, i.release = function(e) {
        this.effects.has(e) && (this.effects["delete"](e), __m2.GameApp.res.release(e, __m2.GameApp.config.game.audio.bundle))
    }, __m0.createClass(x, [{
        key: "progress",
        get: function() {
            return this.duration > 0 && (this._progress = this.currentTime / this.duration), this._progress
        },
        set: function(e) {
            this._progress = e, this.currentTime = e * this.duration
        }
    }]), x
}(__m1.AudioSource)) || u), void 0
