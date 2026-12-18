// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Config';
import * as __m3 from './ConfigLoader';
import * as __m4 from './ItemAssets';
import * as __m5 from './LevelBackgroundAssets';
import * as __m6 from './LevelResourceLoader';
import * as __m7 from './content/FlatItem';
let __exp_buildLevelResourceTasks, __exp_LevelEntryPreparation;
export {
    __exp_buildLevelResourceTasks as buildLevelResourceTasks, __exp_LevelEntryPreparation as LevelEntryPreparation
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "buildLevelResourceTasks":
            __exp_buildLevelResourceTasks = v;
            break;
        case "LevelEntryPreparation":
            __exp_LevelEntryPreparation = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;

function f(e, n, u) {
    var f, l, d, h = __m3.getLevelConfig(),
        b = n ? n.remaining.map(function(e) {
            return h.content[e]
        }) : h.content,
        v = Array.from(new Set(b.map(function(e) {
            return e.id
        })), function(e) {
            var t = __m7.isPackItem(e);
            return {
                key: e,
                path: t ? "texture/type/" + e + "/spriteFrame" : "prefab/type/" + e,
                bundle: __m4.getItemBundleName(e),
                entryId: u,
                load: function() {
                    return t ? __m4.itemAssets.loadSpriteFrame(e) : __m4.itemAssets.loadPrefab(e)
                }
            }
        }),
        p = null != (l = null == (d = __m3.getLevelConfigByLevel(e)) ? void 0 : d.bg) ? l : h.bg;
    v.push({
        key: "background:" + p,
        path: "texture/gamebg/" + p,
        bundle: __m2.Bundle.ASSETS_LEVEL,
        entryId: u,
        load: function() {
            return __m5.levelBackgroundAssets.load(p)
        }
    });
    for (var m, g = __m0.createForOfIteratorHelperLoose(null != (f = null == n ? void 0 : n.slots.items) ? f : []); !(m = g()).done;) ! function() {
        var e = m.value;
        e && v.push({
            key: "sprite:" + e.id,
            path: "texture/type/" + e.id + "/spriteFrame",
            bundle: __m4.getItemBundleName(e.id),
            entryId: u,
            load: function() {
                return __m4.itemAssets.loadSpriteFrame(e.id)
            }
        })
    }();
    return v
}
__export("buildLevelResourceTasks", f), void 0, __export("LevelEntryPreparation", function() {
    function e(e, t, n, x) {
        void 0 === x && (x = null), this.loader = void 0, this.ready = void 0, this.entryId = void 0, this.level = t, this.entryId = null != (i = null == n ? void 0 : n.id) ? i : "entry_" + t + "_" + Date.now();
        var i, r = f(t, x, this.entryId);
        this.loader = new __m6.LevelResourceLoader(e, t, n), this.ready = this.loader.load(r, !0)
    }
    var t = e.prototype;
    return t.take = function(e, t) {
        if (t !== this.level && this.cancel(), !this.loader) return null;
        var n = this.loader;
        return this.loader = null, n.attach(e), {
            loader: n,
            ready: this.ready,
            entryId: this.entryId
        }
    }, t.cancel = function() {
        var e;
        null == (e = this.loader) || e.cancel(), this.loader = null
    }, e
}()), void 0
