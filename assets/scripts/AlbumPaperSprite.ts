// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_AlbumPaperSprite;
export {
    __exp_AlbumPaperSprite as AlbumPaperSprite
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AlbumPaperSprite":
            __exp_AlbumPaperSprite = v;
            break;
    }
    return v;
}
var t, n, x, i;
void 0;
for (var r, a = __m1._decorator.ccclass, o = [], c = 0; c < 12; c++)
    for (var u = 0; u < 32; u++) {
        var f = 33 * c + u;
        o.push(f, f + 1, f + 32 + 1, f + 1, f + 32 + 2, f + 32 + 1)
    }
var l = {
    createData: function(e) {
        var t = e.requestRenderData();
        return t.dataLength = 429, t.resize(t.dataLength, o.length), t.chunk.setIndexBuffer(o), t
    },
    updateRenderData: function(e) {
        e.spriteFrame && e.renderData && (this.updateUVs(e), e.renderData.updateRenderData(e, e.spriteFrame))
    },
    updateUVs: function(e) {
        var t = e.renderData;
        if (t && e.spriteFrame)
            for (var n = e.spriteFrame.uv, x = t.chunk.vb, i = 0; i <= 12; i++)
                for (var r = 0; r <= 32; r++) {
                    var a = r / 32,
                        o = i / 12,
                        c = (33 * i + r) * t.floatStride;
                    x[c] = a, x[c + 1] = o, x[c + 2] = 0, x[c + 3] = (n[0] + (n[2] - n[0]) * a) * (1 - o) + (n[4] + (n[6] - n[4]) * a) * o, x[c + 4] = (n[1] + (n[3] - n[1]) * a) * (1 - o) + (n[5] + (n[7] - n[5]) * a) * o
                }
    },
    updateColor: function(e) {
        var t = e.renderData;
        if (t)
            for (var n = e.color, x = 0; x < t.vertexCount; x++) {
                var i = x * t.floatStride + 5;
                t.chunk.vb.set([n.r / 255, n.g / 255, n.b / 255, n.a / 255], i)
            }
    },
    fillBuffers: function(e) {
        for (var t = e.renderData.chunk, n = t.meshBuffer, x = n.indexOffset, i = 0; i < o.length; i++) {
            var r = o[i];
            n.iData[x++] = t.vertexOffset + r
        }
        n.indexOffset = x
    }
};
__export("AlbumPaperSprite", a("AlbumPaperSprite")(r = function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x._flushAssembler = function() {
        this._assembler !== l && (this.destroyRenderData(), this._assembler = l), this.renderData || (l.createData(this).material = this.getRenderMaterial(0), this.markForUpdateRenderData(), l.updateColor(this))
    }, x._render = function(e) {
        e.commitComp(this, this.renderData, this.spriteFrame, l, this.node)
    }, n
}(__m1.Sprite)) || r), void 0
