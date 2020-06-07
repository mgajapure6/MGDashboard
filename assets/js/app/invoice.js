// data for the sparklines that appear below header area
var sparklineData = [47, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46];

var options = {
    series: [{
        data: randomizeArray(sparklineData)
    }],
    chart: {
        type: 'area',
        height: 160,
        sparkline: {
            enabled: true
        },
        dropShadow: {
            enabled: true,
            top: -7,
            left: -7,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
    },
    stroke: {
        curve: 'straight'
    },
    fill: {
        opacity: 0.3,
    },
    yaxis: {
        min: 0
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#ef5350'],
            shadeIntensity: 0,
            type: 'vertical',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100]
        },
    },
    stroke: {
        width: 0,
    },
    title: {
        text: '$424,652',
        offsetX: 0,
        style: {
            fontSize: '24px',
        }
    },
    subtitle: {
        text: 'Unpaid',
        offsetX: 0,
        style: {
            fontSize: '14px',
        }
    }
};




var chart = new ApexCharts(document.querySelector("#chart-spark1"), options);
chart.render();

var optionsSpark2 = {
    series: [{
        data: randomizeArray(sparklineData)
    }],
    chart: {
        type: 'area',
        height: 160,
        sparkline: {
            enabled: true
        },
        dropShadow: {
            enabled: true,
            top: -7,
            left: -7,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
    },
    stroke: {
        curve: 'straight'
    },
    fill: {
        opacity: 0.3,
    },
    yaxis: {
        min: 0
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#0ac019'],
            shadeIntensity: 0,
            type: 'vertical',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100]
        },
    },
    stroke: {
        width: 0,
    },
    title: {
        text: '$235,312',
        offsetX: 0,
        style: {
            fontSize: '24px',
        }
    },
    subtitle: {
        text: 'Paid',
        offsetX: 0,
        style: {
            fontSize: '14px',
        }
    }
};

var chartSpark2 = new ApexCharts(document.querySelector("#chart-spark2"), optionsSpark2);
chartSpark2.render();

var optionsSpark3 = {
    series: [{
        data: randomizeArray(sparklineData)
    }],
    chart: {
        type: 'area',
        height: 160,
        sparkline: {
            enabled: true
        },
        dropShadow: {
            enabled: true,
            top: -7,
            left: -7,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
    },
    stroke: {
        curve: 'straight'
    },
    fill: {
        opacity: 0.3
    },
    xaxis: {
        crosshairs: {
            width: 1
        },
    },
    yaxis: {
        min: 0
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#f1002c'],
            shadeIntensity: 0,
            type: 'vertical',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100]
        },
    },
    stroke: {
        width: 0,
    },
    // colors: ['#f1002c'],
    title: {
        text: '$135,965',
        offsetX: 0,
        style: {
            fontSize: '24px',

        }
    },
    subtitle: {
        text: 'Overdue',
        offsetX: 0,
        style: {
            fontSize: '14px',
        }
    }
};

var chartSpark3 = new ApexCharts(document.querySelector("#chart-spark3"), optionsSpark3);
chartSpark3.render();

var optionsSpark4 = {
    series: [{
        data: randomizeArray(sparklineData)
    }],
    chart: {
        type: 'area',
        height: 160,
        sparkline: {
            enabled: true
        },
        dropShadow: {
            enabled: true,
            top: -7,
            left: -7,
            blur: 3,
            color: '#0b1dfc',
            opacity: 0.1
        },
    },
    stroke: {
        curve: 'straight'
    },
    fill: {
        opacity: 0.3
    },
    xaxis: {
        crosshairs: {
            width: 1
        },
    },
    yaxis: {
        min: 0
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#ff3d00'],
            shadeIntensity: 0,
            type: 'vertical',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100]
        },
    },
    stroke: {
        width: 0,
    },
    // colors: ['#f1002c'],
    title: {
        text: '$5,965',
        offsetX: 0,
        style: {
            fontSize: '24px',
        }
    },
    subtitle: {
        text: 'Partially Paid',
        offsetX: 0,
        style: {
            fontSize: '14px',
        }
    }
};

var chartSpark4 = new ApexCharts(document.querySelector("#chart-spark4"), optionsSpark4);
chartSpark4.render();

var options8 = {
    series: [53, 67],
    chart: {
        type: 'radialBar',
        width: 150,
        height: 150,
        sparkline: {
            enabled: true
        }
    },
    dataLabels: {
        enabled: false
    },
    plotOptions: {
        radialBar: {
            hollow: {
                margin: 0,
                size: '50%'
            },
            track: {
                margin: 1
            },
            dataLabels: {
                show: false
            }
        }
    }
};

//var chart8 = new ApexCharts(document.querySelector("#chart-spark4"), options8);
//chart8.render();

var options7 = {
    series: [45],
    chart: {
        type: 'radialBar',
        width: 150,
        height: 150,
        sparkline: {
            enabled: true
        }
    },
    dataLabels: {
        enabled: false
    },
    plotOptions: {
        radialBar: {
            hollow: {
                margin: 0,
                size: '50%'
            },
            track: {
                margin: 0
            },
            dataLabels: {
                show: false
            }
        }
    }
};

//var chart7 = new ApexCharts(document.querySelector("#chart-spark4"), options7);
//chart7.render();

var options9 = {
    series: [43, 32, 12, 9],
    chart: {
        type: 'donut',
        width: 160,
        height: 160,
        sparkline: {
            enabled: true
        }
    },
    stroke: {
        width: 1
    },
    tooltip: {
        fixed: {
            enabled: false
        },
    }
};

//var chart9 = new ApexCharts(document.querySelector("#chart-spark4"), options9);
//chart9.render();



function randomizeArray(arg) {
    var array = arg.slice();
    var currentIndex = array.length,
        temporaryValue, randomIndex;

    while (0 !== currentIndex) {

        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex -= 1;

        temporaryValue = array[currentIndex];
        array[currentIndex] = array[randomIndex];
        array[randomIndex] = temporaryValue;
    }

    return array;
}