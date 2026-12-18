// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './ThinkingData';
import * as __m4 from './events';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_LevelEntryRun, __exp_levelEntryFeedback;
export {
    __exp_LevelEntryRun as LevelEntryRun, __exp_levelEntryFeedback as levelEntryFeedback
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LevelEntryRun":
            __exp_LevelEntryRun = v;
            break;
        case "levelEntryFeedback":
            __exp_levelEntryFeedback = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m;
void 0;
var g = function() {
        var e, t;
        return null != (e = null == (t = globalThis.performance) || null == t.now ? void 0 : t.now()) ? e : Date.now()
    },
    y = function() {},
    _ = {
        request: "正在连接服务器",
        background: "正在准备关卡背景",
        page: "正在打开关卡",
        resources: "正在加载关卡资源",
        board: "正在摆放物品"
    },
    S = function() {
        function e() {
            this.label = null, this.panel = null
        }
        var t = e.prototype;
        return t.show = function(e) {
            var t;
            if (null == (t = this.panel) || !t.isValid) {
                var n, x = null == (n = __m2.GameApp.Layer) ? void 0 : n.Top;
                if (null == x || !x.isValid) return;
                var i = this.panel = new __m1.Node("LevelEntryStatus");
                i.layer = __m1.Layers.Enum.UI_2D, i.parent = x, i.addComponent(__m1.UITransform).setContentSize(500, 58);
                var r = i.addComponent(__m1.Widget);
                r.isAlignBottom = r.isAlignHorizontalCenter = !0, r.bottom = 148, r.horizontalCenter = 0, r.alignMode = __m1.Widget.AlignMode.ON_WINDOW_RESIZE, r.updateAlignment();
                var a = i.addComponent(__m1.Graphics);
                a.fillColor = new __m1.Color(34, 30, 31, 225), a.roundRect(-250, -29, 500, 58, 23), a.fill();
                var o = new __m1.Node("Message");
                o.layer = i.layer, o.parent = i, o.addComponent(__m1.UITransform).setContentSize(472, 54), this.label = o.addComponent(__m1.Label), this.label.fontSize = 26, this.label.lineHeight = 40, this.label.horizontalAlign = __m1.Label.HorizontalAlign.CENTER, this.label.verticalAlign = __m1.Label.VerticalAlign.CENTER, this.label.overflow = __m1.Label.Overflow.CLAMP
            }
            this.panel.active = !0, this.label.string = e
        }, t.hide = function() {
            var e;
            null != (e = this.panel) && e.isValid && (this.panel.active = !1)
        }, t.dispose = function() {
            var e;
            this.hide(), null == (e = this.panel) || e.destroy(), this.panel = null, this.label = null
        }, e
    }(),
    w = 0,
    k = __export("LevelEntryRun", function() {
        function e(e, x, i, r) {
            var a = this;
            this.id = Date.now().toString(36) + "-" + (++w).toString(36) + "-" + Math.random().toString(36).slice(2, 9), this.started = g(), this.lastTick = this.started, this.backgroundMs = 0, this.retryMs = 0, this.retryCount = 0, this.retryHolds = 0, this.retryTextUntil = 0, this.interactiveMs = null, this.done = !1, this.stages = new Set, this.totals = new Map, this.failedStage = void 0, this.status = new S, this.timer = void 0, this.refresh = function() {
                if (clearTimeout(a.timer), a.active && a.visible && !a.retryHolds) {
                    var e = a.sample(),
                        x = "正在进入第 " + a.level + " 关";
                    if (e < a.retryTextUntil) x = "正在重试";
                    else if (e >= 400) {
                        for (var i, r, o = __m0.createForOfIteratorHelperLoose(a.stages); !(r = o()).done;) i = r.value;
                        i && (x = "function" == t._(i.text) ? i.text() : i.text)
                    }
                    var c = "." ["repeat"](1 + Math.floor(e / 400) % 3);
                    a.status.show(x.replace(/[.…]+$/, "") + c), a.timer = setTimeout(a.refresh, Math.max(1, Math.ceil(400 - e % 400)))
                } else a.status.hide()
            }, this.source = e, this.level = x, this.visible = i, this.onEnded = r, this.emit("levelEntryStart", {}), this.refresh()
        }
        var r = e.prototype;
        return r.sample = function() {
            var e = Math.max(this.lastTick, g()),
                t = e - this.lastTick;
            return this.visible ? this.retryHolds && (this.retryMs += t) : this.backgroundMs += t, this.lastTick = e, e - this.started - this.backgroundMs - this.retryMs
        }, r.stage = function(e, t) {
            var n, x = this;
            if (!this.active) return y;
            var i = {
                name: e,
                text: null != (n = null != t ? t : _[e]) ? n : "正在准备关卡",
                start: this.sample()
            };
            return this.stages.add(i), this.refresh(),
                function(t) {
                    void 0 === t && (t = "success"), x.stages["delete"](i) && (x.addDuration(i, x.sample()), "fail" === t && (x.failedStage = e), x.refresh())
                }
        }, r.addDuration = function(e, t) {
            var n;
            this.totals.set(e.name, (null != (n = this.totals.get(e.name)) ? n : 0) + t - e.start)
        }, r.waitForRetry = function(e) {
            var t = this;
            if (void 0 === e && (e = !0), !this.active) return y;
            this.sample(), 0 == this.retryHolds++ && this.retryCount++, this.refresh();
            var n = !1;
            return function() {
                if (!n && !t.done) {
                    n = !0;
                    var x = t.sample();
                    t.retryHolds--, !t.retryHolds && e && (t.retryTextUntil = x + 700), t.refresh()
                }
            }
        }, r.foreground = function(e) {
            this.done || e === this.visible || (this.sample(), this.visible = e, this.refresh())
        }, r.complete = function() {
            this.active && (this.closeStages(), this.interactiveMs = this.lastTick - this.started - this.backgroundMs, this.finish("success"))
        }, r.fail = function(e) {
            this.finish("fail", e)
        }, r.cancel = function(e) {
            this.finish("cancelled", e)
        }, r.closeStages = function() {
            for (var e, t = this.sample(), x = __m0.createForOfIteratorHelperLoose(this.stages); !(e = x()).done;) {
                var i = e.value;
                this.addDuration(i, t)
            }
            this.stages.clear()
        }, r.finish = function(e, t) {
            if (!this.done) {
                this.done = !0, this.closeStages(), clearTimeout(this.timer), this.status.dispose();
                for (var x, i = this.lastTick - this.started, r = {
                        result: e,
                        reason: t,
                        duration_ms: Math.round(i),
                        foreground_duration_ms: Math.round(i - this.backgroundMs),
                        app_background_ms: Math.round(this.backgroundMs),
                        retry_wait_ms: Math.round(this.retryMs),
                        retry_prompt_count: this.retryCount,
                        interactive_ms: null === this.interactiveMs ? void 0 : Math.round(this.interactiveMs),
                        failed_stage: this.failedStage
                    }, a = __m0.createForOfIteratorHelperLoose(this.totals); !(x = a()).done;) {
                    var o = x.value,
                        c = o[0],
                        u = o[1];
                    r[c + "_ms"] = Math.round(u)
                }
                this.emit("levelEntryEnd", r), this.onEnded()
            }
        }, r.emit = function(e, t) {
            __m3.thinkingData.track(e, __m0.extends({
                schema_version: 1,
                entry_id: this.id,
                entry_mode: this.source,
                level: this.level
            }, t))
        }, __m0.createClass(e, [{
            key: "active",
            get: function() {
                return !this.done && null === this.interactiveMs
            }
        }]), e
    }());
__export("levelEntryFeedback", new(function() {
    function e() {
        this.current = null, this.listening = !1, this.visible = !0
    }
    var t = e.prototype;
    return t.begin = function(e, t) {
        var n, x = this;
        this.listening || (this.listening = !0, __m1.game.on(__m1.Game.EVENT_SHOW, function() {
            return x.foreground(!0)
        }), __m1.game.on(__m1.Game.EVENT_HIDE, function() {
            return x.foreground(!1)
        }), __m4.platformEvent.on(function(e) {
            e.onHide && x.foreground(!1), e.onShow && x.foreground(!0)
        })), null == (n = this.current) || n.cancel("superseded");
        var i = new k(e, t, this.visible, function() {
            x.current === i && (x.current = null)
        });
        return this.current = i, i
    }, t.foreground = function(e) {
        var t;
        this.visible = e, null == (t = this.current) || t.foreground(e)
    }, e
}())), void 0
