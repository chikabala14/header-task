import Logo from "../images/logo.png";

const header = () =>{
    return(
           <>
            <header className="header-wrapper">
            <img src= {Logo} className="logo"/>
              <div className="text-holder">
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Contact</a>
                <a href="">Gallery</a>
           
            <button>Join the Waitlist!</button>
            </div>
        
            </header>
            <marquee behavior="" direction="left">Registration for The Curve Africa Academy cohort 6.0 is now closed! Join the wait list for Cohort 7!</marquee>
              </>
    )
}
export default  header