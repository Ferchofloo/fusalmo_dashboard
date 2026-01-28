document.addEventListener('DOMContentLoaded', function () {
    

    if (typeof Highcharts === 'undefined') {
        console.error('Error: Highcharts no se ha cargado. Verifica tu conexión a internet o los scripts en index.html');
        return;
    }


    Highcharts.chart('chartEducation', {
        chart: { type: 'column' },
        title: { text: 'Progreso en Formación y STEAM' },
        subtitle: { text: 'Comparativa: Meta vs. Logro' },
        xAxis: {
            categories: [
                'Pruebas Suficiencia', 
                'Kits Educativos', 
                'Intención STEAM', 
                'Consultas Modalidad'
            ],
            crosshair: true
        },
        yAxis: { min: 0, title: { text: 'Participantes' } },
        tooltip: { shared: true },
        series: [{
            name: 'Meta Planeada',
            data: [200, 200, 510, 510],
            color: '#95a5a6'
        }, {
            name: 'Logro Acumulado',
            data: [210, 200, 997, 1985],
            color: '#3498db',
            dataLabels: { enabled: true }
        }]
    });

    Highcharts.chart('chartSupport', {
        chart: { type: 'bar' },
        title: { text: 'Soporte Psicosocial y Salvaguardia' },
        xAxis: {
            categories: [
                'Apoyo Emocional', 
                'Charlas Salvaguardia', 
                'Quejas Recibidas'
            ]
        },
        yAxis: { title: { text: 'Cantidad' } },
        series: [{
            name: 'Meta',
            data: [200, 1700, 0],
            color: '#95a5a6'
        }, {
            name: 'Alcanzado',
            data: [280, 1985, 0],
            color: '#27ae60' 
        }]
    });

    Highcharts.chart('chartImpact', {
        chart: { type: 'bar' }, 
        title: { text: 'Alcance de Beneficiarios Indirectos' },
        subtitle: { text: 'Impacto Masivo (Resultado 2)' },
        xAxis: {
            categories: ['Resultado 1', 'Resultado 2'],
            title: { text: null }
        },
        yAxis: { 
            title: { text: 'Personas Alcanzadas' },
            type: 'logarithmic' 
        },
        tooltip: { shared: true },
        series: [{
            name: 'Meta Original',
            data: [500, 6000],
            color: '#7f8c8d'
        }, {
            name: 'Logro Real',
            data: [554, 97922],
            color: '#3498db'
        }]
    });

});