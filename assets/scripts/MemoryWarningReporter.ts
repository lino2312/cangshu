// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './AnalyticsConfig';
import * as __m3 from './ThinkingData';
import * as __m4 from './StartupTrace';
import * as __m5 from './RewardVideoUtil';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_MemoryWarningReporter, __exp_memoryWarningReporter;
export {
    __exp_MemoryWarningReporter as MemoryWarningReporter, __exp_memoryWarningReporter as memoryWarningReporter
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "MemoryWarningReporter":
            __exp_MemoryWarningReporter = v;
            break;
        case "memoryWarningReporter":
            __exp_memoryWarningReporter = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o;
void 0;
var c = __export("MemoryWarningReporter", function() {
    function e(e, t, n, x) {
        void 0 === e && (e = __m3.thinkingData), void 0 === t && (t = Date.now), void 0 === n && (n = function() {
            return __m4.startupTrace.getRuntimeContext()
        }), void 0 === x && (x = __m5.getRewardVideoContext), this.installed = new WeakSet, this.reporting = !1, this.seen = 0, this.sent = 0, this.lastSent = null, this.lastSentLevel = void 0, this.sink = e, this.now = t, this.runtimeContext = n, this.adContext = x
    }
    var x = e.prototype;
    return x.install = function(e, n, x) {
        var i = this;
        try {
            if (!e || "function" != t._(e.onMemoryWarning) || this.installed.has(e)) return;
            e.onMemoryWarning(function(e) {
                i.report(e, n + ".onMemoryWarning");
                try {
                    null == x || x()
                } catch (e) {}
            }), this.installed.add(e)
        } catch (e) {}
    }, x.report = function(e, x) {
        if (!this.reporting) {
            this.reporting = !0;
            try {
                if (!__m2.memoryWarningConfig.enabled || !this.sink.enabled) return;
                this.seen++;
                var r, a = this.now();
                if (this.sent >= __m2.memoryWarningConfig.maxPerSession || null !== this.lastSent && a - this.lastSent < __m2.memoryWarningConfig.minIntervalMs) return;
                try {
                    var o = null == e ? void 0 : e.level;
                    "number" == (void 0 === o ? "undefined" : t._(o)) && Number.isFinite(o) && (r = o)
                } catch (e) {}
                if (this.sent > 0 && r === this.lastSentLevel) return;
                var c = __m0.extends({}, this.runtimeContext(), this.adContext(), {
                    schema_version: 1,
                    source: x,
                    warning_count: this.seen,
                    suppressed_count: this.seen - this.sent - 1
                });
                void 0 !== r && (c.memory_warning_level = r), this.sent++, this.lastSent = a, this.lastSentLevel = r, this.sink.track("memory_warning", c), this.sink.flush()
            } catch (e) {} finally {
                this.reporting = !1
            }
        }
    }, e
}());
__export("memoryWarningReporter", new c), void 0
