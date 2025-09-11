import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @Input() variant: 'primary' | 'dark' | 'light' = 'primary';
  @Input() customClass: string = '';

  get headerClass(): string {
    const baseClass = `bg-${this.variant} sticky-top`;
    const textClass = this.variant === 'light' ? 'text-dark' : 'text-white';
    return `${baseClass} ${textClass} ${this.customClass}`.trim();
  }
}
