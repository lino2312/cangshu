// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './Config2';
import * as __m2 from './EventManager';
import * as __m3 from './StorageManager';
import * as __m4 from './AssetsManager';
import * as __m5 from './HttpRequest';
import * as __m6 from './NetManager';
let __exp_GameApp;
export {
    __exp_GameApp as GameApp
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GameApp":
            __exp_GameApp = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
void 0;
var c = __export("GameApp", function() {
    function e() {}
    return e.init = function() {
        this.config = new __m1.Config, this.event = new __m2.EventManager, this.storage = new __m3.StorageManager, this.res = new __m4.AssetsManager
    }, e
}());
c.config = void 0, c.event = void 0, c.storage = void 0, c.timer = void 0, c.audio = void 0, c.Layer = void 0, c.res = void 0, c.http = new __m5.HttpRequest, c.language = void 0, c.tcp = new __m6.NetManager, void 0
