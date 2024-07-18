import { ref } from 'vue'

export function useXtUser() {
    const token = ref('')
    const email = ref('')
    const nickname = ref('')

    return {
        token,
        email,
        nickname
    }
}