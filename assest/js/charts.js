var options = {
  series: [
    {
      name: 'برنامج اللغة الإنجليزية',
      data: [120, 135, 150, 160, 175, 180, 190, 200, 210]
    },
    {
      name: 'برنامج اللغة التركية',
      data: [80, 95, 100, 110, 130, 140, 150, 155, 160]
    },
    {
      name: 'برنامج اللغة العربية',
      data: [90, 100, 105, 115, 125, 130, 135, 140, 145]
    }
  ],
  chart: {
    type: 'bar',
    height: 350
  },
  colors: ['#C71585', '#8B004B', '#D02090'], 
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'dark',
      type: 'vertical',
      shadeIntensity: 0.7,
      gradientToColors: ['#C0C0C0', '#000000', '#C0C0C0'],
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100]
    }
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '55%',
      borderRadius: 5,
      borderRadiusApplication: 'end'
    }
  },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  xaxis: {
    categories: ['فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر']
  },
  yaxis: {
    title: {
      text: 'عدد الطلاب'
    }
  },
  tooltip: {
    y: {
      formatter: function(val) {
        return val + " طالب";
      }
    }
  }
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();


        

var options = {
  series: [1500, 1200, 900, 700, 400], // أرباح بالدولار لكل نوع كورس
  chart: {
    width: 500,
    type: 'pie',
  },
  labels: [
    'كورسات اللغة الإنجليزية',
    'كورسات اللغة التركية',
    'كورسات اللغة العربية',
    'كورسات التحضير للتوفل',
    'كورسات التحضير للتومر'
  ],
  fill: {
    type: 'solid' // ألوان ثابتة بدون تدرج
  },
  colors: [
    '#C71585', // فوشيا أساسي
    '#8B004B', // فوشيا غامق
    '#D02090', // فوشيا أفتح
    '#A00060', // فوشيا غامق آخر
    '#E75480'  // وردي قريب للفوشيا
  ],
  responsive: [
    {
      breakpoint: 480,
      options: {
        chart: {
          width: 350
        },
        legend: {
          position: 'bottom'
        }
      }
    }
  ],
  tooltip: {
    y: {
      formatter: function(val) {
        return "$ " + val + " دولار";
      }
    }
  }
};

var chart = new ApexCharts(document.querySelector("#chart1"), options);
chart.render();