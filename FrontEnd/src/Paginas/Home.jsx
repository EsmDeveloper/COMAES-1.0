import { Link } from "react-router-dom"

function Home(){

    return(

        <div>
            <div>
      <h1>Página Inicial</h1>

      <Link to="/">Home</Link> <br />
      <Link to="/login">Login</Link>
    </div>
        </div>

    )

}

export default Home