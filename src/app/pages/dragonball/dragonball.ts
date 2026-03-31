import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  powerLevel: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [NgClass],
  templateUrl: './dragonball.html',
  styleUrl: './dragonball.css',
})
export class DragonballPageComponent {

  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', powerLevel: 9001 },
    { id: 2, name: 'Vegeta', powerLevel: 8500 },
/*     { id: 3, name: 'Gohan', powerLevel: 7000 },
    { id: 4, name: 'Piccolo', powerLevel: 6000 },
    { id: 6, name: 'Yamcha', powerLevel: 1000 },
    { id: 7, name: 'Krillin', powerLevel: 1500 }, */
  ]);

  powerClasses = (powerLevel: number) => {
    return {
      'text-danger': powerLevel > 9000,
      'text-primary': powerLevel <= 9000,
    };
  };

  addCharacter() {
    if (!this.name() || !this.power() || this.power() <= 0) return;
    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      powerLevel: this.power(),
    };
    this.characters.update(characters => [...characters, newCharacter]);
    this.resetFields();
  }

  resetFields(){
    this.name.set('');
    this.power.set(0);
  }

}
