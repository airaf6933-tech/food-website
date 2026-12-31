
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChefHat,
  Crown,
  Clock3,
  ShieldCheck,
  Truck,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Search,
  Star,
  Trash2,
  X
} from 'lucide-react'

const RESTAURANT_WHATSAPP = '923001234567'

const money = value =>
  `PKR ${Number(value).toLocaleString('en-PK')}`

const products = [
  {
    id: 'aloo-biryani',
    name: 'Aloo Dum Biryani',
    price: 480,
    category: 'Dum Biryani',
    tag: 'MEDIUM SPICE · VEG',
    description: 'Saffron-braised baby potatoes layered with aged basmati, crispy birista onions, and fresh mint.',
    detail: 'A comforting vegetarian dum biryani made with fragrant aged basmati rice, slow-cooked baby potatoes, browned onions, whole spices and a finishing touch of fresh mint.',
    ingredients: '2-year aged basmati, baby golden potatoes, saffron milk, fried shallots, green chili, mint.',
    image: '/images/aloo_dum_biryani/screen.jpeg'
  },
  {
    id: 'chicken-biryani',
    bestSeller: true,
    name: 'Chicken Dum Biryani',
    price: 750,
    category: 'Dum Biryani',
    tag: 'MEDIUM SPICE · CLASSIC',
    description: 'Bone-in chicken marinated in yogurt and roasted spices, steamed under saffron-infused basmati.',
    detail: 'Our signature chicken biryani is layered in a sealed copper deg and slow cooked so the chicken, saffron and aromatic spices come together beautifully.',
    ingredients: 'Bone-in chicken, aged basmati, yogurt marinade, saffron, fried onions, fresh coriander.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'beef-biryani',
    bestSeller: true,
    name: 'Beef Dum Biryani',
    price: 950,
    category: 'Dum Biryani',
    tag: 'BOLD SPICE · CHEF PICK',
    description: 'Slow-braised beef chuck with black cardamom, dried plum, green chili, and caramelized onions.',
    detail: 'Tender slow-braised beef, fragrant basmati and deep roasted masala are brought together in our traditional dum cooking style.',
    ingredients: 'Braised beef chuck, aged basmati, aloo bukhara, black cardamom, saffron, mint & birista.',
    image: '/images/beef_dum_biryani/screen.jpeg'
  },
  {
    id: 'aloo-pulao',
    name: 'Aloo Matar Pulao',
    price: 450,
    category: 'Yakhni Pulao',
    tag: 'MILD · VEG',
    description: 'Pan-roasted baby potatoes and sweet green peas simmered in toasted cumin and bay leaf stock.',
    detail: 'A light, fragrant pulao with potatoes and sweet green peas cooked in a gently spiced stock.',
    ingredients: 'Aged basmati, baby potatoes, green peas, toasted cumin, bay leaf and yakhni stock.',
    image: '/images/aloo_matar_pulao/screen.jpeg'
  },
  {
    id: 'chicken-pulao',
    bestSeller: true,
    name: 'Chicken Yakhni Pulao',
    price: 720,
    category: 'Yakhni Pulao',
    tag: 'MILD · SAVOURY',
    description: 'Succulent chicken simmered in coriander-fennel yakhni broth with pearl-white basmati.',
    detail: 'Aromatic chicken stock, whole spices and tender chicken make this a delicate and deeply savoury pulao.',
    ingredients: 'Chicken, aged basmati, coriander, fennel, whole spices and strained yakhni broth.',
    image: '/images/chicken_yakhni_pulao/screen.jpeg'
  },
  {
    id: 'beef-pulao',
    name: 'Beef Yakhni Pulao',
    price: 920,
    category: 'Yakhni Pulao',
    tag: 'MILD · MARROW STOCK',
    description: 'Marrow-braised beef brisket folded into nutmeg-scented rice and finished with toasted almonds.',
    detail: 'Slow-simmered beef and a rich marrow broth give this pulao its signature depth and comforting aroma.',
    ingredients: 'Beef brisket, aged basmati, marrow stock, nutmeg, whole spices and toasted almonds.',
    image: '/images/beef_yakhni_pulao/screen.jpeg'
  },
  {
    id: 'mint-raita',
    name: 'Mint & Cumin Raita',
    price: 150,
    category: 'Condiments & Beverages',
    tag: 'COOLING · 8 OZ',
    description: 'Chilled whipped yogurt with crushed garden mint, toasted jeera, and a pinch of black salt.',
    detail: 'Cool, creamy yogurt whipped with fresh mint, toasted cumin and a little black salt.',
    ingredients: 'Yogurt, garden mint, toasted cumin and black salt.',
    image: '/images/mint_cumin_raita/screen.jpeg'
  },
  {
    id: 'kachumber-salad',
    name: 'Fresh Kachumber Salad',
    price: 180,
    category: 'Condiments & Beverages',
    tag: 'CRISP · VEG',
    description: 'Crisp diced cucumber, vine tomatoes, red onion rings, fresh coriander, and squeezed lime.',
    detail: 'Freshly chopped cucumber, tomato, onion and coriander tossed with lime for a crisp side.',
    ingredients: 'Cucumber, tomatoes, red onion, coriander and fresh lime.',
    image: '/images/fresh_kachumber_salad/screen.jpeg'
  },
  {
    id: 'beverages-lassi',
    name: 'Mango Lassi & Mint Soda',
    price: 280,
    category: 'Condiments & Beverages',
    tag: 'CHILLED · 12 OZ',
    description: 'Creamy Alphonso mango lassi or sparkling house mint nimbu pani served ice cold.',
    detail: 'A chilled house beverage selection: creamy mango lassi or refreshing sparkling mint nimbu pani.',
    ingredients: 'Mango, yogurt, milk and mint soda.',
    image: '/images/mango_lassi_mint_soda/screen.jpeg'
  },
  {
    id: 'family-deal',
    bestSeller: true,
    name: 'Family Biryani Deal',
    price: 2850,
    category: 'Family Deals',
    tag: 'SERVES 4',
    description: 'A generous family meal with chicken biryani, raita, salad and drinks.',
    detail: 'A complete family meal featuring our signature chicken dum biryani with fresh sides and chilled drinks.',
    ingredients: 'Chicken dum biryani, mint raita, kachumber salad and four drinks.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'mixed-platter',
    name: 'Saffron Mixed Platter',
    price: 3450,
    category: 'Platters',
    tag: 'SHARING PLATTER',
    description: 'A sharing platter with chicken biryani, beef pulao and classic sides.',
    detail: 'A sharing selection of our signature rice dishes served with fresh accompaniments.',
    ingredients: 'Chicken dum biryani, beef yakhni pulao, raita and kachumber salad.',
    image: '/images/hero_copper_deg_dum_biryani/screen.jpeg'
  },
  {
    id: 'family-deal-2',
    name: 'Couple Biryani Deal',
    price: 1650,
    category: 'Family Deals',
    tag: 'SERVES 2',
    description: 'A meal for two with chicken biryani, raita and salad.',
    detail: 'A convenient sharing meal with two portions of chicken dum biryani and fresh sides.',
    ingredients: 'Chicken dum biryani, mint raita and kachumber salad.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'family-deal-3',
    name: 'Beef Family Deal',
    price: 3250,
    category: 'Family Deals',
    tag: 'SERVES 4',
    description: 'A hearty beef biryani family meal with raita and salad.',
    detail: 'A family-sized serving of beef dum biryani with refreshing sides for the table.',
    ingredients: 'Beef dum biryani, mint raita and kachumber salad.',
    image: '/images/beef_dum_biryani/screen.jpeg'
  },
  {
    id: 'family-deal-6',
    name: 'Grand Family Feast',
    price: 4650,
    category: 'Family Deals',
    tag: 'SERVES 6',
    description: 'A generous chicken and beef rice feast for a bigger family gathering.',
    detail: 'A generous mix of signature rice dishes with sides, made for a family get-together.',
    ingredients: 'Chicken dum biryani, beef yakhni pulao, raita and salad.',
    image: '/images/hero_whole_spice_yakhni_pulao/screen.jpeg'
  },
  {
    id: 'chicken-platter',
    name: 'Chicken Dum Platter',
    price: 2850,
    category: 'Platters',
    tag: 'CHICKEN · SHARING',
    description: 'A sharing platter of chicken dum biryani with classic accompaniments.',
    detail: 'Our aromatic chicken dum biryani served platter-style with fresh sides.',
    ingredients: 'Chicken dum biryani, mint raita and kachumber salad.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'beef-platter',
    name: 'Beef Yakhni Platter',
    price: 3150,
    category: 'Platters',
    tag: 'BEEF · SHARING',
    description: 'A rich beef yakhni pulao platter with refreshing sides.',
    detail: 'Slow-cooked beef yakhni pulao served as a generous sharing platter.',
    ingredients: 'Beef yakhni pulao, mint raita and kachumber salad.',
    image: '/images/beef_yakhni_pulao/screen.jpeg'
  },
  {
    id: 'vegetarian-platter',
    name: 'Vegetarian Rice Platter',
    price: 1950,
    category: 'Platters',
    tag: 'VEGETARIAN · SHARING',
    description: 'A vegetarian rice platter with fresh salad and cooling raita.',
    detail: 'A satisfying vegetarian selection made for sharing at the table.',
    ingredients: 'Aloo dum biryani, aloo matar pulao, mint raita and kachumber salad.',
    image: '/images/aloo_dum_biryani/screen.jpeg'
  },
  {
    id: 'chicken-degh-5kg',
    name: 'Chicken Biryani Degh · 5 KG',
    price: 12500,
    category: 'Deghs by KG',
    tag: 'APPROX. 5 KG',
    description: 'A party-size chicken dum biryani degh, ideal for gatherings and events.',
    detail: 'A large-format chicken dum biryani degh prepared for family gatherings, celebrations and events.',
    ingredients: 'Chicken, aged basmati, yogurt, saffron, fried onions and whole spices.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'beef-degh-5kg',
    name: 'Beef Biryani Degh · 5 KG',
    price: 15500,
    category: 'Deghs by KG',
    tag: 'APPROX. 5 KG',
    description: 'A generous beef dum biryani degh for larger celebrations and events.',
    detail: 'A party-size beef dum biryani degh, slow-cooked with aromatic spices for sharing.',
    ingredients: 'Beef, aged basmati, saffron, aloo bukhara, black cardamom and fried onions.',
    image: '/images/beef_dum_biryani/screen.jpeg'
  },
  {
    id: 'chicken-degh-10kg',
    name: 'Chicken Biryani Degh · 10 KG',
    price: 23500,
    category: 'Deghs by KG',
    tag: 'APPROX. 10 KG',
    description: 'A large chicken biryani degh for weddings, parties and bigger gatherings.',
    detail: 'A large-format chicken dum biryani degh prepared for events and larger gatherings.',
    ingredients: 'Chicken, aged basmati, yogurt, saffron, fried onions and whole spices.',
    image: '/images/chicken_dum_biryani/screen.jpeg'
  },
  {
    id: 'beef-degh-10kg',
    name: 'Beef Biryani Degh · 10 KG',
    price: 29500,
    category: 'Deghs by KG',
    tag: 'APPROX. 10 KG',
    description: 'A large beef dum biryani degh for events and family celebrations.',
    detail: 'A large-format beef dum biryani degh, slow-cooked with aromatic spices for sharing.',
    ingredients: 'Beef, aged basmati, saffron, aloo bukhara, black cardamom and fried onions.',
    image: '/images/beef_dum_biryani/screen.jpeg'
  }
]

const sections = [
  {
    name: 'Dum Biryanis',
    category: 'Dum Biryani',
    note: 'SAFFRON · FRIED SHALLOTS · COPPER DEG',
    side: 'SERVED WITH COMPLIMENTARY SHORBA'
  },
  {
    name: 'Yakhni Pulaos',
    category: 'Yakhni Pulao',
    note: 'WHOLE-SPICE BROTH · LIGHT & FRAGRANT',
    side: 'MILD HEAT · AROMATIC STOCK'
  },
  {
    name: 'Condiments & Beverages',
    category: 'Condiments & Beverages',
    note: 'COOL RAITA · CRISP SALAD · HOUSE DRINKS',
    side: 'MADE FRESH PER BATCH'
  },
  { name: 'Family Deals', category: 'Family Deals', note: 'MADE FOR SHARING', side: 'GREAT FOR FAMILY MEALS' },
  { name: 'Platters', category: 'Platters', note: 'A LITTLE OF EVERYTHING', side: 'SHARING SIZE' },
  { name: 'Deghs by KG', category: 'Deghs by KG', note: 'FOR EVENTS & GATHERINGS', side: 'PRE-ORDER RECOMMENDED' }
]

function Header({ count }) {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <ChefHat size={34} strokeWidth={2.4} />
        <span>Saffron <i>&amp; Steam</i></span>
      </Link>
      <nav>
        <Link className="nav-active" to="/">Home</Link>
        <a href="/#menu">Menu</a>
        <a href="/#best-sellers">Best Sellers</a>
        <a href="/#reviews">Reviews</a>
      </nav>
      <Link className="header-cart" to="/cart" aria-label={`View cart with ${count} items`}>
        <ShoppingCart size={19} />
        <span>View Cart</span>
        <b>{count}</b>
      </Link>
    </header>
  )
}

function ProductCard({ product, add }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.name} />
        {product.bestSeller && (
          <span className="best-seller-badge">
            <Star size={11} fill="currentColor" />
            Best Seller
          </span>
        )}
      </Link>

      <div className="product-info">
        <div className="product-name-line">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
          <strong>{money(product.price)}</strong>
        </div>

        <p>{product.description}</p>

        <div className="product-bottom">
          <button className="add-btn" onClick={() => add(product)}>
            + Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

function MenuPage({ add }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const searchTerm = search.trim().toLowerCase()
  const visibleSections = sections.map(section => ({
    ...section,
    items: products.filter(product => {
      const matchesSection = product.category === section.category
      const matchesFilter = filter === 'all'
        ? true
        : filter === 'best-sellers'
          ? Boolean(product.bestSeller)
          : product.category === filter
      const searchableText = `${product.name} ${product.category} ${product.tag} ${product.description} ${product.ingredients}`.toLowerCase()
      const matchesSearch = !searchTerm || searchableText.includes(searchTerm)

      return matchesSection && matchesFilter && matchesSearch
    })
  })).filter(section => section.items.length > 0)

  return (
    <>
      <main className="page-wrap">
        <section className="hero-banner">
          <img src="/images/hero_copper_deg_dum_biryani/screen.jpeg" alt="Freshly prepared chicken dum biryani" />
          <div className="hero-shade"></div>
          <div className="hero-content">
            <span className="hero-kicker">AUTHENTIC PAKISTANI CUISINE</span>
            <h1>Saffron <em>&amp; Steam</em></h1>
            <h2>Rich Flavours. Heartfelt Meals.</h2>
            <p>Experience the true taste of tradition, made with love.</p>
            <a className="hero-button" href="#menu">Explore Menu <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="feature-grid">
          <div className="feature-tile"><Crown /><div><b>Best Sellers</b><span>Our most loved dishes</span></div></div>
          <div className="feature-tile"><Truck /><div><b>Fast Delivery</b><span>Get it at your doorstep</span></div></div>
          <div className="feature-tile"><Star /><div><b>Top Rated</b><span>Loved by customers</span></div></div>
          <div className="feature-tile"><ShieldCheck /><div><b>Fresh &amp; Hygienic</b><span>Always our priority</span></div></div>
        </section>

        <section className="menu-tools" id="menu">
          <label className="menu-search">
            <Search size={18} />
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search biryani, pulao, sides..."
              aria-label="Search menu"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </label>
          <span className="search-hint">SEARCH OUR FRESHLY PREPARED MENU</span>
        </section>

        <div className="filter-row">
          <span>FILTER MENU</span>

          <div>
            {[
              { label: 'ALL DISHES', value: 'all' },
              { label: 'BEST SELLERS', value: 'best-sellers' },
              { label: 'DUM BIRYANI', value: 'Dum Biryani' },
              { label: 'YAKHNI PULAO', value: 'Yakhni Pulao' },
              { label: 'FAMILY DEALS', value: 'Family Deals' },
              { label: 'PLATTERS', value: 'Platters' },
              { label: 'DEGHS BY KG', value: 'Deghs by KG' },
              { label: 'CONDIMENTS & DRINKS', value: 'Condiments & Beverages' }
            ].map(filterOption => (
              <button
                key={filterOption.value}
                onClick={() => setFilter(filterOption.value)}
                className={filter === filterOption.value ? 'selected' : ''}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>

        {visibleSections.length ? visibleSections.map(section => (
          <section className="menu-section" key={section.name}>
            <div className="section-heading">
              <div>
                <h2>{section.name}</h2>
                <span>{section.note}</span>
              </div>
              <small>{section.side}</small>
            </div>

            <div className="product-grid">
              {section.items.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  add={add}
                />
              ))}
            </div>
          </section>
        )) : (
          <div className="search-empty">
            <Search size={25} />
            <h2>No dishes found</h2>
            <p>Try another dish name or choose a different category.</p>
            <button type="button" onClick={() => { setSearch(''); setFilter('all') }}>
              Clear search and filters
            </button>
          </div>
        )}

        <section className="bottom-banner">
          <div>
            <span>STEAM TIME</span>
            <b>45 Min Dum</b>
          </div>

          <div>
            <span>GRAIN</span>
            <b>2-Year Aged Basmati</b>
          </div>

          <div>
            <span>GROUP ORDERS</span>
            <b>Family Deg Trays Available</b>
          </div>

        </section>

        <section className="best-sellers-section" id="best-sellers">
          <div className="best-sellers-heading">
            <div><span>THE CROWD FAVOURITES</span><h2>Best Sellers</h2><p>Most loved by our customers</p></div>
            <button type="button" onClick={() => window.location.hash = 'menu'}>View Menu <ArrowRight size={15} /></button>
          </div>
          <div className="best-sellers-grid">
            {products.filter(product => product.bestSeller).map(product => (
              <ProductCard key={product.id} product={product} add={add} />
            ))}
          </div>
        </section>

        <div id="reviews"><ReviewSection /></div>
      </main>

      <Footer />
    </>
  )
}


const sampleReviews = [
  {
    name: 'Sample Customer',
    dish: 'Chicken Dum Biryani',
    rating: 5,
    message: 'The rice is fragrant, the spices are balanced, and the portion is satisfying.'
  },
  {
    name: 'Sample Customer',
    dish: 'Beef Yakhni Pulao',
    rating: 5,
    message: 'A comforting pulao with a lovely aroma and tender beef.'
  },
  {
    name: 'Sample Customer',
    dish: 'Mint & Cumin Raita',
    rating: 4,
    message: 'A cool, refreshing side that goes perfectly with the biryani.'
  }
]

function ReviewSection() {
  const [reviews, setReviews] = useState(() => {
    try {
      const savedReviews = JSON.parse(localStorage.getItem('ss-reviews') || '[]')
      return Array.isArray(savedReviews) ? savedReviews : []
    } catch {
      return []
    }
  })
  const [reviewForm, setReviewForm] = useState({ name: '', dish: products[1].name, rating: '5', message: '' })
  const [reviewNotice, setReviewNotice] = useState('')

  useEffect(() => {
    localStorage.setItem('ss-reviews', JSON.stringify(reviews))
  }, [reviews])

  const submitReview = event => {
    event.preventDefault()

    if (!reviewForm.name.trim() || !reviewForm.message.trim()) {
      setReviewNotice('Please enter your name and review.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: reviewForm.name.trim(),
      dish: reviewForm.dish,
      rating: Number(reviewForm.rating),
      message: reviewForm.message.trim()
    }
    setReviews(old => [newReview, ...old])
    setReviewForm({ name: '', dish: products[1].name, rating: '5', message: '' })
    setReviewNotice('Thanks! Your review has been added on this device.')
  }

  const displayedReviews = [...reviews, ...sampleReviews]

  return (
    <section className="customer-reviews">
      <div className="reviews-heading">
        <div>
          <div className="eyebrow">FROM OUR TABLE TO YOURS</div>
          <h2>Customer Reviews</h2>
          <p>Tell us what you enjoyed and help others choose their next favourite dish.</p>
        </div>
        <span className="reviews-count">{reviews.length} CUSTOMER {reviews.length === 1 ? 'REVIEW' : 'REVIEWS'}</span>
      </div>

      <div className="reviews-layout">
        <div className="review-list">
          {displayedReviews.map((review, index) => (
            <article className="review-card" key={review.id || `sample-${index}`}>
              <div className="review-card-top">
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star key={starIndex} size={14} fill={starIndex < review.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                {!review.id && <span className="sample-review-label">SAMPLE</span>}
              </div>
              <p>“{review.message}”</p>
              <div className="review-author">
                <strong>{review.name}</strong>
                <span>{review.dish}</span>
              </div>
            </article>
          ))}
        </div>

        <form className="review-form" onSubmit={submitReview}>
          <h3>Leave a review</h3>
          <label>
            Your name
            <input
              value={reviewForm.name}
              onChange={event => setReviewForm({ ...reviewForm, name: event.target.value })}
              placeholder="Your name"
              required
              maxLength="45"
            />
          </label>
          <label>
            Dish you tried
            <select
              value={reviewForm.dish}
              onChange={event => setReviewForm({ ...reviewForm, dish: event.target.value })}
            >
              {products.map(product => <option key={product.id} value={product.name}>{product.name}</option>)}
            </select>
          </label>
          <label>
            Rating
            <select
              value={reviewForm.rating}
              onChange={event => setReviewForm({ ...reviewForm, rating: event.target.value })}
            >
              <option value="5">5 stars — Loved it</option>
              <option value="4">4 stars — Really good</option>
              <option value="3">3 stars — It was okay</option>
              <option value="2">2 stars — Could be better</option>
              <option value="1">1 star — Not for me</option>
            </select>
          </label>
          <label>
            Your review
            <textarea
              value={reviewForm.message}
              onChange={event => setReviewForm({ ...reviewForm, message: event.target.value })}
              placeholder="What did you think of your food?"
              rows="3"
              required
              maxLength="300"
            />
          </label>
          {reviewNotice && <p className="review-notice">{reviewNotice}</p>}
          <button className="primary-button full" type="submit">Submit review</button>
          <small>Reviews submitted here are saved in this browser only.</small>
        </form>
      </div>
      <p className="sample-review-note">The three cards marked SAMPLE are example content. Replace them with verified customer feedback before publishing.</p>
    </section>
  )
}

const addOnOptions = [
  { id: 'raita', name: 'Extra Mint Raita', price: 120, image: '/images/mint_cumin_raita/screen.jpeg' },
  { id: 'salad', name: 'Extra Kachumber Salad', price: 150, image: '/images/fresh_kachumber_salad/screen.jpeg' },
  { id: 'salan', name: 'Extra Chicken Salan', price: 220, image: '/images/chicken_dum_biryani/screen.jpeg' },
  { id: 'egg', name: 'Add Boiled Egg', price: 100, image: '/images/aloo_dum_biryani/screen.jpeg' },
  { id: 'rice', name: 'Extra Rice Portion', price: 180, image: '/images/hero_whole_spice_yakhni_pulao/screen.jpeg' }
]

function ProductPage({ add }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(item => item.id === id)
  const [quantity, setQuantity] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState([])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [id])

  if (!product) {
    return (
      <main className="page-wrap inner-page">
        <h2>Dish not found</h2>
        <Link to="/">Back to menu</Link>
      </main>
    )
  }

  const addOnTotal = selectedAddOns.reduce((sum, option) => sum + option.price, 0)
  const unitTotal = product.price + addOnTotal

  return (
    <main className="page-wrap inner-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={15} />
        Back to menu
      </button>

      <div className="detail-layout">
        <div className="detail-photo">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-copy">
          <div className="eyebrow">
            {product.category.toUpperCase()} · FRESHLY PREPARED
          </div>

          <h1>{product.name}</h1>

          <div className="detail-price">{money(product.price)}</div>

          <p>{product.detail}</p>

          <div className="detail-tags">
            <span>{product.tag}</span>
            <span>MADE FRESH DAILY</span>
          </div>

          <div className="ingredients">
            <span>KEY INGREDIENTS</span>
            <p>{product.ingredients}</p>
          </div>


          <div className="quantity-row">
            <b>PORTION / QUANTITY</b>

            <div className="quantity-control">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                <Minus size={15} />
              </button>
              <strong>{quantity}</strong>
              <button onClick={() => setQuantity(q => q + 1)}>
                <Plus size={15} />
              </button>
            </div>
          </div>

          <button
            className="primary-button full"
            onClick={() => {
              add(product, quantity, selectedAddOns)
            }}
          >
            <ShoppingCart size={16} />
            Add to Order · {money(unitTotal * quantity)}
          </button>

          <p className="detail-foot">
            <Clock3 size={14} />
            Prepared fresh in our kitchen. Please allow cooking time.
          </p>
        </div>
      </div>

      <div className="addons-box">
                  <div className="addons-heading">
                    <div><span>MAKE IT YOURS</span><h3>Add-ons &amp; Extras</h3></div>
                    <small>Optional</small>
                  </div>
                  <p>Choose extra sides and add a little more to your meal.</p>
                  <div className="addons-list">
                    {addOnOptions.map(option => {
                      const selected = selectedAddOns.some(item => item.id === option.id)
                      return (
                        <div className={`addon-option ${selected ? 'selected' : ''}`} key={option.id}>
                          <img className="addon-image" src={option.image} alt={option.name} />
                          <span>{option.name}</span>
                          <b>{money(option.price)}</b>
                          <button
                            className="addon-toggle"
                            type="button"
                            aria-label={`${selected ? 'Remove' : 'Add'} ${option.name}`}
                            aria-pressed={selected}
                            onClick={() => setSelectedAddOns(old => selected ? old.filter(item => item.id !== option.id) : [...old, option])}
                          >
                            {selected ? <Check size={17} /> : <Plus size={17} />}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>

      <h2 className="related-title">YOU MAY ALSO LIKE</h2>

      <div className="product-grid">
        {products
          .filter(item =>
            item.category === product.category && item.id !== product.id
          )
          .slice(0, 3)
          .map(item => (
            <ProductCard key={item.id} product={item} add={add} />
          ))}
      </div>
    </main>
  )
}

function CartPage({ cart, update, remove, total }) {
  return (
    <main className="page-wrap inner-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR SELECTION</div>
          <h1>Your Order Tray</h1>
          <p>Review your dishes before heading to checkout.</p>
        </div>

        <Link className="text-link" to="/">
          ← Continue browsing
        </Link>
      </div>

      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-main">
                  <Link to={`/product/${item.productId || item.id}`}>{item.name}</Link>
                  {item.addOns?.length > 0 && <small className="cart-addons">Extras: {item.addOns.map(option => option.name).join(', ')}</small>}
                  <span>{money(item.price)} each</span>

                  <div className="quantity-control">
                    <button onClick={() => update(item.id, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <strong>{item.quantity}</strong>
                    <button onClick={() => update(item.id, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <b className="cart-line-price">
                  {money(item.price * item.quantity)}
                </b>

                <button
                  className="remove-btn"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => remove(item.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <OrderSummary total={total.amount} />
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingBag size={35} />
          <h2>Your tray is empty</h2>
          <p>Pick something delicious from our kitchen menu.</p>
          <Link className="primary-button" to="/">
            Explore the menu <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </main>
  )
}

function OrderSummary({ total }) {
  return (
    <aside className="summary-card">
      <h2>Order Summary</h2>

      <div>
        <span>Subtotal</span>
        <b>{money(total)}</b>
      </div>

      <div>
        <span>Delivery</span>
        <b>Confirm on WhatsApp</b>
      </div>

      <div className="summary-total">
        <span>Estimated total</span>
        <b>{money(total)}</b>
      </div>

      <Link className="primary-button full" to="/checkout">
        Proceed to checkout <ArrowRight size={15} />
      </Link>

      <p>
        Final delivery charges, if any, will be confirmed by the restaurant.
      </p>
    </aside>
  )
}

function CheckoutPage({ cart, total }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    deliveryMethod: 'delivery',
    area: '',
    address: '',
    landmark: '',
    deliveryTime: 'As soon as possible',
    notes: ''
  })

  const [error, setError] = useState('')

  const change = event => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    })
    setError('')
  }

  const submit = event => {
    event.preventDefault()

    if (!cart.length) {
      navigate('/cart')
      return
    }

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please complete your name and phone number.')
      return
    }

    if (form.deliveryMethod === 'delivery' && (!form.area.trim() || !form.address.trim())) {
      setError('Please enter your delivery area and complete address.')
      return
    }

    const lines = cart
      .map(item =>
        `• ${item.name}${item.addOns?.length ? ` (Extras: ${item.addOns.map(option => option.name).join(', ')})` : ''} x ${item.quantity} — ${money(item.price * item.quantity)}`
      )
      .join('\n')

    const message = `*NEW ORDER — SAFFRON & STEAM*

*Customer:* ${form.name}
*Phone:* ${form.phone}
*Order type:* ${form.deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'}
${form.deliveryMethod === 'delivery' ? `*Area:* ${form.area}
*Address:* ${form.address}
${form.landmark ? `*Nearby landmark:* ${form.landmark}
` : ''}` : '*Pickup location:* Block 4, Clifton, Karachi'}
*Preferred time:* ${form.deliveryTime}

*ORDER DETAILS*
${lines}

*ESTIMATED TOTAL: ${money(total)}*
${form.notes ? `\n*Notes:* ${form.notes}` : ''}

Please confirm my order and delivery time. Thank you!`

    window.open(
      `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )

    navigate('/order-placed')
  }

  if (!cart.length) {
    return (
      <main className="page-wrap inner-page">
        <div className="empty-state">
          <ShoppingBag size={35} />
          <h2>No items to checkout</h2>
          <Link className="primary-button" to="/">
            Return to menu
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-wrap inner-page">
      <button className="back-link" onClick={() => navigate('/cart')}>
        <ArrowLeft size={15} />
        Back to cart
      </button>

      <div className="page-heading checkout-heading">
        <div>
          <div className="eyebrow">ALMOST THERE</div>
          <h1>Checkout</h1>
          <p>Share your details so our kitchen can confirm your order.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>Customer details</h2>

          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={change}
              placeholder="03XX XXXXXXX"
              required
            />
          </label>

          <label>
            Order type
            <select name="deliveryMethod" value={form.deliveryMethod} onChange={change}>
              <option value="delivery">Home delivery</option>
              <option value="pickup">Self pickup</option>
            </select>
          </label>

          {form.deliveryMethod === 'delivery' ? (
            <>
              <label>
                Delivery area
                <input
                  name="area"
                  value={form.area}
                  onChange={change}
                  placeholder="e.g. Clifton, DHA, PECHS"
                  required
                />
              </label>

              <label>
                Complete delivery address
                <textarea
                  name="address"
                  value={form.address}
                  onChange={change}
                  placeholder="House / apartment, street, block and area"
                  rows="3"
                  required
                />
              </label>

              <label>
                Nearby landmark <span className="optional">(optional)</span>
                <input
                  name="landmark"
                  value={form.landmark}
                  onChange={change}
                  placeholder="A nearby shop, building or landmark"
                />
              </label>
            </>
          ) : (
            <div className="pickup-note">
              <strong>Pickup location</strong>
              <span>Block 4, Clifton, Karachi</span>
              <small>The restaurant will confirm when your order is ready.</small>
            </div>
          )}

          <label>
            Preferred time
            <select name="deliveryTime" value={form.deliveryTime} onChange={change}>
              <option>As soon as possible</option>
              <option>Please call me before dispatch</option>
              <option>Arrange a time with me on WhatsApp</option>
            </select>
          </label>

          <label>
            Order notes <span className="optional">(optional)</span>
            <textarea
              name="notes"
              value={form.notes}
              onChange={change}
              placeholder="Spice preference, delivery instructions..."
              rows="2"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button full" type="submit">
            <MessageCircle size={16} />
            Send order slip to WhatsApp
          </button>

          <p className="privacy-note">
            WhatsApp will open with your order details ready to send.
          </p>
        </form>

        <aside className="summary-card checkout-summary">
          <h2>WhatsApp Order Slip</h2>

          {cart.map(item => (
            <div className="checkout-line" key={item.id}>
              <span>{item.quantity} × {item.name}{item.addOns?.length ? <small className="checkout-addons">Extras: {item.addOns.map(option => option.name).join(', ')}</small> : null}</span>
              <b>{money(item.price * item.quantity)}</b>
            </div>
          ))}

          <div className="summary-total">
            <span>Estimated total</span>
            <b>{money(total)}</b>
          </div>

          <div className="secure-note">
            <MessageCircle size={16} />
            Order confirmation is handled directly by the restaurant on WhatsApp.
          </div>
        </aside>
      </div>
    </main>
  )
}

function OrderPlaced() {
  return (
    <main className="page-wrap inner-page">
      <div className="success-state">
        <div className="success-icon">
          <Check size={30} />
        </div>

        <div className="eyebrow">WHATSAPP ORDER</div>

        <h1>Your order slip is ready</h1>

        <p>
          WhatsApp should have opened with your order details.
          Press Send in WhatsApp to share it with Saffron &amp; Steam.
        </p>

        <a
          className="primary-button"
          href={`https://wa.me/${RESTAURANT_WHATSAPP}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} />
          Open WhatsApp
          <ArrowRight size={15} />
        </a>

        <Link className="text-link" to="/">
          Back to menu
        </Link>
      </div>
    </main>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <b>Saffron &amp; Steam</b>
          <p>Big flavours, made fresh and shared together.</p>
        </div>
        <div className="footer-column">
          <strong>VISIT US</strong>
          <span>Block 4, Clifton, Karachi</span>
          <span>Daily · 12:00 PM – 11:30 PM</span>
        </div>
        <div className="footer-column">
          <strong>ORDER &amp; ENQUIRIES</strong>
          <span>WhatsApp ordering available</span>
          <Link to="/cart">View your cart</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SAFFRON &amp; STEAM KITCHEN</span>
        <span>FRESHLY PREPARED · MADE TO SHARE</span>
      </div>
    </footer>
  )
}

export default function App() {
  const [addedItem, setAddedItem] = useState(null)

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ss-cart') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('ss-cart', JSON.stringify(cart))
  }, [cart])

  const toastTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const dismissToast = () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = null
    setAddedItem(null)
  }

  const add = (product, quantity = 1, addOns = []) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    const addOnTotal = addOns.reduce((sum, option) => sum + option.price, 0)
    const cartKey = `${product.id}-${addOns.map(option => option.id).sort().join('-') || 'plain'}`
    const cartProduct = { ...product, id: cartKey, productId: product.id, price: product.price + addOnTotal, addOns }
    setAddedItem({ name: product.name, quantity })
    toastTimer.current = window.setTimeout(() => {
      setAddedItem(null)
      toastTimer.current = null
    }, 3000)

    setCart(old => {
      const found = old.find(item => item.id === cartKey)
      if (found) {
        return old.map(item => item.id === cartKey ? { ...item, quantity: item.quantity + quantity } : item)
      }
      return [...old, { ...cartProduct, quantity }]
    })
  }

  const update = (id, quantity) => {
    setCart(old =>
      quantity <= 0
        ? old.filter(item => item.id !== id)
        : old.map(item =>
            item.id === id ? { ...item, quantity } : item
          )
    )
  }

  const remove = id => {
    setCart(old => old.filter(item => item.id !== id))
  }


  const total = useMemo(() => ({
    count: cart.reduce((sum, item) => sum + item.quantity, 0),
    amount: cart.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    )
  }), [cart])

  return (
    <div className="site-shell">
      <Header count={total.count} />

      {addedItem && (
        <div className="added-toast" role="status" aria-live="polite">
          <span className="added-toast-icon"><Check size={17} /></span>
          <span className="added-toast-copy">
            <strong>Added to your cart</strong>
            <small>{addedItem.quantity > 1 ? `${addedItem.quantity} × ` : ''}{addedItem.name}</small>
          </span>
          <Link to="/cart" onClick={dismissToast}>View cart</Link>
          <button type="button" aria-label="Dismiss notification" onClick={dismissToast}>×</button>
        </div>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <MenuPage add={add} />
          }
        />

        <Route
          path="/product/:id"
          element={<ProductPage add={add} />}
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              update={update}
              remove={remove}
              total={total}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              total={total.amount}
            />
          }
        />

        <Route
          path="/order-placed"
          element={<OrderPlaced />}
        />

        <Route
          path="*"
          element={
            <main className="page-wrap inner-page">
              <h1>Page not found</h1>
              <Link to="/">Back to menu</Link>
            </main>
          }
        />
      </Routes>
    </div>
  )
}
