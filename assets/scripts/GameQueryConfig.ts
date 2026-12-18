// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './StringUtil';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_GameQueryConfig;
export {
    __exp_GameQueryConfig as GameQueryConfig
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GameQueryConfig":
            __exp_GameQueryConfig = v;
            break;
    }
    return v;
}
var n, x, i, r, a = {
    auwgA: "username"
};
void 0, __export("GameQueryConfig", function() {
    function e() {
        this._data = null, __m1.sys.isBrowser ? (this._data = this.parseUrl(), this._data.username || (this._data.username = __m2.StringUtil.guid())) : this._data = {}
    }
    return e.prototype.parseUrl = function() {
        if ("object" != ("u" < typeof window ? "undefined" : t._(window)) || !window.document) return {};
        var e = window.document.location.href.toString().split("?");
        if ("string" == typeof e[1]) {
            for (var n = {}, x = 0, i = (e = e[1].split("&")).length; x < i; ++x) {
                var r = e[x],
                    a = r.indexOf("=");
                if (!(a < 0)) {
                    var o = r.substring(0, a),
                        c = r.substring(a + 1);
                    n[decodeURIComponent(o)] = c && decodeURIComponent(c)
                }
            }
            return n
        }
        return {}
    }, __m0.createClass(e, [{
        key: "debug",
        get: function() {
            return this._data.debug
        }
    }, {
        key: a.auwgA,
        get: function() {
            return this._data.username
        }
    }, {
        key: "lang",
        get: function() {
            return this._data.lang || "zh"
        }
    }, {
        key: "data",
        get: function() {
            return this._data
        }
    }]), e
}()), void 0
