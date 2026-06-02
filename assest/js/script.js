let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

// toggle_sidebar.addEventListener("click", () => {
//     let sidebarWidth = window.getComputedStyle(sidebar).width;
//     if (sidebarWidth === "250px") {
//         sidebar.style.width = "0";
//         content.style.marginRight = "0";
//     } else {
//         sidebar.style.width = "250px";
//         content.style.marginRight = "250px";
//     }
// });


// حدث عند الضغط على زر التبديل
toggle_sidebar.addEventListener("click", () => {
    
    // الحصول على قيمة الخاصية right للـ sidebar
    let sidebarRight = window.getComputedStyle(sidebar).right;

    // إذا كان العرض أكبر من 767px (شاشات كبيرة - كمبيوتر)
    if (window.innerWidth > 767) {

        if (sidebarRight === "0px") {
            // إخفاء الشريط الجانبي
            sidebar.style.right = "-250px";
            content.style.marginRight = "0";
        } else {
            // إظهار الشريط الجانبي
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }

    } else {
        // إذا كان العرض أصغر من أو يساوي 767px (موبايل أو تابلت)
        if (sidebarRight === "0px") {
            // إخفاء الشريط الجانبي
            sidebar.style.right = "-250px";
        } else {
            // إظهار الشريط الجانبي
            sidebar.style.right = "0";
        }
    }

});





let messagescontainer = document.getElementById('messages-container');
let messagesarea = document.getElementById('messages-area');

messagescontainer.addEventListener("click" , function(){
  messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
});

let bellcontainer = document.getElementById('bell-container');
let bellarea = document.getElementById('bell-area');

bellcontainer.addEventListener("click" , function(){
  bellarea.style.display = bellarea.style.display === "block" ? "none" : "block";
});








new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'
        },{
            extend: 'excel',
            text: 'اكسل'
        },{
            extend: 'pdf',
            text: 'نسخ'
        },{
            extend: 'print',
            text: 'طباعة'
        },
    ],
    layout: {
        topStart: 'buttons'
    }
});