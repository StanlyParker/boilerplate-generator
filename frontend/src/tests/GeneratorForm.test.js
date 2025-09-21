import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import GeneratorForm from '../components/GeneratorForm';
import * as api from '../services/api';
vi.spyOn(api, 'generateTemplate').mockImplementation(async () => ({ zipPath: '/tmp/fake.zip' }));
describe('GeneratorForm', () => {
    it('renders and submits', async () => {
        render(_jsx(GeneratorForm, {}));
        const nameInput = screen.getByPlaceholderText('my-app');
        fireEvent.change(nameInput, { target: { value: 'proj1' } });
        fireEvent.click(screen.getByText(/Generate/i));
        await waitFor(() => {
            expect(screen.getByText(/Download ZIP/i)).toBeInTheDocument();
        });
    });
});
