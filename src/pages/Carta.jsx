import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonButton
} from '@ionic/react';

export default function Carta() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Nuestra Carta</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Platos Estrella</h2>

        <IonCard>
          <IonImg src="/kobe.jpg" alt="Risotto de Trufa" />
          <IonCardHeader>
            <IonCardTitle>CARNE KOBE</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Carne de res de alta calidad originaria de la región de Kobe, en Japón, obtenida de la raza Wagyu.
            <IonButton expand="block" routerLink="/reservas" className="ion-margin-top">
              Reservar
            </IonButton>
          </IonCardContent>
        </IonCard>


        <IonCard>
          <IonImg src="/caviar.jpg" alt="Risotto de Trufa" />
          <IonCardHeader>
            <IonCardTitle>CAVIAR</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
           Hueva del pez esturión, semiconservadas con sal o conservante, que sirve como alimento.
            <IonButton expand="block" routerLink="/reservas" className="ion-margin-top">
              Reservar
            </IonButton>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonImg src="/langosta.jpg" alt="Solomillo Wellington" />
          <IonCardHeader>
            <IonCardTitle>LANGOSTA</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Crustáceo marino, perteneciente al orden de los decápodos, conocido por su sabor delicado y apreciado en la gastronomía.
            <IonButton expand="block" routerLink="/reservas" className="ion-margin-top">
              Reservar
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}