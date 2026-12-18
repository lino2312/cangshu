// 团团躲在物品下面。上面的东西拿开后点到它算“找到”：越快找到星越多。
// 顶栏中间有一个计时：还没找到时显示已经找了多久、现在找到能拿几星。
import { Color, isValid, Label, Node, Sprite, Tween, tween, UITransform, Vec3, Widget } from 'cc';
import { GameApp } from '../GameApp';
import { itemAssets } from '../ItemAssets';
import { Sound } from '../SoundConfig';
import { crySession, saveFindTime } from './CrySession';
import { artScale } from './HdArt';

export const HAMSTER_KIND = 'hamster';

const FOUND_POSE = '3900-9';
const CHIP = 'hamsterTimer';
const CREAM = new Color(255, 245, 218);
const GOLD = new Color(255, 214, 92);
const OUTLINE = new Color(78, 38, 12);

type Layer = {
    node: Node,
    _nLevel: number,
    _nCurTime: number,
    _levelConfig: { content: { kind?: string }[] } | null,
    trackZsLevelProgress: () => void,
    checkGameWin: () => void,
};

// 计时从玩家第一次点物品开始，看教学、看画面的时间不算。-1 表示还没开始。
let startAt = -1;

function searched(layer: Layer): number {
    return startAt < 0 ? 0 : Math.max(0, (layer._nCurTime || 0) - startAt);
}

/** 玩家点了一件物品（不管点没点中）。 */
export function tapped(layer: Layer) {
    if (startAt < 0 && layer) startAt = layer._nCurTime || 0;
}

function starText(n: number): string {
    return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
}

function clock(seconds: number): string {
    const t = Math.max(0, Math.floor(seconds));
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}

function chipOf(layer: Layer, create: boolean): Node | null {
    const bar = layer.node.getChildByName('ndAdapterUI');
    if (!bar) return null;
    let chip = bar.getChildByName(CHIP);
    if (chip || !create) return chip;
    chip = new Node(CHIP);
    chip.layer = bar.layer;
    chip.parent = bar;
    chip.addComponent(UITransform).setContentSize(320, 40);
    const label = chip.addComponent(Label);
    label.string = ''; // Cocos 默认是 "label"，避免星级阈值未就绪时顶栏露出占位文案
    label.fontSize = 27;
    label.lineHeight = 40;
    label.color = CREAM;
    label.enableOutline = true;
    label.outlineColor = OUTLINE;
    label.outlineWidth = 3;
    label.horizontalAlign = Label.HorizontalAlign.CENTER;
    const widget = chip.addComponent(Widget);
    widget.isAlignTop = true;
    widget.top = 32;
    widget.isAlignHorizontalCenter = true;
    widget.horizontalCenter = 0;
    widget.updateAlignment();
    return chip;
}

function hasHamster(layer: Layer): boolean {
    const cfg = layer._levelConfig;
    return !!cfg && cfg.content.some((e) => e && e.kind === HAMSTER_KIND);
}

/** 开局调用。restored：从存档接着玩时传进来的进度。 */
export function setupHud(layer: Layer, restored?: { elapsed: number, remaining: number[] } | null) {
    const on = hasHamster(layer);
    const chip = chipOf(layer, on);
    if (!chip) return;
    chip.active = on;
    if (!on) return;
    const cfg = layer._levelConfig!;
    startAt = restored ? 0 : -1;
    if (restored && !restored.remaining.some((i) => cfg.content[i] && cfg.content[i].kind === HAMSTER_KIND)) {
        crySession.markFound(restored.elapsed);
    }
    (chip as unknown as { _shown?: string })._shown = '';
    tickHud(layer);
}

export function tickHud(layer: Layer) {
    const chip = chipOf(layer, false);
    if (!chip || !chip.active) return;
    const now = searched(layer);
    const found = crySession.found && crySession.foundAt >= 0;
    // 有 star3 时预览/结算星级；没有时只显示找团团计时（星级走哭闹峰值）
    const text = found
        ? '找到团团 ' + clock(crySession.foundAt) + ' ' + starText(crySession.stars())
        : crySession.star3 > 0
            ? '找团团 ' + clock(now) + ' ' + starText(crySession.starsAt(now))
            : '找团团 ' + clock(now);
    const state = chip as unknown as { _shown?: string };
    if (state._shown === text) return;
    state._shown = text;
    const label = chip.getComponent(Label)!;
    label.string = text;
    label.color = found ? GOLD : CREAM;
}

/** 点到了团团。item 是 Part3Item，board 是 Part3ItemMgr。 */
export function found(item: { node: Node, ndImg: Node | null }, board: { gameLayer: Layer, delItem: (e: unknown) => void }) {
    const layer = board.gameLayer;
    tapped(layer);
    const time = searched(layer);
    crySession.markFound(time);
    const stars = crySession.stars();
    const record = saveFindTime(layer._nLevel, time);
    board.delItem(item);
    tickHud(layer);
    GameApp.audio.playEffect(Sound.orderCompleteNice);
    GameApp.Layer.toast('找到团团啦！用时 ' + time.toFixed(1) + ' 秒 ' + starText(stars) + (record ? ' 新纪录' : ''));

    const finish = () => {
        if (!isValid(layer.node, true)) return;
        layer.trackZsLevelProgress();
        layer.checkGameWin();
    };
    const node = item.node;
    const img = item.ndImg;
    const stage = layer.node.getChildByName('ndAction');
    if (!isValid(node, true) || !img || !stage) {
        if (isValid(node, true)) node.destroy();
        finish();
        return;
    }
    Tween.stopAllByTarget(img);
    img.angle = 0;
    const at = node.worldPosition.clone();
    const size = node.worldScale.clone();
    node.removeFromParent();
    node.parent = stage;
    node.setWorldPosition(at);
    node.setWorldScale(size);
    node.angle = 0;

    // 换成欢呼的姿势
    itemAssets.loadSpriteFrame(FOUND_POSE).then((frame) => {
        if (!frame || !isValid(img, true)) return;
        const k = artScale(FOUND_POSE);
        img.getComponent(UITransform)!.setContentSize(frame.rect.width * k, frame.rect.height * k);
        img.getComponent(Sprite)!.spriteFrame = frame;
    }).catch(() => undefined);

    const s = Math.abs(node.scale.x);
    const big = new Vec3(s * 1.7, s * 1.7, 1);
    const mid = new Vec3(s * 1.5, s * 1.5, 1);
    const home = node.position.clone();
    const up = home.clone().add3f(0, 70, 0);
    const hop = up.clone().add3f(0, 28, 0);
    const chip = chipOf(layer, false);
    const goal = chip && chip.active ? chip.worldPosition.clone() : null;
    let seq = tween(node)
        .to(0.18, { position: up, scale: big }, { easing: 'backOut' })
        .to(0.12, { scale: mid })
        .to(0.13, { position: hop }, { easing: 'quadOut' }).to(0.13, { position: up }, { easing: 'quadIn' })
        .to(0.13, { position: hop }, { easing: 'quadOut' }).to(0.13, { position: up }, { easing: 'quadIn' })
        .delay(0.3);
    seq = goal
        ? seq.to(0.32, { worldPosition: goal, scale: new Vec3(s * 0.25, s * 0.25, 1) }, { easing: 'quadIn' })
        : seq.to(0.2, { scale: new Vec3(0.01, 0.01, 1) }, { easing: 'quadIn' });
    seq.call(() => {
        if (isValid(node, true)) node.destroy();
        finish();
    }).start();
}
