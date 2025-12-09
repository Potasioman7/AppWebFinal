import { Routes } from '@angular/router';

// Asegúrate de que tu componente de Login está importado correctamente
import { Login } from './pages/login/login';

// Importa los demás componentes de páginas...
import { Home } from './pages/home/home';
import { Aulas } from './pages/aulas/aulas';
import { Cursos } from './pages/cursos/cursos';
import { Profesores } from './pages/profesores/profesores';
export const routes: Routes = [
  // ⭐ RUTA RAÍZ (La primera página que se carga)/
  { path: '', component: Login},
  { path: 'Home', component: Home },
  { path: 'Aulas', component: Aulas },
  { path: 'Cursos', component: Cursos },
  { path: 'Profesores', component: Profesores }
  // { path: 'about', component: AboutComponent },

  // Opcional: Ruta 404
  // { path: '**', component: NotFoundComponent }
];
