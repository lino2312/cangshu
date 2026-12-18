// @ts-nocheck
import * as __m0 from 'cc';

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {

    }
    return v;
}
var e, t;
void 0, "sortingPriority" in __m0.UITransform.prototype || (Object.defineProperty(__m0.UITransform.prototype, "sortingPriority", {
    get: function() {
        return this._sortingPriority
    },
    set: function(e) {
        this._sortingPriority = e
    },
    enumerable: !0
}), Object.defineProperty(__m0.UITransform.prototype, "sortingEnabled", {
    get: function() {
        return this._sortingEnabled
    },
    set: function(e) {
        this._sortingEnabled = e
    },
    enumerable: !0
})), void 0
