import {
    ref,
    toRefs,
    watch,
    onBeforeUnmount,
    h
} from 'vue';

export default {
    props: {
        stop: {
            type: Boolean,
            default: false
        },
        delay: {
            type: Number,
            default: 3000
        }
    },
    emits: ['next'],
    setup(props, { emit }) {
        const { delay, stop } = toRefs(props);
        const timer = ref(null);

        const onNext = () => {
            emit('next');
        };

        watch(
            stop,
            (isStop) => {
                if (isStop && timer.value) {
                    clearTimeout(timer.value);
                    return;
                }

                timer.value = setTimeout(onNext, delay.value);
            },
            { immediate: true }
        );

        onBeforeUnmount(() => {
            if (timer.value) {
                clearTimeout(timer.value);
            }
        });

        return () => h(null);
    }
};
