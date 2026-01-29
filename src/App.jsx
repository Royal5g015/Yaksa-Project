import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import AboutProfile from './pages/AboutProfile';
import Services from './pages/Services';
import ServicesAll from './pages/ServicesAll';
import ServiceBrand from './pages/ServiceBrand';
import ServicePhotography from './pages/ServicePhotography';
import Projects from './pages/Projects';
import ProjectSingle from './pages/ProjectSingle';
import ProjectsTwoColumn from './pages/ProjectsTwoColumn';
import ProjectsThreeColumn from './pages/ProjectsThreeColumn';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import BlogDetailsSankranta from './pages/BlogDetailsSankranta';
import BlogDetails1 from './pages/BlogDetails1';
import BlogDetailsPreGraduation from './pages/BlogDetailsPreGraduation';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

// Global Styles
import './assets/css/bootstrap.min.css';
import './assets/css/font-awesome-pro.css';
import './assets/css/fontawesome.min.css';
import './assets/css/magnific-popup.css';
import './assets/css/nice-select.min.css';
import './assets/css/animate.min.css';
import './assets/css/mobilemenu.css';
import './assets/css/swiper-bundle.css';
import './assets/css/slick.css';
import './assets/css/spacing.css';
import './assets/css/blog.css';
import './assets/css/khmer-blog.css';
import './assets/css/style.css';
import './assets/css/responsive.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<AboutProfile />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services-all" element={<ServicesAll />} />
          <Route path="/service-brand" element={<ServiceBrand />} />
          <Route path="/service-photography" element={<ServicePhotography />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/single-project" element={<ProjectSingle />} />
          <Route path="/two-column" element={<ProjectsTwoColumn />} />
          <Route path="/three-column" element={<ProjectsThreeColumn />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details" element={<BlogDetails />} />
          <Route path="/blog-details-Sankranta" element={<BlogDetailsSankranta />} />
          <Route path="/blog-details-1" element={<BlogDetails1 />} />
          <Route path="/blog-details-pre-graduation" element={<BlogDetailsPreGraduation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
