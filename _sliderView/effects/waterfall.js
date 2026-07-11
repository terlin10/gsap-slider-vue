import gsap from 'gsap';

/**
 * 瀑布效果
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

    tl
        .clear()
        .set(doms, { display: 'block' }, 'slide')
        .from(doms, {
            duration: 0.4,
            ease: 'expo.inOut',
            stagger: 0.03,
            top: -slideBoxHeight
        }, 'slide')
        .call(() => {
            gsap.set(doms, { clearProps: 'display' });
        })
        .play();
}
