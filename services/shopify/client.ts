// Minimal typed Shopify Storefront client skeleton

import fetch from 'cross-fetch'

const STOREFRONT_API_ENDPOINT = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_URL || ''
const STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || ''

export async function storefront<T = any>(query: string, variables?: Record<string, any>): Promise<T> {
  if (!STOREFRONT_API_ENDPOINT) {
    throw new Error('Missing STOREFRONT_API_ENDPOINT')
  }

  const res = await fetch(STOREFRONT_API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN
    },
    body: JSON.stringify({ query, variables })
  })

  const json = await res.json()
  if (json.errors) {
    throw new Error(JSON.stringify(json.errors))
  }
  return json.data
}
