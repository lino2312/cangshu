// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_inspectItemVisual;
export {
    __exp_inspectItemVisual as inspectItemVisual
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "inspectItemVisual":
            __exp_inspectItemVisual = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f;
var l = {
    abEkf: function(e, t) {
        return e == t
    },
    lBcOC: function(e, t) {
        return e > t
    }
};
__export("inspectItemVisual", function(e, x) {
    var d = {
            jvxPw: ".image.data"
        },
        h = "interactive" === x || "before_interaction" === x,
        b = new Set,
        v = new Set,
        p = {},
        m = [],
        g = {
            item_id: e.id,
            item_index: e.index,
            area: e.area,
            phase: x,
            failure_evidence: m
        },
        y = function(e, t) {
            try {
                return t()
            } catch (t) {
                return void v.add(e)
            }
        },
        _ = function(e, t, n) {
            if (void 0 === n && (n = t), null != e) return y(n, function() {
                return e[t]
            })
        },
        S = function(e, n, x) {
            if (n && "function" == t._(_(e, "getComponent"))) return y(x, function() {
                return e.getComponent(n)
            });
            v.add(x)
        },
        w = function(e) {
            return "number" == (void 0 === e ? "undefined" : t._(e)) && Number.isFinite(e) ? e : null
        },
        k = function(e) {
            return null == e ? null : {
                x: w(_(e, "x")),
                y: w(_(e, "y")),
                z: w(_(e, "z"))
            }
        },
        T = function(e) {
            return null == e ? null : {
                width: w(_(e, "width")),
                height: w(_(e, "height"))
            }
        },
        I = function(e) {
            if (null == e) return null;
            var t = ["x", "y", "width", "height"].map(function(t) {
                return w(_(e, t))
            });
            return t.every(function(e) {
                return null !== e
            }) ? {
                x: t[0],
                y: t[1],
                width: t[2],
                height: t[3]
            } : null
        },
        A = function(e, t) {
            for (var n = 0, x = ["width", "height"]; n < x.length; n++) {
                var i = x[n],
                    r = _(e, i);
                void 0 === r ? v.add(t + "." + i) : ("number" != typeof r || !Number.isFinite(r) || r <= 0) && (b.add(t), p[t + "." + i] = String(r))
            }
        },
        P = function(e, t) {
            for (var n = [], x = new Set, i = e; i && n.length < 32 && !x.has(i);) {
                if (x.add(i), n.push(i), i === t) return {
                    nodes: n,
                    complete: !0,
                    reached: !0
                };
                if (void 0 === (i = _(i, "parent", "ancestor.parent"))) return {
                    nodes: n,
                    complete: !1,
                    reached: !1
                }
            }
            return {
                nodes: n,
                complete: null === i,
                reached: !1
            }
        },
        C = function(e, t) {
            return null == e ? (b.add(t + "_missing"), !1) : !1 !== _(e, "isValid") || (b.add(t + "_invalid"), !1)
        },
        L = function(e) {
            var t;
            return l.abEkf(null, e) ? null : {
                name: _(e, "name"),
                uuid: _(e, "uuid"),
                valid: _(e, "isValid"),
                active: _(e, "active"),
                active_in_hierarchy: _(e, "activeInHierarchy"),
                layer: _(e, "layer"),
                position: k(_(e, "position")),
                scale: k(_(e, "scale")),
                world_position: k(_(e, "worldPosition")),
                world_scale: k(_(e, "worldScale")),
                angle: w(_(e, "angle")),
                child_count: null == (t = _(e, "children")) ? void 0 : t.length
            }
        },
        E = function(e, t, x) {
            var i, r;
            m.filter(function(t) {
                return t.reason === e
            }).length >= 2 || m.push(__m0.extends({
                reason: e,
                node: String(null != (i = _(t, "name")) ? i : "").slice(0, 40),
                uuid: String(null != (r = _(t, "uuid")) ? r : "").slice(0, 80)
            }, x))
        },
        M = function(e) {
            return null == e ? null : __m0.extends({
                uuid: _(e, "uuid"),
                name: _(e, "name"),
                valid: _(e, "isValid"),
                refs: w(_(e, "refCount")),
                native_url: _(e, "nativeUrl")
            }, T(e))
        },
        O = function() {
            return g.unknown_checks = Array.from(v), Object.keys(p).length && (g.invalid_values = p), {
                key: e.key,
                reasons: Array.from(b),
                details: g
            }
        };
    try {
        if (g.node = L(e.node), g.prefab_root = L(e.prefabRoot), e.prefabRoot) {
            var N = _(e.prefabRoot, "_prefab", "prefab.asset_info"),
                R = _(N, "asset", "prefab.asset"),
                D = _(R, "uuid", "prefab.asset.uuid");
            g.prefab_root.prefab_asset_uuid = null != D ? D : null, null == D && v.add("prefab.asset.uuid")
        }
        if (g.image = L(e.image), !C(e.node, "item_node")) return O();
        if ("board" === e.area) {
            if (!C(e.prefabRoot, "prefab_root")) return O();
            var B = _(e.prefabRoot, "parent");
            void 0 === B ? v.add("prefab_parent") : B !== e.node && b.add("prefab_parent_mismatch")
        }
        if (!C(e.image, "image_node")) return O();
        var U = "board" === e.area ? e.prefabRoot : e.node,
            F = P(e.image, U);
        F.complete && !F.reached ? b.add("image_parent_mismatch") : F.complete || v.add("image_parent");
        var G = P(e.image, e.root);
        G.complete && !G.reached ? b.add("item_outside_root") : G.complete || v.add("item_root");
        var V = P(e.image);
        V.complete || v.add("visibility_ancestors"), h && V.nodes.forEach(function(e, n) {
            for (var x = 0, i = ["position", "worldPosition"]; x < i.length; x++)
                for (var r = i[x], a = _(e, r), o = 0, c = ["x", "y", "z"]; o < c.length; o++) {
                    var u = c[o],
                        f = _(a, u);
                    void 0 === f || "number" == (void 0 === f ? "undefined" : t._(f)) && Number.isFinite(f) || (b.add("position_invalid"), p["ancestor." + n + "." + r + "." + u] = String(f), E("position_invalid", e, {
                        coordinate: r,
                        axis: u,
                        value: String(f)
                    }))
                }
        });
        var j = S(e.image, __m1.Sprite, "sprite_component");
        if (void 0 === j) return O();
        if (null === j) return g.sprite = null, b.add("sprite_missing"), O();
        !1 === _(j, "isValid") && b.add("sprite_invalid");
        var H = _(j, "color"),
            z = _(H, "a");
        g.sprite = {
            valid: _(j, "isValid"),
            enabled: _(j, "enabled"),
            enabled_in_hierarchy: _(j, "enabledInHierarchy"),
            alpha: w(z),
            type: _(j, "type"),
            size_mode: _(j, "sizeMode"),
            material: M(_(j, "customMaterial"))
        };
        var W = S(e.image, __m1.UITransform, "image_transform");
        null === W ? b.add("image_transform_missing") : void 0 !== W && A(W, "image_size_invalid"), g.image_size = T(W);
        var q = _(j, "spriteFrame", "sprite_frame");
        if (null === q) g.frame = null, b.add("sprite_frame_missing");
        else if (void 0 === q) v.add("sprite_frame");
        else {
            !1 === _(q, "isValid") && b.add("sprite_frame_invalid");
            var J, K = _(q, "rect", "frame.rect");
            if (null === K) b.add("frame_rect_missing");
            else if (void 0 === K) v.add("frame.rect");
            else {
                A(K, "frame_rect_invalid");
                for (var Y = 0, Z = ["x", "y"]; Y < Z.length; Y++) {
                    var X = Z[Y],
                        Q = _(K, X);
                    void 0 === Q ? v.add("frame.rect." + X) : "number" == typeof Q && Number.isFinite(Q) || (b.add("frame_rect_invalid"), p["frame.rect." + X] = String(Q))
                }
            }
            var $ = _(q, "uv", "frame.uv"),
                ee = null;
            null != $ && "number" == t._($.length) ? (ee = Array.from($).slice(0, 16), ($.length < 8 || ee.some(function(e) {
                return "number" != (void 0 === e ? "undefined" : t._(e)) || !Number.isFinite(e)
            })) && (b.add("frame_uv_invalid"), ee.forEach(function(e, n) {
                "number" == (void 0 === e ? "undefined" : t._(e)) && Number.isFinite(e) || (p["frame.uv." + n] = String(e))
            }))) : v.add("frame.uv");
            var et = _(q, "texture", "frame.texture"),
                en = function(e, t) {
                    if (null == e) return null;
                    var x = _(e, "getGFXTexture"),
                        i = "function" == typeof x ? y(t + ".gfx", function() {
                            return x.call(e)
                        }) : void 0;
                    void 0 === i && v.add(t + ".gfx");
                    var r = _(e, "image", t + ".image"),
                        a = _(r, "data", t + d.jvxPw);
                    return __m0.extends({}, M(e), {
                        gfx_available: void 0 === i ? null : null !== i,
                        gfx: null == i ? null : __m0.extends({}, T(i), {
                            format: _(i, "format")
                        }),
                        image: null == r ? null : __m0.extends({}, M(r), {
                            data_present: void 0 === a ? null : null !== a,
                            data_size: T(a),
                            native_width: w(_(a, "naturalWidth")),
                            native_height: w(_(a, "naturalHeight")),
                            complete: _(a, "complete")
                        })
                    })
                }(et, "texture");
            null === et ? b.add("texture_missing") : void 0 === et ? v.add("frame.texture") : (!1 === _(et, "isValid") && b.add("texture_invalid"), A(et, "texture_size_invalid"), h && !1 === (null == en ? void 0 : en.gfx_available) && b.add("gpu_texture_missing")), g.frame = __m0.extends({}, M(q), {
                rect: I(K),
                original_size: T(_(q, "originalSize")),
                uv: null == (J = ee) ? void 0 : J.map(function(e) {
                    return w(e)
                })
            }), g.texture = en
        }
        var ex = V.nodes.map(function(e) {
                return S(e, __m1.Canvas, "canvas")
            }),
            ei = ex.findIndex(Boolean),
            er = ei >= 0 ? ei : G.nodes.length - 1;
        ei < 0 && v.add("opacity_render_root");
        var ea = 1;
        if (g.ancestors = V.nodes.map(function(x, a) {
                var u, f = a <= er,
                    l = _(x, "_uiProps", "ancestor.ui_props"),
                    d = x === e.image ? j : null != (u = _(l, "uiComp", "ancestor.renderer")) ? u : S(x, __m1.Sprite, "ancestor.sprite"),
                    v = _(_(d, "color"), "a");
                f && "number" == (void 0 === v ? "undefined" : t._(v)) && (Number.isFinite(v) ? (null !== ea && (ea *= v / 255), h && 0 === v && (b.add("effective_alpha_zero"), E("effective_alpha_zero", x, {
                    renderer_alpha: v
                }))) : (ea = null, p["ancestor." + a + ".render_alpha"] = String(v), h && (b.add("alpha_invalid"), E("alpha_invalid", x, {
                    renderer_alpha: String(v)
                }))));
                var m = S(x, __m1.UIOpacity, "ancestor.opacity"),
                    g = _(m, "opacity"),
                    k = _(m, "enabled");
                f && m && !0 === k && "number" == (void 0 === g ? "undefined" : t._(g)) && (Number.isFinite(g) ? (null !== ea && (ea *= g / 255), h && 0 === g && (b.add("effective_alpha_zero"), E("effective_alpha_zero", x, {
                    ui_opacity: g
                }))) : (ea = null, p["ancestor." + a + ".opacity"] = String(g), h && (b.add("alpha_invalid"), E("alpha_invalid", x, {
                    ui_opacity: String(g)
                }))));
                var T = _(x, "scale");
                if (h) {
                    !1 !== _(x, "active") && !1 !== _(x, "activeInHierarchy") || (b.add("node_inactive"), E("node_inactive", x, {
                        active: _(x, "active"),
                        active_in_hierarchy: _(x, "activeInHierarchy")
                    }));
                    for (var A = 0, P = ["x", "y"]; A < P.length; A++) {
                        var C = P[A],
                            M = _(T, C);
                        0 === M ? (b.add("scale_zero"), E("scale_zero", x, {
                            axis: C,
                            scale: M
                        })) : void 0 === M || "number" == (void 0 === M ? "undefined" : t._(M)) && Number.isFinite(M) || (b.add("scale_invalid"), p["ancestor." + a + ".scale." + C] = String(M), E("scale_invalid", x, {
                            axis: C,
                            scale: String(M)
                        }))
                    }
                }
                var O = S(x, __m1.Mask, "ancestor.mask"),
                    N = O ? S(x, __m1.UITransform, "mask.transform") : null,
                    R = "function" == t._(_(N, "getBoundingBoxToWorld")) ? y("mask.bounds", function() {
                        return N.getBoundingBoxToWorld()
                    }) : null;
                return __m0.extends({}, L(x), {
                    render_alpha: w(v),
                    opacity_cascades: f,
                    rendered_opacity: w(_(l, "opacity")),
                    local_opacity: w(_(l, "localOpacity")),
                    opacity: m ? {
                        value: w(g),
                        enabled: k
                    } : null,
                    mask: O ? {
                        enabled: _(O, "enabled"),
                        type: _(O, "type"),
                        inverted: _(O, "inverted"),
                        world_bounds: I(R)
                    } : null
                })
            }), g.effective_alpha = ea, h) {
            !1 !== _(j, "enabled") && !1 !== _(j, "enabledInHierarchy") || b.add("sprite_disabled"), 0 === z && b.add("effective_alpha_zero");
            for (var es = _(e.image, "worldScale"), eo = 0, ec = ["x", "y"]; eo < ec.length; eo++) {
                var eu = ec[eo],
                    ef = _(es, eu);
                0 === ef ? (b.add("scale_zero"), E("scale_zero", e.image, {
                    axis: eu,
                    world_scale: ef
                })) : void 0 === ef || "number" == (void 0 === ef ? "undefined" : t._(ef)) && Number.isFinite(ef) || (b.add("scale_invalid"), p["image.world_scale." + eu] = String(ef), E("scale_invalid", e.image, {
                    axis: eu,
                    world_scale: String(ef)
                }))
            }
        }
        var el = ex.filter(Boolean),
            ed = 1 === el.length ? _(el[0], "cameraComponent", "canvas.camera") : null,
            eh = !1,
            eb = _(e.root, "scene"),
            ev = void 0 !== e.sceneCameras ? e.sceneCameras : "function" == t._(_(eb, "getComponentsInChildren")) && __m1.Camera ? y("scene.cameras", function() {
                return eb.getComponentsInChildren(__m1.Camera)
            }) : void 0;
        if (ed && V.complete && Array.isArray(ev) && !0 === _(ed, "isValid") && !0 === _(ed, "enabledInHierarchy")) {
            var ep = ev.filter(function(e) {
                return !1 !== _(e, "enabledInHierarchy")
            });
            eh = 1 === ep.length && ep[0] === ed
        }
        g.camera = {
            status: eh ? "known" : "unknown",
            canvas_count: el.length,
            scene_camera_count: null == ev ? void 0 : ev.length,
            visibility: _(ed, "visibility"),
            enabled: _(ed, "enabledInHierarchy"),
            node: L(_(ed, "node"))
        };
        var em = _(e.image, "layer"),
            eg = _(ed, "visibility");
        h && eh && "number" == (void 0 === em ? "undefined" : t._(em)) && "number" == (void 0 === eg ? "undefined" : t._(eg)) && 0 == (em & eg) && (b.add("camera_layer_mismatch"), E("camera_layer_mismatch", e.image, {
            layer: em,
            camera_visibility: eg
        }));
        var ey = function(e) {
                var n = S(e, __m1.UITransform, "bounds.transform"),
                    x = "function" == t._(_(n, "getBoundingBoxToWorld")) ? y("bounds.world", function() {
                        return n.getBoundingBoxToWorld()
                    }) : void 0;
                return I(x)
            },
            e_ = ey(e.image),
            eS = e.viewport ? ey(e.viewport) : null;
        if (g.world_bounds = e_, g.viewport_bounds = eS, g.intersects_viewport = e_ && eS ? e_.x + e_.width > eS.x && eS.x + eS.width > e_.x && e_.y + e_.height > eS.y && l.lBcOC(eS.y + eS.height, e_.y) : null, e_ && eh && "function" == typeof _(ed, "worldToScreen") && __m1.Vec3) {
            var ew = _(_(e.image, "worldPosition"), "z"),
                ek = [
                    [e_.x, e_.y],
                    [e_.x + e_.width, e_.y],
                    [e_.x, e_.y + e_.height],
                    [e_.x + e_.width, e_.y + e_.height]
                ].map(function(e) {
                    var t = e[0],
                        n = e[1];
                    return y("bounds.screen", function() {
                        return ed.worldToScreen(new __m1.Vec3(t, n, null != ew ? ew : 0))
                    })
                });
            if (ek.every(function(e) {
                    return e && Number.isFinite(e.x) && Number.isFinite(e.y)
                })) {
                var eT = ek.map(function(e) {
                        return e.x
                    }),
                    eI = ek.map(function(e) {
                        return e.y
                    });
                g.screen_bounds = {
                    x: Math.min.apply(Math, eT),
                    y: Math.min.apply(Math, eI),
                    width: Math.max.apply(Math, eT) - Math.min.apply(Math, eT),
                    height: Math.max.apply(Math, eI) - Math.min.apply(Math, eI)
                }
            }
        }
        return O()
    } catch (e) {
        return v.add("inspection_exception"), O()
    }
}), void 0, void 0
