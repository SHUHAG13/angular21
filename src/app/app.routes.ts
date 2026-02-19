import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard-component/dashboard-component';
import { DataBinding } from './components/data-binding/data-binding';
import { Variables } from './components/variables/variables';
import { Signals } from './components/signals/signals';

export const routes: Routes = [
    {
        path: 'dashboard',
        component:DashboardComponent
    },
    {
        path:'data-binding',
        component:DataBinding
    },
    {
        path:'varibale',
        component:Variables
    },
    {
        path:'signals',
        component:Signals
    }
];
