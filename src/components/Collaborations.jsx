import Typewriter from "./Typewriter"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import studioVibes from "../assets/studio-vibes.jpeg"
import laptopDiva from "../assets/laptop-diva.jpeg"
import porto from "../assets/porto.jpg"
import daw from "../assets/daw.jpeg"
import dark from "../assets/dark.JPEG"
import sky from "../assets/sky.JPG"


const bilder = [laptopDiva, studioVibes, daw];

function Collaborations() {

    

return (
    <section className = "min-h-screen bg-black relative text-white flex flex-col gap-10 px-10 pt-20">

        <img className = "absolute w-full h-full inset-0 " src={sky} alt="Porto"
        />
        <h1 className = "flex  z-10">Collaborations</h1>
        

        <Carousel opts={{align: "center", loop: true}}className = "w-full px-10 z-10 ">
            <CarouselContent>
                {bilder.map((bild, i) => (
                    <CarouselItem key={i} className = "basis-full md:basis-full">
                    <div className = "flex justify-center">
                        <img 
                        src= {bild}
                        alt = ""
                        className = "h-[580px] w-auto object-cover"
                        />
                    </div>

                    </CarouselItem>
                ))}
                
                
                
            </CarouselContent>
        <CarouselPrevious className = "left-2" />
        <CarouselNext className = "right-2" />
        </Carousel>

        <Button className = "absolute bottom-10 left-10 z-20" size="sm" variant="outline"
            onClick={() => 
                    document.getElementById("contact")?.scrollIntoView({behavior: "smooth"})
                }>
            Contact
            </Button>
        
    </section>
)
}

export default Collaborations