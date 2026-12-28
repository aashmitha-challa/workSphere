import { Component, inject } from '@angular/core';
import {FormBuilder, Validators, ReactiveFormsModule} from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {Toast, ToastType} from "../../../../shared/components/toast/toast";
import {AuthLayouts} from "../../../../layouts/auth-layouts/auth-layouts";

@Component({
  imports: [ReactiveFormsModule, CommonModule, RouterLink, Toast, AuthLayouts],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  isSubmitting = false;
  showPassword:boolean=false;
  toastMessage : string | null = null;
  toastType: ToastType = 'info';
  readonly loginForm=this.fb.nonNullable.group({
      email:['',[Validators.required, Validators.email, Validators.maxLength(254)]],
      password:['',[Validators.required, Validators.minLength(8), Validators.maxLength(128), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)]],
      rememberMe: [false]
    });

  get email() {
    return this.loginForm.controls.email;
  }
  get password() {
    return this.loginForm.controls.password;
  }
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
  login(): void {
    this.clearToast();
    if (this.isSubmitting) {
      return;
    }
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.showToast(
        'Please enter a valid email and password.',
        'error'
      );
      return;
    }
    this.isSubmitting = true;
    const formData = this.loginForm.getRawValue();
    console.log('Login:', formData);
    this.showToast(
      'Your details are valid. Authentication API integration is pending.',
      'success'
    );
  }

  showToast(message: string, type: ToastType): void {
    this.toastMessage = message;
    this.toastType = type;
  }

  clearToast(): void {
    this.toastMessage = '';
  }

}
