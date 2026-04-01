import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      switch (error.status) {
        case 401:
          router.navigate(['/login']);
          break;
        case 404:
          alert('Resource not found');
          break;
        case 500:
          alert('Server error, try again later');
          break;
        default:
          alert('something went wrong');
      }

      console.log('HTTP Error', error);
      return throwError(() => error);
    }),
  );
};
