import clsx from 'clsx';

export default function About() {  
    return (
      <>

        <main className="regular-main">
          <section id="description" className={clsx("description")}>
            <img src="./Images/about.png" className="about-image" alt="Man sitting on the top of a travel van, with a well-lit built-in tent set up about him."/>
            <div className={clsx("about-container", "container")}>
              <h2>{"Don't squeeze in a sedan when you could relax in a van."}</h2>
              <p>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch. 
              <br/>
              (Hitch costs extra 😉)</p>
              <br/>
              <p>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
            </div>
            <div className={clsx("ready-container", "container")}>
              <h3>
                Your destination is waiting.
                <br/>
                Your van is ready.
              </h3>
              <button className="ready-button">Find your van</button>
            </div>
          </section>
        </main>
      </>
    )
}