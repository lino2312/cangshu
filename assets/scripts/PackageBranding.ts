// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './CfigEnv';
let __exp_showPackageBranding;
export {
    __exp_showPackageBranding as showPackageBranding
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "showPackageBranding":
            __exp_showPackageBranding = v;
            break;
    }
    return v;
}
var t, n, x;
__export("showPackageBranding", function(e, t) {
    void 0 === t && (t = "logo");
    for (var i = [], r = 0, a = Object.entries(__m1.PACKAGE_BRANDING); r < a.length; r++) {
        var o = a[r],
            c = o[0],
            u = o[1][t];
        if (u) {
            var f = e.getChildByName(u);
            f && (f.active = c === __m1.default.config.operator, i.push(f))
        }
    }
    return i
}), void 0, void 0
