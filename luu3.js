/* TAB DISPLAY FUNCTION */
function openTab(tab){
    let x=document.getElementsByClassName("tabContent");
    for(let i=0;i<x.length;i++){x[i].style.display="none";}
    document.getElementById(tab).style.display="block";
}

/* EXPORT TO EXCEL */
function exportExcel(id,file="export.xls"){
    let table=document.getElementById(id).outerHTML;
    let url='data:application/vnd.ms-excel,'+escape(table);
    let a=document.createElement('a');
    a.href=url;
    a.download=file;
    a.click();
}

/* MANAGEMENT SELF */
function calcSelf(){
    let s=parseFloat(document.getElementById("ms_salary").value)||0;
    let age=parseInt(document.getElementById("ms_age").value)||0;

    let rows=[];
    if(age<=30){
        rows=[["Household",50],["MF",25],["AFPP",10],["Self",5],["Relations",5],["Religious",5]];
    } else if(age<=40){
        rows=[["Household",50],["AFPP",10],["MF",15],["Parents",10],["Self",5],["Relations",5],["Religious",5]];
    } else {
        rows=[["Household",50],["AFPP",10],["MF",12],["Parents",10],["Self",5],["Relations",5],["Religious",5],["Health Insurance",3]];
    }

    let html=`<table id="selfTable">
                <tr><th>Category</th><th>Percent (%)</th><th>Amount (₹)</th></tr>`;
    rows.forEach(r=>{
        html+=`<tr><td>${r[0]}</td><td>${r[1]}%</td><td>${(s*r[1]/100).toFixed(2)}</td></tr>`;
    });
    html+=`<tr><th>Total</th><th>100%</th><th>${s.toFixed(2)}</th></tr></table>`;
    document.getElementById("self_output").innerHTML=html;
}

/* HLV */
function calcHLV(){
    let I=parseFloat(document.getElementById("hlv_income").value);
    let Y=parseFloat(document.getElementById("hlv_years").value);
    let R=parseFloat(document.getElementById("hlv_rate").value)/100;
    if(isNaN(I)||isNaN(Y)||isNaN(R)){alert("Enter valid values");return;}
    let H = I*((1-Math.pow(1+R,-Y))/R);
    document.getElementById("hlv_output").innerHTML="<h3>HLV = ₹ "+H.toFixed(2)+"</h3>";
}

/* SIP */
function calcSIP(){
    let m=parseFloat(document.getElementById("sip_m").value);
    let r=parseFloat(document.getElementById("sip_r").value)/1200;
    let n=parseFloat(document.getElementById("sip_y").value)*12;
    let fv=m*((Math.pow(1+r,n)-1)/r)*(1+r);
    document.getElementById("sip_output").innerHTML="<h3>Maturity: ₹ "+fv.toFixed(2)+"</h3>";
}

/* LUMPSUM */
function calcLump(){
    let p=parseFloat(document.getElementById("lump_p").value);
    let r=parseFloat(document.getElementById("lump_r").value)/100;
    let y=parseFloat(document.getElementById("lump_y").value);
    let fv=p*Math.pow(1+r,y);
    document.getElementById("lump_output").innerHTML="<h3>Maturity: ₹ "+fv.toFixed(2)+"</h3>";
}

/* AGE */
function calcAge(){
    let dob=document.getElementById("dob").value;
    if(!dob){alert("Select date!");return;}
    let d=new Date(dob),t=new Date();
    let age=t.getFullYear()-d.getFullYear();
    document.getElementById("age_output").innerHTML="<h3>Your Age: "+age+" Years</h3>";
}

/* ITR */
function calculateTax() {
    let income = parseFloat(document.getElementById('tax_income').value);
    if(isNaN(income) || income<=0){ alert("Enter valid income"); return;}

    let remaining = income;
    let totalTax = 0;
    let explanation = "<h3>Tax Calculation Explanation:</h3>";
    explanation += "<table><tr><th>Slab Range (₹)</th><th>Rate</th><th>Tax on Slab (₹)</th></tr>";

    const slabs = [
        {limit: 400000, rate: 0},
        {limit: 800000, rate: 5},
        {limit: 1200000, rate: 10},
        {limit: 1600000, rate: 15},
        {limit: 2000000, rate: 20},
        {limit: 2400000, rate: 25},
        {limit: Infinity, rate: 30}
    ];

    let prevLimit = 0;
    slabs.forEach(slab=>{
        let taxableIncome = Math.min(remaining, slab.limit - prevLimit);
        if(taxableIncome > 0){
            let slabTax = taxableIncome * slab.rate / 100;
            totalTax += slabTax;
            explanation += `<tr>
                <td>${prevLimit + 1} - ${slab.limit}</td>
                <td>${slab.rate}%</td>
                <td>₹ ${slabTax.toFixed(2)}</td>
            </tr>`;
            remaining -= taxableIncome;
        }
        prevLimit = slab.limit;
    });

    explanation += `<tr><th colspan="2">Total Tax</th><th>₹ ${totalTax.toFixed(2)}</th></tr></table>`;
    document.getElementById('tax_output').innerHTML = explanation;
}


