<template>
  <div class="ph-fixed ph-w-full ph-bg-white ph-p-6 ph-flex ph-items-center ph-justify-between">
    <nav class="ph-flex ph-flex-1 ph-items-center ph-leading-5 ph-font-medium">
      <a
        href="#"
        class="ph-text-gray-600 hover:ph-text-gray-700 ph-transition ph-duration-150 ph-ease-in-out"
      >SureFeedback</a>
      <feather
        type="chevron-right"
        class="ph-flex-shrink-0 ph-mx-2 ph-h-5 ph-w-5 ph-text-gray-400"
      />

      <a
        href="#"
        class="ph-text-gray-600 hover:ph-text-gray-700 ph-transition ph-duration-150 ph-ease-in-out"
      >Tasks</a>
    </nav>
    <div class="ph-flex ph-items-center ph-fixed ph-right-0">
      <Tooltip class="ph-p-4 ph-cursor-pointer" position="bottom">
        <template #reference>
          <feather type="bell" size="20" class="ph-text-gray-600" />
        </template>
        {{ __('Latest Activity', 'project-huddle') }}
      </Tooltip>
    </div>
  </div>
</template>