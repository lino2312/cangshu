// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './ItemAssets';
import * as __m2 from './ResourceDownloadPolicy';
import * as __m3 from './ResourceDownloadRetry';
let __exp_NextLevelPrefetch, __exp_nextLevelPrefetch;
export {
    __exp_NextLevelPrefetch as NextLevelPrefetch, __exp_nextLevelPrefetch as nextLevelPrefetch
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NextLevelPrefetch":
            __exp_NextLevelPrefetch = v;
            break;
        case "nextLevelPrefetch":
            __exp_nextLevelPrefetch = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
void 0;
var c = __export("NextLevelPrefetch", function() {
    function e() {
        this.plan = null, this.run = null, this.playingLevel = 0, this.foreground = !0, this.retained = new Map
    }
    var t = e.prototype;
    return t.setNextLevel = function(e, t) {
        this.cancel();
        var n = null == t ? void 0 : t.content,
            x = Number.isSafeInteger(e) && e > 0 && Array.isArray(n) && n.every(function(e) {
                return "string" == typeof(null == e ? void 0 : e.id) && e.id.length > 0
            });
        this.plan = x ? {
            source: e,
            ids: Array.from(new Set(n.map(function(e) {
                return e.id
            })))
        } : null, this.tryStart()
    }, t.enterGameplay = function(e) {
        this.playingLevel === e && this.run || (this.playingLevel = e, this.releaseRetained(), this.tryStart())
    }, t.leaveGameplay = function() {
        this.playingLevel = 0, this.cancel()
    }, t.setForeground = function(e) {
        this.foreground = e, e && (this.tryStart(), this.run && this.pump(this.run))
    }, t.clear = function() {
        this.leaveGameplay(), this.plan = null, this.run = null, this.releaseRetained()
    }, t.tryStart = function() {
        var e;
        if (this.foreground && this.plan && this.plan.source === this.playingLevel && (!this.run || this.run.closed) && (null == (e = this.run) ? void 0 : e.plan) !== this.plan) {
            this.releaseRetained();
            var t = this.plan,
                n = {
                    plan: t,
                    ids: t.ids,
                    failures: [],
                    attempt: 1,
                    cursor: 0,
                    active: 0,
                    closed: !1,
                    cancels: new Set,
                    timer: null
                };
            this.run = n, this.pump(n)
        }
    }, t.pump = function(e) {
        var t = this;
        if (!e.closed && this.run === e && null == e.timer)
            if (e.cursor !== e.ids.length || 0 !== e.active) {
                if (this.foreground && this.playingLevel)
                    for (; e.active < 32 && e.cursor < e.ids.length;) ! function() {
                        var r = e.ids[e.cursor++];
                        e.active++;
                        var c = {
                                key: r,
                                path: "prefab/type/" + r,
                                bundle: __m1.getItemBundleName(r),
                                load: function() {
                                    return __m1.itemAssets.loadPrefab(r)
                                }
                            },
                            u = function() {
                                e.cancels.delete(f), e.active--, e.closed || t.run !== e || t.pump(e)
                            },
                            f = __m3.loadResourceAttempt(c, function(n) {
                                e.closed || t.run !== e || (n.addRef(), t.retained.set(r, n), u())
                            }, function(n, x) {
                                e.closed || t.run !== e || (e.failures.push(r), __m3.reportResourceFailure(c, e.plan.source + 1, "next_level_prefetch", e.attempt, 1, e.attempt === __m2.RESOURCE_LOAD_ATTEMPTS, n, x), u())
                            });
                        e.cancels.add(f)
                    }()
            } else e.failures.length > 0 && e.attempt < __m2.RESOURCE_LOAD_ATTEMPTS ? e.timer = setTimeout(function() {
                e.timer = null, e.closed || t.run !== e || (e.ids = e.failures, e.failures = [], e.cursor = 0, e.attempt++, t.pump(e))
            }, __m2.RESOURCE_RETRY_DELAY_MS) : e.closed = !0
    }, t.cancel = function() {
        this.run && (this.run.closed = !0, null != this.run.timer && clearTimeout(this.run.timer), this.run.cancels.forEach(function(e) {
            return e()
        }), this.run.cancels.clear())
    }, t.releaseRetained = function() {
        this.retained.forEach(function(e) {
            e.isValid && e.decRef()
        }), this.retained.clear()
    }, e
}());
__export("nextLevelPrefetch", new c), void 0
