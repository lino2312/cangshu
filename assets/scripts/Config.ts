// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './env';
let __exp_Bundle, __exp_EventName, __exp_STORAGE_KEY, __exp_ENABLE_SERVER_LOGIN, __exp_HttpProtobufApiPath;
export {
    __exp_Bundle as Bundle, __exp_EventName as EventName, __exp_STORAGE_KEY as STORAGE_KEY, __exp_ENABLE_SERVER_LOGIN as ENABLE_SERVER_LOGIN, __exp_HttpProtobufApiPath as HttpProtobufApiPath
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Bundle":
            __exp_Bundle = v;
            break;
        case "EventName":
            __exp_EventName = v;
            break;
        case "STORAGE_KEY":
            __exp_STORAGE_KEY = v;
            break;
        case "ENABLE_SERVER_LOGIN":
            __exp_ENABLE_SERVER_LOGIN = v;
            break;
        case "HttpProtobufApiPath":
            __exp_HttpProtobufApiPath = v;
            break;
    }
    return v;
}
var t, n, x = {
    SZqwV: "EventName"
};
var i, r;
void 0, __export("Bundle", ((i = {}).RESOURCES = "resources", i.SCRIPTS_BUNDLE = "scripts_bundle", i.ASSETS_BUNDLE = "assets_bundle", i.ASSETS_ITEMS = "assets_items", i.ASSETS_LEVEL = "assets_level", i.CONFIG = "config", i)), __export(x.SZqwV, ((r = {}).USER_HEAD_NAAME = "user_head_name", r.EVENT_RED_POINT = "event_red_point", r)), __export("STORAGE_KEY", {
    USER_DATA: "USER_DATA_mini_game_shell",
    USER_DATA_BACKUPS: "mini_game_shell_user_data_backups",
    USER_ID: "USER_ID",
    OFFLINE_GUEST_ID: "offline_guest_id",
    LEVEL_LOCAL: "level_local"
}), __export("ENABLE_SERVER_LOGIN", !__m1.EDITOR), __export("HttpProtobufApiPath", {
    PlatformLogin: "entry/platform-login",
    LevelStart: "level/start",
    LevelRecoverStart: "level/recover-start",
    LevelComplete: "level/complete",
    AdEnergy: "level/ad_energy",
    LevelChallenge: "level/challenge-level",
    LevelList: "level/level-list",
    HasNewLevel: "level/has-new",
    RankList: "rank/rank-list",
    UpdateInfo: "player/update_info",
    SyncSidebar: "player/sync-sidebar"
}), void 0
