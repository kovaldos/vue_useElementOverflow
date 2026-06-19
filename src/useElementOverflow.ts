import {
    nextTick,
    onBeforeUnmount,
    ref,
    unref,
    watch,
    type Ref,
} from 'vue';

type MaybeNull<T> = T | null
type ElementRef = Ref<MaybeNull<HTMLElement>>

export const DEFAULT_OVERFLOW_OFFSET = 10;

export const useElementOverflow = (elementRef: ElementRef, offsetBound = DEFAULT_OVERFLOW_OFFSET): {
    isHorizontalOverflowing: Ref<boolean>
    isVerticalOverflowing: Ref<boolean>
    updateOverflow: () => void
} => {
    const isHorizontalOverflowing = ref(false);
    const isVerticalOverflowing = ref(false);
    let resizeObserver: ResizeObserver | null = null;

    const updateOverflowState = (element: MaybeNull<HTMLElement>) => {
        isHorizontalOverflowing.value = Boolean(element && (element.scrollWidth - element.clientWidth) > offsetBound);
        isVerticalOverflowing.value = Boolean(element && (element.scrollHeight - element.clientHeight) > offsetBound);
    };
    const updateOverflow = () => updateOverflowState(unref(elementRef));

    const disconnectResizeObserver = () => {
        resizeObserver?.disconnect();
        resizeObserver = null;
    };

    const observeElement = () => {
        disconnectResizeObserver();

        const element = unref(elementRef);

        updateOverflowState(element);

        if (element && typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(updateOverflow);
            resizeObserver.observe(element);

            if (element.firstElementChild instanceof HTMLElement) {
                resizeObserver.observe(element.firstElementChild);
            }
        }
    };

    watch(elementRef, async () => {
        await nextTick();
        observeElement();
    }, {
        flush: 'post',
        immediate: true,
    });

    onBeforeUnmount(disconnectResizeObserver);

    return {
        isHorizontalOverflowing,
        isVerticalOverflowing,
        updateOverflow,
    };
};
