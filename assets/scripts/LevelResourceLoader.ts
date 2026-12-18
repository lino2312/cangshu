// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EventConfig';
import * as __m4 from './GameUIConfig';
import * as __m5 from './platform';
import * as __m6 from './TouchBlockManager';
import * as __m7 from './ResourceDownloadPolicy';
import * as __m8 from './ResourceDownloadRetry';
import * as __m9 from './ItemAssets';
let __exp_LevelResourceLoader;
export {
    __exp_LevelResourceLoader as LevelResourceLoader
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LevelResourceLoader":
            __exp_LevelResourceLoader = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v;
void 0;
var p = 0;
__export("LevelResourceLoader", function() {
    function e(e, t, n) {
        this.assets = new Map, this.pending = [], this.readyTasks = [], this.waitingForItems = !1, this.generation = 0, this.failures = [], this.cancels = new Set, this.cursor = 0, this.active = 0, this.attempt = 0, this.round = 1, this.running = !1, this.timer = null, this.releaseBlock = null, this.resolve = null, this.promptOpen = !1, this.deferred = !1, this.needsConfirmation = !1, this.endResources = void 0, this.endRetryWait = void 0, this.promptId = "level_resources_" + ++p, this.owner = e, this.level = t, this.entry = n
    }
    var n = e.prototype;
    return n.get = function(e) {
        return this.assets.get(e)
    }, n.load = function(e, t) {
        var n, x = this;
        void 0 === t && (t = !1), this.cancel(), this.running = !0, this.deferred = t, this.round = 1, this.attempt = 0, this.pending = Array.from(new Map(e.map(function(e) {
            return [e.key, e]
        })).values());
        var i = this.pending.length;
        this.endResources = null == (n = this.entry) ? void 0 : n.stage("resources", function() {
            return "正在准备关卡资源 " + x.assets.size + "/" + i
        }), this.deferred || (this.releaseBlock = __m6.touchBlockManager.acquireBlock());
        var r = new Promise(function(e) {
            return x.resolve = e
        });
        return this.startAttempt(), r
    }, n.attach = function(e) {
        this.owner = e, this.deferred && (this.deferred = !1, this.running && (this.needsConfirmation ? this.showRetryPrompt() : this.releaseBlock = __m6.touchBlockManager.acquireBlock()))
    }, n.release = function() {
        var e = this.assets;
        this.assets = new Map, __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return e.forEach(function(e) {
                e.isValid && e.decRef()
            })
        })
    }, n.cancel = function() {
        var e, t, n;
        this.running = !1, this.generation++, this.needsConfirmation = !1, null == (e = this.endRetryWait) || e.call(this), this.endRetryWait = void 0, null == (t = this.endResources) || t.call(this, "cancelled"), this.endResources = void 0, null != this.timer && clearTimeout(this.timer), this.timer = null, this.cancels.forEach(function(e) {
            return e()
        }), this.cancels.clear(), this.unblock(), this.closePrompt(), null == (n = this.resolve) || n.call(this, null), this.resolve = null, this.release()
    }, n.current = function() {
        var e;
        return !!this.running && (!(!this.owner.isValid || null == (e = this.owner.node) || !e.isValid) || (this.cancel(), !1))
    }, n.startAttempt = function() {
        var e = this;
        if (this.timer = null, this.current()) {
            this.attempt++, this.cursor = 0, this.active = 0, this.failures = [], this.readyTasks = [];
            for (var n, x = [], i = __m0.createForOfIteratorHelperLoose(this.pending); !(n = i()).done;) {
                var r = n.value;
                __m9.isItemBundle(r.bundle) ? x.push(r) : this.readyTasks.push(r)
            }
            if (this.waitingForItems = x.length > 0, this.waitingForItems) {
                var a = this.generation;
                __m9.itemAssets.preloadItemBundle().then(function() {
                    var t;
                    e.generation === a && e.current() && (e.waitingForItems = !1, (t = e.readyTasks).push.apply(t, x), e.pump())
                }, function(n) {
                    var i;
                    if (e.generation === a && e.current()) {
                        e.waitingForItems = !1, (i = e.failures).push.apply(i, x);
                        for (var r, o = __m0.createForOfIteratorHelperLoose(x); !(r = o()).done;) {
                            var c = r.value;
                            __m8.reportResourceFailure(c, e.level, "level_entry", e.attempt, e.round, e.attempt === __m7.RESOURCE_LOAD_ATTEMPTS, n, !(null == n || !n.resourceTimeout))
                        }
                        e.pump()
                    }
                })
            }
            this.pump()
        }
    }, n.pump = function() {
        var e = this;
        if (this.current()) {
            for (; this.active < 32 && this.cursor < this.readyTasks.length;) ! function() {
                var t = e.readyTasks[e.cursor++];
                e.active++;
                var n = function() {
                        e.cancels["delete"](x), e.active--, e.pump()
                    },
                    x = __m8.loadResourceAttempt(t, function(x) {
                        e.current() && (x.addRef(), e.assets.set(t.key, x), n())
                    }, function(x, i) {
                        e.current() && (e.failures.push(t), __m8.reportResourceFailure(t, e.level, "level_entry", e.attempt, e.round, e.attempt === __m7.RESOURCE_LOAD_ATTEMPTS, x, i), n())
                    });
                e.cancels.add(x)
            }();
            this.waitingForItems || this.cursor < this.readyTasks.length || this.active > 0 || this.finishAttempt()
        }
    }, n.finishAttempt = function() {
        var e, t, n = this;
        0 === this.failures.length ? (this.running = !1, null == (e = this.endResources) || e.call(this, "success"), this.endResources = void 0, this.unblock(), null == (t = this.resolve) || t.call(this, this.assets), this.resolve = null) : (this.pending = this.failures, this.attempt < __m7.RESOURCE_LOAD_ATTEMPTS ? this.timer = setTimeout(function() {
            return n.startAttempt()
        }, __m7.RESOURCE_RETRY_DELAY_MS) : (this.needsConfirmation = !0, this.deferred || this.showRetryPrompt()))
    }, n.showRetryPrompt = function() {
        var e, t = this;
        null != this.endRetryWait || (this.endRetryWait = null == (e = this.entry) ? void 0 : e.waitForRetry()), this.unblock(), __m6.touchBlockManager.closeBlock(), this.promptOpen = !0;
        var n = this.round,
            x = !1,
            i = function() {
                t.current() && t.promptOpen && n === t.round && (t.promptOpen = !1, t.needsConfirmation = !1, null == t.endRetryWait || t.endRetryWait(), t.endRetryWait = void 0, __m2.GameApp.event.off(__m3.EventMessage.SCENE_LOAD_ERROR, t.promptId), t.round++, t.attempt = 0, t.releaseBlock = __m6.touchBlockManager.acquireBlock(), t.timer = setTimeout(function() {
                    return t.startAttempt()
                }, 0))
            },
            f = function() {
                t.current() && t.promptOpen && n === t.round && !x && (x = !0, __m2.GameApp.event.off(__m3.EventMessage.SCENE_LOAD_ERROR, t.promptId), __m5.platform.showModal({
                    title: "加载失败",
                    content: "关卡资源加载失败，请检查网络后重试。",
                    confirmText: "重试",
                    showCancel: !1
                }).then(function(e) {
                    e ? i() : t.current() && t.promptOpen && t.showRetryPrompt()
                }).catch(function() {
                    t.current() && t.promptOpen && t.showRetryPrompt()
                }))
            };
        __m2.GameApp.event.on(__m3.EventMessage.SCENE_LOAD_ERROR, this.promptId, function(e) {
            (null == e ? void 0 : e.uuid) === __m4.ViewName.LevelResourceRetryPopup && f()
        });
        try {
            __m2.GameApp.Layer.open(__m4.ViewName.LevelResourceRetryPopup, {
                reminderContent: "关卡资源加载失败，\n请检查网络后重试。",
                confirmText: "重试",
                hideExit: !0,
                fSure: i
            }, {
                onRemoved: f
            })
        } catch (e) {
            f()
        }
    }, n.closePrompt = function() {
        __m2.GameApp.event.off(__m3.EventMessage.SCENE_LOAD_ERROR, this.promptId), this.promptOpen && __m2.GameApp.Layer.remove(__m4.ViewName.LevelResourceRetryPopup), this.promptOpen = !1
    }, n.unblock = function() {
        var e;
        null == (e = this.releaseBlock) || e.call(this), this.releaseBlock = null
    }, e
}()), void 0
