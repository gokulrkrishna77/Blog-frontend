import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  model = { username: '', password: '' };
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.auth.login(this.model).subscribe({
      next: () => this.router.navigate(['/home']),   // ✅ go to home
      error: (err) => {
        this.error =
          err?.error?.error ||
          err?.error?.message ||
          'Login failed';
      }
    });
  }
}
