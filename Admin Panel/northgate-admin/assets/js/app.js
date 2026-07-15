const drawer=document.querySelector(".application-drawer");
const overlay=document.querySelector(".drawer-overlay");

document.querySelectorAll(".action-btn").forEach(btn=>{

btn.onclick=()=>{

drawer.classList.add("active");
overlay.classList.add("active");

};

});

document.querySelector(".close-drawer").onclick=()=>{

drawer.classList.remove("active");
overlay.classList.remove("active");

};

overlay.onclick=()=>{

drawer.classList.remove("active");
overlay.classList.remove("active");

};

const tabs=document.querySelectorAll(".tab-btn");

tabs.forEach(tab=>{

tab.onclick=()=>{

document.querySelectorAll(".tab-btn").forEach(btn=>btn.classList.remove("active"));

document.querySelectorAll(".tab-content").forEach(content=>content.classList.remove("active"));

tab.classList.add("active");

document.getElementById(tab.dataset.tab).classList.add("active");

};

});

const rows=document.querySelectorAll("tbody tr");

rows.forEach(row=>{

row.querySelector(".view-btn").onclick=()=>{

drawer.classList.add("active");

overlay.classList.add("active");

document.getElementById("drawerName").innerText=row.dataset.name;

document.getElementById("drawerApplication").innerText="Application "+row.dataset.id;

document.getElementById("drawerEmail").innerText=row.dataset.email;

document.getElementById("drawerProvince").innerText=row.dataset.province;

document.getElementById("drawerPackage").innerText=row.dataset.package;

document.getElementById("drawerAmount").innerText=row.dataset.amount;

};

});

const statusSelect = document.getElementById("statusSelect");
const currentStatus = document.getElementById("currentStatus");
const updateStatusBtn = document.getElementById("updateStatusBtn");

updateStatusBtn.onclick = () => {

    const value = statusSelect.value;

    currentStatus.className = "status";

    if(value === "approved"){

        currentStatus.classList.add("approved");
        currentStatus.innerText = "Approved";

    }

    if(value === "pending"){

        currentStatus.classList.add("pending");
        currentStatus.innerText = "Pending Review";

    }

    if(value === "rejected"){

        currentStatus.classList.add("rejected");
        currentStatus.innerText = "Rejected";

    }

    if(value === "processing"){

        currentStatus.style.background="#E8F1FF";
        currentStatus.style.color="#2563EB";
        currentStatus.innerText="Processing";

    }

};

const modal=document.querySelector(".document-modal");

document.querySelectorAll(".doc-view").forEach(btn=>{

btn.onclick=()=>{

modal.style.display="flex";

};

});

document.querySelector(".close-preview").onclick=()=>{

modal.style.display="none";

};

modal.onclick=(e)=>{

if(e.target===modal){

modal.style.display="none";

}

};

/*==========================
ACTION MENU
==========================*/

document.querySelectorAll(".action-toggle").forEach(toggle=>{

    toggle.onclick=(e)=>{

        e.stopPropagation();

        document.querySelectorAll(".action-dropdown").forEach(item=>{

            if(item!==toggle.parentElement){

                item.classList.remove("active");

            }

        });

        toggle.parentElement.classList.toggle("active");

    }

});

document.addEventListener("click",()=>{

    document.querySelectorAll(".action-dropdown").forEach(item=>{

        item.classList.remove("active");

    });

});

/*=========================
BULK ACTIONS
==========================*/

const bulkBar=document.querySelector(".bulk-action-bar");

const selectAll=document.getElementById("selectAll");

const rowChecks=document.querySelectorAll(".row-check");

const selectedCount=document.getElementById("selectedCount");

function updateSelection(){

let total=0;

rowChecks.forEach(check=>{

if(check.checked){

total++;

}

});

selectedCount.innerText=total;

if(total>0){

bulkBar.classList.add("active");

}else{

bulkBar.classList.remove("active");

}

}

selectAll.onchange=()=>{

rowChecks.forEach(check=>{

check.checked=selectAll.checked;

});

updateSelection();

}

rowChecks.forEach(check=>{

check.onchange=updateSelection;

});