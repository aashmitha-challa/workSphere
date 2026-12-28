import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Toast, ToastType } from '../../../../shared/components/toast/toast';
import { AuthLayouts } from '../../../../layouts/auth-layouts/auth-layouts';
import { CommonModule } from '@angular/common';
import { passwordsMatchValidator } from  '../../../../shared/validators/password-match.validator';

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


  readonly signupForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^(?=.*[a-zA-Z])[a-zA-Z ]+$/)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    company: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100), Validators.pattern(/^(?=.*\S).+$/)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(128), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)]],
    confirmPassword: ['', [Validators.required, Validators.maxLength(128)]],
    agreeToTerms: [false, [Validators.requiredTrue]]
  }, { validators: passwordsMatchValidator });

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

