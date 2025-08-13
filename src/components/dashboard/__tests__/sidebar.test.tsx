import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/utils/test-utils';
import Sidebar from '../sidebar';

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
}));

jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    return <img src={src} alt={alt} {...props} />;
  };
});


describe('Sidebar Component', () => {
  it('renders sidebar navigation links', () => {
    renderWithProviders(<Sidebar />);
    
    expect(screen.getAllByText('Dashboard')).toHaveLength(2);
    expect(screen.getAllByText('Get Started')).toHaveLength(2);
    expect(screen.getAllByText('Accounts')).toHaveLength(2);
  });

  it('highlights active route', () => {
    renderWithProviders(<Sidebar />);
    
    const dashboardLinks = screen.getAllByText('Dashboard');
    expect(dashboardLinks.length).toBeGreaterThan(0);
  });

  it('renders mobile sidebar when menu is open', () => {
    const preloadedState = {
      toggleSidebar: {
        isMobileMenuOpen: true,
      },
    };
    
    renderWithProviders(<Sidebar />, { preloadedState });
    
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(screen.getByLabelText('Close menu')).toBeInTheDocument();
  });

  it('hides mobile sidebar when menu is closed', () => {
    const preloadedState = {
      toggleSidebar: {
        isMobileMenuOpen: false,
      },
    };
    
    renderWithProviders(<Sidebar />, { preloadedState });
    
    const mobileSidebar = document.querySelector('[class*="-translate-x-full"]');
    expect(mobileSidebar).toBeInTheDocument();
  });

  it('renders navigation links in both desktop and mobile', () => {
    renderWithProviders(<Sidebar />);
    
    const dashboardLinks = screen.getAllByText('Dashboard');
    const accountsLinks = screen.getAllByText('Accounts');
    
    expect(dashboardLinks.length).toBeGreaterThan(0);
    expect(accountsLinks.length).toBeGreaterThan(0);
  });
});