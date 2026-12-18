// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './ConfigLoader';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_validateAlbumPhotos, __exp_AlbumModel, __exp_albumModel;
export {
    __exp_validateAlbumPhotos as validateAlbumPhotos, __exp_AlbumModel as AlbumModel, __exp_albumModel as albumModel
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "validateAlbumPhotos":
            __exp_validateAlbumPhotos = v;
            break;
        case "AlbumModel":
            __exp_AlbumModel = v;
            break;
        case "albumModel":
            __exp_albumModel = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o;
__export("validateAlbumPhotos", u), void 0;
var c = __export("AlbumModel", function() {
    function e() {
        this.passedThrough = 0, this.passed = new Set, this.unreadKey = "album_unread_v1_local", this.photos = [], this.photosLoaded = !1, this.loading = null, this.listeners = new Set
    }
    var r, c = e.prototype;
    return c.startSession = function(e, t) {
        void 0 === t && (t = "local"), this.unreadKey = "album_unread_v1_" + t, this.passedThrough = Math.max(0, Math.floor(e || 1) - 1), this.passed.clear(), this.emit()
    }, c.syncProgress = function(e, n) {
        void 0 === n && (n = []), this.passedThrough = Math.max(this.passedThrough, Math.floor(e || 1) - 1);
        for (var x, i = __m0.createForOfIteratorHelperLoose(n); !(x = i()).done;) {
            var r = x.value;
            r.stars > 0 && this.passed.add(r.level)
        }
        this.emit()
    }, c.isPassed = function(e) {
        return e > 0 && (e <= this.passedThrough || this.passed.has(e))
    }, c.recordWin = function(e) {
        var t = !this.isPassed(e);
        if (this.passed.add(e), t && Number.isInteger(e) && e >= 1 && (!this.photosLoaded || this.getPhoto(e))) {
            var n = this.getStoredUnreadLevels();
            n.includes(e) || n.push(e), __m2.GameApp.storage.set(this.unreadKey, n)
        }
        this.emit()
    }, c.getUnreadLevels = function() {
        var e = this;
        return this.getStoredUnreadLevels().filter(function(t) {
            return !!e.getPhoto(t)
        })
    }, c.getStoredUnreadLevels = function() {
        try {
            var e = __m2.GameApp.storage.getJson(this.unreadKey, []);
            return Array.isArray(e) ? e.filter(function(e) {
                return Number.isInteger(e) && e >= 1
            }) : []
        } catch (e) {
            return []
        }
    }, c.markAllRead = function() {
        __m2.GameApp.storage.remove(this.unreadKey), this.emit()
    }, c.loadPhotos = (r = __m0.asyncToGenerator(function() {
        var e;
        return n._(this, function(t) {
            return e = this, [2, this.photosLoaded ? this.photos : (this.loading || (this.loading = __m3.LoadConfig("json/albumphoto").then(function(t) {
                return u(t), e.photos = [].concat(t).sort(function(e, t) {
                    return e.theme - t.theme || e.slot - t.slot
                }), e.photosLoaded = !0, e.emit(), e.photos
            }).finally(function() {
                e.loading = null
            })), this.loading)]
        })
    }), function() {
        return r.apply(this, arguments)
    }), c.getPhoto = function(e) {
        return this.photos.find(function(t) {
            return t.level === e
        })
    }, c.getPages = function() {
        return Array.from(new Set(this.photos.map(function(e) {
            return e.theme
        })))
    }, c.getPage = function(e) {
        return this.photos.filter(function(t) {
            return t.theme === e
        })
    }, c.getInitialPageIndex = function() {
        for (var e = this, t = this.getPages(), n = this.getUnreadLevels().filter(function(t) {
                return e.isPassed(t)
            }), x = n.length - 1; x >= 0; x--) {
            var i = this.getPhoto(n[x]);
            if (i) return t.indexOf(i.theme)
        }
        for (var r = t.length - 1; r >= 0; r--)
            if (this.getPage(t[r]).every(function(t) {
                    return e.isPassed(t.level)
                })) return r;
        return 0
    }, c.subscribe = function(e) {
        var t = this;
        return this.listeners.add(e),
            function() {
                t.listeners["delete"](e)
            }
    }, c.emit = function() {
        this.listeners.forEach(function(e) {
            return e()
        })
    }, __m0.createClass(e, [{
        key: "hasUnread",
        get: function() {
            var e = this;
            return this.getUnreadLevels().some(function(t) {
                return e.isPassed(t)
            })
        }
    }]), e
}());

function u(e) {
    if (!Array.isArray(e)) throw Error("相册配置必须为相片数组");
    for (var n, x = new Set, i = new Set, r = new Set, a = new Map, o = __m0.createForOfIteratorHelperLoose(e); !(n = o()).done;) {
        var c = n.value;
        if (!c) throw Error("相册配置包含无效相片");
        var u = c.theme + ":" + c.slot;
        if (!Number.isInteger(c.level) || c.level < 1 || x.has(c.level) || !c.photoId || i.has(c.photoId) || !Number.isInteger(c.theme) || c.theme < 1 || !Number.isInteger(c.slot) || c.slot < 1 || c.slot > 6 || r.has(u) || !c.image || !c.themeName || a.has(c.theme) && a.get(c.theme) !== c.themeName) throw Error("相册配置无效或重复：关卡 " + c.level);
        x.add(c.level), i.add(c.photoId), r.add(u), a.set(c.theme, c.themeName)
    }
}
__export("albumModel", new c), void 0
