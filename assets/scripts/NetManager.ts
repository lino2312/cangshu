// @ts-nocheck
import * as __m0 from 'cc';
let __exp_NetManager;
export {
    __exp_NetManager as NetManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NetManager":
            __exp_NetManager = v;
            break;
    }
    return v;
}
var t;
void 0, __export("NetManager", function() {
    function e() {
        this._channels = {}
    }
    e.getInstance = function() {
        return this._instance || (this._instance = new e), this._instance
    };
    var t = e.prototype;
    return t.setNetNode = function(e, t) {
        void 0 === t && (t = 0), this._channels[t] = e
    }, t.removeNetNode = function(e) {
        delete this._channels[e]
    }, t.connect = function(e, t) {
        return void 0 === t && (t = 0), !!this._channels[t] && this._channels[t].connect(e)
    }, t.send = function(e, t, n) {
        void 0 === t && (t = !1), void 0 === n && (n = 0);
        var x = this._channels[n];
        return x ? x.send(e, t) : -1
    }, t.request = function(e, t, n, x, i) {
        void 0 === n && (n = !0), void 0 === x && (x = !1), void 0 === i && (i = 0);
        var r = this._channels[i];
        r && r.request(e, t, n, x)
    }, t.requestUnique = function(e, t, n, x, i) {
        void 0 === n && (n = !0), void 0 === x && (x = !1), void 0 === i && (i = 0);
        var r = this._channels[i];
        return !!r && r.requestUnique(e, t, n, x)
    }, t.close = function(e, t, n) {
        if (void 0 === n && (n = 0), this._channels[n]) return this._channels[n].closeSocket(e, t)
    }, e
}())._instance = void 0, void 0
