import { useState, useRef } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useIsMobile } from '../hooks/useIsMobile.js'
import { PRODUCTS, STORES, CATEGORIES } from '../data.js'
import Nav from '../components/Nav.jsx'
import Sidebar from '../components/Sidebar.jsx'
import ProductCard from '../components/ProductCard.jsx'
import CartBar from '../components/CartBar.jsx'
import Toast from '../components/Toast.jsx'
import StoreCard from '../components/StoreCard.jsx'

// Strips punctuation/symbols for loose model-number matching ("r410a" → "r410a")
function stripSymbols(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '')
}

// Token-based search with relevance scoring.
// Every token must match at least one field; results are sorted by score.
function searchProducts(products, query) {
  const q = query.trim().toLowerCase()
  if (!q) return products

  const tokens = q.split(/\s+/).filter(Boolean)

  const scored = products.reduce((acc, p) => {
    const name     = p.name.toLowerCase()
    const cat      = p.category.toLowerCase()
    const store    = p.store.toLowerCase()
    const sku      = `sku-${String(p.id).padStart(4, '0')}`
    // Loose corpus: remove symbols so "r-410a" matches "r410a"
    const nameLoose  = stripSymbols(p.name)
    const storeLoose = stripSymbols(p.store)

    let score = 0

    const allMatch = tokens.every(token => {
      const tokenLoose = stripSymbols(token)

      // Exact substring in any field
      if (name.includes(token))     { score += 4; return true }
      if (cat.includes(token))      { score += 2; return true }
      if (store.includes(token))    { score += 2; return true }
      if (sku.includes(token))      { score += 2; return true }

      // Symbol-stripped match (model numbers, e.g. "r410a", "14-2", "3/4")
      if (tokenLoose && nameLoose.includes(tokenLoose))   { score += 3; return true }
      if (tokenLoose && storeLoose.includes(tokenLoose))  { score += 1; return true }

      return false
    })

    if (allMatch) acc.push({ p, score })
    return acc
  }, [])

  return scored
    .sort((a, b) => b.score - a.score)
    .map(({ p }) => p)
}

export default function Browse() {
  const [search, setSearch]               = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [deliveryFilter, setDeliveryFilter] = useState('all')
  const [activeTab, setActiveTab]         = useState('parts')
  const [sidebarOpen, setSidebarOpen]     = useState(false)
  const [showToast, setShowToast]         = useState(false)
  const [toastKey, setToastKey]           = useState(0)
  const toastTimer                        = useRef(null)
  const { addItem, cartCount }            = useCart()
  const isMobile                          = useIsMobile()

  const filteredProducts = searchProducts(PRODUCTS, search).filter(p => {
    const matchCat      = activeCategory === 'All' || p.category === activeCategory
    const matchDelivery = deliveryFilter === 'all' || parseInt(p.eta) <= parseInt(deliveryFilter)
    return matchCat && matchDelivery
  })

  const activeFilterCount = (activeCategory !== 'All' ? 1 : 0) + (deliveryFilter !== 'all' ? 1 : 0)

  function handleAddItem(product) {
    addItem(product)
    setToastKey(k => k + 1)
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setShowToast(false), 2000)
  }

  function handleCategoryChange(cat) {
    setActiveCategory(cat)
  }

  return (
    <div style={{ background: 'var(--fog)', minHeight: '100vh' }}>
      <Nav
        searchValue={search}
        onSearchChange={setSearch}
        onMenuOpen={isMobile ? () => setSidebarOpen(true) : undefined}
      />

      {/* Mobile drawer overlay */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 109,
          }}
        />
      )}

      <Sidebar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        deliveryFilter={deliveryFilter}
        onDeliveryChange={setDeliveryFilter}
        isMobile={isMobile}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main style={{
        marginLeft: isMobile ? 0 : 240,
        paddingTop: 84,
        paddingLeft: isMobile ? 16 : 28,
        paddingRight: isMobile ? 16 : 28,
        paddingBottom: 120,
        minHeight: '100vh',
      }}>
        {/* Tab switcher */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { key: 'parts',  label: 'Parts & Supplies' },
            { key: 'stores', label: 'Nearby Stores' },
          ].map(({ key, label }) => (
            <button
              key={key}
              className="tab-pill"
              onClick={() => setActiveTab(key)}
              style={{
                padding: isMobile ? '8px 14px' : '9px 22px',
                borderRadius: 999,
                background: activeTab === key ? 'var(--ink)' : '#fff',
                color: activeTab === key ? '#fff' : 'var(--slate)',
                border: `1.5px solid ${activeTab === key ? 'var(--ink)' : 'var(--smoke)'}`,
                fontSize: isMobile ? 13 : 14,
                fontWeight: 500,
              }}
            >
              {label}
            </button>
          ))}

          {/* Mobile filter button */}
          {isMobile && activeTab === 'parts' && (
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 999,
                background: activeFilterCount > 0 ? 'var(--fire-pale)' : '#fff',
                color: activeFilterCount > 0 ? 'var(--fire)' : 'var(--slate)',
                border: `1.5px solid ${activeFilterCount > 0 ? 'var(--fire)' : 'var(--smoke)'}`,
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: "'Instrument Sans', sans-serif",
              }}
            >
              ≡ Filters
              {activeFilterCount > 0 && (
                <span style={{
                  background: 'var(--fire)',
                  color: '#fff',
                  borderRadius: '50%',
                  width: 18,
                  height: 18,
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {activeFilterCount}
                </span>
              )}
            </button>
          )}
        </div>

        {activeTab === 'parts' ? (
          <>
            {/* Category pill row */}
            <div
              className="no-scrollbar"
              style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 20 }}
            >
              {CATEGORIES.map(cat => {
                const active = activeCategory === cat
                return (
                  <button
                    key={cat}
                    className="cat-pill"
                    onClick={() => handleCategoryChange(cat)}
                    style={{
                      padding: '7px 16px',
                      borderRadius: 999,
                      background: active ? 'var(--fire-pale)' : '#fff',
                      color: active ? 'var(--fire)' : 'var(--ink)',
                      border: `1.5px solid ${active ? 'var(--fire)' : 'var(--smoke)'}`,
                      fontSize: 13,
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Results note */}
            {(search || activeCategory !== 'All' || deliveryFilter !== 'all') && (
              <div style={{
                fontSize: 13,
                color: 'var(--mist)',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
              }}>
                <span>{filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''}</span>
                <button
                  onClick={() => { setSearch(''); setActiveCategory('All'); setDeliveryFilter('all') }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--fire)',
                    fontSize: 13,
                    fontWeight: 500,
                    padding: 0,
                    fontFamily: "'Instrument Sans', sans-serif",
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* Product grid */}
            {filteredProducts.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile
                  ? 'repeat(auto-fill, minmax(150px, 1fr))'
                  : 'repeat(auto-fill, minmax(182px, 1fr))',
                gap: isMobile ? 12 : 16,
              }}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAdd={handleAddItem} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--mist)' }}>
                <div style={{ fontSize: 48, marginBottom: 14, opacity: 0.6 }}>🔍</div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 24,
                  letterSpacing: 1,
                  color: 'var(--ink)',
                  marginBottom: 8,
                }}>
                  No parts found
                </div>
                <div style={{ fontSize: 14 }}>Try adjusting your search or filters</div>
              </div>
            )}
          </>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 16,
          }}>
            {STORES.map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        )}
      </main>

      {cartCount > 0 && <CartBar />}
      {showToast && <Toast key={toastKey} />}
    </div>
  )
}
