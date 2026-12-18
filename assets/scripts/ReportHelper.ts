// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './CusReport';
import * as __m2 from './CfigEnv';
let __exp_ReportHelper, __exp_reporter;
export {
    __exp_ReportHelper as ReportHelper, __exp_reporter as reporter
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ReportHelper":
            __exp_ReportHelper = v;
            break;
        case "reporter":
            __exp_reporter = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
var r = __export("ReportHelper", function() {
    function e() {
        this.saveName = "reportData", this.todayStr = void 0, this.gameTime = void 0, this.todayTime = void 0, this.todayAdCount = void 0, this.regdate = void 0, this.userType = void 0, this.enterlvtime = void 0, this.adnum = void 0, this.isInLv = !1, this.lvTime = void 0, this.lvCount = 0, this.ticketnum = void 0, this.reportPro = .1
    }
    var t = e.prototype;
    return t.init = function() {
        console.log("✨上报初始化"), this.todayStr = this.getTodayStr();
        var e = __m0.sys.localStorage.getItem(this.saveName);
        if (e) {
            var t = JSON.parse(e);
            this.regdate = t.regdate, this.todayStr !== t.todayStr ? this.isNewDay() : (this.todayTime = t.todayTime ? t.todayTime : 0, this.todayAdCount = t.todayAdCount ? t.todayAdCount : 0, this.lvCount = t.lvCount ? t.lvCount : 0), this.todayStr == t.regdate ? this.userType = "新用户" : this.userType = "老用户"
        } else this.userType = "新用户", this.regdate = this.todayStr, this.isNewDay();
        this.gameTime = 0, __m1.cusRpt.init()
    }, t.saveLs = function() {
        __m0.sys.localStorage.setItem(this.saveName, JSON.stringify({
            todayTime: this.todayTime,
            todayAdCount: this.todayAdCount,
            regdate: this.regdate,
            todayStr: this.todayStr,
            lvCount: this.lvCount
        }))
    }, t.getTodayStr = function() {
        var e = new Date,
            t = e.getFullYear(),
            n = e.getMonth() + 1,
            x = e.getDate();
        return t.toString() + "/" + n.toString() + "/" + x.toString()
    }, t.isNewDay = function() {
        this.todayTime = 0, this.todayAdCount = 0, this.lvCount = 0, this.saveLs()
    }, t.onTickSec = function() {}, t.reportEnter_game = function(e) {
        this.report("enter_game", {
            enter_game_scene: e
        })
    }, t.reportEnterLv = function(e) {
        this.adnum = 0, this.enterlvtime = Date.now(), this.isInLv = !0, this.report("enter_lv", {
            level_id: e
        })
    }, t.reportGameLose = function(e, t) {
        var n = Math.floor((Date.now() - this.enterlvtime) / 1e3);
        this.report("level_loss", {
            level_id: e,
            shengyunum: t,
            lvtime: n
        })
    }, t.reportGamePass = function(e) {
        var t = Math.floor((Date.now() - this.enterlvtime) / 1e3);
        this.report("game_win", {
            level_id: e,
            lvtime: t
        })
    }, t.reportAdRwd = function(e, t) {
        this.report("ad_getreward", {
            adbtn_name: t,
            level_id: e
        })
    }, t.report = function(e, t) {
        t.version = __m2.default.config.version, t.regdate = this.regdate, t.use_type = this.userType, console.log("✨准备上报" + e + ",数据", t), __m1.cusRpt.trackEvent(e, t)
    }, e
}());
__export("reporter", new r), void 0
