import { Component, signal } from '@angular/core';
import { MessageItem } from '../components/message-item/message-item';
import { Message } from '../../types/Message';
import { SignalrService } from '../services/message-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-messages',
  imports: [MessageItem, ReactiveFormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
})
export class Messages {
  public messages = signal<Message[]>([]);
  public messageForm = new FormGroup({
    messageFrom: new FormControl(''),
    messageContent: new FormControl(''),
  });
  constructor(private signalrService: SignalrService) {
    this.signalrService.initializeConnection();
    this.signalrService.getMessages().subscribe((data) => {
      this.messages.set(data);
    });
    this.signalrService.hubConnection.on('ReceiveMessage', (user, content, createdAt) => {
      const updated = [
        ...this.messages(),
        {
          id: 0,
          messageFrom: user,
          messageContent: content,
          createdAt,
        },
      ];
      this.messages.set(updated);
    });
  }

  handleSubmit() {
    const { messageFrom, messageContent } = this.messageForm.value;

    if (!messageFrom || !messageContent) {
      return;
    }

    this.signalrService.sendMessage(messageFrom, messageContent);
    this.messageForm.get('messageContent')?.reset('');
  }
}
