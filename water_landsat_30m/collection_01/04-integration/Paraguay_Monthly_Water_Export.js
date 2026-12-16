/*****************************************************************
 * PARAGUAY
 * NATIONAL EXPORT — MONTHLY water classification (MapBiomas Format B)
 *
 * Combines the 42 final tiles (versiones_finales_clasificacion.xlsx) into a
 * national mosaic by year/month and exports 1-band images to the
 * ImageCollection destination:
 *   projects/.../PLATAFORMA/Bolivia-water-monthly-v1/water_monthly_{YYYY}_{MM}
 *
 * FORMAT B (per exported image):
 *   - 1 Image = 1 month, 1 band (uint8)
 *   - Band: water
 *   - Pixel values: THE VALUE ENCODES THE MONTH OF DETECTION (Jan=1 … Dec=12).
 *     That is, where water is present (source classes 1–3), the pixel value
 *     is the number of the month represented by that image; all other pixels
 *     are masked (no data).
 *   - Properties: version, band_format, data_type, month, year
 *
 ****************************************************************/

// =================================================================
// PARAMETERS
// =================================================================
var y_start = 2017; // Change according to the start year
var y_end   = 2017; // Change according to the end year

/*
GIS04 = 2005 - 2009
GIS07 = 2010 - 2014
FERNANDO = 2015 - 2019
EDDER = 2020 - 2024
REGINO = 2025
*/

var RUN_MODE = 'export_year';  // 'preview' | 'export_year'
var PREVIEW_YEAR = 2017;    // year to preview
var PREVIEW_MONTH = 1;


var COLLECTION_VERSION = 'v1';   // metadata property: version
var THEME         = 'water';
var BAND_NAME     = 'water_monthly';
var BAND_FORMAT   = 'water_monthly';
var DATA_TYPE     = 'monthly';
var MODULE        = 'Water';
var TERRITORY     = 'PARAGUAY';
var SOURCE        = 'MAPBIOMAS';
var COLLECTION_ID = 1;

var SCALE = 30;



// Destination: Format A is ONE image (not an ImageCollection)
var EXPORT_ROOT = 'projects/mapbiomas-paraguay/assets/WATER/COLLECTION-1/INTEGRATION/paraguay-col1-water-monthly-v1/';

// var country_boundary_asset = 'projects/mapbiomas-bolivia/assets/AUXILIARY-DATA/VECTOR/Limites_plataforma_col4/pais'
var country_boundary_asset = 'projects/mapbiomas-paraguay/assets/WATER/AUXILIARY_DATA/geometria_limite_py'

// var INPUT_asset = 'projects/mapbiomas-bolivia/assets/WATER/COLLECTION-4/01-SURFACE/05-water-integration-v1'
var INPUT_asset = 'projects/mapbiomas-paraguay/assets/WATER/COLLECTION-1/01-RESULT/POSTPROCESSING/03-gap-02'



// Monthly palette (Jan → Dec), consistent with the Format B specification:
// blues (austral summer / beginning of the year) → browns (end of the year).
var MONTH_PALETTE = [
  '08306b', // 1  Jan
  '2171b5', // 2  Feb
  '4292c6', // 3  Mar
  '6baed6', // 4  Apr
  'c6dbef', // 5  May
  'e8c39e', // 6  Jun
  'd9a066', // 7  Jul
  'cc7a30', // 8  Aug
  'b5651d', // 9  Sep
  '99400f', // 10 Oct
  '7a2f0a', // 11 Nov
  '5a1f05'  // 12 Dec
];

// Valid values: 1–12 (month of detection). Masked pixels = no data.
var VIS_WATER = { min: 1, max: 12, palette: MONTH_PALETTE };


// =================================================================
// BASE LAYERS
// =================================================================
var regionExport = ee.FeatureCollection(country_boundary_asset);
var regionExportMask = ee.Image().paint(regionExport,1);
var input_water = ee.ImageCollection(INPUT_asset)


var years = [];
for (var y = y_start; y <= y_end; y++) years.push(y);

var months = [];
for (var m = 1; m <= 12; m++) months.push(m);


// Image composition

// var annualImages = {};

// years.forEach(function(year) {

//   var mosaicYear = input_water.filter(ee.Filter.eq('year', year)).mosaic();

//   annualImages[year] = mosaicYear.gte(1).and(mosaicYear.lte(3));
// });
// print(annualImages)
// fdg
function buildNationalMonth(year, month) {

  // Annual image corresponding to the year
  var annualImage = input_water
    .filter(ee.Filter.eq('year', year))
    .first();

  // Original monthly band: w_1, w_2, ..., w_12
  var source = annualImage.select('w_' + month);

  // Only the classes representing WATER:
  // 1 = Water detected
  // 2 = Water included (observed)
  // 3 = Water included (not observed)
  var waterMask = source
    .gte(1)
    .and(source.lte(3));

  // Create an image whose value is ALWAYS the month number
  // and retain it only where water is present.
  var monthlyWater = ee.Image.constant(month)
    .updateMask(waterMask)
    .rename(BAND_NAME)
    .toUint8();

  return monthlyWater;
}

if (RUN_MODE === 'preview') {
  previewMonth(PREVIEW_YEAR, PREVIEW_MONTH);
} else if (RUN_MODE === 'export_year') {
   years.forEach(function(year) {
     months.forEach(function(month){
       exportMonthly(year, month);
     })
  });
} /*else if (RUN_MODE === 'export_all') {
  exportAllYears();
}*/



// =================================================================
// PREVIEW (to verify the data before exporting)
// =================================================================
function previewMonth(year, month) {

  // year_preview.forEach(function(year){
  // var img_y = img_annual_multiBand.select('classification_'+year)
  var img = buildNationalMonth(year, month);

  Map.addLayer(img, VIS_WATER,
    'MONTHLY water '+ year + '_' + monthPadded(month) + ' (pixel = ' + month + ')', true);

  // print('Preview', monthlyIndex(year, month));
  // print('water pixel value (month):', month);
  // print('bands:', img.bandNames());
  // print('properties:', img.propertyNames());
}



// =================================================================
// EXPORT (single multiband image)
// =================================================================

function exportMonthly(year, month) {
  var idx = THEME + '_monthly_' + year + '_' + monthPadded(month);
  var img = buildNationalMonth(year, month);
  var img_export = setMonthlyMetadata(img, year, month);
  Export.image.toAsset({
    image: img_export,
    description: idx,
    assetId: EXPORT_ROOT +  idx,
    region: regionExport,
    scale: SCALE,
    maxPixels: 1e13,
    pyramidingPolicy: { '.default': 'mode' }
  });
  print('Task:', idx, '→', EXPORT_ROOT + idx);
}


/** MapBiomas Format B metadata. */
function setMonthlyMetadata(img, year, month) {
  var mm = monthPadded(month);
  var idx = THEME + '_monthly_' + year + '_' + mm;
  return img.set({
    version: COLLECTION_VERSION,
    collection_id: COLLECTION_ID,
    band_format: BAND_FORMAT,
    data_type: DATA_TYPE,
    month: mm,
    year: year,
    module: MODULE,
    source: SOURCE,
    territory: TERRITORY,
    system_index: idx,
    variable: 'Water Monthly'
  });
}


function monthPadded(m) {
  return (m < 10 ? '0' : '') + m;
}

Map.centerObject(ee.FeatureCollection(country_boundary_asset),7)
