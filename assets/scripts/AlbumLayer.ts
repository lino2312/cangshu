// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './GameApp';
import * as __m4 from './AlbumModel';
import * as __m5 from './LevelEntryBackground';
import * as __m6 from './GameModel';
import * as __m7 from './Config';
import * as __m8 from './GameUIConfig';
import * as __m9 from './SoundConfig';
import * as __m10 from './UIUtil';
import * as __m11 from './AlbumPageTurn';
import * as __m12 from './Pagination';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_AlbumLayer;
export {
    __exp_AlbumLayer as AlbumLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AlbumLayer":
            __exp_AlbumLayer = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C;
void 0;
var L, E, M, O, N = __m1._decorator.ccclass,
    R = __m1._decorator.property;
__export("AlbumLayer", (L = N("AlbumLayer"), E = R(__m1.EffectAsset), L((O = __m0.applyDecoratedDescriptor((M = function(e) {
    function t() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "pageTurnEffect", O, __m0.assertThisInitialized(t)), t.pageTurn = void 0, t.content = void 0, t.book = void 0, t.title = void 0, t.pagination = void 0, t.status = void 0, t.pageIndex = 0, t.pages = [], t.loading = !1, t.closing = !1, t.disposed = !1, t.opened = !1, t.pageRequest = 0, t.frames = new Map, t.pendingFrames = new Map, t
    }
    __m0.inheritsLoose(t, e);
    var o, c, u, m, L, E, M, N, R = t.prototype;
    return R.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), __m10.uiUtil.fixScreenWidth(this.node), this.content = this.node.getChildByName("Content"), this.book = this.content.getChildByName("Book"), this.title = this.book.getChildByName("Theme").getComponent(__m1.Label), this.pagination = this.content.getChildByName("Pagination").getComponent(__m12.Pagination), this.status = this.book.getChildByName("Status").getComponent(__m1.Label), this.pageTurnEffect && (this.pageTurn = new __m11.AlbumPageTurn(this.book, this.pageTurnEffect)), this.bindButton(this.content.getChildByName("Back"), function() {
            return t.back()
        }), this.pagination.bind(function(e) {
            t.turn(e)
        }, null), this.bindButton(this.book.getChildByName("Retry"), function() {
            t.opened ? t.turn(0) : t.loadAlbum()
        });
        for (var n = function(e) {
                t.book.getChildByName("Photo" + e).active = !1, t.bindButton(t.book.getChildByName("Photo" + e), function() {
                    if (!(t.loading || t.closing || t.disposed)) {
                        var n = __m4.albumModel.getPage(t.pages[t.pageIndex]).find(function(t) {
                            return t.slot === e
                        });
                        n && __m4.albumModel.isPassed(n.level) ? __m3.GameApp.Layer.open(__m8.ViewName.PhotoPopup, {
                            level: n.level
                        }) : n && __m3.GameApp.Layer.toast("通关有几率获得记忆照片")
                    }
                }, null)
            }, x = 1; x <= 6; x++) n(x);
        this.fitToScreen(), __m1.view.on("canvas-resize", this.fitToScreen, this), this.loadAlbum()
    }, R.bindButton = function(e, t, n) {
        void 0 === n && (n = __m9.Sound.clickButton), e.on(__m1.Button.EventType.CLICK, function() {
            n && __m3.GameApp.audio.playEffect(n), t()
        })
    }, o = __m0.asyncToGenerator(function() {
        var e;
        return n._(this, function(t) {
            switch (t.label) {
                case 0:
                    if (this.loading) return [3, 8];
                    this.loading = !0, this.updateButtons(), this.status.string = "正在打开相册…", this.book.getChildByName("Retry").active = !1, t.label = 1;
                case 1:
                    return t.trys.push([1, 6, 7, 8]), [4, __m4.albumModel.loadPhotos()];
                case 2:
                    if (t.sent(), !__m7.ENABLE_SERVER_LOGIN) return [3, 4];
                    return [4, __m6.gameModel.requestLevelList({
                        blockInput: !1
                    })];
                case 3:
                    if (!t.sent()) throw Error("无法读取关卡通关信息");
                    t.label = 4;
                case 4:
                    if (this.disposed || this.closing) return [2];
                    return this.pages = __m4.albumModel.getPages(), [4, this.showPage(__m4.albumModel.getInitialPageIndex())];
                case 5:
                    return t.sent(), this.disposed || this.closing || __m4.albumModel.markAllRead(), [3, 8];
                case 6:
                    if (e = t.sent(), this.disposed || this.closing) return [2];
                    return this.status.string = "相册打开失败，请重试", this.book.getChildByName("Retry").active = !0, console.warn("[AlbumLayer] 打开失败", e), [3, 8];
                case 7:
                    return this.loading = !1, this.disposed || this.updateButtons(), [7];
                case 8:
                    return [2]
            }
        })
    }), R.loadAlbum = function() {
        return o.apply(this, arguments)
    }, c = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, c, u, f, l, d, h, b, v;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, x = this.pageIndex + e, this.loading || this.closing || this.disposed || x < 0 || x >= this.pages.length) return [3, 10];
                    0 !== e && __m3.GameApp.audio.playEffect(__m9.Sound.turnPage), this.loading = !0, this.updateButtons(), i = ++this.pageRequest, r = this.createPage(x), a = !1, o = !1, c = !1, u = !1, f = function() {
                        return i === t.pageRequest && !t.disposed
                    }, l = function() {
                        f() && a && (t.status.string = u ? "相片加载失败，请重试" : c ? "" : "相片加载中…", t.book.getChildByName("Retry").active = u)
                    }, d = function() {
                        var n;
                        f() && (a ? t.commitPage(x, r) : e > 0 ? null == (n = t.pageTurn) || n.refresh(function(e) {
                            return t.fillBook(e, r)
                        }) : o && t.fillBook(t.book, r), l())
                    }, this.loadPageFrames(r).then(function() {
                        c = !0, d()
                    })["catch"](function(e) {
                        u = !0, d(), f() && console.warn("[AlbumLayer] 相片加载失败", e)
                    })["finally"](function() {
                        t.disposed || t.closing || t.trimFrames()
                    }), n.label = 1;
                case 1:
                    if (n.trys.push([1, 8, 9, 10]), h = function() {
                            f() && (a = !0, t.commitPage(x, r), l())
                        }, !(this.pageTurn && 0 !== e)) return [3, 6];
                    n.label = 2;
                case 2:
                    return n.trys.push([2, 4, , 5]), [4, this.pageTurn.play(e, function(n) {
                        e > 0 && t.fillBook(n, r)
                    }, h, function() {
                        f() && (o = !0, t.fillBook(t.book, r))
                    })];
                case 3:
                    return n.sent(), [3, 5];
                case 4:
                    return b = n.sent(), console.warn("[AlbumLayer] 翻页特效不可用，直接展示目标页", b), h(), [3, 5];
                case 5:
                    return [3, 7];
                case 6:
                    h(), n.label = 7;
                case 7:
                    return f() && this.trimFrames(), [3, 10];
                case 8:
                    return v = n.sent(), this.disposed || this.closing || __m3.GameApp.Layer.toast("相片加载失败，请重试"), console.warn("[AlbumLayer] 翻页失败", v), [3, 10];
                case 9:
                    return this.loading = !1, this.disposed || this.updateButtons(), [7];
                case 10:
                    return [2]
            }
        })
    }), R.turn = function(e) {
        return c.apply(this, arguments)
    }, R.update = function(e) {
        var t;
        null == (t = this.pageTurn) || t.update(e)
    }, R.loadFrame = (u = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o;
        return n._(this, function(n) {
            for (t = "3|5|4|0|2|1" ["split"]("|"), x = 0;;) {
                switch (t[x++]) {
                    case "0":
                        if (o) return [2, o];
                        continue;
                    case "1":
                        return [2, (this.pendingFrames.set(e, i), i)];
                    case "2":
                        i = __m3.GameApp.res.loadAsync(__m7.Bundle.ASSETS_LEVEL, e + "/spriteFrame", __m1.SpriteFrame).then(function(t) {
                            if (!t) throw Error("相片不存在: " + e);
                            return r.disposed || (t.addRef(), r.frames.set(e, t)), t
                        }).finally(function() {
                            return r.pendingFrames.delete(e)
                        });
                        continue;
                    case "3":
                        r = this, a = this.frames.get(e);
                        continue;
                    case "4":
                        o = this.pendingFrames.get(e);
                        continue;
                    case "5":
                        if (a) return [2, a];
                        continue
                }
                break
            }
            return [2]
        })
    }), function(e) {
        return u.apply(this, arguments)
    }), R.createPage = function(e) {
        var t = this,
            n = __m4.albumModel.getPage(this.pages[e]),
            x = n.map(function(e) {
                return __m4.albumModel.isPassed(e.level)
            }),
            i = n.map(function(e, n) {
                return x[n] && t.frames.get(e.image) || null
            });
        return {
            photos: n,
            unlocked: x,
            frames: i
        }
    }, R.loadPageFrames = (m = __m0.asyncToGenerator(function(e) {
        var t, x;
        return n._(this, function(i) {
            switch (i.label) {
                case 0:
                    return t = this, [4, Promise.all(e.photos.map(__m0.asyncToGenerator(function(x, i) {
                        var r;
                        return n._(this, function(n) {
                            switch (n.label) {
                                case 0:
                                    if (!e.unlocked[i]) return [2, null];
                                    n.label = 1;
                                case 1:
                                    return n.trys.push([1, 3, , 4]), r = e.frames, [4, t.loadFrame(x.image)];
                                case 2:
                                    return [2, (r[i] = n.sent(), null)];
                                case 3:
                                    return [2, n.sent()];
                                case 4:
                                    return [2]
                            }
                        })
                    })))];
                case 1:
                    if (x = i.sent().find(function(e) {
                            return null != e
                        })) throw x;
                    return [2]
            }
        })
    }), function(e) {
        return m.apply(this, arguments)
    }), R.preparePage = (L = __m0.asyncToGenerator(function(e) {
        var t;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return t = this.createPage(e), [4, this.loadPageFrames(t)];
                case 1:
                    return [2, (n.sent(), t)]
            }
        })
    }), function(e) {
        return L.apply(this, arguments)
    }), R.fillBook = function(e, t) {
        for (var n, x = t.photos, i = t.unlocked, r = t.frames, a = 1; a <= 6; a++) {
            var o = e.getChildByName("Photo" + a);
            o.active = !1;
            var c = o.getChildByName("Image");
            c.active = !1, c.getComponent(__m1.Sprite).spriteFrame = null, o.getChildByName("Locked").active = !1, o.getComponent(__m1.Button).interactable = !1
        }
        x.forEach(function(t, n) {
            var x = e.getChildByName("Photo" + t.slot),
                a = x.getChildByName("Image");
            a.getComponent(__m1.Sprite).spriteFrame = r[n], a.active = i[n] && !!r[n], x.getChildByName("Locked").active = !i[n], x.getComponent(__m1.Button).interactable = !i[n] || !!r[n], x.active = !0
        }), e.getChildByName("Theme").getComponent(__m1.Label).string = (null == (n = x[0]) ? void 0 : n.themeName) || "记忆相册", e.getChildByName("Status").getComponent(__m1.Label).string = x.length ? "" : "暂无相片", e.getChildByName("Retry").active = !1
    }, R.commitPage = function(e, t) {
        this.fillBook(this.book, t), this.opened = !0, this.pageIndex = e, this.updateButtons()
    }, E = __m0.asyncToGenerator(function(e) {
        var t;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return [4, this.preparePage(e)];
                case 1:
                    return t = n.sent(), this.disposed || this.closing || (this.commitPage(e, t), this.trimFrames()), [2]
            }
        })
    }), R.showPage = function(e) {
        return E.apply(this, arguments)
    }, R.updateButtons = function() {
        this.pagination.setPage(this.pageIndex, this.pages.length, this.loading || this.closing)
    }, R.trimFrames = function() {
        for (var e = this, t = new Set, n = Math.max(0, this.pageIndex - 1); n <= Math.min(this.pages.length - 1, this.pageIndex + 1); n++) __m4.albumModel.getPage(this.pages[n]).forEach(function(e) {
            return t.add(e.image)
        });
        this.frames.forEach(function(n, x) {
            t.has(x) || (e.frames["delete"](x), __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                return n.decRef()
            }))
        })
    }, R.fitToScreen = function() {
        var e = __m1.view.getVisibleSize(),
            t = Math.min(e.width / 720, e.height / 1560);
        this.content.setScale(t, t, 1);
        var n = Math.max(e.width / 720, e.height / 1680);
        this.node.getChildByName("BG").setScale(n, n, 1)
    }, R.back = (M = {
        waRfy: function(e, t, n, x, i) {
            return e(t, n, x, i)
        }
    }, N = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    if (this.closing) return [3, 4];
                    this.closing = !0, e.label = 1;
                case 1:
                    return e.trys.push([1, 3, , 4]), [4, M.waRfy(__m5.openWaitingView, __m8.ViewName.HomeLayer, {}, this, "正在返回首页")];
                case 2:
                    return e.sent(), __m3.GameApp.Layer.remove(__m8.ViewName.AlbumLayer), [3, 4];
                case 3:
                    if (e.sent(), this.disposed) return [2];
                    return this.closing = !1, this.updateButtons(), __m3.GameApp.Layer.toast("首页加载失败，请重试"), this.opened || this.loading || this.loadAlbum(), [3, 4];
                case 4:
                    return [2]
            }
        })
    }), function() {
        return N.apply(this, arguments)
    }), R.onDestroy = function() {
        var t;
        this.disposed = !0, null == (t = this.pageTurn) || t.dispose(), this.frames.forEach(function(e) {
            return __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
                return e.decRef()
            })
        }), this.frames.clear(), __m1.view.off("canvas-resize", this.fitToScreen, this), e.prototype.onDestroy.call(this)
    }, t
}(__m2.BaseComp)).prototype, "pageTurnEffect", [E], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), M)) || M)), void 0
