// @ts-nocheck
import * as __m0 from 'cc';
let __exp_NetProtocolProtobuf;
export {
    __exp_NetProtocolProtobuf as NetProtocolProtobuf
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NetProtocolProtobuf":
            __exp_NetProtocolProtobuf = v;
            break;
    }
    return v;
}
var t;
void 0, __export("NetProtocolProtobuf", function() {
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
        return 1 == e.code && (e.isCompress, e.data = JSON.parse(e.data), !0)
    }, t.handlerRequestPackage = function(e) {
        var t = e.cmd;
        return e.callback = t, e.isCompress, t
    }, t.getPackageId = function(e) {
        return e.type
    }, e
}()), void 0
