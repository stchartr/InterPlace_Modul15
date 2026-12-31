<template>
  <ion-app>
    <ion-menu content-id="main-content" type="overlay">
      <ion-header><ion-toolbar color="primary"><ion-title>InterPlace</ion-title></ion-toolbar></ion-header>
      <ion-content>
        <ion-list>
          <ion-menu-toggle :auto-hide="true">
            <ion-item button router-link="/home"><ion-icon :icon="imagesOutline" slot="start" /> Beranda</ion-item>
          </ion-menu-toggle>
          <ion-menu-toggle :auto-hide="true">
            <ion-item button router-link="/tentang"><ion-icon :icon="informationCircleOutline" slot="start" /> Tentang</ion-item>
          </ion-menu-toggle>
        </ion-list>
      </ion-content>
    </ion-menu>
    <ion-router-outlet id="main-content" />
  </ion-app>
</template>
<script setup lang="ts">
import { IonApp, IonContent, IonHeader, IonIcon, IonItem, IonList, IonMenu, IonMenuToggle, IonRouterOutlet, IonTitle, IonToolbar } from '@ionic/vue'
import { imagesOutline, informationCircleOutline } from 'ionicons/icons'
</script>