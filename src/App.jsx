import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonRouterOutlet,
  setupIonicReact
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';

/* Core CSS imports... */ // (Mantener igual)

import Tabs from './pages/Tabs';
import Contacto from './pages/Contacto';
import MenuPlatos from './pages/MenuPlatos';
import AgregarPlato from './pages/AgregarPlato';


setupIonicReact();

export default function App() {
  return (
    <IonApp>
      <IonSplitPane contentId="main-content">
        <IonMenu contentId="main-content">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Restaurante Gourmet</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem routerLink="/tabs/bienvenida" routerDirection="none">Inicio</IonItem>
              <IonItem routerLink="/menu" routerDirection="none">Nuestro Menú</IonItem>
              <IonItem routerLink="/agregar" routerDirection="none">Agregar Plato</IonItem>
              <IonItem routerLink="/tabs/reservas" routerDirection="none">Reservas</IonItem>
            </IonList>
          </IonContent>
        </IonMenu>

        <IonRouterOutlet id="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/tabs/bienvenida" />} />
            <Route path="/tabs/*" element={<Tabs />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/menu" element={<MenuPlatos />} />
            <Route path="/agregar" element={<AgregarPlato />} />
          </Routes>
        </IonRouterOutlet>
      </IonSplitPane>
    </IonApp>
  );
}
