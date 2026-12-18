// 新物品不再为每一张图做预制体。运行时用一张贴图拼出和旧预制体一样的 img 节点。
import { Node, PolygonCollider2D, Sprite, SpriteFrame, tween, UITransform, Vec2 } from 'cc';
import { hitPoints } from './HitShape';
import { artScale } from './HdArt';

export function isPackItem(id: string): boolean {
    // 新关卡图是 L16-3002-1；旧图是 3002-1。类型都在数字段。
    const m = /^(?:L\d+-)?(\d+)-\d+/.exec(String(id));
    return !!m && parseInt(m[1], 10) >= 3000;
}

export function mountFlatItem(host: { node: Node, prefabRoot: Node | null, ndImg: Node | null }, frame: SpriteFrame, id?: string) {
    const root = new Node('pack');
    root.parent = host.node;
    const img = new Node('img');
    img.parent = root;
    const ui = img.addComponent(UITransform);
    // 高清贴图按 2 倍导出，显示尺寸要缩回去
    const k = artScale(id);
    const w = frame.rect.width * k;
    const h = frame.rect.height * k;
    ui.setContentSize(w, h);
    const sprite = img.addComponent(Sprite);
    sprite.sizeMode = Sprite.SizeMode.CUSTOM;
    sprite.spriteFrame = frame;
    const collider = img.addComponent(PolygonCollider2D);
    const shaped = id ? hitPoints(id) : null;
    if (shaped && shaped.length >= 6) {
        const pts: Vec2[] = [];
        for (let i = 0; i < shaped.length; i += 2) pts.push(new Vec2(shaped[i] * w, shaped[i + 1] * h));
        collider.points = pts;
    } else {
        const hw = w / 2;
        const hh = h / 2;
        collider.points = [new Vec2(-hw, -hh), new Vec2(hw, -hh), new Vec2(hw, hh), new Vec2(-hw, hh)];
    }
    const apply = (collider as unknown as { apply?: () => void }).apply;
    if (apply) apply.call(collider);
    host.prefabRoot = root;
    host.ndImg = img;
}

export function wiggle(node: Node | null) {
    if (!node) return;
    tween(node).repeatForever(tween(node).to(0.4, { angle: 7 }).to(0.4, { angle: -7 })).start();
}

/** 躲着的团团：隔几秒抖两下，给眼尖的人一点线索。 */
export function tremble(node: Node | null) {
    if (!node) return;
    const rest = 2.6 + Math.random() * 1.6;
    tween(node).repeatForever(
        tween(node).delay(rest)
            .to(0.07, { angle: 5 }).to(0.07, { angle: -5 })
            .to(0.07, { angle: 4 }).to(0.07, { angle: -4 })
            .to(0.07, { angle: 0 })
    ).start();
}
