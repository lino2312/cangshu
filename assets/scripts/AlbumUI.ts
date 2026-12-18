// @ts-nocheck
import * as __m0 from 'cc';
let __exp_albumNode, __exp_albumText, __exp_ALBUM_TEXT;
export {
    __exp_albumNode as albumNode, __exp_albumText as albumText, __exp_ALBUM_TEXT as ALBUM_TEXT
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "albumNode":
            __exp_albumNode = v;
            break;
        case "albumText":
            __exp_albumText = v;
            break;
        case "ALBUM_TEXT":
            __exp_ALBUM_TEXT = v;
            break;
    }
    return v;
}
var t, n, x, i, r;
__export({
    albumNode: o,
    albumText: function(e, t, n, x, i, c, u, f, l) {
        void 0 === c && (c = 0), void 0 === u && (u = 0), void 0 === f && (f = 26), void 0 === l && (l = a);
        var d = o(e, t, x, i, c, u).addComponent(__m0.Label);
        return d.string = n, d.fontSize = f, d.lineHeight = f + 8, d.color = l, d.horizontalAlign = __m0.Label.HorizontalAlign.CENTER, d.verticalAlign = __m0.Label.VerticalAlign.CENTER, d.overflow = __m0.Label.Overflow.SHRINK, d
    }
}), void 0;
var a = __export("ALBUM_TEXT", new __m0.Color(91, 65, 46));

function o(e, t, n, r, a, o) {
    void 0 === a && (a = 0), void 0 === o && (o = 0);
    var c = new __m0.Node(t);
    return c.layer = e.layer, c.addComponent(__m0.UITransform).setContentSize(n, r), c.parent = e, c.setPosition(a, o), c
}
void 0
