import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import DevItem from './components/DevItem';

describe('Find Dev UI', () => {
  it('renders the developer registration form', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('Cadastrar');
    expect(html).toContain('name="github_username"');
    expect(html).toContain('name="techs"');
    expect(html).toContain('Salvar');
  });
  it('renders a developer profile link and tech list', () => {
    const html = renderToStaticMarkup(<DevItem dev={{
      _id: 'smoke',
      name: 'Test developer',
      github_username: 'example',
      avatar_url: '/avatar.png',
      techs: ['React', 'Node.js'],
      bio: 'Developer profile',
    }} />);
    expect(html).toContain('https://github.com/example');
    expect(html).toContain('React, Node.js');
    expect(html).toContain('Developer profile');
  });
});
