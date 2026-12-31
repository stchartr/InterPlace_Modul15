<template>
  <ion-page>
    <ion-header><ion-toolbar color="primary"><ion-title>InterPlace Login</ion-title></ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <div class="login-card">
        <h1>Selamat datang!</h1><p>Masuk untuk menyimpan foto dan lokasi.</p>
        <ion-item><ion-label position="stacked">Nama pemakai</ion-label><ion-input v-model="uname" autocomplete="username" /></ion-item>
        <ion-item><ion-label position="stacked">Kata kunci</ion-label><ion-input v-model="pass" type="password" /></ion-item>
        <ion-button expand="block" @click="validate">Validasi</ion-button>
        <ion-text color="danger"><p>{{ message }}</p></ion-text>
        <ion-note>Login awal: user1 / pass1</ion-note>
      </div>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonNote } from '@ionic/vue'
import { initDatabase } from '../services/database'
import { login } from '../services/session'
const router = useRouter()
const uname = ref(''); const pass = ref(''); const message = ref('')
let user = { uname: 'user1', fname: 'User 1', pass: 'pass1' }
onMounted(async () => { user = await initDatabase() })
function validate() {
  if (uname.value === user.uname && pass.value === user.pass) {
    login(user.uname, user.fname); router.push('/home')
  } else message.value = 'Nama pemakai atau kata kunci salah.'
}
</script>
<style scoped>
.login-card{max-width:460px;margin:8vh auto;padding:24px;border-radius:20px;background:var(--ion-card-background);box-shadow:0 8px 28px #17255418}
h1{font-size:27px;margin-bottom:6px}
</style>