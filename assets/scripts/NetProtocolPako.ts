// @ts-nocheck
import * as __m0 from 'cc';
let __exp_NetProtocolPako;
export {
    __exp_NetProtocolPako as NetProtocolPako
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NetProtocolPako":
            __exp_NetProtocolPako = v;
            break;
    }
    return v;
}
var t;
void 0, __export("NetProtocolPako", function() {
    function e() {}
    var t = e.prototype;
    return t.getHeadlen = function() {
        return 0
    }, t.getHearbeat = function() {
        return ""
    }, t.getPackageLen = function(e) {
        return e.toString().length
    }, t.checkResponsePackage = function(e) {
        return !0
    }, t.handlerResponsePackage = function(e) {
        return "string" == typeof e.data && (e.data.length > 0 ? e.data = JSON.parse(e.data) : e.data = {}), e.data.from_uid = e.from_uid, e.data.to_uid = e.to_uid, e.data.action = e.action + "", !0
    }, t.handlerRequestPackage = function(e) {
        var t, n = e.cmd;
        return e.callback = n, e.isCompress && (t = e.data, e.data = pako.gzip(t, {
            to: "string"
        })), n
    }, t.getPackageId = function(e) {
        return e.action
    }, e
}()), void 0
