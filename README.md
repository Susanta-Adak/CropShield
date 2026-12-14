# CropShield demo

CropShield is a mobile-first concept for helping farmers in southern West Bengal prepare for heavy rain and dry spells. The demo combines a simulated field sensor stream (soil moisture, temperature, pH, salinity/EC, rain gauge and field water level) with sample weather to illustrate action-oriented guidance and crop suggestions. It also includes a checklist and a photo or voice check-in.

## Run locally

Open `index.html` in a modern browser. Bootstrap and Lucide icons are loaded from CDNs, so an internet connection is needed for those assets. The West Bengal map and FieldNode illustration are local SVGs and work offline. Voice input depends on browser support for the Web Speech API.

## Publish with GitHub Pages

1. Create a GitHub repository and add `index.html`, `styles.css`, `app.js`, and this README at the repository root.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
4. GitHub Pages will provide the public URL after deployment.

All weather and sensor readings shown are sample data; the sensor values change periodically to demonstrate a live device feed. The page does not connect to a real sensor or live forecast service and does not send field reports to a server. Crop matches are a transparent rules demo, not a yield model. The West Bengal pin and weather are illustrative. The map is adapted from NordNordWest’s Wikimedia Commons SVG based on US National Imagery and Mapping Agency and World Data Base II data; it is shared under CC BY-SA 3.0 Germany, and the adaptation adds an approximate Canning-area pin. FieldNode and historical/live weather inputs are simulated placeholders. The pesticide panel only demonstrates a sourced rice BPH scouting path and withholds chemical advice for other crops/pests. Verify variety, planting dates and input rates with local agricultural experts, especially for coastal saline fields.

The example rice varieties are based on ICAR's [West Bengal Kharif agro-advisory](https://www.icar.org.in/sites/default/files/Circulars/ICAR-En-Kharif-Agro-Advisories-for-Farmers-2025.pdf#page=296). The broader district contingency-plan directory is available from [ICAR-CRIDA](https://www.icar-crida.res.in/Crop_Contingency_Plan.html).


## Evidence used in the concept

- [ICAR West Bengal Kharif agro-advisory (2025)](https://www.icar.org.in/sites/default/files/Circulars/ICAR-En-Kharif-Agro-Advisories-for-Farmers-2025.pdf#page=296) for the example rice variety matches.
- [PPQS rice brown planthopper IPM package](https://ppqs.gov.in/sites/default/files/pop_for_managment_of_rice_bph.pdf#page=6) for scouting, economic threshold context, IPM-first and conditional chemical-control guidance.
- [2025 Gazette amendment to the India Insecticides Rules](https://egazette.gov.in/WriteReadData/2025/263622.pdf#page=5) for the required product-label/leaflet information: registered crops and pests, application timing, dose, re-entry and safety details.

The demo intentionally gives no pesticide dose or brand. Current registrations and product-specific label instructions must be verified before any real recommendation.


Map attribution: “India West Bengal adm location map.svg” by NordNordWest, adapted with an approximate South 24 Parganas pin, [CC BY-SA 3.0 Germany](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en). [Source file on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:India_West_Bengal_adm_location_map.svg).
