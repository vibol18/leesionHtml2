
const output = document.getElementById("movie_output")
const Movie =[
    {
        id:1,
        title:"AngryBird",
        image:"https://thumbnail.primecineplex.com/Thumbnail/MoviePoster/29-2%20KH.jpg",
    },
    {
        id:2,
        title:"Ghos Doll",
        image:"https://i5.walmartimages.com/seo/Joyfy-31-5-Halloween-Decorations-Outdoor-Ghost-Doll-Animatronic-Sound-activated-Spooky-Girl-Prop-Glowing-LED-Eyes-Creepy-Sounds-Scary-Haunted-House-P_c3893a4e-b124-4c4b-be40-5b925e8ebce3.c65efafa79df767bb33a6857d7bfb185.jpeg",
        
    },
    {
        id:3,
        title:"JumanJi",
        image:"https://thumbnail.primecineplex.com/Thumbnail/MoviePoster/24-2b.jpg",
    },
    {
        id:4,
        title:"",
        image:"https://thumbnail.primecineplex.com/Thumbnail/MoviePoster/17%20(3).jpg",
    },
    {
        id:5,
        title:"",
        image:"https://thumbnail.primecineplex.com/Thumbnail/MoviePoster/17%20(3).jpg",
    },  

      {
        id:6,
        title:"",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNFCGAEAIgOGG4YPyh3ruiFO8sz6M-yeY1jiQ6FTswVHWFy8fVsO7VYuuQ&s=10    ",
    }, 
]
output.innerHTML =""
Movie.forEach(m=>{
    output.innerHTML+=`
    <div class="new_movie col-12 col-xl-3 col-lg-4 col-md-6 ">
            <div class="card" style="width: 18rem;">
                <img src="${m.image}" class="card-img-top " style="height: 320px;" alt="...">
                <div class="card-body">
                    <h5 class="card-title text-danger fw-bold">${m.title}</h5>
                    <p class="card-text">Some uick example text to build on the card title and make up the bulk of the
                        card’s content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
    `
})