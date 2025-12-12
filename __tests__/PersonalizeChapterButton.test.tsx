import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PersonalizeChapterButton from '../src/components/PersonalizeChapterButton';
import axios from 'axios';

// Mock Docusaurus hooks
jest.mock('@docusaurus/useDocusaurusContext', () => ({
  __esModule: true,
  default: () => ({
    siteConfig: {
      customFields: {},
    },
  }),
}));

jest.mock('@docusaurus/router', () => ({
  __esModule: true,
  useLocation: () => ({
    pathname: '/docs/chapter-1-sdd-overview',
  }),
}));

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('PersonalizeChapterButton', () => {
  beforeEach(() => {
    localStorage.clear();
    mockedAxios.post.mockClear();
  });

  it('renders the button with default label', () => {
    render(<PersonalizeChapterButton />);
    expect(screen.getByText('Personalize Chapter')).toBeInTheDocument();
  });

  it('renders the button with custom label', () => {
    render(<PersonalizeChapterButton label="Custom Personalize" />);
    expect(screen.getByText('Custom Personalize')).toBeInTheDocument();
  });

  it('shows alert if user is not signed in', () => {
    jest.spyOn(window, 'alert').mockImplementation(() => {});
    render(<PersonalizeChapterButton />);
    fireEvent.click(screen.getByText('Personalize Chapter'));
    expect(window.alert).toHaveBeenCalledWith('Please sign in to personalize chapters.');
  });

  it('calls the personalization API and shows alert on success', async () => {
    localStorage.setItem('access_token', 'fake-token');
    mockedAxios.post.mockResolvedValueOnce({ data: { content: 'Personalized content!' } });
    jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(<PersonalizeChapterButton />);
    fireEvent.click(screen.getByText('Personalize Chapter'));

    expect(mockedAxios.post).toHaveBeenCalledWith(
      'http://localhost:8000/api/v1/personalize/chapter-1-sdd-overview',
      {},
      {
        headers: {
          Authorization: 'Bearer fake-token',
        },
      }
    );
    // Wait for the async call to resolve and alert to be called
    await screen.findByText('Personalize Chapter'); // Ensure component re-renders if needed
    expect(window.alert).toHaveBeenCalledWith('Chapter personalized! Content: \n\nPersonalized content!');
  });

  it('shows alert on API error', async () => {
    localStorage.setItem('access_token', 'fake-token');
    mockedAxios.post.mockRejectedValueOnce({ response: { data: { detail: 'API error' } } });
    jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(<PersonalizeChapterButton />);
    fireEvent.click(screen.getByText('Personalize Chapter'));

    await screen.findByText('Personalize Chapter'); // Ensure component re-renders if needed
    expect(window.alert).toHaveBeenCalledWith('Personalization failed: API error');
  });
});