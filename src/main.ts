import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
  <h1>Welcome to {{ name }}!</h1>
`,
})
export class App { 
  name = 'Angular';
  counter = signal(0);
}

bootstrapApplication(App);
