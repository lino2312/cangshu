// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _ts_values as x
} from './_swc_runtime';
let __exp_inspectItemVisualCache;
export {
    __exp_inspectItemVisualCache as inspectItemVisualCache
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "inspectItemVisualCache":
            __exp_inspectItemVisualCache = v;
            break;
    }
    return v;
}
var i, r, a, o, c, u, f, l;

function d(e) {
    try {
        return e()
    } catch (e) {
        return
    }
}

function h(e) {
    return e.replace(/[?#].*$/, "").replace(/\/\/[^/@]+:[^/@]+@/, "//").slice(0, 300)
}

function b() {
    return (b = __m0.asyncToGenerator(function(e) {
        var o, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G;
        return n._(this, function(V) {
            switch (V.label) {
                case 0:
                    o = {
                        YucHv: function(e, t) {
                            return e !== t
                        }
                    }, g = __m1.assetManager, y = String(null != (b = e.resource_bundle) ? b : ""), _ = String(null != (v = e.sprite_frame_path) ? v : ""), S = d(function() {
                        return g.getBundle(y)
                    }), w = d(function() {
                        return g.cacheManager
                    }), k = [], T = new Set, I = function(e, t, n) {
                        "string" != typeof n || !n || T.has(n) || k.length >= 6 || (T.add(n), k.push({
                            kind: e,
                            uuid: t,
                            url: n
                        }))
                    }, A = function(e, t, n) {
                        return d(function() {
                            return g.utils.transform(e, __m0.extends({
                                bundle: t.name
                            }, n))
                        })
                    }, P = function(e, t) {
                        var n, x;
                        if (void 0 === t && (t = ""), e) {
                            var i = String(null != (n = d(function() {
                                return e.uuid
                            })) ? n : t);
                            I("image_native", i, d(function() {
                                var t;
                                return null != (t = e.nativeUrl) ? t : e.native_url
                            }));
                            var r = d(function() {
                                return e.image
                            });
                            r && I("image_native", String(null != (x = d(function() {
                                return r.uuid
                            })) ? x : ""), d(function() {
                                var e;
                                return null != (e = r.nativeUrl) ? e : r.native_url
                            }))
                        }
                    }, (L = null != (p = null == (C = d(function() {
                        return null == S ? void 0 : S.getInfoWithPath(_, __m1.SpriteFrame)
                    })) ? void 0 : C.uuid) ? p : null == (m = e.frame) ? void 0 : m.uuid) && function(e, n) {
                        var x = function(e, n) {
                            if (void 0 === n && (n = S), "string" != (void 0 === e ? "undefined" : t._(e)) || !e) return null;
                            for (var x, i = n, r = 0; i && r < 4; r++)
                                if (x = function() {
                                        var t = d(function() {
                                            return i.getAssetInfo(e)
                                        });
                                        return t ? t.redirect ? void(i = d(function() {
                                            return g.getBundle(t.redirect)
                                        })) : {
                                            v: {
                                                owner: i,
                                                info: t
                                            }
                                        } : {
                                            v: null
                                        }
                                    }()) return x.v;
                            return null
                        }(e);
                        if (x) {
                            var i = x.owner,
                                a = x.info;
                            if (Array.isArray(a.packs) && a.packs.length)
                                for (var o, c = __m0.createForOfIteratorHelperLoose(a.packs.slice(0, 2)); !(o = c()).done;) {
                                    var u = o.value;
                                    I(n + "_pack", e, A(u.uuid, i, {
                                        ext: u.ext || ".json"
                                    }))
                                } else I(n, e, A(e, i, {
                                    __isNative__: !1
                                }))
                        }
                    }(L, "sprite_frame_import"), E = d(function() {
                        return null == S ? void 0 : S.get(_, __m1.SpriteFrame)
                    }), P(d(function() {
                        return null == E ? void 0 : E.texture
                    })), P(e.texture), M = _.replace(/\/spriteFrame$/, ""), O = d(function() {
                        return null == S ? void 0 : S.getInfoWithPath(M, __m1.ImageAsset)
                    }), N = d(function() {
                        return null == S ? void 0 : S.getInfoWithPath(M + "/texture", __m1.Texture2D)
                    }), R = new Set, null != O && O.uuid && R.add(O.uuid), null != N && N.uuid && R.add(N.uuid), "string" == (void 0 === L ? "undefined" : t._(L)) && (D = d(function() {
                        return g.dependUtil.getDepsRecursively(L)
                    }), Array.isArray(D) && D.slice(0, 12).forEach(function(e) {
                        return R.add(e)
                    })), P(d(function() {
                        return null == S ? void 0 : S.get(M, __m1.ImageAsset)
                    })), U = function() {
                        var e;
                        return n._(this, function(t) {
                            return e = B.value, P(d(function() {
                                return g.assets.get(e)
                            }), e), [2]
                        })
                    }, F = __m0.createForOfIteratorHelperLoose(R), V.label = 1;
                case 1:
                    if ((B = F()).done) return [3, 4];
                    return [5, x._(U())];
                case 2:
                    V.sent(), V.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    return [4, Promise.all(k.map(__m0.asyncToGenerator(function(e) {
                        var x, r, c, u, f;
                        return n._(this, function(l) {
                            switch (l.label) {
                                case 0:
                                    return x = d(function() {
                                        return null == w ? void 0 : w.getCache(e.url)
                                    }), r = d(function() {
                                        return null == w ? void 0 : w.getTemp(e.url)
                                    }), c = /^https?:\/\//i.test(e.url), u = [].concat("string" == (void 0 === x ? "undefined" : t._(x)) && x ? [{
                                        source: "cache",
                                        path: x
                                    }] : [], "string" == typeof r && r && r !== x ? [{
                                        source: "temporary",
                                        path: r
                                    }] : []), c || o.YucHv(0, u.length) || u.push({
                                        source: "package_or_local",
                                        path: e.url
                                    }), [4, Promise.all(u.map(__m0.asyncToGenerator(function(e) {
                                        var x;
                                        return n._(this, function(n) {
                                            switch (n.label) {
                                                case 0:
                                                    var i, r, o, c, u, f;
                                                    return x = [{
                                                        source: e.source,
                                                        path: h(e.path)
                                                    }], [4, (i = e.path, u = null != (r = null != (o = (c = globalThis).tt) ? o : c.wx) ? r : c.ks, f = d(function() {
                                                        return null == u || null == u.getFileSystemManager ? void 0 : u.getFileSystemManager()
                                                    }), "function" != t._(null == f ? void 0 : f.access) ? Promise.resolve({
                                                        file_exists: null,
                                                        status: "unsupported"
                                                    }) : new Promise(function(e) {
                                                        var t = !1,
                                                            n = function(n, i) {
                                                                t || (t = !0, clearTimeout(x), e({
                                                                    file_exists: n,
                                                                    status: i
                                                                }))
                                                            },
                                                            x = setTimeout(function() {
                                                                return n(null, "timeout")
                                                            }, 250);
                                                        try {
                                                            f.access({
                                                                path: i,
                                                                success: function() {
                                                                    return n(!0, "exists")
                                                                },
                                                                fail: function(e) {
                                                                    var t, x, i = String(null != (t = null != (x = null == e ? void 0 : e.errMsg) ? x : null == e ? void 0 : e.message) ? t : ""),
                                                                        r = /no such file|not exist|not found|ENOENT/i.test(i);
                                                                    n(!r && null, r ? "missing" : "access_failed")
                                                                }
                                                            })
                                                        } catch (e) {
                                                            n(null, "access_failed")
                                                        }
                                                    }))];
                                                case 1:
                                                    return [2, __m0.extends.apply(void 0, x.concat([n.sent()]))]
                                            }
                                        })
                                    })))];
                                case 1:
                                    return f = l.sent(), [2, __m0.extends({
                                        kind: e.kind,
                                        uuid: e.uuid,
                                        url: h(e.url),
                                        cache_mapped: "string" == (void 0 === x ? "undefined" : t._(x)) ? !!x : null,
                                        temporary_mapped: "string" == typeof r ? !!r : null,
                                        checks: f
                                    }, f.length ? {} : {
                                        file_exists: null,
                                        status: w ? "unmapped" : "unsupported"
                                    })]
                            }
                        })
                    })))];
                case 5:
                    return G = V.sent(), [2, {
                        bundle_loaded: !!S,
                        cache_supported: !!w,
                        frame_uuid: null != L ? L : null,
                        native_url_known: k.some(function(e) {
                            return "image_native" === e.kind
                        }),
                        status: k.length ? "checked" : "resource_url_unknown",
                        files: G
                    }]
            }
        })
    })).apply(this, arguments)
}
__export("inspectItemVisualCache", function(e) {
    return b.apply(this, arguments)
}), void 0, void 0
