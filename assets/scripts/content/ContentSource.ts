// 关卡资源从哪读。
// mode = local：关卡 json 在 level_pack，图片在 level_art_1 起的分包，每个不超过 3MB，不进 4MB 主包。
// mode = remote：remoteBase 是这些分包的目录地址，例如 https://cdn.example.com/hamster。
import { assetManager, AssetManager, JsonAsset, resources } from 'cc';

export const LEVEL_PACK = 'level_pack';

export interface ContentSourceConfig {
    mode: 'local' | 'remote';
    remoteBase: string;
    bundle: string;
}

const FALLBACK: ContentSourceConfig = {
    mode: 'local',
    remoteBase: '',
    bundle: LEVEL_PACK,
};

let current = FALLBACK;
let loading: Promise<ContentSourceConfig> | null = null;

export function contentSource(): ContentSourceConfig {
    return current;
}

export function loadContentSource(): Promise<ContentSourceConfig> {
    if (loading) return loading;
    loading = new Promise((resolve) => {
        resources.load('content-source', JsonAsset, (err, asset) => {
            const json = !err && asset ? asset.json as Partial<ContentSourceConfig> : null;
            if (json && (json.mode === 'local' || json.mode === 'remote')) {
                current = {
                    mode: json.mode,
                    remoteBase: json.remoteBase || '',
                    bundle: json.bundle || LEVEL_PACK,
                };
            }
            resolve(current);
        });
    });
    return loading;
}

export function loadNamedBundle(name: string): Promise<AssetManager.Bundle> {
    return loadContentSource().then((cfg) => new Promise((resolve, reject) => {
        const existing = assetManager.getBundle(name);
        if (existing) {
            resolve(existing);
            return;
        }
        const base = cfg.mode === 'remote' ? cfg.remoteBase.replace(/\/$/, '') : '';
        const target = base ? base + '/' + name : name;
        assetManager.loadBundle(target, (err, bundle) => err || !bundle ? reject(err || new Error(name + ' 加载失败')) : resolve(bundle));
    }));
}

export function loadLevelPack(): Promise<AssetManager.Bundle> {
    return loadContentSource().then((cfg) => loadNamedBundle(cfg.bundle || LEVEL_PACK));
}
