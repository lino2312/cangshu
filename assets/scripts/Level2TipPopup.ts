// @ts-nocheck
import { _decorator, Sprite, UITransform, Widget, sys } from 'cc';
import { BaseComp } from './BaseComp';
import { uiUtil } from './UIUtil';
import { GameApp } from './GameApp';
import { ViewName } from './GameUIConfig';
import { GameLayer } from './GameLayer';
import { EDITOR } from './env';

const { ccclass } = _decorator;

@ccclass('Level2TipPopup')
export class Level2TipPopup extends BaseComp {
    onLoad() {
        super.onLoad();
        this.initView();
        this.initButton();
    }

    initView() {
        const btn = uiUtil.setNodeVisible(this.node, 'BG/btn_sure', false);
        this.scheduleOnce(() => {
            if (btn?.isValid) btn.active = true;
        }, 2);

        const game = this.getGameLayer();
        const sceneData = game?.tSceneData;
        if (sys.isBrowser && !EDITOR) {
            if (this.isUsableFrame(sceneData?.spriteFrame)) {
                this.setCapture(sceneData.spriteFrame);
                return;
            }
            game?.getSceneCapturePromise().then((cap) => {
                if (cap && this.node.isValid) this.setCapture(cap.spriteFrame);
            });
        } else if (this.isUsableFrame(sceneData?.spriteFrame)) {
            this.setCapture(sceneData.spriteFrame);
        }
    }

    isUsableFrame(frame) {
        return !!(frame && frame.isValid && frame.texture && frame.texture.isValid);
    }

    /**
     * 与 WinPopup 一致：cover 铺满遮罩框，圆角由 Mask(SPRITE_STENCIL) 裁切。
     * animation 节点 scale=0.9，线框在外侧；prefab 已把 img_map 补偿到视觉 1:1。
     * animation_Zoom 会锁 BG.scale=1，故用 contentSize 做 cover。
     */
    setCapture(spriteFrame) {
        if (!this.isUsableFrame(spriteFrame)) return;
        const mapNode = uiUtil.getNode(this.node, 'BG/animation/img_map');
        const bg = uiUtil.getNode(this.node, 'BG/animation/img_map/BG');
        if (!mapNode || !bg) return;

        const mapUt = mapNode.getComponent(UITransform);
        const bgUt = bg.getComponent(UITransform);
        const sp = bg.getComponent(Sprite);
        if (!mapUt || !bgUt || !sp) return;

        const widget = bg.getComponent(Widget);
        if (widget) widget.enabled = false;

        // 遮罩底板只参与模板，不露白
        const mapSp = mapNode.getComponent(Sprite);
        if (mapSp) mapSp.color.set(mapSp.color.r, mapSp.color.g, mapSp.color.b, 0);

        const texW = Math.max(1, spriteFrame.width);
        const texH = Math.max(1, spriteFrame.height);
        const mul = sys.isBrowser && !EDITOR ? 1 : 2;
        // 略放大避免线框内侧露缝
        const cover = Math.max(mapUt.width / texW, mapUt.height / texH) * mul * 1.02;

        sp.sizeMode = Sprite.SizeMode.CUSTOM;
        sp.spriteFrame = spriteFrame;
        bg.setPosition(0, 0, 0);
        bg.setScale(1, 1, 1);
        bgUt.setContentSize(texW * cover, texH * cover);
    }

    initButton() {
        uiUtil.addButtonEvent(this.node, 'BG/btn_sure', () => {
            GameApp.Layer.remove(ViewName.Level2TipPopup);
        });
    }

    getGameLayer() {
        const layer = GameApp.Layer.get(ViewName.GameLayer);
        return layer?.isValid ? layer.getComponent(GameLayer) : null;
    }
}
