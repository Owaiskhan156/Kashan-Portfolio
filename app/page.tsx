import Hero from '@/components/sections/Hero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import Carousel3D from '@/components/carousel/Carousel3D';

/**
 * Home page - Main landing page with hero, carousels, and services preview
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Featured Thumbnails Carousel Section */}
      <section className="py-8 md:py-12 bg-gradient-to-br from-white via-background-secondary to-royal-blue/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
              Featured Thumbnails
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Browse my latest YouTube thumbnail designs
            </p>
          </div>
          <Carousel3D category="thumbnails" cardLayout="landscape" />
        </div>
      </section>

      {/* Social Media Posts Carousel Section */}
      <section className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
              Social Media Posts
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Engaging graphics for Instagram, Facebook & more
            </p>
          </div>
          <Carousel3D category="posts" cardLayout="square" />
        </div>
      </section>

      {/* Banners & Headers Carousel Section */}
      <section className="py-8 md:py-12 bg-gradient-to-br from-royal-blue/5 via-white to-royal-blue/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
              Banners & Headers
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Professional banners for YouTube, websites & social media
            </p>
          </div>
          <Carousel3D category="banners" cardLayout="wide" />
        </div>
      </section>

      <ServicesPreview />
    </>
  );
}
