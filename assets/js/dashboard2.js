var chart1Options = {
    series: [{
        name: 'Earning',
        data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5]
    }],
    chart: {
        height: 300,
        type: 'line',
        dropShadow: {
            enabled: true,
            top: 10,
            left: 15,
            blur: 6,
            color: '#0b1dfc',
            opacity: 0.1
        },
        toolbar: {
            show: false
        },
        sparkline: {
            enabled: false
        },
    },
    stroke: {
        width: 7,
        curve: 'smooth'
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#0d01c2'],
            shadeIntensity: 1,
            type: 'horizontal',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100]
        },
    },
    markers: {
        size: 4,
        colors: ["#060157"],
        strokeColors: "#fff",
        strokeWidth: 2,
        hover: {
            size: 7,
        }
    },
    xaxis: {
        labels: {
            style: {
                fontSize: '10px',
                fontFamily: 'Baloo Paaji 2, cursive',
            }
        }
    },
    yaxis: {
        labels: {
            style: {
                fontSize: '10px',
                fontFamily: 'Baloo Paaji 2, cursive',
            }
        }
    }
};

var chart1 = new ApexCharts(document.querySelector("#chart1"), chart1Options);
chart1.render();


function downloadChart1AsPdf() {
    var dataURL = chart1.dataURI().then(({ imgURI, blob }) => {
        var pdf = new jsPDF();
        pdf.addImage(imgURI, 'PNG', 0, 0);
        pdf.save("chart1.pdf");
    })
}

var chart2Options = {
    series: [44, 55, 66, 77],
    chart: {
        width: '100%',
        height: 300,
        type: 'donut',
        dropShadow: {
            enabled: true,
            top: 10,
            left: 5,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
    },
    labels: ['Item A', 'Item B', 'Item C', 'Item D'],
    dataLabels: {
        enabled: false
    },
    fill: {
        type: 'gradient',
    },
    legend: {
        fontFamily: 'Baloo Paaji 2, cursive',
        fontWeight: 600,
        position: 'bottom',
        horizontalAlign: 'center',
        itemMargin: {
            horizontal: 5,
            vertical: 0
        },
        formatter: function(val, opts) {
            return val + " - " + opts.w.globals.series[opts.seriesIndex]
        }
    },
    responsive: [{
        breakpoint: 480,
        options: {
            chart: {
                width: 150
            },
            legend: {
                position: 'bottom'
            }
        }
    }]
};

var chart2 = new ApexCharts(document.querySelector("#chart2"), chart2Options);
chart2.render();


var chart3options = {
    series: [{
        data: [44, 55, 41, 64, 22, 43, 21]
    }, {
        data: [53, 32, 33, 52, 13, 44, 32]
    }],
    chart: {
        type: 'bar',
        height: 260,
        dropShadow: {
            enabled: true,
            top: 5,
            left: 5,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
        toolbar: {
            show: false
        },
        sparkline: {
            enabled: true
        },
    },
    plotOptions: {
        bar: {
            horizontal: true,
            dataLabels: {
                position: 'top',
            },
        }
    },
    dataLabels: {
        enabled: true,
        offsetX: -6,
        style: {
            fontSize: '12px',
            colors: ['#fff']
        }
    },
    stroke: {
        show: true,
        width: 1,
        colors: ['#fff']
    },
    colors: ['#160ad0', '#1455e6'],
    xaxis: {
        categories: [2001, 2002, 2003, 2004, 2005, 2006, 2007],
    },
};

//var chart3 = new ApexCharts(document.querySelector("#chart3"), chart3options);
//chart3.render();

var options4 = {
    series: [{
        name: 'Sale',
        data: [80, 50, 30, 40, 100, 20],
    }, {
        name: 'Purchase',
        data: [20, 30, 40, 80, 20, 80],
    }],
    chart: {
        height: 250,
        type: 'radar',
        dropShadow: {
            enabled: true,
            top: 15,
            left: 15,
            blur: 6,
            color: '#0b1dfc',
            opacity: 0.1
        },
        toolbar: {
            show: false
        },
        sparkline: {
            enabled: false
        },
    },
    stroke: {
        width: 2
    },
    fill: {
        opacity: 0.1
    },
    markers: {
        size: 0
    },
    xaxis: {
        categories: ['2011', '2012', '2013', '2014', '2015', '2016']
    }
};

var chart3 = new ApexCharts(document.querySelector("#chart3"), options4);
chart3.render();