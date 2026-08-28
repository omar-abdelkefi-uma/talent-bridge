import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-server-error',
  templateUrl: './server-error.component.html',
  styleUrls: ['./server-error.component.scss']
})
export class ServerErrorComponent {
  isRetrying = false;
  constructor(private router: Router) {}

  retry() {
    this.isRetrying = true;
    setTimeout(() => { this.isRetrying = false; this.router.navigate(['/dashboard']); }, 2000);
  }

  go(path: string) { this.router.navigate([path]); }
}
