// @ts-nocheck
let __exp_NoPadding;
export {
    __exp_NoPadding as NoPadding
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "NoPadding":
            __exp_NoPadding = v;
            break;
    }
    return v;
}
__export("NoPadding", {
    pad: function() {},
    unpad: function() {}
})
