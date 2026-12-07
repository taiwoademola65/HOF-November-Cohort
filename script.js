const workers = [
  {
    firstName: "Lola",
    lastName: "Ade",
    email: "adelola@gmail.com",
    age: 32,
    salary: 500000,
  },
  {
    firstName: "Tolu",
    lastName: "Ade",
    email: "adetolu@gmail.com",
    age: 28,
    salary: 450000,
  },
  {
    firstName: "Bola",
    lastName: "Adekeye",
    email: "adebola@gmail.com",
    age: 35,
    salary: 550000,
  },
  {
    firstName: "Kemi",
    lastName: "Festus",
    email: "adekemi@gmail.com",
    age: 30,
    salary: 500000,
  },
  {
    firstName: "Tobi",
    lastName: "Adebayo",
    email: "adetobi@gmail.com",
    age: 25,
    salary: 400000,
  },
  {
    firstName: "Femi",
    lastName: "Samad",
    email: "adefemi@gmail.com",
    age: 30,
    salary: 450000,
  },
  {
    firstName: "Sola",
    lastName: "Yusuf",
    email: "adesola@gmail.com",
    age: 28,
    salary: 450000,
  },
  {
    firstName: "Bola",
    lastName: "Peace",
    email: "adebola@gmail.com",
    age: 30,
    salary: 450000,
  },
  {
    firstName: "Tolu",
    lastName: "Adekayo",
    email: "tolu@gmail.com",
    age: 25,
    salary: 400000,
  },
];


// const displayWorks = ()=>{
//   for(let i=0; i <=workers.length; i++){
//     display.innerHTML += ` <tr>
//       <th scope="row">${i}</th>
//       <td>${workers[i].firstName}</td>
//       <td>${workers[i].lastName}</td>
//       <td>${workers[i].email}</td>
//       <td>${workers[i].age}</td>
//       <td>${workers[i].salary}</td>
     
//     </tr>`
//   }
// }


const displayWorks=()=>{

  workers.map(
    
    (item, i)=>{
    display.innerHTML += ` <tr>
       <th scope="row">${i +1}</th>
       <td>${item.firstName}</td>
       <td>${item.lastName}</td>
       <td>${item.email}</td>
       <td>${item.age}</td>
      <td>${item.salary}</td>
     
     </tr>`
  }


)
}

displayWorks()



const filterWorker=()=>{
 const lessThanOther =  workers.filter(


  (item, index)=>{
  return item.salary <= 450000
 }

)


console.log(lessThanOther)
}

filterWorker()



const sumSalary =()=>{
 const totalSalary = workers.reduce(((accumulation, item)=> item.salary + accumulation), 0)

 console.log(totalSalary)
}

sumSalary()