// @ts-nocheck
import * as __m0 from 'cc';
let __exp_LogType, __exp_LogManager;
export {
    __exp_LogType as LogType, __exp_LogManager as LogManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LogType":
            __exp_LogType = v;
            break;
        case "LogManager":
            __exp_LogManager = v;
            break;
    }
    return v;
}
var t;
void 0;
var n, x = __export("LogType", ((n = {})[n.Net = 1] = "Net", n[n.Model = 2] = "Model", n[n.Business = 4] = "Business", n[n.View = 8] = "View", n[n.Config = 16] = "Config", n[n.Trace = 32] = "Trace", n));
__export("LogManager", function() {
    function e() {
        this.tags = 0
    }
    var t = e.prototype;
    return t.setTags = function(e) {
        void 0 === e && (e = null), e && (this.tags = e)
    }, t.start = function(e) {}, t.end = function(e) {}, t.table = function(e, t) {
        this.isOpen(x.Trace)
    }, t.trace = function(e, t) {
        this.isOpen(x.Trace)
    }, t.logNet = function(e, t) {
        this.orange(x.Net, e, t)
    }, t.logModel = function(e, t) {
        this.violet(x.Model, e, t)
    }, t.logBusiness = function(e, t) {
        this.blue(x.Business, e, t)
    }, t.logView = function(e, t) {
        this.green(x.View, e, t)
    }, t.logConfig = function(e, t) {
        this.gray(x.Config, e, t)
    }, t.orange = function(e, t, n) {
        this.print(e, t, "color:#ee7700;", n)
    }, t.violet = function(e, t, n) {
        this.print(e, t, "color:Violet;", n)
    }, t.blue = function(e, t, n) {
        this.print(e, t, "color:#3a5fcd;", n)
    }, t.green = function(e, t, n) {
        this.print(e, t, "color:green;", n)
    }, t.gray = function(e, t, n) {
        this.print(e, t, "color:gray;", n)
    }, t.isOpen = function(e) {
        return 0 != (this.tags & e)
    }, t.print = function(e, t, n, x) {
        this.isOpen(e)
    }, t.stack = function(e) {
        var t = Error().stack.split("\n"),
            n = [];
        t.forEach(function(e) {
            var t, x = (e = e.substring(7)).split(" ");
            x.length < 2 ? n.push(x[0]) : n.push(((t = {})[x[0]] = x[1], t))
        });
        var x, i = [],
            r = [];
        if (e < n.length - 1)
            for (var a in n[e])
                if (2 == (r = a.split(".")).length) i = r.concat();
                else {
                    var o = (x = n[e][a]).lastIndexOf("/"),
                        c = x.lastIndexOf(".");
                    if (o > -1 && c > -1) {
                        var u = x.substring(o + 1, c);
                        i.push(u)
                    } else i.push(x)
                } return 1 == i.length ? "[" + i[0] + ".ts]" : 2 == i.length ? "[" + i[0] + ".ts->" + i[1] + "]" : ""
    }, t.getDateString = function() {
        var e = new Date,
            t = e.getHours().toString(),
            n = "";
        return n += (1 == t.length ? "0" + t : t) + ":", n += (1 == (t = e.getMinutes().toString()).length ? "0" + t : t) + ":", n += (1 == (t = e.getSeconds().toString()).length ? "0" + t : t) + ":", 1 == (t = e.getMilliseconds().toString()).length && (t = "00" + t), 2 == t.length && (t = "0" + t), n = "[" + (n += t) + "]"
    }, e
}()), void 0
