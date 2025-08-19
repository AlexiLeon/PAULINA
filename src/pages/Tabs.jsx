import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Bienvenida from './Bienvenida';
import Carta from './Carta';
import Acerca from './Acerca';
import Contacto from './Contacto';
import Reservas from './Reservas';


import { home, restaurant, informationCircle, clipboard  } from 'ionicons/icons';

export default function Tabs() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Routes>
          <Route path="bienvenida" element={<Bienvenida />} />
          <Route path="carta" element={<Carta />} />
          <Route path="acerca" element={<Acerca />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="reservas" element={<Reservas />} />
          <Route path="*" element={<Navigate to="bienvenida" />} />
        </Routes>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="bienvenida" href="/tabs/bienvenida">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="carta" href="/tabs/carta">
          <IonIcon icon={restaurant} />
          <IonLabel>Carta</IonLabel>
        </IonTabButton>

        <IonTabButton tab="contacto" href="/tabs/contacto">
          <IonIcon icon={clipboard } />
          <IonLabel>Reservar</IonLabel>
        </IonTabButton>

        <IonTabButton tab="acerca" href="/tabs/acerca">
          <IonIcon icon={informationCircle} />
          <IonLabel>Nosotros</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}