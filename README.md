# Mohseen Ali — Portfolio

Personal developer portfolio built with React and Vite. It presents my background, technical skills, training, certifications, projects and contact form.

## Technology

- React 19 and Vite
- Tailwind CSS
- Framer Motion and GSAP
- React Icons
- Contact form connected to a Spring Boot REST API

## Run locally

1. Install Node.js 22 or a compatible current LTS release.
2. Install dependencies with `npm ci`.
3. Start the development server with `npm run dev`.
4. Create a production build with `npm run build`.

## Contact API configuration

The contact form uses `VITE_CONTACT_API_URL` as its backend base URL. For local development, create a `.env.local` file and set:

```env
VITE_CONTACT_API_URL=http://localhost:8080
```

The deployed site currently defaults to the portfolio contact API URL when this variable is not provided. Do not put database passwords, API secrets or other private credentials in Vite environment variables: Vite exposes variables prefixed with `VITE_` to the browser bundle.

## Deployment

The frontend is deployed on Vercel. The production contact API must allow the deployed frontend origin through its CORS configuration and must have its database environment variables configured on the backend hosting platform.
