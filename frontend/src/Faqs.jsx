import Accordian from "./Accordian"

function Faqs(){
    
    const Items = [
        {
            title:"What is Msit GDGC?",
            content:"This is the inHouse Google cloud for Msit to make people aware about the cloud infrastructure"
        },
        {
            title:"What does GDGC do ?",
            content:"GDGC help solve the problems faced by people in everyday lives through the aid of technology, we make innovative software solutions to the issues and also help in upskilling the developer community in colleges through sessions and workshops"
        },
        {
            title:"Who can be a member of GDGC msit?",
            content:"GDGC members are usually 2nd year & 3rd year students of the college. The 2nd years comprise the junior team and 3rd-year members comprise the core team of GDGC."
        },
        {
            title:"What are the perks in GDGC?",
            content:"As a GDGC member, you join a prestigious global developer community, work on projects that address real-world issues, and continuously enhance your skills with the support of a motivated peer group."
        }
    ]
    return(
        <div id="faqs">
            <Accordian items = {Items}/>
        </div>
    )
}

export default Faqs