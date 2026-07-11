import gsap from 'gsap';

/**
 * 切割效果
 * @param {Array} target 切割區塊 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Object} info.blocks 切割區塊資訊
 * @param {Number} info.blocks.width 切割區塊的寬度
 * @param {Number} info.blocks.height 切割區塊的高度
 * @param {Number} info.slideBoxWidth 輪播區塊寬度
 * @param {Number} info.slideBoxHeight 輪播區塊高度
 */
export default function (target, {
    tl,
    slideBoxWidth,
    slideBoxHeight,
    blocks
}) {
    const x = (slideBoxWidth - blocks.width) / 2;
    const y = (slideBoxHeight - blocks.height) / 2;
    const doms = target.map((vdom) => vdom.$el);

    tl
        .clear()
        .set(doms, { display: 'block' }, 'slide')
        .from(doms, {
            force3D: true,
            duration: 0.4,
            stagger: 0.02,
            ease: 'none',
            left: x,
            top: y,
            opacity: 0,
            rotationY: 45,
            rotationX: -10,
            scale: 0.2,
            transformOrigin: '0 50% -250px'
        }, 'slide')
        .call(() => {
            gsap.set(doms, { clearProps: 'display' });
        })
        .play();
}
