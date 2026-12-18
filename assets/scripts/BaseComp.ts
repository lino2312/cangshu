// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './AssetsManager';
import * as __m3 from './GameApp';
import * as __m4 from './common';
import * as __m5 from './UIStyle';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_BaseComp;
export {
    __exp_BaseComp as BaseComp
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "BaseComp":
            __exp_BaseComp = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S;
void 0;
var w, k = __m1._decorator.ccclass;
__m1._decorator.property, __export("BaseComp", k("BaseComp")(w = function(t) {
    function a() {
        for (var e, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (e = Reflect.construct(t, x, this.constructor) || this).vp = null, e._node_name = "", e.resPathsAudioEffect = [], e.remote_asseta_conf = [], e
    }
    __m0.inheritsLoose(a, t);
    var o, d, w = a.prototype;
    return w.onLoad = function() {
        this.initNodeName()
    }, w.initNodeName = function() {
        var e;
        this._node_name || (this._node_name = (null == (e = this.node) ? void 0 : e.name) + "_" + __m2.AssetsManager._num++)
    }, w.onShowAnimation = (o = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (e = this, !(this.vp && this.vp.config && !1 !== this.vp.config.startAn)) return this.vp && this.vp.config && this.vp.config.fadeIn && __m5.UIStyle.pageIn(this.node), [3, 2];
                    return (t = this.node.getComponent(__m1.UIOpacity) || this.node.addComponent(__m1.UIOpacity)).opacity = 0, (x = __m3.GameApp.Layer.Top.getChildByName("temp_node_no_click")) || ((x = new __m1.Node("temp_node_no_click")).addComponent(__m1.BlockInputEvents), (i = x.addComponent(__m1.UITransform)).width = 9999, i.height = 9999, x.parent = __m3.GameApp.Layer.Top), x.active = !0, [4, __m4.sleepOneFram(this)];
                case 1:
                    if (n.sent(), !this.node || !this.node.isValid) return x.active = !1, [2];
                    __m5.UIStyle.popupIn(this.node, function() {
                        x.active = !1, e.isValid && e.onStartAnEnd()
                    }), n.label = 2;
                case 2:
                    return [2]
            }
        })
    }), function() {
        return o.apply(this, arguments)
    }), w.onStartAnEnd = function() {}, w.on = function(e, t) {
        __m3.GameApp.event && __m3.GameApp.event.on(e, this.node_name, t)
    }, w.loadSprite = function(t, n, x, i) {
        var r;
        void 0 === x && (x = null == (r = this.vp) || null == (r = r.config) ? void 0 : r.bundle), t && t.isValid && this.loadSpriteFrame(n, x).then(function(n) {
            if (t && t.isValid) {
                if (e._(t, __m1.Sprite)) t.spriteFrame = n;
                else {
                    var x = t.getComponent(__m1.Sprite);
                    x && (x.spriteFrame = n)
                }
                i && i(n)
            }
        })
    }, w.loadSpriteFrame = function(e, t) {
        var n, x = this;
        return void 0 === t && (t = null == (n = this.vp) || null == (n = n.config) ? void 0 : n.bundle), new Promise(function(n, i) {
            if (x.node && x.node.isValid) {
                if (x.node_name) {
                    var r = __m3.GameApp.res.getAsset(x.node_name, e);
                    if (r) return void n(r)
                }
                __m3.GameApp.res.loadAsync(t, e + "/spriteFrame", __m1.SpriteFrame).then(function(t) {
                    t ? x.node && x.node.isValid ? (__m3.GameApp.res.addAsset(x.node_name, t, e), n(t)) : t && t.refCount <= 0 && t.decRef() : (console.error("spriteFrame load err ,spriteFrame null"), console.error("path:", e))
                })["catch"](function(e) {
                    console.error(e)
                })
            }
        })
    }, w.loadRemoteSpriteFrame = function(e, t) {
        var n = this;
        return new Promise(function(x, i) {
            if (n.node && n.node.isValid) {
                if (n.node_name) {
                    var r = __m3.GameApp.res.getAsset(n.node_name, e);
                    if (r) {
                        var a = new __m1.Texture2D;
                        a.image = r, n.remote_asseta_conf.push(a);
                        var o = new __m1.SpriteFrame;
                        return o.texture = a, n.remote_asseta_conf.push(o), void x(o)
                    }
                }
                __m3.GameApp.res.loadRemoteAsync(e, t, null).then(function(t) {
                    if (!t || !t.data) return console.error("spriteFrame load err ,spriteFrame null"), console.error("path:", e), void i(null);
                    if (!n.node || !n.node.isValid) return t && t.refCount <= 0 && t.decRef(), void console.error("spriteFrame load err ,node null");
                    __m3.GameApp.res.addAsset(n.node_name, t, e);
                    var r = new __m1.Texture2D;
                    r.image = t, n.remote_asseta_conf.push(r);
                    var a = new __m1.SpriteFrame;
                    a.texture = r, n.remote_asseta_conf.push(a), x(a)
                })["catch"](function(e) {
                    console.error(e), i(e)
                })
            } else console.error("spriteFrame load err ,node null")
        })
    }, w.setNodeSpriteByUrl = (d = __m0.asyncToGenerator(function(e, t, x, i, r, a) {
        var o, u, f, l;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (void 0 === i && (i = null == (o = this.vp) || null == (o = o.config) ? void 0 : o.bundle), void 0 === r && (r = {
                            ext: ".png"
                        }), !(e && e.isValid && e.getComponent(__m1.Sprite))) return [3, 5];
                    if (r = null == r ? {
                            ext: ".png"
                        } : r, !t) return [3, 4];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, this.loadRemoteSpriteFrame(t, r)];
                case 2:
                    if (u = n.sent(), !e || !e.isValid || !(f = e.getComponent(__m1.Sprite))) return [2];
                    return [2, void(f.spriteFrame = u)];
                case 3:
                    return l = n.sent(), console.error("setNodeSpriteByUrl loadRemote err:", l), null == a || a(), [3, 4];
                case 4:
                    x && this.loadSprite(e, x, i), n.label = 5;
                case 5:
                    return [2]
            }
        })
    }), function(e, t, n, x, i, r) {
        return d.apply(this, arguments)
    }), w.loadPrefab = function(e, t, n) {
        var x, i = this;
        return void 0 === t && (t = null == (x = this.vp) || null == (x = x.config) ? void 0 : x.bundle), void 0 === n && (n = !1), new Promise(function(x, r) {
            if (!i.node) return n && r("err prefab");
            if (i.node_name) {
                var a = __m3.GameApp.res.getAsset(i.node_name, e);
                if (a) return void x(a)
            }
            __m3.GameApp.res.loadAsync(t, e, __m1.Prefab).then(function(a) {
                return i.node && i.node.isValid ? a ? (__m3.GameApp.res.addAsset(i.node_name, a, e), void x(a)) : (n || console.error("Prefab err path:", e), n || console.error("bundleName:", t), void(n && r("err prefab"))) : (a && a.refCount <= 0 && a.decRef(), n && r("err prefab"))
            })["catch"](function(t) {
                n || console.error("Prefab err path:", e), n || console.error(t), n && r("err prefab")
            })
        })
    }, w.loadAsync = function(e, t, n, x) {
        var i, r = this;
        return void 0 === n && (n = null == (i = this.vp) || null == (i = i.config) ? void 0 : i.bundle), void 0 === x && (x = !1), new Promise(function(i, a) {
            if (!r.node) return x && a("err loadAsync");
            if (r.node_name) {
                var o = __m3.GameApp.res.getAsset(r.node_name, e);
                if (o) return void i(o)
            }
            __m3.GameApp.res.loadAsync(n, e, t).then(function(t) {
                return r.node && r.node.isValid ? t ? (__m3.GameApp.res.addAsset(r.node_name, t, e), void i(t)) : (x || console.error("loadAsync err path:", e), x || console.error("bundleName:", n), void(x && a("err loadAsync"))) : (t && t.refCount <= 0 && t.decRef(), x && a("err loadAsync"))
            })["catch"](function(t) {
                x || console.error("loadAsync err path:", e), x || console.error(t), x && a("err loadAsync")
            })
        })
    }, w.playMusic = function(e) {
        __m3.GameApp.audio.playMusic(e)
    }, w.playMusicLoop = function(e) {
        __m3.GameApp.audio.stopMusic(), __m3.GameApp.audio.playMusicLoop(e)
    }, w.playEffect = function(e, t) {
        e ? this.resPathsAudioEffect && (this.resPathsAudioEffect.includes(e) || this.resPathsAudioEffect.push(e), __m3.GameApp.audio.playEffect(e)) : console.error("playEffect null,url:", e)
    }, w.playEffectID = function(e) {
        if (e) {
            if (this.resPathsAudioEffect) {
                var t = __m3.GameApp.audio.playEffectID(e);
                t && (this.resPathsAudioEffect.includes(t) || this.resPathsAudioEffect.push(t))
            }
        } else console.error("playEffectID null,id:", e)
    }, w.releaseAudioEffect = function() {
        this.resPathsAudioEffect && (this.resPathsAudioEffect.forEach(function(e) {
            __m3.GameApp.audio.release(e)
        }), this.resPathsAudioEffect = null)
    }, w.onDestroy = function() {
        __m3.GameApp.res && __m3.GameApp.res.removeAsset(this.node_name), __m3.GameApp.event && __m3.GameApp.event.offById(this.node_name), this.releaseAudioEffect(), this.remote_asseta_conf.forEach(function(e) {
            e.destroy()
        })
    }, __m0.createClass(a, [{
        key: "node_name",
        get: function() {
            return this.initNodeName(), this._node_name
        }
    }]), a
}(__m1.Component)) || w), void 0
