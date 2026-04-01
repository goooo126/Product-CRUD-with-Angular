import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticated: boolean = false;

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  login(): void {
    localStorage.setItem('token', 'fake-jwt-token');
    this.isAuthenticated = true;
  }

  logout(): void {
    localStorage.removeItem('token');
    this.isAuthenticated = false;
  }
}
