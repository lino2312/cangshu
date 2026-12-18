// @ts-nocheck
import * as __m0 from 'cc';
let __exp_getSceneItemDefinition, __exp_getSceneItemIdPrefix, __exp_getSceneItemType, __exp_ESceneItemKind, __exp_SCENE_ITEM_DEFINITIONS;
export {
    __exp_getSceneItemDefinition as getSceneItemDefinition, __exp_getSceneItemIdPrefix as getSceneItemIdPrefix, __exp_getSceneItemType as getSceneItemType, __exp_ESceneItemKind as ESceneItemKind, __exp_SCENE_ITEM_DEFINITIONS as SCENE_ITEM_DEFINITIONS
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getSceneItemDefinition":
            __exp_getSceneItemDefinition = v;
            break;
        case "getSceneItemIdPrefix":
            __exp_getSceneItemIdPrefix = v;
            break;
        case "getSceneItemType":
            __exp_getSceneItemType = v;
            break;
        case "ESceneItemKind":
            __exp_ESceneItemKind = v;
            break;
        case "SCENE_ITEM_DEFINITIONS":
            __exp_SCENE_ITEM_DEFINITIONS = v;
            break;
    }
    return v;
}
var t;
__export({
    getSceneItemDefinition: a,
    getSceneItemIdPrefix: function(e, t) {
        return "" + a(e).idPrefix + t + "-"
    },
    getSceneItemType: function(e, t) {
        void 0 === t && (t = i.Order);
        var n = a(t).idPrefix,
            x = e.startsWith(n) ? e.slice(n.length) : "",
            m = /^(?:L\d+-)?(\d+)-\d+$/.exec(x);
        if (!m) throw Error("场景物品 ID 与类型不匹配: " + t + "/" + e);
        return Number(m[1])
    }
}), void 0;
var n, x, i = __export("ESceneItemKind", ((n = {}).Order = "order", n.Photo = "photo", n.Hamster = "hamster", n)),
    r = __export("SCENE_ITEM_DEFINITIONS", ((x = {})[i.Order] = {
        name: "订单物品",
        idPrefix: "",
        requiresOrder: !0
    }, x[i.Photo] = {
        name: "相片",
        idPrefix: "photo-",
        requiresOrder: !1,
        onCollect: function() {
            return console.log("点击相片")
        }
    }, x[i.Hamster] = {
        name: "团团",
        idPrefix: "",
        requiresOrder: !1
    }, x));

function a(e) {
    void 0 === e && (e = i.Order);
    var t = r[e];
    if (!t) throw Error("不支持的场景物品类型: " + e);
    return t
}
void 0
