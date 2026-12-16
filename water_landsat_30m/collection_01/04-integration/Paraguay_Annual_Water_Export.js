/*****************************************************************
 * NATIONAL EXPORT — ANNUAL water classification (MapBiomas Format A)
 *
 * Derived from the monthly script (Format B). Converts the monthly
 * classifications from the 42 final tiles into a national ANNUAL product
 * and exports it as ONE multiband image (Format A).
 *
 * FORMAT A (single exported image):
 *   - 1 Image with N bands (one per year), uint8.
 *   - Band: classification_{year} (e.g., classification_1998 … classification_2025).
 *   - Pixel value: 1 = WATER PRESENCE in that year. All other pixels are masked (no data).
 *   - Masked ONLY to the water surface.
 *   - Aggregation rule: a pixel is classified as annual water if water was
 *     present in >= FREQ_MIN_MONTHS months of the year (>= 6 = >= 50% of the year).
 *   - Properties: version, band_format, collection_id, data_type, format,
 *     module, submodule, source, territory, variable.
 *
 ****************************************************************/

// =================================================================
// PARAMETERS
// =================================================================
var y_start = 1985;
var y_end   = 2025;

var RUN_MODE = 'preview';   // 'preview' | 'export'
var PREVIEW_YEARS = [1985,2025];    // years to preview

// --- Monthly-to-annual conversion rule ----------------------------
// A pixel is classified as "annual water" if water (classes 1–3) was present
// in >= FREQ_MIN_MONTHS months of the year. 6 = 50% of the year.
var FREQ_MIN_MONTHS = 6;

// --- Format A metadata (CONFIRM version / collection_id) ---------
var VERSION_STR   = 'v1';                            // Format A: version is a STRING
var COLLECTION_ID = 1;                               // integer
var DATA_TYPE     = 'annual';
var FORMAT_STR    = 'classification_multiband_image';
var BAND_FORMAT   = 'classification_{year}';
var MODULE        = 'Water';
var SUBMODULE     = 'Water';
var SOURCE        = 'MAPBIOMAS';
var TERRITORY     = 'PARAGUAY';
var VARIABLE      = 'Water Surface';

var SCALE = 30;


// Destination: Format A is ONE image (not an ImageCollection)
var EXPORT_ROOT ='projects/mapbiomas-paraguay/assets/WATER/COLLECTION-1/INTEGRATION/';
var EXPORT_ASSET_NAME = 'paraguay-col1-water-annual-v1';

// var country_boundary_asset = 'projects/mapbiomas-bolivia/assets/AUXILIARY-DATA/VECTOR/Limites_plataforma_col4/pais'
var country_boundary_asset = 'projects/mapbiomas-paraguay/assets/WATER/AUXILIARY_DATA/geometria_limite_py'

// var INPUT_asset = 'projects/mapbiomas-bolivia/assets/WATER/COLLECTION-4/01-SURFACE/04-retrieve-remap-bol'
var INPUT_asset = 'projects/mapbiomas-paraguay/assets/WATER/COLLECTION-1/01-RESULT/POSTPROCESSING/03-gap-02'

// Visualization
var VIS_ANNUAL = { min: 1, max: 1, palette: ['0000ff'] };  // water presence = blue
var VIS_FREQ = { min: 1, max: 12, palette: [
  'f7fbff','deebf7','c6dbef','9ecae1','6baed6',
  '4292c6','2171b5','08519c','08306b','041f4a','021028','010818'
] };



// =================================================================
// BASE LAYERS
// =================================================================
var regionExport = ee.FeatureCollection(country_boundary_asset);
var regionExportMask = ee.Image().paint(regionExport,1);
var input_water = ee.ImageCollection(INPUT_asset)


var years = [];
for (var y = y_start; y <= y_end; y++) years.push(y);

// Image composition
var img_annual = ee.ImageCollection.fromImages(

  years.map(function(year){

    var classif_y = input_water.filter(ee.Filter.eq('year',year)).mosaic()

    var freq_classif = classif_y.gte(1).and(classif_y.lte(3)).reduce(ee.Reducer.sum())

    var classif_annual = freq_classif.gte(FREQ_MIN_MONTHS)
                                     .selfMask()
                                     .updateMask(regionExportMask)
                                     .rename('classification_'+year)
                                     .byte();

    return classif_annual
  })
).toBands()

var bandNames = years.map(function(year) {
  return 'classification_' + year;
})

var img_annual_multiBand = img_annual.rename(bandNames)


if (RUN_MODE === 'preview') {
  previewAnnual(PREVIEW_YEARS);
} else if (RUN_MODE === 'export') {
  exportAnnual();
}




// =================================================================
// PREVIEW (to verify the data before exporting)
// =================================================================
function previewAnnual(year_preview) {

  year_preview.forEach(function(year){
  var img_y = img_annual_multiBand.select('classification_'+year)

  Map.addLayer(img_y, VIS_ANNUAL,
    'ANNUAL water ' + year + ' (freq >= ' + FREQ_MIN_MONTHS + ' months)', false);
  // Map.addLayer(freq, VIS_FREQ,
  //   'Frequency of months with water ' + year + ' (1–12)', false);
  })
}


// =================================================================
// EXPORT (single multiband image)
// =================================================================
function exportAnnual() {
  var img = setAnnualMetadata(img_annual_multiBand)
  Export.image.toAsset({
    image: img,
    description: EXPORT_ASSET_NAME,
    assetId: EXPORT_ROOT + EXPORT_ASSET_NAME,
    region: regionExport,
    scale: SCALE,
    maxPixels: 1e13,
    pyramidingPolicy: { '.default': 'mode' }
  });
  print('Annual task:', EXPORT_ASSET_NAME, '→', EXPORT_ROOT + EXPORT_ASSET_NAME);
  print('  bands:', img.bandNames());
  print('  properties:', img.propertyNames());
}

/** MapBiomas Format A metadata. */
function setAnnualMetadata(img) {
  return img.set({
    version: VERSION_STR,
    band_format: BAND_FORMAT,
    collection_id: COLLECTION_ID,
    data_type: DATA_TYPE,
    format: FORMAT_STR,
    module: MODULE,
    submodule: SUBMODULE,
    source: SOURCE,
    territory: TERRITORY,
    variable: VARIABLE
  });
}
