import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getStoredToken();

  console.log('Interceptor - URL:', req.url);
  console.log('Interceptor - Token:', token ? 'Present' : 'Missing');

  // Skip auth header for auth endpoints
  if (req.url.includes('/auth/')) {
    console.log('Interceptor - Skipping auth header for auth endpoint');
    return next(req);
  }

  if (token) {
    console.log('Interceptor - Adding Authorization header');
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  } else {
    console.warn('Interceptor - No token found in storage');
  }

  return next(req);
};
