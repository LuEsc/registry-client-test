import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  @Input() variant: 'primary' | 'dark' | 'light' = 'dark';
  @Input() customClass: string = '';

  get footerClass(): string {
    const baseClass = `bg-${this.variant} fixed-bottom`;
    const textClass = this.variant === 'light' ? 'text-dark' : 'text-light';
    return `${baseClass} ${textClass} ${this.customClass}`.trim();
  }
}
