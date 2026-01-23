/* --- Input data for the Invoice to go here --- */
const data = 
{ 
  invNum: "2001326",
  invDate: "31/08/2022",
  invDue: "19/08/2022",
  amtPaid: 405.00,
  parent: "Beatrice Potter",
  addr1: "2 Hedgehog Lane",
  addr2: "Little Pond, UK SW1234",
  addr3: "",
  detail: [
		{
		desc: "Tutoring - Jemima Puddleduck",
		quant: 9,
		unit: 45.00,
		amount: ""
		}	

          ]
 

};
/* --- End of Input data for the Invoice --- */


/* --- Coding of the html page is below --- */

var invNum;
var invDate;
var invDue;


invNum = data.invNum;
invDate = data.invDate;
invDue = data.invDue;
/*
getText("fetch_info.txt");

async function getText(file) {
  let myObject = await fetch(file);
  let myText = await myObject.text();
  document.getElementById("demo").innerHTML = myText;
}
*/




function loadElements() {


document.getElementById("invNum").innerHTML = invNum;
document.getElementById("invDate").innerHTML = invDate;
document.getElementById("invDue").innerHTML = invDue;

var table = document.getElementById('invRows');
var tr = [];
var td = [];
var text;
var rowData;
var total = 0;
var totalText;
var accumTotal = 0;

for (var i = 0; i < data.detail.length; i++){
    tr[i] = document.createElement('tr');   
    rowData = data.detail[i];

    for (var j = 1; j < 5; j++){
        td[j] = document.createElement('td');   
	if (j === 1)
		{
		text = document.createTextNode(rowData.desc);
		}
	if (j === 2)
		{
		text = document.createTextNode(rowData.quant);
		}
	if (j === 3)
		{
		text = document.createTextNode(new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(rowData.unit));
		}
	if (j === 4)
		{
		total = rowData.unit * rowData.quant;
		text = document.createTextNode(new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(total));
		}
        td[j].appendChild(text);
	tr[i].appendChild(td[j]);
    }//end for j loop

    accumTotal = total + accumTotal;           
    table.appendChild(tr[i]);
    total = 0;

  }//end for i loop

document.getElementById("totalAmt").innerHTML = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(accumTotal);

if (data.amtPaid > 0)
   document.getElementById("paid").innerHTML =  '-' + new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(data.amtPaid);
else
   document.getElementById("paid").innerHTML =  new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(data.amtPaid);

var balDue = accumTotal - data.amtPaid;
document.getElementById("balDue").innerHTML = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(balDue);


}


