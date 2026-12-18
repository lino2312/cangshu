// 本地 100 关。远端模式不介入，开局仍走原来的服务器。
import { JsonAsset } from 'cc';
import { contentSource, loadContentSource, loadLevelPack } from './ContentSource';
import { readStars } from './CrySession';

export async function isLocalMode(): Promise<boolean> {
    const cfg = await loadContentSource();
    return cfg.mode === 'local';
}

export function prepare(model: { nMaxLevel: number }) {
    void loadContentSource();
    if (contentSource().mode === 'local') model.nMaxLevel = Math.max(model.nMaxLevel, 100);
}

export function blocksLevel(level: number): boolean {
    return contentSource().mode === 'local' && level > 100;
}

export async function enterLocalLevel(level: number): Promise<any> {
    const cfg = await loadContentSource();
    if (cfg.mode !== 'local') return null;
    if (level < 1 || level > 100) return null;
    const bundle = await loadLevelPack();
    return new Promise((resolve, reject) => {
        bundle.load('level/level_' + level, JsonAsset, (err, asset) => {
            if (err || !asset) reject(err || new Error('缺少第 ' + level + ' 关'));
            else resolve(asset.json);
        });
    });
}

export async function buildLevelList(currentLevel: number) {
    const bundle = await loadLevelPack();
    const catalog = await new Promise<any[]>((resolve, reject) => {
        bundle.load('catalog', JsonAsset, (err, asset) => {
            if (err || !asset) reject(err || new Error('缺少关卡目录'));
            else resolve(asset.json as any[]);
        });
    });
    const stars = readStars();
    return {
        totalLevel: catalog.length,
        currentLevel: Math.max(1, Math.min(catalog.length, currentLevel)),
        realPlayLevel: Math.max(1, Math.min(catalog.length, currentLevel)),
        levels: catalog.map((row) => ({
            level: row.level,
            name: row.name,
            stars: stars[String(row.level)] || 0,
            isNew: false,
            minUseTime: 0,
        })),
    };
}
