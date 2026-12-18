// The game was built against Creator 3.8.5, where tweens keep running on inactive nodes.
// 3.8.7 binds tweens to the node active state by default, which freezes delayed UI reveals.
import { Sprite, Tween } from 'cc';

const proto = Tween.prototype as any;
const origBind = proto.bindNodeState;
proto.bindNodeState = function (isBindNodeState: boolean) {
    this.__bindExplicit = true;
    return origBind.call(this, isBindNodeState);
};
const origStart = proto.start;
proto.start = function (...args: any[]) {
    if (!this.__bindExplicit) this._isBindNodeState = false;
    return origStart.apply(this, args);
};

// Runtime-captured frames get destroyed between levels while popups still reference them;
// rendering a destroyed frame throws inside the batcher and stops the whole frame loop.
const spriteProto = Sprite.prototype as any;
const origRender = spriteProto._render;
spriteProto._render = function (render: any) {
    const sf = this._spriteFrame;
    if (sf && (!sf.isValid || !sf.texture)) return;
    return origRender.call(this, render);
};
