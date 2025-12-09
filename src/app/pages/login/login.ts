import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule} from '@angular/forms';
import { CommonModule} from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})



export class Login implements OnInit {

  // 2. Objeto para almacenar los datos del formulario
  user = {
    username: '',
    password: ''
  };

  // 3. Inyectar el servicio Router en el constructor
  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  // 4. Función que se llama al enviar el formulario
  onSubmit() {
    console.log('Formulario Enviado', this.user);

    // **Aquí iría la lógica de autenticación real (ej. llamar a un servicio)**

    // *** ASUMIENDO AUTENTICACIÓN EXITOSA ***

    // 5. Navegación a la página principal de la aplicación.
    // Reemplaza '/home' con la ruta de tu página de destino.
    this.router.navigate(['/Home']);
  }

  handleLogin(userData: any) {
    console.log('Datos de login recibidos:', userData);

    // ** AQUÍ IRÍA LA VERIFICACIÓN REAL DE USUARIO/CONTRASEÑA **

    // *** NAVEGACIÓN EXITOSA ***

    // 4. Usar this.router.navigate para ir a la nueva página
    // Reemplaza '/home' con la ruta real de tu página de destino (ej: '/dashboard', '/cursos', etc.)
    this.router.navigate(['/Home']);
  }

}

