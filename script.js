var dataBase = []

var info = {}

// create the info

function addition() {

var fullName = document.getElementById('fullName').value
var email    = document.getElementById('email').value
var grade   = document.getElementById('grade').value
  


if ( fullName != '' && email != '' && grade >= 0 && grade <= 100 ){
    var info = {

        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        grade: document.getElementById('grade').value,
        date: new Date().toLocaleDateString(),

    }



    dataBase[dataBase.length] = info;   
                           
}
else {
    alert ('Check your informations')
}
    show()
    clearInput()
}

// read info

function show() {
    
    var table = '';
    var tbody = document.getElementById('tbody');

    for (var i = 0; i < dataBase.length; i++) {


        table+= `<tr>
                <td> ${i+1}</td>
                <td> ${dataBase[i].date}</td>
                <td> ${dataBase[i].fullName}</td>
                <td>${dataBase[i].email}</td>
                <td>${dataBase[i].grade}</td>
                <td> <button id ='update' onclick="update(${i})"> update </button>
                <button onclick="deleteData(${i})"> delete </button></td>
            
            </tr>`
  }
tbody.innerHTML = table;
}


//clear info from input

function clearInput() {
    document.getElementById('fullName').value = ''
    document.getElementById('email').value = ''
    document.getElementById('grade').value = ''

}


//update information


function update(i) {
  document.getElementById('fullName').value = dataBase[i].fullName;
  document.getElementById('email').value = dataBase[i].email;
  document.getElementById('grade').value = dataBase[i].grade;

  document.getElementById('add').innerHTML = 'update';
  document.getElementById('add').onclick = function () {
    activeUpdate(i);
  };
}

function activeUpdate(i) {
  var fullName = document.getElementById('fullName').value;
  var email = document.getElementById('email').value;
  var grade = Number(document.getElementById('grade').value);

  //  FIX: Add validation exactly like "addition()"
  if (fullName === '' || email === '' || grade < 0 || grade > 100) {
    alert('Check your informations');
    return;
  }

  dataBase[i].fullName = fullName;
  dataBase[i].email = email;
  dataBase[i].grade = grade;

  document.getElementById('add').innerHTML = 'add';
  document.getElementById('add').onclick = function () {
    addition();
  };

  show();
  clearInput();
}

//delete information

function deleteData(i) {
    dataBase.splice(i,1) // (i,1)  we want just to delete 1 index amd we delete just on array []
    show()
}