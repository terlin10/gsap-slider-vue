import gsap from 'gsap';

/**
 * 對齊效果
 * @param {Array} target 切割區塊 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Number} info.slideBoxWidth 輪播區塊寬度
 * @param {Number} info.slideBoxHeight 輪播區塊高度
 */
export default function (target, {
    tl,
    slideBoxWidth,
    slideBoxHeight
}) {
    const doms = target.map((vdom) => vdom.$el);
    const animationSettings = {
        force3D: true,
        duration: 0.4,
        ease: 'expo.inOut',
        stagger: 0.1,
        delay: 0.02,
        left: slideBoxWidth,
        top: (slideBoxHeight - (slideBoxHeight / 2)) / 2,
        height: slideBoxHeight / 2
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
