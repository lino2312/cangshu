// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './LevelBackgroundBehaviour';
let __exp_LevelBackgroundView;
export {
    __exp_LevelBackgroundView as LevelBackgroundView
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LevelBackgroundView":
            __exp_LevelBackgroundView = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c;
void 0, __export("LevelBackgroundView", function() {
    function e() {
        this.node = null, this.prefab = null, this.cancelPhase = null
    }
    var n = e.prototype;
    return n.mount = function(e, n, r, a) {
        void 0 === a && (a = !1), this.dispose(), e.addRef(), this.prefab = e;
        try {
            var o = this.node = __m1.instantiate(e),
                c = o.getComponent(__m1.UITransform);
            if (!c || c.width <= 0 || c.height <= 0 || 1 !== o.scale.x || 1 !== o.scale.y) throw Error("背景预制体根节点须有有效 UITransform 尺寸，且缩放为 1");
            if (o.name = "levelBackground", o.parent = n, o.setPosition(0, 0, 0), o.setSiblingIndex(0), function e(t) {
                    t.layer = n.layer, t.children.forEach(e)
                }(o), a)
                for (var u, f = __m0.createForOfIteratorHelperLoose(this.behaviours()); !(u = f()).done;) {
                    var l = u.value;
                    try {
                        l.onEditorInit(r)
                    } catch (e) {
                        console.warn("[LevelBackground] 编辑器初始化失败", r.level, e)
                    }
                }
            return {
                width: c.width,
                height: c.height
            }
        } catch (e) {
            throw this.dispose(), e
        }
    }, n.behaviours = function() {
        var e, t = this.node;
        if (!t || !t.isValid) return [];
        try {
            return null != (e = t.getComponentsInChildren(__m2.LevelBackgroundBehaviour).filter(function(e) {
                return e.enabledInHierarchy
            })) ? e : []
        } catch (e) {
            return console.warn("[LevelBackground] 读取节点组件失败", e), []
        }
    }, n.play = function(e, n) {
        var x = this;
        this.cancel();
        var i = this.node,
            a = this.behaviours();
        return i && 0 !== a.length ? new Promise(function(o) {
            var c = !0,
                u = a.length,
                f = new Set,
                l = function(e) {
                    c && (c = !1, f.forEach(function(e) {
                        return clearTimeout(e)
                    }), x.cancelPhase = null, o(e && __m1.isValid(i, !0)))
                };
            x.cancelPhase = function() {
                return l(!1)
            };
            for (var d, h = __m0.createForOfIteratorHelperLoose(a); !(d = h()).done && ! function() {
                    var t = d.value,
                        x = !1,
                        i = function() {
                            c && !x && (x = !0, clearTimeout(r), f["delete"](r), 0 == --u && l(!0))
                        },
                        r = setTimeout(function() {
                            console.warn("[LevelBackground] 表现回调超时", n.level, e, t.node.name);
                            try {
                                t.onBackgroundCancel()
                            } catch (e) {
                                console.warn(e)
                            }
                            i()
                        }, 1e3 * (Number.isFinite(t.completionTimeout) && t.completionTimeout > 0 ? t.completionTimeout : 15));
                    f.add(r);
                    try {
                        t[e](n, i)
                    } catch (t) {
                        console.warn("[LevelBackground] 表现失败", n.level, e, t), i()
                    }
                    if (!c) return 1
                }(););
        }) : Promise.resolve(!0)
    }, n.cancel = function() {
        var e;
        null == (e = this.cancelPhase) || e.call(this);
        for (var n, x = __m0.createForOfIteratorHelperLoose(this.behaviours()); !(n = x()).done;) {
            var i = n.value;
            try {
                i.onBackgroundCancel()
            } catch (e) {
                console.warn("[LevelBackground] 取消失败", e)
            }
        }
    }, n.dispose = function(e) {
        void 0 === e && (e = !0), this.cancel();
        var t = this.node;
        this.node = null, e && __m1.isValid(t, !0) && (t.removeFromParent(), t.destroy());
        var n = this.prefab;
        this.prefab = null, n && __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            n.isValid && n.decRef()
        })
    }, e
}()), void 0
