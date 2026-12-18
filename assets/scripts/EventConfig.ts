// @ts-nocheck
import * as __m0 from 'cc';
let __exp_EventMessage;
export {
    __exp_EventMessage as EventMessage
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EventMessage":
            __exp_EventMessage = v;
            break;
    }
    return v;
}
var t, n = {
    qRYDr: "GAME_ENTER"
};
var x;
void 0, __export("EventMessage", ((x = {}).GAME_SHOW = n.qRYDr, x.GAME_HIDE = "GAME_EXIT", x.GAME_RESIZE = "GAME_RESIZE", x.GAME_FULL_SCREEN = "GAME_FULL_SCREEN", x.GAME_ORIENTATION = "GAME_ORIENTATION", x.SCENE_LOAD_ERROR = "SCENE_LOAD_ERROR", x.GAME_VIEW_CLOSE = "GAME_VIEW_CLOSE", x.GameServerConnected = "GameServerConnected", x.GameServerDisconnected = "GameServerDisconnected", x)), void 0
