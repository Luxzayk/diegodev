import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

interface Web3FormsResponse {
  readonly success: boolean;
  readonly message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(message: ContactMessage): Observable<void> {
    return this.http
      .post<Web3FormsResponse>(
        environment.web3forms.endpoint,
        {
          access_key: environment.web3forms.accessKey,
          name: message.name,
          email: message.email,
          subject: message.subject,
          message: message.message,
        },
        { headers: { Accept: 'application/json' } },
      )
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error(response.message);
          }
        }),
      );
  }
}
