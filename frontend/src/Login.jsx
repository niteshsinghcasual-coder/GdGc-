import { supabase } from './lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

import { Link } from 'react-router-dom'
import {useState} from 'react';
function Login(){
  const navigate = useNavigate();
    const [isLogin,setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
  async function handleLogin() {
  if (!email.trim() || !password) {
    alert('Please enter email and password');
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: password
  });

  if (error) {
    alert(error.message);
    return;
  }

  navigate('/profile');
}
    return(
        
        <div  style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100svh',
  width: '100%',
  padding: '24px 16px',
  boxSizing: 'border-box',
}}>
            <div
        style={{
  backgroundColor: '#fff',
  borderRadius: '15px',
  width: '100%',
  maxWidth: '680px',
  minHeight: '270px',
  boxSizing: 'border-box',
  overflow: 'hidden',
}}>
            <div className='active' style={{
                  backgroundColor: '#033452',
                  color: 'white',
            }}></div>
            <div style={{
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
}}>
                <div style={{
  display: 'flex',
  width: '100%',
}}>
                    <button className={isLogin ? 'active' : " "} onClick={() => setIsLogin(true)} style={
                                                    {

    width: '50%',
  padding: '10px',
  backgroundColor: '#f3f3f3',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  borderRadius: '10px 10px 0 0',
  
padding: '12px',
cursor: 'pointer',
  backgroundColor: isLogin ? '#087BFF' : '#f3f3f3',
  color: isLogin ? 'white' : '#111',

  backgroundColor: isLogin ? '#087BFF' : '#f3f3f3',
  color: isLogin ? 'white' : '#111',
}
                    }>Login</button>
                    <button className={!isLogin ? 'active' : " "} onClick = {() => setIsLogin(false) } 
        style ={   {          flex: 1,
             width: '50%',
  padding: '10px',
  backgroundColor: '#f3f3f3',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  borderRadius: '10px 10px 0 0',
  
padding: '12px',
cursor: 'pointer',
backgroundColor: !isLogin ? '#087BFF' : '#f3f3f3',
color: !isLogin ? 'white' : '#111', } }
                        >Admin</button>
                </div>
                    
               { isLogin ? <>
                <div style={{
                     display: 'flex',
                     flexDirection: 'column',
}}>
                    <h2 style={{
                          marginBottom: '20px',
                          width: '100%',
                          boxSizing: 'border-box',
                          textAlign:'center',
                          justifyContent:'center',
                          alignItems:'center',
                    }}>Login Form</h2>

                        <input style={{  
                            padding: '10px',
                            marginBottom: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',}}
                            type='email' placeholder='email' value={email}
                            onChange={(e) => setEmail(e.target.value)}/>
                        <input style={{  
                            padding: '10px',
                            marginBottom: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',
                        }}
                            type='password' placeholder='password' value={password}
                            onChange={(e) => setPassword(e.target.value)}/>
                         <button   style={{
                          
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  background: 'linear-gradient(90deg, #087BFF, #1455E8)',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  

}} onClick={handleLogin}
type="button" >Login</button>
                            <Link to='/signup' style={ {
                            textAlign: 'center',
                             color: '#087BFF',
                                 fontWeight: '600',
                                 textDecoration: 'none',
                                 marginBottom: '10px',
                                 textAlign: 'right',
                            }}>Not a member? SignUp Now</Link>
                </div>
                </> :      <div style={{
                     display: 'flex',
                     flexDirection: 'column',
}}>
                    <h2 style={{
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: 'min(360px, calc(100% - 32px))',
  margin: '20px auto',
}}>Admin Form</h2>

                        <input style={{  
                            padding: '10px',
                            marginBottom: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',}}
                            type='email' placeholder='email'/>
                        <input style={{  
                            padding: '10px',
                            marginBottom: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',}}
                            type='password' placeholder='password'/>
                         <button 
                          style={{
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  background: 'linear-gradient(90deg, #087BFF, #1455E8)',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  
}}
                         >Login</button>
                          
                </div>
            }
            </div>
             </div>
        </div>
    )
}
 export default Login