import { Component, input } from '@angular/core';
import { Message } from '../../../types/Message';

@Component({
  selector: 'app-message-item',
  imports: [],
  templateUrl: './message-item.html',
  styleUrl: './message-item.css',
})
export class MessageItem {
  public message = input<Message>({
    id: 0,
    messageFrom: '',
    messageContent: '',
    createdAt: null,
  });
}
