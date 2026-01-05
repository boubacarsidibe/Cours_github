import { Routes } from '@angular/router';
import { Acceuil } from './Page/acceuil/acceuil';
import { Login } from './Page/login/login';
import { Incrire } from './Page/incrire/incrire';

export const routes: Routes = [
    {path:"",component:Acceuil},
    {path:"login",component:Login},
    {path:"inscription",component:Incrire}
];
