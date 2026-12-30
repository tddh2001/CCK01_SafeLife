/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { CookFromFridgePage } from './pages/CookFromFridgePage';
import { DashboardPage } from './pages/DashboardPage';
import { DataPage } from './pages/DataPage';
import { FamilyPage } from './pages/FamilyPage';
import { FoodDetailPage } from './pages/FoodDetailPage';
import { FridgePage } from './pages/FridgePage';
import { LoginPage } from './pages/LoginPage';
import { MealPlanPage } from './pages/MealPlanPage';
import { MorePage } from './pages/MorePage';
import { RecipesPage } from './pages/RecipesPage';
import { ShoppingListPage } from './pages/ShoppingListPage';
import { WelcomePage } from './pages/WelcomePage';
import type { AppRoute } from './types/foodwise';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>('dashboard');
  const userName: string | null = null;

  function renderActivePage() {
    switch (activeRoute) {
      case 'login':
        return <LoginPage onNavigate={setActiveRoute} />;
      case 'welcome':
        return <WelcomePage onNavigate={setActiveRoute} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setActiveRoute} />;
      case 'recipes':
        return <RecipesPage onNavigate={setActiveRoute} />;
      case 'cook-from-fridge':
        return <CookFromFridgePage onNavigate={setActiveRoute} />;
      case 'meal-plan':
        return <MealPlanPage onNavigate={setActiveRoute} />;
      case 'shopping':
        return <ShoppingListPage onNavigate={setActiveRoute} />;
      case 'fridge':
        return <FridgePage onNavigate={setActiveRoute} />;
      case 'food-detail':
        return <FoodDetailPage onNavigate={setActiveRoute} />;
      case 'family':
        return <FamilyPage />;
      case 'data':
        return <DataPage />;
      case 'more':
        return <MorePage onNavigate={setActiveRoute} userName={userName} />;
      default:
        return <DashboardPage onNavigate={setActiveRoute} />;
    }
  }

  return (
    <AppShell activeRoute={activeRoute} onNavigate={setActiveRoute} userName={userName}>
      {renderActivePage()}
    </AppShell>
  );
}
