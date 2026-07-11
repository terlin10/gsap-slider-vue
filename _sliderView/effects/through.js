import gsap from 'gsap';

/**
 * 穿越效果
 * @param {Array} target 切割區塊 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Number} info.slideBoxHeight 輪播區塊高度
 */
export default function (target, {
    tl,
    slideBoxHeight
}) {
    const doms = target.map((vdom) => vdom.$el);
    const animationSettings = {
        force3D: true,
        duration: 0.4,
        stagger: 0.05,
        top: (slideBoxHeight - 10) / 2,
        height: 10,
        opacity: 0
    };

    tl
        .clear()
        .set(doms, { display: 'block' }, 'slide')
        .from(doms, animationSettings, 'slide')
        .call(() => {
            gsap.set(doms, { clearProps: 'display' });
        })
        .play();
}
