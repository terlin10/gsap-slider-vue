<template>
    <div class="slider-block" :style="blockStyle" />
</template>

<script>
import { toRefs, computed, defineComponent } from 'vue';

export default {
    props: {
        index: {
            type: Number,
            required: true
        },
        col: { // 每列的數量
            type: Number,
            required: true
        },
        src: {
            type: String,
            required: true
        },
        width: {
            type: Number,
            required: true
        },
        height: {
            type: Number,
            required: true
        },
        resourceSize: {
            type: Array,
            required: true
        }
    },
    setup(props) {
        const { index, col, src, width, height, resourceSize } = toRefs(props);
        const blockX = computed(() => (index.value % col.value) * width.value);
        const blockY = computed(() => Math.floor(index.value / col.value) * height.value);
        const blockStyle = computed(() => {
            const styles = {
                left: `${blockX.value}px`,
                top: `${blockY.value}px`,
                width: `${width.value}px`,
                height: `${height.value}px`
            };

            if (src.value) {
                return {
                    ...styles,
                    backgroundImage: `url(${src.value})`,
                    backgroundPosition: `${-blockX.value}px ${-blockY.value}px`,
                    backgroundSize: `${resourceSize.value[0]}px ${resourceSize.value[1]}px`
                };
            }

            return styles;
        });

        return {
            blockStyle
        };
    }
};
</script>

<style lang="scss" scoped>
.slider-block {
    display: none;
    position: absolute;
    background-repeat: no-repeat;
    z-index: 1;
}
</style>
