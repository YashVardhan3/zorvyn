import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet], // Import it here
  template: `<router-outlet></router-outlet>`, // Use it here!
})
export class App {
  title = 'zorvyn';
}
