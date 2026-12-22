import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { SolutionsPage } from './pages/SolutionsPage'
import { TechnologyPage } from './pages/TechnologyPage'
import { ProductsPage } from './pages/ProductsPage'
import { GlobalPage } from './pages/GlobalPage'
import { CompanyPage } from './pages/CompanyPage'
import { ContactPage } from './pages/ContactPage'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/:slug" element={<SolutionsPage />} />

          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/technology/:slug" element={<TechnologyPage />} />

          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductsPage />} />

          <Route path="/global" element={<GlobalPage />} />
          <Route path="/global/:tab" element={<GlobalPage />} />

          <Route path="/company" element={<CompanyPage />} />
          <Route path="/company/:tab" element={<CompanyPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
