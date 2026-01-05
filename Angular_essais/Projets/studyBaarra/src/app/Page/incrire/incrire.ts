import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-incrire',
  imports: [],
  templateUrl: './incrire.html',
  styleUrl: './incrire.scss',
})
export class Incrire {
  constructor(private router:Router){}

  VasurLogin(){
    this.router.navigateByUrl("/login")
  }
}
