// @ts-nocheck
import * as __m0 from 'cc';
let __exp_EventManager;
export {
    __exp_EventManager as EventManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EventManager":
            __exp_EventManager = v;
            break;
    }
    return v;
}
var t, n = {
    EkJwk: "EventManager"
};
void 0, __export("EventManager", function() {
    function e() {
        this.totalEventList = {}
    }
    var t = e.prototype;
    return t.on = function(e, t, n) {
        if (null != e && null != t && null != n) {
            var x = this.totalEventList[e];
            x || (x = this.totalEventList[e] = {}), x[t], x[t] = n
        }
    }, t.emit = function(e, t, n) {
        var x = this.totalEventList[e];
        if (x)
            for (var i in x) {
                var r = x[i];
                r && r(t)
            }
    }, t.off = function(e, t) {
        var n = this.totalEventList[e];
        n && (n[t] && delete n[t], 0 == Object.keys(n).length && delete this.totalEventList[e])
    }, t.offById = function(e) {
        for (var t in this.totalEventList) {
            var n = this.totalEventList[t];
            if (n)
                for (var x in n) x == e && delete n[e]
        }
    }, e
}()), void 0
