// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './package-tencent_mjs_cjs__original__js';
let __exp_getGravitySdk, __exp_getTencentSdk, __exp_tySdk;
export {
    __exp_getGravitySdk as getGravitySdk, __exp_getTencentSdk as getTencentSdk, __exp_tySdk as tySdk
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getGravitySdk":
            __exp_getGravitySdk = v;
            break;
        case "getTencentSdk":
            __exp_getTencentSdk = v;
            break;
        case "tySdk":
            __exp_tySdk = v;
            break;
    }
    return v;
}
var t;
__export({
    getGravitySdk: function() {
        return null
    },
    getTencentSdk: function() {
        return window.DnSdk
    }
}), void 0, __export("tySdk", null), void 0
