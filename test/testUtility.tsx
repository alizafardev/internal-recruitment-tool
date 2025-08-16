import React, { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

// Mock the ThemeProvider
const MockThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <div data-testid="theme-provider">{children}</div>;
};

// Create a test store with empty reducers for now
const createTestStore = () => {
  return configureStore({
    reducer: {
      // Add empty reducers to avoid the error
      scheduling: (state = {}, _action: unknown) => state,
      db: (state = {}, _action: unknown) => state,
    },
    preloadedState: {
      scheduling: {
        scheduledInterviews: [],
        loading: false,
        error: null,
        currentSelectedCandidate: null,
        currentSelectedInterviewer: null,
      },
      db: {
        candidates: [],
        interviewers: [],
        isLoaded: false,
      },
    },
  });
};

// Custom render function that includes providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  const store = createTestStore();

  return (
    <Provider store={store}>
      <MockThemeProvider>{children}</MockThemeProvider>
    </Provider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from "@testing-library/react";
export { customRender as render };
export { createTestStore };
