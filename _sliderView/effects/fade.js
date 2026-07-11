import gsap from 'gsap';

/**
 * 淡入淡出效果
 * @param {Array} target 圖片 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Number} info.activeIndex 當前顯示的圖片索引
 * @param {Number} info.toIndex 目標的圖片索引
 */
export default function (target, {
    tl,
    activeIndex,
    toIndex
}) {
    const from = target[activeIndex];
    const to = target[toIndex];

    tl
        .clear()
        .set(from, { zIndex: '1' }, 'slide')
        .to(from, { opacity: 0 }, 'slide')
        .set(to, { display: 'block' }, 'slide')
        .call(() => {
            gsap.set(from, { clearProps: 'opacity,z-index' });
            gsap.set(to, { clearProps: 'display' });
        })
        .play();
}
