import { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButtons,
  IonMenuButton
} from '@ionic/react';

export default function Reservas() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('reservas') || '[]');
    setReservas(data);
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Reservas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {reservas.length === 0 ? (
          <p style={{ textAlign: 'center' }}>
            No hay reservas registradas aún.
          </p>
        ) : (
          reservas.map((reserva, index) => (
            <IonCard key={index}>
              <IonCardHeader>
                <IonCardTitle>Reserva Confirmada</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p><strong>Nombre:</strong> {reserva.nombre}</p>
                <p><strong>Personas:</strong> {reserva.personas}</p>
                <p><strong>Fecha:</strong> {new Date(reserva.fecha).toLocaleString()}</p>
              </IonCardContent>
            </IonCard>
          ))
        )}
      </IonContent>
    </IonPage>
  );
}