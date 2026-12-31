
    <template>
    <ion-page>
        <ion-header>
        <ion-toolbar color="primary">
            <ion-buttons slot="start">
            <ion-back-button default-href="/home" />
            </ion-buttons>
            <ion-title>Tentang InterPlace</ion-title>
        </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
        <ion-card>
            <ion-card-header>
            <ion-card-title>InterPlace</ion-card-title>
            </ion-card-header>

            <ion-card-content>
            <p>
                InterPlace adalah aplikasi untuk mengambil foto tempat
                dan mencatat waktu serta lokasi pengambilan foto.
            </p>

            <p>
                Fitur utama: login pengguna, edit data pengguna,
                kamera, koordinat GPS, dan informasi alamat.
            </p>
            </ion-card-content>
        </ion-card>
        </ion-content>
    </ion-page>
    </template>

    <script setup lang="ts">
    import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
    } from '@ionic/vue'
    </script>
