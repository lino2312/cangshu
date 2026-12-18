// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './CfigEnv';
import * as __m3 from './PackageSdk';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_FEEDBACK_REASONS, __exp_FeedbackService, __exp_feedbackService;
export {
    __exp_FEEDBACK_REASONS as FEEDBACK_REASONS, __exp_FeedbackService as FeedbackService, __exp_feedbackService as feedbackService
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "FEEDBACK_REASONS":
            __exp_FEEDBACK_REASONS = v;
            break;
        case "FeedbackService":
            __exp_FeedbackService = v;
            break;
        case "feedbackService":
            __exp_feedbackService = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o;
void 0;
var c = __export("FEEDBACK_REASONS", [{
        label: "虚假宣传",
        type: "fake_publicity"
    }, {
        label: "数据丢失",
        type: "data_loss"
    }, {
        label: "游戏卡顿",
        type: "game_stuck"
    }, {
        label: "广告异常",
        type: "ad_unable"
    }]),
    u = __export("FeedbackService", function() {
        var e, r = {
            czfCc: function(e) {
                return e()
            }
        };

        function u() {
            this.visible = !1, this.pending = !1, this.listeners = new Set
        }
        var f = u.prototype;
        return f.refreshAfterLogin = function() {
            if (this.visible = !1, this.usesTySdk) try {
                this.visible = !!__m3.tySdk.checkFeedback().showFeedback
            } catch (e) {
                console.warn("[FeedbackService] 无法获取反馈入口状态")
            }
            this.notify()
        }, f.subscribe = function(e) {
            var t = this;
            return this.listeners.add(e),
                function() {
                    t.listeners["delete"](e)
                }
        }, e = __m0.asyncToGenerator(function(e, t) {
            var x, r;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (!this.showFeedback) throw Error("反馈入口暂不可用");
                        if (!Number.isInteger(e) || !c[e]) throw Error("请选择反馈原因");
                        if (this.pending) throw Error("反馈正在提交，请稍候");
                        this.pending = !0, this.notify(), n.label = 1;
                    case 1:
                        return n.trys.push([1, , 3, 4]), x = t.trim().slice(0, 200), [4, __m3.tySdk.feedbackMessage(__m0.extends({
                            type: c[e].type
                        }, x ? {
                            detail: x
                        } : {}))];
                    case 2:
                        if (0 !== (null == (r = n.sent()) ? void 0 : r.status)) throw Error("反馈提交失败，请稍后重试");
                        return [3, 4];
                    case 3:
                        return this.pending = !1, this.notify(), [7];
                    case 4:
                        return [2]
                }
            })
        }), f.submit = function(t, n) {
            return e.apply(this, arguments)
        }, f.notify = function() {
            this.listeners.forEach(function(e) {
                return r.czfCc(e)
            })
        }, __m0.createClass(u, [{
            key: "usesTySdk",
            get: function() {
                return __m2.isTyPackage()
            }
        }, {
            key: "showFeedback",
            get: function() {
                return this.usesTySdk && this.visible
            }
        }, {
            key: "isSubmitting",
            get: function() {
                return this.pending
            }
        }]), u
    }());
__export("feedbackService", new u), void 0
