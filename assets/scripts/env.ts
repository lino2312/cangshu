// @ts-nocheck
let __exp_EDITOR, __exp_PREVIEW, __exp_DEBUG;
export {
    __exp_EDITOR as EDITOR, __exp_PREVIEW as PREVIEW, __exp_DEBUG as DEBUG
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "EDITOR":
            __exp_EDITOR = v;
            break;
        case "PREVIEW":
            __exp_PREVIEW = v;
            break;
        case "DEBUG":
            __exp_DEBUG = v;
            break;
    }
    return v;
}
__export("EDITOR", !1), __export("PREVIEW", !1), __export("DEBUG", !1)
