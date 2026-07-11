<template>
    <div class="slider-small-wrap">
        <img
            v-for="slide in resultSlider"
            :key="slide.index"
            ref="elImage"
            :src="slide.image"
            :class="['slider-sub-image', { 'is-active': slide.index === current }]"
            :data-index="slide.index"
            :data-entry="slide.entry"
            :data-leave="slide.leave"
        />
    </div>
</template>

<script>
import { toRefs, ref, computed, watch, onMounted } from 'vue';
import gsap from 'gsap';

export default {
    props: {
        slider: {
            type: Array,
            default: () => []
        },
        direction: {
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
        duration: {
            type: Number,
            default: 1500
        },
        ease: {
            type: String,
            default: 'power2.out'
        },
        x: {
            type: Number,
            default: 50
        },
        y: {
            type: Number,
            default: 10
        },
        current: {
            type: Number,
            required: true
        },
        toIndex: {
            type: Number,
            default: null
        }
    },
    setup(props) {
        const { slider, direction, duration, ease, x, y, current, toIndex } = toRefs(props);
        const elImage = ref(null);
        const resultSlider = computed(() => {
            const reverse = {
                left: 'right',
                right: 'left',
                top: 'bottom',
                bottom: 'top'
            };
            const getRandomDirection = (index) => {
                const directionWay = ['left', 'right', 'top', 'bottom'];
                const result = directionWay[index % 4];

                return [result, reverse[result]];
            };

            return slider.value
                .map((item, index) => {
                    let [entry, leave] = direction.value.split('-');

                    if (entry === 'random') {
                        [entry, leave] = getRandomDirection(index);
                    }

                    return {
                        image: item,
                        index,
                        entry,
                        leave: leave || reverse[entry]
                    };
                })
                .filter((item) => !!item.image);
        });

        watch(toIndex, () => {
            if (toIndex.value === null) {
                return;
            }

            const leave = elImage.value.find((item) => +item.dataset.index === current.value) || null;
            const entry = elImage.value.find((item) => +item.dataset.index === toIndex.value) || null;

            const gsapDirect = {
                left: 'left',
                top: 'top',
                right: 'left',
                bottom: 'top'
            };
            const gsapDefault = {
                zIndex: 1,
                ease: ease.value,
                duration: duration.value / 1000
            };

            if (leave) {
                const leaveDirection = gsapDirect[leave.dataset.leave];
                const leaveAxis = ['left', 'right'].includes(leave.dataset.leave) ? x : y;
                const leaveOffset = ['left', 'top'].includes(leave.dataset.leave) ? -leaveAxis.value : leaveAxis.value;

                gsap.to(leave, {
                    ...gsapDefault,
                    [leaveDirection]: leaveOffset,
                    opacity: 0,
                    onComplete: () => {
                        gsap.set(leave, { clearProps: `${leaveDirection},z-index,opacity` });
                    }
                });
            }

            if (entry) {
                const entryDirection = gsapDirect[entry.dataset.entry];
                const entryAxis = ['left', 'right'].includes(entry.dataset.entry) ? x : y;
                const entryOffset = ['left', 'top'].includes(entry.dataset.entry) ? -entryAxis.value : entryAxis.value;

                gsap.from(entry, {
                    ...gsapDefault,
                    [entryDirection]: entryOffset,
                    opacity: 0,
                    delay: duration.value / 1000,
                    onComplete: () => {
                        gsap.set(entry, { clearProps: `${entryDirection},z-index,opacity` });
                    }
                });
            }
        });

        onMounted(() => {
            if (slider.value[current.value]) {
                const entry = elImage.value[current.value] || null;
                const gsapDirect = {
                    left: 'left',
                    top: 'top',
                    right: 'left',
                    bottom: 'top'
                };
                const entryDirection = gsapDirect[entry.dataset.entry];
                const entryAxis = ['left', 'right'].includes(entry.dataset.entry) ? x : y;
                const entryOffset = ['left', 'top'].includes(entry.dataset.entry) ? -entryAxis.value : entryAxis.value;

                gsap.from(entry, {
                    [entryDirection]: entryOffset,
                    zIndex: 1,
                    opacity: 1,
                    onComplete: () => {
                        gsap.set(entry, { clearProps: `${entryDirection},z-index,opacity` });
                    }
                });
            }
        });

        return {
            resultSlider,
            elImage
        };
    }
};
</script>

<style lang="scss" scoped>
.slider-small-wrap {
    position: absolute;
    top: 0;
    z-index: 1;
    pointer-events: none;
}

.slider-sub-image {
    position: relative;
    display: none;

    &.is-active {
        display: block;
    }
}
</style>
