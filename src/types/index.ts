export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface RouteConfig {
  path: string;
  element: React.ComponentType;
  protected?: boolean;
  title?: string;
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface LoadingState {
  isLoading: boolean;
  error?: string | null;
}
