import 'bulma/css/bulma.min.css';
import ProfileCard from "./ProfileCard";
import alexaImg from './images/alexa.png';
import cortanaImg from'./images/cortana.png';
import siriImg from './images/siri.png';
import googleImg from './images/google.png';

function App() {

  return (
    <div>
      <section className="hero is-primary">
        <div className="hero-body">
          <p className="title">Digital Assistants</p>
        </div>      
      </section>

      <section className="container section">
        <div className="columns">
          <div className="column is-3">
            <ProfileCard 
              img={alexaImg} 
              title="Alexa" 
              handle="@alexa99"
              description="Голосовой помощник от Amazon, умеет управлять умным домом."
              rating={4.5} />
          </div>
          <div className="column is-3">
            <ProfileCard 
              img={cortanaImg} 
              title="Cortana" 
              handle="@cortana13"
              description="Ассистент от Microsoft, интегрирован в Windows."
              rating={3.5} />
          </div>
          <div className="column is-3">
            <ProfileCard 
              img={siriImg} 
              title="Siri" 
              handle="@siri77"
              description="Ассистент Apple, работает на iPhone и Mac."
              rating={4.2} />
          </div>
          <div className="column is-3">
            <ProfileCard 
              img={googleImg} 
              title="Google Assistant" 
              handle="@googleAI"
              description="Ассистент от Google, помогает в Android и умных устройствах."
              rating={4.8} />
          </div>
        </div>
      </section>       
  </div>
  )
}

export default App
