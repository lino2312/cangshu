// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EventConfig';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_NetTipsType, __exp_NetNodeState, __exp_NetNode;
export {
    __exp_NetTipsType as NetTipsType, __exp_NetNodeState as NetNodeState, __exp_NetNode as NetNode
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NetTipsType":
            __exp_NetTipsType = v;
            break;
        case "NetNodeState":
            __exp_NetNodeState = v;
            break;
        case "NetNode":
            __exp_NetNode = v;
            break;
    }
    return v;
}
var n, x, i, r;
void 0;
var a, o, c = __export("NetTipsType", ((a = {})[a.Connecting = 0] = "Connecting", a[a.ReConnecting = 1] = "ReConnecting", a[a.Requesting = 2] = "Requesting", a)),
    u = __export("NetNodeState", ((o = {})[o.Closed = 0] = "Closed", o[o.Connecting = 1] = "Connecting", o[o.Checking = 2] = "Checking", o[o.Working = 3] = "Working", o));
__export("NetNode", function() {
    function e() {
        this._connectOptions = null, this._autoReconnect = 0, this._isSocketInit = !1, this._isSocketOpen = !1, this._state = u.Closed, this._socket = null, this._networkTips = null, this._protocolHelper = null, this._connectedCallback = null, this._disconnectCallback = null, this._callbackExecuter = null, this._keepAliveTimer = null, this._receiveMsgTimer = null, this._reconnectTimer = null, this._heartTime = 1e4, this._receiveTime = 6e6, this._reconnetTimeOut = 8e6, this._requests = [], this._listener = {}, this._loginCallback = null
    }
    var x = e.prototype;
    return x.init = function(e, t, n, x) {
        void 0 === n && (n = null), void 0 === x && (x = null), this._socket = e, this._protocolHelper = t, this._networkTips = n, this._callbackExecuter = x || function(e, t) {
            e.callback.call(e.target, t)
        }
    }, x.connect = function(e) {
        return !(!this._socket || this._state != u.Closed) && (this._isSocketInit || this.initSocket(), this._state = u.Connecting, this._socket.connect(e) ? (null == this._connectOptions && "number" == t._(e.autoReconnect) && (this._autoReconnect = e.autoReconnect), this._connectOptions = e, this.updateNetTips(c.Connecting, !0), !0) : (this.updateNetTips(c.Connecting, !1), !1))
    }, x.initSocket = function() {
        var e = this;
        this._socket && (this._socket.onConnected = function(t) {
            e.onConnected(t)
        }, this._socket.onMessage = function(t) {
            e.onMessage(t)
        }, this._socket.onError = function(t) {
            e.onError(t)
        }, this._socket.onClosed = function(t) {
            e.onClosed(t)
        }, this._isSocketInit = !0)
    }, x.updateNetTips = function(e, t) {
        this._networkTips && (e == c.Requesting ? this._networkTips.requestTips(t) : e == c.Connecting ? this._networkTips.connectTips(t) : e == c.ReConnecting && this._networkTips.reconnectTips(t))
    }, x.onConnected = function(e) {
        var t = this;
        this._isSocketOpen = !0, null !== this._connectedCallback ? (this._state = u.Checking, this._connectedCallback(function() {
            t.onChecked()
        })) : this.onChecked(), this._loginCallback && this._loginCallback()
    }, x.onChecked = function() {
        this._state = u.Working, this.updateNetTips(c.Connecting, !1), this.updateNetTips(c.ReConnecting, !1);
        var e = this._requests.concat();
        if (e.length > 0) {
            for (var t = 0; t < e.length;) {
                var n = e[t];
                this._socket.send(n.buffer), null == n.rspObject || "" != n.rspCmd ? e.splice(t, 1) : ++t
            }
            this.updateNetTips(c.Requesting, this._requests.length > 0)
        }
    }, x.onMessage = function(e) {
        var t = JSON.parse(e.toString());
        if (t.toUid && (t.to_uid = parseInt(t.toUid)), t.fromUid && (t.from_uid = parseInt(t.fromUid)), this._protocolHelper.checkResponsePackage(t)) {
            this._protocolHelper.handlerResponsePackage(t) || this._networkTips && this._networkTips.responseErrorCode(t.code);
            var x = this._protocolHelper.getPackageId(t);
            if (this._requests.length > 0) {
                for (var i in this._requests) {
                    var r = this._requests[i];
                    if (r.rspCmd == x && r.rspObject) {
                        this._callbackExecuter(r.rspObject, t.data), this._requests.splice(parseInt(i), 1);
                        break
                    }
                }
                0 == this._requests.length && this.updateNetTips(c.Requesting, !1)
            }
            var a = this._listener[x];
            if (null != a)
                for (var o, u = __m0.createForOfIteratorHelperLoose(a); !(o = u()).done;) {
                    var f = o.value;
                    this._callbackExecuter(f, t.data)
                }
            this.onMessageCommon(x, t.data)
        }
    }, x.onMessageCommon = function(e, t) {}, x.onError = function(e) {}, x.onClosed = function(e) {
        var t = this;
        this.clearTimer(), this._disconnectCallback && !this._disconnectCallback() || (this.isAutoReconnect() ? (this.updateNetTips(c.ReConnecting, !0), this._reconnectTimer = setTimeout(function() {
            t._socket.close(), t._state = u.Closed, t.connect(t._connectOptions), t._autoReconnect > 0 && (t._autoReconnect -= 1)
        }, this._reconnetTimeOut)) : this._state = u.Closed, __m2.GameApp.event.emit(__m3.EventMessage.GameServerDisconnected))
    }, x.close = function(e, t) {
        this.clearTimer(), this._listener = {}, this._requests.length = 0, this._networkTips && (this._networkTips.connectTips(!1), this._networkTips.reconnectTips(!1), this._networkTips.requestTips(!1)), this._socket ? this._socket.close(e, t) : this._state = u.Closed
    }, x.closeSocket = function(e, t) {
        this._socket && this._socket.close(e, t)
    }, x.send = function(e, t) {
        return void 0 === t && (t = !1), this._state == u.Working || t ? this._socket.send(e) : this._state == u.Checking || this._state == u.Connecting ? (this._requests.push({
            buffer: e,
            rspCmd: "",
            rspObject: null
        }), 0) : -1
    }, x.ordinaryRequest = function(e) {
        if (this._state == u.Working) {
            var t = {
                fromUid: e.from_uid + "",
                action: e.action
            };
            e.data && (t.data = e.data), e.rid && (t.rid = e.rid), e.rType && (t.rType = e.rType);
            var n = JSON.stringify(t);
            this._socket.send(n)
        }
    }, x.request = function(e, t, n, x) {
        void 0 === n && (n = !0), void 0 === x && (x = !1);
        var i = this._protocolHelper.handlerRequestPackage(e);
        this.base_request(e, i, t, n, x)
    }, x.requestUnique = function(e, t, n, x) {
        void 0 === n && (n = !0), void 0 === x && (x = !1);
        for (var i = this._protocolHelper.handlerRequestPackage(e), r = 0; r < this._requests.length; ++r)
            if (this._requests[r].rspCmd == i) return !1;
        return this.base_request(e, i, t, n, x), !0
    }, x.base_request = function(e, t, n, x, i) {
        void 0 === x && (x = !0), void 0 === i && (i = !1);
        var r = JSON.stringify(e);
        (this._state == u.Working || i) && this._socket.send(r), this._requests.push({
            buffer: r,
            rspCmd: t,
            rspObject: n
        }), x && this.updateNetTips(c.Requesting, !0)
    }, x.setResponeHandler = function(e, t, n) {
        return null != t && (this._listener[e] = [{
            target: n,
            callback: t
        }], !0)
    }, x.addResponeHandler = function(e, t, n) {
        if (null == t) return !1;
        var x = {
            target: n,
            callback: t
        };
        return null == this._listener[e] ? this._listener[e] = [x] : -1 == this.getNetListenersIndex(e, x) && this._listener[e].push(x), !0
    }, x.removeResponeHandler = function(e, t, n) {
        if (null != this._listener[e] && null != t) {
            var x = this.getNetListenersIndex(e, {
                target: n,
                callback: t
            }); - 1 != x && this._listener[e].splice(x, 1)
        }
    }, x.cleanListeners = function(e) {
        void 0 === e && (e = ""), "" == e ? this._listener = {} : delete this._listener[e]
    }, x.getNetListenersIndex = function(e, t) {
        for (var n = -1, x = 0; x < this._listener[e].length; x++) {
            var i = this._listener[e][x];
            if (i.callback == t.callback && i.target == t.target) {
                n = x;
                break
            }
        }
        return n
    }, x.resetReceiveMsgTimer = function() {
        var e = this;
        null !== this._receiveMsgTimer && clearTimeout(this._receiveMsgTimer), this._receiveMsgTimer = setTimeout(function() {
            e._socket.close()
        }, this._receiveTime)
    }, x.resetHearbeatTimer = function() {
        var e = this;
        null !== this._keepAliveTimer && clearTimeout(this._keepAliveTimer), this._keepAliveTimer = setTimeout(function() {
            e.send(e._protocolHelper.getHearbeat())
        }, this._heartTime)
    }, x.clearTimer = function() {
        null !== this._receiveMsgTimer && clearTimeout(this._receiveMsgTimer), null !== this._keepAliveTimer && clearTimeout(this._keepAliveTimer), null !== this._reconnectTimer && clearTimeout(this._reconnectTimer)
    }, x.isAutoReconnect = function() {
        return 0 != this._autoReconnect
    }, x.rejectReconnect = function() {
        this._autoReconnect = 0, this.clearTimer()
    }, e
}()), void 0
