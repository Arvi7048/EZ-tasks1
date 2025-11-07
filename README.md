# Vernan Contact Form

A responsive React single-page application with a contact form integrated with the Vernan backend API.

## Features

- ✅ Responsive design for multiple screen sizes (480p, 720p, 1080p, iPad, MacBook)
- ✅ Form validation (empty fields and email validation)
- ✅ API integration with success/error handling
- ✅ Modern UI with smooth transitions
- ✅ Single-page web application

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

3. Build for production:
```bash
npm run build
```

## API Endpoint

- **URL**: https://vernanbackend.ezlab.in/api/contact-us (try without trailing slash if 404)
- **Alternative URLs to try**:
  - `https://vernanbackend.ezlab.in/api/contact-us/` (with trailing slash)
  - `https://vernanbackend.ezlab.in/api/contactus` (without hyphen)
  - `https://vernanbackend.ezlab.in/contact-us/` (without /api/)
- **Method**: POST
- **Content-Type**: application/json

**Note**: If you get a 404 error, the endpoint URL might be incorrect. Please verify the correct endpoint with the API provider.

## Form Fields

- Name (required)
- Email (required, validated)
- Phone (required)
- Message (required)

## Validation

- All fields are required (front-end validation)
- Email format validation (front-end validation)
- Empty form submission is not allowed

## Success Response

When the API returns status 200, the form displays "Form Submitted" message and clears all fields.

## Responsive Breakpoints

- **Mobile**: 480px and below
- **720p**: 481px - 720px
- **1080p**: 721px - 1080px
- **iPad**: 1081px - 2732px
- **MacBook**: 1440px and above

## Project Structure

```
task 1/
├── package.json
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── components/
│   │   ├── ContactForm.js
│   │   └── ContactForm.css
│   └── index.js
└── README.md
```

## Postman Collection

For testing the API, create a Postman request with:
- **Method**: POST
- **URL**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Arvind",
  "email": "test@example.com",
  "phone": "908765498",
  "message": "Hi"
}
```

