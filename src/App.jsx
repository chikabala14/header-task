import Header from "./component/header/header.jsx";
import './App.css';
import curve2 from "./component/images/curve2.png";

function App() {


  return (
 <>
 <Header/>  
        <marquee behavior="" direction="left">Registration for The Curve Africa Academy cohort 6.0 is now closed! Join the wait list for Cohort 7!</marquee>
<div className="main-container">
              <div className="cont1">
                <p>Unlock Your Software Engineering Skill for Free</p>
                <img src={curve2} alt=""  className="curve2"/>
                </div>
                <div className="cont2">
                  <p>Elevate Your Skills, Join The Curve Africa Academy for a Comprehensive Learning Experience, Hands-on Training, a Stellar Portfolio, and Potential Internship Opportunities – All at No Cost!</p>
                </div>
                <div className="bnt1">
                <button className="bnt">Join the Waitlist!</button>
                </div>
            </div> 
 </>
  )
}

export default App
