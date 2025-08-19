import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonImg,
  IonSegment, 
  IonSegmentButton, 
  IonLabel, 
  IonFab, 
  IonFabButton, 
  IonIcon,
  IonFabList
} from '@ionic/react';
import { useState } from 'react';
import { add, restaurant, calendar, information } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';

export default function Bienvenida() {
  const [segmentValue, setSegmentValue] = useState('menu');
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Bienvenidos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        <IonImg 
          src="/reslujo.jpg" 
          alt="Restaurante de Lujo" 
          style={{ maxHeight: '40vh', objectFit: 'cover' }} 
        />

        <div style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#fff',
          textAlign: 'center',
          background: 'rgba(0,0,0,0.6)',
          padding: '1rem',
          borderRadius: '8px',
          width: '90%',
          maxWidth: '500px'
        }}>
          <h1>Restaurante Gourmet</h1>
          <p>Experiencias culinarias excepcionales</p>
        </div>

        <IonSegment 
          value={segmentValue} 
          onIonChange={e => setSegmentValue(e.detail.value || 'menu')} 
          className="ion-margin-top"
        >
          <IonSegmentButton value="menu">
            <IonLabel>Menú</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="chef">
            <IonLabel>Nuestro Chef</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {segmentValue === 'menu' && (
          <div className="ion-padding-top">
            <h3>Nuestra Propuesta Gastronómica</h3>
            <p>Descubre una selección de platos elaborados con los mejores ingredientes locales y técnicas culinarias innovadoras.</p>
            <p>Explora nuestra carta completa en la sección correspondiente.</p>
          </div>
        )}

        {segmentValue === 'chef' && (
          <div className="ion-padding-top">
            <h3>Chef Ejecutivo: Marco Pérez</h3>
            <p>Con más de 20 años de experiencia en los mejores restaurantes del mundo, nuestro chef combina tradición e innovación para crear platos memorables.</p>
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton>
            <IonIcon icon={add} />
          </IonFabButton>
          <IonFabList side="top">
            <IonFabButton onClick={() => navigate('/tabs/carta')}>
              <IonIcon icon={restaurant} />
              <IonLabel>Carta</IonLabel>
            </IonFabButton>
            <IonFabButton onClick={() => navigate('/tabs/reservas')}>
              <IonIcon icon={calendar} />
              <IonLabel>Reservar</IonLabel>
            </IonFabButton>
            <IonFabButton onClick={() => navigate('/tabs/acerca')}>
              <IonIcon icon={information} />
              <IonLabel>Info</IonLabel>
            </IonFabButton>
          </IonFabList>
        </IonFab>
      </IonContent>
    </IonPage>
  );
}