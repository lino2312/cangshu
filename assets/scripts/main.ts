// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ThinkingData';
import * as __m3 from './GlobalErrorReporter';
import * as __m4 from './StartupTrace';
import * as __m5 from './user-data';
import * as __m6 from './platform';
import * as __m7 from './Root';
import * as __m8 from './GameApp';
import * as __m9 from './GameUIConfig';
import * as __m10 from './CfigEnv';
import * as __m11 from './events';
import * as __m12 from './platform-const';
import * as __m13 from './SoundConfig';
import * as __m14 from './DirectPlayStartup';
import * as __m15 from './ResourceDownloadPolicy';
import * as __m16 from './WeakNetwork';
import * as __m17 from './UIStyle';
let __exp_main;
export {
    __exp_main as main
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "main":
            __exp_main = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P;
void 0;
var C, L = __m1._decorator.ccclass;
__m3.globalErrorReporter.install(globalThis, __m1.cclegacy), __m1.macro.ENABLE_MULTI_TOUCH = !0, __export("main", L("main")(C = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).disposeAdEvent = null, t.disposePlatformEvent = null, t.isWatchingVideoAd = !1, t.isAudioForeground = !0, t.audioResumeTimer = null, t.audioResumeTask = null, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        __m15.configureResourceDownloads(), __m16.installWeakNetworkDownloads(), __m17.UIStyle.installFont(), __m4.startupTrace.start(), __m2.thinkingData.init();
        var t = __m4.startupTrace.begin("framework");
        try {
            e.prototype.onLoad.call(this), __m2.thinkingData.attachStorage(__m8.GameApp.storage), __m2.thinkingData.setContextProvider(function() {
                var e;
                return {
                    uid: __m5.userData.uid,
                    scene: null != (e = __m5.userData.launchOption) && e.scene ? String(__m5.userData.getLaunchParam("scene", 0)) : void 0,
                    scene_name: String(__m5.userData.getLaunchParam("scene_name", "")),
                    level_num: __m5.userData.getLevel(),
                    status: __m5.userData.is_nw ? __m5.userData.isRegisterToday() ? "new" : "old" : "unknown",
                    server_is_new: __m5.userData.is_nw ? !!__m5.userData.basic.isNew : void 0
                }
            }), __m4.startupTrace.setFrameScheduler(function(e) {
                return __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, e)
            }), t.end()
        } catch (e) {
            throw t.end("fail", __m4.startupTrace.errorProperties(e)), __m4.startupTrace.fail(e), e
        }
    }, x.loadConfig = function() {
        return __m10.default
    }, x.initGui = function() {
        __m8.GameApp.Layer.init(__m9.UIConfigData)
    }, x.start = function() {
        this.bindAudioLifecycleEvents(), this.onShowView(__m14.directPlayStartup.initFromLaunch())
    }, x.onDestroy = function() {
        __m14.directPlayStartup.dispose(), null == __m6.platform || null == __m6.platform.dispose || __m6.platform.dispose(), this.cancelAudioResume(), __m1.game.off(__m1.Game.EVENT_SHOW, this.onAudioGameShow, this), __m1.game.off(__m1.Game.EVENT_HIDE, this.onAudioGameHide, this), this.disposeAdEvent && this.disposeAdEvent(), this.disposePlatformEvent && this.disposePlatformEvent()
    }, x.onShowView = function(e) {
        void 0 === e && (e = !1), e && __m4.startupTrace.setRoute("direct_play"), __m4.startupTrace.begin("loading_view"), __m8.GameApp.Layer.open(__m9.ViewName.LoadingLayer, {
            directPlayFirstLevel: e
        })
    }, x.bindAudioLifecycleEvents = function() {
        var e = this;
        __m1.game.on(__m1.Game.EVENT_SHOW, this.onAudioGameShow, this), __m1.game.on(__m1.Game.EVENT_HIDE, this.onAudioGameHide, this), this.disposeAdEvent || (this.disposeAdEvent = __m11.adEvent.on(function(t) {
            var n, x;
            t == __m12.AdEvent.VIDEO ? (e.isWatchingVideoAd = !0, e.cancelAudioResume(), null == (n = __m8.GameApp.audio) || null == (n = n.music) || n.pause(), null != (x = __m8.GameApp.audio) && null != (x = x.effect) && x.playing && __m8.GameApp.audio.effect.pause()) : t == __m12.AdEvent.VIDEO_END && (e.isWatchingVideoAd = !1, e.resumeBackgroundMusicAfterDelay())
        })), this.disposePlatformEvent || (this.disposePlatformEvent = __m11.platformEvent.on(function(t) {
            t.onShow ? e.onAudioGameShow() : t.onHide && e.onAudioGameHide()
        }))
    }, x.onAudioGameShow = function() {
        var e;
        (__m4.startupTrace.foreground(!0), this.isAudioForeground = !0, this.isWatchingVideoAd) ? null == (e = __m8.GameApp.audio) || null == (e = e.music) || e.pause(): this.resumeBackgroundMusicAfterDelay()
    }, x.onAudioGameHide = function() {
        var e, t = this.isAudioForeground;
        __m4.startupTrace.foreground(!1), t && __m2.thinkingData.flush(), this.isAudioForeground = !1, this.cancelAudioResume(), null == (e = __m8.GameApp.audio) || null == (e = e.music) || e.pause()
    }, x.cancelAudioResume = function() {
        null !== this.audioResumeTimer && clearTimeout(this.audioResumeTimer), this.audioResumeTimer = null, this.audioResumeTask = null
    }, x.resumeBackgroundMusicAfterDelay = function() {
        if (!this.audioResumeTask && this.canResumeBackgroundMusic()) {
            this.audioResumeTask = {
                phase: "resource",
                phaseStartedAt: Date.now(),
                clip: null,
                sampleTime: null,
                advances: 0,
                playAttempts: 0,
                rebuilds: 0,
                resourceRequested: !1
            };
            var e = __m8.GameApp.audio;
            e.effect && !e.effect.playing && e.effect.progress > 0 && e.switchEffect && e.effect.play(), this.scheduleAudioResume(100)
        }
    }, x.canResumeBackgroundMusic = function() {
        var e;
        return this.isAudioForeground && !this.isWatchingVideoAd && __m13.ENABLE_BACKGROUND_MUSIC && !(null == (e = __m8.GameApp.audio) || !e.switchMusic)
    }, x.scheduleAudioResume = function(e) {
        var t = this;
        void 0 === e && (e = 250), this.audioResumeTimer = setTimeout(function() {
            t.audioResumeTimer = null, t.resumeBackgroundMusic()
        }, e)
    }, x.resumeBackgroundMusic = function() {
        var e, t = this.audioResumeTask,
            n = null == (e = __m8.GameApp.audio) ? void 0 : e.music;
        if (t && n && this.canResumeBackgroundMusic()) {
            var x = Date.now();
            if (n.loading || n.preparing) {
                var i = n.loading ? "resource" : "player";
                t.phase === i && t.clip === n.clip || (t.phase = i, t.phaseStartedAt = x, t.clip = n.clip);
                var r = n.loading ? 15e3 : 1e4;
                x - t.phaseStartedAt >= r ? this.rebuildBackgroundMusic(i + " timeout") : this.scheduleAudioResume()
            } else {
                if (!n.clip) return t.resourceRequested ? void this.rebuildBackgroundMusic("resource load failed") : (t.resourceRequested = !0, t.phase = "resource", t.phaseStartedAt = x, t.clip = null, __m8.GameApp.audio.playMusic(__m13.Sound.background, null, !0), void this.scheduleAudioResume());
                "verify" === t.phase && t.clip === n.clip || (t.phase = "verify", t.phaseStartedAt = x, t.clip = n.clip, t.sampleTime = null, t.advances = 0, t.playAttempts = 1, n.playing || n.playRequested || n.play());
                var a = n.playing;
                if (__m1.sys.platform === __m1.sys.Platform.BYTEDANCE_MINI_GAME) {
                    var o = n.currentTime,
                        c = n.playing && Number.isFinite(o) && null !== t.sampleTime && Math.abs(o - t.sampleTime) > .01;
                    c && t.advances++, t.sampleTime = Number.isFinite(o) ? o : null, a = c && t.advances >= 2 && x - t.phaseStartedAt >= 1e3
                }
                if (a) this.cancelAudioResume();
                else {
                    if (x - t.phaseStartedAt >= 2e3) {
                        if (!(t.playAttempts < 2)) return void this.rebuildBackgroundMusic("playback not verified");
                        t.playAttempts++, t.phaseStartedAt = x, t.sampleTime = null, t.advances = 0, console.warn("[AudioRecovery] Music playback not verified; retrying playback."), n.pause(), n.play()
                    }
                    this.scheduleAudioResume()
                }
            }
        } else this.cancelAudioResume()
    }, x.rebuildBackgroundMusic = function(e) {
        var t = this.audioResumeTask;
        if (t) {
            if (t.rebuilds >= 2) return console.warn("[AudioRecovery] Recovery attempts exhausted:", e), void this.cancelAudioResume();
            t.rebuilds++, t.phase = "resource", t.phaseStartedAt = Date.now(), t.clip = null, t.sampleTime = null, t.advances = 0, t.playAttempts = 0, t.resourceRequested = !0, console.warn("[AudioRecovery] Rebuilding music player:", e), __m8.GameApp.audio.music.stop(), __m8.GameApp.audio.playMusic(__m13.Sound.background, null, !0), this.scheduleAudioResume()
        }
    }, n
}(__m7.Root)) || C), void 0
