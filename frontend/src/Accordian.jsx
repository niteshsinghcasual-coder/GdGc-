import { useState } from "react";

function Accordian({items}){
    const [openIndex,setOpenIndex] = useState(null);
    return(
        <div>

        <div className="
  mb-8 text-center font-poppins font-semibold text-white
  text-5xl
  sm:text-6xl
  md:text-7xl
  xl:text-8xl
">
            Faqs
        </div>
        <div className="" style = {{
        width:"50%",
        maxWidth:"300px",
        margin: "auto",
        marginBottom:"30px",
        //border: "1px solid #ddd",
        borderRadius:"8px",
        backgroundColor: "#f9f9f9",
        }}>
            {items.map((item,index)=>{
                return(
                    <div key={index} className="min-h-[10svh] " style = {{
                    marginBotton: "10px",
                    border: '1px solid #ddd',
                    borderRadius:'5px',
                    backgroundColor: '#3445f6',
                    }}>

                        <button className="" style={{
                        width: "100%",
                        padding: "15px",
                        textAlign: "left",
                        backgroundColor: "blue",
                        borders: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize:"16px",
                        fontWeight: "bold",
                        backgroundColor:"#blue",
                        transition: "backgroundColor 0.02s ease",
                        }} onClick={()=>{
                            setOpenIndex(openIndex === index ? null:index);
                        }}>
                            {item.title}
                        </button>
                       { openIndex === index && <div className="" style={{
                        padding:"5px",
                        backgroundColor: "#3445f6",
                        borderTop: "1px solid #ddd",
                        fontSize:"14px",
                        color:"#fff",
                        }}> {item.content}
                            </div>}
                        </div>
                );
            })}
        </div>
        </div>
    )
}

export default Accordian