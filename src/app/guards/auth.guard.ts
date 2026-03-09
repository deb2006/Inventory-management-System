import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
    const router = inject(Router);

    // This is a mock guard. In a real app, you would check an AuthService.
    // For this project, we'll allow access but logs the attempt.
    console.log(`Accessing protected route: ${state.url}`);

    const isAuthenticated = true; // Mock authentication status

    if (isAuthenticated) {
        return true;
    } else {
        router.navigate(['/dashboard']);
        return false;
    }
};
