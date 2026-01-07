import { ActivatedRouteSnapshot } from '@angular/router';

export const permissionGuard = (route: ActivatedRouteSnapshot) => {
  return JSON.parse(localStorage.getItem('permissions')).includes(route.data.permission) ? true : false;
}

export const permissionTemplateGuard = (name : string) => {
  return JSON.parse(localStorage.getItem('permissions')).includes(name) ? true : false;
}
