import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Toast, ToastType } from '../../../../shared/components/toast/toast';
import { passwordsMatchValidator } from  '../../../../shared/validators/password-match.validator';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Toast],
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  private fb = inject(FormBuilder);

  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  toastMessage: string | null = null;
  toastType: ToastType = 'info';
  resetPasswordForm = this.fb.nonNullable.group(
    {
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(128),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/
          )
        ]
      ],

      confirmPassword: [
        '',
        [Validators.required, Validators.maxLength(128)]
      ]
    },
    {
      validators: passwordsMatchValidator
    }
  );

  get passwordControl() {
    return this.resetPasswordForm.controls.password;
  }

  get confirmPasswordControl() {
    return this.resetPasswordForm.controls.confirmPassword;
  }

  showToast(message: string, type: ToastType): void {
    this.toastMessage = message;
    this.toastType = type;
  }

  clearToast(): void {
    this.toastMessage = null;
  }

  onSubmit(): void {
    if (this.resetPasswordForm.invalid) {
      this.resetPasswordForm.markAllAsTouched();
      this.showToast('Please fix the highlighted errors.','error');
      return;
    }
    if (this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;
    const { password } = this.resetPasswordForm.getRawValue();
    console.log('Password reset form submitted', password);
    this.showToast('Password details validated successfully!','success');
    this.isSubmitting = false;
  }
}
