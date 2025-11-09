const API_ENDPOINT = 'https://vernanbackend.ezlab.in/api/contact-us/'

export async function submitContactForm(formData) {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      }),
    })

    if (response.ok) {
      const data = await response.json()
      return {
        success: true,
        data: data,
        message: 'Form Submitted'
      }
    } else {
      // Handle different error status codes
      let errorMessage = 'Failed to submit form'
      if (response.status === 400) {
        errorMessage = 'Invalid form data. Please check your inputs.'
      } else if (response.status === 422) {
        errorMessage = 'Validation failed. Please check your inputs.'
      } else if (response.status >= 500) {
        errorMessage = 'Server error. Please try again later.'
      }
      throw new Error(errorMessage)
    }
  } catch (error) {
    console.error('Error submitting contact form:', error)
    return {
      success: false,
      error: error.message,
      message: error.message || 'Failed to submit form. Please try again.'
    }
  }
}