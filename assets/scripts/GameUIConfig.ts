// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './LayerManager';
import * as __m2 from './Config';
let __exp_ViewName, __exp_UIConfigData;
export {
    __exp_ViewName as ViewName, __exp_UIConfigData as UIConfigData
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ViewName":
            __exp_ViewName = v;
            break;
        case "UIConfigData":
            __exp_UIConfigData = v;
            break;
    }
    return v;
}
var t, n, x;
void 0;
var i, r, a = __export("ViewName", ((i = {})[i.LoadingLayer = 0] = "LoadingLayer", i[i.HomeLayer = 1] = "HomeLayer", i[i.SidebarPopup = 2] = "SidebarPopup", i[i.GameLayer = 3] = "GameLayer", i[i.LevelLayer = 4] = "LevelLayer", i[i.WinPopup = 5] = "WinPopup", i[i.FailPopup = 7] = "FailPopup", i[i.SetPopup = 8] = "SetPopup", i[i.FirstPromptPopup = 9] = "FirstPromptPopup", i[i.ComingSoonPopup = 10] = "ComingSoonPopup", i[i.AddEnergyPopup = 11] = "AddEnergyPopup", i[i.Level2TipPopup = 12] = "Level2TipPopup", i[i.ReminderCommonPopup = 13] = "ReminderCommonPopup", i[i.RankPopup = 14] = "RankPopup", i[i.StarStandardPopup = 15] = "StarStandardPopup", i[i.FeedbackPopup = 16] = "FeedbackPopup", i[i.AlbumLayer = 17] = "AlbumLayer", i[i.PhotoPopup = 18] = "PhotoPopup", i[i.LevelResourceRetryPopup = 19] = "LevelResourceRetryPopup", i));
__export("UIConfigData", ((r = {})[a.LoadingLayer] = {
    layer: __m1.LayerType.loadingUI,
    bundle: __m2.Bundle.RESOURCES,
    prefab: "prefab/LoadingLayer"
}, r[a.HomeLayer] = {
    layer: __m1.LayerType.UI,
    prefab: "prefab/layer/HomeLayer",
    fadeIn: !0
}, r[a.GameLayer] = {
    layer: __m1.LayerType.UI,
    prefab: "prefab/layer/GameLayer"
}, r[a.LevelLayer] = {
    layer: __m1.LayerType.UI,
    prefab: "prefab/layer/LevelLayer",
    fadeIn: !0
}, r[a.WinPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/WinPopup"
}, r[a.FailPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/FailPopup"
}, r[a.SetPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/SetPopup"
}, r[a.SidebarPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/SidebarPopup"
}, r[a.FirstPromptPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/FirstPromptPopup"
}, r[a.ComingSoonPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/ComingSoonPopup"
}, r[a.AddEnergyPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/AddEnergyPopup"
}, r[a.Level2TipPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/Level2TipPopup"
}, r[a.ReminderCommonPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/ReminderCommonPopup"
}, r[a.LevelResourceRetryPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/ReminderCommonPopup",
    startAn: !1
}, r[a.RankPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/RankPopup"
}, r[a.StarStandardPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/StarStandardPopup"
}, r[a.FeedbackPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/FeedbackPopup",
    startAn: !1
}, r[a.AlbumLayer] = {
    layer: __m1.LayerType.UI,
    prefab: "prefab/layer/AlbumLayer",
    startAn: !1,
    fadeIn: !0
}, r[a.PhotoPopup] = {
    layer: __m1.LayerType.PopUp,
    prefab: "prefab/popup/PhotoPopup",
    startAn: !1
}, r)), void 0
