import { Routes } from '@angular/router';
import { About } from './about/about';
import { Login } from './login/login';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { PageNotFound } from './page-not-found/page-not-found';
// import { Profiles } from './profiles/profiles';
import { User } from './user/user';
import { FetchComponent } from './fetch-component/fetch-component';


export const routes: Routes = [
{path:'about', component:About},
{path: 'login' , component:Login},
{path:'contact', component:Contact},
{path:'', component:Home},
// {path:'profiles', component:Profiles},
{path:'user/:id/:name', component:User},
  {path:'', component:Home},
{ path: 'fetch', component: FetchComponent },
// {path:'admin', component: Admin},

{path:'admin', loadComponent:()=>import('./admin/admin').then((c)=>c.Admin)},
{path:'**', component:PageNotFound}
 

];
