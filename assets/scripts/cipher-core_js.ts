// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './enc-base64_js';
import * as __m3 from './evpkdf_js';
let __exp_Cipher, __exp_StreamCipher, __exp_BlockCipherMode, __exp_CBC, __exp_Pkcs7, __exp_BlockCipher, __exp_CipherParams, __exp_OpenSSLFormatter, __exp_SerializableCipher, __exp_OpenSSLKdf, __exp_PasswordBasedCipher;
export {
    __exp_Cipher as Cipher, __exp_StreamCipher as StreamCipher, __exp_BlockCipherMode as BlockCipherMode, __exp_CBC as CBC, __exp_Pkcs7 as Pkcs7, __exp_BlockCipher as BlockCipher, __exp_CipherParams as CipherParams, __exp_OpenSSLFormatter as OpenSSLFormatter, __exp_SerializableCipher as SerializableCipher, __exp_OpenSSLKdf as OpenSSLKdf, __exp_PasswordBasedCipher as PasswordBasedCipher
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Cipher":
            __exp_Cipher = v;
            break;
        case "StreamCipher":
            __exp_StreamCipher = v;
            break;
        case "BlockCipherMode":
            __exp_BlockCipherMode = v;
            break;
        case "CBC":
            __exp_CBC = v;
            break;
        case "Pkcs7":
            __exp_Pkcs7 = v;
            break;
        case "BlockCipher":
            __exp_BlockCipher = v;
            break;
        case "CipherParams":
            __exp_CipherParams = v;
            break;
        case "OpenSSLFormatter":
            __exp_OpenSSLFormatter = v;
            break;
        case "SerializableCipher":
            __exp_SerializableCipher = v;
            break;
        case "OpenSSLKdf":
            __exp_OpenSSLKdf = v;
            break;
        case "PasswordBasedCipher":
            __exp_PasswordBasedCipher = v;
            break;
    }
    return v;
}
var t, r, n, i, o, c;
var a = __export("Cipher", function(e) {
    function n(t, n, i) {
        var o;
        return (o = Reflect.construct(e, [], this.constructor) || this).cfg = Object.assign(new __m1.Base, i), o._xformMode = t, o._key = n, o.reset(), o
    }
    __m0.inheritsLoose(n, e), n.createEncryptor = function(e, t) {
        return this.create(this._ENC_XFORM_MODE, e, t)
    }, n.createDecryptor = function(e, t) {
        return this.create(this._DEC_XFORM_MODE, e, t)
    }, n._createHelper = function(e) {
        var t = function(e) {
            return "string" == typeof e ? p : d
        };
        return {
            encrypt: function(r, n, i) {
                return t(n).encrypt(e, r, n, i)
            },
            decrypt: function(r, n, i) {
                return t(n).decrypt(e, r, n, i)
            }
        }
    };
    var i = n.prototype;
    return i.reset = function() {
        e.prototype.reset.call(this), this._doReset()
    }, i.process = function(e) {
        return this._append(e), this._process()
    }, i.finalize = function(e) {
        return e && this._append(e), this._doFinalize()
    }, n
}(__m1.BufferedBlockAlgorithm));
a._ENC_XFORM_MODE = 1, a._DEC_XFORM_MODE = 2, a.keySize = 4, a.ivSize = 4, __export("StreamCipher", function(e) {
    function r() {
        for (var t, r = arguments.length, n = Array(r), i = 0; i < r; i++) n[i] = arguments[i];
        return (t = Reflect.construct(e, n, this.constructor) || this).blockSize = 1, t
    }
    return __m0.inheritsLoose(r, e), r.prototype._doFinalize = function() {
        return this._process(!0)
    }, r
}(a));
var f = __export("BlockCipherMode", function(e) {
    function r(t, r) {
        var n;
        return (n = Reflect.construct(e, [], this.constructor) || this)._cipher = t, n._iv = r, n
    }
    return __m0.inheritsLoose(r, e), r.createEncryptor = function(e, t) {
        return this.Encryptor.create(e, t)
    }, r.createDecryptor = function(e, t) {
        return this.Decryptor.create(e, t)
    }, r
}(__m1.Base));

function s(e, t, r) {
    var n, i = e,
        o = this._iv;
    o ? (n = o, this._iv = void 0) : n = this._prevBlock;
    for (var c = 0; c < r; c += 1) i[t + c] ^= n[c]
}
var x = __export("CBC", function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r
}(f));
x.Encryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = this._cipher,
            n = r.blockSize;
        s.call(this, e, t, n), r.encryptBlock(e, t), this._prevBlock = e.slice(t, t + n)
    }, r
}(x), x.Decryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = this._cipher,
            n = r.blockSize,
            i = e.slice(t, t + n);
        r.decryptBlock(e, t), s.call(this, e, t, n), this._prevBlock = i
    }, r
}(x);
var u = __export("Pkcs7", {
        pad: function(e, t) {
            for (var r = 4 * t, n = r - e.sigBytes % r, o = n << 24 | n << 16 | n << 8 | n, c = [], a = 0; a < n; a += 4) c.push(o);
            var f = __m1.WordArray.create(c, n);
            e.concat(f)
        },
        unpad: function(e) {
            var t = e,
                r = 255 & t.words[t.sigBytes - 1 >>> 2];
            t.sigBytes -= r
        }
    }),
    l = (__export("BlockCipher", function(e) {
        function r(t, r, n) {
            var i;
            return (i = e.call(this, t, r, Object.assign({
                mode: x,
                padding: u
            }, n)) || this).blockSize = 4, i
        }
        __m0.inheritsLoose(r, e);
        var n = r.prototype;
        return n.reset = function() {
            e.prototype.reset.call(this);
            var t, r = this.cfg,
                n = r.iv,
                i = r.mode;
            this._xformMode === this.constructor._ENC_XFORM_MODE ? t = i.createEncryptor : (t = i.createDecryptor, this._minBufferSize = 1), this._mode = t.call(i, this, n && n.words), this._mode.__creator = t
        }, n._doProcessBlock = function(e, t) {
            this._mode.processBlock(e, t)
        }, n._doFinalize = function() {
            var e, t = this.cfg.padding;
            return this._xformMode === this.constructor._ENC_XFORM_MODE ? (t.pad(this._data, this.blockSize), e = this._process(!0)) : (e = this._process(!0), t.unpad(e)), e
        }, r
    }(a)), __export("CipherParams", function(e) {
        function r(t) {
            var r;
            return (r = Reflect.construct(e, [], this.constructor) || this).mixIn(t), r
        }
        return __m0.inheritsLoose(r, e), r.prototype.toString = function(e) {
            return (e || this.formatter).stringify(this)
        }, r
    }(__m1.Base))),
    h = __export("OpenSSLFormatter", {
        stringify: function(e) {
            var t = e.ciphertext,
                r = e.salt;
            return (r ? __m1.WordArray.create([0x53616c74, 0x65645f5f]).concat(r).concat(t) : t).toString(__m2.Base64)
        },
        parse: function(e) {
            var t, r = __m2.Base64.parse(e),
                n = r.words;
            return 0x53616c74 === n[0] && 0x65645f5f === n[1] && (t = __m1.WordArray.create(n.slice(2, 4)), n.splice(0, 4), r.sigBytes -= 16), l.create({
                ciphertext: r,
                salt: t
            })
        }
    }),
    d = __export("SerializableCipher", function(e) {
        function n() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        return __m0.inheritsLoose(n, e), n.encrypt = function(e, t, n, i) {
            var o = Object.assign(new __m1.Base, this.cfg, i),
                c = e.createEncryptor(n, o),
                a = c.finalize(t),
                f = c.cfg;
            return l.create({
                ciphertext: a,
                key: n,
                iv: f.iv,
                algorithm: e,
                mode: f.mode,
                padding: f.padding,
                blockSize: c.blockSize,
                formatter: o.format
            })
        }, n.decrypt = function(e, t, n, i) {
            var o = t,
                c = Object.assign(new __m1.Base, this.cfg, i);
            return o = this._parse(o, c.format), e.createDecryptor(n, c).finalize(o.ciphertext)
        }, n._parse = function(e, t) {
            return "string" == typeof e ? t.parse(e, this) : e
        }, n
    }(__m1.Base));
d.cfg = Object.assign(new __m1.Base, {
    format: h
});
var b = __export("OpenSSLKdf", {
        execute: function(e, t, r, n, o) {
            var a, f = n;
            f || (f = __m1.WordArray.random(8)), a = o ? __m3.EvpKDFAlgo.create({
                keySize: t + r,
                hasher: o
            }).compute(e, f) : __m3.EvpKDFAlgo.create({
                keySize: t + r
            }).compute(e, f);
            var s = __m1.WordArray.create(a.words.slice(t), 4 * r);
            return a.sigBytes = 4 * t, l.create({
                key: a,
                iv: s,
                salt: f
            })
        }
    }),
    p = __export("PasswordBasedCipher", function(e) {
        function n() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        return __m0.inheritsLoose(n, e), n.encrypt = function(e, t, n, i) {
            var o = Object.assign(new __m1.Base, this.cfg, i),
                c = o.kdf.execute(n, e.keySize, e.ivSize, o.salt, o.hasher);
            o.iv = c.iv;
            var a = d.encrypt.call(this, e, t, c.key, o);
            return a.mixIn(c), a
        }, n.decrypt = function(e, t, n, i) {
            var o = t,
                c = Object.assign(new __m1.Base, this.cfg, i);
            o = this._parse(o, c.format);
            var a = c.kdf.execute(n, e.keySize, e.ivSize, o.salt, c.hasher);
            return c.iv = a.iv, d.decrypt.call(this, e, o, a.key, c)
        }, n
    }(d));
p.cfg = Object.assign(d.cfg, {
    kdf: b
})
