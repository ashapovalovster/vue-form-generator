<template>
  <div class="container container-main">
    <div class="card">
      <div class="card__header">
        <h5>Форма Обратной связи</h5>
        <small>Свяжитесь с нами</small>
      </div>
      <div class="card__body">
        <FormGenerator
          :schema="contactSchema"
          v-model="contactData"
          submit-button-text="Отправить"
          @submit="handleContactSubmit"
          @cancel="handleCancel"
        />

        <div v-if="contactSubmitted" class="alert alert-success" role="alert">
          ✓ Спасибо за обращение! Мы ответим вам в ближайшее время.
        </div>

        <div class="result" v-if="contactData.name">
          <h6 class="result__title">Текущие данные формы:</h6>
          <div class="result__data">
            <pre>{{ JSON.stringify(contactData, null, 2) }}</pre>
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

const contactSchema = [
  {
    name: 'name',
    type: 'text',
    label: 'Ваше имя',
    placeholder: 'Иван Петров',
    required: true
  },
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'ivan@example.com',
    required: true
  },
  {
    name: 'phone',
    type: 'text',
    label: 'Телефон',
    placeholder: '+7 (999) 999-99-99',
    description: 'Опционально'
  },
  {
    name: 'category',
    type: 'select',
    label: 'Тема обращения',
    required: true,
    options: [
      { value: 'support', label: 'Техническая поддержка' },
      { value: 'sales', label: 'Вопрос к отделу продаж' },
      { value: 'feedback', label: 'Обратная связь' },
      { value: 'other', label: 'Другое' }
    ]
  },
  {
    name: 'message',
    type: 'textarea',
    label: 'Сообщение',
    placeholder: 'Опишите вашу проблему...',
    required: true,
    rows: 5
  }
]

const contactData = reactive({
  name: '',
  email: '',
  phone: '',
  category: '',
  message: ''
})

const contactSubmitted = ref(false)

const handleContactSubmit = (data: Record<string, any>) => {
  console.log('Contact Form Submitted:', data)
  store.dispatch('form/submitContact', data)
  contactSubmitted.value = true
  setTimeout(() => {
    contactSubmitted.value = false
  }, 5000)
}

const handleCancel = () => {
  console.log('Form cancelled')
}
</script>