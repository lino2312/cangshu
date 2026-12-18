// 被别的东西压着的物品稍微暗一点，露在最上面、能点的保持原色——一眼看得出谁在上谁在下。
import { Color, isValid, Node, Sprite, Tween, tween } from 'cc';

const LIT = new Color(255, 255, 255, 255);
const DIM = new Color(158, 156, 174, 255);

type Item = {
    ndImg: Node | null,
    getRect: () => unknown,
    getSiblingIndex: () => number,
    _dim?: boolean,
};
type Board = {
    _tItems: Item[],
    isCovered: (item: Item, rect: unknown, index: number) => boolean,
    _gameLayer?: { _levelConfig?: { exact?: boolean } | null },
    _shadeWait?: number,
    _shadeDirty?: boolean,
};

/** 物品直接从整图里抠出来的关卡：画面要和整图一模一样，不能再压暗。 */
function keepsOriginalLook(board: Board): boolean {
    const cfg = board._gameLayer && board._gameLayer._levelConfig;
    return !!(cfg && cfg.exact);
}

/** 物品有增减时调用，下一帧重算。 */
export function touch(board: Board | null | undefined) {
    if (board) board._shadeDirty = true;
}

/** 每帧调用。有变化立刻重算，平时每隔一小会儿补算一次（图片晚到、物品放回等情况）。 */
export function tick(board: Board | null | undefined, dt: number) {
    if (!board || !board._tItems) return;
    if (keepsOriginalLook(board)) return;
    board._shadeWait = (board._shadeWait || 0) - dt;
    if (!board._shadeDirty && board._shadeWait > 0) return;
    board._shadeDirty = false;
    board._shadeWait = 0.6;
    for (const item of board._tItems) {
        const img = item.ndImg;
        if (!img || !isValid(img, true)) continue;
        const sprite = img.getComponent(Sprite);
        if (!sprite || !sprite.spriteFrame) continue;
        const dim = board.isCovered(item, item.getRect(), item.getSiblingIndex());
        if (item._dim === dim) continue;
        const first = item._dim === undefined;
        item._dim = dim;
        Tween.stopAllByTarget(sprite);
        if (first) sprite.color = dim ? DIM : LIT;
        else tween(sprite).to(0.18, { color: dim ? DIM : LIT }).start();
    }
}
