# Crystal Clear website migration

## What will change
- Rebuild the Crystal Clear service website at `/` from the supplied archive, keeping its existing business information, product catalogue, FAQs, contact details, and visual identity.
- Preserve the product photo details, responsive navigation, FAQ interaction, enquiry validation, and phone, WhatsApp, and email actions.
- Bring over the brand and product images, favicon, social preview image, and page metadata.
- Keep the enquiry form user-directed: it prepares a WhatsApp message or email; the source has no data storage or server submission.

## Technical details
- Use the project's existing TanStack Start home page and pinned framework versions; keep migrated site code grouped together.
- Recreate the source styles through the global design tokens and stylesheet, and port only source files and assets needed by the website.
- Do not enable Lovable Cloud because the archive contains no database, account system, server API, or secret-backed provider.
- Verify the preview's core sections and interactions at desktop and mobile sizes. Leave production-domain cutover pending because no destination domain was supplied.
