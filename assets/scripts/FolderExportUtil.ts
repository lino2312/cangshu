// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_FolderExportUtil;
export {
    __exp_FolderExportUtil as FolderExportUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "FolderExportUtil":
            __exp_FolderExportUtil = v;
            break;
    }
    return v;
}
var t, x;
void 0, __export("FolderExportUtil", function() {
    function e() {
        this._directory = null
    }
    e.isSupported = function() {
        return "u" > typeof window && "function" == typeof window.showDirectoryPicker
    };
    var x, i, r = e.prototype;
    return r.chooseDirectory = (x = __m0.asyncToGenerator(function() {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(t = e.isSupported() ? window.showDirectoryPicker : null)) return [2, !1];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), x = this, i = "_directory", [4, t({
                        mode: "readwrite"
                    })];
                case 2:
                    return [2, (x[i] = n.sent(), !!this._directory)];
                case 3:
                    return r = n.sent(), [2, (console.warn("[FolderExportUtil] 未选择导出目录，改为逐个下载", r), !1)];
                case 4:
                    return [2]
            }
        })
    }), function() {
        return x.apply(this, arguments)
    }), i = __m0.asyncToGenerator(function(t, x) {
        var i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(i = this._directory)) return [2, e.download(t, x)];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 6, , 7]), [4, i.getFileHandle(t, {
                        create: !0
                    })];
                case 2:
                    return [4, n.sent().createWritable()];
                case 3:
                    return [4, (r = n.sent()).write(x)];
                case 4:
                    return n.sent(), [4, r.close()];
                case 5:
                    return [2, (n.sent(), !0)];
                case 6:
                    return a = n.sent(), [2, (console.error("[FolderExportUtil] 写入文件失败：" + t, a), !1)];
                case 7:
                    return [2]
            }
        })
    }), r.writeFile = function(e, t) {
        return i.apply(this, arguments)
    }, e.download = function(e, t) {
        var n = URL.createObjectURL(t),
            x = document.createElement("a");
        return x.href = n, x.download = e, document.body.appendChild(x), x.click(), x.remove(), window.setTimeout(function() {
            return URL.revokeObjectURL(n)
        }, 1e4), !0
    }, e
}()), void 0
