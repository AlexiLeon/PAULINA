import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonImg, IonButton, IonGrid
} from '@ionic/react';

export default function MenuPlatos() {
  const [platillos, setPlatillos] = useState([]);

  // Al cargar la página, leer platillos guardados en localStorage
  useEffect(() => {
    const data = localStorage.getItem('platillos');
    if (data) {
      setPlatillos(JSON.parse(data));
    }
  }, []);

  // Eliminar platillo
  const eliminarPlatillo = (index) => {
    const nuevos = platillos.filter((_, i) => i !== index);
    setPlatillos(nuevos);
    localStorage.setItem('platillos', JSON.stringify(nuevos));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Menú Completo</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {platillos.length === 0 ? (
          <p style={{ textAlign: 'center' }}>
            No hay platillos registrados aún.
          </p>
        ) : (
          <IonGrid>
            {platillos.map((p, index) => (
              <IonCard key={index} style={{ margin: '10px 0' }}>
                {/* Imagen del platillo */}
                <div style={{
                  width: '100%',
                  height: '150px',
                  overflow: 'hidden',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#f5f5f5'
                }}>
                  {p.foto && (
                    <IonImg
                      src={p.foto}
                      alt={p.nombre}
                      style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                    />
                  )}
                </div>

                {/* Información del platillo */}
                <IonCardHeader>
                  <IonCardTitle>{p.nombre}</IonCardTitle>
                </IonCardHeader>

                <IonCardContent>
                  <p>{p.descripcion}</p>
                  <p style={{ fontWeight: 'bold' }}>Precio: ${p.precio}</p>
                  <p><em>{p.categoria}</em></p>

                  {/* Botón eliminar */}
                  <IonButton
                    color="danger"
                    size="small"
                    onClick={() => eliminarPlatillo(index)}
                    style={{ marginTop: '10px', width: '100%', maxWidth: '150px' }}
                  >
                    Eliminar
                  </IonButton>
                </IonCardContent>
              </IonCard>
            ))}
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
}
