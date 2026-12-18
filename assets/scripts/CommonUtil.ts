// @ts-nocheck
import * as __m0 from 'cc';
let __exp_CommonUtil;
export {
    __exp_CommonUtil as CommonUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CommonUtil":
            __exp_CommonUtil = v;
            break;
    }
    return v;
}
var t;
void 0, __export("CommonUtil", function() {
    function e() {}
    return e.createUUID = function() {
        return n.create()
    }, e
}());
var n = new(function() {
    function e() {
        this.index = 0
    }
    return e.prototype.create = function() {
        return this.index++ > 1e7 && (this.index = 0), Date.now() + "-" + this.index
    }, e
}());
void 0
