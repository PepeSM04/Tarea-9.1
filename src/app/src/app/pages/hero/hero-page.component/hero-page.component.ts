import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page.component',
  imports: [],
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.component.css',
})
export class HeroPageComponent {
  public name = signal('Spider-Man');
  public age = signal(22);

  public getHeroDescription(): string {
    return `${this.name()} ${this.age()}`;
  }

  public changeHero(): void {
    this.name.set('Iron Man');
  }

  public changeAge(): void {
    this.age.set(60);
  }

  public resetForm(): void {
    this.name.set('Spider-Man');
    this.age.set(22);
  }

  public get nameCapitalized(): string {
    return this.name().toUpperCase();
  }

}
