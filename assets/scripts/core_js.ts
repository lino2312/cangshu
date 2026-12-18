// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import {
    _instanceof as _instanceof
} from './_swc_runtime';
let __exp_Base, __exp_WordArray, __exp_Hex, __exp_Latin1, __exp_Utf8, __exp_BufferedBlockAlgorithm, __exp_Hasher, __exp_HMAC;
export {
    __exp_Base as Base, __exp_WordArray as WordArray, __exp_Hex as Hex, __exp_Latin1 as Latin1, __exp_Utf8 as Utf8, __exp_BufferedBlockAlgorithm as BufferedBlockAlgorithm, __exp_Hasher as Hasher, __exp_HMAC as HMAC
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Base":
            __exp_Base = v;
            break;
        case "WordArray":
            __exp_WordArray = v;
            break;
        case "Hex":
            __exp_Hex = v;
            break;
        case "Latin1":
            __exp_Latin1 = v;
            break;
        case "Utf8":
            __exp_Utf8 = v;
            break;
        case "BufferedBlockAlgorithm":
            __exp_BufferedBlockAlgorithm = v;
            break;
        case "Hasher":
            __exp_Hasher = v;
            break;
        case "HMAC":
            __exp_HMAC = v;
            break;
    }
    return v;
}
var t, r;
var n, i, o, c, a, f, s = (null == (n = "u" > typeof globalThis ? globalThis : void 0) ? void 0 : n.crypto) || (null == (i = "u" > typeof global ? global : void 0) ? void 0 : i.crypto) || (null == (o = "u" > typeof window ? window : void 0) ? void 0 : o.crypto) || (null == (c = "u" > typeof self ? self : void 0) ? void 0 : c.crypto) || (null == (a = "u" > typeof frames ? frames : void 0) || null == (a = a[0]) ? void 0 : a.crypto);
f = s ? function(e) {
    for (var t = [], r = 0; r < e; r += 4) t.push(s.getRandomValues(new Uint32Array(1))[0]);
    return new u(t, e)
} : function(e) {
    for (var t, r = [], n = function(e) {
            var t = e,
                r = 0x3ade68b1,
                n = 0xffffffff;
            return function() {
                var e = ((r = 36969 * (65535 & r) + (r >> 16) & n) << 16) + (t = 18e3 * (65535 & t) + (t >> 16) & n) & n;
                return e /= 0x100000000, (e += .5) * (Math.random() > .5 ? 1 : -1)
            }
        }, i = 0; i < e; i += 4) {
        var o = n(0x100000000 * (t || Math.random()));
        t = 0x3ade67b7 * o(), r.push(0x100000000 * o() | 0)
    }
    return new u(r, e)
};
var x = __export("Base", function() {
        function e() {}
        e.create = function() {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return __m0.construct(this, t)
        };
        var t = e.prototype;
        return t.mixIn = function(e) {
            return Object.assign(this, e)
        }, t.clone = function() {
            var e = new this.constructor;
            return Object.assign(e, this), e
        }, e
    }()),
    u = __export("WordArray", function(e) {
        function r(t, r) {
            void 0 === t && (t = []), void 0 === r && (r = 4 * t.length), n = Reflect.construct(e, [], this.constructor) || this;
            var n, i = t;
            if (_instanceof._(i, ArrayBuffer) && (i = new Uint8Array(i)), (_instanceof._(i, Int8Array) || _instanceof._(i, Uint8ClampedArray) || _instanceof._(i, Int16Array) || _instanceof._(i, Uint16Array) || _instanceof._(i, Int32Array) || _instanceof._(i, Uint32Array) || _instanceof._(i, Float32Array) || _instanceof._(i, Float64Array)) && (i = new Uint8Array(i.buffer, i.byteOffset, i.byteLength)), _instanceof._(i, Uint8Array)) {
                for (var o = i.byteLength, c = [], a = 0; a < o; a += 1) c[a >>> 2] |= i[a] << 24 - a % 4 * 8;
                n.words = c, n.sigBytes = o
            } else n.words = t, n.sigBytes = r;
            return n
        }
        __m0.inheritsLoose(r, e);
        var n = r.prototype;
        return n.toString = function(e) {
            return void 0 === e && (e = l), e.stringify(this)
        }, n.concat = function(e) {
            var t = this.words,
                r = e.words,
                n = this.sigBytes,
                i = e.sigBytes;
            if (this.clamp(), n % 4)
                for (var o = 0; o < i; o += 1) {
                    var c = r[o >>> 2] >>> 24 - o % 4 * 8 & 255;
                    t[n + o >>> 2] |= c << 24 - (n + o) % 4 * 8
                } else
                    for (var a = 0; a < i; a += 4) t[n + a >>> 2] = r[a >>> 2];
            return this.sigBytes += i, this
        }, n.clamp = function() {
            var e = this.words,
                t = this.sigBytes;
            e[t >>> 2] &= 0xffffffff << 32 - t % 4 * 8, e.length = Math.ceil(t / 4)
        }, n.clone = function() {
            var t = e.prototype.clone.call(this);
            return t.words = this.words.slice(0), t
        }, r
    }(x));
u.random = f;
var l = __export("Hex", {
        stringify: function(e) {
            for (var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i += 1) {
                var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                n.push((o >>> 4).toString(16)), n.push((15 & o).toString(16))
            }
            return n.join("")
        },
        parse: function(e) {
            for (var t = e.length, r = [], n = 0; n < t; n += 2) r[n >>> 3] |= parseInt(e.substr(n, 2), 16) << 24 - n % 8 * 4;
            return new u(r, t / 2)
        }
    }),
    h = __export("Latin1", {
        stringify: function(e) {
            for (var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i += 1) {
                var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                n.push(String.fromCharCode(o))
            }
            return n.join("")
        },
        parse: function(e) {
            for (var t = e.length, r = [], n = 0; n < t; n += 1) r[n >>> 2] |= (255 & e.charCodeAt(n)) << 24 - n % 4 * 8;
            return new u(r, t)
        }
    }),
    d = __export("Utf8", {
        stringify: function(e) {
            try {
                return decodeURIComponent(escape(h.stringify(e)))
            } catch (e) {
                throw Error("Malformed UTF-8 data")
            }
        },
        parse: function(e) {
            return h.parse(unescape(encodeURIComponent(e)))
        }
    }),
    b = __export("BufferedBlockAlgorithm", function(e) {
        function r() {
            var t;
            return (t = Reflect.construct(e, [], this.constructor) || this)._minBufferSize = 0, t
        }
        __m0.inheritsLoose(r, e);
        var n = r.prototype;
        return n.reset = function() {
            this._data = new u, this._nDataBytes = 0
        }, n._append = function(e) {
            var t = e;
            "string" == typeof t && (t = d.parse(t)), this._data.concat(t), this._nDataBytes += t.sigBytes
        }, n._process = function(e) {
            var t, r = this._data,
                n = this.blockSize,
                i = r.words,
                o = r.sigBytes,
                c = o / (4 * n),
                a = (c = e ? Math.ceil(c) : Math.max((0 | c) - this._minBufferSize, 0)) * n,
                f = Math.min(4 * a, o);
            if (a) {
                for (var s = 0; s < a; s += n) this._doProcessBlock(i, s);
                t = i.splice(0, a), r.sigBytes -= f
            }
            return new u(t, f)
        }, n.clone = function() {
            var t = e.prototype.clone.call(this);
            return t._data = this._data.clone(), t
        }, r
    }(x)),
    p = (__export("Hasher", function(e) {
        function r(t) {
            var r;
            return (r = Reflect.construct(e, [], this.constructor) || this).blockSize = 16, r.cfg = Object.assign(new x, t), r.reset(), r
        }
        __m0.inheritsLoose(r, e), r._createHelper = function(e) {
            return function(t, r) {
                return new e(r).finalize(t)
            }
        }, r._createHmacHelper = function(e) {
            return function(t, r) {
                return new p(e, r).finalize(t)
            }
        };
        var n = r.prototype;
        return n.reset = function() {
            e.prototype.reset.call(this), this._doReset()
        }, n.update = function(e) {
            return this._append(e), this._process(), this
        }, n.finalize = function(e) {
            return e && this._append(e), this._doFinalize()
        }, r
    }(b)), __export("HMAC", function(e) {
        function r(t, r) {
            var n = Reflect.construct(e, [], this.constructor) || this,
                i = new t;
            n._hasher = i;
            var o = r;
            "string" == typeof o && (o = d.parse(o));
            var c = i.blockSize,
                a = 4 * c;
            o.sigBytes > a && (o = i.finalize(r)), o.clamp();
            var f = o.clone();
            n._oKey = f;
            var s = o.clone();
            n._iKey = s;
            for (var x = f.words, u = s.words, l = 0; l < c; l += 1) x[l] ^= 0x5c5c5c5c, u[l] ^= 0x36363636;
            return f.sigBytes = a, s.sigBytes = a, n.reset(), n
        }
        __m0.inheritsLoose(r, e);
        var n = r.prototype;
        return n.reset = function() {
            var e = this._hasher;
            e.reset(), e.update(this._iKey)
        }, n.update = function(e) {
            return this._hasher.update(e), this
        }, n.finalize = function(e) {
            var t = this._hasher,
                r = t.finalize(e);
            return t.reset(), t.finalize(this._oKey.clone().concat(r))
        }, r
    }(x)))
