import { effect, Injectable, signal } from '@angular/core';


const loadFromLocalStorage = (): Character[] => {
    const characters = localStorage.getItem('dragonball_characters');
    
    return characters ? JSON.parse(characters) : [];
};

@Injectable({ providedIn: 'root' })
export class DragonBallService {
    characters = signal<Character[]>(loadFromLocalStorage());

    savaToLocalStorage = effect(() => {
        localStorage.setItem('dragonball_characters', JSON.stringify(this.characters()));
    });

    addCharacter(newCharacter: Character) {
        this.characters.update(characters => [...characters, newCharacter]);
    }

}