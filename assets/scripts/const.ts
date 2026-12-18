// @ts-nocheck
import * as __m0 from 'cc';
let __exp_CDNAddr, __exp_DefaultShare, __exp_ConstVal, __exp_NikkatsuStatistics;
export {
    __exp_CDNAddr as CDNAddr, __exp_DefaultShare as DefaultShare, __exp_ConstVal as ConstVal, __exp_NikkatsuStatistics as NikkatsuStatistics
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CDNAddr":
            __exp_CDNAddr = v;
            break;
        case "DefaultShare":
            __exp_DefaultShare = v;
            break;
        case "ConstVal":
            __exp_ConstVal = v;
            break;
        case "NikkatsuStatistics":
            __exp_NikkatsuStatistics = v;
            break;
    }
    return v;
}
var t;
void 0, __export("CDNAddr", "https://res.kampfiregames.cn/word/"), __export("DefaultShare", {
    ID: 1,
    type: "default",
    url: "share_002.jpg",
    text: "我猜这游戏智商没有180玩不来！"
});
var n = __export("ConstVal", function() {});
n.LevelIdiomLimit = 10, n.TileLine = 8, n.TileRow = 8, n.LevelLife = 5, n.AddLifeLimit = 5, n.AddLifeCnt = 3, n.ReviveLimit = 1, __export("NikkatsuStatistics", function() {
    this.data = void 0
}), void 0
