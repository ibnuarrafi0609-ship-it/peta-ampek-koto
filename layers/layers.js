var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupanlahan_1 = new ol.format.GeoJSON();
var features_tutupanlahan_1 = format_tutupanlahan_1.readFeatures(json_tutupanlahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_1.addFeatures(features_tutupanlahan_1);
var lyr_tutupanlahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_1, 
                style: style_tutupanlahan_1,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_1_0.png" /> 1,00<br />\
    <img src="styles/legend/tutupanlahan_1_1.png" /> hutan<br />\
    <img src="styles/legend/tutupanlahan_1_2.png" /> hutan\'<br />\
    <img src="styles/legend/tutupanlahan_1_3.png" /> kebun<br />\
    <img src="styles/legend/tutupanlahan_1_4.png" /> pasir<br />\
    <img src="styles/legend/tutupanlahan_1_5.png" /> pemukiman<br />\
    <img src="styles/legend/tutupanlahan_1_6.png" /> permukiman<br />\
    <img src="styles/legend/tutupanlahan_1_7.png" /> sawah<br />\
    <img src="styles/legend/tutupanlahan_1_8.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_tutupanlahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_tutupanlahan_1];
lyr_tutupanlahan_1.set('fieldAliases', {'id': 'id', 'Nilai_cp': 'Nilai_cp', 'tupan_laha': 'tupan_laha', });
lyr_tutupanlahan_1.set('fieldImages', {'id': 'TextEdit', 'Nilai_cp': 'TextEdit', 'tupan_laha': 'TextEdit', });
lyr_tutupanlahan_1.set('fieldLabels', {'id': 'no label', 'Nilai_cp': 'inline label - always visible', 'tupan_laha': 'inline label - always visible', });
lyr_tutupanlahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});