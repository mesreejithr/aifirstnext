/**
 * Reads UTM parameters from the current URL
 */
export function getUTMParams(): URLSearchParams {
  if (typeof window === 'undefined') {
    return new URLSearchParams();
  }

  const urlParams = new URLSearchParams(window.location.search);
  const utmParams = new URLSearchParams();

  // Common UTM parameters
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

  utmKeys.forEach((key) => {
    const value = urlParams.get(key);
    if (value) {
      utmParams.set(key, value);
    }
  });

  return utmParams;
}

/**
 * Appends UTM parameters to a URL
 */
export function appendUTMParams(baseUrl: string, utmParams: URLSearchParams): string {
  if (utmParams.toString().length === 0) {
    return baseUrl;
  }

  try {
    const url = new URL(baseUrl);
    utmParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });
    return url.toString();
  } catch (error) {
    // If URL parsing fails, append as query string
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}${utmParams.toString()}`;
  }
}

/**
 * Gets the Razorpay URL with UTM parameters appended
 */
export function getRazorpayUrlWithUTM(baseUrl: string): string {
  const utmParams = getUTMParams();
  return appendUTMParams(baseUrl, utmParams);
}



