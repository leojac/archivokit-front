import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { HomePage } from './HomePage';

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('HomePage', () => {
  it('la primera visita arranca en sistema', () => {
    render(<HomePage />);
    expect(screen.getByRole('button', { name: 'Tema de color: Sistema' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(document.documentElement).not.toHaveAttribute('data-theme');
    expect(localStorage.getItem('manejador-theme')).toBeNull();
  });

  it('el menú muestra las tres opciones con la actual marcada', async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Tema de color: Sistema' }));
    expect(screen.getByRole('button', { name: 'Sistema' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Claro' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Oscuro' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('elegir oscuro lo aplica, lo guarda y cierra; volver a sistema lo olvida', async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Tema de color: Sistema' }));
    await user.click(screen.getByRole('button', { name: 'Oscuro' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('manejador-theme')).toBe('dark');
    const boton = screen.getByRole('button', { name: 'Tema de color: Oscuro' });
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    expect(boton).toHaveFocus();

    await user.click(boton);
    await user.click(screen.getByRole('button', { name: 'Sistema' }));
    expect(document.documentElement).not.toHaveAttribute('data-theme');
    expect(localStorage.getItem('manejador-theme')).toBeNull();
  });

  it('Escape cierra el menú y devuelve el foco al botón', async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const boton = screen.getByRole('button', { name: 'Tema de color: Sistema' });
    await user.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    expect(boton).toHaveFocus();
  });

  it('respeta la preferencia guardada en una visita anterior', () => {
    localStorage.setItem('manejador-theme', 'light');
    render(<HomePage />);
    expect(screen.getByRole('button', { name: 'Tema de color: Claro' })).toBeInTheDocument();
  });
});
