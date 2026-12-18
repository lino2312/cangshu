// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './index_js';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_EncryptUtil;
export {
    __exp_EncryptUtil as EncryptUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EncryptUtil":
            __exp_EncryptUtil = v;
            break;
    }
    return v;
}
var i, r, a;
void 0;
var o = __export("EncryptUtil", function() {
    var x, r, o = {
        RGKDF: function(e, t) {
            return e < t
        },
        ecjbp: function(e, t) {
            return e ^ t
        }
    };

    function c() {}
    return c.md5 = function(e) {
        return __m2.default.MD5(e).toString()
    }, c.initCrypto = function(e, t) {
        this.key = e, this.iv = __m2.default.enc.Hex.parse(t)
    }, c.aesEncrypt = function(e, t, n) {
        return __m2.default.AES.encrypt(e, this.key, {
            iv: this.iv,
            format: this.JsonFormatter
        }).toString()
    }, c.aesDecrypt = function(e, t, n) {
        return __m2.default.AES.decrypt(e, this.key, {
            iv: this.iv,
            format: this.JsonFormatter
        }).toString(__m2.default.enc.Utf8)
    }, c.encryptData = function(e, t) {
        var n = __m2.default.SHA256(e).toString();
        return __m2.default.AES.encrypt(t, n).toString()
    }, c.decryptData = function(e, t) {
        var n = __m2.default.SHA256(e).toString();
        return __m2.default.AES.decrypt(t, n).toString(__m2.default.enc.Utf8)
    }, c.base64Encode = function(e) {
        return __m2.default.enc.Base64.stringify(__m2.default.enc.Utf8.parse(e))
    }, c.base64Decode = function(e) {
        return __m2.default.enc.Base64.parse(e).toString(__m2.default.enc.Utf8)
    }, x = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, o, c, u, f, l;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (i = this.getCryptoApi(), r = this.randomBytes(12), o = this.wordArrayToBytes(__m2.default.SHA256(e)).slice(0, 16), c = this.utf8ToBytes(t), null == i || null == i.subtle) return [3, 3];
                    return [4, i.subtle.importKey("raw", o, {
                        name: "AES-GCM"
                    }, !1, ["encrypt"])];
                case 1:
                    return u = n.sent(), f = Uint8Array.bind, [4, i.subtle.encrypt({
                        name: "AES-GCM",
                        iv: r
                    }, u, c)];
                case 2:
                    return x = new(f.apply(Uint8Array, [void 0, n.sent()])), [3, 4];
                case 3:
                    x = this.aesGcmEncryptBytes(o, r, c), n.label = 4;
                case 4:
                    return [2, ((l = new Uint8Array(r.length + x.length)).set(r, 0), l.set(x, r.length), l.buffer.slice(l.byteOffset, l.byteOffset + l.byteLength))]
            }
        })
    }), c.aesGcmEncryptBySha256First16Bytes = function(e, t) {
        return x.apply(this, arguments)
    }, r = __m0.asyncToGenerator(function(t, x) {
        var i, r, o, c, u, f, l, d;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if ((i = e._(x, Uint8Array) ? x : new Uint8Array(x)).length <= 12) throw Error("AES-GCM 内容长度不足，无法提取 IV 和密文。");
                    if (o = this.getCryptoApi(), c = i.slice(0, 12), u = i.slice(12), f = this.wordArrayToBytes(__m2.default.SHA256(t)).slice(0, 16), null == o || null == o.subtle) return [3, 3];
                    return [4, o.subtle.importKey("raw", f, {
                        name: "AES-GCM"
                    }, !1, ["decrypt"])];
                case 1:
                    return l = n.sent(), d = Uint8Array.bind, [4, o.subtle.decrypt({
                        name: "AES-GCM",
                        iv: c
                    }, l, u)];
                case 2:
                    return r = new(d.apply(Uint8Array, [void 0, n.sent()])), [3, 4];
                case 3:
                    r = this.aesGcmDecryptBytes(f, c, u), n.label = 4;
                case 4:
                    return [2, this.bytesToWordArray(r).toString(__m2.default.enc.Utf8)]
            }
        })
    }), c.aesGcmDecryptBySha256First16Bytes = function(e, t) {
        return r.apply(this, arguments)
    }, c.utf8ToBytes = function(e) {
        return this.wordArrayToBytes(__m2.default.enc.Utf8.parse(e))
    }, c.getCryptoApi = function() {
        return "undefined" != ("u" < typeof globalThis ? "undefined" : t._(globalThis)) ? globalThis.crypto : void 0
    }, c.randomBytes = function(e) {
        var t = new Uint8Array(e),
            n = this.getCryptoApi();
        if (null != n && null != n.getRandomValues) return n.getRandomValues(t), t;
        var x = Date.now();
        this.aesGcmIvCounter = this.aesGcmIvCounter + 1 >>> 0;
        for (var i = 0; i < e; i++) t[i] = 255 & Math.floor(256 * Math.random());
        for (var r = 0; r < Math.min(6, e); r++) t[r] ^= x >>> r % 4 * 8 & 255;
        for (var a = 0; a < Math.min(4, e); a++) t[e - 1 - a] ^= this.aesGcmIvCounter >>> 8 * a & 255;
        return t
    }, c.wordArrayToBytes = function(e) {
        for (var t = new Uint8Array(e.sigBytes), n = 0; n < e.sigBytes; n++) t[n] = e.words[n >>> 2] >>> 24 - n % 4 * 8 & 255;
        return t
    }, c.bytesToWordArray = function(e) {
        for (var t = [], n = 0; n < e.length; n++) t[n >>> 2] = (t[n >>> 2] || 0) | e[n] << 24 - n % 4 * 8;
        return __m2.default.lib.WordArray.create(t, e.length)
    }, c.aesGcmEncryptBytes = function(e, t, n) {
        var x = this.createAesEncryptor(e),
            i = this.aesEncryptBlock(x, new Uint8Array(16)),
            r = this.createGcmJ0(t),
            a = this.incrementGcmCounter(r),
            o = this.gctr(x, a, n),
            c = this.createGcmTag(x, i, r, o);
        return this.concatBytes(o, c)
    }, c.aesGcmDecryptBytes = function(e, t, n) {
        if (o.RGKDF(n.length, 16)) throw Error("AES-GCM 密文长度不足，无法提取认证 Tag。");
        var x = this.createAesEncryptor(e),
            i = n.slice(0, n.length - 16),
            r = n.slice(n.length - 16),
            a = this.aesEncryptBlock(x, new Uint8Array(16)),
            c = this.createGcmJ0(t),
            u = this.createGcmTag(x, a, c, i);
        if (!this.constantTimeEqual(r, u)) throw Error("AES-GCM 认证失败，content 可能已损坏或密钥不匹配。");
        return this.gctr(x, this.incrementGcmCounter(c), i)
    }, c.createAesEncryptor = function(e) {
        return __m2.default.algo.AES.createEncryptor(this.bytesToWordArray(e))
    }, c.aesEncryptBlock = function(e, t) {
        var n = this.bytesToWordArray(t).words.slice(0, 4);
        return e.encryptBlock(n, 0), this.wordsToBytes(n, 16)
    }, c.wordsToBytes = function(e, t) {
        for (var n = new Uint8Array(t), x = 0; x < t; x++) n[x] = e[x >>> 2] >>> 24 - x % 4 * 8 & 255;
        return n
    }, c.createGcmJ0 = function(e) {
        var t = new Uint8Array(16);
        return t.set(e, 0), t[15] = 1, t
    }, c.incrementGcmCounter = function(e) {
        for (var t = new Uint8Array(e), n = 15; n >= 12 && (t[n] = t[n] + 1 & 255, 0 === t[n]); n--);
        return t
    }, c.gctr = function(e, t, n) {
        for (var x = new Uint8Array(n.length), i = new Uint8Array(t), r = 0; r < n.length; r += 16) {
            for (var a = this.aesEncryptBlock(e, i), o = Math.min(16, n.length - r), c = 0; c < o; c++) x[r + c] = n[r + c] ^ a[c];
            this.incrementGcmCounterInPlace(i)
        }
        return x
    }, c.incrementGcmCounterInPlace = function(e) {
        for (var t = 15; t >= 12 && (e[t] = e[t] + 1 & 255, 0 === e[t]); t--);
    }, c.createGcmTag = function(e, t, n, x) {
        for (var i = this.ghash(t, x), r = this.aesEncryptBlock(e, n), a = new Uint8Array(16), s = 0; s < 16; s++) a[s] = i[s] ^ r[s];
        return a
    }, c.ghash = function(e, t) {
        for (var n = new Uint8Array(16), x = 0; x < t.length; x += 16) {
            var i = new Uint8Array(16);
            i.set(t.slice(x, x + 16), 0), n = this.galoisMultiply(this.xorBlock(n, i), e)
        }
        var r = new Uint8Array(16);
        return this.writeUint64(r, 0, 0), this.writeUint64(r, 8, 8 * t.length), n = this.galoisMultiply(this.xorBlock(n, r), e)
    }, c.galoisMultiply = function(e, t) {
        for (var n = new Uint8Array(16), x = new Uint8Array(t), i = 0; i < 128; i++) {
            0 != (e[i >>> 3] >>> 7 - (7 & i) & 1) && this.xorBlockInPlace(n, x);
            var r = 1 & x[15];
            this.shiftRightOneBitInPlace(x), 0 !== r && (x[0] ^= 225)
        }
        return n
    }, c.xorBlock = function(e, t) {
        for (var n = new Uint8Array(16), x = 0; x < 16; x++) n[x] = e[x] ^ t[x];
        return n
    }, c.xorBlockInPlace = function(e, t) {
        for (var n = 0; n < 16; n++) e[n] ^= t[n]
    }, c.shiftRightOneBitInPlace = function(e) {
        for (var t = 0, n = 0; n < 16; n++) {
            var x = 1 & e[n];
            e[n] = e[n] >>> 1 | t << 7, t = x
        }
    }, c.writeUint64 = function(e, t, n) {
        var x = Math.floor(n / 0x100000000),
            i = n >>> 0;
        e[t] = x >>> 24 & 255, e[t + 1] = x >>> 16 & 255, e[t + 2] = x >>> 8 & 255, e[t + 3] = 255 & x, e[t + 4] = i >>> 24 & 255, e[t + 5] = i >>> 16 & 255, e[t + 6] = i >>> 8 & 255, e[t + 7] = 255 & i
    }, c.constantTimeEqual = function(e, t) {
        if (e.length !== t.length) return !1;
        for (var n = 0, x = 0; x < e.length; x++) n |= o.ecjbp(e[x], t[x]);
        return 0 === n
    }, c.concatBytes = function() {
        for (var e = 0, t = arguments.length, n = Array(t), x = 0; x < t; x++) n[x] = arguments[x];
        for (var i = 0; i < n.length; i++) e += n[i].length;
        for (var r = new Uint8Array(e), a = 0, o = 0; o < n.length; o++) {
            var c = n[o];
            r.set(c, a), a += c.length
        }
        return r
    }, c
}());
o.key = null, o.iv = null, o.aesGcmIvCounter = 0, o.JsonFormatter = {
    stringify: function(e) {
        var t = {
            ct: e.ciphertext.toString(__m2.default.enc.Base64)
        };
        return e.iv && (t.iv = e.iv.toString()), e.salt && (t.s = e.salt.toString()), JSON.stringify(t)
    },
    parse: function(e) {
        var t = JSON.parse(e),
            n = __m2.default.lib.CipherParams.create({
                ciphertext: __m2.default.enc.Base64.parse(t.ct)
            });
        return t.iv && (n.iv = __m2.default.enc.Hex.parse(t.iv)), t.s && (n.salt = __m2.default.enc.Hex.parse(t.s)), n
    }
}, void 0
