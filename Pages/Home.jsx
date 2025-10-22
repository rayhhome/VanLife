import clsx from 'clsx';

export default function Home() {
    return (
      <>
        <main className="regular-main">
          <section id="front" className={clsx("front")}>
            <img src="./Images/home.png" className="front-image" alt="Mountain and lake view seen from car side window"/>
            <div className={clsx("front-container", "container")}>
              <h1>You got the travel plans, we got the travel vans.</h1>
              <p>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
              <button className="front-button">Find your van</button>
            </div>
          </section>
        </main>
      </>
    )
}