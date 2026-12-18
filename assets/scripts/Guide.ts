// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './UIUtil';
let __exp_Guide;
export {
    __exp_Guide as Guide
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Guide":
            __exp_Guide = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k;
var T, I, A, P, C, L, E, M, O, N = {
    TvcET: function(e, t) {
        return e * t
    }
};
void 0;
var R = __m1._decorator.ccclass,
    D = __m1._decorator.property,
    B = "guideConfig";
__export("Guide", (T = R("Guide"), I = D({
    tooltip: "引导物品显示区域的中心位置",
    displayName: "显示中心位置",
    type: __m1.Vec2
}), A = D({
    tooltip: "引导物品显示区域的半径大小",
    displayName: "显示半径大小",
    type: __m1.CCInteger
}), P = D({
    tooltip: "引导物品显示区域的箭头偏移位置",
    displayName: "箭头偏移位置",
    type: __m1.Vec2
}), T((L = __m0.applyDecoratedDescriptor((C = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "defaultFeather", L, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "tCenterPos", E, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "nRadius", M, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "tArrowOffset", O, __m0.assertThisInitialized(t)), t._ndOverlay = null, t._ndBg = null, t._bVisible = !1, t._ndTouch = null, t._bgTransform = null, t._initialized = !1, t._shapeValues = [], t._activeShapes = [], t._configValue = new __m1.Vec4(0, 1, .00390625, 0), t._boundsValue = new __m1.Vec4(0, 0, 1, 1), t._shapeDataPixels = new Uint8Array(1024), t._shapeDataTexture = null, t._expandState = {
            value: 0
        }, t._originalHitTest = null, t._hitWorldPoint = new __m1.Vec3, t._hitLocalPoint = new __m1.Vec3, t.bInGuide = !1, t
    }
    __m0.inheritsLoose(t, e);
    var o = t.prototype;
    return o.onLoad = function() {
        this.init()
    }, o.init = function() {
        if (!this._initialized) {
            var e = __m2.uiUtil.getNode(this.node, "OverlayNode", !1),
                t = (null == e ? void 0 : e.getChildByName("TouchNode")) || __m2.uiUtil.getNode(this.node, "TouchNode", !1),
                n = (null == e ? void 0 : e.getChildByName("spbg")) || null,
                x = (null == n ? void 0 : n.getComponent(__m1.UITransform)) || null;
            if (e && t && n && x) {
                this._ndOverlay = e, this._ndTouch = t, this._ndBg = n, this._bgTransform = x, this._initialized = !0;
                for (var i = 0; i < 8; i++) this._shapeValues.push(new __m1.Vec4);
                this._shapeDataTexture = new __m1.Texture2D, this._shapeDataTexture.reset({
                    width: 256,
                    height: 1,
                    format: __m1.Texture2D.PixelFormat.RGBA8888
                }), this._shapeDataTexture.setFilters(__m1.Texture2D.Filter.NEAREST, __m1.Texture2D.Filter.NEAREST), this._shapeDataTexture.uploadData(this._shapeDataPixels), this._prepareOverlay(), this._installShapeHitTest(), this._applyShapes([]), this._ndOverlay.active = !1
            } else console.error("Guide initialization failed: overlay nodes are incomplete")
        }
    }, o.show = function(e) {
        e ? this.showTargets([e]) : this._ensureInitialized() && (this._bVisible = !0, this.node.active = !0, this._ndTouch.active = !0, this._ndOverlay.active = !1, this._prepareOverlay(), this._applyShapes([]))
    }, o.showHoles = function(e, t) {
        var n = this;
        if (void 0 === t && (t = !1), this._activateOverlay()) {
            if (this.bInGuide = !0, this._stopExpandAnimation(), t) {
                var x = {
                    center: new __m1.Vec3(this.tCenterPos.x, this.tCenterPos.y, 0),
                    radius: this.nRadius,
                    feather: 80
                };
                e.push(x)
            }
            var i = (e || []).filter(function(e) {
                return !!e && e.radius > 0
            }).map(function(e) {
                var t;
                return {
                    type: "circle",
                    center: e.center.clone(),
                    radius: Math.max(0, e.radius),
                    feather: Math.max(0, null != (t = e.feather) ? t : n.defaultFeather)
                }
            });
            this._applyShapes(i), this.playArrowAct(i)
        }
    }, o.setHoles = function(e) {
        var t = this;
        if (this._ensureInitialized()) {
            this._stopExpandAnimation();
            var n = (e || []).filter(function(e) {
                return !!e && e.radius > 0
            }).map(function(e) {
                var n;
                return {
                    type: "circle",
                    center: e.center.clone(),
                    radius: Math.max(0, e.radius),
                    feather: Math.max(0, null != (n = e.feather) ? n : t.defaultFeather)
                }
            });
            this._applyShapes(n)
        }
    }, o.showShapes = function(e) {
        if (this._activateOverlay()) {
            this._stopExpandAnimation();
            var t = this._resolveShapes(e);
            this._applyShapes(t), this.playArrowAct(t)
        }
    }, o.setShapes = function(e) {
        this._ensureInitialized() && (this._stopExpandAnimation(), this._prepareOverlay(), this._applyShapes(this._resolveShapes(e)))
    }, o.expandHoles = function(e, t) {
        var n = this;
        if (this._ensureInitialized()) {
            this._stopExpandAnimation();
            var x = this._activeShapes.map(function(e) {
                return n._cloneResolvedShape(e)
            });
            if (0 !== x.length) {
                var i = x.map(function(e) {
                    return n._createExpandedShape(e)
                });
                this._expandState.value = 0;
                var r = Math.max(0, Number.isFinite(e) ? e : 0);
                if (0 === r) return this._applyShapes(i), void this._finishExpandAnimation(t);
                __m1.tween(this._expandState).to(r, {
                    value: 1
                }, {
                    easing: "quadInOut",
                    onUpdate: function() {
                        n._applyShapes(n._interpolateShapes(x, i, n._expandState.value))
                    }
                }).call(function() {
                    n._applyShapes(i), n._finishExpandAnimation(t)
                }).start()
            } else this._finishExpandAnimation(t)
        }
    }, o.showTargets = function(e, t, n) {
        void 0 === t && (t = this.defaultFeather), void 0 === n && (n = 0), this.showShapes((e || []).map(function(e) {
            return {
                type: "circle",
                target: e,
                feather: t,
                padding: n
            }
        }))
    }, o.playArrowAct = function(e) {
        if (!(e.length < 2)) {
            var t = __m2.uiUtil.getNode(this.node, "ndArrow");
            t.active = !0;
            var n = e[1].center.clone().add3f(this.tArrowOffset.x, Math.min(this.tArrowOffset.y, Math.max(70, e[1].radius * .6)), 0);
            t.setPosition(n.clone()), __m1.Tween.stopAllByTarget(t), __m1.tween(t).to(.5, {
                position: n.clone().add3f(0, -20, 0)
            }).to(.5, {
                position: n.clone()
            }).union().repeatForever().start()
        }
    }, o.stopArrowAct = function() {
        __m2.uiUtil.setNodeVisible(this.node, "ndArrow", !1)
    }, o.hide = function() {
        this.bInGuide = !1, this._stopExpandAnimation(), this._bVisible = !1, this.node.active = !1
    }, o.enableVisible = function(e) {
        e ? this.show() : this.hide()
    }, o.onDestroy = function() {
        var e;
        this._stopExpandAnimation(), this._bgTransform && this._originalHitTest && (this._bgTransform.hitTest = this._originalHitTest), null == (e = this._shapeDataTexture) || e.destroy(), this._shapeDataTexture = null
    }, o.createHoleFromTarget = function(e, t, n) {
        return void 0 === t && (t = this.defaultFeather), void 0 === n && (n = 0), this._ensureInitialized() ? (this._prepareOverlay(), this._createCircleFromTarget(e, t, n)) : null
    }, o._createCircleFromTarget = function(e, t, n) {
        if (null == e || !e.isValid || !this._bgTransform) return null;
        var x = e.getComponent(__m1.UITransform);
        if (!x) return console.warn("Guide: circle target " + e.name + " has no UITransform"), null;
        var i = x.convertToWorldSpaceAR(__m1.Vec3.ZERO),
            r = this._bgTransform.convertToNodeSpaceAR(i),
            a = .5 * x.width,
            o = .5 * x.height,
            c = this._bgTransform.convertToNodeSpaceAR(x.convertToWorldSpaceAR(new __m1.Vec3(a, 0, 0))),
            u = this._bgTransform.convertToNodeSpaceAR(x.convertToWorldSpaceAR(new __m1.Vec3(0, o, 0)));
        return {
            center: r,
            radius: Math.max(__m1.Vec3.distance(r, c), __m1.Vec3.distance(r, u)) + Math.max(0, n),
            feather: Math.max(0, t)
        }
    }, o._ensureInitialized = function() {
        return this._initialized || this.init(), this._initialized
    }, o._activateOverlay = function() {
        return !!this._ensureInitialized() && (this._bVisible = !0, this._setOverlayAlpha(1), this.node.active = !0, this._ndTouch.active = !1, this._ndOverlay.active = !0, this._prepareOverlay(), !0)
    }, o._prepareOverlay = function() {
        var e, t;
        if (this._ndBg && this._bgTransform) {
            var n = this._ndBg.getComponent(__m1.UIOpacity);
            n && (n.opacity = 180);
            var x = null == (e = this._getTouchBackground()) ? void 0 : e.getComponent(__m1.UIOpacity);
            x && (x.opacity = 180), null == (t = this.node.getComponent(__m1.Widget)) || t.updateAlignment(), this._ndOverlay.setPosition(__m1.Vec3.ZERO), this._ndBg.setPosition(__m1.Vec3.ZERO);
            var i = this.node.getComponent(__m1.UITransform);
            null != i && i.contentSize && this._bgTransform.setContentSize(i.contentSize)
        }
    }, o._getTouchBackground = function() {
        var e;
        return (null == (e = this._ndTouch) ? void 0 : e.getChildByName("spbg")) || __m2.uiUtil.getNode(this.node, "TouchNode/spbg", !1)
    }, o._stopExpandAnimation = function() {
        __m1.Tween.stopAllByTarget(this._expandState)
    }, o._finishExpandAnimation = function(e) {
        this._setOverlayAlpha(0), this._activeShapes = [], this._ndOverlay.active = !1, this._ndTouch.active = !1, this._bVisible = !1, this.node.active = !1, null == e || e()
    }, o._setOverlayAlpha = function(e) {
        this._configValue.y = Math.max(0, Math.min(1, e));
        for (var t, n, x, i, a = [null == (n = this._ndBg) ? void 0 : n.getComponent(__m1.Sprite), null == (x = this._getTouchBackground()) ? void 0 : x.getComponent(__m1.Sprite)].filter(function(e) {
                return !!e
            }), o = __m0.createForOfIteratorHelperLoose(a); !(i = o()).done;) null == (t = i.value.getMaterialInstance(0)) || t.setProperty(B, this._configValue)
    }, o._cloneResolvedShape = function(e) {
        return "circle" === e.type ? {
            type: "circle",
            center: e.center.clone(),
            radius: e.radius,
            feather: e.feather
        } : {
            type: "polygon",
            points: e.points.map(function(e) {
                return e.clone()
            }),
            center: e.center.clone(),
            padding: e.padding,
            feather: e.feather
        }
    }, o._createExpandedShape = function(e) {
        for (var t, n = this._getOverlayCornersLocal(), x = 0, i = __m0.createForOfIteratorHelperLoose(n); !(t = i()).done;) {
            var a = t.value;
            x = Math.max(x, __m1.Vec3.distance(e.center, a))
        }
        if ("circle" === e.type) return {
            type: "circle",
            center: e.center.clone(),
            radius: x + 1,
            feather: e.feather
        };
        for (var o, c = Number.POSITIVE_INFINITY, u = __m0.createForOfIteratorHelperLoose(e.points); !(o = u()).done;) {
            var f = o.value;
            c = Math.min(c, __m1.Vec3.distance(e.center, f))
        }
        var l = c > 0 ? Math.max(1, x / c + 1) : Math.max(1, x);
        return {
            type: "polygon",
            points: e.points.map(function(t) {
                return new __m1.Vec3(e.center.x + (t.x - e.center.x) * l, e.center.y + (t.y - e.center.y) * l, t.z)
            }),
            center: e.center.clone(),
            padding: e.padding,
            feather: e.feather
        }
    }, o._interpolateShapes = function(e, t, n) {
        var x = Math.max(0, Math.min(1, n));
        return e.map(function(e, n) {
            var i = t[n];
            return "circle" === e.type && "circle" === i.type ? {
                type: "circle",
                center: e.center.clone(),
                radius: e.radius + (i.radius - e.radius) * x,
                feather: e.feather + (i.feather - e.feather) * x
            } : {
                type: "polygon",
                points: e.points.map(function(e, t) {
                    var n = i.points[t];
                    return new __m1.Vec3(e.x + (n.x - e.x) * x, e.y + (n.y - e.y) * x, e.z + (n.z - e.z) * x)
                }),
                center: e.center.clone(),
                padding: e.padding + (i.padding - e.padding) * x,
                feather: e.feather + (i.feather - e.feather) * x
            }
        })
    }, o._getOverlayCornersLocal = function() {
        var e = this._bgTransform.width,
            t = this._bgTransform.height,
            n = this._bgTransform.anchorPoint;
        return [new __m1.Vec3(-n.x * e, -n.y * t), new __m1.Vec3((1 - n.x) * e, -n.y * t), new __m1.Vec3((1 - n.x) * e, (1 - n.y) * t), new __m1.Vec3(-n.x * e, (1 - n.y) * t)]
    }, o._resolveShapes = function(e) {
        for (var t, n = [], x = 0, i = __m0.createForOfIteratorHelperLoose(e || []); !(t = i()).done;) {
            var a = t.value;
            if (n.length >= 8) {
                console.warn("Guide: only the first 8 valid shapes are displayed");
                break
            }
            if ("circle" !== a.type)
                if (x >= 4) console.warn("Guide: at most 4 polygons can be displayed at once");
                else {
                    var o = this._resolvePolygon(a);
                    o && (x++, n.push(o))
                }
            else {
                var c = this._resolveCircle(a);
                c && n.push(c)
            }
        }
        return n
    }, o._resolveCircle = function(e) {
        var t, n;
        if (e.target) {
            var x, i, r = this._createCircleFromTarget(e.target, null != (x = e.feather) ? x : this.defaultFeather, null != (i = e.padding) ? i : 0);
            return r ? {
                type: "circle",
                center: r.center,
                radius: r.radius,
                feather: r.feather
            } : null
        }
        return e.center && e.radius && !(e.radius <= 0) ? {
            type: "circle",
            center: e.center.clone(),
            radius: Math.max(0, e.radius + Math.max(0, null != (t = e.padding) ? t : 0)),
            feather: Math.max(0, null != (n = e.feather) ? n : this.defaultFeather)
        } : (console.warn("Guide: a circle without target requires center and radius"), null)
    }, o._resolvePolygon = function(e) {
        var t, n, x = this,
            i = e.target || null,
            a = e.points,
            o = __m1.Vec2.ZERO;
        if (!a && i) {
            var c = i.getComponentsInChildren(__m1.PolygonCollider2D).find(function(e) {
                return e.enabled && e.points.length >= 3
            });
            if (c) i = c.node, a = c.points, o = c.offset;
            else {
                var f = i.getComponent(__m1.UITransform);
                if (!f) return console.warn("Guide: polygon target " + i.name + " has neither PolygonCollider2D nor UITransform"), null;
                var l = -f.anchorX * f.width,
                    b = (1 - f.anchorX) * f.width,
                    v = -f.anchorY * f.height,
                    p = (1 - f.anchorY) * f.height;
                a = [new __m1.Vec2(l, v), new __m1.Vec2(b, v), new __m1.Vec2(b, p), new __m1.Vec2(l, p)]
            }
        }
        if (!a || a.length < 3) return console.warn("Guide: a polygon requires at least three points"), null;
        if (i && !i.isValid) return null;
        var m = this._reducePolygonPoints(a, 32);
        m.length !== a.length && console.warn("Guide: polygon points were reduced from " + a.length + " to 32");
        for (var g, y = m.map(function(e) {
                if (!i) return new __m1.Vec3(e.x, e.y, 0);
                var t = new __m1.Vec3;
                return __m1.Vec3.transformMat4(t, new __m1.Vec3(e.x + o.x, e.y + o.y, 0), i.worldMatrix), x._bgTransform.convertToNodeSpaceAR(t)
            }), S = new __m1.Vec3, w = __m0.createForOfIteratorHelperLoose(y); !(g = w()).done;) {
            var k = g.value;
            S.add(k)
        }
        return S.multiplyScalar(1 / y.length), {
            type: "polygon",
            points: y,
            center: S,
            padding: Math.max(0, null != (t = e.padding) ? t : 0),
            feather: Math.max(0, null != (n = e.feather) ? n : this.defaultFeather)
        }
    }, o._reducePolygonPoints = function(e, t) {
        if (e.length <= t) return e.map(function(e) {
            return e.clone()
        });
        for (var n = [], x = 0, i = 0; i < e.length; i++) {
            var r = e[(i + 1) % e.length],
                a = __m1.Vec2.distance(e[i], r);
            n.push(a), x += a
        }
        if (x <= 0) return e.slice(0, t).map(function(e) {
            return e.clone()
        });
        for (var o = [], c = 0, f = 0, l = 0; l < t; l++) {
            for (var d = x * l / t; c < n.length - 1 && f + n[c] < d;) f += n[c++];
            var h = e[c],
                b = e[(c + 1) % e.length],
                v = n[c],
                p = v > 0 ? (d - f) / v : 0;
            o.push(new __m1.Vec2(h.x + (b.x - h.x) * p, h.y + (b.y - h.y) * p))
        }
        return o
    }, o._applyShapes = function(e) {
        var t, n, x, i = this,
            a = (e || []).slice(0, 8),
            o = a.map(function(e) {
                return i._convertShapeToWorld(e)
            });
        this._activeShapes = a, this._calculateEncodingBounds(o), this._shapeDataPixels.fill(0);
        for (var c = 0, u = 0; u < 8; u++) {
            var f = o[u],
                l = this._shapeValues[u];
            if (f)
                if ("circle" === f.type) this._writeShapePoint(c, f.center), l.set(c++, 0, f.radius, f.feather);
                else {
                    for (var d, h = c, b = __m0.createForOfIteratorHelperLoose(f.points); !(d = b()).done;) {
                        var v = d.value;
                        this._writeShapePoint(c++, v)
                    }
                    l.set(h, f.points.length, f.padding, f.feather)
                }
            else l.set(0, 0, 0, 0)
        }
        this._configValue.x = o.length, null == (t = this._shapeDataTexture) || t.uploadData(this._shapeDataPixels);
        for (var p, m = [null == (n = this._ndBg) ? void 0 : n.getComponent(__m1.Sprite), null == (x = this._getTouchBackground()) ? void 0 : x.getComponent(__m1.Sprite)].filter(function(e) {
                return !!e
            }), g = __m0.createForOfIteratorHelperLoose(m); !(p = g()).done;) {
            var _ = p.value.getMaterialInstance(0);
            if (_) {
                for (var S = 0; S < 8; S++) _.setProperty("guideShape" + S, this._shapeValues[S]);
                _.setProperty(B, this._configValue), _.setProperty("guideBounds", this._boundsValue), _.setProperty("guideShapeData", this._shapeDataTexture)
            }
        }
    }, o._convertShapeToWorld = function(e) {
        var t = this;
        if ("circle" === e.type) {
            var n = this._bgTransform.convertToWorldSpaceAR(e.center),
                x = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(e.center.x + e.radius, e.center.y, e.center.z)),
                i = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(e.center.x, e.center.y + e.radius, e.center.z)),
                r = e.radius + e.feather,
                a = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(e.center.x + r, e.center.y, e.center.z)),
                o = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(e.center.x, e.center.y + r, e.center.z)),
                c = Math.max(__m1.Vec3.distance(n, x), __m1.Vec3.distance(n, i)),
                f = Math.max(__m1.Vec3.distance(n, a), __m1.Vec3.distance(n, o));
            return {
                type: "circle",
                center: new __m1.Vec2(n.x, n.y),
                radius: c,
                feather: Math.max(0, f - c)
            }
        }
        var l = this._bgTransform.convertToWorldSpaceAR(__m1.Vec3.ZERO),
            h = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(1, 0, 0)),
            b = this._bgTransform.convertToWorldSpaceAR(new __m1.Vec3(0, 1, 0)),
            v = Math.max(__m1.Vec3.distance(l, h), __m1.Vec3.distance(l, b));
        return {
            type: "polygon",
            points: e.points.map(function(e) {
                var n = t._bgTransform.convertToWorldSpaceAR(e);
                return new __m1.Vec2(n.x, n.y)
            }),
            padding: e.padding * v,
            feather: e.feather * v
        }
    }, o._calculateEncodingBounds = function(e) {
        for (var t, n = this._bgTransform, x = n.width, i = n.height, a = n.anchorPoint, o = [new __m1.Vec3(-a.x * x, -a.y * i), new __m1.Vec3(N.TvcET(1 - a.x, x), -a.y * i), new __m1.Vec3((1 - a.x) * x, (1 - a.y) * i), new __m1.Vec3(-a.x * x, (1 - a.y) * i)].map(function(e) {
                return n.convertToWorldSpaceAR(e)
            }), c = Math.min.apply(Math, o.map(function(e) {
                return e.x
            })), u = Math.min.apply(Math, o.map(function(e) {
                return e.y
            })), f = Math.max.apply(Math, o.map(function(e) {
                return e.x
            })), l = Math.max.apply(Math, o.map(function(e) {
                return e.y
            })), h = __m0.createForOfIteratorHelperLoose(e); !(t = h()).done;) {
            var b = t.value;
            if ("circle" !== b.type)
                for (var v, p = b.padding + b.feather, m = __m0.createForOfIteratorHelperLoose(b.points); !(v = m()).done;) {
                    var g = v.value;
                    c = Math.min(c, g.x - p), u = Math.min(u, g.y - p), f = Math.max(f, g.x + p), l = Math.max(l, g.y + p)
                } else {
                    var y = b.radius + b.feather;
                    c = Math.min(c, b.center.x - y), u = Math.min(u, b.center.y - y), f = Math.max(f, b.center.x + y), l = Math.max(l, b.center.y + y)
                }
        }
        this._boundsValue.set(c, u, Math.max(1, f - c), Math.max(1, l - u))
    }, o._writeShapePoint = function(e, t) {
        if (!(e >= 256)) {
            var n = Math.min(1, Math.max(0, (t.x - this._boundsValue.x) / this._boundsValue.z)),
                x = Math.min(1, Math.max(0, (t.y - this._boundsValue.y) / this._boundsValue.w)),
                i = Math.round(65535 * n),
                r = Math.round(65535 * x),
                a = 4 * e;
            this._shapeDataPixels[a] = i >> 8, this._shapeDataPixels[a + 1] = 255 & i, this._shapeDataPixels[a + 2] = r >> 8, this._shapeDataPixels[a + 3] = 255 & r
        }
    }, o._installShapeHitTest = function() {
        var e = this;
        if (this._bgTransform && !this._originalHitTest) {
            var t = this._bgTransform;
            this._originalHitTest = t.hitTest, t.hitTest = function(n, x) {
                if (void 0 === x && (x = 0), !e._originalHitTest.call(t, n, x)) return !1;
                var i = null == (a = __m1.director.root) ? void 0 : a.batcher2D.getFirstRenderCamera(e._ndBg);
                if (!i) return !0;
                e._hitWorldPoint.set(n.x, n.y, 0), i.screenToWorld(e._hitWorldPoint, e._hitWorldPoint), t.convertToNodeSpaceAR(e._hitWorldPoint, e._hitLocalPoint);
                for (var a, o, c = __m0.createForOfIteratorHelperLoose(e._activeShapes); !(o = c()).done;) {
                    var u = o.value;
                    if ("circle" !== u.type) {
                        if (e._isPointInPolygon(e._hitLocalPoint, u.points) || e._distanceToPolygonEdges(e._hitLocalPoint, u.points) <= u.padding) return !1
                    } else {
                        var f = e._hitLocalPoint.x - u.center.x,
                            l = e._hitLocalPoint.y - u.center.y;
                        if (f * f + l * l <= u.radius * u.radius) return !1
                    }
                }
                return !0
            }
        }
    }, o._isPointInPolygon = function(e, t) {
        for (var n = !1, x = 0, i = t.length - 1; x < t.length; i = x++) {
            var r = t[x],
                a = t[i];
            r.y > e.y != a.y > e.y && e.x < (a.x - r.x) * (e.y - r.y) / (a.y - r.y) + r.x && (n = !n)
        }
        return n
    }, o._distanceToPolygonEdges = function(e, t) {
        for (var n = Number.POSITIVE_INFINITY, x = 0; x < t.length; x++) {
            var i = t[x],
                r = t[(x + 1) % t.length],
                a = r.x - i.x,
                o = r.y - i.y,
                c = a * a + o * o,
                u = c > 0 ? Math.min(1, Math.max(0, ((e.x - i.x) * a + (e.y - i.y) * o) / c)) : 0,
                f = e.x - (i.x + a * u),
                l = e.y - (i.y + o * u);
            n = Math.min(n, f * f + l * l)
        }
        return Math.sqrt(n)
    }, __m0.createClass(t, [{
        key: "bVisible",
        get: function() {
            return this._bVisible
        }
    }]), t
}(__m1.Component)).prototype, "defaultFeather", [D], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 48
    }
}), E = __m0.applyDecoratedDescriptor(C.prototype, "tCenterPos", [I], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new __m1.Vec2(80, -250)
    }
}), M = __m0.applyDecoratedDescriptor(C.prototype, "nRadius", [A], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 150
    }
}), O = __m0.applyDecoratedDescriptor(C.prototype, "tArrowOffset", [P], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new __m1.Vec2(0, 150)
    }
}), C)) || C)), void 0
