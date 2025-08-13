import { screen, fireEvent } from '@testing-library/react';
import { renderWithProviders } from '@/utils/test-utils';
import TransactionsPage from '../transactions';

describe('TransactionsPage Component', () => {
  it('renders transactions table with headers', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('AMOUNT')).toBeInTheDocument();
    expect(screen.getByText('TRANSACTION ID')).toBeInTheDocument();
    expect(screen.getByText('TRANSACTION TYPE')).toBeInTheDocument();
    expect(screen.getByText('DATE')).toBeInTheDocument();
    expect(screen.getByText('TIME')).toBeInTheDocument();
    expect(screen.getByText('STATUS')).toBeInTheDocument();
  });

  it('displays transaction data', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getAllByText('₦43,644')[0]).toBeInTheDocument();
    expect(screen.getAllByText('TR_8401857902')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Transfer')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Feb 12, 2022')[0]).toBeInTheDocument();
    expect(screen.getAllByText('10:30AM')[0]).toBeInTheDocument();
  });

  it('shows account dropdown with default selection', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('All Accounts')).toBeInTheDocument();
  });

  it('displays export button', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('Export')).toBeInTheDocument();
  });

  it('shows date range selector', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('Select Date Range:')).toBeInTheDocument();
    expect(screen.getByText('June 6, 2023 - Jun 15, 2023')).toBeInTheDocument();
  });

  it('allows selecting individual transactions', () => {
    renderWithProviders(<TransactionsPage />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const firstRowCheckbox = checkboxes[1];
    
    fireEvent.click(firstRowCheckbox);
    expect(firstRowCheckbox).toBeChecked();
  });

  it('shows select all checkbox', () => {
    renderWithProviders(<TransactionsPage />);
    
    const selectAllCheckbox = screen.getAllByRole('checkbox')[0];
    expect(selectAllCheckbox).toBeInTheDocument();
  });

  it('displays status badges correctly', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getAllByText('Processed')).toHaveLength(4);
    expect(screen.getAllByText('Failed')).toHaveLength(3);
  });

  it('shows pagination information', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('Showing 6 of 20 results')).toBeInTheDocument();
  });

  it('renders pagination buttons', () => {
    renderWithProviders(<TransactionsPage />);
    
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('9')).toBeInTheDocument();
  });
});