// @ts-nocheck
// 界面统一规范：游戏字体、弹窗开关动画、遮罩淡入淡出、按钮按下反馈、呼吸动效。
// 所有界面共用这一份，改这里就能整体调整。
import * as cc from 'cc';

export var UIStyle = {
    // ---- 时间和幅度 ----
    POPUP_IN: 0.22,        // 弹窗打开
    POPUP_OUT: 0.1,        // 弹窗关闭
    POPUP_FROM: 0.82,      // 弹窗打开的起始缩放
    MASK_IN: 0.15,
    MASK_OUT: 0.12,
    PAGE_IN: 0.16,         // 整页切换淡入
    PRESS_SCALE: 0.92,     // 按钮按下缩放
    PRESS_DOWN: 0.06,
    PRESS_UP: 0.14,

    // ---- 颜色 ----
    DARK: new cc.Color(118, 80, 18),
    BODY: new cc.Color(158, 125, 101),
    NOTE: new cc.Color(150, 118, 92),
    CREAM: new cc.Color(255, 245, 218),
    ORANGE: new cc.Color(226, 112, 24),
    WARN: new cc.Color(214, 84, 48),
    BTN_OUTLINE: new cc.Color(184, 92, 14),
    DARK_OUTLINE: new cc.Color(78, 38, 12),

    font: null,

    // ------------------------------------------------------------ 字体
    // 启动时调用一次：加载游戏字体，之后所有用系统字体的文字都换成它。
    installFont: function() {
        var self = this;
        if (this._fontInstalled) return;
        this._fontInstalled = true;
        this._hook(cc.Label);
        this._hook(cc.RichText);
        cc.resources.load('font/GameFont', cc.TTFFont, function(err, font) {
            if (err || !font) {
                console.warn('[UIStyle] 游戏字体加载失败，继续使用系统字体', err);
                return;
            }
            font.addRef();
            self.font = font;
            var scene = cc.director.getScene();
            if (scene) {
                scene.getComponentsInChildren(cc.Label).forEach(function(l) { self.applyFont(l); });
                scene.getComponentsInChildren(cc.RichText).forEach(function(l) { self.applyFont(l); });
            }
        });
    },

    _hook: function(cls) {
        var self = this,
            proto = cls.prototype,
            origin = proto.onEnable;
        proto.onEnable = function() {
            self.applyFont(this, true);
            return origin.apply(this, arguments);
        };
    },

    // beforeEnable：文字即将启用时调用，只改数据不立刻重排
    //（代码新建的文字后面还要设置字号和尺寸，提前重排会把尺寸算错）
    applyFont: function(label, beforeEnable) {
        var font = this.font;
        if (!font || !label || !label.isValid) return;
        if (label.font) return;                    // 已经指定了字体（比如位图字）的不动
        try {
            // 字体本身就是粗体，再叠加系统合成的粗体会发虚，所以顺手关掉粗体
            if (beforeEnable) {
                label._font = font;
                label._isSystemFontUsed = false;
                if (label._isBold) label._isBold = false;
            } else {
                label.font = font;
                if (label.isBold) label.isBold = false;
            }
        } catch (e) {
            console.warn('[UIStyle] 设置字体失败', e);
        }
    },

    // ------------------------------------------------------------ 弹窗
    _opacity: function(node) {
        return node.getComponent(cc.UIOpacity) || node.addComponent(cc.UIOpacity);
    },

    // 弹窗打开：轻微回弹放大 + 淡入
    popupIn: function(node, done) {
        if (!node || !node.isValid) { done && done(); return; }
        var op = this._opacity(node);
        cc.Tween.stopAllByTarget(node);
        cc.Tween.stopAllByTarget(op);
        node.setScale(this.POPUP_FROM, this.POPUP_FROM, 1);
        op.opacity = 0;
        cc.tween(op).to(this.POPUP_IN * 0.6, { opacity: 255 }).start();
        cc.tween(node).to(this.POPUP_IN, { scale: new cc.Vec3(1, 1, 1) }, { easing: 'backOut' }).call(function() {
            done && done();
        }).start();
    },

    // 弹窗关闭：缩小 + 淡出，结束后回调（由调用方销毁节点）
    popupOut: function(node, done) {
        if (!node || !node.isValid || !node.activeInHierarchy) { done && done(); return; }
        var op = this._opacity(node),
            finished = false,
            finish = function() {
                if (finished) return;
                finished = true;
                done && done();
            };
        try { node.pauseSystemEvents(true); } catch (e) {}
        cc.Tween.stopAllByTarget(node);
        cc.Tween.stopAllByTarget(op);
        var s = node.scale.x * 0.9;
        cc.tween(op).to(this.POPUP_OUT, { opacity: 0 }).start();
        cc.tween(node).to(this.POPUP_OUT, { scale: new cc.Vec3(s, s, 1) }, { easing: 'quadIn' }).call(finish).start();
        // 兜底：节点中途被停掉动画也保证回调
        setTimeout(finish, this.POPUP_OUT * 1000 + 120);
    },

    // 整页淡入（关卡列表、相册、首页之间的切换）
    pageIn: function(node) {
        if (!node || !node.isValid) return;
        var op = this._opacity(node);
        cc.Tween.stopAllByTarget(op);
        op.opacity = 0;
        cc.tween(op).to(this.PAGE_IN, { opacity: 255 }).start();
    },

    // 遮罩淡入 / 淡出
    maskIn: function(mask, fromZero) {
        var op = this._opacity(mask);
        cc.Tween.stopAllByTarget(op);
        mask.__fadingOut = false;
        if (fromZero) op.opacity = 0;
        cc.tween(op).to(this.MASK_IN, { opacity: 255 }).start();
    },
    maskOut: function(mask, done) {
        var op = this._opacity(mask);
        cc.Tween.stopAllByTarget(op);
        mask.__fadingOut = true;
        cc.tween(op).to(this.MASK_OUT, { opacity: 0 }).call(function() {
            mask.__fadingOut = false;
            done && done();
        }).start();
    },

    // ------------------------------------------------------------ 按钮
    // 按钮的实际缩放 = 原始缩放 × 按下系数 × 呼吸系数，两种动效互不打架。
    _state: function(node) {
        if (!node.__uiStyle) {
            node.__uiStyle = { ox: node.scale.x, oy: node.scale.y, press: 1, breathe: 1 };
        }
        return node.__uiStyle;
    },
    _applyScale: function(node) {
        if (!node.isValid) return;
        var st = node.__uiStyle;
        node.setScale(st.ox * st.press * st.breathe, st.oy * st.press * st.breathe, 1);
    },
    setBaseScale: function(node, x, y) {
        var st = this._state(node);
        st.ox = x;
        st.oy = y;
        this._applyScale(node);
    },
    _pressTo: function(node, value, time, easing) {
        var self = this,
            st = this._state(node);
        cc.Tween.stopAllByTarget(st);
        cc.tween(st).to(time, { press: value }, {
            easing: easing,
            onUpdate: function() { self._applyScale(node); }
        }).start();
    },
    // 按下 / 松开，状态没变就不重复起动画
    press: function(node, down) {
        var st = this._state(node);
        if (st.down === down) return;
        st.down = down;
        down ? this.pressDown(node) : this.pressUp(node);
    },
    pressDown: function(node) {
        this._pressTo(node, this.PRESS_SCALE, this.PRESS_DOWN, 'quadOut');
    },
    pressUp: function(node) {
        this._pressTo(node, 1, this.PRESS_UP, 'backOut');
    },

    // 呼吸动效：引导玩家点主按钮
    breathe: function(node, amount, period) {
        var self = this,
            st = this._state(node),
            proxy = st.breatheProxy || (st.breatheProxy = { k: 0 });
        amount = amount || 0.04;
        period = period || 1.6;
        cc.Tween.stopAllByTarget(proxy);
        proxy.k = 0;
        var update = function() {
            if (!node.isValid) { cc.Tween.stopAllByTarget(proxy); return; }
            st.breathe = 1 + amount * proxy.k;
            self._applyScale(node);
        };
        cc.tween(proxy).repeatForever(
            cc.tween().to(period / 2, { k: 1 }, { easing: 'sineInOut', onUpdate: update })
                .to(period / 2, { k: 0 }, { easing: 'sineInOut', onUpdate: update })
        ).start();
    },
    stopBreathe: function(node) {
        var st = node && node.__uiStyle;
        if (!st || !st.breatheProxy) return;
        cc.Tween.stopAllByTarget(st.breatheProxy);
        st.breathe = 1;
        this._applyScale(node);
    }
};
