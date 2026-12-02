const searchicon1 = document.querySelector('#searchicon1');
const srchicon1 = document.querySelector('#srchicon1');
const search1 = document.querySelector('#searchinput1');

searchicon1.addEventListener("click", function(){
    search1.style.display = "flex";
    searchicon1.style.display = "none";
})

const searchicon2 = document.querySelector('#searchicon2');
const srchicon2 = document.querySelector('#srchicon2');
const search2 = document.querySelector('#searchinput2');

searchicon2.addEventListener("click", function(){
    search2.style.display = "flex";
    searchicon2.style.display = "none";
})

const bar = document.querySelector('.fa-bars');
const cross = document.querySelector('#hdcross');
const headerbar = document.querySelector('.headerbar');

bar.addEventListener("click", function(){
    setTimeout(()=>{
        cross.style.display = "block";
    },200);
    headerbar.style.right = "0%";
})

cross.addEventListener("click",function(){
    cross.style.display= "none";
    headerbar.style.right = "-100%";
})



//book table

// Simulated table availability (false = free, true = booked)
    let tables = {
      1: false,
      2: false,
      3: false,
      4: false,
      5: false,
      6: false
};

    function checkAvailability() {
      let table = document.getElementById("table").value;
      let msg = document.getElementById("message");

      if (!table) {
        msg.innerText = "⚠ Please select a table first.";
        msg.style.color = "orange";
        return;
      }

      if (tables[table]) {
        msg.innerText = `❌ Table ${table} is already booked.`;
        msg.style.color = "red";
      } else {
        msg.innerText = `✅ Table ${table} is free! You can book it.`;
        msg.style.color = "green";
      }
    }

    document.getElementById("bookingForm").addEventListener("submit", function(e) {
      e.preventDefault();


     let table = document.getElementById("table").value;
      let name = document.getElementById("name").value;
      let time = document.getElementById("time").value;
      let contact = document.getElementById("contact").value;
      let guest = document.getElementById("guests").value;
      let msg = document.getElementById("message");

      if (!table || !name ||!contact ||!guest || !time) {
        msg.innerText = "⚠ Please fill all fields.";
        msg.style.color = "orange";
        return;
      }

      if (tables[table]) {
        msg.innerText = `❌ Sorry, Table ${table} is already booked.`;
        msg.style.color = "red";
      } else {
        tables[table] = true; // mark as booked
        msg.innerText = `🎉 Success! Table ${table} booked for ${name} at ${time} for ${guest} persons.`;
        msg.style.color = "green";
        document.getElementById("bookingForm").reset();
      }
    });
  

