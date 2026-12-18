// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './GameApp';
import * as __m2 from './ConfigLoader';
let __exp_playItemFallBoxSound, __exp_ENABLE_BACKGROUND_MUSIC, __exp_Sound;
export {
    __exp_playItemFallBoxSound as playItemFallBoxSound, __exp_ENABLE_BACKGROUND_MUSIC as ENABLE_BACKGROUND_MUSIC, __exp_Sound as Sound
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "playItemFallBoxSound":
            __exp_playItemFallBoxSound = v;
            break;
        case "ENABLE_BACKGROUND_MUSIC":
            __exp_ENABLE_BACKGROUND_MUSIC = v;
            break;
        case "Sound":
            __exp_Sound = v;
            break;
    }
    return v;
}
var t, n, x, i = {
    MshDV: "sound/8"
};
__export("playItemFallBoxSound", function(e) {
    var t = __m2.getItemEffectByID(e),
        i = o[t];
    i ? __m1.GameApp.audio.playEffect(i) : console.error("playItemFallBoxSound error:", e, t, i)
}), void 0, __export("ENABLE_BACKGROUND_MUSIC", !0);
var r, a = __export("Sound", ((r = {}).background = "sound/background", r.clickButton = "sound/clickButton", r.turnPage = "sound/turnPage", r.pickupPhoto = "sound/pickupPhoto", r.clickError = "sound/clickError", r.clickRight1 = "sound/clickRight1", r.clickRight1_end = "sound/clickRight1_end", r.clickRight2 = "sound/clickRight2", r.congratulations = "sound/congratulations", r.congratulations_1 = "sound/congratulations_1", r.woman = "sound/woman", r.coverLid = "sound/coverLid", r.orderCompleteNice = "sound/orderCompleteNice", r.appearingVoice = "sound/appearingVoice", r.begin = "sound/begin", r.second = "sound/second", r.finish = "sound/finish", r.fail = "sound/fail", r.itemFallBox = "sound/itemFallBox", r.itemFallBox_1 = "sound/1", r.itemFallBox_2 = "sound/2", r.itemFallBox_3 = "sound/3", r.itemFallBox_4 = "sound/4", r.itemFallBox_5 = "sound/5", r.itemFallBox_6 = "sound/6", r.itemFallBox_7 = "sound/7", r.itemFallBox_8 = i.MshDV, r.itemFallBox_9 = "sound/9", r)),
    o = [a.itemFallBox, a.itemFallBox_1, a.itemFallBox_2, a.itemFallBox_3, a.itemFallBox_4, a.itemFallBox_5, a.itemFallBox_6, a.itemFallBox_7, a.itemFallBox_8, a.itemFallBox_9];
void 0
