// @ts-nocheck
import {
    _type_of as _type_of
} from './_swc_runtime';
let __exp_extends, __exp_setPrototypeOf, __exp_construct, __exp_applyDecoratedDescriptor, __exp_arrayLikeToArray, __exp_assertThisInitialized, __exp_asyncToGenerator, __exp_createClass, __exp_createForOfIteratorHelperLoose, __exp_inheritsLoose, __exp_initializerDefineProperty, __exp_isNativeReflectConstruct, __exp_objectWithoutPropertiesLoose, __exp_toPrimitive, __exp_toPropertyKey, __exp_unsupportedIterableToArray;
export {
    __exp_extends as extends, __exp_setPrototypeOf as setPrototypeOf, __exp_construct as construct, __exp_applyDecoratedDescriptor as applyDecoratedDescriptor, __exp_arrayLikeToArray as arrayLikeToArray, __exp_assertThisInitialized as assertThisInitialized, __exp_asyncToGenerator as asyncToGenerator, __exp_createClass as createClass, __exp_createForOfIteratorHelperLoose as createForOfIteratorHelperLoose, __exp_inheritsLoose as inheritsLoose, __exp_initializerDefineProperty as initializerDefineProperty, __exp_isNativeReflectConstruct as isNativeReflectConstruct, __exp_objectWithoutPropertiesLoose as objectWithoutPropertiesLoose, __exp_toPrimitive as toPrimitive, __exp_toPropertyKey as toPropertyKey, __exp_unsupportedIterableToArray as unsupportedIterableToArray
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "extends":
            __exp_extends = v;
            break;
        case "setPrototypeOf":
            __exp_setPrototypeOf = v;
            break;
        case "construct":
            __exp_construct = v;
            break;
        case "applyDecoratedDescriptor":
            __exp_applyDecoratedDescriptor = v;
            break;
        case "arrayLikeToArray":
            __exp_arrayLikeToArray = v;
            break;
        case "assertThisInitialized":
            __exp_assertThisInitialized = v;
            break;
        case "asyncToGenerator":
            __exp_asyncToGenerator = v;
            break;
        case "createClass":
            __exp_createClass = v;
            break;
        case "createForOfIteratorHelperLoose":
            __exp_createForOfIteratorHelperLoose = v;
            break;
        case "inheritsLoose":
            __exp_inheritsLoose = v;
            break;
        case "initializerDefineProperty":
            __exp_initializerDefineProperty = v;
            break;
        case "isNativeReflectConstruct":
            __exp_isNativeReflectConstruct = v;
            break;
        case "objectWithoutPropertiesLoose":
            __exp_objectWithoutPropertiesLoose = v;
            break;
        case "toPrimitive":
            __exp_toPrimitive = v;
            break;
        case "toPropertyKey":
            __exp_toPropertyKey = v;
            break;
        case "unsupportedIterableToArray":
            __exp_unsupportedIterableToArray = v;
            break;
    }
    return v;
}

function t(e, t, r, n, i, o, c) {
    try {
        var a = e[o](c),
            f = a.value
    } catch (e) {
        return void r(e)
    }
    a.done ? t(f) : Promise.resolve(f).then(n, i)
}

function r(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, x(n.key), n)
    }
}

function n() {
    return (n = __export("extends", Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    })).apply(this, arguments)
}

function i(t, r) {
    return (i = __export("setPrototypeOf", Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
        return e.__proto__ = t, e
    }))(t, r)
}

function o() {
    if ("u" < typeof Reflect || !Reflect.construct || Reflect.construct.sham) return !1;
    if ("function" == typeof Proxy) return !0;
    try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
    } catch (e) {
        return !1
    }
}

function c(t, r, n) {
    return (c = o() ? __export("construct", Reflect.construct.bind()) : __export("construct", function(e, t, r) {
        var n = [null];
        n.push.apply(n, t);
        var o = new(Function.bind.apply(e, n));
        return r && i(o, r.prototype), o
    })).apply(null, arguments)
}

function a(e, t) {
    if (e) {
        if ("string" == typeof e) return f(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? f(e, t) : void 0
    }
}

function f(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n
}

function s(e, t) {
    if ("object" != (void 0 === e ? "undefined" : _type_of._(e)) || null === e) return e;
    var r = e[Symbol.toPrimitive];
    if (void 0 !== r) {
        var n = r.call(e, t || "default");
        if ("object" != (void 0 === n ? "undefined" : _type_of._(n))) return n;
        throw TypeError("@@toPrimitive must return a primitive value.")
    }
    return ("string" === t ? String : Number)(e)
}

function x(e) {
    var t = s(e, "string");
    return "symbol" == (void 0 === t ? "undefined" : _type_of._(t)) ? t : String(t)
}
__export({
    applyDecoratedDescriptor: function(e, t, r, n, i) {
        var o = {};
        return Object.keys(n).forEach(function(e) {
            o[e] = n[e]
        }), o.enumerable = !!o.enumerable, o.configurable = !!o.configurable, ("value" in o || o.initializer) && (o.writable = !0), o = r.slice().reverse().reduce(function(r, n) {
            return n(e, t, r) || r
        }, o), i && void 0 !== o.initializer && (o.value = o.initializer ? o.initializer.call(i) : void 0, o.initializer = void 0), void 0 === o.initializer && (Object.defineProperty(e, t, o), o = null), o
    },
    arrayLikeToArray: f,
    assertThisInitialized: function(e) {
        if (void 0 === e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
    },
    asyncToGenerator: function(e) {
        return function() {
            var r = this,
                n = arguments;
            return new Promise(function(i, o) {
                var c = e.apply(r, n);

                function a(e) {
                    t(c, i, o, a, f, "next", e)
                }

                function f(e) {
                    t(c, i, o, a, f, "throw", e)
                }
                a(void 0)
            })
        }
    },
    construct: c,
    createClass: function(e, t, n) {
        return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
            writable: !1
        }), e
    },
    createForOfIteratorHelperLoose: function(e, t) {
        var r = "u" > typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (r) return (r = r.call(e)).next.bind(r);
        if (Array.isArray(e) || (r = a(e)) || t && e && "number" == typeof e.length) {
            r && (e = r);
            var n = 0;
            return function() {
                return n >= e.length ? {
                    done: !0
                } : {
                    done: !1,
                    value: e[n++]
                }
            }
        }
        throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    },
    extends: n,
    inheritsLoose: function(e, t) {
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, i(e, t)
    },
    initializerDefineProperty: function(e, t, r, n) {
        r && Object.defineProperty(e, t, {
            enumerable: r.enumerable,
            configurable: r.configurable,
            writable: r.writable,
            value: r.initializer ? r.initializer.call(n) : void 0
        })
    },
    isNativeReflectConstruct: o,
    objectWithoutPropertiesLoose: function(e, t) {
        if (null == e) return {};
        var r, n, i = {},
            o = Object.keys(e);
        for (n = 0; n < o.length; n++) r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
        return i
    },
    setPrototypeOf: i,
    toPrimitive: s,
    toPropertyKey: x,
    unsupportedIterableToArray: a
})
