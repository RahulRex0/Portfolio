import Image from "next/image";

const Inlinestyle={
  display: "inline-flex",
  alignItems: "center",
  gap:"6"
} as const;

// Taller rows on phones so each link is easy to tap; unchanged from `sm` up.
const linkClassName = "py-2.5 sm:py-0";

export default function ContactPage(){
    return(
        <main className="py-6 sm:p-6">
        <h1 style={{fontSize:"36px",fontWeight:"bold", marginBottom:"20px"}}>Contact</h1>
        <div className="flex flex-col sm:gap-3">
            <a href="mailto:rahulrex551@gmail.com" style={Inlinestyle} className={linkClassName}><Image src={"/icons/email.svg" } alt="" width={16} height={16} style={{marginRight:"3px"}}></Image> Email: rahulrex551@gmail.com</a>

            <a href="https://github.com/RahulRex0" style={Inlinestyle} className={linkClassName}><Image src={"/icons/github.svg"} alt="" width={16} height={16} style={{marginRight:"3px"}}></Image> GitHub: RahulRex0</a>

            <a href="https://linkedin.com/" style={Inlinestyle} className={linkClassName}><Image src="/icons/linkedin.svg" alt="" width={16} height={16} style={{marginRight:"3px"}} />
                 LinkedIn</a>
        </div>
        
      </main>
    );
}