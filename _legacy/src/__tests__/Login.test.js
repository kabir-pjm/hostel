import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Login from '../../auth/login';

describe('Login Component', () => {
    // Test 1: Component Rendering
    test('renders login form', () => {
        render(<Login />);
        
        expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    // Test 2: Form Validation
    test('shows error message for invalid email', () => {
        render(<Login />);
        
        const emailInput = screen.getByTestId('email-input');
        const form = screen.getByTestId('login-form');

        // Type invalid email
        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        
        // Submit the form instead of clicking the button
        fireEvent.submit(form);

        // Check for error message
        expect(screen.getByTestId('error-message')).toHaveTextContent(/please enter a valid email/i);
    });

    // Test 3: Form Submission
    test('handles form submission', async () => {
        render(<Login />);
        
        const emailInput = screen.getByPlaceholderText(/email/i);
        const passwordInput = screen.getByPlaceholderText(/password/i);
        const form = screen.getByTestId('login-form');

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.submit(form);

        expect(await screen.findByText(/logging in/i)).toBeInTheDocument();
    });
}); 