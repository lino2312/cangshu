// @ts-nocheck
import * as __m0 from 'cc';
let __exp_GPRoundBoxAssembler;
export {
    __exp_GPRoundBoxAssembler as GPRoundBoxAssembler
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GPRoundBoxAssembler":
            __exp_GPRoundBoxAssembler = v;
            break;
    }
    return v;
}
var t;
var n = {
    ArqrU: function(e, t) {
        return e - t
    }
};
void 0;
var x = __export("GPRoundBoxAssembler", {
    GetIndexBuffer: function(e) {
        var t = [0, 1, 2, 2, 3, 0, 4, 5, 6, 6, 7, 4, 8, 9, 10, 10, 11, 8],
            n = 12,
            x = function(x, i, r) {
                for (var a = i, o = 0; o < e.segments - 1; o++) {
                    var c = n;
                    n++, t.push(x, a, c), a = c
                }
                t.push(x, a, r)
            };
        return e.leftBottom && x(3, 4, 0), e.leftTop && x(2, 1, 5), e.rightTop && x(9, 6, 10), e.rightBottom && x(8, 11, 7), t
    },
    createData: function(e) {
        var t, n = e.requestRenderData();
        t = 0 + (+!!e.leftBottom + +!!e.leftTop + +!!e.rightTop), this.active, t += +!!e.rightBottom;
        var i = 12 + (e.segments - 1) * t;
        n.dataLength = i, n.resize(i, 18 + 3 * e.segments * t);
        var r = x.GetIndexBuffer(e);
        return n.chunk.setIndexBuffer(r), n
    },
    updateRenderData: function(e) {
        var t = e.spriteFrame;
        this.updateUVs(e);
        var n = e.renderData;
        n && t && (n.vertDirty && this.updateVertexData(e), n.updateRenderData && n.updateRenderData(e, t))
    },
    updateWorldVerts: function(e, t) {
        for (var n = e.renderData, x = t.vb, i = n.data, r = e.node.worldMatrix, a = n.floatStride, o = 0, c = i.length, u = 0; u < c; u++) {
            var f = i[u],
                l = f.x,
                d = f.y,
                h = r.m03 * l + r.m07 * d + r.m15;
            h = h ? 1 / h : 1, x[(o = u * a) + 0] = (r.m00 * l + r.m04 * d + r.m12) * h, x[o + 1] = (r.m01 * l + r.m05 * d + r.m13) * h, x[o + 2] = (r.m02 * l + r.m06 * d + r.m14) * h
        }
    },
    fillBuffers: function(e) {
        if (null !== e) {
            var t = e.renderData,
                n = t.chunk;
            (e.node.hasChangedFlags || t.vertDirty) && (this.updateWorldVerts(e, n), t.vertDirty = !1), (e._flagChangedVersion !== e.node.flagChangedVersion || t.vertDirty) && (this.updateWorldVerts(e, n), t.vertDirty = !1, e._flagChangedVersion = e.node.flagChangedVersion), n.bufferId;
            for (var i = n.vertexOffset, r = n.meshBuffer, a = n.meshBuffer.iData, o = r.indexOffset, c = x.GetIndexBuffer(e), u = 0; u < t.indexCount; u++) a[o++] = i + c[u];
            r.indexOffset += t.indexCount
        }
    },
    updateVertexData: function(e) {
        var t = e.renderData;
        if (t) {
            var n = e.node._uiProps.uiTransformComp,
                x = t.data,
                i = n.width,
                r = n.height,
                a = n.anchorX * i,
                o = n.anchorY * r,
                c = 0 - a,
                u = i - a,
                f = r - o,
                l = 0 - o,
                d = c + e.radius,
                h = l + e.radius,
                b = f - e.radius,
                v = u - e.radius;
            x[0].x = c, x[0].y = e.leftBottom ? h : l, x[1].x = c, x[1].y = e.leftTop ? b : f, x[2].x = d, x[2].y = e.leftTop ? b : f, x[3].x = d, x[3].y = e.leftBottom ? h : l, x[4].x = d, x[4].y = l, x[5].x = d, x[5].y = f, x[6].x = v, x[6].y = f, x[7].x = v, x[7].y = l, x[8].x = v, x[8].y = e.rightBottom ? h : l, x[9].x = v, x[9].y = e.rightTop ? b : f, x[10].x = u, x[10].y = e.rightTop ? b : f, x[11].x = u, x[11].y = e.rightBottom ? h : l;
            var p = 12,
                m = function(t, n) {
                    for (var i = 1; i < e.segments; i++) {
                        var r = n * Math.PI / 180 - i / e.segments * .5 * Math.PI;
                        x[p].x = t.x + Math.cos(r) * e.radius, x[p].y = t.y + Math.sin(r) * e.radius, p++
                    }
                };
            e.leftBottom && m(x[3], 270), e.leftTop && m(x[2], 180), e.rightTop && m(x[9], 90), e.rightBottom && m(x[8], 0), t.vertDirty = !0
        }
    },
    updateUVs: function(e) {
        if (e.spriteFrame)
            for (var t = e.renderData, x = t.chunk.vb, i = e.spriteFrame.uv, r = i[0], a = i[1], o = i[2], c = i[5], u = Math.abs(n.ArqrU(o, r)), f = c - a, l = e.node._uiProps.uiTransformComp, d = t.data, h = l.width, b = l.height, v = l.anchorX * h, p = l.anchorY * b, m = 0; m < t.dataLength; m++) x[m * t.floatStride + 3] = r + (d[m].x + v) / h * u, x[m * t.floatStride + 4] = a + (d[m].y + p) / b * f
    },
    updateColor: function(e) {
        for (var t = e.renderData, n = t.chunk.vb, x = 5, i = e.color, r = i.r / 255, a = i.g / 255, o = i.b / 255, c = i.a / 255, u = 0; u < t.dataLength; u++, x += t.floatStride) n[x] = r, n[x + 1] = a, n[x + 2] = o, n[x + 3] = c
    }
});
void 0
