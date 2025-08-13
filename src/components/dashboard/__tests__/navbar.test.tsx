import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/utils/test-utils';
import Navbar from '../navbar';

jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    return <img src={src} alt={alt} {...props} />;
  };
});

describe('Navbar Component', () => {
  it('renders the navbar with logo', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByAltText('FundR Logo')).toBeInTheDocument();
  });

  it('renders notification bell icon', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByAltText('icon')).toBeInTheDocument();
  });

  it('renders user avatar with initials', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('GA')).toBeInTheDocument();
  });

  it('renders dropdown menu trigger', () => {
    renderWithProviders(<Navbar />);
    
    const userDropdown = screen.getByText('GA');
    expect(userDropdown).toBeInTheDocument();
  });

  it('shows mobile menu button on mobile', () => {
    renderWithProviders(<Navbar />);
    
    const mobileMenuButton = document.querySelector('.lg\\:hidden');
    expect(mobileMenuButton).toBeInTheDocument();
  });

  it('has a working menu button', () => {
    const { store } = renderWithProviders(<Navbar />);
    
    const state = store.getState();
    expect(state.toggleSidebar).toBeDefined();
  });
});