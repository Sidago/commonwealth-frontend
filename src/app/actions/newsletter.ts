'use server'

import { STRAPI } from '@/lib/api/client'

export interface NewsletterResult {
  success: boolean
  error?: string
}

export async function subscribeToNewsletter(
  _prevState: NewsletterResult | null,
  formData: FormData,
): Promise<NewsletterResult> {
  const email = (formData.get('email') as string)?.trim()

  if (!email) {
    return { success: false, error: 'Email address is required.' }
  }

  try {
    const res = await fetch(`${STRAPI}/api/newsletter-subscribers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          email,
          subscribedAt: new Date().toISOString(),
        },
      }),
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      // Strapi returns 400 with a unique constraint error when already subscribed
      const isAlreadySubscribed =
        res.status === 400 &&
        JSON.stringify(body).toLowerCase().includes('unique')
      if (isAlreadySubscribed) {
        return { success: true }
      }
      console.error('Newsletter subscribe error:', body)
      return { success: false, error: 'Subscription failed. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Newsletter subscribe error:', err)
    return { success: false, error: 'Network error. Please try again.' }
  }
}
