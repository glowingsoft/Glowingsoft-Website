import { Navigate, useParams } from 'react-router-dom';
import ServicesCta from '../../../components/common/ServicesCta';
import { useNavigation } from '../../../hooks/useNavigation';
import { getProductBySlug } from '../../../data/productsData';
import ProductEcosystem from '../ProductEcosystem';
import ProductHero from '../ProductHero';
import ProductModulesGrid from '../ProductModulesGrid';
import ProductShowcase from '../ProductShowcase';
import ServiceFAQ from '../../company-services/ServiceFAQ';
import TrustedByClient from '../../services/TrustedByClient';

const ProductDetailView = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { scrollToContactForm } = useNavigation();

  if (!product || product.externalUrl || product.comingSoon) {
    return <Navigate to="/products" replace />;
  }

  return (
    <>
      <ProductHero product={product} onCtaClick={scrollToContactForm} />

      <ProductShowcase product={product} />

      {product.modules && (
        <div id="modules">
          <ProductModulesGrid modules={product.modules} additionalModules={product.additionalModules} themeColor={product.themeColor} />
        </div>
      )}

      <ProductEcosystem product={product} />

      <TrustedByClient />

      {product.faqs && <ServiceFAQ faqs={product.faqs} />}

      <ServicesCta
        heading="Want Something Like"
        highlightText={product.name}
        headingSuffix="Built For You?"
        description="This is proof of what our team can ship in production. Tell us about your project and we'll show you what's possible."
        buttonLabel="Start a Conversation"
      />
    </>
  );
};

export default ProductDetailView;
