<template>
    <div
        ref="elPageination"
        class="slider-pagination"
        :style="{ left: '50%', marginLeft: `-${paginationWidth / 2}px` }"
    >
        <div
            v-for="(num, index) in total"
            :key="`pagination-${index}`"
            :class="['slider-pagination-item', { 'is-active': index === activeIndex }]"
            @click="$emit('change', index)"
        />
    </div>
</template>

<script>
import { ref } from 'vue';
import { useElementSize } from '@vueuse/core';

export default {
    props: {
        total: {
            type: Number,
            default: 0
        },
        activeIndex: {
            type: Number,
            default: 0
        }
    },
    emits: ['change'],
    setup() {
        const elPageination = ref(null);
        const { width: paginationWidth } = useElementSize(elPageination);

        return {
            elPageination,
            paginationWidth
        };
    }
};
</script>

<style lang="scss" scoped>
.slider-pagination {
    position: absolute;
    bottom: 10px;
    z-index: 1;
    max-width: calc(100% - 100px);
    padding: 6px 8px;
    border-radius: 11px;
    background-color: rgba(0,0,0,.5);
}

.slider-pagination-item {
    float: left;
    width: 10px;
    height: 10px;
    margin: 0 4px;
    border-radius: 50%;
    background-color: hsla(0,0%,100%,.3);
    transition: background-color .6s ease;
    cursor: pointer;

    &.is-active {
        background-color: #FFF;
    }
}
</style>
