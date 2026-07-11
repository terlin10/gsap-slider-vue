import gsap from 'gsap';

/**
 * 輪播效果
 * @param {Array} target 圖片 DOM 物件列表
 * @param {Object} info
 * @param {Number} info.tl gsap timeline 實例
 * @param {Number} info.activeIndex 當前顯示的圖片索引
 * @param {Number} info.toIndex 目標的圖片索引
 * @param {Number} info.slideBoxWidth 輪播區塊寬度
 */
export default function (target, {
    tl,
    activeIndex,
    toIndex,
    slideBoxWidth
}) {
    const from = target[activeIndex];
    const to = target[toIndex];
    const moveLeft = toIndex > activeIndex ? -slideBoxWidth : slideBoxWidth;

    tl
        .clear()
        .to(from, { left: moveLeft }, 'slide')
        .set(to, { left: -moveLeft, display: 'block', zIndex: 1 }, 'slide')
        .to(to, { left: 0 }, 'slide')
        .call(() => {
            gsap.set(from, { clearProps: 'left' });
            gsap.set(to, { clearProps: 'left,display,z-index' });
        })
        .play();
}
