import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast { message: string; visible: boolean; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastSubject = new BehaviorSubject<Toast>({ message: '', visible: false });
  toast$ = this.toastSubject.asObservable();
  private timer: any;

  show(message: string) {
    clearTimeout(this.timer);
    this.toastSubject.next({ message, visible: true });
    this.timer = setTimeout(() => this.toastSubject.next({ message: '', visible: false }), 3000);
  }
}
