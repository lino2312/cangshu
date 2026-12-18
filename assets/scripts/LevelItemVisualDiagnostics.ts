// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Analytics';
import * as __m3 from './ItemVisualCacheInspection';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _ts_values as x
} from './_swc_runtime';
let __exp_itemVisualDiagnosticConfig, __exp_LevelItemVisualDiagnostics;
export {
    __exp_itemVisualDiagnosticConfig as itemVisualDiagnosticConfig, __exp_LevelItemVisualDiagnostics as LevelItemVisualDiagnostics
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "itemVisualDiagnosticConfig":
            __exp_itemVisualDiagnosticConfig = v;
            break;
        case "LevelItemVisualDiagnostics":
            __exp_LevelItemVisualDiagnostics = v;
            break;
    }
    return v;
}
var r, a, o, c, u, f, l, d;
var h = {
    Udklb: function(e, t) {
        return e === t
    }
};
void 0;
var b = __export("itemVisualDiagnosticConfig", {
        enabled: !0,
        sampleBytes: 2400,
        detailBytes: 7500
    }),
    v = 0;

function p(e) {
    for (var t, n = 0, x = __m0.createForOfIteratorHelperLoose(e); !(t = x()).done;) {
        var i = t.value.codePointAt(0);
        n += i < 128 ? 1 : i < 2048 ? 2 : i < 65536 ? 3 : 4
    }
    return n
}

function m(e) {
    var n = !1,
        x = new Set,
        i = function e(i, r) {
            if (void 0 === r && (r = 0), "number" == typeof i) return Number.isFinite(i) ? i : String(i);
            if ("string" == (void 0 === i ? "undefined" : t._(i))) return i.length > 240 && (n = !0), i.slice(0, 240);
            if (!i || "object" != (void 0 === i ? "undefined" : t._(i))) return i;
            if (r > 6 || x.has(i)) return n = !0, "[omitted]";
            x.add(i);
            var a = Array.isArray(i) ? i.slice(0, 8).map(function(t) {
                return e(t, r + 1)
            }) : Object.fromEntries(Object.entries(i).slice(0, 32).map(function(t) {
                return [t[0], e(t[1], r + 1)]
            }));
            return (Array.isArray(i) ? i.length > 8 : Object.keys(i).length > 32) && (n = !0), x["delete"](i), a
        }(e);
    if (p(JSON.stringify(i)) <= b.sampleBytes) return {
        value: i,
        truncated: n
    };
    for (var r = {}, a = [], o = 0, c = Object.entries(i); o < c.length; o++) {
        var u = c[o],
            f = u[0],
            l = u[1];
        r[f] = l, p(JSON.stringify(r)) > b.sampleBytes - 300 && (delete r[f], a.push(f))
    }
    return r.omitted_fields = a, {
        value: r,
        truncated: !0
    }
}

function g(e, t) {
    return null == e ? null : Object.fromEntries(t.filter(function(t) {
        return void 0 !== e[t]
    }).map(function(t) {
        return [t, e[t]]
    }))
}
var y = ["name", "uuid", "valid"],
    _ = function(e) {
        return /^(sprite_frame_|frame_|texture_|gpu_texture_)/ ["test"](e)
    };
__export("LevelItemVisualDiagnostics", function() {
    function i(e) {
        var t;
        this.entryId = void 0, this.foreground = !0, this.suspended = !1, this.disposed = !1, this.completed = !1, this.completion = null, this.draw = null, this.constructionReports = new Set, this.options = e, this.entryId = null != (t = e.entryId) ? t : "items_" + Date.now().toString(36) + "_" + ++v
    }
    var c, S = i.prototype;
    return S.beforeInteraction = function(e) {
        this.disposed || this.completion || (this.completed ? e() : (this.completion = e, b.enabled ? this.schedule() : this.complete()))
    }, S.setForeground = function(e) {
        this.foreground !== e && (this.foreground = e, this.cancelDraw(), this.schedule())
    }, S.setSuspended = function(e) {
        this.suspended !== e && (this.suspended = e, this.cancelDraw(), this.schedule())
    }, S.dispose = function() {
        this.disposed = !0, this.completion = null, this.cancelDraw()
    }, S.cancelDraw = function() {
        var e = this.draw;
        this.draw = null;
        try {
            e && __m1.director.off(__m1.DirectorEvent.AFTER_DRAW, e)
        } catch (e) {}
    }, S.schedule = function(e) {
        var t = this;
        if (void 0 === e && (e = 2), this.completion && !this.completed && !this.disposed && this.foreground && !this.suspended && !this.draw)
            if (b.enabled) {
                var n = function n() {
                    t.draw === n && (t.draw = null, e > 1 ? t.schedule(e - 1) : t.capture())
                };
                this.draw = n;
                try {
                    __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, n)
                } catch (e) {
                    this.draw = null, this.capture("after_draw")
                }
            } else this.complete()
    }, S.failedSnapshot = function(t, n) {
        return {
            summary: {},
            items: [{
                key: "inspection",
                reasons: ["inspection_failed"],
                details: {
                    stage: t,
                    message: e._(n, Error) ? n.message : String(null != n ? n : "Inspection unavailable")
                }
            }]
        }
    }, S.capture = function(e) {
        var t, n = null;
        try {
            b.enabled && (n = e ? this.failedSnapshot(e) : this.options.canCheck("before_interaction") ? null != (t = this.options.collect("before_interaction")) ? t : this.failedSnapshot("collect") : this.failedSnapshot("eligibility"))
        } catch (e) {
            n = this.failedSnapshot("collect", e)
        }
        try {
            this.complete()
        } finally {
            n && this.reportSnapshot(n, "before_interaction")
        }
    }, S.complete = function() {
        this.completed = !0, this.cancelDraw();
        var e = this.completion;
        this.completion = null, null == e || e()
    }, S.reportSnapshot = (c = __m0.asyncToGenerator(function(e, i) {
        var r, c, u, f, v, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X;
        return n._(this, function(Q) {
            switch (Q.label) {
                case 0:
                    for (Q.trys.push([0, 7, , 8]), c = new Map, u = new Set, f = __m0.createForOfIteratorHelperLoose(e.items); !(r = f()).done;)
                        for (v = r.value, S = "board_count" !== v.key && "inspection" !== v.key, v.reasons.length && S && u.add(v.key), k = __m0.createForOfIteratorHelperLoose(new Set(v.reasons)); !(w = k()).done;) T = w.value, (I = c.get(T)) || (I = {
                            entities: new Set,
                            item: v,
                            sample: function(e, t) {
                                var n, x, i, r, a = e.details,
                                    o = {
                                        item_key: e.key,
                                        item_id: null != (i = a.item_id) ? i : a.id,
                                        item_index: null != (r = a.item_index) ? r : a.index,
                                        area: a.area
                                    },
                                    c = Array.isArray(a.failure_evidence) ? a.failure_evidence.filter(function(e) {
                                        return e.reason === t
                                    }) : [];
                                c.length && (o.evidence = c.slice(0, 2));
                                var u = Array.isArray(a.ancestors) ? a.ancestors : [],
                                    f = function(e) {
                                        var t, n = Object.entries(null != (t = a.invalid_values) ? t : {}).filter(function(t) {
                                            var n = t[0];
                                            return e.test(n)
                                        });
                                        n.length && (o.invalid_values = Object.fromEntries(n))
                                    };
                                return _(t) ? (o.resource_bundle = a.resource_bundle, o.sprite_frame_path = a.sprite_frame_path, o.frame = a.frame, "sprite_frame_missing" !== t && (o.texture = a.texture), f(/frame|texture/)) : /position|bounds|offscreen|outside_(viewport|board|content)/ ["test"](t) ? (o.image = g(a.image, [].concat(y, ["position", "world_position"])), o.world_bounds = a.world_bounds, o.viewport_bounds = a.viewport_bounds, o.screen_bounds = a.screen_bounds, o.intersects_viewport = a.intersects_viewport, f(/position/)) : /alpha|opacity/ ["test"](t) ? (o.effective_alpha = a.effective_alpha, o.sprite_alpha = null == (n = a.sprite) ? void 0 : n.alpha, o.opacity_chain = u.filter(function(e) {
                                    return !1 !== e.opacity_cascades && (null != e.render_alpha || null != e.opacity)
                                }).map(function(e) {
                                    return g(e, ["name", "uuid", "render_alpha", "rendered_opacity", "local_opacity", "opacity"])
                                }), f(/alpha|opacity/)) : /scale/ ["test"](t) ? (o.image = g(a.image, [].concat(y, ["scale", "world_scale"])), f(/scale/)) : "node_inactive" === t ? (o.image = g(a.image, [].concat(y, ["active", "active_in_hierarchy"])), o.inactive_ancestors = u.filter(function(e) {
                                    return !1 === e.active || !1 === e.active_in_hierarchy
                                }).sort(function(e, t) {
                                    return Number(!1 === t.active) - Number(!1 === e.active)
                                }).map(function(e) {
                                    return g(e, [].concat(y, ["active", "active_in_hierarchy"]))
                                })) : "sprite_disabled" === t ? o.sprite = g(a.sprite, ["enabled", "enabled_in_hierarchy"]) : "camera_layer_mismatch" === t ? (o.image_layer = null == (x = a.image) ? void 0 : x.layer, o.camera = g(a.camera, ["status", "visibility", "enabled", "canvas_count", "scene_camera_count"])) : t.startsWith("image_size_") || "image_transform_missing" === t ? (o.image_size = a.image_size, f(/image_size/)) : "board_count" === e.key ? (Object.assign(o, g(a, ["before_interaction", "expected_initial", "tracked", "expected_scene", "actual_scene", "missing_indices"])), o.scope = "board") : "inspection_failed" === t ? (Object.assign(o, g(a, ["stage", "message"])), o.scope = "inspection") : "construction_failed" === t ? Object.assign(o, g(a, ["message", "stack", "cause"])) : (o.node = g(a.node, y), o.prefab_root = g(a.prefab_root, y), o.image = g(a.image, y), "sprite_missing" !== t && "sprite_invalid" !== t || (o.sprite = g(a.sprite, ["valid"])), /parent|outside_root/ ["test"](t) && (o.hierarchy = u.map(function(e) {
                                    return g(e, y)
                                }))), o
                            }(v, T)
                        }, c.set(T, I)), I.entities.add(v.key);
                    if (!c.size) return [2];
                    P = new Map, C = [], L = function() {
                        var e, t, x, i;
                        return n._(this, function(n) {
                            return (t = (e = A.value)[0], x = e[1], _(t)) ? ((i = P.get(x.item.key)) || (i = Promise.resolve().then(function() {
                                return __m3.inspectItemVisualCache(x.item.details)
                            })["catch"](function() {
                                return {
                                    status: "inspection_failed"
                                }
                            }), P.set(x.item.key, i)), C.push(i.then(function(e) {
                                var t, n, i, r, a;
                                x.sample = __m0.extends({}, g(x.sample, ["item_key", "item_id", "item_index", "area"]), {
                                    local_cache: (r = {
                                        existing_files: (i = (Array.isArray(e.files) ? e.files : []).flatMap(function(e) {
                                            var t, n;
                                            return Array.isArray(e.checks) && e.checks.length ? e.checks.map(function(t) {
                                                return __m0.extends({
                                                    kind: e.kind
                                                }, t)
                                            }) : [__m0.extends({}, e, {
                                                file_exists: null != (t = null != (n = e.file_exists) ? n : e.exists) ? t : null
                                            })]
                                        })).filter(function(e) {
                                            return !0 === e.file_exists
                                        }).length,
                                        missing_files: i.filter(function(e) {
                                            return !1 === e.file_exists
                                        }).length,
                                        unknown_files: i.filter(function(e) {
                                            return !0 !== e.file_exists && !1 !== e.file_exists
                                        }).length
                                    }, a = null != (t = null != (n = i.find(function(e) {
                                        return !1 === e.file_exists
                                    })) ? n : i.find(function(e) {
                                        return null == e.file_exists
                                    })) ? t : i[0], __m0.extends({
                                        status: e.status,
                                        cache_supported: e.cache_supported,
                                        native_url_known: e.native_url_known,
                                        summary: r
                                    }, a ? {
                                        files: [g(a, ["kind", "source", "path", "url", "file_exists", "status"])]
                                    } : {}))
                                }, x.sample)
                            })), [2]) : [2, 1]
                        })
                    }, E = __m0.createForOfIteratorHelperLoose(c), Q.label = 1;
                case 1:
                    if ((A = E()).done) return [3, 4];
                    return [5, x._(L())];
                case 2:
                    Q.sent(), Q.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    if (!C.length) return [3, 6];
                    return [4, Promise.all(C)];
                case 5:
                    Q.sent(), Q.label = 6;
                case 6:
                    if (!b.enabled) return [2];
                    for (O = {}, N = {}, R = {}, D = {}, B = !1, U = __m0.createForOfIteratorHelperLoose(c); !(M = U()).done;) G = (F = M.value)[0], V = F[1], ("board_count" === V.item.key ? N : "inspection" === V.item.key ? R : O)[G] = V.entities.size, j = m(V.sample), D[G] = j.value, B || (B = j.truncated);
                    if (p(H = JSON.stringify(D)) > b.detailBytes) {
                        for (B = !0, W = __m0.createForOfIteratorHelperLoose(c); !(z = W()).done;) J = (q = z.value)[0], K = q[1], D[J] = m(function(e, t) {
                            var n, x, i, r, a, o, c = {
                                    item_key: String(null != (x = e.item_key) ? x : "").slice(0, 80)
                                },
                                u = g(null == (i = e.evidence) ? void 0 : i[0], ["node", "coordinate", "axis", "value", "scale", "world_scale", "renderer_alpha", "ui_opacity", "active", "active_in_hierarchy", "layer", "camera_visibility"]);
                            if (u && Object.keys(u).length && ("string" == typeof u.node && (u.node = u.node.slice(0, 24)), c.evidence = u), _(t)) c.item_id = e.item_id, "sprite_frame_missing" === t ? c.frame = null : t.startsWith("frame_rect_") ? c.rect = null == (a = e.frame) ? void 0 : a.rect : t.startsWith("frame_uv_") ? c.uv = null == (o = e.frame) ? void 0 : o.uv : t.startsWith("sprite_frame_") ? c.frame = g(e.frame, ["uuid", "valid"]) : c.texture = g(e.texture, ["valid", "width", "height", "gfx_available"]), e.local_cache && (c.local_cache = g(e.local_cache, ["status", "summary"]));
                            else if (/position/ ["test"](t)) c.evidence || (c.world_position = null == (f = e.image) ? void 0 : f.world_position);
                            else if (/alpha|opacity/ ["test"](t)) c.effective_alpha = e.effective_alpha, c.evidence || (c.sprite_alpha = e.sprite_alpha);
                            else if (/scale/ ["test"](t)) c.evidence || (c.world_scale = null == (l = e.image) ? void 0 : l.world_scale);
                            else if ("node_inactive" === t) {
                                var f, l, d, b = null == (d = e.inactive_ancestors) ? void 0 : d[0];
                                b ? c.evidence = g(b, ["name", "active", "active_in_hierarchy"]) : c.evidence || (c.active = g(e.image, ["active", "active_in_hierarchy"]))
                            } else if ("sprite_disabled" === t) c.sprite = e.sprite;
                            else if ("camera_layer_mismatch" === t) c.image_layer = e.image_layer, c.visibility = null == (n = e.camera) ? void 0 : n.visibility;
                            else if (t.startsWith("image_size_") || "image_transform_missing" === t) c.image_size = e.image_size;
                            else if (h.Udklb("board", e.scope)) Object.assign(c, g(e, ["expected_initial", "tracked", "expected_scene", "actual_scene"]));
                            else if ("inspection" === e.scope) c.stage = e.stage;
                            else if ("construction_failed" === t) c.message = String(null != (r = e.message) ? r : "").slice(0, 120);
                            else {
                                var v = t.startsWith("prefab_") ? "prefab_root" : t.startsWith("image_") ? "image" : "node";
                                c[v] = g(e[v], ["valid"]), t.startsWith("sprite_") && (c.sprite = e.sprite)
                            }
                            return c
                        }(K.sample, J)).value;
                        for (H = JSON.stringify(D), Y = 0, Z = [64, 32, 16]; Y < Z.length && (X = Z[Y], !(p(H) <= b.detailBytes)); Y++) H = JSON.stringify(function e(n, x) {
                            if ("string" == (void 0 === n ? "undefined" : t._(n))) {
                                for (var i, r = "", o = __m0.createForOfIteratorHelperLoose(n); !(i = o()).done;) {
                                    var c = i.value;
                                    if (p(r + c) > x) break;
                                    r += c
                                }
                                return r
                            }
                            return Array.isArray(n) ? n.map(function(t) {
                                return e(t, x)
                            }) : n && "object" == (void 0 === n ? "undefined" : t._(n)) ? Object.fromEntries(Object.entries(n).map(function(t) {
                                return [t[0], e(t[1], x)]
                            })) : n
                        }(D, X))
                    }
                    return __m2.analytics.track("error", {
                        type: "level_item_visual",
                        schema_version: 2,
                        entry_id: this.entryId,
                        level: this.options.level,
                        entry_mode: this.options.mode,
                        phase: i,
                        abnormal_node_count: u.size,
                        reason_codes: Array.from(c.keys()).join(","),
                        reason_counts: JSON.stringify(O),
                        board_issue_counts: JSON.stringify(N),
                        inspection_issue_counts: JSON.stringify(R),
                        summary: JSON.stringify(e.summary),
                        details: H,
                        details_truncated: B,
                        msg: "物品显示检查异常：" + u.size + " 个节点，" + c.size + " 类问题"
                    }), [3, 8];
                case 7:
                    return Q.sent(), [3, 8];
                case 8:
                    return [2]
            }
        })
    }), function(e, t) {
        return c.apply(this, arguments)
    }), S.constructionFailed = function(e, t) {
        if (void 0 === t && (t = "instantiate"), !this.disposed && b.enabled) try {
            var n, x, i, r, a, o, c, u = "construction:" + t + ":" + (null != (n = null == e ? void 0 : e.itemIndex) ? n : "") + ":" + (null != (x = null == e ? void 0 : e.itemId) ? x : "");
            if (this.constructionReports.has(u)) return;
            this.constructionReports.add(u), this.reportSnapshot({
                summary: {},
                items: [{
                    key: u,
                    reasons: ["construction_failed"],
                    details: {
                        item_id: null == e ? void 0 : e.itemId,
                        item_index: null == e ? void 0 : e.itemIndex,
                        area: "slot_restore" === t ? "slot" : "board",
                        message: String(null != (i = null == e ? void 0 : e.message) ? i : e),
                        stack: String(null != (r = null == e ? void 0 : e.stack) ? r : ""),
                        cause: String(null != (a = null != (o = null == e || null == (c = e.cause) ? void 0 : c.message) ? o : null == e ? void 0 : e.cause) ? a : "")
                    }
                }]
            }, t)
        } catch (e) {}
    }, i
}()), void 0
