import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";

function Signup(){

  // FORM STATE
  const [form,setForm] = useState({
    name:"",
    email:"",
    password:"",
    age:"",
    mobile:""
  });

  // WEEK 11 STATES
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  // HANDLE INPUT CHANGE
  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };


  // SIGNUP FUNCTION
  const handleSignup = async ()=>{

    setError("");

    // REQUIRED VALIDATION
    if(
      !form.name ||
      !form.email ||
      !form.password ||
      !form.mobile
    ){
      setError("All fields are required");
      return;
    }

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(form.email)){
      setError("Enter valid email");
      return;
    }

    // PASSWORD VALIDATION
    if(form.password.length < 6){
      setError("Password must be at least 6 characters");
      return;
    }

    // MOBILE VALIDATION
    if(form.mobile.length !== 10){
      setError("Mobile number must be 10 digits");
      return;
    }

    try{

      setLoading(true);

      const res = await fetch(
        "http://localhost:3000/auth/signup",
        {
          method:"POST",

          headers:{
            "Content-Type":"application/json"
          },

          body:JSON.stringify(form)
        }
      );

      const data = await res.json();

      // API ERROR HANDLING
      if(!res.ok){
        setError(data.message);
        setLoading(false);
        return;
      }

      alert("Signup successful");

      navigate("/");

    }catch(err){

      setError("Server error. Try again later.");

    }finally{

      setLoading(false);

    }
  };


  return(

    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
        "radial-gradient(ellipse 80% 80% at 50% -10%,#312e81 0%,#0f0f11 60%)"
      }}
    >

      <div
        className="w-full max-w-sm rounded-2xl border border-white/10 backdrop-blur-2xl overflow-hidden"
        style={{
          background:"rgba(15,15,20,0.92)"
        }}
      >

        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

        <div className="p-6">

          <h2 className="text-lg font-semibold text-white text-center mb-6">
            Signup
          </h2>


          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-400 text-sm mb-3 text-center">
              {error}
            </p>
          )}


          {/* Fields */}
          {[
            {name:"name",icon:<FaUser/>},
            {name:"email",icon:<FaEnvelope/>},
            {name:"password",icon:<FaLock/>},
            {name:"age",icon:<FaUser/>},
            {name:"mobile",icon:<FaPhone/>}
          ].map(field => (

            <div
              key={field.name}
              className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 mb-3"
            >

              <span className="text-white/30 mr-2">
                {field.icon}
              </span>

              <input
                name={field.name}
                placeholder={field.name}
                onChange={handleChange}
                className="w-full bg-transparent outline-none text-sm text-white placeholder-white/25"
              />

            </div>

          ))}


          {/* Button */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all shadow-lg shadow-indigo-900/40 mt-2 disabled:opacity-50"
          >

            {loading ? "Loading..." : "Signup"}

          </button>


          {/* Back to login */}
          <p
            className="text-sm text-white/40 mt-4 text-center cursor-pointer hover:text-white"
            onClick={() => navigate("/")}
          >
            Already have an account? Login
          </p>

        </div>

      </div>

    </div>

  );
}

export default Signup;