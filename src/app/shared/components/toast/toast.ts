import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
export type ToastType = 'success' | 'error' | 'info';

@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast implements OnChanges, OnDestroy {
  @Input() message: string = '';
  @Input() type: ToastType = 'info'
  @Output() dismissed = new EventEmitter<void>();
  private timeoutId?: ReturnType<typeof setTimeout>;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['message'] && this.message) {
      this.clearTimer();

      this.timeoutId = setTimeout(() => {
        this.dismiss();
      }, 3500);
    }
  }

  dismiss(): void {
    this.clearTimer();
    this.dismissed.emit();
  }

  private clearTimer(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

}
