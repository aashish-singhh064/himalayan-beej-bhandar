# Himalayan Beej Bhandar

A responsive React + Vite starter website for Himalayan Beej Bhandar, Jeetpur Simara, Nepal.

## Requirements
- Node.js LTS
- Visual Studio Code
- Git (for publishing through GitHub)

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open Terminal > New Terminal.
5. Run:

```bash
npm install
npm run dev
```

6. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build check
```bash
npm run build
```

The production website files will be created in `dist/`.

## Publish free with Cloudflare Pages
1. Create a GitHub account at https://github.com/ and a Cloudflare account at https://dash.cloudflare.com/.
2. Create a new GitHub repository named `himalayan-beej-bhandar`.
3. Upload the extracted project files to that repository.
4. In Cloudflare, open Workers & Pages > Create > Pages > Connect to Git.
5. Select your GitHub repository.
6. Use these build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

## Important launch notes
- The current cart prepares an order enquiry and opens WhatsApp. It does not yet save orders to a database.
- Prices are intentionally shown as "Price on request"; no shop prices or stock figures were provided.
- The catalogue currently uses illustrative emoji artwork. Replace it with real product photographs and verified product details before launch.
- Customer accounts, database, admin dashboard, stock reservation, multilingual content, payment integrations, automated notifications and backups are planned for the next development stages.
- Confirm all product labels and usage information with the product packaging/manufacturer. Follow local regulations and label directions for crop-protection products.
