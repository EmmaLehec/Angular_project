import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Gestion } from './gestion/gestion';
import { AddMovie } from './add-movie/add-movie';
import { UpdateMovie } from './update-movie/update-movie';

export const routes: Routes = [
    { path: '', component: Home},
    { path: 'movies', component: Gestion},
    { path: 'add-movie', component: AddMovie},
    { path: 'update-movie/:id', component: UpdateMovie}

];
