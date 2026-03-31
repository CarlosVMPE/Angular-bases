import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter';
import { HeroPageComponent } from './pages/hero/hero';
import { DragonballPageComponent } from './pages/dragonball/dragonball';
import { DragonballSuperPageComponent } from './pages/dragonball-super/dragonball-super';

export const routes: Routes = [
    {
        path: '',
        component: CounterPageComponent
    },
    {
        path: 'hero',
        component: HeroPageComponent
    },
    {
        path: 'dragonball',
        component: DragonballPageComponent
    },
    {
        path: 'dragonball-super',
        component: DragonballSuperPageComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
