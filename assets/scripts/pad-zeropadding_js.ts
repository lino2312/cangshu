// @ts-nocheck
let __exp_ZeroPadding;
export {
    __exp_ZeroPadding as ZeroPadding
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ZeroPadding":
            __exp_ZeroPadding = v;
            break;
    }
    return v;
}
__export("ZeroPadding", {
    pad: function(e, t) {
        var r = e,
            n = 4 * t;
        r.clamp(), r.sigBytes += n - (e.sigBytes % n || n)
    },
    unpad: function(e) {
        for (var t = e, r = t.words, n = t.sigBytes - 1; n >= 0; n -= 1)
            if (r[n >>> 2] >>> 24 - n % 4 * 8 & 255) {
                t.sigBytes = n + 1;
                break
            }
    }
})
