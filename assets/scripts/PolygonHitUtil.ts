// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_PolygonHitUtil;
export {
    __exp_PolygonHitUtil as PolygonHitUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "PolygonHitUtil":
            __exp_PolygonHitUtil = v;
            break;
    }
    return v;
}
var t, n, x, i, r;
var a = {
    jLakf: function(e, t) {
        return e * t
    },
    AxabM: function(e, t) {
        return e <= t
    },
    LwDpj: function(e, t) {
        return e(t)
    }
};
void 0;
var o = __export("PolygonHitUtil", function() {
    var e = {
        AGhTY: function(e, t) {
            return e < t
        },
        nBFBl: function(e, t) {
            return e - t
        }
    };

    function n() {}
    return n.isPolygonContact = function(e, t, n) {
        void 0 === n && (n = 0);
        var x = this.getWorldPoints(e),
            i = this.getWorldPoints(t);
        return !(!x || !i) && !!this.hasPolygonContact(x, i) && (n <= 0 || this.getPolygonOverlapPercent(x, i) >= n)
    }, n.hasPolygonContact = function(t, n) {
        for (var x = 0; x < t.length; x++)
            for (var i = t[x], r = t[(x + 1) % t.length], a = 0; e.AGhTY(a, n.length); a++) {
                var o = n[a],
                    c = n[(a + 1) % n.length];
                if (this.isSegmentIntersect(i, r, o, c)) return !0
            }
        return this.isPointInPolygon(t[0], n) || this.isPointInPolygon(n[0], t)
    }, n.getPolygonOverlapPercent = function(e, t) {
        var n = this.getPolygonArea(e);
        if (n <= this.EPSILON) return 0;
        var x = this.getIntersectionArea([e, t]);
        return null !== x ? Math.max(0, Math.min(1, x / n)) : this.getSampledOverlapPercent(e, [t], 64)
    }, n.getContactOverlapPercent = function(e, n, x) {
        void 0 === x && (x = 64);
        var i = this.getWorldPoints(e);
        if (!i || 0 === n.length) return 0;
        for (var r, a = [], o = __m0.createForOfIteratorHelperLoose(n); !(r = o()).done;) {
            var c = r.value;
            if (c && c !== e) {
                var u = this.getWorldPoints(c);
                u && u.length >= 3 && a.push(u)
            }
        }
        if (0 === a.length) return 0;
        var f = this.getPolygonArea(i);
        if (f <= this.EPSILON) return 0;
        if (a.length <= this.EXACT_CONTACT_LIMIT) {
            var l = this.getUnionIntersectionArea(i, a);
            if (null !== l) return Math.max(0, Math.min(1, l / f))
        }
        return this.getSampledOverlapPercent(i, a, x)
    }, n.getContactOverlapPercentWithEdgeMargin = function(e, n, x) {
        void 0 === x && (x = 0);
        var i = this.getWorldPoints(e);
        if (!i || 0 === n.length) return 0;
        for (var r, a = [], o = __m0.createForOfIteratorHelperLoose(n); !(r = o()).done;) {
            var c = r.value;
            if (c && c !== e) {
                var u = this.getWorldPoints(c);
                u && u.length >= 3 && a.push(u)
            }
        }
        return 0 === a.length ? 0 : this.getSampledOverlapPercent(i, a, 64, x)
    }, n.getUnionIntersectionArea = function(e, t) {
        var n = t.length;
        if (0 === n) return 0;
        for (var x = 0, i = new Map, r = 1; r < 1 << n; r++) {
            var a = this.bitCount(r) % 2 == 1 ? 1 : -1,
                o = i.get(r);
            if (void 0 === o) {
                for (var c = [e], u = 0; u < n; u++) 0 != (r & 1 << u) && c.push(t[u]);
                if (null === (o = this.getIntersectionArea(c))) return null;
                i.set(r, o)
            }
            x += a * o
        }
        return Math.max(0, x)
    }, n.getIntersectionArea = function(e) {
        var n = this,
            x = e.map(function(e) {
                return n.normalizePolygon(e)
            }).filter(function(e) {
                return e.length >= 3
            });
        if (0 === x.length) return null;
        var i = x.map(function(e) {
            return n.triangulatePolygon(e)
        });
        if (i.some(function(e) {
                return 0 === e.length
            })) return null;
        for (var r = i[0].map(function(e) {
                return e.slice()
            }), a = 1; a < i.length; a++) {
            for (var o, c = [], u = i[a], f = __m0.createForOfIteratorHelperLoose(r); !(o = f()).done;)
                for (var l, d = o.value, h = __m0.createForOfIteratorHelperLoose(u); !(l = h()).done;) {
                    var b = l.value,
                        v = this.clipPolygon(d, b);
                    if (v.length >= 3) {
                        var p = this.normalizePolygon(v);
                        p.length >= 3 && c.push(p)
                    }
                }
            if (0 === (r = c).length) return 0
        }
        for (var m, g = 0, y = __m0.createForOfIteratorHelperLoose(r); !(m = y()).done;) {
            var _ = m.value;
            g += this.getPolygonArea(_)
        }
        return g
    }, n.triangulatePolygon = function(e) {
        var n = this.normalizePolygon(e);
        if (n.length < 3) return [];
        if (3 === n.length) return [n];
        var x = this.getSignedArea(n);
        if (Math.abs(x) <= this.EPSILON) return [];
        for (var i = x > 0, r = n.map(function(e, t) {
                return t
            }), a = [], o = 0, c = n.length * n.length; r.length > 3 && o < c;) {
            for (var u = !1, f = 0; f < r.length; f++) {
                var l = r[(f - 1 + r.length) % r.length],
                    d = r[f],
                    h = r[(f + 1) % r.length],
                    b = n[l],
                    v = n[d],
                    p = n[h];
                if (this.isConvexVertex(b, v, p, i)) {
                    for (var m, g = !1, y = __m0.createForOfIteratorHelperLoose(r); !(m = y()).done;) {
                        var _ = m.value;
                        if (_ !== l && _ !== d && _ !== h && this.isPointInTriangle(n[_], b, v, p)) {
                            g = !0;
                            break
                        }
                    }
                    if (!g) {
                        a.push([b, v, p]), r.splice(f, 1), u = !0;
                        break
                    }
                }
            }
            if (!u) return [];
            o++
        }
        return 3 === r.length && a.push([n[r[0]], n[r[1]], n[r[2]]]), a
    }, n.normalizePolygon = function(e) {
        if (e.length < 3) return [];
        for (var n, x = [], i = __m0.createForOfIteratorHelperLoose(e); !(n = i()).done;) {
            var r = n.value;
            0 !== x.length && this.isSamePoint(x[x.length - 1], r) || x.push(r)
        }
        if (x.length >= 2 && this.isSamePoint(x[0], x[x.length - 1]) && x.pop(), x.length < 3) return [];
        for (var a = !0; a && x.length > 3;) {
            a = !1;
            for (var o = 0; o < x.length; o++) {
                var c = x[(o - 1 + x.length) % x.length],
                    u = x[o],
                    f = x[(o + 1) % x.length];
                if (this.isSamePoint(c, u) || this.isSamePoint(u, f)) {
                    x.splice(o, 1), a = !0;
                    break
                }
                if (Math.abs(this.cross(c, u, f)) <= this.EPSILON && this.isPointOnSegment(u, c, f)) {
                    x.splice(o, 1), a = !0;
                    break
                }
            }
        }
        return x.length >= 3 ? x : []
    }, n.isConvexVertex = function(e, t, n, x) {
        var i = this.cross(e, t, n);
        return x ? i > this.EPSILON : i < -this.EPSILON
    }, n.isPointInTriangle = function(e, t, n, x) {
        var i = this.cross(t, n, e),
            r = this.cross(n, x, e),
            a = this.cross(x, t, e),
            o = i < -this.EPSILON || r < -this.EPSILON || a < -this.EPSILON,
            c = i > this.EPSILON || r > this.EPSILON || a > this.EPSILON;
        return !(o && c)
    }, n.isSamePoint = function(e, t) {
        return Math.abs(e.x - t.x) <= this.EPSILON && Math.abs(e.y - t.y) <= this.EPSILON
    }, n.bitCount = function(e) {
        for (var t = 0, n = e; 0 !== n;) n &= n - 1, t++;
        return t
    }, n.getSampledOverlapPercent = function(e, t, n, i) {
        if (void 0 === i && (i = 0), e.length < 3 || 0 === t.length) return 0;
        var r = this.getPolygonBounds(e),
            a = this.getPolygonArea(e);
        if (!r || a <= this.EPSILON) return 0;
        var o = r.maxX - r.minX,
            c = r.maxY - r.minY;
        if (o <= this.EPSILON || c <= this.EPSILON) return 0;
        for (var u = Math.max(8, Math.floor(n)), f = 0, l = 0, d = 0; d < u; d++)
            for (var h = 0; h < u; h++) {
                var b = new __m1.Vec2(r.minX + (d + .5) * o / u, r.minY + (h + .5) * c / u);
                this.isPointInPolygon(b, e) && (i > 0 && this.getPointToPolygonEdgeDistance(b, e) <= i || (f++, this.isPointInAnyPolygon(b, t) && l++))
            }
        return f <= 0 ? 0 : l / f
    }, n.isTouchInsidePolygon = function(e, t) {
        var n = this.getWorldPoints(e);
        if (!n) return console.warn("PolygonHitUtil: 节点 " + e.name + " 没有 PolygonCollider2D 组件"), !1;
        var i = t.getUILocation(),
            r = new __m1.Vec2(i.x, i.y);
        return this.isPointInPolygon(r, n)
    }, n.getWorldPoints = function(e) {
        if (null == e || !e.isValid || !e.activeInHierarchy) return null;
        var n = e.getComponent(__m1.PolygonCollider2D);
        if (!n || !n.enabled || n.points.length < 3) return null;
        for (var a, o = n.offset, c = [], u = __m0.createForOfIteratorHelperLoose(n.points); !(a = u()).done;) {
            var f = a.value,
                l = new __m1.Vec3(f.x + o.x, f.y + o.y, 0),
                d = new __m1.Vec3;
            __m1.Vec3.transformMat4(d, l, e.worldMatrix), c.push(new __m1.Vec2(d.x, d.y))
        }
        return c
    }, n.isPointInPolygon = function(e, t) {
        for (var n = !1, x = 0, i = t.length - 1; x < t.length; i = x++) {
            var r = t[i],
                o = t[x];
            if (this.isPointOnSegment(e, r, o)) return !0;
            r.y > e.y != o.y > e.y && e.x < a.jLakf(o.x - r.x, e.y - r.y) / (o.y - r.y) + r.x && (n = !n)
        }
        return n
    }, n.isPointInAnyPolygon = function(e, n) {
        for (var x, i = __m0.createForOfIteratorHelperLoose(n); !(x = i()).done;) {
            var r = x.value;
            if (this.isPointInPolygon(e, r)) return !0
        }
        return !1
    }, n.isSegmentIntersect = function(e, t, n, x) {
        var i = this.cross(e, t, n),
            r = this.cross(e, t, x),
            o = this.cross(n, x, e),
            c = this.cross(n, x, t);
        return (i > this.EPSILON && r < -this.EPSILON || i < -this.EPSILON && r > this.EPSILON) && (o > this.EPSILON && c < -this.EPSILON || o < -this.EPSILON && c > this.EPSILON) || Math.abs(i) <= this.EPSILON && this.isPointOnSegment(n, e, t) || Math.abs(r) <= this.EPSILON && this.isPointOnSegment(x, e, t) || Math.abs(o) <= this.EPSILON && this.isPointOnSegment(e, n, x) || a.AxabM(Math.abs(c), this.EPSILON) && this.isPointOnSegment(t, n, x)
    }, n.isPointOnSegment = function(t, n, x) {
        return !(Math.abs(this.cross(n, x, t)) > this.EPSILON) && t.x >= e.nBFBl(Math.min(n.x, x.x), this.EPSILON) && t.x <= Math.max(n.x, x.x) + this.EPSILON && t.y >= Math.min(n.y, x.y) - this.EPSILON && t.y <= Math.max(n.y, x.y) + this.EPSILON
    }, n.getPointToPolygonEdgeDistance = function(e, t) {
        for (var n = Number.POSITIVE_INFINITY, x = 0; x < t.length; x++) {
            var i = t[x],
                r = t[(x + 1) % t.length],
                a = this.getPointToSegmentDistance(e, i, r);
            a < n && (n = a)
        }
        return n
    }, n.getPointToSegmentDistance = function(e, t, n) {
        var x = n.x - t.x,
            i = n.y - t.y,
            r = x * x + i * i;
        if (r <= this.EPSILON) return Math.hypot(e.x - t.x, e.y - t.y);
        var a = ((e.x - t.x) * x + (e.y - t.y) * i) / r;
        a = Math.max(0, Math.min(1, a));
        var o = t.x + a * x,
            c = t.y + a * i;
        return Math.hypot(e.x - o, e.y - c)
    }, n.clipPolygon = function(e, n) {
        if (e.length < 3 || n.length < 3) return [];
        var x = this.getSignedArea(n);
        if (Math.abs(x) <= this.EPSILON) return [];
        for (var i = x > 0, r = e.slice(), o = 0; o < n.length; o++) {
            var c = n[o],
                u = n[(o + 1) % n.length],
                f = r;
            if (r = [], 0 === f.length) break;
            for (var l, d = f[f.length - 1], h = this.isInsideClipEdge(d, c, u, i), b = a.LwDpj(__m0.createForOfIteratorHelperLoose, f); !(l = b()).done;) {
                var v = l.value,
                    p = this.isInsideClipEdge(v, c, u, i);
                p ? (h || r.push(this.getLineIntersection(d, v, c, u)), r.push(v)) : h && r.push(this.getLineIntersection(d, v, c, u)), d = v, h = p
            }
        }
        return r
    }, n.isInsideClipEdge = function(e, t, n, x) {
        var i = this.cross(t, n, e);
        return x ? i >= -this.EPSILON : i <= this.EPSILON
    }, n.getLineIntersection = function(e, t, n, i) {
        var r = e.x,
            a = e.y,
            o = t.x,
            c = t.y,
            u = n.x,
            f = n.y,
            l = i.x,
            d = i.y,
            h = (r - o) * (f - d) - (a - c) * (u - l);
        if (Math.abs(h) <= this.EPSILON) return new __m1.Vec2(o, c);
        var b = r * c - a * o,
            v = u * d - f * l;
        return new __m1.Vec2((b * (u - l) - (r - o) * v) / h, (b * (f - d) - (a - c) * v) / h)
    }, n.getPolygonArea = function(e) {
        return Math.abs(this.getSignedArea(e))
    }, n.approximateOverlapPercent = function(e, t) {
        var n = this.getPolygonArea(e) <= this.getPolygonArea(t),
            i = n ? e : t,
            r = n ? t : e,
            a = this.getPolygonBounds(i);
        if (!a) return 0;
        var o = 0,
            c = 0,
            u = a.maxX - a.minX,
            f = a.maxY - a.minY;
        if (u <= this.EPSILON || f <= this.EPSILON) return 0;
        for (var l = 0; l < 24; l++)
            for (var d = 0; d < 24; d++) {
                var h = new __m1.Vec2(a.minX + (l + .5) * u / 24, a.minY + (d + .5) * f / 24);
                this.isPointInPolygon(h, i) && (o++, this.isPointInPolygon(h, r) && c++)
            }
        return o <= 0 ? 0 : c / o
    }, n.getPolygonBounds = function(e) {
        if (0 === e.length) return null;
        for (var t = e[0].x, n = e[0].x, x = e[0].y, i = e[0].y, r = 1; r < e.length; r++) {
            var a = e[r];
            t = Math.min(t, a.x), n = Math.max(n, a.x), x = Math.min(x, a.y), i = Math.max(i, a.y)
        }
        return {
            minX: t,
            maxX: n,
            minY: x,
            maxY: i
        }
    }, n.getSignedArea = function(e) {
        for (var t = 0, n = 0; n < e.length; n++) {
            var x = e[n],
                i = e[(n + 1) % e.length];
            t += x.x * i.y - i.x * x.y
        }
        return t / 2
    }, n.cross = function(e, t, n) {
        return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x)
    }, n
}());
o.EPSILON = 1e-4, o.EXACT_CONTACT_LIMIT = 2, void 0
