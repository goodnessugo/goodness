
// IMPORTANT: Replace this with the business call-centre number in international format, digits only.
// const BUSINESS_WHATSAPP = "2349034762859";
// document.getElementById('year').textContent = new Date().getFullYear();
// document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
//     document.getElementById('category').value = link.dataset.plan;
// }));

// document.getElementById('bookingForm').addEventListener('submit', function (e) {
//     e.preventDefault();
//     const data = new FormData(this);
//     const message = `Hello, I would like to make a professional enquiry.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nCategory: ${data.get('category')}\nService: ${data.get('service')}\nProject details: ${data.get('message') || 'Not provided'}\n\nPlease contact me to arrange the next step.`;
//     if (BUSINESS_WHATSAPP === "2349034762859") { alert('Website setup required: replace BUSINESS_WHATSAPP in the HTML with your business call-centre WhatsApp number.'); return; }
//     window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
// });
// document.getElementById('whatsappFloat').addEventListener('click', function (e) {
//     if (BUSINESS_WHATSAPP === "2349034762859") { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); alert('Add your business call-centre WhatsApp number in the HTML before publishing.'); }
//     else this.href = `https://wa.me/${BUSINESS_WHATSAPP}`;
// });








// Business WhatsApp number (international format, digits only)

const BUSINESS_WHATSAPP = "2349034762859";

document.addEventListener('DOMContentLoaded', function () {

    // Automatically update copyright year
    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Select service category when a plan is clicked
    document.querySelectorAll('[data-plan]').forEach(link => {
        link.addEventListener('click', function () {
            const category = document.getElementById('category');

            if (category) {
                category.value = this.dataset.plan;
            }
        });
    });

    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {

            e.preventDefault();

            const data = new FormData(this);

            const message = `Hello, I would like to make a professional enquiry.

Name: ${data.get('name')}
Email: ${data.get('email')}
Phone: ${data.get('phone')}
Category: ${data.get('category')}
Service: ${data.get('service')}
Project details: ${data.get('message') || 'Not provided'}

Please contact me to arrange the next step.`;

            const whatsappURL =
                `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        });
    }

    // Floating WhatsApp button
    const whatsappFloat = document.getElementById('whatsappFloat');

    if (whatsappFloat) {
        whatsappFloat.href = `https://wa.me/${BUSINESS_WHATSAPP}`;
        whatsappFloat.target = '_blank';
        whatsappFloat.rel = 'noopener noreferrer';
    }

});
