// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './Config';
import * as __m4 from './content/ContentSource';
import * as __m5 from './content/PackMap';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_levelBackgroundAssets;
export {
    __exp_levelBackgroundAssets as levelBackgroundAssets
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "levelBackgroundAssets":
            __exp_levelBackgroundAssets = v;
            break;
    }
    return v;
}
var x, i, r, a, o;
void 0, __export("levelBackgroundAssets", {
    isPrefab: function(t) {
        return e._(t, __m1.Prefab)
    },
    load: function(e) {
        return __m0.asyncToGenerator(function() {
            var t;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (!/^\d+$/.test(String(e))) return [2, __m4.loadNamedBundle(__m5.packBundle(String(e)) || "level_pack").then(function(t) {
                            return new Promise(function(n, x) {
                                t.load("bg/" + e + "/spriteFrame", __m1.SpriteFrame, function(t, i) {
                                    return t || !i ? x(t || new Error(e)) : n(i)
                                })
                            })
                        })];
                        return t = "texture/gamebg/" + e, [4, __m2.GameApp.res.loadBundle(__m3.Bundle.ASSETS_LEVEL)];
                    case 1:
                        return [2, n.sent().getInfoWithPath(t, __m1.Prefab) ? __m2.GameApp.res.loadAsync(__m3.Bundle.ASSETS_LEVEL, t, __m1.Prefab) : __m2.GameApp.res.loadSpriteFrame(t, null, __m3.Bundle.ASSETS_LEVEL)]
                }
            })
        })()
    }
}), void 0
