import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonButtons, 
  IonMenuButton, 
  IonContent,
  IonImg,
  IonCard,
  IonCardContent
} from '@ionic/react';

export default function Acerca() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Sobre Nosotros</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonImg src="/resinte.jpg" />
          <IonCardContent>
            <h2>Nuestra Historia</h2>
            <p>Fundado en 2005, nuestro restaurante ha sido pionero en la gastronomía de autor, combinando técnicas tradicionales con innovación culinaria.</p>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardContent>
            <h2>Filosofía</h2>
            <p>Creemos en ingredientes de la más alta calidad, proveedores locales y un servicio excepcional que haga de cada comida una experiencia memorable.</p>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardContent>
            <h2>Premios y Reconocimientos</h2>
            <ul style={{ paddingLeft: '20px' }}>
              <li>Estrella Michelin (2020, 2021, 2022)</li>
              <li>Mejor Restaurante de Alta Cocina - Premios Gastronómicos 2022</li>
              <li>Top 50 Restaurantes Latinoamérica</li>
            </ul>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}