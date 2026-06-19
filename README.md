# vue-use-element-overflow

Vue 3.5+ composable for detecting horizontal and vertical overflow on an element.

## Usage

```vue
<script setup lang="ts">
import {useTemplateRef} from 'vue';
import {useElementOverflow} from 'vue-use-element-overflow';

const tableRef = useTemplateRef<HTMLElement>('tableRef');
const {
  isHorizontalOverflowing,
  isVerticalOverflowing,
  updateOverflow,
} = useElementOverflow(tableRef);
</script>

<template>
  <div ref="tableRef">
    ...
  </div>
</template>
```

`useElementOverflow` uses `ResizeObserver` to update when the target element or its first child changes size. It also exposes `updateOverflow()` for manual recalculation.

## API

```ts
useElementOverflow(
  elementRef: Ref<HTMLElement | null>,
  offsetBound = 10,
): {
  isHorizontalOverflowing: Ref<boolean>
  isVerticalOverflowing: Ref<boolean>
  updateOverflow: () => void
}
```
