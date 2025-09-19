import Logo from "../images/logo.png";

const header = () =>{
    return(
           <>
            <header className="header-wrapper">
            <img src= {Logo} className="logo"/>
            <div className="main">
              <div className="text-holder">
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Contact</a>
                <a href="">Gallery</a>
                </div>
           <div className="bnt1">
            <button className="bnt">Join the Waitlist!</button></div>
            </div>
       </header>
      </>
    )  
}
export default header 