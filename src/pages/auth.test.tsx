import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TAKEN_EMAIL } from '../mocks/handlers';
import { renderApp } from '../test/renderApp';

describe('sign in', () => {
  it('signs in, never puts the password in the URL, and signs out', async () => {
    const { router, user } = renderApp('/login');
    const visited: string[] = [];
    router.subscribe(({ location }) => visited.push(location.pathname + location.search));

    await user.type(await screen.findByLabelText('Email'), 'ada@example.com');
    await user.type(screen.getByLabelText('Password'), 'correct horse');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    // Wait for the home page itself: the login page header briefly shows the user too.
    await screen.findByRole('heading', { level: 1, name: /Experience Europe/ });
    expect(screen.getByText('Hi, ada')).toBeInTheDocument();
    expect(new Set(visited)).toEqual(new Set(['/login', '/']));

    await user.click(screen.getByRole('button', { name: 'Log out' }));
    const header = within(screen.getByRole('banner'));
    expect(await header.findByRole('link', { name: 'Register' })).toBeInTheDocument();
  });

  it('requires both fields', async () => {
    const { user } = renderApp('/login');
    await user.click(await screen.findByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });
});

describe('register', () => {
  it('shows the reason when the email is taken', async () => {
    const { user } = renderApp('/register');
    await user.type(await screen.findByLabelText('Name'), 'Ada');
    await user.type(screen.getByLabelText('Phone number'), '+44 20 7946 0000');
    await user.type(screen.getByLabelText('Email'), TAKEN_EMAIL);
    await user.type(screen.getByLabelText('Password'), 'long enough');
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('already registered');
  });
});
