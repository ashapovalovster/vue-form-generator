<template>
  <div class="container container-main">
    <div class="card">
      <div class="card__header">
        <h5>Продвинутая форма</h5>
        <small>Демонстрация кастомизации слотов</small>
      </div>
      <div class="card__body">
        <FormGenerator
          :schema="advancedSchema"
          v-model="advancedData"
          submit-button-text="Отправить"
          @submit="handleAdvancedSubmit"
          @cancel="handleCancel"
        >
          <!-- Кастомизированное поле: Рейтинг -->
          <template #field-rating="{ field, modelValue, update }">
            <div class="form-group">
              <label class="form-label">{{ field.label }}</label>
              <div class="slot-demo">
                <div class="rating-buttons">
                  <button
                    v-for="i in 5"
                    :key="i"
                    type="button"
                    class="btn"
                    :class="i <= modelValue ? 'btn-primary' : 'btn-secondary'"
                    @click="update(i)"
                  >
                    ⭐ {{ i }}
                  </button>
                </div>
                <small class="info-text d-block text-center mt-2">
                  Ваша оценка: {{ modelValue }} {{ ratingLabel(modelValue) }}
                </small>
              </div>
            </div>
          </template>

          <!-- Кастомизированное поле: Бюджет с слайдером -->
          <template #field-budget="{ field, modelValue, update }">
            <div class="form-group">
              <label class="form-label">
                {{ field.label }}: <strong>{{ formatNumber(modelValue) }} ₽</strong>
              </label>
              <div class="slot-demo">
                <input
                  type="range"
                  class="form-range"
                  min="0"
                  max="10000"
                  step="100"
                  :value="modelValue"
                  @input="update(parseInt(($event.target as HTMLInputElement).value))"
                />
                <div class="d-flex justify-content-between mt-2 text-muted">
                  <span>0 ₽</span>
                  <span>10 000 ₽</span>
                </div>
              </div>
            </div>
          </template>
        </FormGenerator>

        <div v-if="advancedSubmitted" class="alert alert-success" role="alert">
          ✓ Продвинутая форма отправлена успешно!
        </div>

        <div class="result" v-if="advancedData.name">
          <h6 class="result__title">Данные с кастомными полями:</h6>
          <div class="result__data">
            <pre>{{ JSON.stringify(advancedData, null, 2) }}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive  } from 'vue'
import { useStore } from 'vuex'
import FormGenerator from '@/components/FormGenerator.vue'

const store = useStore()

const advancedSchema = [
  {
    name: 'name',
    type: 'text',
    label: 'Полное имя',
    placeholder: 'Иван Иванович Иванов',
    required: true
  },
  {
    name: 'rating',
    type: 'custom',
    label: 'Оцените наш сервис'
  },
  {
    name: 'budget',
    type: 'custom',
    label: 'Выберите бюджет'
  },
  {
    name: 'feedback',
    type: 'textarea',
    label: 'Ваш отзыв',
    placeholder: 'Поделитесь вашим мнением...',
    rows: 4
  }
]

const advancedData = reactive({
  name: '',
  rating: 0,
  budget: 5000,
  feedback: ''
})

const advancedSubmitted = ref(false)

const handleAdvancedSubmit = (data: Record<string, any>) => {
  console.log('Advanced Form Submitted:', data)
  store.dispatch('form/submitAdvanced', data)
  advancedSubmitted.value = true
  setTimeout(() => {
    advancedSubmitted.value = false
  }, 5000)
}

const handleCancel = () => {
  console.log('Form cancelled')
}

const ratingLabel = (num: number): string => {
  const lastDigit = num % 10
  const lastTwoDigits = num % 100

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'звёзд'
  }
  
  if (lastDigit === 1) {
    return 'звезда'
  }
  
  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'звезды'
  }
  
  return 'звёзд'
}

const formatNumber = (value: number | string) => {
  if (typeof value === 'number') {
    return value.toLocaleString('ru-RU')
  }

  const num = parseFloat(value)
  if (!isNaN(num)) {
    return num.toLocaleString('ru-RU')
  }

  return value
}
</script>

<style scoped lang="scss">

.slot-demo {
  background: #f0f4ff;
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid #667eea;
}

.rating-buttons {
  display: flex;
  gap: 8px;

  .btn {
    flex: 1;
    padding: 10px 8px;
    font-size: 0.85rem;
  }
}
</style>