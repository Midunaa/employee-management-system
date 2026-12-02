import {Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../auth.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {CommonModule} from '@angular/common';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private http = inject(HttpClient);
  private router = inject(Router);

  error = '';
  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
  login(){


    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    console.log("login button clicked");

    this.auth.login(this.form.getRawValue()).subscribe({
      next: (response) =>{
        console.log('lgin successful', response);
        localStorage.setItem('token', response.token);
        this.router.navigate(['/employees']);
      } ,
      error: (error) => {
        console.error('login error', error);
        this.error = error?.error?.message || 'Unable to login. Please check username and password';
      }
    });
  }
}
