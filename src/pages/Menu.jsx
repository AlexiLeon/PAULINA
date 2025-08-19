import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonAccordionGroup,
  IonAccordion, 
  IonItem, 
  IonLabel 
} from '@ionic/react';

export default function Menu() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Menú</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonAccordionGroup>
          <IonAccordion value="entradas">
            <IonItem slot="header">
              <IonLabel>Entradas</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <p>- Carpaccio de res con queso parmesano</p>
              <p>- Tartar de atún con aguacate</p>
              <p>- Sopa de trufa negra</p>
            </div>
          </IonAccordion>
          <IonAccordion value="principales">
            <IonItem slot="header">
              <IonLabel>Platos Principales</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <p>- Solomillo Wellington</p>
              <p>- Lubina a la sal</p>
              <p>- Risotto de hongos silvestres</p>
            </div>
          </IonAccordion>
        </IonAccordionGroup>
      </IonContent>
    </IonPage>
  );
}