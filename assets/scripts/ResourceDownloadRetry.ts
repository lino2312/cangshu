// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './Analytics';
import * as __m2 from './ResourceDownloadPolicy';
let __exp_loadResourceAttempt, __exp_reportResourceFailure;
export {
    __exp_loadResourceAttempt as loadResourceAttempt, __exp_reportResourceFailure as reportResourceFailure
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "loadResourceAttempt":
            __exp_loadResourceAttempt = v;
            break;
        case "reportResourceFailure":
            __exp_reportResourceFailure = v;
            break;
    }
    return v;
}
var t, n, x;
__export({
    loadResourceAttempt: function(e, t, n) {
        var i = !0,
            r = function() {
                i = !1, clearTimeout(a)
            },
            a = setTimeout(function() {
                i && (r(), n(Error("资源下载超时"), !0))
            }, __m2.RESOURCE_LOAD_TIMEOUT_MS);
        return Promise.resolve().then(function() {
            return i ? e.load() : null
        }).then(function(e) {
            i && (r(), null != e && e.isValid ? t(e) : n(Error("资源为空或已失效"), !1))
        }, function(e) {
            i && (r(), n(e, !(null == e || !e.resourceTimeout)))
        }), r
    },
    reportResourceFailure: function(e, t, x, i, r, a, o, c) {
        try {
            var u, f, l;
            __m1.analytics.track("error", {
                type: "level_item_resource_load",
                level: t,
                source: x,
                entry_id: e.entryId,
                resource_path: e.path,
                resource_bundle: e.bundle,
                resource_key: e.key,
                attempt: i,
                retry_round: r,
                retries_exhausted: a,
                result: c ? "timeout" : "fail",
                msg: String(null != (u = null != (f = null != (l = null == o ? void 0 : o.message) ? l : null == o ? void 0 : o.errMsg) ? f : o) ? u : "unknown").slice(0, 300)
            })
        } catch (e) {
            console.warn("[ResourceDownload] 失败上报异常", e)
        }
    }
}), void 0, void 0
