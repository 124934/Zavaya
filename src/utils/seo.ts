import { Gender, Product, Subcategory } from '../types';

export const FINALIZED_SITE_URL =
  'https://ais-pre-c33x7b2hk6cjsb25djbxuc-163381608157.asia-east1.run.app';

export const BRAND_NAME = 'ZAVAYAA';
export const DEFAULT_OG_IMAGE = `${FINALIZED_SITE_URL}/assets/aistudio/image_7c5f93e8.png`;

export interface RouteState {
  page: string;
  gender: Gender | null;
  subcategory: Subcategory | null;
  productId?: string | null;
  query?: string;
}

const VALID_WOMEN_SUBS: Subcategory[] = ['earrings', 'necklaces', 'rings', 'bracelets', 'glasses'];
const VALID_MEN_SUBS: Subcategory[] = ['chains', 'rings', 'bracelets', 'glasses'];

export function parseRouteFromLocation(products: Product[]): {
  state: RouteState;
  product: Product | null;
} {
  const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') || '';

  if (pathname === '/') {
    return { state: { page: 'home', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/jewellery') {
    return { state: { page: 'jewellery', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/jewellery/women') {
    return { state: { page: 'jewellery', gender: 'women', subcategory: null }, product: null };
  }
  if (pathname === '/jewellery/men') {
    return { state: { page: 'jewellery', gender: 'men', subcategory: null }, product: null };
  }

  const womenSubMatch = pathname.match(/^\/jewellery\/women\/([a-z-]+)$/);
  if (womenSubMatch && VALID_WOMEN_SUBS.includes(womenSubMatch[1] as Subcategory)) {
    return {
      state: { page: 'jewellery', gender: 'women', subcategory: womenSubMatch[1] as Subcategory },
      product: null,
    };
  }

  const menSubMatch = pathname.match(/^\/jewellery\/men\/([a-z-]+)$/);
  if (menSubMatch && VALID_MEN_SUBS.includes(menSubMatch[1] as Subcategory)) {
    return {
      state: { page: 'jewellery', gender: 'men', subcategory: menSubMatch[1] as Subcategory },
      product: null,
    };
  }

  if (pathname === '/shop') {
    return { state: { page: 'shop', gender: null, subcategory: null, query: q }, product: null };
  }
  if (pathname === '/blog') {
    return { state: { page: 'blog', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/about-us') {
    return { state: { page: 'about-us', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/contact-us') {
    return { state: { page: 'contact-us', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/cart') {
    return { state: { page: 'cart', gender: null, subcategory: null }, product: null };
  }
  if (pathname === '/checkout') {
    return { state: { page: 'checkout', gender: null, subcategory: null }, product: null };
  }

  const productMatch = pathname.match(/^\/product\/([a-z0-9-]+)$/i);
  if (productMatch) {
    const found = products.find((p) => p.id === productMatch[1]) || null;
    if (found) {
      return {
        state: {
          page: 'product-detail',
          gender: found.gender,
          subcategory: found.subcategory,
          productId: found.id,
        },
        product: found,
      };
    }
  }

  return { state: { page: 'not-found', gender: null, subcategory: null }, product: null };
}

export function buildPathForState(
  page: string,
  gender: Gender | null,
  subcategory: Subcategory | null,
  selectedProduct: Product | null
): string {
  switch (page) {
    case 'home':
      return '/';
    case 'jewellery':
      if (gender && subcategory) return `/jewellery/${gender}/${subcategory}`;
      if (gender) return `/jewellery/${gender}`;
      return '/jewellery';
    case 'shop':
      return '/shop';
    case 'blog':
      return '/blog';
    case 'about-us':
      return '/about-us';
    case 'contact-us':
      return '/contact-us';
    case 'cart':
      return '/cart';
    case 'checkout':
      return '/checkout';
    case 'product-detail':
      return selectedProduct ? `/product/${selectedProduct.id}` : '/shop';
    default:
      return window.location.pathname || '/';
  }
}

interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogType: string;
  ogImage: string;
  breadcrumbs: { name: string; path: string }[];
  collectionInfo?: { name: string; description: string };
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getPageSEO(
  page: string,
  gender: Gender | null,
  subcategory: Subcategory | null,
  selectedProduct: Product | null
): PageMeta {
  if (page === 'product-detail' && selectedProduct) {
    const gLabel = selectedProduct.gender === 'women' ? "Women's" : "Men's";
    const subLabel = capitalize(selectedProduct.subcategory);
    return {
      title: `${selectedProduct.name} | ${gLabel} ${subLabel} – ZAVAYAA`,
      description: `${selectedProduct.description} Shop ${selectedProduct.name} for Rs. ${selectedProduct.price.toLocaleString()} with Cash on Delivery across Pakistan at ZAVAYAA.`,
      canonicalPath: `/product/${selectedProduct.id}`,
      robots: 'index, follow',
      ogType: 'product',
      ogImage: selectedProduct.image.startsWith('http')
        ? selectedProduct.image
        : `${FINALIZED_SITE_URL}${selectedProduct.image}`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Jewellery', path: '/jewellery' },
        { name: `For ${capitalize(selectedProduct.gender)}`, path: `/jewellery/${selectedProduct.gender}` },
        {
          name: subLabel,
          path: `/jewellery/${selectedProduct.gender}/${selectedProduct.subcategory}`,
        },
        { name: selectedProduct.name, path: `/product/${selectedProduct.id}` },
      ],
    };
  }

  if (page === 'jewellery') {
    if (gender && subcategory) {
      const subTitleMap: Record<string, { title: string; desc: string }> = {
        'women:earrings': {
          title: "Women's Artificial Earrings, Studs & Drops – ZAVAYAA",
          desc: "Shop lightweight women's earrings, velvet bow studs, floral crystal drops, and pearl hoops online in Pakistan with Cash on Delivery at ZAVAYAA.",
        },
        'women:necklaces': {
          title: "Women's Pendants & Artificial Necklaces Online – ZAVAYAA",
          desc: "Explore dainty clover pendants, silver heart chains, swan necklaces, and layered artificial necklaces for daily wear and gifts at ZAVAYAA.",
        },
        'women:rings': {
          title: "Women's Artificial Rings & Solitaire Bands – ZAVAYAA",
          desc: "Discover solitaire bands, pave clover rings, butterfly halo rings, and enamel statement rings crafted for everyday elegance in Pakistan.",
        },
        'women:bracelets': {
          title: "Women's Bracelets, Bangles & Pearl Wristwear – ZAVAYAA",
          desc: "Buy love screw bangles, butterfly charm bracelets, pearl bow wristwear, and floral link bracelets online across Pakistan at ZAVAYAA.",
        },
        'women:glasses': {
          title: "Women's Fashion Glasses & UV Sunglasses Pakistan – ZAVAYAA",
          desc: "Shop rimless square frames, hexagonal glasses, and classic wayfarer shades for women with reliable nationwide delivery from ZAVAYAA.",
        },
        'men:chains': {
          title: "Men's Stainless Chains, Cuban & Korean Pendants – ZAVAYAA",
          desc: "Explore men's Cuban chains, layered blade pendants, obsidian rope necklaces, and Korean-style stainless steel chains at ZAVAYAA Pakistan.",
        },
        'men:rings': {
          title: "Men's Signet Rings, Steel Bands & Aqeeq Rings – ZAVAYAA",
          desc: "Shop men's bezel signet rings, faceted silver bands, moissanite rings, and traditional red aqeeq stone rings online in Pakistan.",
        },
        'men:bracelets': {
          title: "Men's Chain Bracelets, Cuffs & Leather Wristwear – ZAVAYAA",
          desc: "Browse men's snake chain bracelets, braided steel cuffs, torque bangles, and urban leather wristwear starting from Rs. 1,050.",
        },
        'men:glasses': {
          title: "Men's Polarized Glasses, Aviators & Wayfarers – ZAVAYAA",
          desc: "Shop men's aviator frames, polarized sports shades, matte wayfarers, and rimless steel glasses online across Pakistan at ZAVAYAA.",
        },
      };
      const entry = subTitleMap[`${gender}:${subcategory}`];
      const subName = capitalize(subcategory);
      return {
        title: entry?.title || `${capitalize(gender)}'s ${subName} – ZAVAYAA`,
        description:
          entry?.desc ||
          `Explore ZAVAYAA ${gender}'s ${subcategory} collection online in Pakistan with Cash on Delivery.`,
        canonicalPath: `/jewellery/${gender}/${subcategory}`,
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Jewellery', path: '/jewellery' },
          { name: `For ${capitalize(gender)}`, path: `/jewellery/${gender}` },
          { name: subName, path: `/jewellery/${gender}/${subcategory}` },
        ],
        collectionInfo: {
          name: `${capitalize(gender)}'s ${subName}`,
          description: entry?.desc || `ZAVAYAA ${gender}'s ${subcategory} collection.`,
        },
      };
    }

    if (gender === 'women') {
      return {
        title: "Women's Artificial Jewellery & Glasses Collection – ZAVAYAA",
        description:
          "Browse women's earrings, necklaces, rings, bracelets, bangles, and fashion glasses online in Pakistan. Trendy daily wear and festive designs at ZAVAYAA.",
        canonicalPath: '/jewellery/women',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Jewellery', path: '/jewellery' },
          { name: 'For Women', path: '/jewellery/women' },
        ],
        collectionInfo: {
          name: "For Women Artificial Jewellery & Glasses",
          description: "Women's earrings, necklaces, rings, bracelets, and fashion glasses.",
        },
      };
    }

    if (gender === 'men') {
      return {
        title: "Men's Chains, Signet Rings, Bracelets & Glasses – ZAVAYAA",
        description:
          "Shop men's Korean chains, stainless steel rings, braided bracelets, and polarized eyewear online in Pakistan with Cash on Delivery at ZAVAYAA.",
        canonicalPath: '/jewellery/men',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Jewellery', path: '/jewellery' },
          { name: 'For Men', path: '/jewellery/men' },
        ],
        collectionInfo: {
          name: "For Men Accessories & Glasses",
          description: "Men's chains, rings, bracelets, and fashion glasses.",
        },
      };
    }

    return {
      title: 'Jewellery & Glasses Collections for Women & Men – ZAVAYAA',
      description:
        "Explore ZAVAYAA artificial jewellery and fashion eyewear categories for women and men including earrings, necklaces, chains, rings, bracelets, and glasses.",
      canonicalPath: '/jewellery',
      robots: 'index, follow',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Jewellery', path: '/jewellery' },
      ],
      collectionInfo: {
        name: 'All Jewellery & Eyewear Collections',
        description: "Women's and men's artificial jewellery and fashion glasses collections.",
      },
    };
  }

  switch (page) {
    case 'shop':
      return {
        title: 'Shop All Artificial Jewellery & Eyewear Online – ZAVAYAA',
        description:
          'Browse 94+ artificial jewellery pieces and fashion glasses from Rs. 1,050 to Rs. 3,850. Filter by category, gender, and budget with nationwide COD delivery.',
        canonicalPath: '/shop',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Shop All', path: '/shop' },
        ],
        collectionInfo: {
          name: 'ZAVAYAA Complete Artificial Jewellery Catalogue',
          description: 'Shop all women and men jewellery and glasses online in Pakistan.',
        },
      };
    case 'blog':
      return {
        title: 'Jewellery Styling & Eyewear Care Blog – ZAVAYAA Journal',
        description:
          "Read styling guides on layering delicate necklaces, choosing men's chains and signet rings, caring for artificial jewellery, and choosing face-flattering glasses.",
        canonicalPath: '/blog',
        robots: 'index, follow',
        ogType: 'blog',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ],
      };
    case 'about-us':
      return {
        title: 'About ZAVAYAA – Quality Artificial Jewellery in Pakistan',
        description:
          'Learn about ZAVAYAA, our commitment to affordable artificial jewellery craftsmanship, transparent pricing, and direct WhatsApp customer care across Pakistan.',
        canonicalPath: '/about-us',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ],
      };
    case 'contact-us':
      return {
        title: 'Contact ZAVAYAA – WhatsApp Support & Order Inquiries',
        description:
          'Contact ZAVAYAA customer support on WhatsApp or Instagram for artificial jewellery inquiries, Cash on Delivery order help, and gifting advice in Pakistan.',
        canonicalPath: '/contact-us',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact-us' },
        ],
      };
    case 'cart':
      return {
        title: 'Shopping Cart – ZAVAYAA Artificial Jewellery',
        description: 'Review your selected artificial jewellery items and proceed to Cash on Delivery checkout.',
        canonicalPath: '/cart',
        robots: 'noindex, nofollow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Cart', path: '/cart' },
        ],
      };
    case 'checkout':
      return {
        title: 'Cash on Delivery Checkout – ZAVAYAA Pakistan',
        description: 'Complete your artificial jewellery order with Cash on Delivery across Pakistan.',
        canonicalPath: '/checkout',
        robots: 'noindex, nofollow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Checkout', path: '/checkout' },
        ],
      };
    case 'not-found':
      return {
        title: 'Page Not Found (404) – ZAVAYAA',
        description: 'The requested page could not be found on ZAVAYAA. Browse our artificial jewellery collections instead.',
        canonicalPath: '/',
        robots: 'noindex, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [{ name: 'Home', path: '/' }],
      };
    case 'home':
    default:
      return {
        title: 'ZAVAYAA — Artificial Jewellery & Accessories Pakistan',
        description:
          "Shop affordable artificial jewellery and fashion glasses online in Pakistan at ZAVAYAA. Explore women's earrings, necklaces, rings, and men's chains with COD.",
        canonicalPath: '/',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [{ name: 'Home', path: '/' }],
      };
  }
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  const existing = document.head.querySelectorAll('link[rel="canonical"]');
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i++) existing[i].remove();
  }
  let link = existing[0] as HTMLLinkElement | undefined;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyHeadSEO(
  page: string,
  gender: Gender | null,
  subcategory: Subcategory | null,
  selectedProduct: Product | null
) {
  const meta = getPageSEO(page, gender, subcategory, selectedProduct);
  const canonicalUrl = `${FINALIZED_SITE_URL}${meta.canonicalPath}`;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'robots', meta.robots);

  upsertCanonical(canonicalUrl);

  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:site_name', BRAND_NAME);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.ogImage);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.ogImage);

  // Inject dynamic Schema.org JSON-LD graph
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${FINALIZED_SITE_URL}/#organization`,
      name: BRAND_NAME,
      url: `${FINALIZED_SITE_URL}/`,
      logo: DEFAULT_OG_IMAGE,
      sameAs: ['https://www.instagram.com/zavayaa.pk?lqvp=MW5qa2hydW9zMzE5bQ=='],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+92-315-6658726',
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${FINALIZED_SITE_URL}/#website`,
      name: BRAND_NAME,
      url: `${FINALIZED_SITE_URL}/`,
      publisher: { '@id': `${FINALIZED_SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${FINALIZED_SITE_URL}/shop?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${FINALIZED_SITE_URL}${crumb.path}`,
      })),
    },
  ];

  if (meta.collectionInfo) {
    graph.push({
      '@type': 'CollectionPage',
      name: meta.collectionInfo.name,
      description: meta.collectionInfo.description,
      url: canonicalUrl,
      isPartOf: { '@id': `${FINALIZED_SITE_URL}/#website` },
    });
  }

  if (page === 'product-detail' && selectedProduct) {
    graph.push({
      '@type': 'Product',
      name: selectedProduct.name,
      description: selectedProduct.description,
      sku: selectedProduct.id,
      category: `${capitalize(selectedProduct.gender)} > ${capitalize(selectedProduct.subcategory)}`,
      image: selectedProduct.image.startsWith('http')
        ? selectedProduct.image
        : `${FINALIZED_SITE_URL}${selectedProduct.image}`,
      brand: {
        '@type': 'Brand',
        name: BRAND_NAME,
      },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'PKR',
        price: selectedProduct.price,
        availability: 'https://schema.org/InStock',
      },
    });
  }

  let scriptEl = document.head.querySelector('#zavayaa-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'zavayaa-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
