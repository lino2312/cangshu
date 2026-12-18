// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './minimal2_js';
import {
    _instanceof as _instanceof
} from './_swc_runtime';
let __exp___cjsMetaURL;
export {
    __exp___cjsMetaURL as __cjsMetaURL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "__cjsMetaURL":
            __exp___cjsMetaURL = v;
            break;
    }
    return v;
}
const __ctx = {
    meta: import.meta,
    import: (s) => import(s)
};
var r, n;
var i = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(i, function(e, t, r, n, i) {
    r.exports = x;
    var o, c = t("./util/minimal"),
        a = c.LongBits,
        f = c.utf8;

    function s(e, t) {
        return RangeError("index out of range: " + e.pos + " + " + (t || 1) + " > " + e.len)
    }

    function x(e) {
        this.buf = e, this.pos = 0, this.len = e.length
    }
    var u, l = "u" > typeof Uint8Array ? function(e) {
            if (_instanceof._(e, Uint8Array) || Array.isArray(e)) return new x(e);
            throw Error("illegal buffer")
        } : function(e) {
            if (Array.isArray(e)) return new x(e);
            throw Error("illegal buffer")
        },
        h = function() {
            return c.Buffer ? function(e) {
                return (x.create = function(e) {
                    return c.Buffer.isBuffer(e) ? new o(e) : l(e)
                })(e)
            } : l
        };

    function d() {
        var e = new a(0, 0),
            t = 0;
        if (!(this.len - this.pos > 4)) {
            for (; t < 3; ++t) {
                if (this.pos >= this.len) throw s(this);
                if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e
            }
            return e.lo = (e.lo | (127 & this.buf[this.pos++]) << 7 * t) >>> 0, e
        }
        for (; t < 4; ++t)
            if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e;
        if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 28) >>> 0, e.hi = (e.hi | (127 & this.buf[this.pos]) >> 4) >>> 0, this.buf[this.pos++] < 128) return e;
        if (t = 0, this.len - this.pos > 4) {
            for (; t < 5; ++t)
                if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e
        } else
            for (; t < 5; ++t) {
                if (this.pos >= this.len) throw s(this);
                if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e
            }
        throw Error("invalid varint encoding")
    }

    function b(e, t) {
        return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0
    }

    function p() {
        if (this.pos + 8 > this.len) throw s(this, 8);
        return new a(b(this.buf, this.pos += 4), b(this.buf, this.pos += 4))
    }
    x.create = h(), x.prototype._slice = c.Array.prototype.subarray || c.Array.prototype.slice, x.prototype.uint32 = (u = 0xffffffff, function() {
        if (u = (127 & this.buf[this.pos]) >>> 0, this.buf[this.pos++] < 128 || (u = (u | (127 & this.buf[this.pos]) << 7) >>> 0, this.buf[this.pos++] < 128) || (u = (u | (127 & this.buf[this.pos]) << 14) >>> 0, this.buf[this.pos++] < 128) || (u = (u | (127 & this.buf[this.pos]) << 21) >>> 0, this.buf[this.pos++] < 128) || (u = (u | (15 & this.buf[this.pos]) << 28) >>> 0, this.buf[this.pos++] < 128)) return u;
        if ((this.pos += 5) > this.len) throw this.pos = this.len, s(this, 10);
        return u
    }), x.prototype.int32 = function() {
        return 0 | this.uint32()
    }, x.prototype.sint32 = function() {
        var e = this.uint32();
        return e >>> 1 ^ -(1 & e)
    }, x.prototype.bool = function() {
        return 0 !== this.uint32()
    }, x.prototype.fixed32 = function() {
        if (this.pos + 4 > this.len) throw s(this, 4);
        return b(this.buf, this.pos += 4)
    }, x.prototype.sfixed32 = function() {
        if (this.pos + 4 > this.len) throw s(this, 4);
        return 0 | b(this.buf, this.pos += 4)
    }, x.prototype.float = function() {
        if (this.pos + 4 > this.len) throw s(this, 4);
        var e = c.float.readFloatLE(this.buf, this.pos);
        return this.pos += 4, e
    }, x.prototype.double = function() {
        if (this.pos + 8 > this.len) throw s(this, 4);
        var e = c.float.readDoubleLE(this.buf, this.pos);
        return this.pos += 8, e
    }, x.prototype.bytes = function() {
        var e = this.uint32(),
            t = this.pos,
            r = this.pos + e;
        if (r > this.len) throw s(this, e);
        if (this.pos += e, Array.isArray(this.buf)) return this.buf.slice(t, r);
        if (t === r) {
            var n = c.Buffer;
            return n ? n.alloc(0) : new this.buf.constructor(0)
        }
        return this._slice.call(this.buf, t, r)
    }, x.prototype.string = function() {
        var e = this.bytes();
        return f.read(e, 0, e.length)
    }, x.prototype.skip = function(e) {
        if ("number" == typeof e) {
            if (this.pos + e > this.len) throw s(this, e);
            this.pos += e
        } else
            do
                if (this.pos >= this.len) throw s(this); while (128 & this.buf[this.pos++]);
        return this
    }, x.prototype.skipType = function(e) {
        switch (e) {
            case 0:
                this.skip();
                break;
            case 1:
                this.skip(8);
                break;
            case 2:
                this.skip(this.uint32());
                break;
            case 3:
                for (; 4 != (e = 7 & this.uint32());) this.skipType(e);
                break;
            case 5:
                this.skip(4);
                break;
            default:
                throw Error("invalid wire type " + e + " at offset " + this.pos)
        }
        return this
    }, x._configure = function(e) {
        o = e, x.create = h(), o._configure();
        var t = c.Long ? "toLong" : "toNumber";
        c.merge(x.prototype, {
            int64: function() {
                return d.call(this)[t](!1)
            },
            uint64: function() {
                return d.call(this)[t](!0)
            },
            sint64: function() {
                return d.call(this).zzDecode()[t](!1)
            },
            fixed64: function() {
                return p.call(this)[t](!0)
            },
            sfixed64: function() {
                return p.call(this)[t](!1)
            }
        })
    }, r.exports
}, function() {
    return {
        "./util/minimal": __m1.__cjsMetaURL
    }
})
