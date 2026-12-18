// @ts-nocheck
import * as __m0 from 'cc';
let __exp_requestMultiRenderData, __exp_MULTI_VERTEX_FORMAT, __exp_MULTI_TEXTURE_INDEX_OFFSET, __exp_default;
export {
    __exp_requestMultiRenderData as requestMultiRenderData, __exp_MULTI_VERTEX_FORMAT as MULTI_VERTEX_FORMAT, __exp_MULTI_TEXTURE_INDEX_OFFSET as MULTI_TEXTURE_INDEX_OFFSET, __exp_default as
    default
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "requestMultiRenderData":
            __exp_requestMultiRenderData = v;
            break;
        case "MULTI_VERTEX_FORMAT":
            __exp_MULTI_VERTEX_FORMAT = v;
            break;
        case "MULTI_TEXTURE_INDEX_OFFSET":
            __exp_MULTI_TEXTURE_INDEX_OFFSET = v;
            break;
        case "default":
            __exp_default = v;
            break;
    }
    return v;
}
var t, n, x, i;
__export("requestMultiRenderData", function(e, t) {
    void 0 === t && (t = 0);
    var n = __m0.RenderData.add(r);
    return n.initRenderDrawInfo(e, t), e.setRenderData ? e.setRenderData(n) : e._renderData = n, n
}), void 0;
var r = __export("MULTI_VERTEX_FORMAT", [new __m0.gfx.Attribute(__m0.gfx.AttributeName.ATTR_POSITION, __m0.gfx.Format.RGB32F), new __m0.gfx.Attribute(__m0.gfx.AttributeName.ATTR_TEX_COORD, __m0.gfx.Format.RG32F), new __m0.gfx.Attribute(__m0.gfx.AttributeName.ATTR_COLOR, __m0.gfx.Format.RGBA32F), new __m0.gfx.Attribute("a_texture_idx", __m0.gfx.Format.R32F)]),
    a = __export("MULTI_TEXTURE_INDEX_OFFSET", 9);
__export("default", function() {
    function e(e) {
        this._spriteAssembler = void 0, this._spriteAssembler = __m0.Sprite.Assembler.getAssembler(e)
    }
    var t = e.prototype;
    return t.createData = function(e) {
        return this._spriteAssembler.createData(e)
    }, t.updateRenderData = function(e) {
        var t, n = this.isBarFilled(e),
            x = !(null == (t = e.renderData) || !t.vertDirty);
        this._spriteAssembler.updateRenderData(e), n && x ? this.updateBarFilledUVs(e) : this.isSimple(e) && this.writeSimpleUVs(e);
        var i = e.refreshMultiTextureMaterial;
        i && i.call(e), this.updateTextureIdx(e)
    }, t.updateUVs = function(e) {
        this.isSimple(e) ? this.writeSimpleUVs(e) : this.isBarFilled(e) ? this.updateBarFilledUVs(e) : this._spriteAssembler.updateUVs && this._spriteAssembler.updateUVs(e), this.updateTextureIdx(e)
    }, t.updateColor = function(e) {
        this._spriteAssembler.updateColor && this._spriteAssembler.updateColor(e)
    }, t.fillBuffers = function(e, t) {
        this._spriteAssembler.fillBuffers(e, t)
    }, t.updateTextureIdx = function(e) {
        var t = e.renderData;
        if (t && t.chunk)
            for (var n = t.chunk.vb, x = t.floatStride, i = t.vertexCount, r = 0; r < i; r++) n[r * x + a] = e.textureIdx
    }, t.isSimple = function(e) {
        return e.type === __m0.Sprite.Type.SIMPLE
    }, t.isBarFilled = function(e) {
        return e.type === __m0.Sprite.Type.FILLED && e.fillType !== __m0.Sprite.FillType.RADIAL
    }, t.writeSimpleUVs = function(e) {
        var t = e.spriteFrame,
            n = e.renderData;
        if (t && n && n.chunk)
            for (var x = t.uv, i = n.chunk.vb, r = n.floatStride, a = 0; a < 4; a++) {
                var o = a * r + 3;
                i[o] = x[2 * a], i[o + 1] = x[2 * a + 1]
            }
    }, t.writeBarFilledUVs = function(e) {
        var t = e.renderData,
            n = e.spriteFrame;
        if (t && t.chunk && n) {
            var i = n.uv,
                r = t.chunk.vb,
                a = t.floatStride,
                o = this.getBarFillRange(e),
                c = o[0],
                u = o[1],
                f = Array(8);
            e.fillType === __m0.Sprite.FillType.HORIZONTAL ? (f[0] = i[0] + (i[2] - i[0]) * c, f[1] = i[1] + (i[3] - i[1]) * c, f[2] = i[0] + (i[2] - i[0]) * u, f[3] = i[1] + (i[3] - i[1]) * u, f[4] = i[4] + (i[6] - i[4]) * c, f[5] = i[5] + (i[7] - i[5]) * c, f[6] = i[4] + (i[6] - i[4]) * u, f[7] = i[5] + (i[7] - i[5]) * u) : (f[0] = i[0] + (i[4] - i[0]) * c, f[1] = i[1] + (i[5] - i[1]) * c, f[2] = i[2] + (i[6] - i[2]) * c, f[3] = i[3] + (i[7] - i[3]) * c, f[4] = i[0] + (i[4] - i[0]) * u, f[5] = i[1] + (i[5] - i[1]) * u, f[6] = i[2] + (i[6] - i[2]) * u, f[7] = i[3] + (i[7] - i[3]) * u);
            for (var l = 0; l < 4; l++) {
                var d = l * a + 3;
                r[d] = f[2 * l], r[d + 1] = f[2 * l + 1]
            }
        }
    }, t.updateBarFilledUVs = function(e) {
        this.writeBarFilledUVs(e)
    }, t.getBarFillRange = function(e) {
        var t = e.fillStart,
            n = e.fillRange;
        return n < 0 && (t += n, n = -n), n = t + n, t = Math.min(1, Math.max(0, t)), n = Math.min(1, Math.max(0, n)), n = Math.max(0, n - t), [t, Math.min(1, t + n)]
    }, e
}()), void 0
