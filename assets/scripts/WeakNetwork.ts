// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './CfigEnv';
let __exp_installWeakNetworkDownloads, __exp_WEAK_NETWORK_FAILURE_RATE, __exp_WeakNetwork, __exp_weakNetwork;
export {
    __exp_installWeakNetworkDownloads as installWeakNetworkDownloads, __exp_WEAK_NETWORK_FAILURE_RATE as WEAK_NETWORK_FAILURE_RATE, __exp_WeakNetwork as WeakNetwork, __exp_weakNetwork as weakNetwork
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "installWeakNetworkDownloads":
            __exp_installWeakNetworkDownloads = v;
            break;
        case "WEAK_NETWORK_FAILURE_RATE":
            __exp_WEAK_NETWORK_FAILURE_RATE = v;
            break;
        case "WeakNetwork":
            __exp_WeakNetwork = v;
            break;
        case "weakNetwork":
            __exp_weakNetwork = v;
            break;
    }
    return v;
}
var t, n, x, i, r;
var a = {
    QrTnQ: function(e, t) {
        return e === t
    }
};
__export("installWeakNetworkDownloads", function() {
    var e = null == __m1.assetManager ? void 0 : __m1.assetManager.downloader;
    if (!(!e || f.has(e))) {
        f.add(e);
        var t = e.download;
        e.download = function(e, n, x, r, a) {
            var o, c = /^https?:\/\//i.test(n),
                f = null == (o = __m1.assetManager.files) ? void 0 : o.has(e),
                l = c && !f ? u.failure("download", n) : null;
            if (!l) return t.call(this, e, n, x, r, a);
            setTimeout(function() {
                return a(l)
            }, 100)
        }
    }
}), void 0;
var o = __export("WEAK_NETWORK_FAILURE_RATE", .3),
    c = __export("WeakNetwork", function() {
        function e() {
            this.saved = null
        }
        var n = e.prototype;
        return n.setEnabled = function(e) {
            if (!__m2.default.config.isTest) return !1;
            try {
                return __m1.sys.localStorage.setItem(this.storageKey, String(e)), this.saved = e, console.log("[WeakNetwork] " + (e ? "开启" : "关闭") + "（已保存本机）"), !0
            } catch (e) {
                return console.warn("[WeakNetwork] 本地设置保存失败", e), !1
            }
        }, n.failure = function(e, t) {
            if (!this.enabled || Math.random() >= o) return null;
            var n = t.split(/[?#]/, 1)[0],
                x = Error("[GM弱网模拟] " + e + " 随机失败: " + n);
            return console.warn(x.message), x
        }, __m0.createClass(e, [{
            key: "enabled",
            get: function() {
                if (!__m2.default.config.isTest) return !1;
                if (null == this.saved) try {
                    this.saved = a.QrTnQ("true", __m1.sys.localStorage.getItem(this.storageKey))
                } catch (e) {
                    this.saved = !1
                }
                return this.saved
            }
        }, {
            key: "storageKey",
            get: function() {
                return "gm_weak_network:" + __m2.default.config.projectName
            }
        }]), e
    }()),
    u = __export("weakNetwork", new c),
    f = new WeakSet;
void 0
