// @ts-nocheck
import * as __m0 from 'cc';
let __exp_createEmptyLevelConfig;
export {
    __exp_createEmptyLevelConfig as createEmptyLevelConfig
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "createEmptyLevelConfig":
            __exp_createEmptyLevelConfig = v;
            break;
    }
    return v;
}
var t, n = {
    LjmwC: "LevelConfigFactory"
};
__export("createEmptyLevelConfig", function(e) {
    return {
        bgPosX: 0,
        bg: String(e.bg),
        levelName: e.name || "默认",
        order: [],
        content: []
    }
}), void 0, void 0
