import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { TodosPage } from './todos-page/todos-page';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'todos', component: TodosPage },
    { path: '**', component: NotFound },
];
