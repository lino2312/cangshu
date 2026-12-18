// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './CfigEnv';
import * as __m2 from './AnalyticsConfig';
let __exp_TgaConfig, __exp_PlatformCode, __exp_LogTag, __exp_VideoCoolTime, __exp_AdEvent, __exp_PropGetWayType, __exp_VideoUnitType, __exp_VideoUnit, __exp_VideoUnitKS, __exp_VideoFailCode, __exp_VibrateType, __exp_DefaultSystemInfo;
export {
    __exp_TgaConfig as TgaConfig, __exp_PlatformCode as PlatformCode, __exp_LogTag as LogTag, __exp_VideoCoolTime as VideoCoolTime, __exp_AdEvent as AdEvent, __exp_PropGetWayType as PropGetWayType, __exp_VideoUnitType as VideoUnitType, __exp_VideoUnit as VideoUnit, __exp_VideoUnitKS as VideoUnitKS, __exp_VideoFailCode as VideoFailCode, __exp_VibrateType as VibrateType, __exp_DefaultSystemInfo as DefaultSystemInfo
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TgaConfig":
            __exp_TgaConfig = v;
            break;
        case "PlatformCode":
            __exp_PlatformCode = v;
            break;
        case "LogTag":
            __exp_LogTag = v;
            break;
        case "VideoCoolTime":
            __exp_VideoCoolTime = v;
            break;
        case "AdEvent":
            __exp_AdEvent = v;
            break;
        case "PropGetWayType":
            __exp_PropGetWayType = v;
            break;
        case "VideoUnitType":
            __exp_VideoUnitType = v;
            break;
        case "VideoUnit":
            __exp_VideoUnit = v;
            break;
        case "VideoUnitKS":
            __exp_VideoUnitKS = v;
            break;
        case "VideoFailCode":
            __exp_VideoFailCode = v;
            break;
        case "VibrateType":
            __exp_VibrateType = v;
            break;
        case "DefaultSystemInfo":
            __exp_DefaultSystemInfo = v;
            break;
    }
    return v;
}
var t, n, x;
(function(t) {
    __export("TgaConfig", t.analyticsConfig)
})(__m2);
void 0, __export("PlatformCode", {
    QQ: "qq",
    Wechat: "wechat",
    Bytedance: "DY",
    Web: "H5",
    Vivo: "vivo",
    oppo: "oppo",
    ks: "ks",
    Alipay: "alipay",
    Huawei: "huawei",
    Meituan: "meituan"
}), __export("LogTag", "[Platform]"), __export("VideoCoolTime", 6e4), __export("AdEvent", ((i = {})[i.VIDEO = 0] = "VIDEO", i[i.VIDEO_END = 1] = "VIDEO_END", i[i.VIDEO_SUC = 2] = "VIDEO_SUC", i[i.SHARE = 3] = "SHARE", i[i.SHARE_END = 4] = "SHARE_END", i[i.SHARE_SUC = 5] = "SHARE_SUC", i)), __export("PropGetWayType", ((r = {})[r.Video = 1] = "Video", r[r.Share = 2] = "Share", r)), __export("VideoUnitType", ((a = {})[a.SHORT = 15] = "SHORT", a[a.MEDIUM = 30] = "MEDIUM", a[a.LONG = 60] = "LONG", a[a.RANDOM = 6] = "RANDOM", a));
var i, r, a, o, c, u = "adunit-f93fdc64b3758fc6";
__m1.default.config.operator == __m1.EOperator.Zy ? u = "adunit-a719e4a75df2181a" : __m1.default.config.operator == __m1.EOperator.Zy_1 ? u = "adunit-c4ce1f3a80accac0" : __m1.default.config.operator == __m1.EOperator.Kxbxt ? u = "adunit-b2b13d60093f66b3" : __m1.default.config.operator == __m1.EOperator.Zs && (u = "adunit-a6106f68fbb5a9f1"), __export("VideoUnit", {
    15: "",
    30: "",
    60: "",
    6: u
}), __export("VideoUnitKS", {
    15: "",
    30: "",
    60: "",
    6: "2300017984_01"
}), __export("VideoFailCode", ((o = {})[o.NO_AD = 0] = "NO_AD", o[o.IS_AUDIT = 1] = "IS_AUDIT", o[o.LOW_SDK_VERSION = 2] = "LOW_SDK_VERSION", o[o.CANCELED = 3] = "CANCELED", o[o.REQUEST_PENDING = 4] = "REQUEST_PENDING", o)), __export("VibrateType", ((c = {})[c.SHORT = 0] = "SHORT", c[c.LONG = 1] = "LONG", c)), __export("DefaultSystemInfo", {
    SDKVersion: "1.0.0",
    brand: "devtools",
    pixelRatio: 2,
    model: "iPhone",
    platform: "devtools",
    screenHeight: 568,
    screenWidth: 325,
    statusBarHeight: 20,
    system: "iOS 10.0.1",
    version: "6.6.3",
    windowHeight: 667,
    windowWidth: 375
}), void 0
