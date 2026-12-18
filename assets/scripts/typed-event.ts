// @ts-nocheck
import * as __m0 from 'cc';
let __exp_TypedEvent;
export {
    __exp_TypedEvent as TypedEvent
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TypedEvent":
            __exp_TypedEvent = v;
            break;
    }
    return v;
}
var t;
void 0, __export("TypedEvent", function() {
    var e = this;
    this.listeners = [], this.listenersOnce = [], this.on = function(t) {
        return e.listeners.push(t),
            function() {
                return e.off(t)
            }
    }, this.once = function(t) {
        return e.listenersOnce.push(t),
            function() {
                return e.off(t)
            }
    }, this.off = function(t) {
        var n = e.listeners.indexOf(t);
        n > -1 && e.listeners.splice(n, 1), (n = e.listenersOnce.indexOf(t)) > -1 && e.listenersOnce.splice(n, 1)
    }, this.emit = function(t) {
        e.listeners.forEach(function(e) {
            return e(t)
        }), e.listenersOnce.forEach(function(e) {
            return e(t)
        }), e.listenersOnce = []
    }, this.pipe = function(t) {
        return e.on(function(e) {
            return t.emit(e)
        })
    }
}), void 0
