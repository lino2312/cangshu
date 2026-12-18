// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './CfigEnv';
let __exp_CusReport, __exp_cusRpt;
export {
    __exp_CusReport as CusReport, __exp_cusRpt as cusRpt
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CusReport":
            __exp_CusReport = v;
            break;
        case "cusRpt":
            __exp_cusRpt = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r = __export("CusReport", function() {
        var e = {
            euCPC: "✨新id"
        };

        function t() {
            this.id = "", this.appId = "wx954f18dfba43ffed", this.opReport = !0, __m1.default.config.operator == __m1.EOperator.Zy_1 ? this.appId = "wx1644b5d3f47969f0" : __m1.default.config.operator == __m1.EOperator.Zy && (this.appId = "wx954f18dfba43ffed")
        }
        var r = t.prototype;
        return r.init = function() {
            var t = __m0.sys.localStorage.getItem("usereportid");
            if (t) this.id = t, console.log("✨自定义上报id", t);
            else {
                var x = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
                this.id = "";
                for (var i = 0; i < 10; i++) {
                    var r = Math.floor(Math.random() * x.length);
                    this.id += x[r]
                }
                this.id += Date.now().toString(), console.log(e.euCPC, this.id), __m0.sys.localStorage.setItem("usereportid", this.id)
            }
            this.checkReprotState()
        }, r.trackEvent = function(e, t) {
            if (this.opReport) {
                var n = new XMLHttpRequest;
                n.onreadystatechange = function() {
                    4 == n.readyState && 200 == n.status && console.log("✨与服务器通信成功", n.responseText)
                };
                var x = {
                    event_id: e,
                    uid: this.id,
                    game_id: this.appId,
                    event_data: t
                };
                console.log("✨准备自定义上报", x), n.open("POST", __m1.default.config.httpServer.replace(/\/$/, "") + "/stat/event"), n.onerror = function(e) {
                    console.log("XMLHttpRequest 错误：", e)
                }, n.ontimeout = function(e) {
                    console.log("XMLHttpRequest 超时：", e)
                }, n.setRequestHeader("Content-Type", "application/json"), n.send(JSON.stringify(x))
            }
        }, r.checkReprotState = function() {
            var e = this,
                t = new XMLHttpRequest;
            t.onreadystatechange = function(n) {
                4 == t.readyState && 200 == t.status && (console.log("✨与服务器通信成功", t.response), e.opReport = 1 == JSON.parse(t.response).data.status)
            };
            var n = {
                game_id: this.appId
            };
            t.open("POST", __m1.default.config.httpServer.replace(/\/$/, "") + "/stat/status"), t.onerror = function(e) {
                console.log("XMLHttpRequest 错误：", e)
            }, t.ontimeout = function(e) {
                console.log("XMLHttpRequest 超时：", e)
            }, t.setRequestHeader("Content-Type", "application/json"), t.send(JSON.stringify(n))
        }, t
    }()),
    a = __export("cusRpt", new r);
window.cusRpt = a, void 0
