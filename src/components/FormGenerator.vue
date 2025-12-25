<template>
  <form @submit.prevent="handleSubmit" class="form-wrapper">
    <div v-for="field in schema" :key="field.name" class="form-group">
      <!-- СЛОТ: Кастомизация поля -->
      <slot 
        :name="'field-' + field.name" 
        :field="field" 
        :modelValue="formData[field.name]"
        :update="(value) => updateField(field.name, value)"
      >
        <!-- INPUT TEXT / EMAIL / NUMBER / PASSWORD -->
        <template v-if="['text', 'email', 'number', 'password'].includes(field.type)">
          <label :for="field.name" class="form-label">
            {{ field.label }}
            <span v-if="field.required" class="text-danger">*</span>
          </label>
          <input
            :id="field.name"
            :type="field.type"
            class="form-control"
            :placeholder="field.placeholder || ''"
            :disabled="field.disabled"
            :required="field.required"
            :value="formData[field.name]"
            @input="updateField(field.name, ($event.target as HTMLInputElement).value)"
            @blur="field.onBlur && field.onBlur($event)"
          />
          <div v-if="field.description" class="info-text">
            {{ field.description }}
          </div>
        </template>

        <!-- TEXTAREA -->
        <template v-else-if="field.type === 'textarea'">
          <label :for="field.name" class="form-label">
            {{ field.label }}
            <span v-if="field.required" class="text-danger">*</span>
          </label>
          <textarea
            :id="field.name"
            class="form-control"
            :placeholder="field.placeholder || ''"
            :rows="field.rows || 3"
            :disabled="field.disabled"
            :required="field.required"
            :value="formData[field.name]"
            @input="updateField(field.name, ($event.target as HTMLTextAreaElement).value)"
          ></textarea>
          <div v-if="field.description" class="info-text">
            {{ field.description }}
          </div>
        </template>

        <!-- SELECT -->
        <template v-else-if="field.type === 'select'">
          <label :for="field.name" class="form-label">
            {{ field.label }}
            <span v-if="field.required" class="text-danger">*</span>
          </label>
          <select
            :id="field.name"
            class="form-select"
            :disabled="field.disabled"
            :required="field.required"
            :value="formData[field.name]"
            @change="updateField(field.name, ($event.target as HTMLSelectElement).value)"
          >
            <option value="">{{ field.placeholder || '- Выберите -' }}</option>
            <option
              v-for="option in field.options"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
          <div v-if="field.description" class="info-text">
            {{ field.description }}
          </div>
        </template>

        <!-- CHECKBOX -->
        <template v-else-if="field.type === 'checkbox'">
          <div class="form-check">
            <input
              :id="field.name"
              type="checkbox"
              class="form-check-input"
              :disabled="field.disabled"
              :checked="formData[field.name]"
              @change="updateField(field.name, ($event.target as HTMLInputElement).checked)"
            />
            <label :for="field.name" class="form-check-label">
              {{ field.label }}
              <span v-if="field.required" class="text-danger">*</span>
            </label>
          </div>
          <div v-if="field.description" class="info-text">
            {{ field.description }}
          </div>
        </template>

        <!-- RADIO BUTTONS -->
        <template v-else-if="field.type === 'radio'">
          <label class="form-label">
            {{ field.label }}
            <span v-if="field.required" class="text-danger">*</span>
          </label>
          <div v-for="option in field.options" :key="option.value" class="form-check">
            <input
              :id="field.name + '-' + option.value"
              type="radio"
              class="form-check-input"
              :name="field.name"
              :value="option.value"
              :disabled="field.disabled"
              :checked="formData[field.name] === option.value"
              @change="updateField(field.name, option.value)"
            />
            <label :for="field.name + '-' + option.value" class="form-check-label">
              {{ option.label }}
            </label>
          </div>
          <div v-if="field.description" class="info-text">
            {{ field.description }}
          </div>
        </template>
      </slot>
    </div>

    <!-- КНОПКИ -->
    <div class="btn-group-form">
      <button type="submit" class="btn btn-primary">
        {{ submitButtonText }}
      </button>
      <button
        v-if="showCancel"
        type="button"
        class="btn btn-secondary"
        @click="handleCancel"
      >
        {{ cancelButtonText }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'

interface FormFieldOption {
  value: string | number
  label: string
}

interface FormField {
  name: string
  type: string
  label: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  description?: string
  options?: FormFieldOption[]
  rows?: number
  onBlur?: (event: Event) => void
}

interface Props {
  schema: FormField[]
  modelValue: Record<string, any>
  submitButtonText?: string
  cancelButtonText?: string
  showCancel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  submitButtonText: 'Сохранить',
  cancelButtonText: 'Отмена',
  showCancel: true
})

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, any>]
  submit: [value: Record<string, any>]
  cancel: []
}>()

const formData = reactive({ ...props.modelValue })

watch(() => props.modelValue, (newVal) => {
  Object.assign(formData, newVal)
}, { deep: true })

watch(formData, (newVal) => {
  emit('update:modelValue', { ...newVal })
}, { deep: true })

const updateField = (fieldName: string, value: any) => {
  formData[fieldName] = value
}

const handleSubmit = () => {
  emit('submit', { ...formData })
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style lang="scss">
.form-wrapper {
  
  .form-group {
    margin-bottom: 24px;
  }

  .form-label {
    font-weight: 600;
    color: #333;
    margin-bottom: 10px;
    display: block;
  }

  .form-control,
  .form-select {
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }
  }

  textarea.form-control {
    resize: vertical;
    min-height: 120px;
    font-family: inherit;
  }

  .form-check {
    padding: 12px 0;
    margin-left: 24px;
  }

  .form-check-input {
    width: 20px;
    height: 20px;
    margin-top: 4px;
    cursor: pointer;
    border: 2px solid #e0e0e0;

    &:checked {
      background-color: #667eea;
      border-color: #667eea;
    }
  }

  .form-check-label {
    margin-left: 10px;
    cursor: pointer;
    user-select: none;
  }

  .info-text {
    color: #6c757d;
    font-size: 0.9rem;
    margin-top: 8px;
  }

  .btn-group-form {
    display: flex;
    gap: 12px;
    margin-top: 32px;

    .btn {
      flex: 1;
    }
  }
}
</style>
