import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = '';
  email = '';
  message = '';
  showSuccess = false;

  onSubmit(event: Event) {
    event.preventDefault();

    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) {
      return;
    }

    this.showSuccess = true;
    this.name = '';
    this.email = '';
    this.message = '';

    setTimeout(() => {
      this.showSuccess = false;
    }, 3200);
  }

  closePopup() {
    this.showSuccess = false;
  }
}
