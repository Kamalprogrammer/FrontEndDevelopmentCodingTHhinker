import { MapIcon, PhoneCallIcon } from "lucide-react";

export default function Contact() {
    return <section style={{ padding: "10px", height: "70vh" }} className="w-full bg-blue-200 border-none rounded-4xl text-black">
        <div style={{ margin: "10px" }} className="text-center text-w pt-10 mb-10">
            <h1 className="font-bold text-4xl">Get In Touch</h1>
            <p >Lorem ipsum dolor sit amet consectetur<br /> adipisicing elit. Dolor, reiciendis.</p>
        </div>
        <div style={{ marginTop: "50px", borderRadius: "13px", padding: "13px" }} className="w-full flex justify-evenly bg-white ">
            <div style={{ padding: "30px" }} className="bg-blue-700 border-none rounded-xl text-white" >
                {/* contact information */}
                <h3 className="text-sm font-bold" >Contact Information</h3>
                <p  style={{marginBottom:"13px"}} className="text-[10px] font-light">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nobis, et?</p>
                <p style={{marginBottom:"13px"}} className="text-[10px] font-light"> +91 6267-0236-72</p>
                <p style={{marginBottom:"13px"}} className="text-[10px] font-light">kamal7862002@gmail.com</p>
                <div className=" flex text-[10px] gap-1 font-light text-center align-middle">
                    <div className="align-middle"><MapIcon size={10}/></div>
                    <div className="align-middle">Location</div>
                </div>
            </div>
            <div style={{margin:""}} >
                <form action="">
               <span> <input className="border-b-2 border-blue-600" type="text" name="name" id="name" placeholder="Your Name" /><input type="email" name="email" id="email" placeholder="Your Email" /></span>
                <input className="border-b-2 border-blue-600" type="text" placeholder="Share Your Query" />
                <textarea name="message" id="message" rows={3} className="border"></textarea>
                <input type="submit" value="Register Now" />
                </form>
            </div>
        </div>
    </section>
}