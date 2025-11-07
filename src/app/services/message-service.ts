import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Observable } from 'rxjs';

export interface Message {
  id: number;
  messageFrom: string;
  messageContent: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class SignalrService {
  public baseUrl = 'http://localhost:5237';
  public messages: Message[] = [];
  public hubConnection!: signalR.HubConnection;

  constructor(private http: HttpClient) {}

  initializeConnection(): void {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${this.baseUrl}/hubs/messages`)
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => {
        console.log('SignalR connection started');
        this.addMessageListener();
      })
      .catch((err) => console.error('Error while starting connection:', err));
  }

  private addMessageListener(): void {
    this.hubConnection.on('ReceiveMessage', (user: string, message: string, createdAt: any) => {
      this.messages.push({
        id: 0,
        messageFrom: user,
        messageContent: message,
        createdAt,
      });
    });
  }

  sendMessage(user: string, message: string): void {
    this.http
      .post(`${this.baseUrl}/messages`, {
        id: 0,
        messageFrom: user,
        messageContent: message,
      })
      .subscribe({
        next: () => {},
        error: (err) => console.error('Send error:', err),
      });
  }

  getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.baseUrl}/messages`);
  }
}
