/* ==================================================
   BARTOLO INDUMENTARIA
   Desarrollo y diseño web - Lucila Studio
================================================== */

'use strict'

/* ==================================================
   01. FUNCIONES GENERALES
================================================== */

const $ = id => document.getElementById(id)

const $$ = selector => [...document.querySelectorAll(selector)]

const STORAGE_KEY = 'bartolo_store_v1'

const uid = () =>
  globalThis.crypto?.randomUUID?.() ||
  Date.now().toString(36) + Math.random().toString(36).slice(2)

const money = value =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(Number(value) || 0)

const escapeHTML = (value = '') =>
  String(value).replace(
    /[&<>"']/g,
    char =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char])
  )

const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const clone = value => JSON.parse(JSON.stringify(value))

const value = id => $(id).value.trim()

const checked = id => $(id).checked

const stockOf = product =>
  product.variants.reduce((total, variant) => total + Number(variant.stock), 0)

const collectionName = gender =>
  ({
    mujer: 'Mujer',
    hombre: 'Hombre',
    unisex: 'Unisex'
  }[gender] || gender)

function safeURL (url = '') {
  try {
    const parsed = new URL(url, location.href)

    if (['http:', 'https:'].includes(parsed.protocol)) {
      return parsed.href
    }
  } catch {}

  return ''
}

function safeImage (url = '') {
  if (/^data:image\/(jpeg|png|webp);base64,/i.test(url)) {
    return url
  }

  return safeURL(url)
}

function placeholderImage () {
  const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="600" height="800">
            <rect width="100%" height="100%"
                  fill="#eee8df"/>
            <text x="50%" y="46%"
                  text-anchor="middle"
                  font-family="Georgia"
                  font-size="48"
                  fill="#493326">Bartolo</text>
            <text x="50%" y="53%"
                  text-anchor="middle"
                  font-family="Arial"
                  font-size="18"
                  fill="#897b6b">
                IMAGEN PRÓXIMAMENTE
            </text>
        </svg>
    `

  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg)
}

function imageTag (src, alt = '', className = '') {
  return `
        <img
            src="${escapeHTML(safeImage(src) || placeholderImage())}"
            alt="${escapeHTML(alt)}"
            class="${escapeHTML(className)}"
            loading="lazy">
    `
}

document.addEventListener(
  'error',
  event => {
    const img = event.target

    if (img instanceof HTMLImageElement && !img.dataset.fallback) {
      img.dataset.fallback = 'true'
      img.src = placeholderImage()
    }
  },
  true
)

function emptyMessage (message) {
  return `
        <div class="empty-state">
            <i class="fa-regular fa-folder-open"></i>
            <p>${escapeHTML(message)}</p>
        </div>
    `
}

function notify (message, type = 'success') {
  const toast = document.createElement('div')

  toast.className = `toast ${type}`

  const icon =
    type === 'error'
      ? 'circle-exclamation'
      : type === 'warning'
      ? 'triangle-exclamation'
      : 'circle-check'

  toast.innerHTML = `
        <i class="fa-solid fa-${icon}"></i>
        <span>${escapeHTML(message)}</span>
    `

  $('toastContainer').appendChild(toast)

  setTimeout(() => toast.remove(), 3500)
}

/* ==================================================
   02. DATOS INICIALES
   Productos ficticios para la demostración
================================================== */

const INITIAL_DATA = {
  categories: [
    {
      id: 'cat-1',
      name: 'Remeras',
      gender: 'mujer',
      description: 'Básicos para todos los días.',
      image: 'assets/productos/remera-mujer.jpg',
      visible: true
    },
    {
      id: 'cat-2',
      name: 'Pantalones',
      gender: 'mujer',
      description: 'Comodidad y estilo.',
      image: 'assets/productos/pantalon-mujer.jpg',
      visible: true
    },
    {
      id: 'cat-3',
      name: 'Camisas',
      gender: 'hombre',
      description: 'Prendas para cada ocasión.',
      image: 'assets/productos/camisa-hombre.jpg',
      visible: true
    },
    {
      id: 'cat-4',
      name: 'Remeras',
      gender: 'hombre',
      description: 'Encontrá tus básicos favoritos.',
      image: 'assets/productos/remera-hombre.jpg',
      visible: true
    },
    {
      id: 'cat-5',
      name: 'Jeans',
      gender: 'unisex',
      description: 'Un clásico que nunca falla.',
      image: 'assets/productos/jean.jpg',
      visible: true
    },
    {
      id: 'cat-6',
      name: 'Buzos',
      gender: 'unisex',
      description: 'Abrigo y comodidad.',
      image: 'assets/productos/buzo.jpg',
      visible: true
    }
  ],

  products: [
    {
      id: 'prod-1',
      name: 'Remera básica de algodón',
      description:
        'Remera de algodón suave, ideal para combinar todos los días.',
      gender: 'mujer',
      categoryId: 'cat-1',
      sku: 'BAR-001',
      price: 18500,
      salePrice: 0,
      images: ['assets/productos/remera-mujer.jpg'],
      variants: [
        { id: 'v1', size: 'S', color: 'Blanco', hex: '#ffffff', stock: 5 },
        { id: 'v2', size: 'M', color: 'Blanco', hex: '#ffffff', stock: 8 },
        { id: 'v3', size: 'L', color: 'Negro', hex: '#191715', stock: 2 }
      ],
      featured: true,
      isNew: true,
      status: 'published',
      createdAt: 1700000000001
    },
    {
      id: 'prod-2',
      name: 'Pantalón sastrero',
      description: 'Pantalón de corte elegante y cómodo.',
      gender: 'mujer',
      categoryId: 'cat-2',
      sku: 'BAR-002',
      price: 42000,
      salePrice: 36000,
      images: ['assets/productos/pantalon-mujer.jpg'],
      variants: [
        { id: 'v4', size: '38', color: 'Beige', hex: '#cbb99e', stock: 4 },
        { id: 'v5', size: '40', color: 'Negro', hex: '#191715', stock: 3 },
        { id: 'v6', size: '42', color: 'Negro', hex: '#191715', stock: 0 }
      ],
      featured: true,
      isNew: true,
      status: 'published',
      createdAt: 1700000000002
    },
    {
      id: 'prod-3',
      name: 'Camisa de lino',
      description: 'Camisa liviana de estilo clásico.',
      gender: 'hombre',
      categoryId: 'cat-3',
      sku: 'BAR-003',
      price: 39000,
      salePrice: 0,
      images: ['assets/productos/camisa-hombre.jpg'],
      variants: [
        { id: 'v7', size: 'M', color: 'Blanco', hex: '#ffffff', stock: 6 },
        { id: 'v8', size: 'L', color: 'Beige', hex: '#d4c3aa', stock: 4 },
        { id: 'v9', size: 'XL', color: 'Beige', hex: '#d4c3aa', stock: 2 }
      ],
      featured: true,
      isNew: true,
      status: 'published',
      createdAt: 1700000000003
    },
    {
      id: 'prod-4',
      name: 'Remera masculina clásica',
      description: 'Remera de algodón con cuello redondo.',
      gender: 'hombre',
      categoryId: 'cat-4',
      sku: 'BAR-004',
      price: 21000,
      salePrice: 0,
      images: ['assets/productos/remera-hombre.jpg'],
      variants: [
        { id: 'v10', size: 'M', color: 'Negro', hex: '#191715', stock: 7 },
        { id: 'v11', size: 'L', color: 'Negro', hex: '#191715', stock: 5 },
        { id: 'v12', size: 'XL', color: 'Gris', hex: '#888888', stock: 1 }
      ],
      featured: false,
      isNew: true,
      status: 'published',
      createdAt: 1700000000004
    },
    {
      id: 'prod-5',
      name: 'Jean recto',
      description: 'Jean clásico de calce recto.',
      gender: 'unisex',
      categoryId: 'cat-5',
      sku: 'BAR-005',
      price: 48000,
      salePrice: 42000,
      images: ['assets/productos/jean.jpg'],
      variants: [
        { id: 'v13', size: '38', color: 'Azul', hex: '#526985', stock: 5 },
        { id: 'v14', size: '40', color: 'Azul', hex: '#526985', stock: 3 },
        { id: 'v15', size: '42', color: 'Azul', hex: '#526985', stock: 2 }
      ],
      featured: true,
      isNew: false,
      status: 'published',
      createdAt: 1700000000005
    },
    {
      id: 'prod-6',
      name: 'Buzo oversize',
      description: 'Buzo amplio, suave y confortable.',
      gender: 'unisex',
      categoryId: 'cat-6',
      sku: 'BAR-006',
      price: 35000,
      salePrice: 0,
      images: ['assets/productos/buzo.jpg'],
      variants: [
        { id: 'v16', size: 'M', color: 'Crudo', hex: '#e6d9c3', stock: 4 },
        { id: 'v17', size: 'L', color: 'Negro', hex: '#191715', stock: 3 }
      ],
      featured: false,
      isNew: false,
      status: 'published',
      createdAt: 1700000000006
    },
    {
      id: 'prod-7',
      name: 'Nueva colección',
      description: 'Producto de ejemplo pendiente de publicación.',
      gender: 'mujer',
      categoryId: 'cat-1',
      sku: 'BAR-007',
      price: 25000,
      salePrice: 0,
      images: [],
      variants: [],
      featured: false,
      isNew: true,
      status: 'draft',
      createdAt: 1700000000007
    }
  ],

  promotions: [],

  branches: [
    {
      id: 'branch-1',
      name: 'Bartolo Rosario Norte',
      address: 'Bv. Rondeau 3378',
      city: 'Rosario, Santa Fe',
      hours: 'Consultar horarios de atención',
      phone: '',
      map: 'https://www.google.com/maps/search/?api=1&query=Bv.+Rondeau+3378+Rosario',
      visible: true
    }
  ],

  customization: {
    heroTitle: 'Tu estilo.\nTu esencia.',
    heroDescription:
      'Descubrí prendas que te acompañan todos los días. Calidad, comodidad y estilo en un solo lugar.',
    heroImage: 'assets/portada.jpg',
    announcementActive: true,
    announcement: 'Moda femenina y masculina · Bartolo Indumentaria',
    about:
      'Te ayudamos a resolver tu día a día con la ropa más linda, calidad y buen precio. Indumentaria para mujeres y hombres, pensada para acompañarte en cada momento.',
    aboutImage: 'assets/local.jpg',
    primaryColor: '#191715',
    accentColor: '#c9a15b'
  },

  settings: {
    storeName: 'Bartolo Indumentaria',
    email: '',
    whatsapp: '',
    instagram: '',
    currency: 'ARS',
    stockAlert: 3,
    showPrices: true,
    showOutOfStock: true,
    cartEnabled: true
  },

  cart: []
}

/* ==================================================
   03. ALMACENAMIENTO LOCAL
================================================== */

function loadData () {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)

      return {
        ...clone(INITIAL_DATA),
        ...parsed,
        settings: {
          ...INITIAL_DATA.settings,
          ...parsed.settings
        },
        customization: {
          ...INITIAL_DATA.customization,
          ...parsed.customization
        }
      }
    }
  } catch (error) {
    console.error('Error al recuperar datos:', error)
  }

  return clone(INITIAL_DATA)
}

let db = loadData()

let lastSavedData = clone(db)

function saveData () {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))

    lastSavedData = clone(db)

    return true
  } catch (error) {
    db = clone(lastSavedData)

    renderAll()

    notify(
      'No se pudieron guardar los cambios. Es posible que el almacenamiento esté lleno.',
      'error'
    )

    console.error(error)

    return false
  }
}

function saveAndRender (message) {
  if (!saveData()) return false

  renderAll()

  if (message) notify(message)

  return true
}

/* ==================================================
   04. ESTADO DE LA INTERFAZ
================================================== */

let currentFilter = 'todos'
let currentCategory = 'todos'
let currentSearch = ''
let currentSort = 'recent'
let onlyPromotions = false

let activeAdminSection = 'dashboard'

let editingImages = []
let editingVariants = []

let categoryImage = ''
let customHeroImage = ''
let customAboutImage = ''

let selectedProductId = null
let selectedSize = ''
let selectedColor = ''
let selectedQuantity = 1

let confirmationCallback = null
let activeUploads = 0

const sectionTitles = {
  dashboard: 'Inicio',
  'add-product': 'Agregar productos',
  published: 'Productos publicados',
  drafts: 'Borradores',
  categories: 'Categorías',
  stock: 'Control de stock',
  promotions: 'Promociones',
  customize: 'Personalizar tienda',
  branches: 'Sucursales',
  settings: 'Configuración'
}

/* ==================================================
   05. MODAL DE CONFIRMACIÓN
================================================== */

function confirmAction (title, message, callback) {
  $('confirmationTitle').textContent = title

  $('confirmationMessage').textContent = message

  confirmationCallback = callback

  $('confirmationModal').showModal()
}

$('cancelConfirmation').addEventListener('click', () => {
  confirmationCallback = null
  $('confirmationModal').close()
})

$('acceptConfirmation').addEventListener('click', () => {
  const callback = confirmationCallback

  confirmationCallback = null

  $('confirmationModal').close()

  if (callback) callback()
})

$('confirmationModal').addEventListener('cancel', () => {
  confirmationCallback = null
})

/* ==================================================
   06. NAVEGACIÓN Y MENÚS
================================================== */

function updateOverlay () {
  const adminOpen =
    !$('adminView').hidden && $('adminView').classList.contains('sidebar-open')

  const storeDrawerOpen =
    !$('mobileNavigation').hidden || !$('cartDrawer').hidden

  $('pageOverlay').hidden = !adminOpen && !storeDrawerOpen

  $('pageOverlay').classList.toggle('admin-overlay', adminOpen)

  document.body.classList.toggle('no-scroll', adminOpen || storeDrawerOpen)
}

function closeDrawers () {
  $('mobileNavigation').hidden = true
  $('cartDrawer').hidden = true

  $('adminView').classList.remove('sidebar-open')

  updateOverlay()
}

$('openMobileMenu').addEventListener('click', () => {
  closeDrawers()
  $('mobileNavigation').hidden = false
  updateOverlay()
})

$('closeMobileMenu').addEventListener('click', closeDrawers)

$('pageOverlay').addEventListener('click', closeDrawers)

$('openSearch').addEventListener('click', () => {
  $('searchPanel').hidden = false
  $('globalSearch').focus()
})

$('closeSearch').addEventListener('click', () => {
  $('searchPanel').hidden = true
  $('globalSearch').value = ''
  currentSearch = ''
  renderCatalog()
})

$('globalSearch').addEventListener('input', event => {
  currentSearch = event.target.value
  renderCatalog()
})

$('globalSearch').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    $('catalogo').scrollIntoView({
      behavior: 'smooth'
    })
  }
})

function openAdmin () {
  closeDrawers()

  if ($('productModal').open) {
    $('productModal').close()
  }

  $('storeView').hidden = true
  $('adminView').hidden = false

  showAdminSection('dashboard')

  window.scrollTo(0, 0)
}

function openStore () {
  closeDrawers()

  $('adminView').hidden = true
  $('storeView').hidden = false

  renderStore()

  window.scrollTo(0, 0)
}

$('openAdmin').addEventListener('click', openAdmin)
$('openAdminMobile').addEventListener('click', openAdmin)
$('backToStore').addEventListener('click', openStore)
$('previewStore').addEventListener('click', openStore)

$('logoutAdmin').addEventListener('click', () => {
  confirmAction('Salir del panel', '¿Querés volver a la tienda web?', openStore)
})

function showAdminSection (section) {
  if (!sectionTitles[section]) return

  activeAdminSection = section

  $$('.admin-section').forEach(element => {
    const active = element.id === `section-${section}`

    element.hidden = !active

    element.classList.toggle('active', active)
  })

  $$('.admin-nav-button[data-section]').forEach(button => {
    button.classList.toggle('active', button.dataset.section === section)
  })

  $('adminPageTitle').textContent = sectionTitles[section]

  $('adminView').classList.remove('sidebar-open')

  updateOverlay()

  if (section === 'customize') {
    fillCustomizationForm()
  }

  if (section === 'settings') {
    fillSettingsForm()
  }

  renderAdmin()

  window.scrollTo(0, 0)
}

$('toggleAdminMenu').addEventListener('click', () => {
  if (window.innerWidth <= 992) {
    $('adminView').classList.remove('sidebar-collapsed')

    $('adminView').classList.toggle('sidebar-open')
  } else {
    $('adminView').classList.toggle('sidebar-collapsed')
  }

  updateOverlay()
})

$('closeAdminMenu').addEventListener('click', () => {
  $('adminView').classList.remove('sidebar-open')
  updateOverlay()
})

window.addEventListener('resize', () => {
  if (window.innerWidth > 992) {
    $('adminView').classList.remove('sidebar-open')
    $('mobileNavigation').hidden = true
    updateOverlay()
  }
})

/* ==================================================
   07. PRECIOS Y PROMOCIONES
================================================== */

function activePromotions () {
  const now = new Date()

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-')

  return db.promotions.filter(promotion => {
    return (
      promotion.active &&
      (!promotion.start || promotion.start <= today) &&
      (!promotion.end || promotion.end >= today)
    )
  })
}

function productPrice (product) {
  let price = Number(product.price)

  if (product.salePrice > 0 && product.salePrice < price) {
    price = Number(product.salePrice)
  }

  activePromotions().forEach(promotion => {
    if (
      promotion.categoryId === 'todos' ||
      promotion.categoryId === product.categoryId
    ) {
      const discounted = product.price * (1 - promotion.discount / 100)

      price = Math.min(price, discounted)
    }
  })

  return Math.round(price)
}

function categoryLabel (id) {
  const category = db.categories.find(item => item.id === id)

  return category?.name || 'Sin categoría'
}

function visibleProducts () {
  return db.products.filter(product => {
    if (product.status !== 'published') {
      return false
    }

    if (!db.settings.showOutOfStock && stockOf(product) === 0) {
      return false
    }

    return true
  })
}

/* ==================================================
   08. TARJETAS DE PRODUCTOS
================================================== */

function productCard (product) {
  const price = productPrice(product)

  const onSale = price < product.price

  const colors = [
    ...new Map(
      product.variants.map(variant => [variant.color, variant])
    ).values()
  ]

  return `
        <article class="product-card">

            <div class="product-image">

                ${imageTag(product.images[0], product.name)}

                ${
                  onSale
                    ? '<span class="badge-sale">Oferta</span>'
                    : product.isNew
                    ? '<span class="badge-new">Nuevo</span>'
                    : ''
                }

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(collectionName(product.gender))}
                    ·
                    ${escapeHTML(categoryLabel(product.categoryId))}
                </span>

                <h3>${escapeHTML(product.name)}</h3>

                ${
                  db.settings.showPrices
                    ? `
                    <div class="product-prices">

                        <span class="product-price">
                            ${money(price)}
                        </span>

                        ${onSale ? `<del>${money(product.price)}</del>` : ''}

                    </div>
                `
                    : ''
                }

                <div class="product-colors">

                    ${colors
                      .map(
                        color => `
                        <span
                            class="color-dot"
                            title="${escapeHTML(color.color)}"
                            style="background:${validColor(color.hex)}">
                        </span>
                    `
                      )
                      .join('')}

                </div>

                ${
                  stockOf(product) === 0
                    ? '<p style="margin-top:8px">Sin stock</p>'
                    : ''
                }

                <button
                    class="button button-outline-dark"
                    data-action="view-product"
                    data-id="${escapeHTML(product.id)}">

                    Ver producto

                    <i class="fa-solid fa-arrow-right"></i>

                </button>

            </div>

        </article>
    `
}

function validColor (color) {
  return /^#[0-9a-f]{6}$/i.test(color || '') ? color : '#191715'
}

/* ==================================================
   09. CATÁLOGO Y FILTROS
================================================== */

function renderCatalog () {
  let products = visibleProducts()

  if (currentFilter !== 'todos') {
    products = products.filter(
      product => product.gender === currentFilter || product.gender === 'unisex'
    )
  }

  if (currentCategory !== 'todos') {
    products = products.filter(
      product => product.categoryId === currentCategory
    )
  }

  if (onlyPromotions) {
    products = products.filter(product => productPrice(product) < product.price)
  }

  if (currentSearch) {
    const search = normalize(currentSearch)

    products = products.filter(product => {
      const text = normalize(
        [
          product.name,
          product.description,
          categoryLabel(product.categoryId),
          product.sku
        ].join(' ')
      )

      return text.includes(search)
    })
  }

  if (currentSort === 'price-asc') {
    products.sort((a, b) => productPrice(a) - productPrice(b))
  }

  if (currentSort === 'price-desc') {
    products.sort((a, b) => productPrice(b) - productPrice(a))
  }

  if (currentSort === 'name') {
    products.sort((a, b) => a.name.localeCompare(b.name, 'es'))
  }

  if (currentSort === 'recent') {
    products.sort((a, b) => b.createdAt - a.createdAt)
  }

  $('productsGrid').innerHTML = products.map(productCard).join('')

  $('resultsCount').textContent =
    `${products.length} productos encontrados` +
    (onlyPromotions ? ' · Promociones' : '')

  $('emptyCatalog').hidden = products.length > 0

  $$('.filter-button').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.filter === currentFilter && !onlyPromotions
    )
  })
}

function setFilter (filter) {
  currentFilter = filter
  currentCategory = 'todos'
  currentSearch = ''
  onlyPromotions = false

  $('globalSearch').value = ''
  $('categoryFilter').value = 'todos'

  renderCatalog()
}

$('categoryFilter').addEventListener('change', event => {
  currentCategory = event.target.value
  onlyPromotions = false

  renderCatalog()
})

$('sortProducts').addEventListener('change', event => {
  currentSort = event.target.value

  renderCatalog()
})

$('promotionButton').addEventListener('click', () => {
  currentFilter = 'todos'
  currentCategory = 'todos'
  currentSearch = ''
  onlyPromotions = true

  $('globalSearch').value = ''
  $('categoryFilter').value = 'todos'

  renderCatalog()
})

/* ==================================================
   10. CATEGORÍAS DE LA TIENDA
================================================== */

function renderStoreCategories () {
  const categories = db.categories.filter(category => category.visible)

  $('storeCategoryGrid').innerHTML =
    categories
      .map(
        category => `

            <article class="category-card">

                ${imageTag(category.image, category.name)}

                <div class="category-content">

                    <span class="eyebrow"
                          style="color:var(--accent-light)">

                        ${escapeHTML(collectionName(category.gender))}

                    </span>

                    <h3>${escapeHTML(category.name)}</h3>

                    <p>
                        ${escapeHTML(category.description)}
                    </p>

                    <button
                        data-action="browse-category"
                        data-id="${escapeHTML(category.id)}">

                        Ver colección
                        <i class="fa-solid fa-arrow-right"></i>

                    </button>

                </div>

            </article>

        `
      )
      .join('') || emptyMessage('Próximamente nuevas colecciones.')
}

function fillSelect (id, options, firstLabel, firstValue) {
  const select = $(id)

  const previous = select.value

  select.innerHTML = `
        <option value="${escapeHTML(firstValue)}">
            ${escapeHTML(firstLabel)}
        </option>
        ${options
          .map(
            option => `
            <option value="${escapeHTML(option.id)}">
                ${escapeHTML(option.label)}
            </option>
        `
          )
          .join('')}
    `

  if ([...select.options].some(option => option.value === previous)) {
    select.value = previous
  }
}

function renderCategorySelects () {
  const allCategories = db.categories.map(category => ({
    id: category.id,
    label: `${category.name} · ${collectionName(category.gender)}`
  }))

  const visibleCategories = db.categories
    .filter(category => category.visible)
    .map(category => ({
      id: category.id,
      label: `${category.name} · ${collectionName(category.gender)}`
    }))

  fillSelect(
    'categoryFilter',
    visibleCategories,
    'Todas las categorías',
    'todos'
  )

  fillSelect(
    'publishedCategoryFilter',
    allCategories,
    'Todas las categorías',
    'todos'
  )

  fillSelect('promoCategory', allCategories, 'Todos los productos', 'todos')

  fillProductCategories()

  if (
    currentCategory !== 'todos' &&
    !visibleCategories.some(category => category.id === currentCategory)
  ) {
    currentCategory = 'todos'
  }

  $('categoryFilter').value = currentCategory
}

function fillProductCategories () {
  const gender = value('productGender')

  const categories = db.categories.filter(
    category =>
      !gender ||
      category.gender === gender ||
      category.gender === 'unisex' ||
      gender === 'unisex'
  )

  fillSelect(
    'productCategory',
    categories.map(category => ({
      id: category.id,
      label: `${category.name} · ${collectionName(category.gender)}`
    })),
    'Seleccionar categoría',
    ''
  )
}

$('productGender').addEventListener('change', fillProductCategories)

/* ==================================================
   11. DETALLE DEL PRODUCTO
================================================== */

function getSelectedProduct () {
  return db.products.find(product => product.id === selectedProductId)
}

function getSelectedVariant () {
  return getSelectedProduct()?.variants.find(
    variant => variant.size === selectedSize && variant.color === selectedColor
  )
}

function openProduct (id) {
  const product = visibleProducts().find(item => item.id === id)

  if (!product) return

  selectedProductId = id
  selectedQuantity = 1

  const variant =
    product.variants.find(item => item.stock > 0) || product.variants[0]

  selectedSize = variant?.size || ''
  selectedColor = variant?.color || ''

  $('detailName').textContent = product.name

  $('detailCategory').textContent = categoryLabel(product.categoryId)

  $('detailDescription').textContent = product.description

  const price = productPrice(product)

  $('detailPrice').textContent = db.settings.showPrices
    ? money(price)
    : 'Consultar precio'

  $('detailOldPrice').textContent =
    db.settings.showPrices && price < product.price ? money(product.price) : ''

  $('detailImage').removeAttribute('data-fallback')

  $('detailImage').src = safeImage(product.images[0]) || placeholderImage()

  $('detailThumbnails').innerHTML = product.images
    .map(
      (image, index) => `

            <button
                class="${index === 0 ? 'active' : ''}"
                data-action="change-image"
                data-index="${index}">

                ${imageTag(image, product.name)}

            </button>

        `
    )
    .join('')

  renderProductOptions()

  if (!$('productModal').open) {
    $('productModal').showModal()
  }
}

function renderProductOptions () {
  const product = getSelectedProduct()

  if (!product) return

  const sizes = [...new Set(product.variants.map(variant => variant.size))]

  const colors = [
    ...new Map(
      product.variants
        .filter(variant => variant.size === selectedSize)
        .map(variant => [variant.color, variant])
    ).values()
  ]

  $('detailSizes').innerHTML =
    sizes
      .map(
        size => `

            <button
                class="size-option ${size === selectedSize ? 'active' : ''}"
                data-action="select-size"
                data-size="${escapeHTML(size)}">

                ${escapeHTML(size)}

            </button>

        `
      )
      .join('') || 'Sin talles configurados'

  $('detailColors').innerHTML =
    colors
      .map(
        color => `

            <button
                class="color-option ${
                  color.color === selectedColor ? 'active' : ''
                }"
                data-action="select-color"
                data-color="${escapeHTML(color.color)}">

                <span
                    class="color-swatch"
                    style="background:${validColor(color.hex)}">
                </span>

                ${escapeHTML(color.color)}

            </button>

        `
      )
      .join('') || 'Sin colores configurados'

  const variant = getSelectedVariant()

  const stock = variant?.stock || 0

  const inCart =
    db.cart.find(
      item => item.productId === product.id && item.variantId === variant?.id
    )?.quantity || 0

  const available = Math.max(0, stock - inCart)

  selectedQuantity = Math.max(1, Math.min(selectedQuantity, available || 1))

  $('detailQuantity').textContent = selectedQuantity

  $('detailStock').textContent =
    stock > 0
      ? `${stock} unidades disponibles`
      : 'Sin stock para esta combinación'

  $('detailStock').style.color = stock > 0 ? 'var(--success)' : 'var(--danger)'

  $('addToCart').hidden = !db.settings.cartEnabled

  $('addToCart').disabled = available === 0

  $('increaseQuantity').disabled = selectedQuantity >= available

  $('decreaseQuantity').disabled = selectedQuantity <= 1
}

$('closeProductModal').addEventListener('click', () => {
  $('productModal').close()
})

$('productModal').addEventListener('click', event => {
  if (event.target === $('productModal')) {
    $('productModal').close()
  }
})

$('increaseQuantity').addEventListener('click', () => {
  selectedQuantity++

  renderProductOptions()
})

$('decreaseQuantity').addEventListener('click', () => {
  selectedQuantity = Math.max(1, selectedQuantity - 1)

  renderProductOptions()
})

/* ==================================================
   12. WHATSAPP
================================================== */

function whatsappURL (message = '') {
  const number = db.settings.whatsapp.replace(/\D/g, '')

  if (!number) return ''

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

function openWhatsapp (message) {
  const url = whatsappURL(message)

  if (!url) {
    notify('WhatsApp todavía no está configurado en esta maqueta.', 'warning')

    return
  }

  window.open(url, '_blank', 'noopener,noreferrer')
}

$('askProduct').addEventListener('click', () => {
  const product = getSelectedProduct()

  if (!product) return

  openWhatsapp(
    `¡Hola, Bartolo! Quería consultar por ${product.name}.\n` +
      `Talle: ${selectedSize || 'A consultar'}\n` +
      `Color: ${selectedColor || 'A consultar'}`
  )
})

/* ==================================================
   13. CARRITO
================================================== */

function getCartDetails () {
  return db.cart
    .map(item => {
      const product = db.products.find(
        product =>
          product.id === item.productId && product.status === 'published'
      )

      const variant = product?.variants.find(
        variant => variant.id === item.variantId
      )

      if (!product || !variant) return null

      return {
        ...item,
        product,
        variant,
        price: productPrice(product),
        subtotal: productPrice(product) * item.quantity
      }
    })
    .filter(Boolean)
}

function reconcileCart () {
  db.cart = getCartDetails()
    .filter(item => item.variant.stock > 0)
    .map(item => ({
      id: item.id,
      productId: item.productId,
      variantId: item.variantId,
      quantity: Math.min(item.quantity, item.variant.stock)
    }))
}

$('addToCart').addEventListener('click', () => {
  const product = getSelectedProduct()

  const variant = getSelectedVariant()

  if (!db.settings.cartEnabled || !product || !variant) return

  const existing = db.cart.find(
    item => item.productId === product.id && item.variantId === variant.id
  )

  const total = (existing?.quantity || 0) + selectedQuantity

  if (total > variant.stock) {
    notify('No hay suficiente stock disponible.', 'warning')

    return
  }

  if (existing) {
    existing.quantity = total
  } else {
    db.cart.push({
      id: uid(),
      productId: product.id,
      variantId: variant.id,
      quantity: selectedQuantity
    })
  }

  if (!saveData()) return

  renderCart()

  $('productModal').close()

  notify('Producto agregado al carrito.')

  // El carrito no se abre automáticamente.
})

function renderCart () {
  const items = getCartDetails()

  const quantity = items.reduce((total, item) => total + item.quantity, 0)

  const total = items.reduce((sum, item) => sum + item.subtotal, 0)

  $('cartCount').textContent = quantity

  $('emptyCart').hidden = items.length > 0

  $('cartSummary').hidden = items.length === 0

  $('cartTotal').textContent = db.settings.showPrices
    ? money(total)
    : 'A consultar'

  $('cartItems').innerHTML = items
    .map(
      item => `

            <article class="cart-item">

                ${imageTag(item.product.images[0], item.product.name)}

                <div>

                    <h3>
                        ${escapeHTML(item.product.name)}
                    </h3>

                    <p>
                        Talle: ${escapeHTML(item.variant.size)}
                    </p>

                    <p>
                        Color: ${escapeHTML(item.variant.color)}
                    </p>

                    ${
                      db.settings.showPrices
                        ? `<strong>${money(item.subtotal)}</strong>`
                        : ''
                    }

                    <div class="quantity-selector">

                        <button
                            data-action="cart-minus"
                            data-id="${escapeHTML(item.id)}"
                            aria-label="Disminuir cantidad">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="cart-plus"
                            data-id="${escapeHTML(item.id)}"
                            ${
                              item.quantity >= item.variant.stock
                                ? 'disabled'
                                : ''
                            }
                            aria-label="Aumentar cantidad">
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-cart-item"
                    data-action="cart-remove"
                    data-id="${escapeHTML(item.id)}"
                    aria-label="Eliminar producto">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </article>

        `
    )
    .join('')
}

function openCart () {
  if (!db.settings.cartEnabled) return

  closeDrawers()

  renderCart()

  $('cartDrawer').hidden = false

  updateOverlay()
}

$('openCart').addEventListener('click', openCart)
$('closeCart').addEventListener('click', closeDrawers)
$('continueShopping').addEventListener('click', closeDrawers)

function changeCartQuantity (id, amount) {
  const item = db.cart.find(item => item.id === id)

  const detail = getCartDetails().find(item => item.id === id)

  if (!item || !detail) return

  const next = item.quantity + amount

  if (next > detail.variant.stock) {
    notify('Stock máximo alcanzado.', 'warning')

    return
  }

  if (next <= 0) {
    db.cart = db.cart.filter(item => item.id !== id)
  } else {
    item.quantity = next
  }

  if (saveData()) renderCart()
}

$('clearCart').addEventListener('click', () => {
  confirmAction(
    'Vaciar carrito',
    '¿Querés eliminar todas las prendas del carrito?',
    () => {
      db.cart = []

      saveAndRender('Carrito vaciado.')
    }
  )
})

$('checkoutWhatsapp').addEventListener('click', () => {
  const items = getCartDetails()

  if (!items.length) return

  if (items.some(item => item.quantity > item.variant.stock)) {
    notify('Revisá la disponibilidad de los productos.', 'warning')

    return
  }

  let message = '¡Hola, Bartolo! Quiero consultar por este pedido:\n\n'

  items.forEach((item, index) => {
    message +=
      `${index + 1}. ${item.product.name}\n` +
      `Talle: ${item.variant.size}\n` +
      `Color: ${item.variant.color}\n` +
      `Cantidad: ${item.quantity}\n`

    if (db.settings.showPrices) {
      message += `Subtotal: ${money(item.subtotal)}\n`
    }

    message += '\n'
  })

  if (db.settings.showPrices) {
    const total = items.reduce((sum, item) => sum + item.subtotal, 0)

    message += `Total estimado: ${money(total)}\n\n`
  }

  message += 'Quisiera coordinar disponibilidad, pago y entrega. ¡Gracias!'

  openWhatsapp(message)
})

/* ==================================================
   14. PERSONALIZACIÓN DE LA TIENDA
================================================== */

function setBackground (element, image) {
  const url = safeImage(image)

  element.style.backgroundImage = url
    ? `url("${url.replace(/"/g, '%22')}")`
    : 'none'
}

function renderCustomization () {
  const custom = db.customization

  document.documentElement.style.setProperty(
    '--primary',
    validColor(custom.primaryColor)
  )

  document.documentElement.style.setProperty(
    '--accent',
    validColor(custom.accentColor)
  )

  $('heroTitle').textContent = custom.heroTitle

  $('heroDescription').textContent = custom.heroDescription

  setBackground($('heroImage'), custom.heroImage)

  $('announcementBar').hidden = !custom.announcementActive

  $('announcementText').textContent = custom.announcement

  $('aboutDescription').textContent = custom.about

  setBackground($('aboutImage'), custom.aboutImage)

  const promotion = activePromotions()[0]

  $('promotionTitle').textContent = promotion?.name || 'Renová tu estilo'

  $('promotionDescription').textContent =
    promotion?.description ||
    'Descubrí nuestras promociones y prendas seleccionadas.'
}

function renderContact () {
  const whatsapp = whatsappURL('¡Hola, Bartolo! Quería hacer una consulta.')

  const instagram = safeURL(db.settings.instagram)

  const whatsappLinks = [
    $('storeWhatsapp'),
    $('floatingWhatsapp'),
    ...$$(".footer-column a[href*='wa.me']")
  ]

  whatsappLinks.forEach(link => {
    if (whatsapp) {
      link.href = whatsapp
    } else {
      link.removeAttribute('href')
    }

    link.onclick = whatsapp
      ? null
      : event => {
          event.preventDefault()
          notify('Contacto de WhatsApp pendiente de configurar.', 'warning')
        }
  })

  const instagramLinks = [
    $('storeInstagram'),
    ...$$(".footer-column a[href*='instagram.com']")
  ]

  instagramLinks.forEach(link => {
    if (instagram) {
      link.href = instagram
    } else {
      link.removeAttribute('href')
    }

    link.onclick = instagram
      ? null
      : event => {
          event.preventDefault()
          notify('Instagram pendiente de configurar.', 'warning')
        }
  })

  document.title = `${db.settings.storeName} | Tienda web`

  $('openCart').hidden = !db.settings.cartEnabled

  if (!db.settings.cartEnabled) {
    $('cartDrawer').hidden = true
    updateOverlay()
  }
}

/* ==================================================
   15. SUCURSALES EN LA TIENDA
================================================== */

function renderStoreBranches () {
  const branches = db.branches.filter(branch => branch.visible)

  $('storeBranches').innerHTML =
    branches
      .map(
        branch => `

            <article class="branch-card">

                <i class="fa-solid fa-location-dot"></i>

                <h3>${escapeHTML(branch.name)}</h3>

                <p>
                    <i class="fa-solid fa-map-pin"></i>
                    ${escapeHTML(branch.address)}
                    ${escapeHTML(branch.city)}
                </p>

                ${
                  branch.hours
                    ? `
                    <p>
                        <i class="fa-regular fa-clock"></i>
                        ${escapeHTML(branch.hours)}
                    </p>
                `
                    : ''
                }

                ${
                  branch.phone
                    ? `
                    <p>
                        <i class="fa-solid fa-phone"></i>
                        ${escapeHTML(branch.phone)}
                    </p>
                `
                    : ''
                }

                ${
                  safeURL(branch.map)
                    ? `
                    <a
                        class="button button-outline-dark"
                        href="${escapeHTML(safeURL(branch.map))}"
                        target="_blank"
                        rel="noopener noreferrer">

                        Cómo llegar

                    </a>
                `
                    : ''
                }

            </article>

        `
      )
      .join('') || emptyMessage('Información de sucursales próximamente.')

  $('footerAddress').textContent = branches[0]
    ? `${branches[0].address}, ${branches[0].city}`
    : 'Consultar ubicación'
}

/* ==================================================
   16. RENDERIZADO GENERAL DE LA TIENDA
================================================== */

function renderStore () {
  renderCategorySelects()

  renderCustomization()

  renderContact()

  renderStoreCategories()

  renderCatalog()

  renderStoreBranches()

  renderCart()

  const newProducts = visibleProducts()
    .filter(product => product.isNew)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 4)

  $('newProductsGrid').innerHTML =
    newProducts.map(productCard).join('') ||
    emptyMessage('Próximamente nuevas prendas.')

  $('currentYear').textContent = new Date().getFullYear()
}

/* ==================================================
   17. INICIO DEL PANEL ADMINISTRATIVO
================================================== */

function renderDashboard () {
  const published = db.products.filter(
    product => product.status === 'published'
  )

  const drafts = db.products.filter(product => product.status === 'draft')

  const lowStock = published.filter(product =>
    product.variants.some(variant => variant.stock <= db.settings.stockAlert)
  )

  $('statPublished').textContent = published.length

  $('statDrafts').textContent = drafts.length

  $('statCategories').textContent = db.categories.length

  $('statLowStock').textContent = lowStock.length

  $('navPublishedCount').textContent = published.length

  $('navDraftCount').textContent = drafts.length

  const recent = [...published]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 4)

  $('recentProducts').innerHTML =
    recent
      .map(
        product => `

            <article class="recent-product">

                ${imageTag(product.images[0], product.name)}

                <div style="flex:1">

                    <h3>${escapeHTML(product.name)}</h3>

                    <p>
                        ${escapeHTML(categoryLabel(product.categoryId))}
                        · ${money(productPrice(product))}
                    </p>

                </div>

                <button
                    class="edit-button"
                    data-action="edit-product"
                    data-id="${escapeHTML(product.id)}">

                    Editar

                </button>

            </article>

        `
      )
      .join('') || emptyMessage('Todavía no hay productos publicados.')

  $('dashboardStockAlerts').innerHTML =
    lowStock
      .slice(0, 5)
      .map(
        product => `

            <article class="stock-alert">

                <i class="fa-solid fa-triangle-exclamation"></i>

                <div style="flex:1">

                    <h3>${escapeHTML(product.name)}</h3>

                    <p>
                        ${
                          product.variants.filter(
                            variant => variant.stock <= db.settings.stockAlert
                          ).length
                        }
                        variantes requieren atención
                    </p>

                </div>

                <button
                    class="edit-button"
                    data-go="stock">

                    Revisar

                </button>

            </article>

        `
      )
      .join('') || emptyMessage('No hay alertas de stock.')
}

/* ==================================================
   18. CARGA Y COMPRESIÓN DE IMÁGENES
================================================== */

function readImage (file, maxWidth = 1000, maxHeight = 1400) {
  return new Promise((resolve, reject) => {
    if (
      !file ||
      !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
    ) {
      reject(new Error('Formato de imagen no válido.'))
      return
    }

    if (file.size > 15 * 1024 * 1024) {
      reject(new Error('La imagen supera los 15 MB.'))
      return
    }

    const reader = new FileReader()

    reader.onerror = reject

    reader.onload = () => {
      const image = new Image()

      image.onerror = reject

      image.onload = () => {
        const scale = Math.min(
          1,
          maxWidth / image.width,
          maxHeight / image.height
        )

        const canvas = document.createElement('canvas')

        canvas.width = Math.max(1, Math.round(image.width * scale))

        canvas.height = Math.max(1, Math.round(image.height * scale))

        const context = canvas.getContext('2d')

        context.fillStyle = '#ffffff'

        context.fillRect(0, 0, canvas.width, canvas.height)

        context.drawImage(image, 0, 0, canvas.width, canvas.height)

        resolve(canvas.toDataURL('image/jpeg', 0.76))
      }

      image.src = reader.result
    }

    reader.readAsDataURL(file)
  })
}

async function uploadSingleImage (inputId, callback, width, height) {
  const file = $(inputId).files[0]

  if (!file) return

  activeUploads++

  try {
    const image = await readImage(file, width, height)

    callback(image)
  } catch (error) {
    notify(error.message || 'No se pudo cargar la imagen.', 'error')
  } finally {
    activeUploads--

    $(inputId).value = ''
  }
}

$('productImages').addEventListener('change', async event => {
  const remaining = 4 - editingImages.length

  if (remaining <= 0) {
    notify('Podés cargar hasta cuatro imágenes.', 'warning')

    event.target.value = ''

    return
  }

  const files = [...event.target.files].slice(0, remaining)

  activeUploads++

  try {
    for (const file of files) {
      const image = await readImage(file)

      if (editingImages.length < 4) {
        editingImages.push(image)
      }
    }
  } catch (error) {
    notify(error.message || 'Error al cargar imágenes.', 'error')
  } finally {
    activeUploads--

    renderImagePreviews()

    event.target.value = ''
  }
})

function renderImagePreviews () {
  $('productImagePreviews').innerHTML = editingImages
    .map(
      (image, index) => `

            <div class="image-preview">

                ${imageTag(image, `Imagen ${index + 1}`)}

                <button
                    type="button"
                    data-action="remove-image"
                    data-index="${index}"
                    aria-label="Eliminar imagen">

                    <i class="fa-solid fa-xmark"></i>

                </button>

            </div>

        `
    )
    .join('')
}

/* ==================================================
   19. TALLES, COLORES Y VARIANTES
================================================== */

function renderVariants () {
  $('variantsTable').innerHTML =
    editingVariants
      .map(
        variant => `

            <tr>

                <td>${escapeHTML(variant.size)}</td>

                <td>
                    <span
                        class="color-swatch"
                        style="background:${validColor(variant.hex)}">
                    </span>
                    ${escapeHTML(variant.color)}
                </td>

                <td>

                    <input
                        type="number"
                        min="0"
                        step="1"
                        value="${variant.stock}"
                        data-variant-stock="${escapeHTML(variant.id)}"
                        aria-label="Stock de variante">

                </td>

                <td>

                    <button
                        type="button"
                        class="delete-button"
                        data-action="remove-variant"
                        data-id="${escapeHTML(variant.id)}">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `
      )
      .join('') || '<tr><td colspan="4">Todavía no hay variantes.</td></tr>'
}

$('addVariant').addEventListener('click', () => {
  const size = value('variantSize').toUpperCase()

  const color = value('variantColor')

  const hex = value('variantColorHex')

  const stock = Number(value('variantStock'))

  if (!size || !color || !Number.isInteger(stock) || stock < 0) {
    notify('Completá el talle, color y stock correctamente.', 'warning')

    return
  }

  const existing = editingVariants.find(
    variant =>
      normalize(variant.size) === normalize(size) &&
      normalize(variant.color) === normalize(color)
  )

  if (existing) {
    existing.stock = stock
    existing.hex = hex
  } else {
    editingVariants.push({
      id: uid(),
      size,
      color,
      hex,
      stock
    })
  }

  $('variantSize').value = ''
  $('variantColor').value = ''
  $('variantStock').value = 0

  renderVariants()
})

$('variantsTable').addEventListener('change', event => {
  const id = event.target.dataset.variantStock

  if (!id) return

  const variant = editingVariants.find(variant => variant.id === id)

  const stock = Number(event.target.value)

  if (variant && Number.isInteger(stock) && stock >= 0) {
    variant.stock = stock
  } else {
    renderVariants()
  }
})

/* ==================================================
   20. AGREGAR Y EDITAR PRODUCTOS
================================================== */

function resetProductForm () {
  $('productForm').reset()

  $('editingProductId').value = ''

  $('productFormTitle').textContent = 'Agregar producto'

  $('publishProduct').innerHTML =
    '<i class="fa-solid fa-check"></i> Publicar producto'

  editingImages = []
  editingVariants = []

  fillProductCategories()

  renderImagePreviews()
  renderVariants()
}

function editProduct (id) {
  const product = db.products.find(product => product.id === id)

  if (!product) return

  resetProductForm()

  $('editingProductId').value = product.id

  $('productFormTitle').textContent = 'Editar producto'

  $('productName').value = product.name

  $('productDescription').value = product.description

  $('productGender').value = product.gender

  fillProductCategories()

  $('productCategory').value = product.categoryId

  $('productSku').value = product.sku

  $('productPrice').value = product.price

  $('productSalePrice').value = product.salePrice || ''

  $('productFeatured').checked = product.featured

  $('productNew').checked = product.isNew

  editingImages = clone(product.images)

  editingVariants = clone(product.variants)

  $('publishProduct').innerHTML =
    '<i class="fa-solid fa-check"></i> Guardar y publicar'

  renderImagePreviews()
  renderVariants()

  showAdminSection('add-product')
}

function saveProduct (status) {
  if (activeUploads > 0) {
    notify('Esperá a que terminen de cargarse las imágenes.', 'warning')

    return
  }

  const name = value('productName')

  const price = Number(value('productPrice'))

  const salePrice = Number(value('productSalePrice') || 0)

  if (!name) {
    notify('Ingresá el nombre del producto.', 'warning')

    return
  }

  if (status === 'published' && !$('productForm').reportValidity()) return

  if (
    price < 0 ||
    salePrice < 0 ||
    !Number.isFinite(price) ||
    !Number.isFinite(salePrice)
  ) {
    notify('Revisá los precios.', 'warning')

    return
  }

  if (salePrice > 0 && salePrice >= price) {
    notify(
      'El precio promocional debe ser menor al precio original.',
      'warning'
    )

    return
  }

  if (status === 'published' && editingVariants.length === 0) {
    notify('Agregá al menos un talle, color y stock.', 'warning')

    return
  }

  const editingId = value('editingProductId')

  const previous = db.products.find(product => product.id === editingId)

  const product = {
    id: previous?.id || uid(),

    name,

    description: value('productDescription'),

    gender: value('productGender'),

    categoryId: value('productCategory'),

    sku: value('productSku'),

    price,

    salePrice,

    images: clone(editingImages),

    variants: clone(editingVariants),

    featured: checked('productFeatured'),

    isNew: checked('productNew'),

    status,

    createdAt: previous?.createdAt || Date.now()
  }

  if (previous) {
    db.products = db.products.map(item =>
      item.id === product.id ? product : item
    )
  } else {
    db.products.unshift(product)
  }

  reconcileCart()

  if (
    !saveAndRender(
      status === 'published'
        ? 'Producto publicado correctamente.'
        : 'Borrador guardado correctamente.'
    )
  )
    return

  resetProductForm()

  showAdminSection(status === 'published' ? 'published' : 'drafts')
}

$('productForm').addEventListener('submit', event => {
  event.preventDefault()

  saveProduct('published')
})

$('saveDraft').addEventListener('click', () => {
  saveProduct('draft')
})

$('cancelProduct').addEventListener('click', () => {
  confirmAction(
    'Cancelar edición',
    'Los cambios que no guardaste se perderán.',
    () => {
      resetProductForm()

      showAdminSection('dashboard')
    }
  )
})

/* ==================================================
   21. PRODUCTOS PUBLICADOS Y BORRADORES
================================================== */

function adminProductCard (product) {
  return `

        <article class="admin-product-row">

            ${imageTag(product.images[0], product.name, 'admin-product-image')}

            <div class="admin-product-info">

                <h3>${escapeHTML(product.name)}</h3>

                <p>
                    ${escapeHTML(categoryLabel(product.categoryId))}
                    · ${escapeHTML(collectionName(product.gender))}
                </p>

                <p>
                    ${money(productPrice(product))}
                    · Stock: ${stockOf(product)}
                </p>

                <span class="status-badge ${
                  product.status === 'published'
                    ? 'status-published'
                    : 'status-draft'
                }">

                    ${product.status === 'published' ? 'Publicado' : 'Borrador'}

                </span>

            </div>

            <div class="admin-product-actions">

                <button
                    class="edit-button"
                    data-action="edit-product"
                    data-id="${escapeHTML(product.id)}">

                    <i class="fa-solid fa-pen"></i>
                    Editar

                </button>

                ${
                  product.status === 'published'
                    ? `

                    <button
                        class="draft-button"
                        data-action="move-draft"
                        data-id="${escapeHTML(product.id)}">

                        <i class="fa-regular fa-file"></i>
                        Borrador

                    </button>

                `
                    : `

                    <button
                        class="publish-button"
                        data-action="publish-draft"
                        data-id="${escapeHTML(product.id)}">

                        <i class="fa-solid fa-check"></i>
                        Publicar

                    </button>

                `
                }

                <button
                    class="delete-button"
                    data-action="delete-product"
                    data-id="${escapeHTML(product.id)}">

                    <i class="fa-solid fa-trash"></i>
                    Eliminar

                </button>

            </div>

        </article>
    `
}

function renderAdminProducts () {
  const publishedSearch = normalize(value('publishedSearch'))

  const draftSearch = normalize(value('draftSearch'))

  const category = value('publishedCategoryFilter')

  const published = db.products.filter(
    product =>
      product.status === 'published' &&
      normalize(`${product.name} ${product.sku}`).includes(publishedSearch) &&
      (category === 'todos' || product.categoryId === category)
  )

  const drafts = db.products.filter(
    product =>
      product.status === 'draft' &&
      normalize(`${product.name} ${product.sku}`).includes(draftSearch)
  )

  $('publishedProducts').innerHTML =
    published.map(adminProductCard).join('') ||
    emptyMessage('No se encontraron productos publicados.')

  $('draftProducts').innerHTML =
    drafts.map(adminProductCard).join('') ||
    emptyMessage('No hay borradores disponibles.')
}

$('publishedSearch').addEventListener('input', renderAdminProducts)

$('draftSearch').addEventListener('input', renderAdminProducts)

$('publishedCategoryFilter').addEventListener('change', renderAdminProducts)

function changeProductStatus (id, status) {
  const product = db.products.find(product => product.id === id)

  if (!product) return

  if (
    status === 'published' &&
    (!product.name ||
      !product.gender ||
      !db.categories.some(category => category.id === product.categoryId) ||
      !product.variants.length)
  ) {
    editProduct(id)

    notify('Completá la información antes de publicar.', 'warning')

    return
  }

  product.status = status

  reconcileCart()

  saveAndRender(
    status === 'published'
      ? 'Producto publicado.'
      : 'Producto movido a borradores.'
  )
}

function deleteProduct (id) {
  confirmAction(
    'Eliminar producto',
    'El producto se eliminará del catálogo y del panel.',
    () => {
      db.products = db.products.filter(product => product.id !== id)

      reconcileCart()

      saveAndRender('Producto eliminado.')
    }
  )
}

/* ==================================================
   22. ADMINISTRACIÓN DE CATEGORÍAS
================================================== */

function renderAdminCategories () {
  $('adminCategoriesList').innerHTML =
    db.categories
      .map(category => {
        const count = db.products.filter(
          product => product.categoryId === category.id
        ).length

        return `

                <article class="admin-category-card">

                    ${imageTag(category.image, category.name)}

                    <div class="admin-item-info">

                        <h3>${escapeHTML(category.name)}</h3>

                        <p>
                            ${escapeHTML(collectionName(category.gender))}
                            · ${count} productos
                        </p>

                        <span class="status-badge ${
                          category.visible ? 'status-active' : 'status-inactive'
                        }">

                            ${category.visible ? 'Visible' : 'Oculta'}

                        </span>

                    </div>

                    <div class="item-actions">

                        <button
                            class="edit-button"
                            data-action="edit-category"
                            data-id="${escapeHTML(category.id)}">

                            Editar

                        </button>

                        <button
                            class="delete-button"
                            data-action="delete-category"
                            data-id="${escapeHTML(category.id)}">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </article>
            `
      })
      .join('') || emptyMessage('Todavía no hay categorías.')
}

function resetCategoryForm () {
  $('categoryForm').reset()

  $('editingCategoryId').value = ''

  $('categoryFormTitle').textContent = 'Nueva categoría'

  categoryImage = ''

  $('categoryImagePreview').innerHTML = ''
}

$('categoryImage').addEventListener('change', () => {
  uploadSingleImage(
    'categoryImage',
    image => {
      categoryImage = image

      $('categoryImagePreview').innerHTML = imageTag(image, 'Categoría')
    },
    800,
    1000
  )
})

$('categoryForm').addEventListener('submit', event => {
  event.preventDefault()

  if (activeUploads > 0) {
    notify('Esperá la carga de la imagen.', 'warning')

    return
  }

  const id = value('editingCategoryId') || uid()

  const name = value('categoryName')

  const gender = value('categoryGender')

  if (!name) return

  const duplicate = db.categories.some(
    category =>
      category.id !== id &&
      category.gender === gender &&
      normalize(category.name) === normalize(name)
  )

  if (duplicate) {
    notify('Ya existe una categoría con ese nombre.', 'warning')

    return
  }

  const category = {
    id,

    name,

    gender,

    description: value('categoryDescription'),

    image: categoryImage,

    visible: checked('categoryVisible')
  }

  const index = db.categories.findIndex(item => item.id === id)

  if (index >= 0) {
    db.categories[index] = category
  } else {
    db.categories.push(category)
  }

  if (saveAndRender('Categoría guardada.')) {
    resetCategoryForm()
  }
})

function editCategory (id) {
  const category = db.categories.find(item => item.id === id)

  if (!category) return

  $('editingCategoryId').value = id

  $('categoryFormTitle').textContent = 'Editar categoría'

  $('categoryName').value = category.name

  $('categoryGender').value = category.gender

  $('categoryDescription').value = category.description

  $('categoryVisible').checked = category.visible

  categoryImage = category.image

  $('categoryImagePreview').innerHTML = categoryImage
    ? imageTag(categoryImage, category.name)
    : ''

  $('categoryForm').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

function deleteCategory (id) {
  const used = db.products.some(product => product.categoryId === id)

  if (used) {
    notify('Primero reasigná los productos de esta categoría.', 'warning')

    return
  }

  confirmAction(
    'Eliminar categoría',
    'Se eliminará esta categoría de la tienda.',
    () => {
      db.categories = db.categories.filter(category => category.id !== id)

      db.promotions = db.promotions.filter(
        promotion => promotion.categoryId !== id
      )

      if (saveAndRender('Categoría eliminada.')) {
        resetCategoryForm()
      }
    }
  )
}

$('cancelCategoryEdit').addEventListener('click', resetCategoryForm)

/* ==================================================
   23. CONTROL DE STOCK
================================================== */

function getStockRows () {
  return db.products
    .filter(product => product.status === 'published')
    .flatMap(product =>
      product.variants.map(variant => ({
        product,
        variant
      }))
    )
}

function stockStatus (stock) {
  if (stock === 0) {
    return {
      label: 'Sin stock',
      className: 'status-empty'
    }
  }

  if (stock <= db.settings.stockAlert) {
    return {
      label: 'Stock bajo',
      className: 'status-low'
    }
  }

  return {
    label: 'Disponible',
    className: 'status-available'
  }
}

function renderStock () {
  const rows = getStockRows()

  $('totalStockUnits').textContent = rows.reduce(
    (total, row) => total + row.variant.stock,
    0
  )

  $('lowStockCount').textContent = rows.filter(
    row => row.variant.stock > 0 && row.variant.stock <= db.settings.stockAlert
  ).length

  $('outOfStockCount').textContent = rows.filter(
    row => row.variant.stock === 0
  ).length

  const search = normalize(value('stockSearch'))

  const filter = value('stockFilter')

  const filtered = rows.filter(({ product, variant }) => {
    const matches = normalize(
      `${product.name} ${variant.size} ${variant.color}`
    ).includes(search)

    if (!matches) return false

    if (filter === 'empty') {
      return variant.stock === 0
    }

    if (filter === 'low') {
      return variant.stock > 0 && variant.stock <= db.settings.stockAlert
    }

    if (filter === 'available') {
      return variant.stock > 0
    }

    return true
  })

  $('stockTable').innerHTML =
    filtered
      .map(({ product, variant }) => {
        const status = stockStatus(variant.stock)

        return `

                <tr>

                    <td>${escapeHTML(product.name)}</td>

                    <td>${escapeHTML(variant.size)}</td>

                    <td>${escapeHTML(variant.color)}</td>

                    <td>

                        <input
                            type="number"
                            min="0"
                            step="1"
                            value="${variant.stock}"
                            aria-label="Actualizar stock">

                    </td>

                    <td>

                        <span class="status-badge ${status.className}">

                            ${status.label}

                        </span>

                    </td>

                    <td>

                        <button
                            class="edit-button"
                            data-action="update-stock"
                            data-id="${escapeHTML(product.id)}"
                            data-variant="${escapeHTML(variant.id)}">

                            Guardar

                        </button>

                    </td>

                </tr>
            `
      })
      .join('') || '<tr><td colspan="6">No se encontraron variantes.</td></tr>'
}

function updateStock (button) {
  const product = db.products.find(product => product.id === button.dataset.id)

  const variant = product?.variants.find(
    variant => variant.id === button.dataset.variant
  )

  const input = button.closest('tr').querySelector('input[type="number"]')

  const stock = Number(input.value)

  if (!variant || input.value === '' || !Number.isInteger(stock) || stock < 0) {
    notify('Ingresá una cantidad válida.', 'warning')

    return
  }

  variant.stock = stock

  reconcileCart()

  saveAndRender('Stock actualizado.')
}

$('stockSearch').addEventListener('input', renderStock)

$('stockFilter').addEventListener('change', renderStock)

/* ==================================================
   24. PROMOCIONES
================================================== */

function renderPromotions () {
  const activeIds = activePromotions().map(promotion => promotion.id)

  $('promotionsList').innerHTML =
    db.promotions
      .map(
        promotion => `

            <article class="promotion-card">

                <div class="promotion-info">

                    <h3>${escapeHTML(promotion.name)}</h3>

                    <p>${escapeHTML(promotion.description)}</p>

                    <span class="promotion-discount">
                        ${promotion.discount}% OFF
                    </span>

                    <p>

                        ${
                          promotion.categoryId === 'todos'
                            ? 'Todos los productos'
                            : escapeHTML(categoryLabel(promotion.categoryId))
                        }

                    </p>

                    <p>
                        ${escapeHTML(promotion.start || 'Sin fecha de inicio')}
                        —
                        ${escapeHTML(promotion.end || 'Sin fecha de fin')}
                    </p>

                    <span class="status-badge ${
                      activeIds.includes(promotion.id)
                        ? 'status-active'
                        : 'status-inactive'
                    }">

                        ${
                          activeIds.includes(promotion.id)
                            ? 'Activa'
                            : 'No vigente'
                        }

                    </span>

                </div>

                <div class="item-actions">

                    <button
                        class="edit-button"
                        data-action="edit-promotion"
                        data-id="${escapeHTML(promotion.id)}">

                        Editar

                    </button>

                    <button
                        class="draft-button"
                        data-action="toggle-promotion"
                        data-id="${escapeHTML(promotion.id)}">

                        ${promotion.active ? 'Desactivar' : 'Activar'}

                    </button>

                    <button
                        class="delete-button"
                        data-action="delete-promotion"
                        data-id="${escapeHTML(promotion.id)}">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </article>

        `
      )
      .join('') || emptyMessage('Todavía no creaste promociones.')
}

function resetPromotionForm () {
  $('promotionForm').reset()

  $('editingPromotionId').value = ''

  $('promotionFormTitle').textContent = 'Crear promoción'
}

$('promotionForm').addEventListener('submit', event => {
  event.preventDefault()

  const start = value('promoStart')

  const end = value('promoEnd')

  const discount = Number(value('promoDiscount'))

  if (start && end && start > end) {
    notify(
      'La fecha de finalización debe ser posterior o igual al inicio.',
      'warning'
    )

    return
  }

  if (!value('promoName') || discount < 0 || discount > 100) {
    notify('Revisá el nombre y el descuento.', 'warning')

    return
  }

  const promotion = {
    id: value('editingPromotionId') || uid(),

    name: value('promoName'),

    description: value('promoDescription'),

    discount,

    categoryId: value('promoCategory'),

    start,

    end,

    active: checked('promoActive')
  }

  const index = db.promotions.findIndex(item => item.id === promotion.id)

  if (index >= 0) {
    db.promotions[index] = promotion
  } else {
    db.promotions.unshift(promotion)
  }

  if (saveAndRender('Promoción guardada.')) {
    resetPromotionForm()
  }
})

function editPromotion (id) {
  const promotion = db.promotions.find(item => item.id === id)

  if (!promotion) return

  $('editingPromotionId').value = id

  $('promotionFormTitle').textContent = 'Editar promoción'

  $('promoName').value = promotion.name

  $('promoDescription').value = promotion.description

  $('promoDiscount').value = promotion.discount

  $('promoCategory').value = promotion.categoryId

  $('promoStart').value = promotion.start

  $('promoEnd').value = promotion.end

  $('promoActive').checked = promotion.active

  $('promotionForm').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

function deletePromotion (id) {
  confirmAction(
    'Eliminar promoción',
    'Se eliminará la promoción y su descuento.',
    () => {
      db.promotions = db.promotions.filter(promotion => promotion.id !== id)

      if (saveAndRender('Promoción eliminada.')) {
        resetPromotionForm()
      }
    }
  )
}

/* ==================================================
   25. PERSONALIZAR TIENDA - ADMINISTRACIÓN
================================================== */

function fillCustomizationForm () {
  const custom = db.customization

  $('customHeroTitle').value = custom.heroTitle.replace(/\n/g, ' ')

  $('customHeroDescription').value = custom.heroDescription

  $('customAnnouncementActive').checked = custom.announcementActive

  $('customAnnouncement').value = custom.announcement

  $('customAbout').value = custom.about

  $('customPrimaryColor').value = validColor(custom.primaryColor)

  $('customAccentColor').value = validColor(custom.accentColor)

  customHeroImage = custom.heroImage

  customAboutImage = custom.aboutImage

  $('heroImagePreview').innerHTML = imageTag(customHeroImage, 'Portada')

  $('aboutImagePreview').innerHTML = imageTag(customAboutImage, 'Local')
}

$('customHeroImage').addEventListener('change', () => {
  uploadSingleImage(
    'customHeroImage',
    image => {
      customHeroImage = image

      $('heroImagePreview').innerHTML = imageTag(image, 'Nueva portada')
    },
    1600,
    1200
  )
})

$('customAboutImage').addEventListener('change', () => {
  uploadSingleImage(
    'customAboutImage',
    image => {
      customAboutImage = image

      $('aboutImagePreview').innerHTML = imageTag(
        image,
        'Nueva imagen del local'
      )
    },
    1200,
    1200
  )
})

$('customizeForm').addEventListener('submit', event => {
  event.preventDefault()

  if (activeUploads > 0) {
    notify('Esperá la carga de las imágenes.', 'warning')

    return
  }

  db.customization = {
    heroTitle: value('customHeroTitle'),

    heroDescription: value('customHeroDescription'),

    heroImage: customHeroImage,

    announcementActive: checked('customAnnouncementActive'),

    announcement: value('customAnnouncement'),

    about: value('customAbout'),

    aboutImage: customAboutImage,

    primaryColor: value('customPrimaryColor'),

    accentColor: value('customAccentColor')
  }

  saveAndRender('La personalización de la tienda fue actualizada.')
})

$('resetCustomization').addEventListener('click', () => {
  confirmAction(
    'Restaurar diseño',
    'Se restaurarán los textos, colores e imágenes originales.',
    () => {
      db.customization = clone(INITIAL_DATA.customization)

      if (saveAndRender('Diseño restaurado.')) {
        fillCustomizationForm()
      }
    }
  )
})

/* ==================================================
   26. ADMINISTRACIÓN DE SUCURSALES
================================================== */

function renderAdminBranches () {
  $('branchesList').innerHTML =
    db.branches
      .map(
        branch => `

            <article class="admin-branch-card">

                <i
                    class="fa-solid fa-store"
                    style="color:var(--accent-dark);font-size:24px">
                </i>

                <div class="branch-info">

                    <h3>${escapeHTML(branch.name)}</h3>

                    <p>
                        ${escapeHTML(branch.address)}
                        ${escapeHTML(branch.city)}
                    </p>

                    <p>${escapeHTML(branch.hours)}</p>

                    <span class="status-badge ${
                      branch.visible ? 'status-active' : 'status-inactive'
                    }">

                        ${branch.visible ? 'Visible' : 'Oculta'}

                    </span>

                </div>

                <div class="item-actions">

                    <button
                        class="edit-button"
                        data-action="edit-branch"
                        data-id="${escapeHTML(branch.id)}">

                        Editar

                    </button>

                    <button
                        class="delete-button"
                        data-action="delete-branch"
                        data-id="${escapeHTML(branch.id)}">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </article>

        `
      )
      .join('') || emptyMessage('No hay sucursales registradas.')
}

function resetBranchForm () {
  $('branchForm').reset()

  $('editingBranchId').value = ''

  $('branchFormTitle').textContent = 'Agregar sucursal'
}

$('branchForm').addEventListener('submit', event => {
  event.preventDefault()

  if (!value('branchName') || !value('branchAddress')) return

  const branch = {
    id: value('editingBranchId') || uid(),

    name: value('branchName'),

    address: value('branchAddress'),

    city: value('branchCity'),

    hours: value('branchHours'),

    phone: value('branchPhone'),

    map: value('branchMap'),

    visible: checked('branchVisible')
  }

  const index = db.branches.findIndex(item => item.id === branch.id)

  if (index >= 0) {
    db.branches[index] = branch
  } else {
    db.branches.push(branch)
  }

  if (saveAndRender('Sucursal guardada.')) {
    resetBranchForm()
  }
})

function editBranch (id) {
  const branch = db.branches.find(item => item.id === id)

  if (!branch) return

  $('editingBranchId').value = id

  $('branchFormTitle').textContent = 'Editar sucursal'

  $('branchName').value = branch.name

  $('branchAddress').value = branch.address

  $('branchCity').value = branch.city

  $('branchHours').value = branch.hours

  $('branchPhone').value = branch.phone

  $('branchMap').value = branch.map

  $('branchVisible').checked = branch.visible

  $('branchForm').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

function deleteBranch (id) {
  confirmAction(
    'Eliminar sucursal',
    'La sucursal dejará de aparecer en la tienda.',
    () => {
      db.branches = db.branches.filter(branch => branch.id !== id)

      if (saveAndRender('Sucursal eliminada.')) {
        resetBranchForm()
      }
    }
  )
}

$('cancelBranchEdit').addEventListener('click', resetBranchForm)

/* ==================================================
   27. CONFIGURACIÓN GENERAL
================================================== */

function fillSettingsForm () {
  const settings = db.settings

  $('settingsStoreName').value = settings.storeName

  $('settingsEmail').value = settings.email

  $('settingsWhatsapp').value = settings.whatsapp

  $('settingsInstagram').value = settings.instagram

  $('settingsCurrency').value = settings.currency

  $('settingsStockAlert').value = settings.stockAlert

  $('settingsShowPrices').checked = settings.showPrices

  $('settingsShowOutOfStock').checked = settings.showOutOfStock

  $('settingsCartEnabled').checked = settings.cartEnabled
}

$('settingsForm').addEventListener('submit', event => {
  event.preventDefault()

  const whatsapp = value('settingsWhatsapp').replace(/\D/g, '')

  if (whatsapp && (whatsapp.length < 10 || whatsapp.length > 15)) {
    notify(
      'Ingresá un número de WhatsApp válido con código de país.',
      'warning'
    )

    return
  }

  if (!value('settingsStoreName')) {
    notify('Ingresá el nombre comercial.', 'warning')

    return
  }

  db.settings = {
    storeName: value('settingsStoreName'),

    email: value('settingsEmail'),

    whatsapp,

    instagram: value('settingsInstagram'),

    currency: value('settingsCurrency'),

    stockAlert: Math.max(
      1,
      Math.floor(Number(value('settingsStockAlert')) || 3)
    ),

    showPrices: checked('settingsShowPrices'),

    showOutOfStock: checked('settingsShowOutOfStock'),

    cartEnabled: checked('settingsCartEnabled')
  }

  saveAndRender('Configuración guardada.')
})

/* ==================================================
   28. RESTAURAR MAQUETA
================================================== */

$('resetDemo').addEventListener('click', () => {
  confirmAction(
    'Restaurar maqueta',
    'Se eliminarán los cambios realizados y se recuperarán los datos de demostración.',
    () => {
      db = clone(INITIAL_DATA)

      currentFilter = 'todos'
      currentCategory = 'todos'
      currentSearch = ''
      currentSort = 'recent'
      onlyPromotions = false

      $('globalSearch').value = ''
      $('sortProducts').value = 'recent'

      if (!saveAndRender('Maqueta restaurada correctamente.')) return

      resetProductForm()
      resetCategoryForm()
      resetPromotionForm()
      resetBranchForm()

      fillCustomizationForm()
      fillSettingsForm()

      showAdminSection('dashboard')
    }
  )
})

/* ==================================================
   29. EVENTOS DINÁMICOS
================================================== */

document.addEventListener('click', event => {
  const button = event.target.closest(
    '[data-action], [data-section], [data-go], [data-filter]'
  )

  if (!button || button.disabled) return

  if (button.dataset.section) {
    if (button.dataset.section === 'add-product') {
      resetProductForm()
    }

    showAdminSection(button.dataset.section)

    return
  }

  if (button.dataset.go) {
    if (button.dataset.go === 'add-product') {
      resetProductForm()
    }

    showAdminSection(button.dataset.go)

    return
  }

  if (button.dataset.filter) {
    setFilter(button.dataset.filter)

    closeDrawers()

    return
  }

  const action = button.dataset.action

  const id = button.dataset.id

  switch (action) {
    case 'view-product':
      openProduct(id)

      break

    case 'browse-category':
      currentFilter = 'todos'
      currentCategory = id
      currentSearch = ''
      onlyPromotions = false

      $('globalSearch').value = ''

      $('categoryFilter').value = id

      renderCatalog()

      $('catalogo').scrollIntoView({
        behavior: 'smooth'
      })

      break

    case 'change-image': {
      const product = getSelectedProduct()

      const index = Number(button.dataset.index)

      if (product?.images[index]) {
        $('detailImage').removeAttribute('data-fallback')

        $('detailImage').src =
          safeImage(product.images[index]) || placeholderImage()

        $$('#detailThumbnails button').forEach(item =>
          item.classList.remove('active')
        )

        button.classList.add('active')
      }

      break
    }

    case 'select-size': {
      selectedSize = button.dataset.size

      const product = getSelectedProduct()

      const variants = product.variants.filter(
        variant => variant.size === selectedSize
      )

      const selected =
        variants.find(
          variant => variant.color === selectedColor && variant.stock > 0
        ) ||
        variants.find(variant => variant.stock > 0) ||
        variants[0]

      selectedColor = selected?.color || ''

      selectedQuantity = 1

      renderProductOptions()

      break
    }

    case 'select-color':
      selectedColor = button.dataset.color

      selectedQuantity = 1

      renderProductOptions()

      break

    case 'cart-plus':
      changeCartQuantity(id, 1)

      break

    case 'cart-minus':
      changeCartQuantity(id, -1)

      break

    case 'cart-remove':
      db.cart = db.cart.filter(item => item.id !== id)

      if (saveData()) {
        renderCart()
        notify('Producto eliminado del carrito.')
      }

      break

    case 'remove-image':
      editingImages.splice(Number(button.dataset.index), 1)

      renderImagePreviews()

      break

    case 'remove-variant':
      editingVariants = editingVariants.filter(variant => variant.id !== id)

      renderVariants()

      break

    case 'edit-product':
      editProduct(id)

      break

    case 'delete-product':
      deleteProduct(id)

      break

    case 'move-draft':
      changeProductStatus(id, 'draft')

      break

    case 'publish-draft':
      changeProductStatus(id, 'published')

      break

    case 'edit-category':
      editCategory(id)

      break

    case 'delete-category':
      deleteCategory(id)

      break

    case 'update-stock':
      updateStock(button)

      break

    case 'edit-promotion':
      editPromotion(id)

      break

    case 'delete-promotion':
      deletePromotion(id)

      break

    case 'toggle-promotion': {
      const promotion = db.promotions.find(item => item.id === id)

      if (promotion) {
        promotion.active = !promotion.active

        saveAndRender(
          promotion.active ? 'Promoción activada.' : 'Promoción desactivada.'
        )
      }

      break
    }

    case 'edit-branch':
      editBranch(id)

      break

    case 'delete-branch':
      deleteBranch(id)

      break

    default:
      break
  }
})

$$('.mobile-navigation nav a').forEach(link => {
  link.addEventListener('click', closeDrawers)
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeDrawers()

    $('searchPanel').hidden = true
  }
})

/* ==================================================
   30. RENDERIZADO DEL PANEL
================================================== */

function renderAdmin () {
  renderDashboard()

  renderAdminProducts()

  renderAdminCategories()

  renderStock()

  renderPromotions()

  renderAdminBranches()
}

function renderAll () {
  renderStore()

  renderAdmin()
}

/* ==================================================
   31. INICIALIZACIÓN
================================================== */

function initializeApp () {
  $('storeView').hidden = false

  $('adminView').hidden = true

  $('mobileNavigation').hidden = true

  $('cartDrawer').hidden = true

  $('pageOverlay').hidden = true

  reconcileCart()

  renderAll()

  resetProductForm()

  resetCategoryForm()

  resetPromotionForm()

  resetBranchForm()

  fillCustomizationForm()

  fillSettingsForm()

  console.log('Bartolo Indumentaria | Maqueta web inicializada')

  console.log('Desarrollo y diseño web - Lucila Studio')
}

initializeApp()

/* ==================================================
   FIN DEL ARCHIVO
   BARTOLO INDUMENTARIA
   LUCILA STUDIO
================================================== */
