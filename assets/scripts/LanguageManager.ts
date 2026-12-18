// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './GameApp';
import * as __m2 from './StringUtil';
let __exp_LanguageManager;
export {
    __exp_LanguageManager as LanguageManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LanguageManager":
            __exp_LanguageManager = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0, __export("LanguageManager", function() {
    function e() {
        this.currentLanguage = "cn", this.languageData = null, this.list_language_node = [], this.currentLanguage = __m1.GameApp.config.game.language.type[0], this.loadLanguage(this.currentLanguage)
    }
    var t = e.prototype;
    return t.loadLanguage = function(e) {
        var t = this;
        __m1.GameApp.res.load(__m1.GameApp.config.game.language.bundle, __m1.GameApp.config.game.language.path.json + "/" + e, __m0.JsonAsset, function(e, n) {
            e || (t.languageData ? t.languageData.clear() : t.languageData = new Map, n.json.forEach(function(e) {
                t.languageData.set(e.key, e.content)
            }), n.decRef(), t.upLanguageNodeAll())
        })
    }, t.getLangByID = function(e) {
        return this.languageData.get(e) || e
    }, t.getLangByIDFormat = function(e) {
        var t = this.getLangByID(e);
        if (t) {
            for (var n = arguments.length, x = Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) x[r - 1] = arguments[r];
            return __m2.StringUtil.substitute(t, x)
        }
        return e
    }, t.upLanguageNodeAll = function() {
        this.list_language_node.length > 0 && this.list_language_node.forEach(function(e) {
            return e.upLanguageData()
        })
    }, t.addNode = function(e) {
        this.list_language_node.includes(e) || this.list_language_node.push(e)
    }, t.removeNode = function(e) {
        -1 != this.list_language_node.indexOf(e) && this.list_language_node.splice(this.list_language_node.indexOf(e), 1)
    }, e
}()), void 0
