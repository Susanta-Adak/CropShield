# CropShield demo

CropShield is a mobile-first concept for helping farmers in southern West Bengal prepare for heavy rain and dry spells. The demo combines a simulated field sensor stream (soil moisture, temperature, pH, salinity/EC, rain gauge and field water level) with sample weather to illustrate action-oriented guidance and crop suggestions. It also includes a checklist and a photo or voice check-in.

## Run locally

Open `index.html` in a modern browser. Bootstrap and Lucide icons are loaded from CDNs, so an internet connection is needed for those assets. Voice input depends on browser support for the Web Speech API.

## Publish with GitHub Pages

1. Create a GitHub repository and add `index.html`, `styles.css`, `app.js`, and this README at the repository root.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
4. GitHub Pages will provide the public URL after deployment.

All weather and sensor readings shown are sample data; the sensor values change periodically to demonstrate a live device feed. The page does not connect to a real sensor or live forecast service and does not send field reports to a server. Crop suggestions are a screening concept, not a guarantee. Verify variety, planting dates and input rates with local agricultural experts, especially for coastal saline fields.

The example rice varieties are based on ICAR's [West Bengal Kharif agro-advisory](https://www.icar.org.in/sites/default/files/Circulars/ICAR-En-Kharif-Agro-Advisories-for-Farmers-2025.pdf#page=296). The broader district contingency-plan directory is available from [ICAR-CRIDA](https://www.icar-crida.res.in/Crop_Contingency_Plan.html).
