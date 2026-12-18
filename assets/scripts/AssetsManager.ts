// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './platform';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_AssetsManager;
export {
    __exp_AssetsManager as AssetsManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AssetsManager":
            __exp_AssetsManager = v;
            break;
    }
    return v;
}
var i, r, a, o, c, u, f, l, d;
void 0, __export("AssetsManager", function() {
    function x() {
        this.defaultBundleName = "assets_bundle", this.assetLsit = []
    }
    var r = x.prototype;
    return r.addAsset = function(e, t, n) {
        t.addRef(), this.assetLsit[e] || (this.assetLsit[e] = []), n && (t.path = n), this.assetLsit[e].push(t)
    }, r.removeAsset = function(e) {
        e && this.assetLsit[e] && (this.assetLsit[e].forEach(function(e) {
            e.decRef(), e = null
        }), this.assetLsit[e] = null)
    }, r.getAsset = function(e, t) {
        return this.assetLsit[e] ? this.assetLsit[e].find(function(e) {
            return e.path == t
        }) : null
    }, r.loadJson = function(e, t) {
        var x = this;
        return new Promise(__m0.asyncToGenerator(function(i, r) {
            return n._(this, function(n) {
                return x.loadAsync(t, e, __m1.JsonAsset).then(function(e) {
                    var t = e.json;
                    __m1.assetManager.releaseAsset(e), i(t)
                }).catch(function(e) {
                    r(e)
                }), [2]
            })
        }))
    }, r.loadSpriteFrame = function(e, t, n) {
        var x = this;
        return new Promise(function(i, r) {
            if (t) {
                var a = x.getAsset(t, e);
                if (a) return void i(a)
            }
            x.loadAsync(n, e + "/spriteFrame", __m1.SpriteFrame).then(function(n) {
                t && x.addAsset(t, n, e), null != n ? i(n) : console.error("loadSpriteFrame spriteFrame is null", e)
            }).catch(function(e) {
                r(e)
            })
        })
    }, r.loadRemote = function(e) {
        var t = null,
            n = null;
        2 == (arguments.length <= 1 ? 0 : arguments.length - 1) ? (t = arguments.length <= 1 ? void 0 : arguments[1], n = arguments.length <= 2 ? void 0 : arguments[2]) : n = arguments.length <= 1 ? void 0 : arguments[1], __m1.assetManager.loadRemote(e, t, function(e, t) {
            n(e, t)
        })
    }, r.loadRemoteAsync = function(e, t, n) {
        var x = this;
        return new Promise(function(i, r) {
            if (n) {
                var a = x.getAsset(n, e);
                if (a) return void i(a)
            }
            __m1.assetManager.loadRemote(e, t || null, function(t, a) {
                t ? r(t) : (n && x.addAsset(n, a, e), i(a))
            })
        })
    }, r.loadBundle = function(e, t) {
        return new Promise(function(n, x) {
            var i = Date.now();
            __m1.assetManager.loadBundle(e, {
                version: t
            }, function(e, t) {
                e ? (x(e), __m2.platform.trackEvent("error", {
                    type: "loadBundle",
                    message: "loadBundle error " + e,
                    runTime: Date.now() - i
                })) : n(t)
            })
        })
    }, r.load = function(n, x, i, r, a) {
        var o = null;
        "string" == (void 0 === x ? "undefined" : t._(x)) || e._(x, Array) ? (o = this.parseLoadResArgs(x, i, r, a)).bundle = n : (o = this.parseLoadResArgs(n, x, i, r)).bundle = this.defaultBundleName, this.loadByArgs(o)
    }, r.loadAsync = function(e, t, n) {
        var x = this;
        return new Promise(function(i, r) {
            x.load(e, t, n, function(n, x) {
                n ? (console.error("[AssetsManager] 加载失败 path=" + t, e, n), r(n)) : i(x)
            })
        })
    }, r.loadDir = function(e, t, n, x, i) {
        var r = null;
        "string" == typeof t ? (r = this.parseLoadResArgs(t, n, x, i)).bundle = e : (r = this.parseLoadResArgs(e, t, n, x)).bundle = this.defaultBundleName, r.dir = r.paths, this.loadByArgs(r)
    }, r.release = function(e, t) {
        null == t && (t = this.defaultBundleName);
        var n = __m1.assetManager.getBundle(t);
        if (n) {
            var x = n.get(e);
            x && this.releasePrefabtDepsRecursively(x)
        }
    }, r.releaseDir = function(e, t) {
        var n = this;
        null == t && (t = this.defaultBundleName);
        var x = __m1.assetManager.getBundle(t);
        if (x) {
            var i = x.getDirWithPath(e);
            i && i.map(function(e) {
                n.releasePrefabtDepsRecursively(e.uuid)
            }), "" == e && "resources" != t && __m1.assetManager.removeBundle(x)
        }
    }, r.releasePrefabtDepsRecursively = function(t) {
        if (e._(t, __m1.Asset)) t.decRef();
        else {
            var n = __m1.assetManager.assets.get(t);
            n && n.decRef()
        }
    }, r.releaseBundle = function(e) {
        var t = __m1.assetManager.getBundle(e);
        t && (t.releaseAll(), __m1.assetManager.removeBundle(t))
    }, r.get = function(e, t, n) {
        null == n && (n = this.defaultBundleName);
        var x = __m1.assetManager.getBundle(n);
        return x ? x.get(e, t) : null
    }, r.dump = function() {
        __m1.assetManager.assets.forEach(function(e, t) {})
    }, r.parseLoadResArgs = function(e, t, n, x) {
        var i = t,
            r = n,
            a = x;
        if (void 0 === x) {
            var o = __m1.js.isChildClassOf(t, __m1.Asset);
            n ? (a = n, o && (r = null)) : void 0 !== n || o || (a = t, r = null, i = null), void 0 === n || o || (r = t, i = null)
        }
        return {
            paths: e,
            type: i,
            onProgress: r,
            onComplete: a
        }
    }, r.loadByBundleAndArgs = function(e, t) {
        t.dir ? e.loadDir(t.paths, t.type, t.onProgress, t.onComplete) : (t.paths, e.load(t.paths, t.type, t.onProgress, t.onComplete))
    }, r.loadByArgs = function(e) {
        var t = this;
        if (e.bundle)
            if (__m1.assetManager.bundles.has(e.bundle)) {
                var n = __m1.assetManager.bundles.get(e.bundle);
                this.loadByBundleAndArgs(n, e)
            } else __m1.assetManager.loadBundle(e.bundle, function(n, x) {
                n ? e.onComplete && e.onComplete(n, null) : t.loadByBundleAndArgs(x, e)
            });
        else this.loadByBundleAndArgs(__m1.resources, e)
    }, x
}())._num = 0, void 0
