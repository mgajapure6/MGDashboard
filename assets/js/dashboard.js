var swiper = new Swiper('.card-slider', {
  spaceBetween: 10,
  effect: 'fade',
  loop: true,
  mousewheel: {
    invert: false,
  },
  // autoHeight: true,
  pagination: {
    el: '.card-slider__pagination',
    clickable: true,
  }
});

var options = {
  series: [{
    data: [130, 41, 35, 51, 120, 62, 69, 91, 148]
  }],
  chart: {
    height: 250,
    type: 'area',
    zoom: {
      enabled: false
    },
    dropShadow: {
      enabled: true,
      top: 0,
      left: 0,
      blur: 2,
      opacity: 0.3
    },
    sparkline: {
      enabled: true,
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'straight'
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: 'dark',
      gradientToColors: ['#3feafb', '#8446fc'],
      shadeIntensity: 1,
      type: 'horizontal',
      opacityFrom: 1,
      opacityTo: 1,
      // shadeIntensity: 1,
      // opacityFrom: 0.7,
      // opacityTo: 0.9,
      stops: [0, 90, 100]
    }
  },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
  }
};

var chart = new ApexCharts(document.querySelector("#chart1"), options);
chart.render();
