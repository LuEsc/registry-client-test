import {
  Component,
  effect,
  EventEmitter,
  Input,
  input,
  Output,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmationDialogComponent {
  @Input() isVisible = false;
  @Input() title = 'Confirmar acción';
  @Input() message = '¿Estás seguro?';
  @Input() submessage = '';
  @Input() confirmText = 'Confirmar';
  @Input() cancelText = 'Cancelar';
  @Input() processingText = 'Procesando...';
  @Input() isProcessing = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm() {
    this.confirmed.emit();
  }

  onCancel() {
    this.cancelled.emit();
  }
}
