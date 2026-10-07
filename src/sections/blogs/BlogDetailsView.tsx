import { Link, useParams } from 'react-router-dom';
import { blogPosts, getBlogPostBySlug } from '../../data/blogData';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';

export default function BlogDetailsView() {
  const { id } = useParams<{ id: string }>();
  const { navigateToContact } = useNavigation();
  const post = id ? getBlogPostBySlug(id) : undefined;

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center lg:pt-[10rem]">
        <h1 className="mb-4 font-righteous text-3xl text-gray-900">Post Not Found</h1>
        <p className="mb-8 text-gray-600">We couldn't find that article. It may have moved or been renamed.</p>
        <Link to="/remote-team" className="text-primary underline">
          Back to Remote Team
        </Link>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-[7rem]">
      <div className="max-w-2xl">
        <ul className="mb-4 text-xs text-gray-500">
          <li className="relative inline-block pe-6 before:absolute before:end-2 before:top-1/2 before:size-1 before:-translate-y-1/2 before:rounded-full before:bg-gray-300 last:pe-0 last-of-type:before:hidden">
            {formattedDate}
          </li>
          <li className="relative inline-block pe-6 before:absolute before:end-2 before:top-1/2 before:size-1 before:-translate-y-1/2 before:rounded-full before:bg-gray-300 last:pe-0 last-of-type:before:hidden">
            {post.readTime}
          </li>
        </ul>

        <h1 className="mb-6 font-righteous text-2xl leading-tight text-gray-900 sm:text-3xl md:text-4xl">{post.title}</h1>

        <figure className="mb-8">
          <img loading="lazy" className="w-full rounded-2xl object-cover" src={post.image} alt={post.alt} />
        </figure>

        <div className="space-y-8">
          {post.content.map((block, idx) => (
            <div key={idx} className="space-y-4">
              {block.heading && <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">{block.heading}</h2>}
              {block.paragraphs.map((p, pi) => (
                <p key={pi} className="text-lg leading-relaxed text-gray-700">
                  {p}
                </p>
              ))}
              {block.list && (
                <ul className="list-outside list-disc space-y-2 ps-5 text-lg leading-relaxed text-gray-700">
                  {block.list.map((item, li) => (
                    <li key={li}>{item}</li>
                  ))}
                </ul>
              )}
              {block.link && (
                block.link.external ? (
                  <a
                    href={block.link.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-medium text-primary underline"
                  >
                    {block.link.label} ↗
                  </a>
                ) : (
                  <Link to={block.link.to} className="inline-block font-medium text-primary underline">
                    {block.link.label} →
                  </Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gray-50 p-8 text-center">
          <h3 className="mb-3 font-righteous text-xl text-gray-900 sm:text-2xl">Ready to build your team?</h3>
          <p className="mb-6 text-gray-600">Tell us what you're building and we'll put together a team that fits.</p>
          <Button variant="primary" onClick={navigateToContact} className="px-6 py-3">
            Talk to Us
          </Button>
        </div>

        {relatedPosts.length > 0 && (
          <div className="mt-16 border-t border-gray-200 pt-10">
            <h3 className="mb-6 font-righteous text-xl text-gray-900 sm:text-2xl">More from the blog</h3>
            <div className="grid gap-6 sm:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link to={`/blog/${related.slug}`} key={related.slug} className="group">
                  <div className="mb-3 aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      loading="lazy"
                      src={related.image}
                      alt={related.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm font-medium leading-snug text-gray-900 group-hover:text-primary">{related.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
