// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './platform-const';
let __exp_getAnalyticsGameName, __exp_normalizeAnalyticsPropType;
export {
    __exp_getAnalyticsGameName as getAnalyticsGameName, __exp_normalizeAnalyticsPropType as normalizeAnalyticsPropType
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getAnalyticsGameName":
            __exp_getAnalyticsGameName = v;
            break;
        case "normalizeAnalyticsPropType":
            __exp_normalizeAnalyticsPropType = v;
            break;
    }
    return v;
}
var t, n;
__export({
    getAnalyticsGameName: function(e, t) {
        return (void 0 === t && (t = "wx_zjkx"), e === __m1.PlatformCode.Bytedance || e === __m1.PlatformCode.Wechat) ? t : t || "wx_zjkx"
    },
    normalizeAnalyticsPropType: function(e) {
        var t = String(null != e ? e : "");
        switch (t) {
            case "addBox":
                return "addBox";
            case "addPlace":
                return "addPlace";
            case "addEnergy":
            case "add_energy":
                return "addEnergy";
            case "fillBasket":
                return "fillBasket";
            default:
                return t
        }
    }
}), void 0, void 0
