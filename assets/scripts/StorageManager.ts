// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './EncryptUtil';
import * as __m3 from './env';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_StorageManager;
export {
    __exp_StorageManager as StorageManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "StorageManager":
            __exp_StorageManager = v;
            break;
    }
    return v;
}
var n, x, i, r, a;
void 0, __export("StorageManager", function() {
    function e() {
        this._key = null, this._iv = null, this._id = null
    }
    var x = e.prototype;
    return x.init = function(e, t) {
        __m2.EncryptUtil.initCrypto(e, t), this._key = __m2.EncryptUtil.md5(e), this._iv = __m2.EncryptUtil.md5(t)
    }, x.setUser = function(e) {
        this._id = e
    }, x.set = function(e, n) {
        var x = this.getKey(e);
        if (null != e)
            if (this.encrypted && (x = __m2.EncryptUtil.md5(x)), null != n) {
                if ("function" != (void 0 === n ? "undefined" : t._(n))) {
                    if ("object" == (void 0 === n ? "undefined" : t._(n))) try {
                        n = JSON.stringify(n)
                    } catch (e) {
                        return
                    } else "number" == typeof n && (n += "");
                    this.encrypted && null != this._key && null != this._iv && (n = __m2.EncryptUtil.aesEncrypt("" + n, this._key, this._iv)), __m1.sys.localStorage.setItem(x, n)
                }
            } else this.remove(e)
    }, x.get = function(e, t) {
        if (void 0 === t && (t = ""), null == e) return null;
        e = this.getKey(e), this.encrypted && (e = __m2.EncryptUtil.md5(e));
        var n = __m1.sys.localStorage.getItem(e);
        return null != n && "" !== n && this.encrypted && null != this._key && null != this._iv && (n = __m2.EncryptUtil.aesDecrypt(n, this._key, this._iv)), null === n ? t : n
    }, x.getNumber = function(e, t) {
        void 0 === t && (t = 0);
        var n = this.get(e);
        return "0" == n ? Number(n) : Number(n) || t
    }, x.getBoolean = function(e) {
        return !!this.get(e)
    }, x.getJson = function(e, t) {
        var n = this.get(e);
        return n && JSON.parse(n) || t
    }, x.remove = function(e) {
        if (null != e) {
            var t = this.getKey(e);
            this.encrypted && (t = __m2.EncryptUtil.md5(t)), __m1.sys.localStorage.removeItem(t)
        }
    }, x.clear = function() {
        __m1.sys.localStorage.clear()
    }, x.getKey = function(e) {
        return null == this._id || "" == this._id ? e : this._id + "_" + e
    }, __m0.createClass(e, [{
        key: "encrypted",
        get: function() {
            return !__m3.PREVIEW
        }
    }]), e
}()), void 0
