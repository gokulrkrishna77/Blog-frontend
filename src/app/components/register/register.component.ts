import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  model = { username: '', email: '', password: '' };
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

// src/app/components/register/register.component.ts
submit() {
  this.auth.register(this.model).subscribe({
    next: () => this.router.navigate(['/login']),
    error: (err) => {
      this.error =
        err?.error?.error ||
        err?.error?.message ||
        'Registration failed';
    }
  });
}

}
