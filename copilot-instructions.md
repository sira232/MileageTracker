# Mileage Log (other\mileage-tracker)

Single-file PWA (`Mileage-Tracker.html`, `manifest.json`, `service-worker.js`, `icons\`) for tracking business/personal driving and producing a CRA-style vehicle logbook. No backend, no API keys, no Google services.

- **Trip recording:** Live GPS (`watchPosition`, ignores fixes with accuracy >50 m and speed jumps >250 km/h, haversine sum, screen wake lock; web apps cannot track with the screen off) or manual entry (OpenStreetMap Nominatim address search + public OSRM driving-route distance, optional round trip).
- **Trip fields:** date, start/end time, from, to, destination/client, type (business/personal), purpose (required for business), optional odometer start/end, km.
- **Report tab:** per-year business km, total km (odometer Jan 1/Dec 31 from Settings if given, else sum of trips), business %, optional yearly vehicle expenses -> estimated deductible portion. "Print / save PDF" uses `@media print` on `#report`; CSV download included.
- **Storage:** localStorage keys `mileageTrips.v1`, `mileageSettings.v1`, `mileageOdo.v1` (per year), `mileageExpenses.v1` (per year). Manual JSON backup/restore (`mileage-backup-YYYY-MM-DD.json`). Never rename keys.
- **Release:** bump `APP_VERSION` and the service worker `CACHE_NAME` together. Hosting: upload the folder contents by hand (same as Stay Mindful).
- **Backup repo:** this folder is under `other\`; follow the user's rule for Stay Mindful and do not push it to AutoBat-Backup unless the user says otherwise.
- **Limits to remember:** OSRM public demo server and Nominatim are free best-effort services (light use only); entered-trip distances are route estimates, not odometer readings.
- **Self-update:** service worker is network-first (`no-cache`); the page calls `reg.update()` on load, on return to the app and every 30 min, and reloads once on `controllerchange` (deferred while a live trip is recording or a trip is awaiting details, then applied on next visibility change).
- **Location help (v1.0.2):** `#locHelp` banner shows when the Permissions API reports geolocation denied or a GPS call returns error code 1; has steps, a best-effort Android intent button to Chrome app settings (web pages cannot open site settings directly), and Try again.
- **Address search (v1.0.3):** Photon (photon.komoot.io, free, no key, biased to the last known GPS position) first, Nominatim as fallback; results normalised to {lat, lon, label}. Google was declined (user wants free only).
- **Background gap fill (v1.0.4):** browsers stop GPS while the app is hidden. On return after >15 s during a live trip, the first good GPS fix triggers `fillGap` which adds the OSRM driving distance from the last recorded point (fallback: straight line x1.3); stored as `gapKm` and `src: 'gps+route'` on the trip.
- **Ontario-only search (v1.0.5):** Photon uses the Ontario bbox (-95.2,41.6,-74.3,56.9) and results are filtered to state === 'Ontario'; Nominatim fallback uses countrycodes=ca + bounded viewbox + the same state filter.
