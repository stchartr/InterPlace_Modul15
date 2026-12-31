<template>
  <ion-page>
    <ion-header><ion-toolbar color="primary">
      <ion-buttons slot="start"><ion-menu-button /></ion-buttons>
      <ion-title>InterPlace - {{ session.fname }}</ion-title>
    </ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <div class="top-actions">
        <ion-button color="warning" @click="router.push('/editUser')">Edit User</ion-button>
        <ion-button color="danger" @click="doLogout">Logout</ion-button>
      </div>
      <div class="intro"><h2>Track interesting places!</h2><p>Ambil foto, lalu simpan waktu dan informasi lokasi secara otomatis.</p></div>
      <ion-card v-for="event in events" :key="event.id">
        <ion-card-header><ion-card-title>Event ke {{ event.id }}</ion-card-title></ion-card-header>
        <ion-card-content>
          <ion-button expand="block" @click="takePhoto(event)" :disabled="event.loading">
            <ion-icon :icon="cameraOutline" slot="start" /> {{ event.loading ? 'Memproses...' : 'Ambil Foto!' }}
          </ion-button>
          <img v-if="event.photo" class="photo" :src="event.photo" alt="Foto tempat" />
          <div v-if="event.time" class="details">
            <p><b>Waktu:</b> {{ event.time }}</p>
            <p><b>Koordinat:</b><br>Latitude: {{ event.latitude }}<br>Longitude: {{ event.longitude }}</p>
            <p><b>Lokasi:</b> {{ event.address || 'Alamat belum tersedia' }}</p>
          </div>
          <ion-text color="danger"><p v-if="event.error">{{ event.error }}</p></ion-text>
        </ion-card-content>
      </ion-card>
      <ion-button expand="block" fill="outline" @click="addEvent"><ion-icon :icon="addCircleOutline" slot="start" /> Foto berikutnya</ion-button>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { Geolocation } from '@capacitor/geolocation'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonText } from '@ionic/vue'
import { cameraOutline, addCircleOutline } from 'ionicons/icons'
import { session, logout } from '../services/session'
const router=useRouter()
type EventItem={id:number;photo:string;time:string;latitude:string;longitude:string;address:string;loading:boolean;error:string}
const events=reactive<EventItem[]>([])
onMounted(()=>{if(!session.loggedIn) router.replace('/login'); else addEvent()})
function addEvent(){events.push({id:events.length,photo:'',time:'',latitude:'',longitude:'',address:'',loading:false,error:''})}
function doLogout(){logout();router.replace('/login')}
async function takePhoto(event:EventItem){
 event.loading=true;event.error=''
 try{
  const image=await Camera.getPhoto({quality:90,allowEditing:false,resultType:CameraResultType.DataUrl,source:CameraSource.Prompt})
  event.photo=image.dataUrl||''
  event.time=new Date().toString()
  const position=await Geolocation.getCurrentPosition({enableHighAccuracy:true,timeout:15000})
  event.latitude=String(position.coords.latitude);event.longitude=String(position.coords.longitude)
  try{
   const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${event.latitude}&lon=${event.longitude}`)
   const data=await response.json();event.address=data.display_name||'Alamat tidak ditemukan'
  }catch{event.address='Koordinat berhasil diperoleh, tetapi alamat gagal dimuat.'}
 }catch(e){event.error='Foto/lokasi tidak berhasil diproses. Periksa izin kamera dan lokasi. '+String(e)}
 finally{event.loading=false}
}
</script>
<style scoped>
.top-actions{display:flex;justify-content:flex-end;gap:8px}.intro{padding:10px 4px 16px}.intro h2{margin-bottom:4px}.intro p{color:var(--ion-color-medium);margin-top:0}
.photo{display:block;width:100%;max-height:420px;object-fit:contain;border-radius:12px;margin:16px 0;background:#f3f4f6}
.details{line-height:1.6;overflow-wrap:anywhere}
</style>