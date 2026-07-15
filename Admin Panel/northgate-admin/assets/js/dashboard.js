const ctx = document.getElementById('revenueChart');

new Chart(ctx, {

type:'line',

data:{

labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'],

datasets:[{

label:'Revenue',

data:[12000,18000,15000,25000,30000,34000,42000,50000],

borderColor:'#18B66B',

backgroundColor:'rgba(24,182,107,.15)',

fill:true,

tension:.4,

pointRadius:5,

pointBackgroundColor:'#18B66B'

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:false
}

},

scales:{

x:{

grid:{
display:false
}

},

y:{

beginAtZero:true,

grid:{
color:'#EEF2F7'
}

}

}

}

});