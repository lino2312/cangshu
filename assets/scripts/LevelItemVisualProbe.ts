// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameConfig';
import * as __m3 from './Part3Item';
import * as __m4 from './ItemVisualInspection';
import * as __m5 from './ItemAssets';
let __exp_collectLevelItemVisuals;
export {
    __exp_collectLevelItemVisuals as collectLevelItemVisuals
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "collectLevelItemVisuals":
            __exp_collectLevelItemVisuals = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
var f = {
    MnWac: function(e) {
        return e()
    }
};
__export("collectLevelItemVisuals", function(e) {
    try {
        var x = e.root,
            l = e.board,
            d = e.slots,
            b = e.content,
            v = e.phase;
        if (!(x && __m1.isValid(x, !0) && l && d && Array.isArray(b))) return null;
        var p = l.tItems,
            m = d.tItems;
        if (!Array.isArray(p) || !Array.isArray(m)) return null;
        var g = l.initialItemCount;
        if (!Number.isSafeInteger(g) || g < 0) return null;
        var y = l.visualRoot,
            _ = x.getChildByName("ndPart3"),
            S = null;
        try {
            var w, k = __m1.Camera && (null == (w = x.scene) ? void 0 : w.getComponentsInChildren(__m1.Camera));
            Array.isArray(k) && (S = k)
        } catch (e) {}
        var T = new Map;
        b.forEach(function(e, t) {
            T.has(e) || T.set(e, t)
        });
        for (var I, A = "before_interaction" === v, P = function(e) {
                var t;
                return !!e && (A || e.eState === __m2.EItemState.Normal && !(null != (t = e.node) && t.bShaking))
            }, C = p.filter(P), L = new Set(C), E = y && __m1.isValid(y, !0) ? y.getComponentsInChildren(__m3.Part3Item).filter(function(e) {
                return e.part3ItemMgr === l && P(e) && __m1.isValid(e, !0) && !!e.node && __m1.isValid(e.node, !0) && L.has(e)
            }) : [], M = new Set(E), O = {
                expected_initial: g,
                tracked: p.length,
                tracked_eligible: C.length,
                scene_nodes: E.length,
                board_inspected: 0,
                slots_inspected: 0,
                inspected: 0,
                skipped: p.length - C.length,
                prefab_nodes: 0,
                image_nodes: 0,
                sprites: 0,
                sprite_frames: 0,
                textures: 0,
                bounds: 0,
                offscreen: 0,
                unknown: 0
            }, N = [], R = function(e) {
                var n = __m4.inspectItemVisual(e, v),
                    x = "unknown";
                try {
                    x = __m5.getItemBundleName(e.id)
                } catch (e) {}
                n.details = __m0.extends({
                    resource_bundle: x
                }, "board" === e.area ? {
                    prefab_path: "prefab/type/" + e.id
                } : {}, {
                    sprite_frame_path: "texture/type/" + e.id + "/spriteFrame"
                }, n.details), N.push(n), O.inspected++, O["board" === e.area ? "board_inspected" : "slots_inspected"]++;
                var i = n.details;
                return i.prefab_root && O.prefab_nodes++, i.image && O.image_nodes++, i.sprite && O.sprites++, i.frame && O.sprite_frames++, i.texture && O.textures++, i.world_bounds && O.bounds++, !1 === i.intersects_viewport && O.offscreen++, Array.isArray(i.unknown_checks) && i.unknown_checks.length > 0 && O.unknown++, n
            }, D = __m0.createForOfIteratorHelperLoose(L); !(I = f.MnWac(D)).done;) {
            var B, U, F, G, V, j = I.value,
                H = null != (B = T.get(j.data)) ? B : j.nIndex;
            R({
                key: "board:" + H + ":" + h(j, j.node),
                id: j.strID,
                index: H,
                area: "board",
                node: null != (U = j.node) ? U : null,
                image: null != (F = j.ndImg) ? F : null,
                prefabRoot: null != (G = j.prefabRoot) ? G : null,
                root: x,
                viewport: _,
                sceneCameras: S
            }).details.item_state = {
                state: j.eState,
                shaking: !(null == (V = j.node) || !V.bShaking)
            }
        }
        for (var z, W = __m0.createForOfIteratorHelperLoose(m); !(z = W()).done;) {
            var q, J, K, Y, Z = z.value;
            if (Z && Z.bOpen && Z.strID && (A || Z.eState === __m2.EItemState.Normal && !Z.isImageLoading)) {
                var X = null != (q = Z.node) ? q : null,
                    Q = X && __m1.isValid(X, !0) && null != (J = null == (K = X.getChildByName("ndInfo")) ? void 0 : K.getChildByName("img")) ? J : null;
                R({
                    key: "slot:" + Z.nIndex + ":" + h(Z, X) + ":" + Z.strID + ":" + (null != (Y = Z.imageGeneration) ? Y : 0),
                    id: Z.strID,
                    index: Z.nIndex,
                    area: "slot",
                    node: X,
                    image: Q,
                    root: x,
                    sceneCameras: S
                }).details.item_state = {
                    state: Z.eState,
                    image_loading: Z.isImageLoading
                }
            } else O.skipped++
        }
        var $ = [],
            ee = A || "assembled" === v || "released" === v && !0 === e.beforeInteraction;
        return ee && p.length !== g && $.push("initial_item_count_mismatch"), L.size !== C.length && $.push("tracked_item_duplicate"), p.some(function(e) {
            return !e
        }) && $.push("tracked_item_missing"), (C.some(function(e) {
            return !M.has(e)
        }) || E.length !== L.size) && $.push("board_scene_count_mismatch"), $.length > 0 && N.push({
            key: "board_count",
            reasons: $,
            details: {
                area: "board",
                phase: v,
                before_interaction: ee,
                expected_initial: g,
                tracked: p.length,
                expected_scene: L.size,
                actual_scene: E.length,
                missing_indices: C.filter(function(e) {
                    return !M.has(e)
                }).map(function(e) {
                    var t;
                    return null != (t = T.get(e.data)) ? t : e.nIndex
                }).slice(0, 20)
            }
        }), {
            summary: O,
            items: N
        }
    } catch (e) {
        return null
    }
}), void 0;
var l = new WeakMap,
    d = 0;

function h(e, t) {
    if (null != t && t.uuid) return t.uuid;
    var n = l.get(e);
    return void 0 === n && (n = ++d, l.set(e, n)), "missing_node_" + n
}
void 0
