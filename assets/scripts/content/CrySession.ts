// 哭闹值。找到团团之前按关卡 cryRate 上涨，满了走原来的超时失败。
// 星星：关卡带 star3 / star2（秒）时，看多快找到团团；没有就看本局哭闹峰值。
import { GameApp } from '../GameApp';
import { EGameState } from '../GameConfig';

const STAR_KEY = 'hamster_level_stars';
const BEST_KEY = 'hamster_find_best';

export class CrySession {
    level = 0;
    value = 0;
    peak = 0;
    found = false;
    rate = 0;
    foundAt = -1;       // 第几秒找到团团
    star3 = 0;          // 这么多秒内找到 3 星
    star2 = 0;          // 这么多秒内找到 2 星

    begin(level: number, rate: number, config?: { star3?: number, star2?: number } | null) {
        if (level === this.level) return;
        this.restart(level, rate, config);
    }

    /** 每次开局（包括重玩同一关）都从头算。 */
    restart(level: number, rate: number, config?: { star3?: number, star2?: number } | null) {
        this.level = level;
        this.value = 0;
        this.peak = 0;
        this.found = false;
        this.foundAt = -1;
        this.rate = rate || 0;
        this.star3 = config && config.star3 || 0;
        this.star2 = config && config.star2 || 0;
    }

    observe(layer: { eGameState: number }, dt: number): boolean {
        if (layer.eGameState !== EGameState.Playing || this.found || this.rate <= 0) return false;
        this.value = Math.min(100, this.value + this.rate * dt);
        if (this.value > this.peak) this.peak = this.value;
        return this.value >= 100;
    }

    markFound(time?: number) {
        if (this.found) return;
        this.found = true;
        if (typeof time === 'number' && time >= 0) this.foundAt = time;
    }

    /** 看视频续关后清掉哭闹，避免一回来又立刻超时。 */
    calm() {
        this.value = 0;
    }

    /** 按用时算星。elapsed：还没找到时拿当前用时预估。 */
    starsAt(elapsed: number): number {
        if (elapsed <= this.star3) return 3;
        if (elapsed <= this.star2) return 2;
        return 1;
    }

    stars(): number {
        if (this.star3 > 0) return this.foundAt >= 0 ? this.starsAt(this.foundAt) : 1;
        if (this.peak <= 40) return 3;
        if (this.peak <= 70) return 2;
        return 1;
    }
}

export const crySession = new CrySession();

function readMap(key: string): Record<string, number> {
    try {
        const raw = GameApp.storage.get(key, '');
        return raw ? JSON.parse(String(raw)) : {};
    } catch (e) {
        return {};
    }
}

export function readStars(): Record<string, number> {
    return readMap(STAR_KEY);
}

export function saveStars(level: number, stars: number) {
    const all = readStars();
    const prev = all[String(level)] || 0;
    if (stars > prev) all[String(level)] = stars;
    GameApp.storage.set(STAR_KEY, JSON.stringify(all));
}

/** 每关找到团团的最快用时（秒）。返回这次是不是新纪录。 */
export function saveFindTime(level: number, seconds: number): boolean {
    const all = readMap(BEST_KEY);
    const prev = all[String(level)];
    if (prev > 0 && prev <= seconds) return false;
    all[String(level)] = Math.round(seconds * 10) / 10;
    GameApp.storage.set(BEST_KEY, JSON.stringify(all));
    return true;
}

export function bestFindTime(level: number): number {
    return readMap(BEST_KEY)[String(level)] || 0;
}
