import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function App() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");



  // LOGIN FUNCTION
  const login = async () => {

    try {

      const response = await axios.post(
        API + "/auth/login",
        {
          username,
          password
        }
      );


      localStorage.setItem(
        "token",
        response.data.token
      );


      setToken(response.data.token);


    } catch(error) {

      alert("Login Failed");

    }

  };




  // GET ALL NOTES
  const loadNotes = async () => {

    try {

      const response = await axios.get(
        API + "/notes",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      setNotes(response.data);


    } catch(error){

      console.log(error);

    }

  };




  // LOAD NOTES AFTER LOGIN
  useEffect(()=>{

    if(token)
    {
      loadNotes();
    }

  },[token]);






  // ADD NOTE
  const addNote = async()=>{

    try{

      await axios.post(
        API+"/notes",
        {
          title,
          content
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      setTitle("");
      setContent("");

      loadNotes();


    }
    catch(error){

      console.log(error);

    }

  };






  // DELETE NOTE
  const deleteNote = async(id)=>{


    try{


      await axios.delete(
        API+"/notes/"+id,
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      loadNotes();


    }
    catch(error){

      console.log(error);

    }


  };







  // LOGOUT
  const logout=()=>{

    localStorage.removeItem("token");

    setToken(null);

  };







  // LOGIN PAGE
  if(!token)
  {
    return (

      <div>

        <h1>Notes App Login</h1>


        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={
            (e)=>setUsername(e.target.value)
          }
        />


        <br/><br/>


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={
            (e)=>setPassword(e.target.value)
          }
        />


        <br/><br/>


        <button onClick={login}>
          Login
        </button>


      </div>

    );
  }








  // NOTES PAGE

  return (

    <div>


      <h1>
        My Notes
      </h1>


      <button onClick={logout}>
        Logout
      </button>


      <hr/>




      <h2>
        Add New Note
      </h2>


      <input

        type="text"

        placeholder="Title"

        value={title}

        onChange={
          (e)=>setTitle(e.target.value)
        }

      />



      <br/><br/>




      <textarea

        placeholder="Content"

        value={content}

        onChange={
          (e)=>setContent(e.target.value)
        }

      />



      <br/><br/>




      <button onClick={addNote}>
        Add Note
      </button>





      <hr/>




      <h2>
        All Notes
      </h2>




      {

        notes.map((note)=>(


          <div key={note.id}>


            <h3>
              {note.title}
            </h3>


            <p>
              {note.content}
            </p>


            <button
              onClick={
                ()=>deleteNote(note.id)
              }
            >
              Delete
            </button>


            <hr/>


          </div>


        ))

      }



    </div>


  );

}