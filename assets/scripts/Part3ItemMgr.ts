// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './UIUtil';
import * as __m3 from './GameConfig';
import * as __m4 from './Part3Item';
import * as __m5 from './PolygonHitUtil';
import * as __m6 from './PinchZoomUtil';
import * as __m7 from './GameApp';
import * as __m8 from './SoundConfig';
import * as __m9 from './VibrateManager';
import * as __m10 from './platform-const';
import * as __m11 from './MultiTextureMgr';
import * as __m12 from './GameModel';
import * as __m13 from './AlbumModel';
import * as __m14 from './SpriteOutlineGlow';
import * as __m15 from './platform';
import * as __m16 from './TouchBlockManager';
import * as __m17 from './SceneItemConfig';
import * as __m18 from './Part2ItemMgr';
import * as __m19 from './content/HamsterHide';
import * as __m20 from './content/CoverShade';
let __exp_BUILD_FINGERPRINT, __exp_Part3ItemMgr;
export {
    __exp_BUILD_FINGERPRINT as BUILD_FINGERPRINT, __exp_Part3ItemMgr as Part3ItemMgr
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "BUILD_FINGERPRINT":
            __exp_BUILD_FINGERPRINT = v;
            break;
        case "Part3ItemMgr":
            __exp_Part3ItemMgr = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F;
void 0;
var G = __export("BUILD_FINGERPRINT", "94c2a9ee590e34f4fd47f5230c1b7695"),
    V = Math.round(72864 / 471),
    j = [{
        fill: 0xff4622,
        pts: [.378, .116, .408, .067, .41, .058, .416, .053, .431, .047, .435, .042, .463, .029, .497, .007, .51, .005, .505, .118, .512, .127, .55, .161, .55, .165, .573, .185, .586, .201, .588, .197, .584, .196, .569, .17, .569, .165, .584, .17, .594, .181, .599, .181, .62, .199, .65, .217, .65, .221, .673, .236, .692, .254, .696, .254, .696, .257, .728, .281, .728, .284, .762, .315, .815, .451, .832, .525, .796, .585, .758, .63, .739, .647, .662, .667, .471, .699, .471, .692, .478, .692, .48, .688, .486, .688, .488, .685, .62, .629, .641, .554, .641, .536, .614, .491, .603, .482, .594, .467, .58, .457, .524, .447, .444, .482, .439, .478, .433, .428, .418, .428, .365, .44, .327, .458, .299, .507, .289, .547, .289, .569, .306, .605, .34, .645, .401, .696, .365, .688, .251, .649, .248, .645, .217, .634, .17, .609, .14, .533, .136, .487, .153, .431, .178, .368, .255, .281, .238, .214, .248, .214, .251, .217, .297, .234, .331, .259, .344, .264, .355, .275, .361, .275, .342, .179]
    }, {
        fill: 0,
        pts: [.306, .975, .304, .986, .299, .987, .2, .987, .185, .904, .17, .902, .161, .989, .117, .989, .125, .864, .142, .717, .223, .719, .255, .946, .259, .928, .268, .717, .289, .714, .323, .716, .34, .81, .355, .721, .414, .721, .414, .803, .423, .987, .408, .991, .38, .989, .367, .888, .361, .911, .355, .986, .325, .986, .31, .888, .306, .908]
    }, {
        fill: 0,
        pts: [.862, .87, .87, .875, .873, .906, .873, .957, .868, .989, .817, .989, .817, .9, .815, .891, .805, .889, .807, .987, .758, .993, .754, .893, .754, .775, .758, .721, .837, .717, .86, .723, .87, .73, .875, .743, .875, .806, .87, .837, .866, .851, .847, .859, .849, .864]
    }, {
        fill: 0,
        pts: [.11, .859, .119, .866, .117, .949, .11, .987, .015, .987, .006, .94, .002, .877, .002, .772, .011, .719, .028, .716, .083, .716, .115, .719, .121, .79, .119, .833, .085, .835, .072, .832, .072, .806, .066, .777, .049, .781, .049, .859, .057, .913, .074, .911, .07, .859]
    }, {
        fill: 0,
        pts: [.516, .913, .484, .915, .482, .987, .431, .987, .431, .719, .507, .717, .531, .726, .548, .746, .548, .83, .544, .875, .531, .904, .522, .913]
    }, {
        fill: 0,
        pts: [.998, .719, .996, .764, .941, .763, .938, .781, .943, .804, .998, .804, .989, .859, .945, .861, .947, .922, .96, .926, .994, .926, .992, .986, .989, .991, .892, .991, .883, .889, .881, .719]
    }, {
        fill: 0,
        pts: [.554, .822, .55, .719, .584, .716, .639, .716, .675, .719, .673, .768, .618, .766, .616, .77, .616, .806, .665, .806, .66, .862, .62, .864, .62, .987, .556, .987]
    }, {
        fill: 0,
        pts: [.741, .989, .682, .991, .684, .888, .677, .77, .679, .716, .741, .717]
    }, {
        fill: 0xffffff,
        pts: [.499, .842, .495, .77, .473, .77, .48, .862, .499, .861]
    }, {
        fill: 0xffffff,
        pts: [.824, .797, .824, .768, .803, .768, .805, .842, .82, .844, .822, .841]
    }, {
        fill: 0xffffff,
        pts: [.18, .777, .176, .846, .193, .846, .195, .841, .189, .797, .185, .777, .183, .774]
    }];
__export("Part3ItemMgr", function() {
    var e = {
        qMfbz: function(e, t) {
            return e / t
        },
        fEaPL: function(e, t) {
            return e != t
        }
    };

    function x() {
        this._tItems = [], this._gameLayer = void 0, this._tData = null, this._pinchZoomHandle = null, this._ndImgBg = null, this._showAllScrollView = null, this._showAllScrollViewEnabled = !0, this._levelPrefabs = new Map, this._levelRenderAssets = new Set, this._retiredLevelPrefabs = [], this._retiredLevelRenderAssets = [], this._prefabLoadVersion = 0, this.nTotalNum = 0, this.bCanTouch = !0, this.ndContent = null, this.objHint = null, this._photoHints = new Set, this._nCurPartCount = 2
    }
    x.paintLayoutPanel = function() {
        var t, n, i, a = null == (t = __m1.director.getScene()) ? void 0 : t.getComponentInChildren(__m1.Canvas);
        if (a) {
            var c = a.node;
            if (x._panelNode && x._panelNode.isValid && x._panelNode.parent === c) x._panelNode.active = !0;
            else {
                var u = V + 14,
                    f = new __m1.Node("LayoutPanel");
                f.layer = c.layer, f.parent = c, f.addComponent(__m1.UITransform).setContentSize(146, u);
                var d = f.addComponent(__m1.UIOpacity);
                d.opacity = 0;
                var h = f.addComponent(__m1.Graphics);
                x._paintPanel(h, 146, u);
                var v = null != (n = null == (i = c.getComponent(__m1.UITransform)) ? void 0 : i.contentSize) ? n : __m1.view.getVisibleSize();
                f.setPosition(e.qMfbz(v.width, 2) - 18 - 73, v.height / 2 - 18 - u / 2), __m1.tween(d).to(.3, {
                    opacity: 255
                }).start(), x._panelNode = f
            }
        }
    }, x._paintPanel = function(e, t, n) {
        var x = -t / 2,
            i = -n / 2;
        e.fillColor = new __m1.Color(255, 255, 255, 255), e.roundRect(x, i, t, n, 14), e.fill();
        for (var r = 0; r < j.length; r++) {
            var a = j[r];
            e.fillColor = new __m1.Color(a.fill >> 16 & 255, a.fill >> 8 & 255, 255 & a.fill, 255);
            for (var o = 0; o < a.pts.length; o += 2) {
                var c = x + 7 + 132 * a.pts[o],
                    u = i + n - 7 - a.pts[o + 1] * V;
                0 === o ? e.moveTo(c, u) : e.lineTo(c, u)
            }
            e.close(), e.fill()
        }
    };
    var H = x.prototype;
    return H.updateScrollAxes = function(e, t) {
        if (null != e && e.isValid) {
            var n = __m12.gameModel.getCurLevel() > 2 || t > 1.0001;
            e.horizontal = n, e.vertical = n
        }
    }, H.init = function(e) {
        var t, n = this;
        this._gameLayer = e, null == (t = this._pinchZoomHandle) || null == t.destroy || t.destroy();
        var x = __m2.uiUtil.getNode(this._gameLayer.node, "ndPart3"),
            f = __m2.uiUtil.getNode(x, "imgBg"),
            l = x.getComponent(__m1.ScrollView),
            d = !(null == l || !l.enabled);
        d && (l.enabled = !1);
        var h = f.getComponent(__m1.UITransform),
            b = h.contentSize;
        var p = new __m1.Node("part3ScrollContent@" + __m18.PACKAGE_BRAND + ":" + G),
            m = p.addComponent(__m1.UITransform);
        m.setContentSize(b), m.setAnchorPoint(h.anchorPoint);
        var g = f.getSiblingIndex();
        p.parent = x, p.setPosition(__m1.Vec3.ZERO), p.setSiblingIndex(g), f.parent = p, f.setPosition(__m1.Vec3.ZERO), this._ndImgBg = f, l && (l.content = p, d && (l.enabled = !0), this.ndContent = p, this.updateScrollAxes(l, 1));
        var y = null,
            _ = 0,
            k = 0,
            A = !1,
            P = function() {
                y = null, A = !1
            };
        __m2.uiUtil.addTouchEvent(p, "imgBg", function(e, t) {
            var x, i;
            if (n.bCanTouch && !1 !== (null == n._gameLayer.canInteractWithBoard ? void 0 : n._gameLayer.canInteractWithBoard())) {
                var r, a, o = null == (x = t.touch) ? void 0 : x.getID();
                if (e == __m1.NodeEventType.TOUCH_START) {
                    if (null == o) return;
                    var c, f = n._pinchZoomHandle;
                    return f && !f.hasTouch(o) ? void P() : (null != y && y != o && null != f && f.hasTouch(y) ? y != o && (A = !0) : (y = o, _ = t.getLocationX(), k = t.getLocationY(), A = !1), void((null != (c = null == f ? void 0 : f.getTouchCount()) ? c : 1) > 1 && (A = !0)))
                }
                if (e == __m1.NodeEventType.TOUCH_MOVE) return o == y && (Math.abs(t.getLocationX() - _) > 12 || Math.abs(t.getLocationY() - k) > 12) && (A = !0), void((null != (r = null == (a = n._pinchZoomHandle) ? void 0 : a.getTouchCount()) ? r : 1) > 1 && (A = !0));
                if (e != __m1.NodeEventType.TOUCH_CANCEL) {
                    if (e == __m1.NodeEventType.TOUCH_END && o == y) {
                        var l = !A && !(null != (i = n._pinchZoomHandle) && i.isPinching()) && 12 >= Math.abs(t.getLocationX() - _) && 12 >= Math.abs(t.getLocationY() - k);
                        if (P(), l) {
                            for (var d = n._tItems.length - 1; d >= 0; d--) {
                                var h = n._tItems[d];
                                if (h.eState !== __m3.EItemState.Fly && !h.node.bShaking) {
                                    if (h.ndTouch && __m5.PolygonHitUtil.isTouchInsidePolygon(h.ndTouch, t)) {
                                        n.changeHintState(!1), h.fly(), n.refreshPhotoHints();
                                        break
                                    }
                                    if (h.ndImg && __m5.PolygonHitUtil.isTouchInsidePolygon(h.ndImg, t)) {
                                        n.changeHintState(!1), h.fly(), n.refreshPhotoHints();
                                        break
                                    }
                                }
                            }
                            n.gameLayer.hidePlayHint()
                        }
                    }
                } else null != o && o != y || P()
            } else e != __m1.NodeEventType.TOUCH_END && e != __m1.NodeEventType.TOUCH_CANCEL || P()
        }), l && (l.cancelInnerEvents = !1), this._pinchZoomHandle = __m6.enablePinchZoom(p, {
            minScale: 1,
            maxScale: 2,
            onGestureCancel: P,
            nativeTouchSource: null == __m15.platform ? void 0 : __m15.platform.getApiObject(),
            onScaleChanged: function(e) {
                return n.updateScrollAxes(l, e)
            }
        }, f, l, x)
    }, H.startGame = function(e, n, x) {
        var u, f = this;
        this.objHint = null, this.bCanTouch = !0, null == (u = this._pinchZoomHandle) || u.reset(), n = n || 0;
        var l = __m2.uiUtil.getNode(this._gameLayer.node, "ndPart3").getComponent(__m1.ScrollView);
        if (null != l && l.content) {
            var d, h, b = l.content.getComponent(__m1.UITransform),
                p = null == (d = this._ndImgBg) ? void 0 : d.getComponent(__m1.UITransform);
            if (b && p) {
                b.setContentSize(p.contentSize)
            }
            var viewH = __m2.uiUtil.getNode(this._gameLayer.node, "ndPart3").getComponent(__m1.UITransform).height,
                pictureH = p ? p.height : viewH,
                hang = Math.max(0, viewH - pictureH);
            l.content.setPosition(new __m1.Vec3(n, -hang / 2, 0)), l.content.setScale(__m1.Vec3.ONE), null == (h = this._ndImgBg) || h.setScale(__m1.Vec3.ONE), this.updateScrollAxes(l, 1)
        }
        this._tData = __m13.albumModel.isPassed(__m12.gameModel.getCurLevel()) ? e.filter(function(e) {
            return e.kind !== __m17.ESceneItemKind.Photo
        }) : e, this.nTotalNum = this._tData.length, __m11.g_multiTextureMgr.reset();
        var fitY = function(e) {
            return e
        };
        if (this._tData.length) {
            var minY = this._tData[0].y,
                maxY = minY;
            for (var yi = 1; yi < this._tData.length; yi++) {
                var yy = this._tData[yi].y;
                yy < minY && (minY = yy), yy > maxY && (maxY = yy)
            }
            if (minY < -960 || maxY > 960) {
                var span = maxY - minY || 1;
                var cy = (minY + maxY) / 2;
                var s = Math.min(1, 420 / span);
                fitY = function(e) {
                    return -40 + (e - cy) * s
                }
            }
        }
        this._fitItemY = fitY;
        var y = ++this._prefabLoadVersion;
        this._levelPrefabs.size > 0 && this._retiredLevelPrefabs.push(this._levelPrefabs), this._levelRenderAssets.size > 0 && this._retiredLevelRenderAssets.push(this._levelRenderAssets);
        var w = this._levelPrefabs = new Map,
            T = this._levelRenderAssets = new Set,
            I = this._tData.length,
            A = 0;
        if (0 === I) return this.releaseRetiredLevelAssets(!0), void this._gameLayer.playTransition();
        for (var P = function(e) {
                var n = f._tData[e],
                    i = new __m1.Node;
                i.parent = f._ndImgBg;
                var r = i.addComponent(__m4.Part3Item);
                r.init(e, n, f), r.node.setPosition(n.x, f._fitItemY(n.y), 0), f._tItems.push(r), __m20.touch(f);
                var a = r.getPrefabPath(n.id);
                r.loadType(function(i, o) {
                    var c;
                    y === f._prefabLoadVersion && null != (c = f._gameLayer) && null != (c = c.node) && c.isValid && __m1.isValid(r.node, !0) ? (i && !w.has(a) && (i.addRef(), w.set(a, i)), i && r.ndImg ? (f.retainItemRenderAssets(r, T), function() {
                        var e;
                        if (++A === I && y === f._prefabLoadVersion) {
                            f.releaseRetiredLevelAssets(!0);
                            var n = f.refreshPhotoHints();
                            if (f._gameLayer.playTransition(), !n && 1 == __m12.gameModel.getCurLevel()) {
                                for (var x, i = null, r = __m0.createForOfIteratorHelperLoose(f._tItems); !(x = r()).done;) {
                                    var a = x.value;
                                    "101-3" == a.strID && (null == i || i.getSiblingIndex() < a.getSiblingIndex()) && (i = a)
                                }
                                null != (e = i) && e.ndImg && (i.bGuideAct = !0, __m14.SpriteOutlineGlow.glow(i.ndImg, 12, __m1.Color.YELLOW, 1), i.playFloat())
                            }
                        }
                    }()) : null == x || x(Object.assign(Error("[Part3ItemMgr] 关卡物品加载失败: " + a), {
                        itemId: n.id,
                        itemIndex: e,
                        cause: o
                    }))) : __m1.isValid(r.node, !0) && r.remove()
                })
            }, C = 0; C < I; C++) P(C)
    }, H.retainItemRenderAssets = function(n, x) {
        var i;
        if (null != n && e.fEaPL(null, i = n.node) && i.isValid)
            for (var r, a = __m0.createForOfIteratorHelperLoose(n.node.getComponentsInChildren(__m1.Sprite)); !(r = a()).done;) {
                var o = r.value,
                    c = o.spriteFrame;
                c && !x.has(c) && (c.addRef(), x.add(c));
                var u = o.customMaterial;
                u && !x.has(u) && (u.addRef(), x.add(u))
            }
    }, H.releasePrefabMap = function(e, t) {
        if (null != e && e.size) {
            var n = Array.from(e.values());
            e.clear();
            var x = function() {
                for (var e = 0; e < n.length; e++) n[e].decRef()
            };
            t ? __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, x) : x()
        }
    }, H.releaseAssetSet = function(e, t) {
        if (null != e && e.size) {
            var n = Array.from(e);
            e.clear();
            var x = function() {
                for (var e = 0; e < n.length; e++) n[e].decRef()
            };
            t ? __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, x) : x()
        }
    }, H.releaseRetiredLevelAssets = function(e) {
        for (var n, x = this._retiredLevelPrefabs.splice(0), i = this._retiredLevelRenderAssets.splice(0), r = __m0.createForOfIteratorHelperLoose(x); !(n = r()).done;) {
            var a = n.value;
            this.releasePrefabMap(a, e)
        }
        for (var o, c = __m0.createForOfIteratorHelperLoose(i); !(o = c()).done;) {
            var u = o.value;
            this.releaseAssetSet(u, e)
        }
    }, H.zoomByMouseWheel = function(e) {
        var t, n;
        return !(!Number.isFinite(e) || 0 === e) && null != (t = null == (n = this._pinchZoomHandle) ? void 0 : n.zoomBy(e > 0 ? .1 : -.1)) && t
    }, H.showAllAct = function(e) {
        var t, n = this,
            x = __m2.uiUtil.getNode(this._gameLayer.node, "ndPart3"),
            a = null == x ? void 0 : x.getComponent(__m1.ScrollView),
            o = null == a ? void 0 : a.content,
            u = null == o ? void 0 : o.getComponent(__m1.UITransform),
            f = null == x ? void 0 : x.getComponent(__m1.UITransform);
        if (a && o && u && f) {
            null != (t = this._showAllScrollView) && null != (t = t.node) && t.isValid && (this._showAllScrollView.enabled = this._showAllScrollViewEnabled), this._showAllScrollView = null, __m1.Tween.stopAllByTarget(o), a.stopAutoScroll();
            var l = (u.width * Math.abs(o.scale.x) - f.width) / 2 - 10;
            if (l < 100) null == e || e();
            else {
                var d = o.position,
                    v = d.y,
                    p = d.z;
                this._showAllScrollView = a, this._showAllScrollViewEnabled = a.enabled, a.enabled = !1, __m1.tween(o).to(.8, {
                    position: new __m1.Vec3(l, v, p)
                }, {
                    easing: "sineInOut"
                }).delay(.1).to(1.6, {
                    position: new __m1.Vec3(-l, v, p)
                }, {
                    easing: "sineInOut"
                }).delay(.1).to(.8, {
                    position: new __m1.Vec3(0, v, p)
                }, {
                    easing: "sineInOut"
                }).call(function() {
                    n._showAllScrollView === a && (a.enabled = n._showAllScrollViewEnabled, n._showAllScrollView = null), null == e || e()
                }).start()
            }
        } else null == e || e()
    }, H.hideItemHint = function(e) {
        __m1.isValid(e, !0) && __m1.isValid(e.node, !0) && __m1.isValid(e.ndImg, !0) && e.changeHintState(!1)
    }, H.refreshPhotoHints = function() {
        for (var e = new Set, n = this._tItems.length - 1; n >= 0; n--) {
            var x = this._tItems[n];
            x.isSpecial && x.itemKind === __m17.ESceneItemKind.Photo && x.ndImg && x.eState === __m3.EItemState.Normal && (this.isCovered(x, x.getRect(), x.getSiblingIndex()) || e.add(x))
        }
        for (var i = 0, r = Array.from(this._photoHints); i < r.length; i++) {
            var a = r[i];
            e.has(a) || (this.hideItemHint(a), this.objHint === a && (this.objHint = null))
        }
        if (e.size > 0) {
            this.objHint && !this._photoHints.has(this.objHint) && this.hideItemHint(this.objHint);
            for (var o, c = __m0.createForOfIteratorHelperLoose(this._tItems); !(o = c()).done;) {
                var u = o.value;
                !u.isSpecial && u.bGuideAct && (u.bGuideAct = !1, this.hideItemHint(u))
            }
            for (var f = 0, l = Array.from(e); f < l.length; f++) {
                var d = l[f];
                this._photoHints.has(d) || d.changeHintState(!0)
            }
            this.objHint = e.values().next().value, this._gameLayer.nHintTime = 0
        }
        return this._photoHints = e, e.size > 0
    }, H.changeHintState = function(e) {
        var t = this.objHint;
        this.objHint = null, !e && this._gameLayer && (this._gameLayer.nHintTime = 0);
        var n = new Set(this._photoHints);
        t && n.add(t), this._photoHints.clear();
        for (var x = 0, i = Array.from(n); x < i.length; x++) {
            var r = i[x];
            this.hideItemHint(r)
        }
        if (e && !this.refreshPhotoHints()) {
            var a = this._gameLayer.getHintType();
            if (a.length > 0)
                for (var o = 0; o < a.length; o++) {
                    for (var c = a[o], u = !1, f = this._tItems.length - 1; f >= 0; f--) {
                        var l = this._tItems[f];
                        if (!l.isSpecial && l.ndImg && l.nType == c && (null == this.objHint && (this.objHint = l), !!(this._gameLayer && this._gameLayer._levelConfig && this._gameLayer._levelConfig.exact) || 0 == this.isCovered(l, l.getRect(), l.getSiblingIndex()))) {
                            this.objHint = l, u = !0;
                            break
                        }
                    }
                    if (u) break
                }
            this.objHint && this.objHint.changeHintState(!0)
        }
    }, H.hasPendingSpecialItems = function() {
        return this._tItems.some(function(e) {
            return e.isSpecial
        })
    }, H.checkFly = function(e) {
        var t, n, x = this;
        if (e.eState !== __m3.EItemState.Normal || !this._tItems.includes(e)) return !1;
        __m19.tapped(this.gameLayer);
        // exact 关贴图按整图挖空，凸包会把缺口补满导致「露着却点不着」；改成点到谁的轮廓就拿谁
        var exactBoard = !!(this._gameLayer && this._gameLayer._levelConfig && this._gameLayer._levelConfig.exact);
        if (__m9.VibrateManager.getInstance().play(__m10.VibrateType.SHORT), !exactBoard && this.isCovered(e, e.getRect(), e.getSiblingIndex())) {
            if (__m7.GameApp.audio.playEffect(__m8.Sound.clickError), __m2.uiUtil.playShake(e.node, null), this._gameLayer.bFirstTouchCover) {
                this._gameLayer.bFirstTouchCover = !1, __m7.GameApp.storage.set("FirstTouchCover", "false");
                var i = __m2.uiUtil.setNodeVisible(this._gameLayer.node, "ndHint2", !0),
                    a = e.node.worldPosition.clone().add3f(-50, 70, 0),
                    o = __m1.view.getVisibleSize(),
                    c = i.getComponent(__m1.UITransform);
                a.x < c.width ? (a.x = c.width, i.getChildByName("imgbg").setScale(1, -1)) : a.x > o.width - c.width ? (a.x = o.width - c.width, i.getChildByName("imgbg").setScale(-1, -1)) : i.getChildByName("imgbg").setScale(-1, -1), __m1.tween(i).delay(.01).set({
                    worldPosition: a
                }).start();
                var u = i.getComponent(__m1.UIOpacity) || i.addComponent(__m1.UIOpacity);
                __m1.tween(u).set({
                    opacity: 0
                }).to(.2, {
                    opacity: 255
                }).delay(1).to(.2, {
                    opacity: 0
                }).call(function() {
                    i.active = !1
                }).start()
            }
            return !1
        }
        if (e.isSpecial && e.itemKind === __m17.ESceneItemKind.Hamster) return e.eState = __m3.EItemState.Fly, __m19.found(e, this), !0;
        if (e.isSpecial) return e.eState = __m3.EItemState.Fly, this.refreshPhotoHints(), e.itemKind === __m17.ESceneItemKind.Photo && this._gameLayer.showPhotoAcquisition ? this._gameLayer.showPhotoAcquisition(function(t) {
            (void 0 === t && (t = !0), t) ? (x.delItem(e), e.node.active = !1, e.remove(), x._gameLayer.trackZsLevelProgress(), x._gameLayer.checkGameWin()) : (e.eState = __m3.EItemState.Normal, x.refreshPhotoHints())
        }, e.ndImg) : (this.delItem(e), e.node.active = !1, e.remove(), null == (t = (n = __m17.getSceneItemDefinition(e.itemKind)).onCollect) || t.call(n, e.strID), this._gameLayer.trackZsLevelProgress(), this._gameLayer.checkGameWin()), !0;
        var f = this._gameLayer.checkPart3Fly(e);
        return 2 == f.nFlyPos ? __m7.GameApp.audio.playEffect(__m8.Sound.clickRight2) : 1 == f.nFlyPos && __m7.GameApp.audio.playEffect(__m8.Sound.clickRight1), f.nFlyPos > 0
    }, H.flyToPart1 = function(e, t, n) {
        this.delItem(e), e.flyToPart1(t, n)
    }, H.flyToPart2 = function(e, t, n) {
        this.delItem(e), e.flyToPart2(t, n)
    }, H.existFly = function() {
        for (var e = 0; e < this._tItems.length; e++)
            if (this._tItems[e].eState == __m3.EItemState.Fly) return !0;
        return !1
    }, H.delItem = function(e) {
        e && this.objHint === e && this.changeHintState(!1);
        for (var t = 0; t < this._tItems.length; t++)
            if (this._tItems[t] == e) {
                this._tItems.splice(t, 1);
                break
            } __m20.touch(this), this.refreshPhotoHints(), 0 == this._tItems.length && __m16.touchBlockManager.openBlock()
    }, H.isCovered = function(e, t, n) {
        for (var x = [], i = 0; i < this._tItems.length; i++) {
            var r = this._tItems[i];
            r != e && r.eState != __m3.EItemState.Fly && (r.getSiblingIndex() < n || r.ndImg && e.ndImg && t.intersects(r.getRect()) && __m5.PolygonHitUtil.isPolygonContact(e.ndImg, r.ndImg, .01) && x.push(r.ndImg))
        }
        return !!(x.length > 0 && __m5.PolygonHitUtil.getContactOverlapPercent(e.ndImg, x) >= .045)
    }, H.clear = function() {
        var e;
        ++this._prefabLoadVersion, this.changeHintState(!1), null == (e = this._pinchZoomHandle) || e.reset();
        for (var n, x = __m0.createForOfIteratorHelperLoose(this._gameLayer.node.getComponentsInChildren(__m4.Part3Item)); !(n = x()).done;) {
            var i = n.value;
            i.part3ItemMgr === this && __m1.isValid(i.node, !0) && i.remove()
        }
        this._tItems = [], this._tData = [], this._nCurPartCount = 2
    }, H.destroy = function() {
        var e;
        ++this._prefabLoadVersion, this.changeHintState(!1), null == (e = this._pinchZoomHandle) || e.destroy(), this._pinchZoomHandle = null, this.releasePrefabMap(this._levelPrefabs, !0), this._levelPrefabs = new Map, this.releaseAssetSet(this._levelRenderAssets, !0), this._levelRenderAssets = new Set, this.releaseRetiredLevelAssets(!0)
    }, __m0.createClass(x, [{
        key: "partCount",
        get: function() {
            return this._nCurPartCount
        }
    }, {
        key: "gameLayer",
        get: function() {
            return this._gameLayer
        }
    }, {
        key: "tItems",
        get: function() {
            return this._tItems
        }
    }, {
        key: "initialItemCount",
        get: function() {
            var e, t;
            return null != (e = null == (t = this._tData) ? void 0 : t.length) ? e : 0
        }
    }, {
        key: "visualRoot",
        get: function() {
            return this._ndImgBg
        }
    }]), x
}())._panelNode = null, void 0
