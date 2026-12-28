import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Toast, ToastType } from '../../../../shared/components/toast/toast';
import { AuthLayouts } from '../../../../layouts/auth-layouts/auth-layouts';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, RouterLink, Toast, AuthLayouts, CommonModule],
  selector: 'app-signup',
  styleUrl: './signup.scss',
  templateUrl: './signup.html',
})
export class Signup {

  private readonly fb = inject(FormBuilder);
  showPassword:boolean=false;
  toastMessage : string | null = null;
  toastType: ToastType = 'info';
  isSubmitting: boolean = false;

  passwordMatchValidator: ValidatorFn = (
    control: AbstractControl
  ): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (!password || !confirmPassword) {
      return null;
    }
    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  };

  readonly signupForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    company: ['', [Validators.required, Validators.minLength(2)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]],
    agreeToTerms: [false, [Validators.requiredTrue]]
  }, { validators: this.passwordMatchValidator });

  get fullName() {
    return this.signupForm.controls.fullName;
  }

  get email() {
    return this.signupForm.controls.email;
  }

  get company() {
    return this.signupForm.controls.company;
  }

  get password() {
    return this.signupForm.controls.password;
  }

  get confirmPassword() {
    return this.signupForm.controls.confirmPassword;
  }

  get agreeToTerms() {
    return this.signupForm.controls.agreeToTerms;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  showToast(
    message: string,
    type: ToastType
  ): void {
    this.toastMessage = message;
    this.toastType = type;
  }

  clearToast(): void {
    this.toastMessage = '';
  }

  onSignup(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    if (this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;
    const signupData = this.signupForm.getRawValue();
    console.log('Signup Data:', {
      fullName: signupData.fullName,
      email: signupData.email,
      company: signupData.company
    });
    this.isSubmitting = false;
    this.showToast(
      'Signup form validated successfully!',
      'success'
    );
  }

}

