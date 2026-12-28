import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import AuthAPI from '../api/AuthAPI'
import AppointmentAPI from '../api/AppointmentAPI'

export const useUserStore = defineStore('user', () => {

    const router = useRouter()
    
    const user = ref({})
    const userAppointments = ref([])
    const loading = ref(true)

    async function loadUser() {
        loading.value = true
        try {
            const { data } = await AuthAPI.auth()
            user.value = data
            await getUserAppointments()
        } catch (error) {
            console.error(error)
        } finally {
            loading.value = false
        }
    }

    async function getUserAppointments() {
        const { data } = await AppointmentAPI.getUserAppointments(user.value._id)
        userAppointments.value = data
    }

    function logout() {
        localStorage.removeItem('AUTH_TOKEN')
        user.value = {}
        userAppointments.value = []
        router.push({name : 'login'})
    }

    const getUserName = computed(() => user.value?.name ? user.value?.name : '')

    const noAppointments = computed(() => userAppointments.value.length === 0 )

    return {
        user,
        loadUser,
        userAppointments,
        getUserAppointments,
        loading,
        logout,
        getUserName,
        noAppointments
    }
})