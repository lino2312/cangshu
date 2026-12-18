// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './Config';
import * as __m4 from './SoundConfig';
import * as __m5 from './UIStyle';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_UIUtil, __exp_uiUtil;
export {
    __exp_UIUtil as UIUtil, __exp_uiUtil as uiUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "UIUtil":
            __exp_UIUtil = v;
            break;
        case "uiUtil":
            __exp_uiUtil = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
void 0;
var S = __export("UIUtil", function() {
    function e() {
        this._tNodeNameMap = new Map
    }
    var x = e.prototype;
    return x.addNodeCache = function(e, t, n) {
        var x = this._tNodeNameMap.get(e);
        null == x && (this._tNodeNameMap.set(e, new Map), x = this._tNodeNameMap.get(e)), x.set(t, n)
    }, x.getNodeCache = function(e, t) {
        var n = this._tNodeNameMap.get(e);
        return null == n ? null : n.get(t)
    }, x.clearNodeCache = function() {
        this._tNodeNameMap.clear()
    }, x.getNode = function(e, t, n, x) {
        if (void 0 === n && (n = !0), void 0 === x && (x = !0), null == e) return null;
        if (null == t || "" == t) return e;
        if (x) {
            var i = this.getNodeCache(e, t);
            if (i) return i
        }
        for (var r = t.split("/"), a = e, o = "", c = 0; c < r.length; c++) {
            var u = r[c];
            if (a && a.getChildByName && (a = a.getChildByName(u)), o += u, null == a) return n && console.error("not found node:" + o + ", parent name :" + e.name), null;
            o += "/"
        }
        return x && this.addNodeCache(e, t, a), a
    }, x.setNodeVisible = function(e, t, n) {
        var x = this.getNode(e, t);
        if (null != x) return x.active = n, x
    }, x.grayNode = function(e, t, n, x, o) {
        void 0 === x && (x = !0), void 0 === o && (o = !0);
        var c = this.getNode(e, t);
        if (null != c && (null == c.isGray || c.isGray != n)) {
            var u = c.getComponent(__m1.Sprite),
                f = c.getComponent(__m1.Label);
            c.isGray = n, u && (u.grayscale = n), f && o && (null == f.oriColor && (f.oriColor = f.color), f.color = n ? __m1.Color.GRAY : f.oriColor), x && function e(t) {
                t.children.forEach(function(t) {
                    t.isGray = n;
                    var x = t.getComponent(__m1.Sprite);
                    x && (x.grayscale = n);
                    var u = t.getComponent(__m1.Label);
                    u && o && (null == u.oriColor && (u.oriColor = u.color), u.color = n ? __m1.Color.GRAY : c.oriColor), t.children.length > 0 && e(t)
                })
            }(c)
        }
    }, x.setNodePosition = function(e, t, n) {
        var x = this.getNode(e, t);
        if (null != x) return x.setPosition(n), x
    }, x.addNodePosition = function(e, t, n) {
        var x = this.getNode(e, t);
        if (null != x) return x.setPosition(x.position.add(n)), x
    }, x.addTouchEvent = function(e, t, n, x, i) {
        var r = this.getNode(e, t);
        if (null != r) return r.off(__m1.Node.EventType.TOUCH_START), r.off(__m1.Node.EventType.TOUCH_END), r.off(__m1.Node.EventType.TOUCH_MOVE), r.off(__m1.Node.EventType.TOUCH_CANCEL), r.on(__m1.Node.EventType.TOUCH_START, function(e) {
            n(__m1.Node.EventType.TOUCH_START, e)
        }), r.on(__m1.Node.EventType.TOUCH_END, function(e) {
            n(__m1.Node.EventType.TOUCH_END, e)
        }), r.on(__m1.Node.EventType.TOUCH_MOVE, function(e) {
            n(__m1.Node.EventType.TOUCH_MOVE, e)
        }), r.on(__m1.Node.EventType.TOUCH_CANCEL, function(e) {
            n(__m1.Node.EventType.TOUCH_CANCEL, e)
        }), r
    }, x.addTouchEventBegin = function(e, t, n, x, i) {
        var r = this.getNode(e, t);
        if (null != r) return r.off(__m1.Node.EventType.TOUCH_START), r.on(__m1.Node.EventType.TOUCH_START, function(e) {
            n(e), e.propagationStopped = !0
        }), r
    }, x.addTouchEventEnd = function(e, t, n, x, i) {
        var r = this.getNode(e, t);
        if (null != r) return r.off(__m1.Node.EventType.TOUCH_END), r.on(__m1.Node.EventType.TOUCH_END, function(e) {
            n(e), e.propagationStopped = !0
        }), r
    }, x.addButtonEvent = function(e, n, x, i, r, a) {
        void 0 === i && (i = !0);
        var f = this.getNode(e, n);
        if (null != f) {
            var l = f.nOriScaleX,
                d = f.nOriScaleY,
                h = l || f.scale.x,
                b = d || f.scale.y;
            null == l && (f.nOriScaleX = h, f.nOriScaleY = b), f.off(__m1.Node.EventType.TOUCH_START), f.off(__m1.Node.EventType.TOUCH_END), f.off(__m1.Node.EventType.TOUCH_MOVE), f.off(__m1.Node.EventType.TOUCH_CANCEL), this.addComponentOnce(f, __m1.BlockInputEvents), f.setScale(h, b), __m5.UIStyle.setBaseScale(f, h, b);
            f.on(__m1.Node.EventType.TOUCH_START, function(e) {
                a && f.isGray || (__m5.UIStyle.press(f, !0), i && (null == r ? __m2.GameApp.audio.playEffect(__m4.Sound.clickButton) : "number" == (void 0 === r ? "undefined" : t._(r)) ? __m2.GameApp.audio.playEffectID(r) : __m2.GameApp.audio.playEffect(r)), f.bTouchCancel = !1)
            });
            var m = f.getComponent(__m1.UITransform);
            return f.on(__m1.Node.EventType.TOUCH_MOVE, function(e) {
                a && f.isGray || __m5.UIStyle.press(f, m.getBoundingBoxToWorld().contains(e.getUILocation()) && !f.bTouchCancel)
            }), f.on(__m1.Node.EventType.TOUCH_END, function(e) {
                a && f.isGray || (__m5.UIStyle.press(f, !1), x && x(e))
            }), f.on(__m1.Node.EventType.TOUCH_CANCEL, function() {
                a && f.isGray || (__m5.UIStyle.press(f, !1), f.bTouchCancel = !0)
            }), f
        }
    }, x.addCheckEventListener = function(e, t, n, x, i, r) {
        var a = this.getNode(e, t);
        if (!(null == a || r && a.isGray)) return a.on(__m1.Node.EventType.TOUCH_START, function(e) {
            n(e)
        }), a
    }, x.setCheckBoxSelected = function(e, t, n) {
        var x = this.getNode(e, t);
        if (null != x) {
            var i = x.getChildByName("imgSelect"),
                r = x.getChildByName("imgUnSelect");
            if (null != i) {
                if (null != r) return i.active = n, r.active = !n, x;
                console.error("setCheckBoxSelected 缺少imgUnSelect节点")
            } else console.error("setCheckBoxSelected 缺少imgSelect节点")
        }
    }, x.getLabelText = function(e, t) {
        var n = this.getNode(e, t);
        if (null == n) return "";
        var x = n.getComponent(__m1.Label);
        return null == x ? "" : x.string
    }, x.setLabelText = function(e, t, n, x, i) {
        var a = this.getNode(e, t);
        if (null != a) {
            "number" == typeof n && (n = n.toString());
            var o = a.getComponent(__m1.Label);
            return o ? (o.string = n, x && (o.color = x)) : (a.getComponent(__m1.RichText).string = n, x && console.warn("warn:RichText不能设置颜色!")), a
        }
    }, x.setLabelFormatText = function(e, t, n, x, i) {
        var a = this.getNode(e, t);
        if (null != a) {
            var o = a.getComponent(__m1.Label);
            null == o ? (o = a.getComponent(__m1.RichText), x && console.warn("warn:RichText不能设置颜色!")) : x && (o.color = x), o.strOrigin = o.strOrigin || o.string;
            var c = o.strOrigin;
            return -1 != c.search("%s") ? o.string = __m1.js.formatStr.apply(__m1.js, [c].concat(n)) : console.warn("文本不存在%s，无需使用setLabelFormatText: parent = " + e.name + ", names = " + t), a
        }
    }, x.setSpriteFrame = function(e, t, n, x, r) {
        var a = this.getNode(e, t);
        if (null != a) {
            var o = a.getComponent(__m1.Sprite) || a.addComponent(__m1.Sprite);
            return __m2.GameApp.res.loadSpriteFrame(n, null, x || __m3.Bundle.ASSETS_BUNDLE).then(function(e) {
                null != e ? (o.spriteFrame = e, r && r(e)) : console.error("setSpriteFrame err:", n, x)
            })["catch"](function(e) {
                r && r(null)
            }), a
        }
        console.error("setSpriteFrame err:", e.name, t)
    }, x.playValueChangedAct = function(e, t, n, x, i, a, o, c) {
        var u = this.getNode(e, t);
        if (null != u) {
            var l = u.getComponent(__m1.Label);
            if (null == l && (l = u.getComponent(__m1.RichText)), null != l)
                if (null != n)
                    if (null != x || null != c) {
                        o = o || 1, null == c ? c = x - n : null == x && (x = n + c);
                        var b = Math.ceil(20 * o),
                            v = 0;
                        v = c > 0 ? Math.floor(c / b) : Math.ceil(c / b);
                        var p = 0;
                        __m1.Tween.stopAllByTarget(u), __m1.tween(u).delay(1 / b).call(function() {
                            ++p == b ? (n = x, i && i()) : n += v;
                            var e = n > 0 ? "+" : "";
                            l.string = e + Math.floor(n) + ""
                        }).union().repeat(b).start()
                    } else console.error("nEndValue 和 nAddValue 不能同时为空值！");
            else console.error("nStartValue 不能为空值！");
            else console.error("节点不存在文本组件，无法播放数值改变动画！ " + t)
        }
    }, x.getLabelArr = function(e) {
        for (var t, x = "", i = [], r = __m0.createForOfIteratorHelperLoose(e); !(t = r()).done;) x += t.value, i.push(x);
        return i
    }, x.getRichTextArr = function(e) {
        for (var t, x = /<.+?\/?>/g, i = e.match(x), r = e.replace(x, "|").split("|"), a = [], o = 0, c = __m0.createForOfIteratorHelperLoose(r); !(t = c()).done;) {
            var u = t.value;
            "" !== u && (u = "$[" + o + "]", o++), a.push(u)
        }
        for (var f = a.join("|"), l = 0; l < r.length; l++) "" === r[l] && (r.splice(l, 1), l--);
        for (; - 1 !== f.indexOf("|");) i[0] ? (f = f.replace("|", i[0].toString()), i.splice(0, 1)) : (f = f.replace("|", "00"), console.warn("matchArr not enough"));
        for (var d = [], h = Array(o).fill(""), b = 0; b < r.length; b++)
            for (var v, p = __m0.createForOfIteratorHelperLoose(r[b]); !(v = p()).done;) {
                var m = v.value;
                h[b] = h[b] + m;
                for (var g = f, y = 0; y < o; y++) g = g.replace("$[" + y + "]", h[y]);
                d.push(g)
            }
        return d
    }, x.showTextOneByOne = function(e, t, n, x, i, a) {
        var o, c = this.getNode(e, t);
        if (null != c) {
            a = a || .016, "number" == typeof n && (n = n.toString()), n = n.replace(/\\n/g, "\n");
            var u = c.getComponent(__m1.Label),
                l = [];
            if (u ? (l = this.getLabelArr(n), i && (u.color = i)) : (u = c.getComponent(__m1.RichText), l = this.getRichTextArr(n), i && console.warn("warn:RichText不能设置颜色!")), null != u) {
                for (var d = null, b = [], v = function(e) {
                        var t = __m1.tween().delay(a).call(function() {
                            u.string = l[e]
                        });
                        if (0 == e) return d = t, 1;
                        b.push(t)
                    }, p = 0; p < l.length; p++) v(p);
                return (o = __m1.tween(c)).sequence.apply(o, [d].concat(b)).call(function() {
                    x && x()
                }).start(), c
            }
            console.error("ShowTextOneByOne fun err! lab is null !!")
        }
    }, x.playShake = function(e, t, n, x, i, r) {
        void 0 === n && (n = !1), void 0 === x && (x = 4), void 0 === i && (i = .08), void 0 === r && (r = 3);
        var a, o = this.getNode(e, t);
        if (null != o && o.isValid && (!o.bShaking || n)) {
            o.bShaking = !0;
            for (var c = o.position.clone(), u = [], f = 0; f < r; f++) {
                var l = x * (1 - f / r);
                u.push(__m1.tween(o).to(i, {
                    position: new __m1.Vec3(c.x - l, c.y, c.z)
                }).to(i, {
                    position: new __m1.Vec3(c.x + l, c.y, c.z)
                }))
            }
            u.push(__m1.tween(o).to(i, {
                position: c
            })), (a = __m1.tween(o)).sequence.apply(a, u).call(function() {
                o.bShaking = !1
            }).start()
        }
    }, x.fullScreenByScale = function(e, t, n) {
        var x = this.getNode(e, t);
        if (null != x && x.isValid) {
            var i = x.getComponent(__m1.Widget);
            i && i.updateAlignment(), __m1.view.getVisibleSize();
            var r = Math.max(n.width / 720, n.height / 1560, 1);
            return x.setScale(r, r, r), r
        }
    }, x.fullScreenBySize = function(e, t, n) {
        void 0 === n && (n = 1);
        var x = this.getNode(e, t);
        if (null != x && x.isValid) {
            var i, r, a = x.getComponent(__m1.UITransform);
            x.nOldWidth ? i = x.nOldWidth : (i = a.width, x.nOldWidth = i), x.nOldHeight ? r = x.nOldHeight : (r = a.height, x.nOldHeight = r);
            var o = __m1.view.getVisibleSize(),
                c = Math.min(o.width / i, o.height / r),
                f = i * c,
                l = r * c,
                d = a.width,
                h = a.height;
            1 == n ? (d = i * (o.width / f), h = r * (o.height / l)) : 2 == n ? d = i * (o.width / f) : 3 == n && (h = r * (o.height / l)), a.setContentSize(d, h)
        }
    }, x.fixScreenWidth = function(e) {
        var t = __m1.view.getVisibleSize(),
            n = e.getComponent(__m1.UITransform).contentSize,
            x = Math.min(t.width, 1220),
            i = e.getComponent(__m1.UITransform);
        return i.setContentSize(x, n.height), i
    }, x.getTopNotchHeight = function() {
        var e = __m1.view.getVisibleSize(),
            t = __m1.sys.getSafeAreaRect(!1);
        return 35 * (e.height - t.y - t.height > 1)
    }, x.getComponent = function(e, t, n, x) {
        void 0 === x && (x = !1);
        var i = this.getNode(e, t);
        return x ? this.addComponentOnce(i, n) : i.getComponent(n)
    }, x.addComponentOnce = function(e, t) {
        return e.getComponent(t) || e.addComponent(t)
    }, x.updateNodeChildrenWidget = function(e, t) {
        this.getNode(e, t).children.forEach(function(e) {
            var t = e.getComponent(__m1.Widget);
            t && t.updateAlignment()
        })
    }, x.updateNodeWidget = function(e, t, n) {
        var x = this.getNode(e, t),
            i = x.getComponent(__m1.Widget);
        i && i.updateAlignment(), n && this.updateNodeChildrenWidget(x)
    }, e
}());
__export("uiUtil", new S), void 0
