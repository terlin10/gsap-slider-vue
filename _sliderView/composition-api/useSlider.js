import { ref, toRefs, reactive, computed, watch, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import { useElementSize, useElementHover, useSwipe } from '@vueuse/core';
import blockConfig from '../blockConfig.js';
import slide from '../effects/slide.js';
import slideLeft from '../effects/slideLeft.js';
import slideDown from '../effects/slideDown.js';
import fade from '../effects/fade.js';
import clip from '../effects/clip.js';
import align from '../effects/align.js';
import cover from '../effects/cover.js';
import waterfall from '../effects/waterfall.js';
import through from '../effects/through.js';

export default (props, { emit }) => {
    const { slider, duration, ease, effect, delay } = toRefs(props);
    const activeIndex = ref(0); // 當前索引
    const toIndex = ref(null); // 目標索引
    const isAnimating = ref(false); // 是否正在動畫中
    const curSlide = computed(() => slider.value[activeIndex.value] || {}); // 當前輪播資料
    const nextSlide = computed(() => slider.value[toIndex.value] || {}); // 目標輪播資料
    const smallSlider = computed(() => slider.value.map((item) => item.small)); // 輪播小圖資料
    const hasSmallSlider = computed(() => smallSlider.value.some((item) => !!item)); // 是否有輪播小圖
    const delayMs = computed(() => curSlide.value.delay || delay.value); // 延遲時間
    const isLast = computed(() => activeIndex.value === slider.value.length - 1); // 是否為最後一張
    const isFirst = computed(() => activeIndex.value === 0); // 是否為第一張

    // dom info
    const elSliderWrap = ref(null); // 輪播區塊容器 el
    const elSliderBox = ref(null); // 輪播區塊 el
    const elSliderImage = ref(null); // 輪播圖 el
    const elBlock = ref(null); // 切割區塊 el
    const { width: slideBoxWidth, height: slideBoxHeight } = useElementSize(elSliderBox); // 輪播區塊寬度
    const isHover = useElementHover(elSliderWrap); // 滑鼠是否在輪播區域內
    const { isSwiping, direction } = useSwipe(elSliderBox); // 滑動方向
    const blocks = reactive({ // 切割區塊資料
        hasBlocks: computed(() => !!blockConfig[effect.value]), // 是否有切割區塊
        col: computed(() => blockConfig[effect.value].col || 0),
        row: computed(() => blockConfig[effect.value].row || 0),
        width: computed(() => slideBoxWidth.value / blocks.col),
        height: computed(() => slideBoxHeight.value / blocks.row),
        src: computed(() => nextSlide.value.image || ''),
        num: computed(() => {
            if (blocks.hasBlocks) {
                return blocks.col * blocks.row;
            }

            return 0;
        })
    });

    // timeline
    const tl = ref(
        gsap.timeline({
            paused: true,
            defaults: {
                duration: duration.value / 1000,
                ease: ease.value
            },
            onStart: () => {
                isAnimating.value = true;
                emit('start', { from: activeIndex.value, to: toIndex.value });
            },
            onComplete: () => {
                isAnimating.value = false;
                activeIndex.value = toIndex.value;
                toIndex.value = null;
                emit('end', activeIndex.value);
            }
        })
    );

    const effectFn = computed(() => { // 動畫效果函數
        const fnList = {
            slide,
            'slide-left': slideLeft,
            'slide-down': slideDown,
            fade,
            clip,
            align,
            cover,
            waterfall,
            through
        };

        return fnList[effect.value] || slide;
    });

    /**
     * 設定輪播索引
     * @param {Number} index 目標索引
     */
    const setIndex = (index) => {
        if (isAnimating.value || index === activeIndex.value) {
            return;
        }

        toIndex.value = index;

        const info = reactive({
            tl,
            activeIndex,
            toIndex,
            slideBoxWidth,
            slideBoxHeight,
            blocks
        });

        if (blocks.hasBlocks) {
            effectFn.value(elBlock.value, info);
            return;
        }
        effectFn.value(elSliderImage.value, info);
    };

    const onClick = (elemInfo) => {
        if (elemInfo.onRedirect) {
            elemInfo.onRedirect();
        }
    };

    watch(isSwiping, (value, oldValue) => {
        if (slider.value.length <= 1) {
            return;
        }

        if (!value && oldValue && direction.value) {
            if (direction.value === 'LEFT') {
                setIndex(toIndex.value = isLast.value ? 0 : activeIndex.value + 1);
            }

            if (direction.value === 'RIGHT') {
                setIndex(isFirst.value ? slider.value.length - 1 : activeIndex.value - 1);
            }
        }
    });

    onBeforeUnmount(() => {
        tl.value.kill();
    });

    return {
        activeIndex, // 當前索引
        toIndex, // 目標索引
        isAnimating, // 是否正在動畫中
        isHover, // 是否滑鼠移入
        isFirst, // 是否為第一張
        isLast, // 是否為最後一張
        delayMs, // 延遲時間
        blocks, // 切割數量
        smallSlider, // 輪播小圖資料
        hasSmallSlider, // 是否有輪播小圖

        // methods
        setIndex,
        onClick,

        // dom info
        elSliderWrap,
        elSliderBox,
        elSliderImage,
        slideBoxWidth,
        slideBoxHeight,
        elBlock
    };
};
