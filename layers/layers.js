var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PROJETNANDO_1 = new ol.format.GeoJSON();
var features_PROJETNANDO_1 = format_PROJETNANDO_1.readFeatures(json_PROJETNANDO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROJETNANDO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROJETNANDO_1.addFeatures(features_PROJETNANDO_1);
var lyr_PROJETNANDO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROJETNANDO_1, 
                style: style_PROJETNANDO_1,
                popuplayertitle: 'PROJET NANDO',
                interactive: true,
    title: 'PROJET NANDO<br />\
    <img src="styles/legend/PROJETNANDO_1_0.png" /> 23 - 93<br />\
    <img src="styles/legend/PROJETNANDO_1_1.png" /> 93 - 162<br />\
    <img src="styles/legend/PROJETNANDO_1_2.png" /> 162 - 231<br />\
    <img src="styles/legend/PROJETNANDO_1_3.png" /> 231 - 301<br />\
    <img src="styles/legend/PROJETNANDO_1_4.png" /> 301 - 370<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_PROJETNANDO_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_PROJETNANDO_1];
lyr_PROJETNANDO_1.set('fieldAliases', {'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'POP_NANDO_': 'POP_NANDO_', 'SUP': 'SUP', 'DENSITE': 'DENSITE', });
lyr_PROJETNANDO_1.set('fieldImages', {'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'POP_NANDO_': 'Range', 'SUP': 'TextEdit', 'DENSITE': 'TextEdit', });
lyr_PROJETNANDO_1.set('fieldLabels', {'Nom': 'inline label - always visible', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'POP_NANDO_': 'inline label - always visible', 'SUP': 'no label', 'DENSITE': 'no label', });
lyr_PROJETNANDO_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});