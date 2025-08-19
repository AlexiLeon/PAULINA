import { IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import { useState } from 'react';

export default function MiSegmento() {
  const [valor, setValor] = useState('carta');

  return (
    <IonSegment value={valor} onIonChange={e => setValor(e.detail.value)}>
      <IonSegmentButton value="carta">
        <IonLabel>Nuestra Carta</IonLabel>
      </IonSegmentButton>
      <IonSegmentButton value="chef">
        <IonLabel>El Chef</IonLabel>
      </IonSegmentButton>
      <IonSegmentButton value="vinos">
        <IonLabel>Carta de Vinos</IonLabel>
      </IonSegmentButton>
    </IonSegment>
  );
}