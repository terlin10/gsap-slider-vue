import gsap from 'gsap';

/**
 * 向下滑動效果
 * @param {Array} target 圖片 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Number} info.activeIndex 當前顯示的圖片索引
 * @param {Number} info.toIndex 目標的圖片索引
 * @param {Number} info.slideBoxHeight 輪播區塊高度
 */
export default function (target, {
    tl,
    activeIndex,
    toIndex,
    slideBoxHeight
}) {
    const from = target[activeIndex];
    const to = target[toIndex];

    tl
        .clear()
        .to(from, { top: slideBoxHeight }, 'slide')
        .set(to, { top: -slideBoxHeight, display: 'block', zIndex: 1 }, 'slide')
        .to(to, { top: 0 }, 'slide')
        .call(() => {
            gsap.set(from, { clearProps: 'top' });
            gsap.set(to, { clearProps: 'top,display,z-index' });
        })
        .play();
}
