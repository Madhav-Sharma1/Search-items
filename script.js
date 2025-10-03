const people = [
  {
    name: "Alice Johnson",
    image:"https://images.unsplash.com/photo-1725878746053-407492aa4034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDc0fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    profession: "Software Engineer",
    description: "Builds web apps and solves complex coding problems."
  },
  {
    name: "David Kim",
    image:"https://images.unsplash.com/photo-1758805770239-dbb817b7c0fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE0fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    profession: "Graphic Designer",
    description: "Creates logos, websites, and digital art."
  },
  {
    name: "Alina Gonzalez",
    image:"https://plus.unsplash.com/premium_photo-1757322537680-979928f6c03c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI5fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    profession: "Data Analyst",
    description: "Turns data into easy-to-understand reports."
  },
  {
    name: "Liam Smith",
    image:"https://images.unsplash.com/photo-1742145792541-172c7ef6d0d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    profession: "Marketing Manager",
    description: "Plans campaigns and grows brand presence."
  },
  {
    name: "Chen Wei",
    image:"https://images.unsplash.com/photo-1758634832507-72a43d0f8656?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI4fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    profession: "Architect",
    description: "Designs creative and modern buildings."
  }
];
let maind=document.querySelector(".maind");
let show=function(arr){
    let card=document.createElement("div");
    card.classList.add("card");
    let img=document.createElement("img");
    img.classList.add("blu");
    img.src=`${arr.image}`;
    let name=document.createElement("h2");
    name.textContent=arr.name;

    let profession=document.createElement("h3");
    profession.textContent=arr.profession;
    let description=document.createElement("h4");
    description.textContent=arr.description;
    card.append(img);
    card.append(name);
    card.append(profession);
    card.append(description);
    maind.append(card);
}
people.forEach(element => {
    show(element);
});
document.querySelector("input").addEventListener("input",function(){
const inputValue = document.querySelector("input").value.toLowerCase();

const filter_people = people.filter(person =>
  person.name.toLowerCase().startsWith(inputValue)
);
maind.innerHTML="";
    if(filter_people.length===0){
      let noef=document.createElement("h2");
      noef.style.color="red";
      noef.innerText="NO such person found";
      maind.append(noef);
    }
    else{
       filter_people.forEach(element=>{
      show(element);
  })
    }
    }
)

  