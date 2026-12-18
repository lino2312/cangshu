// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './AudioMusic';
import * as __m4 from './AudioEffect';
let __exp_AudioManager;
export {
    __exp_AudioManager as AudioManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AudioManager":
            __exp_AudioManager = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
void 0;
var f = "game_audio";
__export("AudioManager", function(e) {
    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).music = null, t.effect = null, t.effectList = [], t.local_data = {}, t._volume_music = 1, t._volume_effect = 1, t._switch_music = !0, t._switch_effect = !0, t.audioData = null, t
    }
    __m0.inheritsLoose(x, e);
    var a = x.prototype;
    return a.setMusicComplete = function(e) {
        void 0 === e && (e = null), this.music.onComplete = e
    }, a.playMusic = function(e, t, n) {
        void 0 === n && (n = !0), this._switch_music && !this.music.playing && (this.music.loop = n, this.music.load(e, t))
    }, a.playMusicID = function(e, t, n) {
        if (void 0 === n && (n = !1), this._switch_music) {
            if (e && this.audioData) {
                var x = this.audioData.find(function(t) {
                    return t.id == e
                });
                if (!x) return void console.warn("AudioManager.playMusicID: audio_data not found", e);
                this.music.loop = n, this.music.load(__m2.GameApp.config.game.audio.path + x.sound_path, t)
            }
        } else t && t()
    }, a.playMusicLoop = function(e) {
        this._switch_music && !this.music.playing && (this.music.loop = !0, this.music.load(e))
    }, a.stopMusic = function() {
        this._switch_music && this.music.playing && this.music.stop()
    }, a.playEffect = function(e, t, n, x) {
        this._switch_effect && this.effect && (this.updateAudioEffect(), this.effect.load(e, x), this.effect.setEndCallbackFunc(t), this.effect.setStartCallbackFunc(n))
    }, a.playEffectID = function(e, t, n) {
        if (this._switch_effect) {
            if (!e || !this.audioData) return null;
            var x = this.audioData.find(function(t) {
                return t.id == e
            });
            if (!x) return console.warn("AudioManager.playEffectID: audio_data not found", e), null;
            this.updateAudioEffect();
            var i = __m2.GameApp.config.game.audio.path + x.sound_path;
            return this.effect.load(i, x.volume_ratio), this.effect.setEndCallbackFunc(t), this.effect.setStartCallbackFunc(n), i
        }
        return null
    }, a.updateAudioEffect = function() {
        for (var e = null, t = 0; t < this.effectList.length; t++) {
            var n = this.effectList[t];
            if (!n.bPlaying) {
                e = n;
                break
            }
        }
        if (e) this.effect = e;
        else {
            var x = new __m1.Node("audioSource" + this.effectList.length),
                r = x.addComponent(__m4.AudioEffect);
            this.effectList.push(r), this.node.addChild(x), this.effect = r
        }
        this.effect.volume = this._volume_effect
    }, a.resumeAll = function() {
        this.music && !this.music.playing && this.music.progress > 0 && this._switch_music && this.music.play(), this.effect && !this.effect.playing && this.effect.progress > 0 && this._switch_effect && this.effect.play()
    }, a.pauseAll = function() {
        this.music && (this.music.playing && this.music.pause(), this.effect.playing && this.effect.pause())
    }, a.stopAll = function() {
        this.music && (this.music.stop(), this.effect.stop())
    }, a.save = function() {
        this.local_data.volume_music = this._volume_music, this.local_data.volume_effect = this._volume_effect, this.local_data.switch_music = this._switch_music, this.local_data.switch_effect = this._switch_effect, __m2.GameApp.storage.set(f, this.local_data)
    }, a.load = function() {
        var e = this;
        this.music = this.getComponent(__m3.AudioMusic) || this.addComponent(__m3.AudioMusic);
        for (var t = 0; t < 5; t++) {
            var n = new __m1.Node("audioSource" + t),
                x = n.addComponent(__m4.AudioEffect);
            this.effectList[t] = x, this.node.addChild(n)
        }
        if (this.effect = this.effectList[0], this.local_data = __m2.GameApp.storage.getJson(f), this.local_data) try {
            this.setState()
        } catch (e) {
            this.setStateDefault()
        } else this.setStateDefault();
        this.volumeMusic = this._volume_music, this.volumeEffect = this._volume_effect;
        var a = __m2.GameApp.config.game.audio,
            l = a.bundle,
            d = a.jsonPath;
        d && __m2.GameApp.res.load(l, d, __m1.JsonAsset, function(t, n) {
            t || (e.audioData = n.json, n.decRef())
        })
    }, a.getAudioDataByID = function(e) {
        return this.audioData ? this.audioData.find(function(t) {
            return t.id == e
        }) : null
    }, a.setState = function() {
        this._volume_music = this.normalizeVolume(this.local_data.volume_music), this._volume_effect = this.normalizeVolume(this.local_data.volume_effect), this._switch_music = !1 !== this.local_data.switch_music, this._switch_effect = !1 !== this.local_data.switch_effect
    }, a.normalizeVolume = function(e) {
        return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1
    }, a.setStateDefault = function() {
        this.local_data = {}, this._volume_music = 1, this._volume_effect = 1, this._switch_music = !0, this._switch_effect = !0
    }, a.release = function(e) {
        this.effectList.forEach(function(t) {
            t.release(e)
        })
    }, __m0.createClass(x, [{
        key: "progressMusic",
        get: function() {
            return this.music.progress
        },
        set: function(e) {
            this.music.progress = e
        }
    }, {
        key: "volumeMusic",
        get: function() {
            return this._volume_music
        },
        set: function(e) {
            this._volume_music = this.normalizeVolume(e), this.music && (this.music.volume = this._volume_music)
        }
    }, {
        key: "switchMusic",
        get: function() {
            return this._switch_music
        },
        set: function(e) {
            this._switch_music = e, 0 == e ? this.music.pause() : this.music.play()
        }
    }, {
        key: "volumeEffect",
        get: function() {
            return this._volume_effect
        },
        set: function(e) {
            var t = this;
            this._volume_effect = this.normalizeVolume(e), this.effectList.forEach(function(e) {
                return e.volume = t._volume_effect
            })
        }
    }, {
        key: "switchEffect",
        get: function() {
            return this._switch_effect
        },
        set: function(e) {
            this._switch_effect = e, 0 == e && this.effectList.forEach(function(e) {
                return e.stop()
            })
        }
    }]), x
}(__m1.Component)), void 0
