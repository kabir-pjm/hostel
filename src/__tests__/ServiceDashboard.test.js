import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ServiceDashboard from '../../auth/service-dashboard';

describe('Service Provider Dashboard', () => {
    // Test 1: Dashboard Loading
    test('renders dashboard with task list', () => {
        render(<ServiceDashboard />);
        
        expect(screen.getByText(/assigned tasks/i)).toBeInTheDocument();
        expect(screen.getByText(/pending issues/i)).toBeInTheDocument();
    });

    // Test 2: Task Resolution
    test('can resolve a task', async () => {
        render(<ServiceDashboard />);
        
        // Find and click on a task
        const taskItem = screen.getByText(/test task/i);
        fireEvent.click(taskItem);

        // Fill resolution form
        const timeInput = screen.getByLabelText(/time taken/i);
        const remarksInput = screen.getByLabelText(/remarks/i);
        
        fireEvent.change(timeInput, { target: { value: '2' } });
        fireEvent.change(remarksInput, { target: { value: 'Issue fixed' } });

        // Submit resolution
        const submitButton = screen.getByText(/submit/i);
        fireEvent.click(submitButton);

        // Check for success message
        expect(await screen.findByText(/task resolved successfully/i)).toBeInTheDocument();
    });
}); 