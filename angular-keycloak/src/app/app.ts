import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Keycloak from 'keycloak-js';
import { jwtDecode } from "jwt-decode";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  public accessInfo: any;

  private keycloakService = inject(Keycloak);

  ngOnInit() {
    // this.keycloakService.init();
  }

  login() {
    this.keycloakService.login();
  }

  logout() {
    this.keycloakService.logout()
  }

  public refresh() {
    this.keycloakService.updateToken();
  }

  public isAuthenticated() {
    this.accessInfo = this.keycloakService.authenticated;
  }

  public getToken() {
    this.accessInfo =  this.keycloakService.token;
  }

  public getTokenParsed() {
    this.accessInfo =  JSON.stringify(this.keycloakService.idTokenParsed);
  }

  public decodeJwt() {
    const jwtDecoded: any = jwtDecode(this.keycloakService.token ?? "");
     this.accessInfo =  JSON.stringify(jwtDecoded);
  }

}
