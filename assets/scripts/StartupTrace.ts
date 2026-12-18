// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ThinkingData';
let __exp_StartupTrace, __exp_startupTrace;
export {
    __exp_StartupTrace as StartupTrace, __exp_startupTrace as startupTrace
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "StartupTrace":
            __exp_StartupTrace = v;
            break;
        case "startupTrace":
            __exp_startupTrace = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r = {
        id: "",
        end: function() {}
    },
    a = ["framework", "loading_view", "platform_base", "dependencies", "routing", "local_first_level", "first_view", "direct_entry_wait", "direct_supplemental"],
    o = function() {
        var e, t;
        return null != (e = null == (t = globalThis.performance) || null == t.now ? void 0 : t.now()) ? e : Date.now()
    },
    c = __export("StartupTrace", function() {
        var e = {
            NcIow: function(e) {
                return e()
            },
            xatyr: function(e, t) {
                return e === t
            },
            NrXai: "success"
        };

        function x() {
            this.active = !1, this.started = !1, this.startedAt = 0, this.startedMono = 0, this.startupId = "", this.sequence = 0, this.eventCount = 0, this.dropped = 0, this.route = "unknown", this.target = "", this.uiReady = !1, this.loadingGone = !1, this.interactive = !1, this.framePending = !1, this.businessReady = !0, this.backgroundAt = null, this.backgroundMs = 0, this.timer = null, this.frameScheduler = function(e) {
                return setTimeout(e, 0)
            }, this.open = new Map, this.attempts = new Map, this.durations = {}
        }
        var c = x.prototype;
        return c.getRuntimeContext = function() {
            return this.started ? {
                startup_id: this.startupId,
                startup_started_at_ms: this.startedAt,
                runtime_ms: this.elapsed()
            } : {}
        }, c.start = function() {
            this.started || (this.started = !0, this.active = __m2.thinkingData.startupEnabled, this.startedAt = Date.now(), this.startedMono = o(), this.startupId = this.startedAt.toString(36) + "_" + Math.random().toString(36).slice(2, 12), this.active && (this.emit("startup_start", {}, this.startedAt), this.armTimeout()))
        }, c.setFrameScheduler = function(e) {
            this.frameScheduler = e
        }, c.setRoute = function(e) {
            this.route = e, this.businessReady = "direct_play" !== e
        }, c.begin = function(e, n) {
            var x, i = this;
            if (void 0 === n && (n = {}), !this.active || !a.includes(e)) return r;
            var o = this.openStages().find(function(t) {
                return t.name === e
            });
            if (o) return o.span;
            if (this.sequence >= 16) return this.dropped++, r;
            var c = String(++this.sequence),
                u = Date.now(),
                f = this.elapsed(),
                l = this.totalBackground(),
                d = (null != (x = this.attempts.get(e)) ? x : 0) + 1;
            this.attempts.set(e, d);
            var h = __m0.extends({}, n, {
                    node: e,
                    span_id: c,
                    attempt: d
                }),
                b = {
                    id: c,
                    end: function(n, x) {
                        var r;
                        if (void 0 === n && (n = "success"), void 0 === x && (x = {}), i.open.has(c) && i.active) {
                            i.open["delete"](c);
                            var a = i.elapsed(),
                                o = Math.max(0, a - f),
                                d = Math.max(0, i.totalBackground() - l);
                            i.durations[e + "_ms"] = Number(null != (r = i.durations[e + "_ms"]) ? r : 0) + o, i.emit("startup_node_end", __m0.extends({}, h, x, {
                                result: n,
                                start_ts_ms: u,
                                end_ts_ms: Date.now(),
                                start_offset_ms: f,
                                end_offset_ms: a,
                                duration_ms: o,
                                foreground_duration_ms: Math.max(0, o - d),
                                background_ms: d
                            }))
                        }
                    }
                };
            return this.open.set(c, {
                span: b,
                name: e
            }), this.emit("startup_node_start", __m0.extends({}, h, {
                start_ts_ms: u,
                start_offset_ms: f
            }), u), b
        }, c.run = function(e, t, n) {
            var x = this;
            if (void 0 === n && (n = {}), !this.active) return t();
            var i = this.begin(e, n);
            try {
                return t().then(function(e) {
                    return i.end(), e
                }, function(e) {
                    throw i.end("fail", x.errorProperties(e)), e
                })
            } catch (e) {
                throw i.end("fail", this.errorProperties(e)), e
            }
        }, c.endNode = function(e, t, n) {
            var x;
            void 0 === t && (t = "success"), void 0 === n && (n = {}), null == (x = this.openStages().find(function(t) {
                return t.name === e
            })) || x.span.end(t, n)
        }, c.loadingRemoved = function() {
            this.loadingGone = !0, this.tryReady()
        }, c.viewInteractive = function(e) {
            this.isPreparingView && (this.target = e, this.interactive = !0, this.tryReady())
        }, c.businessComplete = function() {
            this.businessReady = !0, this.uiReady && this.finish("success")
        }, c.foreground = function(t) {
            this.active && (t || null != this.backgroundAt ? t && null != this.backgroundAt && (this.backgroundMs += Math.max(0, e.NcIow(o) - this.backgroundAt), this.backgroundAt = null, this.armTimeout()) : (this.backgroundAt = o(), this.timer && clearTimeout(this.timer)))
        }, c.fail = function(t, n) {
            e.xatyr(void 0, n) && (n = "fail"), this.active && this.finish(n, this.errorProperties(t))
        }, c.errorProperties = function(e) {
            var t, n, x, i, r;
            return {
                error_code: String(null != (t = null != (n = null == e ? void 0 : e.code) ? n : null == e ? void 0 : e.errno) ? t : ""),
                error_message: String(null != (x = null != (i = null != (r = null == e ? void 0 : e.message) ? r : null == e ? void 0 : e.errMsg) ? i : e) ? x : "unknown").slice(0, 300)
            }
        }, c.tryReady = function() {
            var t = this;
            this.active && !this.uiReady && this.loadingGone && this.interactive && !this.framePending && (this.endNode("first_view"), this.framePending = !0, this.frameScheduler(function() {
                t.active && (t.uiReady = !0, t.emit("startup_ready", t.summary("success")), t.businessReady ? t.finish(e.NrXai) : t.armTimeout())
            }))
        }, c.finish = function(e, n) {
            if (void 0 === n && (n = {}), this.active) {
                var x = this.openStages(),
                    r = x.map(function(e) {
                        return e.name
                    });
                x.forEach(function(x) {
                    return x.span.end("success" === e ? "cancelled" : e, __m0.extends({
                        close_reason: "success" === e ? "startup_window_ended" : "startup_aborted"
                    }, n))
                }), this.emit("startup_summary", __m0.extends({}, this.summary(e), {
                    unfinished_nodes: r.join(",")
                }, n)), this.active = !1, this.timer && clearTimeout(this.timer), this.timer = null, __m2.thinkingData.flush()
            }
        }, c.openStages = function() {
            var e = [];
            return this.open.forEach(function(t) {
                return e.push(t)
            }), e
        }, c.armTimeout = function() {
            var e = this;
            this.timer && clearTimeout(this.timer), this.timer = setTimeout(function() {
                e.finish(e.uiReady ? "cancelled" : "timeout")
            }, this.uiReady ? 12e4 : 6e4)
        }, c.elapsed = function() {
            return Math.max(0, o() - this.startedMono)
        }, c.totalBackground = function() {
            return this.backgroundMs + (null == this.backgroundAt ? 0 : Math.max(0, o() - this.backgroundAt))
        }, c.summary = function(e) {
            return __m0.extends({}, this.durations, {
                result: e,
                duration_ms: this.elapsed(),
                foreground_duration_ms: Math.max(0, this.elapsed() - this.totalBackground()),
                background_ms: this.totalBackground(),
                start_ts_ms: this.startedAt,
                end_ts_ms: Date.now(),
                visual_ready: this.uiReady,
                business_ready: this.businessReady && ("direct_play" === this.route || this.uiReady),
                span_count: this.sequence,
                event_count: this.eventCount,
                dropped_records: this.dropped
            })
        }, c.emit = function(e, n, x) {
            void 0 === x && (x = Date.now()), this.active && (this.eventCount++, __m2.thinkingData.track(e, __m0.extends({
                schema_version: 2,
                startup_id: this.startupId,
                startup_route: this.route,
                target_view: this.target
            }, n), x))
        }, __m0.createClass(x, [{
            key: "isActive",
            get: function() {
                return this.active
            }
        }, {
            key: "isPreparingView",
            get: function() {
                return this.active && !this.uiReady
            }
        }]), x
    }());
__export("startupTrace", new c), void 0
