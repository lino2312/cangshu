// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './Config';
import * as __m2 from './LocalItemIds';
import * as __m3 from './ResourceDownloadPolicy';
import * as __m4 from './content/PackMap';
import * as __m5 from './content/ContentSource';
let __exp_getItemBundleName, __exp_isItemBundle, __exp_ItemAssets, __exp_itemAssets;
export {
    __exp_getItemBundleName as getItemBundleName, __exp_isItemBundle as isItemBundle, __exp_ItemAssets as ItemAssets, __exp_itemAssets as itemAssets
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getItemBundleName":
            __exp_getItemBundleName = v;
            break;
        case "isItemBundle":
            __exp_isItemBundle = v;
            break;
        case "ItemAssets":
            __exp_ItemAssets = v;
            break;
        case "itemAssets":
            __exp_itemAssets = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c = {
    VKAVr: "itemAssets"
};
__export({
    getItemBundleName: f,
    isItemBundle: function(e) {
        return e === __m1.Bundle.ASSETS_ITEMS
    }
}), void 0;
var u = new Set(__m2.LOCAL_ITEM_IDS);

function f(e) {
    var n = __m4.packBundle(e);
    return n || (u.has(e) ? __m1.Bundle.ASSETS_BUNDLE : __m1.Bundle.ASSETS_ITEMS)
}
var l = __export("ItemAssets", function() {
    function e() {
        this.bundles = new Map, this.pending = new Map, this.bundleProgress = new Map
    }
    var t = e.prototype;
    return t.preloadItemBundle = function(e) {
        return null == e || e(1), Promise.resolve(null)
    }, t.loadPrefab = function(e) {
        return this.load(e, "prefab/type/" + e, __m0.Prefab)
    }, t.loadSpriteFrame = function(e) {
        return this.load(e, "texture/type/" + e + "/spriteFrame", __m0.SpriteFrame)
    }, t.bundle = function(e, t, n) {
        if (0 === String(e).indexOf("level_")) return __m5.loadNamedBundle(e).then(function(e) {
            return null == t || t(1), e
        });
        var x = this;
        void 0 === n && (n = __m3.RESOURCE_LOAD_TIMEOUT_MS);
        var r = __m0.assetManager.getBundle(e);
        if (r) return null == t || t(1), Promise.resolve(r);
        var a = this.bundleProgress.get(e);
        a || this.bundleProgress.set(e, a = new Set), t && a.add(t);
        var c = this.bundles.get(e);
        if (c) return c;
        var u = function(e) {
                return a.forEach(function(t) {
                    return t(e)
                })
            },
            f = this.withDeadline(new Promise(function(t, n) {
                __m0.assetManager.loadBundle(e, {
                    onFileProgress: function(e) {
                        var t = e.totalBytesExpectedToWrite > 0 ? e.totalBytesWritten / e.totalBytesExpectedToWrite : e.progress / 100;
                        Number.isFinite(t) && u(Math.max(0, Math.min(1, t)))
                    }
                }, function(e, x) {
                    return e ? n(e) : t(x)
                })
            }), n);
        this.bundles.set(e, f);
        var l = function() {
            var t;
            a.clear(), t = x.bundles.get(e), t === f && (x.bundles["delete"](e), x.bundleProgress["delete"](e))
        };
        return f.then(function() {
            u(1), l()
        }, l), f
    }, t.load = function(e, t, n) {
        var x, r = this,
            a = f(e),
            o = null == (x = __m0.assetManager.getBundle(a)) ? void 0 : x.get(t, n);
        if (o && o.isValid) return Promise.resolve(o);
        var c = a + "/" + t,
            u = this.pending.get(c);
        if (!u) {
            u = this.bundle(a, void 0, 12e4).then(function(x) {
                return r.withDeadline(new Promise(function(i, r) {
                    x.load(t, n, function(t, n) {
                        t || null == n || !n.isValid ? r(null != t ? t : Error("物品资源为空: " + e)) : i(n)
                    })
                }))
            }), this.pending.set(c, u);
            var l = function() {
                r.pending.get(c) === u && r.pending.delete(c)
            };
            u.then(l, l)
        }
        return u
    }, t.withDeadline = function(e, t) {
        return void 0 === t && (t = __m3.RESOURCE_LOAD_TIMEOUT_MS), new Promise(function(n, x) {
            var i = setTimeout(function() {
                return x(Object.assign(Error("物品资源下载超时"), {
                    resourceTimeout: !0
                }))
            }, t);
            e.then(function(e) {
                clearTimeout(i), n(e)
            }, function(e) {
                clearTimeout(i), x(e)
            })
        })
    }, e
}());
__export(c.VKAVr, new l), void 0
