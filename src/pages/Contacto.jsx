import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonDatetime,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonAlert
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [personas, setPersonas] = useState('2');
  const [fecha, setFecha] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  const handleReservar = () => {
    if (!nombre || !fecha) {
      setShowAlert(true);
      return;
    }

    const nuevaReserva = { nombre, personas, fecha };
    const reservasPrevias = JSON.parse(localStorage.getItem('reservas') || '[]');
    reservasPrevias.push(nuevaReserva);
    localStorage.setItem('reservas', JSON.stringify(reservasPrevias));

    setNombre('');
    setFecha('');
    navigate('/tabs/reservas');
  };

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
        <h2>Reserva tu mesa</h2>

        <IonItem>
          <IonLabel position="floating">Nombre</IonLabel>
          <IonInput
            value={nombre}
            onIonChange={e => setNombre(e.detail.value)}
          />
        </IonItem>

        <IonItem>
          <IonLabel>Número de personas</IonLabel>
          <IonSelect
            value={personas}
            onIonChange={e => setPersonas(e.detail.value)}
          >
            <IonSelectOption value="1">1</IonSelectOption>
            <IonSelectOption value="2">2</IonSelectOption>
            <IonSelectOption value="4">4</IonSelectOption>
            <IonSelectOption value="6">6</IonSelectOption>
            <IonSelectOption value="8+">8+</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel>Fecha y hora</IonLabel>
          <IonDatetime
            displayFormat="DD/MM/YYYY HH:mm"
            min="2023-01-01"
            max="2023-12-31"
            value={fecha}
            onIonChange={e => setFecha(e.detail.value)}
          />
        </IonItem>

        <IonButton
          expand="block"
          onClick={handleReservar}
          className="ion-margin-top"
        >
          Confirmar Reserva
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Error"
          message="Por favor completa todos los campos"
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}