import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

interface BlogProps {
  setCurrentPage: (page: string) => void;
}

interface BlogPost {
  id: string;
  title: string;
  category: "Women's Styling" | "Men's Accessories" | 'Eyewear Guide';
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'korean-jewellery-layering',
    title: 'How to Layer Delicate Necklaces and Rings for Effortless Elegance',
    category: "Women's Styling",
    date: 'December 2026',
    readTime: '4 min read',
    image: '/src/assets/images/catalog/wRings_clean_13.webp',
    excerpt:
      'Discover simple proportions for pairing floral zircon rings, pearl-accented hoops, and delicate metallic chains without overpowering your outfit.',
    paragraphs: [
      'Layering artificial jewellery works best when you anchor your look around one focal piece and keep supporting pieces light. A single statement pendant on a fine chain pairs effortlessly with minimalist studs or pearl ear cuffs.',
      'For rings, balance sculptural pearl designs or floral motifs on one hand with a clean pave band on the other. Keeping metal tones consistent—warm champagne or cool silver—ties the entire look together for daytime and evening wear.',
      'To preserve the radiant plating on your favourite pieces, store each necklace and ring separately in a dry pouch and apply perfume or skincare before putting on your jewellery.',
    ],
  },
  {
    id: 'mens-chains-bracelets-guide',
    title: "Minimalist Chains, Signet Rings & Bracelets: A Modern Men's Style Guide",
    category: "Men's Accessories",
    date: 'November 2026',
    readTime: '3 min read',
    image: '/src/assets/images/catalog/mBracelets_11.jpg',
    excerpt:
      'From 4mm curb and rope chains to brushed steel bracelets and classic signet rings, learn how to choose versatile everyday pieces.',
    paragraphs: [
      'A well-proportioned 4mm curb or rope chain adds subtle structure to crew-neck tees, button-downs, and winter knitwear alike. Choose silver stainless finishes for crisp casual looks or warm bronze tones to elevate evening outfits.',
      'Pair a clean signet or beveled band ring with a matching foxtail or link bracelet on the opposite wrist from your watch so nothing feels crowded.',
      'Stainless steel and PVD-finished accessories resist everyday wear while keeping a sharp metallic sheen through warm summers and festive seasons.',
    ],
  },
  {
    id: 'glasses-face-shape-guide',
    title: 'Choosing the Right Glasses Frame for Your Face Shape',
    category: 'Eyewear Guide',
    date: 'November 2026',
    readTime: '4 min read',
    image: '/src/assets/images/catalog/mSunglasses_11.webp',
    excerpt:
      'Whether you prefer rimless square silhouettes, tortoiseshell wayfarers, or classic aviators, find the proportions that flatter every feature.',
    paragraphs: [
      'Contrast is the classic rule of eyewear: round or oval faces gain sharp definition from rectangular, square, and hexagonal frames, while angular jawlines soften beautifully with rounded oval or classic aviator silhouettes.',
      'Dark grey lenses preserve true-to-life color outdoors in bright sunlight, while warm brown and amber tints enhance contrast during late-afternoon drives.',
      'Keep both polarized sports shades and clean wayfarer frames in your rotation so you always have UV protection tailored to both casual errands and weekend travel.',
    ],
  },
];

export const Blog: React.FC<BlogProps> = ({ setCurrentPage }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const categories = ['All', "Women's Styling", "Men's Accessories", 'Eyewear Guide'];

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const activePost = BLOG_POSTS.find((p) => p.id === activePostId) || null;

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-5 lg:px-6 py-6 sm:py-12 space-y-8 sm:space-y-12 text-[#1A1816]">
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => {
            if (activePost) {
              setActivePostId(null);
            } else {
              setCurrentPage('home');
            }
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {activePost ? 'Back to All Articles' : 'Back to Home'}
        </button>
      </div>

      {/* Header */}
      <div className="text-center space-y-2.5 sm:space-y-3 max-w-2xl mx-auto">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">
          Zavayaa Journal
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1816]">
          Style &amp; Care Blog
        </h1>
        <p className="text-xs sm:text-base text-[#5C564E] font-light leading-relaxed">
          Curated guides on styling artificial jewellery, men&apos;s chains and rings, and everyday glasses.
        </p>
      </div>

      {activePost ? (
        <article className="bg-[#FAF8F3] rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm overflow-hidden max-w-4xl mx-auto">
          <div className="p-5 sm:p-10 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#5C564E]">
                <span className="text-[#B8924A] font-semibold">{activePost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1816] leading-tight">
                {activePost.title}
              </h2>
            </div>

            <FloatingImage
              src={activePost.image}
              alt={activePost.title}
              framed={true}
              floatAmplitude={4}
              maxTilt={8}
              className="aspect-square max-w-lg mx-auto w-full rounded-2xl bg-white overflow-hidden border border-[#C5A46D]/25"
              imgClassName="w-full h-full object-cover"
            />

            <div className="space-y-5 text-sm sm:text-base text-[#5C564E] font-light leading-relaxed">
              {activePost.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setActivePostId(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C564E] hover:text-[#B8924A] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> More Articles
              </button>
              <button
                onClick={() => setCurrentPage('jewellery')}
                className="px-6 py-3 bg-[#1A1816] text-white text-xs font-bold rounded-full hover:bg-[#C5A46D] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Explore Collections <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      ) : (
        <>
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1A1816] text-white'
                    : 'bg-[#FAF8F3] text-[#5C564E] border border-[#C5A46D]/30 hover:border-[#C5A46D] hover:text-[#1A1816]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid (3 per row) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            {visiblePosts.map((post, idx) => (
              <article
                key={post.id}
                onClick={() => setActivePostId(post.id)}
                className="group bg-[#FAF8F3] rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 overflow-hidden shadow-sm flex flex-col justify-between cursor-pointer hover:border-[#C5A46D] transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <FloatingImage
                    src={post.image}
                    alt={post.title}
                    seed={600 + idx}
                    framed={true}
                    floatAmplitude={4}
                    maxTilt={8}
                    className="aspect-square w-full bg-white overflow-hidden"
                    imgClassName="w-full h-full object-cover"
                  />

                  <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#5C564E]">
                      <span className="text-[#B8924A] font-semibold">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A1816] group-hover:text-[#B8924A] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5C564E] font-light leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-semibold text-[#B8924A]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Read Article
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
