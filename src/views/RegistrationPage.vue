<template>
  <div class="container container-main">
    <div class="card">
      <div class="card__header">
        <h5>Форма регистрации</h5>
        <small>Создание новой учетной записи</small>
      </div>
      <div class="card__body">
        <FormGenerator
          :schema="registrationSchema"
          v-model="registrationData"
          submit-button-text="Зарегистрироваться"
          @submit="handleRegistrationSubmit"
          @cancel="handleCancel"
        >
          <!-- Кастомизация поля email -->
          <template #field-email="{ field, modelValue }">
            <div class="form-group">
              <label :for="field.name" class="form-label">
                {{ field.label }}
                <span v-if="field.required" class="text-danger">*</span>
              </label>
              <input
                :id="field.name"
                type="email"
                class="form-control"
                :class="{ 'is-valid': emailValid }"
                placeholder="example@mail.com"
                :value="modelValue"
                @input="registrationData.email = ($event.target as HTMLInputElement).value"
              />
            </div>
          </template>
        </FormGenerator>

        <div v-if="registrationSubmitted" class="alert alert-success" role="alert">
          ✓ Форма успешно отправлена!
        </div>

        <div class="result" v-if="registrationData.firstName">
          <h6 class="result__title">Текущие данные формы:</h6>
          <div class="result__data">
            <pre>{{ JSON.stringify(registrationData, null, 2) }}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useStore } from 'vuex'
import FormGenerator from '@/components/FormGenerator.vue'

const store = useStore()

interface FormField {
  name: string
  type: string
  label: string
  placeholder?: string
  required?: boolean
  description?: string
  options?: Array<{ value: string; label: string }>
}

const registrationSchema: FormField[] = [
  {
    name: 'firstName',
    type: 'text',
    label: 'Имя',
    placeholder: 'Введите ваше имя',
    required: true,
    description: 'Только буквы'
  },
  {
    name: 'lastName',
    type: 'text',
    label: 'Фамилия',
    placeholder: 'Введите вашу фамилию',
    required: true
  },
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'example@mail.com',
    required: true
  },
  {
    name: 'password',
    type: 'password',
    label: 'Пароль',
    placeholder: 'Минимум 8 символов',
    required: true,
    description: 'Не используйте простой пароль'
  },
  {
    name: 'country',
    type: 'select',
    label: 'Страна',
    required: true,
    options: [
      { value: 'ru', label: 'Россия' },
      { value: 'by', label: 'Беларусь' },
      { value: 'kz', label: 'Казахстан' }
    ]
  },
  {
    name: 'agree',
    type: 'checkbox',
    label: 'Я согласен со всеми условиями',
    required: true
  }
]

const registrationData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  country: '',
  agree: false
})

const registrationSubmitted = ref(false)

const emailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(registrationData.email)
})

const handleRegistrationSubmit = (data: Record<string, any>) => {
  console.log('Registration Form Submitted:', data)
  store.dispatch('form/submitRegistration', data)
  registrationSubmitted.value = true
  setTimeout(() => {
    registrationSubmitted.value = false
  }, 5000)
}

const handleCancel = () => {
  console.log('Form cancelled')
}
</script>
