// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './minimal2_js';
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
    r.exports = h;
    var o, c = t("./util/minimal"),
        a = c.LongBits,
        f = c.base64,
        s = c.utf8;

    function x(e, t, r) {
        this.fn = e, this.len = t, this.next = void 0, this.val = r
    }

    function u() {}

    function l(e) {
        this.head = e.head, this.tail = e.tail, this.len = e.len, this.next = e.states
    }

    function h() {
        this.len = 0, this.head = new x(u, 0, 0), this.tail = this.head, this.states = null
    }
    var d = function() {
        return c.Buffer ? function() {
            return (h.create = function() {
                return new o
            })()
        } : function() {
            return new h
        }
    };

    function b(e, t, r) {
        t[r] = 255 & e
    }

    function p(e, t) {
        this.len = e, this.next = void 0, this.val = t
    }

    function v(e, t, r) {
        for (; e.hi;) t[r++] = 127 & e.lo | 128, e.lo = (e.lo >>> 7 | e.hi << 25) >>> 0, e.hi >>>= 7;
        for (; e.lo > 127;) t[r++] = 127 & e.lo | 128, e.lo = e.lo >>> 7;
        t[r++] = e.lo
    }

    function y(e, t, r) {
        t[r] = 255 & e, t[r + 1] = e >>> 8 & 255, t[r + 2] = e >>> 16 & 255, t[r + 3] = e >>> 24
    }
    h.create = d(), h.alloc = function(e) {
        return new c.Array(e)
    }, c.Array !== Array && (h.alloc = c.pool(h.alloc, c.Array.prototype.subarray)), h.prototype._push = function(e, t, r) {
        return this.tail = this.tail.next = new x(e, t, r), this.len += t, this
    }, p.prototype = Object.create(x.prototype), p.prototype.fn = function(e, t, r) {
        for (; e > 127;) t[r++] = 127 & e | 128, e >>>= 7;
        t[r] = e
    }, h.prototype.uint32 = function(e) {
        return this.len += (this.tail = this.tail.next = new p((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 0x10000000 ? 4 : 5, e)).len, this
    }, h.prototype.int32 = function(e) {
        return e < 0 ? this._push(v, 10, a.fromNumber(e)) : this.uint32(e)
    }, h.prototype.sint32 = function(e) {
        return this.uint32((e << 1 ^ e >> 31) >>> 0)
    }, h.prototype.uint64 = function(e) {
        var t = a.from(e);
        return this._push(v, t.length(), t)
    }, h.prototype.int64 = h.prototype.uint64, h.prototype.sint64 = function(e) {
        var t = a.from(e).zzEncode();
        return this._push(v, t.length(), t)
    }, h.prototype.bool = function(e) {
        return this._push(b, 1, +!!e)
    }, h.prototype.fixed32 = function(e) {
        return this._push(y, 4, e >>> 0)
    }, h.prototype.sfixed32 = h.prototype.fixed32, h.prototype.fixed64 = function(e) {
        var t = a.from(e);
        return this._push(y, 4, t.lo)._push(y, 4, t.hi)
    }, h.prototype.sfixed64 = h.prototype.fixed64, h.prototype.float = function(e) {
        return this._push(c.float.writeFloatLE, 4, e)
    }, h.prototype.double = function(e) {
        return this._push(c.float.writeDoubleLE, 8, e)
    };
    var _ = c.Array.prototype.set ? function(e, t, r) {
        t.set(e, r)
    } : function(e, t, r) {
        for (var n = 0; n < e.length; ++n) t[r + n] = e[n]
    };
    h.prototype.bytes = function(e) {
        var t = e.length >>> 0;
        if (!t) return this._push(b, 1, 0);
        if (c.isString(e)) {
            var r = h.alloc(t = f.length(e));
            f.decode(e, r, 0), e = r
        }
        return this.uint32(t)._push(_, t, e)
    }, h.prototype.string = function(e) {
        var t = s.length(e);
        return t ? this.uint32(t)._push(s.write, t, e) : this._push(b, 1, 0)
    }, h.prototype.fork = function() {
        return this.states = new l(this), this.head = this.tail = new x(u, 0, 0), this.len = 0, this
    }, h.prototype.reset = function() {
        return this.states ? (this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next) : (this.head = this.tail = new x(u, 0, 0), this.len = 0), this
    }, h.prototype.ldelim = function() {
        var e = this.head,
            t = this.tail,
            r = this.len;
        return this.reset().uint32(r), r && (this.tail.next = e.next, this.tail = t, this.len += r), this
    }, h.prototype.finish = function() {
        for (var e = this.head.next, t = this.constructor.alloc(this.len), r = 0; e;) e.fn(e.val, t, r), r += e.len, e = e.next;
        return t
    }, h._configure = function(e) {
        o = e, h.create = d(), o._configure()
    }, r.exports
}, function() {
    return {
        "./util/minimal": __m1.__cjsMetaURL
    }
})
