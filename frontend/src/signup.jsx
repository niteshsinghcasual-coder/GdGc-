import { supabase } from './lib/supabaseClient';
function Singup(){
    async function handleSignup(e) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const { data, error } = await supabase.auth.signUp({
    email: formData.get('email'),
    password: formData.get('password'),

    options: {
      data: {
        full_name: formData.get('name'),
        academic_year: formData.get('academicyear'),
        department: formData.get('department'),
        interested_domain: formData.get('domain'),
        reason: formData.get('reason'),
      },
    },
  });

  if (error) {
    alert(error.message);
    return;
  }

  if (!data.session) {
    alert('Registration successful! Please check your email to confirm your account.');
  } else {
    alert('Account created successfully!');
  }
}
    return(
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-10 font-poppins text-white font-semibold" >
      

       

        <form className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full" onSubmit={handleSignup}>
 
            <div className="flex flex-col gap-2">
            <label htmlFor="name">Name</label>
            <input type="text" placeholder="Enter the Name" name="name" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
            </div>
             <div className="flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input type="email" placeholder="Enter the email" name="email" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
            </div>
          
                <div className="flex flex-col gap-2">
                <label htmlFor="academicyear">Enter Your Academic Year</label>
            <input type="number" placeholder="Enter Academic Year " name="academicyear" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
                </div>

                <div className="flex flex-col gap-2">
                <label htmlFor="department"> Department</label>
            <input type="text" placeholder="Enter department " name="department" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
            </div>
                  <div className="flex flex-col gap-2" >
                <label htmlFor="domain">Domain</label>
            <input type="text" placeholder="Enter interested domain " name="domain" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="reason">Reason</label>
            <input type="text" placeholder="Enter reason " name="reason" className="w-full rounded-lg border border-gray-300 px-3 py-3"></input>
            </div>
              <div className="flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Enter the Name" name="password" className="w-full rounded-lg border border-gray-300 px-3 py-3" required minLength={8}></input>
            </div>
            <button type="submit" className="sm:col-span-2 w-full rounded-lg bg-[#007BFF] py-3 font-semibold text-white transition hover:bg-blue-700">Sign Up</button>
        </form>
 </div>
    
    );
}

export default Singup;