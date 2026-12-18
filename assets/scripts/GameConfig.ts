// @ts-nocheck
import * as __m0 from 'cc';
let __exp_getDifficultyState, __exp_PART1_TOTAL_COUNT, __exp_PART2_TOTAL_COUNT, __exp_PART1_AD_COUNT, __exp_PART2_AD_COUNT, __exp_PART2_ITEM_WIDTH, __exp_PART2_ITEM_HEIGHT, __exp_ITEM_FLY_SPEED, __exp_ITEM_FLY_DURATION_MIN, __exp_ITEM_FLY_DURATION_MAX, __exp_EGameKey, __exp_EGameState, __exp_EItemState, __exp_EFirstPrompt;
export {
    __exp_getDifficultyState as getDifficultyState, __exp_PART1_TOTAL_COUNT as PART1_TOTAL_COUNT, __exp_PART2_TOTAL_COUNT as PART2_TOTAL_COUNT, __exp_PART1_AD_COUNT as PART1_AD_COUNT, __exp_PART2_AD_COUNT as PART2_AD_COUNT, __exp_PART2_ITEM_WIDTH as PART2_ITEM_WIDTH, __exp_PART2_ITEM_HEIGHT as PART2_ITEM_HEIGHT, __exp_ITEM_FLY_SPEED as ITEM_FLY_SPEED, __exp_ITEM_FLY_DURATION_MIN as ITEM_FLY_DURATION_MIN, __exp_ITEM_FLY_DURATION_MAX as ITEM_FLY_DURATION_MAX, __exp_EGameKey as EGameKey, __exp_EGameState as EGameState, __exp_EItemState as EItemState, __exp_EFirstPrompt as EFirstPrompt
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getDifficultyState":
            __exp_getDifficultyState = v;
            break;
        case "PART1_TOTAL_COUNT":
            __exp_PART1_TOTAL_COUNT = v;
            break;
        case "PART2_TOTAL_COUNT":
            __exp_PART2_TOTAL_COUNT = v;
            break;
        case "PART1_AD_COUNT":
            __exp_PART1_AD_COUNT = v;
            break;
        case "PART2_AD_COUNT":
            __exp_PART2_AD_COUNT = v;
            break;
        case "PART2_ITEM_WIDTH":
            __exp_PART2_ITEM_WIDTH = v;
            break;
        case "PART2_ITEM_HEIGHT":
            __exp_PART2_ITEM_HEIGHT = v;
            break;
        case "ITEM_FLY_SPEED":
            __exp_ITEM_FLY_SPEED = v;
            break;
        case "ITEM_FLY_DURATION_MIN":
            __exp_ITEM_FLY_DURATION_MIN = v;
            break;
        case "ITEM_FLY_DURATION_MAX":
            __exp_ITEM_FLY_DURATION_MAX = v;
            break;
        case "EGameKey":
            __exp_EGameKey = v;
            break;
        case "EGameState":
            __exp_EGameState = v;
            break;
        case "EItemState":
            __exp_EItemState = v;
            break;
        case "EFirstPrompt":
            __exp_EFirstPrompt = v;
            break;
    }
    return v;
}
var t;
var n, x, i;
__export("getDifficultyState", function(e) {
    return 3 == e
}), void 0, __export("PART1_TOTAL_COUNT", 3), __export("PART2_TOTAL_COUNT", 7), __export("PART1_AD_COUNT", 1), __export("PART2_AD_COUNT", 3), __export("PART2_ITEM_WIDTH", 65), __export("PART2_ITEM_HEIGHT", 65), __export("ITEM_FLY_SPEED", 2200), __export("ITEM_FLY_DURATION_MIN", .35), __export("ITEM_FLY_DURATION_MAX", .7), __export("EGameKey", {
    FirstGetOut: "FirstGetOut",
    FirstAddPart1: "FirstAddPart1",
    FirstAddPart2: "FirstAddPart2"
}), __export("EGameState", ((n = {})[n.None = 0] = "None", n[n.Playing = 1] = "Playing", n[n.Fail = 2] = "Fail", n[n.Win = 3] = "Win", n[n.TimeOut = 4] = "TimeOut", n)), __export("EItemState", ((x = {})[x.Normal = 0] = "Normal", x[x.Fly = 1] = "Fly", x)), __export("EFirstPrompt", ((i = {})[i.AddPart1 = 0] = "AddPart1", i[i.AddPart2 = 1] = "AddPart2", i[i.GetOut = 2] = "GetOut", i)), void 0
