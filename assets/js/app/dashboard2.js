var chart1Options = {
    series: [{
        name: 'Earning',
        data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5]
    }],
    chart: {
        height: 330,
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
        height: 307,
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


var options3 = {
    series: [{
        name: 'Sale',
        data: [70, 100, 40, 30, 50, 80, 33],
    }, {
        name: 'Purchase',
        data: [100, 130, 90, 80, 90, 130, 110],
    }],
    chart: {
        height: 265,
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
    dataLabels: {
        enabled: true
    },
    plotOptions: {
        radar: {
            size: 100,
            polygons: {
                strokeColors: '#e9e9e9',
                fill: {
                    colors: ['#f8f8f8', '#fff']
                }
            }
        }
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'light',
            gradientToColors: ['#0d01c2', '#ff0059'],
            type: 'horizontal',
            opacityFrom: 1,
            opacityTo: .3,
        },
    },
    colors: ['#0d01c2', '#ff0059'],
    markers: {
        size: 4,
        colors: ['#fff'],
        strokeColor: '#0d01c2',
        strokeWidth: 2,
    },
    tooltip: {
        y: {
            formatter: function(val) {
                return val
            }
        }
    },
    xaxis: {
        categories: ['January', 'February', 'March', 'April', 'May', 'Jun', 'July']
    },
    yaxis: {
        tickAmount: 7,
        labels: {
            formatter: function(val, i) {
                if (i % 2 === 0) {
                    return val
                } else {
                    return ''
                }
            }
        }
    }
};

var chart3 = new ApexCharts(document.querySelector("#chart3"), options3);
chart3.render();

var options4 = {
    series: [{
        name: 'Net Profit',
        data: [44, 55, 57, 56, 61]
    }, {
        name: 'Revenue',
        data: [76, 85, 101, 98, 87]
    }, {
        name: 'Free Cash Flow',
        data: [35, 41, 36, 26, 45]
    }],
    chart: {
        type: 'bar',
        height: 300,
        dropShadow: {
            enabled: true,
            top: 15,
            left: 5,
            blur: 6,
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
            horizontal: false,
            columnWidth: '45%',
            endingShape: 'rounded'
        },
    },
    dataLabels: {
        enabled: false
    },
    stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
    },
    xaxis: {
        categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun'],
    },
    fill: {
        opacity: 1
    }
};

var chart4 = new ApexCharts(document.querySelector("#chart4"), options4);
chart4.render();