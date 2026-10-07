import DynamicHeading from '../../components/common/DynamicHeading';
import { blogPosts } from '../../data/blogData';
import { Link } from 'react-router-dom';

export default function WhyCompaniesChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-16 text-center">
        <h2 className="mb-8 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
          Insights & Stories From the{' '}
          <DynamicHeading
            text="Glowingsoft"
            className="text-2xl sm:text-3xl md:text-4xl"
            strokeColor="#D50000"
            underlineOffset="0px"
          />{' '}
          Blog
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {blogPosts?.map((post) => (
          <Link to={`/blog/${post.slug}`} key={post.slug} className="text-center">
            <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
              <img loading="lazy" src={post.image} alt={post.alt} className="h-full w-full object-cover" />
            </div>
            <h3 className="mb-1 text-start text-xl font-medium text-black">
              {post.title}
            </h3>
            <p className="text-start text-lg text-gray-600">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
