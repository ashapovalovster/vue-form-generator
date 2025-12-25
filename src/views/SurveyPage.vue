<template>
  <div class="container container-main">
    <div class="card">
      <div class="card__header">
        <h5>Опрос удовлетворенности</h5>
        <small>Помогите нам улучшить качество обслуживания</small>
      </div>
      <div class="card__body">
        <FormGenerator
          :schema="surveySchema"
          v-model="surveyData"
          submit-button-text="Отправить"
          @submit="handleSurveySubmit"
          @cancel="handleCancel"
        />

        <div v-if="surveySubmitted" class="alert alert-success" role="alert">
          Спасибо за ваш отзыв!
        </div>

        <div class="result" v-if="surveyData.satisfaction">
          <h6 class="result__title">Результаты опроса:</h6>
          <div class="result__data">
            <pre>{{ JSON.stringify(surveyData, null, 2) }}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useStore } from 'vuex'
import FormGenerator from '@/components/FormGenerator.vue'

const store = useStore()

const surveySchema = [
  {
    name: 'satisfaction',
    type: 'radio',
    label: 'Насколько вы удовлетворены нашим сервисом?',
    required: true,
    options: [
      { value: 'very_satisfied', label: 'Очень доволен' },
      { value: 'satisfied', label: 'Доволен' },
      { value: 'neutral', label: 'Нейтрально' },
      { value: 'dissatisfied', label: 'Не доволен' }
    ]
  },
  {
    name: 'price',
    type: 'radio',
    label: 'Как вы оцениваете соотношение цены и качества?',
    required: true,
    options: [
      { value: 'excellent', label: 'Отличное' },
      { value: 'good', label: 'Хорошее' },
      { value: 'average', label: 'Среднее' },
      { value: 'poor', label: 'Плохое' }
    ]
  },
  {
    name: 'recommend',
    type: 'checkbox',
    label: 'Я рекомендую этот сервис своим друзьям'
  },
  {
    name: 'suggestions',
    type: 'textarea',
    label: 'Ваши предложения по улучшению',
    placeholder: 'Напишите ваши идеи...',
    rows: 4
  }
]

const surveyData = reactive({
  satisfaction: '',
  price: '',
  recommend: false,
  suggestions: ''
})

const surveySubmitted = ref(false)

const handleSurveySubmit = (data: Record<string, any>) => {
  console.log('Survey Form Submitted:', data)
  store.dispatch('form/submitSurvey', data)
  surveySubmitted.value = true
  setTimeout(() => {
    surveySubmitted.value = false
  }, 5000)
}

const handleCancel = () => {
  console.log('Form cancelled')
}
</script>
