// @ts-nocheck
import * as __m0 from 'cc';
let __exp_ShaderPre;
export {
    __exp_ShaderPre as ShaderPre
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ShaderPre":
            __exp_ShaderPre = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
void 0, __export("ShaderPre", function() {
    function e() {
        this._shader_data = [], this._bakeRenderShaderDatas = []
    }
    e.getInstance = function() {
        return this.instance || (this.instance = new e), this.instance
    };
    var t = e.prototype;
    return t.traverseRenderShaders = function() {
        var e = this,
            t = __m0.director.getScene();
        t.getComponentsInChildren(__m0.MeshRenderer).forEach(function(t) {
            t.model && t.model.subModels.forEach(function(t) {
                t.shaders.forEach(function(t) {
                    if (-1 == t.name.indexOf("internal/editor")) {
                        for (var n = !1, x = 0; x < e._bakeRenderShaderDatas.length; x++) {
                            var i = e._bakeRenderShaderDatas[x];
                            if (t.name === i) {
                                n = !0;
                                break
                            }
                        }
                        n || e._bakeRenderShaderDatas.push(t.name)
                    }
                })
            })
        }), t.getComponentsInChildren(__m0.Sprite).forEach(function(t) {
            t.sharedMaterials.forEach(function(t) {
                t.passes.map(function(e) {
                    return e.getShaderVariant()
                }).forEach(function(t) {
                    if (-1 == t.name.indexOf("internal/editor")) {
                        for (var n = !1, x = 0; x < e._bakeRenderShaderDatas.length; x++) {
                            var i = e._bakeRenderShaderDatas[x];
                            if (t.name === i) {
                                n = !0;
                                break
                            }
                        }
                        n || e._bakeRenderShaderDatas.push(t.name)
                    }
                })
            })
        }), t.getComponentsInChildren(__m0.ParticleSystem).forEach(function(t) {
            t.sharedMaterials.forEach(function(t) {
                t && t.passes.map(function(e) {
                    return e.getShaderVariant()
                }).forEach(function(t) {
                    if (-1 == t.name.indexOf("internal/editor")) {
                        for (var n = !1, x = 0; x < e._bakeRenderShaderDatas.length; x++) {
                            var i = e._bakeRenderShaderDatas[x];
                            if (t.name === i) {
                                n = !0;
                                break
                            }
                        }
                        n || e._bakeRenderShaderDatas.push(t.name)
                    }
                })
            })
        }), t.getComponentsInChildren(__m0.ParticleSystem2D).forEach(function(t) {
            t.sharedMaterials.forEach(function(t) {
                t && t.passes.map(function(e) {
                    return e.getShaderVariant()
                }).forEach(function(t) {
                    if (-1 == t.name.indexOf("internal/editor")) {
                        for (var n = !1, x = 0; x < e._bakeRenderShaderDatas.length; x++) {
                            var i = e._bakeRenderShaderDatas[x];
                            if (t.name === i) {
                                n = !0;
                                break
                            }
                        }
                        n || e._bakeRenderShaderDatas.push(t.name)
                    }
                })
            })
        })
    }, t.exportRenderShaders = function() {
        var e = {},
            t = __m0.renderer.programLib._templates;
        for (var n in t) t[n].defines.forEach(function(t) {
            e.hasOwnProperty(t.name) || (e[t.name] = {
                type: t.type
            })
        });
        var x = new Blob([JSON.stringify({
                shaders: this._bakeRenderShaderDatas,
                defines: e
            }, null, 2)], {
                type: "application/json"
            }),
            i = URL.createObjectURL(x),
            r = document.createElement("a");
        r.href = i, r.download = "precompile-shader.json", document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(i)
    }, t.exportRenderShadersData = function() {
        var e = __m0.assetManager.bundles.get("pre_shader").getDirWithPath("shader", __m0.EffectAsset),
            t = [];
        this._shader_data.forEach(function(n) {
            var x = n.name;
            e.find(function(e) {
                return -1 != x.indexOf(e.path)
            }) && t.push({
                name: n.name,
                defines: n.defines
            })
        });
        var n = new Blob([JSON.stringify(t, null, 2)], {
                type: "application/json"
            }),
            x = URL.createObjectURL(n),
            i = document.createElement("a");
        i.href = x, i.download = "precompile-shader.json", document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(x)
    }, e
}()).instance = null, void 0
