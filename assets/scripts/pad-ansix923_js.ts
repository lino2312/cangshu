// @ts-nocheck
let __exp_AnsiX923;
export {
    __exp_AnsiX923 as AnsiX923
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AnsiX923":
            __exp_AnsiX923 = v;
            break;
    }
    return v;
}
__export("AnsiX923", {
    pad: function(e, t) {
        var r = e,
            n = r.sigBytes,
            i = 4 * t,
            o = i - n % i,
            c = n + o - 1;
        r.clamp(), r.words[c >>> 2] |= o << 24 - c % 4 * 8, r.sigBytes += o
    },
    unpad: function(e) {
        var t = e,
            r = 255 & t.words[t.sigBytes - 1 >>> 2];
        t.sigBytes -= r
    }
})
