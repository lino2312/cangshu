// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './GameApp';
import * as __m4 from './GameUIConfig';
import * as __m5 from './SoundConfig';
import * as __m6 from './FeedbackService';
import * as __m7 from './UIStyle';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_FeedbackPopup;
export {
    __exp_FeedbackPopup as FeedbackPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "FeedbackPopup":
            __exp_FeedbackPopup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C;
void 0;
var L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q = __m1._decorator.ccclass,
    J = __m1._decorator.property,
    K = new __m1.Color(226, 112, 24),
    Y = new __m1.Color(118, 80, 18),
    Z = new __m1.Color(158, 125, 101),
    PANEL_W = 640,
    PANEL_H = 840;
__export("FeedbackPopup", (L = q("FeedbackPopup"), E = J(__m1.SpriteFrame), M = J(__m1.SpriteFrame), O = J(__m1.SpriteFrame), N = J(__m1.SpriteFrame), R = J(__m1.SpriteFrame), D = J(__m1.SpriteFrame), B = J(__m1.SpriteFrame), L((F = __m0.applyDecoratedDescriptor((U = function(e) {
    var t, o = {
        HfiDK: function(e, t) {
            return e + t
        }
    };

    function c() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "panelFrame", F, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "closeFrame", G, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "dividerFrame", V, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "checkedFrame", j, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "uncheckedFrame", H, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "inputFrame", z, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "submitFrame", W, __m0.assertThisInitialized(t)), t.content = null, t.options = [], t.selectedReason = -1, t.description = null, t.inputOutline = null, t.counter = null, t.status = null, t.submitLabel = null, t.submitButton = null, t.submitBackground = null, t.unsubscribeFeedback = null, t.submitting = !1, t.closing = !1, t.contentScale = 1, t
    }
    __m0.inheritsLoose(c, e);
    var f = c.prototype;
    return f.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), this.content = this.makeNode("Content", this.node, PANEL_W, PANEL_H), this.image(this.content, this.panelFrame, !0), this.content.addComponent(__m1.BlockInputEvents), this.buildHeader(), this.buildReasons(), this.buildDescription(), this.buildSubmit(), this.unsubscribeFeedback = __m6.feedbackService.subscribe(function() {
            return t.updateSubmitState()
        }), this.updateSubmitState(), this.fitToScreen(), __m1.view.on("canvas-resize", this.fitToScreen, this), this.content.setScale(__m7.UIStyle.POPUP_FROM * this.contentScale, __m7.UIStyle.POPUP_FROM * this.contentScale, 1), __m1.tween(this.content).to(__m7.UIStyle.POPUP_IN, {
            scale: new __m1.Vec3(this.contentScale, this.contentScale, 1)
        }, {
            easing: "backOut"
        }).start()
    }, f.buildHeader = function() {
        var e = this,
            t = this.text("Title", "投诉与反馈", this.content, 0, 358, 420, 64, 40, __m7.UIStyle.CREAM);
        t.horizontalAlign = __m1.Label.HorizontalAlign.CENTER, t.enableOutline = !0, t.outlineColor = __m7.UIStyle.DARK_OUTLINE, t.outlineWidth = 4;
        var n = this.makeNode("Close", this.content, 90, 90, 268, 358);
        this.image(this.makeNode("Icon", n, 72, 72), this.closeFrame), this.button(n, function() {
            return e.close()
        })
    }, f.buildReasons = function() {
        var e = this;
        this.text("ReasonTitle", "反馈原因", this.content, -132, 238, 220, 44, 30, Y), this.text("Required", "*", this.content, -98, 238, 24, 44, 30, K), __m6.FEEDBACK_REASONS.forEach(function(t, n) {
            var x = t.label,
                i = e.makeNode("Reason" + n, e.content, 230, 60, n % 2 == 0 ? -127 : 123, n < 2 ? 172 : 104),
                r = e.image(e.makeNode("Radio", i, 52, 38, -89, 0), e.uncheckedFrame),
                a = e.text("Text", x, i, 34, 0, 170, 44, 28, Z);
            e.options.push({
                icon: r,
                label: a
            }), e.button(i, function() {
                return e.selectReason(n)
            })
        }), this.selectReason(this.selectedReason, !1)
    }, f.buildDescription = function() {
        var e = this;
        this.text("DescriptionTitle", "具体描述", this.content, -132, 36, 220, 44, 30, Y);
        var t = this.makeNode("InputBackground", this.content, 484, 150, 0, -66),
            g = t.addComponent(__m1.Graphics);
        g.lineWidth = 3, g.fillColor = new __m1.Color(255, 251, 240), g.strokeColor = new __m1.Color(214, 186, 150), g.roundRect(-242, -75, 484, 150, 18), g.fill(), g.stroke(), this.inputOutline = this.makeNode("FocusOutline", t, 484, 150);
        var n = this.inputOutline.addComponent(__m1.Graphics);
        n.lineWidth = 4, n.strokeColor = K, n.roundRect(-242, -75, 484, 150, 18), n.stroke(), this.inputOutline.active = !1;
        var x = this.makeNode("Description", t, 444, 118);
        this.description = x.addComponent(__m1.EditBox), this.description.inputMode = __m1.EditBox.InputMode.ANY, this.description.inputFlag = __m1.EditBox.InputFlag.DEFAULT, this.description.maxLength = 200, this.description.placeholder = "请详细描述投诉或反馈原因";
        for (var i = 0, r = [this.description.textLabel, this.description.placeholderLabel]; i < r.length; i++) {
            var a = r[i];
            a.node.getComponent(__m1.UITransform).setAnchorPoint(0, 1), a.fontSize = 26, a.lineHeight = 36, a.horizontalAlign = __m1.Label.HorizontalAlign.LEFT, a.verticalAlign = __m1.Label.VerticalAlign.TOP, a.overflow = __m1.Label.Overflow.CLAMP
        }
        this.description.textLabel.color = Y, this.description.placeholderLabel.color = new __m1.Color(196, 172, 146), x.on(__m1.EditBox.EventType.EDITING_DID_BEGAN, function() {
            e.inputOutline.active = !0, e.status.string = ""
        }, this), x.on(__m1.EditBox.EventType.EDITING_DID_ENDED, function() {
            e.inputOutline.active = !1
        }, this), x.on(__m1.EditBox.EventType.TEXT_CHANGED, function() {
            e.counter.string = e.description.string.length + "/200", e.status.string = ""
        }, this), t.on(__m1.Node.EventType.TOUCH_END, function() {
            e.submitting || __m6.feedbackService.isSubmitting || e.description.focus()
        }, this), this.counter = this.text("Counter", "0/200", this.content, 172, -164, 140, 32, 22, Z), this.counter.horizontalAlign = __m1.Label.HorizontalAlign.RIGHT
    }, f.buildSubmit = function() {
        var e = this,
            t = this.makeNode("Submit", this.content, 410, 141, 0, -286);
        this.submitBackground = this.image(t, this.submitFrame, !1), this.submitLabel = this.text("Text", "提交", t, 0, 12, 300, 70, 48, __m1.Color.WHITE), this.submitLabel.horizontalAlign = __m1.Label.HorizontalAlign.CENTER, this.submitLabel.enableOutline = !0, this.submitLabel.outlineColor = __m7.UIStyle.BTN_OUTLINE, this.submitLabel.outlineWidth = 4, this.submitButton = this.button(t, function() {
            e.submitFeedback()
        }), this.status = this.text("Status", "", this.content, -72, -164, 340, 32, 22, __m7.UIStyle.WARN)
    }, f.selectReason = function(e, t) {
        var n = this;
        if (void 0 === t && (t = !0), !this.submitting && !__m6.feedbackService.isSubmitting) {
            if (this.selectedReason = e, this.options.forEach(function(t, x) {
                    t.icon.spriteFrame = x === e ? n.checkedFrame : n.uncheckedFrame, t.label.color = x === e ? K : Z, __m1.Tween.stopAllByTarget(t.icon.node), t.icon.node.setScale(1, 1, 1)
                }), t) {
                var x = this.options[e].icon.node;
                x.setScale(.8, .8, 1), __m1.tween(x).to(.15, {
                    scale: __m1.Vec3.ONE
                }, {
                    easing: "backOut"
                }).start(), this.status.string = ""
            }
            this.submitButton && this.updateSubmitState()
        }
    }, f.updateSubmitState = function() {
        var e = this.submitting || __m6.feedbackService.isSubmitting,
            t = this.selectedReason >= 0 && __m6.feedbackService.showFeedback && !e;
        this.submitButton.interactable = t, this.submitBackground.grayscale = !t, this.submitBackground.color = t ? __m1.Color.WHITE : new __m1.Color(225, 215, 205), this.submitLabel.outlineColor = t ? __m7.UIStyle.BTN_OUTLINE : new __m1.Color(128, 118, 108), this.submitLabel.string = e ? "提交中…" : "提交", this.description.enabled = !e
    }, t = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    if (this.submitting || this.closing || __m6.feedbackService.isSubmitting || this.selectedReason < 0) return [3, 5];
                    this.description.blur(), this.submitting = !0, this.status.string = "", this.updateSubmitState(), e.label = 1;
                case 1:
                    return e.trys.push([1, 3, 4, 5]), [4, __m6.feedbackService.submit(this.selectedReason, this.description.string)];
                case 2:
                    return e.sent(), __m3.GameApp.Layer.toast("反馈已提交。"), this.isValid && !this.closing && this.close(), [3, 5];
                case 3:
                    return e.sent(), this.isValid && !this.closing && (this.status.string = "提交失败，请稍后重试"), [3, 5];
                case 4:
                    return this.submitting = !1, this.isValid && !this.closing && this.updateSubmitState(), [7];
                case 5:
                    return [2]
            }
        })
    }), f.submitFeedback = function() {
        return t.apply(this, arguments)
    }, f.close = function() {
        this.closing || (this.closing = !0, this.description.blur(), __m1.Tween.stopAllByTarget(this.content), __m1.tween(this.content).to(__m7.UIStyle.POPUP_OUT, {
            scale: new __m1.Vec3(.9 * this.contentScale, .9 * this.contentScale, 1)
        }).call(function() {
            return __m3.GameApp.Layer.remove(__m4.ViewName.FeedbackPopup)
        }).start())
    }, f.fitToScreen = function() {
        var e = __m1.view.getVisibleSize();
        this.contentScale = Math.min(1, (e.width - 40) / PANEL_W, (e.height - 64) / PANEL_H), __m1.Tween.stopAllByTarget(this.content), this.content.setScale(this.contentScale, this.contentScale, 1)
    }, f.makeNode = function(e, t, n, x, i, r) {
        void 0 === i && (i = 0), void 0 === r && (r = 0);
        var a = new __m1.Node(e);
        return a.layer = this.node.layer, a.addComponent(__m1.UITransform).setContentSize(n, x), a.parent = t, a.setPosition(i, r), a
    }, f.image = function(e, t, n) {
        void 0 === n && (n = !1);
        var x = e.addComponent(__m1.Sprite);
        return x.sizeMode = __m1.Sprite.SizeMode.CUSTOM, x.type = n ? __m1.Sprite.Type.SLICED : __m1.Sprite.Type.SIMPLE, x.spriteFrame = t, x
    }, f.text = function(e, t, n, x, i, r, a, c, u) {
        var f = this.makeNode(e, n, r, a, x, i).addComponent(__m1.Label);
        return f.string = t, f.fontSize = c, f.lineHeight = o.HfiDK(c, 4), f.color = u, f.horizontalAlign = __m1.Label.HorizontalAlign.LEFT, f.verticalAlign = __m1.Label.VerticalAlign.CENTER, f.overflow = __m1.Label.Overflow.CLAMP, f
    }, f.button = function(e, t) {
        var n = this,
            x = e.addComponent(__m1.Button);
        return x.transition = __m1.Button.Transition.SCALE, x.zoomScale = __m7.UIStyle.PRESS_SCALE, x.duration = .08, e.on(__m1.Button.EventType.CLICK, function() {
            n.closing || (__m3.GameApp.audio.playEffect(__m5.Sound.clickButton), t())
        }, this), x
    }, f.onDestroy = function() {
        var t;
        null == (t = this.unsubscribeFeedback) || t.call(this), __m1.view.off("canvas-resize", this.fitToScreen, this), e.prototype.onDestroy.call(this)
    }, c
}(__m2.BaseComp)).prototype, "panelFrame", [E], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), G = __m0.applyDecoratedDescriptor(U.prototype, "closeFrame", [M], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), V = __m0.applyDecoratedDescriptor(U.prototype, "dividerFrame", [O], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), j = __m0.applyDecoratedDescriptor(U.prototype, "checkedFrame", [N], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), H = __m0.applyDecoratedDescriptor(U.prototype, "uncheckedFrame", [R], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), z = __m0.applyDecoratedDescriptor(U.prototype, "inputFrame", [D], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), W = __m0.applyDecoratedDescriptor(U.prototype, "submitFrame", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), U)) || U)), void 0
