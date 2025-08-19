import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonButton,
  IonInput,
  IonTextarea,
  IonImg,
  IonAlert,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonLabel
} from '@ionic/react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { useNavigate } from 'react-router-dom';

export default function AgregarPlato() {
  const navigate = useNavigate();
  const [foto, setFoto] = useState(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('entrada');
  const [showAlert, setShowAlert] = useState(false);

  const tomarFoto = async () => {
    try {
      const imagen = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl,
        quality: 90,
        allowEditing: false
      });
      setFoto(imagen.dataUrl);
    } catch (error) {
      console.error('Error al tomar foto:', error);
      setShowAlert(true);
    }
  };

  const guardarPlato = () => {
  if (!foto || !nombre || !descripcion || !precio) {
    setShowAlert(true);
    return;
  }

  const nuevoPlato = {
    foto,
    nombre,
    descripcion,
    precio,
    categoria
  };

  const existentes = JSON.parse(localStorage.getItem('platillos')) || [];
  const actualizados = [...existentes, nuevoPlato];
  localStorage.setItem('platillos', JSON.stringify(actualizados));

  alert(`Plato "${nombre}" guardado correctamente`);
  navigate('/menu');
};


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Agregar Plato</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div>
            <IonButton expand="block" onClick={tomarFoto}>
              {foto ? 'Cambiar Foto' : 'Tomar Foto del Plato'}
            </IonButton>
            
            {foto && (
              <IonImg
                src={foto}
                style={{
                  maxHeight: '200px',
                  margin: '10px auto',
                  display: 'block',
                  borderRadius: '8px'
                }}
              />
            )}

            <IonItem>
              <IonLabel position="floating">Nombre del plato</IonLabel>
              <IonInput
                value={nombre}
                onIonChange={e => setNombre(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Descripción</IonLabel>
              <IonTextarea
                value={descripcion}
                onIonChange={e => setDescripcion(e.detail.value)}
                rows={3}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Precio ($)</IonLabel>
              <IonInput
                type="number"
                value={precio}
                onIonChange={e => setPrecio(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel>Categoría</IonLabel>
              <IonSelect 
                value={categoria} 
                onIonChange={e => setCategoria(e.detail.value)}
              >
                <IonSelectOption value="entrada">Entrada</IonSelectOption>
                <IonSelectOption value="principal">Plato Principal</IonSelectOption>
                <IonSelectOption value="postre">Postre</IonSelectOption>
                <IonSelectOption value="bebida">Bebida</IonSelectOption>
              </IonSelect>
            </IonItem>
          </div>

          <IonButton
            expand="block"
            onClick={guardarPlato}
            style={{ marginTop: '20px' }}
          >
            Guardar Plato
          </IonButton>
        </div>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Error"
          message="Por favor completa todos los campos y toma una foto del plato"
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}