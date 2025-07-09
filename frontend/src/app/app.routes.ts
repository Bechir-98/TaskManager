import { Routes } from '@angular/router';
import {TaskFormComponent} from './task-form-component/task-form-component';
import {TaskListComponent} from './task-list-component/task-list-component';
import { NgModule } from '@angular/core';

export const routes: Routes = [

    {path : '', component :TaskListComponent},
   {path: 'form', component: TaskFormComponent },
   {path : 'list' , component :TaskListComponent }

];


