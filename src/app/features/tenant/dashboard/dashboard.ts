import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Button } from "primeng/button";
import { TokenService } from '../../../core/token/token-service';


@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, Button],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

constructor(
  private  readonly router: Router,
  private readonly tokenService: TokenService
) {}
navigateTo(nav: string) {
  if (nav === 'categories') {
    this.router.navigate(['app/categories']);
  } else if (nav === 'products') {
    this.router.navigate(['app/products']);
  } else if (nav === 'stock-mvts') {
    this.router.navigate(['app/stock-mvts']);
  }else if (nav === 'users') {
    this.router.navigate(['app/users']);
  }
}
logout() {
  this.tokenService.logout();
}
}
