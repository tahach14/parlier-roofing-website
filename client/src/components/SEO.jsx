
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://www.parlierroofingco.com'

const pageSEO = {
  '/': {
    title: 'Parlier Roofing Co. | Residential & Commercial Roofing in Parlier, CA',
    description:
      'Parlier Roofing Co. provides residential and commercial roofing solutions in Parlier, California. Explore roofing services and request a free estimate.'
  },

  '/our-works': {
    title: 'Our Works | Parlier Roofing Co. – Parlier, CA',
    description:
      'Explore residential and commercial roofing project types and roofing possibilities from Parlier Roofing Co. in Parlier, California.'
  },

  '/gallery': {
    title: 'Roofing Gallery | Parlier Roofing Co. – Parlier, CA',
    description:
      'Browse roofing materials, styles, and visual inspiration for your next roofing project. Serving Parlier, California and surrounding communities.'
  },

  '/services': {
    title: 'Roofing Services in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore TPO and PVC, torch-down, roof coatings, shingle, tile, metal roofing, and deck services from Parlier Roofing Co. Request a free estimate.'
  },

  '/contact': {
    title: 'Contact Parlier Roofing Co. | Free Roofing Estimate',
    description:
      'Contact Parlier Roofing Co. in Parlier, CA for residential and commercial roofing services. Call (559) 572-3526 or request a free estimate.'
  }
}

const serviceSEO = {
  tpoTitle: {
    title: 'TPO & PVC Roofing in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore TPO and PVC roofing systems for flat and low-slope properties in Parlier, CA. Contact Parlier Roofing Co. for a free estimate.'
  },

  torchTitle: {
    title: 'Torch-Down Roofing in Parlier, CA | Parlier Roofing Co.',
    description:
      'Learn about torch-down roofing for flat and low-slope properties. Contact Parlier Roofing Co. in Parlier, California for a roofing estimate.'
  },

  coatingsTitle: {
    title: 'Roof Coatings in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore roof coating solutions for suitable existing roof surfaces in Parlier, CA. Contact Parlier Roofing Co. to discuss your project.'
  },

  shingleTitle: {
    title: 'Shingle Roofing in Parlier, CA | Parlier Roofing Co.',
    description:
      'Looking for shingle roofing in Parlier, CA? Explore shingle roofing options for residential properties with Parlier Roofing Co.'
  },

  tileTitle: {
    title: 'Tile Roofing in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore tile roofing solutions for residential properties in Parlier, California. Contact Parlier Roofing Co. to discuss your roofing project.'
  },

  metalTitle: {
    title: 'Metal Roofing in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore metal roofing options for residential and commercial properties in Parlier, CA. Contact Parlier Roofing Co. for an estimate.'
  },

  decksTitle: {
    title: 'Roof Deck Services in Parlier, CA | Parlier Roofing Co.',
    description:
      'Explore roof deck and outdoor deck project solutions in Parlier, California. Contact Parlier Roofing Co. to discuss your project.'
  }
}

function updateMeta(attribute, key, content) {
  let tag = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  )

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}

export default function SEO() {
  const location = useLocation()

  useEffect(() => {
    const pathname =
      location.pathname.replace(/\/+$/, '') || '/'

    const slug = pathname.split('/').filter(Boolean).pop()

    const seo = pathname.startsWith('/services/')
      ? serviceSEO[slug] || {
          title: 'Roofing Services | Parlier Roofing Co.',
          description:
            'Explore roofing services from Parlier Roofing Co. in Parlier, California.'
        }
      : pageSEO[pathname] || pageSEO['/']

    const canonicalURL = `${SITE_URL}${pathname === '/' ? '/' : pathname}`

    document.title = seo.title

    updateMeta('name', 'description', seo.description)

    updateMeta('property', 'og:title', seo.title)
    updateMeta('property', 'og:description', seo.description)
    updateMeta('property', 'og:type', 'website')
    updateMeta('property', 'og:url', canonicalURL)
    updateMeta('property', 'og:site_name', 'Parlier Roofing Co.')

    updateMeta('name', 'twitter:card', 'summary')
    updateMeta('name', 'twitter:title', seo.title)
    updateMeta('name', 'twitter:description', seo.description)

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', canonicalURL)
  }, [location.pathname])

  return null
}
