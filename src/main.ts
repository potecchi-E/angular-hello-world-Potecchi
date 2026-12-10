
import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HelloWorld } from './app/hello-world/hello-world';

@Component({
  selector: 'app-root',
  imports: [HelloWorld],
  template: `
    <h1>Welcome to {{ name }}!</h1>
    <app-hello-world></app-hello-world>
    <p class="testo-nero">Questo è App</p>
  `,
})
export class App {
  name = 'Angular';
  counter = signal(0);
}

bootstrapApplication(App);
