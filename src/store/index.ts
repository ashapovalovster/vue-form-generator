import { createStore } from 'vuex'
import formModule from './modules/formModule'

export interface RootState {
  form: FormState
}

const store = createStore<RootState>({
  modules: {
    form: formModule
  }
})

export default store
