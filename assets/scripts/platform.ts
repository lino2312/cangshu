// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './ks';
import * as __m2 from './wechat';
import * as __m3 from './web';
import * as __m4 from './bytedance';
import * as __m5 from './alipay';
let __exp_initPlatform, __exp_platform;
export {
    __exp_initPlatform as initPlatform, __exp_platform as platform
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "initPlatform":
            __exp_initPlatform = v;
            break;
        case "platform":
            __exp_platform = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
__export({
    initPlatform: function() {
        if (__m0.sys.platform === __m0.sys.Platform.WECHAT_GAME) {
            var t = "u" > typeof KSGameGlobal;
            __export("platform", t ? new __m1.Ks : new __m2.WeChatPlatform)
        } else __m0.sys.platform === __m0.sys.Platform.BYTEDANCE_MINI_GAME ? __export("platform", new __m4.ByteDancePlatform) : __m0.sys.platform === __m0.sys.Platform.ALIPAY_MINI_GAME ? __export("platform", new __m5.AlipayPlatform) : __export("platform", new __m3.WebPlatform)
    },
    platform: void 0
}), void 0, void 0
