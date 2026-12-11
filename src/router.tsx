import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout'
import AboutPage from './pages/AboutPage'
import BookDetailPage from './pages/BookDetailPage'
import CollectionPage from './pages/CollectionPage'
import ExplorePage from './pages/ExplorePage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'book/:id', element: <BookDetailPage /> },
      { path: 'collection', element: <CollectionPage /> },
      { path: 'explore', element: <ExplorePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
