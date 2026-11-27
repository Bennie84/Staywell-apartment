# Staywell

A responsive short-let booking experience for curated apartments in Gwarinpa, Abuja, built with React, Vite, Tailwind CSS, Framer Motion, Swiper and Leaflet.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` creates a production bundle. `npm run lint` checks the source, and `npm test` runs the focused availability and location tests.

## Demo features

- Browse stays, filter and sort listings, save favourites, and view apartment details, amenities and OpenStreetMap locations.
- Check apartment calendars and reserve a stay with guest contact details. A local demo checkout simulates card or transfer payment, then confirms the reservation without collecting financial credentials.
- Manage listings, reservations, and manual date blocks in the host dashboard at `/admin`.
- The host demo login is `admin@staywell.com` / `staywell123`.

The demo stores listings, reservations, availability blocks and the demo admin session in browser local storage. This is a frontend prototype, not secure authentication or a shared booking database: before production, connect an API and database, enforce date-overlap constraints transactionally on the server, and replace demo admin authentication with a secure identity provider and authorization checks. The demo payment service is isolated in `src/demoPayments.js`; replace it with a server-created Paystack transaction and verified webhook before accepting real payments. Hosts can add listing photos with an image URL or upload a local image (up to 2 MB); uploads are stored as data URLs in browser storage for this prototype. Photos and map tiles load from external services. Sample stays are located in Gwarinpa, Abuja; hosts can set exact listing addresses and map coordinates.
