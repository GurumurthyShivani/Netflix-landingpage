import './PageFooter.css'


export default function PageFooter(){
    return(
        <>
        <div className='footer'>



        <h1>Ready to watch? Enter your email to create or restart your membership.</h1>
        <div className='input-group mb-3 w-50 mx-auto'>
                <input type="text" className="form-control form-control-lg" placeholder="Email address" aria-label="Recipient's username" aria-describedby="button-addon2"/>
                <button className="btn btn-danger btn-lg" type="button" id="button-addon2">Get Started &gt;</button>
            </div>
        <h3>Questions? Call 000-800-919-1743</h3>
        <div className='links'>
            <ul>
            <li><a href="https://help.netflix.com/en/node/412">FAQ</a></li>
            <li><a href="https://help.netflix.com/en">Help Centre</a></li>
            <li><a href="https://www.netflix.com/in/login?nextpage=https%3A%2F%2Fwww.netflix.com%2Fyouraccount&serverState=%7B%22realm%22%3A%22growth%22%2C%22name%22%3A%22LOGIN%22%2C%22clcsSessionId%22%3A%221ea2c62c-37a1-4efc-b7b0-41081ef4f726%22%2C%22sessionContext%22%3A%7B%22session-breadcrumbs%22%3A%7B%22funnel_name%22%3A%22loginWeb%22%7D%2C%22login.navigationSettings%22%3A%7B%22nextPage%22%3A%22https%3A%2F%2Fwww.netflix.com%2Fyouraccount%22%7D%7D%7D">Account</a></li>
            <li><a href="https://media.netflix.com/en/">Media Centre</a></li>
            </ul>

            <ul>
            <li><a href="https://ir.netflix.net/ir-overview/profile/default.aspx">Investor Relations</a></li>
            <li><a href="https://jobs.netflix.com/">Jobs</a></li>
            <li><a href="https://help.netflix.com/en/node/14361">Ways to Watch</a></li>
            <li><a href="https://help.netflix.com/legal/termsofuse">Terms of Use</a></li>
            </ul>
            <ul>
             <li><a href="https://help.netflix.com/legal/privacy">Privacy</a></li>
             <li><a href="https://help.netflix.com/en/node/412">Cookie Preferences</a></li>
             <li><a href="https://help.netflix.com/en/node/134094">Corporate Information</a></li>
             <li><a href="https://help.netflix.com/en/contactus">Contact Us</a></li>
            </ul>
            <ul>
             <li><a href="https://fast.com/">Speed Test</a>
             <li><a href="https://help.netflix.com/legal/notices">Legal Notices</a></li>
             <li></li><a href="https://www.netflix.com/in/browse/genre/839338">Only on Netflix</a></li>
            </ul>
        </div>


        <div className='endpage'>
         <div className='col-md-6 buttonContainer'>
          <div className="btn-group">
            <button type="button" className="btn btn-danger dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" 
            style={{
                backgroundColor:"grey",
                border:"#fff",
                width:"150px",
                fontSize:"20px",
                marginRight:"260px"
            }}>
              English
            </button>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">English</a></li>
              <li><a className="dropdown-item" href="#">हिन्दी</a></li>
            </ul>
          </div>
          </div>


          <h3>Netflix India</h3>
          <h4>This project is a frontend UI clone built for educational purposes and is not affiliated with Netflix.<a href="" >Learn more.</a></h4>
          </div>




        </div>
        </>
    )
}