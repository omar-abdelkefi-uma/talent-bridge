export const environment = {
  production: false,
  // The Angular dev server talks only to the api-gateway; every downstream service
  // (auth-service, user-service, job-service, ...) is reached through it.
  apiUrl: 'http://localhost:8080',
};
