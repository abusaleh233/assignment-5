
function getElement(id){
    const element = document.getElementById(id);
    return element;
}

// heart event function //

getElement("emargency-box").addEventListener("click",function(e){
        if(e.target.className.includes("heart-btn")){
        
        const totalHeart = getElement("heard-icone").innerText;
        const currentHeart = Number(totalHeart) + 1;
        getElement("heard-icone").innerText= currentHeart;

    }

})


// call event function //

getElement("emargency-box").addEventListener("click",function(e){
        if(e.target.className.includes("call-btn")){
        const callBtn = e.target;
        
        const cardTitle = callBtn.parentNode.parentNode.children[1].children[0].innerText;
        const serviceNumber = callBtn.parentNode.parentNode.children[1].children[2].innerText;
        const coinCount = callBtn.parentNode.parentNode.parentNode.parentNode.parentNode.parentNode.parentNode.children[0].children[0].children[1].children[1].children[0].innerText;
        
        

        const totalCoin = getElement("coin-counts").innerText;
        const currentTotal = Number(totalCoin) - 20;
        if(currentTotal < 0){
            alert("❌ You don't have enought coins. You need at least 20 coins.");
            return;
        }
        getElement("coin-counts").innerText= currentTotal;

        alert("📞 "+ cardTitle+" "+ serviceNumber)
        const now = new Date();
        const currentTimeString = now.toLocaleTimeString();
        

        const cardContainer = getElement("history-card");
        const newCard = document.createElement("div");
        newCard.innerHTML = `
                    <div class="card-box flex justify-between items-center bg-[#fafafa] rounded mt-4 p-1" id="card-box ">
                        <div class="">
                            <h5 class="font-semibold text-xs ">${cardTitle}</h5>
                            <p class="text-gray-500">${serviceNumber}</p>
                        </div>
                        <div>
                            <h5 class="font-normal text-xs">${currentTimeString}</h5>
                        </div>
                    </div>
        `;
        cardContainer.append(newCard);

        }

})

document.getElementById("btn-clear").addEventListener("click",function(){
    const cardContainer = getElement("history-card");
    cardContainer.innerHTML="";

})


//onclick copy event function //

function copy() {
  const allCopyButtons = document.querySelectorAll('.copy-btn');

  allCopyButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const targetId = event.target.getAttribute('data-target');
      const elementToCopy = document.getElementById(targetId);

      if (elementToCopy) {
        const textToCopy = elementToCopy.textContent;
        navigator.clipboard.writeText(textToCopy)
          .then(() => {
         
          })
          .catch(err => {
           
          });
      } else {
        
      }
    });
  });
}

copy();




// copy event function //

getElement("emargency-box").addEventListener("click",function(e){
        if(e.target.className.includes("copy-btn")){

        const totalHeart = getElement("copy-counts").innerText;
        const currentHeart = Number(totalHeart) + 1;
        alert("This Number has been copied.");
        getElement("copy-counts").innerText= currentHeart;

    }

})










