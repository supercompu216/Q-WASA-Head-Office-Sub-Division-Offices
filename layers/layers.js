var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_QWASAAssetsPolygon_1 = new ol.format.GeoJSON();
var features_QWASAAssetsPolygon_1 = format_QWASAAssetsPolygon_1.readFeatures(json_QWASAAssetsPolygon_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QWASAAssetsPolygon_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QWASAAssetsPolygon_1.addFeatures(features_QWASAAssetsPolygon_1);
var lyr_QWASAAssetsPolygon_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QWASAAssetsPolygon_1, 
                style: style_QWASAAssetsPolygon_1,
                popuplayertitle: 'QWASA Assets Polygon',
                interactive: true,
                title: '<img src="styles/legend/QWASAAssetsPolygon_1.png" /> QWASA Assets Polygon'
            });
var format_QWASAAssetsPoint_2 = new ol.format.GeoJSON();
var features_QWASAAssetsPoint_2 = format_QWASAAssetsPoint_2.readFeatures(json_QWASAAssetsPoint_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QWASAAssetsPoint_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QWASAAssetsPoint_2.addFeatures(features_QWASAAssetsPoint_2);
var lyr_QWASAAssetsPoint_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QWASAAssetsPoint_2, 
                style: style_QWASAAssetsPoint_2,
                popuplayertitle: 'QWASA Assets Point',
                interactive: true,
                title: '<img src="styles/legend/QWASAAssetsPoint_2.png" /> QWASA Assets Point'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_QWASAAssetsPolygon_1.setVisible(true);lyr_QWASAAssetsPoint_2.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_QWASAAssetsPolygon_1,lyr_QWASAAssetsPoint_2];
lyr_QWASAAssetsPolygon_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_QWASAAssetsPoint_2.set('fieldAliases', {'id': 'id', });
lyr_QWASAAssetsPolygon_1.set('fieldImages', {'id': 'Range', 'Name': 'TextEdit', });
lyr_QWASAAssetsPoint_2.set('fieldImages', {'id': 'TextEdit', });
lyr_QWASAAssetsPolygon_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_QWASAAssetsPoint_2.set('fieldLabels', {'id': 'no label', });
lyr_QWASAAssetsPoint_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});