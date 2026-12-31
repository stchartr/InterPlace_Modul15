<template>
  <ion-page>
    <ion-header><ion-toolbar color="primary"><ion-buttons slot="start"><ion-back-button default-href="/home" /></ion-buttons><ion-title>Edit Data Pemakai</ion-title></ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <ion-card><ion-card-content>
        <ion-item><ion-label position="stacked">Nama pemakai (maks. 8 karakter)</ion-label><ion-input v-model="uname" :maxlength="8" /></ion-item>
        <ion-item><ion-label position="stacked">Nama lengkap (maks. 32 karakter)</ion-label><ion-input v-model="fname" :maxlength="32" /></ion-item>
        <ion-item><ion-label position="stacked">Kata kunci</ion-label><ion-input v-model="pass" type="password" :maxlength="8" /></ion-item>
        <ion-button expand="block" @click="update">Simpan</ion-button><p>{{ message }}</p>
      </ion-card-content></ion-card>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonButton } from '@ionic/vue'
import { initDatabase, saveUser } from '../services/database'
import { session, logout } from '../services/session'
const router = useRouter()
const uname=ref(''); const fname=ref(''); const pass=ref(''); const message=ref('')
onMounted(async()=>{ if(!session.loggedIn){router.replace('/login');return}; const u=await initDatabase(); uname.value=u.uname; fname.value=u.fname; pass.value=u.pass })
async function update(){
 if(!uname.value.trim()||!fname.value.trim()||!pass.value.trim()){message.value='Semua isian harus diisi';return}
 try { await saveUser({uname:uname.value.trim(),fname:fname.value.trim(),pass:pass.value}); session.uname=uname.value.trim();session.fname=fname.value.trim();message.value='Edit berhasil!';setTimeout(()=>router.push('/home'),600) }
 catch(e){message.value='Gagal menyimpan data: '+String(e)}
}
</script>