// @ts-nocheck
import * as __m0 from 'cc';
let __exp_WebSock;
export {
    __exp_WebSock as WebSock
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "WebSock":
            __exp_WebSock = v;
            break;
    }
    return v;
}
var t;
void 0, __export("WebSock", function() {
    function e() {
        this._ws = null, this.onConnected = null, this.onMessage = null, this.onError = null, this.onClosed = null
    }
    var t = e.prototype;
    return t.connect = function(e) {
        var t = this;
        if (this._ws && this._ws.readyState === WebSocket.CONNECTING) return !1;
        var n = null;
        if (e.url) n = e.url;
        else {
            var x = e.ip,
                i = e.port;
            n = e.protocol + "://" + x + ":" + i
        }
        return this._ws = new WebSocket(n), this._ws.binaryType = e.binaryType ? e.binaryType : "arraybuffer", this._ws.onmessage = function(e) {
            (0, t.onMessage)(e.data)
        }, this._ws.onopen = this.onConnected, this._ws.onerror = this.onError, this._ws.onclose = this.onClosed, !0
    }, t.send = function(e) {
        var t;
        return this._ws && (t = this._ws.readyState, t == WebSocket.OPEN) ? (this._ws.send(e), 1) : -1
    }, t.close = function(e, t) {
        this._ws && this._ws.close(e, t)
    }, e
}()), void 0
