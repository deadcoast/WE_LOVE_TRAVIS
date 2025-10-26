import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import { TitleScreen } from './screens/TitleScreen';
import { PlayFlow } from './screens/PlayFlow';
import { News } from './screens/News';
import { PatchNotes } from './screens/PatchNotes';
import { Settings } from './screens/Settings';
import { Credits } from './screens/Credits';

const router = createBrowserRouter([
  { path: '/', element: <TitleScreen /> },
  { path: '/play', element: <PlayFlow /> },
  { path: '/news', element: <News /> },
  { path: '/patch', element: <PatchNotes /> },
  { path: '/settings', element: <Settings /> },
  { path: '/credits', element: <Credits /> },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);