import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Toast, ToastType } from '../../../../shared/components/toast/toast';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Toast],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.scss',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  private fb = inject(FormBuilder);
  isSubmitting : boolean = false;
  toastMessage : string | null = null;
  toastType: ToastType = 'info';

  readonly forgotPasswordForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]]
  });

  get emailControl() {
    return this.forgotPasswordForm.controls.email;
  }

  clearToast(): void {
    this.toastMessage = '';
  }

  onSubmit(): void {
    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }
    if (this.isSubmitting) {
      return;
    }
    const email = this.emailControl.value;
    this.isSubmitting = true;
    // TODO: Connect the Forgot Password API here.
    // The API should send a password reset email.
    console.log('Password reset requested for:', email);
    this.toastType = 'success';
    this.toastMessage =
      'Your email is valid. Password reset service is not connected yet.';
    this.isSubmitting = false;
  }
}
