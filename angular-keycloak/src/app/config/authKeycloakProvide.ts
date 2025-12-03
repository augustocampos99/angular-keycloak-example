import { AutoRefreshTokenService, createInterceptorCondition, INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, IncludeBearerTokenCondition, ProvideKeycloakOptions, UserActivityService } from "keycloak-angular";

const localhostCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
  urlPattern: /^(http:\/\/localhost:8181)(\/.*)?$/i // Match URLs starting with http://localhost:8181
});

export const authKeycloakProvide: ProvideKeycloakOptions = 
{
      config: {
        clientId: 'gestao.bioapi',
        realm: 'biometria',
        url: 'https://rhsso.idp-dev.sp.gov.br/auth'
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
        redirectUri: window.location.origin + '/'
      },
      providers: [
        AutoRefreshTokenService, 
        UserActivityService,
        {
          provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
          useValue: [localhostCondition] // Specify conditions for adding the Bearer token
        }
      ],
      // features: [
      //   withAutoRefreshToken({
      //     onInactivityTimeout: 'logout',
      //     sessionTimeout: 1000
      //   })
      // ],

}