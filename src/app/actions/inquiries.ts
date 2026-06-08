'use server'

import { STRAPI } from '@/lib/api/client'

export interface InquiryResult {
  success: boolean
  error?: string
}

export async function submitAcquireInquiry(
  _prevState: InquiryResult | null,
  formData: FormData,
): Promise<InquiryResult> {
  const artworkId = formData.get('artworkId') as string

  const submission = {
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phone: formData.get('phone') || null,
    organizationOrIndividual: formData.get('organizationOrIndividual'),
    message: formData.get('message'),
    howDidYouHear: formData.get('howDidYouHear'),
  }

  if (!submission.fullName || !submission.email) {
    return { success: false, error: 'Full name and email are required.' }
  }

  try {
    const res = await fetch(`${STRAPI}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          type: 'purchase',
          artwork: artworkId,
          submission,
          submittedAt: new Date().toISOString(),
        },
      }),
    })

    if (!res.ok) {
      const text = await res.text()
      console.error('Strapi inquiry error:', text)
      return { success: false, error: 'Submission failed. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Inquiry submit error:', err)
    return { success: false, error: 'Network error. Please try again.' }
  }
}

export async function submitApplicationInquiry(
  _prevState: InquiryResult | null,
  formData: FormData,
): Promise<InquiryResult> {
  const submission = {
    institutionName: formData.get('institution'),
    contactName: formData.get('contact'),
    email: formData.get('email'),
    institutionType: formData.get('type') || null,
    message: formData.get('message'),
  }

  if (!submission.institutionName || !submission.email) {
    return { success: false, error: 'Institution name and email are required.' }
  }

  try {
    const res = await fetch(`${STRAPI}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          type: 'general',
          submission,
          submittedAt: new Date().toISOString(),
        },
      }),
    })

    if (!res.ok) {
      const text = await res.text()
      console.error('Strapi application inquiry error:', text)
      return { success: false, error: 'Submission failed. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Application inquiry submit error:', err)
    return { success: false, error: 'Network error. Please try again.' }
  }
}

export async function submitNonprofitInquiry(
  _prevState: InquiryResult | null,
  formData: FormData,
): Promise<InquiryResult> {
  const artworkId = formData.get('artworkId') as string

  const submission = {
    organizationName: formData.get('organizationName'),
    contactName: formData.get('contactName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    nonprofitStatusEin: formData.get('nonprofitStatusEin'),
    spaceDescription: formData.get('spaceDescription'),
    organizationMission: formData.get('organizationMission'),
    whyThisPiece: formData.get('whyThisPiece'),
    message: formData.get('message'),
  }

  if (!submission.organizationName || !submission.email) {
    return { success: false, error: 'Organization name and email are required.' }
  }

  try {
    const res = await fetch(`${STRAPI}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          type: 'donation',
          artwork: artworkId,
          submission,
          submittedAt: new Date().toISOString(),
        },
      }),
    })

    if (!res.ok) {
      const text = await res.text()
      console.error('Strapi inquiry error:', text)
      return { success: false, error: 'Submission failed. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Inquiry submit error:', err)
    return { success: false, error: 'Network error. Please try again.' }
  }
}
