let container = document.querySelector(".container");
let eraseMode = false;
let erase = document.querySelector("#erase");
erase.addEventListener("click", (e) =>{
        eraseMode = !eraseMode;  
        erase.textContent = eraseMode ? "Draw" : "Erase";
})

function createGrid(num){
        container.innerHTML = "";
        let totalsq = num*num;
        let sqpercentage = 100 / num;
        for(let i=0;i<totalsq;i++){
                let box = document.createElement("div");
                box.classList.add('grid-square');
                box.style.flexBasis = `${sqpercentage}%`;
                box.style.height = `${sqpercentage}%`;
                container.appendChild(box);
                box.addEventListener("mouseenter", (e) => {
                        if (eraseMode) {
                                e.target.style.backgroundColor = "lightblue";  
                        } else {
                        e.target.style.backgroundColor = "red";        
                        }
                });

        }
}
let size = prompt("Enter grid size (e.g. 16 for a 16x16 grid):");
size = parseInt(size);

if (isNaN(size) || size <= 0 || size>100) {
  alert("Invalid input! Using default 16x16 grid.");
  size = 16;
}

createGrid(size);
