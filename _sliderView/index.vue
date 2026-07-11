<template>
    <div ref="elSliderWrap" :class="['slider-wrap', `effect-${effect}`, {'is-animation': isAnimating}]">
        <div
            ref="elSliderBox"
            class="slider-box"
        >
            <!-- 佔位用 -->
            <img
                v-if="slider[0]"
                :src="slider[0].image"
                class="slider-placeholder"
            />
            <!-- 輪播圖片 -->
            <img
                v-for="(slide, index) in slider"
                :key="`slide-${index}`"
                :ref="`elSliderImage`"
                :src="slide.image"
                :class="[
                    'slider-image',
                    {
                        'is-active': index === activeIndex,
                        'is-entry': index === toIndex,
                        'has-link': slide.onRedirect
                    }
                ]"
                @click="onClick(slide)"
            />
            <!-- 切割區塊 -->
            <slider-block
                v-for="(num, index) in blocks.num"
                ref="elBlock"
                :key="`block-${index}`"
                :index="index"
                :src="blocks.src"
                :col="blocks.col"
                :width="blocks.width"
                :height="blocks.height"
                :resource-size="[slideBoxWidth, slideBoxHeight]"
            />
            <!-- 小圖 -->
            <small-slider
                v-if="hasSmallSlider"
                :slider="smallSlider"
                :direction="smallDirection"
                :duration="duration"
                :ease="ease"
                :current="activeIndex"
                :x="smallX"
                :y="smallY"
                :to-index="toIndex"
            />
        </div>
        <!-- 分頁器 -->
        <slot
            name="pagination"
            :current="toIndex === null ? activeIndex : toIndex"
            :set-index="setIndex"
            :total="slider.length"
        >
            <slider-pagination
                v-if="pagination"
                v-show="slider.length > 1"
                ref="elPageination"
                :total="slider.length"
                :active-index="toIndex === null ? activeIndex : toIndex"
                @change="setIndex($event)"
            />
        </slot>
        <!-- 左右箭頭 -->
        <slot
            name="arrows"
            :current="toIndex === null ? activeIndex : toIndex"
            :set-index="setIndex"
            :total="slider.length"
        >
            <template v-if="arrows">
                <div
                    v-show="slider.length > 1"
                    class="slider-arrow slider-arrow-prev"
                    @click="setIndex(isFirst ? slider.length - 1 : activeIndex - 1)"
                >
                    <icon name="angle-left" scale="1.5" />
                </div>
                <div
                    v-show="slider.length > 1"
                    class="slider-arrow slider-arrow-next"
                    @click="setIndex(isLast ? 0 : activeIndex + 1)"
                >
                    <icon name="angle-right" scale="1.5" />
                </div>
            </template>
        </slot>
        <!-- 自動播放觸發器 -->
        <slider-timer
            v-if="autoPlay && slider.length > 1"
            :stop="isHover || isAnimating"
            :delay="delayMs"
            @next="setIndex(isLast ? 0 : activeIndex + 1)"
        />
    </div>
</template>

<script>
import sliderPagination from './components/sliderPagination.vue';
import sliderTimer from './components/sliderTimer.js';
import sliderBlock from './components/sliderBlock.vue';
import smallSlider from './components/smallSlider.vue';
import useSlider from './composition-api/useSlider.js';

export default {
    components: {
        sliderPagination,
        sliderTimer,
        sliderBlock,
        smallSlider
    },
    props: {
        autoPlay: { // 自動播放
            type: Boolean,
            default: true
        },
        pagination: { // 分頁器
            type: Boolean,
            default: true
        },
        arrows: { // 箭頭
            type: Boolean,
            default: false
        },
        delay: { // 停留時間
            type: Number,
            default: 3000
        },
        duration: { // 動畫時間 only for effect: 'slide-left', 'slider-down', 'cover' and 'fade'
            type: Number,
            default: 1500
        },
        ease: {
            type: String,
            default: 'power2.out'
        },
        effect: { // 動畫效果
            type: String,
            default: 'slide',
            validator(value) {
                return [
                    'slide', // 輪播
                    'slide-left', // 向左滑動
                    'slide-down', // 向下滑動
                    'fade', // 淡入淡出
                    'clip', // 切割
                    'align', // 靠齊
                    'cover', // 覆蓋
                    'waterfall', // 瀑布
                    'through' // 穿越
                ].includes(value);
            }
        },
        smallDirection: {
            type: String,
            default: 'random',
            validator(value) {
                if (value === 'random') {
                    return true;
                }
                const direction = ['left', 'right', 'top', 'bottom'];
                const enableValues = [];

                for (let x = 0; x < 4; x += 1) {
                    enableValues.push(direction[x]);
                    for (let y = 0; y < 4; y += 1) {
                        enableValues.push(`${direction[x]}-${direction[y]}`);
                    }
                }

                return enableValues.includes(value);
            }
        },
        smallX: { // 小圖 X 偏移量
            type: Number,
            default: 50
        },
        smallY: { // 小圖 Y 偏移量
            type: Number,
            default: 10
        },
        slider: { // 輪播圖片資訊 { image: '', samll: '' delay: 1500, onRedirect: () => {} } 圖片路徑, 小圖路徑, 延遲時間
            type: Array,
            default: () => []
        }
    },
    emits: ['start', 'end'],
    setup(props, context) {
      return useSlider(props, context);
    }
};
</script>

<style lang="scss" scoped>
.slider-wrap {
    position: relative;
    margin: 0 auto;
    width: inherit;
    height: inherit;
    min-height: 100px;
}

.slider-placeholder {
    position: relative;
    display: block;
    width: 100%;
    z-index: -1;
    opacity: 0;
}

.slider-box {
    position: relative;
    width: inherit;
    height: inherit;
    overflow: hidden;
}

.slider-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: inherit;
    display: none;

    &.is-active {
        display: block;
    }

    &.has-link {
        cursor: pointer;
    }
}

.slider-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 30px;
    height: 30px;
    line-height: 30px;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, .3);
    color: #FFF;
    font-weight: bold;
    font-size: 26px;
    text-align: center;
    z-index: 1;
    cursor: pointer;

    &-prev {
        left: 12px;
    }

    &-next {
        right: 12px;
    }
}
</style>
