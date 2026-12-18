// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
let __exp_AudioMusic;
export {
    __exp_AudioMusic as AudioMusic
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AudioMusic":
            __exp_AudioMusic = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c;
var u;
void 0, __export("AudioMusic", (0, __m1._decorator.ccclass)("AudioMusic")(u = function(e) {
    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).onComplete = null, t._progress = 0, t._url = null, t._playRequested = !1, t._loadVersion = 0, t._loadingUrl = null, t._loadCallbacks = [], t
    }
    __m0.inheritsLoose(x, e);
    var i = x.prototype;
    return i.onLoad = function() {
        this.playOnAwake = !1, e.prototype.onLoad.call(this), this.node.on(__m1.AudioSource.EventType.ENDED, this.onAudioEnded, this)
    }, i.onDestroy = function() {
        __m1.isValid(this.node, !0) && this.node.off(__m1.AudioSource.EventType.ENDED, this.onAudioEnded, this), e.prototype.onDestroy.call(this)
    }, i.load = function(e, t) {
        var n = this;
        if (e)
            if (this._playRequested = !0, this._loadingUrl !== e) {
                var x = ++this._loadVersion;
                if (this._loadingUrl = null, this._loadCallbacks = [], this._url === e && this.clip) return this.enabled = !0, this.play(), void(t && t());
                this._loadingUrl = e, t && this._loadCallbacks.push(t), __m2.GameApp.res.load(__m2.GameApp.config.game.audio.bundle, e, __m1.AudioClip, function(t, i) {
                    if (x === n._loadVersion && __m1.isValid(n, !0)) {
                        n._loadingUrl = null;
                        var r = n._loadCallbacks;
                        n._loadCallbacks = [], !t && i ? (n.playPrepare(e, i), r.forEach(function(e) {
                            return e()
                        })) : console.error("加载音乐失败:", t)
                    }
                })
            } else t && this._loadCallbacks.push(t)
    }, i.play = function() {
        this._playRequested = !0, e.prototype.play.call(this)
    }, i.pause = function() {
        this._playRequested = !1, e.prototype.pause.call(this)
    }, i.stop = function() {
        ++this._loadVersion, this._loadingUrl = null, this._loadCallbacks = [], this._playRequested = !1, this._progress = 0;
        var t = this._url;
        this._url = null, e.prototype.stop.call(this), this.clip = null, t && __m2.GameApp.res.release(t, __m2.GameApp.config.game.audio.bundle)
    }, i.playPrepare = function(t, n) {
        var x, i = this._url;
        e.prototype.stop.call(this), this.clip = null, this._progress = 0, i && i !== t && __m2.GameApp.res.release(i, __m2.GameApp.config.game.audio.bundle), this._url = t, this.enabled = !0, this.clip = n, this._playRequested && null != (x = __m2.GameApp.audio) && x.switchMusic && this.play()
    }, i.onAudioEnded = function() {
        this.loop || !this.clip || this.loading || (this.stop(), this.enabled = !1, this.onComplete && this.onComplete())
    }, i.release = function() {
        this.stop()
    }, __m0.createClass(x, [{
        key: "loading",
        get: function() {
            return null !== this._loadingUrl
        }
    }, {
        key: "preparing",
        get: function() {
            return null !== this.clip && null === this._player
        }
    }, {
        key: "playRequested",
        get: function() {
            return this._playRequested
        }
    }, {
        key: "progress",
        get: function() {
            return this.duration > 0 && (this._progress = this.currentTime / this.duration), this._progress
        },
        set: function(e) {
            this._progress = e, this.currentTime = e * this.duration
        }
    }]), x
}(__m1.AudioSource)) || u), void 0
