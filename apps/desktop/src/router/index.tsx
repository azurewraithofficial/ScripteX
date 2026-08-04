import type { ReactElement } from 'react';
import {
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';

import { MainLayout } from '@layouts/MainLayout';

import { HomePage } from '@pages/HomePage';

export function AppRouter(): ReactElement {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          index
          element={<HomePage />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Route>
    </Routes>
  );
}