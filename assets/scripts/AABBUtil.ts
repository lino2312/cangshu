// @ts-nocheck
import * as __m0 from 'cc';
let __exp_AABBUtil;
export {
    __exp_AABBUtil as AABBUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AABBUtil":
            __exp_AABBUtil = v;
            break;
    }
    return v;
}
var t;
void 0, __export("AABBUtil", function() {
    function e() {}
    return e.isPointInside = function(e, t) {
        var n = e.x - t.center.x,
            x = e.y - t.center.y,
            i = e.z - t.center.z;
        return Math.abs(n) <= t.halfExtents.x && Math.abs(x) <= t.halfExtents.y && Math.abs(i) <= t.halfExtents.z
    }, e
}()), void 0
