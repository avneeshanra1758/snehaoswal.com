/**
 * Sneha Oswal — Site-wide configuration
 * Update phone/email here; all pages reference these values.
 */
const SITE_CONFIG = {
    name: 'Sneha Oswal',
    brand: 'Sneha Oswal - Premium Pune Escorts',
    url: 'https://snehaoswal.com',
    phone: '+917507864161',
    phoneDisplay: '+91-7507864161',
    whatsapp: '917507864161',
    email: 'contact@snehaoswal.com',
    city: 'Pune',
    region: 'Maharashtra',
    country: 'IN',
    geo: { lat: 18.5204, lng: 73.8567 },
    whatsappMessage: 'Hello, I would like to book a companion in Pune.'
};

function getWhatsAppUrl(message) {
    const text = encodeURIComponent(message || SITE_CONFIG.whatsappMessage);
    return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${text}`;
}

function getTelUrl() {
    return `tel:${SITE_CONFIG.phone}`;
}
