// @ts-nocheck
let __exp_default;
export {
    __exp_default as
    default
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "default":
            __exp_default = v;
            break;
    }
    return v;
}
__export("default", new(function() {
    function e() {
        this._registry = {}, this._moduleCache = {}
    }
    var t = e.prototype;
    return t.define = function(e, t, r) {
        this._registry[e] = {
            factory: t,
            resolveMap: r
        }
    }, t.require = function(e) {
        return this._require(e)
    }, t.throwInvalidWrapper = function(e, t) {
        throw Error("Module '" + e + "' imported from '" + t + "' is expected be an ESM-wrapped CommonJS module but it doesn't.")
    }, t._require = function(e, t) {
        var r = this._moduleCache[e];
        if (r) return r.exports;
        var n = {
            id: e,
            exports: {}
        };
        return this._moduleCache[e] = n, this._tryModuleLoad(n, e), n.exports
    }, t._resolve = function(e, t) {
        return this._resolveFromInfos(e, t) || this._throwUnresolved(e, t)
    }, t._resolveFromInfos = function(e, t) {
        var r, n;
        return e in cjsInfos ? e : t && null != (r = null == (n = cjsInfos[t]) ? void 0 : n.resolveCache[e]) ? r : void 0
    }, t._tryModuleLoad = function(e, t) {
        var r = !0;
        try {
            this._load(e, t), r = !1
        } finally {
            r && delete this._moduleCache[t]
        }
    }, t._load = function(e, t) {
        var r = this._loadWrapper(t),
            n = r.factory,
            i = r.resolveMap,
            o = this._createRequire(e),
            c = i ? this._createRequireWithResolveMap("function" == typeof i ? i() : i, o) : o;
        n(e.exports, c, e)
    }, t._loadWrapper = function(e) {
        return e in this._registry ? this._registry[e] : this._loadHostProvidedModules(e)
    }, t._loadHostProvidedModules = function(e) {
        return {
            factory: function(t, r, n) {
                if ("u" < typeof require) throw Error("Current environment does not provide a require() for requiring '" + e + "'.");
                try {
                    n.exports = require(e)
                } catch (t) {
                    throw Error("Exception thrown when calling host defined require('" + e + "').", {
                        cause: t
                    })
                }
            }
        }
    }, t._createRequire = function(e) {
        var t = this;
        return function(r) {
            return t._require(r, e)
        }
    }, t._createRequireWithResolveMap = function(e, t) {
        return function(r) {
            var n = e[r];
            if (n) return t(n);
            throw Error("Unresolved specifier " + r)
        }
    }, t._throwUnresolved = function(e, t) {
        throw Error("Unable to resolve " + e + " from " + parent + ".")
    }, e
}()))
