const parrentCatgories = document.getElementById('parrent-catgories')
const ParrentCard = document.getElementById('ParrentCard')
const parrentYourCart = document.getElementById('parrent-your-cart')
let addcarts = []
const cartPrice = document.getElementById('cartPrice')
const tressDailsModal = document.getElementById('tress-dails-modal')
const modalContaner = document.getElementById('modal-contaner')

const loadCatagory = () => {
    fetch('https://openapi.programming-hero.com/api/categories')
        .then((res) => res.json())
        .then((data) => {
            const catagories = data.categories
            // console.log(catagories);
            showCatagory(catagories)


        })
        .catch((err) => {
            console.log(err);

        })
}

const showCatagory = (catagories) => {
    catagories.forEach(cat => {
        // console.log(cat.category_name);
        parrentCatgories.innerHTML += `
                 <h2 id="${cat.id}"class="py-2 cursor-pointer text-black hover:bg-green-500 p-2 hover:text-white rounded-lg text-sm my-1">${cat.category_name}
        </h2>
                `      });
    parrentCatgories.addEventListener('click', (e) => {
        // console.log(e.target.localName);
        const allh1 = document.querySelectorAll('h2')
        allh1.forEach(h2 => {
            h2.classList.remove('bg-green-700')
            h2.classList.remove('text-white')

        });


        if (e.target.localName == 'h2') {
            showloading()

            // console.log(e.target.localName);
            e.target.classList.add('bg-green-700')
            e.target.classList.add('text-white')
            // console.log(e.target.id);
            loadTressByCatagory(e.target.id)

        }


    })
}
const loadTressByCatagory = (catgoryId) => {
    // console.log(catgoryId);
    fetch(`https://openapi.programming-hero.com/api/category/${catgoryId}`)
        .then((res) => res.json())
        .then((data) => {
            // console.log(data.plants);
            showTressByCatagory(data.plants)

        })
        .catch((err) => {
            console.log(err);

        })
}



const loadalltress = () => {
    fetch('https://openapi.programming-hero.com/api/plants')
        .then((res) => res.json())
        .then((data) => {
            // console.log(data.plants);
            const allcatgories = data.plants
            showalltress(allcatgories)


        })
}

const showalltress = (allcatgories) => {
    ParrentCard.innerHTML = ''
    allcatgories.forEach(element => {
        // console.log(element);
        ParrentCard.innerHTML += `
       <div id='${element.id}' class="bg-white rounded-lg shadow-md p-4 text-left flex flex-col h-[400px]">
  <img class="rounded mb-3 w-full aspect-square object-cover h-33 " src="${element.image}" alt="">
  <h4  class="font-semibold cursor-pointer">${element.name} </h4>
  <p class="text-xs text-gray-500 mb-2 py-1 flex-grow">
    ${element.description}
  </p>
  <div class="flex justify-between items-center py-3">
    <button class="bg-green-200 py-1 px-2 rounded-full text-sm text-green-800 cursor-pointer">
      ${element.category}
    </button>
    <h1 class="text-sm font-bold">৳${element.price}</h1>
  </div>
  <button
    class="bg-green-700 text-white px-4 py-2 rounded-full text-xs hover:bg-green-600 w-full cursor-pointer mt-auto">
    Add to Cart
  </button>
</div>
        `

    });
}
loadalltress()


const showTressByCatagory = (articles) => {
    ParrentCard.innerHTML = ''
    // console.log(articles);
    articles.forEach(cart => {
        // console.log(cart);
        ParrentCard.innerHTML += `
       <div id='${cart.id}'  class="bg-white rounded-lg shadow-md p-4 text-left flex  flex-col h-[400px]">
  <img class="rounded mb-3 w-full aspect-square object-cover h-33 " src="${cart.image}" alt="">
  <h4  class="font-semibold cursor-pointer">${cart.name}</h4>
  <p class="text-xs text-gray-500 mb-2 py-1 flex-grow">
    ${cart.description}
  </p>
  <div class="flex justify-between items-center py-3">
    <button class="bg-green-200 py-1 px-2 rounded-full text-sm text-green-800 cursor-pointer">
      ${cart.category}
    </button>
    <h1 class="text-sm font-bold">৳${cart.price}</h1>
  </div>
  <button
    class="bg-green-700 text-white px-4 py-2 rounded-full text-xs hover:bg-green-600 w-full cursor-pointer mt-auto">
    Add to Cart
  </button>
</div>
        `

    });

}

loadCatagory()


// --------------your cart ------------------

ParrentCard.addEventListener('click', (e) => {
    // console.log(e.target.parentNode.children[1]);
    // console.log(e.target.parentNode.children[1].innerText);
    // console.log(ParrentCard.children.children[1].innerText);

    if (e.target.innerText == 'Add to Cart') {
        handleaddcarts(e)
        alert(`${e.target.parentNode.children[1].innerText} has been cliked`)

    }

    if (e.target.tagName == 'H4') {
        // console.log(e.target.parentNode.id);
        handviewDails(e)
    }


})

// --------------------handel details---------


handviewDails = (e) => {
    const id = e.target.parentNode.id
    // console.log(id);

    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
        .then((res) => res.json())
        .then((data) => {
            // console.log(data.plants);
            showdetailplants(data.plants)

        })

}
const showdetailplants = (plants) => {
    modalContaner.innerHTML = ''
    // console.log(plants);
    tressDailsModal.showModal()
    modalContaner.innerHTML += `
        <div id='${plants.id}' class="bg-white rounded-lg shadow-md text-left  h-[400px]">
        <h4  class="font-semibold text-xl mb-4">${plants.name} </h4>
  <img class="rounded mb-3 w-full aspect-square object-cover h-50 " src="${plants.image}" alt="">
 <span class ="font-bold">Catagory: </span>${plants.category}
    <h1 class="py-3 text-lg" > <span class ="font-bold">Price: </span>৳${plants.price}</h1>
  <p class="text-sm text-gray-500 ">
    ${plants.description}
  </p>
  
</div>
           `
}

const handleaddcarts = (e) => {
    const Title = e.target.parentNode.children[1].innerText
    const money = e.target.parentNode.children[3].lastElementChild.innerText
    const id = e.target.parentNode.id
    // console.log(Title,money,id);
    addcarts.push({
        id: id,
        title: Title,
        money: Number(money.replace("৳", ""))
    })
    // console.log(addcarts);
    showaddcarts(addcarts)

}
const showaddcarts = (addcarts) => {
    // console.log(addcarts);

    parrentYourCart.innerHTML = ""
    addcarts.forEach(cart => {

        // console.log(typeof(cart.id));
        parrentYourCart.innerHTML += `
<div class=" cart-container flex justify-between items-center bg-green-50 p-2 rounded-lg">
          <div>
            <h1 class="text-sm font-bold">${cart.title}</h1>
            <p class="text-gray-500 text-sm">৳ ${cart.money} x 1</p>
          </div>
          <button onclick="handleDeleteAddcarts(${cart.id})" class="cursor-pointer text-red-700"><i class="fa-solid fa-xmark"></i></button>
        </div>
        
`
        cartPrice.innerText = cart.money
    
        
    });
    updateTotal()


}
// update total
const updateTotal = () => {
    let total = 0;
    addcarts.forEach(cart => {
        total += cart.money;
    });

    cartPrice.innerText = "৳" + total;
};
// delete func--------------------------


const handleDeleteAddcarts = (addcardId) => {
    // console.log( addcardId);

    const index = addcarts.findIndex(cart => Number(cart.id) === addcardId);

    if (index !== -1) {
        addcarts.splice(index, 1);
    }

    showaddcarts(addcarts);
}


const showloading = () => {
    ParrentCard.innerHTML +=
        `
     <span class="loading loading-bars loading-xl  "></span>


    `
}


