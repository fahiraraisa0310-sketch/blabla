/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AppSimulationWorkspace } from './components/AppSimulationWorkspace';
import { LandingPage } from './components/LandingPage';
import { INITIAL_CONTENT_ITEMS } from './data/initialData';
import {
  AppTab,
  ContentItem,
  ContentStatus,
  WeekBucket,
} from './types/kontenly';

const STORAGE_KEY = 'kontenly_demo_items_v1';

function loadInitialItems(): ContentItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CONTENT_ITEMS;
    const parsed = JSON.parse(raw) as ContentItem[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_CONTENT_ITEMS;
  } catch {
    return INITIAL_CONTENT_ITEMS;
  }
}

export default function App() {
  const [mode, setMode] = useState<'landing' | 'simulation'>('landing');
  const [simulationTab, setSimulationTab] = useState<AppTab>('home');
  const [items, setItems] = useState<ContentItem[]>(loadInitialItems);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const handleLaunchApp = (tab: AppTab = 'home') => {
    setSimulationTab(tab);
    setMode('simulation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitApp = () => {
    setMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddContent = (newItem: Omit<ContentItem, 'id' | 'metrics'>) => {
    const created: ContentItem = {
      ...newItem,
      id: `cnt-${Date.now()}`,
      metrics:
        newItem.status === 'Published'
          ? { views: 850, likes: 72, comments: 11, shares: 6 }
          : { views: 0, likes: 0, comments: 0, shares: 0 },
    };
    setItems((prev) => [created, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: ContentStatus) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        // If moving to Published for the first time with 0 views, seed mild initial metrics or keep 0
        return {
          ...item,
          status,
        };
      })
    );
  };

  const handleUpdateMetrics = (
    id: string,
    metrics: { views: number; likes: number; comments: number; shares: number },
    weekBucket: WeekBucket
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              metrics,
              weekBucket,
            }
          : item
      )
    );
  };

  const handleResetDemo = () => {
    setItems(INITIAL_CONTENT_ITEMS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {mode === 'landing' ? (
          <LandingPage
            key="landing"
            items={items}
            onLaunchApp={handleLaunchApp}
          />
        ) : (
          <AppSimulationWorkspace
            key="simulation"
            items={items}
            initialTab={simulationTab}
            onExit={handleExitApp}
            onAddContent={handleAddContent}
            onUpdateStatus={handleUpdateStatus}
            onUpdateMetrics={handleUpdateMetrics}
            onResetDemo={handleResetDemo}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
