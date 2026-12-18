// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './GameApp';
let __exp_TouchBlockManager, __exp_touchBlockManager;
export {
    __exp_TouchBlockManager as TouchBlockManager, __exp_touchBlockManager as touchBlockManager
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TouchBlockManager":
            __exp_TouchBlockManager = v;
            break;
        case "touchBlockManager":
            __exp_touchBlockManager = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
void 0;
var c = __export("TouchBlockManager", function() {
    function e() {
        this.blockNode = null, this.legacyBlocked = !1, this.blockOwners = new Set
    }
    e.getInstance = function() {
        return null == this._instance && (this._instance = new e), this._instance
    };
    var t = e.prototype;
    return t.openBlock = function() {
        this.legacyBlocked = !0, this.refreshBlock()
    }, t.acquireBlock = function(e) {
        var t = this,
            n = {};
        this.blockOwners.add(n), this.refreshBlock();
        var x = e ? __m1.GameApp.Layer.beginWait(e) : null;
        return function() {
            if (t.blockOwners.delete(n)) try {
                null == x || x()
            } finally {
                t.refreshBlock()
            }
        }
    }, t.refreshBlock = function() {
        if (this.legacyBlocked || 0 !== this.blockOwners.size) {
            var e, t = this.getOrCreateBlockNode();
            null != t && (t.active = !0, t.setSiblingIndex(t.parent.children.length - 1))
        } else null != (e = this.blockNode) && e.isValid && (this.blockNode.active = !1)
    }, t.closeBlock = function() {
        this.legacyBlocked = !1, this.refreshBlock()
    }, t.getOrCreateBlockNode = function() {
        var e = __m1.GameApp.Layer.Top;
        if (null == e || !e.isValid) return console.warn("TouchBlockManager 打开点击屏蔽失败，GameApp.Layer.Top 无效。"), null;
        if (null != this.blockNode && this.blockNode.isValid) return this.blockNode.parent !== e && (this.blockNode.parent = e), this.blockNode;
        var t = new __m0.Node("touch_block_manager_node");
        t.layer = __m0.Layers.Enum.UI_2D, t.active = !1, t.parent = e;
        var c = t.addComponent(__m0.UITransform);
        c.width = 9999, c.height = 9999;
        var u = t.addComponent(__m0.Widget);
        return u.isAlignLeft = !0, u.isAlignRight = !0, u.isAlignTop = !0, u.isAlignBottom = !0, u.left = 0, u.right = 0, u.top = 0, u.bottom = 0, u.alignMode = 2, u.enabled = !0, t.addComponent(__m0.BlockInputEvents), this.blockNode = t, this.blockNode
    }, e
}());
c._instance = null, __export("touchBlockManager", c.getInstance()), void 0
