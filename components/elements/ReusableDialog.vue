<template>
  <transition name="dialog-fade">
    <div class="custom-dialog-wrapper" v-if="modelValue">
      <div class="custom-dialog-overlay" @click.self="closeDialog">
        <div
          class="custom-dialog"
          :style="{ maxWidth: maxWidth }"
          role="dialog"
          aria-modal="true"
        >
          <div class="custom-dialog-header">
            <h3>{{ title }}</h3>
            <button
              class="close-btn"
              @click="closeDialog"
              :aria-label="$t('close_dialog')"
            >
              <v-icon>mdi-close</v-icon>
            </button>
          </div>

          <div class="custom-dialog-content">
            <slot></slot>
          </div>

          <div class="custom-dialog-actions" v-if="$slots.actions">
            <slot name="actions"></slot>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: "",
  },
  maxWidth: {
    type: String,
    default: "800px",
  },
  persistent: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const closeDialog = () => {
  if (!props.persistent) {
    emit("update:modelValue", false);
  }
};
</script>

<style scoped>
/* Enhanced styles with improved UX */
.custom-dialog-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.custom-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.custom-dialog {
  position: relative;
  z-index: 2;
  background: white;
  border-radius: 12px;
  box-shadow: 0 11px 15px -7px rgba(0, 0, 0, 0.2),
    0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);
  width: 90%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  transform: translateY(0);
}

.custom-dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e0e0e0;
  flex-shrink: 0;
}

.custom-dialog-header h3 {
  margin: 0;
  font-size: 1.375rem;
  font-weight: 600;
  color: #2c3e50;
  line-height: 1.4;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  margin: -0.5rem;
  border-radius: 50%;
  color: rgba(0, 0, 0, 0.6);
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: rgba(0, 0, 0, 0.8);
  background-color: rgba(0, 0, 0, 0.05);
}

.custom-dialog-content {
  padding: 1.5rem;
  overflow-y: auto;
  flex-grow: 1;
  max-height: calc(90vh - 130px);
}

.custom-dialog-actions {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e0e0e0;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  flex-shrink: 0;
  flex-wrap: wrap;
}

/* Enhanced animations */
.dialog-fade-enter-active,
.dialog-fade-leave-active {
  transition: opacity 0.3s ease;
}

.dialog-fade-enter-from,
.dialog-fade-leave-to {
  opacity: 0;
}

.dialog-fade-enter-active .custom-dialog,
.dialog-fade-leave-active .custom-dialog {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.dialog-fade-enter-from .custom-dialog,
.dialog-fade-leave-to .custom-dialog {
  transform: scale(0.95) translateY(-10px);
  opacity: 0;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .custom-dialog-wrapper {
    padding: 0.5rem;
    align-items: flex-end;
  }

  .custom-dialog {
    width: 100%;
    max-height: 90vh;
    border-radius: 12px 12px 0 0;
  }

  .custom-dialog-header,
  .custom-dialog-content,
  .custom-dialog-actions {
    padding: 1rem;
  }

  .custom-dialog-actions {
    flex-direction: column-reverse;
    gap: 0.5rem;
  }

  .custom-dialog-actions > * {
    width: 100%;
  }
}

/* Focus management for accessibility */
.custom-dialog:focus {
  outline: none;
}

.close-btn:focus {
  outline: 2px solid #bf9e4b;
  outline-offset: 2px;
}
</style>
