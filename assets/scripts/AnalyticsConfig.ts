// @ts-nocheck
import * as __m0 from 'cc';
let __exp_analyticsConfig, __exp_globalErrorConfig, __exp_memoryWarningConfig;
export {
    __exp_analyticsConfig as analyticsConfig, __exp_globalErrorConfig as globalErrorConfig, __exp_memoryWarningConfig as memoryWarningConfig
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "analyticsConfig":
            __exp_analyticsConfig = v;
            break;
        case "globalErrorConfig":
            __exp_globalErrorConfig = v;
            break;
        case "memoryWarningConfig":
            __exp_memoryWarningConfig = v;
            break;
    }
    return v;
}
var t;
void 0, __export("analyticsConfig", {
    enabled: !1,
    enableInPreview: !1,
    appId: "",
    serverUrl: "",
    enableBatch: !0,
    batchConfig: {
        size: 20,
        interval: 5e3,
        maxLimit: 500
    },
    enableLog: !1,
    autoTrack: {
        appShow: !0,
        appHide: !0
    }
}), __export("globalErrorConfig", {
    enabled: !0,
    dedupeWindowMs: 6e4,
    windowMs: 6e4,
    maxPerWindow: 5,
    maxPerSession: 20,
    maxMessageLength: 1e3,
    maxStackLength: 2e3
}), __export("memoryWarningConfig", {
    enabled: !0,
    minIntervalMs: 1e4,
    maxPerSession: 20
}), void 0
