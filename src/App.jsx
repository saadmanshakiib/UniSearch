import { useState} from 'react'
import './App.css'

function App() {


    const [university,setUniversityName] = useState("")
    const [info,setInfo] = useState(null);

    const handleSubmit= async ()=>{
        try{
            let response = await fetch(`http://universities.hipolabs.com/search?name=${university}`)
            const data = await response.json();
                if(!data.length){
                    setInfo(null);
                    alert("No University Found")
                    return;
                }


                const firstMatch = data[0];
                setInfo(
                    {
                        name : firstMatch.name,
                        country : firstMatch.country,
                        website : firstMatch.web_pages[0]
                    }
                )
        }
        catch(error){
            console.error(error);
        }
    }

  return (

      <div className="container">
<h1>Welcome to Search Engine!</h1>
          <div className="inputs">
              <input
                  type="text"
                  placeholder="Enter University Name"
                  value = {university}
                  onChange={(e)=>{setUniversityName(e.target.value)}}
              />
              <button type="submit" onClick={handleSubmit}>Search</button>
          </div>
          {info && (
              <div className="results">
                  <h2 className="font-bold">{info.name}</h2>
                  <p><b>Country:</b> {info.country}</p>
                  <p><b>Website:</b> <a href={info.website}>{info.website}</a></p>
              </div>
          )}
      </div>
  )
}

export default App
