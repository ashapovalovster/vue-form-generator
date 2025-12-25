import { Module } from 'vuex'
import { RootState } from '../state'

interface FormState {
  registrationData: Record<string, any>
  contactData: Record<string, any>
  surveyData: Record<string, any>
  advancedData: Record<string, any>
}

const formModule: Module<FormState, RootState> = {
  namespaced: true,
  state: {
    registrationData: {},
    contactData: {},
    surveyData: {},
    advancedData: {}
  },
  mutations: {
    setRegistrationData(state, data) {
      state.registrationData = data
    },
    setContactData(state, data) {
      state.contactData = data
    },
    setSurveyData(state, data) {
      state.surveyData = data
    },
    setAdvancedData(state, data) {
      state.advancedData = data
    }
  },
  actions: {
    submitRegistration({ commit }, data) {
      commit('setRegistrationData', data)
      console.log('Registration submitted:', data)
    },
    submitContact({ commit }, data) {
      commit('setContactData', data)
      console.log('Contact submitted:', data)
    },
    submitSurvey({ commit }, data) {
      commit('setSurveyData', data)
      console.log('Survey submitted:', data)
    },
    submitAdvanced({ commit }, data) {
      commit('setAdvancedData', data)
      console.log('Advanced form submitted:', data)
    }
  }
}

export default formModule
