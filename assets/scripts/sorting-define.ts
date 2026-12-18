// @ts-nocheck
import * as __m0 from 'cc';
let __exp_SortingLayer, __exp_ORDER_IN_LAYER_MAX;
export {
    __exp_SortingLayer as SortingLayer, __exp_ORDER_IN_LAYER_MAX as ORDER_IN_LAYER_MAX
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SortingLayer":
            __exp_SortingLayer = v;
            break;
        case "ORDER_IN_LAYER_MAX":
            __exp_ORDER_IN_LAYER_MAX = v;
            break;
    }
    return v;
}
var t;
var n;
void 0, __export("SortingLayer", ((n = {})[n.DEFAULT = 0] = "DEFAULT", n[n.TOPITEM = 1] = "TOPITEM", n[n.PLAYER = 2] = "PLAYER", n)), __export("ORDER_IN_LAYER_MAX", 1e5), void 0
